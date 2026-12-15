#!/usr/bin/env python3
"""La arena: enfrenta lectores de PDF a los monstruos y escribe las tablas del README.

    python3 medir/arena.py compilar                 # compila los adaptadores en lectores/bin
    python3 medir/arena.py medir [--lectores ...] [--pdfs ...] [--limite 300]
    python3 medir/arena.py tabla                    # regenera las tablas del README
    python3 medir/arena.py hoja                     # hoja de miniaturas en out/medidas/hoja.png, para revisarlas

Cada prueba es una sesión: un proceso nuevo del lector abre el PDF y dibuja una página con el lado mayor
a 1000 px. El adaptador del lector (medir/adaptadores/) informa del tiempo de cada paso; el orquestador mide
la CPU y la memoria máxima del proceso con wait4 y lo corta si pasa del límite, conservando los pasos que
llegaron a terminar.

Los resultados se añaden a medir/resultados.jsonl (cuenta el último de cada prueba). Las imágenes van a
out/medidas/. "Termina bien" no es "dibuja bien": las páginas de un solo color se marcan solas, y los dibujos
incompletos o erróneos que se ven a ojo se anotan en medir/veredictos.json.
"""
import argparse
import datetime
import glob
import json
import os
import random
import re
import shutil
import signal
import subprocess
import sys
import threading
import time

import numpy as np

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MEDIR = os.path.join(RAIZ, 'medir')
ADAPT = os.path.join(MEDIR, 'adaptadores')
LECT = os.path.join(RAIZ, 'lectores')
BIN = os.path.join(LECT, 'bin')
PDFS_DIR = os.path.join(RAIZ, 'out')
IMAGENES = os.path.join(RAIZ, 'out', 'medidas')
RESULTADOS = os.path.join(MEDIR, 'resultados.jsonl')
VEREDICTOS = os.path.join(MEDIR, 'veredictos.json')
README = os.path.join(RAIZ, 'README.md')
LADO = 1000

PDFS = ['fractal', 'gigapixel', 'abismo', 'malla', 'infinito']
# Una página "aleatoria" del infinito, fija para que las mediciones se puedan repetir.
PAGINA_ALEATORIA = random.Random('pdf-arena').randrange(2, 1_000_000)
PAGINA_HONDA = 999_999

# (pdf, sesión, páginas). Cada sesión es un proceso nuevo, con su propio límite de tiempo.
SESIONES = [(pdf, 'portada', [1]) for pdf in PDFS] + [
    ('infinito', 'aleatoria', [PAGINA_ALEATORIA]),
    ('infinito', 'honda', [PAGINA_HONDA]),
]


def primero(patron):
    r = sorted(glob.glob(os.path.join(LECT, patron)))
    return r[-1] if r else None


def gs_bin():
    return primero('ghostscript/ghostscript-*/bin/gs')


def xpdf_dir():
    return primero('xpdf/xpdf-tools-mac-*/binARM')


# Orden de las filas en las tablas, con dónde se usa cada motor.
LECTORES = {
    'pdfium': 'Chrome, Edge',
    'mupdf': 'SumatraPDF, zathura',
    'pdfjs': 'Firefox; medido en Node',
    'pdfkit': 'Vista Previa, Safari',
    'poppler': 'Evince, Okular',
    'ghostscript': '',
    'xpdf': 'un proceso nuevo por paso',
}


