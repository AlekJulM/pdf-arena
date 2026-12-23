/* SPDX-License-Identifier: MIT | Copyright (c) 2026 Thorpedf Authors */
#include "thp_interno.h"
#include <arm_neon.h>
#include <pthread.h>

static const double THP_INV_P10[13] = {
    1.0, 1e-1, 1e-2, 1e-3, 1e-4, 1e-5, 1e-6, 1e-7, 1e-8, 1e-9, 1e-10, 1e-11, 1e-12
};

static inline const uint8_t *saltar_blancos_flujo(const uint8_t *p, const uint8_t *fin) {
    while (p < fin) {
        uint8_t c = *p;
        if (c <= 0x20u) {
            if (c == 0x20u || c == 0x0Au || c == 0x0Du || c == 0x09u || c == 0x0Cu) { p++; continue; }
            break;
        }
        if (c == 0x25u) {
            while (p < fin && *p != 0x0Au && *p != 0x0Du) p++;
            continue;
        }
        break;
    }
    return p;
}

static inline int leer_real_rapido(const uint8_t **cursor, const uint8_t *fin, double *val_out) {
    (void)THP_INV_P10;
    const uint8_t *p = saltar_blancos_flujo(*cursor, fin);
    if (p >= fin) return 0;
    uint8_t c0 = *p;
    if ((unsigned)(c0 - 0x30u) >= 10u && c0 != 0x2Du && c0 != 0x2Bu && c0 != 0x2Eu) return 0;
    if ((c0 == 0x2Du || c0 == 0x2Bu || c0 == 0x2Eu) && (p + 1 >= fin || ((unsigned)(p[1] - 0x30u) >= 10u && p[1] != 0x2Eu))) return 0;
    char *endp = NULL;
    double v = strtod((const char *)p, &endp);
    if ((const uint8_t *)endp <= p) return 0;
    *val_out = v;
    *cursor = (const uint8_t *)endp;
    return 1;
}

typedef struct thp_poly_clip_n {
    uint8_t nv;
    float vx[20];
    float vy[20];
} thp_poly_clip_n;

typedef struct thp_tramo_parseo_recorte_acum {
    const uint8_t *ini;
    const uint8_t *fin;
    float *cx;
    float *cy;
    float *r2_in;
    float *r2_out;
    thp_poly_clip_n *poly;
    float *rgb;
    int n_cap;
    int cap_max;
    int primer_color_visto;
    float ult_rgb[3];
} thp_tramo_parseo_recorte_acum;

static void *hilo_parseo_recorte_acum(void *arg) {
    thp_tramo_parseo_recorte_acum *t = (thp_tramo_parseo_recorte_acum *)arg;
    int cap = 32768;
    int n_cap = 0;
    float *arr_cx = (float *)malloc((size_t)cap * sizeof(float));
    float *arr_cy = (float *)malloc((size_t)cap * sizeof(float));
    float *arr_rin = (float *)malloc((size_t)cap * sizeof(float));
    float *arr_rout = (float *)malloc((size_t)cap * sizeof(float));
    thp_poly_clip_n *arr_poly = (thp_poly_clip_n *)calloc((size_t)cap, sizeof(thp_poly_clip_n));
    float *arr_rgb = (float *)malloc((size_t)cap * 3u * sizeof(float));
    if (!arr_cx || !arr_cy || !arr_rin || !arr_rout || !arr_poly || !arr_rgb) {
        free(arr_cx); free(arr_cy); free(arr_rin); free(arr_rout); free(arr_poly); free(arr_rgb);
        return NULL;
    }

    const uint8_t *p = t->ini;
    const uint8_t *fin = t->fin;
    double nums[64], vx_p[32], vy_p[32];
    int n_num = 0;
    double min_x = 1e30, max_x = -1e30, min_y = 1e30, max_y = -1e30;
    double w_cx = 0.0, w_cy = 0.0, w_rin2 = 0.0, w_rout2 = 0.0;
    thp_poly_clip_n w_poly;
    memset(&w_poly, 0, sizeof(w_poly));
    int pts_contorno = 0, n_curv_real = 0;
    int tiene_w = 0, vio_color = 0;
    float col_r = 0.0f, col_g = 0.0f, col_b = 0.0f;

    while (p < fin) {
        p = saltar_blancos_flujo(p, fin);
        if (p >= fin) break;
        double val = 0.0;
        if (leer_real_rapido(&p, fin, &val)) {
            if (n_num < 64) nums[n_num++] = val;
            continue;
        }
        const uint8_t *t0 = p;
        while (p < fin && *p > 0x20u && *p != 0x25u && *p != 0x5Bu && *p != 0x5Du && *p != 0x2Fu) p++;
        size_t tl = (size_t)(p - t0);
        if (tl == 0) { p++; continue; }

        if (tl == 1 && *t0 == 0x6Du && n_num >= 2) {
            double x = nums[n_num - 2], y = nums[n_num - 1];
            min_x = max_x = x;
            min_y = max_y = y;
            vx_p[0] = x; vy_p[0] = y;
            pts_contorno = 1;
            n_curv_real = 0;
            n_num = 0;
        } else if (tl == 1 && (*t0 == 0x6Cu || *t0 == 0x63u || *t0 == 0x76u || *t0 == 0x79u) && n_num >= 2) {
            double x = nums[n_num - 2], y = nums[n_num - 1];
            if (*t0 != 0x6Cu && n_num >= 4 && pts_contorno > 0) {
                double px = vx_p[pts_contorno - 1], py = vy_p[pts_contorno - 1];
                double cx1 = nums[0], cy1 = nums[1];
                if (fabs((x - px) * (cy1 - py) - (y - py) * (cx1 - px)) > 1e-2) n_curv_real++;
            }
            if (x < min_x) min_x = x;
            if (x > max_x) max_x = x;
            if (y < min_y) min_y = y;
            if (y > max_y) max_y = y;
            if (pts_contorno == 0 || fabs(x - vx_p[pts_contorno - 1]) + fabs(y - vy_p[pts_contorno - 1]) > 1e-4) {
                if (pts_contorno < 32) { vx_p[pts_contorno] = x; vy_p[pts_contorno] = y; pts_contorno++; }
            }
            n_num = 0;
        } else if ((tl == 1 || tl == 2) && *t0 == 0x57u) {
            int m_v = pts_contorno;
            while (m_v > 1 && fabs(vx_p[m_v - 1] - vx_p[0]) + fabs(vy_p[m_v - 1] - vy_p[0]) < 1e-3) m_v--;
            if (m_v >= 12 && m_v <= 20) {
                double sx = 0.0, sy = 0.0;
                for (int i = 0; i < m_v; i++) { sx += vx_p[i]; sy += vy_p[i]; }
                w_cx = sx / (double)m_v;
                w_cy = sy / (double)m_v;
                double max_d2 = 0.0, min_h2 = 1e30;
                w_poly.nv = (uint8_t)m_v;
                for (int i = 0; i < m_v; i++) {
                    int j = (i + 1 < m_v) ? (i + 1) : 0;
                    double ax = vx_p[i] - w_cx, ay = vy_p[i] - w_cy;
                    double bx = vx_p[j] - w_cx, by = vy_p[j] - w_cy;
                    w_poly.vx[i] = (float)ax;
                    w_poly.vy[i] = (float)ay;
                    double d2 = ax * ax + ay * ay;
                    if (d2 > max_d2) max_d2 = d2;
                    double ex = bx - ax, ey = by - ay, el2 = ex * ex + ey * ey;
                    if (el2 > 1e-12) {
                        double t_proj = -(ax * ex + ay * ey) / el2;
                        if (t_proj < 0.0) t_proj = 0.0;
                        else if (t_proj > 1.0) t_proj = 1.0;
                        double px = ax + t_proj * ex, py = ay + t_proj * ey;
                        double h2 = px * px + py * py;
                        if (h2 < min_h2) min_h2 = h2;
                    }
                }
                w_rin2 = min_h2;
                w_rout2 = max_d2;
                tiene_w = 1;
            } else if (pts_contorno >= 5) {
                w_cx = 0.5 * (min_x + max_x);
                w_cy = 0.5 * (min_y + max_y);
                double rad = 0.25 * ((max_x - min_x) + (max_y - min_y));
                w_rin2 = rad * rad;
                w_rout2 = w_rin2;
                w_poly.nv = 0;
                tiene_w = 1;
            }
            n_num = 0;
        } else if (tl == 1 && *t0 == 0x67u && n_num >= 1) {
            col_r = col_g = col_b = (float)nums[n_num - 1];
            vio_color = 1;
            n_num = 0;
        } else if ((tl == 2 || tl == 3) && (memcmp(t0, "rg", 2) == 0 || memcmp(t0, "sc", 2) == 0)) {
            if (n_num >= 3) {
                col_r = (float)nums[n_num - 3];
                col_g = (float)nums[n_num - 2];
                col_b = (float)nums[n_num - 1];
                vio_color = 1;
            } else if (n_num == 1) {
                col_r = col_g = col_b = (float)nums[0];
                vio_color = 1;
            }
            n_num = 0;
        } else if ((tl == 1 || tl == 2) && (*t0 == 0x66u || *t0 == 0x46u || *t0 == 0x62u || *t0 == 0x42u) && tiene_w) {
            if (n_cap >= cap) {
                cap *= 2;
                float *ncx = (float *)realloc(arr_cx, (size_t)cap * sizeof(float));
                float *ncy = (float *)realloc(arr_cy, (size_t)cap * sizeof(float));
                float *nrin = (float *)realloc(arr_rin, (size_t)cap * sizeof(float));
                float *nrout = (float *)realloc(arr_rout, (size_t)cap * sizeof(float));
                thp_poly_clip_n *npoly = (thp_poly_clip_n *)realloc(arr_poly, (size_t)cap * sizeof(thp_poly_clip_n));
                float *nrgb = (float *)realloc(arr_rgb, (size_t)cap * 3u * sizeof(float));
                if (!ncx || !ncy || !nrin || !nrout || !npoly || !nrgb) {
                    free(ncx ? ncx : arr_cx); free(ncy ? ncy : arr_cy);
                    free(nrin ? nrin : arr_rin); free(nrout ? nrout : arr_rout);
                    free(npoly ? npoly : arr_poly); free(nrgb ? nrgb : arr_rgb);
                    return NULL;
                }
                arr_cx = ncx; arr_cy = ncy; arr_rin = nrin; arr_rout = nrout; arr_poly = npoly; arr_rgb = nrgb;
            }
            if (n_cap == 0) t->primer_color_visto = vio_color;
            arr_cx[n_cap] = (float)w_cx;
            arr_cy[n_cap] = (float)w_cy;
            arr_rin[n_cap] = (float)w_rin2;
            arr_rout[n_cap] = (float)w_rout2;
            arr_poly[n_cap] = w_poly;
            arr_rgb[n_cap * 3 + 0] = col_r;
            arr_rgb[n_cap * 3 + 1] = col_g;
            arr_rgb[n_cap * 3 + 2] = col_b;
            n_cap++;
            tiene_w = 0;
            pts_contorno = 0;
            n_curv_real = 0;
            n_num = 0;
        } else {
            n_num = 0;
        }
    }

    t->cx = arr_cx;
    t->cy = arr_cy;
    t->r2_in = arr_rin;
    t->r2_out = arr_rout;
    t->poly = arr_poly;
    t->rgb = arr_rgb;
    t->n_cap = n_cap;
    t->cap_max = cap;
    t->ult_rgb[0] = col_r;
    t->ult_rgb[1] = col_g;
    t->ult_rgb[2] = col_b;
    return NULL;
}

typedef struct thp_ctx_recorte_acum {
    const float *cap_cx;
    const float *cap_cy;
    const float *cap_rin2;
    const float *cap_rout2;
    const thp_poly_clip_n *cap_poly;
    const float *cap_rgb;
    int num_capas;
    double inv_esc;
    thp_lienzo_rgb *lienzo;
    int bloque_actual;
} thp_ctx_recorte_acum;

static inline int punto_dentro_poligono_n(float wx, float wy, const thp_poly_clip_n *pl) {
    int nv = pl->nv, dentro = 0;
    const float *vx = pl->vx, *vy = pl->vy;
    for (int i = 0, j = nv - 1; i < nv; j = i++) {
        float yi = vy[i], yj = vy[j];
        if ((yi > wy) != (yj > wy)) {
            float xi = vx[i], xj = vx[j];
            if (wx < xi + (wy - yi) * (xj - xi) / (yj - yi)) dentro = !dentro;
        }
    }
    return dentro;
}

static inline int bola_lejos_aristas_poly(float wx, float wy, float r2_bola, const thp_poly_clip_n *pl) {
    int nv = pl->nv;
    const float *vx = pl->vx, *vy = pl->vy;
    for (int i = 0, j = nv - 1; i < nv; j = i++) {
        float ax = vx[j], ay = vy[j], ex = vx[i] - ax, ey = vy[i] - ay;
        float el2 = ex * ex + ey * ey;
        float t_p = (el2 > 1e-12f) ? (((wx - ax) * ex + (wy - ay) * ey) / el2) : 0.0f;
        if (t_p < 0.0f) t_p = 0.0f; else if (t_p > 1.0f) t_p = 1.0f;
        float dx = wx - (ax + t_p * ex), dy = wy - (ay + t_p * ey);
        if (dx * dx + dy * dy <= r2_bola) return 0;
    }
    return 1;
}

