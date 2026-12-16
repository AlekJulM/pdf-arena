#pragma once
#include <math.h>
#include <stdint.h>
#include <stdlib.h>
#include <mupdf/fitz.h>
#ifdef __APPLE__
#include <dispatch/dispatch.h>
#endif

static inline void paralelo(size_t n, void *datos, void (*tarea)(void *, size_t)) {
#ifdef __APPLE__
    dispatch_apply_f(n, DISPATCH_APPLY_AUTO, datos, tarea);
#else
    for (size_t i = 0; i < n; ++i) tarea(datos, i);
#endif
}

typedef struct Reserva Reserva;
fz_pixmap *salida_tramas(fz_context *ctx, Reserva *r, int w, int h);
fz_pixmap *tramas(fz_context *ctx, const char *p, size_t n, int w, int h, double alto, double escala,
                  Reserva *reserva);
fz_pixmap *agujas(fz_context *ctx, const char *p, size_t n, int w, int h, double alto, double escala);

// Gramática pequeña y cerrada. Se deja un centinela al final del stream.
static inline const char *espacios(const char *p) {
    while (*p == ' ' || *p == '\n' || *p == '\r' || *p == '\t') ++p;
    return p;
}

static inline int separador(char c) {
    return !c || c == ' ' || c == '\n' || c == '\r' || c == '\t' || c == '[' || c == ']';
}

static inline int numero(const char **cursor, double *out) {
    const char *p = espacios(*cursor);
    int neg = *p == '-';
    if (neg || *p == '+') ++p;
    uint64_t n = 0, den = 1;
    const char *ini = p;
    while ((unsigned)(*p - '0') < 10) n = 10 * n + (*p++ - '0');
    int digitos = p != ini;
    if (*p == '.') {
        const char *dec = ++p;
        while ((unsigned)(*p - '0') < 10) {
            n = 10 * n + (*p++ - '0');
            den *= 10;
        }
        digitos |= p != dec;
    }
    if (!digitos || !separador(*p)) return 0;
    if (p - ini > 18) {
        if (p - ini > 32) return 0;
        *out = strtod(ini, NULL) * (neg ? -1 : 1);
        *cursor = p;
        return 1;
    }
    *out = (neg ? -(double)n : (double)n) / den;
    *cursor = p;
    return 1;
}

static inline int operador(const char **cursor, const char *op) {
    const char *p = espacios(*cursor);
    while (*op)
        if (*p++ != *op++) return 0;
    if (!separador(*p)) return 0;
    *cursor = p;
    return 1;
}
