#!/usr/bin/env python3
"""Arena de PÁGINAS CORRIENTES: pasa a cada lector las páginas de corrientes.py (formas, texto, degradados, imágenes,
transparencia... mezclados y colocados al azar, distintos con cada semilla) y las compara enteras con su respuesta, que
sale calculada de la misma escena, sin ningún motor. No cuenta la velocidad.

Es la prueba que un lector no puede pasar sin saber dibujar: los monstruos preguntan por la fuerza bruta, y la conformidad,
por un color liso. Aquí, quien pinta el rectángulo que envuelve un triángulo suspende.

Cada página se reduce a la media de sus bloques de 8x8 píxeles y se cuentan los que se ven distintos (más de 32 niveles en
algún canal). Está `bien` si no pasan de su `umbral` (2,5 %; 4,5 % con mosaicos, tramas o celdas): sobra para los bordes, y no llega para
perder un elemento, porque corrientes.py sortea cada página hasta que cualquiera que falte cambia bastante más.

  python3 corrientes.py [--semilla N]              # el corpus, en out/corrientes
  python3 medir/paginas_corrientes.py {medir|tabla|web} [--lectores ...]
"""
import argparse
import collections
import datetime
import json
import os
import shutil
import sys
import tempfile
import time
from concurrent.futures import ThreadPoolExecutor

import numpy as np

MEDIR = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(MEDIR)
sys.path.insert(0, MEDIR)
sys.path.insert(0, RAIZ)
import arena  # noqa: E402
import corrientes  # noqa: E402
import estabilidad  # noqa: E402

CORPUS = os.path.join(RAIZ, "out", "corrientes")
RESPUESTAS = os.path.join(RAIZ, "out", "medidas", "corrientes")  # <semilla>/referencia.webp: la respuesta de la muestra
TIRA = "corrientes.webp"                                         # la de cada lector, en la carpeta de su medición
DOCS = os.path.join(RAIZ, "docs")
RESULTADOS = os.path.join(MEDIR, "paginas_corrientes.jsonl")
LIMITE = 30             # segundos por página: son diminutas, sobra
A_LA_VEZ = 4            # el tiempo no se mide
MUESTRA = 14            # páginas que se enseñan en la web
POR_FILA = 7
MINI = 240              # y su lado, en píxeles


def muestra():
    """Las páginas que se enseñan: en cada paso, la que lleva más tipos de los que aún faltan. Salen los 28."""
    faltan, sale, plan = set(corrientes.TIPOS), [], corrientes.plan()
    while len(sale) < MUESTRA:
        i = max((i for i in range(len(plan)) if i not in sale), key=lambda i: (len(faltan & set(plan[i][0])), i))
        sale.append(i)
        faltan -= set(plan[i][0])
    return sorted(sale)


def dibujar(lector, i, umbral, corpus):
    """(clase, % de bloques distintos, el dibujo o None) de la página i."""
    with tempfile.TemporaryDirectory(prefix="corrientes_") as tmp:
        cmd = arena.comando(lector, os.path.join(corpus, "p%02d.pdf" % i), os.path.join(tmp, "c"), [1])
        estado = estabilidad.ejecutar(cmd, LIMITE)[0]
        if estado in ("cierre", "cuelgue", "memoria"):
            return estado, None, None
        try:
            suyo = arena.leer_ppm(os.path.join(tmp, "c_p1.ppm"))
        except Exception:  # no hay dibujo, o está a medias
            return "error", None, None
    ref = arena.leer_ppm(os.path.join(corpus, "p%02d.ppm" % i))
    a, b = arena.encajar_como(suyo, ref)
    if a.shape != b.shape:
        return "mal", 100.0, suyo
    d = corrientes.distintos(a, b)
    clase = "bien" if d <= umbral else "blanco" if corrientes.bloques(a).std((0, 1)).max() < 1 else "mal"
    return clase, round(100 * d, 2), suyo


