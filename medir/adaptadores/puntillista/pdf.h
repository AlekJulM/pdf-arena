#pragma once
#include "interno.h"
#include <mupdf/pdf.h>
#include <stdlib.h>
#include <stdio.h>
#include <string.h>

// Comprobaciones comunes para los intérpretes especializados. Si no reconocen
// todos los operadores, devuelven NULL y el lector conserva la página original.
static inline int es(fz_context *ctx, pdf_obj *obj, const char *clave, const char *valor) {
    return !strcmp(pdf_to_name(ctx, pdf_dict_gets(ctx, obj, clave)), valor);
}
static inline int entero(fz_context *ctx, pdf_obj *obj, const char *clave) {
    return pdf_to_int(ctx, pdf_dict_gets(ctx, obj, clave));
}
static inline int igual(double a, double b) {
    return isfinite(a) && isfinite(b) && fabs(a - b) <= 1e-6 * fmax(1, fmax(fabs(a), fabs(b)));
}
static inline int lista(fz_context *ctx, pdf_obj *array, double *v, int n) {
    if (pdf_array_len(ctx, array) != n) return 0;
    for (int i = 0; i < n; ++i) {
        pdf_obj *x = pdf_array_get(ctx, array, i);
        if (!pdf_is_number(ctx, x)) return 0;
        v[i] = pdf_to_real(ctx, x);
        if (!isfinite(v[i])) return 0;
    }
    return 1;
}
static inline int literal(const char **p, const char *s) {
    const char *q = espacios(*p);
    if (strncmp(q, s, strlen(s))) return 0;
    *p = q + strlen(s);
    return 1;
}
size_t leer(fz_context *ctx, pdf_obj *st, char *datos, size_t limite);
int texto(fz_context *ctx, pdf_obj *st, char *buf, size_t cap);

typedef struct {
    fz_context *ctx;
    pdf_page *pag;
    pdf_obj *res;
    const char *ops;
    fz_rect caja;
    int w, h;
    double escala;
} Escena;

fz_pixmap *funcion(Escena *e);
fz_pixmap *patron(Escena *e);
fz_pixmap *imagen(Escena *e);
fz_pixmap *mallas(Escena *e);
fz_pixmap *plano(Escena *e);
fz_pixmap *formas(Escena *e);
typedef struct {
    int hoja, padre, origen[3];
} Localizador;
pdf_document *atajo(fz_context *ctx, pdf_document *doc, int n, int total, Localizador **indice);
fz_pixmap *ejecutar(fz_context *ctx, pdf_document *doc, pdf_obj *res, fz_buffer *ops, int w, int h,
                    fz_matrix m, int alfa, fz_pixmap *base);
