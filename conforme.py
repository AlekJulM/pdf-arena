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
import struct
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


# Códigos de carrera de T.4 (tablas 2 y 3 de la Recomendación T.4): terminación 0..63 y relleno 64..640.
_T4_BLANCO = (
    "00110101 000111 0111 1000 1011 1100 1110 1111 10011 10100 00111 01000 001000 000011 110100 110101 "
    "101010 101011 0100111 0001100 0001000 0010111 0000011 0000100 0101000 0101011 0010011 0100100 0011000 "
    "00000010 00000011 00011010 00011011 00010010 00010011 00010100 00010101 00010110 00010111 00101000 "
    "00101001 00101010 00101011 00101100 00101101 00000100 00000101 00001010 00001011 01010010 01010011 "
    "01010100 01010101 00100100 00100101 01011000 01011001 01011010 01011011 01001010 01001011 00110010 "
    "00110011 00110100").split()
_T4_NEGRO = (
    "0000110111 010 11 10 011 0011 0010 00011 000101 000100 0000100 0000101 0000111 00000100 00000111 "
    "000011000 0000010111 0000011000 0000001000 00001100111 00001101000 00001101100 00000110111 00000101000 "
    "00000010111 00000011000 000011001010 000011001011 000011001100 000011001101 000001101000 000001101001 "
    "000001101010 000001101011 000011010010 000011010011 000011010100 000011010101 000011010110 "
    "000011010111 000001101100 000001101101 000011011010 000011011011 000001010100 000001010101 "
    "000001010110 000001010111 000001100100 000001100101 000001010010 000001010011 000000100100 "
    "000000110111 000000111000 000000100111 000000101000 000001011000 000001011001 000000101011 "
    "000000101100 000001011010 000001100110 000001100111").split()
_T4_RELLENO_BLANCO = dict(zip(range(64, 641, 64), (
    "11011 10010 010111 0110111 00110110 00110111 01100100 01100101 01101000 01100111").split()))
_T4_RELLENO_NEGRO = dict(zip(range(64, 641, 64), (
    "0000001111 000011001000 000011001001 000001011011 000000110011 000000110100 000000110101 "
    "0000001101100 0000001101101 0000001001010").split()))
_T6_VERTICAL = {0: "1", 1: "011", 2: "000011", 3: "0000011", -1: "010", -2: "000010", -3: "0000010"}