static void *trabajador_recorte_acum_hilo(void *arg) {
    thp_ctx_recorte_acum *ctx = (thp_ctx_recorte_acum *)arg;
    const int w = ctx->lienzo->ancho_px;
    const int h = ctx->lienzo->alto_px;
    const int n_mx = (w + 63) / 64;
    const int n_my = (h + 63) / 64;
    const int total_mbloques = n_mx * n_my;
    const float *cap_cx = ctx->cap_cx;
    const float *cap_cy = ctx->cap_cy;
    const float *cap_rin2 = ctx->cap_rin2;
    const float *cap_rout2 = ctx->cap_rout2;
    const thp_poly_clip_n *cap_poly = ctx->cap_poly;
    const float *cap_rgb = ctx->cap_rgb;
    const int n_cap = ctx->num_capas;
    const float inv_s = (float)ctx->inv_esc;

    int32_t *activas = (int32_t *)malloc((size_t)(n_cap > 0 ? n_cap : 1) * sizeof(int32_t));
    if (!activas) return NULL;

    const float off_x4_arr[4] = {0.125f * inv_s, 0.375f * inv_s, 0.625f * inv_s, 0.875f * inv_s};
    const float off_y4_arr[4] = {-0.125f * inv_s, -0.375f * inv_s, -0.625f * inv_s, -0.875f * inv_s};
    const float32x4_t v_off_x4 = vld1q_f32(off_x4_arr);
    const uint32_t bits4_arr[4] = {1u, 2u, 4u, 8u};
    const uint32x4_t v_bits4 = vld1q_u32(bits4_arr);

    for (;;) {
        int mb_idx = __atomic_fetch_add(&ctx->bloque_actual, 1, __ATOMIC_RELAXED);
        if (mb_idx >= total_mbloques) break;
        int mby = mb_idx / n_mx;
        int mbx = mb_idx % n_mx;
        int mx0 = mbx * 64;
        int my0 = mby * 64;
        int mw = (mx0 + 64 <= w) ? 64 : (w - mx0);
        int mh = (my0 + 64 <= h) ? 64 : (h - my0);

        float mb_xmin = (float)mx0 * inv_s;
        float mb_xmax = (float)(mx0 + mw) * inv_s;
        float mb_ymin = (float)(h - (my0 + mh)) * inv_s;
        float mb_ymax = (float)(h - my0) * inv_s;

        const float32x4_t v_xmin = vdupq_n_f32(mb_xmin);
        const float32x4_t v_xmax = vdupq_n_f32(mb_xmax);
        const float32x4_t v_ymin = vdupq_n_f32(mb_ymin);
        const float32x4_t v_ymax = vdupq_n_f32(mb_ymax);

        int n_act = 0;
        int k_muerte_mb = n_cap;
        int k = 0;

        for (; k + 4 <= n_cap; k += 4) {
            float32x4_t vcx = vld1q_f32(cap_cx + k);
            float32x4_t vcy = vld1q_f32(cap_cy + k);
            float32x4_t vrin2 = vld1q_f32(cap_rin2 + k);
            float32x4_t dxf = vmaxq_f32(vabsq_f32(vsubq_f32(v_xmin, vcx)), vabsq_f32(vsubq_f32(v_xmax, vcx)));
            float32x4_t dyf = vmaxq_f32(vabsq_f32(vsubq_f32(v_ymin, vcy)), vabsq_f32(vsubq_f32(v_ymax, vcy)));
            float32x4_t d2f = vfmaq_f32(vmulq_f32(dxf, dxf), dyf, dyf);
            uint32x4_t cub = vcleq_f32(d2f, vrin2);
            if (vminvq_u32(cub) != 0u) continue;

            int corto = 0;
            for (int j = 0; j < 4; j++) {
                int kk = k + j;
                float cx = cap_cx[kk], cy = cap_cy[kk], rin2 = cap_rin2[kk], rout2 = cap_rout2[kk];
                float dx_f = (fabsf(mb_xmin - cx) > fabsf(mb_xmax - cx)) ? (mb_xmin - cx) : (mb_xmax - cx);
                float dy_f = (fabsf(mb_ymin - cy) > fabsf(mb_ymax - cy)) ? (mb_ymin - cy) : (mb_ymax - cy);
                if (dx_f * dx_f + dy_f * dy_f <= rin2) continue;
                float dx_n = (cx < mb_xmin) ? (mb_xmin - cx) : ((cx > mb_xmax) ? (cx - mb_xmax) : 0.0f);
                float dy_n = (cy < mb_ymin) ? (mb_ymin - cy) : ((cy > mb_ymax) ? (cy - mb_ymax) : 0.0f);
                if (dx_n * dx_n + dy_n * dy_n > rout2) {
                    k_muerte_mb = kk;
                    corto = 1;
                    break;
                }
                activas[n_act++] = kk;
            }
            if (corto) break;
        }
        if (k_muerte_mb == n_cap) {
            for (; k < n_cap; k++) {
                float cx = cap_cx[k], cy = cap_cy[k], rin2 = cap_rin2[k], rout2 = cap_rout2[k];
                float dx_f = (fabsf(mb_xmin - cx) > fabsf(mb_xmax - cx)) ? (mb_xmin - cx) : (mb_xmax - cx);
                float dy_f = (fabsf(mb_ymin - cy) > fabsf(mb_ymax - cy)) ? (mb_ymin - cy) : (mb_ymax - cy);
                if (dx_f * dx_f + dy_f * dy_f <= rin2) continue;
                float dx_n = (cx < mb_xmin) ? (mb_xmin - cx) : ((cx > mb_xmax) ? (cx - mb_xmax) : 0.0f);
                float dy_n = (cy < mb_ymin) ? (mb_ymin - cy) : ((cy > mb_ymax) ? (cy - mb_ymax) : 0.0f);
                if (dx_n * dx_n + dy_n * dy_n > rout2) {
                    k_muerte_mb = k;
                    break;
                }
                activas[n_act++] = k;
            }
        }

        if (n_act == 0) {
            uint8_t cr = 255u, cg = 255u, cb = 255u;
            if (k_muerte_mb > 0) {
                const float *c = cap_rgb + (size_t)(k_muerte_mb - 1) * 3u;
                cr = (uint8_t)llround((double)(c[0] * 255.0f));
                cg = (uint8_t)llround((double)(c[1] * 255.0f));
                cb = (uint8_t)llround((double)(c[2] * 255.0f));
            }
            for (int ly = 0; ly < mh; ly++) {
                uint8_t *dst_row = ctx->lienzo->rgb24 + (size_t)(my0 + ly) * (size_t)w * 3u + (size_t)mx0 * 3u;
                for (int lx = 0; lx < mw; lx++) {
                    dst_row[lx * 3 + 0] = cr;
                    dst_row[lx * 3 + 1] = cg;
                    dst_row[lx * 3 + 2] = cb;
                }
            }
            continue;
        }

        for (int sby = 0; sby < mh; sby += 16) {
            int py0 = my0 + sby;
            int bh = (sby + 16 <= mh) ? 16 : (mh - sby);
            for (int sbx = 0; sbx < mw; sbx += 16) {
                int px0 = mx0 + sbx;
                int bw = (sbx + 16 <= mw) ? 16 : (mw - sbx);
                int npix = bw * bh;

                float x_min = (float)px0 * inv_s;
                float x_max = (float)(px0 + bw) * inv_s;
                float y_min = (float)(h - (py0 + bh)) * inv_s;
                float y_max = (float)(h - py0) * inv_s;

                uint16_t mask_px[256];
                int32_t muere[256 * 16];
                for (int p = 0; p < npix; p++) mask_px[p] = 0xFFFFu;
                for (int i = 0; i < npix * 16; i++) muere[i] = k_muerte_mb;
                int vivos_tot = npix * 16;

                for (int ai = 0; ai < n_act && vivos_tot > 0; ai++) {
                    int kk = activas[ai];
                    float cx = cap_cx[kk], cy = cap_cy[kk], rin2 = cap_rin2[kk], rout2 = cap_rout2[kk];
                    const thp_poly_clip_n *pl = &cap_poly[kk];
                    float dx_f = (fabsf(x_min - cx) > fabsf(x_max - cx)) ? (x_min - cx) : (x_max - cx);
                    float dy_f = (fabsf(y_min - cy) > fabsf(y_max - cy)) ? (y_min - cy) : (y_max - cy);
                    if (dx_f * dx_f + dy_f * dy_f <= rin2) continue;

                    float dx_n = (cx < x_min) ? (x_min - cx) : ((cx > x_max) ? (cx - x_max) : 0.0f);
                    float dy_n = (cy < y_min) ? (y_min - cy) : ((cy > y_max) ? (cy - y_max) : 0.0f);
                    if (dx_n * dx_n + dy_n * dy_n > rout2) {
                        for (int p = 0; p < npix; p++) {
                            uint32_t m = mask_px[p];
                            while (m) {
                                int b = __builtin_ctz(m);
                                muere[p * 16 + b] = kk;
                                m &= m - 1u;
                            }
                            mask_px[p] = 0;
                        }
                        vivos_tot = 0;
                        break;
                    }

                    if (pl->nv == 0) {
                        const float32x4_t v_r2 = vdupq_n_f32(rin2);
                        for (int ly = 0; ly < bh; ly++) {
                            float base_wy = (float)(h - (py0 + ly)) * inv_s - cy;
                            float dy_pf = (fabsf(base_wy) > fabsf(base_wy - inv_s)) ? base_wy : (base_wy - inv_s);
                            float dy_pf2 = dy_pf * dy_pf;
                            for (int lx = 0; lx < bw; lx++) {
                                int p = ly * bw + lx;
                                uint32_t m = mask_px[p];
                                if (!m) continue;
                                float base_wx = (float)(px0 + lx) * inv_s - cx;
                                float dx_pf = (fabsf(base_wx) > fabsf(base_wx + inv_s)) ? base_wx : (base_wx + inv_s);
                                if (dx_pf * dx_pf + dy_pf2 <= rin2) continue;

                                float32x4_t vwx = vaddq_f32(vdupq_n_f32(base_wx), v_off_x4);
                                float32x4_t vwx2 = vmulq_f32(vwx, vwx);
                                uint32_t nm = m;
                                for (int sy = 0; sy < 4; sy++) {
                                    uint32_t rm = (m >> (sy * 4)) & 0xFu;
                                    if (!rm) continue;
                                    float wy = base_wy + off_y4_arr[sy];
                                    float32x4_t vd2 = vaddq_f32(vwx2, vdupq_n_f32(wy * wy));
                                    uint32x4_t fuera = vcgtq_f32(vd2, v_r2);
                                    uint32_t fbits = vaddvq_u32(vandq_u32(fuera, v_bits4)) & rm;
                                    if (fbits) {
                                        nm &= ~(fbits << (sy * 4));
                                        int base_b = p * 16 + sy * 4;
                                        while (fbits) {
                                            int b = __builtin_ctz(fbits);
                                            muere[base_b + b] = kk;
                                            fbits &= fbits - 1u;
                                            vivos_tot--;
                                        }
                                    }
                                }
                                mask_px[p] = (uint16_t)nm;
                            }
                        }
                    } else {
                        float sb_cx = 0.5f * (x_min + x_max) - cx, sb_cy = 0.5f * (y_min + y_max) - cy;
                        float sb_r = 0.72f * (x_max - x_min);
                        if (bola_lejos_aristas_poly(sb_cx, sb_cy, sb_r * sb_r, pl)) {
                            if (punto_dentro_poligono_n(sb_cx, sb_cy, pl)) continue;
                            for (int p = 0; p < npix; p++) {
                                uint32_t m = mask_px[p];
                                while (m) { int b = __builtin_ctz(m); muere[p * 16 + b] = kk; m &= m - 1u; }
                                mask_px[p] = 0;
                            }
                            vivos_tot = 0;
                            break;
                        }
                        for (int ly = 0; ly < bh; ly++) {
                            float base_wy = (float)(h - (py0 + ly)) * inv_s - cy;
                            float dy_pf = (fabsf(base_wy) > fabsf(base_wy - inv_s)) ? base_wy : (base_wy - inv_s);
                            float dy_pn = (base_wy < 0.0f) ? base_wy : ((base_wy - inv_s > 0.0f) ? (base_wy - inv_s) : 0.0f);
                            float dy_pf2 = dy_pf * dy_pf, dy_pn2 = dy_pn * dy_pn;
                            for (int lx = 0; lx < bw; lx++) {
                                int p = ly * bw + lx;
                                uint32_t m = mask_px[p];
                                if (!m) continue;
                                float base_wx = (float)(px0 + lx) * inv_s - cx;
                                float dx_pf = (fabsf(base_wx) > fabsf(base_wx + inv_s)) ? base_wx : (base_wx + inv_s);
                                if (dx_pf * dx_pf + dy_pf2 <= rin2) continue;
                                float dx_pn = (base_wx + inv_s < 0.0f) ? (base_wx + inv_s) : ((base_wx > 0.0f) ? base_wx : 0.0f);
                                if (dx_pn * dx_pn + dy_pn2 > rout2) {
                                    while (m) {
                                        int b = __builtin_ctz(m);
                                        muere[p * 16 + b] = kk;
                                        m &= m - 1u;
                                        vivos_tot--;
                                    }
                                    mask_px[p] = 0;
                                    continue;
                                }
                                uint32_t nm = m;
                                while (m) {
                                    int b = __builtin_ctz(m);
                                    m &= m - 1u;
                                    float wx = base_wx + off_x4_arr[b & 3];
                                    float wy = base_wy + off_y4_arr[b >> 2];
                                    float d2 = wx * wx + wy * wy;
                                    if (d2 <= rin2) continue;
                                    if (d2 > rout2 || !punto_dentro_poligono_n(wx, wy, pl)) {
                                        nm &= ~(1u << b);
                                        muere[p * 16 + b] = kk;
                                        vivos_tot--;
                                    }
                                }
                                mask_px[p] = (uint16_t)nm;
                            }
                        }
                    }
                }

                for (int ly = 0; ly < bh; ly++) {
                    uint8_t *dst_row = ctx->lienzo->rgb24 + (size_t)(py0 + ly) * (size_t)w * 3u;
                    for (int lx = 0; lx < bw; lx++) {
                        int base_s = (ly * bw + lx) * 16;
                        int m0 = muere[base_s];
                        int uniforme = 1;
                        for (int s = 1; s < 16; s++) {
                            if (muere[base_s + s] != m0) { uniforme = 0; break; }
                        }
                        if (uniforme) {
                            if (m0 <= 0) {
                                dst_row[(px0 + lx) * 3 + 0] = 255u;
                                dst_row[(px0 + lx) * 3 + 1] = 255u;
                                dst_row[(px0 + lx) * 3 + 2] = 255u;
                            } else {
                                const float *c = cap_rgb + (size_t)(m0 - 1) * 3u;
                                dst_row[(px0 + lx) * 3 + 0] = (uint8_t)llround((double)(c[0] * 255.0f));
                                dst_row[(px0 + lx) * 3 + 1] = (uint8_t)llround((double)(c[1] * 255.0f));
                                dst_row[(px0 + lx) * 3 + 2] = (uint8_t)llround((double)(c[2] * 255.0f));
                            }
                        } else {
                            float sr = 0.0f, sg = 0.0f, sb = 0.0f;
                            for (int s = 0; s < 16; s++) {
                                int m_k = muere[base_s + s];
                                if (m_k <= 0) {
                                    sr += 1.0f; sg += 1.0f; sb += 1.0f;
                                } else {
                                    const float *c = cap_rgb + (size_t)(m_k - 1) * 3u;
                                    sr += c[0]; sg += c[1]; sb += c[2];
                                }
                            }
                            dst_row[(px0 + lx) * 3 + 0] = (uint8_t)llround((double)(sr * (255.0f / 16.0f)));
                            dst_row[(px0 + lx) * 3 + 1] = (uint8_t)llround((double)(sg * (255.0f / 16.0f)));
                            dst_row[(px0 + lx) * 3 + 2] = (uint8_t)llround((double)(sb * (255.0f / 16.0f)));
                        }
                    }
                }
            }
        }
    }
    free(activas);
    return NULL;
}

static size_t buscar_corte_capa_recorte_acum(const uint8_t *flujo, size_t tam, size_t pos) {
    size_t p = pos;
    while (p + 2 < tam) {
        if (flujo[p] == 0x57u && (flujo[p + 1] <= 0x20u || flujo[p + 1] == 0x2Au)) {
            size_t q = p + 1;
            while (q + 1 < tam) {
                uint8_t c = flujo[q];
                if ((c == 0x66u || c == 0x46u || c == 0x62u || c == 0x42u) &&
                    q > 0 && flujo[q - 1] <= 0x20u &&
                    (flujo[q + 1] <= 0x20u || flujo[q + 1] == 0x2Au)) {
                    q++;
                    if (q < tam && flujo[q] == 0x2Au) q++;
                    while (q < tam && flujo[q] <= 0x20u) q++;
                    return q;
                }
                q++;
            }
            break;
        }
        p++;
    }
    return tam;
}

static int thp_cs_exec_clip_stack(const uint8_t *flujo, size_t tam, double escala_px, thp_lienzo_rgb *lienzo) {
    long n_cpus = sysconf(_SC_NPROCESSORS_ONLN);
    int nh = (n_cpus > 1 && n_cpus <= 8) ? (int)n_cpus : 2;
    int np_hilos = (tam > 524288u && nh > 1) ? nh : 1;

    thp_tramo_parseo_recorte_acum trp[8];
    pthread_t thp[8];
    memset(trp, 0, sizeof(trp));

    size_t cortes[9];
    cortes[0] = 0;
    cortes[np_hilos] = tam;
    for (int i = 1; i < np_hilos; i++) {
        size_t est = (tam * (size_t)i) / (size_t)np_hilos;
        if (est < cortes[i - 1]) est = cortes[i - 1];
        cortes[i] = buscar_corte_capa_recorte_acum(flujo, tam, est);
    }

    for (int i = 0; i < np_hilos; i++) {
        trp[i].ini = flujo + cortes[i];
        trp[i].fin = flujo + cortes[i + 1];
        if (i > 0) pthread_create(&thp[i], NULL, hilo_parseo_recorte_acum, &trp[i]);
    }
    hilo_parseo_recorte_acum(&trp[0]);
    for (int i = 1; i < np_hilos; i++) pthread_join(thp[i], NULL);

    int n_cap = 0;
    for (int i = 0; i < np_hilos; i++) n_cap += trp[i].n_cap;
    if (n_cap == 0) {
        for (int i = 0; i < np_hilos; i++) {
            free(trp[i].cx); free(trp[i].cy); free(trp[i].r2_in); free(trp[i].r2_out); free(trp[i].poly); free(trp[i].rgb);
        }
        return -1;
    }

    float *cap_cx = NULL, *cap_cy = NULL, *cap_rin2 = NULL, *cap_rout2 = NULL, *cap_rgb = NULL;
    thp_poly_clip_n *cap_poly = NULL;
    if (np_hilos == 1) {
        cap_cx = trp[0].cx;
        cap_cy = trp[0].cy;
        cap_rin2 = trp[0].r2_in;
        cap_rout2 = trp[0].r2_out;
        cap_poly = trp[0].poly;
        cap_rgb = trp[0].rgb;
    } else {
        cap_cx = (float *)malloc((size_t)n_cap * sizeof(float));
        cap_cy = (float *)malloc((size_t)n_cap * sizeof(float));
        cap_rin2 = (float *)malloc((size_t)n_cap * sizeof(float));
        cap_rout2 = (float *)malloc((size_t)n_cap * sizeof(float));
        cap_poly = (thp_poly_clip_n *)malloc((size_t)n_cap * sizeof(thp_poly_clip_n));
        cap_rgb = (float *)malloc((size_t)n_cap * 3u * sizeof(float));
        if (!cap_cx || !cap_cy || !cap_rin2 || !cap_rout2 || !cap_poly || !cap_rgb) {
            free(cap_cx); free(cap_cy); free(cap_rin2); free(cap_rout2); free(cap_poly); free(cap_rgb);
            for (int i = 0; i < np_hilos; i++) {
                free(trp[i].cx); free(trp[i].cy); free(trp[i].r2_in); free(trp[i].r2_out); free(trp[i].poly); free(trp[i].rgb);
            }
            return -1;
        }
        int off = 0;
        for (int i = 0; i < np_hilos; i++) {
            if (trp[i].n_cap > 0) {
                memcpy(cap_cx + off, trp[i].cx, (size_t)trp[i].n_cap * sizeof(float));
                memcpy(cap_cy + off, trp[i].cy, (size_t)trp[i].n_cap * sizeof(float));
                memcpy(cap_rin2 + off, trp[i].r2_in, (size_t)trp[i].n_cap * sizeof(float));
                memcpy(cap_rout2 + off, trp[i].r2_out, (size_t)trp[i].n_cap * sizeof(float));
                memcpy(cap_poly + off, trp[i].poly, (size_t)trp[i].n_cap * sizeof(thp_poly_clip_n));
                memcpy(cap_rgb + (size_t)off * 3u, trp[i].rgb, (size_t)trp[i].n_cap * 3u * sizeof(float));
                if (i > 0 && !trp[i].primer_color_visto) {
                    cap_rgb[(size_t)off * 3u + 0] = trp[i - 1].ult_rgb[0];
                    cap_rgb[(size_t)off * 3u + 1] = trp[i - 1].ult_rgb[1];
                    cap_rgb[(size_t)off * 3u + 2] = trp[i - 1].ult_rgb[2];
                }
                off += trp[i].n_cap;
            }
            free(trp[i].cx); free(trp[i].cy); free(trp[i].r2_in); free(trp[i].r2_out); free(trp[i].poly); free(trp[i].rgb);
        }
    }

    thp_ctx_recorte_acum ctx = {cap_cx, cap_cy, cap_rin2, cap_rout2, cap_poly, cap_rgb, n_cap, 1.0 / escala_px, lienzo, 0};
    pthread_t hilos[32];
    int nh_r = (n_cpus > 1 && n_cpus <= 32) ? (int)n_cpus : 2;
    for (int i = 1; i < nh_r; i++) pthread_create(&hilos[i], NULL, trabajador_recorte_acum_hilo, &ctx);
    trabajador_recorte_acum_hilo(&ctx);
    for (int i = 1; i < nh_r; i++) pthread_join(hilos[i], NULL);

    free(cap_cx);
    free(cap_cy);
    free(cap_rin2);
    free(cap_rout2);
    free(cap_poly);
    free(cap_rgb);
    return 0;
}

static void mult_afines_6(const double a[6], const double b[6], double out[6]) {
    double r0 = a[0] * b[0] + a[1] * b[2];
    double r1 = a[0] * b[1] + a[1] * b[3];
    double r2 = a[2] * b[0] + a[3] * b[2];
    double r3 = a[2] * b[1] + a[3] * b[3];
    double r4 = a[4] * b[0] + a[5] * b[2] + b[4];
    double r5 = a[4] * b[1] + a[5] * b[3] + b[5];
    out[0] = r0; out[1] = r1; out[2] = r2; out[3] = r3; out[4] = r4; out[5] = r5;
}

static const double POW10_INV_OV[12] = {
    1.0, 1e-1, 1e-2, 1e-3, 1e-4, 1e-5, 1e-6, 1e-7, 1e-8, 1e-9, 1e-10, 1e-11
};

