# Quijote

Lector en C11 sobre MuPDF 1.28.7. Quijote elige cómo dibujar cada página a partir de sus
operadores y recursos, sin consultar el nombre del archivo. Lo que a un rasterizador corriente le cuesta minutos
(geometría más fina que un píxel, patrones anidados, funciones larguísimas, imágenes y mallas
enormes) lo calcula un motor propio; todo lo demás lo dibuja MuPDF.

## Cómo decide

Cada página sigue la primera ruta que pueda con ella:

1. **Ruta vectorial** (`motor.c`). Un intérprete propio del contenido, con su estado gráfico. La
   toma si la página solo usa lo que sabe pintar y además pesa: muchos segmentos, figuras más
   finas que un píxel, guiones invisibles, o un patrón, un sombreado o una imagen de los que tiene
   motor. Los contenidos de más de 1 MB se leen por lotes, sin tenerlos nunca enteros en memoria.
2. **Puente** (`puente.c`). MuPDF interpreta la página sobre una copia mínima del documento en la
   que los recursos pesados se han cambiado por testigos de 1 × 1. Cuando MuPDF va a pintar uno,
   un dispositivo intermedio lo sustituye por la textura calculada para ese sitio y ese tamaño.
   Mezclas, máscaras, recortes y texto siguen siendo cosa de MuPDF.
3. **MuPDF sobre el fichero original**, si el analizador propio no entiende el documento (una
   xref rota, un filtro que no tiene).

Los motores, que usan las dos primeras rutas:

| Fichero | Qué resuelve |
|---|---|
| `inflar.c` | Deflate propio, con descompresión en paralelo de un único stream (tramos que empiezan en un bloque encontrado a ciegas y se cosen después) |
| `imagen.c` | Imágenes de más de 16 Mpx: media por cajas mientras se descomprime |
| `sombra.c`, `funcion.c` | Sombreado tipo 1 evaluado en el centro de cada píxel; las funciones tipo 4 se compilan (los bloques repetidos se vuelven un bucle). Mallas tipo 5 en streaming |
| `patron.c` | Patrones de mosaico anidados, por muestreo en doble precisión: el coste depende de los niveles que se ven, no de las celdas que hay |
| `motor.c`, `raster.c` | Caminos con millones de segmentos, trazos y rellenos más finos que un píxel (por área cubierta), guiones más cortos que un píxel (por su proporción), texto diminuto (por el área de tinta de cada glifo) |
| `puente.c` | Formularios en cascada: cada grupo de transparencia aislado que se repite se dibuja una vez, a su tamaño en pantalla, y se reutiliza |
| `fichero.c`, `objetos.c`, `arbol.c` | Analizador de PDF: xref clásica y en stream, object streams, árbol de páginas de cualquier forma |

Por ejemplo, dos páginas pueden pedir la misma trama con `0 J` explícito o con el valor por
defecto. El intérprete obtiene la misma proporción de tinta en ambos casos. Las pruebas también
varían los espacios, el orden de las claves y los números de objeto.

## Compilar y usar

Con las bibliotecas de MuPDF 1.28.7 en `lectores/mupdf/` (ver [El Puntillista](../puntillista/README.md)),
desde la raíz del repositorio:

```sh
python3 medir/arena.py compilar
python3 generar.py babel
lectores/bin/quijote out/singularidad_babel.pdf 1000 out/babel 2
```

El protocolo es el de `comun.h`. Solo se ha probado en macOS con ARM64. El reparto entre núcleos usa
`dispatch_apply` y hay bucles con NEON; para otros sistemas el código lleva la alternativa en serie y
en C escalar (esta última probada compilando con `-DSIN_NEON`).

Variables de entorno:

- `QUIJOTE_TRAZA=1`: cuenta por stderr qué ruta sigue cada página, por qué descarta las otras y
  cuánto tarda cada fase.
- `QUIJOTE_SOBRE` (1,5) y `QUIJOTE_TEXMIN` (64): resolución de las texturas de los formularios en
  cascada, respecto a su tamaño en pantalla, y lado mínimo en píxeles.
- `QUIJOTE_TROZO`: bytes por tramo al leer contenido por lotes. Solo para las pruebas.

## Pruebas y mediciones

Con Python 3, NumPy y los nueve PDF originales en `out/` (`python3 generar.py todos`),
estas órdenes preparan las copias opcionales y ejecutan las 48 pruebas. Si no hay copias,
se omiten las comprobaciones que dependen de ellas. Las pruebas que crean sus propias variantes
necesitan `mutool` igualmente.

```sh
mu=lectores/mupdf/mupdf-1.28.7-source
make -C "$mu" -j6 build=release HAVE_X11=no HAVE_GLUT=no tools
mkdir -p out/clean
for pdf in fractal abismo malla oraculo guiones ovillo; do
    "$mu/build/release/mutool" clean -s "out/singularidad_$pdf.pdf" "out/clean/singularidad_$pdf.pdf"
done
"$mu/build/release/mutool" clean out/singularidad_babel.pdf out/clean/singularidad_babel.pdf
python3 medir/test_quijote.py -v
```

En Babel se usa `clean` sin `-s`. MuPDF 1.28.7 cambia el valor de la matriz del zoom al
guardar la copia. La prueba calcula la referencia para la matriz que quedó escrita. En
Gigapíxel e Infinito se reescriben variantes de 4200 × 4200 píxeles y 300 páginas,
respectivamente. Las doce sesiones de la arena usan siempre los originales.

Para medir, `python3 medir/arena.py medir --lectores quijote` **añade** las doce sesiones
a `medir/resultados.jsonl`. Las pruebas anteriores no modifican el histórico.

## Límites conocidos

- El fractal es una aproximación: cada nivel se guarda como textura a 1,5 veces su tamaño en
  pantalla. Frente a MuPDF a ocho veces la resolución y promediado, la diferencia media es de 7 a
  8 niveles de 255 con profundidad 4 y 5 (El Puntillista, 10; MuPDF a la resolución pedida, 13).
- Los guiones más cortos que 1/16 de píxel se pintan con su tono medio y los rellenos más finos que
  un cuarto de píxel por su área. Es lo que hace un rasterizador que promedia; uno que pinta todo
  píxel tocado, que la especificación también permite, da otro dibujo.
- Si el contenido lleva algo que la ruta vectorial no pinta (una imagen pequeña, un modo de
  mezcla), la página entera pasa al puente, y lo que solo sabe la ruta vectorial (un ovillo, un
  millón de rótulos) lo dibuja MuPDF a su ritmo. Los guiones invisibles sí se filtran también ahí.
- En un patrón dentro de otro, el interior va anclado a la celda del exterior, que se pinta una vez
  y se repite. MuPDF hace lo mismo cuando cachea la celda, pero no cuando amplía tanto que la
  ejecuta baldosa a baldosa: ahí los dos dibujos difieren.
