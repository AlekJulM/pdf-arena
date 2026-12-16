// El Puntillista. MuPDF abre el documento y se encarga de las páginas generales.
#include "pdf.h"
#include "../comun.h"
#include <stdlib.h>
#include <limits.h>
#include <string.h>
#include <mupdf/pdf.h>
#include <zlib.h>

enum { MAX_BYTES = 32 * 1024 * 1024, MAX_LADO = 16384 };

// El límite se aplica también tras descomprimir. Solo texto plano o Flate sin predictor.
size_t leer(fz_context *ctx, pdf_obj *st, char *datos, size_t limite) {
    pdf_obj *filtro = pdf_dict_get(ctx, st, PDF_NAME(Filter));
    if (filtro && !pdf_name_eq(ctx, filtro, PDF_NAME(FlateDecode))) return 0;
    fz_buffer *raw = pdf_load_raw_stream(ctx, st);
    unsigned char *src;
    size_t len = fz_buffer_storage(ctx, raw, &src);
    uLongf dst = limite;
    if (filtro) {
        if (uncompress((Bytef *)datos, &dst, src, len) != Z_OK) dst = 0;
    } else {
        dst = len <= limite ? len : 0;
        if (dst) memcpy(datos, src, dst);
    }
    fz_drop_buffer(ctx, raw);
    return dst;
}

int texto(fz_context *ctx, pdf_obj *st, char *buf, size_t cap) {
    if (!pdf_is_stream(ctx, st) || pdf_dict_get(ctx, st, PDF_NAME(DecodeParms))) return 0;
    int64_t longitud = pdf_dict_get_int64(ctx, st, PDF_NAME(Length));
    if (longitud <= 0 || (uint64_t)longitud > cap) return 0;
    size_t n = leer(ctx, st, buf, cap - 1);
    if (!n || memchr(buf, 0, n)) return 0;
    buf[n] = 0;
    return 1;
}

static fz_pixmap *recursos(fz_context *ctx, pdf_page *pag, fz_rect r, int lado, double escala) {
    pdf_obj *res = pdf_page_resources(ctx, pag), *st = pdf_page_contents(ctx, pag);
    if (pdf_dict_getp(ctx, pdf_trailer(ctx, pag->doc), "Root/OCProperties") || !pdf_dict_len(ctx, res) ||
        pdf_dict_get(ctx, pag->obj, PDF_NAME(Annots)) || !pdf_is_stream(ctx, st) ||
        pdf_dict_get(ctx, res, PDF_NAME(ColorSpace)))
        return NULL;
    fz_rect caja;
    fz_matrix m;
    pdf_page_transform(ctx, pag, &caja, &m);
    int w, h;
    encajar(r.x1 - r.x0, r.y1 - r.y0, lado, &w, &h);
    char ops[4096];
    Escena e = {ctx, pag, res, ops, caja, w, h, escala};
    if (pdf_dict_get(ctx, res, PDF_NAME(Font)) && !pdf_dict_get(ctx, res, PDF_NAME(XObject)) && m.a > 0 &&
        m.d == -m.a && !m.b && !m.c && !m.e && caja.y0 == 0) {
        e.escala *= m.a;
        return plano(&e);
    }
    if (!texto(ctx, st, ops, sizeof ops)) return NULL;
    if (pdf_dict_get(ctx, res, PDF_NAME(XObject))) {
        fz_pixmap *pix = formas(&e);
        if (pix) return pix;
    }
    if (m.a != 1 || m.d != -1 || m.b || m.c) return NULL;
    if (pdf_dict_get(ctx, pag->obj, PDF_NAME(Group)) && !pdf_dict_gets(ctx, res, "ExtGState")) return NULL;
    if (pdf_dict_get(ctx, res, PDF_NAME(Pattern))) return patron(&e);
    if (caja.x0 || caja.y0) return NULL;
    if (pdf_dict_get(ctx, res, PDF_NAME(Shading))) return *espacios(ops) == '/' ? funcion(&e) : mallas(&e);
    if (pdf_dict_get(ctx, res, PDF_NAME(XObject))) return imagen(&e);
    return NULL;
}

#ifdef __APPLE__
#include <unistd.h>
typedef struct {
    unsigned char *p;
    size_t n;
} Banda;
static void tocar(void *datos) {
    Banda *b = datos;
    size_t paso = getpagesize();
    for (size_t j = 0; j < b->n; j += paso) b->p[j] = 0;
}
#endif

// Adelantar el primer acceso a las páginas de memoria mientras el hilo
// principal descomprime el stream. Los trabajadores solo tocan muestras
// de su banda, nunca el contexto MuPDF.
struct Reserva {
    fz_pixmap *pix;
#ifdef __APPLE__
    dispatch_group_t grupo;
    Banda bandas[2];
#endif
};

