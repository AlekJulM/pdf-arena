#!/usr/bin/env python3
"""Genera el corpus de CONFORMIDAD de la arena: PDFs pequeños y VÁLIDOS, cada uno ejercita UNA feature
del ISO 32000 (un filtro, un espacio de color, un sombreado, una imagen en línea...). Al contrario que
los monstruos (que exprimen a lo bestia un puñado de features) y que el corpus hostil (PDFs malformados),
aquí se mide la AMPLITUD: cuántas features del estándar dibuja de verdad cada motor.

La respuesta correcta se sabe POR CONSTRUCCIÓN, sin usar ningún motor como oráculo: cada prueba está
hecha para que la página salga de un color liso conocido. Si el motor soporta la feature, sale ese
color; si no, sale blanca/negra/mal o da error. El arnés (medir/conformidad.py) compara el color medio
del centro con el objetivo.

  python3 conforme.py {todos|<prueba>...} [--out DIR]

Sin dependencias: solo la librería estándar.
"""
import argparse
import base64
import os
import sys
import zlib

HEADER = b"%PDF-1.7\n%\xe2\xe3\xcf\xd3\n"
W = H = 200  # lado de la página, en puntos

# --------------------------------------------------------------------------------------------- utilidades

def construir(objetos, root=1):
    """Un PDF VÁLIDO con tabla xref clásica a partir de {num: cuerpo} (lo que va entre 'obj' y 'endobj')."""
    out = bytearray(HEADER)
    offs = {}
    for num in sorted(objetos):
        offs[num] = len(out)
        out += b"%d 0 obj\n" % num + objetos[num] + b"\nendobj\n"
    xref_off = len(out)
    n = max(objetos) + 1
    out += b"xref\n0 %d\n0000000000 65535 f \n" % n
    for i in range(1, n):
        out += (b"%010d 00000 n \n" % offs[i]) if i in offs else b"0000000000 65535 f \n"
    out += b"trailer\n<< /Size %d /Root %d 0 R >>\nstartxref\n%d\n%%%%EOF\n" % (n, root, xref_off)
    return bytes(out)


def pagina(contenido, recursos=b"", extra_obj=None, filtro=b""):
    """Catálogo + Pages + Page + Contents. `recursos` va dentro de /Resources; `extra_obj` añade objetos
    numerados a partir del 5; `filtro` se añade al diccionario del stream de contenido (p. ej. /Filter)."""
    o = {
        1: b"<< /Type /Catalog /Pages 2 0 R >>",
        2: b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 %d %d] /Resources << %s >> /Contents 4 0 R >>"
           % (W, H, recursos),
        4: b"<< /Length %d %s>>\nstream\n%s\nendstream" % (len(contenido), filtro, contenido),
    }
    if extra_obj:
        o.update(extra_obj)
    return construir(o, 1)


def relleno(r, g, b):
    """Contenido PDF que rellena la página entera con el color DeviceRGB (r,g,b), cada uno 0..255."""
    return b"%.5g %.5g %.5g rg 0 0 %d %d re f" % (r / 255, g / 255, b / 255, W, H)


# --- codificadores de filtros (solo librería estándar) --------------------------------------------

def rle_encode(data):
    """RunLengthDecode: 0..127 -> copia len+1 literales; 129..255 -> repite el byte siguiente 257-len veces;
    128 -> fin. Codifica como carreras cuando se puede."""
    out = bytearray()
    i, n = 0, len(data)
    while i < n:
        j = i
        while j < n and j - i < 127 and data[j] == data[i]:
            j += 1
        carrera = j - i
        if carrera >= 2:
            out.append(257 - carrera)   # 257-carrera (carrera 2..128 -> byte 255..129)
            out.append(data[i])
            i = j
        else:
            # un tramo de literales hasta la próxima carrera de >=3
            k = i
            lit = bytearray()
            while k < n and len(lit) < 128:
                m = k
                while m < n and m - k < 3 and (m == k or data[m] == data[k]):
                    m += 1
                if m - k >= 3:
                    break
                lit.append(data[k])
                k += 1
            out.append(len(lit) - 1)
            out += lit
            i = k
    out.append(128)
    return bytes(out)


def lzw_encode(data):
    """LZWDecode del PDF (variable, early change = 1). Para contenidos cortos los códigos caben en 9 bits."""
    out = bytearray()
    buf = cnt = 0

    def emit(code, width):
        nonlocal buf, cnt
        buf = (buf << width) | code
        cnt += width
        while cnt >= 8:
            cnt -= 8
            out.append((buf >> cnt) & 0xFF)

    CLEAR, EOD = 256, 257
    tabla = {bytes([i]): i for i in range(256)}
    siguiente, width = 258, 9
    emit(CLEAR, width)
    w = b""
    for by in data:
        wc = w + bytes([by])
        if wc in tabla:
            w = wc
        else:
            emit(tabla[w], width)
            tabla[wc] = siguiente
            siguiente += 1
            if siguiente == (1 << width) - 1 and width < 12:  # early change
                width += 1
            w = bytes([by])
    if w:
        emit(tabla[w], width)
    emit(EOD, width)
    if cnt:
        out.append((buf << (8 - cnt)) & 0xFF)
    return bytes(out)


