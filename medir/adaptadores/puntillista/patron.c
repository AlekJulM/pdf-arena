// Patrones de mosaico con dos fondos y motivos rectangulares opacos.
// Memorizar los nodos compartidos. Las coordenadas diminutas próximas al
// origen deben conservarse: sumar y volver a restar el origen perdería el zoom.
#include "pdf.h"

typedef struct {
    double x, y, w, h;
} Rect;
typedef struct {
    double c[3];
} Color;
typedef struct Celda {
    int id, lista, n;
    double x, y, w, h, corte, borde, a, b, paso;
    Rect figura[16];
    Color tinta, marco, media, fondo;
    struct Celda *izq, *der;
} Celda;
typedef struct {
    Celda nodos[256];
    int n;
} Grafo;

static int rect(const char **p, Rect *r) {
    return numero(p, &r->x) && numero(p, &r->y) && numero(p, &r->w) && numero(p, &r->h) && r->w > 0 &&
           r->h > 0 && operador(p, "re");
}
static int color(const char **p, Color *c, const char *op) {
    for (int k = 0; k < 3; k++)
        if (!numero(p, &c->c[k]) || c->c[k] < 0 || c->c[k] > 1) return 0;
    return operador(p, op);
}
static int subpatron(const char **p, char *nombre, Rect *r) {
    int fin = 0;
    if (sscanf(*p, " /%63s scn %n", nombre, &fin) != 1 || !fin) return 0;
    *p += fin;
    return rect(p, r) && operador(p, "f");
}

// Algunas versiones del lector de números de MuPDF pierden la parte alta
// de reales con más de diez cifras enteras. Leer la matriz directa desde
// el diccionario original, limitado por el inicio del stream según la xref.
static int matriz(fz_context *ctx, pdf_obj *obj, double m[6]) {
    if (!lista(ctx, pdf_dict_gets(ctx, obj, "Matrix"), m, 6)) return 0;
    pdf_document *doc = pdf_get_indirect_document(ctx, obj);
    pdf_xref_entry *x = pdf_get_xref_entry(ctx, doc, pdf_to_num(ctx, obj));
    char buf[2048];
    if (!x || x->type != 'n' || x->stm_ofs <= x->ofs || x->ofs < 0 ||
        x->stm_ofs - x->ofs >= (int64_t)sizeof buf)
        return 0;
    size_t n = x->stm_ofs - x->ofs;
    int64_t pos = fz_tell(ctx, doc->file);
    fz_try(ctx) {
        fz_seek(ctx, doc->file, x->ofs, SEEK_SET);
        n = fz_read(ctx, doc->file, (unsigned char *)buf, n);
    }
    fz_always(ctx) fz_seek(ctx, doc->file, pos, SEEK_SET);
    fz_catch(ctx) fz_rethrow(ctx);
    buf[n] = 0;
    const char *q = strstr(buf, "/Matrix");
    if (!q || strstr(q + 7, "/Matrix") || strpbrk(buf, "(%")) return 0;
    int fin = 0;
    if (sscanf(q, "/Matrix [ %lf %lf %lf %lf %lf %lf ]%n", m, m + 1, m + 2, m + 3, m + 4, m + 5, &fin) != 6 ||
        !fin)
        return 0;
    for (int i = 0; i < 6; i++)
        if (!isfinite(m[i])) return 0;
    return 1;
}

