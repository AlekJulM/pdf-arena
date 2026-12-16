// Mallas de Gouraud plegadas. Cada trabajador recibe filas consecutivas
// y un plano RGBA privado. Al reducir gana la última cara, sin ordenar por z.
#include "pdf.h"

typedef struct {
    float x, y;
    unsigned char rgb[3];
} Vertice;

typedef struct {
    int w, h, n, filas, partes;
    double x, y, dx, dy;
    const unsigned char *datos;
    unsigned char *planos, *salida;
} Rejilla;

static Vertice vertice(const Rejilla *s, const unsigned char *v) {
    return (Vertice){
        s->x + s->dx * (v[0] * 256 + v[1]), s->y + s->dy * (v[2] * 256 + v[3]), {v[4], v[5], v[6]}};
}

static inline void cara(unsigned char *dst, int w, int h, Vertice a, Vertice b, Vertice c) {
    int x0 = fmaxf(0, ceilf(fminf(a.x, fminf(b.x, c.x)))),
        x1 = fminf(w - 1, floorf(fmaxf(a.x, fmaxf(b.x, c.x))));
    if (x1 < x0) return;
    int y0 = fmaxf(0, ceilf(fminf(a.y, fminf(b.y, c.y)))),
        y1 = fminf(h - 1, floorf(fmaxf(a.y, fmaxf(b.y, c.y))));
    if (y1 < y0) return;
    float bx = b.x - a.x, by = b.y - a.y, cx = c.x - a.x, cy = c.y - a.y;
    float det = bx * cy - cx * by;
    if (det == 0) return;
    float inv = 1 / det;
    for (int y = y0; y <= y1; ++y)
        for (int x = x0; x <= x1; ++x) {
            float u = ((x - a.x) * cy - (y - a.y) * cx) * inv;
            float v = ((y - a.y) * bx - (x - a.x) * by) * inv;
            if (u < 0 || v < 0 || u + v > 1) continue;
            unsigned char *p = dst + 4 * (y * w + x);
            for (int k = 0; k < 3; k++)
                p[k] =
                    (unsigned char)(a.rgb[k] + u * (b.rgb[k] - a.rgb[k]) + v * (c.rgb[k] - a.rgb[k]) + .5f);
            p[3] = 255;
        }
}

static void tramo(void *datos, size_t k) {
    Rejilla *s = datos;
    unsigned char *dst = s->planos + 4 * k * s->w * s->h;
    size_t ancho = 7 * s->n;
    int fin = (s->filas - 1) * (k + 1) / s->partes;
    for (int j = (s->filas - 1) * k / s->partes; j < fin; j++) {
        const unsigned char *v = s->datos + j * ancho;
        Vertice a = vertice(s, v), c = vertice(s, v + ancho);
        for (int i = 1; i < s->n; i++) {
            v += 7;
            Vertice b = vertice(s, v), d = vertice(s, v + ancho);
            cara(dst, s->w, s->h, a, b, c);
            cara(dst, s->w, s->h, b, d, c);
            a = b;
            c = d;
        }
    }
}

static void unir(void *datos, size_t y) {
    Rejilla *s = datos;
    for (int i = y * s->w; i < (int)(y + 1) * s->w; i++) {
        const unsigned char *p = s->planos + 4 * i;
        for (int j = s->partes - 1; j >= 0; --j) {
            const unsigned char *q = p + 4 * j * s->w * s->h;
            if (q[3] || !j) {
                memcpy(s->salida + 4 * i, q, 4);
                break;
            }
        }
    }
}

static fz_pixmap *rejilla(Escena *e, pdf_obj *sh, double escala) {
    fz_context *ctx = e->ctx;
    int n = entero(ctx, sh, "VerticesPerRow");
    double d[10];
    if (n < 2 || n > 65536 || entero(ctx, sh, "ShadingType") != 5 ||
        entero(ctx, sh, "BitsPerCoordinate") != 16 || entero(ctx, sh, "BitsPerComponent") != 8 ||
        !es(ctx, sh, "ColorSpace", "DeviceRGB") || pdf_dict_gets(ctx, sh, "Function") ||
        pdf_dict_gets(ctx, sh, "DecodeParms") || pdf_dict_gets(ctx, sh, "BBox") ||
        pdf_dict_gets(ctx, sh, "Background") || !lista(ctx, pdf_dict_gets(ctx, sh, "Decode"), d, 10))
        return NULL;
    for (int i = 4; i < 10; i++)
        if (d[i] != i % 2) return NULL;
    for (int i = 0; i < 4; i++)
        if (fabs(d[i] * escala) > 1e6) return NULL;
    size_t cap = 128 * 1024 * 1024;
    int64_t longitud = pdf_dict_get_int64(ctx, sh, PDF_NAME(Length));
    if (longitud <= 0 || (uint64_t)longitud > cap) return NULL;
    char *buf = fz_malloc(ctx, cap);
    unsigned char *planos = NULL;
    fz_pixmap *pix = NULL;
    fz_var(planos);
    fz_try(ctx) {
        size_t len = leer(ctx, sh, buf, cap);
        if (len >= 14u * n && len % (7 * n) == 0) {
            Rejilla s = {.w = e->w, .h = e->h, .n = n, .filas = len / (7 * n), .datos = (unsigned char *)buf};
            s.partes = fmin(8, 16777216 / (e->w * e->h));
            s.x = d[0] * escala - .5;
            s.dx = (d[1] - d[0]) * escala / 65535;
            s.y = e->caja.y1 * e->escala - d[2] * escala - .5;
            s.dy = (d[2] - d[3]) * escala / 65535;
            s.planos = planos = fz_calloc(ctx, 4 * s.partes * e->w * e->h, 1);
            pix = fz_new_pixmap(ctx, fz_device_rgb(ctx), e->w, e->h, NULL, 1);
            s.salida = pix->samples;
            paralelo(s.partes, &s, tramo);
            paralelo(s.h, &s, unir);
        }
    }
    fz_always(ctx) {
        fz_free(ctx, buf);
        fz_free(ctx, planos);
    }
    fz_catch(ctx) fz_rethrow(ctx);
    return pix;
}

