#!/usr/bin/env python3
"""Arena de ESTABILIDAD: pasa a cada lector el corpus hostil de hostil.py y clasifica cómo reacciona.

No mide velocidad, sino aguante. Para cada PDF hostil (y para una tanda de fuzzing) el desenlace es uno de:

  aguanta   el lector termina con un error limpio o dibuja algo sin pasarse de tiempo ni de memoria
  cierre    muere por una señal (SIGSEGV/SIGABRT/SIGBUS...): lo peor, posible corrupción de memoria
  cuelgue   no termina en el tiempo límite (bucle infinito)
  memoria   pasa del tope de memoria (no acota lo que reserva)

Reutiliza la línea de comandos de los adaptadores (arena.comando) y la ejecución con tope de memoria.
Con --asan usa los binarios de lectores/bin-asan (compilados con AddressSanitizer) y además recoge los
informes del sanitizer por la salida de errores.

  python3 medir/estabilidad.py {medir|tabla} [--lectores ...] [--casos ...] [--limite S] [--sin-fuzz] [--asan]
"""
import argparse
import ctypes
import json
import os
import re
import signal
import subprocess
import sys
import threading
import time

sys.path.insert(0, os.path.dirname(__file__))
import arena  # noqa: E402

RAIZ = arena.RAIZ
HOSTIL = os.path.join(RAIZ, "out", "hostil")


def semilla_corpus():
    """La semilla con la que hostil.py generó el corpus (None: el de siempre)."""
    try:
        with open(os.path.join(HOSTIL, "semilla.json")) as f:
            return json.load(f).get("semilla")
    except (OSError, ValueError):
        return None
BIN_ASAN = os.path.join(arena.LECT, "bin-asan")
DOCS = os.path.join(RAIZ, "docs")
RESULTADOS = os.path.join(arena.MEDIR, "estabilidad.jsonl")
NOTAS = os.path.join(arena.MEDIR, "estabilidad_notas.json")  # hallazgos por lector, a mano
LIMITE = 45  # segundos por caso; un bucle infinito se corta aquí

# Patrón de informe de AddressSanitizer / UBSan en la salida de errores.
RE_SAN = re.compile(r"(AddressSanitizer|runtime error:|LeakSanitizer|heap-buffer-overflow|"
                    r"stack-overflow|use-after-free|SUMMARY: )")


def importar_casos():
    sys.path.insert(0, RAIZ)
    import hostil
    return hostil.CASOS


def comando_asan(lector, fichero, prefijo, paginas):
    """Como arena.comando pero con el binario de bin-asan, si existe."""
    cmd = arena.comando(lector, fichero, prefijo, paginas)
    if cmd is None:
        return None
    exe_asan = os.path.join(BIN_ASAN, lector)
    if os.path.exists(exe_asan):
        # El ejecutable del adaptador es el primer argumento que vive en bin/.
        for i, a in enumerate(cmd):
            if a == os.path.join(arena.BIN, lector):
                cmd = list(cmd)
                cmd[i] = exe_asan
                return cmd
        return None  # el lector no es un binario propio (pdfjs, churro...): no hay versión ASan
    return None