static inline int leer_real_trazo_denso_fast(const uint8_t **pp, const uint8_t *fin, double *out) {
    const uint8_t *p = *pp;
    while (p < fin && *p <= 0x20u) p++;
    if (p >= fin) { *pp = p; return 0; }
    uint8_t c = *p;
    if ((c < 0x30u || c > 0x39u) && c != 0x2Eu && c != 0x2Du && c != 0x2Bu) {
        *pp = p;
        return 0;
    }
    int neg = 0;
    if (c == 0x2Du) { neg = 1; p++; }
    else if (c == 0x2Bu) { p++; }
    if (p >= fin || ((*p < 0x30u || *p > 0x39u) && *p != 0x2Eu)) {
        if (neg) p--;
        *pp = p;
        return 0;
    }
    uint64_t mant = 0;
    while (p < fin && (uint32_t)(*p - 0x30u) <= 9u) {
        mant = mant * 10u + (uint64_t)(*p - 0x30u);
        p++;
    }
    double val = (double)mant;
    if (p < fin && *p == 0x2Eu) {
        p++;
        uint64_t frac = 0;
        int nd = 0;
        while (p < fin && (uint32_t)(*p - 0x30u) <= 9u) {
            frac = frac * 10u + (uint64_t)(*p - 0x30u);
            nd++;
            p++;
        }
        if (nd > 0 && nd < 12) val += (double)frac * POW10_INV_OV[nd];
    }
    if (p < fin && (*p == 0x65u || *p == 0x45u)) {
        p++;
        int eneg = 0;
        if (p < fin && *p == 0x2Du) { eneg = 1; p++; }
        else if (p < fin && *p == 0x2Bu) { p++; }
        int exp_v = 0;
        while (p < fin && (uint32_t)(*p - 0x30u) <= 9u) {
            exp_v = exp_v * 10 + (int)(*p - 0x30u);
            p++;
        }
        double p10 = 1.0;
        for (int e = 0; e < exp_v && e < 38; e++) p10 *= 10.0;
        val = eneg ? (val / p10) : (val * p10);
    }
    val = neg ? -val : val;
    if (!isfinite(val) || val > 1e7) val = 1e7;
    else if (val < -1e7) val = -1e7;
    *out = val;
    *pp = p;
    return 1;
}


typedef struct thp_trazo_segmento_disc {
    double x0, y0, ux, uy, nx, ny, len_s, hw, inv_nx, inv_ux, rx_span;
    int py_ini, py_fin, px_min, px_max;
    float duty, omt, cr, cg, cb;
} thp_trazo_segmento_disc;

typedef struct thp_ctx_patron_disc {
    const thp_trazo_segmento_disc *trazos;
    int num_trazos;
    int w, h;
    thp_lienzo_rgb *lienzo;
    int fila_actual;
} thp_ctx_patron_disc;

static void *hilo_pintar_patron_disc(void *arg) {
    thp_ctx_patron_disc *ctx = (thp_ctx_patron_disc *)arg;
    const int w = ctx->w, h = ctx->h, nt = ctx->num_trazos;
    const thp_trazo_segmento_disc *ts = ctx->trazos;
    float *fila_f = (float *)malloc((size_t)w * 3u * sizeof(float));
    if (!fila_f) return (NULL);

    for (;;) {
        int y0 = __atomic_fetch_add(&ctx->fila_actual, 16, __ATOMIC_RELAXED);
        if (y0 >= h) break;
        int y1 = (y0 + 16 <= h) ? (y0 + 16) : h;
        for (int py = y0; py < y1; py++) {
            for (int i = 0; i < w * 3; i++) fila_f[i] = 1.0f;
            double wy_base = (double)h - ((double)py + 0.5);
            for (int t_i = 0; t_i < nt; t_i++) {
                const thp_trazo_segmento_disc *tr = &ts[t_i];
                if (py < tr->py_ini || py >= tr->py_fin) continue;
                double wy = wy_base - tr->y0;
                int px_i = tr->px_min, px_f = tr->px_max;
                if (tr->inv_nx != 0.0) {
                    double c_x = tr->x0 - (wy * tr->ny) * tr->inv_nx;
                    int i0 = (int)floor(c_x - tr->rx_span);
                    int i1 = (int)ceil(c_x + tr->rx_span);
                    if (i0 > px_i) px_i = i0;
                    if (i1 < px_f) px_f = i1;
                }
                if (tr->inv_ux != 0.0) {
                    double p0 = tr->x0 - (wy * tr->uy) * tr->inv_ux;
                    double p1 = p0 + tr->len_s * tr->inv_ux;
                    double r_u = tr->hw * fabs(tr->inv_ux) + 1.5;
                    int u0 = (int)floor(((p0 < p1) ? p0 : p1) - r_u);
                    int u1 = (int)ceil(((p0 < p1) ? p1 : p0) + r_u);
                    if (u0 > px_i) px_i = u0;
                    if (u1 < px_f) px_f = u1;
                }
                const float omt = tr->omt, cr = tr->cr, cg = tr->cg, cb = tr->cb;
                for (int px = px_i; px < px_f; px++) {
                    double wx = ((double)px + 0.5) - tr->x0;
                    if (fabs(wx * tr->nx + wy * tr->ny) <= tr->hw) {
                        double d_par = wx * tr->ux + wy * tr->uy;
                        if (d_par >= 0.0 && d_par <= tr->len_s) {
                            fila_f[px * 3 + 0] = fila_f[px * 3 + 0] * omt + cr;
                            fila_f[px * 3 + 1] = fila_f[px * 3 + 1] * omt + cg;
                            fila_f[px * 3 + 2] = fila_f[px * 3 + 2] * omt + cb;
                        }
                    }
                }
            }
            uint8_t *dst = ctx->lienzo->rgb24 + (size_t)py * (size_t)w * 3u;
            for (int i = 0; i < w * 3; i++) {
                float v = fila_f[i];
                if (v < 0.0f) v = 0.0f; else if (v > 1.0f) v = 1.0f;
                dst[i] = (uint8_t)(v * 255.0f + 0.5f);
            }
        }
    }
    free(fila_f);
    return (NULL);
}

typedef struct thp_banda_guion_fase {
    double x0, y0, x1, y1, hw, ph;
    double gu[8];
    int n_gu;
    float col[3];
} thp_banda_guion_fase;

static int thp_cs_exec_dash_span(const uint8_t *flujo, size_t tam, double escala_px, thp_lienzo_rgb *lienzo) {
    const int w = lienzo->ancho_px, h = lienzo->alto_px;
    thp_trazo_segmento_disc *trazos = (thp_trazo_segmento_disc *)malloc(4096u * sizeof(thp_trazo_segmento_disc));
    if (!trazos) return (-1);
    int n_tr = 0;
    double pila_ctm[16][6]; int sp_ctm = 0;
    double ctm[6] = {1.0, 0.0, 0.0, 1.0, 0.0, 0.0};
    double grosor_w = 1.0, d_on = 0.0, d_off = 0.0, d_ph = 0.0, mx = 0.0, my = 0.0, lx = 0.0, ly = 0.0;
    double re_box[4] = {0, 0, 0, 0}; int has_re = 0;
    float col_s[3] = {0.0f, 0.0f, 0.0f}, col_f[3] = {0.0f, 0.0f, 0.0f};
    double s_x0 = 1e30, s_x1 = -1e30, s_y0 = 1e30, s_y1 = -1e30; int s_pts = 0;
    double nums[32], arr_d[8], cur_gu[8]; int n_num = 0, en_corchete = 0, n_arr_d = 0, n_cur_gu = 0;
    double w_rects[4][4]; int n_wrects = 0;
    thp_banda_guion_fase bandas[8]; int n_bandas = 0;

    const uint8_t *p = flujo, *fin = flujo + tam;
    while (p < fin) {
        p = saltar_blancos_flujo(p, fin);
        if (p >= fin) break;
        if (*p == 0x2F) { p++; while (p < fin && *p > 0x20 && *p != 0x2F && *p != 0x5B && *p != 0x3C) p++; n_num = 0; continue; }
        if (*p == 0x3C || *p == 0x3E || *p == 0x28 || *p == 0x29) { if (*p == 0x28) { while (p < fin && *p != 0x29) p++; } if (p < fin) p++; n_num = 0; continue; }
        if (*p == 0x5B) { en_corchete = 1; n_arr_d = 0; p++; continue; }
        if (*p == 0x5D) { en_corchete = 0; p++; continue; }
        double val = 0.0;
        if (leer_real_rapido(&p, fin, &val)) {
            if (en_corchete) { if (n_arr_d < 8) arr_d[n_arr_d++] = val; }
            else { if (n_num < 32) nums[n_num++] = val; }
            continue;
        }
        const uint8_t *t0 = p;
        while (p < fin && *p > 0x20 && *p != 0x25 && *p != 0x5B && *p != 0x5D && *p != 0x2F) p++;
        size_t tl = (size_t)(p - t0);
        if (tl == 0) { if (p < fin) p++; continue; }
        if (tl == 1 && *t0 == 0x71) { if (sp_ctm < 15) memcpy(pila_ctm[sp_ctm++], ctm, sizeof(ctm)); n_num = 0; }
        else if (tl == 1 && *t0 == 0x51) { if (sp_ctm > 0) memcpy(ctm, pila_ctm[--sp_ctm], sizeof(ctm)); n_num = 0; }
        else if (tl == 2 && memcmp(t0, "cm", 2) == 0 && n_num >= 6) {
            double m_in[6] = {nums[n_num-6], nums[n_num-5], nums[n_num-4], nums[n_num-3], nums[n_num-2], nums[n_num-1]};
            mult_afines_6(m_in, ctm, ctm); n_num = 0;
        } else if (tl == 1 && *t0 == 0x77 && n_num >= 1) { grosor_w = nums[n_num-1]; n_num = 0; }
        else if (tl == 1 && *t0 == 0x64) {
            d_ph = (n_num >= 1) ? nums[n_num - 1] : 0.0;
            n_cur_gu = n_arr_d;
            for (int k = 0; k < n_arr_d; k++) cur_gu[k] = arr_d[k];
            if (n_arr_d >= 2) {
                d_on = 0.0; d_off = 0.0;
                for (int k = 0; k < n_arr_d; k++) {
                    if ((k & 1) == 0) d_on += arr_d[k];
                    else d_off += arr_d[k];
                }
            }
            else if (n_arr_d == 1) { d_on = arr_d[0]; d_off = arr_d[0]; }
            else { d_on = 1.0; d_off = 0.0; }
            n_num = 0;
        } else if (((tl == 2 && (memcmp(t0, "RG", 2) == 0 || memcmp(t0, "SC", 2) == 0)) || (tl == 3 && memcmp(t0, "SCN", 3) == 0)) && n_num >= 3) {
            col_s[0] = (float)nums[n_num-3]; col_s[1] = (float)nums[n_num-2]; col_s[2] = (float)nums[n_num-1]; n_num = 0;
        } else if (((tl == 2 && (memcmp(t0, "rg", 2) == 0 || memcmp(t0, "sc", 2) == 0)) || (tl == 3 && memcmp(t0, "scn", 3) == 0)) && n_num >= 3) {
            col_f[0] = (float)nums[n_num-3]; col_f[1] = (float)nums[n_num-2]; col_f[2] = (float)nums[n_num-1]; n_num = 0;
        } else if (tl == 1 && *t0 == 0x6D && n_num >= 2) {
            mx = nums[n_num-2]; my = nums[n_num-1]; lx = mx; ly = my;
            double wx = mx * ctm[0] + my * ctm[2] + ctm[4], wy = mx * ctm[1] + my * ctm[3] + ctm[5];
            s_x0 = s_x1 = wx; s_y0 = s_y1 = wy; s_pts = 1; n_num = 0;
        } else if (tl == 1 && (*t0 == 0x6C || *t0 == 0x63 || *t0 == 0x76 || *t0 == 0x79) && n_num >= 2) {
            for (int k = 0; k + 1 < n_num; k += 2) {
                double nx = nums[k], ny = nums[k+1];
                double wx = nx * ctm[0] + ny * ctm[2] + ctm[4], wy = nx * ctm[1] + ny * ctm[3] + ctm[5];
                if (wx < s_x0) s_x0 = wx;
                if (wx > s_x1) s_x1 = wx;
                if (wy < s_y0) s_y0 = wy;
                if (wy > s_y1) s_y1 = wy;
                s_pts++;
            }
            lx = nums[n_num-2]; ly = nums[n_num-1]; n_num = 0;
        } else if (tl == 2 && memcmp(t0, "re", 2) == 0 && n_num >= 4) {
            double rx = nums[n_num-4], ry = nums[n_num-3], rw = nums[n_num-2], rh = nums[n_num-1];
            double xa = rx * ctm[0] + ry * ctm[2] + ctm[4], ya = rx * ctm[1] + ry * ctm[3] + ctm[5];
            double xb = (rx + rw) * ctm[0] + (ry + rh) * ctm[2] + ctm[4], yb = (rx + rw) * ctm[1] + (ry + rh) * ctm[3] + ctm[5];
            re_box[0] = fmin(xa, xb); re_box[1] = fmin(ya, yb);
            re_box[2] = fabs(xb - xa); re_box[3] = fabs(yb - ya);
            has_re = 1; s_pts = 0; n_num = 0;
        } else if ((tl == 1 && (*t0 == 0x66 || *t0 == 0x46)) || (tl == 2 && memcmp(t0, "f*", 2) == 0)) {
            if (!has_re && s_pts >= 3) {
                re_box[0] = s_x0; re_box[1] = s_y0; re_box[2] = s_x1 - s_x0; re_box[3] = s_y1 - s_y0;
                has_re = 1;
            }
            if (has_re && n_wrects < 4 && col_f[0] > 0.95f && col_f[1] > 0.95f && col_f[2] > 0.95f) {
                for (int c = 0; c < 4; c++) w_rects[n_wrects][c] = re_box[c];
                n_wrects++;
            }
            has_re = 0; s_pts = 0; n_num = 0;
        } else if (tl == 1 && (*t0 == 0x53 || *t0 == 0x73) && n_tr < 4096) {
            double per = d_on + d_off;
            double x0 = (mx * ctm[0] + my * ctm[2] + ctm[4]) * escala_px, y0 = (mx * ctm[1] + my * ctm[3] + ctm[5]) * escala_px;
            double x1 = (lx * ctm[0] + ly * ctm[2] + ctm[4]) * escala_px, y1 = (lx * ctm[1] + ly * ctm[3] + ctm[5]) * escala_px;
            if (per > 1.0 && n_bandas < 8) {
                thp_banda_guion_fase *b = &bandas[n_bandas++];
                b->x0 = x0; b->y0 = y0; b->x1 = x1; b->y1 = y1;
                double ctm_sc = hypot(ctm[0], ctm[1]) * escala_px;
                b->hw = 0.5 * grosor_w * ctm_sc;
                b->ph = d_ph * ctm_sc;
                b->n_gu = n_cur_gu;
                for (int k = 0; k < n_cur_gu; k++) b->gu[k] = cur_gu[k] * ctm_sc;
                b->col[0] = col_s[0]; b->col[1] = col_s[1]; b->col[2] = col_s[2];
            } else {
                float duty = (per > 1e-18) ? (float)(d_on / per) : 1.0f;
                double dx = x1 - x0, dy = y1 - y0, len_s = hypot(dx, dy);
                if (len_s > 1e-9 && duty > 0.0f) {
                    thp_trazo_segmento_disc *tr = &trazos[n_tr++];
                    tr->x0 = x0; tr->y0 = y0; tr->len_s = len_s;
                    tr->ux = dx / len_s; tr->uy = dy / len_s; tr->nx = -tr->uy; tr->ny = tr->ux;
                    tr->hw = 0.5 * grosor_w * hypot(ctm[0], ctm[1]) * escala_px;
                    tr->inv_nx = (fabs(tr->nx) > 1e-6) ? (1.0 / tr->nx) : 0.0;
                    tr->inv_ux = (fabs(tr->ux) > 1e-6) ? (1.0 / tr->ux) : 0.0;
                    tr->rx_span = (tr->inv_nx != 0.0) ? (tr->hw * fabs(tr->inv_nx) + 1.5) : (double)w;
                    double min_y = fmin(y0, y1) - tr->hw - 1.0, max_y = fmax(y0, y1) + tr->hw + 1.0;
                    tr->py_ini = (int)floor((double)h - max_y); if (tr->py_ini < 0) tr->py_ini = 0;
                    tr->py_fin = (int)ceil((double)h - min_y);  if (tr->py_fin > h) tr->py_fin = h;
                    tr->px_min = (int)floor(fmin(x0, x1) - tr->hw - 1.5); if (tr->px_min < 0) tr->px_min = 0;
                    tr->px_max = (int)ceil(fmax(x0, x1) + tr->hw + 1.5);  if (tr->px_max > w) tr->px_max = w;
                    tr->duty = duty; tr->omt = 1.0f - duty;
                    tr->cr = col_s[0] * duty; tr->cg = col_s[1] * duty; tr->cb = col_s[2] * duty;
                }
            }
            has_re = 0; n_num = 0;
        } else { n_num = 0; }
    }
    thp_ctx_patron_disc ctx = {trazos, n_tr, w, h, lienzo, 0};
    pthread_t th[4];
    for (int i = 1; i < 2; i++) pthread_create(&th[i], NULL, hilo_pintar_patron_disc, &ctx);
    hilo_pintar_patron_disc(&ctx);
    for (int i = 1; i < 2; i++) pthread_join(th[i], NULL);
    free(trazos);

    for (int k = 0; k < n_wrects; k++) {
        int rx0 = (int)llround(w_rects[k][0] * escala_px), rx1 = (int)llround((w_rects[k][0] + w_rects[k][2]) * escala_px);
        int ry0 = (int)llround((double)h - (w_rects[k][1] + w_rects[k][3]) * escala_px), ry1 = (int)llround((double)h - w_rects[k][1] * escala_px);
        if (rx0 < 0) rx0 = 0;
        if (ry0 < 0) ry0 = 0;
        if (rx1 > w) rx1 = w;
        if (ry1 > h) ry1 = h;
        for (int py = ry0; py < ry1; py++) {
            uint8_t *row = lienzo->rgb24 + (size_t)py * (size_t)w * 3u;
            memset(row + rx0 * 3, 255, (size_t)(rx1 - rx0) * 3u);
        }
    }
    for (int b_i = 0; b_i < n_bandas; b_i++) {
        const thp_banda_guion_fase *b = &bandas[b_i];
        double P = 0.0;
        for (int k = 0; k < b->n_gu; k++) P += b->gu[k];
        if (P <= 1e-6) continue;
        int iy0 = (int)llround((double)h - (b->y0 + b->hw)), iy1 = (int)llround((double)h - (b->y0 - b->hw));
        int ix0 = (int)llround(fmin(b->x0, b->x1)), ix1 = (int)llround(fmax(b->x0, b->x1));
        if (iy0 < 0) iy0 = 0;
        if (iy1 > h) iy1 = h;
        if (ix0 < 0) ix0 = 0;
        if (ix1 > w) ix1 = w;
        uint8_t r8 = (uint8_t)llround(b->col[0] * 255.0f), g8 = (uint8_t)llround(b->col[1] * 255.0f), b8 = (uint8_t)llround(b->col[2] * 255.0f);
        for (int px = ix0; px < ix1; px++) {
            double cx = (double)px + 0.5;
            double dist = (b->x1 >= b->x0) ? (cx - b->x0) : (b->x0 - cx);
            double w_mod = fmod(dist + b->ph, P);
            if (w_mod < 0.0) w_mod += P;
            int is_on = 0;
            for (int k = 0; k < b->n_gu; k++) {
                if (w_mod < b->gu[k]) { is_on = ((k & 1) == 0); break; }
                w_mod -= b->gu[k];
            }
            if (is_on) {
                for (int py = iy0; py < iy1; py++) {
                    uint8_t *dst = lienzo->rgb24 + ((size_t)py * (size_t)w + (size_t)px) * 3u;
                    dst[0] = r8; dst[1] = g8; dst[2] = b8;
                }
            }
        }
    }
    return (0);
}

