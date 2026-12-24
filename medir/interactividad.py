#!/usr/bin/env python3
"""Arena de INTERACTIVIDAD: mide si cada lector va FLUIDO en un PDF grande, no si se cae ni cuánto tarda
en abrir. Es el eje alineado con el objetivo del proyecto (scroll y zoom fluidos en PDFs gigantes).

Cuatro subpruebas, cada una una latencia (ms) que se convierte en una nota de 0 a 1 (presupuesto en
escala logarítmica); la Interactividad es la media de las cuatro notas:

  scroll    pasar páginas: la mediana de la latencia por página al dibujar páginas seguidas del pergamino
            (un PDF SANO de 1000 páginas normales); lo que se siente al desplazarse de forma continua.
  salto     ir a una zona nueva: la latencia de la primera página (fría), con la cenefa compartida sin
            cachear todavía (la mediana de tres arranques); lo que se siente al saltar a otra parte del documento.
  zoom      ampliar: la latencia de dibujar una página del pergamino a 4000 px (4 veces el lado de la
            ronda: rasterizar a más resolución); quien no escala bien se atasca al hacer zoom.
  gigante   un documento gigante: la latencia de dibujar la página 1 del abismo (381 km, millones de
            rectángulos) a 1000 px; desplazarse o ampliar un plano enorme.

Se mide tiempo, pero solo cuenta si el dibujo está bien (desde el 22-12-2026): cada página del pergamino se compara
con su respuesta calculada (referencia.ref_pergamino, sin la esquina del rótulo; la de 4000 px, reducida a 1000) y
la del abismo pasa por sus testigos (arena.testigo_abismo). Una subprueba que dibuja otra cosa vale 0, por rápida que
sea. «1000 px» quiere decir el lado de la ronda (generar.lado_ronda: 992 o 1008; 1000 en las
de antes), y «4000», cuatro veces ese lado. Reutiliza arena.comando y la ejecución con tope de memoria.

  python3 medir/interactividad.py {medir|tabla|web} [--lectores ...] [--limite S]
"""
import argparse
import json
import math
import os
import signal
import subprocess
import sys
import threading
import time

sys.path.insert(0, os.path.dirname(__file__))
import arena  # noqa: E402

RAIZ = arena.RAIZ
OUT = os.path.join(RAIZ, "out")
DOCS = os.path.join(RAIZ, "docs")
RESULTADOS = os.path.join(arena.MEDIR, "interactividad.jsonl")
LIMITE = 120  # segundos por proceso

PERGAMINO = os.path.join(OUT, "singularidad_pergamino.pdf")
ABISMO = os.path.join(OUT, "singularidad_abismo.pdf")
SCROLL_PAGS = list(range(1, 13))   # 12 páginas seguidas en un proceso
UMBRAL_DIBUJO = 8.0   # diferencia media con la respuesta del pergamino; los que lo dibujan, de 0,35 a 0,6 (Ghostscript,
                      # con su lienzo cuadrado, 1,5); quien se salta la cenefa o las rosetas, de 10 en adelante

# Cada subprueba: (descripción corta, medida, presupuesto bueno->1.0 y malo->0.0 en ms, en escala log).
SUBPRUEBAS = {
    "scroll":  ("Pasar páginas (mediana por página, pergamino)", 2.0, 50.0),
    "salto":   ("Saltar a una zona nueva (primera página fría)", 10.0, 300.0),
    "zoom":    ("Ampliar (pergamino a 4000 px)", 15.0, 500.0),
    "gigante": ("Documento gigante (abismo a 1000 px)", 300.0, 15000.0),
}


def nota(ms, bueno, malo):
    """Latencia (ms) -> nota 0..1 en escala log; None (no dibujó) -> 0."""
    if ms is None:
        return 0.0
    if ms <= bueno:
        return 1.0
    if ms >= malo:
        return 0.0
    return (math.log(malo) - math.log(ms)) / (math.log(malo) - math.log(bueno))