def comando(lector, fichero, prefijo, paginas):
    """Línea de comandos del adaptador, o None si el lector no está instalado."""
    pags = [str(p) for p in paginas]
    if lector in ('pdfium', 'mupdf', 'poppler', 'pdfkit'):
        exe = os.path.join(BIN, lector)
        return [exe, fichero, str(LADO), prefijo, *pags] if os.path.exists(exe) else None
    if lector == 'pdfjs':
        ok = os.path.exists(os.path.join(MEDIR, 'node_modules', 'pdfjs-dist')) and shutil.which('node')
        return ['node', '--max-old-space-size=16000', os.path.join(ADAPT, 'pdfjs.mjs'),
                fichero, str(LADO), prefijo, *pags] if ok else None
    if lector == 'ghostscript':
        gs = gs_bin()
        return [gs, '-q', '-dNOSAFER', '-dBATCH', '-dNOPAUSE', '-sDEVICE=ppmraw',
                '-dTextAlphaBits=4', '-dGraphicsAlphaBits=4', f'-g{LADO}x{LADO}', '-dPDFFitPage',
                f'-sFichero={fichero}', f'-sPrefijo={prefijo}', f'-sPaginas={" ".join(pags)}',
                os.path.join(ADAPT, 'ghostscript.ps')] if gs else None
    if lector == 'xpdf':
        d = xpdf_dir()
        return [sys.executable, '-I', os.path.join(ADAPT, 'xpdf.py'), d, fichero, str(LADO), prefijo, *pags] if d else None
    raise SystemExit(f'lector desconocido: {lector}')


# --------------------------------------------------------------------------------------------- compilar

def compilar(_args):
    os.makedirs(BIN, exist_ok=True)
    trabajos = []
    pdfium = os.path.join(LECT, 'pdfium')
    if os.path.exists(os.path.join(pdfium, 'include', 'fpdfview.h')):
        ver = dict(l.strip().split('=', 1) for l in open(os.path.join(pdfium, 'VERSION')) if '=' in l)
        trabajos.append(('pdfium', ['cc', '-O2', '-Wall', f'-DPDFIUM_VERSION="{ver.get("BUILD", "?")}"',
                                    '-I', ADAPT, '-I', os.path.join(pdfium, 'include'), os.path.join(ADAPT, 'pdfium.c'),
                                    '-L', os.path.join(pdfium, 'lib'), '-lpdfium',
                                    '-Wl,-rpath,' + os.path.join(pdfium, 'lib'), '-o', os.path.join(BIN, 'pdfium')]))
    mupdf = primero('mupdf/mupdf-*-source')
    if mupdf and os.path.exists(os.path.join(mupdf, 'build/release/libmupdf.a')):
        rel = os.path.join(mupdf, 'build/release')
        trabajos.append(('mupdf', ['cc', '-O2', '-Wall', '-I', ADAPT, '-I', os.path.join(mupdf, 'include'),
                                   os.path.join(ADAPT, 'mupdf.c'), os.path.join(rel, 'libmupdf.a'),
                                   os.path.join(rel, 'libmupdf-third.a'), '-lm', '-o', os.path.join(BIN, 'mupdf')]))
    pc = subprocess.run(['pkg-config', '--cflags', '--libs', 'poppler-cpp'], capture_output=True, text=True)
    if pc.returncode == 0:
        trabajos.append(('poppler', ['c++', '-O2', '-std=c++17', '-I', ADAPT, os.path.join(ADAPT, 'poppler.cpp'),
                                     *pc.stdout.split(), '-o', os.path.join(BIN, 'poppler')]))
    if shutil.which('swiftc'):
        trabajos.append(('pdfkit', ['swiftc', '-O', os.path.join(ADAPT, 'pdfkit.swift'), '-o', os.path.join(BIN, 'pdfkit')]))
    for nombre, cmd in trabajos:
        r = subprocess.run(cmd, capture_output=True, text=True)
        print(f'{nombre}: {"ok" if r.returncode == 0 else "ERROR"}')
        if r.returncode != 0:
            print(r.stderr)
    for lector in LECTORES:
        print(f'  {lector:12} {"disponible" if comando(lector, "x", "x", [1]) else "NO disponible"}')


# --------------------------------------------------------------------------------------------- medir

def limpiar(texto):
    """Quita las rutas locales (nombre de usuario incluido) de lo que se guarda en el repo."""
    texto = texto.replace(RAIZ, '.')
    return texto.replace(os.path.expanduser('~'), '~')


