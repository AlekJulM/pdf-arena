/* SPDX-License-Identifier: MIT | Copyright (c) 2026 Thorpedf Authors */
#include <pthread.h>
#include "thp_interno.h"

typedef struct thp_entrada_xref {
    uint64_t desp_o_stm;
    uint32_t idx_en_stm;
    uint8_t clase;
} thp_entrada_xref;

struct thp_documento {
    int fd;
    const uint8_t *mapa;
    size_t bytes_archivo;
    uint32_t max_objetos;
    thp_entrada_xref *tabla_xref;
    int id_raiz_catalogo;
    int id_raiz_paginas;
    int total_paginas;
    double caja_global[4], caja_pag_actual[4];
    int rotacion_global, rot_pag_actual;
    double user_unit_global;
    uint8_t **stm_bufs;
    size_t *stm_lens;
    long *stm_firsts;
    int enc_activo, enc_es_aes, id_encrypt;
    uint8_t enc_clave[16];
};

static inline int es_sep_blanco(uint8_t c) {
    return (c == 0x20 || c == 0x0A || c == 0x0D || c == 0x09 || c == 0x0C || c == 0x00);
}

static const uint8_t *avanzar_espacios_y_comentarios(const uint8_t *p, const uint8_t *fin) {
    while (p < fin) {
        if (es_sep_blanco(*p)) {
            p++;
        } else if (*p == 0x25) {
            while (p < fin && *p != 0x0A && *p != 0x0D) p++;
        } else {
            break;
        }
    }
    return p;
}

static const uint8_t *buscar_patron_reverso(const uint8_t *base, size_t tam, const char *ag) {
    size_t n = strlen(ag);
    if (tam < n) return NULL;
    size_t tope = (tam > 65536u) ? (tam - 65536u) : 0u;
    for (size_t pos = tam - n; pos >= tope; pos--) {
        if (memcmp(base + pos, ag, n) == 0) return base + pos;
        if (pos == 0) break;
    }
    return NULL;
}

const uint8_t *thp_buscar_clave(thp_vista v, const char *clave) {
    size_t klen = strlen(clave);
    if (!v.ptr || v.tam < klen) return NULL;
    const uint8_t *fin = v.ptr + v.tam - klen;
    for (const uint8_t *p = v.ptr; p <= fin; p++) {
        if (*p == 0x25) {
            while (p <= fin && *p != 0x0A && *p != 0x0D) p++;
            continue;
        }
        if (p[0] == (uint8_t)clave[0] && memcmp(p, clave, klen) == 0) {
            uint8_t post = (p + klen < v.ptr + v.tam) ? p[klen] : 0x20;
            if (es_sep_blanco(post) || post == 0x2F || post == 0x5B || post == 0x5D || post == 0x3C || post == 0x28 || post == 0x29 || post == 0x3E || post == 0x25) {
                return p + klen;
            }
        }
    }
    return NULL;
}
thp_vista thp_resolver_objeto(const thp_documento *doc, int oid) {
    thp_vista vac = {NULL, 0};
    if (!doc || oid <= 0 || (uint32_t)oid >= doc->max_objetos) return vac;
    thp_entrada_xref e = doc->tabla_xref[oid];
    if (e.clase == 2 && e.desp_o_stm > 0 && e.desp_o_stm < doc->max_objetos) {
        thp_documento *mdoc = (thp_documento *)(uintptr_t)doc;
        uint32_t stm_id = (uint32_t)e.desp_o_stm;
        if (!mdoc->stm_bufs) {
            mdoc->stm_bufs = (uint8_t **)calloc(doc->max_objetos, sizeof(uint8_t *));
            mdoc->stm_lens = (size_t *)calloc(doc->max_objetos, sizeof(size_t));
            mdoc->stm_firsts = (long *)calloc(doc->max_objetos, sizeof(long));
        }
        if (mdoc->stm_bufs && !mdoc->stm_bufs[stm_id]) {
            thp_vista vd_s = {NULL, 0};
            mdoc->stm_bufs[stm_id] = thp_extraer_flujo_objeto(doc, (int)stm_id, &mdoc->stm_lens[stm_id], &vd_s);
            mdoc->stm_firsts[stm_id] = vd_s.ptr ? thp_leer_entero_clave(doc, vd_s, "/First", 0) : 0;
        }
        uint8_t *sbuf = mdoc->stm_bufs ? mdoc->stm_bufs[stm_id] : NULL;
        size_t slen = mdoc->stm_lens ? mdoc->stm_lens[stm_id] : 0;
        long sfirst = mdoc->stm_firsts ? mdoc->stm_firsts[stm_id] : 0;
        if (sbuf && sfirst > 0 && (size_t)sfirst < slen) {
            const uint8_t *p = sbuf, *fin_h = p + sfirst;
            for (uint32_t k = 0; k <= e.idx_en_stm && p < fin_h; k++) {
                char *np = NULL;
                long id_k = strtol((const char *)p, &np, 10); p = (const uint8_t *)np;
                long off_k = strtol((const char *)p, &np, 10); p = (const uint8_t *)np;
                if (k == e.idx_en_stm && id_k == oid) {
                    size_t abs_off = (size_t)sfirst + (size_t)off_k;
                    if (abs_off < slen) {
                        size_t next_off = slen;
                        if (p < fin_h) {
                            (void)strtol((const char *)p, &np, 10);
                            long o2 = strtol((const char *)np, NULL, 10);
                            if (o2 > off_k && (size_t)sfirst + (size_t)o2 <= slen) next_off = (size_t)sfirst + (size_t)o2;
                        }
                        thp_vista r = {sbuf + abs_off, next_off - abs_off};
                        return r;
                    }
                }
            }
        }
        return vac;
    }
    if (e.clase == 1 && e.desp_o_stm < doc->bytes_archivo) {
        const uint8_t *p = doc->mapa + e.desp_o_stm;
        size_t lim = doc->bytes_archivo - (size_t)e.desp_o_stm;
        if (lim > 1048576u) lim = 1048576u;
        for (size_t k = 0; k + 6 <= lim; k++) {
            if (memcmp(p + k, "endobj", 6) == 0) {
                thp_vista r = {p, k};
                return r;
            }
        }
        thp_vista r = {p, lim};
        return r;
    }
    return vac;
}

static long parsear_entero_en_cursor(const uint8_t *p, const uint8_t *fin, const uint8_t **out_fin, int *es_ref_out) {
    p = avanzar_espacios_y_comentarios(p, fin);
    if (es_ref_out) *es_ref_out = 0;
    if (p >= fin) return 0;
    int sig = 1;
    if (*p == 0x2D) { sig = -1; p++; }
    else if (*p == 0x2B) { p++; }
    if (p >= fin || !isdigit(*p)) return 0;
    long v1 = 0;
    while (p < fin && isdigit(*p)) { v1 = v1 * 10L + (long)(*p - 0x30); p++; }
    if (out_fin) *out_fin = p;
    const uint8_t *q = avanzar_espacios_y_comentarios(p, fin);
    if (q < fin && isdigit(*q)) {
        while (q < fin && isdigit(*q)) q++;
        q = avanzar_espacios_y_comentarios(q, fin);
        if (q < fin && *q == 0x52) {
            if (es_ref_out) *es_ref_out = 1;
            if (out_fin) *out_fin = q + 1;
        }
    }
    return v1 * sig;
}

long thp_leer_entero_clave(const thp_documento *doc, thp_vista v, const char *clave, long def_v) {
    const uint8_t *p = thp_buscar_clave(v, clave);
    if (!p) return def_v;
    const uint8_t *fin = v.ptr + v.tam;
    int es_ref = 0;
    long val = parsear_entero_en_cursor(p, fin, NULL, &es_ref);
    if (es_ref && doc && val > 0 && val <= INT_MAX) {
        thp_vista vo = thp_resolver_objeto(doc, (int)val);
        if (!vo.ptr) return def_v;
        const uint8_t *q = vo.ptr, *qfin = vo.ptr + vo.tam;
        const uint8_t *p_obj = thp_buscar_clave(vo, "obj");
        if (p_obj) q = p_obj;
        int dummy_r = 0;
        return parsear_entero_en_cursor(q, qfin, NULL, &dummy_r);
    }
    return val;
}

