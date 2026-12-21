#!/usr/bin/env python3
"""Respuestas correctas de babel, oraculo, firmamento, enigma, guiones, ovillo, cebolla y helipuerto, calculadas con numpy sin ningún lector de PDF.

    python3 medir/referencia.py      # escribe out/medidas/referencia_*.ppm
    python3 medir/referencia.py enigma cebolla   # solo esas

Salen de las mismas constantes que usa generar.py con sus parámetros por defecto. `arena.py hoja` las pone
en la primera fila, para comparar a ojo lo que dibuja cada lector.
"""
import math
import os
import re
import sys

import numpy as np

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import generar as g  # noqa: E402

N = 1000  # lado en píxeles, como en arena.py
PISOS, ITERACIONES, LINEAS, AGUJAS = 42, 10_000, 1000, 333_334


def rgb(texto):
    return np.array([float(v) for v in texto.split()])


def centros(lado, dx=0.5, dy=0.5):
    """Coordenadas de los centros de los píxeles, con el origen en el centro de la página."""
    return np.meshgrid((np.arange(N) + dx) * lado / N - lado / 2, lado / 2 - (np.arange(N) + dy) * lado / N)


# ---------------------------------------------------------------- babel

def babel_torre(k, tono=(0.0, 0.17, 0.4)):
    return np.array([rgb(g.tono(g.babel_tono(k, v, tono))) for v in (0, 1)])


def babel_marco(k, tono=(0.0, 0.17, 0.4)):
    return np.array([rgb(g.tono(g.babel_tono(k, v, tono) + 0.5, 0.35)) for v in (0, 1)])


def babel_medias(prm=None):
    """Color medio de una celda de cada nivel y variante, de dentro hacia fuera. Con `prm` (generar.babel_params),
    cada mitad del fondo pesa lo que se ve de ella: la torre ya no es simétrica."""
    if prm is None:
        torre = sum(w * h for _, _, w, h in g.BABEL_TORRE) / 1e4
        marco = 1 - 0.94 ** 2
        med = [None] * PISOS + [np.ones((2, 3))]
        for k in range(PISOS - 1, -1, -1):
            fondo = med[k + 1].mean(0)
            med[k] = np.clip((1 - marco - torre) * fondo + torre * babel_torre(k) + marco * babel_marco(k), 0, 1)
        return med
    tono = prm['tono']
    torre = sum(w * h for _, _, w, h in prm['torre']) / 1e4
    izq = sum(max(0, min(x + w, 50) - x) * h for x, _, w, h in prm['torre']) / 1e4
    marco = 1 - 0.94 ** 2
    fa, fb = 0.5 - marco / 2 - izq, 0.5 - marco / 2 - (torre - izq)
    med = [None] * PISOS + [np.ones((2, 3))]
    for k in range(PISOS - 1, -1, -1):
        fondo = fa * med[k + 1][0] + fb * med[k + 1][1]
        med[k] = np.clip(fondo + torre * babel_torre(k, tono) + marco * babel_marco(k, tono), 0, 1)
    return med


def babel(x, y, pixel, nivel, medias, prm=None, corte=60):
    """Color en (x, y), en unidades de la celda de `nivel`. Al bajar del píxel se usa el color medio."""
    if prm is None:
        prm = dict(torre=g.BABEL_TORRE, giros=g.BABEL_GIROS, tono=(0.0, 0.17, 0.4))
    giros = np.radians(prm['giros'])
    ox, oy = g.BABEL_ORIGEN
    res = np.zeros(x.shape + (3,))
    pend = np.ones(x.shape, bool)
    var = np.zeros(x.shape, int)
    while pixel <= corte and nivel < PISOS:
        u, v = np.mod(x + ox, 100), np.mod(y + oy, 100)
        marco = (u < 3) | (u > 97) | (v < 3) | (v > 97)
        torre = np.zeros(x.shape, bool)
        for x0, y0, w, h in prm['torre']:
            torre |= (u >= x0) & (u < x0 + w) & (v >= y0) & (v < y0 + h)
        m, t = pend & marco, pend & torre & ~marco
        res[m] = babel_marco(nivel, prm['tono'])[var[m]]
        res[t] = babel_torre(nivel, prm['tono'])[var[t]]
        pend &= ~(marco | torre)
        # Al nivel siguiente: inversa de su /Matrix, respecto al origen de esta celda.
        var = (u >= 50).astype(int)
        c, s = np.cos(giros[var]), np.sin(giros[var])
        u, v = u - ox, v - oy
        x, y = 10 * (c * u + s * v), 10 * (-s * u + c * v)
        pixel *= 10
        nivel += 1
    res[pend] = medias[nivel][var[pend]]
    return res


