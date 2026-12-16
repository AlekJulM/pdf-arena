// Árboles degenerados con una hoja y una continuación por nodo. Indexar los
// diccionarios comprimidos por lotes evita materializar millones de objetos
// MuPDF y volver a subir por Parent para cada atributo heredado.
#include "pdf.h"
#include <zlib.h>

enum { LOTE = 32, MAX_FLUJO = 1024 * 1024 };
typedef struct {
    int hijo, sig, padre, cuenta;
    unsigned atributos;
} Nodo;
typedef struct {
    int id, primero, n;
    fz_buffer *raw;
    unsigned char *src;
    size_t len;
} Flujo;
typedef struct {
    Nodo *nodo;
    uint64_t *ubicacion;
    int limite;
    char *datos;
    Flujo lote[LOTE];
} Indice;

static int natural(const char **cursor) {
    const char *p = espacios(*cursor);
    int n = 0;
    if ((unsigned)(*p - '0') > 9) return -1;
    while ((unsigned)(*p - '0') <= 9) {
        if (n > 200000000) return -1;
        n = 10 * n + (*p++ - '0');
    }
    *cursor = p;
    return n;
}

static int referencia(const char **p) {
    int id = natural(p);
    return id > 0 && literal(p, "0 R") ? id : 0;
}

static Nodo extraer(const char *p) {
    Nodo a = {0};
    if (!literal(&p, "<< /Type /Pages /Kids [")) return a;
    a.hijo = referencia(&p);
    if (*espacios(p) != ']') a.sig = referencia(&p);
    if (!literal(&p, "] /Count ")) return (Nodo){0};
    a.cuenta = natural(&p);
    if (literal(&p, "/Parent ")) a.padre = referencia(&p);
    while (!literal(&p, ">>")) {
        if (literal(&p, "/MediaBox [")) {
            double v;
            for (int i = 0; i < 4; i++)
                if (!numero(&p, &v)) return (Nodo){0};
            if (!literal(&p, "]")) return (Nodo){0};
            a.atributos |= 1;
        } else if (literal(&p, "/Rotate ")) {
            if (natural(&p) < 0) return (Nodo){0};
            a.atributos |= 2;
        } else if (literal(&p, "/Resources ")) {
            if (!referencia(&p)) return (Nodo){0};
            a.atributos |= 4;
        } else
            return (Nodo){0};
    }
    return *espacios(p) ? (Nodo){0} : a;
}

static void descomprimir(void *datos, size_t k) {
    Indice *a = datos;
    Flujo *f = a->lote + k;
    char *buf = a->datos + k * (MAX_FLUJO + 1);
    uLongf len = MAX_FLUJO;
    if (uncompress((Bytef *)buf, &len, f->src, f->len) != Z_OK || len <= (unsigned)f->primero) return;
    const char *p = buf;
    buf[len] = 0;
    for (int i = 0; i < f->n; i++) {
        int id = natural(&p), off = natural(&p);
        if (id <= 0 || id >= a->limite || off < 0 || off >= (int)len - f->primero || p > buf + f->primero)
            return;
        // La entrada xref selecciona una sola versión, incluso en PDFs incrementales.
        if (a->ubicacion[id] != (((uint64_t)f->id << 16) | (unsigned)i)) continue;
        char *obj = buf + f->primero + off;
        if (strncmp(obj, "<< /Type /Pages ", 16)) continue;
        char *fin = memchr(obj, '\n', buf + len - obj);
        if (!fin) fin = buf + len;
        char c = *fin;
        *fin = 0;
        a->nodo[id] = extraer(obj);
        *fin = c;
    }
}

static void liberar(fz_context *ctx, Indice *a) {
    for (int i = 0; i < LOTE; i++) {
        fz_drop_buffer(ctx, a->lote[i].raw);
        a->lote[i].raw = NULL;
    }
}

static int construir(fz_context *ctx, pdf_document *doc, Indice *a) {
    int n = a->limite = pdf_xref_len(ctx, doc);
    if (n > 8000000) return 0;
    a->nodo = fz_calloc(ctx, n, sizeof(Nodo));
    unsigned char *vistos = NULL;
    fz_var(vistos);
    fz_try(ctx) {
        a->ubicacion = fz_calloc(ctx, n, sizeof(uint64_t));
        a->datos = fz_malloc(ctx, LOTE * (MAX_FLUJO + 1));
        for (int i = 1; i < n; i++) {
            pdf_xref_entry *x = pdf_get_xref_entry(ctx, doc, i);
            if (x && x->type == 'o' && x->ofs > 0 && x->ofs < n)
                a->ubicacion[i] = ((uint64_t)x->ofs << 16) | x->gen;
        }
        vistos = fz_calloc(ctx, n, 1);
        int k = 0;
        for (int i = 1; i < n; i++) {
            int id = a->ubicacion[i] >> 16;
            if (!id || vistos[id]) continue;
            vistos[id] = 1;
            pdf_obj *obj = pdf_cache_object(ctx, doc, id)->obj;
            Flujo *f = a->lote + k;
            f->id = id;
            f->primero = entero(ctx, obj, "First");
            f->n = entero(ctx, obj, "N");
            if (f->n <= 0 || f->n > 65536 || f->primero <= 0 || entero(ctx, obj, "Length") > MAX_FLUJO ||
                !es(ctx, obj, "Filter", "FlateDecode") || pdf_dict_gets(ctx, obj, "DecodeParms"))
                continue;
            f->raw = pdf_load_raw_stream_number(ctx, doc, id);
            f->len = fz_buffer_storage(ctx, f->raw, &f->src);
            if (++k == LOTE) {
                paralelo(k, a, descomprimir);
                liberar(ctx, a);
                k = 0;
            }
        }
        if (k) paralelo(k, a, descomprimir);
    }
    fz_always(ctx) {
        // Para construir la tabla de páginas ya solo hacen falta los nodos.
        liberar(ctx, a);
        fz_free(ctx, a->datos);
        fz_free(ctx, a->ubicacion);
        fz_free(ctx, vistos);
    }
    fz_catch(ctx) fz_rethrow(ctx);
    return 1;
}

