// Trazos horizontales discontinuos en uno o más sistemas de coordenadas.
#include "interno.h"
#include <float.h>
#include <string.h>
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

// Cada frontera proyectada se desplaza la misma distancia de una fila
// a la siguiente. Guardar la parte fija y evitar la división en el barrido.
typedef struct {
    double x;
    float a;
} Corte;

typedef struct {
    Corte tabla[MAX_FILAS];
    int rapida;
    double paso, inicial[2], error;
    float alfas[2][MAX_FILAS + 5];
    int w, h, n;
    Capa capas[MAX_CAPAS];
    Franja franjas[MAX_FILAS];
    unsigned char *rgb;
} Lienzo;

#if defined(__aarch64__) && !defined(SIN_NEON)
// En series con dos decimales 0.xxxxxxxxxxxx, leer juntas las últimas
// ocho cifras de cada uno. Los cuatro ceros comunes dan la misma escala.
static inline int decimales(const char *p, double *tinta, double *hueco) {
    if (memcmp(p, "[0.0000", 7) || memcmp(p + 15, " 0.0000", 7) || memcmp(p + 30, "] 0 d ", 6)) return 0;
    uint8x16_t d = vcombine_u8(vld1_u8((const uint8_t *)p + 7), vld1_u8((const uint8_t *)p + 22));
    d = vsubq_u8(d, vdupq_n_u8('0'));
    if (vmaxvq_u8(d) > 9) return 0;
    const uint8x16_t decenas = {10, 1, 10, 1, 10, 1, 10, 1, 10, 1, 10, 1, 10, 1, 10, 1};
    const uint16x8_t centenas = {100, 1, 100, 1, 100, 1, 100, 1};
    uint16x8_t pares = vpaddlq_u8(vmulq_u8(d, decenas));
    uint32x4_t grupos = vpaddlq_u16(vmulq_u16(pares, centenas));
    uint32x2_t n = vmla_n_u32(vuzp2_u32(vget_low_u32(grupos), vget_high_u32(grupos)),
                              vuzp1_u32(vget_low_u32(grupos), vget_high_u32(grupos)), 10000);
    *tinta = vget_lane_u32(n, 0);
    *hueco = vget_lane_u32(n, 1);
    return 1;
}

// Tras leer la primera línea, comprobar que se repiten los extremos,
// los operadores y la ordenada del segundo punto. El formato libre sigue
// siendo válido y se interpreta con el lector general.
static inline int serie(const char **cursor, const char *fin, const char *izq, size_t ni, const char *der,
                        size_t nd, Franja *f, double limite) {
    const char *p = *cursor;
    double a, b;
    if ((size_t)(fin - p) < 36 + ni || !decimales(p, &a, &b) || !a || !b || a + b > limite * 1e12 ||
        memcmp(p + 36, izq, ni))
        return 0;
    p += 36 + ni;
    const char *y = p;
    double v;
    if (!numero(&p, &v)) return 0;
    size_t n = p - y;
    if ((size_t)(fin - p) < nd + n + 4 || memcmp(p, der, nd) || memcmp(p + nd, y, n) ||
        memcmp(p + nd + n, " l S", 4) || !separador(p[nd + n + 4]))
        return 0;
    *f = (Franja){v, f[-1].izq, f[-1].der, a / (a + b), b / (a + b)};
    *cursor = p + nd + n + 4;
    return 1;
}
#endif

typedef struct {
    const char *izq, *der;
    size_t ni, nd;
} Serie;

static inline int linea(const char **cursor, const char *tope, Serie *modelo, Franja *f, double limite) {
#if defined(__aarch64__) && !defined(SIN_NEON)
    if (modelo->izq && serie(cursor, tope, modelo->izq, modelo->ni, modelo->der, modelo->nd, f, limite))
        return 1;
#else
    (void)tope;
#endif
    const char *p = *cursor + 1;
    double tinta, hueco, fase, fin;
    if (!numero(&p, &tinta) || !numero(&p, &hueco) || tinta <= 0 || hueco <= 0 || tinta + hueco > limite ||
        *(p = espacios(p)) != ']')
        return 0;
    ++p;
    if (!numero(&p, &fase) || fase != 0 || !operador(&p, "d")) return 0;
    modelo->izq = espacios(p);
    if (!numero(&p, &f->izq)) return 0;
    modelo->ni = espacios(p) - modelo->izq;
    if (!numero(&p, &f->y)) return 0;
    modelo->der = p;
    if (!operador(&p, "m") || !numero(&p, &f->der)) return 0;
    modelo->nd = espacios(p) - modelo->der;
    if (!numero(&p, &fin) || !operador(&p, "l") || !operador(&p, "S") || fin != f->y || f->izq >= f->der)
        return 0;
    f->alfa = tinta / (tinta + hueco);
    f->transparencia = hueco / (tinta + hueco);
    *cursor = p;
    return 1;
}