static Celda *cargar(fz_context *ctx, Grafo *g, pdf_obj *obj, int nivel) {
    int id = pdf_to_num(ctx, obj);
    if (!id || nivel >= 80 || g->n >= 256) return NULL;
    for (int i = 0; i < g->n; i++)
        if (g->nodos[i].id == id) return g->nodos[i].lista ? g->nodos + i : NULL;
    Celda *c = g->nodos + g->n++;
    c->id = id;
    double m[6], bb[4];
    char datos[2048];
    if (entero(ctx, obj, "PatternType") != 1 || entero(ctx, obj, "PaintType") != 1 ||
        !lista(ctx, pdf_dict_gets(ctx, obj, "BBox"), bb, 4) || !texto(ctx, obj, datos, sizeof datos) ||
        !matriz(ctx, obj, m) || m[4] || m[5] || m[0] != m[3] || m[1] != -m[2])
        return NULL;
    c->x = bb[0];
    c->y = bb[1];
    c->w = bb[2] - bb[0];
    c->h = bb[3] - bb[1];
    if (c->w <= 0 || c->h <= 0 || c->w != pdf_to_real(ctx, pdf_dict_gets(ctx, obj, "XStep")) ||
        c->h != pdf_to_real(ctx, pdf_dict_gets(ctx, obj, "YStep")))
        return NULL;
    double norm = hypot(m[0], m[1]);
    if (norm < 1e-8 || norm > 1e30 || (nivel && norm >= 1)) return NULL;
    c->a = m[0] / (norm * norm);
    c->b = m[1] / (norm * norm);
    c->paso = 1 / norm;
    const char *p = datos;
    Rect r, t;
    if (literal(&p, "/Pattern cs ")) {
        char l[64], d[64];
        if (!subpatron(&p, l, &r) || !subpatron(&p, d, &t) || r.x != c->x || r.y != c->y || t.y != c->y ||
            r.h != c->h || t.h != c->h || t.x != r.x + r.w || r.w + t.w != c->w)
            return NULL;
        c->corte = t.x;
        pdf_obj *pat = pdf_dict_getp(ctx, obj, "Resources/Pattern");
        c->izq = cargar(ctx, g, pdf_dict_gets(ctx, pat, l), nivel + 1);
        c->der = cargar(ctx, g, pdf_dict_gets(ctx, pat, d), nivel + 1);
        if (!c->izq || !c->der) return NULL;
        for (int k = 0; k < 3; ++k)
            c->fondo.c[k] = (r.w * c->izq->media.c[k] + t.w * c->der->media.c[k]) / c->w;
    } else if (!color(&p, &c->fondo, "rg") || !rect(&p, &r) || !operador(&p, "f") || r.x != c->x ||
               r.y != c->y || r.w != c->w || r.h != c->h)
        return NULL;
    double tx, ty;
    if (!literal(&p, "1 0 0 1 ") || !numero(&p, &tx) || !numero(&p, &ty) || tx != c->x || ty != c->y ||
        !operador(&p, "cm") || !color(&p, &c->tinta, "rg"))
        return NULL;
    double area = 0;
    while (!operador(&p, "f")) {
        if (c->n == 16 || !rect(&p, &r)) return NULL;
        for (int i = 0; i < c->n; i++) {
            Rect z = c->figura[i];
            if (r.x < z.x + z.w && z.x < r.x + r.w && r.y < z.y + z.h && z.y < r.y + r.h) return NULL;
        }
        area += r.w * r.h;
        c->figura[c->n++] = r;
    }
    if (!color(&p, &c->marco, "RG") || !numero(&p, &c->borde) || c->borde <= 0 || !operador(&p, "w") ||
        !rect(&p, &r) || !operador(&p, "S") || *espacios(p) || r.x != c->borde / 2 || r.y != r.x ||
        r.w + c->borde != c->w || r.h + c->borde != c->h)
        return NULL;
    for (int i = 0; i < c->n; ++i) {
        Rect z = c->figura[i];
        if (z.x < c->borde || z.y < c->borde || z.x + z.w > c->w - c->borde || z.y + z.h > c->h - c->borde)
            return NULL;
    }
    double interior = (c->w - 2 * c->borde) * (c->h - 2 * c->borde) / (c->w * c->h);
    area /= c->w * c->h;
    for (int k = 0; k < 3; ++k)
        c->media.c[k] =
            (interior - area) * c->fondo.c[k] + area * c->tinta.c[k] + (1 - interior) * c->marco.c[k];
    c->lista = 1;
    return c;
}

