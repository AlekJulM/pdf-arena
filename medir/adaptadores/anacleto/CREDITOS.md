# Créditos

Lo que en Anacleto no es original, con su origen y su licencia. Copiar está
permitido; citarlo es obligatorio.

## BoquitaPDF

[BoquitaPDF](https://github.com/AlekJulM/BoquitaPDF), de AlekJulM, bajo licencia MIT.

De su `src/pgb_deflate.c` (v1.6.0) viene la búsqueda especulativa del bloque Huffman
dinámico en `src/inflar.c`:

- `fast_cl_kraft_ok`: su función del mismo nombre (portada, con el mismo nombre).
- `validar_dinamico_rapido`: su `verify_block_candidate`.
- El barrido de candidatos cada 48 bits y la comprobación de Kraft asociada.
- El patrón SWAR de `buscar_dinamico_swar`, que prueba 48 posiciones a la vez:
  `(~w) & (~(w >> 1)) & (w >> 2) & 0xFFFF…`.

De su `src/pgb_ps.c`, en el JIT de rondas modulares (`rondas_pm16_mixto72_neon` y
`rondas_pm16_mixto100_b12_neon` de `src/jit.c`), dos ideas:

- Las tablas L1D que mezclan carriles NEON con escalares.
- El esqueleto cruzado 2×.

Aviso de licencia de BoquitaPDF:

```
MIT License

Copyright (c) 2026 Alexander (AlekJulM)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## referencia.py

De `medir/referencia.py`, la implementación de referencia de la propia arena:

- `src/raster.c`: el modelo de cobertura de las agujas del ovillo,
  `1 - exp(-área / área de píxel)`, para paths de 1000 subpaths o más con grosor
  medio menor de 0,5 px.
- `src/patron.c`: el umbral de 0,6 celdas con el que se decide cuándo una celda de
  mosaico se sustituye por su color medio.
