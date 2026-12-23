#!/usr/bin/env python3
"""Adaptador de Xpdf. Protocolo: ver comun.h.

Xpdf solo publica binarios (no una librería), así que cada paso es un proceso nuevo:
"abrir" es `pdfinfo` (lee la xref, el catálogo y cuenta las páginas) y cada página es un `pdftoppm`
que vuelve a abrir el documento. Es una desventaja frente a los demás, y así se indica en el README.

Uso: xpdf.py DIR_BINARIOS FICHERO LADO_PX PREFIJO PAGINA [PAGINA...]
"""
import json
import os
import re
import signal
import subprocess
import sys
import time

# Si el orquestador corta por tiempo (SIGTERM), subprocess.run mata y recoge al hijo en curso antes de salir,
# así su CPU y su memoria cuentan en la medición.
signal.signal(signal.SIGTERM, lambda *_: sys.exit(143))


def evento(**o):
    print(json.dumps(o, ensure_ascii=False), flush=True)


def ejecutar(cmd):
    """Ejecuta cmd; la salida de error se reenvía a la nuestra para que la recoja el orquestador."""
    t = time.perf_counter()
    r = subprocess.run(cmd, capture_output=True, text=True, errors='replace')
    sys.stderr.write(r.stderr)
    return r, time.perf_counter() - t


def ultimo_error(r):
    lineas = [l for l in r.stderr.splitlines() if l.strip()]
    return lineas[-1] if lineas else f'termina con código {r.returncode}'


def morir_como(r):
    """Si el binario de Xpdf murió por una señal, este proceso muere con la misma: así el arnés ve el cierre, como en
    los lectores que van en el propio proceso del adaptador, y no un error limpio."""
    if r.returncode < 0:
        signal.signal(-r.returncode, signal.SIG_DFL)
        os.kill(os.getpid(), -r.returncode)


def main():
    bindir, fichero, lado, prefijo, *paginas = sys.argv[1:]
    lado = int(lado)
    v = subprocess.run([os.path.join(bindir, 'pdfinfo'), '-v'], capture_output=True, text=True)
    m = re.search(r'version (\S+)', v.stdout + v.stderr)
    evento(paso='motor', nombre='Xpdf', version=m.group(1) if m else '?')

    r, s = ejecutar([os.path.join(bindir, 'pdfinfo'), fichero])
    m = re.search(r'^Pages:\s+(\d+)', r.stdout, re.M)
    if r.returncode != 0 or not m:
        evento(paso='abrir', error=ultimo_error(r))
        morir_como(r)
        return 1
    n = int(m.group(1))
    evento(paso='abrir', s=s, paginas=n)

    fallos = 0
    for p in map(int, paginas):
        if not 1 <= p <= n:
            evento(paso='pagina', n=p, error='la página no existe')
            fallos += 1
            continue
        # pdftoppm solo acepta DPI: el tamaño de la página se lee antes, fuera de la medición.
        info = subprocess.run([os.path.join(bindir, 'pdfinfo'), '-f', str(p), '-l', str(p), fichero],
                              capture_output=True, text=True, errors='replace').stdout
        m = re.search(rf'^Page\s+{p} size:\s+([\d.]+) x ([\d.]+)', info, re.M)
        rot = re.search(rf'^Page\s+{p} rot:\s+(\d+)', info, re.M)
        w, h = (float(m.group(1)), float(m.group(2))) if m else (612.0, 792.0)
        if rot and int(rot.group(1)) % 180:
            w, h = h, w
        dpi = 72 * lado / max(w, h)
        raiz = f'{prefijo}_p{p}'
        r, s = ejecutar([os.path.join(bindir, 'pdftoppm'), '-f', str(p), '-l', str(p), '-r', f'{dpi:.6f}', fichero, raiz])
        generado = f'{raiz}-{p:06d}.ppm'
        if r.returncode != 0 or not os.path.exists(generado):
            evento(paso='pagina', n=p, error=ultimo_error(r))
            morir_como(r)
            fallos += 1
            continue
        os.replace(generado, raiz + '.ppm')
        with open(raiz + '.ppm', 'rb') as f:
            cab = f.read(64).split()
        evento(paso='pagina', n=p, s=s, pt=[w, h], px=[int(cab[1]), int(cab[2])])
    return 1 if fallos else 0


if __name__ == '__main__':
    sys.exit(main())
