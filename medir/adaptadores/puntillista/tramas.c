// Trazos horizontales discontinuos en uno o más sistemas de coordenadas.
#include "interno.h"
#include <float.h>
#if defined(__aarch64__) && !defined(SIN_NEON)
#include <arm_neon.h>
#endif

enum { MAX_FILAS = 4096, MAX_CAPAS = 16 };
typedef struct {
    double y, izq, der;
    float alfa, transparencia;
} Franja;

typedef struct {
    // De (columna, fila) de pantalla a (u, v) del trazo, en centros de píxel.
    double u, ux, uy, v, vx, vy, radio;
    float color[3];
    Franja *f;
    int n, continua;
} Capa;

typedef struct {
    int w, h, n;
    Capa capas[MAX_CAPAS];
    Franja franjas[MAX_FILAS];
    unsigned char *rgb;
} Lienzo;

static int interpretar(Lienzo *l, const char *p, double alto, double escala) {
    double valor;
    if (!numero(&p, &valor) || valor != 0 || !operador(&p, "J")) return 0;
    int total = 0;
    while (*(p = espacios(p))) {
        if (l->n == MAX_CAPAS || !operador(&p, "q")) return 0;
        Capa *c = &l->capas[l->n++];
        c->n = 0;
        double a, b, e, d, tx, ty, ancho; // Matriz PDF [a b e d tx ty].
        if (!numero(&p, &a) || !numero(&p, &b) || !numero(&p, &e) || !numero(&p, &d) || !numero(&p, &tx) ||
            !numero(&p, &ty) || !operador(&p, "cm"))
            return 0;
        for (int k = 0; k < 3; ++k) {
            if (!numero(&p, &valor) || valor < 0 || valor > 1) return 0;
            c->color[k] = valor;
        }
        if (!operador(&p, "RG") || !numero(&p, &ancho) || ancho <= 0 || !operador(&p, "w")) return 0;
        double det = a * d - b * e;
        if (fabs(det) <= 1e-12 * (fabs(a * d) + fabs(b * e))) return 0;
        double x = .5 / escala - tx, y = alto - .5 / escala - ty;
        c->u = (d * x - e * y) / det;
        c->v = (a * y - b * x) / det;
        c->ux = d / (det * escala);
        c->uy = e / (det * escala);
        c->vx = -b / (det * escala);
        c->vy = -a / (det * escala);
        c->radio = ancho * .5;
        c->f = l->franjas + total;
        double umin = c->u + fmin(0, c->ux * (l->w - 1)) + fmin(0, c->uy * (l->h - 1));
        double umax = c->u + fmax(0, c->ux * (l->w - 1)) + fmax(0, c->uy * (l->h - 1));
        c->continua = 1;
        double limite = 1 / (64 * hypot(a, b) * escala);
        while (*(p = espacios(p)) == '[') {
            ++p;
            double tinta, hueco, fin;
            if (total == MAX_FILAS) return 0;
            Franja *f = &l->franjas[total++];
            if (!numero(&p, &tinta) || !numero(&p, &hueco) || tinta <= 0 || hueco <= 0 ||
                tinta + hueco > limite || *(p = espacios(p)) != ']')
                return 0;
            ++p;
            if (!numero(&p, &valor) || valor != 0 || !operador(&p, "d") || !numero(&p, &f->izq) ||
                !numero(&p, &f->y) || !operador(&p, "m") || !numero(&p, &f->der) || !numero(&p, &fin) ||
                !operador(&p, "l") || !operador(&p, "S") || fin != f->y || f->izq >= f->der)
                return 0;
            f->alfa = tinta / (tinta + hueco);
            f->transparencia = hueco / (tinta + hueco);
            if (c->n) {
                double paso = f->y - f[-1].y;
                // Aceptar el redondeo de los centros al escribir el PDF.
                if (paso < ancho * .99999) return 0;
                if (paso > ancho * 1.000000001) c->continua = 0;
            }
            if (f->izq > umin || f->der <= umax) c->continua = 0;
            ++c->n;
        }
        if (!c->n || !operador(&p, "Q")) return 0;
        double vmin = c->v + fmin(0, c->vx * (l->w - 1)) + fmin(0, c->vy * (l->h - 1));
        double vmax = c->v + fmax(0, c->vx * (l->w - 1)) + fmax(0, c->vy * (l->h - 1));
        // Un centro exactamente en una junta pertenece a la primera franja.
        // Compensar el redondeo de la proyección directa e inversa por igual.
        double margen = 16 * DBL_EPSILON * (fabs(vmin) + fabs(vmax) + ancho);
        if (margen > ancho * 1e-6) return 0;
        c->radio += margen;
        if (vmin < c->f[0].y - c->radio || vmax > c->f[c->n - 1].y + c->radio) c->continua = 0;
    }
    return l->n > 0;
}

static int buscar(const Capa *c, double v) {
    int lo = 0, hi = c->n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (c->f[mid].y + c->radio < v)
            lo = mid + 1;
        else
            hi = mid;
    }
    return lo;
}

