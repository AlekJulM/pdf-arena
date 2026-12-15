# pdf-arena

PDFs válidos según la especificación (ISO 32000) diseñados para llevar al límite a cualquier visor de PDF.
Si tu visor no puede con ellos, no es digno de la arena.

Los PDFs no están en el repositorio (algunos pesan varios GB): se generan en local con `generar.py`.

## Uso

Requisitos: Python 3 y numpy.

```sh
python3 generar.py todos            # genera los cinco en ./out
python3 generar.py fractal          # o uno concreto
python3 generar.py --help           # todos los parámetros
```

Ocupan unos 3 GB en total.

## Los monstruos

| Fichero | Peso | Qué ataca |
|---|---|---|
| `singularidad_fractal.pdf` | 15 KB | 11 niveles de Form XObjects anidados: 48,8 millones de rosetas, 29.000 millones de curvas Bézier y 12 millones de grupos de transparencia, con modos de fusión, máscaras suaves y un sombreado con función PostScript que se evalúa por píxel. |
| `singularidad_gigapixel.pdf` | 2,5 GB | Una imagen RGB de 46.341 × 46.341 px: más de 2^31 píxeles (desborda contadores de 32 bits), 6 GB sin comprimir. |
| `singularidad_abismo.pdf` | 92 MB | Una página de 381 km × 381 km (`/UserUnit 75000`, el máximo de la especificación). Plano urbano en quadtree con detalle a todos los niveles de zoom: 1,4 millones de manzanas en un único path, 1 millón de edificios y 1,4 millones de rótulos. Una cadena de zoom baja hasta celdas de ~0,1 mm, donde la precisión float32 deja de servir. |
| `singularidad_malla.pdf` | 106 MB | 36 millones de triángulos en dos sombreados de malla de Gouraud plegados sobre sí mismos; uno sirve además de máscara de luminancia del otro. |
| `singularidad_infinito.pdf` | 266 MB | 1.000.000 de páginas en un laberinto: árbol de páginas de 1.000.000 de niveles de profundidad, diccionarios comprimidos en object streams repartidos al azar, `/MediaBox`, `/Rotate` y `/Resources` heredados de nodos lejanos, un fractal distinto en cada página, tamaños de 30 × 30 pt a 381 km y 1.000.000 de marcadores. |

## Mediciones de referencia

En un Mac con 32 GB de RAM. Las pruebas se cortan a los 2 o 5 minutos. "Miniatura" es una imagen de 800 a 1000 px; con más zoom, todo empeora.

| Fichero | Poppler (`pdftoppm` / `pdfinfo`) | Apple (`qlmanage`) | pdf.js (Node) |
|---|---|---|---|
| fractal | No termina en 3 min | No termina en 2 min | — |
| gigapixel | Rechaza la imagen: "Bad image parameters" | Miniatura en 19 s | — |
| abismo | 22 s y 4,2 GB de RAM para 1000 px | Miniatura en 7 s | — |
| malla | Página en blanco: "vertices size overflow" | Miniatura en 17 s | — |
| infinito | No lee los tamaños de todas las páginas en 5 min; la página 999.999 no se dibuja en 5 min | Miniatura de la página 1 en 3,5 s | Abrir: 21 s y 3,2 GB; no prepara la página 1 en 6 min |
