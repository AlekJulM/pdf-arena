// Adaptador de Sioyek. Protocolo: ver comun.h.
//
// Sioyek es una aplicación Qt que dibuja con MuPDF; su versión publicada, la 2.0.0, usa MuPDF 1.20.0. Este
// adaptador usa esa versión con los mismos pasos que pdf_viewer/document.cpp y pdf_renderer.cpp (v2.0.0):
//   - abrir (Document::open, en el hilo principal): abre el PDF, cuenta las páginas, carga la página central para
//     suponer el tamaño de todas y convierte el índice a su árbol, resolviendo cada enlace sin página;
//   - en segundo plano, a la vez que dibuja: un hilo reabre el PDF y carga una a una todas las páginas para saber
//     su tamaño (y lanza otro que calcula el MD5 del fichero entero, para su base de datos), y otro hilo lo reabre
//     y extrae el texto de todas las páginas para indexarlo;
//   - página (PdfRenderer): un hilo de dibujo con su propio contexto, que abre su propia copia del documento la
//     primera vez, dibuja con fz_new_pixmap_from_page_number en RGB sin alfa.
// El índice de texto se reduce a recorrer los caracteres: las búsquedas de referencias y ecuaciones que hace
// Sioyek sobre ellos quedan fuera. Tampoco se incluye lo que es de la aplicación: la ventana, OpenGL y la caché.
// Al terminar sale sin esperar a los hilos de fondo, como si se cerrara la ventana con la página ya dibujada.
#include <pthread.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <mupdf/fitz.h>
#include "comun.h"

static const char *fichero;
static fz_context *ctx_principal;
static int num_paginas;

// fz_locks_context con un mutex por cerrojo, como main.cpp.
static pthread_mutex_t cerrojos[FZ_LOCK_MAX];
static void cerrar(void *u, int i) { pthread_mutex_lock(&cerrojos[i]); }
static void abrir_cerrojo(void *u, int i) { pthread_mutex_unlock(&cerrojos[i]); }

// CachedChecksummer::get_checksum: MD5 del fichero entero (la primera vez que se abre).
static void *hilo_md5(void *arg) {
    FILE *f = fopen(fichero, "rb");
    if (!f) return NULL;
    fz_md5 md5;
    unsigned char digest[16];
    static unsigned char buf[1 << 20];
    size_t n;
    fz_md5_init(&md5);
    while ((n = fread(buf, 1, sizeof buf, f)) > 0) fz_md5_update(&md5, buf, n);
    fz_md5_final(&md5, digest);
    fclose(f);
    return NULL;
}

// load_page_dimensions_function: reabre el documento, lanza el MD5 y carga todas las páginas para medirlas.
static void *hilo_medidas(void *arg) {
    fz_context *ctx = fz_clone_context(ctx_principal);
    fz_document *doc = NULL;
    fz_var(doc);
    fz_try(ctx) {
        doc = fz_open_document(ctx, fichero);
        pthread_t md5;  // load_document_metadata_from_db, sin checksum en caché: hilo suelto
        if (pthread_create(&md5, NULL, hilo_md5, NULL) == 0) pthread_detach(md5);
        float *altos = malloc(sizeof(float) * (num_paginas + 1)), *anchos = malloc(sizeof(float) * (num_paginas + 1));
        for (int i = 0; i < num_paginas; i++) {
            fz_page *page = fz_load_page(ctx, doc, i);
            fz_rect r = fz_bound_page(ctx, page);
            altos[i] = r.y1 - r.y0;
            anchos[i] = r.x1 - r.x0;
            fz_drop_page(ctx, page);
        }
        free(altos);
        free(anchos);
        // fill_highlight_rects: sin resaltados guardados no hace nada.
    }
    fz_always(ctx) fz_drop_document(ctx, doc);
    fz_catch(ctx) {}
    fz_drop_context(ctx);
    return NULL;
}

// index_document: reabre el documento y extrae el texto de cada página.
static void *hilo_indice(void *arg) {
    fz_context *ctx = fz_clone_context(ctx_principal);
    fz_document *doc = NULL;
    fz_var(doc);
    fz_try(ctx) {
        doc = fz_open_document(ctx, fichero);
        for (int i = 0; i < num_paginas; i++) {
            fz_stext_page *texto = fz_new_stext_page_from_page_number(ctx, doc, i, NULL);
            volatile size_t letras = 0;  // get_flat_chars_from_stext_page
            for (fz_stext_block *b = texto->first_block; b; b = b->next)
                if (b->type == FZ_STEXT_BLOCK_TEXT)
                    for (fz_stext_line *l = b->u.t.first_line; l; l = l->next)
                        for (fz_stext_char *c = l->first_char; c; c = c->next) letras++;
            fz_drop_stext_page(ctx, texto);
        }
    }
    fz_always(ctx) fz_drop_document(ctx, doc);
    fz_catch(ctx) {}
    fz_drop_context(ctx);
    return NULL;
}

// convert_toc_tree: recorre el índice y resuelve los enlaces que no traen página.
static void arbol_indice(fz_context *ctx, fz_document *doc, fz_outline *nodo) {
    fz_count_chapters(ctx, doc);  // count_chapter_pages_accum, en cada llamada
    for (; nodo && nodo->title; nodo = nodo->next) {
        if (nodo->page.page == -1) {
            float x, y;
            fz_resolve_link(ctx, doc, nodo->uri, &x, &y);
        }
        arbol_indice(ctx, doc, nodo->down);
    }
}

