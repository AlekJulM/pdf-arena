#!/usr/bin/env python3
"""Genera las PÁGINAS CORRIENTES: PDFs pequeños y válidos con lo que lleva cualquier documento (formas, trazos, texto,
degradados, imágenes, transparencia, recortes, patrones, tablas...), mezclado y colocado al azar, y su respuesta correcta.

Los monstruos miden la fuerza bruta y la conformidad pregunta por una feature cada vez, con un color liso como respuesta.
Ninguno de los dos distingue a quien dibuja un triángulo de quien pinta el rectángulo que lo envuelve. Aquí sí: no hay
nada difícil, pero hay que dibujarlo de verdad.

- Cada página lleva tres elementos de TIPOS distintos sobre un fondo, y un envoltorio (ENVOLTORIOS): xref clásica o en
  stream, contenido partido o comprimido, página girada, recursos heredados...
- El reparto es fijo (`plan`): con cualquier semilla hay las mismas páginas de cada tipo, así que la dificultad no cambia.
  La semilla cambia las formas, las medidas, los colores, el sitio, las palabras y la escritura.
- La respuesta sale de la misma descripción de la escena, dibujada aquí con numpy y 4x4 muestras por píxel, sin ningún
  motor. Se comprueba con los motores maduros, que tienen que coincidir con ella.
- Solo entra lo que ISO 32000 deja claro y no depende de la política de dibujo: nada de líneas de menos de un píxel, de
  imágenes con detalle fino, de CMYK ni de fuentes sin incrustar.

  python3 corrientes.py [--semilla N] [--out DIR]
"""
import argparse
import base64
import functools
import json
import math
import os
import random
import struct
import sys
import zlib
from concurrent.futures import ProcessPoolExecutor

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import conforme  # noqa: E402
import generar  # noqa: E402

RAIZ = os.path.dirname(os.path.abspath(__file__))
SALIDA = os.path.join(RAIZ, "out", "corrientes")
PAGINAS = 96
MUESTRAS = 4            # por píxel y eje
INTENTOS = 24


def umbral(tipos):
    """La parte de los bloques que se perdona: bordes y suavizados. En los mosaicos, más, porque hay quien redondea la celda
    al píxel (Poppler) y los motivos se van corriendo un poco."""
    return 0.045 if "mosaico" in tipos else 0.025


# --- matrices (a b c d e f), como en PDF: x' = a·x + c·y + e ------------------------------------------------

def por(m, n):
    """Primero `m` y después `n`."""
    a, b, c, d, e, f = m
    A, B, C, D, E, F = n
    return (a * A + b * C, a * B + b * D, c * A + d * C, c * B + d * D, e * A + f * C + E, e * B + f * D + F)


def inversa(m):
    a, b, c, d, e, f = m
    k = a * d - b * c
    return (d / k, -b / k, -c / k, a / k, (c * f - d * e) / k, (b * e - a * f) / k)


def aplica(m, p):
    p = np.asarray(p, float).reshape(-1, 2)
    return np.stack([m[0] * p[:, 0] + m[2] * p[:, 1] + m[4], m[1] * p[:, 0] + m[3] * p[:, 1] + m[5]], 1)


# --- la respuesta: un rasterizador mínimo por muestreo ------------------------------------------------------

FUSION = {
    "Normal": lambda b, s: s, "Multiply": lambda b, s: b * s, "Screen": lambda b, s: b + s - b * s,
    "Darken": np.minimum, "Lighten": np.maximum, "Difference": lambda b, s: np.abs(b - s),
}


class Lienzo:
    """Color premultiplicado y alfa por muestra (ISO 32000-1, 11.3)."""

    def __init__(self, w, h, fondo=None):
        self.w, self.h = w, h
        self.p = np.zeros((h, w, 3), np.float32)
        self.a = np.zeros((h, w), np.float32)
        if fondo is not None:
            self.p[:] = fondo
            self.a[:] = 1

    def pinta(self, zona, color, alfa=1.0, modo="Normal", recorte=None):
        """`zona`: (fila0, col0, máscara). `color`: rgb, o función de las (x, y) de las muestras a (rgb, alfa)."""
        f0, c0, m = zona
        if not m.size:
            return
        s = (slice(f0, f0 + m.shape[0]), slice(c0, c0 + m.shape[1]))
        as_ = m.astype(np.float32)
        if recorte is not None:
            as_ = as_ * recorte[s]
        if callable(color):
            y, x = np.mgrid[f0:f0 + m.shape[0], c0:c0 + m.shape[1]]
            cs, ac = color(x + 0.5, y + 0.5)
            as_ = as_ * ac
        else:
            cs = np.asarray(color, np.float32)
        as_ = (as_ * (alfa if np.isscalar(alfa) else alfa[s]))[..., None]
        p, ab = self.p[s], self.a[s][..., None]
        if modo == "Normal":
            q = (1 - as_) * p + as_ * cs
        else:
            b = np.divide(p, ab, out=np.zeros_like(p), where=ab > 0)
            q = (1 - as_) * p + as_ * ((1 - ab) * cs + ab * FUSION[modo](b, cs))
        self.p[s] = q
        self.a[s] = (ab + as_ - ab * as_)[..., 0]

    def grupo(self, otro, alfa=1.0, modo="Normal", recorte=None):
        """Un grupo aislado ya dibujado en `otro`, de las mismas medidas."""
        def color(x, y):
            return (np.divide(otro.p, otro.a[..., None], out=np.zeros_like(otro.p), where=otro.a[..., None] > 0), otro.a)
        self.pinta((0, 0, np.ones((self.h, self.w), bool)), color, alfa, modo, recorte)


def zona(polis, w, h, par=False):
    """Las muestras dentro de los polígonos (en coordenadas de muestra), con la regla no nula o la par-impar."""
    a = np.concatenate([np.asarray(p, float) for p in polis])
    b = np.concatenate([np.roll(np.asarray(p, float), -1, 0) for p in polis])
    f0, f1 = max(0, math.floor(a[:, 1].min())), min(h, math.ceil(a[:, 1].max()) + 1)
    c0, c1 = max(0, math.floor(a[:, 0].min())), min(w, math.ceil(a[:, 0].max()) + 1)
    if f1 <= f0 or c1 <= c0:
        return 0, 0, np.zeros((0, 0), bool)
    lo = np.clip(np.ceil(np.minimum(a[:, 1], b[:, 1]) - 0.5), f0, f1).astype(int)
    hi = np.clip(np.ceil(np.maximum(a[:, 1], b[:, 1]) - 0.5), f0, f1).astype(int)
    n = hi - lo
    k = np.repeat(np.arange(len(n)), n)
    fila = np.arange(len(k)) - np.repeat(np.cumsum(n) - n, n) + lo[k]
    x = a[k, 0] + (fila + 0.5 - a[k, 1]) * (b[k, 0] - a[k, 0]) / (b[k, 1] - a[k, 1])
    col = np.clip(np.ceil(x - 0.5), c0, c1).astype(int) - c0
    v = np.zeros((f1 - f0, c1 - c0 + 1), np.int32)
    np.add.at(v, (fila - f0, col), np.where(b[k, 1] > a[k, 1], 1, -1))
    v = np.cumsum(v, 1)[:, :-1]
    return f0, c0, (v & 1 if par else v) != 0


def _derecho(p):
    p = np.asarray(p, float)
    x, y = p[:, 0], p[:, 1]
    return p if np.dot(x, np.roll(y, -1)) >= np.dot(y, np.roll(x, -1)) else p[::-1]


def _disco(c, r, n=48):
    t = np.arange(n) * 2 * math.pi / n
    r = r / math.sqrt(math.sin(2 * math.pi / n) / (2 * math.pi / n))     # con la misma área que el círculo
    return np.stack([c[0] + r * np.cos(t), c[1] + r * np.sin(t)], 1)