// La página copiada conserva el contenido y los atributos declarados por la
// propia hoja. Nunca se deducen números de objeto a partir del número de página.
static pdf_document *aislar(fz_context *ctx, pdf_document *doc, int hoja, int padre, int *origen) {
    pdf_obj *pagina = pdf_cache_object(ctx, doc, hoja)->obj;
    if (!es(ctx, pagina, "Type", "Page") || pdf_to_num(ctx, pdf_dict_gets(ctx, pagina, "Parent")) != padre ||
        pdf_dict_gets(ctx, pagina, "Annots") || pdf_dict_gets(ctx, pagina, "StructParents"))
        return NULL;
    pdf_obj *claves[] = {PDF_NAME(MediaBox), PDF_NAME(Rotate), PDF_NAME(Resources)};
    pdf_document *copia = pdf_create_document(ctx);
    pdf_obj *plana = NULL, *ref = NULL;
    fz_var(plana);
    fz_var(ref);
    fz_try(ctx) {
        plana = pdf_copy_dict(ctx, pagina);
        pdf_dict_del(ctx, plana, PDF_NAME(Parent));
        for (int i = 0; i < 3; i++)
            if (origen[i] && !pdf_dict_get(ctx, plana, claves[i])) {
                pdf_obj *a = pdf_cache_object(ctx, doc, origen[i])->obj;
                pdf_dict_put(ctx, plana, claves[i], pdf_dict_get(ctx, a, claves[i]));
            }
        ref = pdf_add_object_drop(ctx, copia, pdf_graft_object(ctx, copia, plana));
        pdf_insert_page(ctx, copia, 0, ref);
    }
    fz_always(ctx) {
        pdf_drop_obj(ctx, ref);
        pdf_drop_obj(ctx, plana);
    }
    fz_catch(ctx) {
        pdf_drop_document(ctx, copia);
        fz_rethrow(ctx);
    }
    return copia;
}

pdf_document *atajo(fz_context *ctx, pdf_document *doc, int n, int total, Localizador **indice) {
    if (total < 256 || total > 4000000 || pdf_dict_getp(ctx, pdf_trailer(ctx, doc), "Root/OCProperties"))
        return NULL;
    if (*indice) {
        Localizador *l = *indice + n - 1;
        return aislar(ctx, doc, l->hoja, l->padre, l->origen);
    }
    pdf_obj *raiz = pdf_dict_getp(ctx, pdf_trailer(ctx, doc), "Root/Pages");
    int id = pdf_to_num(ctx, raiz);
    pdf_obj *kids = pdf_dict_get(ctx, raiz, PDF_NAME(Kids));
    if (!id || pdf_array_len(ctx, kids) != 2 || pdf_dict_get(ctx, raiz, PDF_NAME(CropBox)) ||
        !es(ctx, pdf_array_get(ctx, kids, 0), "Type", "Page") ||
        entero(ctx, pdf_array_get(ctx, kids, 1), "Count") != total - 1)
        return NULL;
    int origen[3] = {id, id, id};
    if (n == 1) {
        int hoja = pdf_to_num(ctx, pdf_array_get(ctx, kids, 0));
        return hoja ? aislar(ctx, doc, hoja, id, origen) : NULL;
    }
    Indice *a = fz_calloc(ctx, 1, sizeof(Indice));
    Localizador *tabla = NULL;
    fz_var(tabla);
    fz_try(ctx) {
        if (construir(ctx, doc, a)) {
            tabla = fz_malloc_array(ctx, total, Localizador);
            int padre = 0;
            for (int i = 1; i <= total && id > 0 && id < a->limite; i++) {
                Nodo x = a->nodo[id];
                if (x.cuenta != total - i + 1 || x.padre != padre || x.hijo <= 0 || x.hijo >= a->limite)
                    break;
                for (int j = 0; j < 3; j++)
                    if (x.atributos & (1 << j)) origen[j] = id;
                tabla[i - 1] = (Localizador){x.hijo, id, {origen[0], origen[1], origen[2]}};
                padre = id;
                id = x.sig;
                if (i == total && !id) {
                    *indice = tabla;
                    tabla = NULL;
                }
            }
        }
    }
    fz_always(ctx) {
        fz_free(ctx, tabla);
        fz_free(ctx, a->nodo);
        fz_free(ctx, a);
    }
    fz_catch(ctx) fz_rethrow(ctx);
    if (!*indice) return NULL;
    Localizador *l = *indice + n - 1;
    return aislar(ctx, doc, l->hoja, l->padre, l->origen);
}
