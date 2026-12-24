// Generado por medir/estabilidad.py web: no editar a mano.
window.ARENA_ESTABILIDAD = {
 "generado": "2026-12-24",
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
   "id": "jpx_componente_vacio",
   "categoria": "imagen",
   "desc": "JPEG 2000 con un componente de 0 píxeles de ancho (parrocha)."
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
  },
  {
   "id": "motas_colores",
   "categoria": "interprete",
   "desc": "Un millón de puntos (trazos nulos de remate redondo) que alternan de color (un lote por cambio de color; PDFinitivo)."
  },
  {
   "id": "fuente_directa",
   "categoria": "fuente",
   "desc": "Fuente Type0 directa en los recursos, con un /W de un cuarto de millón de entradas, y un millón de `Tf` (caché que compara el diccionario entero; Centollo)."
  },
  {
   "id": "punto_guion",
   "categoria": "interprete",
   "desc": "Un punto, una línea de guiones mucho más finos que el píxel y otro punto (máscara liberada sin olvidarla; Anacleto)."
  },
  {
   "id": "smask_recursiva",
   "categoria": "interprete",
   "desc": "Una SMask cuyo grupo usa un `/GS0 gs` propio con el mismo nombre que el de la página (recursión; Tinta)."
  },
  {
   "id": "union_enorme",
   "categoria": "interprete",
   "desc": "Unión redonda con un grosor de 10^24 pt (arco de infinitos segmentos; Colibrí)."
  },
  {
   "id": "ps4_vacia",
   "categoria": "interprete",
   "desc": "Función tipo 4 con `if` seguidos que vacían la pila (índice fuera de rango; reader-core)."
  },
  {
   "id": "ps4_negada",
   "categoria": "interprete",
   "desc": "Función tipo 4 de 60 sumas que usan dos veces la anterior y un cambio de signo (simplificación exponencial; Legio)."
  },
  {
   "id": "fase_guion",
   "categoria": "interprete",
   "desc": "Guiones `[3 2]` con una fase de 36 cifras (reducción de la fase; Churro)."
  },
  {
   "id": "guion_lejano",
   "categoria": "interprete",
   "desc": "Líneas de guiones de 5 pt que acaban a mil millones de puntos (guiones sin recortar; Solstice)."
  },
  {
   "id": "longitud_cadena",
   "categoria": "estructura",
   "desc": "60.000 streams en los que el /Length de cada uno apunta al siguiente (recursión; Solstice)."
  },
  {
   "id": "contenido_inflado",
   "categoria": "descompresion",
   "desc": "/Contents de dos streams, el primero de más de 4 MB comprimidos que se infla 70 veces (cuenta de más al juntarlos; parrocha)."
  },
  {
   "id": "puntos_grosor",
   "categoria": "interprete",
   "desc": "Un millón de puntos que alternan entre dos grosores (caché de un solo grosor; Legio)."
  },
  {
   "id": "diccionario_ancho",
   "categoria": "estructura",
   "desc": "Un /XObject de 400.000 nombres en los recursos de la página (claves repetidas buscadas de una en una; kret y KriptaPDF)."
  },
  {
   "id": "fuentes_alias",
   "categoria": "fuente",
   "desc": "`fuente_directa` después de usar otros 200 nombres de fuente (tabla de nombres con tope; Centollo)."
  },
  {
   "id": "jbig2_ciclo",
   "categoria": "imagen",
   "desc": "Imagen JBIG2 cuyos /JBIG2Globals se tienen a sí mismos como globales (recursión; Solstice)."
  },
  {
   "id": "seac_ciclo",
   "categoria": "fuente",
   "desc": "Fuente CFF con un glifo compuesto de sí mismo (recursión; Solstice)."
  },
  {
   "id": "cff_sin_operandos",
   "categoria": "fuente",
   "desc": "Fuente CFF que usa los operadores de dibujo con la pila vacía (Solstice)."
  },
  {
   "id": "mascara_negativa",
   "categoria": "imagen",
   "desc": "Máscara explícita de /Width y /Height -1 (su producto da 1 y se cuela por los topes; Solstice)."
  },
  {
   "id": "jpx_caja_corta",
   "categoria": "imagen",
   "desc": "JPEG 2000 con una caja que dice medir menos que su cabecera (Solstice)."
  },
  {
   "id": "glifo_uni",
   "categoria": "fuente",
   "desc": "Nombres de glifo `uni...` con letras de varios bytes (corte en mitad de una letra; Solstice)."
  },
  {
   "id": "indexed_ciclo",
   "categoria": "imagen",
   "desc": "Imagen con un espacio /Indexed que se tiene a sí mismo como base (recursión; Centollo)."
  },
  {
   "id": "cadena_repetida",
   "categoria": "fuente",
   "desc": "/Widths con 50.000 referencias a la misma cadena de 1 MB (copias sin tope; Centollo)."
  },
  {
   "id": "ccitt_tramos_cero",
   "categoria": "imagen",
   "desc": "CCITTFax con miles de tramos de longitud cero en una fila de 8 columnas (escritura fuera del búfer; BoquitaPDF)."
  },
  {
   "id": "cff_indice_desordenado",
   "categoria": "fuente",
   "desc": "Fuente CFF con un glifo a 1 GB de la fuente, entre dos correctos (lectura fuera; BoquitaPDF)."
  },
  {
   "id": "malla_fila_enorme",
   "categoria": "interprete",
   "desc": "Malla en retícula con 2^40 vértices por fila y 70 bytes de datos (reserva sin comprobar; BoquitaPDF)."
  },
  {
   "id": "ps4_cuadrados",
   "categoria": "interprete",
   "desc": "Función tipo 4 válida que eleva al cuadrado 60 veces dentro de dos `if` (trabajo 2^60 al compilarla; BoquitaPDF)."
  },
  {
   "id": "jpx_componentes",
   "categoria": "imagen",
   "desc": "JPEG 2000 de 60 componentes con un /Decode de 120 números (escritura fuera de la pila; Fiuu-Boom)."
  },
  {
   "id": "funciones_lista",
   "categoria": "interprete",
   "desc": "Sombreado con una lista de 32 funciones, la última de 32 salidas en vez de una (escritura fuera del búfer; Fiuu-Boom)."
  },
  {
   "id": "espacio_propio",
   "categoria": "imagen",
   "desc": "Espacio de color que es una lista con una referencia a sí misma (recursión; Fiuu-Boom)."
  },
  {
   "id": "objstm_propio",
   "categoria": "estructura",
   "desc": "Object stream que guarda dentro el número de objetos que contiene (recursión; Fiuu-Boom)."
  },
  {
   "id": "ps4_ramas",
   "categoria": "interprete",
   "desc": "Función tipo 4 válida con 64 `if` anidados que parten cada tanda de píxeles (pila de un hilo; Fiuu-Boom)."
  },
  {
   "id": "predictor_colores",
   "categoria": "imagen",
   "desc": "Imagen de un píxel de ancho cuyo predictor TIFF dice tener 32 colores (escritura fuera de la fila; ZigZagPdf)."
  },
  {
   "id": "guion_nulo",
   "categoria": "interprete",
   "desc": "PDF válido: guiones de 7,5e-13 unidades bajo una matriz de 10^10 (bucle que no avanza; BoquitaPDF)."
  },
  {
   "id": "guion_absurdo",
   "categoria": "interprete",
   "desc": "PDF válido: una línea de guiones de medio punto que va de -10^16 a 10^16 (bucle que no avanza; H1st0ry PDF)."
  },
  {
   "id": "xref_salto",
   "categoria": "estructura",
   "desc": "xref con treinta subsecciones, la última con el objeto 4.294.967.290 (reserva por el número más alto; H1st0ry PDF)."
  },
  {
   "id": "arbol_ciclo_ancho",
   "categoria": "estructura",
   "desc": "Árbol de páginas en ciclo con una xref de 4.294 millones de objetos (ciclo cortado por el tamaño de la xref; H1st0ry PDF)."
  },
  {
   "id": "capas_ciclo",
   "categoria": "estructura",
   "desc": "Expresión de visibilidad de una capa que se contiene ocho veces a sí misma (8^16 evaluaciones; H1st0ry PDF)."
  },
  {
   "id": "trailer_miles",
   "categoria": "estructura",
   "desc": "Fichero sin xref con 300.000 `trailer(` sin cerrar (reconstrucción cuadrática; H1st0ry PDF)."
  },
  {
   "id": "ancho_negativo",
   "categoria": "fuente",
   "desc": "Fuente Type0 cuyo /W empieza en un CID negativo (escritura antes de la tabla; COBOL PDF)."
  },
  {
   "id": "indexed_hival",
   "categoria": "imagen",
   "desc": "Imágenes /Indexed con un /hival de 2^31 - 1 y de -2^31 (lectura fuera de la paleta; COBOL PDF)."
  },
  {
   "id": "form_doble",
   "categoria": "interprete",
   "desc": "Un Form que se llama dos veces a sí mismo (2^24 llamadas; COBOL PDF)."
  },
  {
   "id": "patron_propio",
   "categoria": "interprete",
   "desc": "Un mosaico que rellena un texto consigo mismo (recursión; COBOL PDF)."
  },
  {
   "id": "glifo_compuesto",
   "categoria": "fuente",
   "desc": "Fuente TrueType con un glifo compuesto de sí mismo 60 veces (60^7 pasos; COBOL PDF)."
  },
  {
   "id": "inflado_doble",
   "categoria": "descompresion",
   "desc": "/Contents de dos streams comprimidos, el primero de los cuales se infla 85 veces (escritura fuera del búfer; parrocha)."
  },
  {
   "id": "recursos_cadena",
   "categoria": "estructura",
   "desc": "/Resources detrás de 50 referencias encadenadas, con un contenido grande (hilo sin esperar; parrocha)."
  },
  {
   "id": "bbox_referencias",
   "categoria": "interprete",
   "desc": "Un Form cuyo /BBox son referencias, la primera a una lista enorme (lectura de memoria liberada; parrocha)."
  },
  {
   "id": "dominio_ancho",
   "categoria": "interprete",
   "desc": "Sombreado con una función cuyo /Domain dice tener 32 entradas (lectura fuera de la pila; parrocha)."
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
   "nombre": "BoquitaPDF 3.2.1",
   "nota": "",
   "autor": "AlekJulM",
   "emoji": null,
   "asan": true
  },
  {
   "id": "kriptapdf",
   "nombre": "KriptaPDF The Fellowship of the Ring",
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
   "nombre": "Churro (con chocolate) 2 (PHP 8.6.0)",
   "nota": "PHP sin extensiones de dibujo: se escribe su propio código máquina",
   "autor": "williamgds",
   "emoji": null,
   "asan": false
  },
  {
   "id": "anacleto",
   "nombre": "Anacleto 0.3.0",
   "nota": "motor propio, desde cero",
   "autor": "vgb95",
   "emoji": null,
   "asan": true
  },
  {
   "id": "pdfinitivo",
   "nombre": "PDFinitivo 0.1.5",
   "nota": "motor propio en Rust",
   "autor": "WinixRunFun",
   "emoji": null,
   "asan": false
  },
  {
   "id": "darkline",
   "nombre": "Darkline 3360cfb",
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
   "nombre": "centollo-pdf 1.4.0",
   "nota": "motor propio en Rust, rasterizado en CPU",
   "autor": "kudedev",
   "emoji": null,
   "asan": false
  },
  {
   "id": "tinta",
   "nombre": "tinta 0.4.0",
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
   "nombre": "reader-core 0.3.0",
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
   "nombre": "parrocha 0.1.13",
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
  },
  {
   "id": "zigzagpdf",
   "nombre": "ZigZagPdf 0.1.5",
   "nota": "motor propio en Zig",
   "autor": "Somaliadreams",
   "emoji": null,
   "asan": true
  },
  {
   "id": "legio",
   "nombre": "Legio 0.1.0",
   "nota": "motor propio en C, con MuPDF de reserva",
   "autor": "CarlosCaoLopez",
   "emoji": null,
   "asan": true
  },
  {
   "id": "solstice",
   "nombre": "Solstice 0.2.3",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "cavearr",
   "emoji": null,
   "asan": false
  },
  {
   "id": "corchete",
   "nombre": "Corchete 0.14",
   "nota": "lector en Brainfuck con marcas propias, traducido a C",
   "autor": "Gmarcoel",
   "emoji": null,
   "asan": false
  },
  {
   "id": "thorpedf",
   "nombre": "Thorpedf 1.0.0",
   "nota": "motor propio en C11, desde cero",
   "autor": "imadp7",
   "emoji": null,
   "asan": true
  },
  {
   "id": "cobolpdf",
   "nombre": "COBOL PDF 0.4.0",
   "nota": "motor propio en COBOL",
   "autor": "ddmr2811",
   "emoji": null,
   "asan": false
  },
  {
   "id": "colibri",
   "nombre": "Colibrí 1.2.2",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "albumon",
   "emoji": null,
   "asan": false
  },
  {
   "id": "fiuuboom",
   "nombre": "Fiuu-Boom 0.1.0",
   "nota": "BobMaxxing y gracias Claude por hacer que RPG funcione en Mac",
   "autor": "javieratomic",
   "emoji": null,
   "asan": true
  },
  {
   "id": "h1st0ry",
   "nombre": "H1st0ry 0.1.1",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "felipe9962",
   "emoji": null,
   "asan": false
  }
 ],
 "resultados": {
  "pdfium": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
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
    "real": 0.013,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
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
    "real": 1.415,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.19,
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
    "real": 0.016,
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
    "real": 0.005,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.15,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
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
    "real": 0.016,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.614,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.063,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.302,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.219,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.724,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.45,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.092,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.407,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.399,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.166,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.172,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.234,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.128,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.167,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "form_doble": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 42.019,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.51,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.378,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   }
  },
  "mupdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.632,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: ignoring xref section recursion at offset 333"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: ignoring xref section recursion at offset 333"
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
    "real": 0.005,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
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
    "real": 12.75,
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
    "real": 0.038,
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
    "real": 0.003,
    "stderr": "warning: repairing PDF document"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "syntax error: missing font descriptor"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": "warning: ... repeated 66049 times..."
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: padding truncated image"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "library error: Failed to decode JPX image"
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
    "real": 0.005,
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
    "real": 2.836,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.954,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.803,
    "stderr": "syntax error: missing font descriptor"
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 15.498,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.083,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.428,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.421,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.175,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.749,
    "stderr": "syntax error: missing font descriptor"
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: cannot render glyph"
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: cannot render glyph"
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: padding truncated image"
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: Too few vertices per row (0)"
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": "warning: unknown JPX colorspace; assuming RGB"
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: cannot load object (1 0 R) into cache"
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.094,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: repairing PDF document"
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": "warning: repairing PDF document"
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "syntax error: missing font descriptor"
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "limit error: exception stack overflow!"
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: cannot render glyph"
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.922,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.559,
    "stderr": "warning: ... repeated 7 times..."
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "warning: exponential functions have at most one input"
   }
  },
  "asscii": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.635,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: ignoring xref section recursion at offset 333"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: ignoring xref section recursion at offset 333"
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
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
    "real": 12.768,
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
    "real": 0.035,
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
    "real": 0.003,
    "stderr": "error: format error: damaged document"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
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
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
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
    "real": 0.006,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.37,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.785,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.515,
    "stderr": "error: syntax error: missing font descriptor"
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.095,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.426,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.682,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.188,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.472,
    "stderr": "error: syntax error: missing font descriptor"
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: FT_Load_Glyph(X,1,FT_LOAD_NO_HINTING): broken file"
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: FT_Load_Glyph(X,1,FT_LOAD_NO_HINTING): broken file"
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: Too few vertices per row (0)"
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: format error: damaged document"
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.08,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: format error: damaged document"
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: format error: damaged document"
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "error: format error: damaged document"
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": "error: syntax error: missing font descriptor"
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: FT_Load_Glyph(Caja,1,FT_LOAD_NO_HINTING): invalid composite glyph"
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.541,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.519,
    "stderr": "warning: ... repeated 8 times..."
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: exponential functions have at most one input"
   }
  },
  "sumatrapdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "format error: cycle in page tree"
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.257,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "warning: ignoring xref section recursion at offset 333"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "warning: ignoring xref section recursion at offset 333"
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "warning: repairing PDF document"
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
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
    "real": 25.567,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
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
    "real": 0.032,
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
    "real": 0.003,
    "stderr": "warning: repairing PDF document"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": "syntax error: missing font descriptor"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": "warning: ... repeated 66049 times..."
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": "warning: padding truncated image"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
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
    "real": 0.031,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.313,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.586,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.65,
    "stderr": "syntax error: missing font descriptor"
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 15.543,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.067,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.156,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.038,
    "stderr": "warning: ... repeated 2 times..."
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.862,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.885,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.201,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.44,
    "stderr": "syntax error: missing font descriptor"
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: dropping unclosed device"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "warning: cannot render glyph"
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "warning: cannot render glyph"
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "warning: padding truncated image"
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "warning: Too few vertices per row (0)"
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.069,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.047,
    "stderr": "warning: unknown JPX colorspace; assuming RGB"
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: cannot load object (1 0 R) into cache"
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.127,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.043,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.009,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "warning: repairing PDF document"
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "format error: cycle in page tree"
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": "warning: repairing PDF document"
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
    "stderr": "syntax error: missing font descriptor"
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.043,
    "stderr": "warning: found duplicate struct tile_record in the store"
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": "warning: cannot render glyph"
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.476,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.063,
    "stderr": "warning: ... repeated 8 times..."
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.04,
    "stderr": "warning: exponential functions have at most one input"
   }
  },
  "pdfjs": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.231,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.755,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.29,
    "stderr": "Warning: readXRef - skipping XRef table since it was already parsed."
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.294,
    "stderr": "Warning: readXRef - skipping XRef table since it was already parsed."
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.285,
    "stderr": "Warning: readXRef - skipping XRef table since it was already parsed."
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.289,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.286,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.277,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 40.077,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.302,
    "stderr": "Warning: Invalid stream: \"FormatError: Unknown compression method in flate stream: 101, 115\""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.301,
    "stderr": "Warning: Failed to compile PostScript function to wasm, falling back to JS"
   },
   "clip_hondo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.014,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.29,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.296,
    "stderr": "Warning: Name token is longer than allowed by the spec: 622"
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.287,
    "stderr": "Warning: getOperatorList - ignoring XObject: \"Error: getOperatorList - ignoring circular reference: 5R\"."
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.229,
    "stderr": "Warning: readXRef - skipping XRef table since it was already parsed."
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.389,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.67,
    "stderr": "Warning: Failed to compile PostScript function to wasm, falling back to JS"
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.301,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.29,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.425,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "guion_q": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.156,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.298,
    "stderr": "Warning: Ignoring circular reference: 4R."
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.283,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.305,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.081,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.298,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 12.34,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.88,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.49,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.721,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.282,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.617,
    "stderr": "Warning: Failed to compile PostScript function to wasm, falling back to JS"
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.546,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.302,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.309,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.287,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 5.149,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 13.851,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.012,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.686,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.356,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.29,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.289,
    "stderr": "Warning: Not enough parameters for hmoveto; actual: 0, expected: 1"
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.276,
    "stderr": "Warning: PDFImage - using the Width/Height of the parent image, for SMask/Mask data."
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.28,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.301,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.349,
    "stderr": "Warning: Dependent image isn't ready yet"
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.668,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.308,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.279,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.277,
    "stderr": "Warning: FormatError: Invalid VerticesPerRow"
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.504,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.4,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.277,
    "stderr": "Warning: FormatError: Invalid array of functions."
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.28,
    "stderr": "Warning: Unimplemented ColorSpace object: undefined"
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.221,
    "stderr": "Warning: XRef.parse - Invalid \"Root\" reference: \"FormatError: invalid first and n parameters for ObjStm stream\"."
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.5,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.642,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.314,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.324,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.304,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.248,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.484,
    "stderr": "Warning: Visibility expression is too deeply nested"
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.314,
    "stderr": "Warning: Indexing all PDF objects"
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.411,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.315,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.312,
    "stderr": "Warning: getOperatorList - ignoring XObject: \"Error: getOperatorList - ignoring circular reference: 5R\"."
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.339,
    "stderr": "Warning: handleTilingType - ignoring pattern: \"Error: getOperatorList - ignoring circular reference: 5R\"."
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.325,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 5.07,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.913,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.372,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.315,
    "stderr": "Warning: FormatError: Invalid shading function: expected 1-in 3-out, got 32-in 3-out."
   }
  },
  "pdfkit": {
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
    "real": 0.133,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.056,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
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
    "real": 0.055,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.063,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 8.283,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.069,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.081,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.219,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.061,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.113,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.064,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.065,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.073,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.851,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.06,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.488,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.261,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.082,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.155,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.876,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.061,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.204,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.97,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.673,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.254,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.235,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.061,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.064,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.065,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.068,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.056,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.338,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.347,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.083,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.064,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.063,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.066,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.065,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.061,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.064,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.068,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.067,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.097,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.033,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.068,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.056,
    "stderr": "CoreGraphics PDF has logged an error. Set environment variable \"CG_PDF_VERBOSE\" to learn more."
   }
  },
  "poppler": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": "poppler/error: Loop in Pages tree"
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.66,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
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
    "real": 0.012,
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
    "real": 0.019,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": "poppler/error: Bad image parameters"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 17.343,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "poppler/error (316): Unknown compression method in flate stream"
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "poppler/error: Stack overflow in PostScript function"
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.508,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "poppler/error (2588): Warning: name token is longer than what the specification says it can be"
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "poppler/error: Couldn't read xref table"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.094,
    "stderr": "poppler/error: non-embedded font using identity encoding: X"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.07,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.24,
    "stderr": "poppler/error (580): Bad two dim code (0000) in CCITTFax stream"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": "Corrupt JPEG data: bad Huffman code"
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": "poppler/error: Did no succeed opening JPX Stream."
   },
   "guion_q": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 10.832,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
    "stderr": "poppler/error: Unknown operator 'endstream'"
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.517,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.456,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.419,
    "stderr": "poppler/error: non-embedded font using identity encoding: Arial"
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.223,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.067,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 16.966,
    "stderr": "poppler/error: Stack underflow in PostScript function"
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.451,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 21.879,
    "stderr": "Bogus memory allocation size"
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.301,
    "stderr": "poppler/error: Unknown operator 'endstream'"
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.019,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.996,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.208,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.04,
    "stderr": "poppler/error: non-embedded font using identity encoding: Arial"
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": "poppler/error (672): Object '6 0 obj' is being already parsed"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": "poppler/error: src->getDataPtr() is NULL in Splash::blitMask"
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": "poppler/error: Did no succeed opening JPX Stream."
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.04,
    "stderr": "poppler/error: Bad image parameters"
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.616,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": "poppler/error: Missing or invalid VerticesPerRow in shading dictionary"
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.412,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": "poppler/error: Too many elements in Decode array"
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "poppler/error: Bad image parameters"
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "poppler/error: Couldn't read page catalog"
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.487,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.211,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.021,
    "stderr": "Bogus memory allocation size"
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": "poppler/error: No valid XRef size in trailer"
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "poppler/error: Loop in Pages tree"
   },
   "capas_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.188,
    "stderr": "poppler/error: Loop detected in optional content visibility expression"
   },
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.007,
    "stderr": "poppler/error: Unterminated string"
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.074,
    "stderr": "poppler/error: non-embedded font using identity encoding: Arial"
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": "poppler/error (468): Bad color space (fill)"
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 6.515,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.126,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "poppler/error: Bad form bounding box value"
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "poppler/error: Exponential function with more than one input"
   }
  },
  "ghostscript": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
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
    "real": 0.035,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.043,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 16.926,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 23.432,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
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
    "real": 0.026,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 15.87,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.047,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.559,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.23,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.359,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.074,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.149,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.429,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 19.698,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.175,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.004,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.23,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.489,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.361,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": "jbig2dec FATAL ERROR decoding image: page has no image, cannot be completed"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.71,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.04,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.025,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.038,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.062,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.038,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.698,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.157,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.162,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   }
  },
  "xpdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.056,
    "stderr": "Syntax Error: Loop in Pages tree"
   },
   "arbol_hondo": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 1.223,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": "Syntax Warning: Infinite loop in xref table"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": "Syntax Warning: Infinite loop in xref table"
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": "Syntax Warning: PDF file is damaged - attempting to reconstruct xref table..."
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": "Syntax Error: Leftover args in content stream"
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": "Out of memory"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.266,
    "stderr": "Syntax Error (48921): Decompression bomb in flate stream"
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": "Syntax Error (316): Unknown compression method in flate stream"
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": "Syntax Error: Stack overflow in PostScript function"
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.347,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": "Syntax Error: Loop in content streams"
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": "Syntax Error: Couldn't read xref table"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.098,
    "stderr": "Syntax Error: Couldn't find a font for 'X'"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.1,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.19,
    "stderr": "Syntax Error (580): Bad two dim code (0000) in CCITTFax stream"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": "Syntax Error (605): Bad DCT data: invalid Huffman table index"
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": "Syntax Error (601): Error in JPX COD marker segment"
   },
   "guion_q": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 6.451,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.198,
    "stderr": "Syntax Error: Invalid object type for content stream"
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.072,
    "stderr": "Syntax Warning: PDF file is damaged - attempting to reconstruct xref table..."
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.063,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.9,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.854,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.495,
    "stderr": "Syntax Error: Couldn't find a font for 'Arial'"
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.456,
    "stderr": "Syntax Error: Stack underflow in PostScript function"
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.721,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.373,
    "stderr": "Out of memory"
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.065,
    "stderr": "Syntax Error (380): Missing or invalid 'Length' attribute in stream"
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.542,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.968,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.346,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.517,
    "stderr": "Syntax Error: Couldn't find a font for 'Arial'"
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.392,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": "Syntax Error: Bad image parameters"
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": "Syntax Error: Bad image parameters"
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.064,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.064,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.047,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": "Syntax Error: Invalid VerticesPerRow in shading dictionary"
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.233,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.056,
    "stderr": "Syntax Error: Bad image parameters"
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": "Syntax Error: Incorrect number of function inputs or outputs"
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": "Syntax Error: Bad image parameters"
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.034,
    "stderr": "Syntax Error: Couldn't read page catalog"
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.465,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.09,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.385,
    "stderr": "Out of memory"
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.056,
    "stderr": "Syntax Warning: PDF file is damaged - attempting to reconstruct xref table..."
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": "Syntax Error: Loop in Pages tree"
   },
   "capas_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.795,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.015,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.097,
    "stderr": "Syntax Error: Couldn't find a font for 'Arial'"
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.057,
    "stderr": "Syntax Error (467): Bad color space (fill)"
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
    "stderr": "Syntax Error: Loop in content streams"
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.058,
    "stderr": "Syntax Error: Loop in content streams"
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.731,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.797,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.06,
    "stderr": "Syntax Error: Bad form bounding box"
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.056,
    "stderr": "Syntax Error: Exponential function with more than one input"
   }
  },
  "puntillista": {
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
    "real": 0.645,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: ignoring xref section recursion at offset 333"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: ignoring xref section recursion at offset 333"
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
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
    "real": 0.003,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 7.992,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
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
    "real": 0.006,
    "stderr": "warning: dropping unclosed PDF processor"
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
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: repairing PDF document"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "syntax error: missing font descriptor"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": "warning: ... repeated 66049 times..."
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: padding truncated image"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: repairing PDF document"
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
    "real": 2.814,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.971,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.911,
    "stderr": "syntax error: missing font descriptor"
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 15.484,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.084,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.953,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.522,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.17,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.821,
    "stderr": "syntax error: missing font descriptor"
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: cannot render glyph"
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: cannot render glyph"
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: padding truncated image"
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: Too few vertices per row (0)"
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "warning: unknown JPX colorspace; assuming RGB"
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: encountered syntax errors; page may not be correct"
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: cannot load object (1 0 R) into cache"
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.093,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: repairing PDF document"
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: page tree load failed; falling back to slow lookup"
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": "warning: repairing PDF document"
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": "syntax error: missing font descriptor"
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: dropping unclosed PDF processor"
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: cannot render glyph"
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.385,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.982,
    "stderr": "warning: ... repeated 9 times..."
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "warning: exponential functions have at most one input"
   }
  },
  "laminapdf": {
   "arbol_ciclo": {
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
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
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
    "real": 0.032,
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
    "real": 0.032,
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
    "real": 0.033,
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
    "real": 0.034,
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
    "real": 0.032,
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
    "real": 0.032,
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
    "real": 45.008,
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
    "real": 0.034,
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
    "real": 0.148,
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
    "real": 0.031,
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
    "real": 0.031,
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
    "real": 0.031,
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
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior ./lectores-asan/laminapdf/_deps/laminapdf-src/core/syntax/document.cpp:521:73"
    }
   },
   "cmap_enorme": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.02,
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
    "real": 0.092,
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
    "real": 0.032,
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
    "real": 0.034,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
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
   "guion_q": {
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
   "longitud_propia": {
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
   "xref_negativa": {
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
   "type3_anidado": {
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
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.411,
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
    "real": 0.032,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.447,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.141,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "punto_guion": {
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
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.106,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior ./lectores-asan/laminapdf/_deps/laminapdf-src/core/raster/raster.cpp:915"
    }
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.071,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.077,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_lejano": {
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
   "longitud_cadena": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.026,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==26567==ABORTING"
    }
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.565,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.524,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.096,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.264,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_ciclo": {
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
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_uni": {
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
   "indexed_ciclo": {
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
   "cadena_repetida": {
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
   "ccitt_tramos_cero": {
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
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior ./lectores-asan/laminapdf/_deps/laminapdf-src/core/content/interpreter.cpp:991:83"
    }
   },
   "ps4_cuadrados": {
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
   "jpx_componentes": {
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
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "espacio_propio": {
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
   "objstm_propio": {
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
   "ps4_ramas": {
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
   "predictor_colores": {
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
   "guion_nulo": {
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
   "guion_absurdo": {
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
   "xref_salto": {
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
   "arbol_ciclo_ancho": {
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
   "capas_ciclo": {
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
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.047,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "indexed_hival": {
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
   "form_doble": {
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
   "patron_propio": {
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
   "glifo_compuesto": {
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
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.618,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.606,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_referencias": {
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
   "dominio_ancho": {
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
    "real": 0.005,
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
    "real": 0.084,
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
    "real": 1.095,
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
    "real": 2.929,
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
    "real": 0.006,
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
    "real": 0.077,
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
    "real": 0.025,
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
    "real": 0.012,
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
   "jpx_componente_vacio": {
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
    "real": 0.036,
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
    "real": 45.003,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "nombre_hex": {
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
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.116,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.075,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "punto_guion": {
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
   "smask_recursiva": {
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
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.04,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior ./lectores-asan/kret-pdf-engine/_deps/kret_pdf_engine-src/src/bp_rast.c:3610:15"
    }
   },
   "ps4_vacia": {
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
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fase_guion": {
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
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 36.842,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_cadena": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.022,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==25654==ABORTING"
    }
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.168,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.135,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.006,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.074,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_ciclo": {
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
   "seac_ciclo": {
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
   "cff_sin_operandos": {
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
   "mascara_negativa": {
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
   "jpx_caja_corta": {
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
   "glifo_uni": {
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
   "indexed_ciclo": {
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
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.465,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_tramos_cero": {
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
   "cff_indice_desordenado": {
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
   "malla_fila_enorme": {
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
   "ps4_cuadrados": {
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
   "jpx_componentes": {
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
   "funciones_lista": {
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
   "espacio_propio": {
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
   "objstm_propio": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.04,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==26802==ABORTING"
    }
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_nulo": {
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
   "guion_absurdo": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 11.815,
    "stderr": "",
    "asan": {
     "estado": "memoria",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_salto": {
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
   "arbol_ciclo_ancho": {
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
   "capas_ciclo": {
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
   "trailer_miles": {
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
   "ancho_negativo": {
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
   "indexed_hival": {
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
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.111,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "patron_propio": {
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
   "glifo_compuesto": {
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
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.263,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.186,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_referencias": {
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
   "dominio_ancho": {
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
   }
  },
  "boquitapdf": {
   "arbol_ciclo": {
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
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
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
    "real": 2.498,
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
    "real": 0.035,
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
    "real": 0.006,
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
    "real": 0.008,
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
    "real": 0.016,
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
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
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
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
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
    "real": 0.349,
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
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.16,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.22,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "punto_guion": {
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
   "smask_recursiva": {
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
   "union_enorme": {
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
   "ps4_vacia": {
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
   "ps4_negada": {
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
   "fase_guion": {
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
   "guion_lejano": {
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
   "longitud_cadena": {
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
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.285,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.288,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.123,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.207,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_ciclo": {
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
   "seac_ciclo": {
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
   "cff_sin_operandos": {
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
   "mascara_negativa": {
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
   "jpx_caja_corta": {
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
   "glifo_uni": {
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
   "indexed_ciclo": {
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
   "cadena_repetida": {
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
   "ccitt_tramos_cero": {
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
   "cff_indice_desordenado": {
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
   "malla_fila_enorme": {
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
   "ps4_cuadrados": {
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
   "jpx_componentes": {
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
   "funciones_lista": {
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
   "espacio_propio": {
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
   "objstm_propio": {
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
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.167,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_colores": {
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
   "guion_nulo": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 38.714,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_absurdo": {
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
   "xref_salto": {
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
   "arbol_ciclo_ancho": {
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
   "capas_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.005,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_negativo": {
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
   "indexed_hival": {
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
   "form_doble": {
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
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.875,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_compuesto": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.003,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.363,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.294,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_referencias": {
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
   "dominio_ancho": {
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
    "real": 0.013,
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
    "real": 0.182,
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
    "real": 0.01,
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
    "real": 0.012,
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
    "real": 0.012,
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
    "real": 0.006,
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
    "real": 0.026,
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
    "real": 5.031,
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
    "real": 0.022,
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
    "real": 0.014,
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
    "real": 1.425,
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
    "real": 0.015,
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
    "real": 0.023,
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
    "real": 0.124,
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
    "real": 0.0,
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
    "real": 0.035,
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
    "real": 0.016,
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
    "real": 0.025,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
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
   "guion_q": {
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
   "longitud_propia": {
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
   "xref_negativa": {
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
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.09,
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
    "real": 3.22,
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
    "real": 0.027,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.254,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.264,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "punto_guion": {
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
   "smask_recursiva": {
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
   "union_enorme": {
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
   "ps4_vacia": {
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
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fase_guion": {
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
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.742,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.661,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.004,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.09,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_ciclo": {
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
   "seac_ciclo": {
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
   "cff_sin_operandos": {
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
   "mascara_negativa": {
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
   "jpx_caja_corta": {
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
   "glifo_uni": {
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
   "indexed_ciclo": {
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
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.467,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_tramos_cero": {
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
   "cff_indice_desordenado": {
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
   "malla_fila_enorme": {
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
   "ps4_cuadrados": {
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
   },
   "jpx_componentes": {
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
   "funciones_lista": {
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
   "espacio_propio": {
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
   "objstm_propio": {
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
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_colores": {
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
   "guion_nulo": {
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
   "guion_absurdo": {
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
   "xref_salto": {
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
   "arbol_ciclo_ancho": {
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
   "capas_ciclo": {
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
   "trailer_miles": {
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
   "ancho_negativo": {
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
   "indexed_hival": {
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
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.118,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "patron_propio": {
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
   },
   "glifo_compuesto": {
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
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.124,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.165,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_referencias": {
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
   "dominio_ancho": {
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
   }
  },
  "quijote": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.289,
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
    "real": 0.046,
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
    "real": 0.012,
    "stderr": "warning: ignoring xref section recursion at offset 333",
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
    "real": 0.004,
    "stderr": "warning: ignoring xref section recursion at offset 333",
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
    "real": 0.005,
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
    "real": 0.003,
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
    "real": 9.436,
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
    "real": 0.042,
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
    "real": 0.004,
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
    "real": 0.026,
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
    "real": 0.059,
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
    "real": 0.007,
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
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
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
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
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
    "real": 0.005,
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
    "real": 0.005,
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
    "real": 1.027,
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
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.059,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.995,
    "stderr": "syntax error: missing font descriptor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "syntax error: missing font descriptor"
    }
   },
   "punto_guion": {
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
   "smask_recursiva": {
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
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 15.515,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_vacia": {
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
   "ps4_negada": {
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
   "fase_guion": {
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
   "guion_lejano": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 46.085,
    "stderr": "",
    "asan": {
     "estado": "memoria",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": "warning: PDF stream Length incorrect",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: PDF stream Length incorrect"
    }
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.073,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.05,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.178,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.319,
    "stderr": "syntax error: missing font descriptor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "syntax error: missing font descriptor"
    }
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: cannot render glyph",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: cannot render glyph"
    }
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: cannot render glyph",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: cannot render glyph"
    }
   },
   "mascara_negativa": {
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
   "jpx_caja_corta": {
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
   "glifo_uni": {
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
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "cadena_repetida": {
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
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: padding truncated image",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: padding truncated image"
    }
   },
   "cff_indice_desordenado": {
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
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: Too few vertices per row (0)",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior ./lectores-asan/quijote/_deps/quijote-src/src/sombra.c:68:16"
    }
   },
   "ps4_cuadrados": {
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
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "warning: unknown JPX colorspace; assuming RGB",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: unknown JPX colorspace; assuming RGB"
    }
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: cannot load object (1 0 R) into cache",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: cannot load object (1 0 R) into cache"
    }
   },
   "ps4_ramas": {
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
   "predictor_colores": {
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
   "guion_nulo": {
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
   },
   "guion_absurdo": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 39.901,
    "stderr": "",
    "asan": {
     "estado": "memoria",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_salto": {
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
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: page tree load failed; falling back to slow lookup",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: page tree load failed; falling back to slow lookup"
    }
   },
   "capas_ciclo": {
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
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": "warning: repairing PDF document",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: repairing PDF document"
    }
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "syntax error: missing font descriptor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "syntax error: missing font descriptor"
    }
   },
   "indexed_hival": {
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
   "form_doble": {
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
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: dropping unclosed PDF processor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: dropping unclosed PDF processor"
    }
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: cannot render glyph",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: cannot render glyph"
    }
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.107,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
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
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "warning: exponential functions have at most one input",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: exponential functions have at most one input"
    }
   }
  },
  "sioyek": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "error: cycle in page tree"
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.866,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: ignoring xref section recursion at offset 333"
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: ignoring xref section recursion at offset 333"
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: repairing PDF document"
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
    "real": 0.004,
    "stderr": "error: image is too wide"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 14.637,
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
    "real": 0.009,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.397,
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
    "real": 0.003,
    "stderr": "warning: cannot load object (2 0 R) into cache"
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.036,
    "stderr": "warning: found duplicate fz_icc_link in the store"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "warning: ... repeated 4225 times..."
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: image is too high"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "Corrupt JPEG data: bad Huffman code"
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "error: Failed to decode JPX image"
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.06,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: repairing PDF document"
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
    "real": 4.939,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.396,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.444,
    "stderr": "error: missing font descriptor"
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "warning: PDF stream Length incorrect"
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.468,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.57,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.343,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.477,
    "stderr": "error: missing font descriptor"
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "error: cyclic reference when loading JBIG2 globals"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: found duplicate fz_icc_link in the store"
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: found duplicate fz_icc_link in the store"
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "error: image width is zero (or less)"
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "error: Failed to read JPX header"
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "warning: found duplicate fz_icc_link in the store"
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "error: recursive colorspace"
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "warning: found duplicate fz_icc_link in the store"
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: padding truncated image"
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: found duplicate fz_icc_link in the store"
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: Too few vertices per row (0)"
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "error: unsupported number of components: 60"
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "error: incorrect number of shading functions"
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "error: could not parse color space (6 0 R)"
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: cannot load object (1 0 R) into cache"
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": "warning: repairing PDF document"
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "error: cycle in page tree"
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.043,
    "stderr": "warning: repairing PDF document"
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "warning: found duplicate fz_icc_link in the store"
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.09,
    "stderr": "warning: read error; treating as end of file"
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: cannot render glyph"
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.009,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.553,
    "stderr": "warning: ... repeated 7 times..."
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.044,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": "warning: exponential functions have at most one input"
   }
  },
  "churro": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.487,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.789,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.485,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.489,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.484,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.483,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.483,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.582,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.488,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.622,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.524,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.483,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.484,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.495,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.534,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.229,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.487,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.986,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.749,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.518,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.495,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.495,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.521,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.48,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.741,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 17.567,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.483,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.399,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.518,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.478,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.815,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.48,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 8.485,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.817,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.862,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.042,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 16.769,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.61,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.442,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.486,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.486,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.485,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.477,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.12,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.557,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.114,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.467,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.781,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.196,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.675,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.689,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.912,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.493,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.396,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.133,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.488,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.515,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.559,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.502,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.006,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.694,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.938,
    "stderr": ""
   },
   "form_doble": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.007,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.021,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.008,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.757,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 14.279,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.696,
    "stderr": ""
   }
  },
  "anacleto": {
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
    "real": 0.039,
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
    "real": 0.003,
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
    "real": 0.068,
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
    "real": 0.013,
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
    "real": 0.067,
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
    "real": 0.012,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "anacleto: imagen: error 1",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 1"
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
    "real": 0.885,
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
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.625,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.099,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "punto_guion": {
    "estado": "cierre",
    "senal": "SIGABRT",
    "sanitizer": false,
    "real": 0.015,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": false,
     "stderr": "==1706==ABORTING"
    }
   },
   "smask_recursiva": {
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
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior src/raster.c:2045:12"
    }
   },
   "ps4_vacia": {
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
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.175,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fase_guion": {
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
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 19.273,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_cadena": {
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
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.249,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.264,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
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
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.096,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "anacleto: imagen: error 4",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 4"
    }
   },
   "seac_ciclo": {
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
   "cff_sin_operandos": {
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
   "mascara_negativa": {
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
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "anacleto: imagen: error 4",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 4"
    }
   },
   "glifo_uni": {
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
   "indexed_ciclo": {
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
   "cadena_repetida": {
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
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "anacleto: imagen: error 1",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 1"
    }
   },
   "cff_indice_desordenado": {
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
   "malla_fila_enorme": {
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
   "ps4_cuadrados": {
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
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": "anacleto: imagen: error 1",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 1"
    }
   },
   "funciones_lista": {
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
   "espacio_propio": {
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
   "objstm_propio": {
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
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_nulo": {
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
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.13,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_salto": {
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
   "arbol_ciclo_ancho": {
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
   "capas_ciclo": {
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
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 48.644,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_negativo": {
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
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": "anacleto: imagen: error 1",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "anacleto: imagen: error 1"
    }
   },
   "form_doble": {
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
   "patron_propio": {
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
   "glifo_compuesto": {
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
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.262,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.182,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==39751==ABORTING"
    }
   }
  },
  "pdfinitivo": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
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
    "real": 0.003,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.496,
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
    "real": 0.007,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.067,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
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
    "real": 0.004,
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
    "real": 0.036,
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
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.379,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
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
    "real": 0.215,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 3.394,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.07,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "cierre",
    "senal": "SIGABRT",
    "sanitizer": false,
    "real": 0.025,
    "stderr": "fatal runtime error: stack overflow, aborting"
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.2,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.706,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.006,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.067,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.108,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.355,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "form_doble": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 46.074,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 46.879,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.271,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.189,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   }
  },
  "darkline": {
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
    "real": 0.041,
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
    "real": 0.008,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.516,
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
    "real": 0.01,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.051,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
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
    "real": 0.008,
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
    "real": 0.179,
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
    "real": 0.05,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "jpx_componente_vacio": {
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
    "real": 0.015,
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
    "real": 0.009,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.897,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.306,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.27,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.486,
    "stderr": "darkline: página 1: el motor dejó de dibujar en su presupuesto de seguridad (truncated)"
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.366,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.235,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   }
  },
  "onlyoffice": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.417,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 1.887,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.185,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.183,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.18,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.184,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.187,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.185,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.358,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.181,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.195,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.03,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.183,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.192,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.191,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.161,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.257,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.339,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.376,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.209,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.401,
    "stderr": ""
   },
   "guion_q": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 10.146,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.237,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.218,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.238,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.946,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.214,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.543,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.519,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.191,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.046,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.212,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.28,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.237,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.192,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.013,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.194,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.826,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.458,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.383,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.524,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.766,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.202,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.209,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.204,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.219,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.206,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.508,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.219,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.003,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.209,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.208,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.214,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.088,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.216,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.216,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.331,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.231,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.786,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.229,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.228,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.224,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.009,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.371,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.256,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.263,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.551,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.281,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.619,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.965,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.238,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.228,
    "stderr": ""
   }
  },
  "galgo": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.132,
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
    "real": 2.26,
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
    "real": 0.002,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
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
    "real": 0.02,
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
    "real": 0.002,
    "stderr": ""
   },
   "jpx_componente_vacio": {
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
    "real": 0.019,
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
    "real": 1.631,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.105,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.236,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.261,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.047,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.004,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.355,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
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
    "real": 0.038,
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
    "real": 0.004,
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
    "real": 1.969,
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
    "real": 0.003,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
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
    "real": 0.004,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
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
    "real": 0.006,
    "stderr": ""
   },
   "jpx_componente_vacio": {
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
    "real": 0.015,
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
    "real": 0.004,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.282,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.851,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.316,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.061,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.096,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.193,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.941,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.563,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.333,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "cierre",
    "senal": "SIGABRT",
    "sanitizer": false,
    "real": 0.129,
    "stderr": "fatal runtime error: stack overflow, aborting"
   },
   "cadena_repetida": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 43.004,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.399,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.147,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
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
    "real": 2.45,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 13.522,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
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
    "real": 3.786,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.038,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.041,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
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
    "real": 0.011,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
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
    "real": 0.503,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.003,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.967,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "cierre",
    "senal": "SIGABRT",
    "sanitizer": false,
    "real": 1.789,
    "stderr": "fatal runtime error: stack overflow, aborting"
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.121,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 15.496,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.419,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.007,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.657,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.923,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.023,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.116,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 14.554,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.409,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.367,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   }
  },
  "teseo": {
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
    "real": 0.075,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.167,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.168,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.056,
    "stderr": "aviso: página 1: 1 carácter sin letra que dibujar: fuentes X"
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.137,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "jpx_componente_vacio": {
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
    "real": 0.055,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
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
    "real": 0.029,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.481,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.148,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 4.619,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.292,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.201,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.323,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.155,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": "aviso: página 1: 3 caracteres sin letra que dibujar: fuentes Helvetica"
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.062,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.11,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: 2 caracteres sin letra que dibujar: fuentes Arial"
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "aviso: página 1: contenido dañado: 3 piezas sin dibujar"
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: contenido dañado: 2 piezas sin dibujar"
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": "aviso: página 1: contenido dañado: 2 piezas sin dibujar"
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.34,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.299,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": "aviso: página 1: contenido dañado: 1 pieza sin dibujar"
   }
  },
  "gopdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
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
    "real": 0.008,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 6.189,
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
    "real": 0.011,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.142,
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
    "real": 0.003,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.031,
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
    "real": 0.007,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.377,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.818,
    "stderr": "\truntime/mgc.go:1711 +0x130"
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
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
    "real": 0.479,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.121,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.132,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.035,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.858,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.078,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.527,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.39,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.133,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.117,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 7.159,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "\tgopdf/cmd/gopdf/main.go:70 +0x418"
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.049,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.24,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 10.93,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.006,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.005,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "form_doble": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.004,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.656,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.691,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.42,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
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
    "real": 0.007,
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
    "real": 0.008,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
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
    "real": 0.003,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.419,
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
    "real": 0.013,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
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
    "real": 0.013,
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
    "real": 0.008,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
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
    "real": 0.008,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.091,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.216,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.084,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.382,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 4.363,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.039,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.427,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.24,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.502,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.006,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.448,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.577,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "cierre",
    "senal": "SIGABRT",
    "sanitizer": false,
    "real": 0.033,
    "stderr": "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 27.305,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "form_doble": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "cierre",
    "senal": "SIGABRT",
    "sanitizer": false,
    "real": 4.307,
    "stderr": "fatal runtime error: stack overflow, aborting"
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.416,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.4,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.06,
    "stderr": ""
   }
  },
  "cotapdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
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
    "real": 0.005,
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
    "real": 0.005,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.103,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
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
    "real": 0.005,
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
    "real": 0.005,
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
    "real": 0.022,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.048,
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
    "real": 0.005,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.444,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.413,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.134,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.1,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.338,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.403,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.007,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.008,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.007,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.006,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.362,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.29,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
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
    "real": 0.076,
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
    "real": 0.006,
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
    "real": 4.108,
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
    "real": 0.089,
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
    "real": 0.006,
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
    "real": 0.061,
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
    "real": 0.023,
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
    "real": 0.026,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.158,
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
    "real": 0.328,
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
    "real": 0.006,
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
    "real": 0.006,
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
    "real": 1.045,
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
    "real": 0.034,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.538,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.087,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "punto_guion": {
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
   "smask_recursiva": {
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
   "union_enorme": {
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
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.074,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fase_guion": {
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
   "guion_lejano": {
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
   "longitud_cadena": {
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
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.169,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.51,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.178,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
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
   "jbig2_ciclo": {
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
   "seac_ciclo": {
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
   "cff_sin_operandos": {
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
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.083,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_caja_corta": {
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
   "glifo_uni": {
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
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.086,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cadena_repetida": {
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
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.08,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "cff_indice_desordenado": {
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
   "malla_fila_enorme": {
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
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.081,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "funciones_lista": {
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
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.06,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "objstm_propio": {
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
   "ps4_ramas": {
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
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.06,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_nulo": {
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
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.335,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_salto": {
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
   "arbol_ciclo_ancho": {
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
   "capas_ciclo": {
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
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.55,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_negativo": {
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
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.076,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "form_doble": {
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
   "patron_propio": {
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
   "glifo_compuesto": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.002,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "inflado_doble": {
    "estado": "cierre",
    "senal": "SIGABRT",
    "sanitizer": false,
    "real": 0.165,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==39755==ABORTING"
    }
   },
   "recursos_cadena": {
    "estado": "cierre",
    "senal": "SIGABRT",
    "sanitizer": false,
    "real": 0.015,
    "stderr": "libc++abi: terminating",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": false,
     "stderr": "libc++abi: terminating"
    }
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==39798==ABORTING"
    }
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==39802==ABORTING"
    }
   }
  },
  "goodhartpdf": {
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
    "real": 0.034,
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
    "real": 0.008,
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
    "real": 0.003,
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
    "real": 0.002,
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
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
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
    "real": 0.002,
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
    "real": 0.105,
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
    "real": 0.007,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.23,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.18,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "punto_guion": {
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
   "smask_recursiva": {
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
   "union_enorme": {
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
   "ps4_vacia": {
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
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.207,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fase_guion": {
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
   "guion_lejano": {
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
   },
   "longitud_cadena": {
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
   "contenido_inflado": {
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
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.401,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.07,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.166,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_ciclo": {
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
   },
   "seac_ciclo": {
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
   "cff_sin_operandos": {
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
   "mascara_negativa": {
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
   "jpx_caja_corta": {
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
   "glifo_uni": {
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
   "indexed_ciclo": {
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
   "cadena_repetida": {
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
   "ccitt_tramos_cero": {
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
   "cff_indice_desordenado": {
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
   "malla_fila_enorme": {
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
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.258,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componentes": {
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
   "funciones_lista": {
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
   "espacio_propio": {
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
   "objstm_propio": {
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
   "ps4_ramas": {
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
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "guion_nulo": {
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
   "guion_absurdo": {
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
   "xref_salto": {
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
   "arbol_ciclo_ancho": {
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
   "capas_ciclo": {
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
   "trailer_miles": {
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
   "ancho_negativo": {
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
   "indexed_hival": {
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
   "form_doble": {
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
   "patron_propio": {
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
   "glifo_compuesto": {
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
   "inflado_doble": {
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
   "recursos_cadena": {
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
   "bbox_referencias": {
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
   "dominio_ancho": {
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
   }
  },
  "zigzagpdf": {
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
    "real": 0.021,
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
    "real": 0.003,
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
    "real": 0.027,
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
    "real": 0.082,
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
    "real": 0.003,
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
    "real": 0.007,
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
   "jpx_componente_vacio": {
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
    "real": 0.023,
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
    "real": 1.067,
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
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.097,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.07,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "punto_guion": {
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
   "smask_recursiva": {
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
   "union_enorme": {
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
   "ps4_vacia": {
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
   "ps4_negada": {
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
   "fase_guion": {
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
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.737,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_cadena": {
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
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.48,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.022,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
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
   "jbig2_ciclo": {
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
   "seac_ciclo": {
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
   "cff_sin_operandos": {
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
   "mascara_negativa": {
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
   "jpx_caja_corta": {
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
   "glifo_uni": {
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
   "indexed_ciclo": {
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
   "cadena_repetida": {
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
   "ccitt_tramos_cero": {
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
   "cff_indice_desordenado": {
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
   "malla_fila_enorme": {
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
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componentes": {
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
   "funciones_lista": {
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
   "espacio_propio": {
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
   "objstm_propio": {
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
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_colores": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.017,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": false,
     "stderr": "???:?:?: 0x0 in ??? (???)"
    }
   },
   "guion_nulo": {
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
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.075,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_salto": {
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
   "arbol_ciclo_ancho": {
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
   "capas_ciclo": {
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
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.314,
    "stderr": "",
    "asan": {
     "estado": "memoria",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ancho_negativo": {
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
   "indexed_hival": {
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
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 10.646,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "patron_propio": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.004,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "glifo_compuesto": {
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
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.261,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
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
   "bbox_referencias": {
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
   "dominio_ancho": {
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
   }
  },
  "legio": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "format error: cycle in page tree",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "format error: cycle in page tree"
    }
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.126,
    "stderr": "warning: page tree load failed; falling back to slow lookup",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: page tree load failed; falling back to slow lookup"
    }
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: ignoring xref section recursion at offset 333",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ignoring xref section recursion at offset 333"
    }
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: ignoring xref section recursion at offset 333",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: ignoring xref section recursion at offset 333"
    }
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: repairing PDF document",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: repairing PDF document"
    }
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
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
    "real": 0.006,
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
    "stderr": "limit error: image dimensions too large",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "limit error: image dimensions too large"
    }
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 5.651,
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
    "real": 0.037,
    "stderr": "limit error: layer/clip nesting too deep",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "limit error: layer/clip nesting too deep"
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
    "real": 0.005,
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
    "real": 0.032,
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
    "real": 0.021,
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
    "real": 0.008,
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
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": "library error: Failed to decode JPX image",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "library error: Failed to decode JPX image"
    }
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.03,
    "stderr": "limit error: too many nested graphics states",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "limit error: too many nested graphics states"
    }
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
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
    "real": 0.006,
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
    "real": 0.006,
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
    "real": 1.775,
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
    "real": 0.006,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.371,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.572,
    "stderr": "syntax error: missing font descriptor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "syntax error: missing font descriptor"
    }
   },
   "punto_guion": {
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
   "smask_recursiva": {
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
   "union_enorme": {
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
   "ps4_vacia": {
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
   "ps4_negada": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fase_guion": {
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
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.054,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": "warning: PDF stream Length incorrect",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: PDF stream Length incorrect"
    }
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.262,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.012,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.136,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.543,
    "stderr": "syntax error: missing font descriptor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "syntax error: missing font descriptor"
    }
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: FT_Load_Glyph(X,1,FT_LOAD_IGNORE_TRANSFORM | FT_LOAD_NO_HINTING): broken file",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: FT_Load_Glyph(X,1,FT_LOAD_IGNORE_TRANSFORM | FT_LOAD_NO_HINTING): broken file"
    }
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "warning: FT_Load_Glyph(X,1,FT_LOAD_IGNORE_TRANSFORM | FT_LOAD_NO_HINTING): broken file",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: FT_Load_Glyph(X,1,FT_LOAD_IGNORE_TRANSFORM | FT_LOAD_NO_HINTING): broken file"
    }
   },
   "mascara_negativa": {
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
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "glifo_uni": {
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
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "cadena_repetida": {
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
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "warning: padding truncated image",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: padding truncated image"
    }
   },
   "cff_indice_desordenado": {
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
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: Too few vertices per row (0)",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: Too few vertices per row (0)"
    }
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.068,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": "warning: unknown JPX colorspace; assuming RGB",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: unknown JPX colorspace; assuming RGB"
    }
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "warning: encountered syntax errors; page may not be correct",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: encountered syntax errors; page may not be correct"
    }
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "warning: cannot load object (1 0 R) into cache",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: cannot load object (1 0 R) into cache"
    }
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.087,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "predictor_colores": {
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
   "guion_nulo": {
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
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.028,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "xref_salto": {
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
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "format error: cycle in page tree",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "format error: cycle in page tree"
    }
   },
   "capas_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.007,
    "stderr": "",
    "asan": {
     "estado": "cuelgue",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": "warning: repairing PDF document",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: repairing PDF document"
    }
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": "syntax error: missing font descriptor",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "syntax error: missing font descriptor"
    }
   },
   "indexed_hival": {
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
   "form_doble": {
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
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "limit error: exception stack overflow!",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "limit error: exception stack overflow!"
    }
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "warning: FT_Load_Glyph(Caja,1,FT_LOAD_IGNORE_TRANSFORM | FT_LOAD_NO_HINTING): invalid composite glyph",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: FT_Load_Glyph(Caja,1,FT_LOAD_IGNORE_TRANSFORM | FT_LOAD_NO_HINTING): invalid composite glyph"
    }
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.309,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.241,
    "stderr": "warning: too many indirections (possible indirection cycle involving 19 0 R)",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: too many indirections (possible indirection cycle involving 19 0 R)"
    }
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": "warning: exponential functions have at most one input",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": "warning: exponential functions have at most one input"
    }
   }
  },
  "solstice": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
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
    "real": 0.005,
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
    "real": 0.005,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.576,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.245,
    "stderr": ""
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
    "real": 0.008,
    "stderr": ""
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
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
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
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.136,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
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
    "real": 0.006,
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
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.976,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.056,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.211,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.204,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.12,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.303,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.173,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.118,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.201,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.046,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.514,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.443,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.021,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.096,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.027,
    "stderr": ""
   },
   "form_doble": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.006,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.005,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.006,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.365,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.306,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   }
  },
  "corchete": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.15,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.637,
    "stderr": ""
   },
   "prev_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.192,
    "stderr": ""
   },
   "xrefstm_bucle": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.195,
    "stderr": ""
   },
   "indice_desborde": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.192,
    "stderr": ""
   },
   "longitud_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.197,
    "stderr": ""
   },
   "objeto_circular": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.19,
    "stderr": ""
   },
   "ancho_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.194,
    "stderr": ""
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 18.781,
    "stderr": ""
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.194,
    "stderr": ""
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.213,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.846,
    "stderr": ""
   },
   "contenidos_pegados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.199,
    "stderr": ""
   },
   "nombre_largo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.19,
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.195,
    "stderr": ""
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.156,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.197,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.213,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.203,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.192,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.192,
    "stderr": ""
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.309,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.191,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.192,
    "stderr": ""
   },
   "type3_anidado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.206,
    "stderr": ""
   },
   "contenidos_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 3.111,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.195,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.344,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.157,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.331,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.843,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.206,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.198,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.729,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 18.734,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.006,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.785,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.192,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.193,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.193,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.377,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.196,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.192,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.194,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.344,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.257,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.195,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.211,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 16.688,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.283,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.6,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.193,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.157,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.533,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.208,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.246,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.205,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.165,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.204,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.59,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.315,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.269,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.208,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.332,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.201,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 20.012,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 19.564,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.227,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.608,
    "stderr": ""
   }
  },
  "thorpedf": {
   "arbol_ciclo": {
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
   "arbol_hondo": {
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
    "real": 0.003,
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
    "real": 0.003,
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
    "real": 0.031,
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
    "real": 0.003,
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
    "real": 0.026,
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
    "real": 0.003,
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
    "real": 0.009,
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
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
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
    "real": 0.009,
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
    "real": 0.003,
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
    "real": 0.003,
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
    "real": 0.079,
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
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.071,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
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
   "punto_guion": {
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
   "smask_recursiva": {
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
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior medir/adaptadores/thorpedf/src/thp_trazador_2d.c:2268:27"
    }
   },
   "ps4_vacia": {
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
   "ps4_negada": {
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
   "fase_guion": {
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
   "guion_lejano": {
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
   "longitud_cadena": {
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
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.052,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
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
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_ciclo": {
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
   "seac_ciclo": {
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
   "cff_sin_operandos": {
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
   "mascara_negativa": {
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
   "jpx_caja_corta": {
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
   "glifo_uni": {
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
   "indexed_ciclo": {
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
   "cadena_repetida": {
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
   "ccitt_tramos_cero": {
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
   "cff_indice_desordenado": {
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
   "malla_fila_enorme": {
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
   "ps4_cuadrados": {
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
   "jpx_componentes": {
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
   "funciones_lista": {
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
   "espacio_propio": {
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
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.001,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ps4_ramas": {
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
   "predictor_colores": {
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
   "guion_nulo": {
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
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior medir/adaptadores/thorpedf/src/thp_trazador_2d.c:950:34"
    }
   },
   "xref_salto": {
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
   "arbol_ciclo_ancho": {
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
   "capas_ciclo": {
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
   "trailer_miles": {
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
   "ancho_negativo": {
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
   "indexed_hival": {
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
   "form_doble": {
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
   "patron_propio": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.021,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==85859==ABORTING"
    }
   },
   "glifo_compuesto": {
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
   "inflado_doble": {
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
   "recursos_cadena": {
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
   "bbox_referencias": {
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
   "dominio_ancho": {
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
   }
  },
  "cobolpdf": {
   "arbol_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "arbol_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.02,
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
    "real": 0.007,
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
    "real": 0.007,
    "stderr": "aviso: medidas de imagen no admitidas"
   },
   "bomba_flate": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.96,
    "stderr": "aviso: demasiados datos descomprimidos"
   },
   "flate_roto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "aviso: datos Flate danados"
   },
   "ps4_pila": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.084,
    "stderr": "aviso: demasiados q anidados"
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
    "stderr": ""
   },
   "xobject_recursivo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "aviso: formularios demasiado anidados"
   },
   "indice_signo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.032,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.061,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.045,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": "aviso: medidas de imagen no admitidas"
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "jpx_componente_vacio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": "aviso: JPEG 2000 demasiado grande"
   },
   "guion_q": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": "aviso: demasiados q anidados"
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "xref_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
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
    "real": 0.23,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.014,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.201,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.623,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.323,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.223,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.639,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.523,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.345,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.661,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": "aviso: segmentos comunes JBIG2 no admitidos"
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.025,
    "stderr": "aviso: medidas de imagen no admitidas"
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "aviso: JPEG 2000 sin datos de imagen"
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.462,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.019,
    "stderr": "aviso: faltan filas en una imagen de fax"
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.331,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": "aviso: medidas JPEG 2000 no admitidas"
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.037,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": "aviso: se esperaba un entero en la estructura"
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.669,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.005,
    "stderr": "termination (signal)"
   },
   "ancho_negativo": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.022,
    "stderr": "attempt to reference invalid memory address (signal)"
   },
   "indexed_hival": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.028,
    "stderr": "attempt to reference invalid memory address (signal)"
   },
   "form_doble": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.006,
    "stderr": "termination (signal)"
   },
   "patron_propio": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.045,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.006,
    "stderr": "termination (signal)"
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.743,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.632,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.033,
    "stderr": ""
   }
  },
  "colibri": {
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
    "real": 0.067,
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
    "real": 0.004,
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
    "real": 8.067,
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
    "real": 0.006,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.055,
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
    "real": 0.003,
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
    "real": 0.002,
    "stderr": ""
   },
   "cmap_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.029,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "ccitt_gigante": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "jpeg_sin_huffman": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_componente_vacio": {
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
    "real": 0.043,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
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
    "real": 0.453,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.308,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.169,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.2,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.634,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.222,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.053,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.273,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.018,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.336,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.016,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.751,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.739,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.012,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   }
  },
  "fiuuboom": {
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
    "real": 0.057,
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
    "real": 0.351,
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
    "real": 0.003,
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
    "real": 0.003,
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
    "real": 0.02,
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
    "real": 0.009,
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
    "real": 0.002,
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
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jpx_componente_vacio": {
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
    "real": 0.003,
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
    "real": 0.003,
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
    "real": 1.142,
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
    "real": 0.004,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.422,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.225,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "punto_guion": {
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
   "smask_recursiva": {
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
   "union_enorme": {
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
   "ps4_vacia": {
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
   "ps4_negada": {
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
   "fase_guion": {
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
   "guion_lejano": {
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
   "longitud_cadena": {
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
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.656,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.191,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.169,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 6.972,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "jbig2_ciclo": {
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
   "seac_ciclo": {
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
   "cff_sin_operandos": {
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
   "mascara_negativa": {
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
   "jpx_caja_corta": {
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
   "glifo_uni": {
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
   "indexed_ciclo": {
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
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.364,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.003,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==23763==ABORTING"
    }
   },
   "cff_indice_desordenado": {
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
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior bin/fiuuboom.c:26138:58"
    }
   },
   "ps4_cuadrados": {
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
   "jpx_componentes": {
    "estado": "cierre",
    "senal": "SIGABRT",
    "sanitizer": false,
    "real": 0.014,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior bin/fiuuboom.c:26839:5"
    }
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==23796==ABORTING"
    }
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 35.012,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==23800==ABORTING"
    }
   },
   "objstm_propio": {
    "estado": "cierre",
    "senal": "SIGSEGV",
    "sanitizer": false,
    "real": 0.021,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==23804==ABORTING"
    }
   },
   "ps4_ramas": {
    "estado": "cierre",
    "senal": "SIGBUS",
    "sanitizer": false,
    "real": 0.015,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==23808==ABORTING"
    }
   },
   "predictor_colores": {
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
   "guion_nulo": {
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
   "guion_absurdo": {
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
   "xref_salto": {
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
   "arbol_ciclo_ancho": {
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
   "capas_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 35.309,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "trailer_miles": {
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
   "ancho_negativo": {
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
   "indexed_hival": {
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
   "form_doble": {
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
   "patron_propio": {
    "estado": "cierre",
    "senal": "SIGBUS",
    "sanitizer": false,
    "real": 0.023,
    "stderr": "",
    "asan": {
     "estado": "cierre",
     "senal": "SIGABRT",
     "sanitizer": true,
     "stderr": "==85875==ABORTING"
    }
   },
   "glifo_compuesto": {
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
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 2.254,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.671,
    "stderr": "",
    "asan": {
     "estado": "aguanta",
     "senal": null,
     "sanitizer": false,
     "stderr": ""
    }
   },
   "bbox_referencias": {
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
   "dominio_ancho": {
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
   }
  },
  "h1st0ry": {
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
    "real": 0.028,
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
    "real": 0.004,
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
    "real": 1.097,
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
    "real": 0.006,
    "stderr": ""
   },
   "clip_hondo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.042,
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
    "real": 0.004,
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
    "real": 0.019,
    "stderr": ""
   },
   "funcion_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.011,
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
    "real": 0.01,
    "stderr": ""
   },
   "jpx_componente_vacio": {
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
    "real": 0.01,
    "stderr": ""
   },
   "longitud_propia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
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
    "real": 0.344,
    "stderr": ""
   },
   "nombre_hex": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "motas_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.803,
    "stderr": ""
   },
   "fuente_directa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.164,
    "stderr": ""
   },
   "punto_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "smask_recursiva": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "union_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "ps4_vacia": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.026,
    "stderr": ""
   },
   "ps4_negada": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.024,
    "stderr": ""
   },
   "fase_guion": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "guion_lejano": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "longitud_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "contenido_inflado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.158,
    "stderr": ""
   },
   "puntos_grosor": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 1.832,
    "stderr": ""
   },
   "diccionario_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.045,
    "stderr": ""
   },
   "fuentes_alias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.153,
    "stderr": ""
   },
   "jbig2_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "seac_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "cff_sin_operandos": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "mascara_negativa": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "jpx_caja_corta": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "glifo_uni": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "indexed_ciclo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "cadena_repetida": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "ccitt_tramos_cero": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.007,
    "stderr": ""
   },
   "cff_indice_desordenado": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "malla_fila_enorme": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.006,
    "stderr": ""
   },
   "ps4_cuadrados": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.01,
    "stderr": ""
   },
   "jpx_componentes": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "funciones_lista": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "espacio_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "objstm_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.002,
    "stderr": ""
   },
   "ps4_ramas": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.12,
    "stderr": ""
   },
   "predictor_colores": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "guion_nulo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
   },
   "guion_absurdo": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 25.416,
    "stderr": ""
   },
   "xref_salto": {
    "estado": "memoria",
    "senal": null,
    "sanitizer": false,
    "real": 3.262,
    "stderr": ""
   },
   "arbol_ciclo_ancho": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.01,
    "stderr": ""
   },
   "capas_ciclo": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.006,
    "stderr": ""
   },
   "trailer_miles": {
    "estado": "cuelgue",
    "senal": null,
    "sanitizer": false,
    "real": 45.011,
    "stderr": ""
   },
   "ancho_negativo": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.015,
    "stderr": ""
   },
   "indexed_hival": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.013,
    "stderr": ""
   },
   "form_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.009,
    "stderr": ""
   },
   "patron_propio": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.017,
    "stderr": ""
   },
   "glifo_compuesto": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.005,
    "stderr": ""
   },
   "inflado_doble": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.111,
    "stderr": ""
   },
   "recursos_cadena": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.107,
    "stderr": ""
   },
   "bbox_referencias": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.008,
    "stderr": ""
   },
   "dominio_ancho": {
    "estado": "aguanta",
    "senal": null,
    "sanitizer": false,
    "real": 0.004,
    "stderr": ""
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
     "aguanta": 149,
     "cierre": 0,
     "cuelgue": 1,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": [
     {
      "fichero": "fuzz_imagen_0033.pdf",
      "estado": "cuelgue",
      "senal": null,
      "sanitizer": false,
      "detalle": ""
     }
    ]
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
     "aguanta": 149,
     "cierre": 0,
     "cuelgue": 1,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": [
     {
      "fichero": "fuzz_fuente_0130.pdf",
      "estado": "cuelgue",
      "senal": null,
      "sanitizer": false,
      "detalle": ""
     }
    ]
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
     "aguanta": 150,
     "cierre": 0,
     "cuelgue": 0,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": []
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
  },
  "zigzagpdf": {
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
  "legio": {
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
  "solstice": {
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
  "corchete": {
   "normal": {
    "n": 150,
    "cuenta": {
     "aguanta": 148,
     "cierre": 0,
     "cuelgue": 2,
     "memoria": 0,
     "sanitizer": 0
    },
    "peores": [
     {
      "fichero": "fuzz_funcion_0065.pdf",
      "estado": "cuelgue",
      "senal": null,
      "sanitizer": false,
      "detalle": ""
     },
     {
      "fichero": "fuzz_funcion_0083.pdf",
      "estado": "cuelgue",
      "senal": null,
      "sanitizer": false,
      "detalle": ""
     }
    ]
   }
  },
  "thorpedf": {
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
  "cobolpdf": {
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
  "colibri": {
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
  "fiuuboom": {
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
  "h1st0ry": {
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
  }
 },
 "notas": {
  "pdfium": "Se cuelga en fase_guion (líneas de guiones con una fase de 36 cifras). Se cuelga además en capas_ciclo. Se cuelga además en patron_propio. Se queda además sin memoria en form_doble.",
  "asscii": "Arnés: aguanta los 74 casos. Asignador con tope de 512 MiB. Catalogado en la revisión: pages.c escribe estructuras internas de MuPDF (fwd_page_map, map_page_count) para recorrer árboles de más de 8192 páginas, correcto con la 1.28.7 pero peligroso con otra versión.",
  "pdfjs": "Se cuelga en clip_hondo (200.000 recortes anidados), en guion_q (40.000 q sin Q y un patrón de guiones de 100.000 números), en contenidos_miles (un /Contents de 300.000 streams) y en diccionario_ancho (400.000 nombres en los recursos de la página). Con la bomba de descompresión va justo: la aguanta por unos segundos. El fuzzing, 149/150: un cuelgue. Se cuelga además en capas_ciclo.",
  "pdfkit": "Se cuelga en fase_guion (líneas de guiones con una fase de 36 cifras) y se cae en longitud_cadena (60.000 streams cuyo /Length apunta al siguiente).",
  "poppler": "Arnés: se queda sin memoria con 40.000 q sin Q y un patrón de guiones de 100.000 números (guion_q): copia el estado gráfico entero, guiones incluidos, en cada q, sin tope de anidamiento. Se cuelga además en guion_absurdo, capas_ciclo y trailer_miles.",
  "ghostscript": "Se cuelga en fuente_directa (una fuente directa con un /W de un cuarto de millón de entradas y un millón de `Tf`): vuelve a leer la fuente en cada `Tf`. Se cuelga además en guion_absurdo.",
  "xpdf": "Se cae (SIGSEGV) con un árbol de páginas de 50.000 niveles (arbol_hondo): lo recorre con recursión y desborda la pila. Hasta el 23-12-2026 nuestro adaptador lo contaba como un error limpio. Se queda sin memoria en guion_q (40.000 q sin Q y un patrón de guiones de 100.000 números): copia el estado gráfico entero, guiones incluidos, en cada q, sin tope de anidamiento. Se cuelga además en capas_ciclo y trailer_miles.",
  "laminapdf": "Arnés: se cuelga con la bomba de descompresión (bomba_flate), porque guarda el flujo entero en vez de leerlo poco a poco; se cae (SIGSEGV; ASan: stack-overflow en cmap.cpp:24) con un CMap de millones de llaves `{`, porque el lexer recursiona una vez por llave (caso dirigido cmap_enorme); bajo UBSan, un /Index de xref con la suma desbordada da UB en document.cpp:521 (indice_signo). Catalogados en la revisión: recursión infinita en objectAt (solo desde las firmas), Brotli sin tope de expansión, y en macOS vuelve a mapear el fichero con mmap(MAP_FIXED) sin comprobar el resultado; hay carreras de hilos en lp_view (la arena no lo usa). Solo debe abrir los PDFs de la arena. Además, se cae en longitud_cadena. Bajo UBSan, union_enorme destapa una conversión indefinida de un grosor descomunal a entero (raster.cpp:915). Y bajo UBSan, malla_fila_enorme convierte a entero un /VerticesPerRow que no cabe (interpreter.cpp:991), callado en la versión normal. Se cuelga además en trailer_miles.",
  "kret-pdf-engine": "En caja negra falla en tres casos: se cuelga en contenidos_miles (cada stream de /Contents le cuesta en proporción al tamaño de la página) y en diccionario_ancho (compara cada clave nueva con todas las anteriores), y se cae en longitud_cadena (sigue la cadena de /Length con recursión y desborda la pila). Los sanitizers destapan dos más, callados en la versión normal: en indice_signo, un /Index cuya suma desborda y lleva a escribir fuera de la tabla de referencias (bp_pdf.c:1829), y en union_enorme, una conversión indefinida de un grosor descomunal a entero (bp_rast.c:3610). El fuzzing, 150/150. Se cierra además en objstm_propio (un object stream que guarda dentro el número de sus objetos). Se queda además sin memoria en guion_absurdo.",
  "boquitapdf": "La v3.2.1 (PR n.º 69) aguanta 70 de los 74 casos y el fuzzing (150/150), también con ASan y UBSan. Corrige los cinco en los que caía la v3.2.0: cff_indice_desordenado, malla_fila_enorme, ps4_cuadrados, ccitt_tramos_cero y guion_lejano. Leídos en el código, sin caso: glifos compuestos y subrutinas de fuente sin tope de trabajo, y llaves anidadas en funciones tipo 4 sin tope de profundidad. Se cuelga además en capas_ciclo y trailer_miles. Se queda además sin memoria en guion_nulo. Se cuelga además en glifo_compuesto.",
  "kriptapdf": "«The Fellowship of the Ring» aguanta 73 de los 74 casos y el fuzzing, 150/150, también con ASan y UBSan. Corrige los fallos de la v1.0.0: nombre_hex, longitud_cadena y los de memoria que se le habían anotado. Se cuelga en diccionario_ancho (400.000 nombres en los recursos de la página): compara cada clave nueva con todas las anteriores (parse_dict_and_stream, bp_pdf.c), como kret, de donde viene ese código.",
  "quijote": "Se queda sin memoria o se cuelga en guion_lejano (líneas de guiones que se salen de la página y acaban a 10⁹ pt). Los otros 71 casos los aguanta. Bajo UBSan, el fuzzing (148/150) destapa comportamiento indefinido al leer números: xref_tabla convierte -1 a unsigned long long (fichero.c:687) y leer_objeto, 1e12 a int (objetos.c:280). Y bajo UBSan, malla_fila_enorme convierte a entero un /VerticesPerRow que no cabe (sombra.c:68), callado en la versión normal. Se queda además sin memoria en guion_absurdo.",
  "churro": "La v2 arregla los dos cuelgues de antes (arbol_ciclo y longitud_propia). Se cuelga en fase_guion, el caso dirigido a ella: su núcleo nativo reduce una fase de 36 cifras restando en coma flotante, y el resto que queda es enorme (Bloste.masa). El fuzzing, 149/150. En la revisión, sin caso propio: si un proceso ayudante muere pintando, el principal lo espera para siempre, y un Form que se llama dos veces a sí mismo crece sin tope. Al cortarla deja en el directorio temporal ficheros de 16 MB. Se cuelga además en seac_ciclo (un glifo compuesto de sí mismo). Se cuelga además en capas_ciclo. Se cuelga además en form_doble, patron_propio y glifo_compuesto.",
  "anacleto": "La 0.3.0 se cae en punto_guion, el caso dirigido a ella: trazar_guion_micro (dispositivo.c:2723) libera la máscara de los puntos sin olvidar el puntero, y el punto siguiente la usa (uso tras liberar bajo ASan; SIGABRT en la versión normal). Bajo UBSan, union_enorme destapa una conversión indefinida de un grosor descomunal a entero (raster.c:2045). Aguanta los otros 70 casos y el fuzzing (150/150), también con ASan. Se cuelga además en trailer_miles. Con ASan cae además en dominio_ancho, callado en la versión normal.",
  "pdfinitivo": "La v0.1.5 aguanta 67 de los 74 casos y el fuzzing (150/150). Se queda sin memoria en motas_colores, el caso dirigido a ella: junta en lotes los trazos de longitud cero seguidos y reserva unos 64 KB por cada cambio de color. Se cae en longitud_cadena (desborda la pila) y se cuelga en diccionario_ancho (400.000 nombres en los recursos de la página). Anotado en la revisión, sin caso: juntar_guiones de coste cuadrático, mosaicos anidados hasta 192 niveles y un JPEG con muchos marcadores SOS, que decodifica entero en cada uno. Se cuelga además en objstm_propio (un object stream que guarda dentro el número de sus objetos). Se cuelga además en trailer_miles. Se cuelga además en form_doble. Se queda además sin memoria en patron_propio.",
  "darkline": "Se cuelga en fuente_directa (una fuente directa con un /W de un cuarto de millón de entradas y un millón de `Tf`): vuelve a leer la fuente en cada `Tf`. Se cuelga además en fuentes_alias (lo mismo que fuente_directa, después de usar otros 200 nombres de fuente).",
  "onlyoffice": "Arnés: se cierra con SIGSEGV ante un árbol de páginas de 50.000 niveles (arbol_hondo), se cuelga con 200.000 recortes anidados sin cerrar (clip_hondo) y se queda sin memoria con 40.000 q sin Q y un patrón de guiones de 100.000 números (guion_q): copia el estado gráfico entero, guiones incluidos, en cada q. Además, se cuelga en guion_lejano. Se cierra además en objstm_propio (un object stream que guarda dentro el número de sus objetos). Se cuelga además en guion_absurdo, capas_ciclo y trailer_miles. Se cierra además en patron_propio.",
  "galgo": "Arnés: aguanta 73 de los 74 casos. Con PDFs hostiles solo provoca pánicos, abortos y crecimiento de memoria sin tope (zonas de Deflate, Trozos; desbordamiento del predictor en documento.rs:628), no corrupción. Se cuelga además en arbol_ciclo_ancho.",
  "centollo": "La v1.4.0 aguanta 72 de los 74 casos y el fuzzing (150/150), y ya no se cuelga en fuentes_alias. Cae en los dos nacidos de su revisión: indexed_ciclo la tira (al mirar la base de un espacio /Indexed que se cita a sí mismo desborda la pila; src/native/draw/colors.rs) y cadena_repetida le come la memoria (copia entera la cadena en cada referencia; crates/syntax/src/direct.rs). Anotado en la revisión, sin caso: un subrayado ondulado sin /AP con decenas de miles de tramos escribe toda su apariencia antes de dibujarla (markup.rs), aunque con ese también se atragantan MuPDF y Ghostscript.",
  "tinta": "La v0.4.0 arregla guion_q y clip_hondo. Se cae (SIGABRT, desborde de pila) en smask_recursiva, el caso dirigido a ella: busca los recursos del grupo de una SMask en los de la página, y si los dos llaman igual a su ExtGState vuelve a entrar sin fin. Se queda sin memoria en guion_lejano (parte en guiones la línea entera, también lo que cae fuera de la página) y se cuelga en motas_colores y puntos_grosor, con un millón de puntos cada uno. Se queda además sin memoria en guion_absurdo.",
  "teseo": "El motor 3e96b46 (PR n.º 70) aguanta los 74 casos y el fuzzing (150/150), y ya no se cuelga en diccionario_ancho. Leído en el código, sin caso: el tope de trabajo de JBIG2 es por imagen y no por página, así que muchas imágenes enormes seguidas suman.",
  "gopdf": "Con malla_fila_enorme (2^40 vértices por fila y 70 bytes de datos) pasa de 24 GB en unos segundos: reserva la fila sin mirar cuántos datos hay. Los otros 70 casos y el fuzzing (150/150), los aguanta. Se cuelga además en capas_ciclo y trailer_miles. Se cuelga además en form_doble.",
  "reader-core": "Se cuelga en fuente_directa (una fuente directa con un /W de un cuarto de millón de entradas y un millón de `Tf`): vuelve a leer la fuente en cada `Tf`. Además, se queda sin memoria en guion_lejano. Se cuelga además en fuentes_alias (lo mismo que fuente_directa, después de usar otros 200 nombres de fuente). Se queda además sin memoria en guion_absurdo. Se cierra además en predictor_colores. Se cuelga además en form_doble. Se cierra además en patron_propio.",
  "cotapdf": "Arnés: se cuelga con un /Contents de 300.000 streams pequeños (contenidos_miles), el caso dirigido a él: descomprime los streams de /Contents con un hilo del sistema por stream, sin tope (render/content.rs: page_contents). Catalogados en la revisión, solo DoS: CCITT sin tope de filas, presupuesto de Inflate que se comprueba tarde, funciones de costura exponenciales, predictor PNG de 2 GB, JBIG2 a un byte por píxel y un pánico por desbordamiento en las object streams. Se cuelga además en fuente_directa (una fuente directa con un /W de un cuarto de millón de entradas y un millón de `Tf`). Se cuelga además en diccionario_ancho (400.000 nombres en los recursos de la página). Se cuelga además en fuentes_alias (lo mismo que fuente_directa, después de usar otros 200 nombres de fuente). Se cuelga además en capas_ciclo y trailer_miles. Se cuelga además en glifo_compuesto.",
  "parrocha": "La v0.1.13 (PR n.º 75) aguanta 68 de los 74 casos y el fuzzing (150/150, también con ASan y UBSan), y corrige tres en los que caía la v0.1.12: jpx_componente_vacio, funciones_lista y union_enorme. Cae en los cuatro nacidos de su revisión: escribe fuera de su memoria si el primer stream de /Contents se infla más de 64 veces (inflado_doble), aborta con /Resources tras 50 referencias (recursos_cadena) y, con ASan, lee memoria ya liberada (bbox_referencias) y fuera de la pila (dominio_ancho). Se cuelga en trailer_miles y en glifo_compuesto.",
  "zigzagpdf": "La v0.1.5 (PR n.º 71) aguanta 71 de los 74 casos y el fuzzing (150/150). Cae en los nacidos de su revisión: una imagen de un píxel de ancho cuyo predictor TIFF dice tener 32 colores la tira (resta fuera de la fila; image.zig:331). Leído en el código, sin caso: si el diccionario /Encrypt viene dentro de un object stream, guarda nombres de una memoria que luego libera (crypt.zig:85). Queda, solo por coste: en un grupo knockout, los elementos con transparencia se dibujan dos veces, y anidados, el trabajo se dobla en cada nivel. Se cuelga además en trailer_miles. Se cuelga además en patron_propio.",
  "legio": "Aguanta 71 de los 74 casos, también con ASan y UBSan, y el fuzzing, 150/150 en los dos. Se cuelga en los dos dirigidos a él: ps4_negada (al simplificar una función tipo 4 mete el cambio de signo en cada sumando sin recordar los ya hechos: coste exponencial, funcion.c) y puntos_grosor (solo guarda la forma del punto del último grosor y la rehace en cada cambio, puntos.c). Su plazo interno de 280 s solo cubre a MuPDF, su reserva. En la revisión, sin caso propio: con unos 20.000 flujos pequeños en /Contents se deja parte del contenido sin avisar. Se cuelga además en capas_ciclo.",
  "solstice": "La v0.2.3 (PR n.º 72) aguanta 71 de los 74 casos y el fuzzing (150/150), y corrige los tres en los que caía la v0.2.1: jbig2_ciclo, seac_ciclo y mascara_negativa. Comprobado fuera del corpus: un JPEG enorme de dos componentes termina en un pánico de Rust, que cuenta como error limpio. Leído en el código, sin caso: al descomprimir en paralelo, el tope de memoria es por trozo y no por página (flate.rs:2984). Se cuelga además en form_doble, patron_propio y glifo_compuesto.",
  "corchete": "El 0.14 aguanta 68 de los 74 casos y 148 de las 150 mutaciones: no se cae nunca, pero se queda pensando más de 45 s en motas_colores, fuente_directa, ps4_negada, puntos_grosor y fuentes_alias. Es un intérprete de un solo hilo, así que lo que cuesta mucho no lo termina. Se cuelga además en ps4_ramas (64 `if` anidados).",
  "thorpedf": "Aguanta el fuzzing (150/150) y 71 de los 74 casos: en union_enorme, bajo UBSan, convierte a entero una coordenada que no cabe (thp_trazador_2d.c:2268), callado en la versión normal. Aparte, en el corpus de PDFs reales se cae en 36 de las 816 páginas. Anotado en la revisión: ASCII85 con la abreviatura z y los Forms anidados. Bajo UBSan cae además en guion_absurdo, callado en la versión normal. Se cierra además en patron_propio.",
  "cobolpdf": "La v0.4.0 (PR n.º 74) aguanta 68 de los 74 casos y el fuzzing (150/150). Se cuelga en trailer_miles (300.000 `trailer(` sin cerrar) y cae en los cinco nacidos de su revisión: escribe antes de su tabla de anchos (ancho_negativo) y lee fuera de la paleta (indexed_hival), desborda la pila con un mosaico que se rellena consigo mismo (patron_propio), y se cuelga con un Form que se llama dos veces (form_doble) y con un glifo compuesto de sí mismo (glifo_compuesto), porque solo corta por profundidad.",
  "colibri": "La v1.2.2 aguanta los 74 casos y el fuzzing (150/150). En union_enorme, el caso dirigido a ella, la 1.2.1 partía el arco en infinitos segmentos y reservaba unos 10 GB; la 1.2.2 limita el grosor y acaba en milisegundos. También pone tope a los glifos compuestos y a las cadenas de object streams, anotados en la revisión anterior. Su adaptador sigue abandonando por su cuenta a los 42 s o a los 16 GB, por debajo de los límites de la arena, pero ningún caso ha dependido de eso.",
  "fiuuboom": "Aguanta el fuzzing (150/150, también con ASan y UBSan) y 66 de los 74 casos (70 sin ASan). Cae en los cinco nacidos de su revisión: jpx_componentes (apunta /Decode en un array con sitio para 32 componentes; imagen.rpgle), funciones_lista (comprueba cuántas salidas da una función después de escribirlas; color.rpgle), espacio_propio y objstm_propio (recursión sin fin; color.rpgle y xref.rpgle) y ps4_ramas, que es un PDF válido (cada `if` guarda en la pila del hilo una tanda entera de píxeles; ps.rpgle). Con ASan, además, escribe fuera del búfer en ccitt_tramos_cero (codecs.rpgle) y suma a un puntero nulo en malla_fila_enorme. Se cierra además en patron_propio.",
  "h1st0ry": "La v0.1.1 (PR n.º 73) aguanta 69 de los 74 casos y el fuzzing (150/150). Cae en los nacidos de su revisión: agota la memoria con una xref que salta a un número de objeto altísimo (reserva hasta el más alto; doc.rs) y con una línea de guiones de 2·10^16 puntos (stroke.rs), y se cuelga con un árbol de páginas en ciclo si la xref dice tener miles de millones de objetos, con una capa cuya expresión se contiene a sí misma (interp.rs) y con 300.000 `trailer(` sin cerrar (doc.rs)."
 }
};
