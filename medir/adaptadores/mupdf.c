// Adaptador de MuPDF (el motor de zathura-pdf-mupdf, PyMuPDF...; SumatraPDF usa una copia modificada: ver sumatrapdf.c). Protocolo: ver comun.h.
// Se compila con `medir/arena.py compilar` contra las librerías estáticas que deja `make` en build/release.
#include <stdlib.h>
#include <mupdf/fitz.h>
#include "comun.h"

int main(int argc, char **argv) {
    if (argc < 5) {
        fprintf(stderr, "uso: %s FICHERO LADO_PX PREFIJO PAGINA [PAGINA...]\n", argv[0]);
        return 2;
    }
    const char *fichero = argv[1], *prefijo = argv[3];
    int lado = atoi(argv[2]);
    evento_motor("MuPDF", FZ_VERSION);

    fz_context *ctx = fz_new_context(NULL, NULL, FZ_STORE_DEFAULT);
    if (!ctx) { evento_error("abrir", 0, "no se pudo crear el contexto"); return 1; }
    fz_register_document_handlers(ctx);

    fz_document *doc = NULL;
    int n = 0;
    double t = ahora();
    fz_try(ctx) {
        doc = fz_open_document(ctx, fichero);
        n = fz_count_pages(ctx, doc);
    }
    fz_catch(ctx) {
        evento_error("abrir", 0, fz_caught_message(ctx));
        return 1;
    }
    evento_abrir(ahora() - t, n);

    int fallos = 0;
    for (int i = 4; i < argc; i++) {
        int p = atoi(argv[i]);
        if (p < 1 || p > n) { evento_error("pagina", p, "la página no existe"); fallos++; continue; }
        fz_page *page = NULL;
        fz_pixmap *pix = NULL;
        fz_rect r = fz_empty_rect;
        t = ahora();
        fz_try(ctx) {
            page = fz_load_page(ctx, doc, p - 1);
            r = fz_bound_page(ctx, page);  // con /Rotate y /UserUnit aplicados
            double w = r.x1 - r.x0, h = r.y1 - r.y0;
            float escala = (float)(lado / (w > h ? w : h));
            pix = fz_new_pixmap_from_page(ctx, page, fz_scale(escala, escala), fz_device_rgb(ctx), 0);
        }
        fz_catch(ctx) {
            evento_error("pagina", p, fz_caught_message(ctx));
            fallos++;
            fz_drop_page(ctx, page);
            continue;
        }
        evento_pagina(p, ahora() - t, r.x1 - r.x0, r.y1 - r.y0, pix->w, pix->h);
        char ruta[4096];
        ruta_ppm(ruta, sizeof ruta, prefijo, p);
        fz_try(ctx) fz_save_pixmap_as_pnm(ctx, pix, ruta);
        fz_catch(ctx) {}
        fz_drop_pixmap(ctx, pix);
        fz_drop_page(ctx, page);
    }
    fz_drop_document(ctx, doc);
    fz_drop_context(ctx);
    return fallos ? 1 : 0;
}
