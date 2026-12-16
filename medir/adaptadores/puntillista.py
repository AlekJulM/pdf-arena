"""El Puntillista: filtra tramas de trazos antes de rasterizar."""
import json
import math
import re
import sys
from time import perf_counter

import numpy as np
import pymupdf as pdf


def tramas(datos, escala):
    # Subconjunto cerrado de operadores. Ante cualquier otro contenido, delegar.
    tokens = iter(re.findall(rb'\[|\]|[^\s\[\]]+', datos))

    def exigir(texto):
        for op in texto.split():
            if next(tokens) != op:
                raise ValueError

    def numero():
        t = next(tokens)
        if not re.fullmatch(rb'[+-]?(?:\d+\.?\d*|\.\d+)', t):
            raise ValueError
        return float(t)

    capas = []
    try:
        exigir(b'0 J')
        for op in tokens:
            if op != b'q':
                return None
            a, b, c, d, tx, ty = [numero() for _ in range(6)]
            exigir(b'cm')
            color = [numero() for _ in range(3)]
            exigir(b'RG')
            ancho = numero()
            exigir(b'w')
            if ancho <= 0 or a*d == b*c or min(color) < 0 or max(color) > 1:
                return None
            filas = []
            while (op_final := next(tokens)) == b'[':
                tinta, hueco = numero(), numero()
                exigir(b'] 0 d')
                x, y = numero(), numero()
                exigir(b'm')
                fin, altura = numero(), numero()
                exigir(b'l S')
                periodo = tinta + hueco
                if (y != altura or x >= fin or min(tinta, hueco) <= 0
                        or periodo * math.hypot(a, b) * escala > 1/64):
                    return None
                filas.append((y, x, fin, tinta / periodo))
            # Solo se admiten franjas disjuntas, salvo redondeo de coordenadas.
            if not filas or op_final != b'Q':
                return None
            filas.sort()
            if np.any(np.diff(np.array(filas)[:, 0]) < ancho * 0.99999):
                return None
            capas.append((a, b, c, d, tx, ty, color, ancho, np.array(filas).T))
    except (StopIteration, ValueError):
        return None
    return capas


def dibujar(pagina, lado):
    r = pagina.rect
    escala = lado / max(r.width, r.height)
    doc = pagina.parent
    capas = None
    if (not pagina.rotation and pagina.mediabox == pagina.cropbox == r
            and not pagina.annot_xrefs() and doc.xref_get_key(pagina.xref, 'Group')[0] == 'null'
            and doc.xref_get_key(pagina.xref, 'Resources')[1] == '<<>>'):
        ids = pagina.get_contents()
        if len(ids) == 1 and doc.xref_is_stream(ids[0]):
            tipo, longitud = doc.xref_get_key(ids[0], 'Length')
            if tipo == 'xref':
                longitud = doc.xref_object(int(longitud.split()[0]))
            if longitud.isdecimal() and int(longitud) <= 262144:
                capas = tramas(pagina.read_contents(), escala)
    if not capas:
        pix = pagina.get_pixmap(matrix=pdf.Matrix(escala, escala))
        return pix.width, pix.height, pix.samples

    w, h = max(1, round(r.width * escala)), max(1, round(r.height * escala))
    im = np.ones((h, w, 3), dtype=np.float32)
    for a, b, c, d, tx, ty, color, ancho, filas in capas:
        centros, inicio, fin, cobertura = filas
        det = a*d - b*c
        x = (np.arange(w) + .5) / escala - tx
        # Invertir la matriz por bloques limita la memoria auxiliar al hacer zoom.
        for j in range(0, h, 128):
            bloque = im[j:j+128]
            y = r.height - (np.arange(j, j + len(bloque))[:, None] + .5) / escala - ty
            u, v = (d*x - c*y) / det, (a*y - b*x) / det
            i = np.searchsorted(centros, v - ancho/2).clip(max=len(centros)-1)
            dentro = (abs(v - centros[i]) <= ancho/2) & (u >= inicio[i]) & (u < fin[i])
            alfa = np.where(dentro, cobertura[i], 0).astype(np.float32)[..., None]
            bloque += alfa * (np.asarray(color, dtype=np.float32) - bloque)
    return w, h, np.rint(im * 255).astype(np.uint8).tobytes()


def evento(paso, **campos):
    print(json.dumps(dict(paso=paso, **campos)), flush=True)


def main(ruta, lado, prefijo, *paginas):
    evento('motor', nombre='El Puntillista', version='1 + PyMuPDF ' + pdf.VersionBind)
    t = perf_counter()
    try:
        doc = pdf.open(ruta)
        total = doc.page_count
    except Exception as e:
        evento('abrir', error=str(e))
        return 1
    evento('abrir', s=perf_counter()-t, paginas=total)
    estado = 0
    for n in map(int, paginas):
        t = perf_counter()
        try:
            if not 1 <= n <= total:
                raise ValueError('La página no existe')
            pagina = doc[n-1]
            r = pagina.rect
            w, h, rgb = dibujar(pagina, int(lado))
            tiempo = perf_counter()-t
            with open(f'{prefijo}_p{n}.ppm', 'wb') as f:
                f.write(f'P6\n{w} {h}\n255\n'.encode())
                f.write(rgb)
            evento('pagina', n=n, s=tiempo, pt=[r.width, r.height], px=[w, h])
        except Exception as e:
            evento('pagina', n=n, error=str(e))
            estado = 1
    return estado


if __name__ == '__main__':
    sys.exit(main(*sys.argv[1:]))
