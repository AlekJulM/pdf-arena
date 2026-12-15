#!/usr/bin/env python3
"""
Generador de PDFs "singularidad": ficheros PDF válidos según la especificación
(ISO 32000) diseñados para llevar al límite a un visor de PDF.

Cada monstruo ataca un punto débil distinto:

  fractal    Pesa unos KB. XObjects anidados (DAG, sin recursión ilegal): cada
             nivel dibuja 5 veces el anterior dentro de grupos de transparencia
             aislados, con modos de fusión y máscaras suaves. Las hojas son
             rosetas de cientos de curvas Bézier rellenas con un sombreado
             definido por una función PostScript (tipo 4) que se evalúa por píxel.
             Coste = 5^profundidad.

  abismo     Una sola página de 14400 x 14400 unidades con /UserUnit 75000:
             ~381 km x 381 km (el máximo que permite la especificación).
             Un "plano urbano" en quadtree con detalle a todos los niveles de
             zoom: millones de rectángulos en un único path, un millón de
             edificios rellenos y más de un millón de rótulos. Además, una
             cadena de zoom que baja hasta celdas de ~0,1 mm (rompe la
             precisión de float32).

  gigapixel  Una única imagen de 46341 x 46341 px (> 2^31 píxeles, desborda
             contadores int32), RGB, ~6,4 GB sin comprimir.

  infinito   1.000.000 de páginas metidas en un laberinto:
             - árbol de páginas degenerado de 1.000.000 de niveles de profundidad
               (cada nodo contiene una página y el siguiente nodo);
             - todos los diccionarios comprimidos en object streams repartidos al
               azar, con un xref stream como índice;
             - /MediaBox, /Rotate y /Resources heredados de nodos que pueden estar
               miles de niveles más arriba (/Resources solo existe en la raíz);
             - cada página dibuja un fractal de 3.125 rosetas con transparencias,
               con una rotación y escala distintas;
             - tamaños desde 30x30 pt hasta 381 km, 1.000.000 de marcadores y
               /PageMode /UseOutlines para que se abra la barra lateral.

  malla      Dos sombreados de malla de Gouraud (tipo 5) de 3000x3000 vértices
             (36 millones de triángulos, plegados sobre sí mismos), uno de ellos
             usando al otro como máscara de luminancia con modo de fusión Hue.

Uso:
  python3 generar.py todos
  python3 generar.py fractal --profundidad 11
  python3 generar.py abismo --niveles 10
  python3 generar.py gigapixel --lado 46341
  python3 generar.py infinito --paginas 1000000
  python3 generar.py malla --rejilla 3000

Sin dependencias salvo numpy.
"""
import argparse
import math
import os
import sys
import time
import zlib

import numpy as np


