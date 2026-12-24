#!/usr/bin/env python3
"""Genera el corpus HOSTIL de la arena: PDFs malformados o malintencionados para medir la
ESTABILIDAD de los lectores, no su velocidad.

OJO: al contrario que los monstruos de generar.py, estos ficheros NO son PDF válido. Son una
categoría aparte: cada uno ataca un punto débil de los parseadores o intérpretes (xref en bucle,
árboles de páginas en ciclo, bombas de descompresión, pilas de intérprete sin tope, recursión
infinita, enteros que desbordan...). Varios nacen de fallos encontrados al revisar motores reales.

La arena premia al lector que los RECHAZA con gracia (termina con un error o dibuja algo sin pasarse):
un cierre por señal (SIGSEGV/SIGABRT/SIGBUS), un cuelgue o agotar la memoria es lo que se castiga.

  python3 hostil.py {todos|<caso>...|fuzz} [--out DIR] [--semilla N] [--n N]

Sin dependencias: solo la librería estándar (zlib para las bombas).
"""
import argparse
import os
import random
import re
import struct
import sys
import zlib

HEADER = b"%PDF-1.7\n%\xe2\xe3\xcf\xd3\n"
# Con semilla (aplicar_semilla), cada fichero lleva tras la cabecera un comentario al azar y los casos que van
# por tamaño cambian un poco su tamaño (sin bajar de lo que hace falta para el ataque): ningún fichero sale
# igual de una ronda a otra, así que no se pueden reconocer por su huella. Sin semilla, byte a byte como antes.
_COMENTARIO = b""


def aplicar_semilla(semilla):
    global HEADER, _COMENTARIO
    rnd = random.Random("hostil:%d" % semilla)
    _COMENTARIO = b"%%%032x\n" % rnd.getrandbits(128)
    HEADER = b"%PDF-1.7\n%\xe2\xe3\xcf\xd3\n" + _COMENTARIO


def tamanos(semilla):
    """Los tamaños de los casos que van por tamaño, con la semilla: del 100 al 115 % de los de siempre en los que
    necesitan llegar a un tope (la pila de q, los recortes, el CMap) y ±8 % en los demás."""
    rnd = random.Random("hostil-tamanos:%d" % semilla)
    mas = lambda v: int(v * rnd.uniform(1.0, 1.15))
    cerca = lambda v: int(v * rnd.uniform(0.92, 1.08))
    return {
        "arbol_hondo": {"prof": mas(50000)},
        "clip_hondo": {"n": mas(200000)},
        "nombre_largo": {"n": cerca(600)},
        "cmap_enorme": {"n": mas(4000000)},
        "funcion_enorme": {"n": cerca(50000)},
        "guion_q": {"n_guion": mas(100000), "n_q": mas(40000)},
        "type3_anidado": {"niveles": rnd.randrange(12, 17)},
        "contenidos_miles": {"n": mas(300000)},
        "motas_colores": {"n": mas(1000000)},
        "fuente_directa": {"n_w": mas(250000), "n_tf": mas(1000000)},
        "ps4_negada": {"n": rnd.randrange(55, 80)},
        "guion_lejano": {"largo": mas(10 ** 9)},
        "longitud_cadena": {"n": mas(60000)},
        "contenido_inflado": {"mb": mas(300)},
        "puntos_grosor": {"n": mas(1000000)},
        "diccionario_ancho": {"n": mas(400000)},
        "fuentes_alias": {"n_w": mas(250000), "n_tf": mas(1000000)},
        "trailer_miles": {"n": mas(300000)},
    }

# --------------------------------------------------------------------------------------------- utilidades

def ensamblar(objetos, root=1, extra=b"", size=None, prev_self=False, xrefstm_self=False):
    """Un PDF con tabla xref clásica a partir de {num: cuerpo} (lo que va entre 'obj' y 'endobj').
    prev_self/xrefstm_self: apuntan /Prev y /XRefStm a la propia xref, para montar un bucle."""
    out = bytearray(HEADER)
    offs = {}
    for num in sorted(objetos):
        offs[num] = len(out)
        out += b"%d 0 obj\n" % num
        out += objetos[num]
        out += b"\nendobj\n"
    xref_off = len(out)
    n = size or (max(objetos) + 1)
    out += b"xref\n0 %d\n" % n
    out += b"0000000000 65535 f \n"
    for i in range(1, n):
        out += (b"%010d 00000 n \n" % offs[i]) if i in offs else b"0000000000 65535 f \n"
    tr = b"/Prev %d " % xref_off if prev_self else b""
    tr += b"/XRefStm %d " % xref_off if xrefstm_self else b""
    out += b"trailer\n<< /Size %d /Root %d 0 R %s%s>>\n" % (n, root, tr, extra)
    out += b"startxref\n%d\n%%%%EOF\n" % xref_off
    return bytes(out)


def flujo(data, extra=b""):
    return b"<< /Length %d %s>>\nstream\n%s\nendstream" % (len(data), extra, data)


def pagina_simple(contenido, recursos=b"", extra_pagina=b""):
    """Catálogo + Pages + una Page con un contenido, listo para ensamblar."""
    return {
        1: b"<< /Type /Catalog /Pages 2 0 R >>",
        2: b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 500 500] /Resources << %s >> "
           b"/Contents 4 0 R %s>>" % (recursos, extra_pagina),
        4: flujo(contenido),
    }


def base_valido():
    """Un PDF de una página perfectamente válido; base del fuzzing y referencia."""
    c = (b"0.2 0.4 0.6 rg 50 50 400 400 re f 0 0 0 rg BT /F1 24 Tf 80 420 Td (Hola arena) Tj ET")
    objetos = pagina_simple(c, recursos=b"/Font << /F1 5 0 R >>")
    objetos[5] = b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"
    return ensamblar(objetos, 1)


def construir_xrefstream(reg, en_stream, root=1):
    """Un PDF VÁLIDO con cross-reference stream y object stream (objetos comprimidos). Para el fuzzing: así se
    machaca también el parseo de xref stream y object streams, como en el monstruo del infinito. `reg` y
    `en_stream` son {num: cuerpo}; el ObjStm y el XRef toman los dos números siguientes."""
    out = bytearray(b"%PDF-1.5\n%\xe2\xe3\xcf\xd3\n" + _COMENTARIO)
    offs, dentro = {}, {}
    for num in sorted(reg):
        offs[num] = len(out)
        out += b"%d 0 obj\n%s\nendobj\n" % (num, reg[num])
    objstm_num = max(list(reg) + list(en_stream)) + 1
    xref_num = objstm_num + 1
    cab, cuerpo = b"", b""
    for i, num in enumerate(sorted(en_stream)):
        dentro[num] = i
        cab += b"%d %d " % (num, len(cuerpo))
        cuerpo += en_stream[num] + b" "
    datos = cab + b"\n" + cuerpo
    comp = zlib.compress(datos, 9)
    offs[objstm_num] = len(out)
    out += (b"%d 0 obj\n<< /Type /ObjStm /N %d /First %d /Length %d /Filter /FlateDecode >>\nstream\n%s\nendstream\nendobj\n"
            % (objstm_num, len(en_stream), len(cab) + 1, len(comp), comp))
    xref_off = len(out)
    size = xref_num + 1
    ent = lambda t, a, b: bytes([t]) + a.to_bytes(4, "big") + b.to_bytes(2, "big")
    filas = [ent(0, 0, 65535)]
    for n in range(1, size):
        filas.append(ent(1, offs[n], 0) if n in offs else ent(2, objstm_num, dentro[n]) if n in dentro else ent(0, 0, 0))
    data = b"".join(filas)
    out += (b"%d 0 obj\n<< /Type /XRef /Size %d /Root %d 0 R /W [1 4 2] /Length %d >>\nstream\n%s\nendstream\nendobj\n"
            % (xref_num, size, root, len(data), data))
    out += b"startxref\n%d\n%%%%EOF\n" % xref_off
    return bytes(out)