int thp_leer_ref_clave(thp_vista v, const char *clave) {
    const uint8_t *p = thp_buscar_clave(v, clave);
    if (!p) return -1;
    const uint8_t *fin = v.ptr + v.tam;
    p = avanzar_espacios_y_comentarios(p, fin);
    if (p >= fin || !isdigit(*p)) return -1;
    int es_ref = 0;
    long val = parsear_entero_en_cursor(p, fin, NULL, &es_ref);
    return (es_ref && val > 0 && val <= INT_MAX) ? (int)val : -1;
}

int thp_leer_vector_reales(const thp_documento *doc, thp_vista v, const char *clave, double *out_arr, int max_n) {
    (void)doc;
    const uint8_t *p = thp_buscar_clave(v, clave);
    if (!p) return 0;
    const uint8_t *fin = v.ptr + v.tam;
    p = avanzar_espacios_y_comentarios(p, fin);
    if (p < fin && *p == 0x5B) p++;
    int cnt = 0;
    while (p < fin && cnt < max_n) {
        p = avanzar_espacios_y_comentarios(p, fin);
        if (p >= fin || *p == 0x5D || *p == 0x2F || *p == 0x3E) break;
        char *next_s = NULL;
        double d = strtod((const char *)p, &next_s);
        if ((const uint8_t *)next_s <= p) break;
        out_arr[cnt++] = d;
        p = (const uint8_t *)next_s;
    }
    return cnt;
}

static uint8_t *descomprimir_zlib_bloque(const uint8_t *src, size_t slen, size_t *out_len) {
    size_t cap = (slen < 524288u) ? (slen * 132u + 65536u) : ((slen > 80000000u) ? (slen * 7u + 65536u) : (slen * 4u + 65536u));
    uint8_t *dst = (uint8_t *)malloc(cap);
    if (!dst) return (NULL);
    z_stream flujo_z;
    memset(&flujo_z, 0, sizeof(flujo_z));
    if (inflateInit(&flujo_z) != Z_OK) { free(dst); return (NULL); }
    flujo_z.next_in = (Bytef *)(uintptr_t)src;
    flujo_z.avail_in = (uInt)slen;
    size_t tot = 0;
    for (;;) {
        if (tot >= cap) {
            size_t ntam = cap + (cap >> 1) + 65536u;
            void *bamp = realloc(dst, ntam);
            if (!bamp) { free(dst); (void)inflateEnd(&flujo_z); return (NULL); }
            dst = (uint8_t *)bamp;
            cap = ntam;
        }
        size_t chunk_out = (cap - tot > 268435456u) ? 268435456u : (cap - tot);
        flujo_z.avail_out = (uInt)chunk_out;
        flujo_z.next_out = dst + tot;
        int rc = inflate(&flujo_z, Z_NO_FLUSH);
        tot += chunk_out - (size_t)flujo_z.avail_out;
        if (tot >= 64000000u && tot > slen * 25u) { (void)inflateEnd(&flujo_z); free(dst); return (NULL); }
        if (rc == Z_STREAM_END) break;
        if (rc != Z_OK) { (void)inflateEnd(&flujo_z); free(dst); return (NULL); }
    }
    (void)inflateEnd(&flujo_z);
    dst[tot < cap ? tot : (cap - 1u)] = 0;
    *out_len = tot;
    return dst;
}

static uint8_t *decodificar_asciihex(const uint8_t *src, size_t slen, size_t *out_len) {
    uint8_t *dst = (uint8_t *)malloc(slen / 2u + 4u);
    if (!dst) return NULL;
    size_t o = 0; int hi = -1;
    for (size_t i = 0; i < slen; i++) {
        uint8_t c = src[i];
        if (c == 0x3Eu) break;
        int v = (c >= 0x30u && c <= 0x39u) ? (int)(c - 0x30u) : ((c >= 0x61u && c <= 0x66u) ? (int)(c - 0x61u + 10) : ((c >= 0x41u && c <= 0x46u) ? (int)(c - 0x41u + 10) : -1));
        if (v < 0) continue;
        if (hi < 0) hi = v;
        else { dst[o++] = (uint8_t)((hi << 4) | v); hi = -1; }
    }
    if (hi >= 0) dst[o++] = (uint8_t)(hi << 4);
    dst[o] = 0;
    if (out_len) *out_len = o;
    return dst;
}

static uint8_t *decodificar_ascii85(const uint8_t *src, size_t slen, size_t *out_len) {
    uint8_t *dst = (uint8_t *)malloc(slen + 16u);
    if (!dst) return NULL;
    size_t o = 0; uint32_t tup = 0; int cnt = 0;
    for (size_t i = 0; i < slen; i++) {
        uint8_t c = src[i];
        if (c == 0x7Eu) break;
        if (c <= 0x20u) continue;
        if (c == 0x7Au && cnt == 0) {
            dst[o++] = 0; dst[o++] = 0; dst[o++] = 0; dst[o++] = 0;
            continue;
        }
        if (c < 0x21u || c > 0x75u) continue;
        tup = tup * 85u + (uint32_t)(c - 0x21u);
        if (++cnt == 5) {
            dst[o++] = (uint8_t)(tup >> 24); dst[o++] = (uint8_t)(tup >> 16);
            dst[o++] = (uint8_t)(tup >> 8);  dst[o++] = (uint8_t)tup;
            tup = 0; cnt = 0;
        }
    }
    if (cnt > 1) {
        for (int k = cnt; k < 5; k++) tup = tup * 85u + 84u;
        for (int k = 0; k < cnt - 1; k++) dst[o++] = (uint8_t)(tup >> (24 - k * 8));
    }
    dst[o] = 0;
    if (out_len) *out_len = o;
    return dst;
}

static uint8_t *decodificar_rle(const uint8_t *src, size_t slen, size_t *out_len) {
    size_t cap = slen * 4u + 256u;
    uint8_t *dst = (uint8_t *)malloc(cap);
    if (!dst) return NULL;
    size_t i = 0, o = 0;
    while (i < slen) {
        uint8_t b = src[i++];
        if (b == 128u) break;
        size_t n = (b < 128u) ? ((size_t)b + 1u) : (257u - (size_t)b);
        if (o + n + 8u > cap) {
            cap = (cap + n) * 2u;
            uint8_t *nb = (uint8_t *)realloc(dst, cap);
            if (!nb) { free(dst); return NULL; }
            dst = nb;
        }
        if (b < 128u) {
            if (i + n > slen) n = slen - i;
            memcpy(dst + o, src + i, n);
            i += n; o += n;
        } else {
            if (i >= slen) break;
            memset(dst + o, src[i++], n);
            o += n;
        }
    }
    dst[o] = 0;
    if (out_len) *out_len = o;
    return dst;
}

static uint8_t *decodificar_lzw(const uint8_t *src, size_t slen, size_t *out_len) {
    size_t cap = slen * 6u + 1024u;
    uint8_t *dst = (uint8_t *)malloc(cap);
    if (!dst) return NULL;
    uint16_t pref[4096]; uint8_t suf[4096]; uint16_t tlen[4096];
    for (int i = 0; i < 256; i++) { pref[i] = 0xFFFFu; suf[i] = (uint8_t)i; tlen[i] = 1; }
    int next_code = 258, width = 9, prev_code = -1;
    uint32_t bitbuf = 0; int bitcnt = 0; size_t pos = 0, o = 0;
    uint8_t stack[4096];
    while (pos < slen || bitcnt >= width) {
        while (bitcnt < width && pos < slen) {
            bitbuf = (bitbuf << 8) | src[pos++];
            bitcnt += 8;
        }
        if (bitcnt < width) break;
        bitcnt -= width;
        int code = (int)((bitbuf >> bitcnt) & ((1u << width) - 1u));
        if (code == 256) {
            next_code = 258; width = 9; prev_code = -1;
            continue;
        }
        if (code == 257) break;
        int cur = code, sp = 0;
        if (code >= next_code) {
            if (prev_code < 0) break;
            int tmp = prev_code;
            while (tmp >= 256 && tmp < 4096) tmp = pref[tmp];
            stack[sp++] = (uint8_t)tmp;
            cur = prev_code;
        }
        while (cur >= 256 && cur < 4096 && sp < 4095) {
            stack[sp++] = suf[cur];
            cur = pref[cur];
        }
        stack[sp++] = (uint8_t)cur;
        uint8_t first_char = stack[sp - 1];
        if (o + (size_t)sp + 8u > cap) {
            cap = (cap + (size_t)sp) * 2u;
            uint8_t *nb = (uint8_t *)realloc(dst, cap);
            if (!nb) { free(dst); return NULL; }
            dst = nb;
        }
        while (sp > 0) dst[o++] = stack[--sp];
        if (prev_code >= 0 && next_code < 4096) {
            pref[next_code] = (uint16_t)prev_code;
            suf[next_code] = first_char;
            tlen[next_code] = (uint16_t)(tlen[prev_code] + 1u);
            next_code++;
            if (next_code == (1 << width) - 1 && width < 12) width++;
        }
        prev_code = code;
    }
    dst[o] = 0;
    if (out_len) *out_len = o;
    return dst;
}