def contorno_trazo(pts, ancho, remate, union, cerrado=False, inglete=10.0):
    """Los polígonos (todos en el mismo sentido) cuya unión es el trazo de la polilínea."""
    pts = [np.asarray(p, float) for p in pts]
    r, out, n = ancho / 2, [], len(pts)
    segs = [(pts[i], pts[(i + 1) % n]) for i in range(n if cerrado else n - 1)]
    dirs = [(b - a) / np.hypot(*(b - a)) for a, b in segs]
    for i, ((a, b), d) in enumerate(zip(segs, dirs)):
        nn = np.array([-d[1], d[0]]) * r
        if remate == 2 and not cerrado:
            a = a - d * r if i == 0 else a
            b = b + d * r if i == len(segs) - 1 else b
        out.append([a + nn, b + nn, b - nn, a - nn])
    if remate == 1 and not cerrado:
        out += [_disco(pts[0], r), _disco(pts[-1], r)]
    for i in range(len(segs) if cerrado else len(segs) - 1):
        d1, d2 = dirs[i], dirs[(i + 1) % len(segs)]
        p = segs[i][1]
        cruz, coseno = d1[0] * d2[1] - d1[1] * d2[0], float(np.dot(d1, d2))
        if abs(cruz) < 1e-9 and coseno > 0:
            continue
        if union == 1:
            out.append(_disco(p, r))
            continue
        lado = -1 if cruz > 0 else 1              # el lado de fuera de la esquina
        n1, n2 = np.array([-d1[1], d1[0]]) * r * lado, np.array([-d2[1], d2[0]]) * r * lado
        mitad = math.sqrt(max(0.0, (1 + coseno) / 2))        # el seno de medio ángulo entre los segmentos
        if union == 0 and mitad > 0 and 1 / mitad <= inglete:
            out.append([p, p + n1, p + (n1 + n2) / (1 + coseno), p + n2])
        else:
            out.append([p, p + n1, p + n2])
    return [_derecho(q) for q in out]


def partir_guiones(pts, guion, fase):
    """Los tramos con tinta de la polilínea."""
    pts = [np.asarray(p, float) for p in pts]
    if len(guion) % 2:
        guion = guion * 2
    i, queda = 0, fase
    while queda >= guion[i]:
        queda -= guion[i]
        i = (i + 1) % len(guion)
    falta, tramos, act = guion[i] - queda, [], [pts[0]] if i % 2 == 0 else None
    for a, b in zip(pts, pts[1:]):
        largo = float(np.hypot(*(b - a)))
        x = 0.0
        while largo - x > falta:
            x += falta
            p = a + (b - a) * x / largo
            if act is not None:
                tramos.append(act + [p])
                act = None
            else:
                act = [p]
            i = (i + 1) % len(guion)
            falta = guion[i]
        falta -= largo - x
        if act is not None:
            act.append(b)
    if act is not None and len(act) > 1:
        tramos.append(act)
    return tramos