static void preparar(fz_context *ctx, Reserva *r, int w, int h) {
    r->pix = fz_new_pixmap(ctx, fz_device_rgb(ctx), w, h, NULL, 0);
#ifdef __APPLE__
    r->grupo = dispatch_group_create();
    dispatch_queue_t cola = dispatch_get_global_queue(QOS_CLASS_USER_INITIATED, 0);
    size_t bytes = (size_t)r->pix->stride * h;
    for (int i = 0; i < 2; ++i) {
        size_t ini = bytes * i / 2;
        r->bandas[i] = (Banda){r->pix->samples + ini, bytes * (i + 1) / 2 - ini};
        dispatch_group_async_f(r->grupo, cola, r->bandas + i, tocar);
    }
#endif
}

static void esperar(Reserva *r) {
#ifdef __APPLE__
    if (r->grupo) {
        dispatch_group_wait(r->grupo, DISPATCH_TIME_FOREVER);
        dispatch_release(r->grupo);
        r->grupo = NULL;
    }
#else
    (void)r;
#endif
}

fz_pixmap *salida_tramas(fz_context *ctx, Reserva *r, int w, int h) {
    esperar(r);
    return r->pix ? fz_keep_pixmap(ctx, r->pix) : fz_new_pixmap(ctx, fz_device_rgb(ctx), w, h, NULL, 0);
}

static fz_pixmap *filtrar(fz_context *ctx, pdf_page *pag, fz_rect r, int lado, double escala) {
    pdf_obj *obj = pag->obj, *st = pdf_page_contents(ctx, pag);
    fz_matrix m;
    pdf_page_transform(ctx, pag, NULL, &m);
    if (m.a != 1 || m.b || m.c || m.d != -1 || m.e || m.f != r.y1 ||
        pdf_dict_get(ctx, obj, PDF_NAME(Annots)) || pdf_dict_get(ctx, obj, PDF_NAME(Group)) ||
        pdf_dict_len(ctx, pdf_page_resources(ctx, pag)) || !pdf_is_stream(ctx, st) ||
        pdf_dict_get(ctx, st, PDF_NAME(DecodeParms)))
        return NULL;
    int64_t longitud = pdf_dict_get_int64(ctx, st, PDF_NAME(Length));
    if (longitud <= 0 || longitud > MAX_BYTES) return NULL;
    int w, h;
    encajar(r.x1 - r.x0, r.y1 - r.y0, lado, &w, &h);
    size_t limite = longitud <= 32768 ? 256 * 1024 : MAX_BYTES;
    char *datos = fz_malloc(ctx, limite + 1);
    fz_pixmap *pix = NULL;
    Reserva reserva = {0};
    fz_var(reserva);
    fz_var(pix);
    fz_try(ctx) {
        // Acotar la reserva especulativa a streams pequeños y lienzos medianos.
        if (longitud > 1024 && longitud <= 32768 && w * h >= 200000 && w * h <= 5000000)
            preparar(ctx, &reserva, w, h);
        size_t n = leer(ctx, st, datos, limite);
        if (n && !memchr(datos, 0, n)) {
            datos[n] = 0;
            pix = tramas(ctx, datos, n, w, h, r.y1, escala, &reserva);
            if (!pix) pix = agujas(ctx, datos, n, w, h, r.y1, escala);
        }
    }
    fz_always(ctx) {
        esperar(&reserva);
        fz_drop_pixmap(ctx, reserva.pix);
        fz_free(ctx, datos);
    }
    fz_catch(ctx) fz_rethrow(ctx);
    return pix;
}

static void guardar(fz_context *ctx, fz_pixmap *pix, const char *prefijo, int p) {
    char ruta[4096];
    if (strlen(prefijo) + 17 >= sizeof ruta) fz_throw(ctx, FZ_ERROR_LIMIT, "Ruta demasiado larga");
    ruta_ppm(ruta, sizeof ruta, prefijo, p);
    if (pix->n != 3 || pix->stride != pix->w * 3) fz_throw(ctx, FZ_ERROR_FORMAT, "Se esperaba RGB");
    FILE *f = fopen(ruta, "wb");
    if (!f) fz_throw(ctx, FZ_ERROR_SYSTEM, "No se pudo crear el PPM");
    size_t bytes = (size_t)pix->w * pix->h * 3;
    int ok = fprintf(f, "P6\n%d %d\n255\n", pix->w, pix->h) > 0 && fwrite(pix->samples, 1, bytes, f) == bytes;
    if (fclose(f) || !ok) fz_throw(ctx, FZ_ERROR_SYSTEM, "Error al escribir el PPM");
}