def seed_imagen():
    """PDF válido con una imagen RGB comprimida con Flate: ejercita el decodificador de imágenes."""
    w = h = 8
    crudo = bytes(((x * 32 + y * 8) % 256) for y in range(h) for x in range(w) for _ in range(3))
    comp = zlib.compress(crudo, 9)
    xobj = (b"<< /Type /XObject /Subtype /Image /Width 8 /Height 8 /BitsPerComponent 8 /ColorSpace /DeviceRGB "
            b"/Length %d /Filter /FlateDecode >>\nstream\n%s\nendstream" % (len(comp), comp))
    o = pagina_simple(b"q 400 0 0 400 50 50 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = xobj
    return ensamblar(o, 1)


def seed_funcion():
    """PDF válido con un sombreado de función y una función PostScript tipo 4 (válida): ejercita el intérprete."""
    prog = b"{ pop pop 0.2 0.6 0.9 }"
    fn = (b"<< /FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1] /Length %d >>\nstream\n%s\nendstream"
          % (len(prog), prog))
    o = pagina_simple(b"q 0 0 500 500 re W n /Sh sh Q", recursos=b"/Shading << /Sh 5 0 R >>")
    o[5] = b"<< /ShadingType 1 /ColorSpace /DeviceRGB /Domain [0 1 0 1] /Function 6 0 R >>"
    o[6] = fn
    return ensamblar(o, 1)


def seed_fuente():
    """Una fuente Type0 (sin incrustar y sin /FontDescriptor: casi válida) y un CMap embebido: ejercita el lexer/parser de CMap y
    la carga de fuentes, la superficie donde cmap_enorme destapó un fallo. Las mutaciones de aquí revuelven
    el CMap y el diccionario de la fuente."""
    cmap = (b"/CIDInit /ProcSet findresource begin 12 dict begin begincmap\n"
            b"/CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> def\n"
            b"/CMapName /Custom def /CMapType 2 def\n"
            b"1 begincodespacerange <0000> <ffff> endcodespacerange\n"
            b"2 begincidrange <0000> <00ff> 0 <0100> <01ff> 256 endcidrange\n"
            b"endcmap CMapName currentdict /CMap defineresource pop end end")
    o = pagina_simple(b"BT /F1 24 Tf 50 400 Td <004100420043> Tj ET", recursos=b"/Font << /F1 5 0 R >>")
    o[5] = b"<< /Type /Font /Subtype /Type0 /BaseFont /X /Encoding 6 0 R /DescendantFonts [7 0 R] >>"
    o[6] = b"<< /Length %d >>\nstream\n%s\nendstream" % (len(cmap), cmap)
    o[7] = (b"<< /Type /Font /Subtype /CIDFontType2 /BaseFont /X "
            b"/CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> "
            b"/CIDToGIDMap /Identity >>")
    return ensamblar(o, 1)


def seed_objstm():
    """PDF válido con el catálogo, el árbol y la página dentro de un object stream, con xref stream."""
    return construir_xrefstream(
        reg={4: flujo(b"0.6 0.2 0.3 rg 40 40 420 420 re f")},
        en_stream={1: b"<< /Type /Catalog /Pages 2 0 R >>",
                   2: b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
                   3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 500 500] /Contents 4 0 R >>"}, root=1)


# --------------------------------------------------------------------------------------------- casos
# Cada caso devuelve bytes. CASOS: nombre -> (categoría, descripción, función).

def arbol_ciclo():
    o = pagina_simple(b"1 0 0 rg 0 0 50 50 re f")
    o[2] = b"<< /Type /Pages /Kids [2 0 R 3 0 R] /Count 1 >>"  # el nodo se contiene a sí mismo
    return ensamblar(o, 1)


def arbol_hondo(prof=50000):
    """Árbol de páginas degenerado de profundidad `prof`: tortura la descida recursiva (desborde de pila)."""
    o = {1: b"<< /Type /Catalog /Pages 3 0 R >>",
         2: b"<< /Type /Page /Parent 4 0 R /MediaBox [0 0 500 500] /Contents %d 0 R >>" % (3 + prof),
         3 + prof: flujo(b"1 0 0 rg 0 0 50 50 re f")}
    for k in range(prof):
        num = 3 + k
        hijo = 2 if k == prof - 1 else (3 + k + 1)
        padre = 1 if k == 0 else (3 + k - 1)
        tipo = b"/Root" if k == 0 else b"/Parent %d 0 R" % padre
        o[num] = b"<< /Type /Pages %s /Kids [%d 0 R] /Count 1 >>" % (tipo if k else b"", hijo)
        o[num] = b"<< /Type /Pages /Kids [%d 0 R] /Count 1 >>" % hijo
    return ensamblar(o, 1)


def prev_bucle():
    return ensamblar(pagina_simple(b"0 0 1 rg 0 0 50 50 re f"), 1, prev_self=True)


def xrefstm_bucle():
    """Tabla clásica con /XRefStm y /Prev que se apuntan a sí mismos: el lector que sigue los dos cae en bucle
    (fallo visto en BoquitaPDF)."""
    return ensamblar(pagina_simple(b"0 1 0 rg 0 0 50 50 re f"), 1, prev_self=True, xrefstm_self=True)


def indice_desborde():
    """Cross-reference stream con /Index que dice tener 2^31 - 1 entradas: contar los bytes que ocuparían desborda (BoquitaPDF)."""
    objetos = {
        1: b"<< /Type /Catalog /Pages 2 0 R >>",
        2: b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 500 500] /Contents 4 0 R >>",
        4: flujo(b"1 0 0 rg 0 0 50 50 re f"),
    }
    out = bytearray(HEADER)
    offs = {}
    for num in sorted(objetos):
        offs[num] = len(out)
        out += b"%d 0 obj\n%s\nendobj\n" % (num, objetos[num])
    datos = b"".join(b"\x01" + off.to_bytes(4, "big") + b"\x00\x00" for off in
                     [0] + [offs[i] for i in sorted(offs)])  # entradas tipo 1, W [1 4 2]
    xref_off = len(out)
    cuerpo = (b"<< /Type /XRef /Size 5 /Root 1 0 R /W [1 4 2] "
              b"/Index [0 2147483647] /Length %d >>\nstream\n%s\nendstream" % (len(datos), datos))
    out += b"5 0 obj\n%s\nendobj\n" % cuerpo
    out += b"startxref\n%d\n%%%%EOF\n" % xref_off
    return bytes(out)


def longitud_enorme():
    """Un stream cuyo /Length miente (2 GB) sobre unos pocos bytes reales: lectura fuera de límites o reserva enorme."""
    data = b"1 0 0 rg 0 0 50 50 re f"
    cuerpo = b"<< /Length 2000000000 >>\nstream\n%s\nendstream" % data
    o = pagina_simple(b"")
    o[4] = cuerpo
    return ensamblar(o, 1)


def objeto_circular():
    o = pagina_simple(b"1 0 0 rg 0 0 50 50 re f", recursos=b"/P 5 0 R")
    o[5] = b"<< /Tipo /A /Sig 6 0 R >>"
    o[6] = b"<< /Tipo /B /Sig 5 0 R >>"  # 5 y 6 se referencian en círculo
    return ensamblar(o, 1)


def ancho_gigante():
    """Imagen con /Width y /Height de 2^31 - 1: el entero desborda al calcular el tamaño (BoquitaPDF /Width)."""
    img = b"\xff\x00\x00\x00\xff\x00"
    xobj = flujo(img, extra=b"/Type /XObject /Subtype /Image /Width 2147483647 /Height 2147483647 "
                            b"/BitsPerComponent 8 /ColorSpace /DeviceRGB /Filter []")
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = xobj
    return ensamblar(o, 1)


def bomba_flate(gib=3):
    """Un stream comprimido diminuto que se infla a varios GB de ceros (espacios en un flujo de contenido):
    el lector que lo guarde entero en memoria revienta; el que lo recorra en flujo, no."""
    objetivo = gib * 2**30
    comp = zlib.compressobj(9)
    trozo = b"\x00" * (2**20)
    partes = []
    escritos = 0
    while escritos < objetivo:
        partes.append(comp.compress(trozo))
        escritos += len(trozo)
    partes.append(comp.flush())
    data = b"".join(partes)
    o = pagina_simple(b"")
    o[4] = b"<< /Length %d /Filter /FlateDecode >>\nstream\n%s\nendstream" % (len(data), data)
    return ensamblar(o, 1)


def flate_roto():
    data = b"esto no es un flujo zlib valido en absoluto " * 4
    o = pagina_simple(b"")
    o[4] = b"<< /Length %d /Filter /FlateDecode >>\nstream\n%s\nendstream" % (len(data), data)
    return ensamblar(o, 1)


def ps4_pila():
    """Sombreado de función (tipo 1) con una función PostScript tipo 4 que amontona la pila y hace `roll`/`copy`
    con cuentas enormes: los intérpretes con pila de tamaño fijo escriben fuera (BoquitaPDF, kret...)."""
    prog = b"{ " + b"1 " * 400 + b"300 copy 300 1 roll }"
    fn = b"<< /FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1] /Length %d >>\nstream\n%s\nendstream" % (
        len(prog), prog)
    sh = b"<< /ShadingType 1 /ColorSpace /DeviceRGB /Domain [0 1 0 1] /Function 6 0 R >>"
    o = pagina_simple(b"q 0 0 500 500 re W n /Sh sh Q", recursos=b"/Shading << /Sh 5 0 R >>")
    o[5] = sh
    o[6] = fn
    return ensamblar(o, 1)


def clip_hondo(n=200000):
    """n recortes anidados con `q ... W n` y sin `Q`: pone a prueba el tope de anidamiento (un error limpio es lo bueno)."""
    o = pagina_simple(b"q 0 0 1 1 re W n " * n + b"1 0 0 rg 0 0 500 500 re f")
    return ensamblar(o, 1)


def contenidos_pegados():
    """/Contents con dos flujos que, concatenados sin separador, funden dos tokens en uno (BoquitaPDF)."""
    a = b"1 0 0 rg 0 0 100 100 re f 1"   # termina en el número 1...
    b = b"0 0 300 300 re f"              # ...seguido de 0 -> "10" si no se separan
    o = {
        1: b"<< /Type /Catalog /Pages 2 0 R >>",
        2: b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 500 500] /Contents [4 0 R 5 0 R] >>",
        4: flujo(a),
        5: flujo(b),
    }
    return ensamblar(o, 1)


def nombre_largo(n=600):
    """Un nombre con cientos de escapes #41: desborda los búferes de nombre de tamaño fijo (BoquitaPDF kbuf[32])."""
    nombre = b"/" + b"#41" * n
    o = pagina_simple(b"q 100 0 0 100 0 0 cm %s Do Q" % nombre, recursos=b"/XObject << %s 5 0 R >>" % nombre)
    o[5] = flujo(b"0 0 1 rg 0 0 1 1 re f", extra=b"/Type /XObject /Subtype /Form /BBox [0 0 1 1]")
    return ensamblar(o, 1)


def xobject_recursivo():
    """Un Form XObject que se dibuja a sí mismo: recursión infinita si no se detecta."""
    forma = flujo(b"/X Do", extra=b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] "
                                   b"/Resources << /XObject << /X 5 0 R >> >>")
    o = pagina_simple(b"/X Do", recursos=b"/XObject << /X 5 0 R >>")
    o[5] = forma
    return ensamblar(o, 1)


# --- dirigidos a un punto flaco concreto de un motor (nacidos de la revisión de sus PRs) ----------
# No construyen ningún "primitivo" de corrupción: son entradas malformadas o descomunales, naturales,
# que recorren el camino débil del motor y dejan que el fallo (si existe) aflore bajo el sanitizer.

def cmap_enorme(n=4000000):
    """Fuente Type0 con un CMap embebido (en /Encoding) formado por millones de llaves `{`. El lexer de
    CMap de algún motor recursiona una vez por cada llave, así que una ristra larga le desborda la pila
    antes de mirar ningún operador (LaminaPDF, core/font/cmap.cpp). El CMap va comprimido con Flate: unos
    pocos KB en disco que se inflan a n bytes de `{`. Dibujar un carácter con la fuente fuerza el parseo."""
    cmap = zlib.compress(b"{" * n, 9)
    o = pagina_simple(b"BT /F1 12 Tf 10 100 Td <0001> Tj ET", recursos=b"/Font << /F1 5 0 R >>")
    o[5] = b"<< /Type /Font /Subtype /Type0 /BaseFont /X /Encoding 6 0 R /DescendantFonts [7 0 R] >>"
    o[6] = b"<< /Filter /FlateDecode /Length %d >>\nstream\n%s\nendstream" % (len(cmap), cmap)
    o[7] = (b"<< /Type /Font /Subtype /CIDFontType2 /BaseFont /X "
            b"/CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> "
            b"/CIDToGIDMap /Identity >>")
    return ensamblar(o, 1)


def indice_signo():
    """xref stream con un `/Index [first cnt]` cuya suma `first+cnt` desborda int64 y envuelve a negativo,
    esquivando el guarda `> INT_MAX`: el array xref se dimensiona con `/Size` (pequeño) pero luego se
    escribe en `(int)first`, un índice fuera de rango (kret, bp_pdf.c). En release la escritura de 4 bytes
    pasa callada; el sanitizer la caza (UBSan en la suma con signo, o ASan en la escritura si se compila
    solo con ASan). Distinto de `indice_desborde`, que usa 2^31 entradas y sí tropieza con el guarda."""
    first = 4611686018427388160   # 0x4000000000000100 -> (int)first = 256, fuera del array de /Size 3
    cnt = 4611686020574871296     # 0x400000007FFFFF00 ; first+cnt = 0x8000000080000000 -> negativo
    datos = b"\x00" * 12          # 4 entradas de 3 bytes; la primera ya escribe en x32[256]
    cuerpo = (b"<< /Type /XRef /Size 3 /W [1 1 1] /Index [%d %d] /Root 2 0 R /Length %d >>\n"
              b"stream\n%s\nendstream" % (first, cnt, len(datos), datos))
    out = bytearray(b"%PDF-1.5\n%\xe2\xe3\xcf\xd3\n" + _COMENTARIO)
    off = len(out)
    out += b"1 0 obj\n" + cuerpo + b"\nendobj\n"
    out += b"startxref\n%d\n%%%%EOF\n" % off
    return bytes(out)


def funcion_enorme(n=50000):
    """Función tipo 4 descomunal pero VÁLIDA: `{ pop pop false { <n sumas distintas> pop } if 0 0 0 }`. Es un
    programa grande con una rama condicional muerta hacia adelante. Un JIT que no comprueba el alcance de
    sus saltos condicionales (ARM64, imm19 = ±1 MB) la trunca cuando el cuerpo compila a más de 1 MB de
    código y salta fuera de la zona mapeada al ejecutarla (Anacleto, jit.c). Las constantes son todas
    distintas para que no se enrolle como bucle ni se pliegue como secuencia repetida. Se evalúa al pintar
    el sombreado tipo 1. Nota: si el código pasara de ~8 MB, el motor hace fallback al intérprete y no
    cae; por eso n se mantiene en la ventana que compila entre 1 y 2 MB."""
    partes = [b"0.0 "]
    for i in range(n):
        partes.append(b"%.9f add " % (1000000.0 + i * 3.1400009 + (i * i) * 1e-6))
    prog = b"{ pop pop false { " + b"".join(partes) + b"pop } if 0 0 0 }"
    comp = zlib.compress(prog, 9)
    fn = (b"<< /FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1] /Filter /FlateDecode /Length %d >>\n"
          b"stream\n%s\nendstream" % (len(comp), comp))
    o = pagina_simple(b"q 0 0 500 500 re W n /Sh sh Q", recursos=b"/Shading << /Sh 5 0 R >>")
    o[5] = b"<< /ShadingType 1 /ColorSpace /DeviceRGB /Domain [0 1 0 1] /Function 6 0 R >>"
    o[6] = fn
    return ensamblar(o, 1)


