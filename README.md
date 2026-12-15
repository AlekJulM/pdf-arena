# PDF arena

Vamos a dejar dos cosas claras. Aquí se viene llorado de casa. Y estamos aquí para medirnos los lectores.
Cualquier otro drama que tengas, ego herido y demás pataletas del kindergarten te los llevas a tuiter, que ahí, si
quieres, nos embadurnamos los dos en aceite, nos tiramos al barro y ganamos views y elonbucks.

## ¿Pero qué es esto?

Esto es el arena bench que vamos a usar para comparar los mejores lectores de PDF del mundo. Se aceptan PRs para añadir
contrincantes.

El bench es un `generar.py` que escupe unos cuantos PDFs (ver más abajo para detalles). Tu lector los tiene que poder
abrir, hacer zoom y saltar por las páginas. Medimos:

* tiempo que tarda en abrir
* tiempo que tarda en saltar a una página aleatoria
* CPU y RAM que usa

Y ya está. Así de simple.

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

<!-- arena:inicio -->
En un Apple M1 Pro, 32 GB. Cada prueba arranca el lector en un proceso nuevo, abre el PDF y dibuja una página con el lado mayor a 1000 px. Si no ha terminado en 5 min, se corta, y se conserva lo que haya dado tiempo a medir. Se mide una prueba cada vez, sin nada más en paralelo. Con más zoom, todo empeora.

"N/A" significa que el lector falla o dibuja la página mal: pasa el ratón por encima para ver el error. "—" significa que aún no se ha medido. "≥" indica que la prueba se cortó y el valor siguió creciendo hasta ese momento.

### Abrir el documento

Hasta que el lector sabe cuántas páginas tiene.

| Lector | fractal | gigapixel | abismo | malla | infinito |
|---|---|---|---|---|---|
| PDFium 8206 (Chrome, Edge) | < 1 ms | < 1 ms | < 1 ms | < 1 ms | 983 ms |
| MuPDF 1.28.7 (SumatraPDF, zathura) | 2 ms | < 1 ms | < 1 ms | < 1 ms | 236 ms |
| pdf.js 6.5.438 (Firefox; medido en Node) | 42 ms | 47 ms | 47 ms | 45 ms | 27,2 s |
| PDFKit macOS 26.6.2 (Vista Previa, Safari) | 72 ms | 44 ms | 40 ms | 49 ms | 424 ms |
| Poppler 24.04.0 (Evince, Okular) | 4 ms | 2 ms | 1 ms | 1 ms | 239 ms |
| Ghostscript 10.08.1 | 4 ms | 2 ms | 2 ms | 3 ms | 218 ms |
| Xpdf 4.06 (un proceso nuevo por paso) | 5 ms | 5 ms | 5 ms | 4 ms | > 5 min |

### Dibujar la primera página

Desde que el documento está abierto hasta que la página 1 está dibujada.

