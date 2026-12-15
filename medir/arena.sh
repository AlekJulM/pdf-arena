#!/bin/bash
# Enfrenta un lector a un PDF: dibuja una página con el lado mayor a 1000 px y mide tiempo y memoria máxima.
#
#   medir/arena.sh LECTOR FICHERO.pdf [PAGINA] [LIMITE_S] [DIR_SALIDA]
#
# LECTOR: pdfium | pdfjs | mupdf | poppler | xpdf | ghostscript
# Imprime una línea separada por tabuladores: lector, fichero, página, estado (ok|limite|error),
# segundos, MB de RSS máximo y las últimas líneas que escribió el lector.
#
# Los binarios se buscan en lectores/ (fuera de git) o en el PATH; se pueden fijar con variables:
# PDFIUM_MEDIR, MUTOOL, PDFTOPPM, XPDF_PDFTOPNG, GS.

set -u
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
L="$RAIZ/lectores"
LECTOR=$1; PDF=$2; PAG=${3:-1}; LIMITE=${4:-300}
SALIDA=${5:-$(mktemp -d)}
mkdir -p "$SALIDA"
BASE="$SALIDA/${LECTOR}_$(basename "$PDF" .pdf)_p$PAG"
LADO=1000

: "${PDFIUM_MEDIR:=$L/pdfium/pdfium_medir}"
: "${MUTOOL:=$(ls "$L"/mupdf/mupdf-*/build/release/mutool 2>/dev/null | head -1)}"
: "${PDFTOPPM:=$(command -v pdftoppm)}"
: "${XPDF_PDFTOPNG:=$(ls "$L"/xpdf/xpdf-tools-mac-*/binARM/pdftopng 2>/dev/null | head -1)}"
: "${GS:=$(ls "$L"/ghostscript/ghostscript-*/bin/gs 2>/dev/null | head -1)}"

case $LECTOR in
  pdfium)  CMD=("$PDFIUM_MEDIR" "$PDF" "$PAG" "$LADO" --ppm "$BASE.ppm") ;;
  pdfjs)   CMD=(node --max-old-space-size=16000 "$RAIZ/medir/render_pdfjs.mjs" "$PDF" "$PAG" "$LADO" "$BASE.png") ;;
  mupdf)   CMD=("$MUTOOL" draw -o "$BASE.png" -w "$LADO" -h "$LADO" "$PDF" "$PAG") ;;
  poppler) CMD=("$PDFTOPPM" -f "$PAG" -l "$PAG" -singlefile -scale-to "$LADO" -png "$PDF" "$BASE") ;;
  xpdf)
    # pdftopng solo acepta DPI: se calcula a partir del tamaño de la página (fuera de la medición).
    TAM=$(perl -e 'alarm shift; exec @ARGV' 120 pdfinfo -f "$PAG" -l "$PAG" "$PDF" 2>/dev/null \
          | awk '/^Page +[0-9]+ size:/ {print ($4 > $6 ? $4 : $6); exit}')
    DPI=$(awk -v t="${TAM:-612}" -v l=$LADO 'BEGIN {printf "%.6f", l * 72 / t}')
    CMD=("$XPDF_PDFTOPNG" -f "$PAG" -l "$PAG" -r "$DPI" "$PDF" "$BASE") ;;
  ghostscript)  # con suavizado, como lo configuran los visores basados en Ghostscript
    CMD=("$GS" -q -dSAFER -dBATCH -dNOPAUSE -sDEVICE=png16m -dFirstPage="$PAG" -dLastPage="$PAG"
         -dTextAlphaBits=4 -dGraphicsAlphaBits=4 -g${LADO}x${LADO} -dPDFFitPage -o "$BASE.png" "$PDF") ;;
  *) echo "lector desconocido: $LECTOR" >&2; exit 2 ;;
esac

LOG="$BASE.log"
( /usr/bin/time -lp perl -e 'alarm shift; exec @ARGV' "$LIMITE" "${CMD[@]}" > "$LOG" 2>&1; exit $? ) 2>/dev/null
CODIGO=$?
# /usr/bin/time escribe al final del log; perl muere con SIGALRM (142) al pasar el límite.
SEG=$(awk '/^real / {print $2}' "$LOG" | tail -1)
RSS=$(awk '/maximum resident set size/ {printf "%.0f", $1 / 1048576}' "$LOG" | tail -1)
if [ $CODIGO -eq 142 ] || grep -q '^Alarm clock' "$LOG"; then ESTADO=limite
elif [ $CODIGO -ne 0 ]; then ESTADO=error
else ESTADO=ok; fi
MSG=$(grep -vE '^(real|user|sys) |^ +[0-9]+ +[a-z]|^Alarm clock|^time: command terminated' "$LOG" | tail -3 | tr '\n\t' '  ')
printf '%s\t%s\t%s\t%s\t%s\t%s\t%s\n' "$LECTOR" "$(basename "$PDF")" "$PAG" "$ESTADO" "$SEG" "$RSS" "$MSG"
