#!/usr/bin/env python3
"""Arena de CONFORMIDAD: pasa a cada lector el corpus de conforme.py (PDFs válidos, una feature del ISO
32000 por prueba) y comprueba si dibuja cada feature bien. Mide la AMPLITUD del motor, no su velocidad ni
su estabilidad.

La respuesta correcta se sabe por construcción: cada prueba debe rellenar la página de un color conocido.
Se compara el color medio del centro de lo que dibuja el lector con ese objetivo:
  - `bien`:  el color cuadra (diferencia media por canal <= UMBRAL): el motor soporta la feature.
  - `mal`:   dibuja otro color (normalmente blanco: no soporta la feature y deja la página en blanco).
  - `sin_salida`: no escribe el PPM (error al abrir/dibujar).
  - `cierre`/`cuelgue`/`memoria`: se cae, se cuelga o se queda sin memoria (lo peor).
Solo `bien` cuenta como conforme. La puntuación es «N/M features».

  python3 medir/conformidad.py {medir|tabla|web} [--lectores ...] [--pruebas ...] [--limite N]

Reutiliza arena.comando/leer_ppm y estabilidad.ejecutar (límite de tiempo y tope de memoria).
"""
import argparse
import datetime
import json
import os
import sys

MEDIR = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(MEDIR)
sys.path.insert(0, MEDIR)
import arena  # noqa: E402
import estabilidad  # noqa: E402
import numpy as np  # noqa: E402

CONFORME = os.path.join(RAIZ, "out", "conforme")
DOCS = os.path.join(RAIZ, "docs")
RESULTADOS = os.path.join(MEDIR, "conformidad.jsonl")
LIMITE = 30        # segundos por prueba; son páginas diminutas, sobra
UMBRAL = 16.0      # diferencia media por canal (0..255) para dar una feature por soportada


def importar_pruebas(corpus=None):
    """Las pruebas de conforme.py, con los objetivos del corpus generado (con semilla cambian en cada ronda: los
    escribe conforme.py en objetivos.json). Devuelve (pruebas, semilla del corpus)."""
    sys.path.insert(0, RAIZ)
    import conforme
    pruebas = dict(conforme.PRUEBAS)
    ruta = os.path.join(corpus or CONFORME, "objetivos.json")
    if not os.path.exists(ruta):
        return pruebas, None
    with open(ruta) as f:
        man = json.load(f)
    for n, obj in man.get("objetivos", {}).items():
        if n in pruebas:
            c, d, _, fn = pruebas[n]
            pruebas[n] = (c, d, tuple(obj), fn)
    return pruebas, man.get("semilla")