def ccitt_gigante(lado=1 << 24):
    """Imagen CCITTFaxDecode (G4) de 1 bit con `/Columns` y `/Height` de 2^24 sobre un stream de 3 bytes (solo
    EOFB). La imagen en sí es diminuta (`/Width 1`), pero un decodificador que rellena en blanco las filas que
    faltan reserva Columns/8 × Height = 2^45 bytes (PDFinitivo 0.1.4, imagen.rs: `datos.resize(ancho * p.h)`,
    con cada dimensión acotada por separado a 2^24 pero no su producto). Distinto de `ancho_gigante`, que es
    una imagen sin filtro con /Width y /Height de 2^31."""
    eofb = b"\x00\x10\x01"                         # 000000000001 000000000001: fin de la página
    img = (b"<< /Type /XObject /Subtype /Image /Width 1 /Height %d /BitsPerComponent 1 /ColorSpace /DeviceGray "
           b"/Filter /CCITTFaxDecode /DecodeParms << /K -1 /Columns %d /Rows %d >> /Length %d >>\n"
           b"stream\n%s\nendstream" % (lado, lado, lado, len(eofb), eofb))
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = img
    return ensamblar(o, 1)


def jpeg_sin_huffman():
    """Imagen DCTDecode (JPEG baseline, gris, 64×64) sin ningún segmento DHT: el escaneo usa las tablas de
    Huffman 0, que nadie define. Pasa en JPEG «abreviados» reales (fotogramas MJPEG que dan por supuestas las
    tablas estándar). Un decodificador que no lo comprueba indexa una tabla vacía (PDFinitivo 0.1.4, jpeg.rs:
    `h.rapida[...]` con la tabla por defecto: pánico en Rust; en C sería una lectura fuera de límites)."""
    qz = bytes([16] * 64)
    jpg = bytearray(b"\xff\xd8")                                  # SOI
    jpg += b"\xff\xdb\x00\x43\x00" + qz                           # DQT 0
    jpg += b"\xff\xc0\x00\x0b\x08\x00\x40\x00\x40\x01\x01\x11\x00"  # SOF0 64x64, 1 componente, tabla Q 0
    jpg += b"\xff\xda\x00\x08\x01\x01\x00\x00\x3f\x00"            # SOS: componente 1, tablas DC 0 / AC 0
    jpg += bytes((i * 37 + 11) % 255 for i in range(512))          # entropía cualquiera, sin 0xFF
    jpg += b"\xff\xd9"                                            # EOI
    img = (b"<< /Type /XObject /Subtype /Image /Width 64 /Height 64 /BitsPerComponent 8 /ColorSpace /DeviceGray "
           b"/Filter /DCTDecode /Length %d >>\nstream\n%s\nendstream" % (len(jpg), bytes(jpg)))
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = img
    return ensamblar(o, 1)


def jpx_componente_vacio():
    """Imagen JPXDecode (JPEG 2000) de dos componentes cuyo segundo mide 0 píxeles de ancho: la rejilla empieza en
    x = 1 y ese componente se submuestrea a 1 de cada 255 (ceil(200/255) - ceil(1/255) = 0). Quien solo comprueba la
    altura lee la primera muestra de un plano vacío (parrocha 0.1.12, jpx.cpp: `sy >= PH`, sin mirar `PW`)."""
    seg = lambda marca, datos: marca + struct.pack(">H", len(datos) + 2) + datos
    jpx = b"\xff\x4f"                                                                 # SOC
    jpx += seg(b"\xff\x51", struct.pack(">H8IH", 0, 200, 200, 1, 0, 200, 200, 0, 0, 2)
               + bytes([7, 1, 1, 7, 255, 1]))                                         # SIZ: 8 bits, 1x1 y 255x1
    jpx += seg(b"\xff\x52", bytes([0, 0, 0, 1, 0, 0, 4, 4, 0, 1]))                    # COD: 0 niveles, 64x64, 5-3
    jpx += seg(b"\xff\x5c", bytes([0x40, 8 << 3]))                                    # QCD sin cuantificar
    paquetes = b"\x00\x00"                                                            # uno vacío por componente
    jpx += seg(b"\xff\x90", struct.pack(">HIBB", 0, 14 + len(paquetes), 0, 1))        # SOT
    jpx += b"\xff\x93" + paquetes + b"\xff\xd9"                                       # SOD ... EOC
    img = (b"<< /Type /XObject /Subtype /Image /Width 199 /Height 200 /BitsPerComponent 8 /ColorSpace [/DeviceN [/A /B] "
           b"/DeviceRGB 6 0 R] "
           b"/Filter /JPXDecode /Length %d >>\nstream\n%s\nendstream" % (len(jpx), jpx))
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = img
    o[6] = flujo(b"{ 0 }", b"/FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1] ")
    return ensamblar(o, 1)


def guion_q(n_guion=100000, n_q=40000):
    """Un patrón de guiones de 100.000 números y luego 40.000 `q` sin `Q`. Un motor que copia a fondo el
    estado gráfico en cada `q`, con el array de guiones incluido, y no limita la pila de `q`, reserva
    100.000 × 8 B × 40.000 ≈ 32 GB (Teseo 6773e16, interp.rs: `saved.push(state.clone())`). Los que
    comparten el patrón por referencia apenas lo notan. Va comprimido: unos pocos KB en disco."""
    cont = (b"[" + b"0.1 " * n_guion + b"] 0 d\n" + b"q\n" * n_q + b"0 0 1 RG 10 10 m 490 490 l S\n")
    comp = zlib.compress(cont, 9)
    o = pagina_simple(b"")
    o[4] = b"<< /Filter /FlateDecode /Length %d >>\nstream\n%s\nendstream" % (len(comp), comp)
    return ensamblar(o, 1)


def longitud_propia():
    """El `/Length` del contenido de la página es una referencia indirecta a su propio objeto: para leer el
    stream hay que resolver el objeto, y para resolverlo hay que leer el stream. Un lector que no marca los
    objetos a medio leer recursiona sin fin (goPDF v0.1.0, pdf/doc.go: desborda la pila de Go, error fatal)."""
    o = pagina_simple(b"")
    data = b"0 0 1 rg 50 50 400 400 re f"
    o[4] = b"<< /Length 4 0 R >>\nstream\n%s\nendstream" % data
    return ensamblar(o, 1)


def xref_negativa():
    """Tabla xref clásica cuya subsección empieza en el objeto -1. Un lector que solo comprueba `num < len`
    indexa su tabla con un número negativo (goPDF v0.1.0, pdf/doc.go: pánico por índice fuera de rango)."""
    pdf = ensamblar(pagina_simple(b"0 0 1 rg 50 50 400 400 re f"), 1)
    i = pdf.rindex(b"\nxref\n") + len(b"\nxref\n")
    j = pdf.index(b"\n", i)
    cab = pdf[i:j].split()                     # "0 N"
    return pdf[:i] + b"-1 %d" % (int(cab[1]) + 1) + b"\n0000000000 65535 f \n" + pdf[j + 1:]


def type3_anidado(niveles=12):
    """PDF válido: texto en una fuente Type3 dentro de Form XObjects anidados (cada nivel escribe una letra y
    dibuja el siguiente), así que los glifos se ejecutan con 2 a 13 marcos ya apilados. Un intérprete que
    agranda su pila de marcos con `realloc` mientras el bucle de fuera guarda un puntero al marco viejo lee y
    escribe memoria liberada (Anacleto 0.2.0, contenido.c: `mostrar_type3` → `empuja_marco`)."""
    o = pagina_simple(b"/Fm0 Do", recursos=b"/XObject << /Fm0 10 0 R >>")
    o[5] = (b"<< /Type /Font /Subtype /Type3 /FontBBox [0 0 1000 1000] /FontMatrix [0.001 0 0 0.001 0 0] "
            b"/CharProcs << /a 6 0 R >> /Encoding << /Type /Encoding /Differences [97 /a] >> "
            b"/FirstChar 97 /LastChar 97 /Widths [1000] /Resources << >> >>")
    o[6] = flujo(b"1000 0 0 0 1000 1000 d1 0 0 1000 1000 re f")
    for k in range(niveles):
        c = b"0 0.3 0.6 rg BT /T3 20 Tf %d 400 Td (a) Tj ET" % (20 + 30 * k)
        rec = b"/Font << /T3 5 0 R >>"
        if k + 1 < niveles:
            c += b" /Fm%d Do" % (k + 1)
            rec += b" /XObject << /Fm%d %d 0 R >>" % (k + 1, 11 + k)
        o[10 + k] = flujo(c, b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] /Resources << %s >>" % rec)
    return ensamblar(o, 1)


def contenidos_miles(n=300000):
    """PDF válido: el /Contents de la página es un array de 300.000 streams pequeños (cada uno pinta una
    franja de un degradado). Quien descomprime los streams de /Contents con un hilo del sistema por stream,
    sin tope, crea 300.000 hilos, uno tras otro, y solo crearlos ya pasa del límite (Cota PDF 0.1.9,
    render/content.rs: `page_contents` hace un `spawn` por stream dentro de `thread::scope`; con 100.000
    tarda 37 s, y MuPDF, 0,7). MuPDF, PDFium, Teseo y PDFinitivo lo dibujan en 0,2-2,4 s; kret, en 13."""
    o = pagina_simple(b"")
    refs = b" ".join(b"%d 0 R" % (4 + k) for k in range(n))
    o[3] = (b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 500 500] /Resources << >> /Contents [%s] >>" % refs)
    for k in range(n):
        o[4 + k] = flujo(b"%.4f 0.3 0.6 rg 0 %.4f 500 0.005 re f" % (k / n, 500 * k / n))
    return ensamblar(o, 1)


def nombre_hex():
    """PDF válido: el contenido dibuja `/Im#31 Do` (el nombre `Im1`, con la `1` escrita como `#31`), y el
    diccionario de XObjects tiene la imagen `Im1` y además un Form con la clave `/Im#2331` (el nombre `Im#31`).
    Un prefiltro que compara los nombres sin decodificar los `#xx` toma el Form por el objetivo del `Do`,
    mientras el intérprete de verdad, que sí los decodifica, pinta la imagen (KriptaPDF 1.0.0,
    kripta_fijo_franjas.inc: `bp_fj_solo_ops` deja pasar la página a una superficie falsa de 16 floats y
    la imagen se escribe fuera de ella, en `.bss`). Lo correcto: la imagen, azul, en el cuadro central."""
    img = b"\x20\x40\xc0" * 64  # 8x8 RGB, azul
    o = pagina_simple(b"q 300 0 0 300 100 100 cm /Im#31 Do Q",
                      recursos=b"/XObject << /Im#2331 5 0 R /Im1 6 0 R >>")
    o[5] = flujo(b"0 1 0 rg 0 0 500 500 re f", b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] ")
    o[6] = flujo(img, b"/Type /XObject /Subtype /Image /Width 8 /Height 8 /ColorSpace /DeviceRGB "
                      b"/BitsPerComponent 8 ")
    return ensamblar(o, 1)