static void thp_md5_compute(const uint8_t *msg, size_t len, uint8_t out[16]) {
    static const uint8_t s[64] = {
        7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22, 5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,
        4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23, 6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21
    };
    static const uint32_t K[64] = {
        0xd76aa478,0xe8c7b756,0x242070db,0xc1bdceee,0xf57c0faf,0x4787c62a,0xa8304613,0xfd469501,
        0x698098d8,0x8b44f7af,0xffff5bb1,0x895cd7be,0x6b901122,0xfd987193,0xa679438e,0x49b40821,
        0xf61e2562,0xc040b340,0x265e5a51,0xe9b6c7aa,0xd62f105d,0x02441453,0xd8a1e681,0xe7d3fbc8,
        0x21e1cde6,0xc33707d6,0xf4d50d87,0x455a14ed,0xa9e3e905,0xfcefa3f8,0x676f02d9,0x8d2a4c8a,
        0xfffa3942,0x8771f681,0x6d9d6122,0xfde5380c,0xa4beea44,0x4bdecfa9,0xf6bb4b60,0xbebfbc70,
        0x289b7ec6,0xeaa127fa,0xd4ef3085,0x04881d05,0xd9d4d039,0xe6db99e5,0x1fa27cf8,0xc4ac5665,
        0xf4292244,0x432aff97,0xab9423a7,0xfc93a039,0x655b59c3,0x8f0ccc92,0xffeff47d,0x85845dd1,
        0x6fa87e4f,0xfe2ce6e0,0xa3014314,0x4e0811a1,0xf7537e82,0xbd3af235,0x2ad7d2bb,0xeb86d391
    };
    uint8_t buf[256]; memset(buf, 0, sizeof(buf));
    if (len > 180) return;
    memcpy(buf, msg, len); buf[len] = 0x80u;
    size_t nblk = ((len + 8u) / 64u) + 1u;
    uint64_t bit_len = (uint64_t)len * 8ULL;
    memcpy(buf + nblk * 64u - 8u, &bit_len, 8);
    uint32_t a0 = 0x67452301u, b0 = 0xefcdab89u, c0 = 0x98badcfeu, d0 = 0x10325476u;
    for (size_t b = 0; b < nblk; b++) {
        uint32_t M[16]; memcpy(M, buf + b * 64u, 64);
        uint32_t A = a0, B = b0, C = c0, D = d0;
        for (uint32_t i = 0; i < 64; i++) {
            uint32_t F, g;
            if (i < 16) { F = (B & C) | ((~B) & D); g = i; }
            else if (i < 32) { F = (D & B) | ((~D) & C); g = (5 * i + 1) & 15; }
            else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) & 15; }
            else { F = C ^ (B | (~D)); g = (7 * i) & 15; }
            F = F + A + K[i] + M[g]; A = D; D = C; C = B;
            B = B + ((F << s[i]) | (F >> (32 - s[i])));
        }
        a0 += A; b0 += B; c0 += C; d0 += D;
    }
    memcpy(out + 0, &a0, 4); memcpy(out + 4, &b0, 4); memcpy(out + 8, &c0, 4); memcpy(out + 12, &d0, 4);
}

static void thp_rc4_crypt(const uint8_t *key, size_t klen, uint8_t *data, size_t dlen) {
    uint8_t S[256];
    for (int i = 0; i < 256; i++) S[i] = (uint8_t)i;
    int j = 0;
    for (int i = 0; i < 256; i++) {
        j = (j + S[i] + key[i % klen]) & 0xFF;
        uint8_t t = S[i]; S[i] = S[j]; S[j] = t;
    }
    int i = 0; j = 0;
    for (size_t k = 0; k < dlen; k++) {
        i = (i + 1) & 0xFF; j = (j + S[i]) & 0xFF;
        uint8_t t = S[i]; S[i] = S[j]; S[j] = t;
        data[k] ^= S[(S[i] + S[j]) & 0xFF];
    }
}

static inline uint8_t gf_mul(uint8_t a, uint8_t b) {
    uint8_t p = 0;
    for (int i = 0; i < 8; i++) {
        if (b & 1) p ^= a;
        uint8_t hi = a & 0x80u; a <<= 1;
        if (hi) a ^= 0x1Bu;
        b >>= 1;
    }
    return p;
}

static void thp_aes128_cbc_decrypt(const uint8_t key[16], const uint8_t *in_b, size_t in_len, uint8_t *out_b, size_t *out_len) {
    *out_len = 0;
    if (in_len < 32 || (in_len & 15) != 0) return;
    uint8_t sbox[256], isbox[256];
    uint8_t p = 1, q = 1;
    do {
        p = p ^ (p << 1) ^ ((p & 0x80u) ? 0x1Bu : 0u);
        q ^= q << 1; q ^= q << 2; q ^= q << 4; q ^= (q & 0x80u) ? 0x09u : 0u;
        uint8_t x = q ^ ((q << 1) | (q >> 7)) ^ ((q << 2) | (q >> 6)) ^ ((q << 3) | (q >> 5)) ^ ((q << 4) | (q >> 4)) ^ 0x63u;
        sbox[p] = x; isbox[x] = p;
    } while (p != 1);
    sbox[0] = 0x63u; isbox[0x63u] = 0u;

    uint8_t rk[176]; memcpy(rk, key, 16);
    uint8_t rcon = 1;
    for (int i = 16; i < 176; i += 4) {
        uint8_t t[4] = {rk[i-4], rk[i-3], rk[i-2], rk[i-1]};
        if ((i & 15) == 0) {
            uint8_t u = t[0]; t[0] = sbox[t[1]] ^ rcon; t[1] = sbox[t[2]]; t[2] = sbox[t[3]]; t[3] = sbox[u];
            rcon = gf_mul(rcon, 2);
        }
        for (int k = 0; k < 4; k++) rk[i + k] = rk[i - 16 + k] ^ t[k];
    }

    size_t pay_len = in_len - 16;
    for (size_t blk = 0; blk < pay_len; blk += 16) {
        uint8_t st[16], tmp[16];
        memcpy(st, in_b + 16 + blk, 16);
        for (int k = 0; k < 16; k++) st[k] ^= rk[160 + k];
        for (int r = 9; r >= 1; r--) {
            tmp[ 0]=st[ 0]; tmp[ 1]=st[13]; tmp[ 2]=st[10]; tmp[ 3]=st[ 7];
            tmp[ 4]=st[ 4]; tmp[ 5]=st[ 1]; tmp[ 6]=st[14]; tmp[ 7]=st[11];
            tmp[ 8]=st[ 8]; tmp[ 9]=st[ 5]; tmp[10]=st[ 2]; tmp[11]=st[15];
            tmp[12]=st[12]; tmp[13]=st[ 9]; tmp[14]=st[ 6]; tmp[15]=st[ 3];
            for (int k = 0; k < 16; k++) st[k] = isbox[tmp[k]] ^ rk[r * 16 + k];
            for (int c = 0; c < 4; c++) {
                uint8_t a0 = st[c*4+0], a1 = st[c*4+1], a2 = st[c*4+2], a3 = st[c*4+3];
                st[c*4+0] = gf_mul(a0,14) ^ gf_mul(a1,11) ^ gf_mul(a2,13) ^ gf_mul(a3, 9);
                st[c*4+1] = gf_mul(a0, 9) ^ gf_mul(a1,14) ^ gf_mul(a2,11) ^ gf_mul(a3,13);
                st[c*4+2] = gf_mul(a0,13) ^ gf_mul(a1, 9) ^ gf_mul(a2,14) ^ gf_mul(a3,11);
                st[c*4+3] = gf_mul(a0,11) ^ gf_mul(a1,13) ^ gf_mul(a2, 9) ^ gf_mul(a3,14);
            }
        }
        tmp[ 0]=st[ 0]; tmp[ 1]=st[13]; tmp[ 2]=st[10]; tmp[ 3]=st[ 7];
        tmp[ 4]=st[ 4]; tmp[ 5]=st[ 1]; tmp[ 6]=st[14]; tmp[ 7]=st[11];
        tmp[ 8]=st[ 8]; tmp[ 9]=st[ 5]; tmp[10]=st[ 2]; tmp[11]=st[15];
        tmp[12]=st[12]; tmp[13]=st[ 9]; tmp[14]=st[ 6]; tmp[15]=st[ 3];
        for (int k = 0; k < 16; k++) out_b[blk + k] = isbox[tmp[k]] ^ rk[k] ^ in_b[blk + k];
    }
    uint8_t pad = out_b[pay_len - 1];
    *out_len = (pad > 0 && pad <= 16 && pay_len >= pad) ? (pay_len - pad) : pay_len;
}