def _t4_carrera(n, negro):
    """Código T.4 de una carrera de `n` píxeles (relleno de 64 en 64 hasta 640 y terminación)."""
    term, rell = (_T4_NEGRO, _T4_RELLENO_NEGRO) if negro else (_T4_BLANCO, _T4_RELLENO_BLANCO)
    assert 0 <= n <= 640 + 63
    bits = ""
    if n >= 64:
        bits += rell[n // 64 * 64]
        n %= 64
    return bits + term[n]


def ccitt_g4(filas):
    """CCITTFaxDecode G4 (T.6, /K -1, /BlackIs1 false) de una imagen bilevel: `filas` es una lista de filas
    del mismo ancho, cada una una lista de 0 (blanco) y 1 (negro). Codificador completo de la Recomendación
    T.6: modo de paso, modo horizontal (carreras de T.4) y los siete modos verticales, con la línea de
    referencia imaginaria blanca al principio; termina con EOFB."""
    ancho = len(filas[0])
    assert ancho <= 640 + 63

    def cambios(fila):
        # posiciones de los elementos que cambian (el píxel de la izquierda del primero es blanco)
        return [i for i in range(ancho) if fila[i] != (fila[i - 1] if i else 0)]

    bits = []
    ref = [0] * ancho
    for fila in filas:
        cf, cr = cambios(fila), cambios(ref)
        a0, color = -1, 0

        def siguiente(lista, despues, col=None, linea=None):
            for p in lista:
                if p > despues and (col is None or linea[p] == col):
                    return p
            return ancho

        while a0 < ancho:
            a1 = siguiente(cf, a0)
            b1 = siguiente(cr, a0, 1 - color, ref)
            b2 = siguiente(cr, b1)
            if b2 < a1:                                   # modo de paso
                bits.append("0001")
                a0 = b2
            elif abs(a1 - b1) <= 3:                       # modo vertical
                bits.append(_T6_VERTICAL[a1 - b1])
                a0, color = a1, 1 - color
            else:                                         # modo horizontal
                a2 = siguiente(cf, a1)
                bits.append("001" + _t4_carrera(a1 - max(a0, 0), color) + _t4_carrera(a2 - a1, 1 - color))
                a0 = a2
        ref = fila
    s = "".join(bits) + "000000000001" * 2
    s += "0" * ((8 - len(s) % 8) % 8)
    return bytes(int(s[i:i + 8], 2) for i in range(0, len(s), 8))


def dibujo_g4(lado=512):
    """Dibujo bilevel para la prueba G4, de unos 30 % de negro repartidos por toda la imagen, que obliga a
    usar todos los modos de T.6: bandas de rayas diagonales (modos verticales), carreras al azar (modo
    horizontal con códigos de terminación) y carreras largas (códigos de relleno). Determinista."""
    import random
    rnd = random.Random("g4")
    filas = []
    for y in range(lado):
        banda = (y // 16) % 3
        if banda == 0:
            fila = [1 if (x + 3 * y) % 10 < 3 else 0 for x in range(lado)]
        else:
            fila, negro = [], False
            while len(fila) < lado:
                if banda == 1:
                    n = rnd.randint(1, 12) if negro else rnd.randint(1, 28)
                else:
                    n = rnd.randint(60, 200) if negro else rnd.randint(150, 460)
                fila += [int(negro)] * n
                negro = not negro
            fila = fila[:lado]
        filas.append(fila)
    return filas


# tabla de cuantización de luminancia estándar (Anexo K.1), en orden natural
_JPEG_QL = [
    16, 11, 10, 16, 24, 40, 51, 61, 12, 12, 14, 19, 26, 58, 60, 55,
    14, 13, 16, 24, 40, 57, 69, 56, 14, 17, 22, 29, 51, 87, 80, 62,
    18, 22, 37, 56, 68, 109, 103, 77, 24, 35, 55, 64, 81, 104, 113, 92,
    49, 64, 78, 87, 103, 121, 120, 101, 72, 92, 95, 98, 112, 100, 103, 99,
]
_JPEG_ZIGZAG = [
    0, 1, 8, 16, 9, 2, 3, 10, 17, 24, 32, 25, 18, 11, 4, 5,
    12, 19, 26, 33, 40, 48, 41, 34, 27, 20, 13, 6, 7, 14, 21, 28,
    35, 42, 49, 56, 57, 50, 43, 36, 29, 22, 15, 23, 30, 37, 44, 51,
    58, 59, 52, 45, 38, 31, 39, 46, 53, 60, 61, 54, 47, 55, 62, 63,
]


def jpeg_gris(valor):
    """JPEG baseline (DCTDecode) de un bloque 8x8 gris liso `valor` (0..255). Un solo MCU, un solo componente;
    todos los AC son cero. Tablas de Huffman mínimas de un símbolo (las genera y las usa esta función).
    El valor se recupera EXACTO: qdc = round((valor-128)/2), y al decodificar vuelve a `valor`."""
    s = valor - 128
    qdc = round(s / 2)                            # DC = 8*s, cuantizado con Q[0]=16 -> 8*s/16
    mag = abs(qdc)
    cat = mag.bit_length()                         # categoría (nº de bits); 0 si qdc==0
    # bits de la entropía: código DC (1 bit '0') + `cat` bits del valor + EOB AC (1 bit '0')
    bits = "0"
    if cat:
        v = qdc if qdc >= 0 else (qdc + (1 << cat) - 1)
        bits += format(v, "0%db" % cat)
    bits += "0"                                     # EOB
    bits += "1" * ((8 - len(bits) % 8) % 8)        # relleno con unos
    datos = bytearray()
    for i in range(0, len(bits), 8):
        by = int(bits[i:i + 8], 2)
        datos.append(by)
        if by == 0xFF:
            datos.append(0x00)                     # byte stuffing
    qz = bytes(_JPEG_QL[_JPEG_ZIGZAG[i]] for i in range(64))
    out = bytearray(b"\xff\xd8")                                  # SOI
    out += b"\xff\xdb\x00\x43\x00" + qz                           # DQT (luminancia)
    out += b"\xff\xc0\x00\x0b\x08\x00\x08\x00\x08\x01\x01\x11\x00"  # SOF0 8x8, 1 componente
    # DHT DC: un código de 1 bit -> símbolo (categoría) 0x04... no: el símbolo es la categoría usada.
    out += b"\xff\xc4\x00\x14\x00\x01" + b"\x00" * 15 + bytes([cat])  # DC: 1 código len1 -> símbolo `cat`
    out += b"\xff\xc4\x00\x14\x10\x01" + b"\x00" * 15 + b"\x00"       # AC: 1 código len1 -> EOB (0x00)
    out += b"\xff\xda\x00\x08\x01\x01\x00\x00\x3f\x00"            # SOS
    out += bytes(datos)
    out += b"\xff\xd9"                                            # EOI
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


def patron_sombreado():
    """Un patrón de sombreado (PatternType 2): un sombreado axial constante usado como relleno."""
    fn = b"<< /FunctionType 2 /Domain [0 1] /C0 [0.471 0.784 0.353] /C1 [0.471 0.784 0.353] /N 1 >>"
    pat = (b"<< /Type /Pattern /PatternType 2 /Shading << /ShadingType 2 /ColorSpace /DeviceRGB "
           b"/Coords [0 0 %d 0] /Function 6 0 R /Extend [true true] >> >>" % W)
    return pagina(b"/Pattern cs /P scn 0 0 %d %d re f" % (W, H),
                  recursos=b"/Pattern << /P 5 0 R >>", extra_obj={5: pat, 6: fn})


def trans_alpha():
    """Alfa constante (ca de un ExtGState): rojo al 50 % sobre un fondo azul opaco -> morado."""
    c = (b"0 0 1 rg 0 0 %d %d re f "           # base azul opaca
         b"/GS gs 1 0 0 rg 0 0 %d %d re f" % (W, H, W, H))  # rojo con ca 0.5
    return pagina(c, recursos=b"/ExtGState << /GS << /ca 0.5 >> >>")


def trans_multiply():
    """Modo de fusión Multiply: (128,255,200) multiplicado sobre (200,200,100) -> (100,200,78)."""
    c = (b"0.784 0.784 0.392 rg 0 0 %d %d re f "
         b"/GS gs 0.502 1 0.784 rg 0 0 %d %d re f" % (W, H, W, H))
    return pagina(c, recursos=b"/ExtGState << /GS << /BM /Multiply >> >>")


def trans_grupo():
    """Grupo de transparencia (Form XObject con /Group): relleno verde dentro del grupo."""
    cont = relleno(40, 180, 70)
    fm = (b"<< /Type /XObject /Subtype /Form /BBox [0 0 %d %d] /Group << /S /Transparency >> "
          b"/Length %d >>\nstream\n%s\nendstream" % (W, H, len(cont), cont))
    return pagina(b"q /Fm Do Q", recursos=b"/XObject << /Fm 5 0 R >>", extra_obj={5: fm})


def trans_softmask():
    """Máscara suave de luminancia (SMask en el ExtGState): rojo enmascarado al 50 % sobre azul -> morado.
    La máscara es un grupo de transparencia gris 0.5 (luminancia 0.5)."""
    mcont = b"0.5 g 0 0 %d %d re f" % (W, H)
    mask = (b"<< /Type /XObject /Subtype /Form /BBox [0 0 %d %d] "
            b"/Group << /S /Transparency /CS /DeviceGray >> /Length %d >>\nstream\n%s\nendstream"
            % (W, H, len(mcont), mcont))
    c = (b"0 0 1 rg 0 0 %d %d re f "
         b"/GS gs 1 0 0 rg 0 0 %d %d re f" % (W, H, W, H))
    return pagina(c, recursos=b"/ExtGState << /GS << /SMask << /S /Luminosity /G 5 0 R >> >> >>",
                  extra_obj={5: mask})


def fuente_type3():
    """Fuente Type3: un glifo cuyo procedimiento rellena la celda entera; se dibuja a tamaño de página."""
    proc = b"1000 0 0 0 1000 1000 d1 0 0 1000 1000 re f"
    glifo = b"<< /Length %d >>\nstream\n%s\nendstream" % (len(proc), proc)
    fuente = (b"<< /Type /Font /Subtype /Type3 /FontBBox [0 0 1000 1000] /FontMatrix [0.001 0 0 0.001 0 0] "
              b"/CharProcs << /g1 6 0 R >> /Encoding << /Type /Encoding /Differences [65 /g1] >> "
              b"/FirstChar 65 /LastChar 65 /Widths [1000] >>")
    c = b"0.078 0.627 0.627 rg BT /F1 %d Tf 0 0 Td (A) Tj ET" % H
    return pagina(c, recursos=b"/Font << /F1 5 0 R >>", extra_obj={5: fuente, 6: glifo})


def color_lab():
    """Espacio /Lab (CIE): un gris neutro L*=60 (a*=b*=0). El sRGB correcto es ~(145,145,145); al no tener
    componentes cromáticas no hay ambigüedad de adaptación, así que todos los motores deben coincidir."""
    cs = b"[/Lab << /WhitePoint [0.9505 1.0 1.089] /Range [-128 127 -128 127] >>]"
    return pagina(b"/CS0 cs 60 0 0 sc 0 0 %d %d re f" % (W, H),
                  recursos=b"/ColorSpace << /CS0 5 0 R >>", extra_obj={5: cs})


def capa_oculta():
    """Contenido opcional (OCG): una capa marcada OFF rellena de azul encima del rojo base. El motor que
    honra el /OCProperties deja ver el rojo; el que ignora las capas pinta el azul."""
    cont = (b"0.863 0.157 0.157 rg 0 0 %d %d re f "          # rojo base (220,40,40)
            b"/OC /Capa BDC 0 0 1 rg 0 0 %d %d re f EMC" % (W, H, W, H))  # azul en la capa OFF
    o = {
        1: b"<< /Type /Catalog /Pages 2 0 R /OCProperties << /OCGs [6 0 R] /D << /OFF [6 0 R] >> >> >>",
        2: b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 %d %d] "
           b"/Resources << /Properties << /Capa 6 0 R >> >> /Contents 4 0 R >>" % (W, H),
        4: b"<< /Length %d >>\nstream\n%s\nendstream" % (len(cont), cont),
        6: b"<< /Type /OCG /Name (Capa oculta) >>",
    }
    return construir(o, 1)


# colores de la prueba G4: el fondo y la tinta de la máscara (el objetivo se calcula con el dibujo)
_G4_FONDO, _G4_TINTA = (20, 200, 240), (240, 20, 40)


def _g4_objetivo():
    """Color medio exacto del 50 % central de la prueba G4: fondo y tinta mezclados según la fracción de
    píxeles negros (que pintan) en el cuarto central del dibujo, el mismo que mide el arnés."""
    filas = dibujo_g4()
    n = len(filas)
    c = [f[n // 4:3 * n // 4] for f in filas[n // 4:3 * n // 4]]
    frac = sum(map(sum, c)) / (len(c) * len(c[0]))
    return tuple(round(a + frac * (b - a)) for a, b in zip(_G4_FONDO, _G4_TINTA))


def filtro_ccitt():
    """CCITTFaxDecode (G4 / T.6): una ImageMask de 512×512 con un dibujo de verdad (unos 30 % de píxeles
    negros, con los tres modos de T.6 y códigos de relleno) sobre la página pintada de otro color. Los negros
    (0 con /BlackIs1 false) pintan con el color actual, así que la página sale de la mezcla de los dos
    colores. Quien no decodifica deja el fondo; quien pinta la máscara entera, la tinta; quien la invierte,
    otra mezcla: ninguno cae dentro del umbral."""
    filas = dibujo_g4()
    lado = len(filas)
    datos = ccitt_g4(filas)
    img = (b"<< /Type /XObject /Subtype /Image /Width %d /Height %d /ImageMask true "
           b"/BitsPerComponent 1 /Filter /CCITTFaxDecode /DecodeParms << /K -1 /Columns %d /Rows %d >> "
           b"/Length %d >>\nstream\n%s\nendstream" % (lado, lado, lado, lado, len(datos), datos))
    t = _G4_TINTA
    c = relleno(*_G4_FONDO) + b" %.5g %.5g %.5g rg q %d 0 0 %d 0 0 cm /Im Do Q" % (
        t[0] / 255, t[1] / 255, t[2] / 255, W, H)
    return pagina(c, recursos=b"/XObject << /Im 5 0 R >>", extra_obj={5: img})


def filtro_dct():
    """DCTDecode: una imagen JPEG baseline de 8x8 gris liso (100), escalada a toda la página. El valor se
    recupera exacto (DC puro, AC cero). Prueba el decodificador JPEG."""
    jpg = jpeg_gris(100)
    img = (b"<< /Type /XObject /Subtype /Image /Width 8 /Height 8 /BitsPerComponent 8 "
           b"/ColorSpace /DeviceGray /Filter /DCTDecode /Length %d >>\nstream\n%s\nendstream"
           % (len(jpg), jpg))
    return pagina(b"q %d 0 0 %d 0 0 cm /Im Do Q" % (W, H),
                  recursos=b"/XObject << /Im 5 0 R >>", extra_obj={5: img})


def sombra_type1():
    """Sombreado tipo 1 (basado en función): la función tipo 4 ignora (x,y) y devuelve un color constante;
    el dominio cubre la página entera. Prueba el ShadingType 1, distinto del axial/radial."""
    prog = b"{ pop pop 0.784 0.471 0.235 }"       # (200,120,60)
    fn = b"<< /FunctionType 4 /Domain [0 %d 0 %d] /Range [0 1 0 1 0 1] /Length %d >>\nstream\n%s\nendstream" % (
        W, H, len(prog), prog)
    sh = (b"<< /ShadingType 1 /ColorSpace /DeviceRGB /Domain [0 %d 0 %d] /Matrix [1 0 0 1 0 0] "
          b"/Function 6 0 R >>" % (W, H))
    return pagina(b"q 0 0 %d %d re W n /Sh sh Q" % (W, H),
                  recursos=b"/Shading << /Sh 5 0 R >>", extra_obj={5: sh, 6: fn})


def sombra_type4():
    """Sombreado tipo 4 (malla Gouraud de triángulos libres): dos triángulos cubren la página, todos los
    vértices del mismo color -> color liso. Prueba el lector de mallas con datos binarios."""
    r, g, b = 120, 80, 200
    verts = [(0, 0), (W, 0), (W, H), (0, 0), (W, H), (0, H)]   # dos triángulos, todos flag 0
    datos = bytearray()
    for x, y in verts:
        ex = round(x / W * 65535)
        ey = round(y / H * 65535)
        datos += struct.pack(">BHHBBB", 0, ex, ey, r, g, b)    # flag, x, y, r, g, b
    sh = (b"<< /ShadingType 4 /ColorSpace /DeviceRGB /BitsPerCoordinate 16 /BitsPerComponent 8 "
          b"/BitsPerFlag 8 /Decode [0 %d 0 %d 0 1 0 1 0 1] /Length %d >>\nstream\n%s\nendstream"
          % (W, H, len(datos), bytes(datos)))
    return pagina(b"q /Sh sh Q", recursos=b"/Shading << /Sh 5 0 R >>", extra_obj={5: sh})


def _xy16(x, y):
    """Codifica un punto (x,y) de la página a 2 enteros de 16 bits big-endian (Decode [0 W 0 H ...])."""
    return struct.pack(">HH", round(x / W * 65535), round(y / H * 65535))


def sombra_type5():
    """Sombreado tipo 5 (malla Gouraud reticular): una retícula 2x2 cuyos cuatro vértices (las esquinas de
    la página) comparten color -> color liso. Como el tipo 4 pero sin banderas (/VerticesPerRow)."""
    r, g, b = 60, 160, 180
    filas = [[(0, 0), (W, 0)], [(0, H), (W, H)]]
    datos = bytearray()
    for fila in filas:
        for x, y in fila:
            datos += _xy16(x, y) + bytes([r, g, b])
    sh = (b"<< /ShadingType 5 /ColorSpace /DeviceRGB /BitsPerCoordinate 16 /BitsPerComponent 8 "
          b"/VerticesPerRow 2 /Decode [0 %d 0 %d 0 1 0 1 0 1] /Length %d >>\nstream\n%s\nendstream"
          % (W, H, len(datos), bytes(datos)))
    return pagina(b"q /Sh sh Q", recursos=b"/Shading << /Sh 5 0 R >>", extra_obj={5: sh})


def sombra_type6():
    """Sombreado tipo 6 (malla de parches de Coons): un único parche con los bordes rectos sobre la página y
    los cuatro colores de esquina iguales -> color liso. 12 puntos de control + 4 colores (bandera 0)."""
    r, g, b = 200, 90, 40
    w3, h3 = W / 3, H / 3
    # 12 puntos: D1(p1..p4) C2(p4..p7) D2(p7..p10) C1(p10..p12,p1); esquinas p1,p4,p7,p10
    pts = [(0, 0), (0, h3), (0, 2 * h3),        # p1..p3  (borde izquierdo, recto)
           (0, H), (w3, H), (2 * w3, H),        # p4..p6  (borde superior)
           (W, H), (W, 2 * h3), (W, h3),        # p7..p9  (borde derecho)
           (W, 0), (2 * w3, 0), (w3, 0)]        # p10..p12 (borde inferior)
    datos = bytearray([0])                       # bandera 0: parche nuevo
    for x, y in pts:
        datos += _xy16(x, y)
    for _ in range(4):                           # 4 colores de esquina, todos iguales
        datos += bytes([r, g, b])
    sh = (b"<< /ShadingType 6 /ColorSpace /DeviceRGB /BitsPerCoordinate 16 /BitsPerComponent 8 "
          b"/BitsPerFlag 8 /Decode [0 %d 0 %d 0 1 0 1 0 1] /Length %d >>\nstream\n%s\nendstream"
          % (W, H, len(datos), bytes(datos)))
    return pagina(b"q /Sh sh Q", recursos=b"/Shading << /Sh 5 0 R >>", extra_obj={5: sh})


def sombra_type7():
    """Sombreado tipo 7 (malla de parches tensor): como el tipo 6 pero con 16 puntos (4 internos); un parche
    con bordes rectos y los cuatro colores de esquina iguales -> color liso."""
    r, g, b = 150, 70, 170
    w3, h3 = W / 3, H / 3
    pts = [(0, 0), (0, h3), (0, 2 * h3),
           (0, H), (w3, H), (2 * w3, H),
           (W, H), (W, 2 * h3), (W, h3),
           (W, 0), (2 * w3, 0), (w3, 0),
           (w3, h3), (w3, 2 * h3), (2 * w3, 2 * h3), (2 * w3, h3)]   # 4 internos
    datos = bytearray([0])
    for x, y in pts:
        datos += _xy16(x, y)
    for _ in range(4):
        datos += bytes([r, g, b])
    sh = (b"<< /ShadingType 7 /ColorSpace /DeviceRGB /BitsPerCoordinate 16 /BitsPerComponent 8 "
          b"/BitsPerFlag 8 /Decode [0 %d 0 %d 0 1 0 1 0 1] /Length %d >>\nstream\n%s\nendstream"
          % (W, H, len(datos), bytes(datos)))
    return pagina(b"q /Sh sh Q", recursos=b"/Shading << /Sh 5 0 R >>", extra_obj={5: sh})


# --- constructor de fuente TrueType mínima (un glifo = caja que llena el em) -----------------------

def _sfnt(tablas):
    """Ensambla un fichero sfnt (TrueType) a partir de {tag(bytes4): datos}. Calcula checksums y el
    checksumAdjustment de 'head'."""
    def csum(d):
        d = d + b"\x00" * ((4 - len(d) % 4) % 4)
        return sum(struct.unpack(">%dI" % (len(d) // 4), d)) & 0xFFFFFFFF
    tags = sorted(tablas)
    n = len(tags)
    pot = 1 << (n.bit_length() - 1)
    cab = struct.pack(">IHHHH", 0x00010000, n, pot * 16, pot.bit_length() - 1, n * 16 - pot * 16)
    off = 12 + n * 16
    info = {}
    for t in tags:
        d = tablas[t]
        info[t] = (off, len(d), d)
        off += len(d) + ((4 - len(d) % 4) % 4)
    direc = b"".join(t + struct.pack(">III", csum(tablas[t]), info[t][0], info[t][1]) for t in tags)
    cuerpo = b"".join(tablas[t] + b"\x00" * ((4 - len(tablas[t]) % 4) % 4) for t in tags)
    todo = bytearray(cab + direc + cuerpo)
    ajuste = (0xB1B0AFBA - csum(bytes(todo))) & 0xFFFFFFFF
    ho = info[b"head"][0]
    todo[ho + 8:ho + 12] = struct.pack(">I", ajuste)      # head.checksumAdjustment
    return bytes(todo)


def fuente_ttf_caja():
    """Una fuente TrueType válida con 2 glifos: .notdef vacío y un glifo 1 que es una caja que desborda el
    em (rellena toda la celda). cmap (3,1) mapea 'A' (U+0041) -> glifo 1. unitsPerEm 1000."""
    # glifo 1: un contorno de 4 puntos (caja de -200,-300 a 1200,1200), todos on-curve
    xs, ys = [-200, 1200, 1200, -200], [-300, -300, 1200, 1200]
    dxs = [xs[0]] + [xs[i] - xs[i - 1] for i in range(1, 4)]
    dys = [ys[0]] + [ys[i] - ys[i - 1] for i in range(1, 4)]
    glifo = struct.pack(">hhhhh", 1, -200, -300, 1200, 1200)   # numContours, xMin,yMin,xMax,yMax
    glifo += struct.pack(">H", 3)                               # endPtsOfContours[0]=3
    glifo += struct.pack(">H", 0)                               # instructionLength
    glifo += bytes([0x01, 0x01, 0x01, 0x01])                    # flags: todos on-curve
    glifo += b"".join(struct.pack(">h", d) for d in dxs)        # xCoordinates (deltas)
    glifo += b"".join(struct.pack(">h", d) for d in dys)        # yCoordinates (deltas)
    L = len(glifo)
    head = struct.pack(">IIIIHHqqhhhhHHhhh", 0x00010000, 0x00010000, 0, 0x5F0F3CF5, 0x000B, 1000,
                       0, 0, -200, -300, 1200, 1200, 0, 8, 2, 1, 0)
    maxp = struct.pack(">I14H", 0x00010000, 2, 4, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0)
    hhea = struct.pack(">IhhhHhhhhhhhhhhhH", 0x00010000, 1200, -300, 0, 1000, -200, 0, 1200,
                       1, 0, 0, 0, 0, 0, 0, 0, 2)              # numberOfHMetrics=2
    hmtx = struct.pack(">HhHh", 1000, 0, 1000, -200)           # (adv,lsb) para glifo 0 y 1
    loca = struct.pack(">3I", 0, 0, L)                          # glifo0 vacío; glifo1 en [0,L)
    glyf = glifo
    # cmap: una subtabla formato 4 en (3,1); 'A'(65)->glifo 1
    sub = struct.pack(">HHHHHHH", 4, 32, 0, 4, 4, 1, 0)        # formato,length,lang,segX2,search,entry,shift
    sub += struct.pack(">HH", 65, 0xFFFF)                       # endCode
    sub += struct.pack(">H", 0)                                # reservedPad
    sub += struct.pack(">HH", 65, 0xFFFF)                       # startCode
    sub += struct.pack(">hh", 1 - 65, 1)                        # idDelta: 65->1, 0xFFFF->0
    sub += struct.pack(">HH", 0, 0)                            # idRangeOffset
    cmap = struct.pack(">HH", 0, 1) + struct.pack(">HHI", 3, 1, 12) + sub
    name = struct.pack(">HHH", 0, 0, 6)                         # tabla name vacía (0 registros)
    post = struct.pack(">IIhhIIIII", 0x00030000, 0, 0, 0, 0, 0, 0, 0, 0)
    return _sfnt({b"cmap": cmap, b"glyf": glyf, b"head": head, b"hhea": hhea, b"hmtx": hmtx,
                  b"loca": loca, b"maxp": maxp, b"name": name, b"post": post})


def fuente_truetype():
    """Fuente simple /TrueType con FontFile2 embebido (glifo-caja). Dibuja 'A' a tamaño de página -> relleno.
    No simbólica, /WinAnsiEncoding: 'A' -> U+0041 -> cmap (3,1) -> glifo 1."""
    ttf = fuente_ttf_caja()
    ff = b"<< /Length %d /Length1 %d >>\nstream\n%s\nendstream" % (len(ttf), len(ttf), ttf)
    fd = (b"<< /Type /FontDescriptor /FontName /Caja /Flags 32 /FontBBox [-200 -300 1200 1200] "
          b"/ItalicAngle 0 /Ascent 1200 /Descent -300 /CapHeight 1000 /StemV 80 /FontFile2 7 0 R >>")
    fuente = (b"<< /Type /Font /Subtype /TrueType /BaseFont /Caja /FirstChar 65 /LastChar 65 "
              b"/Widths [1000] /FontDescriptor 6 0 R /Encoding /WinAnsiEncoding >>")
    c = b"0.902 0.471 0.078 rg BT /F1 %d Tf 0 0 Td (A) Tj ET" % H   # (230,120,20)
    return pagina(c, recursos=b"/Font << /F1 5 0 R >>", extra_obj={5: fuente, 6: fd, 7: ff})


def fuente_type0():
    """Fuente compuesta /Type0 con descendiente CIDFontType2 (FontFile2 TrueType, glifo-caja), /Identity-H y
    /CIDToGIDMap /Identity. El contenido usa el código de 2 bytes <0001> = CID = GID 1."""
    ttf = fuente_ttf_caja()
    ff = b"<< /Length %d /Length1 %d >>\nstream\n%s\nendstream" % (len(ttf), len(ttf), ttf)
    fd = (b"<< /Type /FontDescriptor /FontName /Caja /Flags 32 /FontBBox [-200 -300 1200 1200] "
          b"/ItalicAngle 0 /Ascent 1200 /Descent -300 /CapHeight 1000 /StemV 80 /FontFile2 8 0 R >>")
    cid = (b"<< /Type /Font /Subtype /CIDFontType2 /BaseFont /Caja "
           b"/CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> "
           b"/FontDescriptor 7 0 R /CIDToGIDMap /Identity /DW 1000 >>")
    t0 = (b"<< /Type /Font /Subtype /Type0 /BaseFont /Caja /Encoding /Identity-H "
          b"/DescendantFonts [6 0 R] >>")
    c = b"0.471 0.078 0.627 rg BT /F1 %d Tf 0 0 Td <0001> Tj ET" % H   # (120,20,160)
    return pagina(c, recursos=b"/Font << /F1 5 0 R >>", extra_obj={5: t0, 6: cid, 7: fd, 8: ff})


# --- constructores de fuente CFF (Type1C) y Type1 (un glifo = caja que llena el em) ---------------

def _cff_num(v):
    """Operando entero de un DICT CFF."""
    if -107 <= v <= 107:
        return bytes([v + 139])
    if 108 <= v <= 1131:
        v -= 108
        return bytes([247 + (v >> 8), v & 0xFF])
    if -1131 <= v <= -108:
        v = -v - 108
        return bytes([251 + (v >> 8), v & 0xFF])
    if -32768 <= v <= 32767:
        return bytes([28]) + struct.pack(">h", v)
    return bytes([29]) + struct.pack(">i", v)


def _cff_off(v):
    """Offset de un DICT CFF, siempre en 5 bytes (para que el Top DICT no cambie de tamaño al rellenarlo)."""
    return bytes([29]) + struct.pack(">i", v)


def _cff_index(items):
    """INDEX de CFF: count, offSize, offsets[count+1], datos."""
    if not items:
        return struct.pack(">H", 0)
    offs = [1]
    for it in items:
        offs.append(offs[-1] + len(it))
    osz = 1 if offs[-1] < 256 else 2 if offs[-1] < 65536 else 3 if offs[-1] < 2 ** 24 else 4
    out = struct.pack(">H", len(items)) + bytes([osz])
    for o in offs:
        out += o.to_bytes(osz, "big")
    return out + b"".join(items)


def _cs2_caja():
    """Charstring Type2 de la caja (-200,-300)-(1200,1200). Anchura por defecto (defaultWidthX)."""
    def n(v):
        if -107 <= v <= 107:
            return bytes([v + 139])
        if 108 <= v <= 1131:
            v -= 108
            return bytes([247 + (v >> 8), v & 0xFF])
        if -1131 <= v <= -108:
            v = -v - 108
            return bytes([251 + (v >> 8), v & 0xFF])
        return bytes([28]) + struct.pack(">h", v)
    return (n(-200) + n(-300) + bytes([21])      # rmoveto -200 -300
            + n(1400) + bytes([6])               # hlineto 1400
            + n(1500) + bytes([7])               # vlineto 1500
            + n(-1400) + bytes([6])              # hlineto -1400 (endchar cierra el 4º lado)
            + bytes([14]))                       # endchar


def fuente_cff_caja():
    """Un programa CFF (Type1C) con 2 glifos: .notdef vacío y 'box' (la caja). charset formato 0 (GID1->SID
    391 = 'box'). Offsets del Top DICT en 5 bytes fijos para no recalcular tamaños."""
    header = bytes([1, 0, 4, 1])
    nameidx = _cff_index([b"Caja"])
    stridx = _cff_index([b"box"])                 # SID 391
    gsubr = _cff_index([])
    charstrings = _cff_index([bytes([14]), _cs2_caja()])   # .notdef = endchar
    charset = bytes([0]) + struct.pack(">H", 391)          # formato 0: SID de GID1
    private = _cff_num(1000) + bytes([20]) + _cff_num(0) + bytes([21])   # defaultWidthX, nominalWidthX

    def topdict(cs_off, charset_off, priv_off, priv_size):
        return (_cff_num(-200) + _cff_num(-300) + _cff_num(1200) + _cff_num(1200) + bytes([5])   # FontBBox
                + _cff_off(charset_off) + bytes([15])          # charset
                + _cff_off(cs_off) + bytes([17])               # CharStrings
                + _cff_off(priv_size) + _cff_off(priv_off) + bytes([18]))   # Private [size offset]

    topidx = _cff_index([topdict(0, 0, 0, 0)])    # longitud fija (offsets de 5 bytes)
    base = len(header) + len(nameidx) + len(topidx) + len(stridx) + len(gsubr)
    cs_off = base
    charset_off = cs_off + len(charstrings)
    priv_off = charset_off + len(charset)
    topidx = _cff_index([topdict(cs_off, charset_off, priv_off, len(private))])
    return header + nameidx + topidx + stridx + gsubr + charstrings + charset + private


def fuente_cff():
    """Fuente simple /Type1 con un programa CFF embebido (FontFile3 /Subtype /Type1C). /Encoding con
    /Differences mapea el código 65 al glifo 'box' del charset del CFF."""
    cff = fuente_cff_caja()
    ff = b"<< /Subtype /Type1C /Length %d >>\nstream\n%s\nendstream" % (len(cff), cff)
    fd = (b"<< /Type /FontDescriptor /FontName /Caja /Flags 32 /FontBBox [-200 -300 1200 1200] "
          b"/ItalicAngle 0 /Ascent 1200 /Descent -300 /CapHeight 1000 /StemV 80 /FontFile3 7 0 R >>")
    fuente = (b"<< /Type /Font /Subtype /Type1 /BaseFont /Caja /FirstChar 65 /LastChar 65 /Widths [1000] "
              b"/FontDescriptor 6 0 R /Encoding << /Type /Encoding /Differences [65 /box] >> >>")
    c = b"0.157 0.471 0.784 rg BT /F1 %d Tf 0 0 Td (A) Tj ET" % H   # (40,120,200)
    return pagina(c, recursos=b"/Font << /F1 5 0 R >>", extra_obj={5: fuente, 6: fd, 7: ff})


def _t1num(v):
    """Operando de un charstring Type1."""
    if -107 <= v <= 107:
        return bytes([v + 139])
    if 108 <= v <= 1131:
        v -= 108
        return bytes([247 + (v >> 8), v & 0xFF])
    if -1131 <= v <= -108:
        v = -v - 108
        return bytes([251 + (v >> 8), v & 0xFF])
    return bytes([255]) + struct.pack(">i", v)


def _t1_cifra(data, r=4330):
    """Cifrado de charstring/eexec de Type1 (R inicial 4330 para charstrings, 55665 para eexec)."""
    out = bytearray()
    c1, c2 = 52845, 22719
    for b in data:
        c = b ^ (r >> 8)
        out.append(c & 0xFF)
        r = ((c & 0xFF) + r) * c1 + c2 & 0xFFFF
    return bytes(out)


def fuente_type1_caja():
    """Un programa de fuente Type1 (FontFile) con .notdef y 'box'. Devuelve (datos, len1, len2, len3)."""
    salt = b"\x00\x00\x00\x00"
    cs_box = _t1_cifra(salt + _t1num(-200) + _t1num(1000) + bytes([13])      # hsbw sbx=-200 wx=1000
                       + _t1num(0) + _t1num(-300) + bytes([21])              # rmoveto
                       + _t1num(1400) + _t1num(0) + bytes([5])              # rlineto
                       + _t1num(0) + _t1num(1500) + bytes([5])             # rlineto
                       + _t1num(-1400) + _t1num(0) + bytes([5])            # rlineto
                       + bytes([9]) + bytes([14]))                          # closepath endchar
    cs_nd = _t1_cifra(salt + _t1num(0) + _t1num(1000) + bytes([13]) + bytes([14]))   # hsbw endchar
    cuerpo = (b"dup /Private 15 dict dup begin\n"
              b"/RD {string currentfile exch readstring pop} executeonly def\n"
              b"/ND {noaccess def} executeonly def\n"
              b"/NP {noaccess put} executeonly def\n"
              b"/BlueValues [] def\n/MinFeature {16 16} def\n/password 5839 def\n/lenIV 4 def\n"
              b"/Subrs 0 array def\n"
              b"2 index /CharStrings 2 dict dup begin\n"
              b"/.notdef " + str(len(cs_nd)).encode() + b" RD " + cs_nd + b" ND\n"
              b"/box " + str(len(cs_box)).encode() + b" RD " + cs_box + b" ND\n"
              b"end end\nreadonly put\nput\n"
              b"dup /FontName get exch definefont pop\nmark currentfile closefile\n")
    eexec = _t1_cifra(b"\x80\x00\x00\x00" + cuerpo, r=55665)
    claro = (b"%!PS-AdobeFont-1.0: Caja 001.000\n"
             b"11 dict dup begin\n"
             b"/FontInfo 3 dict dup begin /FullName (Caja) def /FamilyName (Caja) def /ItalicAngle 0 def end def\n"
             b"/FontName /Caja def\n/PaintType 0 def\n/FontType 1 def\n"
             b"/FontMatrix [0.001 0 0 0.001 0 0] readonly def\n"
             b"/FontBBox {-200 -300 1200 1200} readonly def\n"
             b"/Encoding 256 array\n0 1 255 {1 index exch /.notdef put} for\n"
             b"dup 65 /box put\nreadonly def\ncurrentfile eexec\n")
    cola = b"\n" + b"0" * 512 + b"\ncleartomark\n"
    return claro + eexec + cola, len(claro), len(eexec), len(cola)


def fuente_type1():
    """Fuente simple /Type1 con un programa Type1 embebido (FontFile, con /Length1 /Length2 /Length3).
    /Encoding con /Differences mapea el código 65 al glifo 'box'."""
    prog, l1, l2, l3 = fuente_type1_caja()
    ff = (b"<< /Length %d /Length1 %d /Length2 %d /Length3 %d >>\nstream\n%s\nendstream"
          % (len(prog), l1, l2, l3, prog))
    fd = (b"<< /Type /FontDescriptor /FontName /Caja /Flags 32 /FontBBox [-200 -300 1200 1200] "
          b"/ItalicAngle 0 /Ascent 1200 /Descent -300 /CapHeight 1000 /StemV 80 /FontFile 7 0 R >>")
    fuente = (b"<< /Type /Font /Subtype /Type1 /BaseFont /Caja /FirstChar 65 /LastChar 65 /Widths [1000] "
              b"/FontDescriptor 6 0 R /Encoding << /Type /Encoding /Differences [65 /box] >> >>")
    c = b"0.627 0.471 0.078 rg BT /F1 %d Tf 0 0 Td (A) Tj ET" % H   # (160,120,20)
    return pagina(c, recursos=b"/Font << /F1 5 0 R >>", extra_obj={5: fuente, 6: fd, 7: ff})


# nombre -> (categoría, descripción, color objetivo (r,g,b), función)
PRUEBAS = {
    "base_devicergb":    ("base",     "Relleno DeviceRGB liso (prueba de cordura del arnés).", (128, 128, 128), base_devicergb),
    "filtro_asciihex":   ("filtro",   "Contenido comprimido con ASCIIHexDecode.", (220, 40, 40), filtro_asciihex),
    "filtro_ascii85":    ("filtro",   "Contenido comprimido con ASCII85Decode.", (40, 180, 70), filtro_ascii85),
    "filtro_rle":        ("filtro",   "Contenido comprimido con RunLengthDecode.", (50, 90, 220), filtro_rle),
    "filtro_lzw":        ("filtro",   "Contenido comprimido con LZWDecode.", (150, 60, 200), filtro_lzw),
    "filtro_flate_pred": ("filtro",   "Imagen Flate con predictor PNG (Predictor 12).", (210, 120, 30), filtro_flate_predictor),
    "filtro_ccitt":      ("filtro",   "ImageMask CCITTFaxDecode (G4 / T.6) con un dibujo sobre otro color.", _g4_objetivo(), filtro_ccitt),
    "filtro_dct":        ("filtro",   "Imagen DCTDecode (JPEG baseline, gris).", (100, 100, 100), filtro_dct),
    "color_separation":  ("color",    "Espacio /Separation con alternativa DeviceRGB.", (230, 120, 20), color_separation),
    "color_devicen":     ("color",    "Espacio /DeviceN (2 componentes) con alternativa DeviceRGB.", (20, 160, 160), color_devicen),
    "color_indexed":     ("color",    "Espacio /Indexed sobre DeviceRGB (paleta).", (200, 200, 40), color_indexed),
    "color_lab":         ("color",    "Espacio /Lab (CIE), gris neutro L*=60.", (145, 145, 145), color_lab),
    "sombra_axial":      ("sombreado","Sombreado tipo 2 (axial).", (180, 70, 120), sombra_axial),
    "sombra_radial":     ("sombreado","Sombreado tipo 3 (radial).", (90, 140, 40), sombra_radial),
    "patron_sombreado":  ("sombreado","Patrón de sombreado (PatternType 2).", (120, 200, 90), patron_sombreado),
    "sombra_type1":      ("sombreado","Sombreado tipo 1 (basado en función).", (200, 120, 60), sombra_type1),
    "sombra_type4":      ("sombreado","Sombreado tipo 4 (malla Gouraud de triángulos).", (120, 80, 200), sombra_type4),
    "sombra_type5":      ("sombreado","Sombreado tipo 5 (malla Gouraud reticular).", (60, 160, 180), sombra_type5),
    "sombra_type6":      ("sombreado","Sombreado tipo 6 (malla de parches de Coons).", (200, 90, 40), sombra_type6),
    "sombra_type7":      ("sombreado","Sombreado tipo 7 (malla de parches tensor).", (150, 70, 170), sombra_type7),
    "trans_alpha":       ("transparencia","Alfa constante (ca del ExtGState).", (128, 0, 128), trans_alpha),
    "trans_multiply":    ("transparencia","Modo de fusión Multiply.", (100, 200, 78), trans_multiply),
    "trans_grupo":       ("transparencia","Grupo de transparencia (/Group).", (40, 180, 70), trans_grupo),
    "trans_softmask":    ("transparencia","Máscara suave de luminancia (SMask).", (128, 0, 128), trans_softmask),
    "fuente_type3":      ("fuente",    "Fuente Type3 (glifo con procedimiento propio).", (20, 160, 160), fuente_type3),
    "fuente_truetype":   ("fuente",    "Fuente simple /TrueType embebida (FontFile2).", (230, 120, 20), fuente_truetype),
    "fuente_type0":      ("fuente",    "Fuente /Type0 CIDFontType2 embebida (Identity-H).", (120, 20, 160), fuente_type0),
    "fuente_cff":        ("fuente",    "Fuente CFF/Type1C embebida (FontFile3).", (40, 120, 200), fuente_cff),
    "fuente_type1":      ("fuente",    "Fuente Type1 embebida (FontFile, eexec).", (160, 120, 20), fuente_type1),
    "capa_oculta":       ("capas",     "Contenido opcional (OCG) con una capa marcada OFF.", (220, 40, 40), capa_oculta),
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
