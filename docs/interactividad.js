// Generado por medir/interactividad.py web: no editar a mano.
window.ARENA_INTERACTIVIDAD = {
 "generado": "2026-12-21",
 "maquina": "Apple M1 Pro, 32 GB",
 "repo": "https://github.com/devruso-php-caca/pdf-arena",
 "limite": 120,
 "memoria_gb": 24,
 "umbral_dibujo": 8.0,
 "subpruebas": [
  {
   "id": "scroll",
   "desc": "Pasar páginas (mediana por página, pergamino)",
   "bueno": 2.0,
   "malo": 50.0
  },
  {
   "id": "salto",
   "desc": "Saltar a una zona nueva (primera página fría)",
   "bueno": 10.0,
   "malo": 300.0
  },
  {
   "id": "zoom",
   "desc": "Ampliar (pergamino a 4000 px)",
   "bueno": 15.0,
   "malo": 500.0
  },
  {
   "id": "gigante",
   "desc": "Documento gigante (abismo a 1000 px)",
   "bueno": 300.0,
   "malo": 15000.0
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
   "inter": 0.4393,
   "ms": {
    "scroll": 3.65,
    "salto": 141.66,
    "zoom": 50.88,
    "gigante": 11327.23
   },
   "notas": {
    "scroll": 0.8131,
    "salto": 0.2206,
    "zoom": 0.6517,
    "gigante": 0.0718
   },
   "abrir": 2.51,
   "zoom1000": 44.79,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "mupdf": {
   "inter": 0.4338,
   "ms": {
    "scroll": 7.89,
    "salto": 67.11,
    "zoom": 45.34,
    "gigante": 12982.91
   },
   "notas": {
    "scroll": 0.5736,
    "salto": 0.4403,
    "zoom": 0.6846,
    "gigante": 0.0369
   },
   "abrir": 2.53,
   "zoom1000": 12.04,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "asscii": {
   "inter": 0.729,
   "ms": {
    "scroll": 2.88,
    "salto": 10.38,
    "zoom": 26.5,
    "gigante": 6789.19
   },
   "notas": {
    "scroll": 0.8867,
    "salto": 0.989,
    "zoom": 0.8377,
    "gigante": 0.2026
   },
   "abrir": 2.18,
   "zoom1000": 6.81,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "sumatrapdf": {
   "inter": 0.5214,
   "ms": {
    "scroll": 9.43,
    "salto": 13.81,
    "zoom": 49.05,
    "gigante": 20362.57
   },
   "notas": {
    "scroll": 0.5182,
    "salto": 0.9051,
    "zoom": 0.6621,
    "gigante": 0.0
   },
   "abrir": 25.92,
   "zoom1000": 10.45,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "pdfjs": {
   "inter": 0.3206,
   "ms": {
    "scroll": 10.84,
    "salto": 91.05,
    "zoom": 100.79,
    "gigante": 104213.72
   },
   "notas": {
    "scroll": 0.4749,
    "salto": 0.3506,
    "zoom": 0.4567,
    "gigante": 0.0
   },
   "abrir": 58.03,
   "zoom1000": 79.27,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "pdfkit": {
   "inter": 0.655,
   "ms": {
    "scroll": 6.16,
    "salto": 10.28,
    "zoom": 26.11,
    "gigante": 8822.99
   },
   "notas": {
    "scroll": 0.6505,
    "salto": 0.9919,
    "zoom": 0.8419,
    "gigante": 0.1357
   },
   "abrir": 57.04,
   "zoom1000": 9.98,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "poppler": {
   "inter": 0.3179,
   "ms": {
    "scroll": 13.98,
    "salto": 52.9,
    "zoom": 138.87,
    "gigante": 23081.1
   },
   "notas": {
    "scroll": 0.3959,
    "salto": 0.5102,
    "zoom": 0.3653,
    "gigante": 0.0
   },
   "abrir": 5.11,
   "zoom1000": 25.21,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "ghostscript": {
   "inter": 0.3854,
   "ms": {
    "scroll": 13.0,
    "salto": 22.0,
    "zoom": 144.0,
    "gigante": null
   },
   "notas": {
    "scroll": 0.4185,
    "salto": 0.7682,
    "zoom": 0.355,
    "gigante": 0.0
   },
   "abrir": 5.0,
   "zoom1000": 19.0,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "cuelgue"
   },
   "dibujo": {}
  },
  "xpdf": {
   "inter": 0.2451,
   "ms": {
    "scroll": 31.49,
    "salto": 44.47,
    "zoom": 190.19,
    "gigante": null
   },
   "notas": {
    "scroll": 0.1436,
    "salto": 0.5613,
    "zoom": 0.2757,
    "gigante": 0.0
   },
   "abrir": 65.39,
   "zoom1000": 32.56,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "puntillista": {
   "inter": 0.4616,
   "ms": {
    "scroll": 8.04,
    "salto": 45.73,
    "zoom": 46.58,
    "gigante": 12400.21
   },
   "notas": {
    "scroll": 0.5678,
    "salto": 0.553,
    "zoom": 0.6769,
    "gigante": 0.0487
   },
   "abrir": 2.3,
   "zoom1000": 12.12,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "laminapdf": {
   "inter": 0.8377,
   "ms": {
    "scroll": 1.12,
    "salto": 7.05,
    "zoom": 7.79,
    "gigante": 3801.26
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.3509
   },
   "abrir": 3.29,
   "zoom1000": 2.98,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "kret-pdf-engine": {
   "inter": 0.817,
   "ms": {
    "scroll": 4.96,
    "salto": 9.91,
    "zoom": 41.78,
    "gigante": 556.29
   },
   "notas": {
    "scroll": 0.7178,
    "salto": 1.0,
    "zoom": 0.7079,
    "gigante": 0.8422
   },
   "abrir": 0.52,
   "zoom1000": 7.48,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "boquitapdf": {
   "inter": 0.9217,
   "ms": {
    "scroll": 1.87,
    "salto": 3.66,
    "zoom": 13.57,
    "gigante": 1021.45
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.6868
   },
   "abrir": 1.29,
   "zoom1000": 3.49,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "kriptapdf": {
   "inter": 1.0,
   "ms": {
    "scroll": 1.29,
    "salto": 3.83,
    "zoom": 8.59,
    "gigante": 278.92
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 1.0
   },
   "abrir": 0.55,
   "zoom1000": 3.7,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "quijote": {
   "inter": 0.7069,
   "ms": {
    "scroll": 8.34,
    "salto": 19.25,
    "zoom": 49.47,
    "gigante": 645.9
   },
   "notas": {
    "scroll": 0.5564,
    "salto": 0.8074,
    "zoom": 0.6597,
    "gigante": 0.804
   },
   "abrir": 0.69,
   "zoom1000": 10.16,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "sioyek": {
   "inter": 0.535,
   "ms": {
    "scroll": 9.03,
    "salto": 12.51,
    "zoom": 47.03,
    "gigante": 15132.46
   },
   "notas": {
    "scroll": 0.5317,
    "salto": 0.9342,
    "zoom": 0.6741,
    "gigante": 0.0
   },
   "abrir": 2.54,
   "zoom1000": 12.32,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "churro": {
   "inter": 0.174,
   "ms": {
    "scroll": 30.96,
    "salto": 55.13,
    "zoom": 421.23,
    "gigante": 17032.83
   },
   "notas": {
    "scroll": 0.1489,
    "salto": 0.4981,
    "zoom": 0.0489,
    "gigante": 0.0
   },
   "abrir": 6.46,
   "zoom1000": 56.11,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "anacleto": {
   "inter": 0.6156,
   "ms": {
    "scroll": 7.51,
    "salto": 13.24,
    "zoom": 60.24,
    "gigante": 3777.52
   },
   "notas": {
    "scroll": 0.589,
    "salto": 0.9175,
    "zoom": 0.6035,
    "gigante": 0.3525
   },
   "abrir": 2.88,
   "zoom1000": 10.85,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "pdfinitivo": {
   "inter": 0.8218,
   "ms": {
    "scroll": 2.27,
    "salto": 4.07,
    "zoom": 20.35,
    "gigante": 2975.12
   },
   "notas": {
    "scroll": 0.9607,
    "salto": 1.0,
    "zoom": 0.913,
    "gigante": 0.4135
   },
   "abrir": 0.97,
   "zoom1000": 2.87,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "darkline": {
   "inter": 0.9107,
   "ms": {
    "scroll": 1.38,
    "salto": 4.87,
    "zoom": 6.91,
    "gigante": 1212.99
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.6429
   },
   "abrir": 2.58,
   "zoom1000": 1.85,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "onlyoffice": {
   "inter": 0.6001,
   "ms": {
    "scroll": 5.57,
    "salto": 9.77,
    "zoom": 40.26,
    "gigante": 20372.74
   },
   "notas": {
    "scroll": 0.6818,
    "salto": 1.0,
    "zoom": 0.7184,
    "gigante": 0.0
   },
   "abrir": 20.51,
   "zoom1000": 7.32,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "galgo": {
   "inter": 0.9545,
   "ms": {
    "scroll": 2.41,
    "salto": 3.51,
    "zoom": 18.83,
    "gigante": 378.39
   },
   "notas": {
    "scroll": 0.9421,
    "salto": 1.0,
    "zoom": 0.9351,
    "gigante": 0.9407
   },
   "abrir": 0.84,
   "zoom1000": 2.81,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "centollo": {
   "inter": 0.8676,
   "ms": {
    "scroll": 3.48,
    "salto": 4.85,
    "zoom": 18.16,
    "gigante": 982.17
   },
   "notas": {
    "scroll": 0.8279,
    "salto": 1.0,
    "zoom": 0.9455,
    "gigante": 0.6968
   },
   "abrir": 6.43,
   "zoom1000": 4.84,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "tinta": {
   "inter": 0.5503,
   "ms": {
    "scroll": 7.99,
    "salto": 12.39,
    "zoom": 48.74,
    "gigante": 13308.39
   },
   "notas": {
    "scroll": 0.5697,
    "salto": 0.937,
    "zoom": 0.6639,
    "gigante": 0.0306
   },
   "abrir": 7.97,
   "zoom1000": 12.37,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "teseo": {
   "inter": 0.8387,
   "ms": {
    "scroll": 4.32,
    "salto": 5.21,
    "zoom": 28.21,
    "gigante": 725.24
   },
   "notas": {
    "scroll": 0.7608,
    "salto": 1.0,
    "zoom": 0.8199,
    "gigante": 0.7744
   },
   "abrir": 2.31,
   "zoom1000": 4.79,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "gopdf": {
   "inter": 0.7745,
   "ms": {
    "scroll": 4.72,
    "salto": 9.15,
    "zoom": 54.7,
    "gigante": 850.03
   },
   "notas": {
    "scroll": 0.7332,
    "salto": 1.0,
    "zoom": 0.631,
    "gigante": 0.7338
   },
   "abrir": 0.43,
   "zoom1000": 6.47,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "reader-core": {
   "inter": 0.8643,
   "ms": {
    "scroll": 1.36,
    "salto": 2.09,
    "zoom": 12.17,
    "gigante": 2508.17
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.4572
   },
   "abrir": 53.91,
   "zoom1000": 2.08,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "cotapdf": {
   "inter": 0.7865,
   "ms": {
    "scroll": 1.88,
    "salto": 2.45,
    "zoom": 16.64,
    "gigante": 7546.92
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 0.9704,
    "gigante": 0.1756
   },
   "abrir": 5.57,
   "zoom1000": 2.96,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "parrocha": {
   "inter": 0.9093,
   "ms": {
    "scroll": 1.93,
    "salto": 4.54,
    "zoom": 19.49,
    "gigante": 925.84
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 0.9253,
    "gigante": 0.7119
   },
   "abrir": 2.52,
   "zoom1000": 4.08,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "goodhartpdf": {
   "inter": 0.9758,
   "ms": {
    "scroll": 1.22,
    "salto": 2.64,
    "zoom": 5.22,
    "gigante": 438.0
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.9033
   },
   "abrir": 0.89,
   "zoom1000": 1.53,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  }
 }
};
