// Adaptador de SumatraPDF. Protocolo: ver comun.h.
//
// SumatraPDF solo existe para Windows, pero su motor es una copia modificada de MuPDF que va en su repositorio y
// se puede compilar en otros sistemas. Este adaptador la usa con los mismos pasos que src/EngineMupdf.cpp (3.6.1):
//   - abrir: además de contar las páginas, busca una a una las medidas de todas y carga el índice (FinishLoading);
//   - página: antes de dibujarla la recorre entera para extraer texto y enlaces (GetFzPageInfo) y después la
//     dibuja sobre blanco (RenderPage).
// Queda fuera lo que es de la aplicación: la ventana, la caché de mosaicos y las fuentes de Windows.
#include <stdlib.h>
#include <string.h>
#include <mupdf/fitz.h>
#include <mupdf/pdf.h>
#include "comun.h"

#define MEMORIA_MAX (32 * 1024 * 1024)  // kMaxMemoryFileSize: los ficheros menores se cargan enteros en memoria

static fz_stream *abrir_fichero(fz_context *ctx, const char *ruta) {
    FILE *f = fopen(ruta, "rb");
    long long tam = 0;
    if (f) { fseeko(f, 0, SEEK_END); tam = ftello(f); fclose(f); }
    if (tam <= 0 || tam >= MEMORIA_MAX) return fz_open_file(ctx, ruta);
    fz_buffer *buf = fz_read_file(ctx, ruta);
    fz_stream *stm = NULL;
    fz_try(ctx) stm = fz_open_buffer(ctx, buf);
    fz_always(ctx) fz_drop_buffer(ctx, buf);
    fz_catch(ctx) fz_rethrow(ctx);
    return stm;
}

static void medidas_de_todas(fz_context *ctx, pdf_document *pdf, int n) {
    fz_rect *cajas = calloc(n, sizeof *cajas);
    for (int i = 0; i < n; i++) {
        fz_rect caja = {0};
        fz_matrix ctm;
        fz_var(caja);
        fz_try(ctx) {
            pdf_page_obj_transform(ctx, pdf_lookup_page_obj(ctx, pdf, i), &caja, &ctm);
            caja = fz_transform_rect(caja, ctm);
        }
        fz_catch(ctx) {
            fz_report_error(ctx);
            caja = fz_make_rect(0, 0, 612, 792);
        }
        cajas[i] = caja;
    }
    free(cajas);
}

static void texto_y_enlaces(fz_context *ctx, fz_page *page, fz_cookie *cookie) {
    fz_stext_options op;
    fz_stext_page *texto = NULL;
    fz_device *dev = NULL;
    memset(&op, 0, sizeof op);
    op.flags = FZ_STEXT_PRESERVE_IMAGES;
    fz_var(texto);
    fz_var(dev);
    fz_try(ctx) {
        texto = fz_new_stext_page(ctx, fz_bound_page(ctx, page));
        dev = fz_new_stext_device(ctx, texto, &op);
        fz_run_page_contents(ctx, page, dev, fz_identity, cookie);
        fz_close_device(ctx, dev);
    }
    fz_always(ctx) {
        fz_drop_device(ctx, dev);
        fz_drop_stext_page(ctx, texto);
    }
    fz_catch(ctx) fz_report_error(ctx);
    fz_try(ctx) fz_drop_link(ctx, fz_load_links(ctx, page));
    fz_catch(ctx) fz_report_error(ctx);
}

int main(int argc, char **argv) {
    if (argc < 5) {
        fprintf(stderr, "uso: %s FICHERO LADO_PX PREFIJO PAGINA [PAGINA...]\n", argv[0]);
        return 2;
    }
    const char *fichero = argv[1], *prefijo = argv[3];
    int lado = atoi(argv[2]);
    evento_motor("SumatraPDF", SUMATRA_VERSION);

    fz_context *ctx = fz_new_context(NULL, NULL, FZ_STORE_DEFAULT);
    if (!ctx) { evento_error("abrir", 0, "no se pudo crear el contexto"); return 1; }
    fz_register_document_handlers(ctx);

    fz_document *doc = NULL;
    fz_stream *stm = NULL;
    int n = 0;
    fz_var(stm);
    double t = ahora();
    fz_try(ctx) {
        stm = abrir_fichero(ctx, fichero);
        doc = fz_open_document_with_stream(ctx, fichero, stm);
        n = fz_count_pages(ctx, doc);
    }
    fz_always(ctx) fz_drop_stream(ctx, stm);
    fz_catch(ctx) {
        evento_error("abrir", 0, fz_caught_message(ctx));
        return 1;
    }
    medidas_de_todas(ctx, pdf_specifics(ctx, doc), n);
    fz_outline *indice = NULL;
    fz_var(indice);
    fz_try(ctx) indice = fz_load_outline(ctx, doc);
    fz_catch(ctx) fz_report_error(ctx);
    evento_abrir(ahora() - t, n);

    int fallos = 0;
    for (int i = 4; i < argc; i++) {
        int p = atoi(argv[i]);
        if (p < 1 || p > n) { evento_error("pagina", p, "la página no existe"); fallos++; continue; }
        fz_page *page = NULL;
        fz_pixmap *pix = NULL;
        fz_device *dev = NULL;
        fz_cookie cookie = {0};
        fz_rect r = fz_empty_rect;
        fz_var(page);
        fz_var(pix);
        fz_var(dev);
        t = ahora();
        fz_try(ctx) {
            page = fz_load_page(ctx, doc, p - 1);
            texto_y_enlaces(ctx, page, &cookie);
            fz_set_aa_level(ctx, 8);
            r = fz_bound_page(ctx, page);
            double w = r.x1 - r.x0, h = r.y1 - r.y0;
            float escala = (float)(lado / (w > h ? w : h));
            fz_matrix ctm = fz_concat(fz_translate(-r.x0, -r.y0), fz_scale(escala, escala));
            pix = fz_new_pixmap_with_bbox(ctx, fz_device_rgb(ctx), fz_round_rect(fz_transform_rect(r, ctm)), NULL, 1);
            fz_clear_pixmap_with_value(ctx, pix, 0xff);
            dev = fz_new_draw_device(ctx, ctm, pix);
            pdf_run_page_with_usage(ctx, pdf_page_from_fz_page(ctx, page), dev, fz_identity, "View", &cookie);
            fz_close_device(ctx, dev);
        }
        fz_always(ctx) fz_drop_device(ctx, dev);
        fz_catch(ctx) {
            evento_error("pagina", p, fz_caught_message(ctx));
            fallos++;
            fz_drop_pixmap(ctx, pix);
            fz_drop_page(ctx, page);
            continue;
        }
        evento_pagina(p, ahora() - t, r.x1 - r.x0, r.y1 - r.y0, pix->w, pix->h);
        char ruta[4096];
        ruta_ppm(ruta, sizeof ruta, prefijo, p);
        FILE *f = fopen(ruta, "wb");
        if (f) {  // RGBA sobre fondo blanco opaco: basta con quitar el canal alfa
            fprintf(f, "P6\n%d %d\n255\n", pix->w, pix->h);
            for (int y = 0; y < pix->h; y++)
                for (int x = 0; x < pix->w; x++)
                    fwrite(pix->samples + y * pix->stride + x * pix->n, 1, 3, f);
            fclose(f);
        }
        fz_drop_pixmap(ctx, pix);
        fz_drop_page(ctx, page);
    }
    fz_drop_outline(ctx, indice);
    fz_drop_document(ctx, doc);
    fz_drop_context(ctx);
    return fallos ? 1 : 0;
}