def bezier(p0, p1, p2, p3, n=24):
    t = (np.arange(1, n + 1) / n)[:, None]
    p0, p1, p2, p3 = (np.asarray(p, float) for p in (p0, p1, p2, p3))
    return (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3 * p3


# --- la escena: cada elemento escribe su contenido PDF y pinta su respuesta -----------------------------------

def num(v):
    s = f"{v:.3f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


def nums(*v):
    return " ".join(num(x) for x in v)


def red(v):
    """El número tal como queda escrito."""
    return float(num(v))


@functools.lru_cache(maxsize=1)
def fuente():
    f = generar.noto()
    gids = sorted({f.cmap[u] for u in [*range(32, 127), *map(ord, LETRAS_CID)]})
    return f, zlib.compress(f.subconjunto(gids)), len(f.subconjunto(gids))


LETRAS_CID = "БДЖЗИЙЛФЦЧШЩЫЭЮЯбджзийлфцчшщыэюяΓΔΘΛΞΠΣΦΨΩαβγδζηθλμξπσφψω"
PALABRAS = ("casa rio luna pan mesa nube tren verde faro bosque cuatro lunes informe total factura mapa plano norte "
            "ancla queso viento libro puente hoja mar Pagina Kilo Watt Zumo Xilofono Jaguar Quito Yate 1984 2026 "
            "37% (7) 3+4 A&B #12 [ok]").split()


class Escena:
    def __init__(self, r, w, h, base, i=0):
        self.i = i
        self.r, self.base = r, base             # base: del espacio de la página a las muestras
        self.lienzo = Lienzo(w, h, (1, 1, 1))
        self.ops = []
        self.rec = {}                           # categoría -> {nombre: texto del recurso}
        self.objs = {}                          # número -> cuerpo
        self.sig = 20
        self.usados = set()

    # -- recursos
    def nombre(self):
        while True:
            n = "/" + self.r.choice("ABCDEFGHJKLMNPQRSTUVXYZ") + self.r.choice("abcdefghkmnprstuvwxyz") + str(self.r.randrange(100))
            if n not in self.usados:
                self.usados.add(n)
                return n

    def obj(self, cuerpo):
        self.sig += 1
        self.objs[self.sig] = cuerpo if isinstance(cuerpo, bytes) else cuerpo.encode("latin-1")
        return self.sig

    def flujo(self, dic, datos, comprimir=True):
        datos = datos if isinstance(datos, bytes) else datos.encode("latin-1")
        if comprimir:
            datos, dic = zlib.compress(datos), dic + " /Filter /FlateDecode"
        return self.obj(f"<< {dic} /Length {len(datos)} >>\nstream\n".encode("latin-1") + datos + b"\nendstream")

    def recurso(self, cat, valor, rec=None):
        n = self.nombre()
        (self.rec if rec is None else rec).setdefault(cat, {})[n] = valor
        return n

    @staticmethod
    def dicc_recursos(rec):
        return " ".join(f"{c} << {' '.join(f'{n} {v}' for n, v in d.items())} >>" for c, d in rec.items())

    # -- colores
    def color(self, lejos=(), claro=False):
        """Un color (canales de 0 a 1, tal como se escriben) separado de los de `lejos`."""
        for sep in (0.55, 0.4, 0.25, 0.0):
            for _ in range(60):
                c = tuple(red(self.r.uniform(0.8, 1) if claro else self.r.random()) for _ in range(3))
                if all(sum(abs(a - b) for a, b in zip(c, o)) / 3 >= sep / 1.5 for o in lejos):
                    return c

    def pon_color(self, c, trazo=False, rec=None):
        """El operador que fija el color, escrito de varias formas. Las tintas planas, solo en una de cada cuatro páginas:
        en todas, a quien no las conozca le taparían lo demás."""
        k = self.r.randrange(3 if self.i % 4 == 0 else 2)
        if k == 0:
            return f"{nums(*c)} {'RG' if trazo else 'rg'}"
        if k == 1:
            return f"/DeviceRGB {'CS' if trazo else 'cs'} {nums(*c)} {'SC' if trazo else 'sc'}"
        # Separation: el matiz 1 es el color
        n = self.recurso("/ColorSpace", f"[/Separation /Tinta{self.r.randrange(99)} /DeviceRGB << /FunctionType 2 "
                         f"/Domain [0 1] /C0 [1 1 1] /C1 [{nums(*c)}] /N 1 >>]", rec)
        return f"{n} {'CS' if trazo else 'cs'} 1 {'SCN' if trazo else 'scn'}"

    # -- formas, en un espacio local de -100 a 100
    def f_poligono(self):
        r, n = self.r, self.r.choice([3, 3, 4, 5, 6, 7])
        g0 = r.uniform(0, 360)
        ang = [g0 + 360 * (i + r.uniform(-0.25, 0.25)) / n for i in range(n)]
        p = [(red(q * math.cos(math.radians(a))), red(q * math.sin(math.radians(a)))) for a in ang for q in [r.uniform(75, 100)]]
        return self._path_lineas(p), [np.array(p)]

    def f_estrella(self):
        """Estrella que se cruza a sí misma: con la regla par-impar queda hueca, y con la no nula, llena."""
        n, k = self.r.choice([(5, 2), (7, 3), (8, 3)])
        g0 = self.r.uniform(0, 360)
        p = [(red(100 * math.cos(math.radians(g0 + 360 * k * i / n))), red(100 * math.sin(math.radians(g0 + 360 * k * i / n))))
             for i in range(n)]
        return self._path_lineas(p), [np.array(p)]

    def f_curva(self):
        r, n = self.r, self.r.choice([3, 4, 5])
        g0, pol, ops = r.uniform(0, 360), [], []
        nudos = [(g0 + 360 * i / n, r.uniform(55, 88)) for i in range(n)]
        xy = lambda g, q: (red(q * math.cos(math.radians(g))), red(q * math.sin(math.radians(g))))
        act = xy(*nudos[0])
        ops.append(f"{nums(*act)} m")
        pol.append(np.array([act]))
        for i in range(n):
            (g1, q1), (g2, q2) = nudos[i], nudos[(i + 1) % n]
            g2 += 360 if i == n - 1 else 0
            c1, c2, fin = xy(g1 + 120 / n, q1 * 1.2), xy(g2 - 120 / n, q2 * r.uniform(0.9, 1.3)), xy(g2, q2)
            forma = r.choice("ccvy")
            if forma == "v":
                c1 = act
                ops.append(f"{nums(*c2, *fin)} v")
            elif forma == "y":
                c2 = fin
                ops.append(f"{nums(*c1, *fin)} y")
            else:
                ops.append(f"{nums(*c1, *c2, *fin)} c")
            pol.append(bezier(act, c1, c2, fin))
            act = fin
        return " ".join(ops) + " h", [np.concatenate(pol)]

    def f_hueco(self):
        """Un rectángulo girado con un agujero triangular: recorrido al revés o, con f*, en cualquier sentido."""
        r = self.r
        a, b = red(r.uniform(70, 100)), red(r.uniform(45, 75))
        fuera = np.array([(-a, -b), (a, -b), (a, b), (-a, b)])
        dx, dy = r.uniform(-15, 15), r.uniform(-5, 5)
        dentro = np.array([(red(dx + x), red(dy + y)) for x, y in ((-30, -25), (0, 30), (32, -20))])     # horario
        return f"{nums(-a, -b, 2 * a, 2 * b)} re " + self._path_lineas(dentro), [fuera, dentro]

    def _path_lineas(self, p):
        return f"{nums(*p[0])} m " + " ".join(f"{nums(*q)} l" for q in p[1:]) + " h"

    def forma(self):
        return self.r.choice([self.f_poligono, self.f_poligono, self.f_curva, self.f_curva, self.f_hueco])()

    # -- el sitio de cada elemento
    def sitio(self, cx, cy, radio, espejo=True):
        """Una matriz que lleva el espacio local al círculo de ese centro y radio, girada (y a veces en espejo)."""
        g, k = math.radians(self.r.uniform(0, 360)), radio / 100
        e = -1 if espejo and self.r.random() < 0.4 else 1
        m = tuple(round(v, 5) for v in (k * math.cos(g), k * math.sin(g), -k * e * math.sin(g), k * e * math.cos(g)))
        return m + (red(cx), red(cy))

    def cm(self, m):
        return " ".join(f"{v:.5f}".rstrip("0").rstrip(".") for v in m[:4]) + " " + nums(m[4], m[5]) + " cm"

    def polis(self, polis, m):
        return [aplica(por(m, self.base), p) for p in polis]

    def zona(self, polis, m, par=False):
        return zona(self.polis(polis, m), self.lienzo.w, self.lienzo.h, par)

    def mascara(self, polis, m, par=False):
        z = np.zeros((self.lienzo.h, self.lienzo.w), bool)
        f, c, k = self.zona(polis, m, par)
        z[f:f + k.shape[0], c:c + k.shape[1]] = k
        return z

    # -- los elementos: reciben la matriz de su sitio
    def e_relleno(self, m):
        """Dos formas rellenas, con f, f* o F, una encima de la otra."""
        usados = [self.fondo]
        for i, k in enumerate((1.0, 0.55)):
            path, pol = (self.f_estrella if i == 0 and self.r.random() < 0.4 else self.forma)()
            par = self.r.random() < 0.5
            c = self.color(usados)
            usados.append(c)
            mi = por((k, 0, 0, k, 0, 0), m) if i else m
            self.ops.append(f"q {self.cm(mi)} {self.pon_color(c)} {path} {'f*' if par else self.r.choice(['f', 'f', 'F'])} Q")
            self.lienzo.pinta(self.zona(pol, mi, par), c)

    def _quebrada(self, n):
        """Una polilínea que cruza la zona, con esquinas de 60 a 140 grados."""
        r = self.r
        paso = 180 / (n - 1)
        s = r.choice([-1, 1])
        return [(red(-90 + paso * i), red(s * (-1) ** i * r.uniform(35, 75))) for i in range(n)]

    def e_trazo(self, m):
        """Una quebrada abierta y un polígono cerrado, con sus remates y uniones."""
        r = self.r
        esc = math.hypot(m[0], m[1])
        usados = [self.fondo]
        for cerrado in (True, False):
            c = self.color(usados)
            usados.append(c)
            if cerrado:
                path, pol = self.f_poligono()
                pts = pol[0]
                op = r.choice([path[:-2] + " s", path + " S"])
            else:
                pts = self._quebrada(r.choice([3, 4, 5]))
                op = self._path_lineas(pts)[:-2] + " S"
            ancho, remate, union = red(r.uniform(9, 20)), r.randrange(3), r.randrange(3)
            self.ops.append(f"q {self.cm(m)} {self.pon_color(c, True)} {num(ancho)} w {remate} J {union} j 10 M {op} Q")
            t = contorno_trazo(aplica(por(m, self.base), pts), ancho * esc * self.escala, remate, union, cerrado)
            self.lienzo.pinta(zona(t, self.lienzo.w, self.lienzo.h), c)

    def e_guiones(self, m):
        r = self.r
        k = math.hypot(m[0], m[1]) * self.escala
        usados = [self.fondo]
        for dy in (-62, 0, 62):
            c = self.color(usados)
            usados.append(c)
            pts = [(x, red(y * 0.35 + dy)) for x, y in self._quebrada(r.choice([2, 3, 4]))]
            guion = [red(r.uniform(18, 36)) for _ in range(r.choice([1, 2, 2, 3, 4]))]
            ancho, remate = red(r.uniform(12, 18)), r.choice([0, 0, 1])
            if remate:                          # el remate redondo alarga cada guion un ancho: que queden huecos
                guion = [red(g if i % 2 == 0 and len(guion) % 2 == 0 else g + ancho) for i, g in enumerate(guion)]
            # la fase, menor que la suma: con un número impar de guiones, MuPDF y Poppler la reducen a su manera
            fase = red(r.uniform(0, 0.95 * sum(guion)))
            self.ops.append(f"q {self.cm(m)} {self.pon_color(c, True)} {num(ancho)} w {remate} J 1 j [{nums(*guion)}] {num(fase)} d "
                            f"{self._path_lineas(pts)[:-2]} S Q")
            t = []
            for tramo in partir_guiones(aplica(por(m, self.base), pts), [g * k for g in guion], fase * k):
                t += contorno_trazo(tramo, ancho * k, remate, 1)
            self.lienzo.pinta(zona(t, self.lienzo.w, self.lienzo.h), c)

    # -- texto
    def fuentes(self):
        """La Noto Sans incrustada, como TrueType simple con WinAnsi y como Type0 con Identity-H."""
        if not hasattr(self, "_fuentes"):
            f, prog, largo = fuente()
            k = 1000 / f.upem
            ff = self.obj(f"<< /Length {len(prog)} /Length1 {largo} /Filter /FlateDecode >>\nstream\n".encode() + prog + b"\nendstream")
            tag = "".join(self.r.choice("ABCDEFGHIJKLMNOPQRSTUVWXYZ") for _ in range(6))
            base = f"/{tag}+NotoSans-Regular"
            des = (f"<< /Type /FontDescriptor /FontName {base} /FontBBox [{' '.join(str(round(v * k)) for v in f.bbox)}] "
                   f"/ItalicAngle 0 /Ascent {round(f.ascent * k)} /Descent {round(f.descent * k)} /CapHeight {round(f.cap * k)} "
                   f"/StemV 80 /FontFile2 {ff} 0 R /Flags ")
            anchos = " ".join(str(round(f.avance(f.cmap[u]) * k)) for u in range(32, 127))
            simple = self.obj(f"<< /Type /Font /Subtype /TrueType /BaseFont {base} /FirstChar 32 /LastChar 126 /Widths [{anchos}] "
                              f"/Encoding /WinAnsiEncoding /FontDescriptor {self.obj(des + '32 >>')} 0 R >>")
            gids = sorted({f.cmap[ord(c)] for c in LETRAS_CID})
            cid = self.obj(f"<< /Type /Font /Subtype /CIDFontType2 /BaseFont {base} /CIDSystemInfo << /Registry (Adobe) "
                           f"/Ordering (Identity) /Supplement 0 >> /FontDescriptor {self.obj(des + '4 >>')} 0 R /DW 1000 "
                           f"/W [{' '.join(f'{g} [{round(f.avance(g) * k)}]' for g in gids)}] /CIDToGIDMap /Identity >>")
            t0 = self.obj(f"<< /Type /Font /Subtype /Type0 /BaseFont {base} /Encoding /Identity-H /DescendantFonts [{cid} 0 R] >>")
            self._fuentes = (f"{simple} 0 R", f"{t0} 0 R")
        return self._fuentes

    def ancho_texto(self, texto, cuerpo, tc=0.0, tw=0.0, tz=1.0):
        f = fuente()[0]
        return sum((round(f.avance(f.cmap[ord(c)]) * 1000 / f.upem) / 1000 * cuerpo + tc + (tw if c == " " else 0)) * tz for c in texto)

    def glifos(self, texto, cuerpo, tm, tc=0.0, tw=0.0, tz=1.0, ts=0.0, ajustes=None):
        """Los contornos de una línea de texto (en el espacio de `tm`) y lo que avanza. `ajustes`: {i: número de TJ tras i}."""
        f, x, out = fuente()[0], 0.0, []
        for i, c in enumerate(texto):
            g = f.cmap[ord(c)]
            mg = por((cuerpo * tz / f.upem, 0, 0, cuerpo / f.upem, x, ts), tm)
            out += [aplica(mg, p) for p in f.contornos(g)]
            x += (round(f.avance(g) * 1000 / f.upem) / 1000 * cuerpo + tc + (tw if c == " " else 0)) * tz
            x -= (ajustes or {}).get(i, 0) / 1000 * cuerpo * tz
        return out, x

    @staticmethod
    def cadena(t):
        return "(" + "".join("\\" + c if c in "()\\" else c for c in t) + ")"

    def e_texto(self, m):
        """Tres líneas con la fuente simple: Tj, TJ con ajustes, T* y ', espaciado, escala horizontal y subida."""
        r, c = self.r, self.color([self.fondo])
        n = self.recurso("/Font", self.fuentes()[0])
        lineas = []
        while len(lineas) < 3:
            t = " ".join(r.choice(PALABRAS) for _ in range(r.choice([1, 2])))
            if 7 <= len(t) <= 11:
                lineas.append(t)
        tc, tw, tz = red(r.uniform(0, 1.5)), red(r.uniform(0, 6)), r.choice([80, 90, 100, 115])
        ancho = max(self.ancho_texto(t, 1, 0, 0, tz / 100) for t in lineas)
        cuerpo = red(min(52, (185 - 11 * 1.5 - 6) / ancho))
        salto = red(cuerpo * r.uniform(1.15, 1.4))
        ini = (-92.0, red(salto * 0.75))
        ops = [f"BT {n} {num(cuerpo)} Tf {num(tc)} Tc {num(tw)} Tw {tz} Tz {num(salto)} TL {self.pon_color(c)}",
               r.choice([f"{nums(*ini)} Td", f"1 0 0 1 {nums(*ini)} Tm"])]
        polis = []
        for i, t in enumerate(lineas):
            aj, forma, ts = {}, r.randrange(3), 0.0
            if i:
                ops.append("T*") if forma != 2 else None
            if forma == 1:
                aj = {k: r.randrange(-180, 120) for k in r.sample(range(len(t) - 1), 3)}
                trozos, ult = [], 0
                for k in sorted(aj):
                    trozos.append(self.cadena(t[ult:k + 1]) + str(aj[k]))
                    ult = k + 1
                ops.append(f"[{' '.join(trozos)} {self.cadena(t[ult:])}] TJ")
            elif forma == 2 and i:
                ops.append(f"{self.cadena(t)} '")
            else:
                ts = red(r.uniform(-4, 4))
                ops.append(f"{num(ts)} Ts <{t.encode('latin-1').hex()}> Tj 0 Ts")
            polis += self.glifos(t, cuerpo, (1, 0, 0, 1, ini[0], ini[1] - i * salto), tc, tw, tz / 100, ts, aj)[0]
        self.ops.append(f"q {self.cm(m)} {' '.join(ops)} ET Q")
        self.lienzo.pinta(self.zona(polis, m), c)

    def e_texto_cid(self, m):
        """Letras cirílicas y griegas con la fuente Type0, grandes: rellenas, solo de trazo, o como recorte de unas franjas."""
        r, c = self.r, self.color([self.fondo])
        n = self.recurso("/Font", self.fuentes()[1])
        f = fuente()[0]
        t = "".join(r.choice(LETRAS_CID) for _ in range(4))
        cuerpo = red(min(95, 185 / self.ancho_texto(t, 1)))
        hexa = "".join("%04X" % f.cmap[ord(x)] for x in t)
        x0 = red(-self.ancho_texto(t, cuerpo) / 2)
        for i, y in enumerate((red(cuerpo * 0.15), red(-cuerpo * 0.95))):
            polis = self.glifos(t, cuerpo, (1, 0, 0, 1, x0, y))[0]
            modo = (0, r.choice([1, 7]))[i]
            ini = f"q {self.cm(m)}"
            fin = f"BT {n} {num(cuerpo)} Tf {modo} Tr {nums(x0, y)} Td <{hexa}> Tj ET"
            if modo == 0:
                self.ops.append(f"{ini} {self.pon_color(c)} {fin} Q")
                self.lienzo.pinta(self.zona(polis, m), c)
            elif modo == 1:
                ancho = red(cuerpo * 0.045)
                self.ops.append(f"{ini} {self.pon_color(c, True)} {num(ancho)} w 1 j {fin} Q")
                k = math.hypot(m[0], m[1]) * self.escala
                tr = []
                for p in self.polis(polis, m):
                    q = [p[0]] + [b for a, b in zip(p, p[1:]) if np.hypot(*(b - a)) > 1e-6]
                    q = q[:-1] if np.hypot(*(q[0] - q[-1])) <= 1e-6 else q
                    tr += contorno_trazo(q, ancho * k, 0, 1, True)
                self.lienzo.pinta(zona(tr, self.lienzo.w, self.lienzo.h), c)
            else:
                c2 = self.color([self.fondo, c])
                rec = self.mascara(polis, m)
                self.ops.append(f"{ini} {fin} {self._franjas([c, c2], m, rec, y - cuerpo * 0.3, y + cuerpo)} Q")

    def _franjas(self, colores, m, recorte, y0=-100, y1=100, n=6):
        ops = []
        for i in range(n):
            a, b = red(y0 + (y1 - y0) * i / n), red(y0 + (y1 - y0) * (i + 1) / n)
            c = colores[i % len(colores)]
            ops.append(f"{self.pon_color(c)} {nums(-110, a, 220, b - a)} re f")
            self.lienzo.pinta(self.zona([np.array([(-110, a), (110, a), (110, b), (-110, b)])], m), c, recorte=recorte)
        return " ".join(ops)

    # -- degradados
    def _funcion(self, colores):
        """La función de 0 a 1 que pasa por esos colores, como tipo 2, 3 o 0, y la misma en numpy."""
        n = len(colores) - 1
        if self.r.random() < 0.3:               # muestreada, con las muestras en los colores
            datos = bytes(round(v * 255) for c in colores for v in c)
            colores = [tuple(round(v * 255) / 255 for v in c) for c in colores]
            txt = f"{self.flujo(f'/FunctionType 0 /Domain [0 1] /Range [0 1 0 1 0 1] /Size [{n + 1}] /BitsPerSample 8', datos)} 0 R"
            cortes = [i / n for i in range(n + 1)]
        else:
            t2 = [f"<< /FunctionType 2 /Domain [0 1] /C0 [{nums(*a)}] /C1 [{nums(*b)}] /N 1 >>" for a, b in zip(colores, colores[1:])]
            if n == 1:
                txt, cortes = t2[0], [0, 1]
            else:
                cortes = [0] + sorted(red(i / n + self.r.uniform(-0.1, 0.1)) for i in range(1, n)) + [1]
                txt = (f"<< /FunctionType 3 /Domain [0 1] /Functions [{' '.join(t2)}] /Bounds [{nums(*cortes[1:-1])}] "
                       f"/Encode [{' '.join(['0 1'] * n)}] >>")
        return txt, lambda t: np.stack([np.interp(t, cortes, [c[k] for c in colores]) for k in range(3)], -1).astype(np.float32)

    def _colores_degradado(self):
        cs = [self.color([self.fondo])]
        for _ in range(self.r.choice([1, 2])):
            cs.append(self.color([cs[-1]]))
        return cs

    def _sombra(self, m, dic, color):
        """Pinta la forma con el sombreado, con `sh` dentro de un recorte o como patrón (con la matriz en la /Matrix)."""
        path, pol = self.forma()
        if self.r.random() < 0.5:
            n = self.recurso("/Shading", dic)
            self.ops.append(f"q {self.cm(m)} {path} W n {n} sh Q")
        else:
            mt = " ".join(f"{v:.5f}" for v in m[:4]) + " " + nums(m[4], m[5])
            n = self.recurso("/Pattern", f"<< /Type /Pattern /PatternType 2 /Matrix [{mt}] /Shading {dic} >>")
            self.ops.append(f"q {self.cm(m)} /Pattern cs {n} scn {path} f Q")
        self.lienzo.pinta(self.zona(pol, m), color)

    def e_axial(self, m):
        r = self.r
        g = math.radians(r.uniform(0, 360))
        q = red(r.uniform(60, 90))
        x0, y0, x1, y1 = (red(v) for v in (-q * math.cos(g), -q * math.sin(g), q * math.cos(g), q * math.sin(g)))
        txt, f = self._funcion(self._colores_degradado())
        inv = inversa(por(m, self.base))

        def color(x, y):
            u, v = inv[0] * x + inv[2] * y + inv[4], inv[1] * x + inv[3] * y + inv[5]
            t = ((u - x0) * (x1 - x0) + (v - y0) * (y1 - y0)) / ((x1 - x0) ** 2 + (y1 - y0) ** 2)
            return f(np.clip(t, 0, 1)), 1.0
        self._sombra(m, f"<< /ShadingType 2 /ColorSpace /DeviceRGB /Coords [{nums(x0, y0, x1, y1)}] /Extend [true true] "
                        f"/Function {txt} >>", color)

    def e_radial(self, m):
        """Dos círculos, el primero dentro del segundo y descentrado, extendidos."""
        r = self.r
        r1, r0 = red(r.uniform(70, 100)), red(r.uniform(5, 20))
        x0, y0 = red(r.uniform(-25, 25)), red(r.uniform(-25, 25))
        txt, f = self._funcion(self._colores_degradado())
        inv = inversa(por(m, self.base))

        def color(x, y):
            u, v = inv[0] * x + inv[2] * y + inv[4] - x0, inv[1] * x + inv[3] * y + inv[5] - y0
            # |(u, v) - t·d| = r0 + t·dr, con d = -(x0, y0): la raíz mayor
            dx, dy, dr = -x0, -y0, r1 - r0
            a = dx * dx + dy * dy - dr * dr
            b = u * dx + v * dy + r0 * dr
            c = u * u + v * v - r0 * r0
            t = (b - np.sqrt(np.maximum(0, b * b - a * c))) / a
            return f(np.clip(t, 0, 1)), 1.0
        self._sombra(m, f"<< /ShadingType 3 /ColorSpace /DeviceRGB /Coords [{nums(x0, y0, r0, 0, 0, r1)}] /Extend [true true] "
                        f"/Function {txt} >>", color)

    # -- imágenes
    def e_imagen(self, m):
        """Una imagen suave (cualquier filtro al ampliarla da casi lo mismo): RGB, gris o con paleta, y a veces con /SMask."""
        r = self.r
        n, alto = r.randrange(56, 73), r.randrange(40, 57)
        y, x = np.mgrid[:alto, :n]
        x, y = (x + 0.5) / n, (y + 0.5) / alto

        def onda():
            fx, fy, f0 = r.uniform(-1.3, 1.3), r.uniform(-1.3, 1.3), r.uniform(0, 1)
            return 0.5 + 0.5 * np.sin(2 * math.pi * (fx * x + fy * y + f0))
        clase = r.choice(["rgb", "rgb", "gris", "paleta"])
        if clase == "rgb":
            pix = np.stack([np.round(255 * onda()) for _ in range(3)], -1).astype(np.uint8)
            datos, canales, espacio = pix, 3, "/DeviceRGB"
            col = pix / 255
        elif clase == "gris":
            datos = np.round(255 * onda()).astype(np.uint8)
            canales, espacio, col = 1, "/DeviceGray", np.repeat(datos[..., None] / 255, 3, -1)
        else:                                   # la paleta, un degradado: los índices vecinos se parecen
            a, b = (np.array(self.color([self.fondo])) for _ in range(2))
            pal = np.round(255 * (a + (b - a) * np.arange(256)[:, None] / 255)).astype(np.uint8)
            datos = np.round(255 * onda()).astype(np.uint8)
            canales, espacio, col = 1, f"[/Indexed /DeviceRGB 255 <{pal.tobytes().hex()}>]", pal[datos] / 255
        dic = f"/Type /XObject /Subtype /Image /Width {n} /Height {alto} /BitsPerComponent 8 /ColorSpace {espacio}"
        alfa = None
        if r.random() < 0.4:
            alfa = np.round(255 * (0.25 + 0.75 * onda())).astype(np.uint8)
            dic += (f" /SMask {self.flujo(f'/Type /XObject /Subtype /Image /Width {n} /Height {alto} /BitsPerComponent 8 /ColorSpace /DeviceGray', alfa.tobytes())} 0 R")
        filas = datos.reshape(alto, -1)
        modo = r.randrange(3)
        if modo == 0:
            o = self.flujo(dic, filas.tobytes())
        elif modo == 1:                         # predictor PNG, con un filtro distinto en cada fila
            crudo, ant = bytearray(), np.zeros(filas.shape[1], int)
            for fila in filas.astype(int):
                izq = np.concatenate([np.zeros(canales, int), fila[:-canales]])
                k = r.randrange(4)
                pred = [0, izq, ant, (izq + ant) // 2][k]
                crudo += bytes([k]) + ((fila - pred) & 255).astype(np.uint8).tobytes()
                ant = fila
            d = zlib.compress(bytes(crudo))
            o = self.obj(f"<< {dic} /Filter /FlateDecode /DecodeParms << /Predictor 15 /Colors {canales} /Columns {n} >> "
                         f"/Length {len(d)} >>\nstream\n".encode("latin-1") + d + b"\nendstream")
        else:
            d = base64.a85encode(zlib.compress(filas.tobytes())) + b"~>"
            o = self.obj(f"<< {dic} /Filter [/ASCII85Decode /FlateDecode] /Length {len(d)} >>\nstream\n".encode("latin-1") + d + b"\nendstream")
        a, b = red(r.uniform(80, 100)), red(r.uniform(55, 80))
        mi = por((2 * a, 0, 0, 2 * b, -a, -b), m)
        self.ops.append(f"q {self.cm(m)} {nums(2 * a, 0, 0, 2 * b, -a, -b)} cm {self.recurso('/XObject', f'{o} 0 R')} Do Q")
        inv = inversa(por(mi, self.base))

        def color(x, y):
            u = (inv[0] * x + inv[2] * y + inv[4]) * n - 0.5
            v = (1 - (inv[1] * x + inv[3] * y + inv[5])) * alto - 0.5
            u, v = np.clip(u, 0, n - 1.001), np.clip(v, 0, alto - 1.001)
            i, j = v.astype(int), u.astype(int)
            p, q = (v - i)[..., None], (u - j)[..., None]

            def lee(t):
                return (1 - p) * ((1 - q) * t[i, j] + q * t[i, j + 1]) + p * ((1 - q) * t[i + 1, j] + q * t[i + 1, j + 1])
            return lee(col).astype(np.float32), 1.0 if alfa is None else lee(alfa[..., None] / 255)[..., 0].astype(np.float32)
        self.lienzo.pinta(self.zona([np.array([(0, 0), (1, 0), (1, 1), (0, 1)])], mi), color)

    # -- transparencia
    def _gs(self, rec=None, **k):
        partes = [f"/{c} {v if isinstance(v, str) else num(v)}" for c, v in k.items()]
        return self.recurso("/ExtGState", f"<< /Type /ExtGState {' '.join(partes)} >>", rec)

    def _tres(self):
        """Tres sitios que se pisan, dentro de la zona."""
        g0 = self.r.uniform(0, 360)
        return [(0.62, 0, 0, 0.62, red(36 * math.cos(math.radians(g0 + g))), red(36 * math.sin(math.radians(g0 + g)))) for g in (0, 120, 240)]

    def e_alfa(self, m):
        """Tres formas translúcidas, con distintos modos de fusión."""
        r, modos = self.r, self.r.sample(["Normal", "Multiply", "Darken", "Difference"], 2)
        modos.append(r.choice(["Screen", "Lighten", "Normal"]))         # sobre el fondo claro casi no se ven: el último, encima
        cs = [self.fondo]
        for mi, modo in zip(self._tres(), modos):
            path, pol = self.forma()
            c, a = self.color(cs), red(r.uniform(0.55, 1))
            cs.append(c)
            mt = por(mi, m)
            g = self._gs(ca=a, BM="/" + modo)
            self.ops.append(f"q {g} gs {self.cm(mt)} {self.pon_color(c)} {path} f Q")
            self.lienzo.pinta(self.zona(pol, mt), c, a, modo)

    def _form(self, contenido, rec, m=(1, 0, 0, 1, 0, 0), caja=(-110, -110, 110, 110), grupo=""):
        mt = f" /Matrix [{' '.join(f'{v:.5f}' for v in m[:4])} {nums(m[4], m[5])}]" if m != (1, 0, 0, 1, 0, 0) else ""
        return self.flujo(f"/Type /XObject /Subtype /Form /BBox [{nums(*caja)}]{mt}{grupo} /Resources << {self.dicc_recursos(rec)} >>", contenido)

    def e_grupo(self, m):
        """Un grupo de transparencia aislado: tres formas opacas que se pisan y el conjunto, translúcido (no cada una)."""
        r, rec, ops = self.r, {}, []
        capa = Lienzo(self.lienzo.w, self.lienzo.h)
        cs = [self.fondo]
        for mi in self._tres():
            path, pol = self.forma()
            c = self.color(cs)
            cs.append(c)
            ops.append(f"q {self.cm(mi)} {self.pon_color(c, rec=rec)} {path} f Q")
            capa.pinta(self.zona(pol, por(mi, m)), c)
        o = self._form(" ".join(ops), rec, grupo=" /Group << /S /Transparency /CS /DeviceRGB /I true >>")
        a, modo = red(r.uniform(0.45, 0.7)), r.choice(["Normal", "Normal", "Multiply"])
        self.ops.append(f"q {self._gs(ca=a, BM='/' + modo)} gs {self.cm(m)} {self.recurso('/XObject', f'{o} 0 R')} Do Q")
        self.lienzo.grupo(capa, a, modo)

    def e_mascara(self, m):
        """Una forma a través de una máscara de luminosidad: un degradado de gris y, encima, un agujero negro."""
        c = self.color([self.fondo])
        path, pol = self.forma()
        rec = {}
        n = self.recurso("/Shading", "<< /ShadingType 2 /ColorSpace /DeviceGray /Coords [-90 0 90 0] /Extend [true true] /Function "
                         "<< /FunctionType 2 /Domain [0 1] /C0 [0.15] /C1 [1] /N 1 >> >>", rec)
        path2, pol2 = self.f_poligono()
        mi = (0.4, 0, 0, 0.4, red(self.r.uniform(-20, 20)), red(self.r.uniform(-20, 20)))
        # la máscara se coloca con la CTM que hay al hacer gs
        dibujo = f"{n} sh 0 g q {self.cm(mi)} {path2} f Q"
        gris = " /Group << /S /Transparency /CS /DeviceGray /I true >>"
        if self.i % 2:                          # en las coordenadas de la página, que es lo que escriben casi todos los programas
            x, y = m[4], m[5]
            k = 160 * math.hypot(m[0], m[1])
            o = self._form(f"q {self.cm(m)} {nums(-110, -110, 220, 220)} re W n {dibujo} Q", rec, caja=(red(x - k), red(y - k), red(x + k), red(y + k)), grupo=gris)
        else:                                   # o en las del elemento, ya giradas
            o = self._form(dibujo, rec, grupo=gris)
        g = self._gs(SMask=f"<< /Type /Mask /S /Luminosity /G {o} 0 R >>")
        self.ops.append(f"q {g} gs {self.cm(m)} {self.pon_color(c)} {path} f Q" if self.i % 2 else
                        f"q {self.cm(m)} {g} gs {self.pon_color(c)} {path} f Q")
        inv = inversa(por(m, self.base))
        y, x = np.mgrid[:self.lienzo.h, :self.lienzo.w] + 0.5
        u, v = inv[0] * x + inv[2] * y + inv[4], inv[1] * x + inv[3] * y + inv[5]
        lum = np.where((abs(u) <= 110) & (abs(v) <= 110), 0.15 + 0.85 * np.clip((u + 90) / 180, 0, 1), 0)
        lum[self.mascara(pol2, por(mi, m))] = 0
        self.lienzo.pinta(self.zona(pol, m), c, lum.astype(np.float32))

    # -- estructura del dibujo
    def e_recorte(self, m):
        """Dos recortes, uno dentro de otro (con W y W*), y franjas de colores a través de los dos."""
        r = self.r
        p1, q1 = self.f_estrella() if r.random() < 0.5 else self.forma()
        p2, q2 = self.f_curva()
        par = r.random() < 0.5
        rec = self.mascara(q1, m, par) & self.mascara(q2, m)
        cs = [self.color([self.fondo])]
        cs.append(self.color([self.fondo, cs[0]]))
        self.ops.append(f"q {self.cm(m)} {p1} {'W*' if par else 'W'} n {p2} W n {self._franjas(cs, m, rec)} Q")

    def e_form(self, m):
        """Un Form con /Matrix y con una /BBox que recorta, dentro de otro, usado tres veces en sitios distintos."""
        r = self.r
        path, pol = self.f_curva() if r.random() < 0.5 else self.f_poligono()
        esc = (0.6, 0, 0, 0.6, 0, 0)
        c1, c2 = self.color([self.fondo]), None
        c2 = self.color([self.fondo, c1])
        caja = [red(v) for v in (r.uniform(-70, -45), r.uniform(-70, -45), r.uniform(45, 70), r.uniform(45, 70))]
        rec, rec2 = {}, {}
        g = math.radians(r.uniform(0, 360))
        mf = tuple(round(v, 5) for v in (math.cos(g), math.sin(g), -math.sin(g), math.cos(g))) + (red(r.uniform(-8, 8)), red(r.uniform(-8, 8)))
        dentro = self._form(f"{self.pon_color(c1, rec=rec)} {nums(-110, -110, 220, 220)} re f {self.pon_color(c2, rec=rec)} "
                            f"{self.cm(esc)} {path} f", rec, mf, caja)
        fuera = self._form(f"q {self.recurso('/XObject', f'{dentro} 0 R', rec2)} Do Q", rec2)
        n = self.recurso("/XObject", f"{fuera} 0 R")
        x0, y0, x1, y1 = caja
        rect = np.array([(x0, y0), (x1, y0), (x1, y1), (x0, y1)])
        ops = []
        for mi in self._tres():
            mt = por(mi, m)
            ops.append(f"q {self.cm(mt)} {n} Do Q")
            mm = por(mf, mt)
            z = self.mascara([rect], mm)
            self.lienzo.pinta(self.zona([rect], mm), c1)
            self.lienzo.pinta(self.zona(pol, por(esc, mm)), c2, recorte=z)
        self.ops.append(" ".join(ops))

    def e_mosaico(self, m):
        """Una forma rellena con un patrón de mosaico, con color o sin él, que repite un triángulo y un cuadrado."""
        r = self.r
        path, pol = self.forma()
        k = math.hypot(m[0], m[1])
        paso = [red(r.uniform(42, 58) * k) for _ in range(2)]
        g = math.radians(r.uniform(0, 90))
        mp = tuple(round(v, 5) for v in (math.cos(g), math.sin(g), -math.sin(g), math.cos(g))) + (red(m[4] + r.uniform(-20, 20)), red(m[5] + r.uniform(-20, 20)))    # cerca: Poppler redondea la celda al píxel
        tri = [(red(paso[0] * u), red(paso[1] * v)) for u, v in ((0.05, 0.06), (0.6, 0.1), (0.25, 0.85))]
        cua = [red(v) for v in (paso[0] * 0.6, paso[1] * 0.5, paso[0] * 0.34, paso[1] * 0.42)]
        c1 = self.color([self.fondo])
        c2 = self.color([self.fondo, c1])
        sin = r.random() < 0.4
        rec = {}
        t, q = self._path_lineas(tri), nums(*cua) + " re"
        cont = f"{t} f {q} f" if sin else f"{self.pon_color(c1, rec=rec)} {t} f {self.pon_color(c2, rec=rec)} {q} f"
        o = self.flujo(f"/Type /Pattern /PatternType 1 /PaintType {2 if sin else 1} /TilingType 1 /BBox [0 0 {nums(*paso)}] /XStep {num(paso[0])} "
                       f"/YStep {num(paso[1])} /Matrix [{' '.join(f'{v:.5f}' for v in mp[:4])} {nums(*mp[4:])}] /Resources << {self.dicc_recursos(rec)} >>", cont)
        n = self.recurso("/Pattern", f"{o} 0 R")
        if sin:
            cs = self.recurso("/ColorSpace", "[/Pattern /DeviceRGB]")
            pon = f"{cs} cs {nums(*c1)} {n} scn"
            c2 = c1
        else:
            pon = f"/Pattern cs {n} scn"
        self.ops.append(f"q {pon} {self.cm(m)} {path} f Q")
        rec = self.mascara(pol, m)
        esq = aplica(inversa(por(mp, self.base)), aplica(por(m, self.base), [(-100, -100), (100, -100), (100, 100), (-100, 100)]))
        i0, i1 = math.floor(esq[:, 0].min() / paso[0]) - 1, math.ceil(esq[:, 0].max() / paso[0]) + 1
        j0, j1 = math.floor(esq[:, 1].min() / paso[1]) - 1, math.ceil(esq[:, 1].max() / paso[1]) + 1
        for base, c in ((np.array(tri), c1), (np.array([(cua[0], cua[1]), (cua[0] + cua[2], cua[1]), (cua[0] + cua[2], cua[1] + cua[3]),
                                                        (cua[0], cua[1] + cua[3])]), c2)):
            polis = [base + (i * paso[0], j * paso[1]) for i in range(i0, i1) for j in range(j0, j1)]
            self.lienzo.pinta(self.zona([_derecho(p) for p in polis], mp), c, recorte=rec)

    def e_tabla(self, m):
        """Una tabla: celdas de colores, líneas finas (de más de un píxel) y un número en cada celda."""
        r = self.r
        nx, ny = r.choice([3, 4]), r.choice([4, 5])
        xs = [red(-92 + 184 * i / nx) for i in range(nx + 1)]
        ys = [red(-70 + 140 * i / ny) for i in range(ny + 1)]
        c1, c2 = self.color(claro=True), self.color(claro=True)
        tinta = self.color([self.fondo, c1, c2])
        ops = [f"q {self.cm(m)}"]
        rec = lambda a, b, c, d: np.array([(a, b), (c, b), (c, d), (a, d)])
        for c, k in ((c1, 0), (c2, 1)):
            celdas = [(xs[0], ys[j], xs[-1], ys[j + 1]) for j in range(ny) if j % 2 == k]
            ops.append(f"{self.pon_color(c)} " + " ".join(f"{nums(a, b, x - a, y - b)} re" for a, b, x, y in celdas) + " f")
            self.lienzo.pinta(self.zona([rec(*z) for z in celdas], m), c)
        k = math.hypot(m[0], m[1]) * self.escala
        ancho = red(max(1.4, 1.5 * MUESTRAS / k))
        lin = [((x, ys[0]), (x, ys[-1])) for x in xs] + [((xs[0], y), (xs[-1], y)) for y in ys]
        ops.append(f"{self.pon_color(tinta, True)} {num(ancho)} w 2 J " + " ".join(f"{nums(*a)} m {nums(*b)} l" for a, b in lin) + " S")
        t = [q for a, b in lin for q in contorno_trazo(aplica(por(m, self.base), [a, b]), ancho * k, 2, 0)]
        self.lienzo.pinta(zona(t, self.lienzo.w, self.lienzo.h), tinta)
        n, cuerpo = self.recurso("/Font", self.fuentes()[0]), red(140 / ny * 0.62)
        polis, act = [], (0.0, 0.0)
        ops.append(f"{self.pon_color(tinta)} BT {n} {num(cuerpo)} Tf")
        for j in range(ny):
            for i in range(nx):
                s = str(r.randrange(10, 1000)) if nx == 3 else str(r.randrange(10, 100))
                p = (red(xs[i + 1] - 5 - self.ancho_texto(s, cuerpo)), red(ys[j] + 140 / ny * 0.28))
                ops.append(f"{nums(p[0] - act[0], p[1] - act[1])} Td {self.cadena(s)} Tj")
                act = (act[0] + red(p[0] - act[0]), act[1] + red(p[1] - act[1]))
                polis += self.glifos(s, cuerpo, (1, 0, 0, 1, *act))[0]
        self.ops.append(" ".join(ops) + " ET Q")
        self.lienzo.pinta(self.zona(polis, m), tinta)


TIPOS = {
    "relleno": "Formas rellenas: polígonos, curvas, agujeros y estrellas, con las dos reglas.",
    "trazo": "Trazos gruesos, abiertos y cerrados, con sus remates y uniones.",
    "guiones": "Trazos con guiones.",
    "texto": "Líneas de texto con espaciado, ajustes y escala.",
    "texto_cid": "Letras cirílicas y griegas: rellenas, de contorno o como recorte.",
    "axial": "Degradados lineales.",
    "radial": "Degradados radiales.",
    "imagen": "Imágenes giradas: color, gris, paleta y máscara suave.",
    "alfa": "Formas translúcidas y modos de fusión.",
    "grupo": "Grupos de transparencia.",
    "mascara": "Máscaras de luminosidad.",
    "recorte": "Recortes, uno dentro de otro.",
    "form": "Form XObjects anidados, con matriz y recorte.",
    "mosaico": "Patrones de mosaico.",
    "tabla": "Tablas: celdas, líneas y números.",
}
ENVOLTORIOS = ("normal", "partido", "stream", "girada", "caja", "heredada", "ascii85", "lzw", "form", "incremental", "girada_stream", "unidad")


def plan():
    """Los tres tipos y el envoltorio de cada página. Fijo: no depende de la semilla."""
    r = random.Random("pdf-arena:corrientes:plan")
    while True:
        bolsa = []
        while len(bolsa) < 3 * PAGINAS:
            t = list(TIPOS)
            r.shuffle(t)
            bolsa += t
        tr = [bolsa[3 * i:3 * i + 3] for i in range(PAGINAS)]
        if all(len(set(t)) == 3 for t in tr):
            env = [ENVOLTORIOS[i % len(ENVOLTORIOS)] for i in range(PAGINAS)]
            r.shuffle(env)
            return list(zip(tr, env))


def lado(semilla):
    """El lado mayor de los dibujos, en píxeles."""
    return random.Random(f"pdf-arena:{semilla}:corrientes:lado").choice([488, 496, 504, 512])


def bloques(img, b=8):
    """Las medias de los bloques de b x b píxeles."""
    h, w = img.shape[0] // b, img.shape[1] // b
    return img[:h * b, :w * b].reshape(h, b, w, b, 3).astype(np.float32).mean((1, 3))


def distintos(a, b):
    """La parte de los bloques de 8 x 8 en que dos dibujos se diferencian en más de 32 niveles en algún canal."""
    return float((np.abs(bloques(a) - bloques(b)).max(2) > 32).mean())


def pagina(semilla, i):
    """El PDF de la página i y su respuesta (alto x ancho x 3, de 0 a 255). Se sortea hasta que cada elemento se nota: si
    falta uno cualquiera, la página cambia bastante más de lo que se perdona (`umbral`)."""
    mejor, minimo = None, umbral(plan()[i][0]) + 0.02
    for intento in range(INTENTOS):
        pdf, img = _pagina(semilla, i, intento)
        ve = min(distintos(img, _pagina(semilla, i, intento, sin=j)[1]) for j in range(3))
        if mejor is None or ve > mejor[0]:
            mejor = ve, pdf, img
        if ve >= minimo:
            break
    return mejor[1:] + (mejor[0], intento)


def _pagina(semilla, i, intento, sin=None):
    tipos, env = plan()[i]
    r = random.Random(f"pdf-arena:{semilla}:corrientes:{i}:{intento}")
    L = lado(semilla)
    corto = r.randrange(math.ceil(L * 0.7 / 8), L // 8 + 1) * 8
    px = (L, corto) if r.random() < 0.5 else (corto, L)                     # ancho y alto en píxeles, ya girada
    k = r.choice([0.75, 1.0, 1.25, 1.5])                                    # puntos por píxel
    giro = r.choice([90, 180, 270]) if env.startswith("girada") else 0
    wp, hp = (px[1] * k, px[0] * k) if giro in (90, 270) else (px[0] * k, px[1] * k)
    x0, y0 = (red(r.uniform(-300, 300)), red(r.uniform(-300, 300))) if env in ("caja", "form") else (0, 0)
    s = MUESTRAS / k
    base = {0: (s, 0, 0, -s, -x0 * s, (y0 + hp) * s), 90: (0, s, s, 0, -y0 * s, -x0 * s),
            180: (-s, 0, 0, s, (x0 + wp) * s, -y0 * s), 270: (0, -s, -s, 0, (y0 + hp) * s, (x0 + wp) * s)}[giro]
    e = Escena(r, px[0] * MUESTRAS, px[1] * MUESTRAS, base, i)
    e.escala = s
    # el fondo: un color claro que tapa la página
    e.fondo = e.color(claro=True)
    e.ops.append(f"{e.pon_color(e.fondo)} {nums(x0 - 50, y0 - 50, wp + 100, hp + 100)} re f")
    e.lienzo.pinta((0, 0, np.ones((e.lienzo.h, e.lienzo.w), bool)), e.fondo)
    # tres sitios en un triángulo, que se pisan un poco
    g0, cx, cy = r.uniform(0, 360), x0 + wp / 2, y0 + hp / 2
    lim = min(wp, hp)
    for j, t in enumerate(tipos):
        g = math.radians(g0 + 120 * j)
        rad = lim * r.uniform(0.27, 0.32)
        q = (lambda total: (total / 2 - rad * 1.02))
        x, y = cx + max(0, q(wp)) * math.cos(g), cy + max(0, q(hp)) * math.sin(g)
        antes = e.lienzo.p.copy() if j == sin else None
        getattr(e, "e_" + t)(e.sitio(x, y, rad))
        if j == sin:                            # la página sin este elemento
            e.lienzo.p = antes
    img = e.lienzo.p.reshape(px[1], MUESTRAS, px[0], MUESTRAS, 3).mean((1, 3))
    return escribir(e, env, (x0, y0, x0 + wp, y0 + hp), giro), np.clip(np.round(img * 255), 0, 255).astype(np.uint8)


def escribir(e, env, caja, giro):
    r, cont = e.r, e.ops
    objs = dict(e.objs)
    rec = f"<< {e.dicc_recursos(e.rec)} >>"
    if env == "form":                           # todo dentro de un Form (los patrones, con la matriz de la página: es la misma)
        o = e.flujo(f"/Type /XObject /Subtype /Form /BBox [{nums(*caja)}] /Resources {rec}", "\n".join(cont))
        objs = dict(e.objs)
        rec, cont = f"<< /XObject << /Todo {o} 0 R >> >>", ["/Todo Do"]
    texto = "\n".join(cont).encode("latin-1")
    pag = "/Type /Page /Parent 2 0 R"
    contenido = "4 0 R"
    padre = "/Type /Pages /Kids [3 0 R] /Count 1"
    mb = f"/MediaBox [{nums(*caja)}]"
    if env == "caja":
        a, b, c, d = caja
        pag += f" /MediaBox [{nums(a - 40, b - 25, c + 30, d + 45)}] /CropBox [{nums(*caja)}]"
    elif env == "heredada":
        padre += f" {mb} /Resources {rec}"
    else:
        pag += f" {mb}"
    if env != "heredada":
        pag += f" /Resources {rec}"
    if env == "partido":                        # en tres o cuatro streams; el corte, entre dos operaciones
        n = max(1, len(cont) // 3)
        trozos = ["\n".join(cont[i:i + n]).encode("latin-1") for i in range(0, len(cont), n)]
        contenido = "[" + " ".join(f"{10 + k} 0 R" for k in range(len(trozos))) + "]"
    pag += f" /Contents {contenido}"
    if giro:
        pag += f" /Rotate {giro}"
    if env == "unidad":
        pag += " /UserUnit 2"
    flujo = lambda d, f="": f"<< /Length {len(d)}{f} >>\nstream\n".encode() + d + b"\nendstream"
    if env == "partido":
        objs.update({10 + k: flujo(zlib.compress(t), " /Filter /FlateDecode") for k, t in enumerate(trozos)})
    elif env == "ascii85":
        objs[4] = flujo(base64.a85encode(zlib.compress(texto)) + b"~>", " /Filter [/ASCII85Decode /FlateDecode]")
    elif env == "lzw":
        objs[4] = flujo(conforme.lzw_encode(texto), " /Filter /LZWDecode")
    elif env in ("normal", "incremental"):
        objs[4] = flujo(texto)
    else:
        objs[4] = flujo(zlib.compress(texto), " /Filter /FlateDecode")
    objs[1] = b"<< /Type /Catalog /Pages 2 0 R >>"
    objs[2] = f"<< {padre} >>".encode("latin-1")
    objs[3] = f"<< {pag} >>".encode("latin-1")
    if env in ("stream", "girada_stream"):
        return con_objstm(objs)
    if env == "incremental":                    # la primera versión de la página está vacía; la buena, en una actualización
        viejo = conforme.construir({**objs, 4: flujo(b"1 0 0 rg 0 0 9999 9999 re f")})
        prev = int(viejo.rsplit(b"startxref\n", 1)[1].split()[0])
        out = bytearray(viejo)
        off = len(out)
        out += b"4 0 obj\n" + objs[4] + b"\nendobj\n"
        x = len(out)
        out += b"xref\n4 1\n%010d 00000 n \ntrailer\n<< /Size %d /Root 1 0 R /Prev %d >>\nstartxref\n%d\n%%%%EOF\n" % (off, max(objs) + 1, prev, x)
        return bytes(out)
    return conforme.construir(objs)


def con_objstm(objs):
    """El PDF con los diccionarios en un object stream y con xref stream."""
    out = bytearray(conforme.HEADER)
    sueltos = {k: v for k, v in objs.items() if b"stream\n" in v}
    dentro = {k: v for k, v in objs.items() if k not in sueltos}
    nst, nx = max(objs) + 1, max(objs) + 2
    cab, cuerpo = [], bytearray()
    for k, v in dentro.items():
        cab.append(b"%d %d" % (k, len(cuerpo)))
        cuerpo += v + b"\n"
    c = b" ".join(cab) + b"\n"
    d = zlib.compress(c + bytes(cuerpo))
    sueltos[nst] = (b"<< /Type /ObjStm /N %d /First %d /Filter /FlateDecode /Length %d >>\nstream\n" % (len(dentro), len(c), len(d)) + d + b"\nendstream")
    ent = {0: (0, 0, 65535)}
    for k, v in sueltos.items():
        ent[k] = (1, len(out), 0)
        out += b"%d 0 obj\n" % k + v + b"\nendobj\n"
    for i, k in enumerate(dentro):
        ent[k] = (2, nst, i)
    ent[nx] = (1, len(out), 0)
    filas = b"".join(struct.pack(">BIH", *ent.get(k, (0, 0, 0))) for k in range(nx + 1))
    d = zlib.compress(filas)
    x = len(out)
    out += (b"%d 0 obj\n<< /Type /XRef /Size %d /W [1 4 2] /Root 1 0 R /Filter /FlateDecode /Length %d >>\nstream\n" % (nx, nx + 1, len(d))
            + d + b"\nendstream\nendobj\nstartxref\n%d\n%%%%EOF\n" % x)
    return bytes(out)


def _una(a):
    semilla, i, out = a
    pdf, img, ve, n = pagina(semilla, i)
    with open(os.path.join(out, "p%02d.pdf" % i), "wb") as f:
        f.write(pdf)
    with open(os.path.join(out, "p%02d.ppm" % i), "wb") as f:
        f.write(b"P6\n%d %d\n255\n" % (img.shape[1], img.shape[0]) + img.tobytes())
    return len(pdf), ve, n


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--semilla", type=int, help="por defecto, al azar")
    ap.add_argument("--out", default=SALIDA)
    a = ap.parse_args()
    semilla = random.SystemRandom().randrange(10 ** 8, 10 ** 9) if a.semilla is None else a.semilla
    os.makedirs(a.out, exist_ok=True)
    with ProcessPoolExecutor(max(1, (os.cpu_count() or 2) - 2)) as ex:
        res = list(ex.map(_una, [(semilla, i, a.out) for i in range(PAGINAS)]))
    t = sum(x[0] for x in res)
    with open(os.path.join(a.out, "indice.json"), "w") as f:
        json.dump({"semilla": semilla, "lado": lado(semilla),
                   "paginas": [{"tipos": t, "envoltorio": v, "umbral": umbral(t), "visible": round(x[1], 4), "intentos": x[2] + 1}
                                for (t, v), x in zip(plan(), res)]}, f, ensure_ascii=False, indent=1)
    print("%d páginas corrientes en %s (%.1f MB), semilla %d, a %d px" % (PAGINAS, os.path.relpath(a.out, RAIZ), t / 2**20, semilla, lado(semilla)))


if __name__ == "__main__":
    main()