def tira(imgs, ruta):
    """Las páginas de muestra en una sola imagen, en filas. Lo que no se dibujó queda en gris."""
    from PIL import Image
    im = Image.new("RGB", (POR_FILA * (MINI + 8) - 8, -(-len(imgs) // POR_FILA) * (MINI + 8) - 8), (128, 128, 128))
    for k, a in enumerate(imgs):
        if a is not None:
            m = Image.fromarray(a)
            m.thumbnail((MINI, MINI), Image.LANCZOS)
            im.paste(m, (k % POR_FILA * (MINI + 8) + (MINI - m.width) // 2, k // POR_FILA * (MINI + 8) + (MINI - m.height) // 2))
    os.makedirs(os.path.dirname(ruta), exist_ok=True)
    im.save(ruta, quality=80)


def ruta_respuesta(semilla):
    return os.path.join(RESPUESTAS, str(semilla), "referencia.webp")


def cargar():
    if not os.path.exists(RESULTADOS):
        return {}
    with open(RESULTADOS) as f:
        regs = [json.loads(l) for l in f if l.strip()]
    return {r["lector"]: r for r in sorted(regs, key=lambda r: r["fecha"])}


def medir(args):
    ruta = os.path.join(args.corpus, "indice.json")
    if not os.path.exists(ruta):
        raise SystemExit("falta el corpus: python3 corrientes.py")
    with open(ruta) as f:
        indice = json.load(f)
    semilla, paginas, ver = indice["semilla"], indice["paginas"], muestra()
    arena.LADO = indice["lado"]
    tira([arena.leer_ppm(os.path.join(args.corpus, "p%02d.ppm" % i)) for i in ver], ruta_respuesta(semilla))
    for l in args.lectores:
        t0 = time.time()
        cmd = arena.comando(l, "x.pdf", "x", [1])
        if cmd is None:
            print("%-16s no disponible" % l, file=sys.stderr)
            continue
        ctx = arena.contexto(cmd)
        with ThreadPoolExecutor(A_LA_VEZ) as ex:
            res = list(ex.map(lambda i: dibujar(l, i, paginas[i]["umbral"], args.corpus), range(len(paginas))))
        carpeta = arena.carpeta_nueva(l, semilla, ctx.get("binario"))
        suya = os.path.join(arena.ruta_medicion(l, carpeta), TIRA)
        tira([res[i][2] for i in ver], suya)
        cuenta = collections.Counter(r[0] for r in res)
        reg = {"fecha": datetime.datetime.now().isoformat(timespec="seconds"), "maquina": arena.maquina(), "lector": l,
               "semilla": semilla, "lado": arena.LADO, "paginas": len(paginas), "cuenta": dict(cuenta),
               "clases": [r[0] for r in res], "dif": [r[1] for r in res],
               "carpeta": carpeta, "tira": arena.huella(suya), **ctx}
        datos = cargar()
        datos[l] = reg
        with open(RESULTADOS, "w") as f:
            for k in sorted(datos):
                f.write(json.dumps(datos[k], ensure_ascii=False) + "\n")
        print("%-16s %2d de %d  %s  (%.0f s)" % (l, cuenta["bien"], len(paginas), dict(cuenta), time.time() - t0), flush=True)


def por_tipo(r):
    """{tipo: [páginas bien, páginas]}: en cuántas de las páginas que llevan ese elemento acierta."""
    c = {t: [0, 0] for t in corrientes.TIPOS}
    for (tipos, _), clase in zip(corrientes.plan(), r["clases"]):
        for t in tipos:
            c[t][0] += clase == "bien"
            c[t][1] += 1
    return c


def tabla(_args):
    datos = cargar()
    print("%-16s %6s  %s" % ("", "bien", " ".join(t[:7].rjust(7) for t in corrientes.TIPOS)))
    for l, r in sorted(datos.items(), key=lambda x: -x[1]["cuenta"].get("bien", 0)):
        print("%-16s %3d/%d  %s" % (l, r["cuenta"].get("bien", 0), r["paginas"],
                                    " ".join(("%d/%d" % tuple(v)).rjust(7) for v in por_tipo(r).values())))


def web(_args):
    datos = cargar()
    if not datos:
        raise SystemExit("no hay resultados: python3 medir/paginas_corrientes.py medir")
    reg, ids = arena.ultimos(), [l for l in arena.LECTORES if l in datos]
    for l in ids:
        if "carpeta" not in datos[l]:
            raise SystemExit("el resultado de %s del %s no dice en qué carpeta están sus dibujos: hay que volver a medirlo"
                             % (l, datos[l]["fecha"]))
    tiras = {l: arena.guardado(datos[l], TIRA, datos[l]["tira"]) for l in ids}  # antes de tocar docs/
    destino = os.path.join(DOCS, "img", "corrientes")
    shutil.rmtree(destino, ignore_errors=True)
    os.makedirs(destino)

    def imagen(ruta, como):
        if not os.path.exists(ruta):
            return None
        shutil.copyfile(ruta, os.path.join(destino, como + ".webp"))
        return "img/corrientes/%s.webp" % como

    semillas = sorted({datos[l]["semilla"] for l in ids})
    ver = muestra()
    salida = {"generado": max(r["fecha"] for r in datos.values())[:10], "maquina": arena.maquina(),
              "paginas": corrientes.PAGINAS, "tipos": [{"id": t, "desc": d} for t, d in corrientes.TIPOS.items()],
              "muestra": ver,
              "referencias": {s: imagen(ruta_respuesta(s), "referencia_%s" % s) for s in semillas},
              "lectores": [{"id": l, "nombre": arena.nombre_motor(reg, l) or l, "nota": arena.LECTORES.get(l),
                            "autor": arena.AUTORES.get(l), "emoji": arena.EMOJI.get(l)} for l in ids],
              "resultados": {l: {"semilla": datos[l]["semilla"], "cuenta": datos[l]["cuenta"], "tipos": por_tipo(datos[l]),
                                 "muestra": [datos[l]["clases"][i] for i in ver],
                                 "imagen": imagen(tiras[l], l)} for l in ids}}
    with open(os.path.join(DOCS, "corrientes.js"), "w") as f:
        f.write("// Generado por medir/paginas_corrientes.py web: no editar a mano.\nwindow.ARENA_CORRIENTES = ")
        json.dump(salida, f, ensure_ascii=False, separators=(",", ":"))
        f.write(";\n")
    print("docs/corrientes.js: %d lectores, %d páginas" % (len(ids), corrientes.PAGINAS))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="orden", required=True)
    m = sub.add_parser("medir")
    m.add_argument("--lectores", nargs="+", default=[l for l in arena.LECTORES if l not in arena.SIN_MEDIR])
    m.add_argument("--corpus", default=CORPUS, help="carpeta del corpus (por defecto, out/corrientes)")
    m.set_defaults(fn=medir)
    sub.add_parser("tabla").set_defaults(fn=tabla)
    sub.add_parser("web").set_defaults(fn=web)
    args = ap.parse_args()
    args.fn(args)


if __name__ == "__main__":
    main()