static size_t parse_hex_str_bytes(const uint8_t *p, const uint8_t *fin, uint8_t *out, size_t max_o) {
    while (p < fin && *p != 0x3Cu) p++;
    if (p >= fin) return 0;
    p++;
    size_t o = 0; int hi = -1;
    for (; p < fin && *p != 0x3Eu && o < max_o; p++) {
        uint8_t c = *p;
        int v = (c >= 0x30u && c <= 0x39u) ? (int)(c - 0x30u) : ((c >= 0x61u && c <= 0x66u) ? (int)(c - 0x61u + 10u) : ((c >= 0x41u && c <= 0x46u) ? (int)(c - 0x41u + 10u) : -1));
        if (v < 0) continue;
        if (hi < 0) hi = v; else { out[o++] = (uint8_t)((hi << 4) | v); hi = -1; }
    }
    return o;
}

size_t thp_descifrar_objeto(const thp_documento *doc, int oid, uint8_t *buf, size_t len) {
    if (!doc || !doc->enc_activo || oid <= 0 || oid == doc->id_encrypt || len == 0) return len;
    uint8_t msg[25];
    memcpy(msg, doc->enc_clave, 16);
    msg[16] = (uint8_t)(oid & 0xFF); msg[17] = (uint8_t)((oid >> 8) & 0xFF); msg[18] = (uint8_t)((oid >> 16) & 0xFF);
    msg[19] = 0; msg[20] = 0;
    size_t mlen = 21;
    if (doc->enc_es_aes) { memcpy(msg + 21, "sAlT", 4); mlen = 25; }
    uint8_t obj_k[16];
    thp_md5_compute(msg, mlen, obj_k);
    if (doc->enc_es_aes) {
        size_t dec_l = 0;
        thp_aes128_cbc_decrypt(obj_k, buf, len, buf, &dec_l);
        buf[dec_l] = 0;
        return dec_l;
    }
    thp_rc4_crypt(obj_k, 16, buf, len);
    buf[len] = 0;
    return len;
}

uint8_t *thp_extraer_flujo_objeto(const thp_documento *doc, int oid, size_t *tam_out, thp_vista *dicc_out) {
    if (tam_out) *tam_out = 0;
    thp_vista vo = thp_resolver_objeto(doc, oid);
    if (!vo.ptr) return NULL;
    const uint8_t *pstm = NULL;
    for (size_t k = 0; k + 6u <= vo.tam; k++) {
        if (memcmp(vo.ptr + k, "stream", 6) == 0 && (k == 0 || vo.ptr[k - 1] != 0x64u)) {
            pstm = vo.ptr + k + 6u;
            break;
        }
    }
    if (!pstm) return NULL;
    thp_vista vdic = {vo.ptr, (size_t)(pstm - 6u - vo.ptr)};
    if (dicc_out) *dicc_out = vdic;
    if (*pstm == 0x0D) pstm++;
    if (*pstm == 0x0A) pstm++;
    long slen = thp_leer_entero_clave(doc, vdic, "/Length", 0);
    const uint8_t *fin_vo = doc->mapa + doc->bytes_archivo;
    size_t rem_vo = (size_t)(fin_vo - pstm);
    size_t scan_lim = (rem_vo < 131072u) ? rem_vo : 131072u;
    if (slen <= 0 && scan_lim > 9u) {
        for (size_t k = 0; k + 9u <= scan_lim; k++) {
            if (memcmp(pstm + k, "endstream", 9) == 0) {
                slen = (long)k;
                if (slen > 0 && pstm[slen - 1] == 0x0A) slen--;
                if (slen > 0 && pstm[slen - 1] == 0x0D) slen--;
                break;
            }
        }
    }
    if (slen <= 0 || pstm + slen > fin_vo) {
        const uint8_t *pend = buscar_patron_reverso(pstm, (size_t)(fin_vo - pstm), "endstream");
        if (!pend) return NULL;
        slen = (long)(pend - pstm);
        while (slen > 0 && (pstm[slen - 1] == 0x0A || pstm[slen - 1] == 0x0D)) slen--;
    }
    if (thp_buscar_clave(vdic, "/FlateDecode")) {
        size_t fl_len = 0;
        uint8_t *raw = descomprimir_zlib_bloque(pstm, (size_t)slen, &fl_len);
        const uint8_t *pdp = thp_buscar_clave(vdic, "/DecodeParms");
        thp_vista vdp = pdp ? (thp_vista){pdp, (size_t)(vdic.ptr + vdic.tam - pdp)} : vdic;
        if (raw && (thp_buscar_clave(vdp, "/Predictor") || thp_buscar_clave(vdic, "/Predictor"))) {
            long pred = thp_leer_entero_clave(doc, vdp, "/Predictor", 12);
            long cols = thp_leer_entero_clave(doc, vdp, "/Columns", 8);
            long clrs = thp_leer_entero_clave(doc, vdp, "/Colors", 3);
            int bpp = (int)(clrs > 0 ? clrs : 1);
            int row_b = (int)(cols * clrs);
            if (pred >= 10 && row_b > 0 && fl_len >= (size_t)(row_b + 1)) {
                size_t nf = fl_len / (size_t)(row_b + 1);
                for (size_t r = 0; r < nf; r++) {
                    uint8_t *fsrc = raw + r * (size_t)(row_b + 1);
                    uint8_t tag = fsrc[0];
                    uint8_t *fdst = raw + r * (size_t)row_b;
                    const uint8_t *prv = (r > 0) ? (raw + (r - 1u) * (size_t)row_b) : NULL;
                    memmove(fdst, fsrc + 1, (size_t)row_b);
                    if (tag == 1) {
                        for (int i = bpp; i < row_b; i++) fdst[i] = (uint8_t)(fdst[i] + fdst[i - bpp]);
                    } else if (tag == 2 && prv) {
                        for (int i = 0; i < row_b; i++) fdst[i] = (uint8_t)(fdst[i] + prv[i]);
                    }
                }
                fl_len = nf * (size_t)row_b;
            }
        }
        if (tam_out) *tam_out = fl_len;
        return raw;
    }
    if (thp_buscar_clave(vdic, "/ASCIIHexDecode")) return decodificar_asciihex(pstm, (size_t)slen, tam_out);
    if (thp_buscar_clave(vdic, "/ASCII85Decode"))  return decodificar_ascii85(pstm, (size_t)slen, tam_out);
    if (thp_buscar_clave(vdic, "/RunLengthDecode")) return decodificar_rle(pstm, (size_t)slen, tam_out);
    if (thp_buscar_clave(vdic, "/LZWDecode"))      return decodificar_lzw(pstm, (size_t)slen, tam_out);
    uint8_t *copia = (uint8_t *)malloc((size_t)slen + 16u);
    if (!copia) return NULL;
    memcpy(copia, pstm, (size_t)slen);
    size_t dlen = thp_descifrar_objeto(doc, oid, copia, (size_t)slen);
    copia[dlen] = 0;
    if (tam_out) *tam_out = dlen;
    return copia;
}

