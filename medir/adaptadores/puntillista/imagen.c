// Reducción de imágenes RGB de página completa por áreas enteras.
// Las dimensiones de entrada no se multiplican entre sí en 32 bits.
#include "pdf.h"
#include <zlib.h>

static int reducir(fz_context *ctx, fz_stream *flujo, z_stream *z, unsigned char *entrada,
                   unsigned char *banda, uint32_t *suma, int w, int h, fz_pixmap *pix) {
    int anterior = 0, estado = Z_OK;
    for (int y = 0; y < pix->h; y++) {
        int fin = ((int64_t)(y + 1) * h + pix->h / 2) / pix->h;
        int filas = fin - anterior;
        anterior = fin;
        memset(suma, 0, 3 * w * sizeof *suma);
        for (int j = 0; j < filas;) {
            int n = filas - j > 16 ? 16 : filas - j;
            z->next_out = banda;
            z->avail_out = 3 * w * n;
            while (z->avail_out) {
                if (estado != Z_OK) return 0;
                if (!z->avail_in) {
                    z->next_in = entrada;
                    z->avail_in = fz_read(ctx, flujo, entrada, 1 << 20);
                    if (!z->avail_in) return 0;
                }
                estado = inflate(z, Z_NO_FLUSH);
            }
            for (int f = 0; f < n; f++) {
                const unsigned char *restrict fila = banda + 3 * w * f;
                for (int x = 0; x < 3 * w; x++) suma[x] += fila[x];
            }
            j += n;
        }
        unsigned char *dst = pix->samples + y * pix->stride;
        int ini = 0;
        for (int x = 0; x < pix->w; x++) {
            int limite = ((int64_t)(x + 1) * w + pix->w / 2) / pix->w;
            uint64_t area = (uint64_t)(limite - ini) * filas;
            uint64_t rgb[3] = {0};
            for (; ini < limite; ++ini)
                for (int k = 0; k < 3; ++k) rgb[k] += suma[3 * ini + k];
            for (int k = 0; k < 3; ++k) *dst++ = (rgb[k] + area / 2) / area;
        }
    }
    // Comprobar el final y la suma de control incluso cuando el último
    // bloque llenó exactamente el búfer.
    while (estado == Z_OK) {
        if (!z->avail_in) {
            z->next_in = entrada;
            z->avail_in = fz_read(ctx, flujo, entrada, 1 << 20);
        }
        z->next_out = banda;
        z->avail_out = 1;
        estado = inflate(z, Z_NO_FLUSH);
        if (!z->avail_out) return 0;
    }
    return estado == Z_STREAM_END;
}

fz_pixmap *imagen(Escena *e) {
    fz_context *ctx = e->ctx;
    char nombre[64];
    double a, d;
    int fin = 0;
    if (sscanf(e->ops, " q %lf 0 0 %lf 0 0 cm /%63s Do Q %n", &a, &d, nombre, &fin) != 3 || !fin ||
        e->ops[fin] || !igual(a, e->caja.x1) || !igual(d, e->caja.y1))
        return NULL;
    pdf_obj *obj = pdf_dict_gets(ctx, pdf_dict_get(ctx, e->res, PDF_NAME(XObject)), nombre);
    int w = entero(ctx, obj, "Width"), h = entero(ctx, obj, "Height");
    if (!pdf_is_stream(ctx, obj) || w < 2 * e->w || h < 2 * e->h || w > 1000000 || h > 1000000 ||
        !es(ctx, obj, "Subtype", "Image") || !es(ctx, obj, "ColorSpace", "DeviceRGB") ||
        entero(ctx, obj, "BitsPerComponent") != 8 || !es(ctx, obj, "Filter", "FlateDecode") ||
        !pdf_dict_get_bool(ctx, obj, PDF_NAME(Interpolate)) || pdf_dict_gets(ctx, obj, "DecodeParms") ||
        pdf_dict_gets(ctx, obj, "Decode") || pdf_dict_gets(ctx, obj, "SMask") ||
        pdf_dict_gets(ctx, obj, "Mask") || pdf_dict_gets(ctx, obj, "OC"))
        return NULL;
    fz_pixmap *pix = NULL;
    fz_stream *flujo = NULL;
    unsigned char *mem = NULL;
    z_stream z = {0};
    fz_var(pix);
    fz_var(flujo);
    fz_var(mem);
    fz_var(z);
    fz_try(ctx) {
        flujo = pdf_open_raw_stream(ctx, obj);
        pix = fz_new_pixmap(ctx, fz_device_rgb(ctx), e->w, e->h, NULL, 0);
        mem = fz_malloc(ctx, (1 << 20) + 60 * w);
        if (inflateInit(&z) != Z_OK ||
            !reducir(ctx, flujo, &z, mem, mem + (1 << 20), (uint32_t *)(mem + (1 << 20) + 48 * w), w, h, pix))
            fz_throw(ctx, FZ_ERROR_FORMAT, "Imagen RGB incompleta");
    }
    fz_always(ctx) {
        inflateEnd(&z);
        fz_drop_stream(ctx, flujo);
        fz_free(ctx, mem);
    }
    fz_catch(ctx) {
        fz_drop_pixmap(ctx, pix);
        fz_rethrow(ctx);
    }
    return pix;
}