def leer_ppm(ruta):
    with open(ruta, 'rb') as f:
        datos = f.read()
    campos, pos = [], 0
    while len(campos) < 4:
        m = re.compile(rb'\s*(#[^\n]*\n\s*)*(\S+)').match(datos, pos)
        campos.append(m.group(2))
        pos = m.end()
    w, h = int(campos[1]), int(campos[2])
    return np.frombuffer(datos, np.uint8, w * h * 3, pos + 1).reshape(h, w, 3)


def maquina():
    def sysctl(k):
        return subprocess.run(['sysctl', '-n', k], capture_output=True, text=True).stdout.strip()
    try:
        return f'{sysctl("machdep.cpu.brand_string")}, {int(sysctl("hw.memsize")) // 2**30} GB'
    except ValueError:
        return '?'


def sesion(lector, pdf, nombre, paginas, limite):
    fichero = os.path.join(PDFS_DIR, f'singularidad_{pdf}.pdf')
    prefijo = os.path.join(IMAGENES, f'{lector}_{pdf}')
    cmd = comando(lector, fichero, prefijo, paginas)
    if cmd is None:
        return None
    for p in paginas:  # que no quede una imagen de una medición anterior
        if os.path.exists(f'{prefijo}_p{p}.ppm'):
            os.remove(f'{prefijo}_p{p}.ppm')
    log = f'{prefijo}_{nombre}.log'
    with open(log, 'w') as ferr:
        proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=ferr, cwd=MEDIR, start_new_session=True)
        pasos = []

        def leer():
            for linea in proc.stdout:
                try:
                    pasos.append(json.loads(linea))
                except json.JSONDecodeError:
                    pass
        lector_hilo = threading.Thread(target=leer)
        lector_hilo.start()
        cortado = threading.Event()

        def cortar():
            # Primero SIGTERM al adaptador, para que recoja a sus hijos (Xpdf) y su consumo cuente en wait4;
            # si a los 3 s sigue vivo, SIGKILL a todo el grupo.
            cortado.set()
            try:
                os.kill(proc.pid, signal.SIGTERM)
                for _ in range(30):
                    time.sleep(0.1)
                    if proc.returncode is not None:
                        return
                os.killpg(proc.pid, signal.SIGKILL)
            except ProcessLookupError:
                pass
        reloj = threading.Timer(limite, cortar)
        t0 = time.perf_counter()
        reloj.start()
        _, estado_proc, uso = os.wait4(proc.pid, 0)
        real = time.perf_counter() - t0
        reloj.cancel()
        proc.returncode = os.waitstatus_to_exitcode(estado_proc)
        lector_hilo.join()

    with open(log, errors='replace') as f:
        stderr = [limpiar(l.rstrip()) for l in f if l.strip()][-5:]
    motor = next((p for p in pasos if p.get('paso') == 'motor'), {})
    pasos = [p for p in pasos if p.get('paso') != 'motor']
    for p in pasos:
        if 'error' in p:
            p['error'] = limpiar(p['error'])
        ruta = f'{prefijo}_p{p.get("n")}.ppm'
        if p.get('paso') == 'pagina' and 's' in p and os.path.exists(ruta):
            img = leer_ppm(ruta)
            if (img == img[0, 0]).all():
                p['uniforme'] = True
    codigo = proc.returncode
    if cortado.is_set():
        estado = 'limite'
    elif codigo != 0 or any('error' in p for p in pasos):
        estado = 'error'
    else:
        estado = 'ok'
    return {
        'fecha': datetime.datetime.now().isoformat(timespec='seconds'),
        'maquina': maquina(), 'lector': lector, 'pdf': pdf, 'sesion': nombre, 'paginas': paginas,
        'lado': LADO, 'limite': limite, 'estado': estado, 'codigo': codigo,
        'senal': signal.Signals(-codigo).name if codigo < 0 and not cortado.is_set() else None,
        'real': round(real, 3), 'cpu': round(uso.ru_utime + uso.ru_stime, 3),
        'rss_mb': round(uso.ru_maxrss / 2**20, 1),  # en macOS, ru_maxrss va en bytes
        'motor': {k: v for k, v in motor.items() if k != 'paso'}, 'pasos': pasos, 'stderr': stderr,
    }


