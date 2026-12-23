/* SPDX-License-Identifier: MIT | Copyright (c) 2026 Thorpedf Authors */
#ifndef THORPEDF_ENGINE_H
#define THORPEDF_ENGINE_H
#include <stddef.h>
#include <stdint.h>
#define THORPEDF_VER "1.0.0"
#define THORPEDF_LIM_LADO 16384
typedef struct thp_documento thp_documento;
typedef struct thp_marco_pagina { double ancho_pt, alto_pt, unidad_usuario; int rotacion_grados; } thp_marco_pagina;
typedef struct thp_lienzo_rgb { int ancho_px, alto_px; uint8_t *rgb24; } thp_lienzo_rgb;
thp_documento *thp_doc_abrir(const char *ruta_fichero, char *detalle_err, size_t max_err);
void thp_doc_cerrar(thp_documento *doc);
int thp_doc_num_paginas(const thp_documento *doc);
int thp_doc_medir_pagina(thp_documento *doc, int indice_base0, thp_marco_pagina *marco_out);
int thp_doc_dibujar_pagina(thp_documento *doc, int indice_base0, int lado_max_px, thp_lienzo_rgb *lienzo_out);
#endif