struct dibujo {
    int lado, p, ok;
    double s, wpt, hpt;
    fz_pixmap *pix;
    char error[512];
};
static fz_context *ctx_dibujo;
static fz_document *doc_dibujo;

// PdfRenderer::run: el hilo de dibujo abre su copia del documento con la primera petición.
static void *hilo_dibujo(void *arg) {
    struct dibujo *d = arg;
    fz_context *ctx = ctx_dibujo;
    double t = ahora();
    fz_try(ctx) {
        if (!doc_dibujo) doc_dibujo = fz_open_document(ctx, fichero);
        // El zoom lo decide la ventana; aquí, el que deja el lado mayor en d->lado.
        fz_page *page = fz_load_page(ctx, doc_dibujo, d->p - 1);
        fz_rect r = fz_bound_page(ctx, page);
        fz_drop_page(ctx, page);
        d->wpt = r.x1 - r.x0;
        d->hpt = r.y1 - r.y0;
        float zoom = (float)(d->lado / (d->wpt > d->hpt ? d->wpt : d->hpt));
        d->pix = fz_new_pixmap_from_page_number(ctx, doc_dibujo, d->p - 1, fz_pre_scale(fz_identity, zoom, zoom),
                                                fz_device_rgb(ctx), 0);
        d->ok = 1;
    }
    fz_catch(ctx) {
        snprintf(d->error, sizeof d->error, "%s", fz_caught_message(ctx));
    }
    d->s = ahora() - t;
    return NULL;
}

int main(int argc, char **argv) {
    if (argc < 5) {
        fprintf(stderr, "uso: %s FICHERO LADO_PX PREFIJO PAGINA [PAGINA...]\n", argv[0]);
        return 2;
    }
    fichero = argv[1];
    const char *prefijo = argv[3];
    int lado = atoi(argv[2]);
    evento_motor("Sioyek", SIOYEK_VERSION);

    for (int i = 0; i < FZ_LOCK_MAX; i++) pthread_mutex_init(&cerrojos[i], NULL);
    fz_locks_context locks = {NULL, cerrar, abrir_cerrojo};
    fz_context *ctx = ctx_principal = fz_new_context(NULL, &locks, FZ_STORE_DEFAULT);
    if (!ctx) { evento_error("abrir", 0, "no se pudo crear el contexto"); return 1; }
    fz_register_document_handlers(ctx);
    ctx_dibujo = fz_clone_context(ctx);

    fz_document *doc = NULL;
    double t = ahora();
    fz_try(ctx) {
        doc = fz_open_document(ctx, fichero);
        fz_needs_password(ctx, doc);
        num_paginas = fz_count_pages(ctx, doc);
    }
    fz_catch(ctx) {
        evento_error("abrir", 0, fz_caught_message(ctx));
        return 1;
    }
    // load_page_dimensions: la página central da el tamaño provisional de todas; luego, el hilo de medidas.
    if (num_paginas > 0) {
        fz_try(ctx) {
            fz_page *page = fz_load_page(ctx, doc, num_paginas / 2);
            fz_bound_page(ctx, page);
            fz_drop_page(ctx, page);
        }
        fz_catch(ctx) {}
    }
    pthread_t medidas, indice;
    pthread_create(&medidas, NULL, hilo_medidas, NULL);
    // create_toc_tree
    fz_try(ctx) {
        fz_outline *o = fz_load_outline(ctx, doc);
        if (o) {
            arbol_indice(ctx, doc, o);
            fz_drop_outline(ctx, o);
        }
    }
    fz_catch(ctx) {}
    // index_document
    pthread_create(&indice, NULL, hilo_indice, NULL);
    evento_abrir(ahora() - t, num_paginas);

    int fallos = 0;
    for (int i = 4; i < argc; i++) {
        struct dibujo d = {.lado = lado, .p = atoi(argv[i])};
        if (d.p < 1 || d.p > num_paginas) { evento_error("pagina", d.p, "la página no existe"); fallos++; continue; }
        pthread_t th;  // como los std::thread de Sioyek: atributos por defecto (en macOS, 512 KB de pila)
        pthread_create(&th, NULL, hilo_dibujo, &d);
        pthread_join(th, NULL);
        if (!d.ok) { evento_error("pagina", d.p, d.error); fallos++; continue; }
        evento_pagina(d.p, d.s, d.wpt, d.hpt, d.pix->w, d.pix->h);
        char ruta[4096];
        ruta_ppm(ruta, sizeof ruta, prefijo, d.p);
        FILE *f = fopen(ruta, "wb");
        if (f) {  // RGB sin alfa, ya sobre blanco
            fprintf(f, "P6\n%d %d\n255\n", d.pix->w, d.pix->h);
            for (int y = 0; y < d.pix->h; y++) fwrite(d.pix->samples + y * d.pix->stride, 1, d.pix->w * 3, f);
            fclose(f);
        }
        fz_drop_pixmap(ctx_dibujo, d.pix);
    }
    fflush(stdout);
    _exit(fallos ? 1 : 0);  // sin esperar a los hilos de fondo
}