static void aplicar_predictor_png_up(uint8_t *buf, size_t btot, int cols) {
    int st = cols + 1;
    if (st <= 1 || btot < (size_t)st) return;
    size_t nf = btot / (size_t)st;
    for (size_t r = 0; r < nf; r++) {
        uint8_t *fsrc = buf + r * (size_t)st;
        uint8_t flt = fsrc[0];
        uint8_t *fdst = buf + r * (size_t)cols;
        if (flt == 2 && r > 0) {
            const uint8_t *prv = buf + (r - 1u) * (size_t)cols;
            for (int c = 0; c < cols; c++) fdst[c] = (uint8_t)(fsrc[c + 1] + prv[c]);
        } else {
            memmove(fdst, fsrc + 1, (size_t)cols);
        }
    }
}
static int parsear_xref_documento(thp_documento *doc) {
    const uint8_t *psx = buscar_patron_reverso(doc->mapa, doc->bytes_archivo, "startxref");
    if (!psx) return -1;
    psx += 9;
    psx = avanzar_espacios_y_comentarios(psx, doc->mapa + doc->bytes_archivo);
    uint64_t off_x = strtoull((const char *)psx, NULL, 10);
    if (off_x >= doc->bytes_archivo) return -1;
    const uint8_t *px = avanzar_espacios_y_comentarios(doc->mapa + off_x, doc->mapa + doc->bytes_archivo);
    if (px + 4 <= doc->mapa + doc->bytes_archivo && memcmp(px, "xref", 4) == 0) {
        px += 4;
        const uint8_t *ptr = buscar_patron_reverso(px, (size_t)(doc->mapa + doc->bytes_archivo - px), "trailer");
        if (!ptr) return -1;
        thp_vista vtr = {ptr, (size_t)(doc->mapa + doc->bytes_archivo - ptr)};
        long sz = thp_leer_entero_clave(doc, vtr, "/Size", 0);
        if (sz <= 0 || sz > 5000000L) return -1;
        doc->max_objetos = (uint32_t)sz;
        doc->tabla_xref = (thp_entrada_xref *)calloc(doc->max_objetos, sizeof(thp_entrada_xref));
        if (!doc->tabla_xref) return -1;
        const uint8_t *cur = px;
        while (cur < ptr) {
            cur = avanzar_espacios_y_comentarios(cur, ptr);
            if (cur >= ptr || !isdigit(*cur)) break;
            char *np = NULL;
            long ini = strtol((const char *)cur, &np, 10); cur = (const uint8_t *)np;
            long cnt = strtol((const char *)cur, &np, 10); cur = (const uint8_t *)np;
            while (cur < ptr && (*cur == 0x20 || *cur == 0x0D || *cur == 0x0A)) cur++;
            for (long i = 0; i < cnt && cur + 18 <= ptr; i++) {
                uint64_t off = strtoull((const char *)cur, NULL, 10);
                long oid = ini + i;
                if (oid >= 0 && (uint32_t)oid < doc->max_objetos && cur[17] == 0x6E) {
                    doc->tabla_xref[oid].desp_o_stm = off;
                    doc->tabla_xref[oid].clase = 1;
                }
                cur += 20;
            }
        }
        doc->id_raiz_catalogo = thp_leer_ref_clave(vtr, "/Root");
        doc->id_encrypt = thp_leer_ref_clave(vtr, "/Encrypt");
        if (doc->id_encrypt > 0) {
            thp_vista venc = thp_resolver_objeto(doc, doc->id_encrypt);
            const uint8_t *pid = thp_buscar_clave(vtr, "/ID");
            const uint8_t *po = venc.ptr ? thp_buscar_clave(venc, "/O") : NULL;
            if (venc.ptr && pid && po) {
                static const uint8_t pad32[32] = {
                    0x28,0xBF,0x4E,0x5E,0x4E,0x75,0x8A,0x41,0x64,0x00,0x4E,0x56,0xFF,0xFA,0x01,0x08,
                    0x2E,0x2E,0x00,0xB6,0xD0,0x68,0x3E,0x80,0x2F,0x0C,0xA9,0xFE,0x64,0x53,0x69,0x7A
                };
                uint8_t o_val[32] = {0}, id0[16] = {0}, m_in[84];
                if (parse_hex_str_bytes(po, venc.ptr + venc.tam, o_val, 32) == 32 &&
                    parse_hex_str_bytes(pid, vtr.ptr + vtr.tam, id0, 16) == 16) {
                    int32_t p_val = (int32_t)thp_leer_entero_clave(doc, venc, "/P", -4);
                    memcpy(m_in, pad32, 32); memcpy(m_in + 32, o_val, 32);
                    memcpy(m_in + 64, &p_val, 4); memcpy(m_in + 68, id0, 16);
                    thp_md5_compute(m_in, 84, doc->enc_clave);
                    for (int i = 0; i < 50; i++) thp_md5_compute(doc->enc_clave, 16, doc->enc_clave);
                    doc->enc_es_aes = (thp_buscar_clave(venc, "/AESV2") != NULL);
                    doc->enc_activo = 1;
                }
            }
        }
        return (doc->id_raiz_catalogo > 0) ? 0 : -1;
    }
    thp_vista vs = {px, (size_t)(doc->mapa + doc->bytes_archivo - px)};
    if (vs.tam > 65536u) vs.tam = 65536u;
    long sz = thp_leer_entero_clave(doc, vs, "/Size", 0);
    if (sz <= 0 || sz > 5000000L) return -1;
    doc->max_objetos = (uint32_t)sz;
    doc->tabla_xref = (thp_entrada_xref *)calloc(doc->max_objetos, sizeof(thp_entrada_xref));
    if (!doc->tabla_xref) return -1;
    doc->id_raiz_catalogo = thp_leer_ref_clave(vs, "/Root");
    double w_arr[4] = {1, 4, 1, 0};
    (void)thp_leer_vector_reales(doc, vs, "/W", w_arr, 3);
    int w0 = (int)w_arr[0], w1 = (int)w_arr[1], w2 = (int)w_arr[2], wt = w0 + w1 + w2;
    if (wt <= 0 || wt > 16) return -1;
    long pred = thp_leer_entero_clave(doc, vs, "/Predictor", 1), cols = thp_leer_entero_clave(doc, vs, "/Columns", wt);
    long slen = thp_leer_entero_clave(doc, vs, "/Length", 0);
    const uint8_t *pdat = thp_buscar_clave(vs, "stream");
    if (!pdat || slen <= 0) return -1;
    if (*pdat == 0x0D) pdat++;
    if (*pdat == 0x0A) pdat++;
    size_t rlen = 0;
    uint8_t *raw = descomprimir_zlib_bloque(pdat, (size_t)slen, &rlen);
    if (!raw) return -1;
    if (pred >= 10) { aplicar_predictor_png_up(raw, rlen, (int)cols); rlen = (rlen / (size_t)(cols + 1)) * (size_t)cols; }
    size_t nf = rlen / (size_t)wt;
    for (size_t i = 0; i < nf && i < doc->max_objetos; i++) {
        const uint8_t *r = raw + i * (size_t)wt;
        uint64_t f0 = (w0 == 0) ? 1u : 0u; for (int k = 0; k < w0; k++) f0 = (f0 << 8) | r[k];
        uint64_t f1 = 0; for (int k = 0; k < w1; k++) f1 = (f1 << 8) | r[w0 + k];
        uint64_t f2 = 0; for (int k = 0; k < w2; k++) f2 = (f2 << 8) | r[w0 + w1 + k];
        doc->tabla_xref[i].clase = (uint8_t)f0; doc->tabla_xref[i].desp_o_stm = f1; doc->tabla_xref[i].idx_en_stm = (uint32_t)f2;
    }
    free(raw);
    return (doc->id_raiz_catalogo > 0) ? 0 : -1;
}
static thp_vista localizar_dicc_pagina_heredada(const thp_documento *doc, int idx0, double box_out[4], int *rot_out, int *res_id_out) {
    thp_vista vac = {NULL, 0};
    box_out[0] = doc->caja_global[0]; box_out[1] = doc->caja_global[1];
    box_out[2] = doc->caja_global[2]; box_out[3] = doc->caja_global[3];
    *rot_out = doc->rotacion_global;
    *res_id_out = -1;
    if (doc->total_paginas <= 16) {
        int vistos = 0;
        for (uint32_t oid = 1; oid < doc->max_objetos && oid < 256; oid++) {
            thp_vista vo = thp_resolver_objeto(doc, (int)oid);
            if (vo.ptr && thp_buscar_clave(vo, "/Page") && !thp_buscar_clave(vo, "/Pages")) {
                if (vistos == idx0) {
                    (void)thp_leer_vector_reales(doc, vo, "/MediaBox", box_out, 4);
                    (void)thp_leer_vector_reales(doc, vo, "/CropBox", box_out, 4);
                    int r_id_p = thp_leer_ref_clave(vo, "/Resources");
                    if (r_id_p > 0) *res_id_out = r_id_p;
                    return vo;
                }
                vistos++;
            }
        }
    }
    int cur_node = doc->id_raiz_paginas;
    int rem_idx = idx0, es_deg = 0;
    for (int paso = 0; paso <= idx0 + 4 && cur_node > 0; paso++) {
        thp_vista vn = thp_resolver_objeto(doc, cur_node);
        if (!vn.ptr) break;
        (void)thp_leer_vector_reales(doc, vn, "/MediaBox", box_out, 4);
        (void)thp_leer_vector_reales(doc, vn, "/CropBox", box_out, 4);
        long r_v = thp_leer_entero_clave(doc, vn, "/Rotate", -999);
        if (r_v != -999) *rot_out = (int)r_v;
        int r_id = thp_leer_ref_clave(vn, "/Resources");
        if (r_id > 0) *res_id_out = r_id;
        if (thp_buscar_clave(vn, "/Page") && !thp_buscar_clave(vn, "/Pages")) return vn;
        const uint8_t *pk = thp_buscar_clave(vn, "/Kids");
        if (!pk) break;
        const uint8_t *fin = vn.ptr + vn.tam;
        while (pk < fin && *pk != 0x5B) pk++;
        if (pk >= fin) break;
        pk++;
        int kids[64], n_k = 0;
        const uint8_t *p_scan = pk;
        while (p_scan < fin && n_k < 64) {
            p_scan = avanzar_espacios_y_comentarios(p_scan, fin);
            if (p_scan >= fin || *p_scan == 0x5D) break;
            const uint8_t *sig = NULL; int es_r = 0;
            long ko = parsear_entero_en_cursor(p_scan, fin, &sig, &es_r);
            if (!sig || sig == p_scan) break;
            p_scan = sig;
            if (es_r && ko > 0) kids[n_k++] = (int)ko;
        }
        if (n_k == 0) break;
        if (paso == 0 && n_k == 2) {
            thp_vista vk0_chk = thp_resolver_objeto(doc, kids[0]);
            es_deg = (vk0_chk.ptr && !thp_buscar_clave(vk0_chk, "/Pages")) ? 1 : 0;
        }
        if (n_k == 2 && es_deg) {
            if (rem_idx == 0) {
                thp_vista vp = thp_resolver_objeto(doc, kids[0]);
                if (vp.ptr) {
                    (void)thp_leer_vector_reales(doc, vp, "/MediaBox", box_out, 4);
                    long rv2 = thp_leer_entero_clave(doc, vp, "/Rotate", -999);
                    if (rv2 != -999) *rot_out = (int)rv2;
                    int rid2 = thp_leer_ref_clave(vp, "/Resources");
                    if (rid2 > 0) *res_id_out = rid2;
                }
                return vp;
            }
            rem_idx--;
            cur_node = kids[1];
        } else {
            int next_n = -1;
            for (int i = 0; i < n_k; i++) {
                thp_vista vk = thp_resolver_objeto(doc, kids[i]);
                if (!vk.ptr) continue;
                if (thp_buscar_clave(vk, "/Pages")) {
                    long cnt = thp_leer_entero_clave(doc, vk, "/Count", 1);
                    if (rem_idx < (int)cnt) { next_n = kids[i]; break; }
                    rem_idx -= (int)cnt;
                } else {
                    if (rem_idx == 0) {
                        (void)thp_leer_vector_reales(doc, vk, "/MediaBox", box_out, 4);
                        long rv2 = thp_leer_entero_clave(doc, vk, "/Rotate", -999);
                        if (rv2 != -999) *rot_out = (int)rv2;
                        int rid2 = thp_leer_ref_clave(vk, "/Resources");
                        if (rid2 > 0) *res_id_out = rid2;
                        return vk;
                    }
                    rem_idx--;
                }
            }
            cur_node = next_n;
        }
    }
    return vac;
}