def ejecutar(cmd, limite):
    """Lanza cmd, lo corta por tiempo o por memoria, y devuelve (estado, senal, real, cpu, rss_mb, stderr)."""
    proc = subprocess.Popen(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE,
                            cwd=arena.MEDIR, start_new_session=True)
    err_lineas = []
    hilo = threading.Thread(target=lambda: err_lineas.extend(proc.stderr.read().decode("utf-8", "replace").splitlines()))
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
    t0 = time.perf_counter()
    reloj.start()
    _, estado_proc, uso = os.wait4(proc.pid, 0)
    real = time.perf_counter() - t0
    terminado.set()
    reloj.cancel()
    try:
        os.killpg(proc.pid, signal.SIGKILL)
    except (ProcessLookupError, PermissionError):
        pass
    hilo.join()
    codigo = os.waitstatus_to_exitcode(estado_proc)
    stderr = [arena.limpiar(l.rstrip()) for l in err_lineas if l.strip()]
    informe = next((l for l in stderr if RE_SAN.search(l)), None)  # puede quedar lejos del final, tras una pila larga
    stderr = stderr[-6:]
    if informe and informe not in stderr:
        stderr.insert(0, informe)
    senal = None
    if sin_memoria.is_set():
        estado = "memoria"
    elif cortado.is_set():
        estado = "cuelgue"
    elif codigo < 0:
        estado = "cierre"
        senal = signal.Signals(-codigo).name
    else:
        estado = "aguanta"  # rc 0 (dibujó) o rc>0 (error limpio): las dos cosas son aguantar
    rss = round(uso.ru_maxrss / 2**20, 1)
    cpu = round(uso.ru_utime + uso.ru_stime, 3)
    return estado, senal, round(real, 3), cpu, rss, stderr


def una(lector, caso, pdf, limite, asan):
    with arena.carpeta_temporal(lector) as tmp:
        cmd = (comando_asan if asan else arena.comando)(lector, pdf, os.path.join(tmp, caso), [1])
        if cmd is None:
            return None
        ctx = arena.contexto(cmd)
        estado, senal, real, cpu, rss, stderr = ejecutar(cmd, limite)
    san = bool(asan and any(RE_SAN.search(l) for l in stderr))
    if san and estado == "aguanta":
        # El sanitizer encontró un fallo de memoria aunque el proceso no muriera por una señal (p. ej. «nested bug»,
        # que sale con código 1): es un cierre.
        estado = "cierre"
    return {"fecha": arena.datetime.datetime.now().isoformat(timespec="seconds"), "maquina": arena.maquina(),
            "lector": lector, "caso": caso, "semilla": semilla_corpus(), "asan": asan, "limite": limite,
            "estado": estado, "senal": senal,
            "sanitizer": san, "real": real, "cpu": cpu, "rss_mb": rss, "stderr": stderr, **ctx}


def medir(args):
    global HOSTIL
    if args.corpus:
        HOSTIL = os.path.abspath(args.corpus)
    casos = importar_casos()
    pedidos = args.casos or list(casos)
    arena.avisar_carga()
    if args.asan:
        # Que el sanitizer aborte al primer fallo (SIGABRT, lo clasificamos como 'cierre') y escriba su informe;
        # LeakSanitizer no existe en macOS, así que detect_leaks=0.
        os.environ["ASAN_OPTIONS"] = "abort_on_error=1:halt_on_error=1:detect_leaks=0:print_summary=1"
        os.environ["UBSAN_OPTIONS"] = "abort_on_error=1:halt_on_error=1:print_stacktrace=1"
    for lector in args.lectores:
        disponible = True
        if args.solo_fuzz:
            # Solo el fuzzing (los casos estructurales no cambian); comprobar antes que el lector existe.
            if (comando_asan if args.asan else arena.comando)(lector, os.path.join(HOSTIL, "basico.pdf"), "x", [1]) is None:
                print("%s: no disponible%s" % (lector, " con ASan" if args.asan else ""), file=sys.stderr)
                continue
            medir_fuzz(lector, args.limite, args.asan)
            continue
        for caso in pedidos:
            pdf = os.path.join(HOSTIL, caso + ".pdf")
            if not os.path.exists(pdf):
                raise SystemExit("falta %s: python3 hostil.py todos" % pdf)
            r = una(lector, caso, pdf, args.limite, args.asan)
            if r is None:
                print("%s: no disponible%s" % (lector, " con ASan" if args.asan else ""), file=sys.stderr)
                disponible = False
                break
            with open(RESULTADOS, "a") as f:
                f.write(json.dumps(r, ensure_ascii=False) + "\n")
            marca = "SANITIZER " if r["sanitizer"] else ""
            print("%-14s %-20s %-8s %-10s %6.1fs %8.0f MB  %s%s" % (
                lector, caso, r["estado"], r["senal"] or "", r["real"], r["rss_mb"], marca,
                (r["stderr"][-1][:60] if r["stderr"] else "")), flush=True)
        if disponible and not args.sin_fuzz:
            medir_fuzz(lector, args.limite, args.asan)


