# El Puntillista

El ejecutable acepta el protocolo de `comun.h`. Por ejemplo, para saltar a tres páginas
en la misma sesión, con el lado mayor a 1600 píxeles:

```sh
lectores/bin/puntillista out/singularidad_infinito.pdf 1600 out/salto 982335 999999 1
```

El lector examina la estructura del PDF, sus operadores, diccionarios y matrices.
Toda la preparación específica de una página, incluida la construcción de índices,
entra en el tiempo de dibujo. Solo se excluye la escritura del PPM. No hay caché
en disco. El generador y las referencias solo intervienen en las pruebas.

En una sesión con varios saltos, el lector puede conservar en RAM las dos últimas
imágenes de hasta 4 MiB cada una. El documento y el tamaño de salida son fijos en
esa sesión. Al volver a una de esas páginas se reutiliza el RGB y se escribe de
nuevo el PPM. La arena abre un proceso por prueba, así que siempre mide el primer
dibujo. Para distinguirlo de dos consultas a la caché en el mismo proceso

```sh
lectores/bin/puntillista out/singularidad_guiones.pdf 1000 out/trama 1 1 1
```

## Qué hace con cada tipo de contenido

* **Formularios repetidos** (`formas.c`). En cadenas de grupos de transparencia
  aislados con un hijo repetido, estima el tamaño proyectado a partir de la mayor
  escala de cada nivel. Rasteriza de dentro hacia fuera en una copia privada,
  conserva el alfa y deja a MuPDF componer las instancias con sus máscaras, giros
  y modos de mezcla. Limita las texturas intermedias a entre 96 y 4096 píxeles.
  El remuestreo sucesivo puede suavizar detalles finos del fractal.
* **Imagen RGB** (`imagen.c`). Para una imagen de página completa con Flate,
  ocho bits por canal e interpolación, consume como máximo 16 filas de entrada
  por bloque. Promedia cajas con fronteras redondeadas al píxel fuente y comprueba
  el final de la descompresión. Las sumas de área son de 64 bits. El filtro
  puede diferir del interpolador de otros lectores.
* **Planos** (`plano.c`). Lee las órdenes por líneas, pinta los marcos con el ancho
  proyectado sin imponer un mínimo y recorta los octógonos contra cada píxel.
  Envía los rótulos visibles a MuPDF en lotes. Por debajo de 0,75 píxeles estima
  la tinta de Helvetica por la caja del texto. Las esquinas de los marcos y el
  solape de trazos son aproximados. La trama de abismo queda más clara que en
  los visores que engrosan todas las líneas.
* **Mallas** (`mallas.c`). Reconoce dos sombreados de tipo 5 con una máscara
  de luminosidad que vuelve a usar la primera malla. Interpola por coordenadas
  baricéntricas en el centro del píxel. Las filas de la malla se distribuyen en
  bloques contiguos y se componen en su orden original. MuPDF aplica la máscara
  y la mezcla Hue. Las diferencias de cobertura se concentran en los pliegues.
* **Árbol de páginas en cadena** (`arbol.c`). Para árboles grandes con una hoja
  y una continuación por nodo, descomprime los object streams por lotes. Contrasta
  cada entrada con la xref activa, sigue Kids y valida Parent y Count. Guarda los
  orígenes de MediaBox, Rotate y Resources por página. Para la primera se puede
  consultar la raíz directamente. Los saltos posteriores reutilizan el índice.
  La página seleccionada se copia sin arrastrar a sus antepasados.
* **Mosaicos anidados** (`patron.c`). Memoriza cada patrón compartido. Si toda la
  vista cae en un fondo, combina las matrices inversas antes de reducir coordenadas
  a una celda. Lee los coeficientes del diccionario original en doble precisión
  para conservar escalas enormes. Toma 4 × 4 muestras por píxel y aproxima los niveles
  subpíxel por su media de área, como la referencia de babel.
* **Funciones de tipo 4** (`funcion.c`). Reconoce una secuencia concreta de
  operadores PostScript para la iteración cuadrática y su coloración sinusoidal.
  Verifica el cuerpo repetido completo y el corte final. Extrae dominio, número
  de pasos, frecuencia y fases. Evalúa el bucle en C con salida temprana,
  descarte analítico de dos regiones interiores y una paleta por número de pasos.
  El redondeo de operaciones complejas puede cambiar puntos del borde.
* **Tramas** (`tramas.c`). Cuando caben al menos 64 ciclos por píxel, la opacidad
  de cada línea es la fracción de tinta del periodo. En ARM64 se leen en paralelo
  los dígitos de dos decimales de formato fijo y se comprueba la geometría repetida.
  En macOS el lector adelanta el primer acceso a la memoria de salida mientras
  descomprime el contenido de páginas sencillas. Ambas tareas se cronometran.
  Si la primera capa es horizontal y las otras dos tienen el mismo paso proyectado,
  cada cruce de franjas selecciona una pareja de tintas. Se calcula una paleta por
  fila y NEON expande los índices de 16 píxeles a RGB de una vez. Si el espaciado
  o el redondeo impiden asegurar el orden de los cruces, se proyectan las dos capas
  por separado. También hay una ruta escalar. Las interferencias entre tramas
  correlacionadas pueden perderse al promediar el periodo.
* **Agujas** (`agujas.c`). Para al menos 1024 triángulos del mismo sentido con
  bases de hasta 1/64 de píxel, integra el ancho decreciente entre los cruces
  del eje con los bordes de píxel. Estima la fracción de fondo visible como
  `exp(-área)`. Los solapes correlacionados pueden hacer que se sobreestime la tinta.

## Alcance

Son rutas especializadas para estos tipos de contenido. Los operadores adicionales,
las formas no admitidas y los formatos de compresión que no se reconocen se
delegan a MuPDF. En esos casos se conservan sus costes y limitaciones.
El lado de salida admite entre 1 y 16384 píxeles. En macOS se emplea Grand Central
Dispatch. La arena mide páginas completas a la resolución indicada, no una ventana
interactiva durante un desplazamiento.

Las pruebas de `medir/test_puntillista.py` comparan con las referencias numéricas,
con MuPDF en documentos de control y con cálculos de cobertura independientes.
Para distinguir una aceleración real de una página vacía conviene revisar además
los PPM en `out/medidas`, especialmente cuando no hay una imagen de referencia.