# --------------------------------------------------------------------------
# Escritor PDF mínimo, en streaming (no guarda nada grande en memoria)
# --------------------------------------------------------------------------
class PDF:
    """
    Por defecto usa una tabla xref clásica. Con objstm=K, los objetos escritos con
    obj_c() se empaquetan comprimidos en object streams de K objetos (PDF 1.5) y el
    índice final es un xref stream. Con nbuckets>1 cada objeto cae en un object
    stream elegido al azar, para destruir cualquier localidad.
    """

    def __init__(self, path, version="1.7", objstm=0, nbuckets=1, seed=0):
        self.path = path
        self.f = open(path, "wb", buffering=16 * 1024 * 1024)
        self.off = []  # int = offset (tipo 1); (stm, idx) = dentro de object stream (tipo 2)
        self.objstm = objstm
        self.buckets = [[] for _ in range(max(1, nbuckets))]
        self.brng = np.random.default_rng(seed)
        self.bpick = iter(())
        self.f.write(b"%PDF-" + version.encode() + b"\n%\xe2\xe3\xcf\xd3\n")

    def obj_c(self, num, body):
        """Objeto no-stream que puede ir comprimido dentro de un object stream."""
        if not self.objstm:
            return self.obj(num, body)
        if isinstance(body, str):
            body = body.encode("latin-1")
        try:
            b = next(self.bpick)
        except StopIteration:
            self.bpick = iter(self.brng.integers(0, len(self.buckets), 1_000_000).tolist())
            b = next(self.bpick)
        bucket = self.buckets[b]
        bucket.append((num, body))
        self.off[num - 1] = -1  # pendiente
        if len(bucket) >= self.objstm:
            self._flush(bucket)
            bucket.clear()

    def _flush(self, items):
        if not items:
            return
        sn = self.alloc()
        header, pos = [], 0
        for idx, (num, body) in enumerate(items):
            header.append(b"%d %d" % (num, pos))
            pos += len(body) + 1
            self.off[num - 1] = (sn, idx)
        head = b" ".join(header) + b"\n"
        comp = zlib.compress(head + b"\n".join(b for _, b in items), 6)
        self.off[sn - 1] = self.f.tell()
        self.f.write(b"%d 0 obj\n<< /Type /ObjStm /N %d /First %d /Filter /FlateDecode /Length %d >>\nstream\n"
                     % (sn, len(items), len(head), len(comp)))
        self.f.write(comp)
        self.f.write(b"\nendstream\nendobj\n")

    def alloc(self, k=1):
        start = len(self.off) + 1
        self.off.extend([0] * k)
        return start

    def ids(self, k):
        start = self.alloc(k)
        return tuple(range(start, start + k))

    def obj(self, num, body):
        if isinstance(body, str):
            body = body.encode("latin-1")
        self.off[num - 1] = self.f.tell()
        self.f.write(b"%d 0 obj\n" % num)
        self.f.write(body)
        self.f.write(b"\nendobj\n")

    def small_stream(self, num, dic, data):
        if isinstance(data, str):
            data = data.encode("latin-1")
        self.obj(num, b"<<" + dic.encode("latin-1") + b" /Length %d>>\nstream\n" % len(data)
                 + data + b"\nendstream")

    def stream(self, num, dic, chunks, compress=True, level=6):
        """Escribe un stream a partir de un iterable de trozos, con /Length indirecto."""
        lref = self.alloc()
        self.off[num - 1] = self.f.tell()
        head = f"{num} 0 obj\n<<{dic} /Length {lref} 0 R"
        head += " /Filter /FlateDecode" if compress else ""
        head += ">>\nstream\n"
        self.f.write(head.encode("latin-1"))
        start = self.f.tell()
        raw = 0
        z = zlib.compressobj(level) if compress else None
        for c in chunks:
            if isinstance(c, str):
                c = c.encode("latin-1")
            raw += len(c)
            self.f.write(z.compress(c) if z else c)
        if z:
            self.f.write(z.flush())
        length = self.f.tell() - start
        self.f.write(b"\nendstream\nendobj\n")
        self.obj(lref, str(length))
        return raw, length

    def close(self, root, info_extra=""):
        info = self.alloc()
        self.obj(info, f"<< /Producer (generar.py - PDF singularidad) {info_extra}>>")
        if self.objstm:
            return self._close_xrefstream(root, info)
        missing = [i + 1 for i, o in enumerate(self.off) if o == 0]
        if missing:
            raise RuntimeError(f"objetos sin escribir: {missing[:10]}...")
        xref = self.f.tell()
        if xref > 9_999_999_999:
            raise RuntimeError("fichero > 10 GB: la tabla xref clásica no admite offsets tan grandes")
        n = len(self.off)
        self.f.write(f"xref\n0 {n + 1}\n0000000000 65535 f \n".encode())
        B = 200_000
        for i in range(0, n, B):
            self.f.write("".join("%010d 00000 n \n" % o for o in self.off[i:i + B]).encode())
        self.f.write(f"trailer\n<< /Size {n + 1} /Root {root} 0 R /Info {info} 0 R >>\n"
                     f"startxref\n{xref}\n%%EOF\n".encode())
        self.f.close()
        return os.path.getsize(self.path)

    def _close_xrefstream(self, root, info):
        for b in self.buckets:
            self._flush(b)
            b.clear()
        xs = self.alloc()
        self.off[xs - 1] = self.f.tell()
        bad = [i + 1 for i, o in enumerate(self.off) if o == 0 or o == -1]
        if bad:
            raise RuntimeError(f"objetos sin escribir: {bad[:10]}...")
        n = len(self.off)
        # W [1 6 2]: tipo, offset|nº object stream, generación|índice
        t, f1, f2 = [0], [0], [65535]
        for o in self.off:
            if type(o) is tuple:
                t.append(2); f1.append(o[0]); f2.append(o[1])
            else:
                t.append(1); f1.append(o); f2.append(0)
        f1 = np.array(f1, dtype=np.int64)
        f2 = np.array(f2, dtype=np.int64)
        ent = np.empty((n + 1, 9), dtype=np.uint8)
        ent[:, 0] = t
        for k in range(6):
            ent[:, 1 + k] = (f1 >> (8 * (5 - k))) & 0xFF
        ent[:, 7] = f2 >> 8
        ent[:, 8] = f2 & 0xFF
        comp = zlib.compress(ent.tobytes(), 6)
        self.f.write(f"{xs} 0 obj\n<< /Type /XRef /Size {n + 1} /W [1 6 2] /Root {root} 0 R "
                     f"/Info {info} 0 R /Filter /FlateDecode /Length {len(comp)} >>\nstream\n".encode())
        self.f.write(comp)
        self.f.write(f"\nendstream\nendobj\nstartxref\n{self.off[xs - 1]}\n%%EOF\n".encode())
        self.f.close()
        return os.path.getsize(self.path)