def medir(args):
    os.makedirs(IMAGENES, exist_ok=True)
    for lector in args.lectores:
        for pdf, nombre, paginas in SESIONES:
            if pdf not in args.pdfs or (args.sesiones and nombre not in args.sesiones):
                continue
            r = sesion(lector, pdf, nombre, paginas, args.limite)
            if r is None:
                print(f'{lector}: no disponible (python3 medir/arena.py compilar)', file=sys.stderr)
                break
            with open(RESULTADOS, 'a') as f:
                f.write(json.dumps(r, ensure_ascii=False) + '\n')
            pasos = ' '.join(f'{p["paso"]}{p.get("n", "")}=' + (f'{p["s"]:.2f}s' if 's' in p else 'ERROR')
                             + (' UNIFORME' if p.get('uniforme') else '') for p in r['pasos'])
            print(f'{lector:12} {pdf:10} {nombre:10} {r["estado"]:7} {r["real"]:8.2f}s cpu {r["cpu"]:8.2f}s '
                  f'{r["rss_mb"]:9.0f} MB  {pasos}', flush=True)


# --------------------------------------------------------------------------------------------- tabla

ANCLA = 'mediciones-de-referencia'
INICIO, FIN = '<!-- arena:inicio -->', '<!-- arena:fin -->'


def ultimos():
    reg = {}
    if os.path.exists(RESULTADOS):
        for linea in open(RESULTADOS):
            r = json.loads(linea)
            reg[(r['lector'], r['pdf'], r['sesion'])] = r
    return reg


def fmt_s(s):
    if s < 0.001:
        return '< 1 ms'
    if s < 1:
        return f'{s * 1000:.0f} ms'
    if s < 59.95:
        return f'{s:.1f} s'.replace('.', ',')
    m, s = divmod(round(s), 60)
    return f'{m} min {s} s'


def fmt_mb(mb):
    return f'{mb:.0f} MB' if mb < 1000 else f'{mb / 1024:.1f} GB'.replace('.', ',')


def fmt_lim(r):
    lim = r['limite']
    return f'> {lim / 60:g} min' if lim % 60 == 0 else f'> {lim:g} s'


def na(msg):
    msg = ' '.join(msg.replace('"', "'").split())
    return f'[N/A](#{ANCLA} "{msg}")'


def fin_anormal(r):
    if r['senal']:
        return f'El proceso muere con {r["senal"]}'
    ultimo = r['stderr'][-1] if r['stderr'] else ''
    return ultimo or f'Termina con código {r["codigo"]}'


def celda_paso(r, veredictos, paso, n=None, extra=None):
    """Tiempo de un paso de la sesión r, o N/A con el motivo, o el límite si no le dio tiempo."""
    if r is None:
        return '—'
    ev = next((p for p in r['pasos'] if p['paso'] == paso and (n is None or p.get('n') == n)), None)
    if ev is None:
        if r['estado'] == 'limite':
            return fmt_lim(r)
        previo = next((p for p in r['pasos'] if 'error' in p), None)
        motivo = previo['error'] if previo else fin_anormal(r)
        v = veredictos.get(f'{r["lector"]}:{r["pdf"]}:{n}') if paso == 'pagina' else None
        return na(f'{v}. {motivo}' if v else motivo)
    v = veredictos.get(f'{r["lector"]}:{r["pdf"]}:{n}') if paso == 'pagina' else None
    if 'error' in ev:
        return na(f'{v}. {ev["error"]}' if v else ev['error'])
    t = fmt_s(ev['s'])
    if v:
        return na(f'{v} ({t})')
    if ev.get('uniforme'):
        aviso = next((l for l in reversed(r['stderr']) if l), '')
        return na(f'Página en blanco ({t})' + (f'. Avisa: {aviso}' if aviso else ''))
    return t + (f' · {extra}' if extra else '')


