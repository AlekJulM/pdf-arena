// Un solo relleno no nulo de triángulos muy finos de igual orientación.
// Aproximamos cada triángulo por su eje con densidad lineal decreciente.
#include "interno.h"

typedef struct {
    double x, y, dx, dy, peso;
} Aguja;

typedef struct {
    int w, h, n, partes;
    float color[3];
    Aguja *agujas;
    float *areas;
    unsigned char *rgb;
} Tejido;

// P(t) = base + t * eje. Si un píxel contiene el intervalo [t, t+h],
// su área es la integral de peso * (1-t) en ese intervalo. Cruzamos solo
// los bordes de píxel, sin teselar ni ordenar las intersecciones entre agujas.
static void acumular(void *datos, size_t parte) {
    Tejido *s = datos;
    float *area = s->areas + parte * s->w * s->h;
    for (int i = parte; i < s->n; i += s->partes) {
        const Aguja *a = s->agujas + i;
        int x = (int)a->x, y = (int)a->y;
        int sx = a->dx < 0 ? -1 : 1, sy = a->dy < 0 ? -1 : 1;
        double dx = a->dx ? 1 / fabs(a->dx) : INFINITY;
        double dy = a->dy ? 1 / fabs(a->dy) : INFINITY;
        double tx = a->dx ? fabs(x + (sx > 0) - a->x) * dx : INFINITY;
        double ty = a->dy ? fabs(y + (sy > 0) - a->y) * dy : INFINITY;
        double t = 0;
        while ((unsigned)x < (unsigned)s->w && (unsigned)y < (unsigned)s->h) {
            double fin = fmin(1, fmin(tx, ty));
            area[y * s->w + x] += a->peso * (fin - t) * (1 - .5 * (t + fin));
            if (fin == 1) break;
            if (tx < ty) {
                tx += dx;
                x += sx;
            } else {
                ty += dy;
                y += sy;
            }
            t = fin;
        }
    }
}

static void revelar(void *datos, size_t y) {
    Tejido *s = datos;
    int pixeles = s->w * s->h;
    for (int i = y * s->w; i < (int)(y + 1) * s->w; ++i) {
        float total = 0;
        for (int j = 0; j < s->partes; ++j) total += s->areas[j * pixeles + i];
        // Probabilidad de que ningún trazo tape el fondo, suponiendo solapes independientes.
        float fondo = expf(-total);
        for (int k = 0; k < 3; ++k)
            s->rgb[3 * i + k] = (unsigned char)(255 * (s->color[k] + fondo * (1 - s->color[k])) + .5f);
    }
}

static int interpretar_agujas(Tejido *s, const char *p, double alto, double escala, int capacidad) {
    for (int i = 0; i < 3; ++i) {
        double valor;
        if (!numero(&p, &valor) || valor < 0 || valor > 1) return 0;
        s->color[i] = valor;
    }
    if (!operador(&p, "rg")) return 0;
    int signo = 0;
    while (*(p = espacios(p)) != 'f') {
        if (s->n == capacidad) return 0;
        double x[3], y[3];
        for (int i = 0; i < 3; ++i) {
            if (!numero(&p, &x[i]) || !numero(&p, &y[i]) || !operador(&p, i ? "l" : "m")) return 0;
            x[i] *= escala;
            y[i] = (alto - y[i]) * escala;
            if (x[i] < 0 || x[i] >= s->w || y[i] < 0 || y[i] >= s->h) return 0;
        }
        if (!operador(&p, "h")) return 0;
        double bx = x[2] - x[0], by = y[2] - y[0];
        if (bx * bx + by * by > 1. / (64 * 64)) return 0;
        Aguja *a = s->agujas + s->n;
        a->x = (x[0] + x[2]) * .5;
        a->y = (y[0] + y[2]) * .5;
        a->dx = x[1] - a->x;
        a->dy = y[1] - a->y;
        double cruz = bx * a->dy - by * a->dx;
        if (cruz == 0) continue;
        int orientacion = cruz > 0 ? 1 : -1;
        if (signo && signo != orientacion) return 0;
        signo = orientacion;
        a->peso = fabs(cruz);
        ++s->n;
    }
    return s->n >= 1024 && operador(&p, "f") && !*espacios(p);
}

fz_pixmap *agujas(fz_context *ctx, const char *p, size_t n, int w, int h, double alto, double escala) {
    // Cada triángulo requiere seis números y cuatro operadores separados.
    int capacidad = n / 19;
    if (capacidad < 1024 || w * h > 16000000) return NULL;
    Tejido s = {.w = w, .h = h};
    s.agujas = fz_malloc_array(ctx, capacidad, Aguja);
    if (!interpretar_agujas(&s, p, alto, escala, capacidad)) {
        fz_free(ctx, s.agujas);
        return NULL;
    }
    // Hasta 64 MiB de acumuladores privados. Reducción en orden fijo, sin atómicos.
    s.partes = 16777216 / (w * h);
    if (s.partes > 8) s.partes = 8;
    fz_pixmap *pix = NULL;
    fz_var(s.areas);
    fz_try(ctx) {
        s.areas = fz_calloc(ctx, (size_t)s.partes * w * h, sizeof(float));
        pix = fz_new_pixmap(ctx, fz_device_rgb(ctx), w, h, NULL, 0);
        s.rgb = pix->samples;
        paralelo(s.partes, &s, acumular);
        paralelo(h, &s, revelar);
    }
    fz_always(ctx) {
        fz_free(ctx, s.areas);
        fz_free(ctx, s.agujas);
    }
    fz_catch(ctx) fz_rethrow(ctx);
    return pix;
}