def medir_fuzz(lector, limite, asan):
    carpeta = os.path.join(HOSTIL, "fuzz")
    ficheros = sorted(f for f in os.listdir(carpeta) if f.endswith(".pdf"))
    cuenta = {"aguanta": 0, "cierre": 0, "cuelgue": 0, "memoria": 0, "sanitizer": 0}
    peores = []
    ctx = arena.contexto((comando_asan if asan else arena.comando)(lector, "", "x", [1]))
    for fich in ficheros:
        with arena.carpeta_temporal(lector) as tmp:
            estado, senal, real, cpu, rss, stderr = ejecutar((comando_asan if asan else arena.comando)(
                lector, os.path.join(carpeta, fich), os.path.join(tmp, "fuzz"), [1]), limite)
        san = bool(asan and any(RE_SAN.search(x) for x in stderr))
        if san and estado == "aguanta":
            estado = "cierre"
        cuenta[estado] = cuenta.get(estado, 0) + 1
        if san:
            cuenta["sanitizer"] += 1
        if estado != "aguanta":
            peores.append({"fichero": fich, "estado": estado, "senal": senal, "sanitizer": san,
                           "detalle": (stderr[0] if san and stderr else "")})
    r = {"fecha": arena.datetime.datetime.now().isoformat(timespec="seconds"), "maquina": arena.maquina(),
         "lector": lector, "caso": "fuzz", "semilla": semilla_corpus(), "asan": asan, "n": len(ficheros),
         "cuenta": cuenta, "peores": peores, **ctx}
    with open(RESULTADOS, "a") as f:
        f.write(json.dumps(r, ensure_ascii=False) + "\n")
    print("%-14s %-20s aguanta %d/%d  (cierres %d, cuelgues %d, memoria %d, sanitizer %d)" % (
        lector, "fuzz", cuenta["aguanta"], len(ficheros), cuenta["cierre"], cuenta["cuelgue"],
        cuenta["memoria"], cuenta["sanitizer"]), flush=True)


def tabla(_args):
    """Resumen en texto de la última corrida de cada (lector, caso)."""
    if not os.path.exists(RESULTADOS):
        raise SystemExit("no hay %s: python3 medir/estabilidad.py medir" % RESULTADOS)
    ult = {}
    for l in open(RESULTADOS):
        r = json.loads(l)
        ult[(r["lector"], r["caso"], r.get("asan", False))] = r
    lectores = sorted({k[0] for k in ult})
    casos = [c for c in importar_casos()] + ["fuzz"]
    SIM = {"aguanta": "·", "cierre": "X", "cuelgue": "H", "memoria": "M"}
    print("  (· aguanta · X cierre · H cuelgue · M memoria)\n")
    for lec in lectores:
        linea = []
        for c in casos:
            r = ult.get((lec, c, False)) or ult.get((lec, c, True))
            if r is None:
                linea.append(" ")
            elif c == "fuzz":
                linea.append("fuzz %d/%d" % (r["cuenta"]["aguanta"], r["n"]))
            else:
                linea.append(SIM.get(r["estado"], "?"))
        print("%-14s %s  %s" % (lec, "".join(linea[:-1]), linea[-1]))


def ultimos():
    """El último resultado de cada (lector, caso, con/sin ASan)."""
    if not os.path.exists(RESULTADOS):
        return {}
    out = {}
    for l in open(RESULTADOS):
        r = json.loads(l)
        out[(r["lector"], r["caso"], r.get("asan", False))] = r
    return out


