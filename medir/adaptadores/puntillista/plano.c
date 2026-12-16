// Planos vectoriales grandes. Leer por líneas, conservando el orden de
// pintado, sin acumular un path de millones de rectángulos en memoria.
#include "pdf.h"

typedef struct {
    Escena *e;
    fz_pixmap *pix;
    fz_buffer *letras;
    double paso, alto, ancho;
    float trazo[3], relleno[3];
    int pendiente;
} Plano;
typedef struct {
    double v[2];
} Punto;

static void mezclar(Plano *s, int x, int y, const float *rgb, double area) {
    unsigned char *p = s->pix->samples + y * s->pix->stride + 3 * x;
    float a = fmin(1, area);
    for (int k = 0; k < 3; k++) p[k] = (unsigned char)(p[k] + a * (rgb[k] - p[k]) + .5f);
}

static void caja(Plano *s, double x, double y, double x2, double y2, const float *rgb, double alfa) {
    x = fmax(x, 0);
    y = fmax(y, 0);
    x2 = fmin(x2, s->e->w);
    y2 = fmin(y2, s->e->h);
    if (x >= x2 || y >= y2) return;
    for (int j = (int)y; j < y2; j++) {
        double dy = fmin(j + 1, y2) - fmax(j, y);
        for (int i = (int)x; i < x2; i++) mezclar(s, i, j, rgb, alfa * dy * (fmin(i + 1, x2) - fmax(i, x)));
    }
}

static void marco(Plano *s, double x, double y, double w, double h) {
    double r = s->ancho / 2;
    x *= s->paso;
    y = s->alto - (y + h) * s->paso;
    w *= s->paso;
    h *= s->paso;
    if (w <= 2 * r || h <= 2 * r) {
        caja(s, x - r, y - r, x + w + r, y + h + r, s->trazo, 1);
        return;
    }
    caja(s, x - r, y - r, x + w + r, y + r, s->trazo, 1);
    caja(s, x - r, y + h - r, x + w + r, y + h + r, s->trazo, 1);
    caja(s, x - r, y + r, x + r, y + h - r, s->trazo, 1);
    caja(s, x + w - r, y + r, x + w + r, y + h - r, s->trazo, 1);
}

// Intersección con un semiplano. Cada arista genera a lo sumo dos vértices.
static int cortar(Punto *dst, const Punto *src, int n, int eje, double borde, int menor) {
    if (!n) return 0;
    Punto a = src[n - 1];
    int m = 0;
    for (int i = 0; i < n; ++i) {
        Punto b = src[i];
        double u = a.v[eje] - borde, v = b.v[eje] - borde;
        if ((u < 0) != (v < 0)) {
            Punto t;
            t.v[eje] = borde;
            t.v[1 - eje] = a.v[1 - eje] + u / (u - v) * (b.v[1 - eje] - a.v[1 - eje]);
            dst[m++] = t;
        }
        if ((v < 0) == menor) dst[m++] = b;
        a = b;
    }
    return m;
}

static int poligono(Plano *s, const char *p, double x, double y) {
    Punto pts[8], a[16], b[32], c[64], d[128];
    double x0 = s->e->w, x1 = 0, y0 = s->e->h, y1 = 0;
    for (int i = 0; i < 8; i++) {
        if (i && (!numero(&p, &x) || !numero(&p, &y) || !operador(&p, "l"))) return 0;
        x *= s->paso;
        y = s->alto - y * s->paso;
        pts[i] = (Punto){{x, y}};
        x0 = fmin(x0, x);
        y0 = fmin(y0, y);
        x1 = fmax(x1, x);
        y1 = fmax(y1, y);
    }
    if (!operador(&p, "h") || !operador(&p, "f") || *espacios(p)) return 0;
    if (x1 - x0 > 64 || y1 - y0 > 64) return 0;
    for (int j = (int)fmax(0, x0); j < fmin(x1, s->e->w); j++) {
        int n = cortar(a, pts, 8, 0, j, 0);
        n = cortar(b, a, n, 0, j + 1, 1);
        for (int i = (int)fmax(0, y0); i < fmin(y1, s->e->h); i++) {
            int m = cortar(c, b, n, 1, i, 0);
            m = cortar(d, c, m, 1, i + 1, 1);
            double area = 0;
            for (int k = 0, l = m - 1; k < m; l = k++) area += d[l].v[0] * d[k].v[1] - d[l].v[1] * d[k].v[0];
            if (area) mezclar(s, j, i, s->relleno, fabs(area) * .5);
        }
    }
    return 1;
}

