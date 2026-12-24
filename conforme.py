#!/usr/bin/env python3
"""Genera el corpus de CONFORMIDAD de la arena: PDFs pequeños y VÁLIDOS, cada uno ejercita UNA feature
del ISO 32000 (un filtro, un espacio de color, un sombreado, una imagen en línea...). Al contrario que
los monstruos (que exprimen a lo bestia un puñado de features) y que el corpus hostil (PDFs malformados),
aquí se mide la AMPLITUD: cuántas features del estándar dibuja de verdad cada motor.

La respuesta correcta se sabe POR CONSTRUCCIÓN, sin usar ningún motor como oráculo: cada prueba está
hecha para que la página salga de un color liso conocido. Si el motor soporta la feature, sale ese
color; si no, sale blanca/negra/mal o da error. El arnés (medir/conformidad.py) compara el color medio
del centro con el objetivo.

Tres bloques:
  - el primero (20-12-2026, 33 pruebas): filtros, espacios de color, sombreados y mallas, transparencia
    básica, las cinco clases de fuente embebida, una capa OCG y la estructura (imagen en línea, Form,
    teselado);
  - el segundo (21-12-2026, 19 pruebas más), tras un motor (GoodhartPDF) que cubría justo lo que medía el
    primero y poco más: fuente estándar sin incrustar (Helvetica-Bold, con sus métricas), CCITT G3 1-D,
    JPEG progresivo, /SMask y /Mask de clave de color en imágenes, grupos knockout y no aislados, /BC y /TR
    de las máscaras suaves, OCMD, texto en modo de recorte, /Background de un sombreado como patrón, unión
    en inglete, /CropBox, cifrado estándar RC4 de 128 bits y AES-128, operadores desconocidos en BX/EX, un
    CMap embebido y la escritura vertical (Identity-V). Cada una está hecha para que los fallos típicos
    (ignorar la feature, hacerla a medias) caigan lejos del objetivo, casi siempre a más de 50.
  - el tercero (21-12-2026, 4 pruebas más), por fallos vistos en PDFs reales: JPEG en color (YCbCr 4:2:0, con
    AC y reinicios) y CMYK de Adobe (YCCK), invertido con /Decode y sin invertir; una anotación /Ink con su
    apariencia (/AP) y otra oculta; y texto rellenado con un patrón.

  - el cuarto (23-12-2026, 7 pruebas más): JBIG2, con los 111 flujos de las pruebas de SerenityOS (carpeta
    jbig2/, licencia BSD). Todos codifican el mismo dibujo, cada uno con otra parte de la norma. No salen de un
    color liso: cada prueba es una rejilla con todas las variantes de su grupo, y el arnés compara cada casilla
    con el dibujo (jbig2_rejilla). La semilla cambia el orden y el giro de cada casilla.

Trae sus propios codificadores (LZW, RunLength, CCITT G3 y G4, JPEG baseline genérico y progresivo), constructores de
fuentes (TrueType, CFF, Type1) y el cifrado estándar del PDF (RC4 y AES-128 en Python puro, con hashlib para
el MD5).

  python3 conforme.py {todos|<prueba>...} [--out DIR]

Sin dependencias: solo la librería estándar.
"""
import argparse
import base64
import functools
import json
import math
import os
import random
import struct
import sys
import zlib

HEADER = b"%PDF-1.7\n%\xe2\xe3\xcf\xd3\n"
W = H = 200  # lado de la página, en puntos

# Con semilla (aplicar_semilla), los colores y parámetros de cada prueba salen de su azar; sin ella, los de
# siempre, y el corpus sale byte a byte igual. _lit deja el literal escrito a mano si no hay semilla.
_SEMILLA = None


def _lit(nombre, literal):
    """Operandos de color de la constante `nombre`: sin semilla, el `literal` de siempre."""
    return literal if _SEMILLA is None else _rgb(globals()[nombre])

# ------------------------------------------------------------------------------------------------- JBIG2

JBIG2 = os.path.join(os.path.dirname(os.path.abspath(__file__)), "jbig2")
JBIG2_ANCHO, JBIG2_ALTO = 399, 400      # píxeles del dibujo que codifican todas
JBIG2_MARGEN = 0.05     # de la casilla, por cada lado: que una casilla que sale negra no manche a su vecina


def jbig2_grupo(v):
    """El grupo de la variante `v`: así, a quien le falte una parte de JBIG2 solo le cuesta la suya."""
    if v.startswith("symbol"):
        if "refine" in v or "refagg" in v:
            return "jbig2_simbolos_refinados"
        return "jbig2_huffman" if "huff" in v else "jbig2_simbolos"
    if "refine" in v:
        return "jbig2_refinamiento"
    if "halftone" in v:
        return "jbig2_semitonos"
    if v.endswith("-text"):
        return "jbig2_simbolos"
    return "jbig2_pagina" if v.startswith(("composite", "stripe")) else "jbig2_generica"


@functools.lru_cache(None)
def jbig2_rejilla(nombre, semilla):
    """(columnas, [(variante, orientación)]) de la prueba: las casillas, por filas desde arriba. La orientación
    va de 0 a 7: bit 0, espejo horizontal; bit 1, vertical; bit 2, traspuesta antes. Sin semilla, todas del
    derecho y por orden alfabético."""
    vs = sorted(f[:-4] for f in os.listdir(JBIG2) if f.endswith(".jb2") and not f.endswith(".globales.jb2"))
    vs = [v for v in vs if jbig2_grupo(v) == nombre]
    lado = math.ceil(math.sqrt(len(vs)))
    if semilla is None:
        return lado, [(v, 0) for v in vs]
    rnd = random.Random("conforme:%d:%s" % (semilla, nombre))
    rnd.shuffle(vs)
    return lado, [(v, rnd.randrange(8)) for v in vs]


def _stream(datos, dic=b""):
    return b"<< /Length %d %s >>\nstream\n%s\nendstream" % (len(datos), dic, datos)


def jbig2(nombre):
    lado, casillas = jbig2_rejilla(nombre, _SEMILLA)
    paso, objs, recursos, cont = W / lado, {}, [], []
    margen = paso * JBIG2_MARGEN
    dibujo = paso - 2 * margen
    n = 5
    for i, (v, o) in enumerate(casillas):
        with open(os.path.join(JBIG2, v + ".jb2"), "rb") as f:
            datos = f.read()
        parms = b""
        globales = os.path.join(JBIG2, v + ".globales.jb2")
        if os.path.exists(globales):
            with open(globales, "rb") as f:
                objs[n] = _stream(f.read())
            parms = b" /DecodeParms << /JBIG2Globals %d 0 R >>" % n
            n += 1
        objs[n] = _stream(datos, b"/Type /XObject /Subtype /Image /Width %d /Height %d /ColorSpace /DeviceGray "
                         b"/BitsPerComponent 1 /Filter /JBIG2Decode%s" % (JBIG2_ANCHO, JBIG2_ALTO, parms))
        recursos.append(b"/I%d %d 0 R" % (i, n))
        n += 1
        # del cuadrado unidad a la casilla: (x, y) o (y, x) si va traspuesta, y luego los espejos
        x0, y0 = i % lado * paso + margen, H - (i // lado + 1) * paso + margen
        sx, sy = (-dibujo if o & 1 else dibujo), (-dibujo if o & 2 else dibujo)
        abcd = (0, sy, sx, 0) if o & 4 else (sx, 0, 0, sy)
        m = abcd + (x0 + (dibujo if o & 1 else 0), y0 + (dibujo if o & 2 else 0))
        cont.append(b"q %s cm /I%d Do Q" % (b" ".join(b"%.4f" % x for x in m), i))
    return pagina(b"\n".join(cont), b"/XObject << %s >>" % b" ".join(recursos), objs)


# --------------------------------------------------------------------------------------------- utilidades

def construir(objetos, root=1, trailer=b""):
    """Un PDF VÁLIDO con tabla xref clásica a partir de {num: cuerpo} (lo que va entre 'obj' y 'endobj').
    `trailer` añade entradas al diccionario del trailer (p. ej. /Encrypt y /ID)."""
    out = bytearray(HEADER)
    offs = {}
    for num in sorted(objetos):
        offs[num] = len(out)
        out += b"%d 0 obj\n" % num + objetos[num] + b"\nendobj\n"
    xref_off = len(out)
    n = max(objetos) + 1
    out += b"xref\n0 %d\n0000000000 65535 f \n" % n
    for i in range(1, n):
        out += (b"%010d 00000 n \n" % offs[i]) if i in offs else b"0000000000 65535 f \n"
    out += b"trailer\n<< /Size %d /Root %d 0 R %s>>\nstartxref\n%d\n%%%%EOF\n" % (
        n, root, trailer + b" " if trailer else b"", xref_off)
    return bytes(out)


def pagina(contenido, recursos=b"", extra_obj=None, filtro=b""):
    """Catálogo + Pages + Page + Contents. `recursos` va dentro de /Resources; `extra_obj` añade objetos
    numerados a partir del 5; `filtro` se añade al diccionario del stream de contenido (p. ej. /Filter)."""
    o = {
        1: b"<< /Type /Catalog /Pages 2 0 R >>",
        2: b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 %d %d] /Resources << %s >> /Contents 4 0 R >>"
           % (W, H, recursos),
        4: b"<< /Length %d %s>>\nstream\n%s\nendstream" % (len(contenido), filtro, contenido),
    }
    if extra_obj:
        o.update(extra_obj)
    return construir(o, 1)


def relleno(r, g, b):
    """Contenido PDF que rellena la página entera con el color DeviceRGB (r,g,b), cada uno 0..255."""
    return b"%.5g %.5g %.5g rg 0 0 %d %d re f" % (r / 255, g / 255, b / 255, W, H)


# --- codificadores de filtros (solo librería estándar) --------------------------------------------

def rle_encode(data):
    """RunLengthDecode: 0..127 -> copia len+1 literales; 129..255 -> repite el byte siguiente 257-len veces;
    128 -> fin. Codifica como carreras cuando se puede."""
    out = bytearray()
    i, n = 0, len(data)
    while i < n:
        j = i
        while j < n and j - i < 127 and data[j] == data[i]:
            j += 1
        carrera = j - i
        if carrera >= 2:
            out.append(257 - carrera)   # 257-carrera (carrera 2..128 -> byte 255..129)
            out.append(data[i])
            i = j
        else:
            # un tramo de literales hasta la próxima carrera de >=3
            k = i
            lit = bytearray()
            while k < n and len(lit) < 128:
                m = k
                while m < n and m - k < 3 and (m == k or data[m] == data[k]):
                    m += 1
                if m - k >= 3:
                    break
                lit.append(data[k])
                k += 1
            out.append(len(lit) - 1)
            out += lit
            i = k
    out.append(128)
    return bytes(out)


def lzw_encode(data):
    """LZWDecode del PDF (variable, early change = 1). Para contenidos cortos los códigos caben en 9 bits."""
    out = bytearray()
    buf = cnt = 0

    def emit(code, width):
        nonlocal buf, cnt
        buf = (buf << width) | code
        cnt += width
        while cnt >= 8:
            cnt -= 8
            out.append((buf >> cnt) & 0xFF)
        buf &= (1 << cnt) - 1

    CLEAR, EOD = 256, 257
    tabla = {bytes([i]): i for i in range(256)}
    siguiente, width = 258, 9
    emit(CLEAR, width)
    w = b""
    for by in data:
        wc = w + bytes([by])
        if wc in tabla:
            w = wc
        else:
            emit(tabla[w], width)
            tabla[wc] = siguiente
            siguiente += 1
            if siguiente == 1 << width and width < 12:  # early change
                width += 1
            w = bytes([by])
            if siguiente == 4094:               # la tabla está llena: se empieza otra
                emit(CLEAR, width)
                tabla, siguiente, width = {bytes([i]): i for i in range(256)}, 258, 9
    if w:
        emit(tabla[w], width)
    emit(EOD, width)
    if cnt:
        out.append((buf << (8 - cnt)) & 0xFF)
    return bytes(out)


# Códigos de carrera de T.4 (tablas 2 y 3 de la Recomendación T.4): terminación 0..63 y relleno 64..640.
_T4_BLANCO = (
    "00110101 000111 0111 1000 1011 1100 1110 1111 10011 10100 00111 01000 001000 000011 110100 110101 "
    "101010 101011 0100111 0001100 0001000 0010111 0000011 0000100 0101000 0101011 0010011 0100100 0011000 "
    "00000010 00000011 00011010 00011011 00010010 00010011 00010100 00010101 00010110 00010111 00101000 "
    "00101001 00101010 00101011 00101100 00101101 00000100 00000101 00001010 00001011 01010010 01010011 "
    "01010100 01010101 00100100 00100101 01011000 01011001 01011010 01011011 01001010 01001011 00110010 "
    "00110011 00110100").split()
_T4_NEGRO = (
    "0000110111 010 11 10 011 0011 0010 00011 000101 000100 0000100 0000101 0000111 00000100 00000111 "
    "000011000 0000010111 0000011000 0000001000 00001100111 00001101000 00001101100 00000110111 00000101000 "
    "00000010111 00000011000 000011001010 000011001011 000011001100 000011001101 000001101000 000001101001 "
    "000001101010 000001101011 000011010010 000011010011 000011010100 000011010101 000011010110 "
    "000011010111 000001101100 000001101101 000011011010 000011011011 000001010100 000001010101 "
    "000001010110 000001010111 000001100100 000001100101 000001010010 000001010011 000000100100 "
    "000000110111 000000111000 000000100111 000000101000 000001011000 000001011001 000000101011 "
    "000000101100 000001011010 000001100110 000001100111").split()
_T4_RELLENO_BLANCO = dict(zip(range(64, 641, 64), (
    "11011 10010 010111 0110111 00110110 00110111 01100100 01100101 01101000 01100111").split()))
_T4_RELLENO_NEGRO = dict(zip(range(64, 641, 64), (
    "0000001111 000011001000 000011001001 000001011011 000000110011 000000110100 000000110101 "
    "0000001101100 0000001101101 0000001001010").split()))
_T6_VERTICAL = {0: "1", 1: "011", 2: "000011", 3: "0000011", -1: "010", -2: "000010", -3: "0000010"}