def tablas(reg, veredictos):
    lectores = [l for l in LECTORES if any(k[0] == l for k in reg)]

    def nombre(l):
        m = next((r['motor'] for k, r in reg.items() if k[0] == l and r['motor'].get('nombre')), {})
        version = re.sub(r'^macOS Version (\S+).*', r'macOS \1', m.get('version', ''))
        base = f'{m.get("nombre", l)} {version}'.strip()
        return f'{base} ({LECTORES[l]})' if LECTORES[l] else base

    def tabla(cabeceras, filas):
        out = ['| Lector | ' + ' | '.join(cabeceras) + ' |', '|---' * (len(cabeceras) + 1) + '|']
        out += ['| ' + ' | '.join(f) + ' |' for f in filas]
        return '\n'.join(out)

    def acumulado(r, valor, fmt):
        if r is None:
            return '—'
        return ('≥ ' if r['estado'] == 'limite' else '') + fmt(r[valor])

    port = {l: {pdf: reg.get((l, pdf, 'portada')) for pdf in PDFS} for l in lectores}
    t_abrir = tabla(PDFS, [[nombre(l)] + [celda_paso(port[l][p], veredictos, 'abrir') for p in PDFS] for l in lectores])
    t_pag = tabla(PDFS, [[nombre(l)] + [celda_paso(port[l][p], veredictos, 'pagina', 1) for p in PDFS] for l in lectores])
    t_rss = tabla(PDFS, [[nombre(l)] + [acumulado(port[l][p], 'rss_mb', fmt_mb) for p in PDFS] for l in lectores])
    t_cpu = tabla(PDFS, [[nombre(l)] + [acumulado(port[l][p], 'cpu', fmt_s) for p in PDFS] for l in lectores])

    def salto(l, ses, n):
        r = reg.get((l, 'infinito', ses))
        return celda_paso(r, veredictos, 'pagina', n, extra=fmt_mb(r['rss_mb']) if r else None)
    t_salto = tabla([f'pág. {PAGINA_ALEATORIA:,} (aleatoria)'.replace(',', '.'),
                     f'pág. {PAGINA_HONDA:,} (en lo más hondo del árbol)'.replace(',', '.')],
                    [[nombre(l), salto(l, 'aleatoria', PAGINA_ALEATORIA), salto(l, 'honda', PAGINA_HONDA)]
                     for l in lectores])

    r0 = next(iter(reg.values()))
    return f'''En un {r0["maquina"]}. Cada prueba arranca el lector en un proceso nuevo, abre el PDF y dibuja una página con el lado mayor a {r0["lado"]} px. Si no ha terminado en {fmt_lim(r0)[2:]}, se corta, y se conserva lo que haya dado tiempo a medir. Se mide una prueba cada vez, sin nada más en paralelo. Con más zoom, todo empeora.

"N/A" significa que el lector falla o dibuja la página mal: pasa el ratón por encima para ver el error. "—" significa que aún no se ha medido. "≥" indica que la prueba se cortó y el valor siguió creciendo hasta ese momento.

### Abrir el documento

Hasta que el lector sabe cuántas páginas tiene.

{t_abrir}

### Dibujar la primera página

Desde que el documento está abierto hasta que la página 1 está dibujada.

{t_pag}

### Memoria máxima

Lo máximo que ocupa el proceso en RAM (RSS) entre abrir y dibujar la primera página.

{t_rss}

### CPU

Tiempo de CPU (usuario + sistema) entre abrir y dibujar la primera página. Si es mayor que el tiempo real, el lector usa varios núcleos.

{t_cpu}

### Saltar a una página (infinito)

Abrir el documento y dibujar directamente una página lejana, sin pasar por la primera. Se indica el tiempo de dibujar la página y la memoria máxima.

{t_salto}

Para repetir las mediciones: `python3 medir/arena.py compilar` y después `python3 medir/arena.py medir` (`--help` para elegir lectores y PDFs). Los resultados se guardan en `medir/resultados.jsonl` y `python3 medir/arena.py tabla` regenera estas tablas. Cada lector tiene un adaptador en `medir/adaptadores/` que usa su librería directamente. Los lectores se buscan en `lectores/`, fuera de git: binarios oficiales de [PDFium](https://github.com/bblanchon/pdfium-binaries) y [Xpdf](https://www.xpdfreader.com/download.html), y MuPDF y Ghostscript compilados desde su código fuente. Ghostscript dibuja con suavizado (`-dGraphicsAlphaBits=4`), como en los visores. Xpdf no tiene librería: cada paso es un proceso nuevo (`pdfinfo` para abrir y `pdftoppm` para cada página), que vuelve a abrir el documento.'''


