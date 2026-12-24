// Generado por medir/interactividad.py web: no editar a mano.
window.ARENA_INTERACTIVIDAD = {
 "generado": "2026-12-24",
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
   "nombre": "BoquitaPDF 3.2.1",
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
   "nombre": "Darkline 3360cfb",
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
   "nombre": "centollo-pdf 1.4.0",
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
   "nombre": "parrocha 0.1.13",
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
   "nombre": "ZigZagPdf 0.1.5",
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
   "nombre": "Solstice 0.2.4",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "cavearr",
   "emoji": null
  },
  {
   "id": "corchete",
   "nombre": "Corchete 0.14",
   "nota": "lector en Brainfuck con marcas propias, traducido a C",
   "autor": "Gmarcoel",
   "emoji": null
  },
  {
   "id": "thorpedf",
   "nombre": "Thorpedf 1.0.0",
   "nota": "motor propio en C11, desde cero",
   "autor": "imadp7",
   "emoji": null
  },
  {
   "id": "cobolpdf",
   "nombre": "COBOL PDF 0.4.0",
   "nota": "motor propio en COBOL",
   "autor": "ddmr2811",
   "emoji": null
  },
  {
   "id": "colibri",
   "nombre": "Colibrí 1.2.2",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "albumon",
   "emoji": null
  },
  {
   "id": "fiuuboom",
   "nombre": "Fiuu-Boom 0.1.0",
   "nota": "BobMaxxing y gracias Claude por hacer que RPG funcione en Mac",
   "autor": "javieratomic",
   "emoji": null
  },
  {
   "id": "h1st0ry",
   "nombre": "H1st0ry 0.1.1",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "felipe9962",
   "emoji": null
  }
 ],
 "resultados": {
  "pdfium": {
   "inter": 0.5417,
   "ms": {
    "scroll": 3.74,
    "salto": 39.56,
    "zoom": 44.0,
    "gigante": 11303.48
   },
   "notas": {
    "scroll": 0.8055,
    "salto": 0.5957,
    "zoom": 0.6931,
    "gigante": 0.0723
   },
   "abrir": 0.76,
   "zoom1000": 39.56,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "mupdf": {
   "inter": 0.5537,
   "ms": {
    "scroll": 7.72,
    "salto": 12.02,
    "zoom": 44.73,
    "gigante": 17336.3
   },
   "notas": {
    "scroll": 0.5804,
    "salto": 0.9459,
    "zoom": 0.6884,
    "gigante": 0.0
   },
   "abrir": 0.46,
   "zoom1000": 12.02,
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
    "scroll": 2.77,
    "salto": 6.97,
    "zoom": 26.04,
    "gigante": 6776.36
   },
   "notas": {
    "scroll": 0.0,
    "salto": 0.0,
    "zoom": 0.0,
    "gigante": 0.0
   },
   "abrir": 0.45,
   "zoom1000": 6.64,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "salto": {
     "pagina": 1,
     "dif": 27.24
    },
    "scroll": {
     "pagina": 6,
     "dif": 27.44
    },
    "zoom": {
     "pagina": 1,
     "dif": 26.67
    },
    "gigante": {
     "motivo": "La manzana más grande no sale con sus guiones en su sitio (bien en 13 de 44 tramos): no hace caso del patrón de guiones o deforma los lados"
    }
   }
  },
  "sumatrapdf": {
   "inter": 0.5477,
   "ms": {
    "scroll": 9.47,
    "salto": 10.38,
    "zoom": 45.32,
    "gigante": 24402.03
   },
   "notas": {
    "scroll": 0.5169,
    "salto": 0.989,
    "zoom": 0.6847,
    "gigante": 0.0
   },
   "abrir": 9.88,
   "zoom1000": 10.2,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "pdfjs": {
   "inter": 0.3395,
   "ms": {
    "scroll": 10.34,
    "salto": 80.17,
    "zoom": 92.78,
    "gigante": 105639.37
   },
   "notas": {
    "scroll": 0.4896,
    "salto": 0.388,
    "zoom": 0.4804,
    "gigante": 0.0
   },
   "abrir": 50.46,
   "zoom1000": 79.51,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "pdfkit": {
   "inter": 0.6698,
   "ms": {
    "scroll": 6.06,
    "salto": 9.79,
    "zoom": 22.71,
    "gigante": 8607.16
   },
   "notas": {
    "scroll": 0.6556,
    "salto": 1.0,
    "zoom": 0.8817,
    "gigante": 0.142
   },
   "abrir": 35.83,
   "zoom1000": 9.01,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "poppler": {
   "inter": 0.3674,
   "ms": {
    "scroll": 14.05,
    "salto": 24.54,
    "zoom": 152.22,
    "gigante": 25414.61
   },
   "notas": {
    "scroll": 0.3944,
    "salto": 0.7361,
    "zoom": 0.3392,
    "gigante": 0.0
   },
   "abrir": 2.6,
   "zoom1000": 24.54,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "ghostscript": {
   "inter": 0.4315,
   "ms": {
    "scroll": 11.0,
    "salto": 17.0,
    "zoom": 118.0,
    "gigante": null
   },
   "notas": {
    "scroll": 0.4704,
    "salto": 0.844,
    "zoom": 0.4118,
    "gigante": 0.0
   },
   "abrir": 4.0,
   "zoom1000": 17.0,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "cuelgue"
   },
   "dibujo": {}
  },
  "xpdf": {
   "inter": 0.274,
   "ms": {
    "scroll": 31.06,
    "salto": 31.95,
    "zoom": 181.02,
    "gigante": null
   },
   "notas": {
    "scroll": 0.1479,
    "salto": 0.6585,
    "zoom": 0.2897,
    "gigante": 0.0
   },
   "abrir": 16.21,
   "zoom1000": 31.41,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "puntillista": {
   "inter": 0.5575,
   "ms": {
    "scroll": 7.58,
    "salto": 11.85,
    "zoom": 43.87,
    "gigante": 16780.49
   },
   "notas": {
    "scroll": 0.5861,
    "salto": 0.9501,
    "zoom": 0.694,
    "gigante": 0.0
   },
   "abrir": 0.4,
   "zoom1000": 11.89,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "laminapdf": {
   "inter": 0.8499,
   "ms": {
    "scroll": 1.0,
    "salto": 2.9,
    "zoom": 7.22,
    "gigante": 3139.72
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.3998
   },
   "abrir": 1.75,
   "zoom1000": 2.9,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "kret-pdf-engine": {
   "inter": 0.6196,
   "ms": {
    "scroll": 4.68,
    "salto": 7.85,
    "zoom": 36.99,
    "gigante": 587.24
   },
   "notas": {
    "scroll": 0.7359,
    "salto": 1.0,
    "zoom": 0.7426,
    "gigante": 0.0
   },
   "abrir": 0.42,
   "zoom1000": 7.66,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "gigante": {
     "motivo": "El glifo grande del cuadro testigo de texto no sale como el de la fuente incrustada (se aleja 27.6 de media): no usa la fuente del PDF"
    }
   }
  },
  "boquitapdf": {
   "inter": 0.9811,
   "ms": {
    "scroll": 1.95,
    "salto": 3.81,
    "zoom": 13.37,
    "gigante": 403.06
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.9245
   },
   "abrir": 0.3,
   "zoom1000": 3.81,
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
    "scroll": 1.03,
    "salto": 5.21,
    "zoom": 7.4,
    "gigante": 269.49
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 1.0
   },
   "abrir": 0.3,
   "zoom1000": 4.71,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "quijote": {
   "inter": 0.5556,
   "ms": {
    "scroll": 8.6,
    "salto": 10.34,
    "zoom": 45.2,
    "gigante": 17609.52
   },
   "notas": {
    "scroll": 0.5469,
    "salto": 0.9902,
    "zoom": 0.6854,
    "gigante": 0.0
   },
   "abrir": 0.36,
   "zoom1000": 9.84,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "sioyek": {
   "inter": 0.5529,
   "ms": {
    "scroll": 8.43,
    "salto": 10.68,
    "zoom": 46.42,
    "gigante": 17961.6
   },
   "notas": {
    "scroll": 0.5531,
    "salto": 0.9807,
    "zoom": 0.6778,
    "gigante": 0.0
   },
   "abrir": 0.55,
   "zoom1000": 10.36,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "churro": {
   "inter": 0.9631,
   "ms": {
    "scroll": 1.99,
    "salto": 6.3,
    "zoom": 13.34,
    "gigante": 534.75
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.8522
   },
   "abrir": 615.86,
   "zoom1000": 6.3,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "anacleto": {
   "inter": 0.6865,
   "ms": {
    "scroll": 7.82,
    "salto": 12.16,
    "zoom": 11.9,
    "gigante": 6173.94
   },
   "notas": {
    "scroll": 0.5764,
    "salto": 0.9425,
    "zoom": 1.0,
    "gigante": 0.2269
   },
   "abrir": 0.96,
   "zoom1000": 11.87,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "pdfinitivo": {
   "inter": 0.8583,
   "ms": {
    "scroll": 1.65,
    "salto": 2.45,
    "zoom": 9.77,
    "gigante": 2753.63
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.4333
   },
   "abrir": 0.23,
   "zoom1000": 2.45,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "darkline": {
   "inter": 0.8249,
   "ms": {
    "scroll": 1.29,
    "salto": 1.91,
    "zoom": 5.69,
    "gigante": 4647.61
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.2995
   },
   "abrir": 2.31,
   "zoom1000": 1.88,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "onlyoffice": {
   "inter": 0.5994,
   "ms": {
    "scroll": 5.57,
    "salto": 7.31,
    "zoom": 40.65,
    "gigante": 21461.83
   },
   "notas": {
    "scroll": 0.6818,
    "salto": 1.0,
    "zoom": 0.7157,
    "gigante": 0.0
   },
   "abrir": 21.43,
   "zoom1000": 7.31,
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
   "inter": 0.7466,
   "ms": {
    "scroll": 2.09,
    "salto": 2.85,
    "zoom": 9.98,
    "gigante": null
   },
   "notas": {
    "scroll": 0.9863,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 0.11,
   "zoom1000": 3.0,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "centollo": {
   "inter": 0.9202,
   "ms": {
    "scroll": 1.8,
    "salto": 3.44,
    "zoom": 10.74,
    "gigante": 1045.47
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.6809
   },
   "abrir": 5.06,
   "zoom1000": 3.35,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "tinta": {
   "inter": 0.5043,
   "ms": {
    "scroll": 9.15,
    "salto": 14.18,
    "zoom": 62.65,
    "gigante": 17579.37
   },
   "notas": {
    "scroll": 0.5276,
    "salto": 0.8973,
    "zoom": 0.5923,
    "gigante": 0.0
   },
   "abrir": 1.76,
   "zoom1000": 14.18,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "teseo": {
   "inter": 0.9761,
   "ms": {
    "scroll": 1.36,
    "salto": 1.75,
    "zoom": 5.66,
    "gigante": 435.78
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.9046
   },
   "abrir": 7.05,
   "zoom1000": 1.74,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "gopdf": {
   "inter": 0.7993,
   "ms": {
    "scroll": 4.41,
    "salto": 5.89,
    "zoom": 46.5,
    "gigante": 751.13
   },
   "notas": {
    "scroll": 0.7543,
    "salto": 1.0,
    "zoom": 0.6773,
    "gigante": 0.7654
   },
   "abrir": 0.43,
   "zoom1000": 5.76,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "reader-core": {
   "inter": 0.8393,
   "ms": {
    "scroll": 2.95,
    "salto": 3.69,
    "zoom": 13.58,
    "gigante": 2312.05
   },
   "notas": {
    "scroll": 0.8793,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.478
   },
   "abrir": 63.41,
   "zoom1000": 3.65,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "cotapdf": {
   "inter": 0.8067,
   "ms": {
    "scroll": 1.58,
    "salto": 2.4,
    "zoom": 13.0,
    "gigante": 6179.33
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.2267
   },
   "abrir": 3.38,
   "zoom1000": 2.18,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "parrocha": {
   "inter": 0.9143,
   "ms": {
    "scroll": 1.93,
    "salto": 3.94,
    "zoom": 22.95,
    "gigante": 713.43
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 0.8787,
    "gigante": 0.7786
   },
   "abrir": 0.97,
   "zoom1000": 3.76,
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
    "scroll": 1.19,
    "salto": 1.55,
    "zoom": 4.83,
    "gigante": null
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 0.28,
   "zoom1000": 1.58,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "zigzagpdf": {
   "inter": 0.9888,
   "ms": {
    "scroll": 2.31,
    "salto": 3.4,
    "zoom": 13.29,
    "gigante": 249.89
   },
   "notas": {
    "scroll": 0.9552,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 1.0
   },
   "abrir": 0.38,
   "zoom1000": 3.4,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "legio": {
   "inter": 0.9475,
   "ms": {
    "scroll": 1.83,
    "salto": 3.08,
    "zoom": 8.87,
    "gigante": 682.67
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.7898
   },
   "abrir": 0.49,
   "zoom1000": 2.91,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "solstice": {
   "inter": 0.9804,
   "ms": {
    "scroll": 1.86,
    "salto": 6.36,
    "zoom": 11.49,
    "gigante": 407.96
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.9214
   },
   "abrir": 1.11,
   "zoom1000": 6.36,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "corchete": {
   "inter": 0.0,
   "ms": {
    "scroll": 114.0,
    "salto": 115.7,
    "zoom": 1822.41,
    "gigante": null
   },
   "notas": {
    "scroll": 0.0,
    "salto": 0.0,
    "zoom": 0.0,
    "gigante": 0.0
   },
   "abrir": 4.11,
   "zoom1000": 115.7,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "cuelgue"
   },
   "dibujo": {
    "salto": {
     "pagina": 1,
     "dif": null
    },
    "scroll": {
     "pagina": 2,
     "dif": null
    },
    "zoom": {
     "pagina": 1,
     "dif": null
    }
   }
  },
  "thorpedf": {
   "inter": 0.2816,
   "ms": {
    "scroll": 24.64,
    "salto": 25.46,
    "zoom": 264.6,
    "gigante": 711.44
   },
   "notas": {
    "scroll": 0.2198,
    "salto": 0.7252,
    "zoom": 0.1815,
    "gigante": 0.0
   },
   "abrir": 0.27,
   "zoom1000": 25.73,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "gigante": {
     "motivo": "La manzana más grande no sale con sus guiones en su sitio (bien en 0 de 52 tramos): no hace caso del patrón de guiones o deforma los lados"
    }
   }
  },
  "cobolpdf": {
   "inter": 0.579,
   "ms": {
    "scroll": 9.67,
    "salto": 9.68,
    "zoom": 29.67,
    "gigante": 33608.87
   },
   "notas": {
    "scroll": 0.5104,
    "salto": 1.0,
    "zoom": 0.8055,
    "gigante": 0.0
   },
   "abrir": 7.04,
   "zoom1000": 9.68,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "colibri": {
   "inter": 0.8489,
   "ms": {
    "scroll": 2.17,
    "salto": 3.52,
    "zoom": 17.8,
    "gigante": 2388.54
   },
   "notas": {
    "scroll": 0.9747,
    "salto": 1.0,
    "zoom": 0.9512,
    "gigante": 0.4697
   },
   "abrir": 0.4,
   "zoom1000": 3.52,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "fiuuboom": {
   "inter": 0.961,
   "ms": {
    "scroll": 2.92,
    "salto": 4.36,
    "zoom": 8.75,
    "gigante": 348.6
   },
   "notas": {
    "scroll": 0.8824,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.9616
   },
   "abrir": 1.81,
   "zoom1000": 4.36,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "h1st0ry": {
   "inter": 0.9643,
   "ms": {
    "scroll": 1.54,
    "salto": 2.43,
    "zoom": 6.7,
    "gigante": 524.77
   },
   "notas": {
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.8571
   },
   "abrir": 0.21,
   "zoom1000": 2.42,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  }
 }
};