static void rotulos(Plano *s) {
    Escena *e = s->e;
    fz_context *ctx = e->ctx;
    if (!fz_buffer_storage(ctx, s->letras, NULL)) return;
    fz_matrix m = {s->paso, 0, 0, -s->paso, 0, s->alto};
    fz_drop_pixmap(ctx, ejecutar(ctx, e->pag->doc, e->res, s->letras, e->w, e->h, m, 0, s->pix));
    fz_clear_buffer(ctx, s->letras);
}

static int etiqueta(Plano *s, const char *p) {
    const char *ini = p;
    double fs, x, y;
    if (!literal(&p, "BT /F1 ") || !numero(&p, &fs) || fs <= 0 || !operador(&p, "Tf") || !numero(&p, &x) ||
        !numero(&p, &y) || !operador(&p, "Td") || !literal(&p, "("))
        return 0;
    const char *fin = strchr(p, ')');
    if (!fin || strpbrk(p, "(\\") || strcmp(fin, ") Tj ET")) return 0;
    double px = fs * s->paso;
    if (px < .75) {
        // Por debajo de un píxel estimamos la tinta del rótulo por su caja.
        x *= s->paso;
        y = s->alto - y * s->paso;
        caja(s, x, y - .72 * px, x + .53 * px * (fin - p), y, s->relleno, .3);
    } else {
        fz_context *ctx = s->e->ctx;
        if (!fz_buffer_storage(ctx, s->letras, NULL))
            fz_append_printf(ctx, s->letras, "%g %g %g rg ", s->relleno[0] / 255, s->relleno[1] / 255,
                             s->relleno[2] / 255);
        fz_append_string(ctx, s->letras, ini);
        fz_append_string(ctx, s->letras, "\n");
        if (fz_buffer_storage(ctx, s->letras, NULL) > 65536) rotulos(s);
    }
    return 1;
}

