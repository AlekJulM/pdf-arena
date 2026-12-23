// Generado por medir/conformidad.py web: no editar a mano.
window.ARENA_CONFORMIDAD = {
 "generado": "2026-12-23",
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
    198,
    197,
    50
   ]
  },
  {
   "id": "union_inglete",
   "categoria": "base",
   "desc": "Trazo grueso con unión en inglete (0 j): solo la punta del inglete tapa el centro.",
   "objetivo": [
    177,
    182,
    190
   ]
  },
  {
   "id": "inglete_largo",
   "categoria": "base",
   "desc": "Inglete muy largo: sale si cabe en el límite del fichero (M) y se bisela si no.",
   "objetivo": [
    58,
    95,
    34
   ]
  },
  {
   "id": "punto_remate",
   "categoria": "base",
   "desc": "Punto suelto (m h S): un disco con remate redondo y nada con los otros dos.",
   "objetivo": [
    183,
    171,
    221
   ]
  },
  {
   "id": "filtro_asciihex",
   "categoria": "filtro",
   "desc": "Contenido comprimido con ASCIIHexDecode.",
   "objetivo": [
    20,
    205,
    224
   ]
  },
  {
   "id": "filtro_ascii85",
   "categoria": "filtro",
   "desc": "Contenido comprimido con ASCII85Decode.",
   "objetivo": [
    105,
    223,
    65
   ]
  },
  {
   "id": "filtro_rle",
   "categoria": "filtro",
   "desc": "Contenido comprimido con RunLengthDecode.",
   "objetivo": [
    39,
    102,
    228
   ]
  },
  {
   "id": "filtro_lzw",
   "categoria": "filtro",
   "desc": "Contenido comprimido con LZWDecode.",
   "objetivo": [
    146,
    37,
    208
   ]
  },
  {
   "id": "filtro_flate_pred",
   "categoria": "filtro",
   "desc": "Imagen Flate con predictor PNG (Predictor 12).",
   "objetivo": [
    65,
    102,
    70
   ]
  },
  {
   "id": "filtro_ccitt",
   "categoria": "filtro",
   "desc": "ImageMask CCITTFaxDecode (G4 / T.6) con un dibujo sobre otro color.",
   "objetivo": [
    200,
    150,
    86
   ]
  },
  {
   "id": "filtro_dct",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode (JPEG baseline, gris).",
   "objetivo": [
    186,
    186,
    186
   ]
  },
  {
   "id": "ccitt_g3",
   "categoria": "filtro",
   "desc": "ImageMask CCITTFaxDecode G3 1-D (/K 0, T.4) con un dibujo sobre otro color.",
   "objetivo": [
    199,
    152,
    88
   ]
  },
  {
   "id": "jpeg_progresivo",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode progresiva (SOF2, gris, DC con aproximación sucesiva).",
   "objetivo": [
    60,
    60,
    60
   ]
  },
  {
   "id": "jpeg_color",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode en color (YCbCr 4:2:0, con coeficientes AC y marcadores de reinicio).",
   "objetivo": [
    176,
    149,
    199
   ]
  },
  {
   "id": "jpeg_cmyk",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode CMYK de Adobe (YCCK), invertida con /Decode y sin invertir.",
   "objetivo": [
    181,
    181,
    181
   ]
  },
  {
   "id": "jbig2_generica",
   "categoria": "JBIG2",
   "desc": "JBIG2: regiones genéricas (las cuatro plantillas, píxeles adaptativos, TPGD, MMR).",
   "objetivo": null
  },
  {
   "id": "jbig2_pagina",
   "categoria": "JBIG2",
   "desc": "JBIG2: páginas por franjas y operadores para combinar regiones.",
   "objetivo": null
  },
  {
   "id": "jbig2_semitonos",
   "categoria": "JBIG2",
   "desc": "JBIG2: semitonos (diccionarios de patrones y rejillas).",
   "objetivo": null
  },
  {
   "id": "jbig2_refinamiento",
   "categoria": "JBIG2",
   "desc": "JBIG2: regiones de refinamiento.",
   "objetivo": null
  },
  {
   "id": "jbig2_simbolos",
   "categoria": "JBIG2",
   "desc": "JBIG2: diccionarios de símbolos y regiones de texto, con codificación aritmética.",
   "objetivo": null
  },
  {
   "id": "jbig2_huffman",
   "categoria": "JBIG2",
   "desc": "JBIG2: símbolos y texto con tablas de Huffman, de serie y propias.",
   "objetivo": null
  },
  {
   "id": "jbig2_simbolos_refinados",
   "categoria": "JBIG2",
   "desc": "JBIG2: símbolos y texto con refinamiento.",
   "objetivo": null
  },
  {
   "id": "color_separation",
   "categoria": "color",
   "desc": "Espacio /Separation con alternativa DeviceRGB.",
   "objetivo": [
    67,
    116,
    235
   ]
  },
  {
   "id": "color_devicen",
   "categoria": "color",
   "desc": "Espacio /DeviceN (2 componentes) con alternativa DeviceRGB.",
   "objetivo": [
    179,
    168,
    214
   ]
  },
  {
   "id": "color_indexed",
   "categoria": "color",
   "desc": "Espacio /Indexed sobre DeviceRGB (paleta).",
   "objetivo": [
    61,
    238,
    186
   ]
  },
  {
   "id": "indexed_rango",
   "categoria": "color",
   "desc": "/Indexed con índices fuera de la paleta: vale el más cercano.",
   "objetivo": [
    86,
    108,
    174
   ]
  },
  {
   "id": "color_lab",
   "categoria": "color",
   "desc": "Espacio /Lab (CIE), gris neutro (a*=b*=0).",
   "objetivo": [
    78,
    78,
    78
   ]
  },
  {
   "id": "sombra_axial",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 2 (axial).",
   "objetivo": [
    159,
    50,
    196
   ]
  },
  {
   "id": "sombra_radial",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 3 (radial).",
   "objetivo": [
    104,
    174,
    221
   ]
  },
  {
   "id": "patron_sombreado",
   "categoria": "sombreado",
   "desc": "Patrón de sombreado (PatternType 2).",
   "objetivo": [
    28,
    52,
    156
   ]
  },
  {
   "id": "fondo_patron",
   "categoria": "sombreado",
   "desc": "/Background de un sombreado axial sin /Extend usado como patrón.",
   "objetivo": [
    26,
    68,
    217
   ]
  },
  {
   "id": "sombra_type1",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 1 (basado en función).",
   "objetivo": [
    166,
    187,
    62
   ]
  },
  {
   "id": "sombra_type4",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 4 (malla Gouraud de triángulos).",
   "objetivo": [
    233,
    196,
    36
   ]
  },
  {
   "id": "sombra_type5",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 5 (malla Gouraud reticular).",
   "objetivo": [
    205,
    202,
    120
   ]
  },
  {
   "id": "sombra_type6",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 6 (malla de parches de Coons).",
   "objetivo": [
    153,
    235,
    151
   ]
  },
  {
   "id": "sombra_type7",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 7 (malla de parches tensor).",
   "objetivo": [
    99,
    172,
    51
   ]
  },
  {
   "id": "trans_alpha",
   "categoria": "transparencia",
   "desc": "Alfa constante (ca del ExtGState).",
   "objetivo": [
    164,
    105,
    209
   ]
  },
  {
   "id": "trans_multiply",
   "categoria": "transparencia",
   "desc": "Modo de fusión Multiply.",
   "objetivo": [
    65,
    139,
    65
   ]
  },
  {
   "id": "relleno_trazo",
   "categoria": "transparencia",
   "desc": "Rellenar y trazar a la vez (B) con alfa: un solo objeto.",
   "objetivo": [
    199,
    135,
    200
   ]
  },
  {
   "id": "trans_grupo",
   "categoria": "transparencia",
   "desc": "Grupo de transparencia (/Group).",
   "objetivo": [
    153,
    20,
    175
   ]
  },
  {
   "id": "trans_softmask",
   "categoria": "transparencia",
   "desc": "Máscara suave de luminancia (SMask).",
   "objetivo": [
    95,
    71,
    183
   ]
  },
  {
   "id": "imagen_smask",
   "categoria": "transparencia",
   "desc": "Imagen con máscara suave propia (/SMask de imagen).",
   "objetivo": [
    154,
    186,
    72
   ]
  },
  {
   "id": "imagen_mask_color",
   "categoria": "transparencia",
   "desc": "Imagen con máscara por clave de color (/Mask [min max ...]).",
   "objetivo": [
    78,
    61,
    191
   ]
  },
  {
   "id": "grupo_knockout",
   "categoria": "transparencia",
   "desc": "Grupo de transparencia aislado con knockout (/K true).",
   "objetivo": [
    191,
    142,
    188
   ]
  },
  {
   "id": "grupo_no_aislado",
   "categoria": "transparencia",
   "desc": "Grupo no aislado con Multiply dentro (se funde con lo de debajo).",
   "objetivo": [
    66,
    221,
    14
   ]
  },
  {
   "id": "smask_bc",
   "categoria": "transparencia",
   "desc": "Máscara suave de luminancia con fondo /BC blanco.",
   "objetivo": [
    189,
    58,
    100
   ]
  },
  {
   "id": "smask_tr",
   "categoria": "transparencia",
   "desc": "Máscara suave con función de transferencia /TR (invierte).",
   "objetivo": [
    51,
    57,
    107
   ]
  },
  {
   "id": "fuente_type3",
   "categoria": "fuente",
   "desc": "Fuente Type3 (glifo con procedimiento propio).",
   "objetivo": [
    217,
    83,
    73
   ]
  },
  {
   "id": "fuente_truetype",
   "categoria": "fuente",
   "desc": "Fuente simple /TrueType embebida (FontFile2).",
   "objetivo": [
    59,
    144,
    226
   ]
  },
  {
   "id": "fuente_type0",
   "categoria": "fuente",
   "desc": "Fuente /Type0 CIDFontType2 embebida (Identity-H).",
   "objetivo": [
    176,
    226,
    131
   ]
  },
  {
   "id": "fuente_cff",
   "categoria": "fuente",
   "desc": "Fuente CFF/Type1C embebida (FontFile3).",
   "objetivo": [
    164,
    38,
    177
   ]
  },
  {
   "id": "fuente_type1",
   "categoria": "fuente",
   "desc": "Fuente Type1 embebida (FontFile, eexec).",
   "objetivo": [
    29,
    66,
    226
   ]
  },
  {
   "id": "fuente_estandar",
   "categoria": "fuente",
   "desc": "Fuente estándar sin incrustar (Helvetica-Bold): métricas y glifos propios.",
   "objetivo": [
    60,
    68,
    168
   ]
  },
  {
   "id": "type0_cmap",
   "categoria": "fuente",
   "desc": "Fuente /Type0 con un CMap embebido (espacio de códigos mixto).",
   "objetivo": [
    103,
    41,
    181
   ]
  },
  {
   "id": "identity_v",
   "categoria": "fuente",
   "desc": "Fuente /Type0 en escritura vertical (Identity-V, DW2 por defecto).",
   "objetivo": [
    227,
    63,
    32
   ]
  },
  {
   "id": "texto_recorte",
   "categoria": "fuente",
   "desc": "Texto en modo de recorte (7 Tr) con una fuente embebida.",
   "objetivo": [
    108,
    228,
    84
   ]
  },
  {
   "id": "recorte_solapado",
   "categoria": "fuente",
   "desc": "Recorte con texto (7 Tr) de dos glifos solapados: un solo path.",
   "objetivo": [
    142,
    21,
    24
   ]
  },
  {
   "id": "capa_oculta",
   "categoria": "capas",
   "desc": "Contenido opcional (OCG) con una capa marcada OFF.",
   "objetivo": [
    157,
    18,
    93
   ]
  },
  {
   "id": "ocmd",
   "categoria": "capas",
   "desc": "Contenido opcional con diccionarios de pertenencia (OCMD, /AnyOn y /AllOn).",
   "objetivo": [
    85,
    210,
    20
   ]
  },
  {
   "id": "imagen_inline",
   "categoria": "estructura",
   "desc": "Imagen en línea BI/ID/EI.",
   "objetivo": [
    185,
    61,
    110
   ]
  },
  {
   "id": "form_xobject",
   "categoria": "estructura",
   "desc": "Form XObject invocado con Do.",
   "objetivo": [
    32,
    226,
    182
   ]
  },
  {
   "id": "anotacion_ap",
   "categoria": "estructura",
   "desc": "Anotación /Ink con apariencia (/AP), escalada a su /Rect, y otra oculta (/F 2).",
   "objetivo": [
    162,
    238,
    214
   ]
  },
  {
   "id": "texto_patron",
   "categoria": "fuente",
   "desc": "Texto (TrueType embebida) rellenado con un patrón de teselado.",
   "objetivo": [
    161,
    41,
    157
   ]
  },
  {
   "id": "patron_teselado",
   "categoria": "estructura",
   "desc": "Patrón de teselado (PatternType 1).",
   "objetivo": [
    185,
    41,
    106
   ]
  },
  {
   "id": "cropbox",
   "categoria": "estructura",
   "desc": "Página con /CropBox menor que la /MediaBox y descentrada.",
   "objetivo": [
    47,
    194,
    109
   ]
  },
  {
   "id": "bx_ex",
   "categoria": "estructura",
   "desc": "Operadores desconocidos dentro de BX/EX (se ignoran).",
   "objetivo": [
    229,
    161,
    151
   ]
  },
  {
   "id": "cifrado_rc4",
   "categoria": "estructura",
   "desc": "PDF cifrado con RC4 de 128 bits (/V 2 /R 3, contraseña de usuario vacía).",
   "objetivo": [
    154,
    114,
    31
   ]
  },
  {
   "id": "cifrado_aes",
   "categoria": "estructura",
   "desc": "PDF cifrado con AES-128 (/V 4 /R 4, /AESV2, contraseña de usuario vacía).",
   "objetivo": [
    205,
    131,
    23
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
   "nombre": "KriptaPDF The Fellowship of the Ring",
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
   "nombre": "Churro (con chocolate) 2 (PHP 8.6.0)",
   "nota": "PHP sin extensiones de dibujo: se escribe su propio código máquina",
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
   "nombre": "centollo-pdf 1.3.0",
   "nota": "motor propio en Rust, rasterizado en CPU",
   "autor": "kudedev",
   "emoji": null
  },
  {
   "id": "tinta",
   "nombre": "tinta 0.4.0",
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
   "nombre": "reader-core 0.3.0",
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
   "nombre": "parrocha 0.1.12",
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
   "nombre": "ZigZagPdf 0.1.2",
   "nota": "motor propio en Zig",
   "autor": "Somaliadreams",
   "emoji": null
  },
  {
   "id": "legio",
   "nombre": "Legio 0.1.0",
   "nota": "motor propio en C, con MuPDF de reserva",
   "autor": "CarlosCaoLopez",
   "emoji": null
  },
  {
   "id": "solstice",
   "nombre": "Solstice 0.1.0",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "cavearr",
   "emoji": null
  },
  {
   "id": "colibri",
   "nombre": "Colibrí 1.2.1",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "albumon",
   "emoji": null
  }
 ],
 "resultados": {
  "pdfium": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 42.0,
    "medio": [
     126,
     202,
     184
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     86,
     188
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     184,
     144,
     208
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     67,
     67,
     67
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     175,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     84,
     84
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 45.7,
    "medio": [
     148,
     155,
     202
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     194,
     192,
     193
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     221,
     145,
     33
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     94,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     51,
     123,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     135,
     199
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     91,
     211,
     73
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     96,
     94
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.7,
    "medio": [
     117,
     83,
     70
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     54,
     14,
     206
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     40,
     65
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     205,
     15
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ]
   }
  },
  "mupdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     25,
     116,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     229,
     224,
     82
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     57,
     95,
     33
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     94,
     240,
     65
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     51,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     114,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     157,
     44,
     31
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     163,
     86,
     187
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     87,
     186
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     184,
     144,
     208
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     67,
     67,
     67
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 1.0,
    "medio": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.64,
    "medio": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     154,
     174,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     44,
     83,
     83
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     192,
     192,
     192
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     190,
     235,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     159,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     59,
     69,
     174
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     221,
     145,
     33
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     144,
     93,
     35
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     51,
     123,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     135,
     199
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     224,
     34,
     108
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     90,
     210,
     73
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     96,
     94
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     201,
     186,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     55,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     54,
     14,
     205
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     71,
     81,
     53
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     177,
     40,
     63
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     225,
     197,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     82,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     153,
     76,
     24
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     61,
     109,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     189,
     116,
     26
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     229,
     108,
     91
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     172,
     27,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     78,
     158,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.7,
    "medio": [
     220,
     27,
     31
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     180,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     172,
     184
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     164
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     86,
     186,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     206,
     33,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     116,
     204,
     15
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ]
   }
  },
  "asscii": {
   "base_devicergb": {
    "clase": "mal",
    "dif": 21.2,
    "medio": [
     65,
     122,
     0
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 82.7,
    "medio": [
     129,
     203,
     209
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 94.5,
    "medio": [
     75,
     158,
     238
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 78.5,
    "medio": [
     78,
     240,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 9.4,
    "medio": [
     78,
     240,
     78
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 3.5,
    "medio": [
     43,
     43,
     43
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 12.9,
    "medio": [
     130,
     246,
     246
    ]
   },
   "filtro_lzw": {
    "clase": "mal",
    "dif": 20.5,
    "medio": [
     150,
     65,
     65
    ]
   },
   "filtro_flate_pred": {
    "clase": "mal",
    "dif": 20.3,
    "medio": [
     122,
     63,
     63
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 5.7,
    "medio": [
     162,
     76,
     192
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 1.1,
    "medio": [
     197,
     197,
     197
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 6.4,
    "medio": [
     162,
     76,
     192
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 1.8,
    "medio": [
     210,
     210,
     210
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     184,
     147,
     208
    ]
   },
   "jpeg_cmyk": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_generica": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_pagina": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_semitonos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_refinamiento": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_simbolos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_huffman": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_simbolos_refinados": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "color_separation": {
    "clase": "bien",
    "dif": 6.3,
    "medio": [
     160,
     168,
     240
    ]
   },
   "color_devicen": {
    "clase": "mal",
    "dif": 16.7,
    "medio": [
     74,
     74,
     74
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 10.0,
    "medio": [
     130,
     210,
     246
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 12.2,
    "medio": [
     111,
     113,
     168
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 4.1,
    "medio": [
     197,
     197,
     197
    ]
   },
   "sombra_axial": {
    "clase": "mal",
    "dif": 17.4,
    "medio": [
     206,
     246,
     84
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 5.9,
    "medio": [
     168,
     160,
     77
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 7.9,
    "medio": [
     65,
     65,
     190
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 80.8,
    "medio": [
     158,
     127,
     75
    ]
   },
   "sombra_type1": {
    "clase": "mal",
    "dif": 20.8,
    "medio": [
     208,
     160,
     0
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 10.8,
    "medio": [
     77,
     240,
     0
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 6.6,
    "medio": [
     160,
     200,
     77
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 10.8,
    "medio": [
     0,
     208,
     200
    ]
   },
   "sombra_type7": {
    "clase": "mal",
    "dif": 19.1,
    "medio": [
     77,
     240,
     160
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 12.3,
    "medio": [
     151,
     94,
     66
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 9.3,
    "medio": [
     66,
     123,
     66
    ]
   },
   "relleno_trazo": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "trans_grupo": {
    "clase": "mal",
    "dif": 17.1,
    "medio": [
     231,
     66,
     123
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 9.6,
    "medio": [
     77,
     200,
     77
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
    "dif": 59.0,
    "medio": [
     191,
     0,
     231
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 9.2,
    "medio": [
     60,
     75,
     63
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 12.0,
    "medio": [
     190,
     65,
     65
    ]
   },
   "fuente_type3": {
    "clase": "mal",
    "dif": 86.3,
    "medio": [
     255,
     255,
     255
    ]
   },
   "fuente_truetype": {
    "clase": "mal",
    "dif": 79.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "fuente_type0": {
    "clase": "mal",
    "dif": 170.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "fuente_cff": {
    "clase": "mal",
    "dif": 179.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "fuente_type1": {
    "clase": "mal",
    "dif": 104.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 85.0,
    "medio": [
     203,
     0,
     151
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 112.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 88.6,
    "medio": [
     163,
     203,
     169
    ]
   },
   "texto_recorte": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "recorte_solapado": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 15.0,
    "medio": [
     75,
     158,
     198
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 126.6,
    "medio": [
     230,
     65,
     65
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 10.0,
    "medio": [
     75,
     198,
     75
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 11.9,
    "medio": [
     170,
     246,
     130
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 8.5,
    "medio": [
     186,
     185,
     185
    ]
   },
   "texto_patron": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 10.3,
    "medio": [
     77,
     200,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 12.8,
    "medio": [
     203,
     66,
     163
    ]
   },
   "bx_ex": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 11.4,
    "medio": [
     160,
     168,
     200
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 13.1,
    "medio": [
     202,
     0,
     65
    ]
   }
  },
  "sumatrapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     25,
     116,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     229,
     224,
     82
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     57,
     95,
     33
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     94,
     240,
     65
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     51,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     114,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     157,
     44,
     31
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     163,
     86,
     187
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     87,
     186
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     184,
     144,
     208
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     67,
     67,
     67
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 1.0,
    "medio": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.64,
    "medio": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     154,
     174,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     44,
     83,
     83
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     192,
     192,
     192
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     190,
     235,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     159,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     59,
     69,
     174
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     221,
     145,
     33
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     144,
     93,
     35
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     51,
     123,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     135,
     199
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     224,
     34,
     108
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     90,
     210,
     73
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     96,
     94
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     201,
     186,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     55,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     54,
     14,
     205
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     71,
     81,
     53
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     177,
     40,
     63
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     225,
     197,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     82,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     153,
     76,
     24
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     61,
     109,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     189,
     116,
     26
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     229,
     108,
     91
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     172,
     27,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     78,
     158,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.7,
    "medio": [
     220,
     27,
     31
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     180,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     172,
     184
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     86,
     186,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     206,
     33,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     116,
     204,
     15
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ]
   }
  },
  "pdfjs": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 92.7,
    "medio": [
     44,
     166,
     227
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 77.5,
    "medio": [
     52,
     146,
     144
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     166,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     184,
     144,
     208
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 6.4,
    "medio": [
     71,
     71,
     75
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     175,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     84,
     84
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 7.0,
    "medio": [
     186,
     186,
     186
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     94,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     124,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.3,
    "medio": [
     100,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     200,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     15,
     206
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     40,
     65
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     159,
     73
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     205,
     15
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ]
   }
  },
  "pdfkit": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 113.0,
    "medio": [
     37,
     58,
     141
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     86,
     187
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     184,
     143,
     208
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     66,
     67,
     66
    ]
   },
   "jbig2_generica": {
    "clase": "mal",
    "dif": 1.76,
    "medio": null,
    "casillas": [
     21,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 6.42,
    "medio": null,
    "casillas": [
     9,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.94,
    "medio": null,
    "casillas": [
     11,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "casillas": [
     18,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "casillas": [
     4,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     175,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     84,
     84
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 45.2,
    "medio": [
     178,
     139,
     187
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     194,
     192,
     192
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     94,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     124,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.3,
    "medio": [
     100,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     91,
     211,
     73
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     200,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.7,
    "medio": [
     117,
     83,
     70
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 58.7,
    "medio": [
     185,
     26,
     240
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     40,
     65
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.0,
    "medio": [
     220,
     28,
     32
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     205,
     15
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ]
   }
  },
  "poppler": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 92.7,
    "medio": [
     44,
     166,
     227
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     184,
     144,
     208
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     67,
     67,
     67
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "casillas": [
     9,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.95,
    "medio": null,
    "casillas": [
     11,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.43,
    "medio": null,
    "casillas": [
     18,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "casillas": [
     8,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 1.12,
    "medio": null,
    "casillas": [
     22,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     175,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     84,
     84
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 81.8,
    "medio": [
     20,
     28,
     74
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
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     94,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     51,
     123,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 78.0,
    "medio": [
     100,
     72,
     128
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     91,
     211,
     73
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     96,
     94
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.3,
    "medio": [
     117,
     82,
     70
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     54,
     14,
     206
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     71,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     40,
     65
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     53,
     157,
     164
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     87,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     205,
     15
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ]
   }
  },
  "ghostscript": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     166,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     184,
     144,
     208
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     67,
     67,
     67
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 0.99,
    "medio": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     175,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     84,
     84
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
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
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     124,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     135,
     200
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     173,
     56,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     15,
     206
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     40,
     65
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     79,
     158,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     164
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     205,
     15
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ]
   }
  },
  "xpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 92.7,
    "medio": [
     44,
     166,
     227
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     184,
     144,
     208
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     66,
     66,
     66
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "mal",
    "dif": 12.7,
    "medio": null,
    "casillas": [
     6,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "casillas": [
     9,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.96,
    "medio": null,
    "casillas": [
     11,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "casillas": [
     18,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "casillas": [
     8,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 1.11,
    "medio": null,
    "casillas": [
     22,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     175,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     84,
     84
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 7.0,
    "medio": [
     186,
     186,
     186
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     94,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     51,
     123,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 78.0,
    "medio": [
     100,
     72,
     128
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     91,
     211,
     73
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     96,
     94
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     172,
     55,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     54,
     14,
     206
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     40,
     65
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     205,
     15
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ]
   }
  },
  "puntillista": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     25,
     116,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     229,
     224,
     82
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     57,
     95,
     33
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     94,
     240,
     65
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     51,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     114,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     157,
     44,
     31
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     163,
     86,
     187
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     87,
     186
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     184,
     144,
     208
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     67,
     67,
     67
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 1.0,
    "medio": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.64,
    "medio": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     154,
     174,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     44,
     83,
     83
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     192,
     192,
     192
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     190,
     235,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     159,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     59,
     69,
     174
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     221,
     145,
     33
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     144,
     93,
     35
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     51,
     123,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     135,
     199
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     224,
     34,
     108
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     90,
     210,
     73
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     96,
     94
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     201,
     186,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     55,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     54,
     14,
     205
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     71,
     81,
     53
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     177,
     40,
     63
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     225,
     197,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     82,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     153,
     76,
     24
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     61,
     109,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     189,
     116,
     26
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     229,
     108,
     91
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     172,
     27,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     78,
     158,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.7,
    "medio": [
     220,
     27,
     31
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     180,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     172,
     184
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     164
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     86,
     186,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     206,
     33,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     116,
     204,
     15
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ]
   }
  },
  "laminapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 92.7,
    "medio": [
     44,
     166,
     227
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 113.0,
    "medio": [
     37,
     58,
     141
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     86,
     187
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     184,
     143,
     207
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     66,
     66,
     66
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 6.97,
    "medio": null,
    "casillas": [
     8,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     175,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     84,
     84
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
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
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     144,
     94,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     124,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 78.3,
    "medio": [
     99,
     72,
     128
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     91,
     211,
     73
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     96,
     94
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 6.1,
    "medio": [
     195,
     177,
     123
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     172,
     55,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     15,
     206
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     40,
     65
    ]
   },
   "fuente_type3": {
    "clase": "mal",
    "dif": 49.5,
    "medio": [
     243,
     231,
     181
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 37.7,
    "medio": [
     42,
     226,
     82
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     205,
     15
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ]
   }
  },
  "kret-pdf-engine": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 113.0,
    "medio": [
     37,
     58,
     141
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     165,
     87,
     188
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     184,
     143,
     207
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 45.6,
    "medio": [
     20,
     20,
     20
    ]
   },
   "jbig2_generica": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "casillas": [
     0,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "casillas": [
     0,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "casillas": [
     0,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "casillas": [
     0,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "casillas": [
     0,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "casillas": [
     0,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "casillas": [
     0,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     175,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     84,
     84
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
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
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 75.7,
    "medio": [
     147,
     124,
     68
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "mal",
    "dif": 150.0,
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
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "mal",
    "dif": 109.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "sombra_type7": {
    "clase": "mal",
    "dif": 110.3,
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
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     124,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 6.0,
    "medio": [
     195,
     177,
     123
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.7,
    "medio": [
     117,
     83,
     70
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 58.7,
    "medio": [
     185,
     26,
     240
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     40,
     65
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "mal",
    "dif": 59.0,
    "medio": [
     210,
     250,
     243
    ]
   },
   "fuente_type0": {
    "clase": "mal",
    "dif": 162.2,
    "medio": [
     250,
     247,
     244
    ]
   },
   "fuente_cff": {
    "clase": "mal",
    "dif": 171.4,
    "medio": [
     246,
     248,
     246
    ]
   },
   "fuente_type1": {
    "clase": "mal",
    "dif": 99.9,
    "medio": [
     244,
     254,
     252
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 106.9,
    "medio": [
     254,
     248,
     248
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 88.9,
    "medio": [
     161,
     196,
     175
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 37.7,
    "medio": [
     42,
     226,
     82
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 77.3,
    "medio": [
     63,
     99,
     32
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.0,
    "medio": [
     220,
     28,
     32
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 79.7,
    "medio": [
     178,
     232,
     27
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 98.3,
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
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "mal",
    "dif": 105.7,
    "medio": [
     240,
     66,
     70
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 77.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 152.7,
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
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 80.7,
    "medio": [
     143,
     208,
     222
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 92.7,
    "medio": [
     44,
     166,
     227
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 84.0,
    "medio": [
     68,
     234,
     147
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "mal",
    "dif": 47.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     184,
     143,
     207
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 43.9,
    "medio": [
     0,
     33,
     33
    ]
   },
   "jbig2_generica": {
    "clase": "mal",
    "dif": 3.28,
    "medio": null,
    "casillas": [
     0,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "mal",
    "dif": 0.94,
    "medio": null,
    "casillas": [
     0,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 1.02,
    "medio": null,
    "casillas": [
     0,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 1.16,
    "medio": null,
    "casillas": [
     0,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 6.12,
    "medio": null,
    "casillas": [
     0,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 12.7,
    "medio": null,
    "casillas": [
     0,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 0.7,
    "medio": null,
    "casillas": [
     0,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     175,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     84,
     84
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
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
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 75.7,
    "medio": [
     147,
     124,
     68
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     94,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     124,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.3,
    "medio": [
     100,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "mal",
    "dif": 73.3,
    "medio": [
     146,
     185,
     173
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 83.3,
    "medio": [
     128,
     80,
     52
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.7,
    "medio": [
     117,
     83,
     70
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 58.7,
    "medio": [
     185,
     26,
     240
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 43.3,
    "medio": [
     19,
     148,
     65
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 38.0,
    "medio": [
     218,
     25,
     125
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     209,
     22,
     157
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 112.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 92.0,
    "medio": [
     161,
     202,
     178
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 37.7,
    "medio": [
     42,
     226,
     82
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.0,
    "medio": [
     220,
     28,
     32
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 79.7,
    "medio": [
     178,
     232,
     27
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 46.3,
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
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     205,
     15
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 77.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 152.7,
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
     198,
     197,
     50
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     182,
     190
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     205,
     224
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     223,
     65
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     102,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     37,
     208
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     102,
     70
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     200,
     150,
     86
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     186,
     186
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     152,
     88
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     176,
     148,
     198
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     181,
     181
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     67,
     116,
     235
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     168,
     214
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     238,
     186
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     50,
     196
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     174,
     221
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     52,
     156
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     68,
     217
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     187,
     62
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     196,
     36
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     205,
     202,
     120
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     235,
     151
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     172,
     51
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     105,
     209
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     139,
     65
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     20,
     175
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     95,
     71,
     183
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     186,
     72
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 9.0,
    "medio": [
     85,
     77,
     187
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     142,
     188
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     221,
     14
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     189,
     58,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     57,
     107
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     83,
     73
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     59,
     144,
     226
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     226,
     131
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     38,
     177
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     66,
     226
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     68,
     168
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     103,
     41,
     181
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     63,
     32
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     108,
     228,
     84
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     18,
     93
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     210,
     20
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     61,
     110
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     226,
     182
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     162,
     238,
     214
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     161,
     42,
     158
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     41,
     106
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     194,
     109
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     161,
     151
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     114,
     31
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     205,
     131,
     23
    ]
   }
  },
  "quijote": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     25,
     116,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     229,
     224,
     82
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     57,
     95,
     33
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     94,
     240,
     65
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     51,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     114,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     157,
     44,
     31
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     163,
     86,
     187
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     87,
     186
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     184,
     144,
     208
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     67,
     67,
     67
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 1.0,
    "medio": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.64,
    "medio": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     154,
     174,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     44,
     83,
     83
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     192,
     192,
     192
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     190,
     235,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     159,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     59,
     69,
     174
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     221,
     145,
     33
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     144,
     93,
     35
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     51,
     123,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     135,
     199
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     224,
     34,
     108
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     90,
     210,
     73
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     96,
     94
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     201,
     186,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     55,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     54,
     14,
     205
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     71,
     81,
     53
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     177,
     40,
     63
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     225,
     197,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     82,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     153,
     76,
     24
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     61,
     109,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     189,
     116,
     26
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     229,
     108,
     91
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     172,
     27,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     78,
     158,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 77.7,
    "medio": [
     63,
     99,
     31
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.7,
    "medio": [
     220,
     27,
     31
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     180,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     172,
     184
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     53,
     156,
     164
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     206,
     33,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     116,
     204,
     15
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ]
   }
  },
  "sioyek": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     25,
     116,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     229,
     224,
     82
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     57,
     95,
     33
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 84.3,
    "medio": [
     68,
     234,
     146
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     94,
     240,
     65
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     51,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     114,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     157,
     44,
     31
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     163,
     86,
     187
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     87,
     186
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     184,
     144,
     208
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     67,
     67,
     67
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 1.0,
    "medio": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.64,
    "medio": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     154,
     174,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     44,
     83,
     83
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     192,
     192,
     192
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     190,
     235,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     159,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     59,
     69,
     174
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     221,
     145,
     33
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     144,
     93,
     35
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     51,
     123,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     135,
     199
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     224,
     34,
     108
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     90,
     210,
     73
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     96,
     94
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     201,
     186,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     55,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     54,
     14,
     205
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     71,
     81,
     53
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 37.7,
    "medio": [
     217,
     24,
     124
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     225,
     197,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     82,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     153,
     76,
     24
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     61,
     109,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     189,
     116,
     26
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     229,
     108,
     91
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     172,
     27,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     78,
     158,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.7,
    "medio": [
     220,
     27,
     31
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     180,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     172,
     184
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     52,
     156,
     164
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     85,
     186,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     206,
     33,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     116,
     204,
     15
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ]
   }
  },
  "churro": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     238,
     91
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     46,
     229
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     82,
     37
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     168
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     111,
     161,
     42
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     15,
     164
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     131,
     29,
     222
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     124,
     70,
     204
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     123,
     71,
     204
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     56,
     56,
     56
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     174,
     160,
     195
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     193,
     193,
     193
    ]
   },
   "jbig2_generica": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_pagina": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_semitonos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_refinamiento": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_simbolos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_huffman": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_simbolos_refinados": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     130,
     231
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     32,
     92
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     44,
     175
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     119,
     35
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     203,
     237
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     52,
     22
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     181,
     209
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     108,
     116,
     16
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     52,
     102
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     93,
     107
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     167,
     18,
     35
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     216,
     233
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     81,
     186
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     113,
     83
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     168,
     174,
     177
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     88,
     188,
     90
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     104,
     52
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     46,
     71
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     107,
     166,
     216
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     167,
     74
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     135,
     183
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     69,
     190
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     24,
     39
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     56,
     89
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     130,
     219
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     172,
     186
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     233,
     34
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     121,
     33,
     51
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     73,
     53
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     46,
     188
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     111,
     28,
     174
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     93,
     215
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     182,
     48
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     214,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     129,
     198,
     16
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     57,
     64
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     72,
     48,
     127
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     158,
     177,
     229
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     143,
     198
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     120,
     36
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     203,
     228
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     173,
     53
    ]
   }
  },
  "anacleto": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 92.7,
    "medio": [
     44,
     166,
     227
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ]
   },
   "jpeg_color": {
    "clase": "mal",
    "dif": 45.5,
    "medio": [
     163,
     170,
     118
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 66.0,
    "medio": [
     0,
     0,
     0
    ]
   },
   "jbig2_generica": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "casillas": [
     0,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "casillas": [
     0,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "casillas": [
     0,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "casillas": [
     0,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "casillas": [
     0,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "casillas": [
     0,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "casillas": [
     0,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     175,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     84,
     84
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 81.8,
    "medio": [
     20,
     28,
     74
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
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 75.7,
    "medio": [
     147,
     124,
     68
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     26,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     42,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     94,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     124,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 78.3,
    "medio": [
     99,
     72,
     128
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     200,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.3,
    "medio": [
     117,
     83,
     69
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     15,
     206
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 43.3,
    "medio": [
     19,
     148,
     65
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 38.0,
    "medio": [
     218,
     25,
     125
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 112.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 92.0,
    "medio": [
     161,
     202,
     178
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "mal",
    "dif": 51.3,
    "medio": [
     143,
     124,
     74
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.0,
    "medio": [
     220,
     28,
     32
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 79.7,
    "medio": [
     178,
     232,
     27
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 46.3,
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
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     205,
     15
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
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "mal",
    "dif": 80.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     184,
     143,
     207
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 65.9,
    "medio": [
     0,
     0,
     0
    ]
   },
   "jbig2_generica": {
    "clase": "mal",
    "dif": 6.09,
    "medio": null,
    "casillas": [
     0,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "mal",
    "dif": 6.36,
    "medio": null,
    "casillas": [
     0,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 6.21,
    "medio": null,
    "casillas": [
     0,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 6.21,
    "medio": null,
    "casillas": [
     0,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 6.09,
    "medio": null,
    "casillas": [
     0,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 6.36,
    "medio": null,
    "casillas": [
     0,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 6.09,
    "medio": null,
    "casillas": [
     0,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     175,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     84,
     84
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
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
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 75.7,
    "medio": [
     147,
     124,
     68
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     124,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 83.3,
    "medio": [
     128,
     80,
     52
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.7,
    "medio": [
     118,
     83,
     71
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     15,
     206
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     40,
     65
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 92.0,
    "medio": [
     161,
     202,
     178
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "mal",
    "dif": 51.3,
    "medio": [
     143,
     124,
     74
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 79.7,
    "medio": [
     178,
     232,
     27
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     53,
     156,
     164
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     205,
     15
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
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 84.0,
    "medio": [
     68,
     234,
     147
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     166,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     184,
     144,
     208
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     67,
     66,
     66
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     175,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     84,
     84
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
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
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     95,
     37
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     124,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     200,
     97,
     96
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 30.0,
    "medio": [
     118,
     84,
     71
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 58.7,
    "medio": [
     185,
     26,
     240
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     179,
     41,
     65
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     53,
     156,
     164
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     205,
     15
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ]
   }
  },
  "onlyoffice": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 92.7,
    "medio": [
     44,
     166,
     227
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 84.0,
    "medio": [
     68,
     234,
     147
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 7.0,
    "medio": [
     166,
     97,
     198
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 7.3,
    "medio": [
     167,
     97,
     197
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     184,
     143,
     207
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     66,
     66,
     66
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "cierre",
    "dif": null,
    "medio": null
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.96,
    "medio": null,
    "casillas": [
     11,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "casillas": [
     18,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "casillas": [
     8,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 1.11,
    "medio": null,
    "casillas": [
     22,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     175,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     84,
     84
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 7.0,
    "medio": [
     186,
     186,
     186
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     68,
     231,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     147,
     193,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     25,
     211,
     196
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 1.1,
    "medio": [
     41,
     224,
     166
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     144,
     94,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     124,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     91,
     211,
     73
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     96,
     94
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 6.1,
    "medio": [
     195,
     177,
     123
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.0,
    "medio": [
     119,
     83,
     70
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 58.7,
    "medio": [
     185,
     26,
     240
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 43.3,
    "medio": [
     19,
     148,
     65
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 38.0,
    "medio": [
     217,
     24,
     125
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     78,
     158,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     163
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     205,
     15
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ]
   }
  },
  "galgo": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 113.0,
    "medio": [
     37,
     58,
     141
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
     110,
     31,
     46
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
   "jbig2_generica": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_pagina": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_semitonos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_refinamiento": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_simbolos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_huffman": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_simbolos_refinados": {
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
   "indexed_rango": {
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
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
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
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     124,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     187,
     122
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
     15,
     206
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     40,
     65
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
   "recorte_solapado": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 77.3,
    "medio": [
     63,
     99,
     32
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.0,
    "medio": [
     220,
     28,
     32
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
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 79.7,
    "medio": [
     178,
     232,
     27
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
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     205,
     15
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
     198,
     197,
     50
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     182,
     190
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 84.0,
    "medio": [
     68,
     234,
     147
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     205,
     224
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     223,
     65
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     102,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     37,
     208
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     102,
     70
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     200,
     150,
     86
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     186,
     186
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     199,
     152,
     88
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     176,
     149,
     199
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     181,
     181,
     181
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     67,
     116,
     235
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     168,
     214
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     238,
     186
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     50,
     196
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     174,
     221
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     52,
     156
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     68,
     217
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     187,
     62
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     196,
     36
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     205,
     202,
     120
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     235,
     151
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     172,
     51
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     105,
     209
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     139,
     65
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     20,
     175
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     95,
     70,
     183
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     186,
     72
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     61,
     191
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     142,
     188
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     221,
     14
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     189,
     58,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     57,
     107
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     83,
     73
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     59,
     144,
     226
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     226,
     131
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     38,
     177
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     66,
     226
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     68,
     168
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     103,
     41,
     181
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     63,
     32
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     109,
     228,
     85
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     18,
     93
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     210,
     20
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     61,
     110
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     226,
     182
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     162,
     238,
     214
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     161,
     42,
     158
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     41,
     106
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     194,
     109
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     161,
     151
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     114,
     31
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     205,
     131,
     23
    ]
   }
  },
  "tinta": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     238,
     91
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 107.0,
    "medio": [
     90,
     163,
     161
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 92.7,
    "medio": [
     44,
     166,
     227
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 84.0,
    "medio": [
     68,
     234,
     147
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     82,
     37
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     168
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     111,
     161,
     42
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     15,
     164
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     131,
     29,
     222
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     123,
     70,
     203
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     123,
     71,
     203
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     56,
     56,
     56
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     174,
     160,
     195
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     193,
     193,
     193
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 1.0,
    "medio": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.64,
    "medio": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     216,
     129,
     230
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     29,
     31,
     91
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     44,
     175
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     109,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     61,
     119,
     34
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     77,
     203,
     236
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     51,
     22
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     225,
     180,
     209
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     108,
     116,
     16
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     52,
     102
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     93,
     107
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     167,
     18,
     35
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     216,
     233
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     81,
     186
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     113,
     83
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     167,
     173,
     177
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     88,
     189,
     90
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     58,
     103,
     52
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     140,
     45,
     71
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     105,
     164,
     215
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     42,
     167,
     73
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     135,
     183
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 31.0,
    "medio": [
     198,
     113,
     152
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     178,
     24,
     38
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     56,
     89
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     44,
     129,
     218
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     183,
     172,
     185
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     233,
     33
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     121,
     32,
     51
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     159,
     72,
     52
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     17,
     45,
     187
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     111,
     28,
     172
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     93,
     215
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 72.7,
    "medio": [
     45,
     215,
     182
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     214,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     129,
     198,
     16
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 76.7,
    "medio": [
     163,
     108,
     29
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     73,
     48,
     127
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     158,
     177,
     229
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     143,
     198
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     120,
     36
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 94.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 151.7,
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
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     165,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     184,
     144,
     208
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     66,
     66,
     66
    ]
   },
   "jbig2_generica": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_pagina": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_semitonos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_refinamiento": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_simbolos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_huffman": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_simbolos_refinados": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     175,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     84,
     84
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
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
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     227,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     124,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     56,
     65
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     15,
     206
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     40,
     65
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     28,
     87
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     54,
     157,
     164
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     87,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     205,
     15
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ]
   }
  },
  "gopdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 113.0,
    "medio": [
     37,
     58,
     141
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "mal",
    "dif": 58.0,
    "medio": [
     236,
     132,
     131
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "mal",
    "dif": 57.3,
    "medio": [
     236,
     132,
     131
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     184,
     143,
     207
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     66,
     66,
     66
    ]
   },
   "jbig2_generica": {
    "clase": "mal",
    "dif": 6.1,
    "medio": null,
    "casillas": [
     0,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "mal",
    "dif": 6.36,
    "medio": null,
    "casillas": [
     0,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 6.21,
    "medio": null,
    "casillas": [
     0,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 6.21,
    "medio": null,
    "casillas": [
     0,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 6.1,
    "medio": null,
    "casillas": [
     0,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 6.36,
    "medio": null,
    "casillas": [
     0,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 6.1,
    "medio": null,
    "casillas": [
     0,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     175,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     84,
     84
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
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
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 75.7,
    "medio": [
     147,
     124,
     68
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     124,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 83.3,
    "medio": [
     128,
     80,
     52
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.7,
    "medio": [
     118,
     83,
     71
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 58.7,
    "medio": [
     185,
     26,
     240
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     40,
     65
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 28.5,
    "medio": [
     196,
     84,
     72
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 112.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 92.0,
    "medio": [
     161,
     202,
     178
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 37.7,
    "medio": [
     42,
     226,
     82
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 79.7,
    "medio": [
     178,
     232,
     27
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     164
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     205,
     15
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 77.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 152.7,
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
     219,
     238,
     91
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     46,
     229
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     82,
     37
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     168
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     111,
     161,
     42
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     15,
     164
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     131,
     29,
     222
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     124,
     70,
     204
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     123,
     71,
     204
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     56,
     56,
     56
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     174,
     160,
     195
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     193,
     193,
     193
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "casillas": [
     18,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "casillas": [
     8,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     130,
     231
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     32,
     92
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     44,
     175
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     119,
     35
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     203,
     237
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     52,
     22
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     181,
     209
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     108,
     116,
     16
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     52,
     102
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     93,
     107
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     167,
     18,
     35
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     216,
     233
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     81,
     186
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     113,
     83
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     168,
     174,
     177
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     89,
     188,
     91
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     59,
     104,
     52
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     46,
     71
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     107,
     166,
     216
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     167,
     74
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     135,
     183
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     209,
     70,
     190
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     24,
     39
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     56,
     89
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     130,
     219
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     172,
     186
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     233,
     34
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     121,
     33,
     51
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     73,
     53
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     46,
     188
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     111,
     28,
     174
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     93,
     215
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     182,
     48
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     214,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     129,
     198,
     16
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     57,
     64
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     72,
     48,
     127
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     158,
     177,
     229
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     143,
     198
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     120,
     36
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     203,
     228
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     173,
     53
    ]
   }
  },
  "cotapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     225,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 113.0,
    "medio": [
     37,
     58,
     141
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     164,
     87,
     188
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     166,
     87,
     187
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     208,
     208
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     184,
     144,
     208
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     67,
     67,
     67
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.86,
    "medio": null,
    "casillas": [
     13,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 1.45,
    "medio": null,
    "casillas": [
     18,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 4.07,
    "medio": null,
    "casillas": [
     8,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 1.45,
    "medio": null,
    "casillas": [
     22,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     175,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     84,
     84
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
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
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 75.7,
    "medio": [
     147,
     124,
     68
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     124,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     96,
     95
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     202,
     187,
     122
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.7,
    "medio": [
     118,
     84,
     70
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     15,
     206
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     82,
     54
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     40,
     65
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     117,
     27
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     108,
     92
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 92.0,
    "medio": [
     161,
     202,
     178
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     159,
     72
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     46,
     217
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     172,
     185
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     164
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     34,
     165
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     205,
     15
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     181,
     206
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     25,
     72
    ]
   }
  },
  "parrocha": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     197,
     50
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     182,
     190
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     205,
     224
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     223,
     65
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     102,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     37,
     208
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     102,
     70
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     200,
     150,
     86
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     186,
     186
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     152,
     88
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     176,
     149,
     199
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     181,
     181
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     67,
     116,
     235
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     168,
     214
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     238,
     186
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     50,
     196
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     174,
     221
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     52,
     156
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     68,
     217
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     187,
     62
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     196,
     36
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     205,
     202,
     120
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     235,
     151
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     172,
     51
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     105,
     209
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     139,
     65
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     20,
     175
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     95,
     70,
     183
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     186,
     72
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     61,
     191
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     142,
     188
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     221,
     14
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     189,
     58,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     57,
     107
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     83,
     73
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     59,
     144,
     226
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     226,
     131
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     38,
     177
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     66,
     226
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     68,
     168
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     103,
     41,
     181
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     63,
     32
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     108,
     228,
     84
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     18,
     93
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     210,
     20
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     61,
     110
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     226,
     182
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     162,
     238,
     214
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     161,
     42,
     158
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     41,
     106
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     194,
     109
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     161,
     151
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     114,
     31
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     205,
     131,
     23
    ]
   }
  },
  "goodhartpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     117,
     19
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 80.7,
    "medio": [
     143,
     208,
     222
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 92.7,
    "medio": [
     44,
     166,
     227
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 84.0,
    "medio": [
     68,
     234,
     147
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     240,
     66
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     42,
     42
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     240,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     44,
     32
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     110,
     31,
     46
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     165,
     87,
     188
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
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
    "dif": 0.2,
    "medio": [
     184,
     144,
     208
    ]
   },
   "jpeg_cmyk": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_generica": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_pagina": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_semitonos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_refinamiento": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_simbolos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_huffman": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jbig2_simbolos_refinados": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     175,
     234
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     84,
     84
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     224,
     239
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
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
     190,
     236,
     57
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     160,
     69
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     69,
     175
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 75.7,
    "medio": [
     147,
     124,
     68
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     145,
     34
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     232,
     15
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     148,
     194,
     79
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     25,
     213,
     198
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     226,
     167
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     95,
     36
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     124,
     54
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     35,
     109
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     211,
     74
    ]
   },
   "imagen_smask": {
    "clase": "mal",
    "dif": 73.3,
    "medio": [
     146,
     185,
     173
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 83.3,
    "medio": [
     128,
     80,
     52
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.7,
    "medio": [
     118,
     83,
     71
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 58.7,
    "medio": [
     185,
     26,
     240
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 43.3,
    "medio": [
     19,
     148,
     65
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 38.0,
    "medio": [
     218,
     25,
     125
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     198,
     82
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     235,
     208
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     77,
     25
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     110,
     55
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     240,
     189
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     209,
     22,
     157
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 112.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 92.0,
    "medio": [
     161,
     202,
     178
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 37.7,
    "medio": [
     42,
     226,
     82
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     145,
     203
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 134.0,
    "medio": [
     220,
     28,
     32
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     200,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     233,
     118
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 79.7,
    "medio": [
     178,
     232,
     27
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     52,
     156,
     164
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     187,
     191
    ]
   },
   "cropbox": {
    "clase": "mal",
    "dif": 35.1,
    "medio": [
     180,
     71,
     123
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     205,
     15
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
  "zigzagpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     238,
     91
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     46,
     229
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     82,
     37
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     168
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     111,
     161,
     42
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     15,
     164
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     131,
     29,
     222
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     124,
     71,
     204
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     123,
     71,
     204
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     56,
     56,
     56
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     174,
     160,
     195
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     193,
     193,
     193
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 6.98,
    "medio": null,
    "casillas": [
     8,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     130,
     231
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     32,
     92
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     44,
     175
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     119,
     35
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     203,
     237
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     52,
     22
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     181,
     209
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     108,
     116,
     16
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     52,
     102
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     93,
     107
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     167,
     18,
     35
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     216,
     233
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     81,
     186
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     113,
     83
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     168,
     174,
     177
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     88,
     189,
     90
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     104,
     52
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     46,
     71
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     166,
     216
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     167,
     74
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     135,
     183
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     209,
     70,
     190
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     24,
     39
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     56,
     89
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     130,
     219
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     172,
     186
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     233,
     34
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     121,
     33,
     51
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     73,
     53
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     46,
     188
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     111,
     28,
     174
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     93,
     215
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     182,
     48
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     214,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     129,
     198,
     16
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     57,
     64
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     72,
     48,
     127
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     158,
     177,
     229
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     143,
     198
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     120,
     36
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     203,
     228
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     173,
     53
    ]
   }
  },
  "legio": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     238,
     91
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     46,
     229
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     82,
     37
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     168
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     111,
     161,
     42
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     15,
     164
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     131,
     29,
     222
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     123,
     70,
     203
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     123,
     71,
     203
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     56,
     56,
     56
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     174,
     160,
     195
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     193,
     193,
     193
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 1.0,
    "medio": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.64,
    "medio": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     216,
     129,
     230
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     29,
     31,
     91
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     44,
     175
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     198,
     198
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     119,
     35
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     203,
     237
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     51,
     22
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     225,
     180,
     209
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     108,
     116,
     16
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     52,
     102
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     93,
     107
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     167,
     18,
     35
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     216,
     233
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     81,
     186
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     113,
     83
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     135,
     199
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     167,
     173,
     177
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     88,
     188,
     90
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     58,
     103,
     52
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     140,
     45,
     71
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     105,
     164,
     215
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     42,
     167,
     73
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     135,
     183
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     208,
     68,
     189
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     178,
     24,
     38
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     56,
     89
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     130,
     219
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     172,
     186
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     233,
     34
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     121,
     33,
     51
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     73,
     53
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     17,
     45,
     187
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     111,
     28,
     172
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     141,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     93,
     215
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     95,
     182,
     48
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     214,
     17
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     129,
     198,
     16
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     19,
     57,
     63
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     72,
     48,
     127
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     158,
     177,
     229
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     143,
     198
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     190,
     120,
     36
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     52,
     203,
     228
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     173,
     53
    ]
   }
  },
  "solstice": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     197,
     50
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     182,
     190
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 84.0,
    "medio": [
     68,
     234,
     147
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     205,
     224
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     223,
     65
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     102,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     37,
     208
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     102,
     70
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     150,
     86
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     186,
     186
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     152,
     88
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     176,
     149,
     199
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     181,
     181,
     181
    ]
   },
   "jbig2_generica": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "casillas": [
     0,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "casillas": [
     0,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "casillas": [
     0,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "casillas": [
     0,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "casillas": [
     0,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "casillas": [
     0,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "casillas": [
     0,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     67,
     116,
     235
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     168,
     214
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     238,
     186
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     50,
     196
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     174,
     221
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     52,
     156
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     68,
     217
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     187,
     62
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     196,
     36
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     205,
     202,
     120
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     235,
     151
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     99,
     172,
     51
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     105,
     209
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     139,
     65
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     101,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     20,
     175
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     95,
     71,
     183
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     186,
     72
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     61,
     191
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     142,
     188
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     221,
     14
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     189,
     58,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     57,
     107
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     83,
     73
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     59,
     144,
     226
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     226,
     131
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     38,
     177
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     66,
     226
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     68,
     168
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     103,
     41,
     181
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     63,
     32
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     108,
     228,
     84
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     18,
     93
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     210,
     20
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     61,
     110
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     226,
     182
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     162,
     238,
     214
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     161,
     42,
     158
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     185,
     42,
     106
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     194,
     109
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     161,
     151
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     114,
     31
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     205,
     131,
     23
    ]
   }
  },
  "colibri": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     197,
     50
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     182,
     190
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     95,
     34
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     171,
     221
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     205,
     224
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     223,
     65
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     102,
     228
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     37,
     208
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     102,
     70
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     150,
     86
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     186,
     186
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     152,
     88
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     60
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     176,
     149,
     199
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 2.2,
    "medio": [
     183,
     183,
     184
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 7.04,
    "medio": null,
    "casillas": [
     8,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     67,
     116,
     235
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     168,
     214
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     61,
     238,
     186
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     108,
     174
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     50,
     196
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     104,
     174,
     221
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     52,
     156
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     68,
     217
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     187,
     62
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     233,
     196,
     36
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     205,
     202,
     120
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     235,
     151
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     99,
     172,
     51
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     164,
     105,
     208
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     65,
     139,
     65
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 77.3,
    "medio": [
     100,
     73,
     129
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     20,
     175
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     95,
     71,
     183
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     186,
     72
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     78,
     61,
     191
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     191,
     143,
     188
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     221,
     14
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     189,
     58,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     57,
     107
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     83,
     73
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     59,
     144,
     226
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     226,
     131
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     38,
     177
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     66,
     226
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     68,
     168
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     103,
     41,
     181
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     63,
     32
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     108,
     228,
     84
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     21,
     24
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     157,
     18,
     93
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     210,
     20
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     61,
     110
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     32,
     226,
     182
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     162,
     238,
     214
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     161,
     41,
     158
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     41,
     106
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     194,
     109
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     161,
     151
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     114,
     31
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     205,
     131,
     23
    ]
   }
  }
 }
};