static fz_pixmap *mezclar(fz_context *ctx, fz_pixmap *base, fz_pixmap *capa, float alfa) {
    fz_image *a = NULL, *b = NULL;
    fz_device *dev = NULL;
    fz_var(a);
    fz_var(b);
    fz_var(dev);
    fz_pixmap *pix = fz_new_pixmap(ctx, fz_device_rgb(ctx), base->w, base->h, NULL, 0);
    fz_try(ctx) {
        fz_matrix m = fz_scale(base->w, base->h);
        fz_rect caja = {0, 0, base->w, base->h};
        a = fz_new_image_from_pixmap(ctx, base, NULL);
        b = fz_new_image_from_pixmap(ctx, capa, NULL);
        fz_clear_pixmap_with_value(ctx, pix, 255);
        dev = fz_new_draw_device(ctx, fz_identity, pix);
        fz_fill_image(ctx, dev, a, m, 1, fz_default_color_params);
        float fondo[3] = {0};
        fz_begin_mask(ctx, dev, caja, 1, fz_device_rgb(ctx), fondo, fz_default_color_params);
        fz_fill_image(ctx, dev, a, m, 1, fz_default_color_params);
        fz_end_mask(ctx, dev);
        fz_begin_group(ctx, dev, caja, fz_device_rgb(ctx), 1, 0, FZ_BLEND_HUE, alfa);
        fz_fill_image(ctx, dev, b, m, 1, fz_default_color_params);
        fz_end_group(ctx, dev);
        fz_pop_clip(ctx, dev);
        fz_close_device(ctx, dev);
    }
    fz_always(ctx) {
        fz_drop_device(ctx, dev);
        fz_drop_image(ctx, a);
        fz_drop_image(ctx, b);
    }
    fz_catch(ctx) {
        fz_drop_pixmap(ctx, pix);
        fz_rethrow(ctx);
    }
    return pix;
}

fz_pixmap *mallas(Escena *e) {
    if (e->w * e->h > 16000000) return NULL;
    fz_context *ctx = e->ctx;
    char ga[64], gb[64], a[64], b[64], mascara[64], ops[512];
    int fin = 0;
    double x, y, u, v;
    if (sscanf(e->ops,
               " q /%63s gs %lf 0 0 %lf 0 0 cm /%63s sh Q q /%63s gs %lf 0 0 %lf 0 0 cm /%63s sh Q %n", ga,
               &x, &y, a, gb, &u, &v, b, &fin) != 8 ||
        !fin || e->ops[fin] || x != y || u != v || x <= 0 || u <= 0 || !isfinite(x) || !isfinite(u))
        return NULL;
    pdf_obj *gs = pdf_dict_gets(ctx, e->res, "ExtGState");
    pdf_obj *g1 = pdf_dict_gets(ctx, gs, ga), *g2 = pdf_dict_gets(ctx, gs, gb);
    pdf_obj *mask = pdf_dict_gets(ctx, g2, "SMask"), *form = pdf_dict_gets(ctx, mask, "G");
    pdf_obj *sh = pdf_dict_gets(ctx, e->res, "Shading"), *sa = pdf_dict_gets(ctx, sh, a),
            *sb = pdf_dict_gets(ctx, sh, b);
    double mx, my, bb[4];
    if (!lista(ctx, pdf_dict_gets(ctx, form, "BBox"), bb, 4) || bb[0] > 0 || bb[1] > 0 ||
        bb[2] < e->caja.x1 || bb[3] < e->caja.y1 ||
        !es(ctx, pdf_dict_gets(ctx, form, "Group"), "CS", "DeviceRGB") || pdf_dict_gets(ctx, mask, "TR") ||
        pdf_dict_gets(ctx, mask, "BC") || pdf_dict_len(ctx, g2) != 4)
        return NULL;
    fin = 0;
    if (!es(ctx, g1, "BM", "Normal") || pdf_dict_len(ctx, g1) != 2 || !es(ctx, g2, "BM", "Hue") ||
        !es(ctx, mask, "S", "Luminosity") || pdf_dict_gets(ctx, form, "Matrix") ||
        !texto(ctx, form, ops, sizeof ops) ||
        sscanf(ops, "%lf 0 0 %lf 0 0 cm /%63s sh %n", &mx, &my, mascara, &fin) != 3 || !fin || ops[fin] ||
        mx != x || my != y || !pdf_to_num(ctx, sa) ||
        pdf_to_num(ctx, pdf_dict_gets(ctx, pdf_dict_getp(ctx, form, "Resources/Shading"), mascara)) !=
            pdf_to_num(ctx, sa))
        return NULL;
    float alfa = pdf_to_real(ctx, pdf_dict_gets(ctx, g2, "ca"));
    if (!(alfa > 0 && alfa <= 1)) return NULL;
    fz_pixmap *p = NULL, *q = NULL, *pix = NULL;
    fz_var(p);
    fz_var(q);
    fz_try(ctx) {
        p = rejilla(e, sa, x * e->escala);
        if (p) q = rejilla(e, sb, u * e->escala);
        if (q) pix = mezclar(ctx, p, q, alfa);
    }
    fz_always(ctx) {
        fz_drop_pixmap(ctx, p);
        fz_drop_pixmap(ctx, q);
    }
    fz_catch(ctx) fz_rethrow(ctx);
    return pix;
}