def human(nbytes):
    for u in ["B", "KB", "MB", "GB", "TB"]:
        if nbytes < 1024 or u == "TB":
            return f"{nbytes:.1f} {u}"
        nbytes /= 1024


def mat(scale, deg, cx, cy, child_c=500.0):
    """Matriz que escala+rota un hijo de 1000x1000 y pone su centro en (cx, cy)."""
    a = math.radians(deg)
    c, s = math.cos(a) * scale, math.sin(a) * scale
    tx = cx - (c * child_c - s * child_c)
    ty = cy - (s * child_c + c * child_c)
    return f"{c:.6f} {s:.6f} {-s:.6f} {c:.6f} {tx:.4f} {ty:.4f} cm"


def rosette(K, cx=500.0, cy=500.0, R=470.0, petals=7, wob=3):
    """Path cerrado con K curvas Bézier cúbicas."""
    pts = []
    for i in range(K + 1):
        a = 2 * math.pi * i / K
        r = R * (0.55 + 0.45 * math.sin(petals * a) * math.cos(wob * a))
        pts.append((a, r))
    da = 2 * math.pi / K
    out = []
    a0, r0 = pts[0]
    out.append(f"{cx + r0 * math.cos(a0):.3f} {cy + r0 * math.sin(a0):.3f} m")
    for i in range(K):
        a0, r0 = pts[i]
        a1, r1 = pts[i + 1]
        k1 = 1.25 if i % 2 else 0.8
        k2 = 0.8 if i % 2 else 1.25
        c1a, c2a = a0 + da / 3, a0 + 2 * da / 3
        out.append(
            f"{cx + r0 * k1 * math.cos(c1a):.3f} {cy + r0 * k1 * math.sin(c1a):.3f} "
            f"{cx + r1 * k2 * math.cos(c2a):.3f} {cy + r1 * k2 * math.sin(c2a):.3f} "
            f"{cx + r1 * math.cos(a1):.3f} {cy + r1 * math.sin(a1):.3f} c")
    out.append("h")
    return " ".join(out)


# Función PostScript (tipo 4) evaluada por píxel: (x y) -> (r g b)
PS_FUNC = ("{ 2 copy mul 0.01 mul sin 1 add 2 div 3 1 roll "
           "0.9 mul sin exch 1.3 mul cos add 2 add 4 div dup 1 exch sub }")


# --------------------------------------------------------------------------
# 1. FRACTAL
# --------------------------------------------------------------------------
def fractal_forms(p, profundidad, curvas):
    """Construye la cadena de Form XObjects del fractal y devuelve el id del nivel superior."""
    fn = p.alloc()
    p.stream(fn, "/FunctionType 4 /Domain [0 1000 0 1000] /Range [0 1 0 1 0 1]",
             [PS_FUNC], compress=False)
    sh = p.alloc()
    p.obj_c(sh, f"<< /ShadingType 1 /ColorSpace /DeviceRGB /Domain [0 1000 0 1000] "
                f"/Function {fn} 0 R >>")

    # Máscara de luminancia: sombreado radial
    mfn = p.alloc()
    p.obj_c(mfn, "<< /FunctionType 2 /Domain [0 1] /C0 [1] /C1 [0] /N 1.5 >>")
    msh = p.alloc()
    p.obj_c(msh, f"<< /ShadingType 3 /ColorSpace /DeviceGray /Coords [500 500 0 500 500 520] "
                 f"/Function {mfn} 0 R /Extend [true true] >>")
    mform = p.alloc()
    p.stream(mform, "/Type /XObject /Subtype /Form /BBox [0 0 1000 1000] "
                    "/Group << /S /Transparency /CS /DeviceGray >> "
                    f"/Resources << /Shading << /M {msh} 0 R >> >>", ["/M sh"])

    gs = p.alloc(4)
    p.obj_c(gs + 0, "<< /Type /ExtGState /ca 0.75 /CA 0.75 /BM /Multiply >>")
    p.obj_c(gs + 1, "<< /Type /ExtGState /ca 0.9 /BM /Screen >>")
    p.obj_c(gs + 2, f"<< /Type /ExtGState /BM /Difference /SMask << /Type /Mask /S /Luminosity "
                    f"/G {mform} 0 R >> >>")
    p.obj_c(gs + 3, "<< /Type /ExtGState /ca 0.85 /BM /Luminosity >>")
    gsdict = " ".join(f"/G{i} {gs + i} 0 R" for i in range(4))

    path = rosette(curvas)
    leaf = p.alloc()
    p.stream(leaf, "/Type /XObject /Subtype /Form /BBox [0 0 1000 1000] "
                   f"/Resources << /Shading << /Sh0 {sh} 0 R >> >>",
             [f"q {path} W n /Sh0 sh Q 0.8 w 0.12 0.05 0.25 RG 1 j {path} S"])

    placements = [("G0", 0.5, 2, 250, 250), ("G1", 0.5, -3, 750, 250),
                  ("G3", 0.5, 4, 250, 750), ("G0", 0.5, -2, 750, 750),
                  ("G2", 0.48, 45, 500, 500)]
    prev = leaf
    for lvl in range(1, profundidad + 1):
        f = p.alloc()
        content = " ".join(f"q /{g} gs {mat(s, d, x, y)} /F Do Q" for g, s, d, x, y in placements)
        p.stream(f, "/Type /XObject /Subtype /Form /BBox [0 0 1000 1000] "
                    "/Group << /S /Transparency /I true /CS /DeviceRGB >> "
                    f"/Resources << /XObject << /F {prev} 0 R >> /ExtGState << {gsdict} >> >>",
                 [content])
        prev = f
    return prev