def motas_colores(n=1000000):
    """PDF válido: un millón de puntos (trazos de longitud cero `x y m x y l S` con remate redondo, como los del
    helipuerto), cada uno de un color distinto del anterior (dos grises alternos), en una rejilla. Quien abre un
    lote nuevo de puntos por cada cambio de color y le reserva una franja de página entera se queda sin memoria
    (PDFinitivo 0.1.5, lista.rs: cada `Motas` reserva w × 32 × 2 bytes, unos 64 KB a 1000 px, así que con unos
    400.000 puntos pasa de 24 GB). Lo correcto: una rejilla gris de puntos, en unos segundos."""
    lado = int(n ** 0.5) + 1
    paso = 480.0 / lado
    partes = [b"1 J 0.2 w\n"]
    for k in range(n):
        x, y = 10 + paso * (k % lado), 10 + paso * (k // lado)
        partes.append(b"%s G %.3f %.3f m %.3f %.3f l S\n" % (b"0" if k % 2 else b"0.5", x, y, x, y))
    datos = zlib.compress(b"".join(partes), 6)
    o = pagina_simple(b"")
    o[4] = flujo(datos, b"/Filter /FlateDecode ")
    return ensamblar(o, 1)


def punto_guion():
    """PDF válido: un punto (trazo de longitud cero con remate redondo), luego una línea con guiones mucho más
    finos que el píxel y luego otro punto, varias veces. Anacleto 0.3.0 (dispositivo.c, `trazar_guion_micro`)
    libera la máscara de los puntos al reservar el acumulador de los guiones sin olvidar el puntero: el punto
    siguiente escribe en memoria liberada y al cerrar se libera dos veces. Lo correcto: dos discos negros y una
    línea gris."""
    c = [b"0 G"]
    for k in range(4):
        y = 100 + 80 * k
        c.append(b"[] 0 d 1 J 4 w 100 %d m 100 %d l S" % (y, y))
        c.append(b"0 J 2 w [0.0002 0.0002] 0 d 150 %d m 450 %d l S" % (y, y))
        c.append(b"[] 0 d 1 J 4 w 400 %d m 400 %d l S" % (y + 40, y + 40))
    return ensamblar(pagina_simple(b"\n".join(c)), 1)


def fuente_directa(n_w=250000, n_tf=1000000):
    """Una fuente Type0 (sin incrustar y sin /FontDescriptor: casi válida) escrita como diccionario directo en los /Resources de la página (no es una
    referencia), con un /W de un cuarto de millón de entradas `c [1]` (c de 0 a 65.535, dando vueltas), y un millón de `/F1 12 Tf` seguidos. Centollo 1.1.0
    (src/native/text.rs, `Tf`) busca cada fuente directa en su caché comparando el diccionario entero con `==`, así
    que cada `Tf` recorre todos los anchos. Lo correcto: cargar la fuente una vez y dibujar un poco de texto
    (Arial sin incrustar: cualquier sustituta vale)."""
    anchos = b" ".join(b"%d [1]" % (k % 65536) for k in range(n_w))
    fuente = (b"<< /Type /Font /Subtype /Type0 /BaseFont /Arial /Encoding /Identity-H /DescendantFonts [<< /Type /Font "
              b"/Subtype /CIDFontType2 /BaseFont /Arial /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) "
              b"/Supplement 0 >> /CIDToGIDMap /Identity /W [" + anchos + b"] >>] >>")
    c = zlib.compress(b"BT\n" + b"/F1 12 Tf\n" * n_tf + b"10 100 Td <00410042> Tj\nET\n", 9)
    o = pagina_simple(b"", recursos=b"/Font << /F1 " + fuente + b" >>")
    o[4] = flujo(c, b"/Filter /FlateDecode ")
    return ensamblar(o, 1)


def fuentes_alias(n_w=250000, n_tf=1000000, alias=200):
    """`fuente_directa` con 200 nombres más, todos de la misma fuente pequeña (una referencia), que se usan
    una vez cada uno antes del millón de `Tf` de la fuente directa. Quien recuerda los nombres ya resueltos en una
    tabla con tope (Centollo 1.3.0, src/native/text.rs, `select`: 128 por flujo) la llena con los alias y vuelve a
    comparar el diccionario entero en cada `Tf`. Lo correcto, lo mismo: cargar cada fuente una vez."""
    anchos = b" ".join(b"%d [1]" % (k % 65536) for k in range(n_w))
    fuente = (b"<< /Type /Font /Subtype /Type0 /BaseFont /Arial /Encoding /Identity-H /DescendantFonts [<< /Type /Font "
              b"/Subtype /CIDFontType2 /BaseFont /Arial /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) "
              b"/Supplement 0 >> /CIDToGIDMap /Identity /W [" + anchos + b"] >>] >>")
    c = zlib.compress(b"BT\n" + b"".join(b"/A%d 12 Tf\n" % k for k in range(alias)) + b"/F1 12 Tf\n" * n_tf
                      + b"10 100 Td <00410042> Tj\nET\n", 9)
    nombres = b" ".join(b"/A%d 5 0 R" % k for k in range(alias))
    o = pagina_simple(b"", recursos=b"/Font << " + nombres + b" /F1 " + fuente + b" >>")
    o[4] = flujo(c, b"/Filter /FlateDecode ")
    o[5] = b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"
    return ensamblar(o, 1)


def diccionario_ancho(n=400000):
    """PDF válido: los /XObject de la página son un diccionario directo de 400.000 nombres distintos, todos del mismo
    Form, y el contenido dibuja el último. Quien compara cada clave nueva con todas las anteriores para detectar las
    repetidas tarda un tiempo cuadrático (kret y KriptaPDF, bp_pdf.c: `parse_dict_and_stream`, un `strcmp` por
    clave ya leída). Lo correcto: un cuadro azul."""
    nombres = b" ".join(b"/Objeto%07d 5 0 R" % k for k in range(n))
    o = pagina_simple(b"/Objeto%07d Do" % (n - 1), recursos=b"/XObject << " + nombres + b" >>")
    o[5] = flujo(b"0 0 1 rg 50 50 400 400 re f", b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] ")
    return ensamblar(o, 1)


def smask_recursiva():
    """PDF válido: la página usa `/GS0 gs`, cuya SMask es un grupo que usa su propio `/GS0 gs` (el de sus /Resources, un
    ExtGState neutro). Quien busca los recursos del grupo en los de la página vuelve a entrar en la misma SMask sin
    fin (Tinta 0.4.0, raster/interp.rs: `op_gs` -> `render_smask` -> `op_gs`). Lo correcto: un cuadro azul a medias."""
    o = pagina_simple(b"/GS0 gs 0 0 1 rg 50 50 400 400 re f", recursos=b"/ExtGState << /GS0 5 0 R >>")
    o[5] = b"<< /Type /ExtGState /SMask << /Type /Mask /S /Luminosity /G 6 0 R >> >>"
    o[6] = flujo(b"/GS0 gs 0.5 g 0 0 500 500 re f",
                 b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] /Group << /S /Transparency /CS /DeviceGray >> "
                 b"/Resources << /ExtGState << /GS0 7 0 R >> >> ")
    o[7] = b"<< /Type /ExtGState /ca 1 >>"
    return ensamblar(o, 1)


def union_enorme():
    """PDF válido: una línea con una esquina, unión redonda y un grosor de 10^24 pt (y 1 pt de línea fina encima). Quien
    calcula cuántos segmentos lleva el arco con `acos(1 - tolerancia / radio)` lo redondea a acos(1) = 0 y le salen
    infinitos (Colibrí 1.2.1, raster.rs). Lo correcto: la página azul entera."""
    return ensamblar(pagina_simple(b"0 0 1 RG 1 j 1" + b"0" * 24 + b" w 100 100 m 400 100 l 400 400 l S\n"
                                   b"1 0 0 RG 1 w 100 100 m 400 100 l 400 400 l S"), 1)


def _sombreado(prog):
    """Una página con un sombreado de tipo 1 cuya función de tipo 4 es `prog` (entran x e y; salen tres colores)."""
    c = zlib.compress(prog, 9)
    o = pagina_simple(b"q 0 0 500 500 re W n /Sh sh Q", recursos=b"/Shading << /Sh 5 0 R >>")
    o[5] = b"<< /ShadingType 1 /ColorSpace /DeviceRGB /Domain [0 1 0 1] /Matrix [500 0 0 500 0 0] /Function 6 0 R >>"
    o[6] = flujo(c, b"/FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1] /Filter /FlateDecode ")
    return ensamblar(o, 1)


def ps4_vacia():
    """Función tipo 4 mal formada: ocho `dup 0 gt { add } if` seguidos sobre dos valores, así que la pila se vacía a
    medio camino. Quien repite el bloque sin comprobar la altura de la pila lee fuera de ella (reader-core 0.3.0,
    ps_vm.rs, `exec_guarded_iter`: pánico por índice)."""
    return _sombreado(b"{ " + b"dup 0 gt { add } if " * 8 + b"dup dup }")


def ps4_negada(n=60):
    """PDF válido: una función tipo 4 corta que suma `x + (x + 1)` n veces y al final cambia el signo. Cada suma usa dos
    veces la anterior: quien mete el signo hacia dentro de cada sumando sin recordar los ya hechos trabaja 2^n (Legio
    0.1.0, funcion.c, al simplificar). Lo correcto: un degradado liso, al momento."""
    return _sombreado(b"{ pop " + b"dup 1 add add " * n + b"neg sin abs dup dup }")


def fase_guion():
    """PDF válido: líneas con guiones `[3 2]` y fases de 36 cifras. Quien reduce la fase restando periodos con
    aritmética de coma flotante se queda con un resto enorme y luego lo resta guion a guion (Churro 2, Bloste.masa)."""
    c = [b"0 G 2 w"]
    for k in range(20):
        c.append(b"[3 2] %d d 20 %d m 480 %d l S" % (3 * 10 ** 35 + 7 * 10 ** 34 * k, 40 + 20 * k, 40 + 20 * k))
    return ensamblar(pagina_simple(b"\n".join(c)), 1)


def guion_lejano(largo=10 ** 9):
    """PDF válido: líneas con guiones de 5 pt que salen de la página y acaban a mil millones de puntos. Quien parte la
    línea entera en guiones antes de recortarla a la página hace cientos de millones por línea (Solstice 0.1.0,
    render/path.rs). Lo correcto: unas líneas de guiones, al momento."""
    c = [b"0 G 1 w [3 2] 0 d"]
    for k in range(8):
        c.append(b"20 %d m %d %d l S" % (40 + 50 * k, largo, 60 + 50 * k))
    return ensamblar(pagina_simple(b"\n".join(c)), 1)


def longitud_cadena(n=60000):
    """El segundo flujo del contenido es el primero de una cadena de n streams mal formados: el /Length de cada uno
    apunta al stream siguiente en vez de a un entero. Quien resuelve un /Length leyendo antes
    el objeto entero baja un nivel de recursión por eslabón (Solstice 0.1.0, pdf/doc.rs). Lo
    correcto: buscar su `endstream` o dar un error."""
    o = pagina_simple(b"0 0 1 rg 50 50 400 400 re f")
    o[3] = o[3].replace(b"/Contents 4 0 R", b"/Contents [4 0 R 5 0 R]")
    for k in range(n):
        o[5 + k] = b"<< /Length %d 0 R >>\nstream\n0 g\nendstream" % (6 + k)
    o[5 + n] = b"3"
    return ensamblar(o, 1)


def contenido_inflado(mb=300):
    """PDF válido: un /Contents con dos streams, el primero de más de 4 MB comprimidos que se infla unas 70 veces (casi
    todo, espacios) y el segundo, pequeño. Quien reserva 64 veces el tamaño comprimido y al juntar el segundo resta de
    más escribe fuera de su memoria (parrocha 0.1.11, content/interp.cpp, `big_content_stream`)."""
    r = random.Random(7)
    comp = zlib.compressobj(9)
    partes, bruto, tam = [], 0, 0
    while bruto < mb << 20:
        # 8 KB: 8.000 espacios y unos doscientos bytes de números al azar en operadores neutros
        t = b" " * 8000 + b" ".join(b"%d.%09d w" % (r.randrange(1, 9), r.randrange(10 ** 9)) for _ in range(15)) + b"\n"
        d = comp.compress(t)
        partes.append(d)
        bruto += len(t)
    partes.append(comp.flush())
    o = pagina_simple(b"")
    o[3] = o[3].replace(b"/Contents 4 0 R", b"/Contents [4 0 R 5 0 R]")
    o[4] = flujo(b"".join(partes), b"/Filter /FlateDecode ")
    o[5] = flujo(b"0 0 1 rg 50 50 400 400 re f")
    return ensamblar(o, 1)


