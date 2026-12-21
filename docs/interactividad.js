// Generado por medir/interactividad.py web: no editar a mano.
window.ARENA_INTERACTIVIDAD = {
 "generado": "2026-12-20",
 "maquina": "Apple M1 Pro, 32 GB",
 "repo": "https://github.com/devruso-php-caca/pdf-arena",
 "limite": 120,
 "memoria_gb": 24,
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
   "nombre": "BoquitaPDF 2.0.0",
   "nota": "",
   "autor": "AlekJulM",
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
   "nombre": "Anacleto 0.1.0",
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
   "nombre": "centollo-pdf 0.2.0",
   "nota": "Rust con Hayro y Vello CPU modificados",
   "autor": "kudedev",
   "emoji": null
  },
  {
   "id": "tinta",
   "nombre": "tinta 0.2.0",
   "nota": "visor minimalista en Rust, sobre MuPDF",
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
   "nombre": "reader-core",
   "nota": "motor propio en Rust",
   "autor": "caviri",
   "emoji": null
  }
 ],
 "resultados": {
  "pdfium": {
   "inter": 0.468,
   "ms": {
    "scroll": 3.52,
    "salto": 104.78,
    "zoom": 44.24,
    "gigante": 12484.57
   },
   "notas": {
    "scroll": 0.8244,
    "salto": 0.3093,
    "zoom": 0.6916,
    "gigante": 0.0469
   },
   "abrir": 1.77,
   "zoom1000": 41.42,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "mupdf": {
   "inter": 0.4526,
   "ms": {
    "scroll": 8.03,
    "salto": 50.21,
    "zoom": 45.81,
    "gigante": 13085.64
   },
   "notas": {
    "scroll": 0.5682,
    "salto": 0.5256,
    "zoom": 0.6816,
    "gigante": 0.0349
   },
   "abrir": 2.73,
   "zoom1000": 11.77,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "asscii": {
   "inter": 0.7279,
   "ms": {
    "scroll": 2.91,
    "salto": 10.03,
    "zoom": 26.91,
    "gigante": 6982.13
   },
   "notas": {
    "scroll": 0.8835,
    "salto": 0.9991,
    "zoom": 0.8333,
    "gigante": 0.1955
   },
   "abrir": 2.37,
   "zoom1000": 7.26,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "sumatrapdf": {
   "inter": 0.5244,
   "ms": {
    "scroll": 9.75,
    "salto": 13.26,
    "zoom": 47.29,
    "gigante": 20683.43
   },
   "notas": {
    "scroll": 0.5079,
    "salto": 0.917,
    "zoom": 0.6725,
    "gigante": 0.0
   },
   "abrir": 22.8,
   "zoom1000": 10.43,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "pdfjs": {
   "inter": 0.2976,
   "ms": {
    "scroll": 11.71,
    "salto": 122.53,
    "zoom": 94.14,
    "gigante": 102981.27
   },
   "notas": {
    "scroll": 0.451,
    "salto": 0.2633,
    "zoom": 0.4762,
    "gigante": 0.0
   },
   "abrir": 54.33,
   "zoom1000": 79.31,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "pdfkit": {
   "inter": 0.6484,
   "ms": {
    "scroll": 6.35,
    "salto": 11.47,
    "zoom": 24.8,
    "gigante": 8801.32
   },
   "notas": {
    "scroll": 0.6411,
    "salto": 0.9597,
    "zoom": 0.8566,
    "gigante": 0.1363
   },
   "abrir": 61.05,
   "zoom1000": 9.09,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "poppler": {
   "inter": 0.3177,
   "ms": {
    "scroll": 13.79,
    "salto": 52.46,
    "zoom": 142.44,
    "gigante": 24160.61
   },
   "notas": {
    "scroll": 0.4002,
    "salto": 0.5127,
    "zoom": 0.3581,
    "gigante": 0.0
   },
   "abrir": 5.76,
   "zoom1000": 24.61,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "ghostscript": {
   "inter": 0.3921,
   "ms": {
    "scroll": 12.0,
    "salto": 22.0,
    "zoom": 143.0,
    "gigante": null
   },
   "notas": {
    "scroll": 0.4434,
    "salto": 0.7682,
    "zoom": 0.357,
    "gigante": 0.0
   },
   "abrir": 6.0,
   "zoom1000": 19.0,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "cuelgue"
   }
  },
  "xpdf": {
   "inter": 0.2489,
   "ms": {
    "scroll": 31.21,
    "salto": 38.14,
    "zoom": 213.54,
    "gigante": null
   },
   "notas": {
    "scroll": 0.1464,
    "salto": 0.6064,
    "zoom": 0.2426,
    "gigante": 0.0
   },
   "abrir": 69.31,
   "zoom1000": 29.79,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "puntillista": {
   "inter": 0.4514,
   "ms": {
    "scroll": 7.68,
    "salto": 58.62,
    "zoom": 43.91,
    "gigante": 12346.88
   },
   "notas": {
    "scroll": 0.582,
    "salto": 0.48,
    "zoom": 0.6937,
    "gigante": 0.0498
   },
   "abrir": 2.25,
   "zoom1000": 11.49,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "laminapdf": {
   "inter": 0.8377,
   "ms": {
    "scroll": 1.16,
    "salto": 7.25,
    "zoom": 7.67,
    "gigante": 3801.86
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.3509
   },
   "abrir": 3.45,
   "zoom1000": 2.84,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "kret-pdf-engine": {
   "inter": 0.8218,
   "ms": {
    "scroll": 4.67,
    "salto": 8.9,
    "zoom": 41.2,
    "gigante": 563.8
   },
   "notas": {
    "scroll": 0.7366,
    "salto": 1.0,
    "zoom": 0.7119,
    "gigante": 0.8387
   },
   "abrir": 0.5,
   "zoom1000": 7.5,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "boquitapdf": {
   "inter": 0.9205,
   "ms": {
    "scroll": 1.59,
    "salto": 3.33,
    "zoom": 14.52,
    "gigante": 1041.0
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.682
   },
   "abrir": 1.01,
   "zoom1000": 3.38,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "quijote": {
   "inter": 0.7254,
   "ms": {
    "scroll": 8.21,
    "salto": 17.7,
    "zoom": 47.06,
    "gigante": 573.93
   },
   "notas": {
    "scroll": 0.5613,
    "salto": 0.8321,
    "zoom": 0.6739,
    "gigante": 0.8342
   },
   "abrir": 0.47,
   "zoom1000": 9.95,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "sioyek": {
   "inter": 0.5392,
   "ms": {
    "scroll": 9.17,
    "salto": 11.48,
    "zoom": 47.61,
    "gigante": 15221.35
   },
   "notas": {
    "scroll": 0.5269,
    "salto": 0.9594,
    "zoom": 0.6706,
    "gigante": 0.0
   },
   "abrir": 2.4,
   "zoom1000": 11.01,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "churro": {
   "inter": 0.1712,
   "ms": {
    "scroll": 31.0,
    "salto": 57.36,
    "zoom": 419.81,
    "gigante": 17075.54
   },
   "notas": {
    "scroll": 0.1485,
    "salto": 0.4864,
    "zoom": 0.0499,
    "gigante": 0.0
   },
   "abrir": 4.68,
   "zoom1000": 54.87,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "anacleto": {
   "inter": 0.6046,
   "ms": {
    "scroll": 9.23,
    "salto": 10.82,
    "zoom": 58.56,
    "gigante": 4547.45
   },
   "notas": {
    "scroll": 0.5249,
    "salto": 0.9768,
    "zoom": 0.6116,
    "gigante": 0.3051
   },
   "abrir": 1.26,
   "zoom1000": 9.72,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "pdfinitivo": {
   "inter": 0.8593,
   "ms": {
    "scroll": 2.33,
    "salto": 3.35,
    "zoom": 21.76,
    "gigante": 1488.07
   },
   "notas": {
    "scroll": 0.9526,
    "salto": 1.0,
    "zoom": 0.8939,
    "gigante": 0.5906
   },
   "abrir": 1.09,
   "zoom1000": 3.15,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "darkline": {
   "inter": 0.9072,
   "ms": {
    "scroll": 1.44,
    "salto": 7.7,
    "zoom": 6.54,
    "gigante": 1282.05
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.6287
   },
   "abrir": 5.41,
   "zoom1000": 2.29,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "onlyoffice": {
   "inter": 0.6022,
   "ms": {
    "scroll": 5.55,
    "salto": 9.54,
    "zoom": 39.22,
    "gigante": 19746.27
   },
   "notas": {
    "scroll": 0.6829,
    "salto": 1.0,
    "zoom": 0.7259,
    "gigante": 0.0
   },
   "abrir": 18.43,
   "zoom1000": 7.59,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "galgo": {
   "inter": 0.9622,
   "ms": {
    "scroll": 2.46,
    "salto": 3.72,
    "zoom": 18.33,
    "gigante": 337.23
   },
   "notas": {
    "scroll": 0.9357,
    "salto": 1.0,
    "zoom": 0.9428,
    "gigante": 0.9701
   },
   "abrir": 0.86,
   "zoom1000": 2.94,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "centollo": {
   "inter": 0.7104,
   "ms": {
    "scroll": 3.58,
    "salto": 4.45,
    "zoom": 58.34,
    "gigante": 3019.28
   },
   "notas": {
    "scroll": 0.8191,
    "salto": 1.0,
    "zoom": 0.6127,
    "gigante": 0.4098
   },
   "abrir": 6.48,
   "zoom1000": 4.49,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "tinta": {
   "inter": 0.5283,
   "ms": {
    "scroll": 8.23,
    "salto": 15.37,
    "zoom": 52.34,
    "gigante": 13049.59
   },
   "notas": {
    "scroll": 0.5605,
    "salto": 0.8736,
    "zoom": 0.6436,
    "gigante": 0.0356
   },
   "abrir": 5.53,
   "zoom1000": 12.71,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "teseo": {
   "inter": 0.8483,
   "ms": {
    "scroll": 5.12,
    "salto": 5.16,
    "zoom": 29.87,
    "gigante": 476.65
   },
   "notas": {
    "scroll": 0.708,
    "salto": 1.0,
    "zoom": 0.8036,
    "gigante": 0.8816
   },
   "abrir": 42.19,
   "zoom1000": 4.92,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "gopdf": {
   "inter": 0.752,
   "ms": {
    "scroll": 5.1,
    "salto": 7.86,
    "zoom": 57.34,
    "gigante": 1043.62
   },
   "notas": {
    "scroll": 0.7092,
    "salto": 1.0,
    "zoom": 0.6176,
    "gigante": 0.6813
   },
   "abrir": 1.44,
   "zoom1000": 6.79,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  },
  "reader-core": {
   "inter": 0.756,
   "ms": {
    "scroll": 4.17,
    "salto": 5.18,
    "zoom": 30.11,
    "gigante": 2571.67
   },
   "notas": {
    "scroll": 0.7717,
    "salto": 1.0,
    "zoom": 0.8013,
    "gigante": 0.4508
   },
   "abrir": 52.8,
   "zoom1000": 4.41,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   }
  }
 }
};