def ejecutar_pasos(cmd, limite):
    """Lanza cmd, lo corta por tiempo o memoria, y devuelve (estado, pasos) donde pasos es {n: s, 'abrir': s}
    con el tiempo de reloj de cada paso que emitió el adaptador por la salida estándar."""
    proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
                            cwd=arena.MEDIR, start_new_session=True)
    salida = []
    hilo = threading.Thread(target=lambda: salida.extend(
        proc.stdout.read().decode("utf-8", "replace").splitlines()))
    hilo.start()
    cortado = threading.Event()
    sin_memoria = threading.Event()
    terminado = threading.Event()

    def cortar():
        cortado.set()
        try:
            os.kill(proc.pid, signal.SIGTERM)
            for _ in range(30):
                time.sleep(0.1)
                if proc.returncode is not None:
                    return
            os.killpg(proc.pid, signal.SIGKILL)
        except ProcessLookupError:
            pass

    def vigilar():
        while not terminado.wait(0.25):
            if arena.huella_grupo(proc.pid) > arena.MEMORIA_GB * 2**30:
                sin_memoria.set()
                try:
                    os.killpg(proc.pid, signal.SIGKILL)
                except ProcessLookupError:
                    pass
                return

    reloj = threading.Timer(limite, cortar)
    threading.Thread(target=vigilar, daemon=True).start()
    reloj.start()
    _, estado_proc, _ = os.wait4(proc.pid, 0)
    terminado.set()
    reloj.cancel()
    try:
        os.killpg(proc.pid, signal.SIGKILL)
    except (ProcessLookupError, PermissionError):
        pass
    hilo.join()
    codigo = os.waitstatus_to_exitcode(estado_proc)
    pasos = {}
    for ln in salida:
        try:
            d = json.loads(ln)
        except Exception:
            continue
        if d.get("paso") == "abrir" and "s" in d:
            pasos["abrir"] = d["s"]
        elif d.get("paso") == "pagina" and "s" in d:
            pasos[d["n"]] = d["s"]
    if sin_memoria.is_set():
        estado = "memoria"
    elif cortado.is_set():
        estado = "cuelgue"
    elif codigo < 0:
        estado = "cierre"
    else:
        estado = "ok"
    return estado, pasos


def correr(lector, fichero, paginas, lado, limite, revisar=None):
    """Un proceso del adaptador a `lado` px; devuelve (estado, pasos), o (estado, pasos, lo que diga `revisar`) si se
    da: una función del prefijo de los PPM, que se mira antes de borrarlos. Cada proceso escribe en una carpeta suya."""
    lado_previo = arena.LADO
    arena.LADO = lado
    with arena.carpeta_temporal(lector) as tmp:
        prefijo = os.path.join(tmp, "p")
        cmd = arena.comando(lector, fichero, prefijo, paginas)
        arena.LADO = lado_previo
        if cmd is None:
            return (None, {}) if revisar is None else (None, {}, None)
        estado, pasos = ejecutar_pasos(cmd, limite)
        return (estado, pasos) if revisar is None else (estado, pasos, revisar(prefijo))