# --- pruebas: cada una rellena la página de su color objetivo mediante su feature -----------------

def base_devicergb():
    return pagina(relleno(128, 128, 128))


def filtro_asciihex():
    c = relleno(220, 40, 40)
    datos = c.hex().encode() + b">"
    return pagina(datos, filtro=b"/Filter /ASCIIHexDecode ")


def filtro_ascii85():
    c = relleno(40, 180, 70)
    datos = base64.a85encode(c) + b"~>"
    return pagina(datos, filtro=b"/Filter /ASCII85Decode ")


def filtro_rle():
    c = relleno(50, 90, 220)
    return pagina(rle_encode(c), filtro=b"/Filter /RunLengthDecode ")


def filtro_lzw():
    c = relleno(150, 60, 200)
    return pagina(lzw_encode(c), filtro=b"/Filter /LZWDecode ")


def filtro_flate_predictor():
    """FlateDecode con predictor PNG (Up, 2). Una imagen RGB 8x8 de color liso; cada fila queda a cero tras
    el predictor salvo la primera. Prueba el predictor, no solo Flate."""
    r, g, b = 210, 120, 30
    fila = bytes([r, g, b] * 8)
    crudo = bytearray()
    prev = bytes(len(fila))
    for _ in range(8):
        crudo.append(2)  # tag de fila: Up
        crudo += bytes((fila[i] - prev[i]) & 0xFF for i in range(len(fila)))
        prev = fila
    comp = zlib.compress(bytes(crudo), 9)
    img = (b"<< /Type /XObject /Subtype /Image /Width 8 /Height 8 /BitsPerComponent 8 /ColorSpace /DeviceRGB "
           b"/Filter /FlateDecode /DecodeParms << /Predictor 12 /Colors 3 /Columns 8 >> /Length %d >>\n"
           b"stream\n%s\nendstream" % (len(comp), comp))
    return pagina(b"q %d 0 0 %d 0 0 cm /Im Do Q" % (W, H),
                  recursos=b"/XObject << /Im 5 0 R >>", extra_obj={5: img})


def color_separation():
    """/Separation con alternativa DeviceRGB; la tinta 1 mapea a naranja (función tipo 2 constante)."""
    fn = b"<< /FunctionType 2 /Domain [0 1] /C0 [0.902 0.471 0.078] /C1 [0.902 0.471 0.078] /N 1 >>"
    cs = b"[/Separation /Naranja /DeviceRGB 6 0 R]"
    return pagina(b"/CS0 cs 1 sc 0 0 %d %d re f" % (W, H),
                  recursos=b"/ColorSpace << /CS0 5 0 R >>", extra_obj={5: cs, 6: fn})


def color_devicen():
    """/DeviceN de 2 componentes con alternativa DeviceRGB; mapea a verde azulado (función tipo 4)."""
    prog = b"{ pop pop 0.078 0.627 0.627 }"
    fn = b"<< /FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1] /Length %d >>\nstream\n%s\nendstream" % (
        len(prog), prog)
    cs = b"[/DeviceN [/C1 /C2] /DeviceRGB 6 0 R]"
    return pagina(b"/CS0 cs 1 1 sc 0 0 %d %d re f" % (W, H),
                  recursos=b"/ColorSpace << /CS0 5 0 R >>", extra_obj={5: cs, 6: fn})


def color_indexed():
    """/Indexed sobre DeviceRGB; el índice 1 de la paleta es amarillo."""
    paleta = bytes([0, 0, 0, 200, 200, 40]).hex().encode()  # entrada 0 negra, entrada 1 amarilla
    cs = b"[/Indexed /DeviceRGB 1 <%s>]" % paleta
    return pagina(b"/CS0 cs 1 sc 0 0 %d %d re f" % (W, H),
                  recursos=b"/ColorSpace << /CS0 5 0 R >>", extra_obj={5: cs})


def sombra_axial():
    """Sombreado tipo 2 (axial) con función constante: rellena de rosa toda la zona recortada."""
    fn = b"<< /FunctionType 2 /Domain [0 1] /C0 [0.706 0.275 0.471] /C1 [0.706 0.275 0.471] /N 1 >>"
    sh = (b"<< /ShadingType 2 /ColorSpace /DeviceRGB /Coords [0 0 %d 0] /Function 6 0 R "
          b"/Extend [true true] >>" % W)
    return pagina(b"q 0 0 %d %d re W n /Sh sh Q" % (W, H),
                  recursos=b"/Shading << /Sh 5 0 R >>", extra_obj={5: sh, 6: fn})