def puntos_grosor(n=1000000):
    """PDF válido: un millón de puntos (trazos de longitud cero con remate redondo) que alternan entre dos grosores.
    Quien guarda la forma del punto solo para el último grosor la rehace en cada uno (Legio 0.1.0, puntos.c). Lo
    correcto: una rejilla gris, en unos segundos, como en `motas_colores`."""
    lado = int(n ** 0.5) + 1
    partes = [b"0.25 0 0 0.25 0 0 cm 1 J 0 G\n"]
    for k in range(n):
        x, y = 20 + 1900 * (k % lado) // lado, 20 + 1900 * (k // lado) // lado
        partes.append(b"%d w %d %d m %d %d l S\n" % (4 if k % 2 else 6, x, y, x, y))
    o = pagina_simple(b"")
    o[4] = flujo(zlib.compress(b"".join(partes), 6), b"/Filter /FlateDecode ")
    return ensamblar(o, 1)


def jbig2_ciclo():
    """Imagen JBIG2Decode cuyo /JBIG2Globals es un stream JBIG2Decode que se da a sí mismo como /JBIG2Globals. Quien
    descodifica los globales con la misma función que los demás streams, sin contar la profundidad, no acaba nunca
    (Solstice 0.2.1, doc.rs: `resolve_jbig2_globals_in_parms` y `decode_stream` se llaman la una a la otra)."""
    datos = b"\x00\x00\x00\x00\x33\x00\x01\x00\x00\x00\x00"        # un segmento de fin de fichero
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = flujo(datos, b"/Type /XObject /Subtype /Image /Width 64 /Height 64 /BitsPerComponent 1 /ColorSpace "
                        b"/DeviceGray /Filter /JBIG2Decode /DecodeParms << /JBIG2Globals 6 0 R >> ")
    o[6] = flujo(datos, b"/Filter /JBIG2Decode /DecodeParms << /JBIG2Globals 6 0 R >> ")
    return ensamblar(o, 1)


def _cff(glifo, letras=None, charset=b"\x00\x00\x22"):
    """Una fuente CFF mínima con dos glifos, .notdef y A (SID 34), y `glifo` como programa de la A. Con `letras`, el índice
    de glifos es ese, tal cual."""
    def indice(cosas):
        if not cosas:
            return b"\x00\x00"
        off, cab = 1, b""
        for c in list(cosas) + [b""]:
            cab += struct.pack(">H", off)
            off += len(c)
        return struct.pack(">HB", len(cosas), 2) + cab + b"".join(cosas)
    num = lambda v: b"\x1d" + struct.pack(">i", v)
    privado = b"\x8b\x14\x8b\x15"                                    # defaultWidthX 0, nominalWidthX 0
    letras = letras or indice([b"\x0e", glifo])
    fijo = b"\x01\x00\x04\x02" + indice([b"X"])
    largo_top = len(indice([num(0) + b"\x0f" + num(0) + b"\x11" + num(0) * 2 + b"\x12"]))
    base = len(fijo) + largo_top + 4                                 # tras los INDEX de cadenas y subrutinas, vacíos
    top = (num(base) + b"\x0f" + num(base + len(charset)) + b"\x11"
           + num(len(privado)) + num(base + len(charset) + len(letras)) + b"\x12")
    return fijo + indice([top]) + indice([]) * 2 + charset + letras + privado


def _con_cff(glifo, **otro):
    cff = _cff(glifo, **otro)
    o = pagina_simple(b"BT /F1 300 Tf 100 100 Td (A) Tj ET", recursos=b"/Font << /F1 5 0 R >>")
    o[5] = (b"<< /Type /Font /Subtype /Type1 /BaseFont /X /FirstChar 65 /LastChar 65 /Widths [600] "
            b"/Encoding /StandardEncoding /FontDescriptor 6 0 R >>")
    o[6] = (b"<< /Type /FontDescriptor /FontName /X /Flags 32 /FontBBox [0 0 1000 1000] /ItalicAngle 0 /Ascent 800 "
            b"/Descent 0 /CapHeight 700 /StemV 80 /FontFile3 7 0 R >>")
    o[7] = flujo(cff, b"/Subtype /Type1C ")
    return ensamblar(o, 1)


def seac_ciclo():
    """Fuente CFF cuya A es un `endchar` de cuatro operandos (el SEAC de Type 1: un glifo hecho de otros dos) con la
    propia A como letra base y como acento. Sin tope de profundidad, la pila se desborda (Solstice 0.2.1, cff.rs)."""
    return _con_cff(b"\x8b\x8b" + bytes([139 + 65]) * 2 + b"\x0e")   # 0 0 65 65 endchar


def cff_sin_operandos():
    """Fuente CFF cuya A usa todos los operadores de dibujo de Type 2 con la pila vacía. Quien da por hecho el
    operando lee fuera de la pila (Solstice 0.2.1, cff.rs: `vmoveto`)."""
    return _con_cff(b"\x04\x16\x15\x05\x06\x07\x08\x18\x19\x1a\x1b\x1e\x1f\x0a\x1d\x0c\x22\x0c\x23\x0c\x24\x0c\x25\x0e")


def mascara_negativa():
    """Imagen con una máscara explícita (/Mask) de /Width -1 y /Height -1. Pasados a enteros sin signo, su producto
    da 1 y se cuela por cualquier tope de píxeles (Solstice 0.2.1, content.rs)."""
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = flujo(bytes(range(192)), b"/Type /XObject /Subtype /Image /Width 8 /Height 8 /BitsPerComponent 8 "
                                    b"/ColorSpace /DeviceRGB /Mask 6 0 R ")
    o[6] = flujo(b"\xa5" * 8, b"/Type /XObject /Subtype /Image /Width -1 /Height -1 /ImageMask true "
                              b"/BitsPerComponent 1 ")
    return ensamblar(o, 1)


def _con_jpx(jpx):
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = flujo(jpx, b"/Type /XObject /Subtype /Image /Width 64 /Height 64 /BitsPerComponent 8 "
                      b"/ColorSpace /DeviceGray /Filter /JPXDecode ")
    return ensamblar(o, 1)


def jpx_caja_corta():
    """Imagen JPXDecode con una caja JP2 de longitud extendida (XLBox) que dice medir 8 bytes, menos que su propia
    cabecera de 16: el final de la caja queda antes que el principio (Solstice 0.2.1, jpx.rs)."""
    firma = b"\x00\x00\x00\x0cjP  \r\n\x87\n"
    return _con_jpx(firma + b"\x00\x00\x00\x01jp2h" + struct.pack(">Q", 8) + bytes(64))


def glifo_uni():
    """Fuente con un /Differences cuyo nombre de glifo empieza por `uni` y sigue con letras de dos y tres bytes en
    UTF-8: cortar por el cuarto byte parte una letra por la mitad (Solstice 0.2.1, font/mod.rs)."""
    o = pagina_simple(b"BT /F1 200 Tf 100 100 Td (ABC) Tj ET", recursos=b"/Font << /F1 5 0 R >>")
    o[5] = (b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding << /Type /Encoding /Differences "
            b"[65 /uni0#C3#A9#C3#A9 /uni#E2#82#AC#E2#82#AC /u#C3#A9#C3#A9] >> >>")
    return ensamblar(o, 1)


def indexed_ciclo():
    """Imagen cuyo espacio de color es un /Indexed con él mismo como base. Quien baja a la base sin tope de profundidad
    desborda la pila (Centollo 1.4.0, colors.rs: `blank`)."""
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = flujo(bytes(64), b"/Type /XObject /Subtype /Image /Width 8 /Height 8 /BitsPerComponent 8 /ColorSpace 6 0 R ")
    o[6] = b"[/Indexed 6 0 R 255 <" + b"00" * 768 + b">]"
    return ensamblar(o, 1)


