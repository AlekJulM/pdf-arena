// Mide PDFium (el motor de Chrome y Edge) sobre un PDF.
//
//   pdfium_medir FICHERO [PAGINA] [LADO_PX] [--tamanos] [--ppm SALIDA.ppm]
//
// PAGINA empieza en 1 (por defecto, 1). LADO_PX es el lado mayor de la imagen (por defecto, 1000).
// --tamanos lee además el tamaño de todas las páginas, como hace un visor al montar el scroll.
//
// Compilar contra las binarias de https://github.com/bblanchon/pdfium-binaries:
//   cc -O2 -o pdfium_medir pdfium_medir.c -I$PDFIUM/include -L$PDFIUM/lib -lpdfium -Wl,-rpath,$PDFIUM/lib
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
#include "fpdfview.h"

static double ahora(void) {
    struct timespec t;
    clock_gettime(CLOCK_MONOTONIC, &t);
    return t.tv_sec + t.tv_nsec / 1e9;
}

static const char *error_pdfium(unsigned long e) {
    switch (e) {
        case FPDF_ERR_SUCCESS: return "ok";
        case FPDF_ERR_FILE: return "no se pudo abrir el fichero";
        case FPDF_ERR_FORMAT: return "formato no reconocido o corrupto";
        case FPDF_ERR_PASSWORD: return "requiere contraseña";
        case FPDF_ERR_SECURITY: return "esquema de seguridad no soportado";
        case FPDF_ERR_PAGE: return "página no encontrada o con contenido erróneo";
        default: return "error desconocido";
    }
}

int main(int argc, char **argv) {
    const char *fichero = NULL, *ppm = NULL;
    int pagina = 1, ancho = 1000, tamanos = 0, posicional = 0;
    for (int i = 1; i < argc; i++) {
        if (!strcmp(argv[i], "--tamanos")) tamanos = 1;
        else if (!strcmp(argv[i], "--ppm") && i + 1 < argc) ppm = argv[++i];
        else if (posicional == 0) { fichero = argv[i]; posicional++; }
        else if (posicional == 1) { pagina = atoi(argv[i]); posicional++; }
        else if (posicional == 2) { ancho = atoi(argv[i]); posicional++; }
    }
    if (!fichero || pagina < 1 || ancho < 1) {
        fprintf(stderr, "uso: %s FICHERO [PAGINA] [LADO_PX] [--tamanos] [--ppm SALIDA.ppm]\n", argv[0]);
        return 2;
    }

    FPDF_LIBRARY_CONFIG cfg = {0};
    cfg.version = 2;
    FPDF_InitLibraryWithConfig(&cfg);

    double t0 = ahora();
    FPDF_DOCUMENT doc = FPDF_LoadDocument(fichero, NULL);
    if (!doc) {
        printf("abrir: ERROR %s\n", error_pdfium(FPDF_GetLastError()));
        return 1;
    }
    double t1 = ahora();
    int n = FPDF_GetPageCount(doc);
    double t2 = ahora();
    printf("abrir: %.3f s\n", t1 - t0);
    printf("paginas: %d (%.3f s)\n", n, t2 - t1);
    fflush(stdout);

    if (tamanos) {
        double ta = ahora();
        FS_SIZEF s;
        for (int i = 0; i < n; i++) FPDF_GetPageSizeByIndexF(doc, i, &s);
        printf("tamanos de todas las paginas: %.3f s\n", ahora() - ta);
        fflush(stdout);
    }

    if (pagina > n) {
        printf("pagina %d: no existe\n", pagina);
        return 1;
    }
    double t3 = ahora();
    FPDF_PAGE pag = FPDF_LoadPage(doc, pagina - 1);
    if (!pag) {
        printf("cargar pagina %d: ERROR %s\n", pagina, error_pdfium(FPDF_GetLastError()));
        return 1;
    }
    double t4 = ahora();
    float w = FPDF_GetPageWidthF(pag), h = FPDF_GetPageHeightF(pag);
    printf("cargar pagina %d: %.3f s (%.1f x %.1f pt)\n", pagina, t4 - t3, w, h);
    fflush(stdout);

    int lado = ancho, alto;
    if (w >= h) { ancho = lado; alto = (int)(lado * (double)h / w + 0.5); }
    else { alto = lado; ancho = (int)(lado * (double)w / h + 0.5); }
    if (alto < 1) alto = 1;
    if (ancho < 1) ancho = 1;
    FPDF_BITMAP bmp = FPDFBitmap_Create(ancho, alto, 0);
    if (!bmp) {
        printf("renderizar: ERROR no se pudo crear el bitmap de %d x %d\n", ancho, alto);
        return 1;
    }
    FPDFBitmap_FillRect(bmp, 0, 0, ancho, alto, 0xFFFFFFFF);
    double t5 = ahora();
    FPDF_RenderPageBitmap(bmp, pag, 0, 0, ancho, alto, 0, FPDF_ANNOT);
    double t6 = ahora();
    printf("renderizar %d x %d px: %.3f s\n", ancho, alto, t6 - t5);

    if (ppm) {
        FILE *f = fopen(ppm, "wb");
        if (f) {
            const unsigned char *buf = FPDFBitmap_GetBuffer(bmp);
            int stride = FPDFBitmap_GetStride(bmp);
            fprintf(f, "P6\n%d %d\n255\n", ancho, alto);
            for (int y = 0; y < alto; y++)
                for (int x = 0; x < ancho; x++) {
                    const unsigned char *p = buf + y * stride + x * 4;  // BGRA
                    unsigned char rgb[3] = {p[2], p[1], p[0]};
                    fwrite(rgb, 1, 3, f);
                }
            fclose(f);
        }
    }

    FPDFBitmap_Destroy(bmp);
    FPDF_ClosePage(pag);
    FPDF_CloseDocument(doc);
    FPDF_DestroyLibrary();
    return 0;
}