def babel_piezas(img):
    """Lo que va encima del patrón en las páginas con Pluma: fuera del cuadro y en el agujero, la página
    sin pintar; encima, las piezas lisas. Los bordes caen entre píxeles: se recorta por píxeles enteros."""
    px = 600 / N

    def zona(x, y, w, h):
        return (slice(round((300 - y - h) / px), round((300 - y) / px)),
                slice(round((x + 300) / px), round((x + w + 300) / px)))
    sal = np.ones_like(img)
    sal[zona(*g.BABEL_CUADRO)] = img[zona(*g.BABEL_CUADRO)]
    sal[zona(*g.BABEL_AGUJERO)] = 1
    for x, y, w, h, col in g.BABEL_PIEZAS:
        sal[zona(x, y, w, h)] = rgb(col)
    return sal


def ref_babel(zoom, piezas=False, semilla=None):
    """La página 1 de babel, o la 2 con `zoom`; con `piezas`, la de los PDFs con Pluma (los de la arena). Con
    `semilla`, la de esa ronda (generar.babel_params), con 16x16 muestras por píxel y un nivel más de detalle (la de 4x4 se queda a 1,7 de una de 32x32; esta, a 0,2)."""
    prm = g.babel_params(semilla) if semilla is not None else None
    medias = babel_medias(prm)
    total = np.zeros((N, N, 3))
    S, corte = (4, 60) if semilla is None else (16, 600)  # muestras por lado de cada píxel; hasta dónde se baja
    giro0 = (prm or dict(giros=g.BABEL_GIROS))['giros'][0]
    for i in range(S):
        for j in range(S):
            x, y = centros(600, (i + 0.5) / S, (j + 0.5) / S)
            if zoom:
                # Ampliada, la página entera cae en el cielo de una única celda del nivel ZOOM-2 (60 pt por
                # unidad), a la que se llega siempre por la primera variante: se puede empezar ahí.
                k = g.BABEL_ZOOM - 2
                a = math.radians(giro0) * k
                x, y = x / 60, y / 60
                x, y = math.cos(a) * x + math.sin(a) * y, -math.sin(a) * x + math.cos(a) * y
                total += babel(x, y, 0.01, k, medias, prm, corte)
            else:
                total += babel(x / 0.6, y / 0.6, 1.0, 0, medias, prm, corte)
    total /= S ** 2
    return babel_piezas(total) if piezas else total


# ---------------------------------------------------------------- oraculo

