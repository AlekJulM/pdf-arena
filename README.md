# PDF arena

Vamos a dejar dos cosas clara. Aquí se viene llorado de casa. Y estamos aquí para medirnos los lectores.
Cualquier otro drama que tengas, ego herido y demases pataletas del kindergarden te los lleva a tuiter, que ahí si
quieres nos embadurnamos los 2 en aceite, nos tiramos al barro y ganamos views y elonbucks.

# Pero que es esto?

Esto es el arena bench que vamos a usar para comparar los mejores lectores de PDF del mundo. Se aceptan PRs para añadir
contrincantes.

El bench es un `generar.py` que escupe unos cuantos PDFs (ver mas abajo para detalles). Tu lector los tiene que poder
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

En un Mac (Apple Silicon) con 32 GB de RAM. Cada celda es lo que tarda el lector, arrancando en frío, en abrir el PDF y dibujar una página con el lado mayor a 1000 px, y la memoria máxima (RSS) que usa. Si en 5 minutos no ha terminado, se corta. Se mide una prueba cada vez, sin nada más en paralelo. Con más zoom, todo empeora.

"N/A" significa que el lector falla o dibuja la página mal: pasa el ratón por encima para ver el error. "—" significa que aún no se ha medido.

| Lector | fractal | gigapixel | abismo | malla | infinito (pág. 1) | infinito (pág. 999.999) |
|---|---|---|---|---|---|---|
| PDFium 8206 (Chrome, Edge) | > 5 min | [N/A](#mediciones-de-referencia "Aborta (SIGABRT) al cargar la página") | [N/A](#mediciones-de-referencia "Dibujo incompleto: solo pinta la franja superior del plano (10,2 s y 2,4 GB)") | 5,4 s · 322 MB | 3,3 s · 461 MB | [N/A](#mediciones-de-referencia "No pasa de la página 1024: FPDF_LoadPage devuelve NULL en páginas más hondas del árbol") |
| MuPDF 1.28.7 | > 5 min | 30,1 s · 2,6 GB | 11,4 s · 2,2 GB | 10,7 s · 1,1 GB | 39,5 s · 570 MB | 3 min 35 s · 1,3 GB |
| pdf.js 6.5 (Firefox; medido en Node) | > 5 min | [N/A](#mediciones-de-referencia "Página en blanco (1 min 33 s y 15,6 GB)") | [N/A](#mediciones-de-referencia "Solo pinta el fondo: faltan la rejilla y los rótulos (1 min 40 s y 5 GB)") | 36,9 s · 7,3 GB | > 5 min | > 5 min |
| Poppler 24.04 (`pdftoppm`) | > 5 min | [N/A](#mediciones-de-referencia "Rechaza la imagen: Bad image parameters. Página en blanco") | 19,6 s · 6,2 GB | [N/A](#mediciones-de-referencia "Página en blanco: vertices size overflow") | 22,3 s · 189 MB | > 5 min |
| Xpdf 4.06 (`pdftopng`) | > 5 min | 53,2 s · 9 MB | [N/A](#mediciones-de-referencia "Out of memory (4,3 GB)") | [N/A](#mediciones-de-referencia "Out of memory (1,1 GB)") | > 5 min | > 5 min |
| Ghostscript 10.08.1 | > 5 min | 30,8 s · 25 MB | > 5 min | 1 min 39 s · 86 MB | 10,2 s · 199 MB | [N/A](#mediciones-de-referencia "No pasa de la página 340: desde la 341, Unrecoverable error, exit code 255") |
| Apple (`qlmanage`, miniatura de 800 px) | > 2 min | 19 s | 7 s | 17 s | 3,5 s | — |

Para repetir las mediciones: `medir/todos.sh` (o `medir/arena.sh LECTOR FICHERO PÁGINA` para una sola prueba). Los lectores se buscan en `lectores/`, fuera de git: binarios oficiales de [PDFium](https://github.com/bblanchon/pdfium-binaries) y [Xpdf](https://www.xpdfreader.com/download.html), y MuPDF y Ghostscript compilados desde su código fuente. PDFium no trae herramienta de línea de comandos, así que se usa `medir/pdfium_medir.c`. Ghostscript se ejecuta con suavizado (`-dGraphicsAlphaBits=4`), como en los visores. Apple se midió aparte, con `qlmanage -t -s 800` y un límite de 2 minutos.