def _t4_carrera(n, negro):
    """Código T.4 de una carrera de `n` píxeles (relleno de 64 en 64 hasta 640 y terminación)."""
    term, rell = (_T4_NEGRO, _T4_RELLENO_NEGRO) if negro else (_T4_BLANCO, _T4_RELLENO_BLANCO)
    assert 0 <= n <= 640 + 63
    bits = ""
    if n >= 64:
        bits += rell[n // 64 * 64]
        n %= 64
    return bits + term[n]


def ccitt_g4(filas):
    """CCITTFaxDecode G4 (T.6, /K -1, /BlackIs1 false) de una imagen bilevel: `filas` es una lista de filas
    del mismo ancho, cada una una lista de 0 (blanco) y 1 (negro). Codificador completo de la Recomendación
    T.6: modo de paso, modo horizontal (carreras de T.4) y los siete modos verticales, con la línea de
    referencia imaginaria blanca al principio; termina con EOFB."""
    ancho = len(filas[0])
    assert ancho <= 640 + 63

    def cambios(fila):
        # posiciones de los elementos que cambian (el píxel de la izquierda del primero es blanco)
        return [i for i in range(ancho) if fila[i] != (fila[i - 1] if i else 0)]

    bits = []
    ref = [0] * ancho
    for fila in filas:
        cf, cr = cambios(fila), cambios(ref)
        a0, color = -1, 0

        def siguiente(lista, despues, col=None, linea=None):
            for p in lista:
                if p > despues and (col is None or linea[p] == col):
                    return p
            return ancho

        while a0 < ancho:
            a1 = siguiente(cf, a0)
            b1 = siguiente(cr, a0, 1 - color, ref)
            b2 = siguiente(cr, b1)
            if b2 < a1:                                   # modo de paso
                bits.append("0001")
                a0 = b2
            elif abs(a1 - b1) <= 3:                       # modo vertical
                bits.append(_T6_VERTICAL[a1 - b1])
                a0, color = a1, 1 - color
            else:                                         # modo horizontal
                a2 = siguiente(cf, a1)
                bits.append("001" + _t4_carrera(a1 - max(a0, 0), color) + _t4_carrera(a2 - a1, 1 - color))
                a0 = a2
        ref = fila
    s = "".join(bits) + "000000000001" * 2
    s += "0" * ((8 - len(s) % 8) % 8)
    return bytes(int(s[i:i + 8], 2) for i in range(0, len(s), 8))


@functools.lru_cache(maxsize=None)
def dibujo_g4(lado=512, semilla="g4"):
    """Dibujo bilevel para la prueba G4, de unos 30 % de negro repartidos por toda la imagen, que obliga a
    usar todos los modos de T.6: bandas de rayas diagonales (modos verticales), carreras al azar (modo
    horizontal con códigos de terminación) y carreras largas (códigos de relleno). Determinista; la prueba
    G3 usa otra `semilla` (otro dibujo, otro objetivo)."""
    import random
    rnd = random.Random(semilla)
    filas = []
    for y in range(lado):
        banda = (y // 16) % 3
        if banda == 0:
            fila = [1 if (x + 3 * y) % 10 < 3 else 0 for x in range(lado)]
        else:
            fila, negro = [], False
            while len(fila) < lado:
                if banda == 1:
                    n = rnd.randint(1, 12) if negro else rnd.randint(1, 28)
                else:
                    n = rnd.randint(60, 200) if negro else rnd.randint(150, 460)
                fila += [int(negro)] * n
                negro = not negro
            fila = fila[:lado]
        filas.append(fila)
    return filas


# tabla de cuantización de luminancia estándar (Anexo K.1), en orden natural
_JPEG_QL = [
    16, 11, 10, 16, 24, 40, 51, 61, 12, 12, 14, 19, 26, 58, 60, 55,
    14, 13, 16, 24, 40, 57, 69, 56, 14, 17, 22, 29, 51, 87, 80, 62,
    18, 22, 37, 56, 68, 109, 103, 77, 24, 35, 55, 64, 81, 104, 113, 92,
    49, 64, 78, 87, 103, 121, 120, 101, 72, 92, 95, 98, 112, 100, 103, 99,
]
_JPEG_ZIGZAG = [
    0, 1, 8, 16, 9, 2, 3, 10, 17, 24, 32, 25, 18, 11, 4, 5,
    12, 19, 26, 33, 40, 48, 41, 34, 27, 20, 13, 6, 7, 14, 21, 28,
    35, 42, 49, 56, 57, 50, 43, 36, 29, 22, 15, 23, 30, 37, 44, 51,
    58, 59, 52, 45, 38, 31, 39, 46, 53, 60, 61, 54, 47, 55, 62, 63,
]


def jpeg_gris(valor):
    """JPEG baseline (DCTDecode) de un bloque 8x8 gris liso `valor` (0..255). Un solo MCU, un solo componente;
    todos los AC son cero. Tablas de Huffman mínimas de un símbolo (las genera y las usa esta función).
    El valor se recupera EXACTO: qdc = round((valor-128)/2), y al decodificar vuelve a `valor`."""
    s = valor - 128
    qdc = round(s / 2)                            # DC = 8*s, cuantizado con Q[0]=16 -> 8*s/16
    mag = abs(qdc)
    cat = mag.bit_length()                         # categoría (nº de bits); 0 si qdc==0
    # bits de la entropía: código DC (1 bit '0') + `cat` bits del valor + EOB AC (1 bit '0')
    bits = "0"
    if cat:
        v = qdc if qdc >= 0 else (qdc + (1 << cat) - 1)
        bits += format(v, "0%db" % cat)
    bits += "0"                                     # EOB
    bits += "1" * ((8 - len(bits) % 8) % 8)        # relleno con unos
    datos = bytearray()
    for i in range(0, len(bits), 8):
        by = int(bits[i:i + 8], 2)
        datos.append(by)
        if by == 0xFF:
            datos.append(0x00)                     # byte stuffing
    qz = bytes(_JPEG_QL[_JPEG_ZIGZAG[i]] for i in range(64))
    out = bytearray(b"\xff\xd8")                                  # SOI
    out += b"\xff\xdb\x00\x43\x00" + qz                           # DQT (luminancia)
    out += b"\xff\xc0\x00\x0b\x08\x00\x08\x00\x08\x01\x01\x11\x00"  # SOF0 8x8, 1 componente
    # DHT DC: un código de 1 bit -> símbolo (categoría) 0x04... no: el símbolo es la categoría usada.
    out += b"\xff\xc4\x00\x14\x00\x01" + b"\x00" * 15 + bytes([cat])  # DC: 1 código len1 -> símbolo `cat`
    out += b"\xff\xc4\x00\x14\x10\x01" + b"\x00" * 15 + b"\x00"       # AC: 1 código len1 -> EOB (0x00)
    out += b"\xff\xda\x00\x08\x01\x01\x00\x00\x3f\x00"            # SOS
    out += bytes(datos)
    out += b"\xff\xd9"                                            # EOI
    return bytes(out)


# --- pruebas: cada una rellena la página de su color objetivo mediante su feature -----------------

_BASE = (128, 128, 128)


def base_devicergb():
    return pagina(relleno(*_BASE))


_HEX = (220, 40, 40)


def filtro_asciihex():
    c = relleno(*_HEX)
    datos = c.hex().encode() + b">"
    return pagina(datos, filtro=b"/Filter /ASCIIHexDecode ")


_A85 = (40, 180, 70)


def filtro_ascii85():
    c = relleno(*_A85)
    datos = base64.a85encode(c) + b"~>"
    return pagina(datos, filtro=b"/Filter /ASCII85Decode ")


_RLE = (50, 90, 220)


def filtro_rle():
    c = relleno(*_RLE)
    return pagina(rle_encode(c), filtro=b"/Filter /RunLengthDecode ")


_LZW = (150, 60, 200)


def filtro_lzw():
    c = relleno(*_LZW)
    return pagina(lzw_encode(c), filtro=b"/Filter /LZWDecode ")


_PRED = (210, 120, 30)


def filtro_flate_predictor():
    """FlateDecode con predictor PNG (Up, 2). Una imagen RGB 8x8 de color liso; cada fila queda a cero tras
    el predictor salvo la primera. Prueba el predictor, no solo Flate."""
    r, g, b = _PRED
    fila = bytes([r, g, b] * 8)
    crudo = bytearray()
    prev = bytes(len(fila))
    for _ in range(8):
        crudo.append(2)  # tag de fila: Up
        crudo += bytes((fila[i] - prev[i]) & 0xFF for i in range(len(fila)))
        prev = fila
    comp = zlib.compress(bytes(crudo), 9)
    img = (b"<< /Type /XObject /Subtype /Image /Width 8 /Height 8 /BitsPerComponent 8 /ColorSpace /DeviceRGB "
           b"/Filter /FlateDecode /DecodeParms << /Predictor 12 /Colors 3 /Columns 8 >> /Length %d >>\n"
           b"stream\n%s\nendstream" % (len(comp), comp))
    return pagina(b"q %d 0 0 %d 0 0 cm /Im Do Q" % (W, H),
                  recursos=b"/XObject << /Im 5 0 R >>", extra_obj={5: img})


_SEP = (230, 120, 20)


def color_separation():
    """/Separation con alternativa DeviceRGB; la tinta 1 mapea a naranja (función tipo 2 constante)."""
    c = _lit("_SEP", b"0.902 0.471 0.078")
    fn = b"<< /FunctionType 2 /Domain [0 1] /C0 [%s] /C1 [%s] /N 1 >>" % (c, c)
    cs = b"[/Separation /Naranja /DeviceRGB 6 0 R]"
    return pagina(b"/CS0 cs 1 scn 0 0 %d %d re f" % (W, H),
                  recursos=b"/ColorSpace << /CS0 5 0 R >>", extra_obj={5: cs, 6: fn})


_DEVN = (20, 160, 160)


def color_devicen():
    """/DeviceN de 2 componentes con alternativa DeviceRGB; mapea a verde azulado (función tipo 4)."""
    prog = b"{ pop pop %s }" % _lit("_DEVN", b"0.078 0.627 0.627")
    fn = b"<< /FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1] /Length %d >>\nstream\n%s\nendstream" % (
        len(prog), prog)
    cs = b"[/DeviceN [/C1 /C2] /DeviceRGB 6 0 R]"
    return pagina(b"/CS0 cs 1 1 scn 0 0 %d %d re f" % (W, H),
                  recursos=b"/ColorSpace << /CS0 5 0 R >>", extra_obj={5: cs, 6: fn})


_IDX = (200, 200, 40)


def color_indexed():
    """/Indexed sobre DeviceRGB; el índice 1 de la paleta es amarillo."""
    paleta = bytes([0, 0, 0, *_IDX]).hex().encode()  # entrada 0 negra, entrada 1 amarilla
    cs = b"[/Indexed /DeviceRGB 1 <%s>]" % paleta
    return pagina(b"/CS0 cs 1 sc 0 0 %d %d re f" % (W, H),
                  recursos=b"/ColorSpace << /CS0 5 0 R >>", extra_obj={5: cs})


_AXIAL = (180, 70, 120)


def sombra_axial():
    """Sombreado tipo 2 (axial) con función constante: rellena de rosa toda la zona recortada."""
    c = _lit("_AXIAL", b"0.706 0.275 0.471")
    fn = b"<< /FunctionType 2 /Domain [0 1] /C0 [%s] /C1 [%s] /N 1 >>" % (c, c)
    sh = (b"<< /ShadingType 2 /ColorSpace /DeviceRGB /Coords [0 0 %d 0] /Function 6 0 R "
          b"/Extend [true true] >>" % W)
    return pagina(b"q 0 0 %d %d re W n /Sh sh Q" % (W, H),
                  recursos=b"/Shading << /Sh 5 0 R >>", extra_obj={5: sh, 6: fn})


_RADIAL = (90, 140, 40)


def sombra_radial():
    """Sombreado tipo 3 (radial) con función constante: rellena de oliva toda la zona recortada."""
    c = _lit("_RADIAL", b"0.353 0.549 0.157")
    fn = b"<< /FunctionType 2 /Domain [0 1] /C0 [%s] /C1 [%s] /N 1 >>" % (c, c)
    sh = (b"<< /ShadingType 3 /ColorSpace /DeviceRGB /Coords [%d %d 0 %d %d %d] /Function 6 0 R "
          b"/Extend [true true] >>" % (W // 2, H // 2, W // 2, H // 2, W))
    return pagina(b"q 0 0 %d %d re W n /Sh sh Q" % (W, H),
                  recursos=b"/Shading << /Sh 5 0 R >>", extra_obj={5: sh, 6: fn})


_INLINE = (240, 150, 30)


def imagen_inline():
    """Imagen en línea (BI/ID/EI) de 1x1 RGB ámbar, escalada a toda la página."""
    pix = bytes(_INLINE)
    c = b"q %d 0 0 %d 0 0 cm BI /W 1 /H 1 /CS /RGB /BPC 8 ID %s EI Q" % (W, H, pix)
    return pagina(c)


_FORM = (200, 40, 160)


def form_xobject():
    """Un Form XObject que rellena de magenta, invocado con Do."""
    cont = relleno(*_FORM)
    fm = (b"<< /Type /XObject /Subtype /Form /BBox [0 0 %d %d] /Length %d >>\nstream\n%s\nendstream"
          % (W, H, len(cont), cont))
    return pagina(b"q /Fm Do Q", recursos=b"/XObject << /Fm 5 0 R >>", extra_obj={5: fm})


_TESELA = (60, 60, 200)


def patron_teselado():
    """Un patrón de teselado (PatternType 1) de celdas índigo; rellena la página con él."""
    cont = b"%s rg 0 0 20 20 re f" % _lit("_TESELA", b"0.235 0.235 0.784")
    pat = (b"<< /Type /Pattern /PatternType 1 /PaintType 1 /TilingType 1 /BBox [0 0 20 20] "
           b"/XStep 20 /YStep 20 /Resources << >> /Length %d >>\nstream\n%s\nendstream" % (len(cont), cont))
    return pagina(b"/Pattern cs /P scn 0 0 %d %d re f" % (W, H),
                  recursos=b"/Pattern << /P 5 0 R >>", extra_obj={5: pat})


_PATSH = (120, 200, 90)


def patron_sombreado():
    """Un patrón de sombreado (PatternType 2): un sombreado axial constante usado como relleno."""
    c = _lit("_PATSH", b"0.471 0.784 0.353")
    fn = b"<< /FunctionType 2 /Domain [0 1] /C0 [%s] /C1 [%s] /N 1 >>" % (c, c)
    pat = (b"<< /Type /Pattern /PatternType 2 /Shading << /ShadingType 2 /ColorSpace /DeviceRGB "
           b"/Coords [0 0 %d 0] /Function 6 0 R /Extend [true true] >> >>" % W)
    return pagina(b"/Pattern cs /P scn 0 0 %d %d re f" % (W, H),
                  recursos=b"/Pattern << /P 5 0 R >>", extra_obj={5: pat, 6: fn})


_ALFA_BASE, _ALFA_ARRIBA, _ALFA_CA = (0, 0, 255), (255, 0, 0), 0.5


def trans_alpha():
    """Alfa constante (ca de un ExtGState): rojo al 50 % sobre un fondo azul opaco -> morado."""
    c = (b"%s rg 0 0 %d %d re f "           # base azul opaca
         b"/GS gs %s rg 0 0 %d %d re f" % (_lit("_ALFA_BASE", b"0 0 1"), W, H, _lit("_ALFA_ARRIBA", b"1 0 0"), W, H))
    return pagina(c, recursos=b"/ExtGState << /GS << /ca %g >> >>" % _ALFA_CA)


_MUL_BASE, _MUL_ARRIBA = (200, 200, 100), (128, 255, 200)


def trans_multiply():
    """Modo de fusión Multiply: (128,255,200) multiplicado sobre (200,200,100) -> (100,200,78)."""
    c = (b"%s rg 0 0 %d %d re f "
         b"/GS gs %s rg 0 0 %d %d re f" % (_lit("_MUL_BASE", b"0.784 0.784 0.392"), W, H,
                                          _lit("_MUL_ARRIBA", b"0.502 1 0.784"), W, H))
    return pagina(c, recursos=b"/ExtGState << /GS << /BM /Multiply >> >>")


_GRUPO = (40, 180, 70)


def trans_grupo():
    """Grupo de transparencia (Form XObject con /Group): relleno verde dentro del grupo."""
    cont = relleno(*_GRUPO)
    fm = (b"<< /Type /XObject /Subtype /Form /BBox [0 0 %d %d] /Group << /S /Transparency >> "
          b"/Length %d >>\nstream\n%s\nendstream" % (W, H, len(cont), cont))
    return pagina(b"q /Fm Do Q", recursos=b"/XObject << /Fm 5 0 R >>", extra_obj={5: fm})


_SM_BASE, _SM_ARRIBA, _SM_GRIS = (0, 0, 255), (255, 0, 0), 0.5


def trans_softmask():
    """Máscara suave de luminancia (SMask en el ExtGState): rojo enmascarado al 50 % sobre azul -> morado.
    La máscara es un grupo de transparencia gris 0.5 (luminancia 0.5)."""
    mcont = b"%g g 0 0 %d %d re f" % (_SM_GRIS, W, H)
    mask = (b"<< /Type /XObject /Subtype /Form /BBox [0 0 %d %d] "
            b"/Group << /S /Transparency /CS /DeviceGray >> /Length %d >>\nstream\n%s\nendstream"
            % (W, H, len(mcont), mcont))
    c = (b"%s rg 0 0 %d %d re f "
         b"/GS gs %s rg 0 0 %d %d re f" % (_lit("_SM_BASE", b"0 0 1"), W, H, _lit("_SM_ARRIBA", b"1 0 0"), W, H))
    return pagina(c, recursos=b"/ExtGState << /GS << /SMask << /S /Luminosity /G 5 0 R >> >> >>",
                  extra_obj={5: mask})


_T3 = (20, 160, 160)


def fuente_type3():
    """Fuente Type3: un glifo cuyo procedimiento rellena la celda entera; se dibuja a tamaño de página."""
    proc = b"1000 0 0 0 1000 1000 d1 0 0 1000 1000 re f"
    glifo = b"<< /Length %d >>\nstream\n%s\nendstream" % (len(proc), proc)
    fuente = (b"<< /Type /Font /Subtype /Type3 /FontBBox [0 0 1000 1000] /FontMatrix [0.001 0 0 0.001 0 0] "
              b"/CharProcs << /g1 6 0 R >> /Encoding << /Type /Encoding /Differences [65 /g1] >> "
              b"/FirstChar 65 /LastChar 65 /Widths [1000] >>")
    c = b"%s rg BT /F1 %d Tf 0 0 Td (A) Tj ET" % (_lit("_T3", b"0.078 0.627 0.627"), H)
    return pagina(c, recursos=b"/Font << /F1 5 0 R >>", extra_obj={5: fuente, 6: glifo})


_LAB_L = 60


def _lab_objetivo():
    """sRGB del gris neutro L* = _LAB_L (sin componentes cromáticas no depende del punto blanco)."""
    t = (_LAB_L + 16) / 116
    y = t ** 3 if t > 6 / 29 else 3 * (6 / 29) ** 2 * (t - 4 / 29)
    v = 12.92 * y if y <= 0.0031308 else 1.055 * y ** (1 / 2.4) - 0.055
    return (round(v * 255),) * 3


def color_lab():
    """Espacio /Lab (CIE): un gris neutro (a*=b*=0; sin semilla, L*=60). El sRGB correcto es ~(145,145,145); al no tener
    componentes cromáticas no hay ambigüedad de adaptación, así que todos los motores deben coincidir."""
    cs = b"[/Lab << /WhitePoint [0.9505 1.0 1.089] /Range [-128 127 -128 127] >>]"
    return pagina(b"/CS0 cs %d 0 0 sc 0 0 %d %d re f" % (_LAB_L, W, H),
                  recursos=b"/ColorSpace << /CS0 5 0 R >>", extra_obj={5: cs})


_OC_BASE, _OC_OCULTO = (220, 40, 40), (0, 0, 255)


def capa_oculta():
    """Contenido opcional (OCG): una capa marcada OFF rellena de azul encima del rojo base. El motor que
    honra el /OCProperties deja ver el rojo; el que ignora las capas pinta el azul."""
    cont = (b"%s rg 0 0 %d %d re f "          # rojo base (220,40,40)
            b"/OC /Capa BDC %s rg 0 0 %d %d re f EMC" % (_lit("_OC_BASE", b"0.863 0.157 0.157"), W, H,
                                                         _lit("_OC_OCULTO", b"0 0 1"), W, H))  # azul en la capa OFF
    o = {
        1: b"<< /Type /Catalog /Pages 2 0 R /OCProperties << /OCGs [6 0 R] /D << /OFF [6 0 R] >> >> >>",
        2: b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 %d %d] "
           b"/Resources << /Properties << /Capa 6 0 R >> >> /Contents 4 0 R >>" % (W, H),
        4: b"<< /Length %d >>\nstream\n%s\nendstream" % (len(cont), cont),
        6: b"<< /Type /OCG /Name (Capa oculta) >>",
    }
    return construir(o, 1)


# colores de la prueba G4: el fondo y la tinta de la máscara (el objetivo se calcula con el dibujo)
_G4_FONDO, _G4_TINTA = (20, 200, 240), (240, 20, 40)
_G4_SEMILLA = "g4"


def _g4_objetivo(filas=None):
    """Color medio exacto del 50 % central de la prueba G4 (o de la G3, con su dibujo): fondo y tinta
    mezclados según la fracción de píxeles negros (que pintan) en el cuarto central del dibujo, el mismo que
    mide el arnés."""
    filas = filas or dibujo_g4(semilla=_G4_SEMILLA)
    n = len(filas)
    c = [f[n // 4:3 * n // 4] for f in filas[n // 4:3 * n // 4]]
    frac = sum(map(sum, c)) / (len(c) * len(c[0]))
    return tuple(round(a + frac * (b - a)) for a, b in zip(_G4_FONDO, _G4_TINTA))


def filtro_ccitt():
    """CCITTFaxDecode (G4 / T.6): una ImageMask de 512×512 con un dibujo de verdad (unos 30 % de píxeles
    negros, con los tres modos de T.6 y códigos de relleno) sobre la página pintada de otro color. Los negros
    (0 con /BlackIs1 false) pintan con el color actual, así que la página sale de la mezcla de los dos
    colores. Quien no decodifica deja el fondo; quien pinta la máscara entera, la tinta; quien la invierte,
    otra mezcla: ninguno cae dentro del umbral."""
    filas = dibujo_g4(semilla=_G4_SEMILLA)
    lado = len(filas)
    datos = ccitt_g4(filas)
    img = (b"<< /Type /XObject /Subtype /Image /Width %d /Height %d /ImageMask true "
           b"/BitsPerComponent 1 /Filter /CCITTFaxDecode /DecodeParms << /K -1 /Columns %d /Rows %d >> "
           b"/Length %d >>\nstream\n%s\nendstream" % (lado, lado, lado, lado, len(datos), datos))
    t = _G4_TINTA
    c = relleno(*_G4_FONDO) + b" %.5g %.5g %.5g rg q %d 0 0 %d 0 0 cm /Im Do Q" % (
        t[0] / 255, t[1] / 255, t[2] / 255, W, H)
    return pagina(c, recursos=b"/XObject << /Im 5 0 R >>", extra_obj={5: img})


_DCT_GRIS = 100
_DCT_OBJ = 128 + 2 * round((_DCT_GRIS - 128) / 2)     # lo que devuelve el JPEG (DC cuantizado con Q = 16)


def filtro_dct():
    """DCTDecode: una imagen JPEG baseline de 8x8 gris liso (100), escalada a toda la página. El valor se
    recupera exacto (DC puro, AC cero). Prueba el decodificador JPEG."""
    jpg = jpeg_gris(_DCT_GRIS)
    img = (b"<< /Type /XObject /Subtype /Image /Width 8 /Height 8 /BitsPerComponent 8 "
           b"/ColorSpace /DeviceGray /Filter /DCTDecode /Length %d >>\nstream\n%s\nendstream"
           % (len(jpg), jpg))
    return pagina(b"q %d 0 0 %d 0 0 cm /Im Do Q" % (W, H),
                  recursos=b"/XObject << /Im 5 0 R >>", extra_obj={5: img})


_T1SH = (200, 120, 60)


def sombra_type1():
    """Sombreado tipo 1 (basado en función): la función tipo 4 ignora (x,y) y devuelve un color constante;
    el dominio cubre la página entera. Prueba el ShadingType 1, distinto del axial/radial."""
    prog = b"{ pop pop %s }" % _lit("_T1SH", b"0.784 0.471 0.235")       # (200,120,60)
    fn = b"<< /FunctionType 4 /Domain [0 %d 0 %d] /Range [0 1 0 1 0 1] /Length %d >>\nstream\n%s\nendstream" % (
        W, H, len(prog), prog)
    sh = (b"<< /ShadingType 1 /ColorSpace /DeviceRGB /Domain [0 %d 0 %d] /Matrix [1 0 0 1 0 0] "
          b"/Function 6 0 R >>" % (W, H))
    return pagina(b"q 0 0 %d %d re W n /Sh sh Q" % (W, H),
                  recursos=b"/Shading << /Sh 5 0 R >>", extra_obj={5: sh, 6: fn})


_T4SH = (120, 80, 200)


def sombra_type4():
    """Sombreado tipo 4 (malla Gouraud de triángulos libres): dos triángulos cubren la página, todos los
    vértices del mismo color -> color liso. Prueba el lector de mallas con datos binarios."""
    r, g, b = _T4SH
    verts = [(0, 0), (W, 0), (W, H), (0, 0), (W, H), (0, H)]   # dos triángulos, todos flag 0
    datos = bytearray()
    for x, y in verts:
        ex = round(x / W * 65535)
        ey = round(y / H * 65535)
        datos += struct.pack(">BHHBBB", 0, ex, ey, r, g, b)    # flag, x, y, r, g, b
    sh = (b"<< /ShadingType 4 /ColorSpace /DeviceRGB /BitsPerCoordinate 16 /BitsPerComponent 8 "
          b"/BitsPerFlag 8 /Decode [0 %d 0 %d 0 1 0 1 0 1] /Length %d >>\nstream\n%s\nendstream"
          % (W, H, len(datos), bytes(datos)))
    return pagina(b"q /Sh sh Q", recursos=b"/Shading << /Sh 5 0 R >>", extra_obj={5: sh})


def _xy16(x, y):
    """Codifica un punto (x,y) de la página a 2 enteros de 16 bits big-endian (Decode [0 W 0 H ...])."""
    return struct.pack(">HH", round(x / W * 65535), round(y / H * 65535))


_T5SH = (60, 160, 180)


def sombra_type5():
    """Sombreado tipo 5 (malla Gouraud reticular): una retícula 2x2 cuyos cuatro vértices (las esquinas de
    la página) comparten color -> color liso. Como el tipo 4 pero sin banderas (/VerticesPerRow)."""
    r, g, b = _T5SH
    filas = [[(0, 0), (W, 0)], [(0, H), (W, H)]]
    datos = bytearray()
    for fila in filas:
        for x, y in fila:
            datos += _xy16(x, y) + bytes([r, g, b])
    sh = (b"<< /ShadingType 5 /ColorSpace /DeviceRGB /BitsPerCoordinate 16 /BitsPerComponent 8 "
          b"/VerticesPerRow 2 /Decode [0 %d 0 %d 0 1 0 1 0 1] /Length %d >>\nstream\n%s\nendstream"
          % (W, H, len(datos), bytes(datos)))
    return pagina(b"q /Sh sh Q", recursos=b"/Shading << /Sh 5 0 R >>", extra_obj={5: sh})


_T6SH = (200, 90, 40)


def sombra_type6():
    """Sombreado tipo 6 (malla de parches de Coons): un único parche con los bordes rectos sobre la página y
    los cuatro colores de esquina iguales -> color liso. 12 puntos de control + 4 colores (bandera 0)."""
    r, g, b = _T6SH
    w3, h3 = W / 3, H / 3
    # 12 puntos: D1(p1..p4) C2(p4..p7) D2(p7..p10) C1(p10..p12,p1); esquinas p1,p4,p7,p10
    pts = [(0, 0), (0, h3), (0, 2 * h3),        # p1..p3  (borde izquierdo, recto)
           (0, H), (w3, H), (2 * w3, H),        # p4..p6  (borde superior)
           (W, H), (W, 2 * h3), (W, h3),        # p7..p9  (borde derecho)
           (W, 0), (2 * w3, 0), (w3, 0)]        # p10..p12 (borde inferior)
    datos = bytearray([0])                       # bandera 0: parche nuevo
    for x, y in pts:
        datos += _xy16(x, y)
    for _ in range(4):                           # 4 colores de esquina, todos iguales
        datos += bytes([r, g, b])
    sh = (b"<< /ShadingType 6 /ColorSpace /DeviceRGB /BitsPerCoordinate 16 /BitsPerComponent 8 "
          b"/BitsPerFlag 8 /Decode [0 %d 0 %d 0 1 0 1 0 1] /Length %d >>\nstream\n%s\nendstream"
          % (W, H, len(datos), bytes(datos)))
    return pagina(b"q /Sh sh Q", recursos=b"/Shading << /Sh 5 0 R >>", extra_obj={5: sh})


_T7SH = (150, 70, 170)


def sombra_type7():
    """Sombreado tipo 7 (malla de parches tensor): como el tipo 6 pero con 16 puntos (4 internos); un parche
    con bordes rectos y los cuatro colores de esquina iguales -> color liso."""
    r, g, b = _T7SH
    w3, h3 = W / 3, H / 3
    pts = [(0, 0), (0, h3), (0, 2 * h3),
           (0, H), (w3, H), (2 * w3, H),
           (W, H), (W, 2 * h3), (W, h3),
           (W, 0), (2 * w3, 0), (w3, 0),
           (w3, h3), (w3, 2 * h3), (2 * w3, 2 * h3), (2 * w3, h3)]   # 4 internos
    datos = bytearray([0])
    for x, y in pts:
        datos += _xy16(x, y)
    for _ in range(4):
        datos += bytes([r, g, b])
    sh = (b"<< /ShadingType 7 /ColorSpace /DeviceRGB /BitsPerCoordinate 16 /BitsPerComponent 8 "
          b"/BitsPerFlag 8 /Decode [0 %d 0 %d 0 1 0 1 0 1] /Length %d >>\nstream\n%s\nendstream"
          % (W, H, len(datos), bytes(datos)))
    return pagina(b"q /Sh sh Q", recursos=b"/Shading << /Sh 5 0 R >>", extra_obj={5: sh})


# --- constructor de fuente TrueType mínima (un glifo = caja que llena el em) -----------------------

def _sfnt(tablas):
    """Ensambla un fichero sfnt (TrueType) a partir de {tag(bytes4): datos}. Calcula checksums y el
    checksumAdjustment de 'head'."""
    def csum(d):
        d = d + b"\x00" * ((4 - len(d) % 4) % 4)
        return sum(struct.unpack(">%dI" % (len(d) // 4), d)) & 0xFFFFFFFF
    tags = sorted(tablas)
    n = len(tags)
    pot = 1 << (n.bit_length() - 1)
    cab = struct.pack(">IHHHH", 0x00010000, n, pot * 16, pot.bit_length() - 1, n * 16 - pot * 16)
    off = 12 + n * 16
    info = {}
    for t in tags:
        d = tablas[t]
        info[t] = (off, len(d), d)
        off += len(d) + ((4 - len(d) % 4) % 4)
    direc = b"".join(t + struct.pack(">III", csum(tablas[t]), info[t][0], info[t][1]) for t in tags)
    cuerpo = b"".join(tablas[t] + b"\x00" * ((4 - len(tablas[t]) % 4) % 4) for t in tags)
    todo = bytearray(cab + direc + cuerpo)
    ajuste = (0xB1B0AFBA - csum(bytes(todo))) & 0xFFFFFFFF
    ho = info[b"head"][0]
    todo[ho + 8:ho + 12] = struct.pack(">I", ajuste)      # head.checksumAdjustment
    return bytes(todo)


def fuente_ttf_caja():
    """Una fuente TrueType válida con 2 glifos: .notdef vacío y un glifo 1 que es una caja que desborda el
    em (rellena toda la celda). cmap (3,1) mapea 'A' (U+0041) -> glifo 1. unitsPerEm 1000."""
    # glifo 1: un contorno de 4 puntos (caja de -200,-300 a 1200,1200), todos on-curve
    xs, ys = [-200, 1200, 1200, -200], [-300, -300, 1200, 1200]
    dxs = [xs[0]] + [xs[i] - xs[i - 1] for i in range(1, 4)]
    dys = [ys[0]] + [ys[i] - ys[i - 1] for i in range(1, 4)]
    glifo = struct.pack(">hhhhh", 1, -200, -300, 1200, 1200)   # numContours, xMin,yMin,xMax,yMax
    glifo += struct.pack(">H", 3)                               # endPtsOfContours[0]=3
    glifo += struct.pack(">H", 0)                               # instructionLength
    glifo += bytes([0x01, 0x01, 0x01, 0x01])                    # flags: todos on-curve
    glifo += b"".join(struct.pack(">h", d) for d in dxs)        # xCoordinates (deltas)
    glifo += b"".join(struct.pack(">h", d) for d in dys)        # yCoordinates (deltas)
    L = len(glifo)
    head = struct.pack(">IIIIHHqqhhhhHHhhh", 0x00010000, 0x00010000, 0, 0x5F0F3CF5, 0x000B, 1000,
                       0, 0, -200, -300, 1200, 1200, 0, 8, 2, 1, 0)
    maxp = struct.pack(">I14H", 0x00010000, 2, 4, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0)
    hhea = struct.pack(">IhhhHhhhhhhhhhhhH", 0x00010000, 1200, -300, 0, 1000, -200, 0, 1200,
                       1, 0, 0, 0, 0, 0, 0, 0, 2)              # numberOfHMetrics=2
    hmtx = struct.pack(">HhHh", 1000, 0, 1000, -200)           # (adv,lsb) para glifo 0 y 1
    loca = struct.pack(">3I", 0, 0, L)                          # glifo0 vacío; glifo1 en [0,L)
    glyf = glifo
    # cmap: una subtabla formato 4 en (3,1); 'A'(65)->glifo 1
    sub = struct.pack(">HHHHHHH", 4, 32, 0, 4, 4, 1, 0)        # formato,length,lang,segX2,search,entry,shift
    sub += struct.pack(">HH", 65, 0xFFFF)                       # endCode
    sub += struct.pack(">H", 0)                                # reservedPad
    sub += struct.pack(">HH", 65, 0xFFFF)                       # startCode
    sub += struct.pack(">hh", 1 - 65, 1)                        # idDelta: 65->1, 0xFFFF->0
    sub += struct.pack(">HH", 0, 0)                            # idRangeOffset
    cmap = struct.pack(">HH", 0, 1) + struct.pack(">HHI", 3, 1, 12) + sub
    name = struct.pack(">HHH", 0, 0, 6)                         # tabla name vacía (0 registros)
    post = struct.pack(">IIhhIIIII", 0x00030000, 0, 0, 0, 0, 0, 0, 0, 0)
    return _sfnt({b"cmap": cmap, b"glyf": glyf, b"head": head, b"hhea": hhea, b"hmtx": hmtx,
                  b"loca": loca, b"maxp": maxp, b"name": name, b"post": post})


_TTF = (230, 120, 20)


def fuente_truetype():
    """Fuente simple /TrueType con FontFile2 embebido (glifo-caja). Dibuja 'A' a tamaño de página -> relleno.
    No simbólica, /WinAnsiEncoding: 'A' -> U+0041 -> cmap (3,1) -> glifo 1."""
    ttf = fuente_ttf_caja()
    ff = b"<< /Length %d /Length1 %d >>\nstream\n%s\nendstream" % (len(ttf), len(ttf), ttf)
    fd = (b"<< /Type /FontDescriptor /FontName /Caja /Flags 32 /FontBBox [-200 -300 1200 1200] "
          b"/ItalicAngle 0 /Ascent 1200 /Descent -300 /CapHeight 1000 /StemV 80 /FontFile2 7 0 R >>")
    fuente = (b"<< /Type /Font /Subtype /TrueType /BaseFont /Caja /FirstChar 65 /LastChar 65 "
              b"/Widths [1000] /FontDescriptor 6 0 R /Encoding /WinAnsiEncoding >>")
    c = b"%s rg BT /F1 %d Tf 0 0 Td (A) Tj ET" % (_lit("_TTF", b"0.902 0.471 0.078"), H)   # (230,120,20)
    return pagina(c, recursos=b"/Font << /F1 5 0 R >>", extra_obj={5: fuente, 6: fd, 7: ff})


_T0 = (120, 20, 160)


def fuente_type0():
    """Fuente compuesta /Type0 con descendiente CIDFontType2 (FontFile2 TrueType, glifo-caja), /Identity-H y
    /CIDToGIDMap /Identity. El contenido usa el código de 2 bytes <0001> = CID = GID 1."""
    ttf = fuente_ttf_caja()
    ff = b"<< /Length %d /Length1 %d >>\nstream\n%s\nendstream" % (len(ttf), len(ttf), ttf)
    fd = (b"<< /Type /FontDescriptor /FontName /Caja /Flags 32 /FontBBox [-200 -300 1200 1200] "
          b"/ItalicAngle 0 /Ascent 1200 /Descent -300 /CapHeight 1000 /StemV 80 /FontFile2 8 0 R >>")
    cid = (b"<< /Type /Font /Subtype /CIDFontType2 /BaseFont /Caja "
           b"/CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> "
           b"/FontDescriptor 7 0 R /CIDToGIDMap /Identity /DW 1000 >>")
    t0 = (b"<< /Type /Font /Subtype /Type0 /BaseFont /Caja /Encoding /Identity-H "
          b"/DescendantFonts [6 0 R] >>")
    c = b"%s rg BT /F1 %d Tf 0 0 Td <0001> Tj ET" % (_lit("_T0", b"0.471 0.078 0.627"), H)   # (120,20,160)
    return pagina(c, recursos=b"/Font << /F1 5 0 R >>", extra_obj={5: t0, 6: cid, 7: fd, 8: ff})


# --- constructores de fuente CFF (Type1C) y Type1 (un glifo = caja que llena el em) ---------------

def _cff_num(v):
    """Operando entero de un DICT CFF."""
    if -107 <= v <= 107:
        return bytes([v + 139])
    if 108 <= v <= 1131:
        v -= 108
        return bytes([247 + (v >> 8), v & 0xFF])
    if -1131 <= v <= -108:
        v = -v - 108
        return bytes([251 + (v >> 8), v & 0xFF])
    if -32768 <= v <= 32767:
        return bytes([28]) + struct.pack(">h", v)
    return bytes([29]) + struct.pack(">i", v)


def _cff_off(v):
    """Offset de un DICT CFF, siempre en 5 bytes (para que el Top DICT no cambie de tamaño al rellenarlo)."""
    return bytes([29]) + struct.pack(">i", v)


def _cff_index(items):
    """INDEX de CFF: count, offSize, offsets[count+1], datos."""
    if not items:
        return struct.pack(">H", 0)
    offs = [1]
    for it in items:
        offs.append(offs[-1] + len(it))
    osz = 1 if offs[-1] < 256 else 2 if offs[-1] < 65536 else 3 if offs[-1] < 2 ** 24 else 4
    out = struct.pack(">H", len(items)) + bytes([osz])
    for o in offs:
        out += o.to_bytes(osz, "big")
    return out + b"".join(items)


def _cs2_caja():
    """Charstring Type2 de la caja (-200,-300)-(1200,1200). Anchura por defecto (defaultWidthX)."""
    def n(v):
        if -107 <= v <= 107:
            return bytes([v + 139])
        if 108 <= v <= 1131:
            v -= 108
            return bytes([247 + (v >> 8), v & 0xFF])
        if -1131 <= v <= -108:
            v = -v - 108
            return bytes([251 + (v >> 8), v & 0xFF])
        return bytes([28]) + struct.pack(">h", v)
    return (n(-200) + n(-300) + bytes([21])      # rmoveto -200 -300
            + n(1400) + bytes([6])               # hlineto 1400
            + n(1500) + bytes([7])               # vlineto 1500
            + n(-1400) + bytes([6])              # hlineto -1400 (endchar cierra el 4º lado)
            + bytes([14]))                       # endchar


def fuente_cff_caja():
    """Un programa CFF (Type1C) con 2 glifos: .notdef vacío y 'box' (la caja). charset formato 0 (GID1->SID
    391 = 'box'). Offsets del Top DICT en 5 bytes fijos para no recalcular tamaños."""
    header = bytes([1, 0, 4, 1])
    nameidx = _cff_index([b"Caja"])
    stridx = _cff_index([b"box"])                 # SID 391
    gsubr = _cff_index([])
    charstrings = _cff_index([bytes([14]), _cs2_caja()])   # .notdef = endchar
    charset = bytes([0]) + struct.pack(">H", 391)          # formato 0: SID de GID1
    private = _cff_num(1000) + bytes([20]) + _cff_num(0) + bytes([21])   # defaultWidthX, nominalWidthX

    def topdict(cs_off, charset_off, priv_off, priv_size):
        return (_cff_num(-200) + _cff_num(-300) + _cff_num(1200) + _cff_num(1200) + bytes([5])   # FontBBox
                + _cff_off(charset_off) + bytes([15])          # charset
                + _cff_off(cs_off) + bytes([17])               # CharStrings
                + _cff_off(priv_size) + _cff_off(priv_off) + bytes([18]))   # Private [size offset]

    topidx = _cff_index([topdict(0, 0, 0, 0)])    # longitud fija (offsets de 5 bytes)
    base = len(header) + len(nameidx) + len(topidx) + len(stridx) + len(gsubr)
    cs_off = base
    charset_off = cs_off + len(charstrings)
    priv_off = charset_off + len(charset)
    topidx = _cff_index([topdict(cs_off, charset_off, priv_off, len(private))])
    return header + nameidx + topidx + stridx + gsubr + charstrings + charset + private


_CFF = (40, 120, 200)


def fuente_cff():
    """Fuente simple /Type1 con un programa CFF embebido (FontFile3 /Subtype /Type1C). /Encoding con
    /Differences mapea el código 65 al glifo 'box' del charset del CFF."""
    cff = fuente_cff_caja()
    ff = b"<< /Subtype /Type1C /Length %d >>\nstream\n%s\nendstream" % (len(cff), cff)
    fd = (b"<< /Type /FontDescriptor /FontName /Caja /Flags 32 /FontBBox [-200 -300 1200 1200] "
          b"/ItalicAngle 0 /Ascent 1200 /Descent -300 /CapHeight 1000 /StemV 80 /FontFile3 7 0 R >>")
    fuente = (b"<< /Type /Font /Subtype /Type1 /BaseFont /Caja /FirstChar 65 /LastChar 65 /Widths [1000] "
              b"/FontDescriptor 6 0 R /Encoding << /Type /Encoding /Differences [65 /box] >> >>")
    c = b"%s rg BT /F1 %d Tf 0 0 Td (A) Tj ET" % (_lit("_CFF", b"0.157 0.471 0.784"), H)   # (40,120,200)
    return pagina(c, recursos=b"/Font << /F1 5 0 R >>", extra_obj={5: fuente, 6: fd, 7: ff})


def _t1num(v):
    """Operando de un charstring Type1."""
    if -107 <= v <= 107:
        return bytes([v + 139])
    if 108 <= v <= 1131:
        v -= 108
        return bytes([247 + (v >> 8), v & 0xFF])
    if -1131 <= v <= -108:
        v = -v - 108
        return bytes([251 + (v >> 8), v & 0xFF])
    return bytes([255]) + struct.pack(">i", v)


def _t1_cifra(data, r=4330):
    """Cifrado de charstring/eexec de Type1 (R inicial 4330 para charstrings, 55665 para eexec)."""
    out = bytearray()
    c1, c2 = 52845, 22719
    for b in data:
        c = b ^ (r >> 8)
        out.append(c & 0xFF)
        r = ((c & 0xFF) + r) * c1 + c2 & 0xFFFF
    return bytes(out)


def fuente_type1_caja():
    """Un programa de fuente Type1 (FontFile) con .notdef y 'box'. Devuelve (datos, len1, len2, len3)."""
    salt = b"\x00\x00\x00\x00"
    cs_box = _t1_cifra(salt + _t1num(-200) + _t1num(1000) + bytes([13])      # hsbw sbx=-200 wx=1000
                       + _t1num(0) + _t1num(-300) + bytes([21])              # rmoveto
                       + _t1num(1400) + _t1num(0) + bytes([5])              # rlineto
                       + _t1num(0) + _t1num(1500) + bytes([5])             # rlineto
                       + _t1num(-1400) + _t1num(0) + bytes([5])            # rlineto
                       + bytes([9]) + bytes([14]))                          # closepath endchar
    cs_nd = _t1_cifra(salt + _t1num(0) + _t1num(1000) + bytes([13]) + bytes([14]))   # hsbw endchar
    cuerpo = (b"dup /Private 15 dict dup begin\n"
              b"/RD {string currentfile exch readstring pop} executeonly def\n"
              b"/ND {noaccess def} executeonly def\n"
              b"/NP {noaccess put} executeonly def\n"
              b"/BlueValues [] def\n/MinFeature {16 16} def\n/password 5839 def\n/lenIV 4 def\n"
              b"/Subrs 0 array def\n"
              b"2 index /CharStrings 2 dict dup begin\n"
              b"/.notdef " + str(len(cs_nd)).encode() + b" RD " + cs_nd + b" ND\n"
              b"/box " + str(len(cs_box)).encode() + b" RD " + cs_box + b" ND\n"
              b"end end\nreadonly put\nput\n"
              b"dup /FontName get exch definefont pop\nmark currentfile closefile\n")
    eexec = _t1_cifra(b"\x80\x00\x00\x00" + cuerpo, r=55665)
    claro = (b"%!PS-AdobeFont-1.0: Caja 001.000\n"
             b"11 dict dup begin\n"
             b"/FontInfo 3 dict dup begin /FullName (Caja) def /FamilyName (Caja) def /ItalicAngle 0 def end def\n"
             b"/FontName /Caja def\n/PaintType 0 def\n/FontType 1 def\n"
             b"/FontMatrix [0.001 0 0 0.001 0 0] readonly def\n"
             b"/FontBBox {-200 -300 1200 1200} readonly def\n"
             b"/Encoding 256 array\n0 1 255 {1 index exch /.notdef put} for\n"
             b"dup 65 /box put\nreadonly def\ncurrentfile eexec\n")
    cola = b"\n" + b"0" * 512 + b"\ncleartomark\n"
    return claro + eexec + cola, len(claro), len(eexec), len(cola)


_T1 = (160, 120, 20)


def fuente_type1():
    """Fuente simple /Type1 con un programa Type1 embebido (FontFile, con /Length1 /Length2 /Length3).
    /Encoding con /Differences mapea el código 65 al glifo 'box'."""
    prog, l1, l2, l3 = fuente_type1_caja()
    ff = (b"<< /Length %d /Length1 %d /Length2 %d /Length3 %d >>\nstream\n%s\nendstream"
          % (len(prog), l1, l2, l3, prog))
    fd = (b"<< /Type /FontDescriptor /FontName /Caja /Flags 32 /FontBBox [-200 -300 1200 1200] "
          b"/ItalicAngle 0 /Ascent 1200 /Descent -300 /CapHeight 1000 /StemV 80 /FontFile 7 0 R >>")
    fuente = (b"<< /Type /Font /Subtype /Type1 /BaseFont /Caja /FirstChar 65 /LastChar 65 /Widths [1000] "
              b"/FontDescriptor 6 0 R /Encoding << /Type /Encoding /Differences [65 /box] >> >>")
    c = b"%s rg BT /F1 %d Tf 0 0 Td (A) Tj ET" % (_lit("_T1", b"0.627 0.471 0.078"), H)   # (160,120,20)
    return pagina(c, recursos=b"/Font << /F1 5 0 R >>", extra_obj={5: fuente, 6: fd, 7: ff})


# --- segundo bloque (21-12-2026): pruebas de amplitud que no cubría el primer corpus --------------
#
# Cada una ataca una feature que un intérprete hecho a la medida del primer corpus podía no tener, y está
# diseñada para que los fallos típicos (ignorar la feature, implementarla a medias) den un color lejos del
# objetivo (diferencia > 50 casi siempre). Los objetivos se calculan aquí mismo, sin motor de referencia.

def _rgb(c):
    """Operandos de `rg` para el color (r,g,b) en 0..255."""
    return b"%.5g %.5g %.5g" % (c[0] / 255, c[1] / 255, c[2] / 255)


def _rect(c, x=0, y=0, w=None, h=None):
    """Rellena con el color `c` un rectángulo (por defecto, la página entera)."""
    return b"%s rg %g %g %g %g re f" % (_rgb(c), x, y, W if w is None else w, H if h is None else h)


def _mezcla(a, b, t):
    """a·(1−t) + b·t, redondeado por canal."""
    return tuple(round(x + (y - x) * t) for x, y in zip(a, b))


# --- 1. fuente estándar sin incrustar -----------------------------------------------------------------
# Helvetica-Bold (una de las 14 estándar), sin /Widths ni FontDescriptor: el motor tiene que traer las
# métricas y un sustituto. Se dibuja dos veces «MI» a 1200 pt: la M (avance 833/1000) queda fuera de la página
# por la izquierda, y la I cae donde la deja el avance de la M, con el centro de su asta (de 64 a 214
# unidades, centro en 139) en x = 70 y en x = 130. Las dos astas, de 180 pt, tapan de −20 a 220; con la
# Helvetica normal (asta de 90 unidades, la que usa Poppler en macOS, algo movida) o con un sustituto un
# 30 % más fino que esa, siguen tapando el 50 % central con más de 20 pt de margen. Quien no pinta las
# fuentes estándar deja el fondo; quien usa otro avance para la M (1000, 500, monoespaciada) saca las I de
# la página. No se pasa de 1200 pt: Poppler 24.04 deja de dibujar los glifos de más de unas 7 veces la
# página (a 1600 pt en esta página de 200, la I ya no sale).
_STD_FONDO, _STD_TINTA = (30, 90, 200), (240, 200, 40)
_STD_CUERPO = 1200


def fuente_estandar():
    s = _STD_CUERPO / 1000
    c = _rect(_STD_FONDO) + b" " + _rgb(_STD_TINTA) + b" rg"
    for centro in (70, 130):                 # el centro del asta de la I (139/1000) en x = centro
        x0 = centro - 139 * s - 833 * s
        c += b" BT /F1 %d Tf %.3f -300 Td (MI) Tj ET" % (_STD_CUERPO, x0)
    return pagina(c, recursos=b"/Font << /F1 5 0 R >>",
                  extra_obj={5: b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold "
                                b"/Encoding /WinAnsiEncoding >>"})


# --- 2. CCITT G3 1-D --------------------------------------------------------------------------------
_G3_SEMILLA = "g3"


def ccitt_g3_1d(filas):
    """CCITTFaxDecode G3 1-D (T.4, /K 0, /BlackIs1 false, sin EOL ni alineación): cada fila son sus carreras
    alternadas, empezando en blanco (una carrera blanca de 0 si empieza en negro), con los códigos de
    relleno y terminación de T.4. Termina con RTC (seis EOL), como pide /EndOfBlock true por defecto."""
    ancho = len(filas[0])
    bits = []
    for fila in filas:
        x, negro = 0, 0
        while x < ancho:
            n = 0
            while x + n < ancho and fila[x + n] == negro:
                n += 1
            bits.append(_t4_carrera(n, negro))
            x += n
            negro = 1 - negro
    s = "".join(bits) + "000000000001" * 6
    s += "0" * ((8 - len(s) % 8) % 8)
    return bytes(int(s[i:i + 8], 2) for i in range(0, len(s), 8))


def filtro_ccitt_g3():
    """Como la prueba G4, con otro dibujo, codificado en G3 1-D (/K 0)."""
    filas = dibujo_g4(semilla=_G3_SEMILLA)
    lado = len(filas)
    datos = ccitt_g3_1d(filas)
    img = (b"<< /Type /XObject /Subtype /Image /Width %d /Height %d /ImageMask true "
           b"/BitsPerComponent 1 /Filter /CCITTFaxDecode /DecodeParms << /K 0 /Columns %d /Rows %d >> "
           b"/Length %d >>\nstream\n%s\nendstream" % (lado, lado, lado, lado, len(datos), datos))
    c = relleno(*_G4_FONDO) + b" %s rg q %d 0 0 %d 0 0 cm /Im Do Q" % (_rgb(_G4_TINTA), W, H)
    return pagina(c, recursos=b"/XObject << /Im 5 0 R >>", extra_obj={5: img})


# --- 3. JPEG progresivo -------------------------------------------------------------------------------
# Los cuatro bloques de la página, la esquina de 16x16 de una imagen gris de 64x64: el DC cuantizado de cada uno, los tamaños de los tres AC que aclaran
# el centro de la página, (1,0), (0,1) y (1,1), y lo que divide la tabla de cuantización al DC y a esos AC. Los dos
# últimos bits de cada coeficiente llegan en barridos de refinamiento, y con estas divisiones pesan: ver _valida.
_JPEG_PROG = ((-1, -1, -5, -1), (3, 3, 5), (80, 80, 80, 48))
_JPEG_PROG_RESTO = ((0, 4, 1), (3, 2, -2), (6, 5, 3))       # (fila, columna, valor): los de la banda alta


def _jpeg_prog_tabla():
    q = [16] * 64
    q[0], q[8], q[1], q[9] = _JPEG_PROG[2]
    return q


def _jpeg_prog_bloques(mal=None):
    """Los cuatro bloques de la página, cuantizados. Con `mal`, lo que le queda a un decodificador a medias: 'ac' (solo el DC),
    'sin_refinar' (se salta todos los barridos de refinamiento), 'refina_dc' o 'refina_ac' (solo refina eso) o
    'ultimo' (se salta el último bit)."""
    dcs, (v, h, d), _ = _JPEG_PROG
    bloques = []
    for i, dc in enumerate(dcs):
        sv, sh = (-1 if i < 2 else 1), (-1 if i % 2 == 0 else 1)      # más claros por la esquina que da al centro
        resto = _JPEG_PROG_RESTO if i in (0, 3) else ()               # los otros dos, vacíos: carreras de EOB
        b = _bloque(dc, (1, 0, sv * v), (0, 1, sh * h), (1, 1, sv * sh * d), *resto)
        quita_dc = {"sin_refinar": 2, "refina_ac": 2, "ultimo": 1}.get(mal, 0)
        quita_ac = {"sin_refinar": 2, "refina_dc": 2, "ultimo": 1}.get(mal, 0)
        for k in range(64):
            f, c = divmod(k, 8)
            if k == 0:
                b[0][0] = b[0][0] >> quita_dc << quita_dc             # el DC se desplaza (hacia abajo)
            elif mal == "ac":
                b[f][c] = 0
            elif b[f][c]:                                             # y los AC se dividen (hacia el cero)
                b[f][c] = (abs(b[f][c]) >> quita_ac << quita_ac) * (1 if b[f][c] > 0 else -1)
        bloques.append(b)
    return bloques


_jpeg_prog_cache = {}


def _jpeg_prog_objetivo(mal=None):
    """Gris medio del 50 % central (filas y columnas 4-11) de la parte de la imagen que se ve."""
    clave = (_JPEG_PROG, mal)
    if clave not in _jpeg_prog_cache:
        q = _jpeg_prog_tabla()
        px = [_idct8(b, q) for b in _jpeg_prog_bloques(mal)]
        s = sum(min(255, max(0, round(px[y // 8 * 2 + x // 8][y % 8][x % 8]))) for y in range(4, 12) for x in range(4, 12))
        _jpeg_prog_cache[clave] = round(s / 64)
    return (_jpeg_prog_cache[clave],) * 3


def _bits_a_bytes(bits):
    """Cadena de bits a bytes, rellenando con unos y con el byte stuffing de JPEG (FF -> FF 00)."""
    bits += "1" * ((8 - len(bits) % 8) % 8)
    out = bytearray()
    for i in range(0, len(bits), 8):
        by = int(bits[i:i + 8], 2)
        out.append(by)
        if by == 0xFF:
            out.append(0x00)
    return bytes(out)


def _jpeg_prog_imagen():
    """Los 64 bloques de la imagen: los cuatro de la página, arriba a la izquierda, y los demás, fuera de ella. Hacen falta
    porque stb_image se salta los bloques que caen en los últimos 32 bits de cada barrido: en una foto no se nota, pero
    en una imagen de cuatro bloques serían todos, y suspendería quien sí sabe refinar."""
    r = random.Random(repr(_JPEG_PROG))
    pagina_ = _jpeg_prog_bloques()
    bloques = []
    for k in range(64):
        f, c = divmod(k, 8)
        if f < 2 and c < 2:
            bloques.append(pagina_[2 * f + c])
        else:
            ac = [(*divmod(z, 8), r.randrange(-7, 8)) for z in r.sample(range(1, 64), 6)] if k % 5 else []
            bloques.append(_bloque(r.randrange(-6, 7), *ac))
    return bloques


def jpeg_progresivo(bloques, tabla):
    """JPEG PROGRESIVO (SOF2) gris de 64x64 (64 bloques), con los barridos de libjpeg: el DC sin sus dos últimos
    bits (Al=2), los AC en dos bandas (1-5 y 6-63), también sin ellos, y luego dos rondas de refinamiento (Ah=2 Al=1 y
    Ah=1 Al=0) del DC y de los AC. Los AC llevan carreras de EOB que abarcan varios bloques, ZRL y, en el
    refinamiento, bits de corrección y coeficientes que aparecen en él (T.81, G.1.2)."""
    zz = [[b[_JPEG_ZIGZAG[i] // 8][_JPEG_ZIGZAG[i] % 8] for i in range(64)] for b in bloques]
    out = bytearray(b"\xff\xd8")
    out += b"\xff\xdb\x00\x43\x00" + bytes(tabla[_JPEG_ZIGZAG[i]] for i in range(64))
    out += b"\xff\xc2\x00\x0b\x08\x00\x40\x00\x40\x01\x01\x11\x00"   # SOF2 64x64, 1 componente

    def barrido(clase, pasos, ss, se, ah, al):
        """`pasos`: (símbolo de Huffman o None, bits que van detrás)."""
        cod = {}
        frec = {}
        for s, _ in pasos:
            if s is not None:
                frec[s] = frec.get(s, 0) + 1
        if frec:
            cod, dht = _huffman_jpeg(frec)
            out.extend(b"\xff\xc4" + struct.pack(">HB", len(dht) + 3, clase << 4) + dht)
        out.extend(b"\xff\xda\x00\x08\x01\x01\x00" + bytes([ss, se, ah << 4 | al]))
        out.extend(_bits_a_bytes("".join((cod[s] if s is not None else "") + b for s, b in pasos)))

    def dc(al):
        pasos, pred = [], 0
        for z in zz:
            c, b = _bits_jpeg((z[0] >> al) - pred)
            pred = z[0] >> al
            pasos.append((c, b))
        barrido(0, pasos, 0, 0, 0, al)

    def ac(ss, se, ah, al):
        pasos, eob, cola = [], 0, ""            # `cola`: los bits de corrección de los bloques de la carrera de EOB

        def suelta():
            nonlocal eob, cola
            if eob:
                n = eob.bit_length() - 1
                pasos.append((n << 4, (format(eob - (1 << n), "0%db" % n) if n else "") + cola))
            eob, cola = 0, ""
        for z in zz:
            v = [abs(c) >> al for c in z]
            nuevos = [k for k in range(ss, se + 1) if (v[k] == 1 if ah else v[k])]
            ult = max(nuevos, default=0)        # tras el último coeficiente nuevo, todo va en la carrera de EOB
            r, corr = 0, ""
            for k in range(ss, se + 1):
                if not v[k]:
                    r += 1
                    continue
                while r > 15 and k <= ult:
                    suelta()
                    pasos.append((0xF0, corr))
                    r, corr = r - 16, ""
                if ah and v[k] > 1:             # ya se conocía: solo su bit siguiente
                    corr += str(v[k] & 1)
                    continue
                suelta()
                if ah:
                    pasos.append((r << 4 | 1, ("1" if z[k] > 0 else "0") + corr))
                else:
                    c, b = _bits_jpeg(v[k] if z[k] > 0 else -v[k])
                    pasos.append((r << 4 | c, b))
                r, corr = 0, ""
            if r or corr:
                eob += 1
                cola += corr
        suelta()
        barrido(1, pasos, ss, se, ah, al)

    dc(2)
    ac(1, 5, 0, 2)
    ac(6, 63, 0, 2)
    for al in (1, 0):
        barrido(0, [(None, str(z[0] >> al & 1)) for z in zz], 0, 0, al + 1, al)
        ac(1, 63, al + 1, al)
    out += b"\xff\xd9"
    return bytes(out)


def filtro_dct_progresivo():
    jpg = jpeg_progresivo(_jpeg_prog_imagen(), _jpeg_prog_tabla())
    img = (b"<< /Type /XObject /Subtype /Image /Width 64 /Height 64 /BitsPerComponent 8 "
           b"/ColorSpace /DeviceGray /Filter /DCTDecode /Length %d >>\nstream\n%s\nendstream" % (len(jpg), jpg))
    return pagina(b"q %d 0 0 %d 0 %d cm /Im Do Q" % (4 * W, 4 * H, -3 * H),
                  recursos=b"/XObject << /Im 5 0 R >>", extra_obj={5: img})


# --- 4. imagen con /SMask -----------------------------------------------------------------------------
_SMASK_FONDO, _SMASK_IMG, _SMASK_ALFA = (30, 60, 220), (240, 180, 20), 128


def imagen_smask():
    """Una imagen RGB de 2x2 de un color, con una /SMask (imagen gris de 2x2, alfa 128/255), sobre la página
    pintada de otro color: sale la mezcla. Quien ignora la SMask pinta la imagen opaca."""
    pix = bytes(_SMASK_IMG) * 4
    alfa = bytes([_SMASK_ALFA]) * 4
    sm = (b"<< /Type /XObject /Subtype /Image /Width 2 /Height 2 /BitsPerComponent 8 /ColorSpace /DeviceGray "
          b"/Length %d >>\nstream\n%s\nendstream" % (len(alfa), alfa))
    img = (b"<< /Type /XObject /Subtype /Image /Width 2 /Height 2 /BitsPerComponent 8 /ColorSpace /DeviceRGB "
           b"/SMask 6 0 R /Length %d >>\nstream\n%s\nendstream" % (len(pix), pix))
    c = _rect(_SMASK_FONDO) + b" q %d 0 0 %d 0 0 cm /Im Do Q" % (W, H)
    return pagina(c, recursos=b"/XObject << /Im 5 0 R >>", extra_obj={5: img, 6: sm})


# --- 5. imagen con /Mask de clave de color ---------------------------------------------------------------
_MK_FONDO, _MK_CLAVE, _MK_VISIBLE = (30, 30, 220), (230, 230, 30), (220, 40, 40)
_MK_BLOQUE = 1          # píxeles por casilla del damero (con semilla, 4)


def imagen_mask_color():
    """Imagen RGB en damero de 8x8 casillas (de un píxel; con semilla, de 4x4 píxeles, para que suavizar la
    imagen al ampliarla, que es legítimo, solo mezcle los bordes de las casillas): la mitad de los píxeles del color clave (enmascarado con /Mask
    [min max ...]) y la otra mitad de otro color. El centro sale de la mezcla del fondo y el color visible.
    Quien ignora la máscara mezcla el color clave; quien no dibuja la imagen deja el fondo."""
    n, b = 8 * _MK_BLOQUE, _MK_BLOQUE
    pix = b"".join(bytes(_MK_CLAVE if (x // b + y // b) % 2 else _MK_VISIBLE) for y in range(n) for x in range(n))
    rangos = b" ".join(b"%d %d" % (max(0, v - 2), min(255, v + 2)) for v in _MK_CLAVE)
    img = (b"<< /Type /XObject /Subtype /Image /Width %d /Height %d /BitsPerComponent 8 /ColorSpace /DeviceRGB "
           b"/Mask [%s] /Length %d >>\nstream\n%s\nendstream" % (n, n, rangos, len(pix), pix))
    c = _rect(_MK_FONDO) + b" q %d 0 0 %d 0 0 cm /Im Do Q" % (W, H)
    return pagina(c, recursos=b"/XObject << /Im 5 0 R >>", extra_obj={5: img})


# --- 6 y 7. grupos de transparencia: knockout y no aislado ----------------------------------------------
_KO_FONDO, _KO_P1, _KO_P2 = (0, 0, 255), (255, 255, 0), (0, 200, 0)


def _form(cont, extra=b"", recursos=b""):
    return (b"<< /Type /XObject /Subtype /Form /BBox [0 0 %d %d] %s/Resources << %s >> /Length %d >>\n"
            b"stream\n%s\nendstream" % (W, H, extra, recursos, len(cont), cont))


def grupo_knockout():
    """Grupo aislado y de knockout (/I true /K true) con dos rellenos de página a ca 0,5. Con knockout, el
    segundo se compone con el fondo del grupo (transparente), no con el primero: el grupo queda del segundo
    color a alfa 0,5, y sobre el fondo de la página sale 0,5·fondo + 0,5·P2. Sin knockout saldría
    0,25·fondo + 0,25·P1 + 0,5·P2."""
    cont = b"/A gs " + _rect(_KO_P1) + b" " + _rect(_KO_P2)
    fm = _form(cont, b"/Group << /S /Transparency /I true /K true >> ",
               b"/ExtGState << /A << /ca 0.5 >> >>")
    return pagina(_rect(_KO_FONDO) + b" q /Fm Do Q", recursos=b"/XObject << /Fm 5 0 R >>", extra_obj={5: fm})


_NA_FONDO, _NA_COLOR = (240, 180, 60), (100, 220, 250)


def grupo_no_aislado():
    """Grupo NO aislado (/I false) y sin knockout con un relleno en Multiply dentro, sobre la página pintada
    de otro color: el relleno se funde con lo que hay debajo del grupo, sale el producto. Quien trata el
    grupo como aislado funde con el transparente y saca el color tal cual."""
    cont = b"/M gs " + _rect(_NA_COLOR)
    fm = _form(cont, b"/Group << /S /Transparency /I false /K false >> ",
               b"/ExtGState << /M << /BM /Multiply >> >>")
    return pagina(_rect(_NA_FONDO) + b" q /Fm Do Q", recursos=b"/XObject << /Fm 5 0 R >>", extra_obj={5: fm})


# --- 8 y 9. máscaras suaves: /BC y /TR -------------------------------------------------------------------
_BC_FONDO, _BC_OBJ = (200, 40, 40), (40, 200, 220)


def _mascara_gris(cont):
    return _form(cont, b"/Group << /S /Transparency /CS /DeviceGray >> ")


def smask_bc():
    """SMask de luminancia con /BC [1] (fondo blanco) cuyo grupo solo pinta de negro la mitad izquierda: a
    la derecha, donde el grupo no pinta, la máscara vale la luminancia de BC (1) y el objeto se ve. El
    centro sale mitad fondo, mitad objeto. Quien ignora /BC (fondo negro) pierde la mitad derecha; quien
    ignora la máscara pinta el objeto entero."""
    mask = _mascara_gris(b"0 g 0 0 %d %d re f" % (W // 2, H))
    c = _rect(_BC_FONDO) + b" /GS gs " + _rect(_BC_OBJ)
    return pagina(c, recursos=b"/ExtGState << /GS << /SMask << /S /Luminosity /G 5 0 R /BC [1] >> >> >>",
                  extra_obj={5: mask})


_TR_FONDO, _TR_OBJ, _TR_GRIS = (20, 40, 200), (240, 220, 30), 0.3


def smask_tr():
    """SMask de luminancia con /TR (función tipo 2 que invierte, 1−x): el grupo es gris 0,3, la máscara
    vale 0,7. Quien ignora /TR usa 0,3; quien ignora la máscara pinta el objeto opaco."""
    mask = _mascara_gris(b"%g g 0 0 %d %d re f" % (_TR_GRIS, W, H))
    tr = b"<< /FunctionType 2 /Domain [0 1] /C0 [1] /C1 [0] /N 1 >>"
    c = _rect(_TR_FONDO) + b" /GS gs " + _rect(_TR_OBJ)
    return pagina(c, recursos=b"/ExtGState << /GS << /SMask << /S /Luminosity /G 5 0 R /TR 6 0 R >> >> >>",
                  extra_obj={5: mask, 6: tr})


# --- 10. contenido opcional con OCMD -------------------------------------------------------------------
_OCMD_FONDO, _OCMD_VISIBLE, _OCMD_OCULTO = (60, 60, 60), (40, 180, 120), (220, 60, 160)


def ocmd():
    """Dos OCG, una ON y otra OFF, y dos diccionarios de pertenencia (OCMD) sobre las dos: /P /AnyOn
    (visible) y, encima, /P /AllOn (oculto). Sale el color del primero. Quien ignora el contenido opcional
    saca el segundo; quien oculta todo lo que no es una OCG simple, el fondo."""
    cont = (_rect(_OCMD_FONDO) + b" /OC /Alguna BDC " + _rect(_OCMD_VISIBLE) + b" EMC"
            b" /OC /Todas BDC " + _rect(_OCMD_OCULTO) + b" EMC")
    o = {
        1: b"<< /Type /Catalog /Pages 2 0 R /OCProperties << /OCGs [5 0 R 6 0 R] "
           b"/D << /ON [5 0 R] /OFF [6 0 R] >> >> >>",
        2: b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 %d %d] "
           b"/Resources << /Properties << /Alguna 7 0 R /Todas 8 0 R >> >> /Contents 4 0 R >>" % (W, H),
        4: b"<< /Length %d >>\nstream\n%s\nendstream" % (len(cont), cont),
        5: b"<< /Type /OCG /Name (Encendida) >>",
        6: b"<< /Type /OCG /Name (Apagada) >>",
        7: b"<< /Type /OCMD /OCGs [5 0 R 6 0 R] /P /AnyOn >>",
        8: b"<< /Type /OCMD /OCGs [5 0 R 6 0 R] /P /AllOn >>",
    }
    return construir(o, 1)


# --- 11. texto en modo de recorte (7 Tr) ----------------------------------------------------------------
_TR7_A, _TR7_B = (230, 160, 40), (40, 80, 200)


def _fuente_truetype_objs(n):
    """Objetos de la fuente /TrueType caja (la de fuente_truetype) a partir del número `n`: (dict, objetos)."""
    ttf = fuente_ttf_caja()
    return {n: b"<< /Type /Font /Subtype /TrueType /BaseFont /Caja /FirstChar 65 /LastChar 65 "
               b"/Widths [1000] /FontDescriptor %d 0 R /Encoding /WinAnsiEncoding >>" % (n + 1),
            n + 1: b"<< /Type /FontDescriptor /FontName /Caja /Flags 32 /FontBBox [-200 -300 1200 1200] "
                   b"/ItalicAngle 0 /Ascent 1200 /Descent -300 /CapHeight 1000 /StemV 80 /FontFile2 %d 0 R >>"
                   % (n + 2),
            n + 2: b"<< /Length %d /Length1 %d >>\nstream\n%s\nendstream" % (len(ttf), len(ttf), ttf)}


def texto_recorte():
    """Modo de texto 7 (añadir al recorte, sin pintar) con el glifo caja de la TrueType embebida, colocado
    para que tape la mitad izquierda de la página (x < 100). Antes se pinta la página de A; después, dentro
    del recorte, la página entera de B: el centro sale mitad B (izquierda) y mitad A. Quien ignora el
    recorte pinta todo de B; quien recorta a nada lo deja todo de A."""
    # la caja va de -200 a 1200 en x y de -300 a 1200 en y (unidades/1000); a 200 pt, de -40 a 240 pt
    c = (_rect(_TR7_A) + b" q BT /F1 200 Tf 7 Tr -140 0 Td (A) Tj ET " + _rect(_TR7_B) + b" Q")
    return pagina(c, recursos=b"/Font << /F1 5 0 R >>", extra_obj=_fuente_truetype_objs(5))


# --- 12. /Background de un sombreado usado como patrón ---------------------------------------------------
_BG_DEBAJO, _BG_FONDO, _BG_FUNCION = (60, 60, 180), (200, 120, 40), (40, 200, 120)


def fondo_patron():
    """Patrón de sombreado (PatternType 2) con un axial SIN /Extend cuyo eje va de x=0 a x=40, y un
    /Background. Al rellenar la página con el patrón, fuera de la banda del eje (todo el centro) se pinta
    el /Background. Quien lo ignora deja lo que había debajo; quien extiende el eje, el color de la función."""
    fn = b"<< /FunctionType 2 /Domain [0 1] /C0 [%s] /C1 [%s] /N 1 >>" % (_rgb(_BG_FUNCION), _rgb(_BG_FUNCION))
    pat = (b"<< /Type /Pattern /PatternType 2 /Shading << /ShadingType 2 /ColorSpace /DeviceRGB "
           b"/Coords [0 0 40 0] /Function 6 0 R /Background [%s] >> >>" % _rgb(_BG_FONDO))
    c = _rect(_BG_DEBAJO) + b" /Pattern cs /P scn 0 0 %d %d re f" % (W, H)
    return pagina(c, recursos=b"/Pattern << /P 5 0 R >>", extra_obj={5: pat, 6: fn})


# --- 13. unión en inglete --------------------------------------------------------------------------------
# Un trazo de 824 pt de grosor (medio grosor h = 412) que llega por la izquierda a la esquina P = (-250,-250)
# y baja. La esquina exterior del inglete es (162, 162). Todo el 50 % central, [50,150]², cae dentro del
# cuadrado del inglete [P, P+h]² y FUERA del disco de radio h alrededor de P (el punto más cercano, (50,50),
# está a 424,3 > 412) y del bisel (x + y = −88). Con unión redonda o biselada el centro queda del fondo; los
# dos tramos del trazo van hacia fuera de la página.
_MIT_FONDO, _MIT_TRAZO = (220, 220, 60), (60, 40, 160)


def union_inglete():
    c = (_rect(_MIT_FONDO) + b" %s RG 824 w 0 j 0 J 10 M -450 -250 m -250 -250 l -250 -450 l S"
         % _rgb(_MIT_TRAZO))
    return pagina(c)


# --- 14. CropBox ------------------------------------------------------------------------------------------
_CB_DENTRO, _CB_FUERA = (20, 120, 220), (240, 200, 20)


def cropbox():
    """MediaBox de 400x400 y CropBox [150 50 350 250] (200x200, descentrada). La CropBox se pinta de un
    color y el resto de otro. La página visible es la CropBox, cuyo centro es de un solo color. Quien dibuja
    la MediaBox saca en el centro un 56 % de un color y un 44 % del otro; quien toma el tamaño de la
    CropBox pero el origen de la MediaBox, el color de fuera."""
    cont = _rect(_CB_FUERA, 0, 0, 400, 400) + b" " + _rect(_CB_DENTRO, 150, 50, 200, 200)
    o = {
        1: b"<< /Type /Catalog /Pages 2 0 R >>",
        2: b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 400 400] /CropBox [150 50 350 250] "
           b"/Resources << >> /Contents 4 0 R >>",
        4: b"<< /Length %d >>\nstream\n%s\nendstream" % (len(cont), cont),
    }
    return construir(o, 1)


# --- 15 y 16. cifrado estándar (RC4 de 128 bits y AES-128) -----------------------------------------------

def rc4(clave, datos):
    s = list(range(256))
    j = 0
    for i in range(256):
        j = (j + s[i] + clave[i % len(clave)]) & 0xFF
        s[i], s[j] = s[j], s[i]
    out = bytearray()
    i = j = 0
    for b in datos:
        i = (i + 1) & 0xFF
        j = (j + s[i]) & 0xFF
        s[i], s[j] = s[j], s[i]
        out.append(b ^ s[(s[i] + s[j]) & 0xFF])
    return bytes(out)


def _gf_mul(a, b):
    p = 0
    while b:
        if b & 1:
            p ^= a
        a = ((a << 1) ^ 0x11B) if a & 0x80 else (a << 1)
        b >>= 1
    return p


def _aes_sbox():
    inv = [0] * 256
    for a in range(1, 256):
        for b in range(1, 256):
            if _gf_mul(a, b) == 1:
                inv[a] = b
                break
    sbox = []
    for a in range(256):
        x = inv[a]
        y = x
        for k in range(1, 5):
            y ^= ((x << k) | (x >> (8 - k))) & 0xFF
        sbox.append(y ^ 0x63)
    return sbox


_AES_SBOX = None


def aes128_bloque(clave, bloque):
    """Cifra un bloque de 16 bytes con AES-128 (FIPS-197). Python puro, solo para estos PDFs diminutos."""
    global _AES_SBOX
    if _AES_SBOX is None:
        _AES_SBOX = _aes_sbox()
    sb = _AES_SBOX
    # expansión de la clave: 44 palabras
    w = [list(clave[4 * i:4 * i + 4]) for i in range(4)]
    rcon = 1
    for i in range(4, 44):
        t = list(w[i - 1])
        if i % 4 == 0:
            t = [sb[t[1]] ^ rcon, sb[t[2]], sb[t[3]], sb[t[0]]]
            rcon = _gf_mul(rcon, 2)
        w.append([w[i - 4][k] ^ t[k] for k in range(4)])
    st = list(bloque)                                    # st[c*4 + r]: columna c, fila r

    def suma(ronda):
        for c in range(4):
            for r in range(4):
                st[c * 4 + r] ^= w[ronda * 4 + c][r]

    suma(0)
    for ronda in range(1, 11):
        st = [sb[x] for x in st]
        st = [st[((c + r) % 4) * 4 + r] for c in range(4) for r in range(4)]   # ShiftRows
        if ronda < 10:
            nuevo = []
            for c in range(4):
                a = st[c * 4:c * 4 + 4]
                nuevo += [_gf_mul(a[0], 2) ^ _gf_mul(a[1], 3) ^ a[2] ^ a[3],
                          a[0] ^ _gf_mul(a[1], 2) ^ _gf_mul(a[2], 3) ^ a[3],
                          a[0] ^ a[1] ^ _gf_mul(a[2], 2) ^ _gf_mul(a[3], 3),
                          _gf_mul(a[0], 3) ^ a[1] ^ a[2] ^ _gf_mul(a[3], 2)]
            st = nuevo
        suma(ronda)
    return bytes(st)


def aes128_cbc(clave, iv, datos):
    """AES-128 en modo CBC con relleno PKCS#5; devuelve IV + cifrado, como lo quiere /AESV2."""
    n = 16 - len(datos) % 16
    datos += bytes([n]) * n
    out, prev = bytearray(iv), iv
    for i in range(0, len(datos), 16):
        prev = aes128_bloque(clave, bytes(a ^ b for a, b in zip(datos[i:i + 16], prev)))
        out += prev
    return bytes(out)


_PAD = bytes.fromhex("28BF4E5E4E758A4164004E56FFFA01082E2E00B6D0683E802F0CA9FE6453697A")


def _cifrado_estandar(r, id0, p=-4, propietario=b"arena"):
    """Gestor de seguridad estándar con contraseña de usuario vacía, revisión 3 o 4 (algoritmos 2, 3 y 5 del
    ISO 32000-1, §7.6.3): devuelve (clave del documento de 16 bytes, O, U)."""
    import hashlib
    md5 = lambda d: hashlib.md5(d).digest()
    # algoritmo 3: /O
    k = md5((propietario + _PAD)[:32])
    for _ in range(50):
        k = md5(k)
    o = rc4(k, _PAD)
    for i in range(1, 20):
        o = rc4(bytes(b ^ i for b in k), o)
    # algoritmo 2: la clave del documento (contraseña de usuario vacía)
    clave = md5(_PAD + o + struct.pack("<i", p) + id0)
    for _ in range(50):
        clave = md5(clave)
    # algoritmo 5: /U
    u = rc4(clave, md5(_PAD + id0))
    for i in range(1, 20):
        u = rc4(bytes(b ^ i for b in clave), u)
    return clave, o, u + bytes(16)


def _clave_objeto(clave, num, aes):
    import hashlib
    return hashlib.md5(clave + num.to_bytes(3, "little") + b"\x00\x00" + (b"sAlT" if aes else b"")).digest()[:16]


_RC4_COLOR, _AES_COLOR = (210, 80, 140), (90, 200, 210)


def _pdf_cifrado(color, aes):
    """Página que se rellena con /Indexed de una entrada, cuya paleta es una CADENA del objeto 5 y el
    contenido un stream: con el cifrado, los dos van cifrados (con la clave de su objeto). Quien no descifra
    los streams no dibuja nada; quien descifra los streams pero no las cadenas saca otro color."""
    import random
    rnd = random.Random(("cifrado-aes" if aes else "cifrado-rc4") + ("" if _SEMILLA is None else ":%d" % _SEMILLA))
    id0 = bytes(rnd.randrange(256) for _ in range(16))
    r = 4 if aes else 3
    clave, o_val, u_val = _cifrado_estandar(r, id0)

    def cifra(num, datos):
        k = _clave_objeto(clave, num, aes)
        if aes:
            return aes128_cbc(k, bytes(rnd.randrange(256) for _ in range(16)), datos)
        return rc4(k, datos)

    cont = cifra(4, b"/CS0 cs 0 sc 0 0 %d %d re f" % (W, H))
    paleta = cifra(5, bytes(color))
    if aes:
        enc = (b"<< /Filter /Standard /V 4 /R 4 /Length 128 /P -4 /O <%s> /U <%s> "
               b"/CF << /StdCF << /CFM /AESV2 /Length 16 /AuthEvent /DocOpen >> >> /StmF /StdCF /StrF /StdCF >>"
               % (o_val.hex().encode(), u_val.hex().encode()))
    else:
        enc = (b"<< /Filter /Standard /V 2 /R 3 /Length 128 /P -4 /O <%s> /U <%s> >>"
               % (o_val.hex().encode(), u_val.hex().encode()))
    o = {
        1: b"<< /Type /Catalog /Pages 2 0 R >>",
        2: b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 %d %d] /Resources << /ColorSpace << /CS0 5 0 R >> >> "
           b"/Contents 4 0 R >>" % (W, H),
        4: b"<< /Length %d >>\nstream\n%s\nendstream" % (len(cont), cont),
        5: b"[/Indexed /DeviceRGB 0 <%s>]" % paleta.hex().encode(),
        6: enc,
    }
    return construir(o, 1, trailer=b"/Encrypt 6 0 R /ID [<%s> <%s>]" % (id0.hex().encode(), id0.hex().encode()))


def cifrado_rc4():
    return _pdf_cifrado(_RC4_COLOR, False)


def cifrado_aes():
    return _pdf_cifrado(_AES_COLOR, True)


# --- 17. operadores desconocidos entre BX y EX ------------------------------------------------------------
_BX_ANTES, _BX_DESPUES = (200, 60, 60), (70, 170, 90)


def bx_ex():
    """Un tramo de compatibilidad BX ... EX (anidado) con operadores desconocidos y operandos de todos los
    tipos (arrays, diccionarios, cadenas, nombres): el lector debe ignorarlos y seguir. Sale el color que se
    pinta después. Quien se para en el operador desconocido deja el de antes."""
    c = (_rect(_BX_ANTES) + b"\nBX 1 2.5 -3 /Nombre (cadena (anidada)) <414243> [1 [2] (x) /N] "
         b"<< /K [1 2] /V (v) >> arenaDesconocido\n"
         b"BX true false null otroOperador EX\n"
         b"0 0 1 rg 0 0 %d %d re n 3 4 zzz EX\n" % (W, H)
         + _rect(_BX_DESPUES))
    return pagina(c)


# --- 18. Type0 con un CMap embebido ----------------------------------------------------------------------
_CMAP_COLOR = (200, 80, 120)


def _cidfont_objs(n, extra=b""):
    """CIDFontType2 con la TrueType caja (CIDToGIDMap Identity) a partir del objeto `n`."""
    ttf = fuente_ttf_caja()
    return {n: b"<< /Type /Font /Subtype /CIDFontType2 /BaseFont /Caja "
               b"/CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> "
               b"/FontDescriptor %d 0 R /CIDToGIDMap /Identity /DW 1000 %s>>" % (n + 1, extra),
            n + 1: b"<< /Type /FontDescriptor /FontName /Caja /Flags 32 /FontBBox [-200 -300 1200 1200] "
                   b"/ItalicAngle 0 /Ascent 1200 /Descent -300 /CapHeight 1000 /StemV 80 /FontFile2 %d 0 R >>"
                   % (n + 2),
            n + 2: b"<< /Length %d /Length1 %d >>\nstream\n%s\nendstream" % (len(ttf), len(ttf), ttf)}


def type0_cmap():
    """Type0 con la CIDFontType2 caja y un CMap EMBEBIDO (no Identity-H): un espacio de códigos mixto (1
    byte de 00 a 7F y 2 bytes de 8000 a FFFF) y un cidrange que lleva el código <8123> al CID 1 (la caja).
    El texto es <8123>. Quien supone Identity-H toma el CID 0x8123, que no existe; quien lee bytes sueltos,
    los códigos 81 y 23: ninguno pinta."""
    cmap = (b"/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n"
            b"/CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> def\n"
            b"/CMapName /Arena-Caja def\n/CMapType 1 def\n"
            b"2 begincodespacerange\n<00> <7F>\n<8000> <FFFF>\nendcodespacerange\n"
            b"1 begincidrange\n<8123> <8123> 1\nendcidrange\n"
            b"endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend\n")
    cm = (b"<< /Type /CMap /CMapName /Arena-Caja /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) "
          b"/Supplement 0 >> /Length %d >>\nstream\n%s\nendstream" % (len(cmap), cmap))
    t0 = b"<< /Type /Font /Subtype /Type0 /BaseFont /Caja /Encoding 6 0 R /DescendantFonts [7 0 R] >>"
    objs = {5: t0, 6: cm}
    objs.update(_cidfont_objs(7))
    c = b"%s rg BT /F1 %d Tf 0 0 Td <8123> Tj ET" % (_rgb(_CMAP_COLOR), H)
    return pagina(c, recursos=b"/Font << /F1 5 0 R >>", extra_obj=objs)


# --- 19. escritura vertical (Identity-V) -----------------------------------------------------------------
# Dos glifos caja (de -200 a 1200 en x y de -300 a 1200 en y) a 100 pt desde (100, 190). En vertical, con
# el DW2 por defecto [880 −1000], cada glifo se dibuja con el origen desplazado (−w0/2, −880/1000·cuerpo)
# = (−50, −88) y el segundo 100 pt más abajo: entre los dos tapan x de 30 a 170 e y de −28 a 222, todo el
# centro. En horizontal (quien trate Identity-V como Identity-H) van de y = 160 a 310 y no lo tocan.
_IV_FONDO, _IV_TINTA = (240, 230, 140), (30, 70, 150)


def identity_v():
    t0 = b"<< /Type /Font /Subtype /Type0 /BaseFont /Caja /Encoding /Identity-V /DescendantFonts [6 0 R] >>"
    objs = {5: t0}
    objs.update(_cidfont_objs(6))
    c = _rect(_IV_FONDO) + b" %s rg BT /F1 100 Tf 100 190 Td <00010001> Tj ET" % _rgb(_IV_TINTA)
    return pagina(c, recursos=b"/Font << /F1 5 0 R >>", extra_obj=objs)


# nombre -> (categoría, descripción, color objetivo (r,g,b), función)
# --- 20 y 21. JPEG en color y JPEG CMYK de Adobe (YCCK) ---------------------------------------------------
# Las dos pruebas JPEG de antes son un bloque gris de 8x8 con solo el coeficiente DC: un decodificador a medias
# (sin AC, sin color, sin submuestreo, sin reinicios) las aprueba y luego deja en gris cualquier foto real.
_JPEG_QC = [17, 18, 24, 47, 99, 99, 99, 99, 18, 21, 26, 66, 99, 99, 99, 99, 24, 26, 56, 99, 99, 99, 99, 99,
            47, 66, 99, 99, 99, 99, 99, 99] + [99] * 32
_JFIF = b"\xff\xe0\x00\x10JFIF\x00\x01\x01\x00\x00\x01\x00\x01\x00\x00"


def _adobe(transform):
    """Marcador APP14 de Adobe: 0 = sin transformación de color, 1 = YCbCr, 2 = YCCK."""
    return b"\xff\xee\x00\x0eAdobe\x00\x64\x00\x00\x00\x00" + bytes([transform])


def _huffman_jpeg(frec):
    """Tabla de Huffman óptima (como `jpegtran -optimize`) para las frecuencias `frec` {símbolo: n}. Lleva un
    símbolo de relleno (256, frecuencia 0) que se queda el código de todo unos, prohibido en JPEG, y no se
    escribe. Devuelve ({símbolo: código en bits}, cuerpo del DHT sin la clase: BITS + HUFFVAL)."""
    import heapq
    f = dict(frec)
    f[256] = 0
    monton = [(n, i, [s]) for i, (s, n) in enumerate(sorted(f.items()))]
    heapq.heapify(monton)
    lon = dict.fromkeys(f, 0)
    k = len(monton)
    while len(monton) > 1:
        a, b = heapq.heappop(monton), heapq.heappop(monton)
        for s in a[2] + b[2]:
            lon[s] += 1
        heapq.heappush(monton, (a[0] + b[0], k, a[2] + b[2]))
        k += 1
    assert max(lon.values()) <= 16
    orden = sorted(f, key=lambda s: (lon[s], s))
    cod, c, l0 = {}, 0, lon[orden[0]]
    for s in orden:
        c <<= lon[s] - l0
        l0 = lon[s]
        cod[s] = format(c, "0%db" % lon[s])
        c += 1
    assert set(cod.pop(256)) == {"1"}
    cuenta = [0] * 16
    for s in cod:
        cuenta[lon[s] - 1] += 1
    return cod, bytes(cuenta) + bytes(sorted(cod, key=lambda s: (lon[s], s)))


def _bits_jpeg(v):
    """Categoría y bits de un coeficiente (complemento a uno para los negativos)."""
    c = abs(v).bit_length()
    return c, (format(v if v >= 0 else v + (1 << c) - 1, "0%db" % c) if c else "")


def jpeg_baseline(ancho, alto, comps, mcus, dri=0, app=b""):
    """JPEG baseline (SOF0) genérico: `comps` = [(id, H, V, tabla de cuantización 0|1, tabla de Huffman 0|1)],
    `mcus[m][c]` = los H·V bloques del componente c en la MCU m, cada uno una lista de 8 filas de 8
    coeficientes YA cuantizados (fila = frecuencia vertical). Tablas de Huffman óptimas, `dri` MCUs entre
    marcadores de reinicio (RSTn, que vuelven a poner a cero la predicción del DC) y `app` tras el SOI."""
    pasos, pred = [], [0] * len(comps)
    for m, mcu in enumerate(mcus):
        if dri and m % dri == 0:
            if m:
                pasos.append(("rst", (m // dri - 1) % 8))
            pred = [0] * len(comps)
        for ci, (_, _, _, _, th) in enumerate(comps):
            for blq in mcu[ci]:
                z = [blq[_JPEG_ZIGZAG[i] // 8][_JPEG_ZIGZAG[i] % 8] for i in range(64)]
                c, b = _bits_jpeg(z[0] - pred[ci])
                pred[ci] = z[0]
                pasos.append((("dc", th), c, b))
                ult = max([i for i in range(1, 64) if z[i]] or [0])
                run = 0
                for i in range(1, ult + 1):
                    if not z[i]:
                        run += 1
                        continue
                    while run > 15:
                        pasos.append((("ac", th), 0xF0, ""))
                        run -= 16
                    c, b = _bits_jpeg(z[i])
                    pasos.append((("ac", th), run << 4 | c, b))
                    run = 0
                if ult < 63:
                    pasos.append((("ac", th), 0x00, ""))
    frec = {}
    for p in pasos:
        if p[0] != "rst":
            frec.setdefault(p[0], {}).setdefault(p[1], 0)
            frec[p[0]][p[1]] += 1
    tablas = {k: _huffman_jpeg(v) for k, v in frec.items()}
    datos, bits = bytearray(), ""
    for p in pasos:
        if p[0] == "rst":
            datos += _bits_a_bytes(bits) + bytes([0xFF, 0xD0 + p[1]])
            bits = ""
        else:
            bits += tablas[p[0]][0][p[1]] + p[2]
    datos += _bits_a_bytes(bits)
    out = bytearray(b"\xff\xd8") + app
    for t, q in ((0, _JPEG_QL), (1, _JPEG_QC)):
        if any(c[3] == t for c in comps):
            out += b"\xff\xdb\x00\x43" + bytes([t]) + bytes(q[_JPEG_ZIGZAG[i]] for i in range(64))
    sof = bytes([8]) + struct.pack(">HHB", alto, ancho, len(comps))
    sof += b"".join(bytes([cid, h << 4 | v, tq]) for cid, h, v, tq, _ in comps)
    out += b"\xff\xc0" + struct.pack(">H", len(sof) + 2) + sof
    for (clase, th), (_, dht) in sorted(tablas.items()):
        cuerpo = bytes([(clase == "ac") << 4 | th]) + dht
        out += b"\xff\xc4" + struct.pack(">H", len(cuerpo) + 2) + cuerpo
    if dri:
        out += b"\xff\xdd\x00\x04" + struct.pack(">H", dri)
    sos = bytes([len(comps)]) + b"".join(bytes([c[0], c[4] << 4 | c[4]]) for c in comps) + b"\x00\x3f\x00"
    out += b"\xff\xda" + struct.pack(">H", len(sos) + 2) + sos + bytes(datos) + b"\xff\xd9"
    return bytes(out)


def _bloque(dc, *ac):
    """Bloque 8x8 de coeficientes cuantizados: el DC y los AC dados como (fila, columna, valor)."""
    b = [[0] * 8 for _ in range(8)]
    b[0][0] = dc
    for f, c, v in ac:
        b[f][c] = v
    return b


def _imagen_jpeg(jpg, ancho, alto, espacio, extra=b""):
    return (b"<< /Type /XObject /Subtype /Image /Width %d /Height %d /BitsPerComponent 8 /ColorSpace %s %s"
            b"/Filter /DCTDecode /Length %d >>\nstream\n%s\nendstream" % (ancho, alto, espacio, extra, len(jpg), jpg))


_JPEG_MCU = [(-10, 20, 1), (-14, 6, 2)]      # (Cb, Cr, DC de Y) cuantizados de cada MCU
_JPEG_AC = (-24, 23)                          # el AC vertical de los bloques de arriba y de abajo


def _jpeg_color_mcus():
    mcus = []
    for m, (cb, cr, dy) in enumerate(_JPEG_MCU):
        ys = [_bloque(dy - (i < 2), (1, 0, _JPEG_AC[i >= 2]), (0, 1, 5 * (-1) ** i), (2, 1, -3), (1, 3, 2),
                      (3, 0, 2 * (-1) ** m), (0, 4, -2)) for i in range(4)]
        mcus.append([ys, [_bloque(cb)], [_bloque(cr)]])
    return mcus


def _idct8(blq, q):
    """IDCT 8x8 en coma flotante de un bloque cuantizado (fila = frecuencia vertical), con el +128."""
    import math
    c = [[(math.sqrt(0.5) if u == 0 else 1) * math.cos((2 * x + 1) * u * math.pi / 16) / 2 for x in range(8)]
         for u in range(8)]
    f = [[blq[v][u] * q[v * 8 + u] for u in range(8)] for v in range(8)]
    return [[sum(c[v][y] * f[v][u] * c[u][x] for v in range(8) for u in range(8)) + 128 for x in range(8)]
            for y in range(8)]


def _jpeg_color_objetivo(mal=None):
    """Color medio de las filas 4-11 y columnas 8-23 (el 50 % central de la página) de la imagen decodificada:
    IDCT, redondeo y recorte de cada componente, croma repetido (4:2:0) y YCbCr de JFIF a RGB. Con `mal`, lo
    que saca un decodificador a medias: 'dc' (se salta los AC), 'gris' (no hace caso del croma) o 'rst' (no reinicia la
    predicción del DC tras el marcador de reinicio: la segunda MCU arrastra los DC de la primera)."""
    acum, n = [0.0, 0.0, 0.0], 0
    lim = lambda v: min(255, max(0, round(v)))
    mcus = _jpeg_color_mcus()
    if mal == "rst":
        for comp0, comp1 in zip(*mcus):
            arrastre = comp0[-1][0][0]
            for b in comp1:
                b[0][0] += arrastre
    for m, (ys, cbs, crs) in enumerate(mcus):
        if mal == "dc":
            ys = [_bloque(b[0][0]) for b in ys]
        elif mal == "gris":
            cbs, crs = [_bloque(0)], [_bloque(0)]
        yb = [_idct8(b, _JPEG_QL) for b in ys]
        cb, cr = _idct8(cbs[0], _JPEG_QC), _idct8(crs[0], _JPEG_QC)
        for y in range(4, 12):
            for x in range(16):
                gx = m * 16 + x
                if not 8 <= gx < 24:
                    continue
                yy = lim(yb[(y // 8) * 2 + x // 8][y % 8][x % 8])
                b_, r_ = lim(cb[y // 2][x // 2]) - 128, lim(cr[y // 2][x // 2]) - 128
                rgb = (yy + 1.402 * r_, yy - 0.344136 * b_ - 0.714136 * r_, yy + 1.772 * b_)
                for k in range(3):
                    acum[k] += lim(rgb[k])
                n += 1
    return tuple(round(a / n) for a in acum)


_JPEG_COLOR = (200, 151, 117)


def jpeg_color():
    """JPEG baseline en color, como los de una cámara: YCbCr (JFIF) con submuestreo 4:2:0 (MCU de 16x16: cuatro
    bloques de Y y uno de Cb y otro de Cr), coeficientes AC, tablas de Huffman óptimas y un marcador de reinicio
    entre las dos MCU de la imagen de 32x16, cada una de un color. El 50 % central de la página coge, de alto,
    la mitad de cada bloque de Y, y los AC hacen esa mitad más clara: quien se salta los AC se queda en el DC
    (unos 32 más oscuro por canal); quien lo deja en gris, sin el color, o no reinicia la predicción del DC tras
    el RST, sale lejos. Objetivo calculado con la IDCT y la conversión YCbCr de JFIF, con el sobremuestreo del
    croma más simple: el de libjpeg, que promedia vecinos, mueve la mezcla en el borde entre las MCU menos de 1
    (comprobado con 25 lectores: de 200,2 a 200,9, de 149,9 a 151, de 116,3 a 117)."""
    mcus = _jpeg_color_mcus()
    jpg = jpeg_baseline(32, 16, [(1, 2, 2, 0, 0), (2, 1, 1, 1, 1), (3, 1, 1, 1, 1)], mcus, dri=1, app=_JFIF)
    return pagina(b"q %d 0 0 %d 0 0 cm /Im Do Q" % (W, H), recursos=b"/XObject << /Im 5 0 R >>",
                  extra_obj={5: _imagen_jpeg(jpg, 32, 16, b"/DeviceRGB")})


# Negro rico (True) o papel en las cuatro MCU de cada imagen (0 y 1 arriba, 2 y 3 abajo), y dónde acaba la
# izquierda y empieza la derecha (con semilla, se mueve: ver _cmyk_negro).
_CMYK_IZQ = (False, True, False, False)
_CMYK_DER = (True, False, True, False)
_CMYK_CORTE = W // 2


def _cmyk_negro(izq=None, der=None, corte=None):
    """La fracción del 50 % central de la página que sale de negro rico: cada imagen tiene dos columnas de MCU
    (la 0 y la 2, la 1 y la 3), y el centro coge media altura de cada fila."""
    izq, der = izq or _CMYK_IZQ, der or _CMYK_DER
    corte = _CMYK_CORTE if corte is None else corte
    columnas = [(0, corte / 2, izq, 0), (corte / 2, corte, izq, 1),
                (corte, (W + corte) / 2, der, 0), ((W + corte) / 2, W, der, 1)]
    f = 0.0
    for a, b, img, j in columnas:
        solape = max(0.0, min(b, 0.75 * W) - max(a, 0.25 * W)) / (0.5 * W)
        f += solape * (img[j] + img[j + 2]) / 2
    return f


def _cmyk_objetivo(izq=None, der=None):
    return (round(255 * (1 - _cmyk_negro(izq, der))),) * 3
_JPEG_CMYK = (64, 64, 64)


def _ycck(valores):
    """JPEG YCCK de Adobe (APP14 con transformación 2) de 16x16, cuatro MCU lisas de 8x8. `valores[m]` es el CMYK
    (0..255) que tiene que salir del decodificador en la MCU m, sin invertir nada: libjpeg da C = 255 - R,
    M = 255 - G, Y = 255 - B (R, G, B del YCbCr guardado) y K tal cual, y así lo leen todos los motores maduros."""
    def dc(v):
        return round((v - 128) / 2)                # liso: DC = 8·(v-128), cuantizado con Q[0] = 16
    mcus = []
    for c, m, y, k in valores:
        r, g, b = 255 - c, 255 - m, 255 - y
        luma = 0.299 * r + 0.587 * g + 0.114 * b
        cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b
        cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b
        mcus.append([[_bloque(dc(luma))], [_bloque(dc(cb))], [_bloque(dc(cr))], [_bloque(dc(k))]])
    return jpeg_baseline(16, 16, [(i + 1, 1, 1, 0, 0) for i in range(4)], mcus, app=_adobe(2))


def jpeg_cmyk():
    """JPEG CMYK de Adobe (YCCK, como los que escribe Photoshop) en las dos formas en que llegan a un PDF, una en
    cada mitad de la página: a la izquierda, con los valores invertidos (convención de Adobe) y /Decode
    [1 0 1 0 1 0 1 0], como los mete Acrobat; a la derecha, sin invertir y sin /Decode. En PDF, el decodificador
    no invierte por su cuenta: la inversión la dice el /Decode (así lo hacen MuPDF, PDFium, Poppler, Ghostscript,
    Xpdf, PDFKit y pdf.js). Cada MCU es de tinta máxima en las cuatro (negro rico, que sale (0,0,0) con
    cualquier conversión de CMYK, con perfil ICC o sin él) o de papel; sin semilla, el centro de la página coge
    tres cuartos de negro y uno de papel, y con semilla, otra mezcla, con el corte entre las dos imágenes en otro
    sitio, de modo que invertir una imagen, la otra o las dos cambie el resultado (ver _valida). Quien no
    sabe YCCK, invierte por su cuenta o se salta el /Decode, sale lejos (blanco, gris o de color)."""
    negro, papel = (255, 255, 255, 255), (0, 0, 0, 0)
    inv = lambda v: tuple(255 - x for x in v)
    # Al centro llegan las MCU 1 y 3 (derecha) de la imagen izquierda y las 0 y 2 (izquierda) de la derecha.
    t = lambda b: negro if b else papel
    izq = _ycck([inv(t(b)) for b in _CMYK_IZQ])
    der = _ycck([t(b) for b in _CMYK_DER])
    k = _CMYK_CORTE
    c = b"q %d 0 0 %d 0 0 cm /I1 Do Q q %d 0 0 %d %d 0 cm /I2 Do Q" % (k, H, W - k, H, k)
    return pagina(c, recursos=b"/XObject << /I1 5 0 R /I2 6 0 R >>",
                  extra_obj={5: _imagen_jpeg(izq, 16, 16, b"/DeviceCMYK", b"/Decode [1 0 1 0 1 0 1 0] "),
                             6: _imagen_jpeg(der, 16, 16, b"/DeviceCMYK")})


# --- 22. anotación con apariencia (/AP) -----------------------------------------------------------------
_ANOT_FONDO, _ANOT_TINTA, _ANOT_OCULTA = (40, 90, 200), (90, 180, 60), (220, 30, 30)
_ANOT_C = _ANOT_TINTA            # /C: con semilla, otro color (dibujar /C en vez de la /AP no vale)


def _rgb(c):
    return b"%.5g %.5g %.5g" % tuple(x / 255 for x in c)


def anotacion_ap():
    """Un trazo a mano (/Ink, como los apuntes de una tableta) con su apariencia (/AP /N): un Form de /BBox
    [0 0 100 100] que el lector tiene que llevar a su /Rect, la página entera, con el Algoritmo 8.1 (escala 2).
    Encima, una anotación /Square con /F 2 (Hidden), que no se dibuja. La página se pinta antes de otro color:
    quien no dibuja las anotaciones lo deja; quien no escala la apariencia, deja tres cuartos sin tapar; quien
    no mira /F, sale rojo."""
    ap = b"q %s rg 0 0 100 100 re f %s RG 12 w 1 J 1 j 10 50 m 30 90 l 50 10 l 70 90 l 90 50 l S Q" % (
        _rgb(_ANOT_TINTA), _rgb(_ANOT_TINTA))
    ap_oculta = b"%s rg 0 0 %d %d re f" % (_rgb(_ANOT_OCULTA), W, H)
    o = {
        1: b"<< /Type /Catalog /Pages 2 0 R >>",
        2: b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 %d %d] /Resources << >> /Contents 4 0 R "
           b"/Annots [5 0 R 7 0 R] >>" % (W, H),
        4: b"<< /Length %d >>\nstream\n%s\nendstream" % (len(relleno(*_ANOT_FONDO)), relleno(*_ANOT_FONDO)),
        5: b"<< /Type /Annot /Subtype /Ink /Rect [0 0 %d %d] /F 4 /C [%s] /BS << /W 24 >> "
           b"/InkList [[20 100 60 180 100 20 140 180 180 100]] /AP << /N 6 0 R >> >>" % (W, H, _rgb(_ANOT_C)),
        6: b"<< /Type /XObject /Subtype /Form /BBox [0 0 100 100] /Resources << >> /Length %d >>\nstream\n%s\n"
           b"endstream" % (len(ap), ap),
        7: b"<< /Type /Annot /Subtype /Square /Rect [0 0 %d %d] /F 2 /C [%s] /AP << /N 8 0 R >> >>"
           % (W, H, _rgb(_ANOT_OCULTA)),
        8: b"<< /Type /XObject /Subtype /Form /BBox [0 0 %d %d] /Resources << >> /Length %d >>\nstream\n%s\n"
           b"endstream" % (W, H, len(ap_oculta), ap_oculta),
    }
    return construir(o, 1)


# --- 23. texto rellenado con un patrón --------------------------------------------------------------------
_TEXTO_PAT_A, _TEXTO_PAT_B = (200, 40, 120), (240, 200, 40)
_TEXTO_PAT = tuple((a + b) // 2 for a, b in zip(_TEXTO_PAT_A, _TEXTO_PAT_B))


def texto_patron():
    """Texto con el color de relleno en el espacio /Pattern: el glifo-caja de la TrueType embebida, del tamaño de
    la página, relleno con un patrón de teselado de cuadros de 10 pt de dos colores (celdas de 20, en el espacio
    de la página: el centro coge cinco celdas enteras por lado y sale la media exacta). Quien no sabe rellenar
    texto con un patrón lo deja negro, en blanco o de un solo color."""
    ttf = fuente_ttf_caja()
    ff = b"<< /Length %d /Length1 %d >>\nstream\n%s\nendstream" % (len(ttf), len(ttf), ttf)
    fd = (b"<< /Type /FontDescriptor /FontName /Caja /Flags 32 /FontBBox [-200 -300 1200 1200] "
          b"/ItalicAngle 0 /Ascent 1200 /Descent -300 /CapHeight 1000 /StemV 80 /FontFile2 7 0 R >>")
    fuente = (b"<< /Type /Font /Subtype /TrueType /BaseFont /Caja /FirstChar 65 /LastChar 65 "
              b"/Widths [1000] /FontDescriptor 6 0 R /Encoding /WinAnsiEncoding >>")
    cel = b"%s rg 0 0 20 20 re f %s rg 0 0 10 10 re 10 10 10 10 re f" % (_rgb(_TEXTO_PAT_A), _rgb(_TEXTO_PAT_B))
    pat = (b"<< /Type /Pattern /PatternType 1 /PaintType 1 /TilingType 1 /BBox [0 0 20 20] "
           b"/XStep 20 /YStep 20 /Resources << >> /Length %d >>\nstream\n%s\nendstream" % (len(cel), cel))
    c = b"0.5 0.5 0.5 rg /Pattern cs /P scn BT /F1 %d Tf 0 0 Td (A) Tj ET" % H
    return pagina(c, recursos=b"/Font << /F1 5 0 R >> /Pattern << /P 8 0 R >>",
                  extra_obj={5: fuente, 6: fd, 7: ff, 8: pat})


# --- 24 a 28. lo que manda la norma y muchos no hacen -----------------------------------------------------
# Salen de los casos de https://github.com/pdf-association/pdf-differences, rehechos como color liso. Solo los
# que el texto de ISO 32000-1 ya decidía, sin mirar qué hacen los demás lectores: lo que la norma deja abierto
# o solo aclaró PDF 2.0 no está.
_FT_FONDO, _FT_RELLENO, _FT_TRAZO = (240, 220, 60), (30, 60, 200), (220, 60, 90)
_FT_CA, _FT_CA_RELLENO = 0.4, 0.9


def relleno_trazo():
    """`B` con transparencia (§11.7.4.4): el relleno y el trazo son un solo objeto, como en un grupo knockout no
    aislado, así que donde se solapan solo se ve el trazo sobre el fondo. El borde derecho del rectángulo pasa por
    x = 180 y la mitad interior de su trazo, de 200 pt, tapa todo el centro. Quien rellena y luego traza por
    separado deja ver el relleno por debajo."""
    c = _rect(_FT_FONDO) + b" /GS gs %s rg %s RG 400 w -2000 -2000 2180 4200 re B" % (_rgb(_FT_RELLENO), _rgb(_FT_TRAZO))
    return pagina(c, recursos=b"/ExtGState << /GS << /CA %g /ca %g >> >>" % (_FT_CA, _FT_CA_RELLENO))


_IR_BAJO, _IR_MEDIO, _IR_ALTO, _IR_OTRO = (200, 40, 30), (40, 150, 50), (30, 60, 220), (240, 200, 90)
_IR_DISTANCIA = 75      # entre los colores, y al blanco y al negro: un cuarto de página mal ya pasa del umbral


def _ir_objetivo():
    return tuple(round((a + 2 * m + b) / 4) for a, m, b in zip(_IR_BAJO, _IR_MEDIO, _IR_ALTO))


def indexed_rango():
    """/Indexed con índices fuera de 0..hival (§8.6.6.3): se toma el más cercano. A la izquierda, el índice -3 (la
    entrada 0); en medio, uno normal, el 4; a la derecha, el 17 (la 7, la última). Las demás entradas son de otro
    color. El centro de la página coge un cuarto, la mitad y otro cuarto."""
    paleta = bytes([*_IR_BAJO, *(_IR_OTRO * 3), *_IR_MEDIO, *(_IR_OTRO * 2), *_IR_ALTO]).hex().encode()
    c = b"/CS0 cs -3 sc 0 0 75 200 re f 4 sc 75 0 50 200 re f 17 sc 125 0 75 200 re f"
    return pagina(c, recursos=b"/ColorSpace << /CS0 [/Indexed /DeviceRGB 7 <%s>] >>" % paleta)


_PR_FONDO, _PR_REDONDO, _PR_CUADRADO, _PR_PLANO = (230, 230, 80), (40, 130, 90), (200, 50, 60), (60, 60, 200)


def punto_remate():
    """Subpaths de un solo punto cerrado (`m h S`, §8.5.3.2): con remate redondo pintan un disco, que aquí tapa
    la página; con remate cuadrado o plano, nada. En la mitad izquierda el punto va solo en su path, y en la derecha,
    con otro al lado: hay quien falla una forma y no la otra."""
    solo, dos = b"100 100 m h S", b"100 100 m h 110 100 m h S"
    c = _rect(_PR_FONDO) + b" 600 w"
    for remate, color in ((1, _PR_REDONDO), (2, _PR_CUADRADO), (0, _PR_PLANO)):
        c += b" %d J %s RG q 0 0 100 200 re W n %s Q q 100 0 100 200 re W n %s Q" % (remate, _rgb(color), solo, dos)
    return pagina(c)


_RS_FONDO, _RS_TINTA = (230, 150, 40), (40, 70, 170)


def recorte_solapado():
    """Texto de recorte (7 Tr) con dos glifos solapados, de dos fuentes (§9.3.6): todos los contornos del objeto de
    texto forman un solo path, con la regla no nula. La primera caja tapa la página y la segunda, solo x < 100: la
    unión es la página entera. Con la regla par-impar se pierde la mitad izquierda; quien corta el recorte con
    cada glifo, la derecha."""
    c = (_rect(_RS_FONDO) + b" q BT 7 Tr /F1 200 Tf 0 0 Td (A) Tj /F2 200 Tf -140 0 Td (A) Tj ET "
         + _rect(_RS_TINTA) + b" Q")
    o = _fuente_truetype_objs(5)
    o[8] = o[5]
    return pagina(c, recursos=b"/Font << /F1 5 0 R /F2 8 0 R >>", extra_obj=o)


_IL_FONDO, _IL_TRAZO, _IL_BISEL = (220, 230, 90), (150, 40, 130), (30, 120, 220)
_IL_RAZON = 300


def inglete_largo():
    """Un inglete muy largo (§8.4.3.5): el único tope es el límite del fichero. Un trazo de 160 pt dobla en (-60, 100)
    con un ángulo tan agudo que su punta mide _IL_RAZON veces el grosor; el límite (`M`) es el doble, así que sale y
    tapa el centro. Después, el mismo trazo de otro color con el límite a la mitad de la razón: es un bisel, que
    no entra en la página. Quien pone un tope suyo deja el fondo; quien no hace caso del límite, el otro color."""
    dx = 2000
    dy = dx * math.tan(math.asin(1 / _IL_RAZON))
    v = b"%g %.4f m -60 100 l %g %.4f l S" % (-60 - dx, 100 + dy, -60 - dx, 100 - dy)
    return pagina(_rect(_IL_FONDO) + b" 160 w 0 j 0 J %g M %s RG %s %g M %s RG %s" % (
        2 * _IL_RAZON, _rgb(_IL_TRAZO), v, _IL_RAZON / 2, _rgb(_IL_BISEL), v))


# --- semilla: otros colores y parámetros en cada ronda -----------------------------------------------------
# Para cada prueba, las constantes que cambian. Las de color se sacan al azar (canales de 15 a 240) hasta que
# todos los colores de la prueba se separan entre sí al menos _SEPARACION de media por canal y el objetivo
# queda lejos del blanco, del negro y del gris medio (lo que sale si el lector no dibuja, pinta de negro o
# pinta un gris de relleno). Los parámetros que no son colores tienen su sorteo aparte.
_SEPARACION, _LEJOS = 70, 45
_GRUPOS = {
    "base_devicergb": ["_BASE"], "filtro_asciihex": ["_HEX"], "filtro_ascii85": ["_A85"], "filtro_rle": ["_RLE"],
    "filtro_lzw": ["_LZW"], "filtro_flate_pred": ["_PRED"], "filtro_ccitt": ["_G4_FONDO", "_G4_TINTA"],
    "color_separation": ["_SEP"], "color_devicen": ["_DEVN"], "color_indexed": ["_IDX"],
    "sombra_axial": ["_AXIAL"], "sombra_radial": ["_RADIAL"], "patron_sombreado": ["_PATSH"],
    "fondo_patron": ["_BG_DEBAJO", "_BG_FONDO", "_BG_FUNCION"], "sombra_type1": ["_T1SH"],
    "sombra_type4": ["_T4SH"], "sombra_type5": ["_T5SH"], "sombra_type6": ["_T6SH"], "sombra_type7": ["_T7SH"],
    "trans_alpha": ["_ALFA_BASE", "_ALFA_ARRIBA"], "trans_multiply": ["_MUL_BASE", "_MUL_ARRIBA"],
    "trans_grupo": ["_GRUPO"], "trans_softmask": ["_SM_BASE", "_SM_ARRIBA"],
    "imagen_smask": ["_SMASK_FONDO", "_SMASK_IMG"], "imagen_mask_color": ["_MK_FONDO", "_MK_CLAVE", "_MK_VISIBLE"],
    "grupo_knockout": ["_KO_FONDO", "_KO_P1", "_KO_P2"], "grupo_no_aislado": ["_NA_FONDO", "_NA_COLOR"],
    "smask_bc": ["_BC_FONDO", "_BC_OBJ"], "smask_tr": ["_TR_FONDO", "_TR_OBJ"],
    "fuente_type3": ["_T3"], "fuente_truetype": ["_TTF"], "fuente_type0": ["_T0"], "fuente_cff": ["_CFF"],
    "fuente_type1": ["_T1"], "fuente_estandar": ["_STD_FONDO", "_STD_TINTA"], "type0_cmap": ["_CMAP_COLOR"],
    "identity_v": ["_IV_FONDO", "_IV_TINTA"], "texto_recorte": ["_TR7_A", "_TR7_B"],
    "capa_oculta": ["_OC_BASE", "_OC_OCULTO"], "ocmd": ["_OCMD_FONDO", "_OCMD_VISIBLE", "_OCMD_OCULTO"],
    "imagen_inline": ["_INLINE"], "form_xobject": ["_FORM"],
    "anotacion_ap": ["_ANOT_FONDO", "_ANOT_TINTA", "_ANOT_OCULTA", "_ANOT_C"],
    "texto_patron": ["_TEXTO_PAT_A", "_TEXTO_PAT_B"], "patron_teselado": ["_TESELA"],
    "cropbox": ["_CB_DENTRO", "_CB_FUERA"], "bx_ex": ["_BX_ANTES", "_BX_DESPUES"],
    "cifrado_rc4": ["_RC4_COLOR"], "cifrado_aes": ["_AES_COLOR"], "union_inglete": ["_MIT_FONDO", "_MIT_TRAZO"],
    "relleno_trazo": ["_FT_FONDO", "_FT_RELLENO", "_FT_TRAZO"], "indexed_rango": ["_IR_BAJO", "_IR_MEDIO", "_IR_ALTO", "_IR_OTRO"],
    "punto_remate": ["_PR_FONDO", "_PR_REDONDO", "_PR_CUADRADO", "_PR_PLANO"],
    "recorte_solapado": ["_RS_FONDO", "_RS_TINTA"], "inglete_largo": ["_IL_FONDO", "_IL_TRAZO", "_IL_BISEL"],
}
_RAROS = {9, 10, 12, 13, 32, 69, 73}     # bytes de la imagen en línea que podrían parecer un « EI»


def _distancia(a, b):
    return sum(abs(x - y) for x, y in zip(a, b)) / 3


def _parametros(nombre, rnd):
    """Los parámetros de la prueba que no son colores."""
    g = globals()
    if nombre == "trans_alpha":
        g["_ALFA_CA"] = rnd.choice([0.35, 0.4, 0.45, 0.55, 0.6, 0.65])
    elif nombre == "trans_softmask":
        g["_SM_GRIS"] = rnd.choice([0.35, 0.4, 0.45, 0.55, 0.6, 0.65])
    elif nombre == "imagen_smask":
        g["_SMASK_ALFA"] = rnd.randrange(90, 166)
    elif nombre == "smask_tr":
        g["_TR_GRIS"] = rnd.choice([0.2, 0.25, 0.3, 0.35])
    elif nombre == "color_lab":
        g["_LAB_L"] = rnd.choice(list(range(30, 45)) + list(range(66, 82)))
    elif nombre == "filtro_dct":
        g["_DCT_GRIS"] = g["_DCT_OBJ"] = 128 + 2 * rnd.choice(list(range(-44, -20)) + list(range(20, 44)))
    elif nombre == "jpeg_progresivo":
        g["_JPEG_PROG"] = (tuple(rnd.choice((-9, -5, -1, -1, 3)) for _ in range(4)), (3, 3, rnd.randrange(4, 8)),
                           (rnd.randrange(72, 105), rnd.randrange(72, 105), rnd.randrange(72, 105), rnd.randrange(36, 61)))
    elif nombre == "filtro_ccitt":
        g["_G4_SEMILLA"], g["_G3_SEMILLA"] = "g4:%d" % _SEMILLA, "g3:%d" % _SEMILLA
    elif nombre == "ccitt_g3":
        g["_G3_SEMILLA"] = "g3:%d" % _SEMILLA
    elif nombre == "jpeg_color":
        croma = [*range(-24, -11), *range(12, 25)]      # con menos, quien no hace caso del croma o del RST pasaba
        g["_JPEG_MCU"] = [(rnd.choice(croma), rnd.choice(croma), rnd.randrange(-3, 4)) for _ in range(2)]
        g["_JPEG_AC"] = (-rnd.randrange(18, 27), rnd.randrange(18, 27))
    elif nombre == "jpeg_cmyk":
        g["_CMYK_IZQ"] = tuple(rnd.random() < 0.5 for _ in range(4))
        g["_CMYK_DER"] = tuple(rnd.random() < 0.5 for _ in range(4))
        g["_CMYK_CORTE"] = rnd.randrange(3 * W // 10, 7 * W // 10 + 1)
    elif nombre == "imagen_mask_color":
        g["_MK_BLOQUE"] = 4
    elif nombre == "relleno_trazo":
        g["_FT_CA"], g["_FT_CA_RELLENO"] = rnd.choice([0.35, 0.4, 0.45]), rnd.choice([0.8, 0.85, 0.9])
    elif nombre == "inglete_largo":
        g["_IL_RAZON"] = rnd.randrange(250, 351)


def _valida(nombre, colores):
    """¿Separa bien la prueba con estos colores y parámetros?"""
    for i, a in enumerate(colores):
        for b in colores[i + 1:]:
            if _distancia(a, b) < _SEPARACION:
                return False
    obj = _pruebas()[nombre][2]
    gris = 30 if nombre == "indexed_rango" else _LEJOS      # la media de tres colores nunca cae lejos del gris
    if min(_distancia(obj, (255,) * 3), _distancia(obj, (0,) * 3)) < _LEJOS or _distancia(obj, (128,) * 3) < gris:
        return False
    if nombre == "filtro_ccitt":        # ccitt_g3 usa los mismos colores con otro dibujo: que le valgan también
        return _valida("ccitt_g3", [])
    if nombre == "jpeg_color":
        return all(_distancia(obj, _jpeg_color_objetivo(mal)) >= 25 for mal in ("dc", "gris", "rst"))
    if nombre == "jpeg_progresivo":
        return all(_distancia(obj, _jpeg_prog_objetivo(mal)) >= 25
                   for mal in ("ac", "sin_refinar", "refina_dc", "refina_ac", "ultimo"))
    if nombre in ("trans_multiply", "grupo_no_aislado", "smask_tr"):    # quien no funde o no hace caso de la máscara
        return all(_distancia(obj, c) >= 25 for c in colores)           # deja uno de los dos colores tal cual
    if nombre == "imagen_inline":
        return not set(_INLINE) & _RAROS
    if nombre == "grupo_knockout":      # sin knockout: 0,25·fondo + 0,25·P1 + 0,5·P2
        sin = tuple(round(0.25 * a + 0.25 * b + 0.5 * c) for a, b, c in zip(_KO_FONDO, _KO_P1, _KO_P2))
        return _distancia(obj, sin) >= 25
    if nombre == "relleno_trazo":       # primero el relleno y luego el trazo, o al revés
        rell, traz = (lambda b: _mezcla(b, _FT_RELLENO, _FT_CA_RELLENO)), (lambda b: _mezcla(b, _FT_TRAZO, _FT_CA))
        return min(_distancia(obj, m) for m in (traz(rell(_FT_FONDO)), rell(traz(_FT_FONDO)))) >= 35
    if nombre == "indexed_rango":       # quien no ajusta suele pintar de negro o de blanco
        return all(_distancia(a, b) >= _IR_DISTANCIA for i, a in enumerate(colores)
                   for b in [*colores[i + 1:], (0,) * 3, (255,) * 3])
    if nombre == "imagen_mask_color":
        return all(abs(a - b) > 6 for a, b in zip(_MK_CLAVE, _MK_VISIBLE))
    if nombre == "jpeg_cmyk":           # invertir una imagen, la otra o las dos (por su cuenta o sin /Decode)
        inv = lambda img: tuple(not b for b in img)
        malas = [(inv(_CMYK_IZQ), _CMYK_DER), (_CMYK_IZQ, inv(_CMYK_DER)), (inv(_CMYK_IZQ), inv(_CMYK_DER))]
        return all(_distancia(obj, _cmyk_objetivo(i, d)) >= 40 for i, d in malas)
    return True


def aplicar_semilla(semilla):
    """Cambia los colores y parámetros de todas las pruebas según `semilla` (cada prueba con su propio azar,
    así no dependen del orden) y rehace PRUEBAS con los objetivos nuevos."""
    global _SEMILLA, PRUEBAS
    _SEMILLA = semilla
    for nombre in _pruebas():
        if nombre in _JBIG2:
            continue                # su azar está en jbig2_rejilla
        for intento in range(200000):     # indexed_rango necesita unos mil de media
            rnd = random.Random("conforme:%d:%s:%d" % (semilla, nombre, intento))
            _parametros(nombre, rnd)
            colores = [tuple(rnd.randrange(15, 241) for _ in range(3)) for _ in _GRUPOS.get(nombre, [])]
            for clave, c in zip(_GRUPOS.get(nombre, []), colores):
                globals()[clave] = c
            if _valida(nombre, colores):
                break
        else:
            raise SystemExit("sin colores válidos para %s" % nombre)
    PRUEBAS = _pruebas()


_JBIG2 = {
    "jbig2_generica": "JBIG2: regiones genéricas (las cuatro plantillas, píxeles adaptativos, TPGD, MMR).",
    "jbig2_pagina": "JBIG2: páginas por franjas y operadores para combinar regiones.",
    "jbig2_semitonos": "JBIG2: semitonos (diccionarios de patrones y rejillas).",
    "jbig2_refinamiento": "JBIG2: regiones de refinamiento.",
    "jbig2_simbolos": "JBIG2: diccionarios de símbolos y regiones de texto, con codificación aritmética.",
    "jbig2_huffman": "JBIG2: símbolos y texto con tablas de Huffman, de serie y propias.",
    "jbig2_simbolos_refinados": "JBIG2: símbolos y texto con refinamiento.",
}


def _pruebas():
    return {
        "base_devicergb":    ("base",     "Relleno DeviceRGB liso (prueba de cordura del arnés).", _BASE, base_devicergb),
        "union_inglete":     ("base",     "Trazo grueso con unión en inglete (0 j): solo la punta del inglete tapa el centro.", _MIT_TRAZO, union_inglete),
        "inglete_largo":     ("base",     "Inglete muy largo: sale si cabe en el límite del fichero (M) y se bisela si no.", _IL_TRAZO, inglete_largo),
        "punto_remate":      ("base",     "Punto suelto (m h S): un disco con remate redondo y nada con los otros dos.", _PR_REDONDO, punto_remate),
        "filtro_asciihex":   ("filtro",   "Contenido comprimido con ASCIIHexDecode.", _HEX, filtro_asciihex),
        "filtro_ascii85":    ("filtro",   "Contenido comprimido con ASCII85Decode.", _A85, filtro_ascii85),
        "filtro_rle":        ("filtro",   "Contenido comprimido con RunLengthDecode.", _RLE, filtro_rle),
        "filtro_lzw":        ("filtro",   "Contenido comprimido con LZWDecode.", _LZW, filtro_lzw),
        "filtro_flate_pred": ("filtro",   "Imagen Flate con predictor PNG (Predictor 12).", _PRED, filtro_flate_predictor),
        "filtro_ccitt":      ("filtro",   "ImageMask CCITTFaxDecode (G4 / T.6) con un dibujo sobre otro color.", _g4_objetivo(), filtro_ccitt),
        "filtro_dct":        ("filtro",   "Imagen DCTDecode (JPEG baseline, gris).", (_DCT_OBJ,) * 3, filtro_dct),
        "ccitt_g3":          ("filtro",   "ImageMask CCITTFaxDecode G3 1-D (/K 0, T.4) con un dibujo sobre otro color.", _g4_objetivo(dibujo_g4(semilla=_G3_SEMILLA)), filtro_ccitt_g3),
        "jpeg_progresivo":   ("filtro",   "Imagen DCTDecode progresiva (SOF2, gris) con barridos de refinamiento.", _jpeg_prog_objetivo(), filtro_dct_progresivo),
        "jpeg_color":        ("filtro",   "Imagen DCTDecode en color (YCbCr 4:2:0, con coeficientes AC y marcadores de reinicio).", _jpeg_color_objetivo(), jpeg_color),
        "jpeg_cmyk":         ("filtro",   "Imagen DCTDecode CMYK de Adobe (YCCK), invertida con /Decode y sin invertir.", _cmyk_objetivo(), jpeg_cmyk),
        **{n: ("JBIG2", d, None, functools.partial(jbig2, n)) for n, d in _JBIG2.items()},
        "color_separation":  ("color",    "Espacio /Separation con alternativa DeviceRGB.", _SEP, color_separation),
        "color_devicen":     ("color",    "Espacio /DeviceN (2 componentes) con alternativa DeviceRGB.", _DEVN, color_devicen),
        "color_indexed":     ("color",    "Espacio /Indexed sobre DeviceRGB (paleta).", _IDX, color_indexed),
        "indexed_rango":     ("color",    "/Indexed con índices fuera de la paleta: vale el más cercano.", _ir_objetivo(), indexed_rango),
        "color_lab":         ("color",    "Espacio /Lab (CIE), gris neutro (a*=b*=0).", _lab_objetivo(), color_lab),
        "sombra_axial":      ("sombreado","Sombreado tipo 2 (axial).", _AXIAL, sombra_axial),
        "sombra_radial":     ("sombreado","Sombreado tipo 3 (radial).", _RADIAL, sombra_radial),
        "patron_sombreado":  ("sombreado","Patrón de sombreado (PatternType 2).", _PATSH, patron_sombreado),
        "fondo_patron":      ("sombreado","/Background de un sombreado axial sin /Extend usado como patrón.", _BG_FONDO, fondo_patron),
        "sombra_type1":      ("sombreado","Sombreado tipo 1 (basado en función).", _T1SH, sombra_type1),
        "sombra_type4":      ("sombreado","Sombreado tipo 4 (malla Gouraud de triángulos).", _T4SH, sombra_type4),
        "sombra_type5":      ("sombreado","Sombreado tipo 5 (malla Gouraud reticular).", _T5SH, sombra_type5),
        "sombra_type6":      ("sombreado","Sombreado tipo 6 (malla de parches de Coons).", _T6SH, sombra_type6),
        "sombra_type7":      ("sombreado","Sombreado tipo 7 (malla de parches tensor).", _T7SH, sombra_type7),
        "trans_alpha":       ("transparencia","Alfa constante (ca del ExtGState).", _mezcla(_ALFA_BASE, _ALFA_ARRIBA, _ALFA_CA), trans_alpha),
        "trans_multiply":    ("transparencia","Modo de fusión Multiply.", tuple(round(a * b / 255) for a, b in zip(_MUL_BASE, _MUL_ARRIBA)), trans_multiply),
        "relleno_trazo":     ("transparencia","Rellenar y trazar a la vez (B) con alfa: un solo objeto.", _mezcla(_FT_FONDO, _FT_TRAZO, _FT_CA), relleno_trazo),
        "trans_grupo":       ("transparencia","Grupo de transparencia (/Group).", _GRUPO, trans_grupo),
        "trans_softmask":    ("transparencia","Máscara suave de luminancia (SMask).", _mezcla(_SM_BASE, _SM_ARRIBA, _SM_GRIS), trans_softmask),
        "imagen_smask":      ("transparencia","Imagen con máscara suave propia (/SMask de imagen).", _mezcla(_SMASK_FONDO, _SMASK_IMG, _SMASK_ALFA / 255), imagen_smask),
        "imagen_mask_color": ("transparencia","Imagen con máscara por clave de color (/Mask [min max ...]).", _mezcla(_MK_FONDO, _MK_VISIBLE, 0.5), imagen_mask_color),
        "grupo_knockout":    ("transparencia","Grupo de transparencia aislado con knockout (/K true).", _mezcla(_KO_FONDO, _KO_P2, 0.5), grupo_knockout),
        "grupo_no_aislado":  ("transparencia","Grupo no aislado con Multiply dentro (se funde con lo de debajo).", tuple(round(a * b / 255) for a, b in zip(_NA_FONDO, _NA_COLOR)), grupo_no_aislado),
        "smask_bc":          ("transparencia","Máscara suave de luminancia con fondo /BC blanco.", _mezcla(_BC_FONDO, _BC_OBJ, 0.5), smask_bc),
        "smask_tr":          ("transparencia","Máscara suave con función de transferencia /TR (invierte).", _mezcla(_TR_FONDO, _TR_OBJ, 1 - _TR_GRIS), smask_tr),
        "fuente_type3":      ("fuente",    "Fuente Type3 (glifo con procedimiento propio).", _T3, fuente_type3),
        "fuente_truetype":   ("fuente",    "Fuente simple /TrueType embebida (FontFile2).", _TTF, fuente_truetype),
        "fuente_type0":      ("fuente",    "Fuente /Type0 CIDFontType2 embebida (Identity-H).", _T0, fuente_type0),
        "fuente_cff":        ("fuente",    "Fuente CFF/Type1C embebida (FontFile3).", _CFF, fuente_cff),
        "fuente_type1":      ("fuente",    "Fuente Type1 embebida (FontFile, eexec).", _T1, fuente_type1),
        "fuente_estandar":   ("fuente",    "Fuente estándar sin incrustar (Helvetica-Bold): métricas y glifos propios.", _STD_TINTA, fuente_estandar),
        "type0_cmap":        ("fuente",    "Fuente /Type0 con un CMap embebido (espacio de códigos mixto).", _CMAP_COLOR, type0_cmap),
        "identity_v":        ("fuente",    "Fuente /Type0 en escritura vertical (Identity-V, DW2 por defecto).", _IV_TINTA, identity_v),
        "texto_recorte":     ("fuente",    "Texto en modo de recorte (7 Tr) con una fuente embebida.", _mezcla(_TR7_A, _TR7_B, 0.5), texto_recorte),
        "recorte_solapado":  ("fuente",    "Recorte con texto (7 Tr) de dos glifos solapados: un solo path.", _RS_TINTA, recorte_solapado),
        "capa_oculta":       ("capas",     "Contenido opcional (OCG) con una capa marcada OFF.", _OC_BASE, capa_oculta),
        "ocmd":              ("capas",     "Contenido opcional con diccionarios de pertenencia (OCMD, /AnyOn y /AllOn).", _OCMD_VISIBLE, ocmd),
        "imagen_inline":     ("estructura","Imagen en línea BI/ID/EI.", _INLINE, imagen_inline),
        "form_xobject":      ("estructura","Form XObject invocado con Do.", _FORM, form_xobject),
        "anotacion_ap":      ("estructura","Anotación /Ink con apariencia (/AP), escalada a su /Rect, y otra oculta (/F 2).", _ANOT_TINTA, anotacion_ap),
        "texto_patron":      ("fuente",   "Texto (TrueType embebida) rellenado con un patrón de teselado.", tuple((a + b) // 2 for a, b in zip(_TEXTO_PAT_A, _TEXTO_PAT_B)), texto_patron),
        "patron_teselado":   ("estructura","Patrón de teselado (PatternType 1).", _TESELA, patron_teselado),
        "cropbox":           ("estructura","Página con /CropBox menor que la /MediaBox y descentrada.", _CB_DENTRO, cropbox),
        "bx_ex":             ("estructura","Operadores desconocidos dentro de BX/EX (se ignoran).", _BX_DESPUES, bx_ex),
        "cifrado_rc4":       ("estructura","PDF cifrado con RC4 de 128 bits (/V 2 /R 3, contraseña de usuario vacía).", _RC4_COLOR, cifrado_rc4),
        "cifrado_aes":       ("estructura","PDF cifrado con AES-128 (/V 4 /R 4, /AESV2, contraseña de usuario vacía).", _AES_COLOR, cifrado_aes),
    }


PRUEBAS = _pruebas()


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("pruebas", nargs="+", help="'todos' o nombres: " + ", ".join(PRUEBAS))
    ap.add_argument("--out", default=os.path.join(os.path.dirname(__file__), "out", "conforme"))
    ap.add_argument("--semilla", type=int, help="colores y parámetros de la ronda (sin ella, los de siempre)")
    args = ap.parse_args()
    os.makedirs(args.out, exist_ok=True)
    if args.semilla is not None:
        aplicar_semilla(args.semilla)
    pedidos = list(PRUEBAS) if args.pruebas == ["todos"] else args.pruebas
    for nombre in pedidos:
        if nombre not in PRUEBAS:
            raise SystemExit("prueba desconocida: %s" % nombre)
        cat, desc, color, fn = PRUEBAS[nombre]
        data = fn()
        with open(os.path.join(args.out, nombre + ".pdf"), "wb") as f:
            f.write(data)
        print("%-24s %7d B  objetivo %s  %s" % (nombre, len(data), "rgb%s" % (color,) if color else "rejilla", desc))
    # los objetivos de este corpus, para el arnés (con semilla cambian en cada ronda)
    ruta = os.path.join(args.out, "objetivos.json")
    viejo = {}
    if os.path.exists(ruta) and args.pruebas != ["todos"]:
        with open(ruta) as f:
            viejo = json.load(f)
        if viejo.get("semilla") != args.semilla:
            raise SystemExit("el corpus de %s es de otra semilla: genera 'todos'" % args.out)
    objetivos = dict(viejo.get("objetivos", {}))
    objetivos.update({n: list(PRUEBAS[n][2]) for n in pedidos if PRUEBAS[n][2]})
    with open(ruta, "w") as f:
        json.dump({"semilla": args.semilla, "objetivos": objetivos}, f, indent=1)


if __name__ == "__main__":
    main()
