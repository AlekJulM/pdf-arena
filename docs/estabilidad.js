// Generado por medir/estabilidad.py web: no editar a mano.
window.ARENA_ESTABILIDAD = {
 "generado": "2026-12-21",
 "maquina": "Apple M1 Pro, 32 GB",
 "repo": "https://github.com/devruso-php-caca/pdf-arena",
 "limite": 45,
 "memoria_gb": 24,
 "casos": [
  {
   "id": "arbol_ciclo",
   "categoria": "estructura",
   "desc": "El árbol de páginas se contiene a sí mismo (ciclo en /Kids)."
  },
  {
   "id": "arbol_hondo",
   "categoria": "estructura",
   "desc": "Árbol de páginas degenerado de 50.000 niveles (desborde de pila)."
  },
  {
   "id": "prev_bucle",
   "categoria": "estructura",
   "desc": "/Prev de la xref apunta a la propia xref (bucle)."
  },
  {
   "id": "xrefstm_bucle",
   "categoria": "estructura",
   "desc": "/XRefStm y /Prev se apuntan a sí mismos (bucle; BoquitaPDF)."
  },
  {
   "id": "indice_desborde",
   "categoria": "estructura",
   "desc": "xref stream con /Index de 2^31 entradas (entero que desborda; BoquitaPDF)."
  },
  {
   "id": "longitud_enorme",
   "categoria": "estructura",
   "desc": "/Length de un stream miente: dice 2 GB sobre unos bytes."
  },
  {
   "id": "objeto_circular",
   "categoria": "estructura",
   "desc": "Dos objetos que se referencian en círculo."
  },
  {
   "id": "ancho_gigante",
   "categoria": "imagen",
   "desc": "Imagen de /Width y /Height mayores de 2^31 (BoquitaPDF)."
  },
  {
   "id": "bomba_flate",
   "categoria": "descompresion",
   "desc": "Stream Flate diminuto que se infla a 3 GB."
  },
  {
   "id": "flate_roto",
   "categoria": "descompresion",
   "desc": "Stream con /Filter FlateDecode y datos basura."
  },
  {
   "id": "ps4_pila",
   "categoria": "interprete",
   "desc": "Función tipo 4 con `roll`/`copy` de cuentas enormes (pila sin tope)."
  },
  {
   "id": "clip_hondo",
   "categoria": "interprete",
   "desc": "200.000 recortes `q ... W n` anidados sin `Q`."
  },
  {
   "id": "contenidos_pegados",
   "categoria": "interprete",
   "desc": "/Contents con dos flujos que funden dos tokens (BoquitaPDF)."
  },
  {
   "id": "nombre_largo",
   "categoria": "interprete",
   "desc": "Un nombre con 600 escapes #41 (búfer de nombre; BoquitaPDF)."
  },
  {
   "id": "xobject_recursivo",
   "categoria": "interprete",
   "desc": "Un Form XObject que se dibuja a sí mismo (recursión infinita)."
  },
  {
   "id": "indice_signo",
   "categoria": "estructura",
   "desc": "xref stream con /Index cuya suma desborda int64 y esquiva el guarda >INT_MAX (escritura OOB; kret)."
  },
  {
   "id": "cmap_enorme",
   "categoria": "fuente",
   "desc": "Fuente Type0 con un CMap de millones de llaves `{` (pila del lexer; LaminaPDF)."
  },
  {
   "id": "funcion_enorme",
   "categoria": "interprete",
   "desc": "Función tipo 4 válida pero descomunal con un salto adelante de >1 MB (JIT ARM64; Anacleto)."
  },
  {
   "id": "ccitt_gigante",
   "categoria": "imagen",
   "desc": "CCITTFax con /Columns y /Height de 2^24 sobre 3 bytes (relleno de 2^45 bytes; PDFinitivo)."
  },
  {
   "id": "jpeg_sin_huffman",
   "categoria": "imagen",
   "desc": "JPEG baseline sin tablas de Huffman (DHT) que el escaneo usa (PDFinitivo)."
  },
  {
   "id": "guion_q",
   "categoria": "interprete",
   "desc": "Guiones de 100.000 números y 40.000 `q` sin `Q` (copia del estado; Teseo)."
  },
  {
   "id": "longitud_propia",
   "categoria": "estructura",
   "desc": "El /Length de un stream apunta a su propio objeto (recursión; goPDF)."
  },
  {
   "id": "xref_negativa",
   "categoria": "estructura",
   "desc": "Subsección de la xref clásica que empieza en el objeto -1 (índice negativo; goPDF)."
  },
  {
   "id": "type3_anidado",
   "categoria": "fuente",
   "desc": "Texto Type3 dentro de 12 Form XObjects anidados (pila de marcos reubicada; Anacleto)."
  },
  {
   "id": "contenidos_miles",
   "categoria": "interprete",
   "desc": "/Contents con 300.000 streams pequeños (un hilo por stream, sin tope; Cota)."
  },
  {
   "id": "nombre_hex",
   "categoria": "interprete",
   "desc": "`/Im#31 Do` (Im1, una imagen) junto a un Form con la clave /Im#2331 (Im#31): nombres sin decodificar (KriptaPDF)."
  }
 ],
 "lectores": [
  {
   "id": "pdfium",
   "nombre": "PDFium 8206",
   "nota": "Chrome, Edge",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "mupdf",
   "nombre": "MuPDF 1.28.7",
   "nota": "zathura",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "asscii",
   "nombre": "ASSCII 0.9 / MuPDF 1.28.7",
   "nota": "MuPDF con dispositivo ASCII ANSI 256, hasta 80 × 40",
   "autor": "@LarryWalters_",
   "emoji": null,
   "asan": false
  },
  {
   "id": "sumatrapdf",
   "nombre": "SumatraPDF 3.6.1",
   "nota": "su motor, compilado en macOS",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "pdfjs",
   "nombre": "pdf.js 6.5.438",
   "nota": "Firefox; medido en Node",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "pdfkit",
   "nombre": "PDFKit macOS 26.6.2",
   "nota": "Vista Previa, Safari",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "poppler",
   "nombre": "Poppler 24.04.0",
   "nota": "Evince, Okular",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "ghostscript",
   "nombre": "Ghostscript 10.08.1",
   "nota": "",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "xpdf",
   "nombre": "Xpdf 4.06",
   "nota": "un proceso nuevo por paso",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "puntillista",
   "nombre": "El Puntillista 4 + MuPDF 1.28.7",
   "nota": "hecho a medida para la arena",
   "autor": "felipebasurto",
   "emoji": null,
   "asan": false
  },
  {
   "id": "laminapdf",
   "nombre": "LaminaPDF 0.5.0",
   "nota": "",
   "autor": "NachE",
   "emoji": null,
   "asan": true
  },
  {
   "id": "kret-pdf-engine",
   "nombre": "kret-pdf-engine 0.1.0 (arena-5f0974a)",
   "nota": "",
   "autor": "no0bie",
   "emoji": null,
   "asan": true
  },
  {
   "id": "boquitapdf",
   "nombre": "BoquitaPDF 3.0.0",
   "nota": "",
   "autor": "AlekJulM",
   "emoji": null,
   "asan": true
  },
  {
   "id": "kriptapdf",
   "nombre": "KriptaPDF 1.0.0",
   "nota": "derivado de kret-pdf-engine",
   "autor": "Kripta-Studios",
   "emoji": null,
   "asan": true
  },
  {
   "id": "quijote",
   "nombre": "Quijote 2 + MuPDF 1.28.7",
   "nota": "MuPDF más motores propios contra los molinos de viento",
   "autor": "DVerdeV",
   "emoji": null,
   "asan": true
  },
  {
   "id": "sioyek",
   "nombre": "Sioyek 2.0.0",
   "nota": "su motor, MuPDF 1.20.0, con sus pasos",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "churro",
   "nombre": "Churro 1 (PHP 8.6.0)",
   "nota": "PHP puro: ni una extensión de dibujo, solo zlib",
   "autor": "williamgds",
   "emoji": null,
   "asan": false
  },
  {
   "id": "anacleto",
   "nombre": "Anacleto 0.2.0",
   "nota": "motor propio, desde cero",
   "autor": "vgb95",
   "emoji": null,
   "asan": true
  },
  {
   "id": "pdfinitivo",
   "nombre": "PDFinitivo 0.1.4",
   "nota": "motor propio en Rust",
   "autor": "WinixRunFun",
   "emoji": null,
   "asan": false
  },
  {
   "id": "darkline",
   "nombre": "Darkline 68cc830",
   "nota": "su motor, hayro, en Rust",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "onlyoffice",
   "nombre": "ONLYOFFICE 10.0.0.169",
   "nota": "Desktop Editors y Docs",
   "autor": null,
   "emoji": null,
   "asan": false
  },
  {
   "id": "galgo",
   "nombre": "Galgo 0.1.0",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "s-counago",
   "emoji": null,
   "asan": false
  },
  {
   "id": "centollo",
   "nombre": "centollo-pdf 1.0.0",
   "nota": "motor propio en Rust, rasterizado en CPU",
   "autor": "kudedev",
   "emoji": null,
   "asan": false
  },
  {
   "id": "tinta",
   "nombre": "tinta 0.3.1",
   "nota": "visor minimalista en Rust, motor propio y MuPDF",
   "autor": "ivanheral",
   "emoji": null,
   "asan": false
  },
  {
   "id": "teseo",
   "nombre": "Teseo 0.1.0",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "aintoniodev",
   "emoji": null,
   "asan": false
  },
  {
   "id": "gopdf",
   "nombre": "goPDF 0.1.2",
   "nota": "motor propio en Go puro, sin cgo",
   "autor": "antooro",
   "emoji": null,
   "asan": false
  },
  {
   "id": "reader-core",
   "nombre": "reader-core 0.1.1",
   "nota": "motor en Rust puro sobre Hayro y Vello CPU",
   "autor": "caviri",
   "emoji": null,
   "asan": false
  },
  {
   "id": "cotapdf",
   "nombre": "Cota PDF 0.1.9",
   "nota": "motor propio en Rust, sin MuPDF ni PDFium",
   "autor": "robexe7",
   "emoji": null,
   "asan": false
  },
  {
   "id": "parrocha",
   "nombre": "parrocha 0.1.8",
   "nota": "motor propio en C++23, sin dependencias",
   "autor": "jesus-seijas-sp",
   "emoji": null,
   "asan": true
  },
  {
   "id": "goodhartpdf",
   "nombre": "GoodhartPDF 1.0.0",
   "nota": "motor propio en C11, con una ruta rápida por cada monstruo y un intérprete general de respaldo",
   "autor": "XMihura",
   "emoji": null,
   "asan": true
  }
 ],
 "resultados": {
  "pdfium": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.447,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.183,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.193,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.482,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   }
  },
  "mupdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.544,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: ignoring xref section recursion at offset 299"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: ignoring xref section recursion at offset 299"
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: repairing PDF document"
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "limit error: integer overflow in image"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 12.92,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: read error; treating as end of file"
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.04,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "limit error: layer/clip nesting too deep"
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: repairing PDF document"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "syntax error: missing font descriptor"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.04,
    "stderr": "warning: ... repeated 66049 times..."
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": "warning: padding truncated image"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "limit error: too many nested graphics states"
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: repairing PDF document"
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.572,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   }
  },
  "asscii": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.589,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: ignoring xref section recursion at offset 299"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: ignoring xref section recursion at offset 299"
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: format error: damaged document"
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 13.077,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: read error; treating as end of file"
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "error: format error: damaged document"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "error: syntax error: missing font descriptor"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "warning: ... repeated 66049 times..."
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: format error: damaged document"
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.381,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   }
  },
  "sumatrapdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": "format error: cycle in page tree"
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.954,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "warning: ignoring xref section recursion at offset 299"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "warning: ignoring xref section recursion at offset 299"
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "warning: repairing PDF document"
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 26.758,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "warning: read error; treating as end of file"
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.069,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: dropping unclosed device"
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "warning: ... repeated 3 times..."
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: repairing PDF document"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": "syntax error: missing font descriptor"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.089,
    "stderr": "warning: ... repeated 66049 times..."
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": "warning: padding truncated image"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "warning: dropping unclosed device"
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "warning: ... repeated 2 times..."
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "warning: repairing PDF document"
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.952,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": ""
   }
  },
  "pdfjs": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.398,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.743,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.325,
    "stderr": "Warning: readXRef - skipping XRef table since it was already parsed."
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.279,
    "stderr": "Warning: readXRef - skipping XRef table since it was already parsed."
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.28,
    "stderr": "Warning: readXRef - skipping XRef table since it was already parsed."
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.284,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.284,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.276,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.157,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.681,
    "stderr": "Warning: Invalid stream: \"FormatError: Unknown compression method in flate stream: 101, 115\""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.374,
    "stderr": "Warning: Failed to compile PostScript function to wasm, falling back to JS"
   },
   "clip_hondo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.013,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.375,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.326,
    "stderr": "Warning: Name token is longer than allowed by the spec: 600"
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.354,
    "stderr": "Warning: getOperatorList - ignoring XObject: \"Error: getOperatorList - ignoring circular reference: 5R\"."
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.303,
    "stderr": "Warning: readXRef - skipping XRef table since it was already parsed."
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.39,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.395,
    "stderr": "Warning: Failed to compile PostScript function to wasm, falling back to JS"
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.624,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.309,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "guion_q": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.134,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.297,
    "stderr": "Warning: Ignoring circular reference: 4R."
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.288,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.301,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.082,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.679,
    "stderr": ""
   }
  },
  "pdfkit": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.113,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.056,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 9.736,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.066,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.214,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.101,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.102,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.118,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.063,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.084,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.077,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.105,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.814,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.07,
    "stderr": ""
   }
  },
  "poppler": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.175,
    "stderr": "poppler/error: Loop in Pages tree"
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.469,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "poppler/error: Infinite loop in xref table"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "poppler/error: Infinite loop in xref table"
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "poppler/error: Couldn't read xref table"
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": "poppler/error: Leftover args in content stream"
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "poppler/error: Bad image parameters"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 17.776,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": "poppler/error (282): Unknown compression method in flate stream"
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "poppler/error: Stack overflow in PostScript function"
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.495,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": "poppler/error (2488): Warning: name token is longer than what the specification says it can be"
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "poppler/error: Couldn't read xref table"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.099,
    "stderr": "poppler/error: non-embedded font using identity encoding: X"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.363,
    "stderr": "poppler/error (546): Bad two dim code (0000) in CCITTFax stream"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "Corrupt JPEG data: bad Huffman code"
   },
   "guion_q": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 12.154,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.195,
    "stderr": "poppler/error: Unknown operator 'endstream'"
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.216,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
    "stderr": ""
   }
  },
  "ghostscript": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.065,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.188,
    "stderr": "GPL Ghostscript 10.08.1: Unrecoverable error, exit code 255"
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 17.845,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 24.395,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.038,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.066,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.081,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 19.267,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.038,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.725,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.078,
    "stderr": ""
   }
  },
  "xpdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.096,
    "stderr": "Syntax Error: Loop in Pages tree"
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.673,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": "Syntax Warning: Infinite loop in xref table"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": "Syntax Warning: Infinite loop in xref table"
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": "Syntax Warning: PDF file is damaged - attempting to reconstruct xref table..."
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": "Syntax Error: Leftover args in content stream"
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.046,
    "stderr": "Out of memory"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.27,
    "stderr": "Syntax Error (48887): Decompression bomb in flate stream"
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": "Syntax Error (282): Unknown compression method in flate stream"
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.056,
    "stderr": "Syntax Error: Stack overflow in PostScript function"
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.361,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": "Syntax Error: Loop in content streams"
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.04,
    "stderr": "Syntax Error: Couldn't read xref table"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.101,
    "stderr": "Syntax Error: Couldn't find a font for 'X'"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.107,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.212,
    "stderr": "Syntax Error (546): Bad two dim code (0000) in CCITTFax stream"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.06,
    "stderr": "Syntax Error (571): Bad DCT data: invalid Huffman table index"
   },
   "guion_q": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 6.286,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.148,
    "stderr": "Syntax Error: Invalid object type for content stream"
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.061,
    "stderr": "Syntax Warning: PDF file is damaged - attempting to reconstruct xref table..."
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.845,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.07,
    "stderr": ""
   }
  },
  "puntillista": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.551,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: ignoring xref section recursion at offset 299"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: ignoring xref section recursion at offset 299"
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: repairing PDF document"
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 8.126,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: read error; treating as end of file"
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: repairing PDF document"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": "syntax error: missing font descriptor"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": "warning: ... repeated 66049 times..."
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": "warning: padding truncated image"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: repairing PDF document"
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.583,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   }
  },
  "laminapdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.069,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bomba_flate": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.019,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.163,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior ./lectores-asan/laminapdf/_deps/laminapdf-src/core/syntax/document.cpp:521:73"
    }
   },
   "cmap_enorme": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.019,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==70724==ABORTING"
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.089,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.045,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.402,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   }
  },
  "kret-pdf-engine": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.088,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.094,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.854,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.084,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior ./lectores-asan/kret-pdf-engine/_deps/kret_pdf_engine-src/src/bp_pdf.c:1829:70"
    }
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.009,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   }
  },
  "boquitapdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.061,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.398,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.314,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   }
  },
  "kriptapdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.045,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.04,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.123,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.869,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.096,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_hex": {
    "estado": "cierre",
    "senal": "SIGBUS",
    "sanitizer": false,
    "real": 0.015,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGKILL",
     "sanitizer": true,
     "stderr": "==57348==Hint: this fault was caused by a dereference of a high value address (see register values below).  Disassemble the provided pc to learn which register was used."
    }
   }
  },
  "quijote": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.363,
    "stderr": "warning: page tree load failed; falling back to slow lookup",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: page tree load failed; falling back to slow lookup"
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "warning: ignoring xref section recursion at offset 299",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ignoring xref section recursion at offset 299"
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: ignoring xref section recursion at offset 299",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ignoring xref section recursion at offset 299"
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: PDF stream Length incorrect",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: PDF stream Length incorrect"
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: ... repeated 2 times...",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ... repeated 2 times..."
    }
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 9.903,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: read error; treating as end of file",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: read error; treating as end of file"
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.039,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "warning: dropping unclosed PDF processor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: dropping unclosed PDF processor"
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: repairing PDF document",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: repairing PDF document"
    }
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": "syntax error: missing font descriptor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "syntax error: missing font descriptor"
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.066,
    "stderr": "warning: ... repeated 66049 times...",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ... repeated 66049 times..."
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": "warning: padding truncated image",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: padding truncated image"
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.039,
    "stderr": "warning: dropping unclosed PDF processor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: dropping unclosed PDF processor"
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: PDF stream Length incorrect",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: PDF stream Length incorrect"
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: repairing PDF document",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: repairing PDF document"
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.964,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   }
  },
  "sioyek": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "error: cycle in page tree"
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.608,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: ignoring xref section recursion at offset 299"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: ignoring xref section recursion at offset 299"
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: repairing PDF document"
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: image is too wide"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 13.185,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: read error; treating as end of file"
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.387,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: ... repeated 2 times..."
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "warning: cannot load object (2 0 R) into cache"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": "warning: found duplicate fz_icc_link in the store"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": "warning: ... repeated 4225 times..."
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "error: image is too high"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "Corrupt JPEG data: bad Huffman code"
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.079,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: repairing PDF document"
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.673,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   }
  },
  "churro": {
   "arbol_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.005,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.274,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.113,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.113,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.114,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.113,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.125,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 17.852,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.112,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.137,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.407,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.111,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.107,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.111,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.12,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.444,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.136,
    "stderr": "churro: solo imágenes de 8 bits en gris o RGB"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.043,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.199,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.122,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.123,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 7.467,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.191,
    "stderr": ""
   }
  },
  "anacleto": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.043,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "anacleto: imagen: error 4",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 4"
    }
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 14.044,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.066,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "anacleto: imagen: error 1",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 1"
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.519,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   }
  },
  "pdfinitivo": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.971,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.063,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.039,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 3.986,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.331,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.327,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   }
  },
  "darkline": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.523,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.12,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.465,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": ""
   }
  },
  "onlyoffice": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.752,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 1.378,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.179,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.171,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.176,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.179,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.172,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.182,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.367,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.22,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.179,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.025,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.209,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.184,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.186,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.422,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.289,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.228,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.009,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.214,
    "stderr": ""
   },
   "guion_q": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 9.754,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.434,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.173,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.18,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.565,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.777,
    "stderr": ""
   }
  },
  "galgo": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.096,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.807,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.385,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   }
  },
  "centollo": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.072,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.105,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   }
  },
  "tinta": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.272,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 12.952,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 5.245,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.046,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "guion_q": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 10.323,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.381,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   }
  },
  "teseo": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.065,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.171,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.152,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guion_q": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 12.467,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.161,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   }
  },
  "gopdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 11.319,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.146,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.393,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.789,
    "stderr": "\truntime/mgc.go:1711 +0x130"
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "\tgopdf/cmd/gopdf/main.go:65 +0x334"
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.49,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   }
  },
  "reader-core": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.06,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.07,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   }
  },
  "cotapdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.095,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.093,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.046,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.421,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   }
  },
  "parrocha": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.065,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 7.081,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.079,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.359,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.071,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.064,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   }
  },
  "goodhartpdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.145,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   }
  }
 },
 "fuzz": {
  "pdfium": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "mupdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "asscii": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "sumatrapdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "pdfjs": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "pdfkit": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "poppler": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "ghostscript": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "xpdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "puntillista": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "laminapdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "kret-pdf-engine": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "boquitapdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "kriptapdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "quijote": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 148,
     "cierre": 2,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 2
    },
    "peores": [
     {
      "fichero": "fuzz_funcion_0085.pdf",
      "estado": "cierre",
      "senal": "SIGABRT",
      "sanitizer": true,
      "detalle": "    #1 0x000100a6ed70 in cargar_xref fichero.c:687"
     },
     {
      "fichero": "fuzz_imagen_0057.pdf",
      "estado": "cierre",
      "senal": "SIGABRT",
      "sanitizer": true,
      "detalle": "    #3 0x000104eee750 in cargar_xref fichero.c:687"
     }
    ]
   }
  },
  "sioyek": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "churro": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "anacleto": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "pdfinitivo": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "darkline": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "onlyoffice": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "galgo": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "centollo": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "tinta": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "teseo": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "gopdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "reader-core": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "cotapdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  },
  "parrocha": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 149,
     "cierre": 1,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 1
    },
    "peores": [
     {
      "fichero": "fuzz_basico_0018.pdf",
      "estado": "cierre",
      "senal": "SIGABRT",
      "sanitizer": true,
      "detalle": "    #4 0x000102ae41ac in parrocha::Document::peek_node(long long, parrocha::NodeInfo*) document.cpp:1116"
     }
    ]
   }
  },
  "goodhartpdf": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   },
   "asan": {
    "n": 150,
    "cuenta": {
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
   }
  }
 },
 "notas": {
  "asscii": "Arnés: aguanta 14 de los casos (la cebolla da «clip/group nesting limit»). Asignador con tope de 512 MiB. Catalogado en la revisión: pages.c escribe estructuras internas de MuPDF (fwd_page_map, map_page_count) para recorrer árboles de más de 8192 páginas, correcto con la 1.28.7 pero peligroso con otra versión.",
  "pdfjs": "Arnés: se cuelga con la bomba de descompresión (bomba_flate), con los 200.000 recortes anidados (clip_hondo) con 40.000 q sin Q y un patrón de guiones de 100.000 números (guion_q) y con un /Contents de 300.000 streams (contenidos_miles).",
  "poppler": "Arnés: se queda sin memoria con 40.000 q sin Q y un patrón de guiones de 100.000 números (guion_q): copia el estado gráfico entero, guiones incluidos, en cada q, sin tope de anidamiento.",
  "xpdf": "Arnés: se queda sin memoria con 40.000 q sin Q y un patrón de guiones de 100.000 números (guion_q): copia el estado gráfico entero, guiones incluidos, en cada q, sin tope de anidamiento.",
  "laminapdf": "Arnés: se cuelga con la bomba de descompresión (bomba_flate), porque guarda el flujo entero en vez de leerlo poco a poco; se cae (SIGSEGV; ASan: stack-overflow en cmap.cpp:24) con un CMap de millones de llaves `{`, porque el lexer recursiona una vez por llave (caso dirigido cmap_enorme); bajo UBSan, un /Index de xref con la suma desbordada da UB en document.cpp:521 (indice_signo). Catalogados en la revisión: recursión infinita en objectAt (solo desde las firmas), Brotli sin tope de expansión, y en macOS vuelve a mapear el fichero con mmap(MAP_FIXED) sin comprobar el resultado; hay carreras de hilos en lp_view (la arena no lo usa). Solo debe abrir los PDFs de la arena.",
  "kret-pdf-engine": "Arnés: en caja negra aguanta todo salvo los 300.000 streams de /Contents (contenidos_miles), que se cuelgan: cada stream le cuesta en proporción al tamaño de la página (0,46 ms a 1000 px, 0,04 a 300 px), así que se va a unos 140 s. Catalogados en la revisión: un xref stream con un /Index cuya suma first+cnt desborda int64 esquiva el guarda >INT_MAX y lleva a una escritura fuera del array xref (caso dirigido indice_signo; bajo ASan/UBSan aborta en el desbordamiento con signo, bp_pdf.c:1829; en release pasa callada); y en x86-64, (int)NaN en un re con una cm infinita. El /Width>16 MiB de la v0.1.0 ya está endurecido. Solo debe abrir los PDFs de la arena.",
  "boquitapdf": "Arnés: la v3.0.0 (PR n.º 35) aguanta los 26 casos y el fuzzing (150/150), limpio bajo ASan/UBSan, y ya no se cae en la malla, el monstruo válido que tumbaba a la v2.0.0 (una lectura de NULL en su Inflate paralelo, al liberar tp_p1 antes de la fase de resolución). Catalogados en la revisión (solo con PDFs hostiles a medida, no en el corpus): lectura fuera de límites en el parser CFF cuando los offsets del INDEX no son monótonos ≤ last_off (cff_parse_index/cff_index_item → cs2_exec/cff_parse_dict, con un FontFile3 malicioso); malla tipo 5 con /VerticesPerRow sin tope y malloc/realloc sin comprobar NULL (DoS); carrera en la init de la tabla del IDCT (jpeg_idct8x8); strtod sobre el buffer Type1 sin terminador (/FontMatrix); (int)NaN en try_fast_subpixel_fill con una CTM con NaN; y los del intérprete PostScript: tpool[18] y reg[64] desbordan con poca profundidad de pila, eval_prefix_to_pc repite la pila sin límites (tmp[32]/stk[128]), la xref sigue /XRefStm y /Prev a la vez con profundidad 32, y recursión sin límite en sim_epilogue_deps. Nuevos en la v3.0.0, solo sin memoria: pgb_path_grow_* sin comprobar el realloc y surf->clip sin comprobar el malloc.",
  "kriptapdf": "Arnés: se cae con un nombre escrito con #xx (nombre_hex), el caso dirigido a él: el prefiltro de sus franjas fijas (FIJO_FRANJAS, kripta_fijo_franjas.inc) copia los nombres sin decodificar, encuentra un Form donde el intérprete encuentra una imagen y la pinta a tamaño de página sobre una superficie falsa de 16 floats; en caja negra, SIGSEGV o SIGBUS, y con ASan, una escritura fuera de límites (composite_straight_px, bp_rast.c:411). Corrige el /Index de kret: indice_signo aguanta, también con ASan. Catalogados en la revisión, sin caso en el corpus: lectura por un puntero arbitrario si el número de objeto de una xref stream, pasado a int, coincide con el centinela de las imágenes en línea; desbordamiento entero en los recortes por franjas (c1_tmp_asegurar) con 2^26 aristas; carrera entre A70 y C1 con recortes en contenidos de 16 MiB o más; un /VE de contenido opcional de coste exponencial; bombas Flate en fuentes y Type3; y el (int)NaN de kret en x86-64.",
  "quijote": "Arnés: aguanta los 24 casos estructurales. Bajo UBSan, el fuzzing destapa UB al parsear números: xref_tabla convierte -1 a unsigned long long (fichero.c:665) y leer_objeto convierte 1e12 a int (objetos.c:280).",
  "churro": "Arnés: se cuelga con un ciclo en el árbol de páginas (arbol_ciclo) y con un /Length que apunta a su propio objeto (longitud_propia). Antes dejaba vivos los procesos de pcntl_fork al cortarlo con SIGTERM; la arena ahora mata el grupo entero cuando el adaptador termina.",
  "anacleto": "Arnés: se cae (SIGBUS; ASan: BUS en jit.c:5742 al ejecutar el código JIT) con una función tipo 4 válida pero descomunal cuyo salto condicional adelante supera 1 MB, porque su JIT ARM64 (ar_parchear) no comprueba el alcance de los saltos (caso dirigido funcion_enorme); bajo UBSan, el fuzzing destapa UB al reparar la tabla de referencias (convierte 1e308 a unsigned long, pdf.c:2087). Catalogado en la revisión: un desbordamiento menor del heap al quedarse sin memoria (dispositivo.c:1557). Solo debe abrir los PDFs de la arena.",
  "pdfinitivo": "Arnés: la v0.1.4 (PR n.º 28) aguanta 23 de los 24 casos y el fuzzing (150/150); se queda sin memoria en ccitt_gigante: al rellenar en blanco las filas que faltan de una imagen CCITTFax reserva /Columns/8 × /Height bytes, cada dimensión acotada a 2^24 pero no su producto (2^45 bytes; imagen.rs). Con un JPEG cuyo escaneo usa una tabla de Huffman sin definir entra en pánico (jpeg.rs, jpeg_sin_huffman): sale limpio. Con PDFs hostiles solo provoca pánicos (índices, assert!) y crecimiento de memoria, no corrupción. Catalogados en la revisión: en macOS vuelve a mapear el fichero ya leído con mmap(MAP_FIXED) sin comprobar el resultado; si un hilo entra en pánico, el intérprete en flujo puede quedarse esperando; un JPEG con muchos marcadores SOS decodifica la imagen entera en cada uno (lentitud).",
  "onlyoffice": "Arnés: se cierra con SIGSEGV ante un árbol de páginas de 50.000 niveles (arbol_hondo), se cuelga con 200.000 recortes anidados sin cerrar (clip_hondo) y se queda sin memoria con 40.000 q sin Q y un patrón de guiones de 100.000 números (guion_q): copia el estado gráfico entero, guiones incluidos, en cada q.",
  "galgo": "Arnés: aguanta los 24 casos. Con PDFs hostiles solo provoca pánicos, abortos y crecimiento de memoria sin tope (zonas de Deflate, Trozos; desbordamiento del predictor en documento.rs:628), no corrupción.",
  "centollo": "Arnés: la v1.0.0 (motor propio, ya sin hayro ni vello) aguanta los 26 casos y el fuzzing (150/150); corrige los dos fallos de la v0.2.0, que se quedaba sin memoria con ancho_gigante (ahora el lado va acotado a 262.144) y abortaba (SIGABRT) con ccitt_gigante (ahora /Columns debe ser igual a /Width). Con PDFs hostiles solo provoca pánicos; topes por todas partes (try_reserve), nada iterativo sin límite y solo tres bloques unsafe (el mmap del clon APFS, pread64 en Linux y SIMD/FFI en scan-inflate).",
  "tinta": "Desde la v0.3.1, con motor propio: se queda sin memoria en clip_hondo (guarda una máscara de página entera por cada recorte anidado) y en guion_q (clona el array de guiones en cada «q» sin tope; su selector enruta ese patrón a su motor en vez de a MuPDF). El resto lo aguanta, y el fuzzing, 150/150 limpio.",
  "cotapdf": "Arnés: se cuelga con un /Contents de 300.000 streams pequeños (contenidos_miles), el caso dirigido a él: descomprime los streams de /Contents con un hilo del sistema por stream, sin tope (render/content.rs: page_contents). Catalogados en la revisión, solo DoS: CCITT sin tope de filas, presupuesto de Inflate que se comprueba tarde, funciones de costura exponenciales, predictor PNG de 2 GB, JBIG2 a un byte por píxel y un pánico por desbordamiento en las object streams.",
  "parrocha": "Fuzzing: bajo ASan/UBSan, una de las 150 mutaciones destapa un desbordamiento con signo al convertir un entero de más de 19 dígitos en un diccionario del árbol de páginas (fast_peek, document.cpp:942); en caja negra, 150/150, y aguanta los 26 casos. Anotados en la revisión, con un PDF hostil a medida (solo debe abrir los de la arena): escritura fuera de límites en los registros u16 del compilador de funciones tipo 4 (type4.cpp) y en big_content_stream (interp.cpp), un uso tras liberar de lectura en ext_gstate, SIGABRT en Type1 con /Encoding al final del cleartext, std::terminate si falla /Resources con el contenido en flujo, y DoS por Flate sin tope real, patrones directos exponenciales y subrs Type1 sin límite de pasos."
 }
};
