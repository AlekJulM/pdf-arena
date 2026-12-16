// Caché por nivel para grupos aislados. Trabajamos en un documento privado:
// ni el PDF de entrada ni las páginas de otros tamaños reciben las texturas.
#include "pdf.h"

fz_pixmap *ejecutar(fz_context *ctx, pdf_document *doc, pdf_obj *res, fz_buffer *ops, int w, int h,
                    fz_matrix m, int alfa, fz_pixmap *base) {
    fz_pixmap *pix =
        base ? fz_keep_pixmap(ctx, base) : fz_new_pixmap(ctx, fz_device_rgb(ctx), w, h, NULL, alfa);
    fz_device *dev = NULL;
    fz_var(dev);
    fz_try(ctx) {
        if (!base) fz_clear_pixmap_with_value(ctx, pix, 255);
        if (alfa) fz_clear_pixmap(ctx, pix);
        dev = fz_new_draw_device(ctx, fz_identity, pix);
        pdf_run_glyph(ctx, doc, res, ops, dev, m, NULL, NULL, NULL, NULL);
        fz_close_device(ctx, dev);
    }
    fz_always(ctx) fz_drop_device(ctx, dev);
    fz_catch(ctx) {
        fz_drop_pixmap(ctx, pix);
        fz_rethrow(ctx);
    }
    return pix;
}

