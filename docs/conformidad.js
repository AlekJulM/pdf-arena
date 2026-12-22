// Generado por medir/conformidad.py web: no editar a mano.
window.ARENA_CONFORMIDAD = {
 "generado": "2026-12-22",
 "maquina": "Apple M1 Pro, 32 GB",
 "repo": "https://github.com/devruso-php-caca/pdf-arena",
 "limite": 30,
 "umbral": 16.0,
 "pruebas": [
  {
   "id": "base_devicergb",
   "categoria": "base",
   "desc": "Relleno DeviceRGB liso (prueba de cordura del arnés).",
   "objetivo": [
    175,
    199,
    225
   ]
  },
  {
   "id": "union_inglete",
   "categoria": "base",
   "desc": "Trazo grueso con unión en inglete (0 j): solo la punta del inglete tapa el centro.",
   "objetivo": [
    104,
    223,
    73
   ]
  },
  {
   "id": "filtro_asciihex",
   "categoria": "filtro",
   "desc": "Contenido comprimido con ASCIIHexDecode.",
   "objetivo": [
    179,
    225,
    222
   ]
  },
  {
   "id": "filtro_ascii85",
   "categoria": "filtro",
   "desc": "Contenido comprimido con ASCII85Decode.",
   "objetivo": [
    162,
    233,
    92
   ]
  },
  {
   "id": "filtro_rle",
   "categoria": "filtro",
   "desc": "Contenido comprimido con RunLengthDecode.",
   "objetivo": [
    31,
    107,
    213
   ]
  },
  {
   "id": "filtro_lzw",
   "categoria": "filtro",
   "desc": "Contenido comprimido con LZWDecode.",
   "objetivo": [
    233,
    186,
    57
   ]
  },
  {
   "id": "filtro_flate_pred",
   "categoria": "filtro",
   "desc": "Imagen Flate con predictor PNG (Predictor 12).",
   "objetivo": [
    38,
    54,
    89
   ]
  },
  {
   "id": "filtro_ccitt",
   "categoria": "filtro",
   "desc": "ImageMask CCITTFaxDecode (G4 / T.6) con un dibujo sobre otro color.",
   "objetivo": [
    47,
    81,
    227
   ]
  },
  {
   "id": "filtro_dct",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode (JPEG baseline, gris).",
   "objetivo": [
    200,
    200,
    200
   ]
  },
  {
   "id": "ccitt_g3",
   "categoria": "filtro",
   "desc": "ImageMask CCITTFaxDecode G3 1-D (/K 0, T.4) con un dibujo sobre otro color.",
   "objetivo": [
    46,
    77,
    227
   ]
  },
  {
   "id": "jpeg_progresivo",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode progresiva (SOF2, gris, DC con aproximación sucesiva).",
   "objetivo": [
    68,
    68,
    68
   ]
  },
  {
   "id": "jpeg_color",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode en color (YCbCr 4:2:0, con coeficientes AC y marcadores de reinicio).",
   "objetivo": [
    183,
    148,
    190
   ]
  },
  {
   "id": "jpeg_cmyk",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode CMYK de Adobe (YCCK), invertida con /Decode y sin invertir.",
   "objetivo": [
    175,
    175,
    175
   ]
  },
  {
   "id": "color_separation",
   "categoria": "color",
   "desc": "Espacio /Separation con alternativa DeviceRGB.",
   "objetivo": [
    58,
    77,
    71
   ]
  },
  {
   "id": "color_devicen",
   "categoria": "color",
   "desc": "Espacio /DeviceN (2 componentes) con alternativa DeviceRGB.",
   "objetivo": [
    198,
    72,
    37
   ]
  },
  {
   "id": "color_indexed",
   "categoria": "color",
   "desc": "Espacio /Indexed sobre DeviceRGB (paleta).",
   "objetivo": [
    221,
    136,
    52
   ]
  },
  {
   "id": "color_lab",
   "categoria": "color",
   "desc": "Espacio /Lab (CIE), gris neutro (a*=b*=0).",
   "objetivo": [
    193,
    193,
    193
   ]
  },
  {
   "id": "sombra_axial",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 2 (axial).",
   "objetivo": [
    90,
    27,
    36
   ]
  },
  {
   "id": "sombra_radial",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 3 (radial).",
   "objetivo": [
    235,
    120,
    222
   ]
  },
  {
   "id": "patron_sombreado",
   "categoria": "sombreado",
   "desc": "Patrón de sombreado (PatternType 2).",
   "objetivo": [
    52,
    141,
    58
   ]
  },
  {
   "id": "fondo_patron",
   "categoria": "sombreado",
   "desc": "/Background de un sombreado axial sin /Extend usado como patrón.",
   "objetivo": [
    158,
    140,
    223
   ]
  },
  {
   "id": "sombra_type1",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 1 (basado en función).",
   "objetivo": [
    41,
    231,
    105
   ]
  },
  {
   "id": "sombra_type4",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 4 (malla Gouraud de triángulos).",
   "objetivo": [
    239,
    160,
    214
   ]
  },
  {
   "id": "sombra_type5",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 5 (malla Gouraud reticular).",
   "objetivo": [
    54,
    161,
    59
   ]
  },
  {
   "id": "sombra_type6",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 6 (malla de parches de Coons).",
   "objetivo": [
    107,
    31,
    27
   ]
  },
  {
   "id": "sombra_type7",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 7 (malla de parches tensor).",
   "objetivo": [
    102,
    237,
    216
   ]
  },
  {
   "id": "trans_alpha",
   "categoria": "transparencia",
   "desc": "Alfa constante (ca del ExtGState).",
   "objetivo": [
    134,
    193,
    29
   ]
  },
  {
   "id": "trans_multiply",
   "categoria": "transparencia",
   "desc": "Modo de fusión Multiply.",
   "objetivo": [
    42,
    47,
    118
   ]
  },
  {
   "id": "trans_grupo",
   "categoria": "transparencia",
   "desc": "Grupo de transparencia (/Group).",
   "objetivo": [
    187,
    58,
    78
   ]
  },
  {
   "id": "trans_softmask",
   "categoria": "transparencia",
   "desc": "Máscara suave de luminancia (SMask).",
   "objetivo": [
    106,
    57,
    219
   ]
  },
  {
   "id": "imagen_smask",
   "categoria": "transparencia",
   "desc": "Imagen con máscara suave propia (/SMask de imagen).",
   "objetivo": [
    29,
    134,
    176
   ]
  },
  {
   "id": "imagen_mask_color",
   "categoria": "transparencia",
   "desc": "Imagen con máscara por clave de color (/Mask [min max ...]).",
   "objetivo": [
    200,
    190,
    162
   ]
  },
  {
   "id": "grupo_knockout",
   "categoria": "transparencia",
   "desc": "Grupo de transparencia aislado con knockout (/K true).",
   "objetivo": [
    40,
    151,
    192
   ]
  },
  {
   "id": "grupo_no_aislado",
   "categoria": "transparencia",
   "desc": "Grupo no aislado con Multiply dentro (se funde con lo de debajo).",
   "objetivo": [
    22,
    111,
    87
   ]
  },
  {
   "id": "smask_bc",
   "categoria": "transparencia",
   "desc": "Máscara suave de luminancia con fondo /BC blanco.",
   "objetivo": [
    198,
    64,
    126
   ]
  },
  {
   "id": "smask_tr",
   "categoria": "transparencia",
   "desc": "Máscara suave con función de transferencia /TR (invierte).",
   "objetivo": [
    189,
    205,
    193
   ]
  },
  {
   "id": "fuente_type3",
   "categoria": "fuente",
   "desc": "Fuente Type3 (glifo con procedimiento propio).",
   "objetivo": [
    180,
    182,
    178
   ]
  },
  {
   "id": "fuente_truetype",
   "categoria": "fuente",
   "desc": "Fuente simple /TrueType embebida (FontFile2).",
   "objetivo": [
    160,
    210,
    159
   ]
  },
  {
   "id": "fuente_type0",
   "categoria": "fuente",
   "desc": "Fuente /Type0 CIDFontType2 embebida (Identity-H).",
   "objetivo": [
    168,
    176,
    51
   ]
  },
  {
   "id": "fuente_cff",
   "categoria": "fuente",
   "desc": "Fuente CFF/Type1C embebida (FontFile3).",
   "objetivo": [
    234,
    36,
    194
   ]
  },
  {
   "id": "fuente_type1",
   "categoria": "fuente",
   "desc": "Fuente Type1 embebida (FontFile, eexec).",
   "objetivo": [
    16,
    65,
    216
   ]
  },
  {
   "id": "fuente_estandar",
   "categoria": "fuente",
   "desc": "Fuente estándar sin incrustar (Helvetica-Bold): métricas y glifos propios.",
   "objetivo": [
    192,
    40,
    54
   ]
  },
  {
   "id": "type0_cmap",
   "categoria": "fuente",
   "desc": "Fuente /Type0 con un CMap embebido (espacio de códigos mixto).",
   "objetivo": [
    138,
    237,
    95
   ]
  },
  {
   "id": "identity_v",
   "categoria": "fuente",
   "desc": "Fuente /Type0 en escritura vertical (Identity-V, DW2 por defecto).",
   "objetivo": [
    135,
    211,
    23
   ]
  },
  {
   "id": "texto_recorte",
   "categoria": "fuente",
   "desc": "Texto en modo de recorte (7 Tr) con una fuente embebida.",
   "objetivo": [
    168,
    208,
    172
   ]
  },
  {
   "id": "capa_oculta",
   "categoria": "capas",
   "desc": "Contenido opcional (OCG) con una capa marcada OFF.",
   "objetivo": [
    136,
    223,
    31
   ]
  },
  {
   "id": "ocmd",
   "categoria": "capas",
   "desc": "Contenido opcional con diccionarios de pertenencia (OCMD, /AnyOn y /AllOn).",
   "objetivo": [
    22,
    176,
    183
   ]
  },
  {
   "id": "imagen_inline",
   "categoria": "estructura",
   "desc": "Imagen en línea BI/ID/EI.",
   "objetivo": [
    196,
    150,
    229
   ]
  },
  {
   "id": "form_xobject",
   "categoria": "estructura",
   "desc": "Form XObject invocado con Do.",
   "objetivo": [
    66,
    193,
    211
   ]
  },
  {
   "id": "anotacion_ap",
   "categoria": "estructura",
   "desc": "Anotación /Ink con apariencia (/AP), escalada a su /Rect, y otra oculta (/F 2).",
   "objetivo": [
    153,
    223,
    240
   ]
  },
  {
   "id": "texto_patron",
   "categoria": "fuente",
   "desc": "Texto (TrueType embebida) rellenado con un patrón de teselado.",
   "objetivo": [
    211,
    115,
    182
   ]
  },
  {
   "id": "patron_teselado",
   "categoria": "estructura",
   "desc": "Patrón de teselado (PatternType 1).",
   "objetivo": [
    49,
    238,
    144
   ]
  },
  {
   "id": "cropbox",
   "categoria": "estructura",
   "desc": "Página con /CropBox menor que la /MediaBox y descentrada.",
   "objetivo": [
    44,
    168,
    89
   ]
  },
  {
   "id": "bx_ex",
   "categoria": "estructura",
   "desc": "Operadores desconocidos dentro de BX/EX (se ignoran).",
   "objetivo": [
    72,
    160,
    44
   ]
  },
  {
   "id": "cifrado_rc4",
   "categoria": "estructura",
   "desc": "PDF cifrado con RC4 de 128 bits (/V 2 /R 3, contraseña de usuario vacía).",
   "objetivo": [
    26,
    96,
    235
   ]
  },
  {
   "id": "cifrado_aes",
   "categoria": "estructura",
   "desc": "PDF cifrado con AES-128 (/V 4 /R 4, /AESV2, contraseña de usuario vacía).",
   "objetivo": [
    28,
    18,
    229
   ]
  }
 ],
 "lectores": [
  {
   "id": "pdfium",
   "nombre": "PDFium 8206",
   "nota": "Chrome, Edge",
   "autor": null,
   "emoji": null
  },
  {
   "id": "mupdf",
   "nombre": "MuPDF 1.28.7",
   "nota": "zathura",
   "autor": null,
   "emoji": null
  },
  {
   "id": "asscii",
   "nombre": "ASSCII 0.9 / MuPDF 1.28.7",
   "nota": "MuPDF con dispositivo ASCII ANSI 256, hasta 80 × 40",
   "autor": "@LarryWalters_",
   "emoji": null
  },
  {
   "id": "sumatrapdf",
   "nombre": "SumatraPDF 3.6.1",
   "nota": "su motor, compilado en macOS",
   "autor": null,
   "emoji": null
  },
  {
   "id": "pdfjs",
   "nombre": "pdf.js 6.5.438",
   "nota": "Firefox; medido en Node",
   "autor": null,
   "emoji": null
  },
  {
   "id": "pdfkit",
   "nombre": "PDFKit macOS 26.6.2",
   "nota": "Vista Previa, Safari",
   "autor": null,
   "emoji": null
  },
  {
   "id": "poppler",
   "nombre": "Poppler 24.04.0",
   "nota": "Evince, Okular",
   "autor": null,
   "emoji": null
  },
  {
   "id": "ghostscript",
   "nombre": "Ghostscript 10.08.1",
   "nota": "",
   "autor": null,
   "emoji": null
  },
  {
   "id": "xpdf",
   "nombre": "Xpdf 4.06",
   "nota": "un proceso nuevo por paso",
   "autor": null,
   "emoji": null
  },
  {
   "id": "puntillista",
   "nombre": "El Puntillista 4 + MuPDF 1.28.7",
   "nota": "hecho a medida para la arena",
   "autor": "felipebasurto",
   "emoji": null
  },
  {
   "id": "laminapdf",
   "nombre": "LaminaPDF 0.5.0",
   "nota": "",
   "autor": "NachE",
   "emoji": null
  },
  {
   "id": "kret-pdf-engine",
   "nombre": "kret-pdf-engine 0.1.0 (arena-5f0974a)",
   "nota": "",
   "autor": "no0bie",
   "emoji": null
  },
  {
   "id": "boquitapdf",
   "nombre": "BoquitaPDF 3.0.0",
   "nota": "",
   "autor": "AlekJulM",
   "emoji": null
  },
  {
   "id": "kriptapdf",
   "nombre": "KriptaPDF 1.0.0",
   "nota": "derivado de kret-pdf-engine",
   "autor": "Kripta-Studios",
   "emoji": null
  },
  {
   "id": "quijote",
   "nombre": "Quijote 2 + MuPDF 1.28.7",
   "nota": "MuPDF más motores propios contra los molinos de viento",
   "autor": "DVerdeV",
   "emoji": null
  },
  {
   "id": "sioyek",
   "nombre": "Sioyek 2.0.0",
   "nota": "su motor, MuPDF 1.20.0, con sus pasos",
   "autor": null,
   "emoji": null
  },
  {
   "id": "churro",
   "nombre": "Churro 1 (PHP 8.6.0)",
   "nota": "PHP puro: ni una extensión de dibujo, solo zlib",
   "autor": "williamgds",
   "emoji": null
  },
  {
   "id": "anacleto",
   "nombre": "Anacleto 0.3.0",
   "nota": "motor propio, desde cero",
   "autor": "vgb95",
   "emoji": null
  },
  {
   "id": "pdfinitivo",
   "nombre": "PDFinitivo 0.1.5",
   "nota": "motor propio en Rust",
   "autor": "WinixRunFun",
   "emoji": null
  },
  {
   "id": "darkline",
   "nombre": "Darkline 68cc830",
   "nota": "su motor, hayro, en Rust",
   "autor": null,
   "emoji": null
  },
  {
   "id": "onlyoffice",
   "nombre": "ONLYOFFICE 10.0.0.169",
   "nota": "Desktop Editors y Docs",
   "autor": null,
   "emoji": null
  },
  {
   "id": "galgo",
   "nombre": "Galgo 0.1.0",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "s-counago",
   "emoji": null
  },
  {
   "id": "centollo",
   "nombre": "centollo-pdf 1.1.0",
   "nota": "motor propio en Rust, rasterizado en CPU",
   "autor": "kudedev",
   "emoji": null
  },
  {
   "id": "tinta",
   "nombre": "tinta 0.3.1",
   "nota": "visor minimalista en Rust, motor propio y MuPDF",
   "autor": "ivanheral",
   "emoji": null
  },
  {
   "id": "teseo",
   "nombre": "Teseo 0.1.0",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "aintoniodev",
   "emoji": null
  },
  {
   "id": "gopdf",
   "nombre": "goPDF 0.1.2",
   "nota": "motor propio en Go puro, sin cgo",
   "autor": "antooro",
   "emoji": null
  },
  {
   "id": "reader-core",
   "nombre": "reader-core 0.2.0",
   "nota": "motor en Rust puro sobre Hayro y Vello CPU",
   "autor": "caviri",
   "emoji": null
  },
  {
   "id": "cotapdf",
   "nombre": "Cota PDF 0.1.9",
   "nota": "motor propio en Rust, sin MuPDF ni PDFium",
   "autor": "robexe7",
   "emoji": null
  },
  {
   "id": "parrocha",
   "nombre": "parrocha 0.1.8",
   "nota": "motor propio en C++23, sin dependencias",
   "autor": "jesus-seijas-sp",
   "emoji": null
  },
  {
   "id": "goodhartpdf",
   "nombre": "GoodhartPDF 1.0.0",
   "nota": "motor propio en C11, con una ruta rápida por cada monstruo y un intérprete general de respaldo",
   "autor": "XMihura",
   "emoji": null
  },
  {
   "id": "zigzagpdf",
   "nombre": "ZigZagPdf 0.1.0",
   "nota": "motor propio en Zig",
   "autor": "Somaliadreams",
   "emoji": null
  }
 ],
 "resultados": {
  "pdfium": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     25,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     30,
     173
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     89,
     33
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     167,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     32,
     166
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     32,
     147
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     146,
     74,
     62
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     147,
     73,
     62
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     154,
     159,
     209
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     69,
     69,
     69
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     206,
     105
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     31,
     168
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     197,
     195,
     196
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     64,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     24,
     178,
     161
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     215,
     72,
     229
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     233,
     110,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     31,
     8,
     141
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     98,
     148
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     93,
     191
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     165,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     142,
     196,
     54
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 31.0,
    "medio": [
     62,
     121,
     113
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     53,
     50,
     115
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     58,
     128
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     60,
     132
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     180,
     143
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     73,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     151,
     187,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     78,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     91,
     22
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     216,
     42
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     230,
     212
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     135,
     65,
     214
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     183,
     52
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     236,
     77
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     201,
     46
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     239,
     220
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     112,
     29,
     170
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     226,
     55
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     137,
     63,
     198
    ]
   }
  },
  "mupdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     82,
     24,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     210,
     30,
     172
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     38,
     89,
     32
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     229,
     166,
     33
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     99,
     31,
     165
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     68,
     31,
     146
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     146,
     73,
     62
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     146,
     73,
     62
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     154,
     159,
     210
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     69,
     69,
     69
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     33,
     205,
     104
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     31,
     167
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     195,
     195,
     195
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     78,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     222,
     63,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     135,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     24,
     178,
     161
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     215,
     72,
     229
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     232,
     109,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     32,
     8,
     141
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     223,
     97,
     147
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     168,
     92,
     190
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     196,
     54
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     63,
     70,
     154
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     53,
     50,
     116
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     202,
     58,
     127
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     41,
     60,
     131
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     32,
     179,
     142
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     204,
     72,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     151,
     186,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     77,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     152,
     90,
     22
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     78,
     216,
     42
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     229,
     211
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     65,
     214
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     183,
     183,
     51
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 85.7,
    "medio": [
     128,
     108,
     34
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     64,
     201,
     45
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     70,
     238,
     220
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     112,
     30,
     170
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     165,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     231,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     230,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     226,
     55
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     137,
     63,
     198
    ]
   }
  },
  "asscii": {
   "base_devicergb": {
    "clase": "mal",
    "dif": 19.8,
    "medio": [
     62,
     62,
     147
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 107.0,
    "medio": [
     32,
     32,
     32
    ]
   },
   "filtro_asciihex": {
    "clase": "mal",
    "dif": 25.1,
    "medio": [
     57,
     57,
     57
    ]
   },
   "filtro_ascii85": {
    "clase": "mal",
    "dif": 17.0,
    "medio": [
     240,
     160,
     0
    ]
   },
   "filtro_rle": {
    "clase": "mal",
    "dif": 19.1,
    "medio": [
     121,
     62,
     161
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 12.1,
    "medio": [
     62,
     62,
     147
    ]
   },
   "filtro_flate_pred": {
    "clase": "mal",
    "dif": 20.6,
    "medio": [
     77,
     240,
     200
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 3.3,
    "medio": [
     148,
     72,
     69
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 3.8,
    "medio": [
     64,
     64,
     64
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 3.9,
    "medio": [
     149,
     71,
     69
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 1.2,
    "medio": [
     197,
     197,
     197
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 1.4,
    "medio": [
     152,
     161,
     210
    ]
   },
   "jpeg_cmyk": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "color_separation": {
    "clase": "mal",
    "dif": 23.3,
    "medio": [
     74,
     197,
     126
    ]
   },
   "color_devicen": {
    "clase": "mal",
    "dif": 16.7,
    "medio": [
     192,
     68,
     163
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 4.2,
    "medio": [
     237,
     74,
     197
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     196,
     196,
     196
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 9.0,
    "medio": [
     74,
     197,
     74
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 8.7,
    "medio": [
     234,
     70,
     124
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 15.6,
    "medio": [
     126,
     166,
     74
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 160.0,
    "medio": [
     234,
     70,
     0
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 5.6,
    "medio": [
     206,
     74,
     237
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 13.5,
    "medio": [
     120,
     0,
     59
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 11.8,
    "medio": [
     129,
     242,
     80
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 13.8,
    "medio": [
     62,
     62,
     187
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 10.2,
    "medio": [
     170,
     205,
     210
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 12.7,
    "medio": [
     237,
     126,
     126
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 11.5,
    "medio": [
     57,
     0,
     143
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 15.6,
    "medio": [
     237,
     74,
     157
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 12.5,
    "medio": [
     157,
     74,
     197
    ]
   },
   "imagen_smask": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "imagen_mask_color": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "grupo_knockout": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 48.9,
    "medio": [
     74,
     166,
     126
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 3.8,
    "medio": [
     200,
     53,
     132
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 12.6,
    "medio": [
     62,
     62,
     147
    ]
   },
   "fuente_type3": {
    "clase": "mal",
    "dif": 142.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "fuente_truetype": {
    "clase": "mal",
    "dif": 136.3,
    "medio": [
     255,
     255,
     255
    ]
   },
   "fuente_type0": {
    "clase": "mal",
    "dif": 144.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "fuente_cff": {
    "clase": "mal",
    "dif": 125.3,
    "medio": [
     255,
     255,
     255
    ]
   },
   "fuente_type1": {
    "clase": "mal",
    "dif": 170.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 145.7,
    "medio": [
     247,
     247,
     207
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 142.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 104.4,
    "medio": [
     240,
     128,
     77
    ]
   },
   "texto_recorte": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 19.9,
    "medio": [
     200,
     200,
     77
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 67.1,
    "medio": [
     124,
     124,
     70
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 16.0,
    "medio": [
     77,
     200,
     77
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 13.6,
    "medio": [
     74,
     197,
     74
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 8.0,
    "medio": [
     81,
     242,
     209
    ]
   },
   "texto_patron": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 6.4,
    "medio": [
     162,
     242,
     80
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 11.3,
    "medio": [
     242,
     169,
     129
    ]
   },
   "bx_ex": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 15.8,
    "medio": [
     169,
     242,
     80
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 8.5,
    "medio": [
     152,
     68,
     192
    ]
   }
  },
  "sumatrapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     82,
     24,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     210,
     30,
     172
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     38,
     89,
     32
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     229,
     166,
     33
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     99,
     31,
     165
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     68,
     31,
     146
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     146,
     73,
     62
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     146,
     73,
     62
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     154,
     159,
     210
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     69,
     69,
     69
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     33,
     205,
     104
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     31,
     167
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     195,
     195,
     195
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     78,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     222,
     63,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     135,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     24,
     178,
     161
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     215,
     72,
     229
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     232,
     109,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     32,
     8,
     141
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     223,
     97,
     147
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     168,
     92,
     190
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     196,
     54
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     63,
     70,
     154
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     53,
     50,
     116
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     202,
     58,
     127
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     41,
     60,
     131
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     32,
     179,
     142
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     204,
     72,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     151,
     186,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     77,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     152,
     90,
     22
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     78,
     216,
     42
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     229,
     211
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     65,
     214
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     183,
     183,
     51
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 85.7,
    "medio": [
     128,
     108,
     34
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     64,
     201,
     45
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     70,
     238,
     220
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     111,
     29,
     169
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     165,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     231,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     230,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     226,
     55
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     137,
     63,
     198
    ]
   }
  },
  "pdfjs": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     25,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     30,
     173
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     89,
     33
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     167,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     32,
     166
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     32,
     147
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "mal",
    "dif": 30.7,
    "medio": [
     194,
     42,
     75
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "mal",
    "dif": 30.7,
    "medio": [
     194,
     42,
     75
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     154,
     159,
     209
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 6.0,
    "medio": [
     73,
     73,
     77
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     206,
     105
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     31,
     168
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 7.0,
    "medio": [
     189,
     189,
     189
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     64,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     179,
     162
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     215,
     73,
     230
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     233,
     110,
     109
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     8,
     142
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     98,
     148
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     93,
     191
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     165,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     142,
     196,
     54
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     64,
     71,
     154
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     50,
     116
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     58,
     128
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     60,
     132
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     180,
     143
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     73,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     151,
     187,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     78,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     91,
     22
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     216,
     42
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     230,
     212
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     135,
     65,
     215
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     183,
     52
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     236,
     77
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     201,
     46
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     239,
     220
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     112,
     29,
     169
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     226,
     55
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     137,
     63,
     198
    ]
   }
  },
  "pdfkit": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     25,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     30,
     173
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     89,
     33
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     167,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     32,
     166
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     32,
     147
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     146,
     74,
     62
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     147,
     74,
     62
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     153,
     158,
     209
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     69,
     69,
     68
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     206,
     105
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     31,
     168
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     197,
     195,
     195
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     64,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     179,
     162
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     73,
     230
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     234,
     111,
     109
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     8,
     142
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     98,
     148
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     93,
     191
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     165,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     142,
     196,
     54
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 31.0,
    "medio": [
     62,
     121,
     113
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 51.0,
    "medio": [
     64,
     176,
     133
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     58,
     128
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     60,
     132
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     180,
     143
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     73,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     151,
     187,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     78,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     91,
     22
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     216,
     42
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     230,
     212
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     135,
     65,
     214
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     183,
     52
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 85.3,
    "medio": [
     129,
     109,
     35
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     201,
     46
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     239,
     220
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     112,
     29,
     169
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     226,
     55
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     137,
     63,
     198
    ]
   }
  },
  "poppler": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     25,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     30,
     173
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     89,
     33
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     167,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     32,
     166
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     32,
     147
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     147,
     74,
     62
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     147,
     74,
     62
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     154,
     159,
     209
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     69,
     69,
     69
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     206,
     105
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     31,
     168
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     64,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     179,
     162
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     73,
     230
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     233,
     110,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     31,
     8,
     141
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     98,
     148
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     93,
     191
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     165,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     142,
     196,
     54
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 31.3,
    "medio": [
     62,
     121,
     112
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     53,
     50,
     115
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     59,
     127
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     60,
     132
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     180,
     143
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     73,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     151,
     187,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     78,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     91,
     22
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     216,
     42
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     230,
     212
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     135,
     65,
     214
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     183,
     52
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     236,
     77
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     201,
     46
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     239,
     220
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 1.2,
    "medio": [
     113,
     31,
     170
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     167,
     233,
     87
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     226,
     55
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     137,
     63,
     198
    ]
   }
  },
  "ghostscript": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     25,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     30,
     173
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     89,
     33
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     167,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     32,
     166
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     32,
     147
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     147,
     74,
     62
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     147,
     74,
     62
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     154,
     159,
     209
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     68,
     68,
     68
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     206,
     105
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     31,
     168
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     64,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     179,
     162
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     73,
     230
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     111,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     8,
     142
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     98,
     148
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     93,
     191
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     142,
     196,
     54
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     64,
     71,
     154
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     50,
     116
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     58,
     128
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     60,
     132
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     180,
     143
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     73,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     151,
     187,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     78,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     91,
     22
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     216,
     42
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     230,
     212
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     135,
     65,
     214
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     183,
     52
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     236,
     77
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     201,
     46
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     239,
     220
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     112,
     29,
     170
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     226,
     55
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     137,
     63,
     198
    ]
   }
  },
  "xpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     25,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     30,
     173
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     89,
     33
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     167,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     32,
     166
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     32,
     147
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     147,
     74,
     62
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     147,
     74,
     62
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     154,
     159,
     209
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     68,
     68,
     68
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     206,
     105
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     31,
     168
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 7.0,
    "medio": [
     189,
     189,
     189
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     64,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     179,
     162
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     73,
     230
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     233,
     110,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     31,
     8,
     141
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     98,
     148
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     93,
     191
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     165,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     142,
     196,
     54
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     63,
     71,
     153
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     53,
     50,
     115
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     58,
     128
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     60,
     132
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     180,
     143
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     73,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     151,
     187,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     78,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     91,
     22
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     216,
     42
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     230,
     212
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     135,
     65,
     214
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     183,
     52
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     236,
     77
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     201,
     46
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     239,
     220
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     112,
     29,
     169
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     226,
     55
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     137,
     63,
     198
    ]
   }
  },
  "puntillista": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     82,
     24,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     210,
     30,
     172
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     38,
     89,
     32
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     229,
     166,
     33
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     99,
     31,
     165
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     68,
     31,
     146
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     146,
     73,
     62
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     146,
     73,
     62
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     154,
     159,
     210
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     69,
     69,
     69
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     33,
     205,
     104
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     31,
     167
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     195,
     195,
     195
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     78,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     222,
     63,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     135,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     24,
     178,
     161
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     215,
     72,
     229
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     232,
     109,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     32,
     8,
     141
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     223,
     97,
     147
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     168,
     92,
     190
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     196,
     54
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     63,
     70,
     154
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     53,
     50,
     116
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     202,
     58,
     127
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     41,
     60,
     131
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     32,
     179,
     142
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     204,
     72,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     151,
     186,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     77,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     152,
     90,
     22
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     78,
     216,
     42
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     229,
     211
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     65,
     214
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     183,
     183,
     51
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 85.7,
    "medio": [
     128,
     108,
     34
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     64,
     201,
     45
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     70,
     238,
     220
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     112,
     30,
     170
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     165,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     231,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     230,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     226,
     55
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     137,
     63,
     198
    ]
   }
  },
  "laminapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     25,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     30,
     173
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     89,
     33
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     167,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     32,
     166
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     32,
     147
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     146,
     74,
     62
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     147,
     74,
     62
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     153,
     158,
     209
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     68,
     68,
     68
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     206,
     105
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     31,
     168
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     64,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     179,
     162
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     73,
     230
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     233,
     110,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     8,
     142
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     98,
     148
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     93,
     191
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     165,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 8.4,
    "medio": [
     144,
     189,
     70
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     63,
     71,
     153
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     50,
     116
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     58,
     128
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     41,
     60,
     132
    ]
   },
   "fuente_type3": {
    "clase": "mal",
    "dif": 81.8,
    "medio": [
     199,
     224,
     159
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     180,
     143
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     73,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     151,
     187,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     78,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     91,
     22
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     216,
     42
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     230,
     212
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 47.0,
    "medio": [
     240,
     31,
     216
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     183,
     52
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     236,
     77
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     201,
     46
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     239,
     220
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     112,
     29,
     169
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     226,
     55
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     137,
     63,
     198
    ]
   }
  },
  "kret-pdf-engine": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     25,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     30,
     173
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     89,
     33
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     167,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     32,
     166
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     32,
     147
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     146,
     74,
     62
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     147,
     74,
     62
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 1.1,
    "medio": [
     153,
     157,
     209
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 48.2,
    "medio": [
     20,
     20,
     20
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     206,
     105
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     31,
     168
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     64,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 154.3,
    "medio": [
     229,
     57,
     25
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     73,
     230
    ]
   },
   "sombra_type4": {
    "clase": "mal",
    "dif": 189.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "mal",
    "dif": 159.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "sombra_type7": {
    "clase": "mal",
    "dif": 50.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     111,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     8,
     142
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     98,
     148
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     93,
     191
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 8.4,
    "medio": [
     144,
     189,
     71
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 31.0,
    "medio": [
     63,
     122,
     113
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 51.0,
    "medio": [
     64,
     176,
     133
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     58,
     128
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     60,
     132
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "mal",
    "dif": 100.9,
    "medio": [
     197,
     236,
     226
    ]
   },
   "fuente_type0": {
    "clase": "mal",
    "dif": 137.4,
    "medio": [
     253,
     247,
     246
    ]
   },
   "fuente_cff": {
    "clase": "mal",
    "dif": 119.6,
    "medio": [
     250,
     252,
     246
    ]
   },
   "fuente_type1": {
    "clase": "mal",
    "dif": 162.2,
    "medio": [
     250,
     247,
     245
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     91,
     22
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 136.1,
    "medio": [
     247,
     253,
     245
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 88.2,
    "medio": [
     230,
     139,
     104
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 47.0,
    "medio": [
     240,
     31,
     216
    ]
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 88.7,
    "medio": [
     89,
     179,
     220
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 85.3,
    "medio": [
     129,
     109,
     35
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     201,
     46
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 84.0,
    "medio": [
     124,
     87,
     173
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 118.7,
    "medio": [
     222,
     222,
     222
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "mal",
    "dif": 105.3,
    "medio": [
     86,
     200,
     147
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 103.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 122.3,
    "medio": [
     255,
     255,
     255
    ]
   }
  },
  "boquitapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     25,
     146
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 109.0,
    "medio": [
     24,
     17,
     45
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     89,
     33
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     167,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     32,
     166
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     32,
     147
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     147,
     74,
     62
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     147,
     74,
     62
    ]
   },
   "jpeg_progresivo": {
    "clase": "mal",
    "dif": 57.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     153,
     158,
     209
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 45.3,
    "medio": [
     0,
     34,
     34
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     206,
     105
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     31,
     168
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     64,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 154.3,
    "medio": [
     229,
     57,
     25
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     73,
     230
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     234,
     111,
     109
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     8,
     142
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     98,
     148
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     93,
     191
    ]
   },
   "imagen_smask": {
    "clase": "mal",
    "dif": 64.3,
    "medio": [
     239,
     211,
     44
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 36.3,
    "medio": [
     106,
     199,
     124
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 31.0,
    "medio": [
     63,
     122,
     113
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 51.0,
    "medio": [
     64,
     176,
     133
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 40.3,
    "medio": [
     232,
     101,
     80
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 64.3,
    "medio": [
     120,
     170,
     127
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     180,
     143
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     73,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     151,
     187,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     78,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 134.3,
    "medio": [
     229,
     238,
     201
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 142.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 91.3,
    "medio": [
     232,
     136,
     100
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 47.0,
    "medio": [
     240,
     31,
     216
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     183,
     52
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 85.3,
    "medio": [
     129,
     109,
     35
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     201,
     46
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 84.0,
    "medio": [
     124,
     87,
     173
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 52.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 103.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 122.3,
    "medio": [
     255,
     255,
     255
    ]
   }
  },
  "kriptapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     25,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     30,
     173
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     89,
     33
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     167,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     32,
     166
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     32,
     147
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     146,
     74,
     62
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     147,
     74,
     62
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 1.1,
    "medio": [
     153,
     157,
     209
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 48.2,
    "medio": [
     20,
     20,
     20
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     206,
     105
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     31,
     168
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     64,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 154.3,
    "medio": [
     229,
     57,
     25
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     73,
     230
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     111,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     8,
     142
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     98,
     148
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     93,
     191
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 8.4,
    "medio": [
     144,
     189,
     71
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 30.7,
    "medio": [
     63,
     122,
     114
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 51.0,
    "medio": [
     64,
     176,
     133
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     58,
     128
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     60,
     132
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     180,
     143
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     73,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     151,
     187,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     78,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     91,
     22
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     216,
     42
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     230,
     212
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     135,
     65,
     214
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     183,
     52
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     236,
     77
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     201,
     46
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     239,
     220
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 52.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "mal",
    "dif": 105.3,
    "medio": [
     86,
     200,
     147
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 103.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 122.3,
    "medio": [
     255,
     255,
     255
    ]
   }
  },
  "quijote": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     82,
     24,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     210,
     30,
     172
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     38,
     89,
     32
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     229,
     166,
     33
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     99,
     31,
     165
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     68,
     31,
     146
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     146,
     73,
     62
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     146,
     73,
     62
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     154,
     159,
     210
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     69,
     69,
     69
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     33,
     205,
     104
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     31,
     167
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     195,
     195,
     195
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     78,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     222,
     63,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     135,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     24,
     178,
     161
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     215,
     72,
     229
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     232,
     109,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     32,
     8,
     141
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     223,
     97,
     147
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     168,
     92,
     190
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     196,
     54
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     63,
     70,
     154
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     53,
     50,
     116
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     202,
     58,
     127
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     41,
     60,
     131
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     32,
     179,
     142
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     204,
     72,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     151,
     186,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     77,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     152,
     90,
     22
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     78,
     216,
     42
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     229,
     211
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     65,
     214
    ]
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 89.0,
    "medio": [
     89,
     178,
     220
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 85.7,
    "medio": [
     128,
     108,
     34
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     64,
     201,
     45
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     70,
     238,
     220
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     112,
     29,
     170
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     231,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     230,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     226,
     55
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     137,
     63,
     198
    ]
   }
  },
  "sioyek": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     82,
     24,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     210,
     30,
     172
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     38,
     89,
     32
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     229,
     166,
     33
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     99,
     31,
     165
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     68,
     31,
     146
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     146,
     73,
     62
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     146,
     73,
     62
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     154,
     159,
     210
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     69,
     69,
     69
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     33,
     205,
     104
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     31,
     167
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     195,
     195,
     195
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     78,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     222,
     63,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     135,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     24,
     178,
     161
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     215,
     72,
     229
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     232,
     109,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     32,
     8,
     141
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     223,
     97,
     147
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     168,
     92,
     190
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     196,
     54
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     63,
     70,
     154
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     53,
     50,
     116
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     202,
     58,
     127
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 63.7,
    "medio": [
     119,
     168,
     126
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     32,
     179,
     142
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     204,
     72,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     151,
     186,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     77,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     152,
     90,
     22
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     78,
     216,
     42
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     229,
     211
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     65,
     214
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     183,
     183,
     51
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 85.7,
    "medio": [
     128,
     108,
     34
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     64,
     201,
     45
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     70,
     238,
     220
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     112,
     30,
     170
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     165,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     231,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     230,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     226,
     55
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     137,
     63,
     198
    ]
   }
  },
  "churro": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     25,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     30,
     173
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     89,
     33
    ]
   },
   "filtro_ascii85": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "filtro_rle": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "filtro_lzw": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "mal",
    "dif": 30.7,
    "medio": [
     194,
     42,
     75
    ]
   },
   "filtro_dct": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "ccitt_g3": {
    "clase": "mal",
    "dif": 30.7,
    "medio": [
     194,
     42,
     75
    ]
   },
   "jpeg_progresivo": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jpeg_color": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 187.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "color_separation": {
    "clase": "mal",
    "dif": 177.3,
    "medio": [
     255,
     0,
     0
    ]
   },
   "color_devicen": {
    "clase": "mal",
    "dif": 148.7,
    "medio": [
     255,
     255,
     0
    ]
   },
   "color_indexed": {
    "clase": "mal",
    "dif": 95.3,
    "medio": [
     255,
     0,
     0
    ]
   },
   "color_lab": {
    "clase": "mal",
    "dif": 150.3,
    "medio": [
     255,
     0,
     0
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     64,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "mal",
    "dif": 117.0,
    "medio": [
     0,
     0,
     0
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 154.3,
    "medio": [
     229,
     57,
     25
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     73,
     230
    ]
   },
   "sombra_type4": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "sombra_type7": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     111,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     8,
     142
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     98,
     148
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     93,
     191
    ]
   },
   "imagen_smask": {
    "clase": "mal",
    "dif": 64.3,
    "medio": [
     239,
     211,
     44
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 36.3,
    "medio": [
     106,
     199,
     124
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 30.7,
    "medio": [
     63,
     122,
     114
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 51.0,
    "medio": [
     64,
     176,
     133
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 40.3,
    "medio": [
     232,
     101,
     80
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 64.3,
    "medio": [
     120,
     170,
     127
    ]
   },
   "fuente_type3": {
    "clase": "mal",
    "dif": 118.4,
    "medio": [
     233,
     243,
     217
    ]
   },
   "fuente_truetype": {
    "clase": "mal",
    "dif": 113.0,
    "medio": [
     217,
     242,
     236
    ]
   },
   "fuente_type0": {
    "clase": "mal",
    "dif": 103.3,
    "medio": [
     241,
     203,
     199
    ]
   },
   "fuente_cff": {
    "clase": "mal",
    "dif": 104.3,
    "medio": [
     238,
     244,
     221
    ]
   },
   "fuente_type1": {
    "clase": "mal",
    "dif": 141.4,
    "medio": [
     236,
     225,
     218
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 66.0,
    "medio": [
     190,
     163,
     110
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 102.2,
    "medio": [
     205,
     244,
     195
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 91.3,
    "medio": [
     232,
     136,
     100
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 47.0,
    "medio": [
     240,
     31,
     216
    ]
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 88.7,
    "medio": [
     89,
     179,
     220
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 85.3,
    "medio": [
     129,
     109,
     35
    ]
   },
   "imagen_inline": {
    "clase": "mal",
    "dif": 132.3,
    "medio": [
     255,
     255,
     255
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     201,
     46
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 84.0,
    "medio": [
     124,
     87,
     173
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 151.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "mal",
    "dif": 41.0,
    "medio": [
     142,
     150,
     138
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 103.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 122.3,
    "medio": [
     255,
     255,
     255
    ]
   }
  },
  "anacleto": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     127,
     177,
     240
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     173,
     52
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     154,
     26
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     185,
     88
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     186,
     51
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     203,
     50
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     88,
     70,
     88
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     71,
     152,
     72
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     180,
     180
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     71,
     152,
     72
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     64,
     64,
     64
    ]
   },
   "jpeg_color": {
    "clase": "mal",
    "dif": 29.5,
    "medio": [
     158,
     166,
     156
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 59.0,
    "medio": [
     0,
     0,
     0
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     38,
     152
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     126,
     216
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     217,
     183
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     190,
     190
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     78,
     19
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     58,
     74
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     64,
     170,
     206
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 99.3,
    "medio": [
     79,
     130,
     39
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     45,
     33
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     236,
     174,
     97
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     203,
     86,
     34
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     216,
     95,
     26
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     181,
     55,
     217
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     80,
     49,
     40
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     81,
     118
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     173,
     43,
     149
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     85,
     44,
     141
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     206,
     148
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     78,
     224
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 33.3,
    "medio": [
     147,
     76,
     177
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     6,
     87,
     74
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 41.0,
    "medio": [
     221,
     215,
     28
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 46.0,
    "medio": [
     81,
     143,
     75
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     48,
     60
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     37,
     29
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     119,
     26
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     224,
     152
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     221,
     181
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     42,
     52
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 143.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 108.0,
    "medio": [
     226,
     91,
     71
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     78,
     206
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     25,
     183
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 101.7,
    "medio": [
     130,
     31,
     226
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     89,
     219,
     81
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     104,
     200
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 79.7,
    "medio": [
     16,
     221,
     55
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 49.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     63,
     62,
     215
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     147,
     231
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     149,
     18
    ]
   },
   "cifrado_rc4": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "cifrado_aes": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   }
  },
  "pdfinitivo": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     127,
     177,
     240
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     173,
     52
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     154,
     26
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     185,
     88
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     186,
     51
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     203,
     50
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     88,
     70,
     88
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     71,
     152,
     72
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     180,
     180
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     71,
     152,
     72
    ]
   },
   "jpeg_progresivo": {
    "clase": "mal",
    "dif": 64.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     201,
     140,
     176
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 59.0,
    "medio": [
     0,
     0,
     0
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     38,
     152
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     126,
     216
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     217,
     183
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     190,
     190
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     78,
     19
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     58,
     74
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     64,
     170,
     206
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 99.3,
    "medio": [
     79,
     130,
     39
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     45,
     33
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     236,
     174,
     97
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     86,
     34
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     95,
     25
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     55,
     217
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     49,
     40
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     81,
     118
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     173,
     43,
     149
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     85,
     44,
     140
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     206,
     148
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 38.5,
    "medio": [
     124,
     37,
     167
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 32.3,
    "medio": [
     147,
     77,
     179
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     6,
     87,
     74
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     161,
     182,
     58
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     186,
     146
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     48,
     60
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     37,
     29
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     119,
     26
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     224,
     152
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     221,
     181
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     42,
     52
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     29,
     213
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 108.0,
    "medio": [
     226,
     91,
     71
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     78,
     206
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     25,
     183
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     16,
     29
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     89,
     219,
     81
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     104,
     200
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 79.7,
    "medio": [
     16,
     221,
     55
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     178,
     45,
     115
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     63,
     62,
     215
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     147,
     231
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     149,
     18
    ]
   },
   "cifrado_rc4": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "cifrado_aes": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   }
  },
  "darkline": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     25,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     30,
     173
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     89,
     33
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     167,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     32,
     166
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     32,
     147
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     147,
     74,
     62
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     147,
     74,
     62
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     154,
     159,
     209
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     69,
     69,
     69
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     206,
     105
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     31,
     168
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     196,
     195,
     195
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     64,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     179,
     162
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     73,
     230
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     234,
     111,
     109
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     32,
     9,
     142
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     98,
     148
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     169,
     94,
     191
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     142,
     196,
     54
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 30.3,
    "medio": [
     64,
     122,
     114
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 51.0,
    "medio": [
     64,
     176,
     133
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     58,
     128
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     42,
     61,
     132
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     180,
     143
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     73,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     151,
     187,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     78,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     91,
     22
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     216,
     42
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     230,
     212
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     135,
     65,
     214
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     183,
     52
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     236,
     77
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     201,
     46
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     239,
     220
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     112,
     30,
     169
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     226,
     55
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     137,
     63,
     198
    ]
   }
  },
  "onlyoffice": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     25,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     30,
     173
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     89,
     33
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     167,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     32,
     166
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     32,
     147
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 14.8,
    "medio": [
     165,
     82,
     80
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 15.0,
    "medio": [
     166,
     82,
     81
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     153,
     158,
     209
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     68,
     68,
     68
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     206,
     105
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     31,
     168
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 7.0,
    "medio": [
     189,
     189,
     189
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     64,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     179,
     162
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     73,
     230
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     140,
     228,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     71,
     31,
     184
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 1.9,
    "medio": [
     183,
     207,
     219
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     233,
     110,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     32,
     9,
     142
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     98,
     148
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     93,
     191
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     165,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 8.4,
    "medio": [
     144,
     189,
     70
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 30.3,
    "medio": [
     63,
     121,
     114
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 51.0,
    "medio": [
     64,
     176,
     133
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 40.3,
    "medio": [
     232,
     101,
     80
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 64.3,
    "medio": [
     120,
     169,
     126
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     180,
     143
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     73,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     151,
     187,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     78,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     91,
     22
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     216,
     42
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     230,
     212
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     135,
     65,
     214
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     183,
     52
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     236,
     77
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     201,
     46
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     239,
     220
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     112,
     29,
     169
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     226,
     55
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     137,
     63,
     198
    ]
   }
  },
  "galgo": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     25,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     30,
     173
    ]
   },
   "filtro_asciihex": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "filtro_ascii85": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "filtro_rle": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "filtro_lzw": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "filtro_dct": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "ccitt_g3": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jpeg_progresivo": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jpeg_color": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jpeg_cmyk": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "color_separation": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "color_devicen": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "color_indexed": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "color_lab": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     64,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     179,
     162
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     73,
     230
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "sombra_type7": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     111,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     8,
     142
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     98,
     148
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     93,
     191
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     142,
     196,
     54
    ]
   },
   "grupo_knockout": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     50,
     116
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     58,
     128
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     60,
     132
    ]
   },
   "fuente_type3": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "fuente_truetype": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "fuente_type0": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "fuente_cff": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "fuente_type1": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "fuente_estandar": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "type0_cmap": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "identity_v": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "texto_recorte": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 88.7,
    "medio": [
     89,
     179,
     220
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 85.3,
    "medio": [
     129,
     109,
     35
    ]
   },
   "imagen_inline": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     201,
     46
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 84.0,
    "medio": [
     124,
     87,
     173
    ]
   },
   "texto_patron": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "cifrado_aes": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   }
  },
  "centollo": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     199,
     225
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     223,
     73
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     225,
     222
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     162,
     233,
     92
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     31,
     107,
     213
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     186,
     57
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     54,
     89
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     47,
     81,
     227
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     200
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     46,
     77,
     227
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     68,
     68
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     183,
     148,
     190
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     175,
     175,
     175
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     77,
     71
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     72,
     37
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     136,
     52
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     193,
     193,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     27,
     36
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     235,
     120,
     222
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     141,
     58
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     158,
     140,
     223
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     231,
     105
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     239,
     160,
     214
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     161,
     59
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     107,
     31,
     27
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     102,
     237,
     216
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     134,
     193,
     29
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     47,
     118
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     58,
     78
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     57,
     219
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     134,
     176
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     200,
     190,
     162
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     151,
     191
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     111,
     87
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     64,
     126
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     205,
     193
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     182,
     178
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     210,
     159
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     168,
     176,
     51
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     234,
     36,
     194
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     16,
     65,
     216
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     40,
     54
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     138,
     237,
     95
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     211,
     23
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     167,
     208,
     172
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     223,
     31
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     176,
     183
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     150,
     229
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     193,
     211
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     223,
     240
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     212,
     115,
     182
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     238,
     144
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     168,
     89
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     72,
     160,
     44
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     96,
     235
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     18,
     229
    ]
   }
  },
  "tinta": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     25,
     146
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 109.0,
    "medio": [
     24,
     17,
     45
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     38,
     89,
     32
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     229,
     166,
     33
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     99,
     31,
     165
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     68,
     31,
     146
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     146,
     73,
     62
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     146,
     73,
     62
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     154,
     159,
     210
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     69,
     69,
     69
    ]
   },
   "color_separation": {
    "clase": "mal",
    "dif": 115.0,
    "medio": [
     0,
     0,
     0
    ]
   },
   "color_devicen": {
    "clase": "mal",
    "dif": 133.3,
    "medio": [
     0,
     0,
     0
    ]
   },
   "color_indexed": {
    "clase": "mal",
    "dif": 165.7,
    "medio": [
     0,
     0,
     0
    ]
   },
   "color_lab": {
    "clase": "mal",
    "dif": 196.0,
    "medio": [
     0,
     0,
     0
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     78,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     222,
     63,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "mal",
    "dif": 117.0,
    "medio": [
     0,
     0,
     0
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 154.3,
    "medio": [
     229,
     57,
     25
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     215,
     72,
     229
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     232,
     109,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     32,
     8,
     141
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     223,
     97,
     147
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     168,
     92,
     190
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     196,
     54
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     63,
     70,
     154
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     53,
     50,
     116
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     201,
     58,
     127
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     41,
     60,
     131
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     32,
     179,
     142
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     204,
     72,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     151,
     186,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     77,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     152,
     90,
     22
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     78,
     216,
     42
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     229,
     211
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     65,
     214
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     183,
     183,
     51
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 85.7,
    "medio": [
     128,
     108,
     34
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     64,
     201,
     45
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 84.0,
    "medio": [
     124,
     87,
     173
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     112,
     30,
     170
    ]
   },
   "patron_teselado": {
    "clase": "mal",
    "dif": 161.7,
    "medio": [
     0,
     0,
     0
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 103.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 122.3,
    "medio": [
     255,
     255,
     255
    ]
   }
  },
  "teseo": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     127,
     177,
     240
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     173,
     52
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     154,
     26
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     185,
     88
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     186,
     51
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     203,
     50
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     88,
     70,
     88
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     71,
     152,
     72
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     180,
     180
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     71,
     152,
     72
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     64,
     64,
     64
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     202,
     141,
     176
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     59,
     59,
     59
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     38,
     152
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     126,
     216
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     217,
     183
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     190,
     190
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     78,
     19
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     58,
     74
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     64,
     170,
     206
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     61,
     238
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     45,
     33
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     236,
     174,
     97
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     86,
     34
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     95,
     25
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     55,
     217
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     49,
     40
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     81,
     118
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     173,
     43,
     149
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     85,
     44,
     140
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     206,
     148
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     78,
     224
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     102,
     212
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     6,
     87,
     74
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     161,
     182,
     58
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     186,
     146
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     48,
     60
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     37,
     29
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     119,
     26
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     224,
     152
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     221,
     181
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     42,
     52
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     29,
     213
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     199,
     83
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     78,
     206
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     25,
     183
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     16,
     29
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     89,
     219,
     81
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     104,
     200
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     206,
     42
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 1.1,
    "medio": [
     178,
     46,
     116
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     64,
     63,
     215
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     147,
     231
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     149,
     18
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     120,
     87
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     178,
     46
    ]
   }
  },
  "gopdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     25,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     30,
     173
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     89,
     33
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     167,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     32,
     166
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     32,
     147
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     28,
     154,
     30
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     28,
     154,
     30
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     153,
     158,
     209
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     68,
     68,
     68
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     206,
     105
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     31,
     168
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     64,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 154.3,
    "medio": [
     229,
     57,
     25
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     73,
     230
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     111,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     8,
     142
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     98,
     148
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     93,
     191
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 36.3,
    "medio": [
     106,
     199,
     124
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 30.7,
    "medio": [
     63,
     122,
     114
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 51.0,
    "medio": [
     64,
     176,
     133
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     58,
     128
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     60,
     132
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     180,
     143
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     73,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     151,
     187,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     78,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 46.8,
    "medio": [
     179,
     142,
     84
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 142.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 91.3,
    "medio": [
     232,
     136,
     100
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 47.0,
    "medio": [
     240,
     31,
     216
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     183,
     52
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     236,
     77
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     201,
     46
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 84.0,
    "medio": [
     124,
     87,
     173
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     112,
     30,
     170
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 103.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 122.3,
    "medio": [
     255,
     255,
     255
    ]
   }
  },
  "reader-core": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     127,
     177,
     240
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     173,
     52
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     154,
     26
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     185,
     88
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     186,
     51
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     203,
     50
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     88,
     70,
     88
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     71,
     152,
     72
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     180,
     180
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     71,
     152,
     72
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     64,
     64,
     64
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     141,
     176
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     59,
     59,
     59
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     38,
     152
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     126,
     216
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     217,
     183
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     190,
     190
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     78,
     19
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     58,
     74
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     64,
     170,
     206
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     61,
     238
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     45,
     33
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     236,
     174,
     97
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     86,
     34
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     95,
     25
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     55,
     217
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     81,
     50,
     41
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     81,
     118
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     173,
     43,
     149
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     86,
     45,
     140
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     206,
     148
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     78,
     224
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 32.3,
    "medio": [
     147,
     77,
     179
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 47.7,
    "medio": [
     15,
     118,
     177
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     161,
     182,
     58
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     58,
     185,
     146
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     48,
     60
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     37,
     29
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     119,
     26
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     224,
     152
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     221,
     181
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     42,
     52
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     29,
     213
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     199,
     83
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     78,
     206
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     25,
     183
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     16,
     29
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     89,
     219,
     81
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     104,
     200
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     206,
     42
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     178,
     45,
     116
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     63,
     62,
     215
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     147,
     231
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     149,
     18
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     120,
     87
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     178,
     46
    ]
   }
  },
  "cotapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     25,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     30,
     173
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     89,
     33
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     167,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     32,
     166
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     32,
     147
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     147,
     74,
     62
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     147,
     74,
     62
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     154,
     159,
     209
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     68,
     68,
     68
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     206,
     105
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     31,
     168
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     64,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 154.3,
    "medio": [
     229,
     57,
     25
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     73,
     230
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     111,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     8,
     142
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     98,
     148
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     93,
     191
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     218,
     157
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     142,
     196,
     54
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 31.0,
    "medio": [
     63,
     122,
     113
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     50,
     116
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     58,
     128
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     60,
     132
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     180,
     143
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     73,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     151,
     187,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     78,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     91,
     22
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     216,
     42
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 91.3,
    "medio": [
     232,
     136,
     100
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     135,
     65,
     214
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     183,
     52
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     236,
     77
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     201,
     46
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     239,
     220
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     112,
     30,
     170
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     226,
     55
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     137,
     63,
     198
    ]
   }
  },
  "parrocha": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     25,
     146
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     30,
     173
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     89,
     33
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     167,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     32,
     166
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     32,
     147
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     147,
     74,
     62
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     147,
     74,
     62
    ]
   },
   "jpeg_progresivo": {
    "clase": "mal",
    "dif": 57.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     154,
     159,
     209
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     68,
     68,
     68
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     206,
     105
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     31,
     168
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     64,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 154.3,
    "medio": [
     229,
     57,
     25
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     73,
     230
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     111,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     8,
     142
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     98,
     148
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     93,
     191
    ]
   },
   "imagen_smask": {
    "clase": "mal",
    "dif": 64.3,
    "medio": [
     239,
     211,
     44
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 36.3,
    "medio": [
     106,
     199,
     124
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 30.7,
    "medio": [
     63,
     122,
     114
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 51.0,
    "medio": [
     64,
     176,
     133
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     58,
     128
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 64.3,
    "medio": [
     120,
     170,
     127
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     180,
     143
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     73,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     151,
     187,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     78,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     91,
     22
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 142.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 91.3,
    "medio": [
     232,
     136,
     100
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 47.0,
    "medio": [
     240,
     31,
     216
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     183,
     52
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 85.3,
    "medio": [
     129,
     109,
     35
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     201,
     46
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 84.0,
    "medio": [
     124,
     87,
     173
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     112,
     29,
     170
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     182,
     139
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 103.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 122.3,
    "medio": [
     255,
     255,
     255
    ]
   }
  },
  "goodhartpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     25,
     146
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 109.0,
    "medio": [
     24,
     17,
     45
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     89,
     33
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     167,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     32,
     166
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     32,
     147
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     235,
     186
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     146,
     74,
     62
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "ccitt_g3": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jpeg_progresivo": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     154,
     159,
     209
    ]
   },
   "jpeg_cmyk": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     206,
     105
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     31,
     168
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     66,
     198
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     182,
     81
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     64,
     133
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     172,
     43
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 154.3,
    "medio": [
     229,
     57,
     25
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     73,
     230
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     16,
     73
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     141,
     229,
     70
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     31,
     186
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     209,
     221
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     111,
     108
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     8,
     142
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     98,
     148
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     93,
     191
    ]
   },
   "imagen_smask": {
    "clase": "mal",
    "dif": 64.3,
    "medio": [
     239,
     211,
     44
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 36.3,
    "medio": [
     106,
     199,
     124
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 30.7,
    "medio": [
     63,
     122,
     114
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 51.0,
    "medio": [
     64,
     176,
     133
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 40.3,
    "medio": [
     232,
     101,
     80
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 64.3,
    "medio": [
     120,
     170,
     127
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     183,
     29
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     180,
     143
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     73,
     56
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     151,
     187,
     51
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     78,
     37
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 134.3,
    "medio": [
     229,
     238,
     201
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 142.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 91.3,
    "medio": [
     232,
     136,
     100
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 47.0,
    "medio": [
     240,
     31,
     216
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     183,
     52
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 85.3,
    "medio": [
     129,
     109,
     35
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     212,
     60
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     201,
     46
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 84.0,
    "medio": [
     124,
     87,
     173
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     112,
     30,
     170
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     233,
     86
    ]
   },
   "cropbox": {
    "clase": "mal",
    "dif": 41.0,
    "medio": [
     142,
     150,
     138
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     30,
     146
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 103.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 122.3,
    "medio": [
     255,
     255,
     255
    ]
   }
  },
  "zigzagpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     127,
     177,
     240
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     173,
     52
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     154,
     26
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     185,
     88
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     186,
     51
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     203,
     50
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     88,
     70,
     88
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     71,
     152,
     72
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     180,
     180
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     71,
     152,
     72
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     64,
     64,
     64
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     141,
     176
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     59,
     60,
     59
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     38,
     152
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     126,
     216
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     217,
     183
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     190,
     190
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     78,
     19
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     58,
     74
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     64,
     170,
     206
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     109,
     61,
     238
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     45,
     33
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     236,
     174,
     97
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     86,
     34
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     95,
     25
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     55,
     217
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     49,
     40
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     81,
     118
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     173,
     43,
     149
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     85,
     44,
     140
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     206,
     148
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     78,
     224
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 33.0,
    "medio": [
     147,
     76,
     178
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 47.7,
    "medio": [
     15,
     118,
     177
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 41.0,
    "medio": [
     221,
     215,
     28
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     186,
     146
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     48,
     60
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     37,
     29
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     119,
     26
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     224,
     152
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     221,
     181
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     42,
     52
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     29,
     213
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 40.0,
    "medio": [
     97,
     159,
     79
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 42.0,
    "medio": [
     59,
     56,
     179
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     25,
     183
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     16,
     29
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     89,
     219,
     81
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     104,
     200
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 79.7,
    "medio": [
     16,
     221,
     55
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     178,
     45,
     116
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     63,
     62,
     215
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     147,
     231
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     149,
     18
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     120,
     87
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     178,
     46
    ]
   }
  }
 }
};