def gen_fractal(out, profundidad=11, curvas=300):
    p = PDF(out)
    catalog, pages, page = p.ids(3)
    prev = fractal_forms(p, profundidad, curvas)

    contents = p.alloc()
    p.stream(contents, "", ["q 5 0 0 5 0 0 cm /F Do Q"])
    p.obj(page, f"<< /Type /Page /Parent {pages} 0 R /MediaBox [0 0 5000 5000] "
                f"/Group << /S /Transparency /CS /DeviceRGB >> "
                f"/Resources << /XObject << /F {prev} 0 R >> >> /Contents {contents} 0 R >>")
    p.obj(pages, f"<< /Type /Pages /Kids [{page} 0 R] /Count 1 >>")
    p.obj(catalog, f"<< /Type /Catalog /Pages {pages} 0 R >>")
    size = p.close(catalog)
    hojas = 5 ** profundidad
    print(f"  fractal: profundidad {profundidad} -> {hojas:,} rosetas, "
          f"{hojas * curvas * 2:,} curvas Bézier, "
          f"{sum(5 ** k for k in range(profundidad)):,} grupos de transparencia; "
          f"fichero {human(size)}")


# --------------------------------------------------------------------------
# 2. ABISMO
# --------------------------------------------------------------------------
W_ABISMO = 14400.0


def abismo_chunks(L, deep, seed=1):
    rng = np.random.default_rng(seed)
    W = W_ABISMO
    yield "1 J 1 j 0.96 0.95 0.90 rg 0 0 14400 14400 re f\n"
    for lvl in range(L + 1):
        n = 2 ** lvl
        s = W / n
        m = s * 0.03
        lw = max(s * 0.004, 0.0005)
        g = 0.15 + 0.6 * lvl / max(L, 1)
        # Todas las manzanas del nivel en UN único path (n*n subpaths)
        yield f"{lw:.5f} w {g:.3f} {g * 0.8:.3f} {g * 0.6:.3f} RG\n"
        fmt_r = "%.4f %.4f %.4f %.4f re\n"
        xs = (np.arange(n) * s + m).tolist()
        for row in range(n):
            y = row * s + m
            yield "".join([fmt_r % (x, y, s - 2 * m, s - 2 * m) for x in xs])
        yield "S\n"

        if lvl == L:
            # Un edificio (polígono de 8 vértices, relleno) por celda
            fmt_b = "%.3f %.3f %.3f rg %.4f %.4f m " + "%.4f %.4f l " * 7 + "h f\n"
            ang = np.arange(8) * (np.pi / 4)
            for row in range(n):
                cx = (np.arange(n) + 0.5) * s
                cy = np.full(n, (row + 0.5) * s)
                rad = s * (0.22 + 0.16 * rng.random((n, 8)))
                a = ang[None, :] + rng.normal(0, 0.12, (n, 8))
                px = cx[:, None] + rad * np.cos(a)
                py = cy[:, None] + rad * np.sin(a)
                col = 0.35 + 0.6 * rng.random((n, 3))
                arr = np.empty((n, 19))
                arr[:, :3] = col
                arr[:, 3::2] = px
                arr[:, 4::2] = py
                yield "".join([fmt_b % tuple(r) for r in arr.tolist()])

        # Rótulos: uno por celda en todos los niveles
        fs = s * 0.06
        yield f"0.05 0.05 0.1 rg\n"
        fmt_t = "BT /F1 %.5f Tf %.4f %.4f Td (Z%d-%d-%d) Tj ET\n"
        for row in range(n):
            y = row * s + m * 2
            yield "".join([fmt_t % (fs, col * s + m * 2, y, lvl, row, col) for col in range(n)])

    # Cadena de zoom hacia la singularidad
    tx, ty = W * 0.6180339887, W * 0.3819660113
    yield "0.6 0 0 RG 0.6 0 0 rg\n"
    for k in range(L + 1, deep + 1):
        s = W / 2 ** k
        x0 = math.floor(tx / s) * s
        y0 = math.floor(ty / s) * s
        txt = "SINGULARIDAD" if k == deep else f"nivel {k}: celda de {s * 75000 / 72 * 0.0254:.6g} m"
        yield (f"{s * 0.01:.15f} w {x0:.15f} {y0:.15f} {s:.15f} {s:.15f} re S "
               f"BT /F1 {s * 0.05:.15f} Tf {x0 + s * 0.05:.15f} {y0 + s * 0.05:.15f} Td ({txt}) Tj ET\n")