static int interpretar(Lienzo *l, const char *p, const char *tope, double alto, double escala) {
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
        Serie modelo = {0};
        while (*(p = espacios(p)) == '[') {
            if (total == MAX_FILAS) return 0;
            Franja *f = &l->franjas[total++];
            if (!linea(&p, tope, &modelo, f, limite)) return 0;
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

static void expandir(const Capa *c, int y, int w, float *restrict dst, const Corte *restrict tabla) {
    double v = c->v + c->vy * y;
    int i = buscar(c, v);
    int fin = buscar(c, v + c->vx * (w - 1));
    if (i == c->n) --i;
    if (fin == c->n) --fin;
    int desde = 0;
    double delta = -c->vy / c->vx * y;
    // Si la separación máxima es de ocho píxeles, basta una
    // escritura de longitud fija por banda. La siguiente pisa la cola.
    if (2 * c->radio / -c->vx < 7.99) {
        for (; i > fin; --i) {
            float32x4_t a = vdupq_n_f32(tabla[i].a);
            vst1q_f32(dst + desde, a);
            vst1q_f32(dst + desde + 4, a);
            desde = (int)ceil(fmin(w, fmax(0, tabla[i].x + delta)));
        }
    } else {
        for (; i > fin; --i) {
            int hasta = (int)ceil(fmin(w, fmax(0, tabla[i].x + delta)));
            pintar(dst, desde, hasta, tabla[i].a);
            desde = hasta;
        }
    }
    pintar(dst, desde, w, tabla[i].a);
}

static int rapida(const Lienzo *l) {
    // Primera capa constante por fila y otras dos con v decreciente.
    if (l->w < 8 || l->n != 3 || l->capas[0].vx != 0 || !l->capas[0].continua) return 0;
    for (int k = 1; k < 3; ++k) {
        const Capa *c = l->capas + k;
        if (!c->continua || c->vx >= 0 || !isfinite(c->vy / c->vx) || fabs(c->vy / c->vx) > 1e5) return 0;
    }
    return 1;
}

// Cruces en una fila con hasta ocho píxeles por franja. Cada plano
// almacena el número de fronteras atravesadas en lugar de la opacidad.
static inline int marcas(const Capa *p, const Corte *t, int y, int w, uint8_t *d, int *inicio) {
    double v = p->v + y * p->vy;
    int i = buscar(p, v), fin = buscar(p, v + (w - 1) * p->vx);
    if (i == p->n) i--;
    if (fin == p->n) fin--;
    *inicio = p->n - 1 - i;
    double delta = -p->vy / p->vx * y;
    if (i - fin > 255) return -1;
    int desde = 0, m = 0;
    for (; i > fin; --i) {
        vst1_u8(d + desde, vdup_n_u8(m++));
        desde = (int)ceil(fmin(w, fmax(0, t[i].x + delta)));
    }
    vst1_u8(d + desde, vdup_n_u8(m));
    return m;
}

// En dos retículas de igual paso, al atravesar una frontera cambia
// exactamente un índice (o ambos si coinciden). Para cada suma de
// índices hay una sola pareja de tintas. La tabla crece con el número
// de franjas visibles, no con el número de píxeles.
static int cruces(const Lienzo *l, int y, unsigned char *dst, float *b, float *c, float *pendiente,
                  float *origen, float *ultimo) {
    int w = l->w;
    if (!l->paso) return 0;
    const Capa *p = l->capas;
    double xb = l->inicial[0] - p[1].vy / p[1].vx * y;
    double xc = l->inicial[1] - p[2].vy / p[2].vx * y;
    double k = floor((xb - xc) / l->paso);
    if (!isfinite(k) || fabs(k) > MAX_FILAS) return 0;
    double resto = (xb - xc) - k * l->paso;
    // Si el redondeo de los centros puede cambiar el orden de los
    // cruces, proyectar las dos familias de forma independiente.
    if (resto <= l->error || resto >= l->paso - l->error) return 0;
    uint8_t *ib = (uint8_t *)b, *ic = (uint8_t *)c;
    int u, v;
    int n = marcas(p + 1, l->tabla + (p[1].f - l->franjas), y, w, ib, &u);
    int m = marcas(p + 2, l->tabla + (p[2].f - l->franjas), y, w, ic, &v);
    if (n < 0 || m < 0) return 0;
    // Numerando las franjas de izquierda a derecha, a cada franja
    // de B le corresponden C[B+k] y C[B+k+1], en ese orden.
    int offset = v - u - (int)k;
    if ((unsigned)offset > 1 || (unsigned)(offset + m - n) > 1) return 0;
    // Hasta 256 pares de colores y margen para la última carga de 16 bytes.
    unsigned char rgb[3][2 * 256 + 16];
    const float *a = l->alfas[0] + 1 + u;
    const float *d = l->alfas[1] + 1 + v - offset;
    for (int i = 0; i <= n; i += 4) {
        float32x4_t al = vld1q_f32(a + i);
        float32x4_t tr = vld1q_f32(d + i), tr2 = vld1q_f32(d + i + 1);
        for (int j = 0; j < 3; j++) {
            float32x4_t s = vfmaq_n_f32(vdupq_n_f32(origen[j]), al, pendiente[j]);
            float32x4_t r = vfmaq_f32(vdupq_n_f32(ultimo[j]), tr, s);
            float32x4_t q = vfmaq_f32(vdupq_n_f32(ultimo[j]), tr2, s);
            uint16x8_t par = vcombine_u16(vmovn_u32(vcvtnq_u32_f32(r)), vmovn_u32(vcvtnq_u32_f32(q)));
            uint8x8_t v8 = vmovn_u16(par);
            vst1_u8(rgb[j] + 2 * i, vzip1_u8(v8, vext_u8(v8, v8, 4)));
        }
    }
    for (int j = 0; j < 3; j++) memset(rgb[j] + 2 * (n + 1), 0, 16);
    for (int x = 0; x < w; x += 16) {
        if (x + 16 > w) x = w - 16;
        int inicio = ib[x] + ic[x];
        // La diferencia cabe en cuatro bits. La suma modular de los
        // dos índices es válida incluso si se cruza el valor 255.
        uint8x16_t sum = vaddq_u8(vld1q_u8(ib + x), vld1q_u8(ic + x));
        uint8x16_t idx = vsubq_u8(sum, vdupq_n_u8(inicio));
        uint8x16x3_t pixel;
        for (int j = 0; j < 3; j++) pixel.val[j] = vqtbl1q_u8(vld1q_u8(rgb[j] + inicio + offset), idx);
        vst3q_u8(dst + 3 * x, pixel);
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
    if (cruces(l, y, dst, b, c, pendiente, origen, ultimo)) return;
    expandir(p + 1, y, l->w, b, l->tabla + (p[1].f - l->franjas));
    expandir(p + 2, y, l->w, c, l->tabla + (p[2].f - l->franjas));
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
    if (l->rapida) {
        float b[l->w + 8], c[l->w + 8];
        for (; y < fin; ++y) tres(l, y, l->rgb + 3 * y * l->w, b, c);
        return;
    }
#endif
    for (; y < fin; ++y) general(l, y, l->rgb + 3 * y * l->w);
}

fz_pixmap *tramas(fz_context *ctx, const char *p, size_t n, int w, int h, double alto, double escala,
                  Reserva *reserva) {
    Lienzo l;
    l.n = 0;
    l.w = w;
    l.h = h;
    if (!interpretar(&l, p, p + n, alto, escala)) return NULL;
#if defined(__aarch64__) && !defined(SIN_NEON)
    if ((l.rapida = rapida(&l))) {
        l.paso = 0;
        l.error = 1e-6;
        if (w >= 16 && l.capas[1].n > 1 && l.capas[2].n > 1) {
            Capa *p = l.capas + 1;
            double paso = (p->f[p->n - 1].y - p->f[0].y) / ((1 - p->n) * p->vx);
            // Un paso entre cuatro y ocho permite llenar cada franja
            // con ocho bytes y cubrir un vector con una sola tabla.
            if (paso > 4.1 && paso < 7.9 && w <= 250 * paso) l.paso = paso;
        }
        for (int k = 1; k < 3; k++) {
            Capa *c = l.capas + k;
            Corte *t = l.tabla + (c->f - l.franjas);
            for (int i = 0; i < c->n; i++) {
                t[i].a = k == 1 ? c->f[i].alfa : c->f[i].transparencia;
                if (i) t[i].x = (c->f[i - 1].y + c->radio - c->v) / c->vx;
            }
            // Comprobar también el ancho de las dos franjas en los extremos
            // aunque la capa solo tenga una frontera interior.
            if (l.paso && fabs(2 * c->radio / -c->vx - l.paso) > .05) l.paso = 0;
            if (l.paso) {
                double x0 = t[c->n - 1].x, error = 0;
                l.inicial[k - 1] = x0;
                for (int i = 0; i < c->n; i++) {
                    int m = c->n - 1 - i;
                    l.alfas[k - 1][m + 1] = t[i].a;
                    if (i) error = fmax(error, fabs(t[i].x - (x0 + m * l.paso)));
                }
                // Las cargas de cuatro alfas pueden rebasar en tres la última pareja.
                l.alfas[k - 1][0] = 0;
                memset(l.alfas[k - 1] + c->n + 1, 0, 4 * sizeof(float));
                l.error += error;
                if (!isfinite(x0) || l.error > .01) l.paso = 0;
            }
        }
    }
#endif
    fz_pixmap *pix = salida_tramas(ctx, reserva, w, h);
    l.rgb = pix->samples;
    paralelo((h + 31) / 32, &l, bloque);
    return pix;
}