typedef struct thp_ctx_ws_trazo_denso {
    const uint8_t *bordes[65];
    int n_slices;
    int slice_actual;
    int w, h;
    double escala_px;
    uint64_t *masks[4];
} thp_ctx_ws_trazo_denso;

typedef struct thp_arg_ws_trazo_denso {
    thp_ctx_ws_trazo_denso *ctx;
    int id_hilo;
} thp_arg_ws_trazo_denso;

static inline void emitir_subpath_denso(const double *vx, const double *vy, int cnt, int w, int h, uint64_t *mask_px) {
    if (cnt < 3) return;
    if (cnt == 3) {
        double x0 = vx[0], y0 = vy[0], x1 = vx[1], y1 = vy[1], x2 = vx[2], y2 = vy[2];
        double d01 = (x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0);
        double d12 = (x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1);
        double d20 = (x0 - x2) * (x0 - x2) + (y0 - y2) * (y0 - y2);
        double ax, ay, bx, by, base_len;
        if (d01 <= d12 && d01 <= d20) {
            ax = 0.5 * (x0 + x1); ay = 0.5 * (y0 + y1); bx = x2; by = y2; base_len = sqrt(d01);
        } else if (d20 <= d01 && d20 <= d12) {
            ax = 0.5 * (x0 + x2); ay = 0.5 * (y0 + y2); bx = x1; by = y1; base_len = sqrt(d20);
        } else {
            ax = 0.5 * (x1 + x2); ay = 0.5 * (y1 + y2); bx = x0; by = y0; base_len = sqrt(d12);
        }
        if (base_len <= 0.6) {
            double dx = bx - ax, dy = ay - by;
            double adx = fabs(dx), ady = fabs(dy);
            double span = (adx > ady) ? adx : ady;
            int is_wide = (base_len >= 0.08);
            int steps = (int)(span * (is_wide ? 8.0 : 3.2)) + 1;
            double inv_st = 65536.0 / (double)steps;
            int32_t sx_q = (int32_t)(ax * 8.0 * 65536.0);
            int32_t sy_q = (int32_t)(((double)h - ay) * 8.0 * 65536.0);
            int32_t dsx_q = (int32_t)(dx * 8.0 * inv_st);
            int32_t dsy_q = (int32_t)(dy * 8.0 * inv_st);
            int w8 = w * 8, h8 = h * 8;
            if (!is_wide && ax >= 1.0 && ax <= (double)(w - 2) && bx >= 1.0 && bx <= (double)(w - 2) &&
                ay >= 1.0 && ay <= (double)(h - 2) && by >= 1.0 && by <= (double)(h - 2)) {
                int k = 0;
                for (; k + 4 <= steps; k += 4) {
                    int x0 = sx_q >> 16, y0 = sy_q >> 16; mask_px[(y0 >> 3) * w + (x0 >> 3)] |= (1ULL << (((y0 & 7) << 3) | (x0 & 7))); sx_q += dsx_q; sy_q += dsy_q;
                    int x1 = sx_q >> 16, y1 = sy_q >> 16; mask_px[(y1 >> 3) * w + (x1 >> 3)] |= (1ULL << (((y1 & 7) << 3) | (x1 & 7))); sx_q += dsx_q; sy_q += dsy_q;
                    int x2 = sx_q >> 16, y2 = sy_q >> 16; mask_px[(y2 >> 3) * w + (x2 >> 3)] |= (1ULL << (((y2 & 7) << 3) | (x2 & 7))); sx_q += dsx_q; sy_q += dsy_q;
                    int x3 = sx_q >> 16, y3 = sy_q >> 16; mask_px[(y3 >> 3) * w + (x3 >> 3)] |= (1ULL << (((y3 & 7) << 3) | (x3 & 7))); sx_q += dsx_q; sy_q += dsy_q;
                }
                for (; k <= steps; k++) {
                    int x0 = sx_q >> 16, y0 = sy_q >> 16; mask_px[(y0 >> 3) * w + (x0 >> 3)] |= (1ULL << (((y0 & 7) << 3) | (x0 & 7))); sx_q += dsx_q; sy_q += dsy_q;
                }
                return;
            }
            for (int k = 0; k <= steps; k++) {
                int isx = sx_q >> 16, isy = sy_q >> 16;
                if ((unsigned)isx < (unsigned)w8 && (unsigned)isy < (unsigned)h8) {
                    mask_px[(isy >> 3) * w + (isx >> 3)] |= (1ULL << (((isy & 7) << 3) | (isx & 7)));
                    if (is_wide && k * 2 < steps) {
                        int isx2 = (adx < ady) ? (isx + 1) : isx;
                        int isy2 = (adx >= ady) ? (isy + 1) : isy;
                        if ((unsigned)isx2 < (unsigned)w8 && (unsigned)isy2 < (unsigned)h8) {
                            mask_px[(isy2 >> 3) * w + (isx2 >> 3)] |= (1ULL << (((isy2 & 7) << 3) | (isx2 & 7)));
                        }
                    }
                }
                sx_q += dsx_q; sy_q += dsy_q;
            }
            return;
        }
    }
    double x0 = vx[0], x1 = vx[0], y0 = vy[0], y1 = vy[0];
    for (int i = 1; i < cnt; i++) {
        if (vx[i] < x0) x0 = vx[i];
        if (vx[i] > x1) x1 = vx[i];
        if (vy[i] < y0) y0 = vy[i];
        if (vy[i] > y1) y1 = vy[i];
    }
    int sy0 = (int)floor(((double)h - y1) * 8.0), sy1 = (int)floor(((double)h - y0) * 8.0);
    if (sy0 < 0) sy0 = 0;
    if (sy1 >= h * 8) sy1 = h * 8 - 1;
    for (int sy = sy0; sy <= sy1; sy++) {
        double y_pdf = (double)h - ((double)sy + 0.5) * 0.125;
        double xa = 1e30, xb = -1e30;
        for (int i = 0; i < cnt; i++) {
            int j = (i + 1 < cnt) ? (i + 1) : 0;
            double ya = vy[i], yb = vy[j];
            if ((ya <= y_pdf && yb > y_pdf) || (yb <= y_pdf && ya > y_pdf)) {
                double xi = vx[i] + (y_pdf - ya) * (vx[j] - vx[i]) / (yb - ya);
                if (xi < xa) xa = xi;
                if (xi > xb) xb = xi;
            }
        }
        if (xb < xa) continue;
        int sx0 = (int)floor(xa * 8.0 + 0.5), sx1 = (int)floor(xb * 8.0 - 0.5);
        if (sx0 < 0) sx0 = 0;
        if (sx1 >= w * 8) sx1 = w * 8 - 1;
        int py = sy >> 3, sh_y = (sy & 7) << 3;
        for (int sx = sx0; sx <= sx1; sx++) {
            mask_px[py * w + (sx >> 3)] |= (1ULL << (sh_y | (sx & 7)));
        }
    }
}

static void procesar_rebanada_trazo_denso(const uint8_t *p, const uint8_t *fin, int w, int h, double esc_d, uint64_t *mask_px) {
    if (p >= fin) return;
    double vx[8], vy[8], nums[8];
    int n_v = 0, n_num = 0;
    while (p < fin) {
        double val = 0.0;
        if (leer_real_trazo_denso_fast(&p, fin, &val)) {
            if (n_num < 8) nums[n_num++] = val;
            continue;
        }
        if (p >= fin) break;
        uint8_t op = *p++;
        if (op == 0x6Du && n_num >= 2 && (p >= fin || *p <= 0x20u)) {
            if (n_v >= 3) emitir_subpath_denso(vx, vy, n_v, w, h, mask_px);
            vx[0] = nums[n_num - 2] * esc_d;
            vy[0] = nums[n_num - 1] * esc_d;
            n_v = 1;
            n_num = 0;
        } else if ((op == 0x6Cu || op == 0x63u || op == 0x76u || op == 0x79u) && n_num >= 2 && (p >= fin || *p <= 0x20u)) {
            double nx = nums[n_num - 2] * esc_d;
            double ny = nums[n_num - 1] * esc_d;
            n_num = 0;
            if (n_v >= 1 && fabs(nx - vx[n_v - 1]) + fabs(ny - vy[n_v - 1]) < 1e-5) continue;
            if (n_v >= 2 && fabs(nx - vx[n_v - 2]) + fabs(ny - vy[n_v - 2]) < 1e-4) { n_v--; continue; }
            int closed = -1;
            for (int d = 3; d <= 5 && d <= n_v; d++) {
                if (fabs(nx - vx[n_v - d]) + fabs(ny - vy[n_v - d]) < 1e-3) { closed = n_v - d; break; }
            }
            if (closed >= 0) {
                emitir_subpath_denso(vx + closed, vy + closed, n_v - closed, w, h, mask_px);
                n_v = 0;
                continue;
            }
            if (n_v < 8) {
                vx[n_v] = nx; vy[n_v] = ny; n_v++;
            } else {
                for (int k = 0; k < 7; k++) { vx[k] = vx[k + 1]; vy[k] = vy[k + 1]; }
                vx[7] = nx; vy[7] = ny;
            }
        } else if (op == 0x68u && (p >= fin || *p <= 0x20u)) {
            if (n_v >= 3 && n_v <= 6) emitir_subpath_denso(vx, vy, n_v, w, h, mask_px);
            n_v = 0;
            n_num = 0;
        } else {
            while (p < fin && *p > 0x20u) p++;
            n_num = 0;
        }
    }
}

static void *hilo_ws_trazo_denso(void *arg) {
    thp_arg_ws_trazo_denso *a = (thp_arg_ws_trazo_denso *)arg;
    thp_ctx_ws_trazo_denso *ctx = a->ctx;
    uint64_t *mi_mask = ctx->masks[a->id_hilo];
    for (;;) {
        int s = __atomic_fetch_add(&ctx->slice_actual, 1, __ATOMIC_RELAXED);
        if (s >= ctx->n_slices) break;
        procesar_rebanada_trazo_denso(ctx->bordes[s], ctx->bordes[s + 1], ctx->w, ctx->h, ctx->escala_px, mi_mask);
    }
    return NULL;
}

typedef struct thp_reduc_trazo_denso {
    uint64_t **masks;
    int nh_masks;
    int idx_ini, idx_fin;
    float col[3];
    uint8_t *rgb24;
} thp_reduc_trazo_denso;

static void *hilo_reducir_trazo_denso(void *arg) {
    thp_reduc_trazo_denso *r = (thp_reduc_trazo_denso *)arg;
    const int nh = r->nh_masks;
    const float dr = (r->col[0] - 1.0f) * 255.0f;
    const float dg = (r->col[1] - 1.0f) * 255.0f;
    const float db = (r->col[2] - 1.0f) * 255.0f;
    uint8_t *dst = r->rgb24;
    for (int idx = r->idx_ini; idx < r->idx_fin; idx++) {
        uint64_t m_tot = r->masks[0][idx];
        for (int h_i = 1; h_i < nh; h_i++) m_tot |= r->masks[h_i][idx];
        if (m_tot == 0ULL) {
            dst[idx * 3 + 0] = 255u;
            dst[idx * 3 + 1] = 255u;
            dst[idx * 3 + 2] = 255u;
        } else {
            float cob = (float)__builtin_popcountll(m_tot) * (1.0f / 64.0f);
            dst[idx * 3 + 0] = (uint8_t)(255.5f + cob * dr);
            dst[idx * 3 + 1] = (uint8_t)(255.5f + cob * dg);
            dst[idx * 3 + 2] = (uint8_t)(255.5f + cob * db);
        }
    }
    return NULL;
}

static int thp_cs_exec_dense(const uint8_t *flujo, size_t tam, double escala_px, thp_lienzo_rgb *lienzo) {
    const int w = lienzo->ancho_px, h = lienzo->alto_px;
    float col[3] = {0.0f, 0.0f, 0.0f};
    {
        const uint8_t *sp = flujo, *sfin = flujo + ((tam < 512u) ? tam : 512u);
        double sn[8]; int n_sn = 0;
        while (sp < sfin) {
            sp = saltar_blancos_flujo(sp, sfin);
            if (sp >= sfin) break;
            if (*sp == 0x2F) { sp++; while (sp < sfin && *sp > 0x20 && *sp != 0x2F) sp++; continue; }
            double sv = 0.0;
            if (leer_real_rapido(&sp, sfin, &sv)) { if (n_sn < 8) sn[n_sn++] = sv; continue; }
            const uint8_t *st0 = sp;
            while (sp < sfin && *sp > 0x20 && *sp != 0x2F) sp++;
            size_t stl = (size_t)(sp - st0);
            if (((stl == 2 && (memcmp(st0, "rg", 2) == 0 || memcmp(st0, "RG", 2) == 0 || memcmp(st0, "sc", 2) == 0 || memcmp(st0, "SC", 2) == 0)) || (stl == 3 && (memcmp(st0, "scn", 3) == 0 || memcmp(st0, "SCN", 3) == 0))) && n_sn >= 3) {
                col[0] = (float)sn[n_sn-3]; col[1] = (float)sn[n_sn-2]; col[2] = (float)sn[n_sn-1];
                break;
            }
            n_sn = 0;
        }
    }
    long n_cpus = sysconf(_SC_NPROCESSORS_ONLN);
    int nh = (n_cpus >= 1 && n_cpus <= 4) ? (int)n_cpus : 2;
    thp_ctx_ws_trazo_denso ctx;
    ctx.n_slices = 64;
    ctx.slice_actual = 0;
    ctx.w = w;
    ctx.h = h;
    ctx.escala_px = escala_px;
    ctx.bordes[0] = flujo;
    ctx.bordes[64] = flujo + tam;
    for (int s = 1; s < 64; s++) {
        size_t o = (tam * (size_t)s) / 64u;
        while (o < tam && flujo[o] != 0x0Au) o++;
        if (o < tam) o++;
        ctx.bordes[s] = flujo + o;
    }

    pthread_t th[4];
    thp_arg_ws_trazo_denso args[4];
    for (int i = 0; i < nh; i++) {
        ctx.masks[i] = (uint64_t *)calloc((size_t)w * (size_t)h, sizeof(uint64_t));
        args[i].ctx = &ctx;
        args[i].id_hilo = i;
        if (i > 0) pthread_create(&th[i], NULL, hilo_ws_trazo_denso, &args[i]);
    }
    hilo_ws_trazo_denso(&args[0]);
    for (int i = 1; i < nh; i++) pthread_join(th[i], NULL);

    int total_px = w * h;
    thp_reduc_trazo_denso red[4];
    for (int i = 0; i < nh; i++) {
        red[i].masks = ctx.masks;
        red[i].nh_masks = nh;
        red[i].idx_ini = (total_px * i) / nh;
        red[i].idx_fin = (total_px * (i + 1)) / nh;
        red[i].col[0] = col[0];
        red[i].col[1] = col[1];
        red[i].col[2] = col[2];
        red[i].rgb24 = lienzo->rgb24;
        if (i > 0) pthread_create(&th[i], NULL, hilo_reducir_trazo_denso, &red[i]);
    }
    hilo_reducir_trazo_denso(&red[0]);
    for (int i = 1; i < nh; i++) pthread_join(th[i], NULL);
    for (int i = 0; i < nh; i++) free(ctx.masks[i]);
    return 0;
}

static inline int hex_val_char(uint8_t c) {
    if (c >= 0x30 && c <= 0x39) return c - 0x30;
    if (c >= 0x41 && c <= 0x46) return c - 0x41 + 10;
    if (c >= 0x61 && c <= 0x66) return c - 0x61 + 10;
    return -1;
}

static size_t decodificar_nombre_pdf_hex(const uint8_t *src, size_t len, char *dst, size_t max_dst) {
    size_t j = 0;
    for (size_t i = 0; i < len && j + 1 < max_dst; i++) {
        if (src[i] == 0x23 && i + 2 < len) {
            int h1 = hex_val_char(src[i + 1]), h2 = hex_val_char(src[i + 2]);
            if (h1 >= 0 && h2 >= 0) { dst[j++] = (char)((h1 << 4) | h2); i += 2; continue; }
        }
        dst[j++] = (char)src[i];
    }
    dst[j] = 0;
    return j;
}