def color_centro(ppm):
    """Color medio del 50 % central de la imagen (evita bordes y márgenes)."""
    h, w, _ = ppm.shape
    region = ppm[h // 4:h - h // 4, w // 4:w - w // 4].reshape(-1, 3)
    return region.mean(axis=0)


def una(lector, prueba, objetivo, pdf, limite, semilla=None):
    prefijo = os.path.join("/tmp", "conf_%s_%s" % (lector, prueba))
    ppm = prefijo + "_p1.ppm"
    try:
        os.remove(ppm)
    except OSError:
        pass
    cmd = arena.comando(lector, pdf, prefijo, [1])
    if cmd is None:
        return None
    estado, senal, real, cpu, rss, stderr = estabilidad.ejecutar(cmd, limite)
    dif, medio, clase = None, None, None
    if estado in ("cierre", "cuelgue", "memoria"):
        clase = estado
    elif os.path.exists(ppm):
        try:
            medio = color_centro(arena.leer_ppm(ppm))
            dif = float(np.abs(medio - np.array(objetivo, float)).mean())
            clase = "bien" if dif <= UMBRAL else "mal"
            medio = [round(float(x)) for x in medio]
            dif = round(dif, 1)
        except Exception:
            clase = "sin_salida"
    else:
        clase = "sin_salida"
    try:
        os.remove(ppm)
    except OSError:
        pass
    return {"fecha": datetime.datetime.now().isoformat(timespec="seconds"), "maquina": arena.maquina(),
            "lector": lector, "prueba": prueba, "semilla": semilla, "lado": arena.LADO, "limite": limite,
            "clase": clase, "dif": dif,
            "medio": medio, "objetivo": list(objetivo), "estado": estado, "senal": senal,
            "real": real, "rss_mb": rss, "stderr": stderr[-4:]}


def cargar():
    if not os.path.exists(RESULTADOS):
        return []
    with open(RESULTADOS) as f:
        return [json.loads(l) for l in f if l.strip()]


def guardar(nuevas):
    """Conserva una línea por (lector, prueba): la última corrida de cada una."""
    reg = {(r["lector"], r["prueba"]): r for r in cargar()}
    for r in nuevas:
        reg[(r["lector"], r["prueba"])] = r
    with open(RESULTADOS, "w") as f:
        for k in sorted(reg):
            f.write(json.dumps(reg[k], ensure_ascii=False) + "\n")


def ultimos():
    return {(r["lector"], r["prueba"]): r for r in cargar()}


def medir(args):
    corpus = args.corpus or CONFORME
    pruebas, semilla = importar_pruebas(corpus)
    arena.LADO = arena._generar().lado_de(semilla)   # con semilla, 992 o 1008, como los monstruos; sin ella, 1000
    pedidas = args.pruebas or list(pruebas)
    nuevas = []
    for lector in args.lectores:
        for nombre in pedidas:
            if nombre not in pruebas:
                raise SystemExit("prueba desconocida: %s" % nombre)
            _, _, objetivo, _ = pruebas[nombre]
            pdf = os.path.join(corpus, nombre + ".pdf")
            if not os.path.exists(pdf):
                raise SystemExit("falta %s: genera el corpus con 'python3 conforme.py todos'" % pdf)
            r = una(lector, nombre, objetivo, pdf, args.limite, semilla)
            if r is None:
                print("%-16s %-18s no disponible" % (lector, nombre), file=sys.stderr)
                continue
            nuevas.append(r)
            extra = "" if r["dif"] is None else " dif=%s medio=%s" % (r["dif"], r["medio"])
            print("%-16s %-18s %-10s %5.1fs%s" % (lector, nombre, r["clase"], r["real"], extra))
    if nuevas:
        guardar(nuevas)
        print("guardado en %s" % os.path.relpath(RESULTADOS, RAIZ))


def tabla(_args):
    pruebas, _ = importar_pruebas()
    datos = ultimos()
    simbolo = {"bien": "·", "mal": "x", "sin_salida": "-", "cierre": "X", "cuelgue": "H", "memoria": "M"}
    print("  (· bien · x color erróneo · - sin salida · X cierre · H cuelgue · M memoria)\n")
    for l in arena.LECTORES:
        celdas = [k for k in datos if k[0] == l]
        if not celdas:
            continue
        fila = "".join(simbolo.get(datos[(l, n)]["clase"], "?") if (l, n) in datos else " " for n in pruebas)
        bien = sum(1 for n in pruebas if (l, n) in datos and datos[(l, n)]["clase"] == "bien")
        print("%-16s %s  %d/%d" % (l, fila, bien, len(pruebas)))


def web(_args):
    pruebas, _ = importar_pruebas()
    datos = ultimos()
    if not datos:
        raise SystemExit("no hay resultados: python3 medir/conformidad.py medir")
    reg = arena.ultimos()
    pruebas_js = [{"id": n, "categoria": c, "desc": d, "objetivo": list(obj)}
                  for n, (c, d, obj, _) in pruebas.items()]
    lectores, resultados = [], {}
    for l in arena.LECTORES:
        if not any(k[0] == l for k in datos):
            continue
        lectores.append({"id": l, "nombre": arena.nombre_motor(reg, l) or l, "nota": arena.LECTORES.get(l),
                         "autor": arena.AUTORES.get(l), "emoji": arena.EMOJI.get(l)})
        resultados[l] = {}
        for n in pruebas:
            r = datos.get((l, n))
            if r is None:
                continue
            resultados[l][n] = {"clase": r["clase"], "dif": r["dif"], "medio": r["medio"]}
    salida = {"generado": max((r["fecha"] for r in datos.values()), default="")[:10], "maquina": arena.maquina(),
              "repo": arena.REPO, "limite": LIMITE, "umbral": UMBRAL,
              "pruebas": pruebas_js, "lectores": lectores, "resultados": resultados}
    with open(os.path.join(DOCS, "conformidad.js"), "w") as f:
        f.write("// Generado por medir/conformidad.py web: no editar a mano.\nwindow.ARENA_CONFORMIDAD = ")
        json.dump(salida, f, ensure_ascii=False, indent=1)
        f.write(";\n")
    print("docs/conformidad.js: %d lectores, %d pruebas" % (len(lectores), len(pruebas)))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="orden", required=True)
    m = sub.add_parser("medir")
    m.add_argument("--lectores", nargs="+", default=[l for l in arena.LECTORES if l not in arena.SIN_MEDIR])
    m.add_argument("--pruebas", nargs="+")
    m.add_argument("--limite", type=float, default=LIMITE)
    m.add_argument("--corpus", help="carpeta del corpus (por defecto, out/conforme)")
    m.set_defaults(fn=medir)
    sub.add_parser("tabla").set_defaults(fn=tabla)
    sub.add_parser("web").set_defaults(fn=web)
    args = ap.parse_args()
    args.fn(args)


if __name__ == "__main__":
    main()