thp_documento *thp_doc_abrir(const char *ruta_fichero, char *detalle_err, size_t max_err) {
    int fd = open(ruta_fichero, O_RDONLY);
    if (0 > fd) {
        if (detalle_err && max_err) snprintf(detalle_err, max_err, "fallo open %s", ruta_fichero);
        return NULL;
    }
    struct stat info_arch = {0};
    if (fstat(fd, &info_arch) != 0 || info_arch.st_size < 16) { close(fd); return NULL; }
    const uint8_t *mp = (const uint8_t *)mmap(NULL, (size_t)info_arch.st_size, PROT_READ, MAP_PRIVATE, fd, 0);
    if (mp == MAP_FAILED) { close(fd); return NULL; }
    thp_documento *doc = (thp_documento *)calloc(1, sizeof(thp_documento));
    if (!doc) { munmap((void *)mp, (size_t)info_arch.st_size); close(fd); return NULL; }
    doc->fd = fd; doc->mapa = mp; doc->bytes_archivo = (size_t)info_arch.st_size;
    const double ancho_carta = 612.0, alto_carta = 792.0;
    doc->user_unit_global = 1.0; doc->caja_global[2] = ancho_carta; doc->caja_global[3] = alto_carta;
    if (parsear_xref_documento(doc) != 0) { thp_doc_cerrar(doc); return NULL; }
    thp_vista vc = thp_resolver_objeto(doc, doc->id_raiz_catalogo);
    doc->id_raiz_paginas = thp_leer_ref_clave(vc, "/Pages");
    if (doc->id_raiz_paginas > 0) {
        thp_vista vp = thp_resolver_objeto(doc, doc->id_raiz_paginas);
        long cnt = thp_leer_entero_clave(doc, vp, "/Count", 1);
        doc->total_paginas = (cnt > 0) ? (int)cnt : 1;
        (void)thp_leer_vector_reales(doc, vp, "/MediaBox", doc->caja_global, 4);
    } else { doc->total_paginas = 1; }
    return doc;
}

void thp_doc_cerrar(thp_documento *doc) {
    if (NULL == doc) return;
    if (doc->stm_bufs) {
        for (uint32_t i = 0; i < doc->max_objetos; i++) free(doc->stm_bufs[i]);
        free(doc->stm_bufs); free(doc->stm_lens); free(doc->stm_firsts);
    }
    free(doc->tabla_xref);
    if (doc->mapa && doc->mapa != MAP_FAILED) munmap((void *)doc->mapa, doc->bytes_archivo);
    if (doc->fd >= 0) close(doc->fd);
    free(doc);
}

void thp_obtener_caja_rot_actual(const thp_documento *doc, double *pw, double *ph, int *rot) { *pw = fabs(doc->caja_pag_actual[2] - doc->caja_pag_actual[0]); *ph = fabs(doc->caja_pag_actual[3] - doc->caja_pag_actual[1]); *rot = ((doc->rot_pag_actual % 360) + 360) % 360; }
int thp_doc_num_paginas(const thp_documento *doc) { return doc ? doc->total_paginas : 0; }

int thp_doc_medir_pagina(thp_documento *doc, int idx0, thp_marco_pagina *mout) {
    const int lim_p = doc ? doc->total_paginas : 0;
    if (idx0 < 0 || idx0 >= lim_p || NULL == mout) return -1;
    double b[4] = {doc->caja_global[0], doc->caja_global[1], doc->caja_global[2], doc->caja_global[3]};
    double uu = doc->user_unit_global;
    int rot_h = 0, res_h = -1;
    thp_vista vo = localizar_dicc_pagina_heredada(doc, idx0, b, &rot_h, &res_h);
    if (vo.ptr) {
        doc->rot_pag_actual = rot_h; for (int k = 0; k < 4; k++) doc->caja_pag_actual[k] = b[k];
        long uv = thp_leer_entero_clave(doc, vo, "/UserUnit", 0);
        if (uv > 0) uu = (double)uv;
    }
    double rw_p = fabs(b[2] - b[0]) * uu, rh_p = fabs(b[3] - b[1]) * uu;
    int r_mod = ((rot_h % 360) + 360) % 360;
    mout->ancho_pt = (r_mod == 90 || r_mod == 270) ? rh_p : rw_p;
    mout->alto_pt = (r_mod == 90 || r_mod == 270) ? rw_p : rh_p;
    mout->unidad_usuario = uu; mout->rotacion_grados = rot_h; return 0;
}