def tabla_cmd(_args):
    reg = ultimos()
    if not reg:
        raise SystemExit('no hay resultados: python3 medir/arena.py medir')
    veredictos = json.load(open(VEREDICTOS)) if os.path.exists(VEREDICTOS) else {}
    veredictos = {k: v for k, v in veredictos.items() if not k.startswith('_')}
    texto = open(README).read()
    if INICIO not in texto:
        raise SystemExit(f'el README no tiene los marcadores {INICIO} / {FIN}')
    a, resto = texto.split(INICIO, 1)
    _, b = resto.split(FIN, 1)
    open(README, 'w').write(f'{a}{INICIO}\n{tablas(reg, veredictos)}\n{FIN}{b}')
    print('README actualizado')


# --------------------------------------------------------------------------------------------- hoja

def hoja(_args):
    """Junta las últimas imágenes en una hoja (filas: lectores; columnas: pruebas) para revisarlas a ojo."""
    reg = ultimos()
    cols = [(pdf, p) for pdf, _, pags in SESIONES for p in pags]
    lectores = [l for l in LECTORES if any(k[0] == l for k in reg)]
    m, cab = 200, 20
    lienzo = np.full((len(lectores) * (m + cab) + cab, len(cols) * (m + 10) + 110, 3), 90, np.uint8)
    for i, l in enumerate(lectores):
        for j, (pdf, p) in enumerate(cols):
            ruta = os.path.join(IMAGENES, f'{l}_{pdf}_p{p}.ppm')
            if not os.path.exists(ruta):
                continue
            img = leer_ppm(ruta)
            paso = max(1, -(-max(img.shape[:2]) // m))
            mini = img[::paso, ::paso][:m, :m]
            y, x = cab + i * (m + cab), 110 + j * (m + 10)
            lienzo[y:y + mini.shape[0], x:x + mini.shape[1]] = mini
    ppm = os.path.join(IMAGENES, 'hoja.ppm')
    with open(ppm, 'wb') as f:
        f.write(f'P6\n{lienzo.shape[1]} {lienzo.shape[0]}\n255\n'.encode() + lienzo.tobytes())
    png = os.path.join(IMAGENES, 'hoja.png')
    try:  # rótulos, si hay Pillow
        from PIL import Image, ImageDraw
        im = Image.open(ppm)
        d = ImageDraw.Draw(im)
        for i, l in enumerate(lectores):
            d.text((5, cab + i * (m + cab) + m // 2), l, fill='white')
        for j, (pdf, p) in enumerate(cols):
            d.text((110 + j * (m + 10), 4), f'{pdf} p{p}', fill='white')
        im.save(png)
    except ImportError:
        subprocess.run(['sips', '-s', 'format', 'png', ppm, '--out', png], capture_output=True)
    os.remove(ppm)
    print(png)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest='orden', required=True)
    sub.add_parser('compilar').set_defaults(f=compilar)
    m = sub.add_parser('medir')
    m.add_argument('--lectores', nargs='+', default=list(LECTORES), choices=list(LECTORES))
    m.add_argument('--pdfs', nargs='+', default=PDFS, choices=PDFS)
    m.add_argument('--sesiones', nargs='+', choices=['portada', 'aleatoria', 'honda'])
    m.add_argument('--limite', type=float, default=300, help='segundos por prueba (300)')
    m.set_defaults(f=medir)
    sub.add_parser('tabla').set_defaults(f=tabla_cmd)
    sub.add_parser('hoja').set_defaults(f=hoja)
    args = ap.parse_args()
    args.f(args)


if __name__ == '__main__':
    main()