def ref_oraculo(dominio=g.ORACULO_DOM, trampas=False, semilla=None):
    """El oráculo (o, con `trampas`, el firmamento). Con `semilla`, el de esa ronda: su ventana, su orientación, su
    paleta y sus trampas (generar.oraculo_params), y cada píxel sale de la /Matrix tal como está escrita."""
    prm = g.oraculo_params(semilla, 'firmamento' if trampas else 'oraculo')
    if semilla is None:
        x0, x1, y0, y1 = dominio
        x, y = centros(x1 - x0)
        c = (x + (x0 + x1) / 2 + 1j * (y + (y0 + y1) / 2)).ravel()
    else:
        a, b, cc, d, e, f = [float(f'{v:.10f}') for v in g.oraculo_matriz(prm)]
        px, py = np.meshgrid((np.arange(N) + 0.5) * 1000 / N, 1000 - (np.arange(N) + 0.5) * 1000 / N)
        inv = np.linalg.inv(np.array([[a, cc], [b, d]]))
        qx = inv[0, 0] * (px - e) + inv[0, 1] * (py - f)
        qy = inv[1, 0] * (px - e) + inv[1, 1] * (py - f)
        c = (qx + 1j * qy).ravel()
    z, idx, n = np.zeros_like(c), np.arange(c.size), np.zeros(c.size)
    for i in range(ITERACIONES):
        vivos = z.real ** 2 + z.imag ** 2 < 4
        z, c, idx = z[vivos], c[vivos], idx[vivos]
        z = z * z + c
        n[idx] += 1
        if trampas and i >= prm['desde']:
            # La trampa del firmamento (senos en grados, como en PostScript): zx = 100 y deja de iterar.
            k = prm['k']
            t = np.sin(np.radians(k * z.real)) * np.sin(np.radians(k * z.imag)) > prm['u']
            z[t] = 100 + 1j * z.imag[t]
    q = np.sqrt(n) * prm['frec']
    im = np.stack([(np.sin(np.radians(q + d)) + 1) / 2 for d in prm['fases']], 1)
    im[n >= ITERACIONES] = 0
    return im.reshape(N, N, 3)


def ref_firmamento(semilla=None):
    return ref_oraculo(g.FIRMAMENTO_DOM, trampas=True, semilla=semilla)


# ---------------------------------------------------------------- enigma

def enigma_filas(args):
    """Filas [a, b) de la imagen: cada píxel parte de sus coordenadas enteras (x a la derecha, y hacia arriba), las
    del dominio del sombreado que le tocan según la orientación de la ronda."""
    a, b, rondas, semilla = args
    prm = g.enigma_params(semilla, rondas)
    i = np.tile(np.arange(N, dtype=np.int64), b - a)
    j = np.repeat(np.arange(a, b, dtype=np.int64), N)
    if prm['giro'] or prm['espejo']:
        # centro del píxel en la página (1000 x 1000) -> dominio, con la inversa del giro: siempre k + 0,5
        D = g.dihedro(prm['giro'], prm['espejo'])
        inv = np.round(np.linalg.inv(D)).astype(np.int64)
        u, v = 2 * i + 1 - N, N - 1 - 2 * j  # el doble de (centro - 500)
        x = (inv[0, 0] * u + inv[0, 1] * v + N - 1) // 2
        y = (inv[1, 0] * u + inv[1, 1] * v + N - 1) // 2
    else:
        x, y = i, N - 1 - j
    x, y = x.astype(np.int32), y.astype(np.int32)
    P = prm['p']
    for k, c in zip(prm['claves'], prm['coefs']):
        t = y * y if not c else y * c
        t += x
        t += k
        np.remainder(t, P, out=t)
        x, y = y, t
    m = P - 1
    vals = [x / m, y / m, 1 - x / m]
    return np.stack([vals[c] for c in prm['canales']], 1).reshape(b - a, N, 3)


def ref_enigma(rondas=g.ENIGMA_RONDAS, semilla=None):
    """Las mismas rondas que la función del PDF, con enteros: en cualquier lector correcto sale igual."""
    from multiprocessing import Pool
    trozos = [(a, min(a + 50, N), rondas, semilla) for a in range(0, N, 50)]
    with Pool() as pool:
        return np.concatenate(pool.map(enigma_filas, trozos))


# ---------------------------------------------------------------- cebolla