def web(_args):
    """Vuelca docs/estabilidad.js (window.ARENA_ESTABILIDAD) para la sección de estabilidad de la web."""
    casos_def = importar_casos()
    datos = ultimos()
    if not datos:
        raise SystemExit("no hay resultados: python3 medir/estabilidad.py medir")
    reg = arena.ultimos()  # para los nombres de motor, como en la tabla principal
    casos = [{"id": c, "categoria": casos_def[c][0], "desc": casos_def[c][1]} for c in casos_def]
    notas_todas = {}
    if os.path.exists(NOTAS):
        with open(NOTAS) as f:
            notas_todas = {k: v for k, v in json.load(f).items() if not k.startswith("_")}
    lectores, resultados, fuzz, notas = [], {}, {}, {}
    for l in arena.LECTORES:
        if not any(k[0] == l for k in datos):
            continue
        lectores.append({"id": l, "nombre": arena.nombre_motor(reg, l) or l, "nota": arena.LECTORES.get(l),
                         "autor": arena.AUTORES.get(l), "emoji": arena.EMOJI.get(l),
                         "asan": any(k[0] == l and k[1] != "fuzz" and k[2] for k in datos)})
        if l in notas_todas:
            notas[l] = notas_todas[l]
        resultados[l] = {}
        for c in casos_def:
            n, a = datos.get((l, c, False)), datos.get((l, c, True))
            if n is None and a is None:
                continue
            celda = {"estado": n["estado"] if n else None, "senal": n["senal"] if n else None,
                     "sanitizer": bool(n and n.get("sanitizer")), "real": n["real"] if n else None,
                     "stderr": (n["stderr"][-1] if n and n["stderr"] else "")}
            if a:
                # con ASan todo va varias veces más lento y gasta más: si el binario normal aguanta y el sanitizer no se
                # queja, pasarse de tiempo o de memoria no es un fallo del lector
                lento = n and n["estado"] == "aguanta" and a["estado"] in ("cuelgue", "memoria") and not a.get("sanitizer")
                celda["asan"] = {"estado": "aguanta" if lento else a["estado"], "senal": a["senal"],
                                 "sanitizer": bool(a.get("sanitizer")),
                                 "stderr": (a["stderr"][-1] if a["stderr"] else "")}
            resultados[l][c] = celda
        fn, fa = datos.get((l, "fuzz", False)), datos.get((l, "fuzz", True))
        if fn or fa:
            fuzz[l] = {}
            if fn:
                fuzz[l]["normal"] = {"n": fn["n"], "cuenta": fn["cuenta"], "peores": fn["peores"][:12]}
            if fa:
                fuzz[l]["asan"] = {"n": fa["n"], "cuenta": fa["cuenta"], "peores": fa["peores"][:12]}
    salida = {"generado": max((r["fecha"] for r in datos.values()), default="")[:10], "maquina": arena.maquina(),
              "repo": arena.REPO, "limite": LIMITE, "memoria_gb": arena.MEMORIA_GB,
              "casos": casos, "lectores": lectores, "resultados": resultados, "fuzz": fuzz, "notas": notas}
    with open(os.path.join(DOCS, "estabilidad.js"), "w") as f:
        f.write("// Generado por medir/estabilidad.py web: no editar a mano.\nwindow.ARENA_ESTABILIDAD = ")
        json.dump(salida, f, ensure_ascii=False, indent=1)
        f.write(";\n")
    print("docs/estabilidad.js: %d lectores, %d casos" % (len(lectores), len(casos)))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="orden", required=True)
    m = sub.add_parser("medir")
    m.add_argument("--lectores", nargs="+", default=[l for l in arena.LECTORES if l not in arena.SIN_MEDIR])
    m.add_argument("--casos", nargs="+")
    m.add_argument("--limite", type=float, default=LIMITE)
    m.add_argument("--sin-fuzz", action="store_true")
    m.add_argument("--solo-fuzz", action="store_true", help="mide solo el fuzzing (los casos estructurales no cambian)")
    m.add_argument("--asan", action="store_true")
    m.add_argument("--corpus", help="carpeta del corpus hostil (por defecto, out/hostil)")
    m.set_defaults(func=medir)
    t = sub.add_parser("tabla")
    t.set_defaults(func=tabla)
    w = sub.add_parser("web")
    w.set_defaults(func=web)
    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