def gen_abismo(out, niveles=10, profundo=32):
    p = PDF(out)
    catalog, pages, page = p.ids(3)
    font = p.alloc()
    p.obj(font, "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
    contents = p.alloc()
    raw, comp = p.stream(contents, "", abismo_chunks(niveles, profundo), level=6)
    p.obj(page, f"<< /Type /Page /Parent {pages} 0 R /MediaBox [0 0 14400 14400] /UserUnit 75000 "
                f"/Resources << /Font << /F1 {font} 0 R >> >> /Contents {contents} 0 R >>")
    p.obj(pages, f"<< /Type /Pages /Kids [{page} 0 R] /Count 1 >>")
    p.obj(catalog, f"<< /Type /Catalog /Pages {pages} 0 R >>")
    size = p.close(catalog)
    celdas = sum(4 ** k for k in range(niveles + 1))
    print(f"  abismo: 381 km x 381 km, {celdas:,} manzanas + {celdas:,} rótulos + "
          f"{4 ** niveles:,} edificios; stream de contenido {human(raw)} sin comprimir; "
          f"fichero {human(size)}")


# --------------------------------------------------------------------------
# 3. GIGAPIXEL
# --------------------------------------------------------------------------
def gigapixel_chunks(side, rows=128, seed=2):
    rng = np.random.default_rng(seed)
    X = np.arange(side, dtype=np.float32)
    Xi = np.arange(side)
    t0 = time.time()
    for y0 in range(0, side, rows):
        h = min(rows, side - y0)
        Y = np.arange(y0, y0 + h, dtype=np.float32)[:, None]
        Yi = np.arange(y0, y0 + h)[:, None]
        t = (np.sin(X * 0.00071) * np.cos(Y * 0.00053)
             + 0.5 * np.sin((X + Y) * 0.0031)
             + 0.25 * np.cos((X - Y) * 0.017))
        base = (t + 1.75) / 3.5
        rgb = np.empty((h, side, 3), dtype=np.uint8)
        noise = rng.integers(0, 4, size=(h, side), dtype=np.uint8)
        rgb[..., 0] = (base * 170 + 40).astype(np.uint8) + noise
        rgb[..., 1] = (base * 140 + 60 + 25 * np.sin(Y * 0.0002)).astype(np.uint8) + noise
        rgb[..., 2] = (130 - base * 70).astype(np.uint8) + noise
        streets = ((Xi % 600) < 9)[None, :] | ((Yi % 600) < 9)
        rgb[streets] = 235
        yield rgb.tobytes()
        if (y0 // rows) % 40 == 0:
            pct = 100 * (y0 + h) / side
            el = time.time() - t0
            print(f"    gigapixel {pct:5.1f}%  ({el:.0f}s)", flush=True)


def gen_gigapixel(out, lado=46341):
    p = PDF(out)
    catalog, pages, page = p.ids(3)
    img = p.alloc()
    raw, comp = p.stream(img, f"/Type /XObject /Subtype /Image /Width {lado} /Height {lado} "
                              f"/ColorSpace /DeviceRGB /BitsPerComponent 8 /Interpolate true",
                         gigapixel_chunks(lado), level=1)
    pt = lado * 72 / 300  # 300 ppp
    contents = p.alloc()
    p.stream(contents, "", [f"q {pt:.2f} 0 0 {pt:.2f} 0 0 cm /Im Do Q"])
    p.obj(page, f"<< /Type /Page /Parent {pages} 0 R /MediaBox [0 0 {pt:.2f} {pt:.2f}] "
                f"/Resources << /XObject << /Im {img} 0 R >> >> /Contents {contents} 0 R >>")
    p.obj(pages, f"<< /Type /Pages /Kids [{page} 0 R] /Count 1 >>")
    p.obj(catalog, f"<< /Type /Catalog /Pages {pages} 0 R >>")
    size = p.close(catalog)
    print(f"  gigapixel: {lado:,} x {lado:,} = {lado * lado:,} px "
          f"({'>' if lado * lado > 2 ** 31 else '<='} 2^31), {human(raw)} descomprimida; "
          f"fichero {human(size)}")


# --------------------------------------------------------------------------
# 4. INFINITO
# --------------------------------------------------------------------------
def gen_infinito(out, paginas=1_000_000, marcadores=True, fractal_pagina=5, objstm=2000, seed=3):
    """
    Laberinto de páginas:
      1. Árbol de páginas degenerado: cada nodo /Pages contiene una página y el
         siguiente nodo -> profundidad N.
      2. Todos los diccionarios van comprimidos en object streams repartidos al azar,
         con un xref stream como índice.
      3. /MediaBox, /Rotate y /Resources se heredan de nodos lejanos del árbol
         (/Resources solo existe en la raíz).
      4. Cada página dibuja un fractal (5^fractal_pagina rosetas con transparencias)
         con una transformación distinta.
    """
    rng = np.random.default_rng(seed)
    N = paginas
    n_est = 3 * N + (N // 1000 + 2) + 100  # nodos + páginas + marcadores
    p = PDF(out, objstm=objstm, nbuckets=max(1, n_est // objstm), seed=seed)
    catalog = p.alloc()
    font = p.alloc()
    p.obj_c(font, "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
    top = fractal_forms(p, fractal_pagina, 300)
    res = p.alloc()
    p.obj_c(res, f"<< /XObject << /Fr {top} 0 R >> /Font << /F1 {font} 0 R >> >>")

    nodes = p.alloc(N)      # nodo k: /Kids [página k, nodo k+1]
    base = p.alloc(2 * N)   # página k -> base+2k, contenido -> base+2k+1

    sizes = [(30, 30), (595, 842), (842, 595), (2384, 3370), (14400, 150),
             (150, 14400), (14400, 14400), (200, 200), (612, 792)]
    probs = np.array([4, 30, 15, 8, 4, 4, 3, 6, 26], dtype=float)
    probs /= probs.sum()
    idx = np.arange(N)

    # Tramos heredados: el nodo que define el valor puede estar miles de niveles arriba
    mb_def = rng.random(N) < 1 / 3000
    mb_def[0] = True
    mb_val = rng.choice(len(sizes), size=N, p=probs)
    mb_eff = mb_val[np.maximum.accumulate(np.where(mb_def, idx, 0))]
    rot_def = rng.random(N) < 1 / 5000
    rot_def[0] = True
    rot_val = rng.choice([0, 90, 180, 270], size=N, p=[0.55, 0.15, 0.15, 0.15])
    rot_eff = rot_val[np.maximum.accumulate(np.where(rot_def, idx, 0))]
    # Algunas páginas definen su propio /MediaBox
    own = rng.random(N) < 0.15
    own_val = rng.choice(len(sizes), size=N, p=probs)
    huge = rng.random(N) < 1e-4  # 1 de cada 10.000: página de 381 km
    own |= huge
    own_val[huge] = 6
    eff = np.where(own, own_val, mb_eff)
    ang = rng.uniform(-180, 180, N)
    esc = rng.uniform(0.6, 1.0, N)

    t0 = time.time()
    for k in range(N):
        node, pg, ct = nodes + k, base + 2 * k, base + 2 * k + 1
        kids = f"{pg} 0 R {node + 1} 0 R" if k < N - 1 else f"{pg} 0 R"
        attrs = f" /Parent {node - 1} 0 R" if k else ""
        if mb_def[k]:
            w, h = sizes[mb_val[k]]
            attrs += f" /MediaBox [0 0 {w} {h}]"
        if rot_def[k]:
            attrs += f" /Rotate {rot_val[k]}"
        if k == 0:
            attrs += f" /Resources {res} 0 R"
        p.obj_c(node, f"<< /Type /Pages /Kids [{kids}] /Count {N - k}{attrs} >>")

        w, h = sizes[eff[k]]
        pattrs = f" /MediaBox [0 0 {w} {h}]" if own[k] else ""
        if huge[k]:
            pattrs += " /UserUnit 75000"
        p.obj_c(pg, f"<< /Type /Page /Parent {node} 0 R{pattrs} /Contents {ct} 0 R >>")

        m = min(w, h)
        fs = max(m * 0.06, 2)
        p.small_stream(ct, "", f"q {mat(m / 1000 * esc[k], ang[k], w / 2, h / 2)} /Fr Do Q "
                               f"0 0 0 rg BT /F1 {fs:.2f} Tf {w * 0.03:.2f} {h * 0.03:.2f} Td "
                               f"(Pagina {k + 1} de {N}) Tj ET")
        if k % 100_000 == 0 and k:
            print(f"    infinito {k:,}/{N:,} páginas ({time.time() - t0:.0f}s)", flush=True)

    outl = ""
    if marcadores:
        PER = 1000
        C = math.ceil(N / PER)
        oroot = p.alloc()
        ch = p.alloc(C)
        it = p.alloc(N)
        for c in range(C):
            a, b = c * PER, min(N, (c + 1) * PER)
            prev = f" /Prev {ch + c - 1} 0 R" if c else ""
            nxt = f" /Next {ch + c + 1} 0 R" if c < C - 1 else ""
            p.obj_c(ch + c, f"<< /Title (Capitulo {c + 1}) /Parent {oroot} 0 R{prev}{nxt} "
                            f"/First {it + a} 0 R /Last {it + b - 1} 0 R /Count {-(b - a)} "
                            f"/Dest [{base + 2 * a} 0 R /Fit] >>")
            for i in range(a, b):
                prev = f" /Prev {it + i - 1} 0 R" if i > a else ""
                nxt = f" /Next {it + i + 1} 0 R" if i < b - 1 else ""
                p.obj_c(it + i, f"<< /Title (Pagina {i + 1}) /Parent {ch + c} 0 R{prev}{nxt} "
                                f"/Dest [{base + 2 * i} 0 R /Fit] >>")
        p.obj_c(oroot, f"<< /Type /Outlines /First {ch} 0 R /Last {ch + C - 1} 0 R /Count {C} >>")
        outl = f" /Outlines {oroot} 0 R /PageMode /UseOutlines"

    p.obj(catalog, f"<< /Type /Catalog /Pages {nodes} 0 R{outl} >>")
    size = p.close(catalog)
    print(f"  infinito: {N:,} páginas en un árbol de profundidad {N:,} ({int(huge.sum())} de 381 km), "
          f"fractal de {5 ** fractal_pagina:,} rosetas por página, "
          f"{'%d marcadores' % N if marcadores else 'sin marcadores'}, "
          f"object streams de {objstm} objetos; fichero {human(size)}")


# --------------------------------------------------------------------------
# 5. MALLA
# --------------------------------------------------------------------------
def mesh_chunks(G, variant, rows=100):
    dt = np.dtype([("x", ">u2"), ("y", ">u2"), ("r", "u1"), ("g", "u1"), ("b", "u1")])
    u = np.linspace(0, 1, G)
    fx, fy = (31, 29) if variant == 0 else (43, 37)
    for j0 in range(0, G, rows):
        v = np.linspace(0, 1, G)[j0:j0 + rows][:, None]
        x = 1000 * u + 160 * np.sin(v * fx + u * 7) + 90 * np.sin(u * 53) * np.cos(v * 41)
        y = 1000 * v + 160 * np.cos(u * fy - v * 5) + 90 * np.sin(v * 47) * np.cos(u * 37)
        a = np.empty(x.shape, dtype=dt)
        a["x"] = np.clip((x + 200) / 1400 * 65535, 0, 65535).astype(np.uint16)
        a["y"] = np.clip((y + 200) / 1400 * 65535, 0, 65535).astype(np.uint16)
        a["r"] = (127.5 + 127.5 * np.sin(u * 40 + v * 13 + variant)).astype(np.uint8)
        a["g"] = (127.5 + 127.5 * np.sin(u * 17 - v * 29 + 2)).astype(np.uint8)
        a["b"] = (127.5 + 127.5 * np.cos(u * 23 * v + v * 11)).astype(np.uint8)
        yield a.tobytes()


def gen_malla(out, rejilla=3000):
    G = rejilla
    p = PDF(out)
    catalog, pages, page = p.ids(3)
    shd = "/ShadingType 5 /ColorSpace /DeviceRGB /BitsPerCoordinate 16 /BitsPerComponent 8 " \
          f"/VerticesPerRow {G} /Decode [-200 1200 -200 1200 0 1 0 1 0 1]"
    s1, s2 = p.ids(2)
    raw1, _ = p.stream(s1, shd, mesh_chunks(G, 0))
    raw2, _ = p.stream(s2, shd, mesh_chunks(G, 1))
    mform = p.alloc()
    p.stream(mform, "/Type /XObject /Subtype /Form /BBox [0 0 4000 4000] "
                    "/Group << /S /Transparency /CS /DeviceRGB >> "
                    f"/Resources << /Shading << /S1 {s1} 0 R >> >>", ["4 0 0 4 0 0 cm /S1 sh"])
    ga, gb = p.ids(2)
    p.obj(ga, "<< /Type /ExtGState /BM /Normal >>")
    p.obj(gb, f"<< /Type /ExtGState /BM /Hue /ca 0.8 /SMask << /Type /Mask /S /Luminosity "
              f"/G {mform} 0 R >> >>")
    contents = p.alloc()
    p.stream(contents, "", ["q /GA gs 4 0 0 4 0 0 cm /S1 sh Q q /GB gs 4 0 0 4 0 0 cm /S2 sh Q"])
    p.obj(page, f"<< /Type /Page /Parent {pages} 0 R /MediaBox [0 0 4000 4000] "
                f"/Group << /S /Transparency /CS /DeviceRGB >> "
                f"/Resources << /Shading << /S1 {s1} 0 R /S2 {s2} 0 R >> "
                f"/ExtGState << /GA {ga} 0 R /GB {gb} 0 R >> >> /Contents {contents} 0 R >>")
    p.obj(pages, f"<< /Type /Pages /Kids [{page} 0 R] /Count 1 >>")
    p.obj(catalog, f"<< /Type /Catalog /Pages {pages} 0 R >>")
    size = p.close(catalog)
    tris = 2 * (G - 1) ** 2
    print(f"  malla: 2 mallas de {G}x{G} vértices = {2 * tris:,} triángulos "
          f"(una se usa también como máscara), {human(raw1 + raw2)} sin comprimir; "
          f"fichero {human(size)}")


# --------------------------------------------------------------------------
def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("monstruo", choices=["fractal", "abismo", "gigapixel", "infinito", "malla", "todos"])
    ap.add_argument("--out", default=os.path.join(os.path.dirname(os.path.abspath(__file__)), "out"))
    ap.add_argument("--sufijo", default="")
    ap.add_argument("--profundidad", type=int, default=11, help="fractal: niveles (coste 5^n)")
    ap.add_argument("--curvas", type=int, default=300, help="fractal: curvas por roseta")
    ap.add_argument("--niveles", type=int, default=10, help="abismo: niveles del quadtree (4^n celdas)")
    ap.add_argument("--profundo", type=int, default=32, help="abismo: nivel de la cadena de zoom")
    ap.add_argument("--lado", type=int, default=46341, help="gigapixel: lado en píxeles")
    ap.add_argument("--paginas", type=int, default=1_000_000, help="infinito: número de páginas")
    ap.add_argument("--sin-marcadores", action="store_true", help="infinito: no generar índice")
    ap.add_argument("--fractal-pagina", type=int, default=5, help="infinito: profundidad del fractal de cada página")
    ap.add_argument("--objstm", type=int, default=2000, help="infinito: objetos por object stream")
    ap.add_argument("--rejilla", type=int, default=3000, help="malla: vértices por lado")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)

    todo = ["fractal", "abismo", "malla", "infinito", "gigapixel"] if a.monstruo == "todos" else [a.monstruo]
    for m in todo:
        path = os.path.join(a.out, f"singularidad_{m}{a.sufijo}.pdf")
        print(f"Generando {path} ...", flush=True)
        t = time.time()
        if m == "fractal":
            gen_fractal(path, a.profundidad, a.curvas)
        elif m == "abismo":
            gen_abismo(path, a.niveles, a.profundo)
        elif m == "gigapixel":
            gen_gigapixel(path, a.lado)
        elif m == "infinito":
            gen_infinito(path, a.paginas, not a.sin_marcadores, a.fractal_pagina, a.objstm)
        elif m == "malla":
            gen_malla(path, a.rejilla)
        print(f"  ({time.time() - t:.1f}s)", flush=True)


if __name__ == "__main__":
    main()
