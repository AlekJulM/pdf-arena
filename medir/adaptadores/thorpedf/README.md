# Thorpedf v1.0.0

Motor propio de renderizado PDF (ISO 32000-1) escrito desde cero en C11 puro, sin MuPDF, sin PDFium y sin dependencias externas (solo `libc`, `libm`, `pthread` y `zlib`).

- **Licencia:** `MIT` (ver [LICENSE](LICENSE)).
- **Arquitectura:** analizador XRef/ObjStm mmap, descompresor Deflate especulativo multihilo, VM/SIMD NEON para funciones PostScript Tipo 4 (redes modulares Dual-Pipe FP32+INT16 y dinamica compleja con deteccion exacta de atractores), motor topologico de ciclos para sombreados/trazos, mosaicos recursivos con salto jerarquico y soporte de conformidad ISO 32000 (56/56).

## Compilacion
```bash
cc -std=c11 -O3 -mcpu=native -flto -funroll-loops -fno-math-errno -fno-trapping-math -fomit-frame-pointer -pthread -I medir/adaptadores/thorpedf/include -I medir/adaptadores medir/adaptadores/thorpedf/src/*.c -lz -lm -lpthread -o lectores/bin/thorpedf
```