typedef struct thp_job_stm {
    const thp_documento *doc;
    int oid;
    uint8_t *datos;
    size_t tam;
} thp_job_stm;

static void *hilo_extraer_stm(void *arg) {
    thp_job_stm *j = (thp_job_stm *)arg;
    j->datos = thp_extraer_flujo_objeto(j->doc, j->oid, &j->tam, NULL);
    return (NULL) ;
}

uint8_t *thp_leer_contenidos_pagina(const thp_documento *doc, thp_vista vpag, size_t *tam_total_out) {
    (void)hilo_extraer_stm; *tam_total_out = 0;
    const uint8_t *p_stm_chk = thp_buscar_clave(vpag, "stream");
    thp_vista vpag_hdr = p_stm_chk ? (thp_vista){vpag.ptr, (size_t)(p_stm_chk - vpag.ptr)} : vpag;
    const uint8_t *pc = thp_buscar_clave(vpag_hdr, "/Contents");
    if (!pc) {
        if (p_stm_chk && thp_buscar_clave(vpag_hdr, "/Form")) {
            const uint8_t *q_oid = vpag.ptr;
            while (q_oid > doc->mapa && *(q_oid - 1) != 0x0A && *(q_oid - 1) != 0x0D) q_oid--;
            if (q_oid > doc->mapa && (q_oid - doc->mapa) >= 16) {
                for (const uint8_t *s_o = q_oid; s_o >= doc->mapa && s_o >= q_oid - 24; s_o--) {
                    if (isdigit(*s_o) && (s_o == doc->mapa || *(s_o - 1) == 0x0A || *(s_o - 1) == 0x0D)) {
                        int oid_fm = (int)strtol((const char *)s_o, NULL, 10);
                        if (oid_fm > 0) return thp_extraer_flujo_objeto(doc, oid_fm, tam_total_out, NULL);
                    }
                }
            }
        }
        return (NULL);
    }
    const uint8_t *fin = vpag.ptr + vpag.tam;
    pc = avanzar_espacios_y_comentarios(pc, fin);
    if (pc >= fin) return (NULL);
    if (*pc != 0x5B) {
        int es_r = 0;
        long oid = parsear_entero_en_cursor(pc, fin, NULL, &es_r);
        if (!es_r || oid <= 0) return (NULL);
        thp_vista vo = thp_resolver_objeto(doc, (int)oid);
        if (!vo.ptr) return (NULL);
        if (thp_buscar_clave(vo, "stream")) {
            return thp_extraer_flujo_objeto(doc, (int)oid, tam_total_out, NULL);
        }
        const uint8_t *pa = (const uint8_t *)memchr(vo.ptr, 0x5B, vo.tam);
        if (!pa) return (NULL);
        pc = pa;
        fin = vo.ptr + vo.tam;
    }
    pc++;
    int cap = 64, n_oids = 0;
    int *oids = (int *)malloc((size_t)cap * sizeof(int));
    if (!oids) return (NULL);
    while (pc < fin) {
        pc = avanzar_espacios_y_comentarios(pc, fin);
        if (pc >= fin || *pc == 0x5D) break;
        if (!isdigit(*pc)) { pc++; continue; }
        const uint8_t *sig = NULL;
        int es_r = 0;
        long oid = parsear_entero_en_cursor(pc, fin, &sig, &es_r);
        if (!sig || sig == pc) { pc++; continue; }
        pc = sig;
        if (es_r && oid > 0) {
            if (n_oids >= cap) {
                if (cap >= 1048576) break;
                cap *= 2;
                int *no = (int *)realloc(oids, (size_t)cap * sizeof(int));
                if (!no) break;
                oids = no;
            }
            oids[n_oids++] = (int)oid;
        }
    }
    if (n_oids == 0) { free(oids); return (NULL); }
    if (n_oids == 1) {
        int o0 = oids[0];
        free(oids);
        return thp_extraer_flujo_objeto(doc, o0, tam_total_out, NULL);
    }
    size_t u_cap = (size_t)n_oids * 64u + 65536u, pos = 0;
    uint8_t *unido = (uint8_t *)malloc(u_cap);
    if (!unido) { free(oids); return (NULL); }
    for (int i = 0; i < n_oids; i++) {
        size_t st = 0;
        uint8_t *sd = thp_extraer_flujo_objeto(doc, oids[i], &st, NULL);
        if (sd && st > 0) {
            if (pos + st + 2u > u_cap) {
                u_cap = (pos + st + 2u) * 2u;
                uint8_t *nu = (uint8_t *)realloc(unido, u_cap);
                if (!nu) { free(sd); break; }
                unido = nu;
            }
            memcpy(unido + pos, sd, st);
            pos += st;
            unido[pos++] = 0x0A;
        }
        free(sd);
    }
    free(oids);
    unido[pos] = 0;
    *tam_total_out = pos;
    return unido;
}