static void general(const Lienzo *l, int y, unsigned char *dst) {
    // Cada proyección es monótona en x, basta una búsqueda por capa y fila.
    int indices[MAX_CAPAS];
    for (int k = 0; k < l->n; ++k) {
        const Capa *c = l->capas + k;
        indices[k] = buscar(c, c->v + c->vy * y);
    }
    for (int x = 0; x < l->w; ++x) {
        float rgb[] = {1, 1, 1};
        for (int k = 0; k < l->n; ++k) {
            const Capa *c = l->capas + k;
            double v = c->v + c->vy * y + c->vx * x;
            int i = indices[k];
            while (i > 0 && c->f[i - 1].y + c->radio >= v) --i;
            while (i < c->n && c->f[i].y + c->radio < v) ++i;
            indices[k] = i;
            if (i == c->n) continue;
            const Franja *f = c->f + i;
            double u = c->u + c->uy * y + c->ux * x;
            if (fabs(v - f->y) > c->radio || u < f->izq || u >= f->der) continue;
            for (int j = 0; j < 3; ++j) rgb[j] += f->alfa * (c->color[j] - rgb[j]);
        }
        for (int j = 0; j < 3; ++j) *dst++ = (unsigned char)(rgb[j] * 255 + .5f);
    }
}

#if defined(__aarch64__) && !defined(SIN_NEON)
// Franja continua: proyectar cada borde una sola vez. Escribimos ocho alfas
// a partir de él. El borde siguiente pisa el sobrante. El llamante reserva
// ocho floats más para el último borde y las franjas anchas se rellenan aparte.
static inline void pintar(float *dst, int desde, int hasta, float alfa) {
    float32x4_t a = vdupq_n_f32(alfa);
    do {
        vst1q_f32(dst + desde, a);
        vst1q_f32(dst + desde + 4, a);
        desde += 8;
    } while (desde < hasta);
}

static void expandir(const Capa *c, int y, int w, float *restrict dst, int invertir) {
    double v = c->v + c->vy * y;
    int i = buscar(c, v);
    int fin = buscar(c, v + c->vx * (w - 1));
    if (i == c->n) --i;
    if (fin == c->n) --fin;
    double inv = 1 / c->vx;
    int desde = 0;
    for (; i > fin; --i) {
        double borde = (c->f[i - 1].y + c->radio - v) * inv;
        int hasta = (int)ceil(fmin(w, fmax(0, borde)));
        pintar(dst, desde, hasta, invertir ? c->f[i].transparencia : c->f[i].alfa);
        desde = hasta;
    }
    pintar(dst, desde, w, invertir ? c->f[i].transparencia : c->f[i].alfa);
}

static int rapida(const Lienzo *l) {
    // Primera capa constante por fila y otras dos con v decreciente.
    if (l->w < 8 || l->n != 3 || l->capas[0].vx != 0 || !l->capas[0].continua) return 0;
    for (int k = 1; k < 3; ++k) {
        const Capa *c = l->capas + k;
        if (!c->continua || c->vx >= 0) return 0;
    }
    return 1;
}

static void tres(const Lienzo *l, int y, unsigned char *restrict dst, float *restrict b, float *restrict c) {
    const Capa *p = l->capas;
    int i = buscar(p, p->v + p->vy * y);
    float alfa = p->f[i < p->n ? i : p->n - 1].alfa;
    float pendiente[3], origen[3], ultimo[3];
    for (int k = 0; k < 3; ++k) {
        float base = 1 + alfa * (p[0].color[k] - 1);
        pendiente[k] = 255 * (p[1].color[k] - base);
        origen[k] = 255 * (base - p[2].color[k]);
        ultimo[k] = 255 * p[2].color[k];
    }
    expandir(p + 1, y, l->w, b, 0);
    expandir(p + 2, y, l->w, c, 1);
    for (int x = 0; x < l->w; x += 8) {
        // Si hay cola, solapar el último vector dentro de la fila.
        if (x + 8 > l->w) x = l->w - 8;
        uint8x8x3_t rgb;
        for (int k = 0; k < 3; ++k) {
            uint16x4_t par[2];
            for (int j = 0; j < 2; ++j) {
                // C = C2 + (1-a2) * ((base-C2) + a1*(C1-base)).
                float32x4_t col = vfmaq_n_f32(vdupq_n_f32(origen[k]), vld1q_f32(b + x + 4 * j), pendiente[k]);
                col = vfmaq_f32(vdupq_n_f32(ultimo[k]), vld1q_f32(c + x + 4 * j), col);
                par[j] = vmovn_u32(vcvtnq_u32_f32(col));
            }
            rgb.val[k] = vmovn_u16(vcombine_u16(par[0], par[1]));
        }
        vst3_u8(dst + 3 * x, rgb);
    }
}
#endif

static void bloque(void *datos, size_t i) {
    Lienzo *l = datos;
    int y = i * 32, fin = y + 32 < l->h ? y + 32 : l->h;
#if defined(__aarch64__) && !defined(SIN_NEON)
    if (rapida(l)) {
        float b[l->w + 8], c[l->w + 8];
        for (; y < fin; ++y) tres(l, y, l->rgb + 3 * y * l->w, b, c);
        return;
    }
#endif
    for (; y < fin; ++y) general(l, y, l->rgb + 3 * y * l->w);
}

fz_pixmap *tramas(fz_context *ctx, const char *p, int w, int h, double alto, double escala) {
    Lienzo l;
    l.n = 0;
    l.w = w;
    l.h = h;
    if (!interpretar(&l, p, alto, escala)) return NULL;
    fz_pixmap *pix = fz_new_pixmap(ctx, fz_device_rgb(ctx), w, h, NULL, 0);
    l.rgb = pix->samples;
    paralelo((h + 31) / 32, &l, bloque);
    return pix;
}