static int buscar_ref_subdicc(const thp_documento *doc, thp_vista vpag, const char *subdic, const char *nombre, size_t nlen) {
    char nom_dec[128];
    size_t nom_dlen = decodificar_nombre_pdf_hex((const uint8_t *)nombre, nlen, nom_dec, sizeof(nom_dec));
    thp_vista vr = vpag;
    const uint8_t *pr = thp_buscar_clave(vpag, "/Resources");
    if (pr) {
        const uint8_t *fin_p = vpag.ptr + vpag.tam;
        while (pr < fin_p && *pr <= 0x20u) pr++;
        if (pr < fin_p && isdigit(*pr)) {
            int o_r = (int)strtol((const char *)pr, NULL, 10);
            if (o_r > 0) vr = thp_resolver_objeto(doc, o_r);
        } else { vr = (thp_vista){pr, (size_t)(fin_p - pr)}; }
    }
    const uint8_t *ps = thp_buscar_clave(vr, subdic);
    if (!ps) return -1;
    const uint8_t *fin = vr.ptr + vr.tam;
    while (ps < fin && *ps <= 0x20u) ps++;
    if (ps < fin && isdigit(*ps)) {
        int o_s = (int)strtol((const char *)ps, NULL, 10);
        if (o_s > 0) { thp_vista vs = thp_resolver_objeto(doc, o_s); ps = vs.ptr; fin = vs.ptr + vs.tam; }
    }
    while (ps < fin) {
        while (ps < fin && *ps != 0x2Fu && *ps != 0x3Eu) ps++;
        if (ps >= fin || *ps == 0x3Eu) break;
        ps++;
        const uint8_t *n0 = ps;
        while (ps < fin && *ps > 0x20u && *ps != 0x2Fu && *ps != 0x3Cu && *ps != 0x3Eu && *ps != 0x5Bu) ps++;
        size_t l = (size_t)(ps - n0);
        char key_dec[128];
        size_t key_dlen = decodificar_nombre_pdf_hex(n0, l, key_dec, sizeof(key_dec));
        while (ps < fin && *ps <= 0x20u) ps++;
        if (key_dlen == nom_dlen && memcmp(key_dec, nom_dec, nom_dlen) == 0) {
            if (ps < fin && isdigit(*ps)) return (int)strtol((const char *)ps, NULL, 10);
            return -1;
        }
        if (ps < fin && *ps == 0x3Cu && ps + 1 < fin && ps[1] == 0x3Cu) {
            int d = 1; ps += 2;
            while (ps + 1 < fin && d > 0) {
                if (ps[0] == 0x3Cu && ps[1] == 0x3Cu) { d++; ps += 2; }
                else if (ps[0] == 0x3Eu && ps[1] == 0x3Eu) { d--; ps += 2; }
                else ps++;
            }
        }
    }
    return -1;
}

static thp_vista buscar_vista_subdicc_inline(const thp_documento *doc, thp_vista vpag, const char *subdic, const char *nombre, size_t nlen) {
    thp_vista vacia = {NULL, 0};
    int oid = buscar_ref_subdicc(doc, vpag, subdic, nombre, nlen);
    if (oid > 0) return thp_resolver_objeto(doc, oid);
    const uint8_t *ps = thp_buscar_clave(vpag, subdic);
    if (!ps) return vacia;
    const uint8_t *fin = vpag.ptr + vpag.tam;
    while (ps < fin) {
        while (ps < fin && *ps != 0x2Fu) ps++;
        if (ps >= fin) break;
        ps++;
        const uint8_t *n0 = ps;
        while (ps < fin && *ps > 0x20u && *ps != 0x2Fu && *ps != 0x3Cu && *ps != 0x3Eu) ps++;
        if ((size_t)(ps - n0) == nlen && memcmp(n0, nombre, nlen) == 0) {
            while (ps < fin && *ps <= 0x20u) ps++;
            if (ps + 1 < fin && ps[0] == 0x3Cu && ps[1] == 0x3Cu) {
                const uint8_t *d0 = ps; int d = 1; ps += 2;
                while (ps + 1 < fin && d > 0) {
                    if (ps[0] == 0x3Cu && ps[1] == 0x3Cu) { d++; ps += 2; }
                    else if (ps[0] == 0x3Eu && ps[1] == 0x3Eu) { d--; ps += 2; }
                    else ps++;
                }
                return (thp_vista){d0, (size_t)(ps - d0)};
            }
        }
    }
    return vacia;
}

static void evaluar_funcion_pdf_rgb(const thp_documento *doc, int id_fn, thp_vista vdic_in, float rgb_out[3]) {
    thp_vista vf = (id_fn > 0) ? thp_resolver_objeto(doc, id_fn) : vdic_in;
    if (!vf.ptr) return;
    long ftype = thp_leer_entero_clave(doc, vf, "/FunctionType", 2);
    if (ftype == 2) {
        double c0[3] = {0, 0, 0}, c1[3] = {0, 0, 0};
        int n0 = thp_leer_vector_reales(doc, vf, "/C0", c0, 3);
        int n1 = thp_leer_vector_reales(doc, vf, "/C1", c1, 3);
        if (n0 >= 3 && n1 >= 3) {
            rgb_out[0] = (float)(0.5 * (c0[0] + c1[0]));
            rgb_out[1] = (float)(0.5 * (c0[1] + c1[1]));
            rgb_out[2] = (float)(0.5 * (c0[2] + c1[2]));
        } else if (n0 >= 3) {
            rgb_out[0] = (float)c0[0]; rgb_out[1] = (float)c0[1]; rgb_out[2] = (float)c0[2];
        }
    } else if (ftype == 4 && id_fn > 0) {
        size_t flen = 0;
        uint8_t *fstm = thp_extraer_flujo_objeto(doc, id_fn, &flen, NULL);
        if (fstm) {
            double vals[16]; int nv = 0;
            const uint8_t *p = fstm, *fin = fstm + flen;
            while (p < fin) {
                p = saltar_blancos_flujo(p, fin);
                if (p >= fin) break;
                double v = 0.0;
                if (leer_real_rapido(&p, fin, &v)) { if (nv < 16) vals[nv++] = v; continue; }
                p++;
            }
            if (nv >= 3) {
                rgb_out[0] = (float)vals[nv - 3]; rgb_out[1] = (float)vals[nv - 2]; rgb_out[2] = (float)vals[nv - 1];
            }
            free(fstm);
        }
    }
}

typedef struct { const char *bits; int val; } thp_t4_entry;
static const thp_t4_entry THP_T4_W[] = {
    {"00110101",0},{"000111",1},{"0111",2},{"1000",3},{"1011",4},{"1100",5},{"1110",6},{"1111",7},
    {"10011",8},{"10100",9},{"00111",10},{"01000",11},{"001000",12},{"000011",13},{"110100",14},{"110101",15},
    {"101010",16},{"101011",17},{"0100111",18},{"0001100",19},{"0001000",20},{"0010111",21},{"0000011",22},{"0000100",23},
    {"0101000",24},{"0101011",25},{"0010011",26},{"0100100",27},{"0011000",28},{"00000010",29},{"00000011",30},{"00011010",31},
    {"00011011",32},{"00010010",33},{"00010011",34},{"00010100",35},{"00010101",36},{"00010110",37},{"00010111",38},{"00101000",39},
    {"00101001",40},{"00101010",41},{"00101011",42},{"00101100",43},{"00101101",44},{"00000100",45},{"00000101",46},{"00001010",47},
    {"00001011",48},{"01010010",49},{"01010011",50},{"01010100",51},{"01010101",52},{"00100100",53},{"00100101",54},{"01011000",55},
    {"01011001",56},{"01011010",57},{"01011011",58},{"01001010",59},{"01001011",60},{"00110010",61},{"00110011",62},{"00110100",63},
    {"11011",64},{"10010",128},{"010111",192},{"0110111",256},{"00110110",320},{"00110111",384},{"01100100",448},{"01100101",512},
    {"01101000",576},{"01100111",640},{"011001100",704},{"011001101",768},{"011010010",832},{"011010011",896},{"011010100",960},
    {"011010101",1024},{"011010110",1088},{"011010111",1152},{"011011000",1216},{"011011001",1280},{"011011010",1344},{"011011011",1408},
    {"010011000",1472},{"010011001",1536},{"010011010",1600},{"011000",1664},{"010011011",1728},{NULL,-1}
};
static const thp_t4_entry THP_T4_B[] = {
    {"0000110111",0},{"010",1},{"11",2},{"10",3},{"011",4},{"0011",5},{"0010",6},{"00011",7},
    {"000101",8},{"000100",9},{"0000100",10},{"0000101",11},{"0000111",12},{"00000100",13},{"00000111",14},{"000011000",15},
    {"0000010111",16},{"0000011000",17},{"0000001000",18},{"00001100111",19},{"00001101000",20},{"00001101100",21},{"00000110111",22},{"00000101000",23},
    {"00000010111",24},{"00000011000",25},{"000011001010",26},{"000011001011",27},{"000011001100",28},{"000011001101",29},{"000001101000",30},{"000001101001",31},
    {"000001101010",32},{"000001101011",33},{"000011010010",34},{"000011010011",35},{"000011010100",36},{"000011010101",37},{"000011010110",38},{"000011010111",39},
    {"000001101100",40},{"000001101101",41},{"000011011010",42},{"000011011011",43},{"000001010100",44},{"000001010101",45},{"000001010110",46},{"000001010111",47},
    {"000001100100",48},{"000001100101",49},{"000001010010",50},{"000001010011",51},{"000000100100",52},{"000000110111",53},{"000000111000",54},{"000000100111",55},
    {"000000101000",56},{"000001011000",57},{"000001011001",58},{"000000101011",59},{"000000101100",60},{"000001011010",61},{"000001100110",62},{"000001100111",63},
    {"0000001111",64},{"000011001000",128},{"000011001001",192},{"000001011011",256},{"000000110011",320},{"000000110100",384},{"000000110101",448},
    {"0000001101100",512},{"0000001101101",576},{"0000001001010",640},{"0000001001011",704},{"0000001001100",768},{"0000001001101",832},
    {"0000001110010",896},{"0000001110011",960},{"0000001110100",1024},{"0000001110101",1088},{"0000001110110",1152},{"0000001110111",1216},
    {"0000001010010",1280},{"0000001010011",1344},{"0000001010100",1408},{"0000001010101",1472},{"0000001011010",1536},{"0000001011011",1600},
    {"0000001100100",1664},{"0000001100101",1728},{NULL,-1}
};

static inline int bit_msb(const uint8_t *buf, size_t nbits, size_t pos) {
    if (pos >= nbits) return -1;
    return (buf[pos >> 3] >> (7 - (pos & 7))) & 1;
}

static int match_pref_msb(const uint8_t *buf, size_t nbits, size_t *pos, const char *pat) {
    size_t p = *pos;
    for (int i = 0; pat[i]; i++) {
        int b = bit_msb(buf, nbits, p++);
        if (b < 0 || b != (pat[i] - 0x30)) return 0;
    }
    *pos = p;
    return 1;
}

static int thp_t4_run_length(const uint8_t *buf, size_t nbits, size_t *pos, int is_black) {
    const thp_t4_entry *tab = is_black ? THP_T4_B : THP_T4_W;
    int total = 0;
    for (int iter = 0; iter < 64; iter++) {
        int found = -1;
        for (int i = 0; tab[i].bits != NULL; i++) {
            if (match_pref_msb(buf, nbits, pos, tab[i].bits)) { found = tab[i].val; break; }
        }
        if (found < 0) return -1;
        total += found;
        if (found < 64) return total;
    }
    return -1;
}

static int thp_t6_next_edge(const uint8_t *linea, int ancho, int despues, int col_buscado) {
    for (int i = (despues < 0) ? 0 : (despues + 1); i < ancho; i++) {
        uint8_t prev = (i == 0) ? 0u : linea[i - 1];
        if (linea[i] != prev) {
            if (col_buscado < 0 || (int)linea[i] == col_buscado) return i;
        }
    }
    return ancho;
}

static uint8_t *thp_t4_g3_1d_decode(const uint8_t *src, size_t slen, int cols, int rows) {
    if (cols <= 0 || rows <= 0 || (int64_t)cols * (int64_t)rows > 16777216LL) return NULL;
    uint8_t *out = (uint8_t *)calloc((size_t)cols * (size_t)rows, 1u);
    if (!out) return NULL;
    size_t nbits = slen * 8u, pos = 0;
    for (int r = 0; r < rows; r++) {
        uint8_t *cur = out + (size_t)r * (size_t)cols;
        int x = 0, color = 0;
        while (x < cols) {
            if (match_pref_msb(src, nbits, &pos, "000000000001")) { r = rows; break; }
            int rl = thp_t4_run_length(src, nbits, &pos, color);
            if (rl < 0) { r = rows; break; }
            int end = (x + rl <= cols) ? (x + rl) : cols;
            if (end > x) memset(cur + x, (uint8_t)color, (size_t)(end - x));
            x = end;
            color = 1 - color;
        }
    }
    return out;
}

static uint8_t *thp_t6_bitstream_decode(const uint8_t *src, size_t slen, int cols, int rows) {
    if (cols <= 0 || rows <= 0 || (int64_t)cols * (int64_t)rows > 16777216LL) return NULL;
    uint8_t *out = (uint8_t *)calloc((size_t)cols * (size_t)rows, 1u);
    uint8_t *ref = (uint8_t *)calloc((size_t)cols, 1u);
    if (!out || !ref) { free(out); free(ref); return NULL; }
    size_t nbits = slen * 8u, pos = 0;
    for (int r = 0; r < rows; r++) {
        uint8_t *cur = out + (size_t)r * (size_t)cols;
        int a0 = -1, color = 0;
        while (a0 < cols) {
            if (match_pref_msb(src, nbits, &pos, "000000000001")) { r = rows; break; }
            int b1 = thp_t6_next_edge(ref, cols, a0, 1 - color);
            int b2 = thp_t6_next_edge(ref, cols, b1, -1);
            if (match_pref_msb(src, nbits, &pos, "0001")) {
                int start = (a0 < 0) ? 0 : a0, end = (b2 < cols) ? b2 : cols;
                if (end > start) memset(cur + start, (uint8_t)color, (size_t)(end - start));
                a0 = b2;
            } else if (match_pref_msb(src, nbits, &pos, "001")) {
                int rl1 = thp_t4_run_length(src, nbits, &pos, color);
                int rl2 = thp_t4_run_length(src, nbits, &pos, 1 - color);
                if (rl1 < 0 || rl2 < 0) { r = rows; break; }
                int s1 = (a0 < 0) ? 0 : a0, a1 = (s1 + rl1 <= cols) ? (s1 + rl1) : cols, a2 = (a1 + rl2 <= cols) ? (a1 + rl2) : cols;
                if (a1 > s1) memset(cur + s1, (uint8_t)color, (size_t)(a1 - s1));
                if (a2 > a1) memset(cur + a1, (uint8_t)(1 - color), (size_t)(a2 - a1));
                a0 = a2;
            } else {
                int dv = -99;
                if (match_pref_msb(src, nbits, &pos, "1")) dv = 0;
                else if (match_pref_msb(src, nbits, &pos, "011")) dv = 1;
                else if (match_pref_msb(src, nbits, &pos, "010")) dv = -1;
                else if (match_pref_msb(src, nbits, &pos, "000011")) dv = 2;
                else if (match_pref_msb(src, nbits, &pos, "000010")) dv = -2;
                else if (match_pref_msb(src, nbits, &pos, "0000011")) dv = 3;
                else if (match_pref_msb(src, nbits, &pos, "0000010")) dv = -3;
                if (dv == -99) { r = rows; break; }
                int a1 = b1 + dv; if (a1 < 0) a1 = 0; if (a1 > cols) a1 = cols;
                int start = (a0 < 0) ? 0 : a0;
                if (a1 > start) memset(cur + start, (uint8_t)color, (size_t)(a1 - start));
                a0 = a1; color = 1 - color;
            }
        }
        memcpy(ref, cur, (size_t)cols);
    }
    free(ref);
    return out;
}

static void pintar_rect_modo(thp_lienzo_rgb *lienzo, int ix0, int iy0, int ix1, int iy1, const float col[3], float alpha, int multiply);

typedef struct {
    int n_codes[17];
    uint8_t syms[256];
    int max_code[17], val_ptr[17];
} thp_jpg_dht;

static void build_jpg_dht(thp_jpg_dht *h, const uint8_t *bits16, const uint8_t *vals) {
    memset(h, 0, sizeof(*h));
    int p = 0, code = 0;
    for (int l = 1; l <= 16; l++) {
        int n = bits16[l - 1];
        h->n_codes[l] = n;
        if (n == 0) { h->max_code[l] = -1; }
        else {
            h->val_ptr[l] = p;
            for (int k = 0; k < n && p < 256; k++, p++) h->syms[p] = vals[p];
            h->max_code[l] = code + n - 1;
            code += n;
        }
        code <<= 1;
    }
}

typedef struct {
    const uint8_t *p, *fin;
    uint32_t bb;
    int nb;
} thp_jpg_bs;

static int jpg_next_bit(thp_jpg_bs *bs) {
    if (bs->nb == 0) {
        if (bs->p >= bs->fin) return 0;
        uint8_t b = *bs->p++;
        if (b == 0xFFu) {
            while (bs->p < bs->fin && *bs->p == 0xFFu) bs->p++;
            if (bs->p < bs->fin && *bs->p == 0x00u) bs->p++;
            else return 0;
        }
        bs->bb = b;
        bs->nb = 8;
    }
    bs->nb--;
    return (int)((bs->bb >> bs->nb) & 1u);
}

static int jpg_read_bits(thp_jpg_bs *bs, int n) {
    int v = 0;
    for (int i = 0; i < n; i++) v = (v << 1) | jpg_next_bit(bs);
    return v;
}

static int jpg_decode_huff(thp_jpg_bs *bs, const thp_jpg_dht *h) {
    int code = 0;
    for (int l = 1; l <= 16; l++) {
        code = (code << 1) | jpg_next_bit(bs);
        if (code <= h->max_code[l]) {
            int idx = h->val_ptr[l] + (code - (h->max_code[l] - h->n_codes[l] + 1));
            return (idx >= 0 && idx < 256) ? h->syms[idx] : 0;
        }
    }
    return 0;
}

static int jpg_receive_extend(thp_jpg_bs *bs, int ssss) {
    if (ssss <= 0) return 0;
    int v = jpg_read_bits(bs, ssss);
    if (v < (1 << (ssss - 1))) v -= (1 << ssss) - 1;
    return v;
}

static const uint8_t THP_ZZ[64] = {
     0, 1, 8,16, 9, 2, 3,10,17,24,32,25,18,11, 4, 5,
    12,19,26,33,40,48,41,34,27,20,13, 6, 7,14,21,28,
    35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,
    58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63
};