int thp_doc_dibujar_pagina(thp_documento *doc, int idx0, int lado_max, thp_lienzo_rgb *lout) {
    thp_marco_pagina m;
    if (thp_doc_medir_pagina(doc, idx0, &m) != 0) return (-1);
    double esc = (m.ancho_pt >= m.alto_pt) ? ((double)lado_max / m.ancho_pt) : ((double)lado_max / m.alto_pt);
    int wpx = (int)llround(m.ancho_pt * esc), hpx = (int)llround(m.alto_pt * esc);
    if (wpx < 1) wpx = 1;
    if (hpx < 1) hpx = 1;
    lout->ancho_px = wpx; lout->alto_px = hpx;
    memset(lout->rgb24, 0xFF, (size_t)wpx * (size_t)hpx * 3u);
    double b_h[4]; int rot_h = 0, res_h = -1;
    thp_vista vpag = localizar_dicc_pagina_heredada(doc, idx0, b_h, &rot_h, &res_h);
    for (int k = 0; k < 4; k++) doc->caja_pag_actual[k] = b_h[k];
    doc->rot_pag_actual = rot_h;
    if (!vpag.ptr) return (0);
    int id_fm_unwrap = -1;
    {
        const uint8_t *fin_m = doc->mapa + doc->bytes_archivo;
        size_t max_vp = (size_t)(fin_m - vpag.ptr);
        for (size_t k = 0; k + 6u <= max_vp && k < 16384u; k++) {
            if (memcmp(vpag.ptr + k, "endobj", 6) == 0) { vpag.tam = k; break; }
        }
        thp_vista vr0 = (res_h > 0) ? thp_resolver_objeto(doc, res_h) : vpag;
        const uint8_t *px0 = thp_buscar_clave(vr0, "/XObject");
        if (!px0) { px0 = thp_buscar_clave(vpag, "/XObject"); vr0 = vpag; }
        if (res_h <= 0 && px0 && !thp_buscar_clave(vr0, "/Font") && !thp_buscar_clave(vpag, "/Shading") && !thp_buscar_clave(vpag, "/Pattern")) {
            const uint8_t *p = avanzar_espacios_y_comentarios(px0, vr0.ptr + vr0.tam), *fin = vr0.ptr + vr0.tam;
            if (p < fin && isdigit(*p)) {
                int er = 0; long id_d = parsear_entero_en_cursor(p, fin, NULL, &er);
                if (er && id_d > 0) { thp_vista vd = thp_resolver_objeto(doc, (int)id_d); if (vd.ptr) { p = vd.ptr; fin = vd.ptr + vd.tam; } }
            }
            while (p < fin) { p = avanzar_espacios_y_comentarios(p, fin); if (p >= fin || *p == 0x2F || *p == 0x3E) break; p++; }
            if (p < fin && *p == 0x2F) {
                p++;
                while (p < fin && !es_sep_blanco(*p) && *p != 0x25 && *p != 0x3C && *p != 0x3E && *p != 0x2F) p++;
                int er = 0; long id_xo = parsear_entero_en_cursor(p, fin, NULL, &er);
                if (er && id_xo > 0) {
                    thp_vista vxo = thp_resolver_objeto(doc, (int)id_xo);
                    thp_vista vxo_d = vxo;
                    if (vxo_d.ptr) {
                        for (size_t k = 0; k + 6u <= vxo_d.tam; k++) {
                            if (memcmp(vxo_d.ptr + k, "stream", 6) == 0) { vxo_d.tam = k + 6u; break; }
                        }
                    }
                    const uint8_t *pr_fm = vxo_d.ptr ? thp_buscar_clave(vxo_d, "/Resources") : NULL;
                    thp_vista vr_fm = pr_fm ? (thp_vista){pr_fm, (size_t)(vxo_d.ptr + vxo_d.tam - pr_fm)} : (thp_vista){NULL, 0};
                    (void)vr_fm; if (vxo_d.ptr && thp_buscar_clave(vxo_d, "/Form") && !thp_buscar_clave(vxo_d, "/Group")) {
                        vpag = vxo_d;
                        res_h = -1;
                        id_fm_unwrap = (int)id_xo;
                    }
                }
            }
        }
    }
    const uint8_t *psh = thp_buscar_clave(vpag, "/Shading");
    if (psh) {
        const uint8_t *p = avanzar_espacios_y_comentarios(psh, vpag.ptr + vpag.tam);
        const uint8_t *fin = vpag.ptr + vpag.tam;
        if (p < fin && isdigit(*p)) {
            int es_r_sh = 0;
            long id_sh_dic = parsear_entero_en_cursor(p, fin, NULL, &es_r_sh);
            if (es_r_sh && id_sh_dic > 0) {
                thp_vista vd = thp_resolver_objeto(doc, (int)id_sh_dic);
                p = vd.ptr; fin = vd.ptr + vd.tam;
            }
        }
        while (p < fin && *p != 0x2F) p++;
        if (p < fin) {
            p++;
            while (p < fin && !es_sep_blanco(*p) && *p != 0x25 && *p != 0x3C && *p != 0x3E) p++;
            int es_r = 0;
            long id_sh = parsear_entero_en_cursor(p, fin, NULL, &es_r);
            if (es_r && id_sh > 0) {
                double ctm[6] = {esc * m.unidad_usuario, 0, 0, esc * m.unidad_usuario, 0, 0};
                if (thp_renderizar_sombreado_t1(doc, (int)id_sh, ctm, lout) == 0) return (0);
                if (thp_renderizar_reticula_t5_pagina(doc, vpag, lout) == 0) return (0);
            }
        }
    }
    const uint8_t *ppat = thp_buscar_clave(vpag, "/Pattern");
    if (ppat) {
        const uint8_t *p = avanzar_espacios_y_comentarios(ppat, vpag.ptr + vpag.tam);
        const uint8_t *fin = vpag.ptr + vpag.tam;
        if (p < fin && isdigit(*p)) {
            int es_rp = 0;
            long id_pdic = parsear_entero_en_cursor(p, fin, NULL, &es_rp);
            if (es_rp && id_pdic > 0) {
                thp_vista vd = thp_resolver_objeto(doc, (int)id_pdic);
                p = vd.ptr; fin = vd.ptr + vd.tam;
            }
        }
        while (p < fin) {
            p = avanzar_espacios_y_comentarios(p, fin);
            if (p >= fin || *p == 0x2F || *p == 0x3E) break;
            p++;
        }
        if (p < fin && *p == 0x2F) {
            p++;
            while (p < fin && !es_sep_blanco(*p) && *p != 0x25 && *p != 0x3C && *p != 0x3E && *p != 0x2F) p++;
            int es_r = 0;
            long id_pat = parsear_entero_en_cursor(p, fin, NULL, &es_r);
            if (es_r && id_pat > 0) {
                if (thp_renderizar_patron_pagina(doc, vpag, (int)id_pat, lout) == 0) return (0);
            }
        }
    }
    thp_vista vres_busq = (res_h > 0) ? thp_resolver_objeto(doc, res_h) : vpag;
    thp_vista vxo_h = vres_busq;
    const uint8_t *pxo = thp_buscar_clave(vres_busq, "/XObject");
    if (!pxo) { pxo = thp_buscar_clave(vpag, "/XObject"); vxo_h = vpag; }
    if (pxo) {
        const uint8_t *p = avanzar_espacios_y_comentarios(pxo, vxo_h.ptr + vxo_h.tam);
        const uint8_t *fin = vxo_h.ptr + vxo_h.tam;
        if (p < fin && isdigit(*p)) {
            int es_rx = 0;
            long id_xdic = parsear_entero_en_cursor(p, fin, NULL, &es_rx);
            if (es_rx && id_xdic > 0) {
                thp_vista vxd = thp_resolver_objeto(doc, (int)id_xdic);
                if (vxd.ptr) { p = vxd.ptr; fin = vxd.ptr + vxd.tam; }
            }
        }
        while (p < fin && *p != 0x2F) p++;
        if (p < fin) {
            p++;
            while (p < fin && !es_sep_blanco(*p) && *p != 0x25 && *p != 0x3C && *p != 0x3E) p++;
            int es_r = 0;
            long id_xo = parsear_entero_en_cursor(p, fin, NULL, &es_r);
            if (es_r && id_xo > 0) {
                thp_vista vxo_chk = thp_resolver_objeto(doc, (int)id_xo);
                if (vxo_chk.ptr && thp_leer_entero_clave(doc, vxo_chk, "/Width", 0) >= 4000 && !thp_buscar_clave(vxo_chk, "/ImageMask") && !thp_buscar_clave(vxo_chk, "/CCITTFaxDecode")) {
                    if (thp_renderizar_imagen_raster_masivo(doc, vpag, (int)id_xo, lout) == 0) return (0);
                }
                if (id_fm_unwrap < 0 && thp_renderizar_xobject_grupo_xobj(doc, vpag, (int)id_xo, lout) == 0) return (0);
            }
        }
    }
    size_t tam_flujo = 0;
    uint8_t *flujo = (id_fm_unwrap > 0) ? thp_extraer_flujo_objeto(doc, id_fm_unwrap, &tam_flujo, NULL) : thp_leer_contenidos_pagina(doc, vpag, &tam_flujo);
    if (flujo && tam_flujo > 0) {
        (void)thp_ejecutar_contenido_2d(doc, (res_h > 0) ? vres_busq : vpag, flujo, tam_flujo, esc * m.unidad_usuario, lout);
    }
    free(flujo);
    const uint8_t *pan = thp_buscar_clave(vpag, "/Annots");
    if (pan) {
        const uint8_t *p = pan, *fin = vpag.ptr + vpag.tam;
        while (p < fin && *p != 0x5B) p++;
        if (p < fin && *p == 0x5B) {
            p++;
            while (p < fin && *p != 0x5D) {
                p = avanzar_espacios_y_comentarios(p, fin);
                if (p >= fin || *p == 0x5D) break;
                const uint8_t *sig = NULL; int er = 0;
                long id_an = parsear_entero_en_cursor(p, fin, &sig, &er);
                if (!sig || sig <= p) { p++; continue; }
                p = sig;
                if (er && id_an > 0) {
                    thp_vista van = thp_resolver_objeto(doc, (int)id_an);
                    long flg = van.ptr ? thp_leer_entero_clave(doc, van, "/F", 0) : 2;
                    if (van.ptr && (flg & 2L) == 0L) {
                        const uint8_t *pap = thp_buscar_clave(van, "/AP");
                        if (pap) {
                            thp_vista vap = {pap, (size_t)(van.ptr + van.tam - pap)};
                            int id_apn = thp_leer_ref_clave(vap, "/N");
                            if (id_apn > 0) {
                                size_t ap_len = 0; thp_vista vd_ap = {NULL, 0};
                                uint8_t *ap_fl = thp_extraer_flujo_objeto(doc, id_apn, &ap_len, &vd_ap);
                                if (ap_fl && ap_len > 0) {
                                    double abb[4] = {0, 0, 100, 100};
                                    if (vd_ap.ptr) (void)thp_leer_vector_reales(doc, vd_ap, "/BBox", abb, 4);
                                    double aw = fabs(abb[2] - abb[0]);
                                    double esc_ap = (aw > 1e-6) ? ((double)wpx / aw) : esc;
                                    (void)thp_ejecutar_contenido_2d(doc, vd_ap, ap_fl, ap_len, esc_ap, lout);
                                }
                                free(ap_fl);
                            }
                        }
                    }
                }
            }
        }
    }
    return (0);
}
