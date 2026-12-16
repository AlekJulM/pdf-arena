// Reducir una secuencia repetida de operadores de una función de tipo 4
// a un bucle nativo. Una vez que falla la guarda, la pila ya no cambia.
#include "pdf.h"

typedef struct {
    double x, y, dx, dy;
    int limite;
    fz_pixmap *pix;
    unsigned char *paleta;
} Iteracion;

#pragma STDC FP_CONTRACT OFF
static int pasos(double x, double y, int limite) {
    // Interior de la cardioide y del bulbo de periodo dos.
    double q = (x - .25) * (x - .25) + y * y;
    if (q * (q + x - .25) < .25 * y * y || (x + 1) * (x + 1) + y * y < .0625) return limite;
    double a = 0, b = 0;
    int i = 0;
    while (i < limite && a * a + b * b < 4) {
        double nuevo = fma(a, a, -b * b) + x;
        b = 2 * a * b + y;
        a = nuevo;
        i++;
    }
    return i;
}

static void fila(void *datos, size_t j) {
    Iteracion *s = datos;
    unsigned char *dst = s->pix->samples + j * s->pix->stride;
    double y = s->dy / 2 - (j + .5) * s->dy / s->pix->h + s->y;
    for (int i = 0; i < s->pix->w; i++) {
        int n = pasos((i + .5) * s->dx / s->pix->w - s->dx / 2 + s->x, y, s->limite);
        memcpy(dst + 3 * i, s->paleta + 3 * n, 3);
    }
}

static int compilar(const char *p, double *frecuencia, double *fases) {
    static const char cuerpo[] =
        "2 copy dup mul exch dup mul add 4 lt {2 copy mul 2 mul 3 1 roll "
        "dup mul exch dup mul exch sub 4 index add exch 3 index add 3 -1 roll 1 add 3 1 roll} if";
    if (!literal(&p, "{ 0 0 0")) return 0;
    int n = 0;
    while (literal(&p, cuerpo)) ++n;
    double corte;
    if (!n || !literal(&p, "pop pop 3 1 roll pop pop dup ") || !numero(&p, &corte) || corte != n ||
        !literal(&p, "ge {pop 0 0 0} {sqrt ") || !numero(&p, frecuencia) ||
        !literal(&p, "mul dup sin 1 add 2 div exch dup ") || !numero(&p, &fases[1]) ||
        !literal(&p, "add sin 1 add 2 div exch ") || !numero(&p, &fases[2]) ||
        !literal(&p, "add sin 1 add 2 div} ifelse }") || *espacios(p))
        return 0;
    return n;
}

fz_pixmap *funcion(Escena *e) {
    fz_context *ctx = e->ctx;
    char nombre[64];
    int fin = 0;
    if (sscanf(e->ops, " /%63s sh %n", nombre, &fin) != 1 || !fin || e->ops[fin]) return NULL;
    pdf_obj *sh = pdf_dict_gets(ctx, pdf_dict_get(ctx, e->res, PDF_NAME(Shading)), nombre);
    pdf_obj *fn = pdf_dict_get(ctx, sh, PDF_NAME(Function));
    double m[6], dom[4], r[6];
    if (pdf_dict_gets(ctx, sh, "BBox") || entero(ctx, sh, "ShadingType") != 1 ||
        !es(ctx, sh, "ColorSpace", "DeviceRGB") || entero(ctx, fn, "FunctionType") != 4 ||
        !lista(ctx, pdf_dict_gets(ctx, sh, "Matrix"), m, 6) ||
        !lista(ctx, pdf_dict_gets(ctx, sh, "Domain"), dom, 4) ||
        pdf_objcmp_resolve(ctx, pdf_dict_gets(ctx, sh, "Domain"), pdf_dict_gets(ctx, fn, "Domain")) ||
        !lista(ctx, pdf_dict_gets(ctx, fn, "Range"), r, 6) || m[1] || m[2] || m[0] <= 0 || m[3] <= 0)
        return NULL;
    for (int i = 0; i < 6; ++i)
        if (r[i] != i % 2) return NULL;
    // Recuperar decimales cortos que MuPDF almacena en binary32.
    for (int i = 0; i < 4; i++) {
        double corto = round(dom[i] * 1e6) / 1e6;
        if ((float)corto == dom[i]) dom[i] = corto;
    }
    double dx = dom[1] - dom[0], dy = dom[3] - dom[2];
    if (!igual(dx * m[0], e->caja.x1) || !igual(dy * m[3], e->caja.y1) || !igual(-dom[0] * m[0], m[4]) ||
        !igual(-dom[2] * m[3], m[5]))
        return NULL;
    size_t cap = 4 * 1024 * 1024;
    char *programa = fz_malloc(ctx, cap);
    double frecuencia = 0, fases[3] = {0};
    int n = 0;
    fz_try(ctx) {
        if (texto(ctx, fn, programa, cap)) n = compilar(programa, &frecuencia, fases);
    }
    fz_always(ctx) fz_free(ctx, programa);
    fz_catch(ctx) fz_rethrow(ctx);
    if (!n) return NULL;
    unsigned char *paleta = fz_calloc(ctx, n + 1, 3);
    fz_pixmap *pix = NULL;
    fz_try(ctx) {
        for (int i = 0; i < n; ++i)
            for (int k = 0; k < 3; ++k)
                paleta[3 * i + k] =
                    lround(127.5 * (1 + sin((sqrt(i) * frecuencia + fases[k]) * 0.017453292519943295)));
        pix = fz_new_pixmap(ctx, fz_device_rgb(ctx), e->w, e->h, NULL, 0);
        Iteracion s = {(dom[0] + dom[1]) / 2, (dom[2] + dom[3]) / 2, dx, dy, n, pix, paleta};
        paralelo(e->h, &s, fila);
    }
    fz_always(ctx) fz_free(ctx, paleta);
    fz_catch(ctx) fz_rethrow(ctx);
    return pix;
}