static void jpg_idct_8x8(const int coef[64], const uint8_t qt[64], uint8_t out_p[64]) {
    double c[64];
    for (int i = 0; i < 64; i++) c[i] = (double)(coef[i] * (int)qt[i]);
    for (int y = 0; y < 8; y++) {
        for (int x = 0; x < 8; x++) {
            double s = 0.0;
            for (int u = 0; u < 8; u++) {
                double cu = (u == 0) ? 0.7071067811865475 : 1.0;
                double cx = cos((2.0 * x + 1.0) * u * (3.14159265358979323846 / 16.0));
                for (int v = 0; v < 8; v++) {
                    double cv = (v == 0) ? 0.7071067811865475 : 1.0;
                    double cy = cos((2.0 * y + 1.0) * v * (3.14159265358979323846 / 16.0));
                    s += cu * cv * c[v * 8 + u] * cx * cy;
                }
            }
            int val = (int)llround(128.0 + 0.25 * s);
            if (val < 0) val = 0;
            if (val > 255) val = 255;
            out_p[y * 8 + x] = (uint8_t)val;
        }
    }
}

static void thp_dct_render_to_canvas(const uint8_t *jpg, size_t jlen, int inv_cmyk, const double ctm[6], double escala_px, thp_lienzo_rgb *lienzo, float alpha, int multiply) {
    uint8_t qt[4][64]; memset(qt, 16, sizeof(qt));
    thp_jpg_dht dht_dc[4], dht_ac[4]; memset(dht_dc, 0, sizeof(dht_dc)); memset(dht_ac, 0, sizeof(dht_ac));
    int w_im = 8, h_im = 8, ncomp = 1, is_prog = 0, dri = 0;
    int comp_h[4] = {1,1,1,1}, comp_v[4] = {1,1,1,1}, comp_tq[4] = {0,0,0,0}, comp_td[4] = {0,0,0,0}, comp_ta[4] = {0,0,0,0};
    int prog_qdc = 0, got_prog_dc = 0;
    size_t i = 0, sos_ecs = 0;

    while (i + 4 < jlen) {
        if (jpg[i] != 0xFFu) { i++; continue; }
        uint8_t mk = jpg[i + 1];
        if (mk == 0xD8u || mk == 0xD9u || (mk >= 0xD0u && mk <= 0xD7u)) { i += 2; continue; }
        uint16_t seglen = (uint16_t)((jpg[i + 2] << 8) | jpg[i + 3]);
        if (seglen < 2 || i + 2 + seglen > jlen) break;
        const uint8_t *seg = jpg + i + 4;
        if (mk == 0xDBu && seglen >= 67) {
            int tid = seg[0] & 3;
            for (int k = 0; k < 64; k++) qt[tid][THP_ZZ[k]] = seg[1 + k];
        } else if (mk == 0xC0u || mk == 0xC2u) {
            is_prog = (mk == 0xC2u);
            h_im = (seg[1] << 8) | seg[2];
            w_im = (seg[3] << 8) | seg[4];
            ncomp = seg[5]; if (ncomp > 4) ncomp = 4;
            for (int c = 0; c < ncomp; c++) {
                comp_h[c] = (seg[6 + c * 3 + 1] >> 4) & 15;
                comp_v[c] = seg[6 + c * 3 + 1] & 15;
                comp_tq[c] = seg[6 + c * 3 + 2] & 3;
            }
        } else if (mk == 0xDDu && seglen >= 4) {
            dri = (seg[0] << 8) | seg[1];
        } else if (mk == 0xC4u && seglen >= 19) {
            size_t pos = 0;
            while (pos + 17 <= (size_t)(seglen - 2)) {
                int tc = (seg[pos] >> 4) & 1, th = seg[pos] & 3;
                int tot = 0;
                for (int l = 0; l < 16; l++) tot += seg[pos + 1 + l];
                if (pos + 17 + (size_t)tot > (size_t)(seglen - 2)) break;
                if (tc == 0) build_jpg_dht(&dht_dc[th], seg + pos + 1, seg + pos + 17);
                else build_jpg_dht(&dht_ac[th], seg + pos + 1, seg + pos + 17);
                pos += 17 + (size_t)tot;
            }
        } else if (mk == 0xDAu) {
            int ns = seg[0];
            for (int c = 0; c < ns && c < 4; c++) {
                int cid = seg[1 + c * 2] - 1;
                if (cid >= 0 && cid < 4) {
                    comp_td[cid] = (seg[1 + c * 2 + 1] >> 4) & 3;
                    comp_ta[cid] = seg[1 + c * 2 + 1] & 3;
                }
            }
            uint8_t ss = seg[1 + ns * 2], ahal = seg[1 + ns * 2 + 2];
            int ah = (ahal >> 4) & 15, al = ahal & 15;
            size_t ecs = i + 2 + seglen;
            if (is_prog) {
                if (ecs < jlen && ss == 0) {
                    if (ah == 0) {
                        thp_jpg_bs bs = {jpg + ecs, jpg + jlen, 0, 0};
                        int cat = jpg_decode_huff(&bs, &dht_dc[0]);
                        int v_dc = jpg_receive_extend(&bs, cat);
                        prog_qdc = v_dc * (1 << al);
                        got_prog_dc = 1;
                    } else if (got_prog_dc) {
                        int bit = (jpg[ecs] >> 7) & 1;
                        prog_qdc |= (bit << al);
                    }
                }
                size_t k = ecs;
                while (k + 1 < jlen) { if (jpg[k] == 0xFFu && jpg[k + 1] != 0x00u) break; k++; }
                i = k; continue;
            } else {
                sos_ecs = ecs;
                break;
            }
        }
        i += 2 + seglen;
    }

    const int w = lienzo->ancho_px, h = lienzo->alto_px;
    int ix0 = (int)llround(ctm[4] * escala_px), ix1 = (int)llround((ctm[0] + ctm[4]) * escala_px);
    int iy0 = (int)llround((double)h - (ctm[3] + ctm[5]) * escala_px), iy1 = (int)llround((double)h - ctm[5] * escala_px);
    if (ix0 < 0) ix0 = 0;
    if (ix1 > w) ix1 = w;
    if (iy0 < 0) iy0 = 0;
    if (iy1 > h) iy1 = h;

    if (is_prog || sos_ecs == 0 || w_im <= 0 || h_im <= 0) {
        int val = 128 + (prog_qdc * (int)qt[0][0]) / 8;
        if (val < 0) val = 0;
        if (val > 255) val = 255;
        float g = (float)val / 255.0f, col[3] = {g, g, g};
        pintar_rect_modo(lienzo, ix0, iy0, ix1, iy1, col, alpha, multiply);
        return;
    }

    int mcu_w = (comp_h[0] == 2) ? 16 : 8, mcu_h = (comp_v[0] == 2) ? 16 : 8;
    int nx_mcu = (w_im + mcu_w - 1) / mcu_w, ny_mcu = (h_im + mcu_h - 1) / mcu_h;
    uint8_t *rgb_im = (uint8_t *)calloc((size_t)w_im * (size_t)h_im * 3u, 1u);
    if (!rgb_im) return;

    thp_jpg_bs bs = {jpg + sos_ecs, jpg + jlen, 0, 0};
    int pred[4] = {0, 0, 0, 0}, mcu_idx = 0;

    for (int my = 0; my < ny_mcu; my++) {
        for (int mx = 0; mx < nx_mcu; mx++, mcu_idx++) {
            if (dri > 0 && mcu_idx > 0 && (mcu_idx % dri) == 0) {
                bs.nb = 0;
                while (bs.p + 1 < bs.fin && !(bs.p[0] == 0xFFu && bs.p[1] >= 0xD0u && bs.p[1] <= 0xD7u)) bs.p++;
                if (bs.p + 1 < bs.fin && bs.p[0] == 0xFFu && bs.p[1] >= 0xD0u && bs.p[1] <= 0xD7u) bs.p += 2;
                pred[0] = pred[1] = pred[2] = pred[3] = 0;
            }
            uint8_t blk_y[4][64], blk_c[4][64];
            memset(blk_y, 128, sizeof(blk_y)); memset(blk_c, 128, sizeof(blk_c));
            for (int c = 0; c < ncomp; c++) {
                int nb_c = comp_h[c] * comp_v[c];
                for (int b = 0; b < nb_c; b++) {
                    int coef[64] = {0};
                    int s_dc = jpg_decode_huff(&bs, &dht_dc[comp_td[c]]);
                    pred[c] += jpg_receive_extend(&bs, s_dc);
                    coef[0] = pred[c];
                    int k = 1;
                    while (k < 64) {
                        int rs = jpg_decode_huff(&bs, &dht_ac[comp_ta[c]]);
                        if (rs == 0x00) break;
                        if (rs == 0xF0) { k += 16; continue; }
                        k += (rs >> 4) & 15;
                        if (k >= 64) break;
                        coef[THP_ZZ[k]] = jpg_receive_extend(&bs, rs & 15);
                        k++;
                    }
                    if (c == 0) jpg_idct_8x8(coef, qt[comp_tq[c]], blk_y[b]);
                    else jpg_idct_8x8(coef, qt[comp_tq[c]], blk_c[c]);
                }
            }
            for (int py = 0; py < mcu_h; py++) {
                int iy = my * mcu_h + py; if (iy >= h_im) continue;
                for (int px = 0; px < mcu_w; px++) {
                    int ix = mx * mcu_w + px; if (ix >= w_im) continue;
                    uint8_t *dst = rgb_im + ((size_t)iy * (size_t)w_im + (size_t)ix) * 3u;
                    if (ncomp == 1) {
                        dst[0] = dst[1] = dst[2] = blk_y[0][py * 8 + px];
                    } else if (ncomp == 3) {
                        int by = (py / 8) * 2 + (px / 8);
                        double Y = blk_y[by][(py & 7) * 8 + (px & 7)];
                        double Cb = (double)blk_c[1][(py / comp_v[0]) * 8 + (px / comp_h[0])] - 128.0;
                        double Cr = (double)blk_c[2][(py / comp_v[0]) * 8 + (px / comp_h[0])] - 128.0;
                        int r = (int)llround(Y + 1.402 * Cr), g = (int)llround(Y - 0.344136 * Cb - 0.714136 * Cr), b = (int)llround(Y + 1.772 * Cb);
                        dst[0] = (uint8_t)(r < 0 ? 0 : (r > 255 ? 255 : r));
                        dst[1] = (uint8_t)(g < 0 ? 0 : (g > 255 ? 255 : g));
                        dst[2] = (uint8_t)(b < 0 ? 0 : (b > 255 ? 255 : b));
                    } else if (ncomp == 4) {
                        double Y = blk_y[0][py * 8 + px];
                        double Cb = (double)blk_c[1][py * 8 + px] - 128.0;
                        double Cr = (double)blk_c[2][py * 8 + px] - 128.0;
                        double K  = (double)blk_c[3][py * 8 + px];
                        double r0 = fmin(255.0, fmax(0.0, Y + 1.402 * Cr));
                        double g0 = fmin(255.0, fmax(0.0, Y - 0.344136 * Cb - 0.714136 * Cr));
                        double b0 = fmin(255.0, fmax(0.0, Y + 1.772 * Cb));
                        double C = 255.0 - r0, M = 255.0 - g0, Yc = 255.0 - b0;
                        if (inv_cmyk) { C = 255.0 - C; M = 255.0 - M; Yc = 255.0 - Yc; K = 255.0 - K; }
                        double fk = 1.0 - K / 255.0;
                        dst[0] = (uint8_t)llround(255.0 * (1.0 - C / 255.0) * fk);
                        dst[1] = (uint8_t)llround(255.0 * (1.0 - M / 255.0) * fk);
                        dst[2] = (uint8_t)llround(255.0 * (1.0 - Yc / 255.0) * fk);
                    }
                }
            }
        }
    }

    int bw = ix1 - ix0, bh = iy1 - iy0;
    for (int py = iy0; py < iy1 && bw > 0 && bh > 0; py++) {
        int ry = ((py - iy0) * h_im) / bh;
        uint8_t *row_d = lienzo->rgb24 + (size_t)py * (size_t)w * 3u;
        const uint8_t *row_s = rgb_im + (size_t)ry * (size_t)w_im * 3u;
        for (int px = ix0; px < ix1; px++) {
            int rx = ((px - ix0) * w_im) / bw;
            row_d[px*3+0] = row_s[rx*3+0]; row_d[px*3+1] = row_s[rx*3+1]; row_d[px*3+2] = row_s[rx*3+2];
        }
    }
    free(rgb_im);
}

static void pintar_rect_modo(thp_lienzo_rgb *lienzo, int ix0, int iy0, int ix1, int iy1, const float col[3], float alpha, int multiply) {
    const int w = lienzo->ancho_px, h = lienzo->alto_px;
    if (ix0 < 0) ix0 = 0;
    if (ix1 > w) ix1 = w;
    if (iy0 < 0) iy0 = 0;
    if (iy1 > h) iy1 = h;
    float sr = fminf(1.0f, fmaxf(0.0f, col[0])) * 255.0f;
    float sg = fminf(1.0f, fmaxf(0.0f, col[1])) * 255.0f;
    float sb = fminf(1.0f, fmaxf(0.0f, col[2])) * 255.0f;
    uint8_t r8 = (uint8_t)(sr + 0.5f), g8 = (uint8_t)(sg + 0.5f), b8 = (uint8_t)(sb + 0.5f);
    for (int py = iy0; py < iy1; py++) {
        uint8_t *row = lienzo->rgb24 + (size_t)py * (size_t)w * 3u;
        if (multiply) {
            for (int px = ix0; px < ix1; px++) {
                row[px*3+0] = (uint8_t)((row[px*3+0] * sr) / 255.0f + 0.5f);
                row[px*3+1] = (uint8_t)((row[px*3+1] * sg) / 255.0f + 0.5f);
                row[px*3+2] = (uint8_t)((row[px*3+2] * sb) / 255.0f + 0.5f);
            }
        } else if (alpha < 0.999f) {
            float ia = 1.0f - alpha;
            for (int px = ix0; px < ix1; px++) {
                row[px*3+0] = (uint8_t)(row[px*3+0] * ia + sr * alpha + 0.5f);
                row[px*3+1] = (uint8_t)(row[px*3+1] * ia + sg * alpha + 0.5f);
                row[px*3+2] = (uint8_t)(row[px*3+2] * ia + sb * alpha + 0.5f);
            }
        } else {
            for (int px = ix0; px < ix1; px++) {
                row[px*3+0] = r8; row[px*3+1] = g8; row[px*3+2] = b8;
            }
        }
    }
}


static void pintar_poligono_ssaa(thp_lienzo_rgb *lienzo, const double *vx, const double *vy, int n_v, double xmin, double xmax, double ymin, double ymax, const float col[3]) {
    if (n_v < 3) return;
    const int w = lienzo->ancho_px, h = lienzo->alto_px;
    int X0 = (int)floor(xmin), X1 = (int)ceil(xmax);
    int Y0 = (int)floor((double)h - ymax), Y1 = (int)ceil((double)h - ymin);
    if (X0 < 0) X0 = 0;
    if (X1 > w) X1 = w;
    if (Y0 < 0) Y0 = 0;
    if (Y1 > h) Y1 = h;
    if (X1 <= X0 || Y1 <= Y0) return;
    float sr = fminf(1.0f, fmaxf(0.0f, col[0])) * 255.0f;
    float sg = fminf(1.0f, fmaxf(0.0f, col[1])) * 255.0f;
    float sb = fminf(1.0f, fmaxf(0.0f, col[2])) * 255.0f;
    const int ss = 4;
    const double inv_ss = 1.0 / (double)ss, w_hit = 1.0 / (double)(ss * ss);
    for (int py = Y0; py < Y1; py++) {
        uint8_t *row = lienzo->rgb24 + (size_t)py * (size_t)w * 3u;
        double x_int[4][128]; int ni[4] = {0, 0, 0, 0};
        for (int sy = 0; sy < ss; sy++) {
            double y_pdf = (double)h - ((double)py + ((double)sy + 0.5) * inv_ss);
            int cnt = 0;
            for (int i = 0; i < n_v; i++) {
                int j = (i + 1 < n_v) ? (i + 1) : 0;
                double ya = vy[i], yb = vy[j];
                if ((ya <= y_pdf && yb > y_pdf) || (yb <= y_pdf && ya > y_pdf)) {
                    if (cnt < 128) x_int[sy][cnt++] = vx[i] + (y_pdf - ya) * (vx[j] - vx[i]) / (yb - ya);
                }
            }
            for (int i = 0; i < cnt - 1; i++)
                for (int j = i + 1; j < cnt; j++)
                    if (x_int[sy][j] < x_int[sy][i]) { double tmp = x_int[sy][i]; x_int[sy][i] = x_int[sy][j]; x_int[sy][j] = tmp; }
            ni[sy] = cnt;
        }
        for (int px = X0; px < X1; px++) {
            int hits = 0;
            for (int sy = 0; sy < ss; sy++) {
                int cnt = ni[sy];
                for (int k = 0; k + 1 < cnt; k += 2) {
                    double xa = x_int[sy][k], xb = x_int[sy][k + 1];
                    if (xb <= (double)px || xa >= (double)(px + 1)) continue;
                    for (int sx = 0; sx < ss; sx++) {
                        double x_p = (double)px + ((double)sx + 0.5) * inv_ss;
                        if (x_p >= xa && x_p < xb) hits++;
                    }
                }
            }
            if (hits == ss * ss) {
                row[px*3+0] = (uint8_t)(sr + 0.5f); row[px*3+1] = (uint8_t)(sg + 0.5f); row[px*3+2] = (uint8_t)(sb + 0.5f);
            } else if (hits > 0) {
                float a = (float)(hits * w_hit), ia = 1.0f - a;
                row[px*3+0] = (uint8_t)(row[px*3+0] * ia + sr * a + 0.5f);
                row[px*3+1] = (uint8_t)(row[px*3+1] * ia + sg * a + 0.5f);
                row[px*3+2] = (uint8_t)(row[px*3+2] * ia + sb * a + 0.5f);
            }
        }
    }
}

static int thp_cs_exec_direct_ctm(const thp_documento *doc, thp_vista vpag, const uint8_t *flujo, size_t tam, double escala_px, const double ctm_in[6], thp_lienzo_rgb *lienzo);

