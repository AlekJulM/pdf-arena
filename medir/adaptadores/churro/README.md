# Churro

Lector de PDF en **PHP puro**, escrito para la arena por la única razón de que nadie lo esperaba.
Todo el código es propio: analizador de PDF, rasterizador, intérprete de contenidos y
compilador de funciones. La única pieza ajena es `zlib`, que viene con PHP (`gzuncompress`, `inflate_add`).
No usa GD, Imagick, FFI ni ninguna librería de dibujo. Necesita PHP con `zlib`, y solo se ha probado con PHP 8.6.0; con `pcntl`
reparte el trabajo entre los núcleos, y sin ella lo hace en un solo proceso.

Se registra en `arena.py` si hay `php` en el PATH; no hay nada que compilar.

## Qué hace

| Fichero | Qué resuelve |
|---|---|
| `Pdf.php` | Xref clásica y por streams, object streams, Flate en streaming, árbol de páginas recorrido sin recursión (atributos heredados, `Rotate`, `UserUnit`) |
| `Raster.php` | Cobertura exacta por área con signo; trazos con uniones y remates; guiones más finos que un píxel como tono medio; estimador de cobertura para miles de formas finísimas superpuestas |
| `Interp.php` | Estado gráfico, capas con grupos de transparencia aislados, modos de mezcla, máscaras de luminancia, recortes, formularios, imágenes y sombreados tipo 1, 2 y 3 |
| `Funcion.php`, `Bucle.php` | Funciones tipo 0, 2, 3 y 4. Las de tipo 4 se compilan a PHP; los bloques repetidos (el Mandelbrot desenrollado) se reconocen de forma simbólica y se convierten en un bucle |
| `Patrones.php` | Patrones de mosaico: se dibuja una celda a la resolución del dispositivo y se muestrea; si la celda es menor que un píxel se usa su color medio |
| `Paralelo.php` | `pcntl_fork` y sockets para repartir los sombreados caros |
| `churro.php` | El adaptador, con el protocolo de `comun.h` |

## Qué no hace (y lo dice)

- **Sombreado tipo 5 (malla de Gouraud):** da error en la página en vez de dibujar algo falso. La malla es N/A.
- **Patrones con celdas de más de 2048 px:** no se dibujan, así que el zoom de 10^20 de babel queda en blanco, con un aviso por stderr.
- **Texto:** no tiene fuentes. Cada rótulo es una caja con la tinta media que le corresponde; sirve para el tono, no para leer.
- **Imágenes:** solo ejes alineados, 8 bits, gris o RGB. Las del gigapixel se leen en streaming y se muestrean sin cargar la imagen.
- **Fractal:** no lo termina. A profundidad 11 se corta por tiempo.
- Filtros: solo Flate (con predictores) y ASCIIHex. Sin cifrado, JPEG, JBIG2, LZW ni ASCII85.

## Trampas del generador que ya resuelve

Es lo que encontró con los PDFs de semilla; ninguna depende de una semilla concreta: comentarios dentro de una
referencia indirecta (`8 %…\n0 R`), contenidos partidos en varios streams con operandos o arrays cortados entre
ellos, `cm` partidas, `re` escrita como vértices, objetos en object streams.

## Es una aproximación, no un atajo

No reconoce ningún PDF por su forma ni por su semilla: lee lo que dice el fichero. Las simplificaciones
(color medio de lo que mide menos de un píxel, texturas con 4× de sobremuestreo) están documentadas arriba y son
políticas de dibujo, no atajos para esta prueba.
