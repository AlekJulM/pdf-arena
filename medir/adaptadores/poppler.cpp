// Adaptador de Poppler (el motor de Evince, Okular, pdftoppm...), vía poppler-cpp. Protocolo: ver comun.h.
// Se compila con `medir/arena.py compilar` usando pkg-config poppler-cpp.
#include <cstdlib>
#include <memory>
#include <string>
#include <poppler-document.h>
#include <poppler-page.h>
#include <poppler-page-renderer.h>
#include <poppler-image.h>
#include <poppler-version.h>
#include "comun.h"

int main(int argc, char **argv) {
    if (argc < 5) {
        fprintf(stderr, "uso: %s FICHERO LADO_PX PREFIJO PAGINA [PAGINA...]\n", argv[0]);
        return 2;
    }
    const char *fichero = argv[1], *prefijo = argv[3];
    int lado = atoi(argv[2]);
    evento_motor("Poppler", poppler::version_string().c_str());

    double t = ahora();
    std::unique_ptr<poppler::document> doc(poppler::document::load_from_file(fichero));
    if (!doc) { evento_error("abrir", 0, "no se pudo abrir el documento"); return 1; }
    int n = doc->pages();
    evento_abrir(ahora() - t, n);

    poppler::page_renderer rend;
    rend.set_render_hints(poppler::page_renderer::antialiasing | poppler::page_renderer::text_antialiasing);
    rend.set_image_format(poppler::image::format_rgb24);

    int fallos = 0;
    for (int i = 4; i < argc; i++) {
        int p = atoi(argv[i]);
        if (p < 1 || p > n) { evento_error("pagina", p, "la página no existe"); fallos++; continue; }
        t = ahora();
        std::unique_ptr<poppler::page> pag(doc->create_page(p - 1));
        if (!pag) { evento_error("pagina", p, "no se pudo cargar la página"); fallos++; continue; }
        poppler::rectf r = pag->page_rect(poppler::crop_box);
        double w = r.width(), h = r.height();
        poppler::page::orientation_enum o = pag->orientation();
        if (o == poppler::page::landscape || o == poppler::page::seascape) std::swap(w, h);
        double dpi = 72.0 * lado / (w > h ? w : h);
        poppler::image img = rend.render_page(pag.get(), dpi, dpi);
        if (!img.is_valid()) { evento_error("pagina", p, "render_page no devuelve imagen"); fallos++; continue; }
        evento_pagina(p, ahora() - t, w, h, img.width(), img.height());
        char ruta[4096];
        ruta_ppm(ruta, sizeof ruta, prefijo, p);
        img.save(ruta, "pnm");
    }
    return fallos ? 1 : 0;
}
