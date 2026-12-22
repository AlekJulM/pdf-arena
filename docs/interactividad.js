// Generado por medir/interactividad.py web: no editar a mano.
window.ARENA_INTERACTIVIDAD = {
 "generado": "2026-12-22",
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
   "inter": 0.4714,
   "ms": {
    "scroll": 3.6,
    "salto": 100.28,
    "zoom": 47.7,
    "gigante": 11146.61
   },
   "notas": {
    "scroll": 0.8174,
    "salto": 0.3222,
    "zoom": 0.6701,
    "gigante": 0.0759
   },
   "abrir": 2.21,
   "zoom1000": 39.65,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "mupdf": {
   "inter": 0.4307,
   "ms": {
    "scroll": 7.9,
    "salto": 72.91,
    "zoom": 44.1,
    "gigante": 12757.57
   },
   "notas": {
    "scroll": 0.5732,
    "salto": 0.4159,
    "zoom": 0.6925,
    "gigante": 0.0414
   },
   "abrir": 2.79,
   "zoom1000": 11.9,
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
    "scroll": 2.89,
    "salto": 10.26,
    "zoom": 26.36,
    "gigante": 6738.68
   },
   "notas": {
    "scroll": 0.0,
    "salto": 0.0,
    "zoom": 0.0,
    "gigante": 0.0
   },
   "abrir": 2.59,
   "zoom1000": 6.69,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "salto": {
     "pagina": 1,
     "dif": 25.82
    },
    "scroll": {
     "pagina": 12,
     "dif": 27.34
    },
    "zoom": {
     "pagina": 1,
     "dif": 24.98
    },
    "gigante": {
     "motivo": "La manzana más grande no sale con sus guiones en su sitio (bien en 15 de 56 tramos): no hace caso del patrón de guiones o deforma los lados"
    }
   }
  },
  "sumatrapdf": {
   "inter": 0.5251,
   "ms": {
    "scroll": 9.39,
    "salto": 13.22,
    "zoom": 48.94,
    "gigante": 20107.55
   },
   "notas": {
    "scroll": 0.5196,
    "salto": 0.9179,
    "zoom": 0.6628,
    "gigante": 0.0
   },
   "abrir": 22.91,
   "zoom1000": 10.14,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "pdfjs": {
   "inter": 0.3249,
   "ms": {
    "scroll": 9.78,
    "salto": 100.94,
    "zoom": 95.39,
    "gigante": 97743.57
   },
   "notas": {
    "scroll": 0.5069,
    "salto": 0.3203,
    "zoom": 0.4724,
    "gigante": 0.0
   },
   "abrir": 58.05,
   "zoom1000": 79.14,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "pdfkit": {
   "inter": 0.6502,
   "ms": {
    "scroll": 6.12,
    "salto": 12.61,
    "zoom": 23.6,
    "gigante": 8485.27
   },
   "notas": {
    "scroll": 0.6525,
    "salto": 0.9318,
    "zoom": 0.8708,
    "gigante": 0.1456
   },
   "abrir": 48.91,
   "zoom1000": 8.98,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "poppler": {
   "inter": 0.324,
   "ms": {
    "scroll": 13.65,
    "salto": 50.44,
    "zoom": 137.33,
    "gigante": 21678.6
   },
   "notas": {
    "scroll": 0.4033,
    "salto": 0.5242,
    "zoom": 0.3685,
    "gigante": 0.0
   },
   "abrir": 4.7,
   "zoom1000": 24.58,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "ghostscript": {
   "inter": 0.4002,
   "ms": {
    "scroll": 12.0,
    "salto": 21.0,
    "zoom": 134.0,
    "gigante": null
   },
   "notas": {
    "scroll": 0.4434,
    "salto": 0.7819,
    "zoom": 0.3755,
    "gigante": 0.0
   },
   "abrir": 5.0,
   "zoom1000": 18.0,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "cuelgue"
   },
   "dibujo": {}
  },
  "xpdf": {
   "inter": 0.2539,
   "ms": {
    "scroll": 31.9,
    "salto": 38.6,
    "zoom": 191.97,
    "gigante": null
   },
   "notas": {
    "scroll": 0.1396,
    "salto": 0.6029,
    "zoom": 0.273,
    "gigante": 0.0
   },
   "abrir": 18.14,
   "zoom1000": 32.98,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "puntillista": {
   "inter": 0.5508,
   "ms": {
    "scroll": 7.66,
    "salto": 14.43,
    "zoom": 46.87,
    "gigante": 12183.26
   },
   "notas": {
    "scroll": 0.5828,
    "salto": 0.8922,
    "zoom": 0.6751,
    "gigante": 0.0532
   },
   "abrir": 1.72,
   "zoom1000": 12.82,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "laminapdf": {
   "inter": 0.8394,
   "ms": {
    "scroll": 1.13,
    "salto": 6.78,
    "zoom": 7.84,
    "gigante": 3703.51
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.3576
   },
   "abrir": 3.04,
   "zoom1000": 2.84,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "kret-pdf-engine": {
   "inter": 0.6125,
   "ms": {
    "scroll": 4.73,
    "salto": 8.22,
    "zoom": 40.38,
    "gigante": 560.8
   },
   "notas": {
    "scroll": 0.7326,
    "salto": 1.0,
    "zoom": 0.7176,
    "gigante": 0.0
   },
   "abrir": 0.5,
   "zoom1000": 7.68,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "gigante": {
     "motivo": "El glifo grande del cuadro testigo de texto no sale como el de la fuente incrustada (se aleja 26.5 de media): no usa la fuente del PDF"
    }
   }
  },
  "boquitapdf": {
   "inter": 0.75,
   "ms": {
    "scroll": 1.45,
    "salto": 3.28,
    "zoom": 11.8,
    "gigante": 4517.21
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 0.43,
   "zoom1000": 3.55,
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
    "scroll": 1.36,
    "salto": 4.93,
    "zoom": 8.64,
    "gigante": 249.46
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 1.0
   },
   "abrir": 0.78,
   "zoom1000": 3.58,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "quijote": {
   "inter": 0.5256,
   "ms": {
    "scroll": 8.16,
    "salto": 18.6,
    "zoom": 46.19,
    "gigante": 12703.55
   },
   "notas": {
    "scroll": 0.5632,
    "salto": 0.8175,
    "zoom": 0.6793,
    "gigante": 0.0425
   },
   "abrir": 0.62,
   "zoom1000": 9.78,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "sioyek": {
   "inter": 0.5506,
   "ms": {
    "scroll": 8.58,
    "salto": 10.76,
    "zoom": 46.99,
    "gigante": 14880.69
   },
   "notas": {
    "scroll": 0.5476,
    "salto": 0.9785,
    "zoom": 0.6744,
    "gigante": 0.002
   },
   "abrir": 1.62,
   "zoom1000": 10.66,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "churro": {
   "inter": 0.1745,
   "ms": {
    "scroll": 31.56,
    "salto": 56.66,
    "zoom": 398.22,
    "gigante": 16662.66
   },
   "notas": {
    "scroll": 0.1429,
    "salto": 0.49,
    "zoom": 0.0649,
    "gigante": 0.0
   },
   "abrir": 4.55,
   "zoom1000": 57.62,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "gigante": {
     "motivo": "El glifo grande del cuadro testigo de texto no sale como el de la fuente incrustada (se aleja 37.2 de media): no usa la fuente del PDF"
    }
   }
  },
  "anacleto": {
   "inter": 0.8193,
   "ms": {
    "scroll": 7.78,
    "salto": 11.62,
    "zoom": 13.8,
    "gigante": 818.61
   },
   "notas": {
    "scroll": 0.578,
    "salto": 0.9559,
    "zoom": 1.0,
    "gigante": 0.7434
   },
   "abrir": 1.2,
   "zoom1000": 11.19,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "pdfinitivo": {
   "inter": 0.8931,
   "ms": {
    "scroll": 1.92,
    "salto": 2.98,
    "zoom": 12.27,
    "gigante": 1598.19
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.5724
   },
   "abrir": 0.46,
   "zoom1000": 2.48,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "darkline": {
   "inter": 0.75,
   "ms": {
    "scroll": 1.36,
    "salto": 7.31,
    "zoom": 6.13,
    "gigante": 1111.94
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 5.93,
   "zoom1000": 1.87,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "gigante": {
     "motivo": "La manzana más grande no sale con sus guiones en su sitio (bien en 0 de 56 tramos): no hace caso del patrón de guiones o deforma los lados"
    }
   }
  },
  "onlyoffice": {
   "inter": 0.6014,
   "ms": {
    "scroll": 5.61,
    "salto": 9.31,
    "zoom": 39.22,
    "gigante": 19724.23
   },
   "notas": {
    "scroll": 0.6796,
    "salto": 1.0,
    "zoom": 0.7259,
    "gigante": 0.0
   },
   "abrir": 15.98,
   "zoom1000": 7.07,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "gigante": {
     "motivo": "La manzana más grande no sale con sus guiones en su sitio (bien en 0 de 56 tramos): no hace caso del patrón de guiones o deforma los lados"
    }
   }
  },
  "galgo": {
   "inter": 0.75,
   "ms": {
    "scroll": 1.81,
    "salto": 3.15,
    "zoom": 10.77,
    "gigante": null
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 0.69,
   "zoom1000": 2.3,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "centollo": {
   "inter": 0.8922,
   "ms": {
    "scroll": 3.13,
    "salto": 4.36,
    "zoom": 17.22,
    "gigante": 806.54
   },
   "notas": {
    "scroll": 0.8609,
    "salto": 1.0,
    "zoom": 0.9606,
    "gigante": 0.7472
   },
   "abrir": 5.51,
   "zoom1000": 4.34,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "tinta": {
   "inter": 0.541,
   "ms": {
    "scroll": 8.37,
    "salto": 12.81,
    "zoom": 50.35,
    "gigante": 13503.54
   },
   "notas": {
    "scroll": 0.5553,
    "salto": 0.9272,
    "zoom": 0.6547,
    "gigante": 0.0269
   },
   "abrir": 4.95,
   "zoom1000": 12.54,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "teseo": {
   "inter": 0.9385,
   "ms": {
    "scroll": 2.84,
    "salto": 3.23,
    "zoom": 12.89,
    "gigante": 512.53
   },
   "notas": {
    "scroll": 0.8911,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.8631
   },
   "abrir": 2.49,
   "zoom1000": 3.09,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "gopdf": {
   "inter": 0.7738,
   "ms": {
    "scroll": 4.46,
    "salto": 5.88,
    "zoom": 53.3,
    "gigante": 947.35
   },
   "notas": {
    "scroll": 0.7508,
    "salto": 1.0,
    "zoom": 0.6384,
    "gigante": 0.7061
   },
   "abrir": 0.34,
   "zoom1000": 6.05,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "reader-core": {
   "inter": 0.7244,
   "ms": {
    "scroll": 2.78,
    "salto": 3.54,
    "zoom": 13.88,
    "gigante": 19511.67
   },
   "notas": {
    "scroll": 0.8977,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 66.91,
   "zoom1000": 3.6,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "cotapdf": {
   "inter": 0.805,
   "ms": {
    "scroll": 1.79,
    "salto": 2.49,
    "zoom": 14.96,
    "gigante": 6338.58
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.2202
   },
   "abrir": 3.76,
   "zoom1000": 2.47,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "parrocha": {
   "inter": 0.9061,
   "ms": {
    "scroll": 1.78,
    "salto": 3.98,
    "zoom": 19.33,
    "gigante": 982.61
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 0.9277,
    "gigante": 0.6967
   },
   "abrir": 0.4,
   "zoom1000": 4.18,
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
    "scroll": 1.31,
    "salto": 1.87,
    "zoom": 4.97,
    "gigante": null
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 0.25,
   "zoom1000": 1.88,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "zigzagpdf": {
   "inter": 0.9049,
   "ms": {
    "scroll": 2.53,
    "salto": 3.33,
    "zoom": 22.65,
    "gigante": 630.23
   },
   "notas": {
    "scroll": 0.927,
    "salto": 1.0,
    "zoom": 0.8825,
    "gigante": 0.8103
   },
   "abrir": 1.02,
   "zoom1000": 3.26,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  }
 }
};
