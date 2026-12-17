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

Cada vez que ejecutas `generar.py`, los PDFs salen escritos de otra forma: otros nombres, otro orden, otros operadores
equivalentes, los mismos números con otras cifras. El dibujo no cambia. ¿Por qué? Para que nadie venga a hacerse el listo
con un lector que reconoce los ficheros en vez de leerlos.

Las pruebas las ejecuto yo, cada ronda con una semilla al azar que no se publica hasta que están los resultados. Con
`--semilla N` repites unos PDFs concretos, y eso sirve para depurar, nada más. Adaptar el código a una semilla concreta
(o a la forma en que escribe `generar.py`) es hacer trampas, y un PR así no entra. Tu lector tiene que dibujar bien los
PDFs salgan con la semilla que salgan.

Para añadir [El Puntillista](medir/adaptadores/puntillista/README.md) a la arena basta con compilarlo junto a MuPDF.

## Los monstruos

| Fichero | Peso | Qué ataca |
|---|---|---|
| `singularidad_fractal.pdf` | 23 KB | 11 niveles de Form XObjects anidados: 48,8 millones de rosetas, 29.000 millones de curvas Bézier y 12 millones de grupos de transparencia, con modos de fusión, máscaras suaves y un sombreado con función PostScript que se evalúa por píxel. |
| `singularidad_gigapixel.pdf` | 2,5 GB | Una imagen RGB de 46.341 × 46.341 px: más de 2^31 píxeles (desborda contadores de 32 bits), 6 GB sin comprimir. |
| `singularidad_abismo.pdf` | 100 MB | Una página de 381 km × 381 km (`/UserUnit 75000`, el máximo de la especificación). Plano urbano en quadtree con detalle a todos los niveles de zoom: 1,4 millones de manzanas en un único path, 1 millón de edificios y 1,4 millones de rótulos. Una cadena de zoom baja hasta celdas de ~0,1 mm, donde la precisión float32 deja de servir. |
| `singularidad_malla.pdf` | 106 MB | 36 millones de triángulos en dos sombreados de malla de Gouraud plegados sobre sí mismos; uno sirve además de máscara de luminancia del otro. |
| `singularidad_infinito.pdf` | 330 MB | 1.000.000 de páginas en un laberinto: árbol de páginas de 1.000.000 de niveles de profundidad, diccionarios comprimidos en object streams repartidos al azar, `/MediaBox`, `/Rotate` y `/Resources` heredados de nodos lejanos, un fractal distinto en cada página, tamaños de 30 × 30 pt a 381 km y 1.000.000 de marcadores. |
| `singularidad_babel.pdf` | 53 KB | Patrones de mosaico dentro de patrones de mosaico, 42 niveles: 10^84 celdas, más que átomos hay en el universo observable. Las últimas son más pequeñas que la longitud de Planck. Cada nivel usa dos patrones del siguiente, así que dibujar una sola celda de cada uno tampoco te salva: son 2^42 caminos. La página 2 es la primera ampliada 10^20 veces. |
| `singularidad_oraculo.pdf` | 15 KB | Un conjunto de Mandelbrot que calcula el propio PDF: una función PostScript sin bucles, con 10.000 iteraciones desenrolladas (más de 410.000 operadores), que se evalúa en cada píxel y otra vez con cada zoom. |
| `singularidad_guiones.pdf` | 23 KB | 999 líneas discontinuas con guiones de una millonésima de punto: 10^13 guiones. La proporción de guion y hueco cambia de una línea a otra y forma un dibujo; quien pinte la línea continua lo pierde. |
| `singularidad_ovillo.pdf` | 8 MB | Un único path relleno con 1.000.002 aristas que cruzan la página de lado a lado y se cortan entre sí: 333.334 agujas mucho más finas que un píxel. |

`babel`, `oraculo`, `guiones` y `ovillo` castigan la fuerza bruta, pero un lector listo puede con ellos: su respuesta correcta se calcula en `medir/referencia.py`, con numpy y sin ningún lector de PDF, en menos de un minuto los cuatro. No hay excusas.