| Lector | fractal | gigapixel | abismo | malla | infinito |
|---|---|---|---|---|---|
| PDFium 8206 (Chrome, Edge) | > 5 min | [N/A](#mediciones-de-referencia "El proceso muere con SIGABRT") | [N/A](#mediciones-de-referencia "Dibujo inconsistente: el cuarto superior del plano sale distinto del resto, como si el último nivel de manzanas (un único path) se quedara a medias (10,1 s)") | 5,2 s | 2,2 s |
| MuPDF 1.28.7 (SumatraPDF, zathura) | > 5 min | 29,7 s | 10,5 s | 10,7 s | 39,0 s |
| pdf.js 6.5.438 (Firefox; medido en Node) | > 5 min | [N/A](#mediciones-de-referencia "Página en blanco (1 min 25 s)") | 1 min 35 s | 35,3 s | > 5 min |
| PDFKit macOS 26.6.2 (Vista Previa, Safari) | > 5 min | 19,5 s | 7,2 s | 11,3 s | 2,8 s |
| Poppler 24.04.0 (Evince, Okular) | > 5 min | [N/A](#mediciones-de-referencia "Página en blanco (2 ms). Avisa: poppler/error: Bad image parameters") | 17,8 s | [N/A](#mediciones-de-referencia "Página en blanco (2,1 s). Avisa: poppler/error: GfxGouraudTriangleShading::parse: vertices size overflow") | 21,0 s |
| Ghostscript 10.08.1 | > 5 min | 29,1 s | > 5 min | 1 min 33 s | 9,3 s |
| Xpdf 4.06 (un proceso nuevo por paso) | > 5 min | 50,4 s | [N/A](#mediciones-de-referencia "Out of memory") | [N/A](#mediciones-de-referencia "Out of memory") | > 5 min |

### Memoria máxima

Lo máximo que ocupa el proceso en RAM (RSS) entre abrir y dibujar la primera página.

| Lector | fractal | gigapixel | abismo | malla | infinito |
|---|---|---|---|---|---|
| PDFium 8206 (Chrome, Edge) | ≥ 3,0 GB | 10 MB | 2,4 GB | 322 MB | 462 MB |
| MuPDF 1.28.7 (SumatraPDF, zathura) | ≥ 42 MB | 2,5 GB | 825 MB | 1,2 GB | 517 MB |
| pdf.js 6.5.438 (Firefox; medido en Node) | ≥ 7,1 GB | 14,6 GB | 4,9 GB | 7,7 GB | ≥ 12,8 GB |
| PDFKit macOS 26.6.2 (Vista Previa, Safari) | ≥ 24 MB | 2,5 GB | 504 MB | 13,6 GB | 248 MB |
| Poppler 24.04.0 (Evince, Okular) | ≥ 23 MB | 16 MB | 6,1 GB | 3,4 GB | 344 MB |
| Ghostscript 10.08.1 | ≥ 22 MB | 25 MB | ≥ 4,4 GB | 87 MB | 198 MB |
| Xpdf 4.06 (un proceso nuevo por paso) | ≥ 59 MB | 16 MB | 3,6 GB | 1,1 GB | ≥ 258 MB |

### CPU

Tiempo de CPU (usuario + sistema) entre abrir y dibujar la primera página. Si es mayor que el tiempo real, el lector usa varios núcleos.

| Lector | fractal | gigapixel | abismo | malla | infinito |
|---|---|---|---|---|---|
| PDFium 8206 (Chrome, Edge) | ≥ 4 min 54 s | 25,4 s | 10,0 s | 5,1 s | 3,2 s |
| MuPDF 1.28.7 (SumatraPDF, zathura) | ≥ 4 min 58 s | 29,4 s | 10,5 s | 10,6 s | 39,2 s |
| pdf.js 6.5.438 (Firefox; medido en Node) | ≥ 6 min 51 s | 1 min 47 s | 1 min 39 s | 48,3 s | ≥ 14 min 35 s |
| PDFKit macOS 26.6.2 (Vista Previa, Safari) | ≥ 4 min 59 s | 16,6 s | 7,1 s | 10,2 s | 3,1 s |
| Poppler 24.04.0 (Evince, Okular) | ≥ 4 min 59 s | 17 ms | 17,7 s | 2,1 s | 21,3 s |
| Ghostscript 10.08.1 | ≥ 4 min 59 s | 28,9 s | ≥ 4 min 59 s | 1 min 32 s | 9,6 s |
| Xpdf 4.06 (un proceso nuevo por paso) | ≥ 4 min 56 s | 50,1 s | 4,6 s | 394 ms | ≥ 4 min 57 s |

### Saltar a una página (infinito)

Abrir el documento y dibujar directamente una página lejana, sin pasar por la primera. Se indica el tiempo de dibujar la página y la memoria máxima.

| Lector | pág. 982.335 (aleatoria) | pág. 999.999 (en lo más hondo del árbol) |
|---|---|---|
| PDFium 8206 (Chrome, Edge) | [N/A](#mediciones-de-referencia "No pasa de la página 1024 del árbol de páginas. Falla sin dar error (FPDF_GetLastError = 0)") | [N/A](#mediciones-de-referencia "No pasa de la página 1024 del árbol de páginas. Falla sin dar error (FPDF_GetLastError = 0)") |
| MuPDF 1.28.7 (SumatraPDF, zathura) | 3 min 25 s · 1,2 GB | 3 min 28 s · 1,2 GB |
| pdf.js 6.5.438 (Firefox; medido en Node) | > 5 min | > 5 min |
| PDFKit macOS 26.6.2 (Vista Previa, Safari) | [N/A](#mediciones-de-referencia "El proceso muere con SIGSEGV") | [N/A](#mediciones-de-referencia "El proceso muere con SIGSEGV") |
| Poppler 24.04.0 (Evince, Okular) | > 5 min | > 5 min |
| Ghostscript 10.08.1 | [N/A](#mediciones-de-referencia "No pasa de la página 340 del árbol de páginas. GPL Ghostscript 10.08.1: Unrecoverable error, exit code 255") | [N/A](#mediciones-de-referencia "No pasa de la página 340 del árbol de páginas. GPL Ghostscript 10.08.1: Unrecoverable error, exit code 255") |
| Xpdf 4.06 (un proceso nuevo por paso) | > 5 min | > 5 min |

### Lo que dibuja cada lector

Terminar sin error no es dibujar bien. Cada miniatura es lo que devolvió el lector: las marcadas en rojo son los N/A de las tablas, y donde no hay imagen se indica por qué.

![Miniaturas de cada lector en cada prueba](medir/hoja.png)

Para repetir las mediciones: `python3 medir/arena.py compilar` y después `python3 medir/arena.py medir` (`--help` para elegir lectores y PDFs). Los resultados se guardan en `medir/resultados.jsonl` y `python3 medir/arena.py tabla` regenera estas tablas. Cada lector tiene un adaptador en `medir/adaptadores/` que usa su librería directamente. Los lectores se buscan en `lectores/`, fuera de git: binarios oficiales de [PDFium](https://github.com/bblanchon/pdfium-binaries) y [Xpdf](https://www.xpdfreader.com/download.html), y MuPDF y Ghostscript compilados desde su código fuente. Ghostscript dibuja con suavizado (`-dGraphicsAlphaBits=4`), como en los visores. Xpdf no tiene librería: cada paso es un proceso nuevo (`pdfinfo` para abrir y `pdftoppm` para cada página), que vuelve a abrir el documento.
<!-- arena:fin -->