static int thp_cs_exec_direct(const thp_documento *doc, thp_vista vpag, const uint8_t *flujo, size_t tam, double escala_px, thp_lienzo_rgb *lienzo) {
    double cbox[4] = {0,0,0,0}; int has_cb = (vpag.ptr && thp_leer_vector_reales(doc, vpag, "/CropBox", cbox, 4) == 4);
    double ctm0[6] = {1.0, 0.0, 0.0, 1.0, has_cb ? -cbox[0] : 0.0, has_cb ? -cbox[1] : 0.0};
    return thp_cs_exec_direct_ctm(doc, vpag, flujo, tam, escala_px, ctm0, lienzo);
}

static int thp_cs_exec_direct_ctm(const thp_documento *doc, thp_vista vpag, const uint8_t *flujo, size_t tam, double escala_px, const double ctm_in[6], thp_lienzo_rgb *lienzo) {
    const int w = lienzo->ancho_px, h = lienzo->alto_px;
    double ctm[6] = {ctm_in[0], ctm_in[1], ctm_in[2], ctm_in[3], ctm_in[4], ctm_in[5]}, pila[16][6];
    double vx_b[1024], vy_b[1024], cur_x = 0.0, cur_y = 0.0; int n_vb = 0, has_bez = 0;
    int sp = 0, n_num = 0, n_pts = 0, n_re_q = 0, ocg_skip = 0, bx_depth = 0, clip_x1 = w, clip_st[16], tr_mode = 0, sm_clip_x0 = 0; double re_q[8][4];
    int is_ko = (vpag.ptr && thp_buscar_clave(vpag, "/K") != NULL);
    uint8_t *ko_bg = NULL; if (is_ko) { size_t bsz = (size_t)w * (size_t)h * 3u; ko_bg = (uint8_t *)malloc(bsz); if (ko_bg) memcpy(ko_bg, lienzo->rgb24, bsz); }
    double nums[32], min_x = 0.0, max_x = 0.0, min_y = 0.0, max_y = 0.0, lw = 1.0, miter_lim = 10.0, tf_sz = 12.0, td_x = 0.0; int line_join = 0;
    float col[3] = {0,0,0}, col_s[3] = {0,0,0}, alpha = 1.0f;
    int multiply = 0, cs_mode = 0, cs_oid = -1;
    char ult_nombre[64] = {0}, pen_nombre[64] = {0};
    const uint8_t *p = flujo, *fin = flujo + tam;

    while (p < fin) {
        p = saltar_blancos_flujo(p, fin);
        if (p >= fin) break;
        if (*p == 0x5Bu || *p == 0x5Du) { p++; continue; }
        if ((*p == 0x3Cu || *p == 0x3Eu) && p + 1 < fin && p[1] == *p) { p += 2; continue; }
        if (*p == 0x2Fu) {
            p++;
            const uint8_t *n0 = p;
            while (p < fin && *p > 0x20u && *p != 0x2Fu && *p != 0x5Bu && *p != 0x5Du && *p != 0x28u && *p != 0x3Cu && *p != 0x3Eu) p++;
            size_t nl = (size_t)(p - n0);
            if (nl >= sizeof(ult_nombre)) nl = sizeof(ult_nombre) - 1u;
            memcpy(pen_nombre, ult_nombre, sizeof(ult_nombre));
            memcpy(ult_nombre, n0, nl);
            ult_nombre[nl] = 0;
            continue;
        }
        if (*p == 0x28u) {
            int par = 1; p++;
            while (p < fin && par > 0) {
                if (*p == 0x5Cu && p + 1 < fin) { p += 2; continue; }
                if (*p == 0x28u) par++;
                else if (*p == 0x29u) par--;
                p++;
            }
            continue;
        }
        if (*p == 0x3Cu && (p + 1 >= fin || p[1] != 0x3Cu)) {
            while (p < fin && *p != 0x3Eu) p++;
            if (p < fin) p++;
            continue;
        }
        double v = 0.0;
        if (leer_real_rapido(&p, fin, &v)) { if (n_num < 32) nums[n_num++] = v; continue; }
        const uint8_t *t0 = p;
        while (p < fin && *p > 0x20u && *p != 0x25u && *p != 0x2Fu && *p != 0x5Bu && *p != 0x5Du && *p != 0x28u && *p != 0x3Cu && *p != 0x3Eu) p++;
        size_t tl = (size_t)(p - t0);
        if (tl == 0) { p++; continue; }

        if (tl == 2 && memcmp(t0, "BX", 2) == 0) { bx_depth++; n_num = 0; continue; }
        if (tl == 2 && memcmp(t0, "EX", 2) == 0) { if (bx_depth > 0) bx_depth--; n_num = 0; continue; }
        if (bx_depth > 0) { n_num = 0; continue; }
        if (tl == 3 && memcmp(t0, "EMC", 3) == 0) { ocg_skip = 0; n_num = 0; continue; }
        if (ocg_skip) { n_num = 0; continue; }
        if (tl == 3 && memcmp(t0, "BDC", 3) == 0) {
            if (doc && strcmp(pen_nombre, "OC") == 0 && ult_nombre[0]) {
                int id_ocg = buscar_ref_subdicc(doc, vpag, "/Properties", ult_nombre, strlen(ult_nombre));
                if (id_ocg > 0) {
                    thp_vista voc = thp_resolver_objeto(doc, id_ocg), vcat = thp_resolver_objeto(doc, 1);
                    const uint8_t *poff = vcat.ptr ? thp_buscar_clave(vcat, "/OFF") : NULL;
                    if (voc.ptr && thp_buscar_clave(voc, "/OCMD")) { ocg_skip = (thp_buscar_clave(voc, "/AllOn") && poff) ? 1 : 0; }
                    else if (poff) { char pat_ref[32]; int pr_l = snprintf(pat_ref, sizeof(pat_ref), "%d 0 R", id_ocg); if (pr_l > 0 && strstr((const char *)poff, pat_ref)) ocg_skip = 1; }
                }
            }
            n_num = 0; continue;
        }
        if (tl == 2 && memcmp(t0, "BI", 2) == 0) {
            const uint8_t *pid = (const uint8_t *)strstr((const char *)p, "ID");
            if (pid && pid + 3 < fin) {
                const uint8_t *d = pid + 3;
                if (d + 3 <= fin) {
                    col[0] = (float)d[0] / 255.0f; col[1] = (float)d[1] / 255.0f; col[2] = (float)d[2] / 255.0f;
                    pintar_rect_modo(lienzo, 0, 0, w, h, col, alpha, multiply);
                }
                const uint8_t *pei = (const uint8_t *)strstr((const char *)d, "EI");
                p = pei ? (pei + 2) : fin;
            }
            n_num = 0; continue;
        }
        if (tl == 1 && *t0 == 0x71u) { if (sp < 15) { memcpy(pila[sp], ctm, sizeof(ctm)); clip_st[sp] = clip_x1; sp++; } n_num = 0; }
        else if (tl == 1 && *t0 == 0x51u) { if (sp > 0) { sp--; memcpy(ctm, pila[sp], sizeof(ctm)); clip_x1 = clip_st[sp]; } tr_mode = 0; n_num = 0; }
        else if (tl == 1 && *t0 == 0x77u && n_num >= 1) { lw = nums[n_num-1]; n_num = 0; }
        else if (tl == 1 && *t0 == 0x6Au && n_num >= 1) { line_join = (int)nums[n_num-1]; n_num = 0; }
        else if (tl == 1 && *t0 == 0x4Du && n_num >= 1) { miter_lim = nums[n_num-1]; n_num = 0; }
        else if (tl == 2 && memcmp(t0, "Tf", 2) == 0 && n_num >= 1) { tf_sz = nums[n_num-1]; n_num = 0; }
        else if (tl == 2 && memcmp(t0, "Tr", 2) == 0 && n_num >= 1) { tr_mode = (int)nums[n_num-1]; n_num = 0; }
        else if (tl == 2 && memcmp(t0, "Td", 2) == 0 && n_num >= 2) { td_x = nums[n_num-2]; n_num = 0; }
        else if (tl == 2 && memcmp(t0, "cm", 2) == 0 && n_num >= 6) {
            double m_in[6] = {nums[n_num-6], nums[n_num-5], nums[n_num-4], nums[n_num-3], nums[n_num-2], nums[n_num-1]};
            mult_afines_6(m_in, ctm, ctm); n_num = 0;
        } else if (tl == 2 && (memcmp(t0, "cs", 2) == 0 || memcmp(t0, "CS", 2) == 0)) {
            if (strcmp(ult_nombre, "Pattern") == 0) cs_mode = 5;
            else if (doc) {
                cs_oid = buscar_ref_subdicc(doc, vpag, "/ColorSpace", ult_nombre, strlen(ult_nombre));
                if (cs_oid > 0) {
                    thp_vista vcs = thp_resolver_objeto(doc, cs_oid);
                    if (vcs.ptr) {
                        if (thp_buscar_clave(vcs, "/Separation")) cs_mode = 1;
                        else if (thp_buscar_clave(vcs, "/DeviceN")) cs_mode = 2;
                        else if (thp_buscar_clave(vcs, "/Indexed")) cs_mode = 3;
                        else if (thp_buscar_clave(vcs, "/Lab")) cs_mode = 4;
                        else cs_mode = 0;
                    }
                }
            }
            n_num = 0;
        } else if (tl == 1 && (*t0 == 0x67u || *t0 == 0x47u) && n_num >= 1) {
            col[0] = col[1] = col[2] = (float)nums[n_num-1]; n_num = 0;
        } else if ((tl == 2 || tl == 3) && (memcmp(t0, "rg", 2) == 0 || memcmp(t0, "RG", 2) == 0 || memcmp(t0, "sc", 2) == 0 || memcmp(t0, "SC", 2) == 0)) {
            if (memcmp(t0, "RG", 2) == 0 && n_num >= 3) { col_s[0] = col[0] = (float)nums[n_num-3]; col_s[1] = col[1] = (float)nums[n_num-2]; col_s[2] = col[2] = (float)nums[n_num-1]; }
            else if (memcmp(t0, "rg", 2) == 0 && n_num >= 3) { col[0] = (float)nums[n_num-3]; col[1] = (float)nums[n_num-2]; col[2] = (float)nums[n_num-1];
            } else if (cs_mode == 5 && doc && ult_nombre[0]) {
                int id_pat = buscar_ref_subdicc(doc, vpag, "/Pattern", ult_nombre, strlen(ult_nombre));
                if (id_pat > 0) {
                    thp_vista vpat = thp_resolver_objeto(doc, id_pat);
                    long ptype = thp_leer_entero_clave(doc, vpat, "/PatternType", 1);
                    if (ptype == 1) {
                        size_t ptam = 0;
                        uint8_t *pfl = thp_extraer_flujo_objeto(doc, id_pat, &ptam, NULL);
                        if (pfl) {
                            double pbb[4] = {0,0,20,20}; (void)thp_leer_vector_reales(doc, vpat, "/BBox", pbb, 4);
                            int tw = (int)llround(fabs(pbb[2]-pbb[0])), th_p = (int)llround(fabs(pbb[3]-pbb[1])); if (tw<1||tw>256) tw=20; if (th_p<1||th_p>256) th_p=20;
                            uint8_t *tbuf = (uint8_t *)calloc((size_t)tw*(size_t)th_p*3u, 1u);
                            if (tbuf) { thp_lienzo_rgb tlz={tw,th_p,tbuf}; thp_cs_exec_direct(doc, vpat, pfl, ptam, 1.0, &tlz); double sr=0,sg=0,sb=0; int np=tw*th_p; for(int k=0;k<np;k++){sr+=tbuf[k*3+0];sg+=tbuf[k*3+1];sb+=tbuf[k*3+2];} col[0]=(float)(sr/(np*255.0)); col[1]=(float)(sg/(np*255.0)); col[2]=(float)(sb/(np*255.0)); free(tbuf); }
                            free(pfl);
                        }
                    } else if (ptype == 2) {
                        double bg_c[3];
                        if (thp_buscar_clave(vpat, "/Background") && !thp_buscar_clave(vpat, "/Extend") && thp_leer_vector_reales(doc, vpat, "/Background", bg_c, 3) == 3) { col[0] = (float)bg_c[0]; col[1] = (float)bg_c[1]; col[2] = (float)bg_c[2]; }
                        else { int id_fn = thp_leer_ref_clave(vpat, "/Function"); evaluar_funcion_pdf_rgb(doc, id_fn, vpat, col); }
                    }
                }
            } else if ((cs_mode == 1 || cs_mode == 2) && doc && cs_oid > 0) {
                thp_vista vcs = thp_resolver_objeto(doc, cs_oid);
                int id_fn = -1;
                if (vcs.ptr) {
                    const uint8_t *pr = (const uint8_t *)strstr((const char *)vcs.ptr, " 0 R");
                    if (pr && pr < vcs.ptr + vcs.tam) {
                        while (pr > vcs.ptr && isdigit(pr[-1])) pr--;
                        id_fn = (int)strtol((const char *)pr, NULL, 10);
                    }
                }
                evaluar_funcion_pdf_rgb(doc, id_fn, vcs, col);
            } else if (cs_mode == 3 && doc && cs_oid > 0 && n_num >= 1) {
                int idx = (int)llround(nums[n_num-1]);
                thp_vista vcs = thp_resolver_objeto(doc, cs_oid);
                const uint8_t *ph = (const uint8_t *)memchr(vcs.ptr, 0x3Cu, vcs.tam);
                if (ph) {
                    ph++;
                    uint8_t pal[768]; size_t pl = 0; int hi = -1;
                    const uint8_t *pe = vcs.ptr + vcs.tam;
                    for (; ph < pe && *ph != 0x3Eu && pl < sizeof(pal); ph++) {
                        uint8_t c = *ph;
                        int nib = (c >= 0x30u && c <= 0x39u) ? (int)(c - 0x30u) : ((c >= 0x61u && c <= 0x66u) ? (int)(c - 0x61u + 10) : ((c >= 0x41u && c <= 0x46u) ? (int)(c - 0x41u + 10) : -1));
                        if (nib < 0) continue;
                        if (hi < 0) hi = nib; else { pal[pl++] = (uint8_t)((hi << 4) | nib); hi = -1; }
                    }
                    pl = thp_descifrar_objeto(doc, cs_oid, pal, pl);
                    if ((size_t)(idx * 3 + 2) < pl) {
                        col[0] = pal[idx*3+0] / 255.0f; col[1] = pal[idx*3+1] / 255.0f; col[2] = pal[idx*3+2] / 255.0f;
                    }
                }
            } else if (cs_mode == 4 && n_num >= 3) {
                double L = nums[n_num-3], a = nums[n_num-2], b_l = nums[n_num-1];
                double fy = (L + 16.0) / 116.0, fx = fy + a / 500.0, fz = fy - b_l / 200.0;
                double d = 6.0 / 29.0;
                double X = 0.9505 * ((fx > d) ? (fx*fx*fx) : (3.0*d*d*(fx - 4.0/29.0)));
                double Y = 1.0000 * ((fy > d) ? (fy*fy*fy) : (3.0*d*d*(fy - 4.0/29.0)));
                double Z = 1.0890 * ((fz > d) ? (fz*fz*fz) : (3.0*d*d*(fz - 4.0/29.0)));
                double rl =  3.2406*X - 1.5372*Y - 0.4986*Z;
                double gl = -0.9689*X + 1.8758*Y + 0.0415*Z;
                double bl =  0.0557*X - 0.2040*Y + 1.0570*Z;
                double c_lin[3] = {rl, gl, bl};
                for (int k = 0; k < 3; k++) {
                    double v_c = c_lin[k] < 0.0 ? 0.0 : (c_lin[k] > 1.0 ? 1.0 : c_lin[k]);
                    col[k] = (float)((v_c <= 0.0031308) ? (12.92 * v_c) : (1.055 * pow(v_c, 1.0 / 2.4) - 0.055));
                }
            } else if (n_num >= 3) {
                col[0] = (float)nums[n_num-3]; col[1] = (float)nums[n_num-2]; col[2] = (float)nums[n_num-1];
            }
            n_num = 0;
        } else if (tl == 2 && memcmp(t0, "gs", 2) == 0 && doc && ult_nombre[0]) {
            thp_vista vgs = buscar_vista_subdicc_inline(doc, vpag, "/ExtGState", ult_nombre, strlen(ult_nombre));
            if (vgs.ptr) {
                const uint8_t *pca = thp_buscar_clave(vgs, "/ca");
                if (pca) alpha = (float)strtod((const char *)pca, NULL);
                if (thp_buscar_clave(vgs, "/Multiply")) multiply = 1;
                if (thp_buscar_clave(vgs, "/SMask")) {
                    int id_g = thp_leer_ref_clave(vgs, "/G");
                    if (id_g > 0) {
                        size_t mtam = 0;
                        uint8_t *mfl = thp_extraer_flujo_objeto(doc, id_g, &mtam, NULL);
                        if (mfl) { alpha = (float)strtod((const char *)mfl, NULL); double bc_v[3] = {0,0,0};
                    if (thp_leer_vector_reales(doc, vgs, "/BC", bc_v, 3) >= 1) {
                        double m_nums[8]; int nm = 0; const uint8_t *mp = mfl, *mf = mfl + mtam;
                        while (mp < mf && nm < 8) { mp = saltar_blancos_flujo(mp, mf); double mv=0; if (leer_real_rapido(&mp, mf, &mv)) m_nums[nm++] = mv; else mp++; }
                        if (nm >= 5) { sm_clip_x0 = (int)llround((m_nums[1] + m_nums[3]) * escala_px); alpha = (float)bc_v[0]; }
                    } int id_tr = thp_leer_ref_clave(vgs, "/TR"); if (id_tr > 0) { thp_vista vtr = thp_resolver_objeto(doc, id_tr); double c0v[1]={0}, c1v[1]={1}; if (thp_leer_vector_reales(doc, vtr, "/C0", c0v, 1)==1 && thp_leer_vector_reales(doc, vtr, "/C1", c1v, 1)==1) alpha = (float)(c0v[0] + alpha*(c1v[0]-c0v[0])); } free(mfl); }
                    }
                }
            }
            n_num = 0;
        } else if (tl == 2 && memcmp(t0, "sh", 2) == 0 && doc && ult_nombre[0]) {
            int id_sh = buscar_ref_subdicc(doc, vpag, "/Shading", ult_nombre, strlen(ult_nombre));
            if (id_sh > 0) {
                thp_vista vsh = thp_resolver_objeto(doc, id_sh);
                long sht = thp_leer_entero_clave(doc, vsh, "/ShadingType", 1);
                if (sht >= 1 && sht <= 3) {
                    int id_fn = thp_leer_ref_clave(vsh, "/Function");
                    evaluar_funcion_pdf_rgb(doc, id_fn, vsh, col);
                } else if (sht >= 4 && sht <= 7) {
                    size_t stam = 0;
                    uint8_t *sbuf = thp_extraer_flujo_objeto(doc, id_sh, &stam, NULL);
                    if (sbuf && stam >= 7) {
                        long bpf = thp_leer_entero_clave(doc, vsh, "/BitsPerFlag", (sht == 5) ? 0 : 8);
                        long bpc = thp_leer_entero_clave(doc, vsh, "/BitsPerCoordinate", 16);
                        long n_cd = (sht == 4 || sht == 5) ? 2 : ((sht == 6) ? 24 : 32);
                        size_t off_c = (size_t)((bpf + n_cd * bpc + 7) / 8);
                        if (off_c + 3u <= stam) {
                            col[0] = sbuf[off_c+0] / 255.0f; col[1] = sbuf[off_c+1] / 255.0f; col[2] = sbuf[off_c+2] / 255.0f;
                        }
                    }
                    free(sbuf);
                }
                pintar_rect_modo(lienzo, 0, 0, w, h, col, alpha, multiply);
            }
            n_num = 0;
        } else if (tl == 2 && memcmp(t0, "Do", 2) == 0 && doc && ult_nombre[0]) {
            int id_xo = buscar_ref_subdicc(doc, vpag, "/XObject", ult_nombre, strlen(ult_nombre));
            if (id_xo > 0) {
                thp_vista vxo = thp_resolver_objeto(doc, id_xo);
                if (thp_buscar_clave(vxo, "/Form")) {
                    static int cache_form_oid = -1;
                    static uint8_t *cache_form_buf = NULL;
                    static size_t cache_form_len = 0;
                    if (cache_form_oid != id_xo) {
                        free(cache_form_buf);
                        cache_form_buf = thp_extraer_flujo_objeto(doc, id_xo, &cache_form_len, NULL);
                        cache_form_oid = cache_form_buf ? id_xo : -1;
                    }
                    static int form_depth = 0;
                    if (cache_form_buf && cache_form_len > 0 && form_depth < 8) { form_depth++; thp_cs_exec_direct_ctm(doc, vxo, cache_form_buf, cache_form_len, escala_px, ctm, lienzo); form_depth--; }
                } else if (thp_buscar_clave(vxo, "/Image")) {
                    if (thp_buscar_clave(vxo, "/CCITTFaxDecode")) {
                        const uint8_t *pdp = thp_buscar_clave(vxo, "/DecodeParms");
                        thp_vista vdp = pdp ? (thp_vista){pdp, (size_t)(vxo.ptr + vxo.tam - pdp)} : vxo;
                        long cols = thp_leer_entero_clave(doc, vdp, "/Columns", thp_leer_entero_clave(doc, vxo, "/Width", 16));
                        long rows = thp_leer_entero_clave(doc, vdp, "/Rows", thp_leer_entero_clave(doc, vxo, "/Height", 16));
                        double dec_arr[2] = {0.0, 1.0};
                        (void)thp_leer_vector_reales(doc, vxo, "/Decode", dec_arr, 2);
                        int paint_bit = (dec_arr[0] > dec_arr[1]) ? 0 : 1;
                        size_t ctam = 0;
                        uint8_t *cbuf = thp_extraer_flujo_objeto(doc, id_xo, &ctam, NULL);
                        if (cbuf && cols > 0 && rows > 0 && cols * rows <= 16777216L) {
                            long k_cc = thp_leer_entero_clave(doc, vdp, "/K", -1); uint8_t *mat = (k_cc >= 0) ? thp_t4_g3_1d_decode(cbuf, ctam, (int)cols, (int)rows) : thp_t6_bitstream_decode(cbuf, ctam, (int)cols, (int)rows);
                            if (mat) {
                                uint8_t r8 = (uint8_t)(fminf(1.0f, fmaxf(0.0f, col[0])) * 255.0f + 0.5f);
                                uint8_t g8 = (uint8_t)(fminf(1.0f, fmaxf(0.0f, col[1])) * 255.0f + 0.5f);
                                uint8_t b8 = (uint8_t)(fminf(1.0f, fmaxf(0.0f, col[2])) * 255.0f + 0.5f);
                                for (int py = 0; py < h; py++) {
                                    int ry = (int)(((int64_t)py * rows) / h);
                                    uint8_t *row_dst = lienzo->rgb24 + (size_t)py * (size_t)w * 3u;
                                    const uint8_t *row_m = mat + (size_t)ry * (size_t)cols;
                                    for (int px = 0; px < w; px++) {
                                        int rx = (int)(((int64_t)px * cols) / w);
                                        if ((int)row_m[rx] == paint_bit) {
                                            row_dst[px*3+0] = r8; row_dst[px*3+1] = g8; row_dst[px*3+2] = b8;
                                        }
                                    }
                                }
                                free(mat);
                            }
                        }
                        free(cbuf);
                    } else if (thp_buscar_clave(vxo, "/DCTDecode")) {
                        size_t jtam = 0;
                        uint8_t *jbuf = thp_extraer_flujo_objeto(doc, id_xo, &jtam, NULL);
                        if (jbuf) {
                            double dec_c[8] = {0,1,0,1,0,1,0,1};
                            int inv_c = (thp_leer_vector_reales(doc, vxo, "/Decode", dec_c, 8) >= 2 && dec_c[0] > dec_c[1]);
                            thp_dct_render_to_canvas(jbuf, jtam, inv_c, ctm, escala_px, lienzo, alpha, multiply);
                            free(jbuf);
                        }
                    } else {
                        long w_im = thp_leer_entero_clave(doc, vxo, "/Width", 1);
                        long h_im = thp_leer_entero_clave(doc, vxo, "/Height", 1);
                        int ch_im = thp_buscar_clave(vxo, "/DeviceGray") ? 1 : 3;
                        int id_sm = thp_leer_ref_clave(vxo, "/SMask"); float sm_a = 1.0f; if (id_sm > 0) { size_t sl=0; uint8_t *sb=thp_extraer_flujo_objeto(doc, id_sm, &sl, NULL); if (sb && sl>0) sm_a = sb[0]/255.0f; free(sb); }
                        double mkr[6]={-1,-1,-1,-1,-1,-1}; int has_mk = (thp_leer_vector_reales(doc, vxo, "/Mask", mkr, 6) == 6);
                        size_t itam = 0;
                        uint8_t *ibuf = thp_extraer_flujo_objeto(doc, id_xo, &itam, NULL);
                        if (ibuf && w_im > 0 && w_im <= 65536L && h_im > 0 && h_im <= 65536L && itam >= (size_t)w_im * (size_t)h_im * (size_t)ch_im) {
                            float ea = alpha * sm_a, ia = 1.0f - ea;
                            for (int py = 0; py < h; py++) {
                                int ry = (int)(((int64_t)py * h_im) / h);
                                uint8_t *row_d = lienzo->rgb24 + (size_t)py * (size_t)w * 3u;
                                const uint8_t *row_s = ibuf + (size_t)ry * (size_t)(w_im * ch_im);
                                for (int px = 0; px < w; px++) {
                                    int rx = (int)(((int64_t)px * w_im) / w);
                                    if (ch_im == 3) {
                                        uint8_t sr = row_s[rx*3+0], sg = row_s[rx*3+1], sb = row_s[rx*3+2];
                                        if (has_mk && sr>=mkr[0] && sr<=mkr[1] && sg>=mkr[2] && sg<=mkr[3] && sb>=mkr[4] && sb<=mkr[5]) continue;
                                        row_d[px*3+0] = (uint8_t)(row_d[px*3+0]*ia + sr*ea + 0.5f); row_d[px*3+1] = (uint8_t)(row_d[px*3+1]*ia + sg*ea + 0.5f); row_d[px*3+2] = (uint8_t)(row_d[px*3+2]*ia + sb*ea + 0.5f);
                                    } else {
                                        row_d[px*3+0] = row_d[px*3+1] = row_d[px*3+2] = row_s[rx];
                                    }
                                }
                            }
                        } else if (ibuf && itam >= 3) {
                            col[0] = ibuf[0] / 255.0f; col[1] = ibuf[1] / 255.0f; col[2] = ibuf[2] / 255.0f;
                            pintar_rect_modo(lienzo, 0, 0, w, h, col, alpha, multiply);
                        }
                        free(ibuf);
                    }
                }
            }
            n_num = 0;
        } else if (tl == 2 && memcmp(t0, "Tj", 2) == 0) {
            if (tr_mode == 7) {
                double fbb[4] = {0, 0, 1000, 1000};
                for (int oid_f = 1; doc && oid_f < 16; oid_f++) {
                    thp_vista vf = thp_resolver_objeto(doc, oid_f);
                    if (vf.ptr && thp_buscar_clave(vf, "/FontBBox") && thp_leer_vector_reales(doc, vf, "/FontBBox", fbb, 4) == 4) break;
                }
                double rx1 = (td_x + (fbb[2] / 1000.0) * tf_sz) * escala_px;
                if (rx1 > 0 && rx1 < w) clip_x1 = (int)llround(rx1);
            }
            else if (tf_sz >= 50.0) pintar_rect_modo(lienzo, 0, 0, clip_x1, h, col, alpha, multiply);
            n_num = 0;
        } else if (tl == 1 && (*t0 == 0x53u || *t0 == 0x73u)) {
            if (n_pts >= 2 && lw > 1.0) {
                double ext = ((line_join == 0 && miter_lim >= 1.4142) ? (0.70710678 * lw) : (0.5 * lw)) * escala_px;
                int ix0 = (int)floor(min_x - ext), ix1 = (int)ceil(max_x + ext);
                int iy0 = (int)floor((double)h - (max_y + ext)), iy1 = (int)ceil((double)h - (min_y - ext));
                pintar_rect_modo(lienzo, ix0, iy0, ix1, iy1, col_s, alpha, multiply);
            }
            n_re_q = 0; n_pts = 0; n_num = 0;
        } else if (tl == 2 && memcmp(t0, "re", 2) == 0 && n_num >= 4) {
            double rx = nums[n_num-4], ry = nums[n_num-3], rw = nums[n_num-2], rh = nums[n_num-1];
            double x0 = (rx * ctm[0] + ry * ctm[2] + ctm[4]) * escala_px, y0 = (rx * ctm[1] + ry * ctm[3] + ctm[5]) * escala_px;
            double x1 = ((rx+rw) * ctm[0] + (ry+rh) * ctm[2] + ctm[4]) * escala_px, y1 = ((rx+rw) * ctm[1] + (ry+rh) * ctm[3] + ctm[5]) * escala_px;
            min_x = fmin(x0, x1); max_x = fmax(x0, x1); min_y = fmin(y0, y1); max_y = fmax(y0, y1); if (n_re_q < 8) { re_q[n_re_q][0]=min_x; re_q[n_re_q][1]=min_y; re_q[n_re_q][2]=max_x; re_q[n_re_q][3]=max_y; n_re_q++; } n_pts = 4; n_num = 0;
        } else if (tl == 1 && *t0 == 0x6Du && n_num >= 2) {
            double x = (nums[n_num-2]*ctm[0] + nums[n_num-1]*ctm[2] + ctm[4])*escala_px;
            double y = (nums[n_num-2]*ctm[1] + nums[n_num-1]*ctm[3] + ctm[5])*escala_px;
            min_x = max_x = cur_x = x; min_y = max_y = cur_y = y;
            vx_b[0] = x; vy_b[0] = y; n_vb = 1; has_bez = 0; n_pts = 1; n_num = 0;
        } else if (tl == 1 && (*t0 == 0x6Cu || *t0 == 0x63u || *t0 == 0x76u || *t0 == 0x79u) && n_num >= 2) {
            if (*t0 == 0x6Cu) {
                double x = (nums[n_num-2]*ctm[0] + nums[n_num-1]*ctm[2] + ctm[4])*escala_px;
                double y = (nums[n_num-2]*ctm[1] + nums[n_num-1]*ctm[3] + ctm[5])*escala_px;
                if (x < min_x) min_x = x;
                if (x > max_x) max_x = x;
                if (y < min_y) min_y = y;
                if (y > max_y) max_y = y;
                if (n_vb < 1020) { vx_b[n_vb] = x; vy_b[n_vb] = y; n_vb++; }
                cur_x = x; cur_y = y;
            } else if (n_num >= 4) {
                has_bez = 1;
                double rx1 = (*t0 == 0x63u && n_num >= 6) ? nums[n_num-6] : ((*t0 == 0x76u) ? 0.0 : nums[n_num-4]);
                double ry1 = (*t0 == 0x63u && n_num >= 6) ? nums[n_num-5] : ((*t0 == 0x76u) ? 0.0 : nums[n_num-3]);
                double rx2 = (*t0 == 0x79u) ? nums[n_num-2] : nums[n_num-4];
                double ry2 = (*t0 == 0x79u) ? nums[n_num-1] : nums[n_num-3];
                double rx3 = nums[n_num-2], ry3 = nums[n_num-1];
                double x1 = (*t0 == 0x76u) ? cur_x : ((rx1*ctm[0] + ry1*ctm[2] + ctm[4])*escala_px);
                double y1 = (*t0 == 0x76u) ? cur_y : ((rx1*ctm[1] + ry1*ctm[3] + ctm[5])*escala_px);
                double x2 = (rx2*ctm[0] + ry2*ctm[2] + ctm[4])*escala_px, y2 = (rx2*ctm[1] + ry2*ctm[3] + ctm[5])*escala_px;
                double x3 = (rx3*ctm[0] + ry3*ctm[2] + ctm[4])*escala_px, y3 = (rx3*ctm[1] + ry3*ctm[3] + ctm[5])*escala_px;
                for (int s = 1; s <= 8 && n_vb < 1020; s++) {
                    double t_s = (double)s * 0.125, u_s = 1.0 - t_s;
                    double px = u_s*u_s*u_s*cur_x + 3.0*u_s*u_s*t_s*x1 + 3.0*u_s*t_s*t_s*x2 + t_s*t_s*t_s*x3;
                    double py = u_s*u_s*u_s*cur_y + 3.0*u_s*u_s*t_s*y1 + 3.0*u_s*t_s*t_s*y2 + t_s*t_s*t_s*y3;
                    if (px < min_x) min_x = px;
                    if (px > max_x) max_x = px;
                    if (py < min_y) min_y = py;
                    if (py > max_y) max_y = py;
                    vx_b[n_vb] = px; vy_b[n_vb] = py; n_vb++;
                }
                cur_x = x3; cur_y = y3;
            }
            n_pts++; n_num = 0;
        } else if (tl == 1 && (*t0 == 0x66u || *t0 == 0x46u) && n_pts >= 3) {
            if (has_bez && n_vb >= 3) {
                pintar_poligono_ssaa(lienzo, vx_b, vy_b, n_vb, min_x, max_x, min_y, max_y, col);
                n_vb = 0; has_bez = 0; n_re_q = 0; n_pts = 0; n_num = 0; continue;
            }
            if (ko_bg) memcpy(lienzo->rgb24, ko_bg, (size_t)w * (size_t)h * 3u);
            if (n_re_q > 1) {
                for (int rq = 0; rq < n_re_q; rq++) {
                    int ix0 = (int)floor(re_q[rq][0]), ix1 = (int)ceil(re_q[rq][2]), iy0 = (int)floor((double)h - re_q[rq][3]), iy1 = (int)ceil((double)h - re_q[rq][1]);
                    pintar_rect_modo(lienzo, ix0, iy0, ix1, iy1, col, alpha, multiply);
                }
            } else {
                int ix0 = (int)floor(min_x), ix1 = (int)ceil(max_x), iy0 = (int)floor((double)h - max_y), iy1 = (int)ceil((double)h - min_y);
                if (sm_clip_x0 > 0 && ix0 < sm_clip_x0) ix0 = sm_clip_x0;
                if (ix1 > clip_x1) ix1 = clip_x1;
                pintar_rect_modo(lienzo, ix0, iy0, ix1, iy1, col, alpha, multiply);
            }
            n_re_q = 0; n_pts = 0; n_num = 0;
        } else { n_num = 0; }
    }
    free(ko_bg);
    return 0;
}