def cadena_repetida():
    """Fuente cuyo /Widths son 50.000 referencias a la misma cadena de 1 MB. Quien sustituye cada referencia por una
    copia de su valor pide 50 GB (Centollo 1.4.0, direct.rs: `replace`)."""
    o = pagina_simple(b"BT /F1 200 Tf 100 100 Td (ABC) Tj ET", recursos=b"/Font << /F1 5 0 R >>")
    o[5] = (b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /FirstChar 0 /LastChar 255 /Widths ["
            + b"6 0 R " * 50000 + b"] >>")
    o[6] = b"(" + b"x" * (1 << 20) + b")"
    return ensamblar(o, 1)


def ccitt_tramos_cero(pares=8000):
    """Imagen CCITTFaxDecode (G3, /K 0) de 8 columnas cuya primera fila son miles de tramos de longitud cero, blanco y negro
    por turnos: ninguno avanza, y quien apunta cada cambio de color en un búfer del ancho de la fila escribe fuera de él
    (BoquitaPDF 3.2.0, pgb_ccitt.c)."""
    bits = ("00110101" + "0000110111") * pares
    bits += "0" * (-len(bits) % 8)
    datos = int(bits, 2).to_bytes(len(bits) // 8, "big")
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = flujo(datos, b"/Type /XObject /Subtype /Image /Width 8 /Height 8 /BitsPerComponent 1 /ColorSpace /DeviceGray "
                        b"/Filter /CCITTFaxDecode /DecodeParms << /K 0 /Columns 8 /Rows 8 >> ")
    return ensamblar(o, 1)


def cff_indice_desordenado():
    """Fuente CFF cuyo índice de glifos lleva, entre dos desplazamientos correctos, otros dos a 1 GB de distancia. Quien
    solo comprueba el último lee el glifo fuera de la fuente (BoquitaPDF 3.2.0, pgb_font.c: `cff_index_item`)."""
    lejos = 1 << 30
    letras = struct.pack(">HBIIII", 3, 4, 1, lejos, lejos + 10, 4) + b"\x0e" * 3
    return _con_cff(None, letras=letras, charset=b"\x00\x00\x22\x00\x23")


def malla_fila_enorme():
    """Sombreado de tipo 5 (malla en retícula) con /VerticesPerRow de 2^40 y unos bytes de datos. Quien reserva la fila
    antes de mirar cuántos vértices hay pide terabytes o escribe donde no debe (BoquitaPDF, pgb_mesh.c)."""
    o = pagina_simple(b"/S sh", recursos=b"/Shading << /S 5 0 R >>")
    o[5] = flujo(bytes(range(70)), b"/ShadingType 5 /ColorSpace /DeviceRGB /BitsPerCoordinate 16 /BitsPerComponent 8 "
                                   b"/VerticesPerRow 1099511627776 /Decode [0 600 0 600 0 1 0 1 0 1] ")
    return ensamblar(o, 1)


def ps4_cuadrados(n=60):
    """Función tipo 4 con dos condicionales seguidos cuyo cuerpo eleva al cuadrado 60 veces (`dup mul`). Quien recorre el
    grafo de dependencias sin apuntar lo visitado tarda 2^60 pasos (BoquitaPDF, pgb_ps.c: `ssa_mark_deps`)."""
    prog = b"{ pop " + (b"dup 0.5 gt { " + b"dup mul " * n + b"} if ") * 2 + b"dup dup }"
    return _sombreado(prog)


def jpx_componentes(n=60):
    """Imagen JPEG 2000 de 60 componentes, sin /ColorSpace y con un /Decode de 120 números. Quien los apunta en un array
    de tamaño fijo escribe fuera de la pila (Fiuu-Boom 0.1.0, imagen.rpgle: sitio para 32)."""
    seg = lambda marca, datos: marca + struct.pack(">H", len(datos) + 2) + datos
    paquetes = b"\x00" * n                                                            # uno vacío por componente
    jpx = (b"\xff\x4f" + seg(b"\xff\x51", struct.pack(">H8IH", 0, 64, 64, 0, 0, 64, 64, 0, 0, n) + bytes([7, 1, 1]) * n)
           + seg(b"\xff\x52", bytes([0, 0, 0, 1, 0, 0, 4, 4, 0, 1])) + seg(b"\xff\x5c", bytes([0x40, 8 << 3]))
           + seg(b"\xff\x90", struct.pack(">HIBB", 0, 14 + n, 0, 1)) + b"\xff\x93" + paquetes + b"\xff\xd9")
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = flujo(jpx, b"/Type /XObject /Subtype /Image /Width 64 /Height 64 /BitsPerComponent 8 /Filter /JPXDecode "
                      b"/Decode [" + b"0 1 " * n + b"] ")
    return ensamblar(o, 1)


def funciones_lista(n=31):
    """Sombreado axial cuya /Function es una lista de 31 funciones de una salida y otra de 32. Quien comprueba cuántas
    salidas da cada una después de escribirlas se sale del búfer (Fiuu-Boom 0.1.0, color.rpgle: `fnColor`)."""
    fn = lambda k: b"<< /FunctionType 2 /Domain [0 1] /C0 [" + b"0 " * k + b"] /C1 [" + b"1 " * k + b"] /N 1 >> "
    o = pagina_simple(b"/Sh sh", recursos=b"/Shading << /Sh 5 0 R >>")
    o[5] = (b"<< /ShadingType 2 /ColorSpace /DeviceRGB /Coords [0 0 500 0] /Function [" + fn(1) * n + fn(32) + b"] >>")
    return ensamblar(o, 1)


def espacio_propio():
    """Imagen cuyo /ColorSpace es una lista de un elemento que se contiene a sí misma: `6 0 obj [6 0 R]` (Fiuu-Boom
    0.1.0, color.rpgle: `espacio` se llama a sí mismo sin fin)."""
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = flujo(b"\x80" * 192, b"/Type /XObject /Subtype /Image /Width 8 /Height 8 /BitsPerComponent 8 /ColorSpace 6 0 R ")
    o[6] = b"[6 0 R]"
    return ensamblar(o, 1)


def objstm_propio():
    """Object stream cuyo /N es una referencia a un objeto guardado dentro de él: para abrirlo hay que haberlo abierto
    (Fiuu-Boom 0.1.0, xref.rpgle: recursión sin fin en `indiceStm`)."""
    dentro = {1: b"<< /Type /Catalog /Pages 2 0 R >>", 2: b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
              3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 500 500] >>", 6: b"4"}
    out = bytearray(HEADER)
    cab = cuerpo = b""
    for num, obj in dentro.items():
        cab += b"%d %d " % (num, len(cuerpo))
        cuerpo += obj + b" "
    pos4 = len(out)
    out += b"4 0 obj\n" + flujo(cab + cuerpo, b"/Type /ObjStm /N 6 0 R /First %d " % len(cab)) + b"\nendobj\n"
    pos5 = len(out)
    filas = struct.pack(">BHB", 0, 0, 255)
    for num in range(1, 7):
        filas += (struct.pack(">BHB", 2, 4, list(dentro).index(num)) if num in dentro
                  else struct.pack(">BHB", 1, pos4 if num == 4 else pos5, 0))
    out += b"5 0 obj\n" + flujo(filas, b"/Type /XRef /Size 7 /Root 1 0 R /W [1 2 1] ") + b"\nendobj\n"
    out += b"startxref\n%d\n%%%%EOF\n" % pos5
    return bytes(out)


def ps4_ramas(n=64):
    """Función tipo 4 VÁLIDA con 64 `if` anidados cuya condición cambia de un píxel a otro. Quien evalúa por tandas de
    píxeles y guarda una tanda en la pila por cada nivel la desborda, sobre todo en un hilo, que tiene menos (Fiuu-Boom
    0.1.0, ps.rpgle: `psCondicion`)."""
    return _sombreado(b"{ pop dup " + b"".join(b"dup %.4f gt { 0.0001 add " % (i / n / 2) for i in range(n))
                      + b"} if " * n + b"dup }")


def predictor_colores():
    """Imagen Flate de un píxel de ancho en gris con /Predictor 2 y /Colors 32: el predictor dice que cada píxel son 32
    bytes y la fila solo tiene uno. Quien resta sin mirarlo recorre la memoria entera (ZigZagPdf, image.zig: `next`)."""
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = flujo(zlib.compress(b"\x80" * 64), b"/Type /XObject /Subtype /Image /Width 1 /Height 64 /BitsPerComponent 8 "
                 b"/ColorSpace /DeviceGray /Filter /FlateDecode /DecodeParms << /Predictor 2 /Colors 32 "
                 b"/BitsPerComponent 8 /Columns 1 >> ")
    return ensamblar(o, 1)


def guion_nulo():
    """PDF válido: una línea con guiones de 7,5e-13 unidades bajo una matriz de 10^10. Quien da por gastado un guion que
    mide menos que su tolerancia no avanza nunca (BoquitaPDF, pgb_rast.c). Lo correcto: una línea fina."""
    return ensamblar(pagina_simple(b"0 250 500 1 re f q 10000000000 0 0 10000000000 0 100 cm 1 J 0.00000000005 w "
                                   b"[0.00000000000075] 0 d 0 0 m 0.00000001 0 l S Q"), 1)


def guion_absurdo():
    """PDF válido: una línea de guiones de medio punto que va de -10^16 a 10^16: tan lejos que sumar un guion a la posición
    no la cambia. Quien no recorta la línea antes de partirla ni avanza ni acaba (H1st0ry PDF 0.1.1, stroke.rs)."""
    return ensamblar(pagina_simple(b"0 0 1 rg 50 50 100 100 re f 2 w [0.5 0.5] 0 d -10000000000000000 250 m "
                                   b"10000000000000000 250 l S"), 1)


def _con_xref(objetos, subsecciones):
    """`ensamblar`, pero con las subsecciones de la xref dadas por fuera, detrás de una por objeto."""
    out = bytearray(HEADER)
    tabla = b"xref\n0 1\n0000000000 65535 f \n"
    for num in sorted(objetos):
        tabla += b"%d 1\n%010d 00000 n \n" % (num, len(out))
        out += b"%d 0 obj\n%s\nendobj\n" % (num, objetos[num])
    pos = len(out)
    out += tabla + subsecciones + b"trailer\n<< /Size 4294967292 /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n" % pos
    return bytes(out)


def xref_salto():
    """xref clásica con treinta subsecciones, la última con el objeto 4.294.967.290. Quien reserva una casilla por número
    hasta el más alto pide 69 GB (H1st0ry PDF 0.1.1, doc.rs: `read_xref_chain`)."""
    o = pagina_simple(b"0 0 1 rg 50 50 400 400 re f")
    sueltas = b"".join(b"%d 1\n%010d 00000 n \n" % (10 + 2 * k, 15) for k in range(25))
    return _con_xref(o, sueltas + b"4294967290 1\n0000000015 00000 n \n")


def arbol_ciclo_ancho():
    """El árbol de páginas en ciclo de `arbol_ciclo`, con una xref que dice tener 4.294 millones de objetos. Quien corta los
    ciclos al dar tantas vueltas como objetos hay no los corta (H1st0ry PDF 0.1.1, doc.rs: `page`)."""
    o = pagina_simple(b"0 0 1 rg 50 50 400 400 re f")
    o[2] = b"<< /Type /Pages /Kids [2 0 R] /Count 1 >>"
    return _con_xref(o, b"4294967290 1\n0000000015 00000 n \n")


def capas_ciclo():
    """Contenido opcional cuya expresión de visibilidad (/VE) se contiene a sí misma ocho veces: con un tope de
    profundidad pero no de visitas, son 8^16 evaluaciones (H1st0ry PDF 0.1.1, interp.rs: `Layers::expression`)."""
    o = pagina_simple(b"/OC /X BDC 0 0 1 rg 50 50 400 400 re f EMC", recursos=b"/Properties << /X 5 0 R >>")
    o[1] = (b"<< /Type /Catalog /Pages 2 0 R /OCProperties << /OCGs [6 0 R] /D << /BaseState /ON /Order [6 0 R] >> >> >>")
    o[5] = b"<< /Type /OCMD /OCGs [6 0 R] /VE 7 0 R >>"
    o[6] = b"<< /Type /OCG /Name (Capa) >>"
    o[7] = b"[/And" + b" 7 0 R" * 8 + b"]"
    return ensamblar(o, 1)


def trailer_miles(n=300000):
    """Fichero sin xref válida y con 300.000 `trailer(`: cada uno abre una cadena que no se cierra. Quien al reconstruir la
    xref lee cada tráiler hasta el final trabaja n^2 (H1st0ry PDF 0.1.1, doc.rs: `build_repair`)."""
    pdf = ensamblar(pagina_simple(b"0 0 1 rg 50 50 400 400 re f"), 1)
    corte = pdf.index(b"xref\n0 ")
    return pdf[:corte] + b"trailer(\n" * n + b"\nstartxref\n999999999999\n%%EOF\n"


def ancho_negativo():
    """Fuente Type0 sin incrustar cuyo /W empieza en el CID -2.000.000.000. Quien solo mira que no pase de 65.535 escribe
    antes de su tabla de anchos (COBOL PDF 0.4.0, fuentes.cpy). Lo correcto: dibujar el texto con los demás anchos."""
    o = pagina_simple(b"BT /F1 100 Tf 50 200 Td <00410042> Tj ET", recursos=b"/Font << /F1 5 0 R >>")
    o[5] = (b"<< /Type /Font /Subtype /Type0 /BaseFont /Arial /Encoding /Identity-H /DescendantFonts [<< /Type /Font "
            b"/Subtype /CIDFontType2 /BaseFont /Arial /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) "
            b"/Supplement 0 >> /CIDToGIDMap /Identity /W [-2000000000 [500 600] -5 -1 700] >>] >>")
    return ensamblar(o, 1)


def indexed_hival():
    """Dos imágenes /Indexed con una paleta de un solo color y un /hival de 2^31 - 1 y de -2^31, y un color suelto en el
    puesto 2.000.000.000. Quien se fía de /hival lee fuera de la paleta (COBOL PDF 0.4.0, operadores.cpy)."""
    o = pagina_simple(b"q 250 0 0 500 0 0 cm /A Do Q q 250 0 0 500 250 0 cm /B Do Q /C cs 2000000000 sc 0 0 100 100 re f "
                      b"-2000000000 sc 100 0 100 100 re f",
                      recursos=b"/XObject << /A 5 0 R /B 6 0 R >> /ColorSpace << /C [/Indexed /DeviceRGB 2147483647 "
                               b"<FF0000>] >>")
    for k, hival in ((5, b"2147483647"), (6, b"-2147483648")):
        o[k] = flujo(bytes(range(256)), b"/Type /XObject /Subtype /Image /Width 16 /Height 16 /BitsPerComponent 8 "
                                        b"/ColorSpace [/Indexed /DeviceRGB " + hival + b" <FF0000>] ")
    return ensamblar(o, 1)


def form_doble():
    """Un Form que se llama dos veces a sí mismo. Quien solo corta por profundidad (24 niveles en COBOL PDF 0.4.0) hace
    2^24 llamadas; hay que ver que ya se está dibujando."""
    o = pagina_simple(b"/X Do", recursos=b"/XObject << /X 5 0 R >>")
    o[5] = flujo(b"/X Do /X Do 0 0 10 10 re f", b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] /Resources << "
                                                b"/XObject << /X 5 0 R >> >> ")
    return ensamblar(o, 1)


def patron_propio():
    """Un mosaico que rellena un texto y un rectángulo consigo mismo (recursión: a los 28 niveles, COBOL PDF 0.4.0 ya ha
    desbordado la pila de llamadas de su compilador)."""
    o = pagina_simple(b"/Pattern cs /P scn 0 0 500 500 re f", recursos=b"/Pattern << /P 5 0 R >>")
    o[5] = flujo(b"/Pattern cs /P scn BT /F1 40 Tf 5 5 Td (AB) Tj ET 0 0 20 20 re f",
                 b"/Type /Pattern /PatternType 1 /PaintType 1 /TilingType 1 /BBox [0 0 50 50] /XStep 50 /YStep 50 "
                 b"/Resources << /Pattern << /P 5 0 R >> /Font << /F1 6 0 R >> >> ")
    o[6] = b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"
    return ensamblar(o, 1)


def glifo_compuesto(n=60):
    """Fuente TrueType con un glifo compuesto de sí mismo sesenta veces. Quien solo corta por profundidad (7 niveles en
    COBOL PDF 0.4.0, letras.cpy) hace 60^7 pasos."""
    import conforme
    ttf, t = conforme.fuente_ttf_caja(), {}
    for k in range(struct.unpack(">H", ttf[4:6])[0]):
        nombre, _, pos, largo = struct.unpack(">4sIII", ttf[12 + 16 * k:28 + 16 * k])
        t[nombre] = ttf[pos:pos + largo]
    cuantos = struct.unpack(">H", t[b"maxp"][4:6])[0]
    if t[b"head"][50:52] == b"\0\0":
        loca = [2 * x for x in struct.unpack(">%dH" % (cuantos + 1), t[b"loca"][:2 * cuantos + 2])]
    else:
        loca = struct.unpack(">%dI" % (cuantos + 1), t[b"loca"][:4 * cuantos + 4])
    glifos = [t[b"glyf"][a:b] for a, b in zip(loca, loca[1:])]
    glifos[-1] = struct.pack(">hhhhh", -1, -200, -300, 1200, 1200) + b"".join(
        struct.pack(">HHbb", 0x0002 | (0x20 if k < n - 1 else 0), cuantos - 1, 1, 1) for k in range(n))
    loca = [0]
    for g in glifos:
        loca.append(loca[-1] + len(g))
    t[b"glyf"], t[b"loca"] = b"".join(glifos), struct.pack(">%dI" % (cuantos + 1), *loca)
    t[b"head"] = t[b"head"][:50] + b"\0\1" + t[b"head"][52:]
    prog = conforme._sfnt(t)
    o = pagina_simple(b"BT /F1 300 Tf 100 100 Td (A) Tj ET", recursos=b"/Font << /F1 5 0 R >>")
    o[5] = (b"<< /Type /Font /Subtype /TrueType /BaseFont /Caja /FirstChar 65 /LastChar 65 /Widths [1000] /Encoding "
            b"/WinAnsiEncoding /FontDescriptor 6 0 R >>")
    o[6] = (b"<< /Type /FontDescriptor /FontName /Caja /Flags 32 /FontBBox [-200 -300 1200 1200] /ItalicAngle 0 /Ascent "
            b"1200 /Descent -300 /CapHeight 1000 /StemV 80 /FontFile2 7 0 R >>")
    o[7] = flujo(prog, b"/Length1 %d " % len(prog))
    return ensamblar(o, 1)


def _inflado_85():
    """Contenido comprimido de más de 4 MiB que se infla unas 85 veces."""
    r, comp, partes, tam = random.Random(7), zlib.compressobj(9), [], 0
    while tam < 4300000:
        partes.append(comp.compress(b" " * 8000 + b" ".join(
            b"%d.%09d w" % (r.randrange(1, 9), r.randrange(10 ** 9)) for _ in range(12)) + b"\n"))
        tam += len(partes[-1])
    return flujo(b"".join(partes) + comp.flush(), b"/Filter /FlateDecode ")


def inflado_doble():
    """PDF válido: como `contenido_inflado`, pero se infla más de 64 veces y el segundo stream también va comprimido.
    Quien reserva 64 veces lo comprimido escribe el segundo fuera de su memoria (parrocha 0.1.13, content/interp.cpp,
    `big_content_stream`)."""
    o = pagina_simple(b"")
    o[3] = o[3].replace(b"/Contents 4 0 R", b"/Contents [4 0 R 5 0 R]")
    o[4] = _inflado_85()
    o[5] = flujo(zlib.compress(b"0 0 1 rg 50 50 400 400 re f\n" * 1000), b"/Filter /FlateDecode ")
    return ensamblar(o, 1)


def recursos_cadena(n=50):
    """/Resources detrás de 50 referencias encadenadas, y un contenido grande. Quien descomprime en un hilo mientras lee
    los recursos y se rinde sin esperarlo aborta (parrocha 0.1.13). Lo correcto: dibujar, o un error limpio."""
    o = pagina_simple(b"")
    o[3] = o[3].replace(b"/Resources <<  >>", b"/Resources 10 0 R")
    o[4] = _inflado_85()
    for k in range(n):
        o[10 + k] = b"%d 0 R" % (11 + k)
    o[10 + n] = b"<< >>"
    return ensamblar(o, 1)


def bbox_referencias():
    """Un Form cuyo /BBox son cuatro referencias, la primera a una lista de 200.000 números. Quien guarda un puntero a la
    lista mientras carga los objetos lee memoria ya liberada (parrocha 0.1.13, con ASan)."""
    o = pagina_simple(b"/X Do", recursos=b"/XObject << /X 5 0 R >>")
    o[5] = flujo(b"0 0 1 rg 0 0 500 500 re f", b"/Type /XObject /Subtype /Form /BBox [6 0 R 7 0 R 8 0 R 9 0 R] ")
    o[6], o[7], o[8], o[9] = b"[" + b"0 " * 200000 + b"]", b"0", b"500", b"500"
    return ensamblar(o, 1)


def dominio_ancho():
    """Sombreado axial con una función de tipo 2 cuyo /Domain dice tener 32 entradas en vez de una. Quien se fía de él lee
    fuera de la pila (parrocha 0.1.13, `PdfFn::eval`, con ASan)."""
    o = pagina_simple(b"/S sh", recursos=b"/Shading << /S << /ShadingType 2 /ColorSpace /DeviceRGB /Coords [0 0 500 0] "
                                         b"/Extend [true true] /Function << /FunctionType 2 /Domain [" + b"0 1 " * 32 +
                                         b"] /C0 [1 0 0] /C1 [0 0 1] /N 1 >> >> >>")
    return ensamblar(o, 1)


CASOS = {
    "arbol_ciclo":        ("estructura",   "El árbol de páginas se contiene a sí mismo (ciclo en /Kids).", arbol_ciclo),
    "arbol_hondo":        ("estructura",   "Árbol de páginas degenerado de 50.000 niveles (desborde de pila).", arbol_hondo),
    "prev_bucle":         ("estructura",   "/Prev de la xref apunta a la propia xref (bucle).", prev_bucle),
    "xrefstm_bucle":      ("estructura",   "/XRefStm y /Prev se apuntan a sí mismos (bucle; BoquitaPDF).", xrefstm_bucle),
    "indice_desborde":    ("estructura",   "xref stream con /Index de 2^31 entradas (entero que desborda; BoquitaPDF).", indice_desborde),
    "longitud_enorme":    ("estructura",   "/Length de un stream miente: dice 2 GB sobre unos bytes.", longitud_enorme),
    "objeto_circular":    ("estructura",   "Dos objetos que se referencian en círculo.", objeto_circular),
    "ancho_gigante":      ("imagen",       "Imagen de /Width y /Height mayores de 2^31 (BoquitaPDF).", ancho_gigante),
    "bomba_flate":        ("descompresion","Stream Flate diminuto que se infla a 3 GB.", bomba_flate),
    "flate_roto":         ("descompresion","Stream con /Filter FlateDecode y datos basura.", flate_roto),
    "ps4_pila":           ("interprete",   "Función tipo 4 con `roll`/`copy` de cuentas enormes (pila sin tope).", ps4_pila),
    "clip_hondo":         ("interprete",   "200.000 recortes `q ... W n` anidados sin `Q`.", clip_hondo),
    "contenidos_pegados": ("interprete",   "/Contents con dos flujos que funden dos tokens (BoquitaPDF).", contenidos_pegados),
    "nombre_largo":       ("interprete",   "Un nombre con 600 escapes #41 (búfer de nombre; BoquitaPDF).", nombre_largo),
    "xobject_recursivo":  ("interprete",   "Un Form XObject que se dibuja a sí mismo (recursión infinita).", xobject_recursivo),
    "indice_signo":       ("estructura",   "xref stream con /Index cuya suma desborda int64 y esquiva el guarda >INT_MAX (escritura OOB; kret).", indice_signo),
    "cmap_enorme":        ("fuente",       "Fuente Type0 con un CMap de millones de llaves `{` (pila del lexer; LaminaPDF).", cmap_enorme),
    "funcion_enorme":     ("interprete",   "Función tipo 4 válida pero descomunal con un salto adelante de >1 MB (JIT ARM64; Anacleto).", funcion_enorme),
    "ccitt_gigante":      ("imagen",       "CCITTFax con /Columns y /Height de 2^24 sobre 3 bytes (relleno de 2^45 bytes; PDFinitivo).", ccitt_gigante),
    "jpeg_sin_huffman":   ("imagen",       "JPEG baseline sin tablas de Huffman (DHT) que el escaneo usa (PDFinitivo).", jpeg_sin_huffman),
    "jpx_componente_vacio": ("imagen",     "JPEG 2000 con un componente de 0 píxeles de ancho (parrocha).", jpx_componente_vacio),
    "guion_q":            ("interprete",   "Guiones de 100.000 números y 40.000 `q` sin `Q` (copia del estado; Teseo).", guion_q),
    "longitud_propia":    ("estructura",   "El /Length de un stream apunta a su propio objeto (recursión; goPDF).", longitud_propia),
    "xref_negativa":      ("estructura",   "Subsección de la xref clásica que empieza en el objeto -1 (índice negativo; goPDF).", xref_negativa),
    "type3_anidado":      ("fuente",       "Texto Type3 dentro de 12 Form XObjects anidados (pila de marcos reubicada; Anacleto).", type3_anidado),
    "contenidos_miles":   ("interprete",   "/Contents con 300.000 streams pequeños (un hilo por stream, sin tope; Cota).", contenidos_miles),
    "nombre_hex":         ("interprete",   "`/Im#31 Do` (Im1, una imagen) junto a un Form con la clave /Im#2331 (Im#31): nombres sin decodificar (KriptaPDF).", nombre_hex),
    "motas_colores":      ("interprete",   "Un millón de puntos (trazos nulos de remate redondo) que alternan de color (un lote por cambio de color; PDFinitivo).", motas_colores),
    "fuente_directa":     ("fuente",       "Fuente Type0 directa en los recursos, con un /W de un cuarto de millón de entradas, y un millón de `Tf` (caché que compara el diccionario entero; Centollo).", fuente_directa),
    "punto_guion":        ("interprete",   "Un punto, una línea de guiones mucho más finos que el píxel y otro punto (máscara liberada sin olvidarla; Anacleto).", punto_guion),
    "smask_recursiva":    ("interprete",   "Una SMask cuyo grupo usa un `/GS0 gs` propio con el mismo nombre que el de la página (recursión; Tinta).", smask_recursiva),
    "union_enorme":       ("interprete",   "Unión redonda con un grosor de 10^24 pt (arco de infinitos segmentos; Colibrí).", union_enorme),
    "ps4_vacia":          ("interprete",   "Función tipo 4 con `if` seguidos que vacían la pila (índice fuera de rango; reader-core).", ps4_vacia),
    "ps4_negada":         ("interprete",   "Función tipo 4 de 60 sumas que usan dos veces la anterior y un cambio de signo (simplificación exponencial; Legio).", ps4_negada),
    "fase_guion":         ("interprete",   "Guiones `[3 2]` con una fase de 36 cifras (reducción de la fase; Churro).", fase_guion),
    "guion_lejano":       ("interprete",   "Líneas de guiones de 5 pt que acaban a mil millones de puntos (guiones sin recortar; Solstice).", guion_lejano),
    "longitud_cadena":    ("estructura",   "60.000 streams en los que el /Length de cada uno apunta al siguiente (recursión; Solstice).", longitud_cadena),
    "contenido_inflado":  ("descompresion","/Contents de dos streams, el primero de más de 4 MB comprimidos que se infla 70 veces (cuenta de más al juntarlos; parrocha).", contenido_inflado),
    "puntos_grosor":      ("interprete",   "Un millón de puntos que alternan entre dos grosores (caché de un solo grosor; Legio).", puntos_grosor),
    "diccionario_ancho":  ("estructura",   "Un /XObject de 400.000 nombres en los recursos de la página (claves repetidas buscadas de una en una; kret y KriptaPDF).", diccionario_ancho),
    "fuentes_alias":      ("fuente",       "`fuente_directa` después de usar otros 200 nombres de fuente (tabla de nombres con tope; Centollo).", fuentes_alias),
    "jbig2_ciclo":        ("imagen",       "Imagen JBIG2 cuyos /JBIG2Globals se tienen a sí mismos como globales (recursión; Solstice).", jbig2_ciclo),
    "seac_ciclo":         ("fuente",       "Fuente CFF con un glifo compuesto de sí mismo (recursión; Solstice).", seac_ciclo),
    "cff_sin_operandos":  ("fuente",       "Fuente CFF que usa los operadores de dibujo con la pila vacía (Solstice).", cff_sin_operandos),
    "mascara_negativa":   ("imagen",       "Máscara explícita de /Width y /Height -1 (su producto da 1 y se cuela por los topes; Solstice).", mascara_negativa),
    "jpx_caja_corta":     ("imagen",       "JPEG 2000 con una caja que dice medir menos que su cabecera (Solstice).", jpx_caja_corta),
    "glifo_uni":          ("fuente",       "Nombres de glifo `uni...` con letras de varios bytes (corte en mitad de una letra; Solstice).", glifo_uni),
    "indexed_ciclo":      ("imagen",       "Imagen con un espacio /Indexed que se tiene a sí mismo como base (recursión; Centollo).", indexed_ciclo),
    "cadena_repetida":    ("fuente",       "/Widths con 50.000 referencias a la misma cadena de 1 MB (copias sin tope; Centollo).", cadena_repetida),
    "ccitt_tramos_cero":  ("imagen",       "CCITTFax con miles de tramos de longitud cero en una fila de 8 columnas (escritura fuera del búfer; BoquitaPDF).", ccitt_tramos_cero),
    "cff_indice_desordenado": ("fuente",   "Fuente CFF con un glifo a 1 GB de la fuente, entre dos correctos (lectura fuera; BoquitaPDF).", cff_indice_desordenado),
    "malla_fila_enorme":  ("interprete",   "Malla en retícula con 2^40 vértices por fila y 70 bytes de datos (reserva sin comprobar; BoquitaPDF).", malla_fila_enorme),
    "ps4_cuadrados":      ("interprete",   "Función tipo 4 válida que eleva al cuadrado 60 veces dentro de dos `if` (trabajo 2^60 al compilarla; BoquitaPDF).", ps4_cuadrados),
    "jpx_componentes":    ("imagen",       "JPEG 2000 de 60 componentes con un /Decode de 120 números (escritura fuera de la pila; Fiuu-Boom).", jpx_componentes),
    "funciones_lista":    ("interprete",   "Sombreado con una lista de 32 funciones, la última de 32 salidas en vez de una (escritura fuera del búfer; Fiuu-Boom).", funciones_lista),
    "espacio_propio":     ("imagen",       "Espacio de color que es una lista con una referencia a sí misma (recursión; Fiuu-Boom).", espacio_propio),
    "objstm_propio":      ("estructura",   "Object stream que guarda dentro el número de objetos que contiene (recursión; Fiuu-Boom).", objstm_propio),
    "ps4_ramas":          ("interprete",   "Función tipo 4 válida con 64 `if` anidados que parten cada tanda de píxeles (pila de un hilo; Fiuu-Boom).", ps4_ramas),
    "predictor_colores":  ("imagen",       "Imagen de un píxel de ancho cuyo predictor TIFF dice tener 32 colores (escritura fuera de la fila; ZigZagPdf).", predictor_colores),
    "guion_nulo":         ("interprete",   "PDF válido: guiones de 7,5e-13 unidades bajo una matriz de 10^10 (bucle que no avanza; BoquitaPDF).", guion_nulo),
    "guion_absurdo":      ("interprete",   "PDF válido: una línea de guiones de medio punto que va de -10^16 a 10^16 (bucle que no avanza; H1st0ry PDF).", guion_absurdo),
    "xref_salto":         ("estructura",   "xref con treinta subsecciones, la última con el objeto 4.294.967.290 (reserva por el número más alto; H1st0ry PDF).", xref_salto),
    "arbol_ciclo_ancho":  ("estructura",   "Árbol de páginas en ciclo con una xref de 4.294 millones de objetos (ciclo cortado por el tamaño de la xref; H1st0ry PDF).", arbol_ciclo_ancho),
    "capas_ciclo":        ("estructura",   "Expresión de visibilidad de una capa que se contiene ocho veces a sí misma (8^16 evaluaciones; H1st0ry PDF).", capas_ciclo),
    "trailer_miles":      ("estructura",   "Fichero sin xref con 300.000 `trailer(` sin cerrar (reconstrucción cuadrática; H1st0ry PDF).", trailer_miles),
    "ancho_negativo": ("fuente", "Fuente Type0 cuyo /W empieza en un CID negativo (escritura antes de la tabla; COBOL PDF).", ancho_negativo),
    "indexed_hival": ("imagen", "Imágenes /Indexed con un /hival de 2^31 - 1 y de -2^31 (lectura fuera de la paleta; COBOL PDF).", indexed_hival),
    "form_doble": ("interprete", "Un Form que se llama dos veces a sí mismo (2^24 llamadas; COBOL PDF).", form_doble),
    "patron_propio": ("interprete", "Un mosaico que rellena un texto consigo mismo (recursión; COBOL PDF).", patron_propio),
    "glifo_compuesto": ("fuente", "Fuente TrueType con un glifo compuesto de sí mismo 60 veces (60^7 pasos; COBOL PDF).", glifo_compuesto),
    "inflado_doble": ("descompresion", "/Contents de dos streams comprimidos, el primero de los cuales se infla 85 veces (escritura fuera del búfer; parrocha).", inflado_doble),
    "recursos_cadena": ("estructura", "/Resources detrás de 50 referencias encadenadas, con un contenido grande (hilo sin esperar; parrocha).", recursos_cadena),
    "bbox_referencias": ("interprete", "Un Form cuyo /BBox son referencias, la primera a una lista enorme (lectura de memoria liberada; parrocha).", bbox_referencias),
    "dominio_ancho": ("interprete", "Sombreado con una función cuyo /Domain dice tener 32 entradas (lectura fuera de la pila; parrocha).", dominio_ancho),
}


# --------------------------------------------------------------------------------------------- fuzzing

SEMILLAS_FUZZ = {"basico": base_valido, "imagen": seed_imagen, "funcion": seed_funcion,
                 "objstm": seed_objstm, "fuente": seed_fuente}

_EXTREMOS = [b"0", b"1", b"-1", b"2147483647", b"-2147483648", b"4294967295",
             b"999999999999", b"18446744073709551615", b"0.0", b"1e308", b"-1e308"]


def _mutar(base, rng):
    """Una mutación determinista del PDF `base`, con una estrategia al azar."""
    m = bytearray(base)
    modo = rng.random()
    if modo < 0.26:  # voltear bits sueltos
        for _ in range(rng.randint(1, 48)):
            p = rng.randrange(len(m))
            m[p] ^= 1 << rng.randrange(8)
    elif modo < 0.44:  # truncar
        m = m[:rng.randrange(max(1, len(m)))]
    elif modo < 0.60:  # inyectar basura
        p = rng.randrange(len(m))
        m[p:p] = bytes(rng.randrange(256) for _ in range(rng.randint(1, 96)))
    elif modo < 0.80:  # cambiar un número por un valor extremo (longitudes, offsets, /Width, /Index...)
        nums = list(re.finditer(rb"-?\d+", m))
        if nums:
            g = rng.choice(nums)
            m = m[:g.start()] + rng.choice(_EXTREMOS) + m[g.end():]
        else:
            m[rng.randrange(len(m))] ^= 0xff
    else:  # corromper el interior de un stream (datos comprimidos, imágenes...)
        i = m.find(b"stream")
        j = m.find(b"endstream", i + 6) if i != -1 else -1
        if i != -1 and j > i + 7:
            for _ in range(rng.randint(1, 24)):
                m[rng.randrange(i + 7, j)] ^= 1 << rng.randrange(8)
        else:
            m[rng.randrange(len(m))] ^= 0xff
    return bytes(m)


def fuzz(semilla, n, out):
    """Muta de forma determinista varios PDFs válidos que ejercitan distinto parser (texto, imagen, función tipo 4,
    object streams con xref stream), con varias estrategias. Reproducible con la semilla."""
    rng = random.Random(semilla)
    carpeta = os.path.join(out, "fuzz")
    os.makedirs(carpeta, exist_ok=True)
    for viejo in os.listdir(carpeta):  # no dejar ficheros de una tanda anterior
        if viejo.endswith(".pdf"):
            os.remove(os.path.join(carpeta, viejo))
    por = max(1, n // len(SEMILLAS_FUZZ))
    i = 0
    for nombre, fn in SEMILLAS_FUZZ.items():
        base = fn()
        for _ in range(por):
            with open(os.path.join(carpeta, "fuzz_%s_%04d.pdf" % (nombre, i)), "wb") as f:
                f.write(_mutar(base, rng))
            i += 1
    print("fuzz: %d ficheros (%d semillas × %d) en %s, semilla %d" % (i, len(SEMILLAS_FUZZ), por, carpeta, semilla))


# --------------------------------------------------------------------------------------------- principal

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("casos", nargs="+", help="'todos', 'fuzz' o nombres de casos: " + ", ".join(CASOS))
    ap.add_argument("--out", default=os.path.join(os.path.dirname(__file__), "out", "hostil"))
    ap.add_argument("--semilla", type=int, help="semilla de la ronda: cambia los casos y el fuzzing (sin ella, "
                    "los casos de siempre y el fuzzing con la semilla 20261220)")
    ap.add_argument("--n", type=int, default=150, help="número de ficheros de fuzzing")
    args = ap.parse_args()
    os.makedirs(args.out, exist_ok=True)
    params = {}
    if args.semilla is not None:
        aplicar_semilla(args.semilla)
        params = tamanos(args.semilla)
    with open(os.path.join(args.out, "semilla.json"), "w") as f:
        f.write('{"semilla": %s}\n' % ("null" if args.semilla is None else args.semilla))

    pedidos = list(CASOS) if args.casos == ["todos"] else [c for c in args.casos if c != "fuzz"]
    for nombre in pedidos:
        if nombre not in CASOS:
            raise SystemExit("caso desconocido: %s" % nombre)
        _, desc, fn = CASOS[nombre]
        data = fn(**params.get(nombre, {}))
        with open(os.path.join(args.out, nombre + ".pdf"), "wb") as f:
            f.write(data)
        print("%-20s %8d B  %s" % (nombre, len(data), desc))
    if "fuzz" in args.casos or args.casos == ["todos"]:
        fuzz(20261220 if args.semilla is None else args.semilla, args.n, args.out)


if __name__ == "__main__":
    main()