## Mediciones de referencia

<!-- arena:inicio -->
En un Apple M1 Pro, 32 GB. Cada prueba arranca el lector en un proceso nuevo, abre el PDF y dibuja una página con el lado mayor a 1000 px. Si no ha terminado en 5 min, se corta, y se conserva lo que haya dado tiempo a medir. También se corta si pasa de 24 GB de memoria. Se mide una prueba cada vez, sin nada más en paralelo. Con más zoom, todo empeora.

Cada ronda usa PDFs recién escritos con una semilla nueva, que no se conoce hasta que se publican los resultados: la semilla de esta ronda es `860008013`. El dibujo y la dificultad son siempre los mismos, pero cambian los nombres, el orden, los operadores y los números con los que está escrito. Reconocer el fichero no sirve: hay que entenderlo.

"N/A" significa que el lector falla o dibuja la página mal: pasa el ratón por encima para ver el error. "—" significa que aún no se ha medido. "≥" indica que la prueba se cortó y el valor siguió creciendo hasta ese momento.

### Abrir el documento

Hasta que el lector sabe cuántas páginas tiene.

| Lector | fractal | gigapixel | abismo | malla | infinito | babel | oraculo | guiones | ovillo |
|---|---|---|---|---|---|---|---|---|---|
| PDFium 8206 (Chrome, Edge) | 1 ms | < 1 ms | < 1 ms | < 1 ms | 1,2 s | < 1 ms | < 1 ms | < 1 ms | < 1 ms |
| MuPDF 1.28.7 (zathura) | 3 ms | < 1 ms | < 1 ms | < 1 ms | 275 ms | < 1 ms | < 1 ms | < 1 ms | < 1 ms |
| SumatraPDF 3.6.1 (su motor, compilado en macOS) | < 1 ms | < 1 ms | < 1 ms | < 1 ms | [N/A](#mediciones-de-referencia "El proceso muere con SIGSEGV") | < 1 ms | < 1 ms | 1 ms | 6 ms |
| pdf.js 6.5.438 (Firefox; medido en Node) | 51 ms | 58 ms | 50 ms | 51 ms | 30,3 s | 45 ms | 47 ms | 46 ms | 45 ms |
| PDFKit macOS 26.6.2 (Vista Previa, Safari) | 65 ms | 47 ms | 55 ms | 56 ms | 457 ms | 45 ms | 51 ms | 49 ms | 48 ms |
| Poppler 24.04.0 (Evince, Okular) | 4 ms | 2 ms | 1 ms | 2 ms | 293 ms | 1 ms | 2 ms | 2 ms | 2 ms |
| Ghostscript 10.08.1 | 3 ms | 2 ms | 2 ms | 2 ms | 254 ms | 2 ms | 3 ms | 3 ms | 3 ms |
| Xpdf 4.06 (un proceso nuevo por paso) | 8 ms | 6 ms | 5 ms | 5 ms | > 5 min | 9 ms | 5 ms | 4 ms | 5 ms |
| El Puntillista 4 + MuPDF 1.28.7 (hecho a medida para la arena) | 2 ms | 2 ms | < 1 ms | < 1 ms | 212 ms | < 1 ms | < 1 ms | < 1 ms | < 1 ms |
| LaminaPDF 0.1.0 | < 1 ms | < 1 ms | < 1 ms | < 1 ms | 2,3 s | < 1 ms | < 1 ms | < 1 ms | < 1 ms |
| Quijote 1 + MuPDF 1.28.7 (MuPDF más motores propios contra los molinos de viento) | < 1 ms | < 1 ms | < 1 ms | < 1 ms | 92 ms | < 1 ms | < 1 ms | < 1 ms | < 1 ms |
| Sioyek 2.0.0 (su motor, MuPDF 1.20.0, con sus pasos) | < 1 ms | < 1 ms | < 1 ms | < 1 ms | [N/A](#mediciones-de-referencia "El proceso muere con SIGSEGV") | < 1 ms | < 1 ms | < 1 ms | < 1 ms |

### Dibujar la primera página

Desde que el documento está abierto hasta que la página 1 está dibujada.

| Lector | fractal | gigapixel | abismo | malla | infinito | babel | oraculo | guiones | ovillo |
|---|---|---|---|---|---|---|---|---|---|
| PDFium 8206 (Chrome, Edge) | [N/A](#mediciones-de-referencia "Pasa de 24 GB de memoria y se corta") | [N/A](#mediciones-de-referencia "El proceso muere con SIGABRT") | [N/A](#mediciones-de-referencia "Dibujo inconsistente: el cuarto superior del plano sale distinto del resto, como si el último nivel de manzanas (un único path) se quedara a medias (10,3 s)") | 5,2 s | 2,3 s | > 5 min | > 5 min | [N/A](#mediciones-de-referencia "Pinta las líneas continuas y se pierde el dibujo: con guiones más gruesos sí respeta la proporción de guion y hueco (46 ms)") | [N/A](#mediciones-de-referencia "Solo dibuja un trozo pequeño de la figura (2,1 s)") |
| MuPDF 1.28.7 (zathura) | > 5 min | 29,3 s | 11,6 s | 10,8 s | 43,1 s | > 5 min | 37,7 s | [N/A](#mediciones-de-referencia "Pinta las líneas continuas y se pierde el dibujo: con guiones más gruesos sí respeta la proporción de guion y hueco (269 ms)") | 3 min 45 s |
| SumatraPDF 3.6.1 (su motor, compilado en macOS) | > 5 min | 31,3 s | 17,8 s | 26,3 s | [N/A](#mediciones-de-referencia "El proceso muere con SIGSEGV") | > 5 min | 37,0 s | [N/A](#mediciones-de-referencia "Pinta las líneas continuas y se pierde el dibujo: con guiones más gruesos sí respeta la proporción de guion y hueco (328 ms)") | 3 min 45 s |
| pdf.js 6.5.438 (Firefox; medido en Node) | [N/A](#mediciones-de-referencia "Pasa de 24 GB de memoria y se corta") | [N/A](#mediciones-de-referencia "Página en blanco (1 min 21 s)") | 1 min 42 s | 38,9 s | [N/A](#mediciones-de-referencia "Pasa de 24 GB de memoria y se corta") | > 5 min | > 5 min | [N/A](#mediciones-de-referencia "Página en blanco (78 ms)") | [N/A](#mediciones-de-referencia "Sale un disco casi macizo y asimétrico, cuando la figura es simétrica y semitransparente (4 min 27 s)") |
| PDFKit macOS 26.6.2 (Vista Previa, Safari) | > 5 min | 19,4 s | 7,7 s | 15,4 s | 3,0 s | > 5 min | > 5 min | [N/A](#mediciones-de-referencia "Pinta las líneas continuas y se pierde el dibujo: con guiones más gruesos sí respeta la proporción de guion y hueco (86 ms)") | > 5 min |
| Poppler 24.04.0 (Evince, Okular) | > 5 min | [N/A](#mediciones-de-referencia "Página en blanco (2 ms). Avisa: poppler/error (2660459461): Bad image parameters") | 20,4 s | [N/A](#mediciones-de-referencia "Página en blanco (2,2 s). Avisa: poppler/error: GfxGouraudTriangleShading::parse: vertices size overflow") | 23,3 s | > 5 min | > 5 min | > 5 min | 1 min 3 s |
| Ghostscript 10.08.1 | > 5 min | 30,4 s | > 5 min | 1 min 37 s | 10,4 s | 15 ms | > 5 min | 176 ms | > 5 min |
| Xpdf 4.06 (un proceso nuevo por paso) | > 5 min | 52,3 s | [N/A](#mediciones-de-referencia "Out of memory") | [N/A](#mediciones-de-referencia "Out of memory") | > 5 min | > 5 min | > 5 min | 134 ms | 4 min 41 s |
| El Puntillista 4 + MuPDF 1.28.7 (hecho a medida para la arena) | > 5 min | 18,6 s | 10,9 s | 10,6 s | 40,6 s | > 5 min | 37,4 s | [N/A](#mediciones-de-referencia "Pinta las líneas continuas y se pierde el dibujo: con guiones más gruesos sí respeta la proporción de guion y hueco (262 ms)") | 3 min 42 s |
| LaminaPDF 0.1.0 | 1,9 s | 6,2 s | 3,2 s | 1,1 s | 140 ms | 7 ms | 4,9 s | 11 ms | 1,1 s |
| Quijote 1 + MuPDF 1.28.7 (MuPDF más motores propios contra los molinos de viento) | 114 ms | 5,3 s | 974 ms | 382 ms | 52 ms | 4 ms | 113 ms | 3 ms | 168 ms |
| Sioyek 2.0.0 (su motor, MuPDF 1.20.0, con sus pasos) | > 5 min | 33,5 s | 13,7 s | 10,5 s | [N/A](#mediciones-de-referencia "Desborda la pila del hilo principal al abrir: MuPDF 1.20 recorre el árbol de páginas con recursión. El proceso muere con SIGSEGV") | > 5 min | [N/A](#mediciones-de-referencia "Evalúa la función en una rejilla gruesa e interpola: el borde del conjunto sale borroso, a bloques, y se pierden los filamentos y los discos pequeños (2,5 s)") | [N/A](#mediciones-de-referencia "Pinta las líneas continuas y se pierde el dibujo: con guiones más gruesos sí respeta la proporción de guion y hueco (325 ms)") | 3 min 17 s |

### Memoria máxima

Lo máximo que ocupa el proceso en RAM (RSS) entre abrir y dibujar la primera página.

| Lector | fractal | gigapixel | abismo | malla | infinito | babel | oraculo | guiones | ovillo |
|---|---|---|---|---|---|---|---|---|---|
| PDFium 8206 (Chrome, Edge) | ≥ 3,5 GB | 10 MB | 2,8 GB | 322 MB | 468 MB | ≥ 16 MB | ≥ 32 MB | 16 MB | 237 MB |
| MuPDF 1.28.7 (zathura) | ≥ 41 MB | 2,5 GB | 991 MB | 1,2 GB | 517 MB | ≥ 8 MB | 14 MB | 7 MB | 44 MB |
| SumatraPDF 3.6.1 (su motor, compilado en macOS) | ≥ 53 MB | 2,5 GB | 2,2 GB | 1,4 GB | 1,2 GB | ≥ 5 MB | 15 MB | 8 MB | 62 MB |
| pdf.js 6.5.438 (Firefox; medido en Node) | ≥ 6,0 GB | 9,7 GB | 5,3 GB | 7,8 GB | ≥ 10,1 GB | ≥ 12,2 GB | ≥ 262 MB | 194 MB | 552 MB |
| PDFKit macOS 26.6.2 (Vista Previa, Safari) | ≥ 24 MB | 2,5 GB | 512 MB | 9,5 GB | 251 MB | ≥ 24 MB | ≥ 44 MB | 29 MB | ≥ 154 MB |
| Poppler 24.04.0 (Evince, Okular) | ≥ 23 MB | 17 MB | 5,9 GB | 1,7 GB | 345 MB | ≥ 19 MB | ≥ 28 MB | ≥ 6,8 GB | 9,0 GB |
| Ghostscript 10.08.1 | ≥ 22 MB | 24 MB | ≥ 4,9 GB | 87 MB | 199 MB | 26 MB | ≥ 25 MB | 25 MB | ≥ 1,1 GB |
| Xpdf 4.06 (un proceso nuevo por paso) | ≥ 61 MB | 16 MB | 4,2 GB | 1,1 GB | ≥ 255 MB | ≥ 1,5 GB | ≥ 36 MB | 16 MB | 262 MB |
| El Puntillista 4 + MuPDF 1.28.7 (hecho a medida para la arena) | ≥ 39 MB | 2,5 GB | 846 MB | 1,2 GB | 231 MB | ≥ 8 MB | 13 MB | 7 MB | 46 MB |
| LaminaPDF 0.1.0 | 49 MB | 2,7 GB | 581 MB | 438 MB | 597 MB | 12 MB | 33 MB | 26 MB | 164 MB |
| Quijote 1 + MuPDF 1.28.7 (MuPDF más motores propios contra los molinos de viento) | 33 MB | 57 MB | 176 MB | 144 MB | 121 MB | 14 MB | 26 MB | 12 MB | 80 MB |
| Sioyek 2.0.0 (su motor, MuPDF 1.20.0, con sus pasos) | ≥ 23 MB | 2,5 GB | 2,2 GB | 1,1 GB | 1,5 GB | ≥ 10 MB | 22 MB | 8 MB | 51 MB |

### CPU

Tiempo de CPU (usuario + sistema) entre abrir y dibujar la primera página. Si es mayor que el tiempo real, el lector usa varios núcleos.

| Lector | fractal | gigapixel | abismo | malla | infinito | babel | oraculo | guiones | ovillo |
|---|---|---|---|---|---|---|---|---|---|
| PDFium 8206 (Chrome, Edge) | ≥ 4 min 8 s | 25,9 s | 10,4 s | 5,2 s | 3,5 s | ≥ 4 min 58 s | ≥ 4 min 50 s | 54 ms | 2,1 s |
| MuPDF 1.28.7 (zathura) | ≥ 4 min 58 s | 29,1 s | 11,4 s | 10,7 s | 42,1 s | ≥ 4 min 57 s | 37,3 s | 274 ms | 3 min 40 s |
| SumatraPDF 3.6.1 (su motor, compilado en macOS) | ≥ 4 min 58 s | 30,4 s | 17,7 s | 26,1 s | 11,3 s | ≥ 4 min 58 s | 36,8 s | 362 ms | 3 min 40 s |
| pdf.js 6.5.438 (Firefox; medido en Node) | ≥ 1 min 40 s | 1 min 46 s | 1 min 47 s | 51,2 s | ≥ 9 min 43 s | ≥ 8 min 28 s | ≥ 4 min 58 s | 386 ms | 4 min 20 s |
| PDFKit macOS 26.6.2 (Vista Previa, Safari) | ≥ 4 min 58 s | 17,0 s | 7,7 s | 12,3 s | 3,3 s | ≥ 4 min 58 s | ≥ 4 min 57 s | 108 ms | ≥ 4 min 57 s |
| Poppler 24.04.0 (Evince, Okular) | ≥ 4 min 58 s | 20 ms | 20,3 s | 2,2 s | 23,4 s | ≥ 4 min 58 s | ≥ 4 min 58 s | ≥ 4 min 56 s | 52,1 s |
| Ghostscript 10.08.1 | ≥ 4 min 58 s | 30,1 s | ≥ 4 min 50 s | 1 min 36 s | 10,7 s | 45 ms | ≥ 4 min 58 s | 203 ms | ≥ 4 min 54 s |
| Xpdf 4.06 (un proceso nuevo por paso) | ≥ 5 min 4 s | 52,0 s | 4,9 s | 416 ms | ≥ 4 min 58 s | ≥ 6 min 2 s | ≥ 4 min 58 s | 177 ms | 4 min 28 s |
| El Puntillista 4 + MuPDF 1.28.7 (hecho a medida para la arena) | ≥ 4 min 58 s | 18,5 s | 10,8 s | 10,6 s | 40,6 s | ≥ 4 min 58 s | 37,1 s | 265 ms | 3 min 35 s |
| LaminaPDF 0.1.0 | 10,0 s | 28,9 s | 8,9 s | 2,4 s | 2,6 s | 61 ms | 27,4 s | 57 ms | 5,9 s |
| Quijote 1 + MuPDF 1.28.7 (MuPDF más motores propios contra los molinos de viento) | 113 ms | 21,3 s | 3,0 s | 1,8 s | 143 ms | 13 ms | 530 ms | 15 ms | 850 ms |
| Sioyek 2.0.0 (su motor, MuPDF 1.20.0, con sus pasos) | ≥ 9 min 21 s | 35,6 s | 20,4 s | 10,6 s | 54,0 s | ≥ 8 min 46 s | 5,0 s | 332 ms | 3 min 16 s |

### Saltar a una página (infinito)

Abrir el documento y dibujar directamente una página lejana, sin pasar por la primera. Se indica el tiempo de dibujar la página y la memoria máxima.

| Lector | pág. 982.335 (aleatoria) | pág. 999.999 (en lo más hondo del árbol) |
|---|---|---|
| PDFium 8206 (Chrome, Edge) | [N/A](#mediciones-de-referencia "No pasa de la página 1024 del árbol de páginas. Falla sin dar error (FPDF_GetLastError = 0)") | [N/A](#mediciones-de-referencia "No pasa de la página 1024 del árbol de páginas. Falla sin dar error (FPDF_GetLastError = 0)") |
| MuPDF 1.28.7 (zathura) | 3 min 39 s · 1,2 GB | 3 min 41 s · 1,2 GB |
| SumatraPDF 3.6.1 (su motor, compilado en macOS) | [N/A](#mediciones-de-referencia "El proceso muere con SIGSEGV") | [N/A](#mediciones-de-referencia "El proceso muere con SIGSEGV") |
| pdf.js 6.5.438 (Firefox; medido en Node) | [N/A](#mediciones-de-referencia "Pasa de 24 GB de memoria y se corta") | [N/A](#mediciones-de-referencia "Pasa de 24 GB de memoria y se corta") |
| PDFKit macOS 26.6.2 (Vista Previa, Safari) | [N/A](#mediciones-de-referencia "El proceso muere con SIGSEGV") | [N/A](#mediciones-de-referencia "El proceso muere con SIGSEGV") |
| Poppler 24.04.0 (Evince, Okular) | > 5 min | > 5 min |
| Ghostscript 10.08.1 | [N/A](#mediciones-de-referencia "No pasa de la página 340 del árbol de páginas. GPL Ghostscript 10.08.1: Unrecoverable error, exit code 255") | [N/A](#mediciones-de-referencia "No pasa de la página 340 del árbol de páginas. GPL Ghostscript 10.08.1: Unrecoverable error, exit code 255") |
| Xpdf 4.06 (un proceso nuevo por paso) | > 5 min | > 5 min |
| El Puntillista 4 + MuPDF 1.28.7 (hecho a medida para la arena) | 3 min 38 s · 1,3 GB | 3 min 44 s · 1,3 GB |
| LaminaPDF 0.1.0 | 134 ms · 597 MB | 127 ms · 596 MB |
| Quijote 1 + MuPDF 1.28.7 (MuPDF más motores propios contra los molinos de viento) | 411 ms · 177 MB | 328 ms · 172 MB |
| Sioyek 2.0.0 (su motor, MuPDF 1.20.0, con sus pasos) | [N/A](#mediciones-de-referencia "Desborda la pila del hilo principal al abrir: MuPDF 1.20 recorre el árbol de páginas con recursión. El proceso muere con SIGSEGV") | [N/A](#mediciones-de-referencia "Desborda la pila del hilo principal al abrir: MuPDF 1.20 recorre el árbol de páginas con recursión. El proceso muere con SIGSEGV") |

### Zoom profundo (babel)

La página 2 de `babel` es la primera ampliada 10^20 veces sobre su centro. Se indica el tiempo de dibujarla y la memoria máxima.

| Lector | babel × 10^20 |
|---|---|
| PDFium 8206 (Chrome, Edge) | [N/A](#mediciones-de-referencia "Página en blanco (5 ms)") |
| MuPDF 1.28.7 (zathura) | [N/A](#mediciones-de-referencia "Overly large image") |
| SumatraPDF 3.6.1 (su motor, compilado en macOS) | > 5 min |
| pdf.js 6.5.438 (Firefox; medido en Node) | > 5 min |
| PDFKit macOS 26.6.2 (Vista Previa, Safari) | [N/A](#mediciones-de-referencia "Página en blanco (2 ms)") |
| Poppler 24.04.0 (Evince, Okular) | > 5 min |
| Ghostscript 10.08.1 | [N/A](#mediciones-de-referencia "Página en blanco (9 ms)") |
| Xpdf 4.06 (un proceso nuevo por paso) | > 5 min |
| El Puntillista 4 + MuPDF 1.28.7 (hecho a medida para la arena) | [N/A](#mediciones-de-referencia "Overly large image") |
| LaminaPDF 0.1.0 | 85 ms · 186 MB |
| Quijote 1 + MuPDF 1.28.7 (MuPDF más motores propios contra los molinos de viento) | 54 ms · 16 MB |
| Sioyek 2.0.0 (su motor, MuPDF 1.20.0, con sus pasos) | [N/A](#mediciones-de-referencia "malloc of 4503599627370496 bytes failed") |

### Lo que dibuja cada lector

Terminar sin error no es dibujar bien. Cada miniatura es lo que devolvió el lector: las marcadas en rojo son los N/A de las tablas, y donde no hay imagen se indica por qué. La primera fila es la respuesta correcta de los PDFs en los que se puede calcular sin ningún lector (`medir/referencia.py`). La especificación permite pintar entero todo píxel que una figura toque, así que el disco macizo del `ovillo` y las líneas continuas de los `guiones` se dan por buenos en los lectores que siguen siempre esa regla.

![Miniaturas de cada lector en cada prueba](medir/hoja.png)

Para repetir las mediciones: `python3 generar.py todos --semilla 860008013`, `python3 medir/arena.py compilar` y `python3 medir/arena.py medir` (`--help` para elegir lectores y PDFs). `python3 medir/arena.py ronda` hace una ronda completa con una semilla nueva. Los resultados se guardan en `medir/resultados.jsonl` y `python3 medir/arena.py tabla` regenera estas tablas. Cada lector tiene un adaptador en `medir/adaptadores/` que usa su librería directamente. Los lectores se buscan en `lectores/`, fuera de git: binarios oficiales de [PDFium](https://github.com/bblanchon/pdfium-binaries) y [Xpdf](https://www.xpdfreader.com/download.html), y MuPDF y Ghostscript compilados desde su código fuente. SumatraPDF solo existe para Windows: aquí se mide su motor, la copia modificada de MuPDF de su repositorio, compilada en macOS y con los mismos pasos que da la aplicación al abrir (medidas de todas las páginas e índice) y al dibujar (extraer antes el texto y los enlaces); no incluye su ventana, su caché ni las fuentes de Windows. Sioyek, igual: su versión publicada (2.0.0) usa MuPDF 1.20.0, y se mide con los pasos que da la aplicación al abrir (la página central, el índice) y, a la vez que dibuja, con sus hilos de fondo, que reabren el documento para medir todas las páginas y extraer todo el texto, y calculan el MD5 del fichero. [El Puntillista](medir/adaptadores/puntillista/README.md) no es un visor de uso general: reconoce las construcciones concretas de estos PDFs, tal como los escribía `generar.py` antes de la semilla, y las dibuja con algoritmos propios; el resto se lo deja a MuPDF. Con los PDFs de semilla no reconoce ninguna y todo lo dibuja MuPDF. [LaminaPDF](https://github.com/SecureCMD/laminapdf) lo descarga y compila CMake desde su repositorio, en la versión fijada en su adaptador; dibuja con todos los núcleos. [Quijote](medir/adaptadores/quijote/README.md) dibuja con motores propios lo que a un rasterizador corriente le cuesta minutos (geometría más fina que un píxel, patrones anidados, funciones larguísimas, imágenes y mallas enormes) y deja el resto a MuPDF; también reparte el trabajo entre todos los núcleos. Ghostscript dibuja con suavizado (`-dGraphicsAlphaBits=4`), como en los visores. Xpdf no tiene librería: cada paso es un proceso nuevo (`pdfinfo` para abrir y `pdftoppm` para cada página), que vuelve a abrir el documento.
<!-- arena:fin -->