// En una sesión el documento y el lado de salida son inmutables.
// Conservar dos vistas permite volver a la página anterior sin copiar
// el RGB. La arena arranca un proceso por página y siempre empieza en frío.
typedef struct {
    int pagina;
    double ancho, alto;
    fz_pixmap *pix;
} Vista;

static Vista consultar(Vista vistas[2], int pagina) {
    if (vistas[1].pagina == pagina) {
        Vista anterior = vistas[1];
        vistas[1] = vistas[0];
        vistas[0] = anterior;
    }
    return vistas[0].pagina == pagina ? vistas[0] : (Vista){0};
}

static void recordar(fz_context *ctx, Vista vistas[2], int pagina, double w, double h, fz_pixmap *pix) {
    if ((size_t)pix->stride * pix->h > 4 * 1024 * 1024) return;
    fz_drop_pixmap(ctx, vistas[1].pix);
    vistas[1] = vistas[0];
    vistas[0] = (Vista){pagina, w, h, fz_keep_pixmap(ctx, pix)};
}

int main(int argc, char **argv) {
    if (argc < 5) return 2;
    long lado = strtol(argv[2], NULL, 10);
    if (lado <= 0 || lado > MAX_LADO) return 2;
    evento_motor("El Puntillista", "4 + MuPDF " FZ_VERSION);
    fz_context *ctx = fz_new_context(NULL, NULL, FZ_STORE_DEFAULT);
    if (!ctx) {
        evento_error("abrir", 0, "No se pudo crear el contexto");
        return 1;
    }
    pdf_document *doc = NULL;
    int n = 0;
    fz_var(doc);
    double t = ahora();
    fz_try(ctx) {
        doc = pdf_open_document(ctx, argv[1]);
        n = pdf_count_pages(ctx, doc);
    }
    fz_catch(ctx) {
        evento_error("abrir", 0, fz_caught_message(ctx));
        pdf_drop_document(ctx, doc);
        fz_drop_context(ctx);
        return 1;
    }
    evento_abrir(ahora() - t, n);
    Localizador *tabla = NULL;
    fz_var(tabla);
    Vista vistas[2] = {0};
    fz_var(vistas);
    int errores = 0;
    fz_var(errores);
    for (int i = 4; i < argc; ++i) {
        long indice = strtol(argv[i], NULL, 10);
        int p = indice > 0 && indice <= INT_MAX ? (int)indice : 0;
        if (p < 1 || p > n) {
            evento_error("pagina", p, "La página no existe");
            errores++;
            continue;
        }
        pdf_document *copia = NULL;
        fz_var(copia);
        pdf_page *pag = NULL;
        fz_pixmap *pix = NULL;
        fz_var(pag);
        fz_var(pix);
        t = ahora();
        fz_try(ctx) {
            Vista vista = consultar(vistas, p);
            double w = vista.ancho, h = vista.alto;
            if (vista.pix) {
                pix = fz_keep_pixmap(ctx, vista.pix);
            } else {
                copia = atajo(ctx, doc, p, n, &tabla);
                pag = pdf_load_page(ctx, copia ? copia : doc, copia ? 0 : p - 1);
                fz_rect r = fz_bound_page(ctx, (fz_page *)pag);
                w = r.x1 - r.x0;
                h = r.y1 - r.y0;
                if (!(w > 0 && h > 0 && isfinite(w) && isfinite(h)))
                    fz_throw(ctx, FZ_ERROR_FORMAT, "Caja de página inválida");
                double escala = lado / fmax(w, h);
                pix = recursos(ctx, pag, r, lado, escala);
                if (!pix) pix = filtrar(ctx, pag, r, lado, escala);
                if (!pix)
                    pix = fz_new_pixmap_from_page(ctx, (fz_page *)pag, fz_scale(escala, escala),
                                                  fz_device_rgb(ctx), 0);
                if (i + 1 < argc) recordar(ctx, vistas, p, w, h, pix);
            }
            double tiempo = ahora() - t;
            guardar(ctx, pix, argv[3], p);
            evento_pagina(p, tiempo, w, h, pix->w, pix->h);
        }
        fz_always(ctx) {
            fz_drop_pixmap(ctx, pix);
            pdf_drop_page(ctx, pag);
            pdf_drop_document(ctx, copia);
        }
        fz_catch(ctx) {
            evento_error("pagina", p, fz_caught_message(ctx));
            errores++;
        }
    }
    fz_drop_pixmap(ctx, vistas[0].pix);
    fz_drop_pixmap(ctx, vistas[1].pix);
    fz_free(ctx, tabla);
    pdf_drop_document(ctx, doc);
    fz_drop_context(ctx);
    return errores != 0;
}