def dif_pergamino(ppm, k, semilla, reducir=1):
    """Diferencia media del dibujo de la página k del pergamino con su respuesta calculada (fuera de la esquina del
    rótulo), o None si no hay respuesta o no hay dibujo. `reducir`: el dibujo es a `reducir` veces el lado normal."""
    import numpy as np
    import referencia
    ref = arena.ruta_referencia("pergamino", k, semilla)
    if ref is None or not os.path.exists(ppm):
        return None
    try:
        a = arena.leer_ppm(ppm).astype(np.float32)
    except (ValueError, AttributeError):    # a medio escribir
        return None
    if reducir > 1:
        h, w = a.shape[0] // reducir * reducir, a.shape[1] // reducir * reducir
        a = a[:h, :w].reshape(h // reducir, reducir, w // reducir, reducir, 3).mean(axis=(1, 3))
    b = arena.leer_ppm(ref).astype(np.float32)
    a, b = arena.encajar_como(a, b)
    if a.shape != b.shape:
        return None
    m = referencia.pergamino_mascara(b.shape[0])[:, :b.shape[1]]
    return round(float(np.abs(a - b).mean(-1)[m].mean()), 2)


def medir_lector(lector, limite):
    """Las cuatro subpruebas de un lector. Devuelve el registro o None si no está disponible."""
    reg = {"fecha": arena.datetime.datetime.now().isoformat(timespec="seconds"), "maquina": arena.maquina(),
           "lector": lector, "limite": limite, **arena.contexto(arena.comando(lector, PERGAMINO, "x", [1]))}

    sem_p, sem_a = arena.semilla_de_ruta(PERGAMINO), arena.semilla_de_ruta(ABISMO)
    reg["semilla"] = sem_p
    g = arena._generar()
    lado, lado_a = g.lado_ronda(sem_p), g.lado_ronda(sem_a)   # 992 o 1008 según la ronda (1000 en las de antes)
    reg["lado"] = lado
    dibujo = reg["dibujo"] = {}

    if arena.ruta_referencia("pergamino", 1, sem_p) is None:
        raise SystemExit("falta la respuesta del pergamino: python3 medir/referencia.py pergamino")

    def mal(dif):       # sin dibujo que comparar (no lo deja, o a otro tamaño) tampoco vale
        return dif is None or dif > UMBRAL_DIBUJO

    # scroll + salto: un solo proceso con páginas seguidas del pergamino al lado de la ronda.
    estado, pasos, difs = correr(lector, PERGAMINO, SCROLL_PAGS, lado, limite, lambda pre: {
        n: dif_pergamino("%s_p%d.ppm" % (pre, n), n, sem_p) for n in SCROLL_PAGS})
    if estado is None:
        return None
    reg["dif_paginas"] = difs
    if 1 in pasos and mal(difs.get(1)):
        dibujo["salto"] = {"pagina": 1, "dif": difs[1]}
    peor = max((n for n in SCROLL_PAGS[1:] if n in pasos and mal(difs.get(n))),
               key=lambda n: math.inf if difs[n] is None else difs[n], default=None)
    if peor is not None:
        dibujo["scroll"] = {"pagina": peor, "dif": difs[peor]}
    t = [pasos[n] * 1000 for n in SCROLL_PAGS if pasos.get(n) is not None]
    reg["scroll_estado"] = estado
    reg["abrir"] = round(pasos.get("abrir", 0) * 1000, 2) if pasos.get("abrir") is not None else None
    reg["salto_ms"] = round(t[0], 2) if t else None            # primera página (fría)
    resto = sorted(t[1:])
    reg["scroll_ms"] = round(resto[len(resto) // 2], 2) if resto else None   # mediana del resto

    # zoom: pergamino página 1 al lado de la ronda y a cuatro veces más.
    e1, p1 = correr(lector, PERGAMINO, [1], lado, limite)
    e4, p4, d4 = correr(lector, PERGAMINO, [1], 4 * lado, limite,
                        lambda pre: dif_pergamino(pre + "_p1.ppm", 1, sem_p, reducir=4))
    reg["dif_zoom"] = d4
    if 1 in p4 and mal(d4):
        dibujo["zoom"] = {"pagina": 1, "dif": d4}
    reg["zoom1000_ms"] = round(p1[1] * 1000, 2) if p1.get(1) is not None else None
    _, p3 = correr(lector, PERGAMINO, [1], lado, limite)      # la tercera muestra del salto
    reg["salto_muestras"] = [reg["salto_ms"], reg["zoom1000_ms"], round(p3[1] * 1000, 2) if p3.get(1) is not None else None]
    reg["zoom_ms"] = round(p4[1] * 1000, 2) if p4.get(1) is not None else None
    reg["zoom_estado"] = e4

    # gigante: abismo página 1 al lado de la ronda.
    import referencia
    con_texto = os.path.exists(ABISMO) and referencia.infinito_con_noto(ABISMO)   # abismos de antes del 21-12-2026,
    #                                                       sin la fuente incrustada ni el cuadro testigo de texto
    def testigo(pre):
        ppm = pre + "_p1.ppm"
        if sem_a is None or not con_texto:
            return None
        if not os.path.exists(ppm):
            return "Dice que termina, pero no deja ningún dibujo"
        try:
            return arena.testigo_abismo(arena.leer_ppm(ppm), sem_a)
        except Exception as e:      # un dibujo de otras medidas, roto...
            return "testigo: %s" % e
    eg, pg, tg = correr(lector, ABISMO, [1], lado_a, limite, testigo)
    if tg and 1 in pg:
        dibujo["gigante"] = {"motivo": tg}
    reg["gigante_ms"] = round(pg[1] * 1000, 2) if pg.get(1) is not None else None
    reg["gigante_estado"] = eg
    return reg


def latencias(reg):
    """La latencia (ms) de cada subprueba. El salto (la primera página de un proceso recién abierto) se mide tres veces,
    al empezar el scroll, antes del zoom y después, y vale la mediana: el primer arranque de la sesión paga además leer del
    disco el programa y el PDF, y a los motores que se cargan de golpe les salía hasta cinco veces más. Las medidas de
    antes del 23-12-2026 solo tienen dos muestras: ahí vale la menor."""
    m = reg.get("salto_muestras") or [reg.get("salto_ms"), reg.get("zoom1000_ms")]
    m = sorted(v for v in m if v is not None)
    return {"scroll": reg.get("scroll_ms"), "salto": m[len(m) // 2 if len(m) > 2 else 0] if m else None,
            "zoom": reg.get("zoom_ms"), "gigante": reg.get("gigante_ms")}


def puntuar(reg):
    """Notas 0..1 de cada subprueba y la media (Interactividad)."""
    med = latencias(reg)
    mal = reg.get("dibujo") or {}
    notas = {k: 0.0 if k in mal else nota(med[k], SUBPRUEBAS[k][1], SUBPRUEBAS[k][2]) for k in SUBPRUEBAS}
    return notas, sum(notas.values()) / len(notas)


def medir(args):
    arena.avisar_carga()
    for lector in args.lectores:
        if not os.path.exists(PERGAMINO):
            raise SystemExit("falta %s: python3 generar.py pergamino --semilla <la de la ronda>" % PERGAMINO)
        reg = medir_lector(lector, args.limite)
        if reg is None:
            print("%s: no disponible" % lector, file=sys.stderr)
            continue
        with open(RESULTADOS, "a") as f:
            f.write(json.dumps(reg, ensure_ascii=False) + "\n")
        notas, inter = puntuar(reg)
        print("%-16s inter=%4.2f  scroll=%-8s salto=%-8s zoom=%-9s gigante=%-10s" % (
            lector, inter,
            _ms(reg["scroll_ms"]), _ms(latencias(reg)["salto"]), _ms(reg["zoom_ms"]), _ms(reg["gigante_ms"])),
            flush=True)


def _ms(v):
    return "%.0fms" % v if isinstance(v, (int, float)) else "-"


def ultimos():
    if not os.path.exists(RESULTADOS):
        return {}
    out = {}
    for l in open(RESULTADOS):
        r = json.loads(l)
        out[r["lector"]] = r
    return out


def tabla(_args):
    datos = ultimos()
    if not datos:
        raise SystemExit("no hay %s: python3 medir/interactividad.py medir" % RESULTADOS)
    filas = []
    for l in arena.LECTORES:
        if l not in datos:
            continue
        notas, inter = puntuar(datos[l])
        filas.append((inter, l, datos[l], notas))
    filas.sort(reverse=True)
    print("  Interactividad (media de 4 notas 0..1; latencias en ms)\n")
    print("  %-16s %5s | %-9s %-9s %-9s %-9s" % ("lector", "INTER", "scroll", "salto", "zoom", "gigante"))
    for inter, l, r, notas in filas:
        print("  %-16s %5.2f | %-9s %-9s %-9s %-9s" % (
            l, inter, _ms(r["scroll_ms"]), _ms(latencias(r)["salto"]), _ms(r["zoom_ms"]), _ms(r["gigante_ms"])))


def web(_args):
    """Vuelca docs/interactividad.js (window.ARENA_INTERACTIVIDAD)."""
    datos = ultimos()
    if not datos:
        raise SystemExit("no hay resultados: python3 medir/interactividad.py medir")
    reg_nombres = arena.ultimos()
    subpruebas = [{"id": k, "desc": SUBPRUEBAS[k][0], "bueno": SUBPRUEBAS[k][1], "malo": SUBPRUEBAS[k][2]}
                  for k in SUBPRUEBAS]
    lectores, resultados = [], {}
    for l in arena.LECTORES:
        if l not in datos:
            continue
        r = datos[l]
        notas, inter = puntuar(r)
        lectores.append({"id": l, "nombre": arena.nombre_motor(reg_nombres, l) or l, "nota": arena.LECTORES.get(l),
                         "autor": arena.AUTORES.get(l), "emoji": arena.EMOJI.get(l)})
        resultados[l] = {
            "inter": round(inter, 4),
            "ms": latencias(r),
            "notas": {k: round(notas[k], 4) for k in SUBPRUEBAS},
            "abrir": r.get("abrir"), "zoom1000": r.get("zoom1000_ms"),
            "estados": {"scroll": r.get("scroll_estado"), "zoom": r.get("zoom_estado"), "gigante": r.get("gigante_estado")},
            "dibujo": r.get("dibujo") or {},
        }
    salida = {"generado": max((r["fecha"] for r in datos.values()), default="")[:10], "maquina": arena.maquina(),
              "repo": arena.REPO, "limite": LIMITE, "memoria_gb": arena.MEMORIA_GB, "umbral_dibujo": UMBRAL_DIBUJO,
              "subpruebas": subpruebas, "lectores": lectores, "resultados": resultados}
    with open(os.path.join(DOCS, "interactividad.js"), "w") as f:
        f.write("// Generado por medir/interactividad.py web: no editar a mano.\nwindow.ARENA_INTERACTIVIDAD = ")
        json.dump(salida, f, ensure_ascii=False, indent=1)
        f.write(";\n")
    print("docs/interactividad.js: %d lectores, %d subpruebas" % (len(lectores), len(subpruebas)))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="orden", required=True)
    m = sub.add_parser("medir")
    m.add_argument("--lectores", nargs="+", default=[l for l in arena.LECTORES if l not in arena.SIN_MEDIR])
    m.add_argument("--limite", type=float, default=LIMITE)
    m.set_defaults(func=medir)
    t = sub.add_parser("tabla")
    t.set_defaults(func=tabla)
    w = sub.add_parser("web")
    w.set_defaults(func=web)
    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
