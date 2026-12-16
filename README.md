# PDF arena

Vamos a dejar dos cosas claras. Aquí se viene llorado de casa. Y estamos aquí para medirnos los lectores.
Cualquier otro drama que tengas, ego herido y demás pataletas del kindergarten te los llevas a tuiter, que ahí, si
quieres, nos embadurnamos los dos en aceite, nos tiramos al barro y ganamos views y elonbucks.

## ¿Pero qué es esto?

Esto es el arena bench que vamos a usar para comparar los mejores lectores de PDF del mundo. Se aceptan PRs para añadir
contrincantes. Si mandas uno, tu código entra bajo la [licencia MIT](LICENSE) del repo.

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
python3 generar.py todos            # genera los nueve en ./out
python3 generar.py fractal          # o uno concreto
python3 generar.py --help           # todos los parámetros
```

Ocupan unos 3 GB en total.

Para añadir [El Puntillista](medir/adaptadores/puntillista/README.md) a la arena basta con compilarlo junto a MuPDF.

## Los monstruos

| Fichero | Peso | Qué ataca |
|---|---|---|
| `singularidad_fractal.pdf` | 15 KB | 11 niveles de Form XObjects anidados: 48,8 millones de rosetas, 29.000 millones de curvas Bézier y 12 millones de grupos de transparencia, con modos de fusión, máscaras suaves y un sombreado con función PostScript que se evalúa por píxel. |
| `singularidad_gigapixel.pdf` | 2,5 GB | Una imagen RGB de 46.341 × 46.341 px: más de 2^31 píxeles (desborda contadores de 32 bits), 6 GB sin comprimir. |
| `singularidad_abismo.pdf` | 92 MB | Una página de 381 km × 381 km (`/UserUnit 75000`, el máximo de la especificación). Plano urbano en quadtree con detalle a todos los niveles de zoom: 1,4 millones de manzanas en un único path, 1 millón de edificios y 1,4 millones de rótulos. Una cadena de zoom baja hasta celdas de ~0,1 mm, donde la precisión float32 deja de servir. |
| `singularidad_malla.pdf` | 106 MB | 36 millones de triángulos en dos sombreados de malla de Gouraud plegados sobre sí mismos; uno sirve además de máscara de luminancia del otro. |
| `singularidad_infinito.pdf` | 266 MB | 1.000.000 de páginas en un laberinto: árbol de páginas de 1.000.000 de niveles de profundidad, diccionarios comprimidos en object streams repartidos al azar, `/MediaBox`, `/Rotate` y `/Resources` heredados de nodos lejanos, un fractal distinto en cada página, tamaños de 30 × 30 pt a 381 km y 1.000.000 de marcadores. |
| `singularidad_babel.pdf` | 44 KB | Patrones de mosaico dentro de patrones de mosaico, 42 niveles: 10^84 celdas, más que átomos hay en el universo observable. Las últimas son más pequeñas que la longitud de Planck. Cada nivel usa dos patrones del siguiente, así que dibujar una sola celda de cada uno tampoco te salva: son 2^42 caminos. La página 2 es la primera ampliada 10^20 veces. |
| `singularidad_oraculo.pdf` | 7 KB | Un conjunto de Mandelbrot que calcula el propio PDF: una función PostScript sin bucles, con 10.000 iteraciones desenrolladas (410.000 operadores), que se evalúa en cada píxel y otra vez con cada zoom. |
| `singularidad_guiones.pdf` | 10 KB | 999 líneas discontinuas con guiones de una millonésima de punto: 10^13 guiones. La proporción de guion y hueco cambia de una línea a otra y forma un dibujo; quien pinte la línea continua lo pierde. |
| `singularidad_ovillo.pdf` | 8 MB | Un único path relleno con 1.000.002 aristas que cruzan la página de lado a lado y se cortan entre sí: 333.334 agujas mucho más finas que un píxel. |

`babel`, `oraculo`, `guiones` y `ovillo` castigan la fuerza bruta, pero un lector listo puede con ellos: su respuesta correcta se calcula en `medir/referencia.py`, con numpy y sin ningún lector de PDF, en menos de un minuto los cuatro. No hay excusas.

## Mediciones de referencia

<!-- arena:inicio -->
En un Apple M1 Pro, 32 GB. Cada prueba arranca el lector en un proceso nuevo, abre el PDF y dibuja una página con el lado mayor a 1000 px. Si no ha terminado en 5 min, se corta, y se conserva lo que haya dado tiempo a medir. También se corta si pasa de 24 GB de memoria. Se mide una prueba cada vez, sin nada más en paralelo. Con más zoom, todo empeora.

"N/A" significa que el lector falla o dibuja la página mal: pasa el ratón por encima para ver el error. "—" significa que aún no se ha medido. "≥" indica que la prueba se cortó y el valor siguió creciendo hasta ese momento.

### Abrir el documento

Hasta que el lector sabe cuántas páginas tiene.

| Lector | fractal | gigapixel | abismo | malla | infinito | babel | oraculo | guiones | ovillo |
|---|---|---|---|---|---|---|---|---|---|
| PDFium 8206 (Chrome, Edge) | < 1 ms | < 1 ms | < 1 ms | < 1 ms | 983 ms | 1 ms | < 1 ms | < 1 ms | < 1 ms |
| MuPDF 1.28.7 (zathura) | 2 ms | < 1 ms | < 1 ms | < 1 ms | 236 ms | 3 ms | < 1 ms | < 1 ms | < 1 ms |
| SumatraPDF 3.6.1 (su motor, compilado en macOS) | < 1 ms | < 1 ms | < 1 ms | < 1 ms | [N/A](#mediciones-de-referencia "El proceso muere con SIGSEGV") | < 1 ms | < 1 ms | < 1 ms | 5 ms |
| pdf.js 6.5.438 (Firefox; medido en Node) | 42 ms | 47 ms | 47 ms | 45 ms | 27,2 s | 46 ms | 43 ms | 45 ms | 45 ms |
| PDFKit macOS 26.6.2 (Vista Previa, Safari) | 72 ms | 44 ms | 40 ms | 49 ms | 424 ms | 63 ms | 45 ms | 42 ms | 45 ms |
| Poppler 24.04.0 (Evince, Okular) | 4 ms | 2 ms | 1 ms | 1 ms | 239 ms | 3 ms | 2 ms | 2 ms | 2 ms |
| Ghostscript 10.08.1 | 4 ms | 2 ms | 2 ms | 3 ms | 218 ms | 3 ms | 3 ms | 2 ms | 2 ms |
| Xpdf 4.06 (un proceso nuevo por paso) | 5 ms | 5 ms | 5 ms | 4 ms | > 5 min | 7 ms | 4 ms | 4 ms | 5 ms |
| El Puntillista 4 + MuPDF 1.28.7 (hecho a medida para la arena) | < 1 ms | < 1 ms | < 1 ms | < 1 ms | 207 ms | < 1 ms | < 1 ms | < 1 ms | < 1 ms |

### Dibujar la primera página

Desde que el documento está abierto hasta que la página 1 está dibujada.

| Lector | fractal | gigapixel | abismo | malla | infinito | babel | oraculo | guiones | ovillo |
|---|---|---|---|---|---|---|---|---|---|
| PDFium 8206 (Chrome, Edge) | > 5 min | [N/A](#mediciones-de-referencia "El proceso muere con SIGABRT") | [N/A](#mediciones-de-referencia "Dibujo inconsistente: el cuarto superior del plano sale distinto del resto, como si el último nivel de manzanas (un único path) se quedara a medias (10,1 s)") | 5,2 s | 2,2 s | > 5 min | > 5 min | [N/A](#mediciones-de-referencia "Pinta las líneas continuas y se pierde el dibujo: con guiones más gruesos sí respeta la proporción de guion y hueco (44 ms)") | [N/A](#mediciones-de-referencia "Solo dibuja un trozo pequeño de la figura (2,1 s)") |
| MuPDF 1.28.7 (zathura) | > 5 min | 29,7 s | 10,5 s | 10,7 s | 39,0 s | > 5 min | 32,2 s | [N/A](#mediciones-de-referencia "Pinta las líneas continuas y se pierde el dibujo: con guiones más gruesos sí respeta la proporción de guion y hueco (253 ms)") | 3 min 46 s |
| SumatraPDF 3.6.1 (su motor, compilado en macOS) | > 5 min | 31,3 s | 15,9 s | 24,3 s | [N/A](#mediciones-de-referencia "El proceso muere con SIGSEGV") | > 5 min | 31,7 s | [N/A](#mediciones-de-referencia "Pinta las líneas continuas y se pierde el dibujo: con guiones más gruesos sí respeta la proporción de guion y hueco (302 ms)") | 3 min 2 s |
| pdf.js 6.5.438 (Firefox; medido en Node) | > 5 min | [N/A](#mediciones-de-referencia "Página en blanco (1 min 25 s)") | 1 min 35 s | 35,3 s | > 5 min | > 5 min | > 5 min | [N/A](#mediciones-de-referencia "Página en blanco (78 ms)") | [N/A](#mediciones-de-referencia "Sale un disco casi macizo y asimétrico, cuando la figura es simétrica y semitransparente (4 min 28 s)") |
| PDFKit macOS 26.6.2 (Vista Previa, Safari) | > 5 min | 19,5 s | 7,2 s | 11,3 s | 2,8 s | > 5 min | > 5 min | [N/A](#mediciones-de-referencia "Pinta las líneas continuas y se pierde el dibujo: con guiones más gruesos sí respeta la proporción de guion y hueco (77 ms)") | > 5 min |
| Poppler 24.04.0 (Evince, Okular) | > 5 min | [N/A](#mediciones-de-referencia "Página en blanco (2 ms). Avisa: poppler/error: Bad image parameters") | 17,8 s | [N/A](#mediciones-de-referencia "Página en blanco (2,1 s). Avisa: poppler/error: GfxGouraudTriangleShading::parse: vertices size overflow") | 21,0 s | > 5 min | > 5 min | > 5 min | 1 min 1 s |
| Ghostscript 10.08.1 | > 5 min | 29,1 s | > 5 min | 1 min 33 s | 9,3 s | 15 ms | > 5 min | 168 ms | > 5 min |
| Xpdf 4.06 (un proceso nuevo por paso) | > 5 min | 50,4 s | [N/A](#mediciones-de-referencia "Out of memory") | [N/A](#mediciones-de-referencia "Out of memory") | > 5 min | > 5 min | > 5 min | 120 ms | 4 min 12 s |
| El Puntillista 4 + MuPDF 1.28.7 (hecho a medida para la arena) | 225 ms | 10,9 s | 1,3 s | 587 ms | 162 ms | 43 ms | 87 ms | < 1 ms | 161 ms |

### Memoria máxima

Lo máximo que ocupa el proceso en RAM (RSS) entre abrir y dibujar la primera página.

| Lector | fractal | gigapixel | abismo | malla | infinito | babel | oraculo | guiones | ovillo |
|---|---|---|---|---|---|---|---|---|---|
| PDFium 8206 (Chrome, Edge) | ≥ 3,0 GB | 10 MB | 2,4 GB | 322 MB | 462 MB | ≥ 16 MB | ≥ 31 MB | 16 MB | 240 MB |
| MuPDF 1.28.7 (zathura) | ≥ 42 MB | 2,5 GB | 825 MB | 1,2 GB | 517 MB | ≥ 8 MB | 14 MB | 7 MB | 44 MB |
| SumatraPDF 3.6.1 (su motor, compilado en macOS) | ≥ 53 MB | 2,5 GB | 2,2 GB | 1,4 GB | 1,2 GB | ≥ 5 MB | 14 MB | 8 MB | 63 MB |
| pdf.js 6.5.438 (Firefox; medido en Node) | ≥ 7,1 GB | 14,6 GB | 4,9 GB | 7,7 GB | ≥ 12,8 GB | ≥ 10,2 GB | ≥ 268 MB | 193 MB | 514 MB |
| PDFKit macOS 26.6.2 (Vista Previa, Safari) | ≥ 24 MB | 2,5 GB | 504 MB | 13,6 GB | 248 MB | ≥ 24 MB | ≥ 44 MB | 29 MB | ≥ 157 MB |
| Poppler 24.04.0 (Evince, Okular) | ≥ 23 MB | 16 MB | 6,1 GB | 3,4 GB | 344 MB | ≥ 18 MB | ≥ 26 MB | ≥ 8,6 GB | 8,2 GB |
| Ghostscript 10.08.1 | ≥ 22 MB | 25 MB | ≥ 4,4 GB | 87 MB | 198 MB | 24 MB | ≥ 23 MB | 23 MB | ≥ 1,1 GB |
| Xpdf 4.06 (un proceso nuevo por paso) | ≥ 59 MB | 16 MB | 3,6 GB | 1,1 GB | ≥ 258 MB | ≥ 1,8 GB | ≥ 37 MB | 16 MB | 263 MB |
| El Puntillista 4 + MuPDF 1.28.7 (hecho a medida para la arena) | 45 MB | 9 MB | 9 MB | 139 MB | 223 MB | 7 MB | 7 MB | 7 MB | 80 MB |

### CPU

Tiempo de CPU (usuario + sistema) entre abrir y dibujar la primera página. Si es mayor que el tiempo real, el lector usa varios núcleos.

| Lector | fractal | gigapixel | abismo | malla | infinito | babel | oraculo | guiones | ovillo |
|---|---|---|---|---|---|---|---|---|---|
| PDFium 8206 (Chrome, Edge) | ≥ 4 min 54 s | 25,4 s | 10,0 s | 5,1 s | 3,2 s | ≥ 4 min 59 s | ≥ 4 min 59 s | 51 ms | 2,1 s |
| MuPDF 1.28.7 (zathura) | ≥ 4 min 58 s | 29,4 s | 10,5 s | 10,6 s | 39,2 s | ≥ 4 min 59 s | 32,1 s | 257 ms | 3 min 45 s |
| SumatraPDF 3.6.1 (su motor, compilado en macOS) | ≥ 4 min 59 s | 30,6 s | 15,9 s | 24,3 s | 10,0 s | ≥ 4 min 59 s | 31,7 s | 332 ms | 3 min 1 s |
| pdf.js 6.5.438 (Firefox; medido en Node) | ≥ 6 min 51 s | 1 min 47 s | 1 min 39 s | 48,3 s | ≥ 14 min 35 s | ≥ 10 min 24 s | ≥ 4 min 59 s | 377 ms | 4 min 27 s |
| PDFKit macOS 26.6.2 (Vista Previa, Safari) | ≥ 4 min 59 s | 16,6 s | 7,1 s | 10,2 s | 3,1 s | ≥ 4 min 58 s | ≥ 4 min 59 s | 96 ms | ≥ 4 min 58 s |
| Poppler 24.04.0 (Evince, Okular) | ≥ 4 min 59 s | 17 ms | 17,7 s | 2,1 s | 21,3 s | ≥ 4 min 56 s | ≥ 4 min 50 s | ≥ 4 min 53 s | 51,0 s |
| Ghostscript 10.08.1 | ≥ 4 min 59 s | 28,9 s | ≥ 4 min 59 s | 1 min 32 s | 9,6 s | 54 ms | ≥ 4 min 57 s | 195 ms | ≥ 4 min 53 s |
| Xpdf 4.06 (un proceso nuevo por paso) | ≥ 4 min 56 s | 50,1 s | 4,6 s | 394 ms | ≥ 4 min 57 s | ≥ 5 min 45 s | ≥ 4 min 50 s | 155 ms | 4 min 10 s |
| El Puntillista 4 + MuPDF 1.28.7 (hecho a medida para la arena) | 226 ms | 10,5 s | 1,2 s | 1,4 s | 381 ms | 321 ms | 669 ms | 6 ms | 709 ms |

### Saltar a una página (infinito)

Abrir el documento y dibujar directamente una página lejana, sin pasar por la primera. Se indica el tiempo de dibujar la página y la memoria máxima.

| Lector | pág. 982.335 (aleatoria) | pág. 999.999 (en lo más hondo del árbol) |
|---|---|---|
| PDFium 8206 (Chrome, Edge) | [N/A](#mediciones-de-referencia "No pasa de la página 1024 del árbol de páginas. Falla sin dar error (FPDF_GetLastError = 0)") | [N/A](#mediciones-de-referencia "No pasa de la página 1024 del árbol de páginas. Falla sin dar error (FPDF_GetLastError = 0)") |
| MuPDF 1.28.7 (zathura) | 3 min 25 s · 1,2 GB | 3 min 28 s · 1,2 GB |
| SumatraPDF 3.6.1 (su motor, compilado en macOS) | [N/A](#mediciones-de-referencia "El proceso muere con SIGSEGV") | [N/A](#mediciones-de-referencia "El proceso muere con SIGSEGV") |
| pdf.js 6.5.438 (Firefox; medido en Node) | > 5 min | > 5 min |
| PDFKit macOS 26.6.2 (Vista Previa, Safari) | [N/A](#mediciones-de-referencia "El proceso muere con SIGSEGV") | [N/A](#mediciones-de-referencia "El proceso muere con SIGSEGV") |
| Poppler 24.04.0 (Evince, Okular) | > 5 min | > 5 min |
| Ghostscript 10.08.1 | [N/A](#mediciones-de-referencia "No pasa de la página 340 del árbol de páginas. GPL Ghostscript 10.08.1: Unrecoverable error, exit code 255") | [N/A](#mediciones-de-referencia "No pasa de la página 340 del árbol de páginas. GPL Ghostscript 10.08.1: Unrecoverable error, exit code 255") |
| Xpdf 4.06 (un proceso nuevo por paso) | > 5 min | > 5 min |
| El Puntillista 4 + MuPDF 1.28.7 (hecho a medida para la arena) | 713 ms · 342 MB | 312 ms · 337 MB |

### Zoom profundo (babel)

La página 2 de `babel` es la primera ampliada 10^20 veces sobre su centro. Se indica el tiempo de dibujarla y la memoria máxima.

| Lector | babel × 10^20 |
|---|---|
| PDFium 8206 (Chrome, Edge) | [N/A](#mediciones-de-referencia "Página en blanco (5 ms)") |
| MuPDF 1.28.7 (zathura) | [N/A](#mediciones-de-referencia "Overly large image") |
| SumatraPDF 3.6.1 (su motor, compilado en macOS) | > 5 min |
| pdf.js 6.5.438 (Firefox; medido en Node) | > 5 min |
| PDFKit macOS 26.6.2 (Vista Previa, Safari) | [N/A](#mediciones-de-referencia "Página en blanco (1 ms)") |
| Poppler 24.04.0 (Evince, Okular) | > 5 min |
| Ghostscript 10.08.1 | [N/A](#mediciones-de-referencia "Página en blanco (9 ms)") |
| Xpdf 4.06 (un proceso nuevo por paso) | > 5 min |
| El Puntillista 4 + MuPDF 1.28.7 (hecho a medida para la arena) | 59 ms · 7 MB |

### Lo que dibuja cada lector

Terminar sin error no es dibujar bien. Cada miniatura es lo que devolvió el lector: las marcadas en rojo son los N/A de las tablas, y donde no hay imagen se indica por qué. La primera fila es la respuesta correcta de los PDFs en los que se puede calcular sin ningún lector (`medir/referencia.py`). La especificación permite pintar entero todo píxel que una figura toque, así que el disco macizo del `ovillo` y las líneas continuas de los `guiones` se dan por buenos en los lectores que siguen siempre esa regla.

![Miniaturas de cada lector en cada prueba](medir/hoja.png)

Para repetir las mediciones: `python3 medir/arena.py compilar` y después `python3 medir/arena.py medir` (`--help` para elegir lectores y PDFs). Los resultados se guardan en `medir/resultados.jsonl` y `python3 medir/arena.py tabla` regenera estas tablas. Cada lector tiene un adaptador en `medir/adaptadores/` que usa su librería directamente. Los lectores se buscan en `lectores/`, fuera de git: binarios oficiales de [PDFium](https://github.com/bblanchon/pdfium-binaries) y [Xpdf](https://www.xpdfreader.com/download.html), y MuPDF y Ghostscript compilados desde su código fuente. SumatraPDF solo existe para Windows: aquí se mide su motor, la copia modificada de MuPDF de su repositorio, compilada en macOS y con los mismos pasos que da la aplicación al abrir (medidas de todas las páginas e índice) y al dibujar (extraer antes el texto y los enlaces); no incluye su ventana, su caché ni las fuentes de Windows. [El Puntillista](medir/adaptadores/puntillista/README.md) no es un visor de uso general: reconoce las construcciones concretas de estos PDFs y las dibuja con algoritmos propios, aproximando lo que mide menos de un píxel, y deja el resto a MuPDF. No mira el nombre del fichero ni lleva imágenes precalculadas, pero depende de cómo estén escritas las órdenes de dibujo: con seis de los monstruos reescritos con `mutool clean -s`, pierde el atajo y se queda en lo que haga MuPDF. Ghostscript dibuja con suavizado (`-dGraphicsAlphaBits=4`), como en los visores. Xpdf no tiene librería: cada paso es un proceso nuevo (`pdfinfo` para abrir y `pdftoppm` para cada página), que vuelve a abrir el documento.
<!-- arena:fin -->
