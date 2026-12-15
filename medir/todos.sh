#!/bin/bash
# Pasa todos los lectores por todos los monstruos, uno detrás de otro (sin paralelismo, para no falsear tiempos).
#
#   medir/todos.sh [LIMITE_S] [DIR_SALIDA] [LECTORES...]
#
# Escribe los resultados en DIR_SALIDA/resultados.tsv y deja allí las imágenes y los logs de cada prueba.

RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
LIMITE=${1:-300}
SALIDA=${2:-$RAIZ/out/medidas}
shift 2 2>/dev/null
LECTORES=${*:-pdfium pdfjs mupdf poppler xpdf ghostscript}
mkdir -p "$SALIDA"
TSV="$SALIDA/resultados.tsv"
[ -f "$TSV" ] || printf 'lector\tfichero\tpagina\testado\tsegundos\trss_mb\tmensaje\n' > "$TSV"

PRUEBAS="fractal:1 gigapixel:1 abismo:1 malla:1 infinito:1 infinito:999999"
for lector in $LECTORES; do
  for prueba in $PRUEBAS; do
    pdf="$RAIZ/out/singularidad_${prueba%%:*}.pdf"
    "$RAIZ/medir/arena.sh" "$lector" "$pdf" "${prueba##*:}" "$LIMITE" "$SALIDA" | tee -a "$TSV"
  done
done