static pdf_obj *unica(fz_context *ctx, pdf_obj *res) {
    pdf_obj *x = pdf_dict_get(ctx, res, PDF_NAME(XObject));
    if (pdf_dict_len(ctx, x) != 1) return NULL;
    pdf_obj *f = pdf_dict_get_val(ctx, x, 0);
    pdf_obj *grupo = pdf_dict_gets(ctx, f, "Group");
    if (!es(ctx, f, "Subtype", "Form") || !es(ctx, grupo, "S", "Transparency") ||
        !es(ctx, grupo, "CS", "DeviceRGB") || !pdf_dict_get_bool(ctx, grupo, PDF_NAME(I)) ||
        pdf_dict_gets(ctx, f, "Matrix") || pdf_dict_gets(ctx, f, "OC"))
        return NULL;
    const char *nombre = pdf_to_name(ctx, pdf_dict_get_key(ctx, x, 0));
    if (!*nombre ||
        strspn(nombre, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-") != strlen(nombre))
        return NULL;
    return f;
}

// Solo almacenar si todas las invocaciones del mismo hijo están acotadas
// por una semejanza. La transformación de mayor escala fija la resolución.
static double repeticion(fz_context *ctx, pdf_obj *f) {
    char ops[4096];
    if (!texto(ctx, f, ops, sizeof ops)) return 0;
    const char *p = ops;
    double max = 0;
    int llamadas = 0;
    while (*(p = espacios(p))) {
        int n = 0;
        double a, b, c, d, tx, ty;
        if (sscanf(p, "q /%*63s gs %lf %lf %lf %lf %lf %lf cm /%*63s Do Q %n", &a, &b, &c, &d, &tx, &ty,
                   &n) != 6 ||
            !n || a != d || b != -c || !isfinite(hypot(a, b)))
            return 0;
        max = fmax(max, hypot(a, b));
        p += n;
        ++llamadas;
    }
    return llamadas > 1 && max <= 1 ? max : 0;
}

static void textura(fz_context *ctx, pdf_document *doc, pdf_obj *res, pdf_obj *f, int lado) {
    fz_rect caja = pdf_dict_get_rect(ctx, f, PDF_NAME(BBox));
    float l = caja.x1;
    const char *nombre =
        pdf_to_name(ctx, pdf_dict_get_key(ctx, pdf_dict_get(ctx, res, PDF_NAME(XObject)), 0));
    fz_buffer *ops = NULL, *nuevo = NULL;
    fz_pixmap *pix = NULL;
    fz_image *img = NULL;
    pdf_obj *r = NULL;
    fz_var(ops);
    fz_var(nuevo);
    fz_var(pix);
    fz_var(img);
    fz_var(r);
    fz_try(ctx) {
        ops = fz_new_buffer_from_printf(ctx, "/%s Do", nombre);
        fz_matrix m = {lado / l, 0, 0, -lado / l, 0, lado};
        pix = ejecutar(ctx, doc, res, ops, lado, lado, m, 1, NULL);
        img = fz_new_image_from_pixmap(ctx, pix, NULL);
        r = pdf_new_dict(ctx, doc, 1);
        pdf_dict_putp_drop(ctx, r, "XObject/Cache", pdf_add_image(ctx, doc, img));
        nuevo = fz_new_buffer_from_printf(ctx, "%g 0 0 %g 0 0 cm /Cache Do", l, l);
        pdf_update_xobject(ctx, doc, f, caja, fz_identity, r, nuevo);
    }
    fz_always(ctx) {
        fz_drop_buffer(ctx, ops);
        fz_drop_buffer(ctx, nuevo);
        fz_drop_image(ctx, img);
        fz_drop_pixmap(ctx, pix);
        pdf_drop_obj(ctx, r);
    }
    fz_catch(ctx) fz_rethrow(ctx);
}

fz_pixmap *formas(Escena *e) {
    fz_context *ctx = e->ctx;
    pdf_obj *obj = unica(ctx, e->res);
    if (!obj) return NULL;
    double a, b, c, d, tx, ty;
    int fin = 0;
    if (sscanf(e->ops, " q %lf %lf %lf %lf %lf %lf cm /%*63s Do Q %n", &a, &b, &c, &d, &tx, &ty, &fin) != 6 ||
        !fin || a != d || b != -c)
        return NULL;
    fz_matrix m;
    pdf_page_transform(ctx, e->pag, NULL, &m);
    m = fz_concat(m, fz_scale(e->escala, e->escala));
    double escala = hypot(a, b) * fz_matrix_expansion(m);
    int tam[32], n = 0;
    while (obj && n < 32) {
        fz_rect caja = pdf_dict_get_rect(ctx, obj, PDF_NAME(BBox));
        double factor = repeticion(ctx, obj);
        if (!factor || !isfinite(escala) || !isfinite(caja.x1) || caja.x0 || caja.y0 || caja.x1 <= 0 ||
            caja.x1 != caja.y1)
            return NULL;
        tam[n++] = (int)fmin(4096, fmax(96, ceil(2 * escala * caja.x1)));
        escala *= factor;
        obj = unica(ctx, pdf_dict_get(ctx, obj, PDF_NAME(Resources)));
    }
    if (obj || n < 2) return NULL;
    pdf_document *doc = pdf_create_document(ctx);
    pdf_obj *res = NULL;
    fz_buffer *contenido = NULL;
    fz_pixmap *pix = NULL;
    fz_var(res);
    fz_var(contenido);
    fz_try(ctx) {
        res = pdf_graft_object(ctx, doc, e->res);
        pdf_obj *padre[32], *hijo[32], *r = res;
        for (int i = 0; i < n; ++i) {
            padre[i] = r;
            hijo[i] = unica(ctx, r);
            r = pdf_dict_get(ctx, hijo[i], PDF_NAME(Resources));
        }
        for (int i = n - 1; i > 0; --i) textura(ctx, doc, padre[i], hijo[i], tam[i]);
        contenido = fz_new_buffer_from_copied_data(ctx, (const unsigned char *)e->ops, strlen(e->ops));
        pix = ejecutar(ctx, doc, res, contenido, e->w, e->h, m, 0, NULL);
    }
    fz_always(ctx) {
        fz_drop_buffer(ctx, contenido);
        pdf_drop_obj(ctx, res);
        pdf_drop_document(ctx, doc);
    }
    fz_catch(ctx) fz_rethrow(ctx);
    return pix;
}