def ref_cebolla(vueltas=g.CEBOLLA_VUELTAS, semilla=None, S=None):
    """Cada muestra toma el color del último recorte que la contiene. Dentro de una vuelta, el centro gira con
    paso fijo, así que el primer círculo que la deja fuera sale de una fórmula: no hace falta probar los 2000.
    Con `semilla`, la de esa ronda (generar.cebolla_params), con 12x12 muestras por píxel."""
    prm = g.cebolla_params(semilla)
    ox, oy, r, rho, theta0 = g.cebolla_vueltas(vueltas, prm)
    colores = g.cebolla_colores(vueltas, prm=prm)
    T = g.CEBOLLA_PASOS
    paso = 2 * np.pi / T
    S = S or (4 if semilla is None else 12)
    total = np.zeros((N * N, 3))
    for i in range(S):
        for j in range(S):
            px, py = np.meshgrid((np.arange(N) + (i + 0.5) / S), N - (np.arange(N) + (j + 0.5) / S))
            px, py = px.ravel(), py.ravel()
            muere = np.full(px.size, vueltas * T)  # primer recorte que deja fuera la muestra
            vivos = np.arange(px.size)
            for t in range(vueltas):
                dx, dy = px[vivos] - ox[t], py[vivos] - oy[t]
                s2 = dx * dx + dy * dy
                s = np.sqrt(s2)
                with np.errstate(divide='ignore', invalid='ignore'):
                    gamma = (s2 + rho[t] ** 2 - r[t] ** 2) / (2 * rho[t] * s)
                gamma = np.where(s == 0, -np.inf, gamma)
                # Dentro del círculo k si cos(ángulo del centro - ángulo de la muestra) >= gamma.
                alfa = np.arccos(np.clip(gamma, -1, 1))
                d0 = np.mod(theta0[t] - np.arctan2(dy, dx) + np.pi, 2 * np.pi) - np.pi
                k = np.where(np.abs(d0) > alfa, 0, np.floor((alfa - d0) / paso) + 1)
                k = np.where(gamma > 1, 0, k)
                k = np.where(gamma <= -1, T, k)
                fuera = k < T
                muere[vivos[fuera]] = t * T + k[fuera].astype(int)
                vivos = vivos[~fuera]
            col = np.ones((px.size, 3))
            dentro = muere > 0
            col[dentro] = colores[muere[dentro] - 1]
            total += col
    return (total / S ** 2).reshape(N, N, 3)


# ---------------------------------------------------------------- guiones

def ref_guiones(semilla=None):
    """Cada franja deja pasar el fondo en la proporción de sus huecos. Con `semilla`, los de esa ronda
    (generar.guiones_params), con el testigo encima: los guiones visibles, columna a columna."""
    prm = g.guiones_params(semilla)
    x, y = centros(g.W_ABISMO)
    largo, n = g.W_ABISMO * 1.5, LINEAS // len(g.GUIONES_FAMILIAS)
    tinta = np.array([[g.guiones_tinta(i, n, f, None if semilla is None else prm) for i in range(n)]
                      for f in range(len(g.GUIONES_FAMILIAS))])
    im = np.ones((N, N, 3))
    for f, (ang, color) in enumerate(prm['familias']):
        a = math.radians(ang)
        w = -math.sin(a) * x + math.cos(a) * y
        i = np.clip((w + largo / 2) * n / largo, 0, n - 1).astype(int)
        d = tinta[f][i][..., None]
        im = im * (1 - d) + d * rgb(color)
    if prm['testigo']:
        im[guiones_testigo_zona(prm)] = 1
        for f0, f1, c0, c1, gu, fa in g.guiones_bandas(prm):
            for c in range(c0, c1):
                if g.guiones_tinta_en(gu, fa, c - c0 + 0.5):
                    im[N - f1:N - f0, c] = rgb(prm['testigo']['color'])
    return im


def guiones_testigo_zona(prm):
    x0, y0 = g.guiones_testigo_caja(prm['testigo']['esquina'])
    px = g.W_ABISMO / N
    return (slice(N - round((y0 + g.GUIONES_TESTIGO) / px), N - round(y0 / px)),
            slice(round(x0 / px), round((x0 + g.GUIONES_TESTIGO) / px)))


