// Generado por medir/interactividad.py web: no editar a mano.
window.ARENA_INTERACTIVIDAD = {
 "generado": "2026-12-23",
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
   "inter": 0.4606,
   "ms": {
    "scroll": 3.56,
    "salto": 99.14,
    "zoom": 52.47,
    "gigante": 12193.3
   },
   "notas": {
    "scroll": 0.8209,
    "salto": 0.3255,
    "zoom": 0.6429,
    "gigante": 0.053
   },
   "abrir": 2.75,
   "zoom1000": 48.7,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "mupdf": {
   "inter": 0.4221,
   "ms": {
    "scroll": 8.2,
    "salto": 66.55,
    "zoom": 45.45,
    "gigante": 17953.64
   },
   "notas": {
    "scroll": 0.5617,
    "salto": 0.4427,
    "zoom": 0.6839,
    "gigante": 0.0
   },
   "abrir": 3.13,
   "zoom1000": 12.57,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "asscii": {
   "inter": 0.0,
   "ms": {
    "scroll": 2.85,
    "salto": 10.16,
    "zoom": 27.28,
    "gigante": 6911.61
   },
   "notas": {
    "scroll": 0.0,
    "salto": 0.0,
    "zoom": 0.0,
    "gigante": 0.0
   },
   "abrir": 2.56,
   "zoom1000": 6.88,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "salto": {
     "pagina": 1,
     "dif": 25.85
    },
    "scroll": {
     "pagina": 5,
     "dif": 28.03
    },
    "zoom": {
     "pagina": 1,
     "dif": 25.27
    },
    "gigante": {
     "motivo": "La manzana más grande no sale con sus guiones en su sitio (bien en 15 de 44 tramos): no hace caso del patrón de guiones o deforma los lados"
    }
   }
  },
  "sumatrapdf": {
   "inter": 0.5251,
   "ms": {
    "scroll": 9.5,
    "salto": 13.36,
    "zoom": 47.77,
    "gigante": 25126.38
   },
   "notas": {
    "scroll": 0.5159,
    "salto": 0.9148,
    "zoom": 0.6697,
    "gigante": 0.0
   },
   "abrir": 20.35,
   "zoom1000": 10.09,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "pdfjs": {
   "inter": 0.3352,
   "ms": {
    "scroll": 9.66,
    "salto": 87.6,
    "zoom": 96.88,
    "gigante": 113501.49
   },
   "notas": {
    "scroll": 0.5107,
    "salto": 0.3619,
    "zoom": 0.468,
    "gigante": 0.0
   },
   "abrir": 56.9,
   "zoom1000": 78.12,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "pdfkit": {
   "inter": 0.6062,
   "ms": {
    "scroll": 7.45,
    "salto": 14.06,
    "zoom": 29.39,
    "gigante": 9190.53
   },
   "notas": {
    "scroll": 0.5915,
    "salto": 0.8998,
    "zoom": 0.8082,
    "gigante": 0.1252
   },
   "abrir": 60.63,
   "zoom1000": 9.68,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "poppler": {
   "inter": 0.3221,
   "ms": {
    "scroll": 13.89,
    "salto": 49.6,
    "zoom": 140.82,
    "gigante": 26908.17
   },
   "notas": {
    "scroll": 0.3979,
    "salto": 0.5292,
    "zoom": 0.3614,
    "gigante": 0.0
   },
   "abrir": 4.92,
   "zoom1000": 26.48,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "ghostscript": {
   "inter": 0.3561,
   "ms": {
    "scroll": 15.0,
    "salto": 30.0,
    "zoom": 135.0,
    "gigante": null
   },
   "notas": {
    "scroll": 0.374,
    "salto": 0.677,
    "zoom": 0.3734,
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
   "inter": 0.243,
   "ms": {
    "scroll": 32.65,
    "salto": 41.84,
    "zoom": 200.61,
    "gigante": null
   },
   "notas": {
    "scroll": 0.1324,
    "salto": 0.5792,
    "zoom": 0.2604,
    "gigante": 0.0
   },
   "abrir": 18.81,
   "zoom1000": 32.38,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "puntillista": {
   "inter": 0.5361,
   "ms": {
    "scroll": 7.75,
    "salto": 14.45,
    "zoom": 47.13,
    "gigante": 16910.3
   },
   "notas": {
    "scroll": 0.5792,
    "salto": 0.8918,
    "zoom": 0.6735,
    "gigante": 0.0
   },
   "abrir": 1.74,
   "zoom1000": 11.91,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "laminapdf": {
   "inter": 0.8455,
   "ms": {
    "scroll": 1.06,
    "salto": 6.47,
    "zoom": 7.42,
    "gigante": 3365.2
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.382
   },
   "abrir": 3.27,
   "zoom1000": 2.73,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "kret-pdf-engine": {
   "inter": 0.612,
   "ms": {
    "scroll": 4.7,
    "salto": 9.19,
    "zoom": 40.96,
    "gigante": 706.64
   },
   "notas": {
    "scroll": 0.7346,
    "salto": 1.0,
    "zoom": 0.7135,
    "gigante": 0.0
   },
   "abrir": 0.68,
   "zoom1000": 8.31,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "gigante": {
     "motivo": "El glifo grande del cuadro testigo de texto no sale como el de la fuente incrustada (se aleja 30.0 de media): no usa la fuente del PDF"
    }
   }
  },
  "boquitapdf": {
   "inter": 0.75,
   "ms": {
    "scroll": 1.7,
    "salto": 3.82,
    "zoom": 11.93,
    "gigante": 4939.4
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 0.57,
   "zoom1000": 3.42,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "gigante": {
     "motivo": "La letra diminuta del cuadro testigo de texto sale demasiado clara o no sale (densidad de tinta 0.00 de la correcta): no dibuja el texto pequeño"
    }
   }
  },
  "kriptapdf": {
   "inter": 1.0,
   "ms": {
    "scroll": 1.3,
    "salto": 4.87,
    "zoom": 7.21,
    "gigante": 265.12
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 1.0
   },
   "abrir": 1.16,
   "zoom1000": 4.91,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "quijote": {
   "inter": 0.5089,
   "ms": {
    "scroll": 8.67,
    "salto": 18.72,
    "zoom": 46.8,
    "gigante": 19314.24
   },
   "notas": {
    "scroll": 0.5443,
    "salto": 0.8157,
    "zoom": 0.6755,
    "gigante": 0.0
   },
   "abrir": 0.83,
   "zoom1000": 11.14,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "sioyek": {
   "inter": 0.5231,
   "ms": {
    "scroll": 10.61,
    "salto": 12.03,
    "zoom": 48.51,
    "gigante": 20720.27
   },
   "notas": {
    "scroll": 0.4816,
    "salto": 0.9457,
    "zoom": 0.6653,
    "gigante": 0.0
   },
   "abrir": 2.02,
   "zoom1000": 12.42,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "churro": {
   "inter": 0.9226,
   "ms": {
    "scroll": 2.01,
    "salto": 6.83,
    "zoom": 13.39,
    "gigante": 1000.4
   },
   "notas": {
    "scroll": 0.9985,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.6921
   },
   "abrir": 437.24,
   "zoom1000": 5.59,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "anacleto": {
   "inter": 0.6663,
   "ms": {
    "scroll": 7.62,
    "salto": 12.58,
    "zoom": 13.46,
    "gigante": 8399.61
   },
   "notas": {
    "scroll": 0.5844,
    "salto": 0.9325,
    "zoom": 1.0,
    "gigante": 0.1482
   },
   "abrir": 1.1,
   "zoom1000": 11.46,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "pdfinitivo": {
   "inter": 0.8536,
   "ms": {
    "scroll": 1.74,
    "salto": 4.0,
    "zoom": 11.61,
    "gigante": 2963.21
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.4146
   },
   "abrir": 0.9,
   "zoom1000": 2.46,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "darkline": {
   "inter": 0.5,
   "ms": {
    "scroll": 1.42,
    "salto": 7.81,
    "zoom": 7.38,
    "gigante": 1191.85
   },
   "notas": {
    "scroll": 0.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 5.92,
   "zoom1000": 1.96,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "scroll": {
     "pagina": 10,
     "dif": 15.84
    },
    "gigante": {
     "motivo": "La manzana más grande no sale con sus guiones en su sitio (bien en 0 de 44 tramos): no hace caso del patrón de guiones o deforma los lados"
    }
   }
  },
  "onlyoffice": {
   "inter": 0.584,
   "ms": {
    "scroll": 6.09,
    "salto": 10.66,
    "zoom": 42.85,
    "gigante": 22663.96
   },
   "notas": {
    "scroll": 0.6541,
    "salto": 0.9812,
    "zoom": 0.7007,
    "gigante": 0.0
   },
   "abrir": 24.8,
   "zoom1000": 8.19,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "gigante": {
     "motivo": "La manzana más grande no sale con sus guiones en su sitio (bien en 0 de 44 tramos): no hace caso del patrón de guiones o deforma los lados"
    }
   }
  },
  "galgo": {
   "inter": 0.7352,
   "ms": {
    "scroll": 2.42,
    "salto": 3.86,
    "zoom": 12.39,
    "gigante": null
   },
   "notas": {
    "scroll": 0.9408,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 0.67,
   "zoom1000": 2.91,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "centollo": {
   "inter": 0.9241,
   "ms": {
    "scroll": 1.87,
    "salto": 3.43,
    "zoom": 10.99,
    "gigante": 984.3
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.6963
   },
   "abrir": 5.27,
   "zoom1000": 3.38,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "tinta": {
   "inter": 0.4039,
   "ms": {
    "scroll": 9.13,
    "salto": 63.38,
    "zoom": 54.89,
    "gigante": 20220.97
   },
   "notas": {
    "scroll": 0.5283,
    "salto": 0.4571,
    "zoom": 0.63,
    "gigante": 0.0
   },
   "abrir": 2.51,
   "zoom1000": 12.86,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "teseo": {
   "inter": 0.7368,
   "ms": {
    "scroll": 2.37,
    "salto": 6.33,
    "zoom": 11.68,
    "gigante": 52341.49
   },
   "notas": {
    "scroll": 0.9473,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 3.33,
   "zoom1000": 2.52,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "gopdf": {
   "inter": 0.7713,
   "ms": {
    "scroll": 4.83,
    "salto": 8.9,
    "zoom": 51.8,
    "gigante": 923.11
   },
   "notas": {
    "scroll": 0.7261,
    "salto": 1.0,
    "zoom": 0.6466,
    "gigante": 0.7127
   },
   "abrir": 0.65,
   "zoom1000": 6.06,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "reader-core": {
   "inter": 0.8215,
   "ms": {
    "scroll": 2.96,
    "salto": 3.57,
    "zoom": 13.14,
    "gigante": 3040.53
   },
   "notas": {
    "scroll": 0.8782,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.408
   },
   "abrir": 66.46,
   "zoom1000": 3.54,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "cotapdf": {
   "inter": 0.7991,
   "ms": {
    "scroll": 1.73,
    "salto": 3.5,
    "zoom": 15.69,
    "gigante": 6620.44
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 0.9872,
    "gigante": 0.2091
   },
   "abrir": 4.82,
   "zoom1000": 2.47,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "parrocha": {
   "inter": 0.9218,
   "ms": {
    "scroll": 1.76,
    "salto": 4.21,
    "zoom": 19.74,
    "gigante": 750.92
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 0.9217,
    "gigante": 0.7655
   },
   "abrir": 1.2,
   "zoom1000": 3.69,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "goodhartpdf": {
   "inter": 0.75,
   "ms": {
    "scroll": 1.18,
    "salto": 1.85,
    "zoom": 4.98,
    "gigante": null
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 0.38,
   "zoom1000": 1.48,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "zigzagpdf": {
   "inter": 0.9688,
   "ms": {
    "scroll": 2.45,
    "salto": 3.45,
    "zoom": 15.08,
    "gigante": 379.46
   },
   "notas": {
    "scroll": 0.937,
    "salto": 1.0,
    "zoom": 0.9985,
    "gigante": 0.9399
   },
   "abrir": 1.02,
   "zoom1000": 3.14,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "legio": {
   "inter": 0.8962,
   "ms": {
    "scroll": 2.45,
    "salto": 5.07,
    "zoom": 13.48,
    "gigante": 1189.84
   },
   "notas": {
    "scroll": 0.937,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.6478
   },
   "abrir": 1.09,
   "zoom1000": 3.48,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "solstice": {
   "inter": 0.7884,
   "ms": {
    "scroll": 2.87,
    "salto": 6.77,
    "zoom": 22.69,
    "gigante": 3340.58
   },
   "notas": {
    "scroll": 0.8878,
    "salto": 1.0,
    "zoom": 0.882,
    "gigante": 0.3839
   },
   "abrir": 1.14,
   "zoom1000": 5.18,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "colibri": {
   "inter": 0.7256,
   "ms": {
    "scroll": 2.24,
    "salto": 3.71,
    "zoom": 18.66,
    "gigante": 16284.27
   },
   "notas": {
    "scroll": 0.9648,
    "salto": 1.0,
    "zoom": 0.9377,
    "gigante": 0.0
   },
   "abrir": 1.45,
   "zoom1000": 3.54,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  }
 }
};