def sombra_radial():
    """Sombreado tipo 3 (radial) con función constante: rellena de oliva toda la zona recortada."""
    fn = b"<< /FunctionType 2 /Domain [0 1] /C0 [0.353 0.549 0.157] /C1 [0.353 0.549 0.157] /N 1 >>"
    sh = (b"<< /ShadingType 3 /ColorSpace /DeviceRGB /Coords [%d %d 0 %d %d %d] /Function 6 0 R "
          b"/Extend [true true] >>" % (W // 2, H // 2, W // 2, H // 2, W))
    return pagina(b"q 0 0 %d %d re W n /Sh sh Q" % (W, H),
                  recursos=b"/Shading << /Sh 5 0 R >>", extra_obj={5: sh, 6: fn})


def imagen_inline():
    """Imagen en línea (BI/ID/EI) de 1x1 RGB ámbar, escalada a toda la página."""
    pix = bytes([240, 150, 30])
    c = b"q %d 0 0 %d 0 0 cm BI /W 1 /H 1 /CS /RGB /BPC 8 ID %s EI Q" % (W, H, pix)
    return pagina(c)


def form_xobject():
    """Un Form XObject que rellena de magenta, invocado con Do."""
    cont = relleno(200, 40, 160)
    fm = (b"<< /Type /XObject /Subtype /Form /BBox [0 0 %d %d] /Length %d >>\nstream\n%s\nendstream"
          % (W, H, len(cont), cont))
    return pagina(b"q /Fm Do Q", recursos=b"/XObject << /Fm 5 0 R >>", extra_obj={5: fm})


def patron_teselado():
    """Un patrón de teselado (PatternType 1) de celdas índigo; rellena la página con él."""
    cont = b"0.235 0.235 0.784 rg 0 0 20 20 re f"
    pat = (b"<< /Type /Pattern /PatternType 1 /PaintType 1 /TilingType 1 /BBox [0 0 20 20] "
           b"/XStep 20 /YStep 20 /Resources << >> /Length %d >>\nstream\n%s\nendstream" % (len(cont), cont))
    return pagina(b"/Pattern cs /P scn 0 0 %d %d re f" % (W, H),
                  recursos=b"/Pattern << /P 5 0 R >>", extra_obj={5: pat})


# nombre -> (categoría, descripción, color objetivo (r,g,b), función)
PRUEBAS = {
    "base_devicergb":    ("base",     "Relleno DeviceRGB liso (prueba de cordura del arnés).", (128, 128, 128), base_devicergb),
    "filtro_asciihex":   ("filtro",   "Contenido comprimido con ASCIIHexDecode.", (220, 40, 40), filtro_asciihex),
    "filtro_ascii85":    ("filtro",   "Contenido comprimido con ASCII85Decode.", (40, 180, 70), filtro_ascii85),
    "filtro_rle":        ("filtro",   "Contenido comprimido con RunLengthDecode.", (50, 90, 220), filtro_rle),
    "filtro_lzw":        ("filtro",   "Contenido comprimido con LZWDecode.", (150, 60, 200), filtro_lzw),
    "filtro_flate_pred": ("filtro",   "Imagen Flate con predictor PNG (Predictor 12).", (210, 120, 30), filtro_flate_predictor),
    "color_separation":  ("color",    "Espacio /Separation con alternativa DeviceRGB.", (230, 120, 20), color_separation),
    "color_devicen":     ("color",    "Espacio /DeviceN (2 componentes) con alternativa DeviceRGB.", (20, 160, 160), color_devicen),
    "color_indexed":     ("color",    "Espacio /Indexed sobre DeviceRGB (paleta).", (200, 200, 40), color_indexed),
    "sombra_axial":      ("sombreado","Sombreado tipo 2 (axial).", (180, 70, 120), sombra_axial),
    "sombra_radial":     ("sombreado","Sombreado tipo 3 (radial).", (90, 140, 40), sombra_radial),
    "imagen_inline":     ("estructura","Imagen en línea BI/ID/EI.", (240, 150, 30), imagen_inline),
    "form_xobject":      ("estructura","Form XObject invocado con Do.", (200, 40, 160), form_xobject),
    "patron_teselado":   ("estructura","Patrón de teselado (PatternType 1).", (60, 60, 200), patron_teselado),
}


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("pruebas", nargs="+", help="'todos' o nombres: " + ", ".join(PRUEBAS))
    ap.add_argument("--out", default=os.path.join(os.path.dirname(__file__), "out", "conforme"))
    args = ap.parse_args()
    os.makedirs(args.out, exist_ok=True)
    pedidos = list(PRUEBAS) if args.pruebas == ["todos"] else args.pruebas
    for nombre in pedidos:
        if nombre not in PRUEBAS:
            raise SystemExit("prueba desconocida: %s" % nombre)
        cat, desc, color, fn = PRUEBAS[nombre]
        data = fn()
        with open(os.path.join(args.out, nombre + ".pdf"), "wb") as f:
            f.write(data)
        print("%-20s %7d B  objetivo rgb%s  %s" % (nombre, len(data), color, desc))


if __name__ == "__main__":
    main()