# ---------------------------------------------------------------- ovillo

def ref_ovillo(semilla=None):
    """Cobertura esperada de cada píxel, 1 - exp(-área de agujas / área): las agujas se solapan al azar. Con
    `semilla`, el ovillo de esa ronda (generar.ovillo_params), y en sus cuadros testigo la cobertura exacta: las
    tiras van alineadas con los píxeles (el macizo, todo; el rayado, una columna sí y otra no)."""
    prm = g.ovillo_params(semilla)
    n = AGUJAS if semilla is None else g.ovillo_base(AGUJAS, prm)
    v = g.ovillo_agujas(n, prm['mult'], prm['giro'])
    a, b = (v[:, 0] + v[:, 2]) / 2, v[:, 1]
    largo = np.hypot(*(b - a).T)
    K = 2500  # muestras a lo largo de cada aguja
    area = np.zeros(N * N)
    for s in (np.arange(K) + 0.5) / K:
        p = a + (b - a) * s
        i = (p[:, 0] * N / g.W_ABISMO).astype(int)
        j = N - 1 - (p[:, 1] * N / g.W_ABISMO).astype(int)
        area += np.bincount(j * N + i, largo / K * g.OVILLO_ANCHO * (1 - s), N * N)
    cob = (1 - np.exp(-area / (g.W_ABISMO / N) ** 2)).reshape(N, N)
    for k, esquina in enumerate(prm['testigos']):
        f = ovillo_testigo_zona(esquina)
        cob[f] = 1.0
        if k == 1:  # el rayado: una columna sí y otra no
            cob[f[0], f[1].start + 1:f[1].stop:2] = 0.0
    return 1 + cob[..., None] * (rgb(prm['color']) - 1)


def ovillo_testigo_zona(esquina, dentro=0):
    """Filas y columnas (a 1000 px) del cuadro testigo de esa esquina; con `dentro`, sin esos píxeles del borde."""
    x0, y0 = g.ovillo_testigo_caja(esquina)
    px = g.W_ABISMO / N
    c0, c1 = round(x0 / px), round((x0 + g.OVILLO_TESTIGO) / px)
    f0, f1 = N - round((y0 + g.OVILLO_TESTIGO) / px), N - round(y0 / px)
    return slice(f0 + dentro, f1 - dentro), slice(c0 + dentro, c1 - dentro)


