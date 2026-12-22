// Generado por medir/conformidad.py web: no editar a mano.
window.ARENA_CONFORMIDAD = {
 "generado": "2026-12-21",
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
    128,
    128,
    128
   ]
  },
  {
   "id": "union_inglete",
   "categoria": "base",
   "desc": "Trazo grueso con unión en inglete (0 j): solo la punta del inglete tapa el centro.",
   "objetivo": [
    60,
    40,
    160
   ]
  },
  {
   "id": "filtro_asciihex",
   "categoria": "filtro",
   "desc": "Contenido comprimido con ASCIIHexDecode.",
   "objetivo": [
    220,
    40,
    40
   ]
  },
  {
   "id": "filtro_ascii85",
   "categoria": "filtro",
   "desc": "Contenido comprimido con ASCII85Decode.",
   "objetivo": [
    40,
    180,
    70
   ]
  },
  {
   "id": "filtro_rle",
   "categoria": "filtro",
   "desc": "Contenido comprimido con RunLengthDecode.",
   "objetivo": [
    50,
    90,
    220
   ]
  },
  {
   "id": "filtro_lzw",
   "categoria": "filtro",
   "desc": "Contenido comprimido con LZWDecode.",
   "objetivo": [
    150,
    60,
    200
   ]
  },
  {
   "id": "filtro_flate_pred",
   "categoria": "filtro",
   "desc": "Imagen Flate con predictor PNG (Predictor 12).",
   "objetivo": [
    210,
    120,
    30
   ]
  },
  {
   "id": "filtro_ccitt",
   "categoria": "filtro",
   "desc": "ImageMask CCITTFaxDecode (G4 / T.6) con un dibujo sobre otro color.",
   "objetivo": [
    87,
    145,
    179
   ]
  },
  {
   "id": "filtro_dct",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode (JPEG baseline, gris).",
   "objetivo": [
    100,
    100,
    100
   ]
  },
  {
   "id": "ccitt_g3",
   "categoria": "filtro",
   "desc": "ImageMask CCITTFaxDecode G3 1-D (/K 0, T.4) con un dibujo sobre otro color.",
   "objetivo": [
    85,
    147,
    181
   ]
  },
  {
   "id": "jpeg_progresivo",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode progresiva (SOF2, gris, DC con aproximación sucesiva).",
   "objetivo": [
    78,
    78,
    78
   ]
  },
  {
   "id": "jpeg_color",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode en color (YCbCr 4:2:0, con coeficientes AC y marcadores de reinicio).",
   "objetivo": [
    200,
    151,
    117
   ]
  },
  {
   "id": "jpeg_cmyk",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode CMYK de Adobe (YCCK), invertida con /Decode y sin invertir.",
   "objetivo": [
    64,
    64,
    64
   ]
  },
  {
   "id": "color_separation",
   "categoria": "color",
   "desc": "Espacio /Separation con alternativa DeviceRGB.",
   "objetivo": [
    230,
    120,
    20
   ]
  },
  {
   "id": "color_devicen",
   "categoria": "color",
   "desc": "Espacio /DeviceN (2 componentes) con alternativa DeviceRGB.",
   "objetivo": [
    20,
    160,
    160
   ]
  },
  {
   "id": "color_indexed",
   "categoria": "color",
   "desc": "Espacio /Indexed sobre DeviceRGB (paleta).",
   "objetivo": [
    200,
    200,
    40
   ]
  },
  {
   "id": "color_lab",
   "categoria": "color",
   "desc": "Espacio /Lab (CIE), gris neutro (a*=b*=0).",
   "objetivo": [
    145,
    145,
    145
   ]
  },
  {
   "id": "sombra_axial",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 2 (axial).",
   "objetivo": [
    180,
    70,
    120
   ]
  },
  {
   "id": "sombra_radial",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 3 (radial).",
   "objetivo": [
    90,
    140,
    40
   ]
  },
  {
   "id": "patron_sombreado",
   "categoria": "sombreado",
   "desc": "Patrón de sombreado (PatternType 2).",
   "objetivo": [
    120,
    200,
    90
   ]
  },
  {
   "id": "fondo_patron",
   "categoria": "sombreado",
   "desc": "/Background de un sombreado axial sin /Extend usado como patrón.",
   "objetivo": [
    200,
    120,
    40
   ]
  },
  {
   "id": "sombra_type1",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 1 (basado en función).",
   "objetivo": [
    200,
    120,
    60
   ]
  },
  {
   "id": "sombra_type4",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 4 (malla Gouraud de triángulos).",
   "objetivo": [
    120,
    80,
    200
   ]
  },
  {
   "id": "sombra_type5",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 5 (malla Gouraud reticular).",
   "objetivo": [
    60,
    160,
    180
   ]
  },
  {
   "id": "sombra_type6",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 6 (malla de parches de Coons).",
   "objetivo": [
    200,
    90,
    40
   ]
  },
  {
   "id": "sombra_type7",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 7 (malla de parches tensor).",
   "objetivo": [
    150,
    70,
    170
   ]
  },
  {
   "id": "trans_alpha",
   "categoria": "transparencia",
   "desc": "Alfa constante (ca del ExtGState).",
   "objetivo": [
    128,
    0,
    128
   ]
  },
  {
   "id": "trans_multiply",
   "categoria": "transparencia",
   "desc": "Modo de fusión Multiply.",
   "objetivo": [
    100,
    200,
    78
   ]
  },
  {
   "id": "trans_grupo",
   "categoria": "transparencia",
   "desc": "Grupo de transparencia (/Group).",
   "objetivo": [
    40,
    180,
    70
   ]
  },
  {
   "id": "trans_softmask",
   "categoria": "transparencia",
   "desc": "Máscara suave de luminancia (SMask).",
   "objetivo": [
    128,
    0,
    128
   ]
  },
  {
   "id": "imagen_smask",
   "categoria": "transparencia",
   "desc": "Imagen con máscara suave propia (/SMask de imagen).",
   "objetivo": [
    135,
    120,
    120
   ]
  },
  {
   "id": "imagen_mask_color",
   "categoria": "transparencia",
   "desc": "Imagen con máscara por clave de color (/Mask [min max ...]).",
   "objetivo": [
    125,
    35,
    130
   ]
  },
  {
   "id": "grupo_knockout",
   "categoria": "transparencia",
   "desc": "Grupo de transparencia aislado con knockout (/K true).",
   "objetivo": [
    0,
    100,
    128
   ]
  },
  {
   "id": "grupo_no_aislado",
   "categoria": "transparencia",
   "desc": "Grupo no aislado con Multiply dentro (se funde con lo de debajo).",
   "objetivo": [
    94,
    155,
    59
   ]
  },
  {
   "id": "smask_bc",
   "categoria": "transparencia",
   "desc": "Máscara suave de luminancia con fondo /BC blanco.",
   "objetivo": [
    120,
    120,
    130
   ]
  },
  {
   "id": "smask_tr",
   "categoria": "transparencia",
   "desc": "Máscara suave con función de transferencia /TR (invierte).",
   "objetivo": [
    174,
    166,
    81
   ]
  },
  {
   "id": "fuente_type3",
   "categoria": "fuente",
   "desc": "Fuente Type3 (glifo con procedimiento propio).",
   "objetivo": [
    20,
    160,
    160
   ]
  },
  {
   "id": "fuente_truetype",
   "categoria": "fuente",
   "desc": "Fuente simple /TrueType embebida (FontFile2).",
   "objetivo": [
    230,
    120,
    20
   ]
  },
  {
   "id": "fuente_type0",
   "categoria": "fuente",
   "desc": "Fuente /Type0 CIDFontType2 embebida (Identity-H).",
   "objetivo": [
    120,
    20,
    160
   ]
  },
  {
   "id": "fuente_cff",
   "categoria": "fuente",
   "desc": "Fuente CFF/Type1C embebida (FontFile3).",
   "objetivo": [
    40,
    120,
    200
   ]
  },
  {
   "id": "fuente_type1",
   "categoria": "fuente",
   "desc": "Fuente Type1 embebida (FontFile, eexec).",
   "objetivo": [
    160,
    120,
    20
   ]
  },
  {
   "id": "fuente_estandar",
   "categoria": "fuente",
   "desc": "Fuente estándar sin incrustar (Helvetica-Bold): métricas y glifos propios.",
   "objetivo": [
    240,
    200,
    40
   ]
  },
  {
   "id": "type0_cmap",
   "categoria": "fuente",
   "desc": "Fuente /Type0 con un CMap embebido (espacio de códigos mixto).",
   "objetivo": [
    200,
    80,
    120
   ]
  },
  {
   "id": "identity_v",
   "categoria": "fuente",
   "desc": "Fuente /Type0 en escritura vertical (Identity-V, DW2 por defecto).",
   "objetivo": [
    30,
    70,
    150
   ]
  },
  {
   "id": "texto_recorte",
   "categoria": "fuente",
   "desc": "Texto en modo de recorte (7 Tr) con una fuente embebida.",
   "objetivo": [
    135,
    120,
    120
   ]
  },
  {
   "id": "capa_oculta",
   "categoria": "capas",
   "desc": "Contenido opcional (OCG) con una capa marcada OFF.",
   "objetivo": [
    220,
    40,
    40
   ]
  },
  {
   "id": "ocmd",
   "categoria": "capas",
   "desc": "Contenido opcional con diccionarios de pertenencia (OCMD, /AnyOn y /AllOn).",
   "objetivo": [
    40,
    180,
    120
   ]
  },
  {
   "id": "imagen_inline",
   "categoria": "estructura",
   "desc": "Imagen en línea BI/ID/EI.",
   "objetivo": [
    240,
    150,
    30
   ]
  },
  {
   "id": "form_xobject",
   "categoria": "estructura",
   "desc": "Form XObject invocado con Do.",
   "objetivo": [
    200,
    40,
    160
   ]
  },
  {
   "id": "anotacion_ap",
   "categoria": "estructura",
   "desc": "Anotación /Ink con apariencia (/AP), escalada a su /Rect, y otra oculta (/F 2).",
   "objetivo": [
    90,
    180,
    60
   ]
  },
  {
   "id": "texto_patron",
   "categoria": "fuente",
   "desc": "Texto (TrueType embebida) rellenado con un patrón de teselado.",
   "objetivo": [
    220,
    120,
    80
   ]
  },
  {
   "id": "patron_teselado",
   "categoria": "estructura",
   "desc": "Patrón de teselado (PatternType 1).",
   "objetivo": [
    60,
    60,
    200
   ]
  },
  {
   "id": "cropbox",
   "categoria": "estructura",
   "desc": "Página con /CropBox menor que la /MediaBox y descentrada.",
   "objetivo": [
    20,
    120,
    220
   ]
  },
  {
   "id": "bx_ex",
   "categoria": "estructura",
   "desc": "Operadores desconocidos dentro de BX/EX (se ignoran).",
   "objetivo": [
    70,
    170,
    90
   ]
  },
  {
   "id": "cifrado_rc4",
   "categoria": "estructura",
   "desc": "PDF cifrado con RC4 de 128 bits (/V 2 /R 3, contraseña de usuario vacía).",
   "objetivo": [
    210,
    80,
    140
   ]
  },
  {
   "id": "cifrado_aes",
   "categoria": "estructura",
   "desc": "PDF cifrado con AES-128 (/V 4 /R 4, /AESV2, contraseña de usuario vacía).",
   "objetivo": [
    90,
    200,
    210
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
   "nombre": "Anacleto 0.2.0",
   "nota": "motor propio, desde cero",
   "autor": "vgb95",
   "emoji": null
  },
  {
   "id": "pdfinitivo",
   "nombre": "PDFinitivo 0.1.4",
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
   "nombre": "centollo-pdf 1.0.0",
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
   "nombre": "reader-core 0.1.1",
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
  }
 ],
 "resultados": {
  "pdfium": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     86,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     84,
     147,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     151,
     117
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     64,
     64,
     64
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     146,
     144,
     144
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     199,
     120,
     39
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     199,
     120,
     59
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     127,
     0,
     128
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     135,
     120,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     35,
     130
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 63.7,
    "medio": [
     64,
     163,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     94,
     155,
     58
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     120,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     173,
     165,
     81
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     200,
     40
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     70,
     150
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     120
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     180,
     60
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     120,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     80,
     140
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     200,
     210
    ]
   }
  },
  "mupdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     127,
     127,
     127
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     59,
     39,
     159
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     220,
     39,
     39
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     39,
     179,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     50,
     89,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     150,
     59,
     199
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     85,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     83,
     146,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     151,
     117
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     64,
     64,
     64
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     230,
     120,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     19,
     159,
     159
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     144,
     144,
     144
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     139,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     120,
     199,
     90
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     199,
     120,
     39
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     199,
     120,
     59
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     126,
     0,
     128
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     100,
     199,
     77
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     39,
     179,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     126,
     0,
     128
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     135,
     119,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     35,
     130
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     0,
     98,
     129
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     94,
     154,
     58
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     119,
     119,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     174,
     166,
     80
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     19,
     159,
     159
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     230,
     120,
     19
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     120,
     19,
     159
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     120,
     199
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     159,
     120,
     19
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     240,
     199,
     39
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     70,
     150
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     134,
     120,
     119
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     220,
     59,
     159
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     199,
     39,
     159
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     89,
     179,
     59
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     220,
     119,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     59,
     59,
     199
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     19,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     70,
     170,
     89
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     80,
     140
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     200,
     210
    ]
   }
  },
  "asscii": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 2.7,
    "medio": [
     131,
     131,
     131
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 132.2,
    "medio": [
     210,
     210,
     84
    ]
   },
   "filtro_asciihex": {
    "clase": "mal",
    "dif": 21.5,
    "medio": [
     231,
     67,
     67
    ]
   },
   "filtro_ascii85": {
    "clase": "mal",
    "dif": 18.9,
    "medio": [
     74,
     198,
     74
    ]
   },
   "filtro_rle": {
    "clase": "mal",
    "dif": 17.1,
    "medio": [
     67,
     67,
     231
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 5.6,
    "medio": [
     151,
     67,
     191
    ]
   },
   "filtro_flate_pred": {
    "clase": "mal",
    "dif": 16.1,
    "medio": [
     198,
     127,
     0
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 1.4,
    "medio": [
     88,
     148,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 2.8,
    "medio": [
     97,
     97,
     97
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 1.7,
    "medio": [
     86,
     150,
     180
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 2.6,
    "medio": [
     75,
     75,
     75
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 3.5,
    "medio": [
     203,
     155,
     120
    ]
   },
   "jpeg_cmyk": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "color_separation": {
    "clase": "bien",
    "dif": 11.6,
    "medio": [
     238,
     127,
     0
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 10.2,
    "medio": [
     0,
     155,
     155
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 12.8,
    "medio": [
     200,
     200,
     78
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.8,
    "medio": [
     143,
     143,
     143
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 6.8,
    "medio": [
     195,
     71,
     125
    ]
   },
   "sombra_radial": {
    "clase": "mal",
    "dif": 21.5,
    "medio": [
     71,
     155,
     71
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 6.9,
    "medio": [
     128,
     201,
     78
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 113.5,
    "medio": [
     64,
     64,
     189
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 7.8,
    "medio": [
     198,
     127,
     75
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 6.4,
    "medio": [
     125,
     71,
     195
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 11.5,
    "medio": [
     74,
     158,
     198
    ]
   },
   "sombra_type6": {
    "clase": "mal",
    "dif": 18.5,
    "medio": [
     195,
     71,
     71
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     155,
     71,
     165
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 5.2,
    "medio": [
     120,
     0,
     120
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 7.6,
    "medio": [
     78,
     201,
     78
    ]
   },
   "trans_grupo": {
    "clase": "mal",
    "dif": 18.9,
    "medio": [
     74,
     198,
     74
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 5.2,
    "medio": [
     120,
     0,
     120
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
    "dif": 83.8,
    "medio": [
     81,
     209,
     243
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 11.9,
    "medio": [
     135,
     134,
     137
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 4.7,
    "medio": [
     168,
     161,
     78
    ]
   },
   "fuente_type3": {
    "clase": "mal",
    "dif": 141.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "fuente_truetype": {
    "clase": "mal",
    "dif": 131.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "fuente_type0": {
    "clase": "mal",
    "dif": 155.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "fuente_cff": {
    "clase": "mal",
    "dif": 135.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "fuente_type1": {
    "clase": "mal",
    "dif": 155.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 153.5,
    "medio": [
     64,
     64,
     189
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 121.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 138.2,
    "medio": [
     248,
     248,
     132
    ]
   },
   "texto_recorte": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 21.5,
    "medio": [
     231,
     67,
     67
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 112.8,
    "medio": [
     235,
     71,
     155
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 13.9,
    "medio": [
     241,
     161,
     0
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 14.8,
    "medio": [
     191,
     67,
     151
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 15.8,
    "medio": [
     76,
     197,
     76
    ]
   },
   "texto_patron": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 6.5,
    "medio": [
     64,
     64,
     189
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 11.4,
    "medio": [
     0,
     123,
     231
    ]
   },
   "bx_ex": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 11.8,
    "medio": [
     198,
     74,
     158
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 7.4,
    "medio": [
     78,
     200,
     200
    ]
   }
  },
  "sumatrapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     127,
     127,
     127
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     59,
     39,
     159
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     220,
     39,
     39
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     39,
     179,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     50,
     89,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     150,
     59,
     199
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     85,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     83,
     146,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     151,
     117
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     64,
     64,
     64
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     230,
     120,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     19,
     159,
     159
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     144,
     144,
     144
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     139,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     120,
     199,
     90
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     199,
     120,
     39
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     199,
     120,
     59
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     126,
     0,
     128
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     100,
     199,
     77
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     39,
     179,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     126,
     0,
     128
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     135,
     119,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     35,
     130
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     0,
     98,
     129
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     94,
     154,
     58
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     119,
     119,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     174,
     166,
     80
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     19,
     159,
     159
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     230,
     120,
     19
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     120,
     19,
     159
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     120,
     199
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     159,
     120,
     19
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     240,
     199,
     39
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     70,
     150
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     134,
     120,
     119
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     220,
     59,
     159
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     199,
     39,
     159
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     89,
     179,
     59
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     220,
     119,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     59,
     59,
     199
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     19,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     70,
     170,
     89
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     80,
     140
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     200,
     210
    ]
   }
  },
  "pdfjs": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "mal",
    "dif": 61.0,
    "medio": [
     20,
     200,
     240
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "mal",
    "dif": 59.0,
    "medio": [
     20,
     200,
     240
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     151,
     117
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 5.8,
    "medio": [
     68,
     68,
     73
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 10.0,
    "medio": [
     135,
     135,
     135
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     40
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     35,
     130
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     0,
     100,
     127
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     155,
     59
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     120,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     166,
     81
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     200,
     40
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     70,
     150
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     135,
     120,
     120
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     120
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     180,
     60
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     120,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     80,
     140
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     200,
     210
    ]
   }
  },
  "pdfkit": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     87,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     84,
     147,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     200,
     151,
     117
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 2.0,
    "medio": [
     66,
     67,
     66
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     146,
     144,
     144
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     40
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     35,
     130
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 64.3,
    "medio": [
     64,
     164,
     63
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 87.3,
    "medio": [
     100,
     220,
     250
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     120,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     173,
     165,
     81
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     200,
     40
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     70,
     150
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     220,
     60,
     160
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     180,
     60
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     120,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     80,
     140
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     200,
     210
    ]
   }
  },
  "poppler": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     87,
     146,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     85,
     147,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     151,
     117
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     64,
     64,
     64
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     145,
     145
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     40
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     135,
     120,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     35,
     130
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 64.3,
    "medio": [
     64,
     164,
     63
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     94,
     155,
     58
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     120,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     174,
     166,
     80
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     200,
     40
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     70,
     150
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     120
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     180,
     60
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     220,
     120,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     80,
     140
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     200,
     210
    ]
   }
  },
  "ghostscript": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     87,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     85,
     147,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     151,
     117
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     64,
     64,
     64
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     145,
     145
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     40
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     127,
     0,
     128
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     35,
     130
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     0,
     100,
     127
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     155,
     59
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     120,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     166,
     81
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     200,
     40
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     70,
     150
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 2.9,
    "medio": [
     139,
     122,
     117
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     120
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     180,
     60
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     120,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     80,
     140
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     200,
     210
    ]
   }
  },
  "xpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     87,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     85,
     147,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     151,
     117
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     64,
     64,
     64
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 10.0,
    "medio": [
     135,
     135,
     135
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     40
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     135,
     120,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     35,
     130
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     0,
     100,
     127
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     94,
     155,
     58
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     120,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     174,
     166,
     80
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     200,
     40
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     70,
     150
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     120
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     180,
     60
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     220,
     120,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     80,
     140
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     200,
     210
    ]
   }
  },
  "puntillista": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     127,
     127,
     127
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     59,
     39,
     159
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     220,
     39,
     39
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     39,
     179,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     50,
     89,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     150,
     59,
     199
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     85,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     83,
     146,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     151,
     117
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     64,
     64,
     64
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     230,
     120,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     19,
     159,
     159
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     144,
     144,
     144
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     139,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     120,
     199,
     90
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     199,
     120,
     39
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     199,
     120,
     59
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     126,
     0,
     128
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     100,
     199,
     77
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     39,
     179,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     126,
     0,
     128
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     135,
     119,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     35,
     130
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     0,
     98,
     129
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     94,
     154,
     58
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     119,
     119,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     174,
     166,
     80
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     19,
     159,
     159
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     230,
     120,
     19
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     120,
     19,
     159
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     120,
     199
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     159,
     120,
     19
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     240,
     199,
     39
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     70,
     150
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     134,
     120,
     119
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     220,
     59,
     159
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     199,
     39,
     159
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     89,
     179,
     59
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     220,
     119,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     59,
     59,
     199
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     19,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     70,
     170,
     89
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     80,
     140
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     200,
     210
    ]
   }
  },
  "laminapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     87,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     84,
     147,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     200,
     150,
     116
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 2.7,
    "medio": [
     67,
     67,
     67
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     145,
     145
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     40
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     128,
     0,
     126
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     128,
     0,
     126
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     135,
     120,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 15.4,
    "medio": [
     127,
     77,
     127
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     0,
     100,
     126
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     155,
     59
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     120,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     173,
     165,
     81
    ]
   },
   "fuente_type3": {
    "clase": "mal",
    "dif": 81.2,
    "medio": [
     155,
     214,
     214
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     200,
     40
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     70,
     150
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 71.7,
    "medio": [
     40,
     80,
     200
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     120
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     180,
     60
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     120,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     80,
     140
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     200,
     210
    ]
   }
  },
  "kret-pdf-engine": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     87,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     85,
     147,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     200,
     150,
     116
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 126.3,
    "medio": [
     190,
     190,
     190
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     145,
     145
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     60,
     60,
     180
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "mal",
    "dif": 121.7,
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
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "mal",
    "dif": 145.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "sombra_type7": {
    "clase": "mal",
    "dif": 125.0,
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
     128,
     0,
     128
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 15.6,
    "medio": [
     127,
     77,
     128
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 64.3,
    "medio": [
     64,
     164,
     63
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 87.3,
    "medio": [
     100,
     220,
     250
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     120,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     166,
     81
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "mal",
    "dif": 97.4,
    "medio": [
     248,
     220,
     194
    ]
   },
   "fuente_type0": {
    "clase": "mal",
    "dif": 147.9,
    "medio": [
     249,
     244,
     251
    ]
   },
   "fuente_cff": {
    "clase": "mal",
    "dif": 128.8,
    "medio": [
     245,
     249,
     252
    ]
   },
   "fuente_type1": {
    "clase": "mal",
    "dif": 147.9,
    "medio": [
     251,
     249,
     244
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     200,
     40
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 116.1,
    "medio": [
     252,
     247,
     249
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 122.4,
    "medio": [
     233,
     225,
     140
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 71.7,
    "medio": [
     40,
     80,
     200
    ]
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 158.3,
    "medio": [
     0,
     0,
     255
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     220,
     60,
     160
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 93.3,
    "medio": [
     40,
     90,
     200
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 82.0,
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
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "mal",
    "dif": 90.0,
    "medio": [
     200,
     60,
     60
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 111.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 88.3,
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
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 146.7,
    "medio": [
     220,
     220,
     60
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     87,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     147,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "mal",
    "dif": 177.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     200,
     150,
     116
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 41.7,
    "medio": [
     0,
     33,
     33
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     145,
     145
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     60,
     60,
     180
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "imagen_smask": {
    "clase": "mal",
    "dif": 88.3,
    "medio": [
     240,
     180,
     20
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 98.3,
    "medio": [
     225,
     135,
     35
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 64.3,
    "medio": [
     64,
     164,
     63
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 87.3,
    "medio": [
     100,
     220,
     250
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 83.3,
    "medio": [
     200,
     40,
     40
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 76.0,
    "medio": [
     86,
     94,
     149
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 160.0,
    "medio": [
     30,
     90,
     200
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 121.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 126.7,
    "medio": [
     240,
     230,
     140
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 71.7,
    "medio": [
     40,
     80,
     200
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     220,
     60,
     160
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 93.3,
    "medio": [
     40,
     90,
     200
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 49.3,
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
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 111.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 88.3,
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
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     87,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     85,
     147,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     200,
     150,
     116
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 126.3,
    "medio": [
     190,
     190,
     190
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     145,
     145
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     60,
     60,
     180
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     0,
     128
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     0,
     128
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 15.6,
    "medio": [
     127,
     77,
     128
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 64.0,
    "medio": [
     64,
     164,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 87.3,
    "medio": [
     100,
     220,
     250
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     120,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     166,
     81
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     200,
     40
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     70,
     150
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     120
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     180,
     60
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 49.3,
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
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "mal",
    "dif": 90.0,
    "medio": [
     200,
     60,
     60
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 111.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 88.3,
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
    "dif": 1.0,
    "medio": [
     127,
     127,
     127
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     59,
     39,
     159
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     220,
     39,
     39
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     39,
     179,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     50,
     89,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     150,
     59,
     199
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     85,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     83,
     146,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     151,
     117
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     64,
     64,
     64
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     230,
     120,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     19,
     159,
     159
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     144,
     144,
     144
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     139,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     120,
     199,
     90
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     199,
     120,
     39
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     199,
     120,
     59
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     126,
     0,
     128
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     100,
     199,
     77
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     39,
     179,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     126,
     0,
     128
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     135,
     119,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     35,
     130
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     0,
     98,
     129
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     94,
     154,
     58
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     119,
     119,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     174,
     166,
     80
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     19,
     159,
     159
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     230,
     120,
     19
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     120,
     19,
     159
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     120,
     199
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     159,
     120,
     19
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     240,
     199,
     39
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     70,
     150
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     134,
     120,
     119
    ]
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 158.3,
    "medio": [
     0,
     0,
     255
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     220,
     59,
     159
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     199,
     39,
     159
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     89,
     179,
     59
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     120,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     19,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     70,
     170,
     89
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     80,
     140
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     200,
     210
    ]
   }
  },
  "sioyek": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     127,
     127,
     127
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     59,
     39,
     159
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     220,
     39,
     39
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     39,
     179,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     50,
     89,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     150,
     59,
     199
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     85,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     83,
     146,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     151,
     117
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     64,
     64,
     64
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     230,
     120,
     19
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     19,
     159,
     159
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     144,
     144,
     144
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     139,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     120,
     199,
     90
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     199,
     120,
     39
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     199,
     120,
     59
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     126,
     0,
     128
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     100,
     199,
     77
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     39,
     179,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     126,
     0,
     128
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     135,
     119,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     35,
     130
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     0,
     98,
     129
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     94,
     154,
     58
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     119,
     119,
     130
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     84,
     92,
     148
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     19,
     159,
     159
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     230,
     120,
     19
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     120,
     19,
     159
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     120,
     199
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     159,
     120,
     19
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     240,
     199,
     39
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     70,
     150
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     134,
     120,
     119
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     220,
     59,
     159
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     199,
     39,
     159
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     89,
     179,
     59
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     220,
     119,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     59,
     59,
     199
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     19,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     70,
     170,
     89
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     80,
     140
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     200,
     210
    ]
   }
  },
  "churro": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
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
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "mal",
    "dif": 61.0,
    "medio": [
     20,
     200,
     240
    ]
   },
   "filtro_dct": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "ccitt_g3": {
    "clase": "mal",
    "dif": 59.0,
    "medio": [
     20,
     200,
     240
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
    "dif": 191.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "color_separation": {
    "clase": "mal",
    "dif": 55.0,
    "medio": [
     255,
     0,
     0
    ]
   },
   "color_devicen": {
    "clase": "mal",
    "dif": 163.3,
    "medio": [
     255,
     255,
     0
    ]
   },
   "color_indexed": {
    "clase": "mal",
    "dif": 98.3,
    "medio": [
     255,
     0,
     0
    ]
   },
   "color_lab": {
    "clase": "mal",
    "dif": 133.3,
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
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "mal",
    "dif": 136.7,
    "medio": [
     0,
     0,
     0
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     60,
     60,
     180
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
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
     60,
     160,
     180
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
     128,
     0,
     128
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     127,
     0,
     128
    ]
   },
   "imagen_smask": {
    "clase": "mal",
    "dif": 88.3,
    "medio": [
     240,
     180,
     20
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 98.3,
    "medio": [
     225,
     135,
     35
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 64.0,
    "medio": [
     64,
     164,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 87.3,
    "medio": [
     100,
     220,
     250
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 83.3,
    "medio": [
     200,
     40,
     40
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 76.0,
    "medio": [
     86,
     94,
     149
    ]
   },
   "fuente_type3": {
    "clase": "mal",
    "dif": 117.4,
    "medio": [
     215,
     239,
     239
    ]
   },
   "fuente_truetype": {
    "clase": "mal",
    "dif": 109.5,
    "medio": [
     251,
     232,
     215
    ]
   },
   "fuente_type0": {
    "clase": "mal",
    "dif": 111.1,
    "medio": [
     217,
     188,
     228
    ]
   },
   "fuente_cff": {
    "clase": "mal",
    "dif": 112.3,
    "medio": [
     219,
     232,
     245
    ]
   },
   "fuente_type1": {
    "clase": "mal",
    "dif": 128.7,
    "medio": [
     239,
     232,
     215
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 78.3,
    "medio": [
     137,
     146,
     118
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 87.5,
    "medio": [
     239,
     206,
     217
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 126.7,
    "medio": [
     240,
     230,
     140
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 71.7,
    "medio": [
     40,
     80,
     200
    ]
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 158.3,
    "medio": [
     0,
     0,
     255
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     220,
     60,
     160
    ]
   },
   "imagen_inline": {
    "clase": "mal",
    "dif": 115.0,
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
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 93.3,
    "medio": [
     40,
     90,
     200
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 115.0,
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
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "mal",
    "dif": 72.9,
    "medio": [
     116,
     155,
     132
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 111.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 88.3,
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
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     87,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     147,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "mal",
    "dif": 30.2,
    "medio": [
     158,
     165,
     152
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 64.0,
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
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     145,
     145
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     60,
     60,
     180
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     35,
     130
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 63.3,
    "medio": [
     63,
     163,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     155,
     59
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 83.3,
    "medio": [
     200,
     40,
     40
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 76.0,
    "medio": [
     86,
     94,
     149
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     200,
     40
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 121.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 126.7,
    "medio": [
     240,
     230,
     140
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     220,
     60,
     160
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 93.3,
    "medio": [
     40,
     90,
     200
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 49.3,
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
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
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
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     87,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     147,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "mal",
    "dif": 50.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     200,
     150,
     116
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 64.0,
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
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     145,
     145
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     60,
     60,
     180
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     0,
     128
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     0,
     128
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 98.3,
    "medio": [
     225,
     135,
     35
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 64.0,
    "medio": [
     64,
     164,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     155,
     59
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     120,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     166,
     81
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     200,
     40
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 126.7,
    "medio": [
     240,
     230,
     140
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     120
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 93.3,
    "medio": [
     40,
     90,
     200
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     120,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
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
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     87,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     85,
     147,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     151,
     117
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     64,
     64,
     64
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     145,
     144,
     144
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     40
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     100,
     200,
     79
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     35,
     130
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 64.3,
    "medio": [
     64,
     164,
     63
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 87.3,
    "medio": [
     100,
     220,
     250
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     120,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     173,
     165,
     82
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     200,
     40
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     70,
     150
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     120
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     180,
     60
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     120,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     80,
     140
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     200,
     210
    ]
   }
  },
  "onlyoffice": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 13.1,
    "medio": [
     88,
     165,
     197
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 12.6,
    "medio": [
     85,
     166,
     199
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     200,
     150,
     116
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 2.8,
    "medio": [
     67,
     67,
     67
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 10.0,
    "medio": [
     135,
     135,
     135
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     40
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     120,
     80,
     199
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     60,
     159,
     179
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     198,
     89,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     149,
     70,
     169
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     126,
     0,
     128
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     100,
     200,
     79
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     127,
     0,
     127
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 15.1,
    "medio": [
     126,
     77,
     128
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 62.7,
    "medio": [
     63,
     162,
     65
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 87.3,
    "medio": [
     100,
     220,
     250
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 83.3,
    "medio": [
     200,
     40,
     40
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 76.7,
    "medio": [
     85,
     93,
     149
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     200,
     40
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     70,
     150
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     120
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     180,
     60
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     120,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     80,
     140
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     200,
     210
    ]
   }
  },
  "galgo": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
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
     210,
     120,
     30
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
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     40
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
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
     128,
     0,
     128
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     0,
     128
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     35,
     130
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
     94,
     155,
     59
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     120,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     166,
     81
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
    "dif": 158.3,
    "medio": [
     0,
     0,
     255
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     220,
     60,
     160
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
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 93.3,
    "medio": [
     40,
     90,
     200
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
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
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
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     87,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     147,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     151,
     117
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
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     145,
     145
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     60,
     60,
     180
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     0,
     128
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     35,
     130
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
     94,
     155,
     59
    ]
   },
   "smask_bc": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "smask_tr": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 147.2,
    "medio": [
     47,
     99,
     187
    ]
   },
   "type0_cmap": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     70,
     150
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     134,
     120,
     121
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     120
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     180,
     60
    ]
   },
   "texto_patron": {
    "clase": "mal",
    "dif": 140.0,
    "medio": [
     0,
     0,
     0
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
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
  "tinta": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 146.7,
    "medio": [
     220,
     220,
     60
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     220,
     39,
     39
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     39,
     179,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     50,
     89,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     150,
     59,
     199
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     85,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     83,
     146,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     151,
     117
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     63,
     63,
     63
    ]
   },
   "color_separation": {
    "clase": "mal",
    "dif": 123.3,
    "medio": [
     0,
     0,
     0
    ]
   },
   "color_devicen": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     0,
     0,
     0
    ]
   },
   "color_indexed": {
    "clase": "mal",
    "dif": 146.7,
    "medio": [
     0,
     0,
     0
    ]
   },
   "color_lab": {
    "clase": "mal",
    "dif": 145.0,
    "medio": [
     0,
     0,
     0
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     139,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "mal",
    "dif": 136.7,
    "medio": [
     0,
     0,
     0
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     60,
     60,
     180
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     199,
     120,
     59
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     126,
     0,
     128
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     100,
     199,
     77
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     39,
     179,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     126,
     0,
     128
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     135,
     119,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     35,
     130
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     0,
     98,
     129
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     94,
     154,
     58
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     119,
     119,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     174,
     166,
     80
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     19,
     159,
     159
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     230,
     120,
     19
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     120,
     19,
     159
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     120,
     199
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     159,
     120,
     19
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     240,
     199,
     39
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     199,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     70,
     150
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     134,
     120,
     119
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     220,
     59,
     159
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     199,
     39,
     159
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 93.3,
    "medio": [
     40,
     90,
     200
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     219,
     119,
     80
    ]
   },
   "patron_teselado": {
    "clase": "mal",
    "dif": 106.7,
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
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 111.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 88.3,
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
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     87,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     85,
     147,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     151,
     117
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     64,
     64,
     64
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     145,
     145
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     40
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     0,
     128
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     0,
     128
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
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     155,
     59
    ]
   },
   "smask_bc": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "smask_tr": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     70,
     150
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     120
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 93.3,
    "medio": [
     40,
     90,
     200
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     120,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "mal",
    "dif": 72.9,
    "medio": [
     116,
     155,
     132
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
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
  "gopdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "mal",
    "dif": 139.0,
    "medio": [
     240,
     20,
     40
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "mal",
    "dif": 141.0,
    "medio": [
     240,
     20,
     40
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     200,
     150,
     116
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 2.7,
    "medio": [
     67,
     67,
     67
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     145,
     145
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     60,
     60,
     180
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     0,
     128
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     0,
     128
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 98.3,
    "medio": [
     225,
     135,
     35
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 64.0,
    "medio": [
     64,
     164,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 87.3,
    "medio": [
     100,
     220,
     250
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     120,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     166,
     81
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 55.8,
    "medio": [
     167,
     162,
     96
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 121.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 126.7,
    "medio": [
     240,
     230,
     140
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 71.7,
    "medio": [
     40,
     80,
     200
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     120
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 93.3,
    "medio": [
     40,
     90,
     200
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     120,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 111.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 88.3,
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
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     87,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     85,
     147,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     200,
     150,
     116
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 2.6,
    "medio": [
     67,
     66,
     66
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     145,
     145
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     40
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     126,
     36,
     131
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 64.3,
    "medio": [
     64,
     164,
     63
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 87.3,
    "medio": [
     100,
     220,
     250
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     120,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     173,
     165,
     82
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     200,
     40
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     70,
     150
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     120
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     180,
     60
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     120,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     80,
     140
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     200,
     210
    ]
   }
  },
  "cotapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     87,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     85,
     147,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     78,
     78
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     151,
     117
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     64,
     64,
     64
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     145,
     145
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     60,
     60,
     180
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     127,
     0,
     128
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     35,
     130
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 63.7,
    "medio": [
     64,
     163,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     155,
     59
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     120,
     130
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     166,
     81
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     200,
     40
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     80,
     120
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 126.7,
    "medio": [
     240,
     230,
     140
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     135,
     120,
     120
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     120
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     180,
     60
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     120,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     80,
     140
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     200,
     210
    ]
   }
  },
  "parrocha": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     40,
     160
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     87,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     85,
     147,
     181
    ]
   },
   "jpeg_progresivo": {
    "clase": "mal",
    "dif": 177.0,
    "medio": [
     255,
     255,
     255
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     201,
     151,
     117
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     64,
     64,
     64
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     145,
     145
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     60,
     60,
     180
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     0,
     128
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     128,
     0,
     127
    ]
   },
   "imagen_smask": {
    "clase": "mal",
    "dif": 88.3,
    "medio": [
     240,
     180,
     20
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 98.3,
    "medio": [
     225,
     135,
     35
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 64.0,
    "medio": [
     64,
     164,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 87.3,
    "medio": [
     100,
     220,
     250
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     120,
     130
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 76.0,
    "medio": [
     86,
     94,
     149
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     200,
     40
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 121.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 126.7,
    "medio": [
     240,
     230,
     140
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 71.7,
    "medio": [
     40,
     80,
     200
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     220,
     60,
     160
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 93.3,
    "medio": [
     40,
     90,
     200
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     120,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     120,
     220
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 111.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 88.3,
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
     128,
     128,
     128
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 146.7,
    "medio": [
     220,
     220,
     60
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     90,
     220
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     60,
     200
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     120,
     30
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     87,
     145,
     179
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     100,
     100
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
    "dif": 0.3,
    "medio": [
     201,
     151,
     117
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
     230,
     120,
     20
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     200,
     40
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     145,
     145
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     70,
     120
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     140,
     40
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     200,
     90
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     60,
     60,
     180
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     120,
     60
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     80,
     200
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     160,
     180
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     90,
     40
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     70,
     170
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     0,
     128
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     200,
     78
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     180,
     70
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     128,
     0,
     128
    ]
   },
   "imagen_smask": {
    "clase": "mal",
    "dif": 88.3,
    "medio": [
     240,
     180,
     20
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 98.3,
    "medio": [
     225,
     135,
     35
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 64.0,
    "medio": [
     64,
     164,
     64
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 87.3,
    "medio": [
     100,
     220,
     250
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 83.3,
    "medio": [
     200,
     40,
     40
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 76.0,
    "medio": [
     86,
     94,
     149
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     160,
     160
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     120,
     20
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     120,
     20,
     160
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     120,
     200
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     120,
     20
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 160.0,
    "medio": [
     30,
     90,
     200
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 121.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 126.7,
    "medio": [
     240,
     230,
     140
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 71.7,
    "medio": [
     40,
     80,
     200
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     40,
     40
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 113.3,
    "medio": [
     220,
     60,
     160
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     150,
     30
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     40,
     160
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 93.3,
    "medio": [
     40,
     90,
     200
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     120,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     60,
     200
    ]
   },
   "cropbox": {
    "clase": "mal",
    "dif": 72.9,
    "medio": [
     116,
     155,
     132
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     170,
     90
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 111.7,
    "medio": [
     255,
     255,
     255
    ]
   },
   "cifrado_aes": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null
   }
  }
 }
};