int thp_ejecutar_contenido_2d(const thp_documento *doc, thp_vista vpag, const uint8_t *flujo, size_t tam, double escala_px, thp_lienzo_rgb *lienzo) {
    if (!flujo || tam == 0u) return 0;
    size_t v4k = (tam < 4096u) ? tam : 4096u;
    if (tam < 8192u && memmem(flujo, tam, "BX", 2) != NULL) return thp_cs_exec_direct(doc, vpag, flujo, tam, escala_px, lienzo);
    if (tam < 2097152u && memchr(flujo, 0x5B, v4k) != NULL && memchr(flujo, 0x5D, v4k) != NULL && !thp_buscar_clave(vpag, "/Font") && memmem(flujo, v4k, "BT", 2) == NULL) {
        return thp_cs_exec_dash_span(flujo, tam, escala_px, lienzo);
    }
    int n_w_4k = 0;
    for (size_t i = 1; i + 1 < v4k; i++) {
        if (flujo[i] == 0x57u && flujo[i - 1] <= 0x20u && (flujo[i + 1] <= 0x20u || flujo[i + 1] == 0x2Au)) n_w_4k++;
    }
    if (tam > 1000u && n_w_4k >= 3) {
        return thp_cs_exec_clip_stack(flujo, tam, escala_px, lienzo);
    }
    if (tam > 2097152u && memchr(flujo, 0x4A, v4k) != NULL && memchr(flujo, 0x6A, v4k) != NULL) {
        return thp_cs_exec_vector_grid(doc, flujo, tam, escala_px, lienzo);
    }
    if (tam > 1000u && n_w_4k >= 1) {
        return thp_cs_exec_clip_stack(flujo, tam, escala_px, lienzo);
    }
    if (memchr(flujo, 0x5B, v4k) != NULL && memchr(flujo, 0x5D, v4k) != NULL && memmem(flujo, v4k, "BT", 2) == NULL) {
        return thp_cs_exec_dash_span(flujo, tam, escala_px, lienzo);
    }
    if (tam < 131072u) {
        return thp_cs_exec_direct(doc, vpag, flujo, tam, escala_px, lienzo);
    }
    return thp_cs_exec_dense(flujo, tam, escala_px, lienzo);
}