def ref_helipuerto(lado=N, paso=g.HELIPUERTO_PASO, ss=None, semilla=None):
    """El dibujo exacto, con ss×ss muestras por píxel: cada muestra toma el color de la última zona
    que tiene un nudo a menos de medio grosor. Las de terminación cuadrada o plana no pintan. Con `semilla`,
    el plano de esa ronda (generar.helipuerto_params), con 12x12 muestras por píxel."""
    prm = g.helipuerto_params(semilla)
    centro = prm['centro']
    ss = ss or (4 if semilla is None else 12)
    W, H = g.HELIPUERTO_PAGINA
    side = max(W, H)                      # página cuadrada: el plano apaisado, centrado (igual que gen_helipuerto)
    offy = (side - H) / 2
    esc = lado / side
    nx = ny = lado
    r = g.HELIPUERTO_GROSOR * paso / g.HELIPUERTO_PASO / 2
    vx0, vy0, vx1, vy1 = g.HELIPUERTO_VISTA
    img = np.zeros((ny, nx, 3))
    k = (np.arange(ss) + 0.5) / ss
    for fy in range(ny):
        # muestras de la fila, en unidades (y hacia arriba); offy centra el plano en la página cuadrada
        sx = ((np.arange(nx)[:, None] + k[None, :]).ravel() / esc) / g.HELIPUERTO_ESCALA
        sy = (((ny - (fy + k)) / esc - offy) / g.HELIPUERTO_ESCALA)
        X = np.repeat(sx[None, :], ss, 0).ravel()
        Y = np.repeat(sy[:, None], len(sx), 1).ravel()
        col = np.ones((len(X), 3))
        for zona in prm['zonas']:
            if zona[1] != 1:
                continue
            x0, y0, x1, y1 = g.helipuerto_caja(zona, centro)
            cerca = (X >= x0 - r) & (X <= x1 + r) & (Y >= y0 - r) & (Y <= y1 + r)
            if not cerca.any():
                continue
            xs, ys = X[cerca], Y[cerca]
            cub = np.zeros(len(xs), bool)
            for di in range(-2, 3):
                gx = (np.floor(xs / paso) + di) * paso
                for dj in range(-2, 3):
                    gy = (np.floor(ys / paso) + dj) * paso
                    ok = ((xs - gx) ** 2 + (ys - gy) ** 2 <= r * r) & (gx >= vx0) & (gx <= vx1) & (gy >= vy0) & (gy <= vy1)
                    ok[ok] = g.helipuerto_dentro(zona, gx[ok], gy[ok], centro)
                    cub |= ok
            # además, el recorte de la vista corta los puntos
            cub &= (xs >= vx0) & (xs <= vx1) & (ys >= vy0) & (ys <= vy1)
            idx = np.flatnonzero(cerca)[cub]
            col[idx] = [float(c) for c in zona[0].split()]
        img[fy] = col.reshape(ss, nx, ss, 3).mean((0, 2))
    return img



def semilla_ronda(mon):
    """La semilla de la ronda del PDF de ese monstruo en out/, si es de las que llevan `%ronda` (desde el 21-12-2026,
    el dibujo depende de ella); None si no hay PDF o es de antes."""
    ruta = os.path.join(RAIZ, 'out', f'singularidad_{mon}.pdf')
    if not os.path.exists(ruta):
        return None
    with open(ruta, 'rb') as f:
        m = re.search(rb'^%ronda (\w+)$', f.read(200), re.M)
    return g.semilla_de_ronda(m.group(1).decode()) if m else None


def main():
    """Las respuestas de los PDFs de out/: las de una ronda con `%ronda` van a out/medidas/referencias/<semilla>/;
    las de antes, sin semilla, a out/medidas/referencia_*.ppm."""
    base = os.path.join(RAIZ, 'out', 'medidas')
    for nombre, f in [('babel_p1', lambda s: ref_babel(False, True, semilla=s)),
                      ('babel_p2', lambda s: ref_babel(True, True, semilla=s)),
                      ('oraculo_p1', lambda s: ref_oraculo(semilla=s)), ('firmamento_p1', lambda s: ref_firmamento(s)),
                      ('enigma_p1', lambda s: ref_enigma(semilla=s)), ('guiones_p1', lambda s: ref_guiones(s)),
                      ('ovillo_p1', lambda s: ref_ovillo(s)), ('cebolla_p1', lambda s: ref_cebolla(semilla=s)),
                      ('helipuerto_p1', lambda s: ref_helipuerto(semilla=s))]:
        mon = nombre.rsplit('_', 1)[0]
        if sys.argv[1:] and mon not in sys.argv[1:]:
            continue
        semilla = semilla_ronda(mon)
        out = base if semilla is None else os.path.join(base, 'referencias', str(semilla))
        os.makedirs(out, exist_ok=True)
        im = (np.clip(f(semilla), 0, 1) * 255 + 0.5).astype(np.uint8)
        with open(os.path.join(out, f'referencia_{nombre}.ppm'), 'wb') as fich:
            fich.write(b'P6\n%d %d\n255\n' % (im.shape[1], im.shape[0]) + im.tobytes())
        print(nombre, '' if semilla is None else f'(ronda de la semilla {semilla})', flush=True)


if __name__ == '__main__':
    main()