static inline double repetir(double v, double ori, double ancho) {
    return v >= ori && v < ori + ancho ? v : v - ancho * floor((v - ori) / ancho);
}
static Color muestra(const Celda *c, double x, double y, double px) {
    for (;;) {
        px *= c->paso;
        if (px > .6 * fmin(c->w, c->h)) return c->media;
        double u = repetir(c->a * x + c->b * y, c->x, c->w), v = repetir(c->a * y - c->b * x, c->y, c->h);
        x = u;
        y = v;
        u -= c->x;
        v -= c->y;
        if (u < c->borde || v < c->borde || u > c->w - c->borde || v > c->h - c->borde) return c->marco;
        for (int i = 0; i < c->n; i++) {
            Rect r = c->figura[i];
            if (v >= r.y && v < r.y + r.h && u >= r.x && u < r.x + r.w) return c->tinta;
        }
        if (!c->izq) return c->fondo;
        c = x < c->corte ? c->izq : c->der;
    }
}

typedef struct {
    Celda *c;
    fz_pixmap *pix;
    double x, y, paso;
} Azulejos;
static void pintar(void *datos, size_t j) {
    Azulejos *s = datos;
    unsigned char *dst = s->pix->samples + j * s->pix->stride;
    for (int i = 0; i < s->pix->w; i++) {
        double suma[3] = {0};
        for (int a = 0; a < 4; a++)
            for (int b = 0; b < 4; b++) {
                Color color = muestra(s->c, s->x + (i + (a + .5) * .25) * s->paso,
                                      s->y - (j + (b + .5) * .25) * s->paso, s->paso);
                for (int k = 0; k < 3; k++) suma[k] += color.c[k];
            }
        for (int k = 0; k < 3; k++) *dst++ = lround(255 * suma[k] / 16);
    }
}
fz_pixmap *patron(Escena *e) {
    const char *p = e->ops;
    Rect r;
    char nombre[64];
    if (!literal(&p, "/Pattern cs ") || !subpatron(&p, nombre, &r) || *espacios(p) || r.x != e->caja.x0 ||
        r.y != e->caja.y0 || r.x + r.w != e->caja.x1 || r.y + r.h != e->caja.y1)
        return NULL;
    fz_context *ctx = e->ctx;
    Grafo g = {0};
    Celda *c = cargar(ctx, &g, pdf_dict_gets(ctx, pdf_dict_gets(ctx, e->res, "Pattern"), nombre), 0);
    if (!c) return NULL;
    // Si todo el campo de visión cae dentro de un mismo fondo, combinar
    // las inversas antes de muestrear. No reducir las coordenadas módulo
    // el tamaño de celda hasta que realmente crucen un borde.
    Celda raiz = *c;
    double radio = hypot(fmax(fabs(r.x), fabs(r.x + r.w)), fmax(fabs(r.y), fabs(r.y + r.h)));
    while (raiz.izq) {
        double d = radio * raiz.paso;
        if (!isfinite(d) || raiz.x + raiz.borde >= -d || raiz.y + raiz.borde >= -d ||
            raiz.x + raiz.w - raiz.borde <= d || raiz.y + raiz.h - raiz.borde <= d || fabs(raiz.corte) <= d ||
            raiz.paso / e->escala > .6 * fmin(raiz.w, raiz.h))
            break;
        int libre = 1;
        for (int i = 0; i < raiz.n; i++) {
            Rect z = raiz.figura[i];
            double x = raiz.x + z.x, y = raiz.y + z.y;
            if (x <= d && y <= d && x + z.w >= -d && y + z.h >= -d) libre = 0;
        }
        if (!libre) break;
        Celda sig = *(raiz.corte > 0 ? raiz.izq : raiz.der);
        double a = raiz.a * sig.a - raiz.b * sig.b, b = raiz.a * sig.b + raiz.b * sig.a;
        sig.a = a;
        sig.b = b;
        sig.paso *= raiz.paso;
        raiz = sig;
    }
    Azulejos s = {&raiz, fz_new_pixmap(ctx, fz_device_rgb(ctx), e->w, e->h, NULL, 0), r.x, r.y + r.h,
                  1 / e->escala};
    paralelo(e->h, &s, pintar);
    return s.pix;
}