static int linea(Plano *s, const char *p) {
    if (!strncmp(p, "BT ", 3)) return !s->pendiente && etiqueta(s, p);
    if (!strcmp(p, "S") && s->pendiente) {
        s->pendiente = 0;
        return 1;
    }
    double x, y, w, h;
    if (!numero(&p, &x)) return 0;
    if (operador(&p, "w")) {
        if (s->pendiente || x <= 0) return 0;
        rotulos(s);
        s->ancho = x * s->paso;
        if (!numero(&p, &x) || !numero(&p, &y) || !numero(&p, &w)) return 0;
        if (operador(&p, "RG") && !*espacios(p)) {
            s->trazo[0] = 255 * x;
            s->trazo[1] = 255 * y;
            s->trazo[2] = 255 * w;
            return x >= 0 && x <= 1 && y >= 0 && y <= 1 && w >= 0 && w <= 1;
        }
        if (!numero(&p, &h) || !operador(&p, "re") || !operador(&p, "S") || w <= 0 || h <= 0) return 0;
        marco(s, x, y, w, h);
        return etiqueta(s, espacios(p));
    }
    if (!numero(&p, &y) || !numero(&p, &w)) return 0;
    if (numero(&p, &h)) {
        if (!operador(&p, "re") || *espacios(p) || s->ancho <= 0 || w <= 0 || h <= 0) return 0;
        marco(s, x, y, w, h);
        s->pendiente = 1;
        return 1;
    }
    if (s->pendiente || x < 0 || x > 1 || y < 0 || y > 1 || w < 0 || w > 1) return 0;
    if (operador(&p, "RG")) {
        rotulos(s);
        s->trazo[0] = 255 * x;
        s->trazo[1] = 255 * y;
        s->trazo[2] = 255 * w;
        if (!numero(&p, &x) || !numero(&p, &y) || !numero(&p, &w) || x < 0 || x > 1 || y < 0 || y > 1 ||
            w < 0 || w > 1)
            return 0;
    }
    if (!operador(&p, "rg")) return 0;
    if (fz_buffer_storage(s->e->ctx, s->letras, NULL)) rotulos(s);
    s->relleno[0] = 255 * x;
    s->relleno[1] = 255 * y;
    s->relleno[2] = 255 * w;
    if (!*espacios(p)) return 1;
    if (!numero(&p, &x) || !numero(&p, &y)) return 0;
    if (operador(&p, "m")) return poligono(s, p, x, y);
    if (!numero(&p, &w) || !numero(&p, &h) || !operador(&p, "re") || !operador(&p, "f") || *espacios(p))
        return 0;
    caja(s, x * s->paso, s->alto - (y + h) * s->paso, (x + w) * s->paso, s->alto - y * s->paso, s->relleno,
         1);
    return 1;
}

static int procesar(Plano *s, fz_stream *flujo, char *buf) {
    size_t resto = 0;
    int primero = 1;
    for (;;) {
        size_t n = fz_read(s->e->ctx, flujo, (unsigned char *)buf + resto, 1048576 - resto);
        if (!n) break;
        size_t total = n + resto;
        if (memchr(buf, 0, total)) return 0;
        char *ini = buf, *fin;
        while ((fin = memchr(ini, '\n', buf + total - ini))) {
            *fin = 0;
            const char *p = ini;
            if (primero && !literal(&p, "1 J 1 j ")) return 0;
            primero = 0;
            if (!linea(s, p)) return 0;
            ini = fin + 1;
        }
        resto = buf + total - ini;
        if (resto > 4096) return 0;
        memmove(buf, ini, resto);
    }
    if (resto || primero || s->pendiente) return 0;
    rotulos(s);
    return 1;
}

fz_pixmap *plano(Escena *e) {
    fz_context *ctx = e->ctx;
    pdf_obj *st = pdf_page_contents(ctx, e->pag);
    if (!es(ctx, pdf_dict_getp(ctx, e->res, "Font/F1"), "BaseFont", "Helvetica") ||
        !es(ctx, st, "Filter", "FlateDecode") || pdf_dict_gets(ctx, st, "DecodeParms"))
        return NULL;
    Plano s = {.e = e, .paso = e->escala, .alto = e->caja.y1 * e->escala};
    fz_stream *flujo = NULL;
    char *buf = NULL;
    int ok = 0;
    fz_var(s);
    fz_var(flujo);
    fz_var(buf);
    fz_try(ctx) {
        flujo = pdf_open_stream(ctx, st);
        buf = fz_malloc(ctx, 1048576);
        s.letras = fz_new_buffer(ctx, 4096);
        s.pix = fz_new_pixmap(ctx, fz_device_rgb(ctx), e->w, e->h, NULL, 0);
        fz_clear_pixmap_with_value(ctx, s.pix, 255);
        ok = procesar(&s, flujo, buf);
    }
    fz_always(ctx) {
        fz_drop_stream(ctx, flujo);
        fz_drop_buffer(ctx, s.letras);
        fz_free(ctx, buf);
    }
    fz_catch(ctx) {
        fz_drop_pixmap(ctx, s.pix);
        fz_rethrow(ctx);
    }
    if (!ok) {
        fz_drop_pixmap(ctx, s.pix);
        return NULL;
    }
    return s.pix;
}
