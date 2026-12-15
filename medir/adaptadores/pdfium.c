// Adaptador de PDFium (el motor de Chrome y Edge). Protocolo: ver comun.h.
// Se compila con `medir/arena.py compilar` contra https://github.com/bblanchon/pdfium-binaries
#include <stdlib.h>
#include <string.h>
#include "fpdfview.h"
#include "comun.h"

#ifndef PDFIUM_VERSION
#define PDFIUM_VERSION "?"
#endif

static const char *error_pdfium(unsigned long e) {
    switch (e) {
        case FPDF_ERR_SUCCESS: return "falla sin dar error (FPDF_GetLastError = 0)";
        case FPDF_ERR_FILE: return "no se pudo abrir el fichero";
        case FPDF_ERR_FORMAT: return "formato no reconocido o corrupto";
        case FPDF_ERR_PASSWORD: return "requiere contraseña";
        case FPDF_ERR_SECURITY: return "esquema de seguridad no soportado";
        case FPDF_ERR_PAGE: return "página no encontrada o con contenido erróneo";
        default: return "error desconocido";
    }
}

static void guardar_ppm(const char *ruta, FPDF_BITMAP bmp, int w, int h) {
    FILE *f = fopen(ruta, "wb");
    if (!f) return;
    const unsigned char *buf = FPDFBitmap_GetBuffer(bmp);
    int stride = FPDFBitmap_GetStride(bmp);
    unsigned char *fila = malloc((size_t)w * 3);
    fprintf(f, "P6\n%d %d\n255\n", w, h);
    for (int y = 0; y < h; y++) {
        const unsigned char *p = buf + (size_t)y * stride;
        for (int x = 0; x < w; x++) {  // BGRA -> RGB
            fila[x * 3] = p[x * 4 + 2]; fila[x * 3 + 1] = p[x * 4 + 1]; fila[x * 3 + 2] = p[x * 4];
        }
        fwrite(fila, 1, (size_t)w * 3, f);
    }
    free(fila);
    fclose(f);
}

int main(int argc, char **argv) {
    if (argc < 5) {
        fprintf(stderr, "uso: %s FICHERO LADO_PX PREFIJO PAGINA [PAGINA...]\n", argv[0]);
        return 2;
    }
    const char *fichero = argv[1], *prefijo = argv[3];
    int lado = atoi(argv[2]);
    evento_motor("PDFium", PDFIUM_VERSION);

    FPDF_LIBRARY_CONFIG cfg = {0};
    cfg.version = 2;
    FPDF_InitLibraryWithConfig(&cfg);

    double t = ahora();
    FPDF_DOCUMENT doc = FPDF_LoadDocument(fichero, NULL);
    if (!doc) { evento_error("abrir", 0, error_pdfium(FPDF_GetLastError())); return 1; }
    int n = FPDF_GetPageCount(doc);
    evento_abrir(ahora() - t, n);

    int fallos = 0;
    for (int i = 4; i < argc; i++) {
        int p = atoi(argv[i]);
        if (p < 1 || p > n) { evento_error("pagina", p, "la página no existe"); fallos++; continue; }
        t = ahora();
        FPDF_PAGE pag = FPDF_LoadPage(doc, p - 1);
        if (!pag) { evento_error("pagina", p, error_pdfium(FPDF_GetLastError())); fallos++; continue; }
        double w = FPDF_GetPageWidthF(pag), h = FPDF_GetPageHeightF(pag);  // ya con /Rotate aplicado
        int wpx, hpx;
        encajar(w, h, lado, &wpx, &hpx);
        FPDF_BITMAP bmp = FPDFBitmap_Create(wpx, hpx, 0);
        if (!bmp) { evento_error("pagina", p, "no se pudo crear el bitmap"); fallos++; FPDF_ClosePage(pag); continue; }
        FPDFBitmap_FillRect(bmp, 0, 0, wpx, hpx, 0xFFFFFFFF);
        FPDF_RenderPageBitmap(bmp, pag, 0, 0, wpx, hpx, 0, FPDF_ANNOT);
        evento_pagina(p, ahora() - t, w, h, wpx, hpx);
        char ruta[4096];
        ruta_ppm(ruta, sizeof ruta, prefijo, p);
        guardar_ppm(ruta, bmp, wpx, hpx);
        FPDFBitmap_Destroy(bmp);
        FPDF_ClosePage(pag);
    }
    FPDF_CloseDocument(doc);
    FPDF_DestroyLibrary();
    return fallos ? 1 : 0;
}
