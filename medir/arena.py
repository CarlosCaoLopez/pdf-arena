#!/usr/bin/env python3
"""La arena: enfrenta lectores de PDF a los monstruos y publica los resultados en una web (docs/).

    python3 medir/arena.py compilar                 # compila los adaptadores en lectores/bin
    python3 medir/arena.py medir [--lectores ...] [--pdfs ...] [--limite 90]
    python3 medir/arena.py ronda                    # PDFs con semilla nueva, medir todo, web, README y hoja (~4 h)
    python3 medir/arena.py web                      # datos e imágenes de la web de resultados (docs/)
    python3 medir/arena.py tabla                    # regenera el resumen del README
    python3 medir/arena.py hoja                     # hoja de miniaturas en out/hoja.png, para revisarlas a ojo
    python3 medir/arena.py limpiar [--borrar]       # las carpetas de dibujos que ya no usa ningún resultado publicado

Cada prueba es una sesión: un proceso nuevo del lector abre el PDF y dibuja una página con el lado mayor
al lado de la ronda (generar.lado_ronda: 992 o 1008 px; 1000 en las rondas de antes del 22-12-2026). El adaptador del lector (medir/adaptadores/) informa del tiempo de cada paso; el orquestador mide
la CPU y la memoria máxima del proceso con wait4 y lo corta si pasa del límite, conservando los pasos que
llegaron a terminar.

Los PDFs tienen que llevar semilla: generar.py los escribe cada vez de otra forma, con el mismo dibujo, para que
no sirva de nada reconocer cómo están escritos. La semilla se guarda con cada resultado, y la web solo usa
la última de cada lector: los resultados de rondas distintas no se mezclan.

Los resultados se añaden a medir/resultados.jsonl (cuenta el último de cada prueba). Los dibujos de cada medición van a
una carpeta suya, out/medidas/lectores/<lector>/<fecha>-<semilla>-<binario>-<al azar>/, que no se vuelve a usar; su línea
guarda la carpeta y la huella de cada dibujo, y la web solo usa el que cuadra con las dos (`dibujo`). "Termina bien" no es "dibuja bien": las páginas de un solo color se marcan solas, y los dibujos
incompletos o erróneos que se ven a ojo se anotan en medir/veredictos.json.
"""
import argparse
import ctypes
import datetime
import hashlib
import glob
import html
import json
import os
import random
import re
import shlex
import shutil
import signal
import subprocess
import sys
import tempfile
import threading
import time

import numpy as np

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MEDIR = os.path.join(RAIZ, 'medir')
ADAPT = os.path.join(MEDIR, 'adaptadores')
LECT = os.path.join(RAIZ, 'lectores')
BIN = os.path.join(LECT, 'bin')
PDFS_DIR = os.path.join(RAIZ, 'out')
IMAGENES = os.path.join(RAIZ, 'out', 'medidas')
MEDICIONES = os.path.join(IMAGENES, 'lectores')  # <lector>/<una carpeta por medición>/: ver carpeta_nueva
RESULTADOS = os.path.join(MEDIR, 'resultados.jsonl')
VEREDICTOS = os.path.join(MEDIR, 'veredictos.json')
HOJA = os.path.join(RAIZ, 'out', 'hoja.png')     # fuera de git: la web enseña los mismos dibujos en #dibujos
README = os.path.join(RAIZ, 'README.md')
LADO = 1000
# Segundos por sesión (desde el 22-12-2026; antes, 300). Un lector que tarda minutos en enseñar una página, para quien
# lo usa, no la enseña. Los resultados medidos con más margen se juzgan con este (al_limite). Cae en un hueco: en la
# ronda de la semilla 186718383 el «ok» más lento por debajo tardó 84 s, y el más rápido por encima, 97 s.
LIMITE = 90
MEMORIA_GB = 24  # si un lector pasa de aquí se corta, para no tumbar la máquina

PDFS = ['fractal', 'gigapixel', 'abismo', 'malla', 'infinito', 'babel', 'oraculo', 'firmamento', 'enigma', 'guiones',
        'ovillo', 'cebolla', 'helipuerto']
# Una página "aleatoria" del infinito, fija para que las mediciones se puedan repetir.
PAGINA_ALEATORIA = random.Random('pdf-arena').randrange(2, 1_000_000)
PAGINA_HONDA = 999_999

# (pdf, sesión, páginas). Cada sesión es un proceso nuevo, con su propio límite de tiempo.
SESIONES = [(pdf, 'portada', [1]) for pdf in PDFS] + [
    ('infinito', 'aleatoria', [PAGINA_ALEATORIA]),
    ('infinito', 'honda', [PAGINA_HONDA]),
    ('babel', 'zoom', [2]),
]


def primero(patron):
    r = sorted(glob.glob(os.path.join(LECT, patron)))
    return r[-1] if r else None


def gs_bin():
    return primero('ghostscript/ghostscript-*/bin/gs')


# Compilación de ONLYOFFICE Desktop Editors (10.0.0) cuyas librerías se usan, y etiqueta de su repositorio core
# de la que salen las cabeceras (commit 76af764).
ONLYOFFICE_VERSION = '10.0.0.169'

# Commit de Darkline que se compila (ver compilar); al subirlo, revisar otra vez su código.
DARKLINE_COMMIT = '3360cfbe61c7937c3c0ff44a260b689c84911cb3'

# Centollo PDF incluye su propio adaptador de la arena.
CENTOLLO_COMMIT = '1e6718372807dd08475c462927cb569b37f0c6d1'
# Commit de Teseo que se compila (ver compilar); su binario `teseo` ya es el adaptador.
TESEO_COMMIT = '3e96b466704d2cec63f74f3c5300fd9dcfbc329b'
# Etiqueta de tinta que se compila (ver compilar).
TINTA_TAG = 'v0.4.0'
# Etiqueta de goPDF que se compila (ver compilar), commit e27490a.
GOPDF_TAG = 'v0.1.2'
# Etiqueta de Legio que se compila (ver compilar), commit 6e4d7a3; su binario `legio` ya es el adaptador.
LEGIO_TAG = 'v0.2.0'
# Etiqueta de reader-core que se compila (ver compilar), commit f77655a.
READER_CORE_TAG = 'v0.3.0'
# Etiqueta de Cota PDF que se compila (ver compilar), commit c65271e.
COTAPDF_TAG = 'v0.1.9'
# Commit de Corchete que se clona y compila (ver compilar).
CORCHETE_COMMIT = 'a766b3f8c144b0cec4ab48e750609d82c385396e'
# Etiqueta de Solstice que se compila (ver compilar), commit 400396d.
SOLSTICE_TAG = 'v0.2.4'
# Commit de Colibrí 1.2.2 que se compila (ver compilar); su binario `colibri-arena` ya es el adaptador.
COLIBRI_COMMIT = '5025e3df3e21958245e183e1decd42b0b361fd6507b7a60a523b06ce68a6de10'
# Etiqueta de Fiuu-Boom que se compila (ver compilar).
FIUUBOOM_TAG = 'v0.1.0'
# Etiqueta de H1st0ry PDF que se compila (ver compilar), commit 58f59ee; su binario `h1st0ry` ya es el adaptador.
H1ST0RY_TAG = 'v0.1.1'
# Etiqueta de COBOL PDF que se compila (ver compilar); su binario `cobolpdf` ya es el adaptador.
COBOLPDF_TAG = 'v0.4.0'


def cargo_bin():
    """Cargo de Rust instalado en lectores/rust (ver HISTORIAL.md) o, si no, el del PATH."""
    return primero('rust/instalado/bin/cargo') or shutil.which('cargo')


def go_bin():
    """Go instalado en lectores/go (ver HISTORIAL.md) o, si no, el del PATH."""
    return primero('go/instalado/bin/go') or shutil.which('go')


def php_bin():
    """PHP compilado en lectores/php (ver HISTORIAL.md) o, si no, el del PATH."""
    return primero('php/instalado/bin/php') or shutil.which('php')


def xpdf_dir():
    return primero('xpdf/xpdf-tools-mac-*/binARM')


# Orden de las filas en las tablas, con dónde se usa cada motor.
# Cada contrincante (lector) se describe en su propio fichero, medir/contrincantes/<id>.json, que recoge este
# cargador con un glob. Añadir un lector es crear su fichero: no toca líneas compartidas, así que dos PRs que
# añaden lectores distintos ya no chocan. Campos: id, orden (posición en las tablas), nota, autor (usuario de
# GitHub, o @cuenta de X), repo (URL o ruta en este repositorio), comando (cómo se arma la línea del adaptador:
# estandar | tinta | churro | pdfjs | ghostscript | xpdf), emoji (tapa sus celdas) y sin_medir (nombre con el
# que se enseña sin medirlo). Los opcionales se omiten si no aplican.
CONTRINCANTES = sorted(
    (json.load(open(f, encoding='utf-8')) for f in glob.glob(os.path.join(MEDIR, 'contrincantes', '*.json'))),
    key=lambda r: (r.get('orden', 1 << 30), r['id']))

LECTORES = {r['id']: r.get('nota', '') for r in CONTRINCANTES}
# Usuario de GitHub de quien aportó el lector (con '@' delante, su cuenta de X); la web lo enlaza junto al nombre.
AUTORES = {r['id']: r['autor'] for r in CONTRINCANTES if r.get('autor')}
# De dónde sale el motor: la web enlaza su nombre ahí (una URL, o una ruta de este repositorio).
REPOS = {r['id']: r['repo'] for r in CONTRINCANTES if r.get('repo')}
# Cómo se arma la línea de comandos del adaptador (ver comando()).
COMANDO = {r['id']: r.get('comando', 'estandar') for r in CONTRINCANTES}
# Lectores cuyas celdas de resultados se tapan con un emoji en la web y en la hoja (el valor sigue en el título).
EMOJI = {r['id']: r['emoji'] for r in CONTRINCANTES if r.get('emoji')}
# Lectores que no se miden porque el resultado se sabe de antemano: `ronda` los salta y se enseñan con este nombre.
SIN_MEDIR = {r['id']: r['sin_medir'] for r in CONTRINCANTES if r.get('sin_medir')}


def url_repo(lector):
    """Dirección del repositorio del motor (las rutas relativas, a su carpeta en este repositorio), o None."""
    r = REPOS.get(lector)
    if r and not re.match(r'https?://', r):
        r = f'{REPO}/tree/main/{r}'
    return r


def comando(lector, fichero, prefijo, paginas):
    """Línea de comandos del adaptador, o None si el lector no está instalado."""
    pags = [str(p) for p in paginas]
    # El tipo de comando sale del campo `comando` del fichero del lector (por defecto, estándar).
    tipo = COMANDO.get(lector, 'estandar')
    if tipo == 'estandar':  # un binario en lectores/bin con el protocolo normal (la mayoría)
        exe = os.path.join(BIN, lector)
        return [exe, fichero, str(LADO), prefijo, *pags] if os.path.exists(exe) else None
    if tipo == 'tinta':
        exe = os.path.join(BIN, 'tinta')
        return [exe, '--arena', fichero, str(LADO), prefijo, *pags] if os.path.exists(exe) else None
    if tipo == 'churro':
        php = php_bin()
        return [php, '-d', 'memory_limit=-1', '-d', 'opcache.enable_cli=1', '-d', 'opcache.jit=tracing',
                '-d', 'opcache.jit_buffer_size=128M', os.path.join(ADAPT, 'churro', 'churro.php'),
                fichero, str(LADO), prefijo, *pags] if php else None
    if tipo == 'pdfjs':
        ok = os.path.exists(os.path.join(MEDIR, 'node_modules', 'pdfjs-dist')) and shutil.which('node')
        return ['node', '--max-old-space-size=16000', os.path.join(ADAPT, 'pdfjs.mjs'),
                fichero, str(LADO), prefijo, *pags] if ok else None
    if tipo == 'ghostscript':
        gs = gs_bin()
        return [gs, '-q', '-dNOSAFER', '-dBATCH', '-dNOPAUSE', '-sDEVICE=ppmraw',
                '-dTextAlphaBits=4', '-dGraphicsAlphaBits=4', '-dUseCropBox', '-dNoUserUnit', f'-dLado={LADO}',
                f'-sFichero={fichero}', f'-sPrefijo={prefijo}', f'-sPaginas={" ".join(pags)}',
                os.path.join(ADAPT, 'ghostscript.ps')] if gs else None
    if tipo == 'xpdf':
        d = xpdf_dir()
        return [sys.executable, '-I', os.path.join(ADAPT, 'xpdf.py'), d, fichero, str(LADO), prefijo, *pags] if d else None
    raise SystemExit(f'lector o tipo de comando desconocido: {lector} ({tipo})')


# --------------------------------------------------------------------------------------------- compilar

def compilar(_args):
    os.makedirs(BIN, exist_ok=True)
    trabajos = []
    # GoodhartPDF: motor propio en C11, sin MuPDF ni PDFium; su main.c es el adaptador
    # (habla el protocolo de comun.h). Todos los módulos de src/ se enlazan juntos.
    goodhart = sorted(glob.glob(os.path.join(ADAPT, 'goodhartpdf', 'src', '*.c')))
    if goodhart:
        gh_opts = ['-std=c11', '-D_POSIX_C_SOURCE=200809L', '-pthread', '-DNDEBUG', '-O3',
                   '-I', ADAPT, '-I', os.path.join(ADAPT, 'goodhartpdf', 'src')]
        if sys.platform == 'darwin':
            gh_opts.append('-D_DARWIN_C_SOURCE')
        gh_opts.append('-mcpu=native' if os.uname().machine in ('arm64', 'aarch64') else '-march=native')
        gh_libs = ['-lm'] + (['-ldl'] if sys.platform.startswith('linux') else [])
        trabajos.append(('goodhartpdf', ['cc', *gh_opts, *goodhart, *gh_libs,
                                         '-o', os.path.join(BIN, 'goodhartpdf')]))
    # Thorpedf: motor propio en C11, con las banderas que recomienda su README; en macOS, además, _DARWIN_C_SOURCE.
    thorpedf = sorted(glob.glob(os.path.join(ADAPT, 'thorpedf', 'src', '*.c')))
    if thorpedf:
        th_opts = ['-std=c11', '-O3', '-flto', '-funroll-loops', '-fno-math-errno', '-fno-trapping-math',
                   '-fomit-frame-pointer', '-pthread', '-I', os.path.join(ADAPT, 'thorpedf', 'include'), '-I', ADAPT]
        if sys.platform == 'darwin':
            th_opts.append('-D_DARWIN_C_SOURCE')
        th_opts.append('-mcpu=native' if os.uname().machine in ('arm64', 'aarch64') else '-march=native')
        trabajos.append(('thorpedf', ['cc', *th_opts, *thorpedf, '-lz', '-lm', '-lpthread',
                                      '-o', os.path.join(BIN, 'thorpedf')]))
    pdfium = os.path.join(LECT, 'pdfium')
    if os.path.exists(os.path.join(pdfium, 'include', 'fpdfview.h')):
        ver = dict(l.strip().split('=', 1) for l in open(os.path.join(pdfium, 'VERSION')) if '=' in l)
        trabajos.append(('pdfium', ['cc', '-O2', '-Wall', f'-DPDFIUM_VERSION="{ver.get("BUILD", "?")}"',
                                    '-I', ADAPT, '-I', os.path.join(pdfium, 'include'), os.path.join(ADAPT, 'pdfium.c'),
                                    '-L', os.path.join(pdfium, 'lib'), '-lpdfium',
                                    '-Wl,-rpath,' + os.path.join(pdfium, 'lib'), '-o', os.path.join(BIN, 'pdfium')]))
    mupdf = primero('mupdf/mupdf-*-source')
    asscii = sorted(glob.glob(os.path.join(ADAPT, 'asscii', '*.c')))
    if mupdf and os.path.exists(os.path.join(mupdf, 'build/release/libmupdf.a')):
        rel = os.path.join(mupdf, 'build/release')
        trabajos.append(('asscii', ['cc', '-std=c11', '-O2', '-Wall', '-I', os.path.join(mupdf, 'include'),
                                    *asscii, os.path.join(rel, 'libmupdf.a'), os.path.join(rel, 'libmupdf-third.a'),
                                    '-lm', '-o', os.path.join(BIN, 'asscii')]))
        trabajos.append(('mupdf', ['cc', '-O2', '-Wall', '-I', ADAPT, '-I', os.path.join(mupdf, 'include'),
                                   os.path.join(ADAPT, 'mupdf.c'), os.path.join(rel, 'libmupdf.a'),
                                   os.path.join(rel, 'libmupdf-third.a'), '-lm', '-o', os.path.join(BIN, 'mupdf')]))
        fuentes = sorted(glob.glob(os.path.join(ADAPT, 'puntillista', '*.c')))
        trabajos.append(('puntillista', ['cc', '-std=c11', '-O3', '-Wall', '-Wextra',
                                         '-I', os.path.join(mupdf, 'include'), *fuentes,
                                         os.path.join(rel, 'libmupdf.a'), '-lz',
                                         os.path.join(rel, 'libmupdf-third.a'), '-lm',
                                         '-o', os.path.join(BIN, 'puntillista')]))
        # vibe-pdf: un proceso por baldosa de 4x4 píxeles; ver adaptadores/vibepdf/README.md.
        trabajos.append(('vibepdf', ['cc', '-O2', '-Wall', '-I', ADAPT,
                                     '-I', os.path.join(mupdf, 'include'),
                                     os.path.join(ADAPT, 'vibepdf', 'vibepdf.c'),
                                     os.path.join(rel, 'libmupdf.a'),
                                     os.path.join(rel, 'libmupdf-third.a'), '-lm',
                                     '-o', os.path.join(BIN, 'vibepdf')]))
    # Anacleto: motor propio en C11, sin MuPDF ni PDFium; el adaptador de la arena y todos los
    # módulos de src/ se enlazan juntos.
    fuentes = sorted(glob.glob(os.path.join(ADAPT, 'anacleto', 'src', '*.c')))
    trabajos.append(('anacleto', ['cc', '-std=c11', '-O3', '-Wall', '-Wextra', '-pthread',
                                  '-I', os.path.join(ADAPT, 'anacleto', 'include'),
                                  '-I', os.path.join(ADAPT, 'anacleto', 'src'),
                                  os.path.join(ADAPT, 'anacleto', 'anacleto.c'), *fuentes,
                                  '-lm', '-o', os.path.join(BIN, 'anacleto')]))
    # El MuPDF modificado que va en el repositorio de SumatraPDF (la versión sale del nombre de la carpeta).
    sumatra = primero('sumatrapdf/sumatrapdf-*')
    rel = os.path.join(LECT, 'sumatrapdf', 'motor', 'build/release')
    if sumatra and os.path.exists(os.path.join(rel, 'libmupdf.a')):
        ver = os.path.basename(sumatra).split('-', 1)[1]
        trabajos.append(('sumatrapdf', ['cc', '-O2', '-Wall', f'-DSUMATRA_VERSION="{ver}"', '-I', ADAPT,
                                        '-I', os.path.join(LECT, 'sumatrapdf', 'motor', 'include'),
                                        os.path.join(ADAPT, 'sumatrapdf.c'), os.path.join(rel, 'libmupdf.a'),
                                        os.path.join(rel, 'libmupdf-third.a'), '-lm',
                                        '-o', os.path.join(BIN, 'sumatrapdf')]))
    # Sioyek: su versión publicada usa MuPDF 1.20.0, compilado en lectores/sioyek.
    sioyek = primero('sioyek/mupdf-*-source')
    if sioyek and os.path.exists(os.path.join(sioyek, 'build/release/libmupdf.a')):
        rel = os.path.join(sioyek, 'build/release')
        trabajos.append(('sioyek', ['cc', '-O2', '-Wall', '-DSIOYEK_VERSION="2.0.0"', '-I', ADAPT,
                                    '-I', os.path.join(sioyek, 'include'), os.path.join(ADAPT, 'sioyek.c'),
                                    os.path.join(rel, 'libmupdf.a'), os.path.join(rel, 'libmupdf-third.a'), '-lm',
                                    '-o', os.path.join(BIN, 'sioyek')]))
    pc = shutil.which('pkg-config') and subprocess.run(
        ['pkg-config', '--cflags', '--libs', 'poppler-cpp'], capture_output=True, text=True)
    if pc and pc.returncode == 0:
        trabajos.append(('poppler', ['c++', '-O2', '-std=c++17', '-I', ADAPT, os.path.join(ADAPT, 'poppler.cpp'),
                                     *pc.stdout.split(), '-o', os.path.join(BIN, 'poppler')]))
    # ONLYOFFICE: librerías oficiales de su paquete para Mac y cabeceras de su repositorio core, en
    # lectores/onlyoffice (ver HISTORIAL.md). Compilación ONLYOFFICE_VERSION.
    oo = os.path.join(LECT, 'onlyoffice')
    if os.path.exists(os.path.join(oo, 'frameworks', 'PdfFile.framework')):
        fw = os.path.join(oo, 'frameworks')
        trabajos.append(('onlyoffice', ['c++', '-O2', '-std=c++14', '-Wno-deprecated-register', '-D_MAC', '-DMAC',
                                        '-DLINUX', '-D_LINUX', '-DUNICODE', '-D_UNICODE',
                                        f'-DONLYOFFICE_VERSION="{ONLYOFFICE_VERSION}"', '-I', os.path.join(oo, 'core'),
                                        '-I', ADAPT, os.path.join(ADAPT, 'onlyoffice.cpp'), '-F', fw,
                                        '-framework', 'PdfFile', '-framework', 'graphics', '-framework', 'kernel',
                                        '-framework', 'UnicodeConverter', f'-Wl,-rpath,{fw}',
                                        '-o', os.path.join(BIN, 'onlyoffice')]))
    if shutil.which('swiftc'):
        trabajos.append(('pdfkit', ['swiftc', '-O', os.path.join(ADAPT, 'pdfkit.swift'), '-o', os.path.join(BIN, 'pdfkit')]))
    # LaminaPDF: CMake descarga el motor de su repositorio (versión fijada en adaptadores/laminapdf) y lo compila.
    # CMake del PATH o, si no hay, el binario oficial de Kitware descomprimido en lectores/cmake.
    cmake = shutil.which('cmake') or next(iter(glob.glob(os.path.join(LECT, 'cmake', '**', 'bin', 'cmake'),
                                                         recursive=True)), None)
    if cmake:
        dir_lamina = os.path.join(LECT, 'laminapdf')
        trabajos.append(('laminapdf', ['sh', '-c', ' '.join(shlex.quote(x) for x in [
            cmake, '-S', os.path.join(ADAPT, 'laminapdf'), '-B', dir_lamina, '-DCMAKE_BUILD_TYPE=Release',
            f'-DCMAKE_RUNTIME_OUTPUT_DIRECTORY={BIN}']) + ' && ' + ' '.join(shlex.quote(x) for x in [
            cmake, '--build', dir_lamina, '--parallel'])]))
        dir_kret = os.path.join(LECT, 'kret-pdf-engine')
        trabajos.append(('kret-pdf-engine', ['sh', '-c', ' '.join(shlex.quote(x) for x in [
            cmake, '-S', os.path.join(ADAPT, 'kret-pdf-engine'), '-B', dir_kret, '-DCMAKE_BUILD_TYPE=Release',
            f'-DCMAKE_RUNTIME_OUTPUT_DIRECTORY={BIN}']) + ' && ' + ' '.join(shlex.quote(x) for x in [
            cmake, '--build', dir_kret, '--parallel'])]))
        # parrocha: CMake descarga el motor de su repositorio (versión fijada en adaptadores/parrocha), con las
        # fuentes URW base-35 para las 14 estándar no incrustadas, y lo compila con las opciones de cada arquitectura.
        dir_parrocha = os.path.join(LECT, 'parrocha')
        trabajos.append(('parrocha', ['sh', '-c', ' '.join(shlex.quote(x) for x in [
            cmake, '-S', os.path.join(ADAPT, 'parrocha'), '-B', dir_parrocha, '-DCMAKE_BUILD_TYPE=Release',
            f'-DCMAKE_RUNTIME_OUTPUT_DIRECTORY={BIN}']) + ' && ' + ' '.join(shlex.quote(x) for x in [
            cmake, '--build', dir_parrocha, '--parallel'])]))
        dir_boquita = os.path.join(LECT, 'boquitapdf')
        trabajos.append(('boquitapdf', ['sh', '-c', ' '.join(shlex.quote(x) for x in [
            cmake, '-S', os.path.join(ADAPT, 'boquitapdf'), '-B', dir_boquita, '-DCMAKE_BUILD_TYPE=Release',
            f'-DCMAKE_RUNTIME_OUTPUT_DIRECTORY={BIN}']) + ' && ' + ' '.join(shlex.quote(x) for x in [
            cmake, '--build', dir_boquita, '--parallel'])]))
        # KriptaPDF: derivado de kret-pdf-engine, con el mismo adaptador; CMake lo descarga en la etiqueta fijada.
        dir_kripta = os.path.join(LECT, 'kriptapdf')
        trabajos.append(('kriptapdf', ['sh', '-c', ' '.join(shlex.quote(x) for x in [
            cmake, '-S', os.path.join(ADAPT, 'kriptapdf'), '-B', dir_kripta, '-DCMAKE_BUILD_TYPE=Release',
            f'-DCMAKE_RUNTIME_OUTPUT_DIRECTORY={BIN}']) + ' && ' + ' '.join(shlex.quote(x) for x in [
            cmake, '--build', dir_kripta, '--parallel'])]))
        # ZigZagPdf: motor propio en Zig; CMake lo descarga en la etiqueta fijada y, si no hay Zig 0.15.2,
        # baja el binario oficial de ziglang.org (SHA-256 fijado) a su carpeta de compilación.
        dir_zz = os.path.join(LECT, 'zigzagpdf')
        trabajos.append(('zigzagpdf', ['sh', '-c', ' '.join(shlex.quote(x) for x in [
            cmake, '-S', os.path.join(ADAPT, 'zigzagpdf'), '-B', dir_zz, '-DCMAKE_BUILD_TYPE=Release',
            f'-DCMAKE_RUNTIME_OUTPUT_DIRECTORY={BIN}']) + ' && ' + ' '.join(shlex.quote(x) for x in [
            cmake, '--build', dir_zz, '--parallel'])]))
        if mupdf and os.path.exists(os.path.join(mupdf, 'build/release/libmupdf.a')):
            dir_quijote = os.path.join(LECT, 'quijote')
            trabajos.append(('quijote', ['sh', '-c', ' '.join(shlex.quote(x) for x in [
                cmake, '-S', os.path.join(ADAPT, 'quijote'), '-B', dir_quijote, '-DCMAKE_BUILD_TYPE=Release',
                f'-DQUIJOTE_MUPDF_DIR={mupdf}',
                f'-DCMAKE_RUNTIME_OUTPUT_DIRECTORY={BIN}']) + ' && ' + ' '.join(shlex.quote(x) for x in [
                cmake, '--build', dir_quijote, '--parallel'])]))
    # PDFinitivo: Cargo descarga el motor de su repositorio, en la etiqueta fijada aquí, y lo compila.
    # Su caché (CARGO_HOME) va dentro de lectores/rust, no en ~/.cargo.
    cargo = cargo_bin()
    if cargo:
        dir_pdfinitivo = os.path.join(LECT, 'pdfinitivo')
        trabajos.append(('pdfinitivo', ['sh', '-c', ' '.join(shlex.quote(x) for x in [
            'env', f'CARGO_HOME={os.path.join(LECT, "rust", "cargo")}',
            f'RUSTC={os.path.join(os.path.dirname(cargo), "rustc")}', cargo, 'install',
            '--git', 'https://github.com/WinixRunFun/PDFinitivo.git', '--tag', 'v0.1.5',
            '--locked', '--force', '--root', dir_pdfinitivo, 'pdfinitivo-arena']) + ' && ' + ' '.join(
            shlex.quote(x) for x in ['cp', os.path.join(dir_pdfinitivo, 'bin', 'pdfinitivo-arena'),
                                     os.path.join(BIN, 'pdfinitivo')])]))
        # Darkline: su motor (el crate reader-core) se compila en una copia de su repositorio, en el
        # commit fijado aquí, con nuestro adaptador como ejemplo del crate: así usa su Cargo.lock y
        # los parches de sus dependencias (vendor/, [patch.crates-io] de su Cargo.toml).
        dir_darkline = os.path.join(LECT, 'darkline')
        fuente = os.path.join(dir_darkline, 'fuente')
        trabajos.append(('darkline', ['sh', '-c', ' && '.join(' '.join(shlex.quote(x) for x in c) for c in [
            ['rm', '-rf', fuente],
            ['git', 'clone', '-q', 'https://github.com/anomalyco/darkline.git', fuente],
            ['git', '-C', fuente, 'checkout', '-q', DARKLINE_COMMIT],
            ['mkdir', '-p', os.path.join(fuente, 'crates', 'core', 'examples')],
            ['cp', os.path.join(ADAPT, 'darkline', 'arena.rs'), os.path.join(fuente, 'crates', 'core', 'examples', 'arena.rs')],
            ['env', f'CARGO_HOME={os.path.join(LECT, "rust", "cargo")}', f'RUSTC={os.path.join(os.path.dirname(cargo), "rustc")}',
             f'CARGO_TARGET_DIR={os.path.join(dir_darkline, "target")}', f'DARKLINE_COMMIT={DARKLINE_COMMIT[:7]}',
             cargo, 'build', '--release', '--locked', '--manifest-path', os.path.join(fuente, 'Cargo.toml'),
             '-p', 'reader-core', '--example', 'arena'],
            ['cp', os.path.join(dir_darkline, 'target', 'release', 'examples', 'arena'), os.path.join(BIN, 'darkline')]])]))
        # Galgo, como PDFinitivo: Cargo lo descarga en la etiqueta fijada aquí; su binario `galgo` ya es el adaptador.
        dir_galgo = os.path.join(LECT, 'galgo')
        trabajos.append(('galgo', ['sh', '-c', ' '.join(shlex.quote(x) for x in [
            'env', f'CARGO_HOME={os.path.join(LECT, "rust", "cargo")}',
            f'RUSTC={os.path.join(os.path.dirname(cargo), "rustc")}', cargo, 'install',
            '--git', 'https://github.com/s-counago/galgo.git', '--tag', 'v0.1.0',
            '--locked', '--force', '--root', dir_galgo, '--bin', 'galgo', 'galgo']) + ' && ' + ' '.join(
            shlex.quote(x) for x in ['cp', os.path.join(dir_galgo, 'bin', 'galgo'), os.path.join(BIN, 'galgo')])]))
        # Centollo PDF: Cargo instala el adaptador y sus dependencias con el Cargo.lock del motor.
        dir_centollo = os.path.join(LECT, 'centollo')
        trabajos.append(('centollo', ['sh', '-c', shlex.join([
            'env', f'CARGO_HOME={os.path.join(LECT, "rust", "cargo")}',
            f'RUSTC={os.path.join(os.path.dirname(cargo), "rustc")}', cargo, 'install',
            '--git', 'https://github.com/kudedev/centollo-pdf.git', '--rev', CENTOLLO_COMMIT,
            '--locked', '--force', '--root', dir_centollo, '--bin', 'centollo-arena', 'centollo-pdf']) + ' && ' +
            shlex.join(['cp', os.path.join(dir_centollo, 'bin', 'centollo-arena'), os.path.join(BIN, 'centollo')])]))
        # Teseo: motor propio en Rust sin dependencias; su binario `teseo` ya es el adaptador.
        dir_teseo = os.path.join(LECT, 'teseo')
        trabajos.append(('teseo', ['sh', '-c', shlex.join([
            'env', f'CARGO_HOME={os.path.join(LECT, "rust", "cargo")}',
            f'RUSTC={os.path.join(os.path.dirname(cargo), "rustc")}', cargo, 'install',
            '--git', 'https://github.com/aintoniodev/teseo.git', '--rev', TESEO_COMMIT,
            '--locked', '--force', '--root', dir_teseo, '--bin', 'teseo', 'teseo']) + ' && ' +
            shlex.join(['cp', os.path.join(dir_teseo, 'bin', 'teseo'), os.path.join(BIN, 'teseo')])]))
        # Tinta: visor minimalista en Rust sobre MuPDF; su binario trae el modo arena (`tinta --arena`),
        # así que el adaptador es él mismo.
        dir_tinta = os.path.join(LECT, 'tinta')
        trabajos.append(('tinta', ['sh', '-c', ' '.join(shlex.quote(x) for x in [
            'env', f'CARGO_HOME={os.path.join(LECT, "rust", "cargo")}',
            f'RUSTC={os.path.join(os.path.dirname(cargo), "rustc")}', cargo, 'install',
            '--git', 'https://github.com/ivanheral/tinta.git', '--tag', TINTA_TAG,
            '--locked', '--force', '--root', dir_tinta, 'tinta']) + ' && ' + ' '.join(
            shlex.quote(x) for x in ['cp', os.path.join(dir_tinta, 'bin', 'tinta'), os.path.join(BIN, 'tinta')])]))
        # reader-core: motor en Rust puro (#![forbid(unsafe_code)]) sobre Hayro y Vello CPU; su binario `reader-core`
        # ya es el adaptador.
        dir_reader_core = os.path.join(LECT, 'reader-core')
        trabajos.append(('reader-core', ['sh', '-c', shlex.join([
            'env', f'CARGO_HOME={os.path.join(LECT, "rust", "cargo")}',
            f'RUSTC={os.path.join(os.path.dirname(cargo), "rustc")}', cargo, 'install',
            '--git', 'https://github.com/caviri/reader-core.git', '--tag', READER_CORE_TAG,
            '--locked', '--force', '--root', dir_reader_core, '--bin', 'reader-core', 'reader-core']) + ' && ' +
            shlex.join(['cp', os.path.join(dir_reader_core, 'bin', 'reader-core'), os.path.join(BIN, 'reader-core')])]))
        # Cota PDF: motor propio en Rust (crate `motor`) con su adaptador como ejemplo `cota_arena`.
        dir_cotapdf = os.path.join(LECT, 'cotapdf')
        trabajos.append(('cotapdf', ['sh', '-c', shlex.join([
            'env', f'CARGO_HOME={os.path.join(LECT, "rust", "cargo")}',
            f'RUSTC={os.path.join(os.path.dirname(cargo), "rustc")}', cargo, 'install',
            '--git', 'https://github.com/robexe7/cotapdf.git', '--tag', COTAPDF_TAG,
            '--locked', '--force', '--root', dir_cotapdf, '--example', 'cota_arena', 'motor']) + ' && ' +
            shlex.join(['cp', os.path.join(dir_cotapdf, 'bin', 'cota_arena'), os.path.join(BIN, 'cotapdf')])]))
        # Solstice: motor propio en Rust sin dependencias; su binario `solstice` ya es el adaptador.
        dir_solstice = os.path.join(LECT, 'solstice')
        trabajos.append(('solstice', ['sh', '-c', shlex.join([
            'env', f'CARGO_HOME={os.path.join(LECT, "rust", "cargo")}',
            f'RUSTC={os.path.join(os.path.dirname(cargo), "rustc")}', cargo, 'install',
            '--git', 'https://github.com/cavearr/solstice-pdf.git', '--tag', SOLSTICE_TAG,
            '--locked', '--force', '--root', dir_solstice, '--bin', 'solstice', 'solstice-pdf']) + ' && ' +
            shlex.join(['cp', os.path.join(dir_solstice, 'bin', 'solstice'), os.path.join(BIN, 'solstice')])]))
        # H1st0ry PDF: motor propio en Rust sin dependencias; su binario `h1st0ry` ya es el adaptador.
        dir_h1st0ry = os.path.join(LECT, 'h1st0ry')
        trabajos.append(('h1st0ry', ['sh', '-c', shlex.join([
            'env', f'CARGO_HOME={os.path.join(LECT, "rust", "cargo")}',
            f'RUSTC={os.path.join(os.path.dirname(cargo), "rustc")}', cargo, 'install',
            '--git', 'https://github.com/felipe9962/h1st0ry-pdf.git', '--tag', H1ST0RY_TAG,
            '--locked', '--force', '--root', dir_h1st0ry, '--bin', 'h1st0ry', 'h1st0ry']) + ' && ' +
            shlex.join(['cp', os.path.join(dir_h1st0ry, 'bin', 'h1st0ry'), os.path.join(BIN, 'h1st0ry')])]))
        # Colibrí: motor propio en Rust sin dependencias. Se clona con git y no con `cargo install --git` porque su
        # repositorio usa SHA-256, que el git interno de Cargo no lee (hace falta git 2.29 o posterior).
        dir_colibri = os.path.join(LECT, 'colibri')
        fuente_colibri = os.path.join(dir_colibri, 'fuente')
        trabajos.append(('colibri', ['sh', '-c', ' && '.join(shlex.join(c) for c in [
            ['rm', '-rf', fuente_colibri],
            ['git', 'clone', '-q', 'https://github.com/albumon/colibri-pdf.git', fuente_colibri],
            ['git', '-C', fuente_colibri, 'checkout', '-q', COLIBRI_COMMIT],
            ['env', f'CARGO_HOME={os.path.join(LECT, "rust", "cargo")}',
             f'RUSTC={os.path.join(os.path.dirname(cargo), "rustc")}',
             f'CARGO_TARGET_DIR={os.path.join(dir_colibri, "target")}', cargo, 'build', '--release', '--locked',
             '--manifest-path', os.path.join(fuente_colibri, 'engine', 'Cargo.toml'), '--bin', 'colibri-arena'],
            ['cp', os.path.join(dir_colibri, 'target', 'release', 'colibri-arena'), os.path.join(BIN, 'colibri')]])]))
    # Fiuu-Boom: motor propio en RPG IV. No hay RPG para macOS, así que su repositorio trae el compilador (rpgc.py, solo
    # Python): traduce el RPG a C y lo compila el clang de Xcode. Se clona en la etiqueta fijada; su binario ya es el
    # adaptador.
    dir_fiuuboom = os.path.join(LECT, 'fiuuboom')
    trabajos.append(('fiuuboom', ['sh', '-c', ' && '.join(shlex.join(c) for c in [
        ['rm', '-rf', dir_fiuuboom],
        ['git', 'clone', '-q', '--depth', '1', '--branch', FIUUBOOM_TAG, 'https://github.com/javieratomic/fiuu-boom.git',
         dir_fiuuboom],
        ['env', f'PYTHON={sys.executable}', 'sh', os.path.join(dir_fiuuboom, 'compila.sh'), os.path.join(BIN, 'fiuuboom')]])]))
    # Corchete: lector generado como Brainfuck con marcas propias y traducido a C; se clona el commit fijado, se ejecuta construir.sh
    # y se copian el host y el motor con nombres propios.
    dir_corchete = os.path.join(LECT, 'corchete')
    fuente = os.path.join(dir_corchete, 'fuente')
    trabajos.append(('corchete', ['sh', '-c', ' && '.join(shlex.join(c) for c in [
        ['rm', '-rf', fuente],
        ['git', 'clone', '-q', 'https://github.com/Gmarcoel/corchete.git', fuente],
        ['git', '-C', fuente, 'checkout', '-q', CORCHETE_COMMIT],
        ['sh', '-c', f'cd {shlex.quote(fuente)} && sh ./construir.sh'],
        ['cp', os.path.join(fuente, 'lector-fast'), os.path.join(BIN, 'corchete_host')],
        ['cp', os.path.join(fuente, 'lector_fast'), os.path.join(BIN, 'corchete_motor')],
        ['cp', os.path.join(ADAPT, 'corchete', 'corchete'), os.path.join(BIN, 'corchete')],
        ['chmod', '+x', os.path.join(BIN, 'corchete')],
    ])]))
    go = go_bin()
    if go:
        # goPDF: motor en Go puro (sin cgo). Se clona en la etiqueta fijada y su orden cmd/gopdf ya es el
        # adaptador. Módulos y caché de Go dentro de lectores/go.
        dir_gopdf = os.path.join(LECT, 'gopdf')
        fuente = os.path.join(dir_gopdf, 'fuente')
        trabajos.append(('gopdf', ['sh', '-c', ' && '.join(shlex.join(c) for c in [
            ['rm', '-rf', fuente],
            ['git', 'clone', '-q', '--depth', '1', '--branch', GOPDF_TAG, 'https://github.com/antooro/goPDF.git', fuente],
            ['cd', fuente],
            ['env', 'CGO_ENABLED=0', 'GOTOOLCHAIN=local', f'GOMODCACHE={os.path.join(LECT, "go", "mod")}',
             f'GOCACHE={os.path.join(LECT, "go", "cache")}', go, 'build', '-trimpath', '-o', os.path.join(BIN, 'gopdf'), './cmd/gopdf']])]))
    # Legio: motor propio en C con MuPDF de reserva. Se clona en la etiqueta fijada; terceros/mupdf.sh baja MuPDF 1.28.7
    # (SHA-256 fijado), le aplica sus parches y lo compila dentro de esa carpeta.
    dir_legio = os.path.join(LECT, 'legio')
    trabajos.append(('legio', ['sh', '-c', ' && '.join(shlex.join(c) for c in [
        ['rm', '-rf', dir_legio],
        ['git', 'clone', '-q', '--depth', '1', '--branch', LEGIO_TAG, 'https://github.com/CarlosCaoLopez/legio.git', dir_legio],
        ['cd', dir_legio], ['terceros/mupdf.sh', '.trabajo'], ['make'], ['cp', 'legio', os.path.join(BIN, 'legio')]])]))
    # COBOL PDF: motor propio en COBOL. Se clona en la etiqueta fijada; terceros/gnucobol.sh baja GnuCOBOL 3.2 y GMP 6.3.0
    # (SHA-256 fijados) y los compila dentro de esa carpeta. El binario lee de ella sus fuentes y tablas, así que no se mueve.
    dir_cobolpdf = os.path.join(LECT, 'cobolpdf')
    trabajos.append(('cobolpdf', ['sh', '-c', ' && '.join(shlex.join(c) for c in [
        ['rm', '-rf', dir_cobolpdf],
        ['git', 'clone', '-q', '--depth', '1', '--branch', COBOLPDF_TAG, 'https://github.com/ddmr2811/cobol-pdf.git', dir_cobolpdf],
        ['cd', dir_cobolpdf], ['terceros/gnucobol.sh'], ['./compilar.sh'],
        ['cp', 'build/cobolpdf', os.path.join(BIN, 'cobolpdf')]])]))
    for nombre, cmd in trabajos:
        r = subprocess.run(cmd, capture_output=True, text=True)
        print(f'{nombre}: {"ok" if r.returncode == 0 else "ERROR"}')
        if r.returncode != 0:
            print(r.stderr)
    for lector in LECTORES:
        print(f'  {lector:12} {"disponible" if comando(lector, "x", "x", [1]) else "NO disponible"}')


# --------------------------------------------------------------------------------------------- medir

def limpiar(texto):
    """Quita las rutas locales (nombre de usuario incluido) de lo que se guarda en el repo."""
    texto = texto.replace(RAIZ, '.')
    return texto.replace(os.path.expanduser('~'), '~')


def leer_ppm(ruta):
    with open(ruta, 'rb') as f:
        datos = f.read()
    campos, pos = [], 0
    while len(campos) < 4:
        m = re.compile(rb'\s*(#[^\n]*\n\s*)*(\S+)').match(datos, pos)
        campos.append(m.group(2))
        pos = m.end()
    w, h = int(campos[1]), int(campos[2])
    return np.frombuffer(datos, np.uint8, w * h * 3, pos + 1).reshape(h, w, 3)


def maquina():
    def sysctl(k):
        return subprocess.run(['sysctl', '-n', k], capture_output=True, text=True).stdout.strip()
    try:
        return f'{sysctl("machdep.cpu.brand_string")}, {int(sysctl("hw.memsize")) // 2**30} GB'
    except ValueError:
        return '?'


CARGA_ALTA = 0.8  # carga media por núcleo a partir de la cual se avisa: con el Mac ocupado, los tiempos no valen


def contexto(cmd=None):
    """Lo que hay que saber de cada medición para fiarse de ella después: la carga de la máquina justo antes de medir
    (media de un minuto; incluye lo que acabe de calcular la propia arena) y la huella del binario medido."""
    carga = round(os.getloadavg()[0], 1)
    c = {'carga': carga}
    exe = next((a for a in cmd or [] if a.startswith(LECT + os.sep) and os.path.isfile(a)), None)
    if exe:
        clave = (exe, os.path.getmtime(exe))
        if clave not in _HUELLAS:
            with open(exe, 'rb') as f:
                _HUELLAS[clave] = hashlib.file_digest(f, 'sha256').hexdigest()[:12]
        c['binario'] = _HUELLAS[clave]
    return c


_HUELLAS = {}


def huella(ruta):
    with open(ruta, 'rb') as f:
        return hashlib.file_digest(f, 'sha256').hexdigest()[:16]


def carpeta_nueva(lector, semilla, binario):
    """Una carpeta vacía para los dibujos de una medición de un lector, que nadie más usa: ni otro lector, ni otra versión,
    ni otra medición del mismo. Devuelve el nombre que se apunta en el resultado; la ruta la da `ruta_medicion`."""
    suya = os.path.join(MEDICIONES, lector)
    os.makedirs(suya, exist_ok=True)
    ahora = datetime.datetime.now().strftime('%Y%m%d-%H%M%S')
    return os.path.basename(tempfile.mkdtemp(prefix=f'{ahora}-{semilla}-{binario or "sin_huella"}-', dir=suya))


def ruta_medicion(lector, carpeta):
    return os.path.join(MEDICIONES, lector, carpeta)


def carpeta_temporal(lector):
    """Para lo que no se guarda (los demás arneses): una carpeta por ejecución, que se borra sola al salir del `with`."""
    return tempfile.TemporaryDirectory(prefix=f'arena_{lector}_', ignore_cleanup_errors=True)


def guardado(r, fichero, suya):
    """La ruta de `fichero` en la carpeta de la medición `r`, si es el que dejó ella (`suya`, su huella). Si no está o es
    otro, se para: antes de esto, la web enseñaba lo último que hubiera dibujado el lector, fuera de la versión y de la
    semilla que fuera."""
    ruta = os.path.join(ruta_medicion(r['lector'], r['carpeta']), fichero)
    if not os.path.exists(ruta):
        raise SystemExit(f'falta {os.path.relpath(ruta, RAIZ)}, del resultado de {r["lector"]} del {r["fecha"]}: hay que '
                         f'volver a medirlo')
    if huella(ruta) != suya:
        raise SystemExit(f'{os.path.relpath(ruta, RAIZ)} no es el dibujo del resultado de {r["lector"]} del {r["fecha"]}: '
                         f'hay que volver a medirlo')
    return ruta


def dibujo(r, n):
    """La ruta del dibujo de la página n que dejó la medición `r`, o None si no dejó ninguno."""
    if 'carpeta' not in r:
        raise SystemExit(f'el resultado de {r["lector"]} en {r["pdf"]} del {r["fecha"]} no dice en qué carpeta están sus '
                         f'dibujos: hay que volver a medirlo')
    suya = r['dibujos'].get(str(n))
    return guardado(r, f'{r["pdf"]}_p{n}.ppm', suya) if suya else None


def sin_proteger():
    """Las carpetas de trabajo que Spotlight indexaría. macOS solo se salta las que acaban en `.noindex`, así que cada una
    tiene que ser un enlace a otra con ese nombre."""
    if sys.platform != 'darwin':
        return []
    carpetas = [os.path.join(RAIZ, d) for d in ('out', 'lectores', 'lectores-asan')] + [os.path.join(MEDIR, 'node_modules')]
    return [os.path.relpath(c, RAIZ) for c in carpetas if os.path.isdir(c) and not os.path.realpath(c).endswith('.noindex')]


def avisar_carga():
    """Antes de empezar a medir: avisa si la máquina ya está ocupada con otra cosa, o si lo va a estar por Spotlight."""
    for c in sin_proteger():
        print(f'OJO: Spotlight indexa {c}/ y puede cargar la máquina mientras se mide. Para que no la toque: '
              f'mv {c} {c}.noindex && ln -s {os.path.basename(c)}.noindex {c}', file=sys.stderr, flush=True)
    carga = os.getloadavg()[0]
    if carga > CARGA_ALTA * os.cpu_count():
        print(f'OJO: la máquina está cargada (media de {carga:.1f} con {os.cpu_count()} núcleos): los tiempos no van a '
              f'valer. Cerrar lo que esté calculando y volver a empezar.', file=sys.stderr, flush=True)


def huella_grupo(pgid):
    """Memoria (bytes) de un grupo de procesos en macOS, contando la comprimida y la paginada a disco."""
    if sys.platform != 'darwin':
        return 0
    libproc = ctypes.CDLL('/usr/lib/libproc.dylib')
    pids = (ctypes.c_int * 256)()
    n = libproc.proc_listpids(2, pgid, pids, ctypes.sizeof(pids)) // 4  # 2 = PROC_PGRP_ONLY
    total = 0
    for pid in pids[:max(n, 0)]:
        info = (ctypes.c_uint64 * 64)()  # rusage_info_v0: uuid (2 palabras) y contadores; [9] = ri_phys_footprint
        if pid and libproc.proc_pid_rusage(pid, 0, ctypes.byref(info)) == 0:
            total += info[9]
    return total


def semilla_de(pdf):
    """La semilla con la que generar.py escribió el PDF, o None. Desde el 21-12-2026 el PDF no la lleva: lleva un
    identificador de ronda (`%ronda`, un HMAC con una clave que no sale de esta máquina) que se traduce con
    out/rondas.json. Los de antes llevaban `%semilla N`."""
    return semilla_de_ruta(os.path.join(PDFS_DIR, f'singularidad_{pdf}.pdf'))


def semilla_de_ruta(ruta):
    """Como semilla_de, con la ruta del PDF."""
    if not os.path.exists(ruta):
        raise SystemExit(f'falta {os.path.relpath(ruta, RAIZ)}: python3 generar.py todos')
    with open(ruta, 'rb') as f:
        m = re.search(rb'^%(semilla|ronda) (\w+)$', f.read(200), re.M)
    if not m:
        return None
    if m.group(1) == b'semilla':
        return int(m.group(2))
    semilla = _generar().semilla_de_ronda(m.group(2).decode())
    if semilla is None:
        raise SystemExit(f'{os.path.relpath(ruta, RAIZ)}: ronda {m.group(2).decode()} desconocida (no está en '
                         f'out/rondas.json: se generó en otra máquina)')
    return semilla


def juzgar(ruta, pdf, semilla):
    """Lo que se sabe del dibujo sin compararlo con la respuesta: si es de un solo color ('uniforme') o si suspende el
    testigo del monstruo ('testigo': el motivo). Un paso que dice haber terminado y no deja un dibujo legible, o lo
    deja a otro tamaño, tampoco vale; un píxel de más o de menos, sí (hay quien redondea hacia arriba), y se quita o se
    repite el último para que los testigos, alineados con los píxeles de la ronda, lo juzguen igual."""
    try:
        img = leer_ppm(ruta)
    except (OSError, ValueError, AttributeError):
        return {'testigo': 'Dice que termina, pero no deja ningún dibujo'}
    if not img.size:
        return {'testigo': 'Dice que termina, pero no deja ningún dibujo'}
    if (img == img[0, 0]).all():
        return {'uniforme': True}
    h, w = img.shape[:2]
    if abs(max(h, w) - LADO) > 1:
        return {'testigo': f'No dibuja la página al tamaño pedido ({w} × {h} px, con {LADO} de lado mayor)'}
    if pdf not in TESTIGOS:
        return {}
    if abs(min(h, w) - LADO) > 1:  # todos los monstruos con testigo son cuadrados
        return {'testigo': f'No dibuja la página al tamaño pedido ({w} × {h} px, con {LADO} de lado mayor)'}
    if (h, w) != (LADO, LADO):
        img = np.pad(img, ((0, max(0, LADO - h)), (0, max(0, LADO - w)), (0, 0)), mode='edge')[:LADO, :LADO]
    motivo = TESTIGOS[pdf](img, semilla)
    return {'testigo': motivo} if motivo else {}


def sesion(lector, pdf, nombre, paginas, limite, carpeta):
    fichero = os.path.join(PDFS_DIR, f'singularidad_{pdf}.pdf')
    semilla = semilla_de(pdf)
    prefijo = os.path.join(ruta_medicion(lector, carpeta), pdf)
    cmd = comando(lector, fichero, prefijo, paginas)
    if cmd is None:
        return None
    ctx = contexto(cmd)
    log = f'{prefijo}_{nombre}.log'
    with open(log, 'w') as ferr:
        proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=ferr, cwd=MEDIR, start_new_session=True)
        pasos = []

        def leer():
            for linea in proc.stdout:
                try:
                    pasos.append(json.loads(linea))
                except json.JSONDecodeError:
                    pass
        lector_hilo = threading.Thread(target=leer)
        lector_hilo.start()
        cortado = threading.Event()

        def cortar():
            # Primero SIGTERM al adaptador, para que recoja a sus hijos (Xpdf) y su consumo cuente en wait4;
            # si a los 3 s sigue vivo, SIGKILL a todo el grupo.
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
        reloj = threading.Timer(limite, cortar)
        sin_memoria = threading.Event()
        terminado = threading.Event()

        def vigilar():
            while not terminado.wait(0.25):
                if huella_grupo(proc.pid) > MEMORIA_GB * 2**30:
                    sin_memoria.set()
                    try:
                        os.killpg(proc.pid, signal.SIGKILL)
                    except ProcessLookupError:
                        pass
                    return
        threading.Thread(target=vigilar, daemon=True).start()
        t0 = time.perf_counter()
        reloj.start()
        _, estado_proc, uso = os.wait4(proc.pid, 0)
        real = time.perf_counter() - t0
        terminado.set()
        reloj.cancel()
        proc.returncode = os.waitstatus_to_exitcode(estado_proc)
        # Lo que quede del grupo (hijos de Churro, que reparte con fork) no debe seguir calculando, ni dejar
        # abierta la salida: el hilo lector esperaría para siempre.
        try:
            os.killpg(proc.pid, signal.SIGKILL)
        except (ProcessLookupError, PermissionError):
            pass
        lector_hilo.join()

    with open(log, errors='replace') as f:
        stderr = [limpiar(l.rstrip()) for l in f if l.strip()][-5:]
    motor = next((p for p in pasos if p.get('paso') == 'motor'), {})
    pasos = [p for p in pasos if p.get('paso') != 'motor']
    hechas = {p.get('n') for p in pasos if p.get('paso') == 'pagina' and 's' in p}
    for n in paginas:  # una página que no terminó (cortada por el límite) puede dejar el PPM a medio escribir
        if n not in hechas and os.path.exists(f'{prefijo}_p{n}.ppm'):
            os.remove(f'{prefijo}_p{n}.ppm')
    for p in pasos:
        if 'error' in p:
            p['error'] = limpiar(p['error'])
        if p.get('paso') == 'pagina' and 's' in p:
            p.update(juzgar(f'{prefijo}_p{p.get("n")}.ppm', pdf, semilla))
    dibujos = {str(n): huella(f'{prefijo}_p{n}.ppm') for n in paginas if os.path.exists(f'{prefijo}_p{n}.ppm')}
    if semilla_de(pdf) != semilla:
        raise SystemExit(f'{os.path.relpath(fichero, RAIZ)} ha cambiado de semilla mientras se medía a {lector}')
    codigo = proc.returncode
    if sin_memoria.is_set():
        estado = 'memoria'
    elif cortado.is_set():
        estado = 'limite'
    elif codigo != 0 or any('error' in p for p in pasos):
        estado = 'error'
    else:
        estado = 'ok'
    return {
        'fecha': datetime.datetime.now().isoformat(timespec='seconds'),
        'maquina': maquina(), 'semilla': semilla, 'lector': lector, 'pdf': pdf, 'sesion': nombre, 'paginas': paginas,
        'lado': LADO, 'peso_pdf': os.path.getsize(fichero), 'limite': limite, 'estado': estado, 'codigo': codigo,
        'senal': signal.Signals(-codigo).name if codigo < 0 and estado == 'error' else None,
        'real': round(real, 3), 'cpu': round(uso.ru_utime + uso.ru_stime, 3),
        'rss_mb': round(uso.ru_maxrss / 2**20, 1),  # en macOS, ru_maxrss va en bytes
        'motor': {k: v for k, v in motor.items() if k != 'paso'}, 'pasos': pasos, 'stderr': stderr,
        'carpeta': carpeta, 'dibujos': dibujos, **ctx,
    }


def medir(args):
    global LADO
    semillas = {semilla_de(pdf) for pdf in args.pdfs}
    if None in semillas or len(semillas) > 1:
        raise SystemExit('los PDFs tienen que salir todos de la misma semilla: python3 generar.py todos')
    semilla = next(iter(semillas))
    LADO = _generar().lado_ronda(semilla)  # 992 o 1008 (1000 en las rondas de antes)
    avisar_carga()
    for lector in args.lectores:
        cmd = comando(lector, 'x.pdf', 'x', [1])
        if cmd is None:
            print(f'{lector}: no disponible (python3 medir/arena.py compilar)', file=sys.stderr)
            continue
        binario = contexto(cmd).get('binario')
        carpeta = carpeta_nueva(lector, semilla, binario)
        for pdf, nombre, paginas in SESIONES:
            if pdf not in args.pdfs or (args.sesiones and nombre not in args.sesiones):
                continue
            r = sesion(lector, pdf, nombre, paginas, args.limite, carpeta)
            if (r['semilla'], r.get('binario')) != (semilla, binario):
                raise SystemExit(f'{lector}: el programa o los PDFs han cambiado a mitad de la medición; {pdf} no se apunta')
            with open(RESULTADOS, 'a') as f:
                f.write(json.dumps(r, ensure_ascii=False) + '\n')
            pasos = ' '.join(f'{p["paso"]}{p.get("n", "")}=' + (f'{p["s"]:.2f}s' if 's' in p else 'ERROR')
                             + (' UNIFORME' if p.get('uniforme') else '') for p in r['pasos'])
            print(f'{lector:12} {pdf:10} {nombre:10} {r["estado"]:7} {r["real"]:8.2f}s cpu {r["cpu"]:8.2f}s '
                  f'{r["rss_mb"]:9.0f} MB  {pasos}', flush=True)


# --------------------------------------------------------------------------------------------- tabla

INICIO, FIN = '<!-- arena:inicio -->', '<!-- arena:fin -->'
DOCS = os.path.join(RAIZ, 'docs')
REPO = 'https://github.com/devruso-php-caca/pdf-arena'
WEB = 'https://pdf-arena.com/'

# Lo que ataca cada monstruo, para la web (el README tiene su propia tabla).
MONSTRUOS = {
    'fractal': '11 niveles de Form XObjects anidados: 48,8 millones de rosetas, 29.000 millones de curvas Bézier y '
               '12 millones de grupos de transparencia, con modos de fusión, máscaras suaves y un sombreado con '
               'función PostScript que se evalúa por píxel. En una esquina, la hoja del fractal va dibujada una vez en '
               'grande sobre un cuadro blanco: tiene que salir nítida, como la calculada; quien guarda cada forma en una '
               'textura pequeña y la amplía la saca borrosa. La página entera tiene respuesta calculada (cada nivel '
               'compuesto con las fórmulas de fusión del estándar), que cuenta para la Fidelidad.',
    'gigapixel': 'Una imagen RGB de 46.341 × 46.341 px: más de 2^31 píxeles (desborda contadores de 32 bits), '
                 '6 GB sin comprimir. Va con margen y con piezas lisas encima: hay que leer el contenido de la página, '
                 'no basta con estirar la imagen. Dentro de la imagen hay una zona de ajedrez de un píxel, que reducida '
                 'promediando sale lisa; la respuesta calculada (reducción con filtro de caja) cuenta para la Fidelidad. '
                 'Las filas llevan predictor PNG, cada una con uno de sus cinco filtros, como las de cualquier '
                 'exportador.',
    'abismo': 'Una página de 381 km × 381 km (`/UserUnit 75000`, el máximo de la especificación). Plano urbano en '
              'quadtree con detalle a todos los niveles de zoom: 1,4 millones de manzanas en un único path, 1 millón '
              'de edificios y 1,4 millones de rótulos. Una cadena de zoom baja hasta celdas de ~0,1 mm, donde la '
              'precisión float32 deja de servir. Las manzanas grandes llevan los lados como curvas de Bézier rectas '
              '(`v`, `y`) y las tres primeras capas van con guiones. Los rótulos van en Noto Sans, incrustada en el '
              'PDF, y encima hay un cuadro testigo de texto: un glifo grande que solo tiene esa fuente y celdas de '
              'letra de 1,6 px cuyo tono exacto sale del área de sus glifos. '
              'Y el plano entero va girado unos grados: no hay ni una línea horizontal ni vertical a la que agarrarse.',
    'malla': '36 millones de triángulos en dos sombreados de malla de Gouraud plegados sobre sí mismos; uno sirve '
             'además de máscara de luminancia del otro.',
    'infinito': '1.000.000 de páginas en un laberinto: árbol de páginas de 1.000.000 de niveles de profundidad, '
                'diccionarios comprimidos en object streams repartidos al azar, `/MediaBox`, `/Rotate` y '
                '`/Resources` heredados de nodos lejanos, un fractal distinto en cada página, tamaños de 30 × 30 pt '
                'a 381 km y 1.000.000 de marcadores. El rótulo de cada página va en Noto Sans incrustada, y cada '
                'página medida tiene respuesta calculada (con su caja, su giro heredado y su fractal), que cuenta para '
                'la Fidelidad.',
    'babel': 'Patrones de mosaico dentro de patrones de mosaico, 42 niveles: 10^84 celdas, más que átomos hay en el '
             'universo observable. Las últimas son más pequeñas que la longitud de Planck. Cada nivel usa dos '
             'patrones del siguiente, así que dibujar una sola celda de cada uno tampoco te salva: son 2^42 caminos. '
             'El patrón llena un cuadro con un agujero, y encima hay piezas lisas. '
             'Cada celda lleva una torre de cajas, un disco y un triángulo.',
    'oraculo': 'Un conjunto de Mandelbrot que calcula el propio PDF: una función PostScript sin bucles, con 10.000 '
               'iteraciones desenrolladas (más de 410.000 operadores), que se evalúa en cada píxel y otra vez con '
               'cada zoom. '
               'No es el de los libros: en cada ronda la fórmula lleva otro coeficiente y un valor absoluto metido por '
               'medio, así que un atajo hecho para z² + c no sirve de nada.',
    'firmamento': 'El oráculo encuadrado en su cardioide, con una retícula de trampas diminutas que solo se activan '
                  'pasadas 400 iteraciones: la órbita que cae en una sale de color. Dentro del negro aparece un cielo '
                  'de estrellas de uno o dos píxeles. Quien rellene un bloque porque todo su borde llega al tope de '
                  'iteraciones, en vez de calcular cada píxel, se queda sin estrellas. '
                  'La fórmula tampoco es la del Mandelbrot: cambia en cada ronda, como la del oráculo.',
    'enigma': 'Cada píxel cifra sus coordenadas con 100.000 rondas de una red de Feistel, con una clave distinta en '
              'cada ronda: (x, y) → (y, (x + f(y) + k) mod p), con un primo p que cambia con la semilla y una f que, según '
              'la ronda, es y² o un múltiplo de y. Solo enteros por debajo de 2^24, así que la respuesta es '
              'exacta incluso en float32. No hay ciclos que detectar, ni bloques repetidos que enrollar, ni parecido '
              'entre vecinos que interpolar: el dibujo es ruido, y hay que calcularlo entero. Un solo error en una '
              'ronda y el píxel sale de otro color. '
              'La segunda mitad de las rondas cambia de idioma: suma o `xor`, y se queda con doce bits, a ratos con '
              '`mod` y a ratos con `and`.',
    'guiones': '999 líneas discontinuas con guiones de una millonésima de punto: 10^13 guiones. La proporción de '
               'guion y hueco cambia de una línea a otra y forma un dibujo; quien pinte la línea continua lo pierde. '
               'En una esquina, encima de todo, unos guiones grandes, de 1 a 5 px, tienen que salir en su sitio: pintar solo '
               'la proporción de guion no basta.',
    'ovillo': 'Un único path relleno con 1.000.002 aristas que cruzan la página de lado a lado y se cortan entre '
              'sí: 333.334 agujas mucho más finas que un píxel. '
              'En dos esquinas hay dos cuadros testigo de tiras de un píxel: uno de tiras que se tocan, que tiene que salir '
              'macizo, y otro con una columna sí y otra no. Quien estime la cobertura sin mirar dónde caen las agujas no '
              'los saca. En una tercera esquina, un cuadro de agujas como las del ovillo que se solapan un poco: tiene '
              'que salir macizo, y el modelo de cobertura al azar lo deja claro. '
              'Y una de cada ocho agujas está escrita seis veces, como las líneas repetidas de tantos planos: pintar lo '
              'mismo dos veces es pintarlo una, y quien suma áreas se pasa de oscuro.',
    'cebolla': '100.000 recortes seguidos, sin `q` ni `Q` entre ellos: el recorte es la intersección de '
               'todos los anteriores. Después de cada uno se pinta la página entera de otro color, que solo cae en lo '
               'que queda. Quien guarde una máscara por recorte necesita terabytes; quien los vuelva a intersecar todos '
               'para cada relleno, 10^10 pruebas. '
               'La mitad de las vueltas son círculos; la otra mitad, estrellas de ocho puntas que van girando.',
    'helipuerto': 'Nacido de un plano real de un helipuerto exportado con AutoCAD: las zonas rellenas se dibujan como '
                  '22 millones de puntos sueltos, cada uno un trazo de longitud cero (`x y m x y l S`) con remate '
                  'redondo, que según la especificación pinta un disco. Quien no dibuje el trazo de longitud cero deja '
                  'la página en blanco; lo demás es rasterizar millones de puntos diminutos sin morir en el intento. '
                  'Y para que no baste con saberse ese truco, en algunas filas los puntos son segmentos de 0,006 px, y '
                  'en otras, cuadraditos rellenos.',
}

SESION_TEXTO = {
    'portada': ('Página 1', 'Abrir el documento y dibujar la página 1.'),
    'aleatoria': (f'Página {PAGINA_ALEATORIA:,}'.replace(',', '.'),
                  'Abrir el documento y saltar directamente a una página lejana, sacada al azar una vez, sin pasar '
                  'por la primera.'),
    'honda': (f'Página {PAGINA_HONDA:,}'.replace(',', '.'),
              'Abrir el documento y saltar directamente a la página que está en lo más hondo del árbol de páginas.'),
    'zoom': ('Página 2 (× 10^20)', 'La página 2 es la primera ampliada 10^20 veces sobre su centro.'),
}

TEXTO_LECTORES = """\
**Para repetir las mediciones:**

1. `python3 generar.py todos --semilla {semilla}` escribe los PDFs de esta ronda.
2. `python3 medir/arena.py compilar` compila los adaptadores.
3. `python3 medir/arena.py medir` mide (`--help` para elegir lectores y PDFs) y guarda los resultados en `medir/resultados.jsonl`.

`python3 medir/arena.py ronda` hace una ronda completa con una semilla nueva. `python3 medir/arena.py web` regenera los datos de la web (en `docs/`) y `python3 medir/arena.py tabla`, el resumen del README.

**Qué se permite.** Cualquier técnica, mientras el dibujo salga bien: hilos, SIMD, JIT (aunque la App Store no lo deje en iOS: aquí se mide en macOS) y GPU, siempre que el adaptador devuelva los píxeles y el tiempo incluya leerlos de vuelta. Que la GPU no dé el mismo resultado byte a byte en otra máquina no importa: todos se miden en la misma, y la Fidelidad y los testigos ya admiten las diferencias de suavizado. Las rutas rápidas valen si comprueban sus condiciones y, si no se cumplen, vuelven al camino normal.

**La semilla.** Cada ronda tiene una semilla que no se publica hasta después. Cambia el dibujo de cada monstruo (y su respuesta), los colores y los parámetros de las pruebas de conformidad, los tamaños de los casos de estabilidad y el lado al que se dibuja todo: 992 o 1008 px, nunca 1000, tan cerca que el coste no cambia. Nada se puede precalcular ni reconocer por su huella.

**Cómo se mide cada lector.** Cada uno tiene un adaptador en `medir/adaptadores/` que usa su librería directamente. Los lectores se buscan en `lectores/`, fuera de git.

- **[GoodhartPDF](https://github.com/XMihura/GoodhartPDF)**: motor propio en C11 (sin MuPDF ni PDFium), que compilamos desde su código. Su nombre alude a la ley de Goodhart: nace con la intención de aprobar este benchmark. Tiene una ruta rápida por cada monstruo que lee la geometría y los colores del propio PDF, valida su forma y, si no encaja, cae a un intérprete general. Varias de esas rutas copiaban el modelo con que `referencia.py` calcula la respuesta (la cobertura del ovillo, el tono de los guiones, el muestreo de 4×4 de la cebolla, el helipuerto y babel) o reconocían las plantillas de PostScript del oráculo, el firmamento y el Enigma; desde el endurecimiento del 21-12-2026 (dibujo por semilla, semilla oculta, testigos y referencias más finas) ya no encajan, y su intérprete general no dibuja esos monstruos. Aproxima las curvas, los glifos sin incrustar y la cobertura subpíxel. Dibuja con todos los núcleos.
- **PDFium y Xpdf**: binarios oficiales ([PDFium](https://github.com/bblanchon/pdfium-binaries), [Xpdf](https://www.xpdfreader.com/download.html)). Xpdf no tiene librería: cada paso es un proceso nuevo (`pdfinfo` para abrir y `pdftoppm` para cada página), que vuelve a abrir el documento.
- **MuPDF y Ghostscript**: compilados desde su código fuente. Ghostscript dibuja con suavizado (`-dGraphicsAlphaBits=4`), como en los visores. Escribe la imagen en el mismo paso que la dibuja, así que su tiempo incluye esa escritura, unas centésimas de segundo.
- **pdf.js, PDFKit y Poppler**: pdf.js es el paquete oficial de npm en Node, con el lienzo de @napi-rs/canvas (Skia); no se mide en un navegador. PDFKit es el de macOS, el motor de Vista Previa. Poppler se usa con su librería poppler-cpp.
- **SumatraPDF**: solo existe para Windows. Se mide su motor, la copia modificada de MuPDF de su repositorio, compilada en macOS y con los mismos pasos que da la aplicación al abrir (medidas de todas las páginas e índice) y al dibujar (extraer antes el texto y los enlaces). No incluye su ventana, su caché ni las fuentes de Windows.
- **Sioyek**: su versión publicada (2.0.0) usa MuPDF 1.20.0. Se mide con los pasos que da la aplicación al abrir (la página central, el índice) y, a la vez que dibuja, con sus hilos de fondo, que reabren el documento para medir todas las páginas y extraer todo el texto, y calculan el MD5 del fichero.
- **[El Puntillista](medir/adaptadores/puntillista/README.md)**: no es un visor de uso general. Reconoce las construcciones concretas de estos PDFs, tal como los escribía `generar.py` antes de la semilla, y las dibuja con algoritmos propios; el resto se lo deja a MuPDF. Con los PDFs de semilla no reconoce ninguna y todo lo dibuja MuPDF.
- **[LaminaPDF](https://github.com/SecureCMD/laminapdf)**, **[kret-pdf-engine](https://github.com/no0bie/kret-pdf-engine)** y **[BoquitaPDF](https://github.com/AlekJulM/BoquitaPDF)**: motores propios (kret-pdf-engine y BoquitaPDF en C11 desde cero, sin MuPDF ni PDFium) que CMake descarga y compila desde su repositorio, en la versión fijada en su adaptador. Todos dibujan con todos los núcleos.
- **[KriptaPDF](https://github.com/Kripta-Studios/KriptaPDF)** (de Kripta Studios; en X `@JinskuKripta`): motor en C11 (AGPL-3.0), **obra derivada de [kret-pdf-engine](https://github.com/no0bie/kret-pdf-engine), de no0bie**: parte de su v0.1.0, adapta piezas de su etiqueta `arena-5f0974a` y conserva su API y su adaptador. Adapta también, con su licencia MIT, el Deflate continuo de la imagen gigante de [Quijote 2](https://github.com/DVerdeV/quijote) v2.0.0 (de DVerdeV), y reimplementa otras ideas de Quijote 2 y de BoquitaPDF; todo acreditado en su `NOTICE`. Lo propio: lista de dibujo por franjas, lector de fuentes incrustadas (TrueType, CFF, Type 1, Type0/CID, sin FreeType), Type3, CCITT, mallas 4/6/7, máscaras, contenido opcional y capas de rendimiento detrás de macros `KRIPTA_*`. Trae libdeflate 1.24 (MIT). Descifra documentos protegidos, lee JBIG2 y JPEG 2000 con código propio y, en macOS, reparte las cadenas largas de rondas modulares de las funciones tipo 4 entre la CPU y la GPU (Metal), con el mismo dibujo. CMake lo descarga y compila desde su repositorio, en la etiqueta fijada (`The_Fellowship_of_the_Ring`, commit `8a7b71b`). Dibuja con todos los núcleos.
- **[Quijote](https://github.com/DVerdeV/quijote)**: motor propio sobre MuPDF 1.28.7, que CMake descarga y compila desde su repositorio, en la versión fijada en su adaptador. Dibuja con motores propios lo que a un rasterizador corriente le cuesta minutos (geometría más fina que un píxel, patrones anidados, funciones larguísimas, imágenes y mallas enormes) y deja el resto a MuPDF. Reparte el trabajo entre todos los núcleos.
- **[Churro](medir/adaptadores/churro/README.md)**: PHP sin librerías de dibujo (solo el zlib de PHP), con analizador, rasterizador e intérprete propios. Lo pesado lo compila él mismo a ARM64, con un compilador escrito en PHP, y lo ejecuta en un proceso aparte. Se mide con PHP 8.6.0 compilado desde su código fuente, con el JIT activado, y reparte los sombreados caros entre los núcleos con procesos (`pcntl_fork`).
- **[Anacleto](medir/adaptadores/anacleto/README.md)**: motor propio en C11 desde cero, sin MuPDF, sin PDFium y sin dependencias externas: analizador, intérprete, descompresor Inflate paralelo, rasterizador, sombreados, transparencia y pool de hilos propios; se compila con `cc -std=c11 -O3 -pthread` desde su código fuente.
- **[vibe-pdf](medir/adaptadores/vibepdf/README.md)**: MuPDF, pero divide cada página en 62.500 baldosas de 4 × 4 píxeles y abre un proceso nuevo por baldosa, que reabre el documento, dibuja la página entera y conserva su trozo. No se mide: con el límite de 90 segundos no terminaría ninguna página (la más rápida, la de los guiones, le llevaría unos 47 minutos).
- **[PDFinitivo](https://github.com/WinixRunFun/PDFinitivo)**: motor propio en Rust, sin MuPDF ni PDFium, que Cargo descarga y compila desde su repositorio, en la versión fijada en `medir/arena.py`. Dibuja con todos los núcleos.
- **[Darkline](https://github.com/anomalyco/darkline)**: lector en Rust de Anomaly, de código abierto (MIT o Apache-2.0). Se mide su motor, el crate `reader-core` (hayro, de Linebender, con sus parches, dibujando en CPU con vello_cpu), compilado desde su repositorio en el commit fijado en `medir/arena.py` y con el adaptador como ejemplo del crate. Dibuja cada página entera como su orden `darkline render`, con los hilos del rasterizador (8 como mucho) y unos pocos más para descomprimir los flujos grandes. Su motor deja de dibujar una página cuando pasa de su presupuesto de seguridad.
- **[ONLYOFFICE](https://github.com/ONLYOFFICE/core)**: su motor de PDF (`PdfFile`, que lee el PDF con un Xpdf modificado y dibuja con su propio rasterizador, sobre AGG), el de las aplicaciones de escritorio y, compilado a WebAssembly, el del visor de ONLYOFFICE Docs. Se usan las librerías oficiales de ONLYOFFICE Desktop Editors 10.0.0 para Mac, con las cabeceras de su repositorio en la misma compilación. Dibuja cada página entera como su visor (`ConvertToPixels`); las fuentes del sistema se cargan antes de abrir el documento.
- **[Galgo](https://github.com/s-counago/galgo)**: motor propio en Rust, sin MuPDF ni PDFium y sin dependencias, que Cargo descarga y compila desde su repositorio, en la versión fijada en `medir/arena.py`. Descomprime cada flujo Deflate con todos los núcleos a la vez y dibuja por área cubierta, también con todos los núcleos.
- **[Centollo PDF](https://github.com/kudedev/centollo-pdf)** 1.4.1 es un motor en Rust (Apache-2.0) con analizador, intérprete y rasterizador propios. En la arena se mide con el perfil predeterminado de CPU, con hasta 32 hilos. Dibuja por franjas, evalúa con SIMD las funciones de tipo 4 compatibles y reduce las imágenes RGB grandes mientras las descomprime. Usa scan-inflate (Apache-2.0) y zlib-rs (Zlib) para Flate, códecs de Hayro (MIT o Apache-2.0) para CCITT, JBIG2 y JPEG 2000, y Chrom Serif (BSD de tres cláusulas) para sustituir Times-Roman cuando no está incrustada. Cargo compila su adaptador `centollo-arena` desde el commit fijado en `medir/arena.py`.
- **[Tinta](https://github.com/ivanheral/tinta)**: visor minimalista en Rust + egui, un solo ejecutable estático. Desde la v0.3.0 trae un motor propio (el crate `tinta-engine`, un rasterizador de cobertura en Rust puro) además de MuPDF: el motor dibuja primero y ya resuelve sombreados (hasta la malla type-5), imágenes, mezclas, transparencia y XObjects; lo que no sabe pintar (texto, imágenes en línea, filtros exóticos) recae en MuPDF, y en documentos de más de 10.000 páginas va solo el motor, porque el recorrido recursivo de páginas de MuPDF se desborda. Desde la v0.3.1 su motor dibuja en paralelo por bandas de filas. Cargo lo descarga y compila desde su repositorio, en la versión fijada en `medir/arena.py`; su binario trae el modo arena integrado (`tinta --arena`), sin adaptador aparte.
- **[Teseo](https://github.com/aintoniodev/teseo)** (de [@aintonio_dev](https://x.com/aintonio_dev)): motor propio en Rust, código público (licencia MITNC-1.0: los permisos de la MIT para todos menos Anthropic y sus filiales), sin MuPDF ni PDFium y sin dependencias, que Cargo descarga y compila desde su repositorio, en el commit fijado en `medir/arena.py`; su binario `teseo` ya es el adaptador. Dibuja con todos los núcleos y, en macOS, reparte las rondas modulares de las funciones tipo 4 entre la CPU y la GPU (Metal, el del sistema); sin GPU, todo en la CPU, con el mismo dibujo.
- **[goPDF](https://github.com/antooro/goPDF)**: motor propio en Go puro, sin cgo, sin MuPDF ni PDFium, con su propio analizador, Deflate y rasterizador por área cubierta (la única dependencia es `golang.org/x/image`, de los autores de Go, para leer fuentes). Se clona en la etiqueta fijada en `medir/arena.py` y se compila con `go build`; su orden `gopdf` ya es el adaptador. Descomprime los flujos Deflate grandes con todos los núcleos, dibuja por franjas con todos los núcleos y compila a código ARM64 las funciones PostScript (tipo 4) que se evalúan por píxel.
- **[ZigZagPdf](https://github.com/Somaliadreams/ZigZagPdf)** (AGPL-3.0): motor propio en Zig 0.15.2, escrito desde la especificación, sin MuPDF ni PDFium y sin dependencias: analizador, Deflate (en paralelo para flujos enormes), intérprete, rasterizador por área, fuentes, imágenes, sombreados y transparencia. CMake lo descarga de su repositorio en la etiqueta fijada en su [adaptador](medir/adaptadores/zigzagpdf/README.md) y lo compila con Zig 0.15.2 (el del sistema o el binario oficial de ziglang.org, con su SHA-256 fijado). Dibuja con todos los núcleos. Compila las funciones PostScript (tipo 4) a un núcleo vectorial y, con un JIT propio, a código ARM64 (NEON); las cadenas modulares `(x, y) -> (y, (x + a·y² + c·y + k) mod d)` (`a` 0 o 1) las reconoce por su forma algebraica y las evalúa con aritmética entera, comprobada al compilar (si no cuadra, usa el núcleo general).
- **[reader-core](https://github.com/caviri/reader-core)** ([demo web](https://caviri.github.io/reader-core/)): motor en Rust puro (AGPL-3.0, `#![forbid(unsafe_code)]`) sobre Hayro y Vello CPU multihilo, sin MuPDF ni PDFium. Cargo lo descarga y compila desde su repositorio en la etiqueta fijada en `medir/arena.py`; su binario `reader-core` ya es el adaptador. Descomprime flujos e imágenes Flate grandes por franjas y evalúa patrones recursivos y sombreados con todos los núcleos.
- **[Cota PDF](https://github.com/robexe7/cotapdf)** (de [@Robexe_](https://x.com/Robexe_)): lector y editor de PDF con motor propio en Rust (MIT), sin MuPDF ni PDFium (usa crates puros de Rust solo para códecs y cifrado). Cargo compila su ejemplo `cota_arena` desde la etiqueta fijada en `medir/arena.py`. Dibuja con todos los núcleos, descomprime flujos Deflate grandes en paralelo y compila a VM SIMD las funciones PostScript tipo 4.
- **[parrocha](https://github.com/jesus-seijas-sp/parrocha)**: motor propio en C++23 (MIT), sin MuPDF ni PDFium y sin dependencias, que CMake descarga y compila desde su repositorio, en la versión fijada en su adaptador; se compila con las opciones de cada arquitectura (AVX2 en x86-64, `-mcpu=apple-m1` en Apple Silicon). Descomprime, analiza y dibuja con todos los núcleos, con el mismo dibujo sea cual sea su número, y compila las funciones PostScript (tipo 4) a un programa de registros con aritmética entera vectorial donde el análisis de rangos lo permite. Las fuentes sin incrustar las dibuja con la del sistema que se llame igual o, si no hay, con las URW base-35.
- **[Legio](https://github.com/CarlosCaoLopez/legio)** (AGPL-3.0): motor en C con MuPDF 1.28.7 de reserva; de MuPDF usa también la lectura del fichero, los objetos y las fuentes. Se clona en la etiqueta fijada en `medir/arena.py`, su `terceros/mupdf.sh` baja MuPDF y comprueba su SHA-256, y se compila con `make`; su binario `legio` ya es el adaptador. Antes del reloj solo crea los hilos y los contextos. Descomprime e interpreta en paralelo, leyendo el contenido según se descomprime, y dibuja por bandas. Sus rutas rápidas (rachas de puntos, rondas módulo p, recortes encadenados, árboles de páginas en cadena, rellenos con muchísimas aristas, mallas en retícula, mosaicos, guiones, rellenos, trazos y letras mucho más finos que un píxel) comprueban una propiedad de los datos y, si no se cumple, siguen el camino normal. Parte de esas condiciones están demostradas en Lean 4; el resto del C está probado, no demostrado.
- **[Solstice](https://github.com/cavearr/solstice-pdf)** (de [@cavearr](https://x.com/cavearr)): motor propio en Rust (MIT o Apache-2.0), sin MuPDF ni PDFium y sin dependencias externas, que Cargo descarga y compila desde su repositorio en la etiqueta fijada en `medir/arena.py`; su binario `solstice` ya es el adaptador. Analizador, descompresor Deflate paralelo, motor de fuentes y rasterizador analítico propios; dibuja con todos los núcleos y, en macOS, acelera las funciones PostScript tipo 4 en GPU (Metal del sistema) con respaldo equivalente en CPU.
- **[Colibrí](https://github.com/albumon/colibri-pdf)**: motor propio en Rust (MIT), sin MuPDF ni PDFium y sin dependencias, que `medir/arena.py` clona en el commit fijado y compila con Cargo; su binario `colibri-arena` ya es el adaptador. Compila las funciones de tipo 4 a código de registros que evalúa 64 puntos a la vez, reparte los sombreados y las páginas pesadas entre todos los núcleos y abandona con un error si una página pasa de 42 s o de 16 GB. Lleva dentro las tipografías de sustitución de Foxit que distribuye PDFium (BSD) y la aproximación de CMYK a RGB de pdf.js (Apache-2.0).
- **[Thorpedf](https://github.com/devruso-php-caca/pdf-arena/tree/main/medir/adaptadores/thorpedf)** (de [imadp7](https://github.com/imadp7)): motor propio en C11 (MIT), sin MuPDF ni PDFium; solo usa zlib. Su código está en `medir/adaptadores/thorpedf/`. Lleva un dibujante para cada tipo de contenido y elige uno por el tamaño y por los operadores que ve al principio de la página.
- **[Corchete](https://github.com/Gmarcoel/corchete)**: lector en Brainfuck, sin MuPDF ni PDFium: un generador en Python escribe el programa (2,5 GB), que lee el PDF, resuelve colores, fuentes y sombreados y dibuja la página, y un traductor propio lo pasa a C para ejecutarlo. Solo usa las ocho órdenes, pero no es Brainfuck puro: las multiplicaciones, las divisiones y parte de los accesos a memoria van como marcas (secuencias que en un intérprete corriente no calculan nada) que su traductor cambia por operaciones de C. El repositorio incluye el generador en Python, el Brainfuck sin comprimir en 48 trozos verificables con SHA-256 y el host. El host no analiza ni reescribe el PDF: lo pasa al motor, por la vía clásica si cabe o por rangos sobre el fichero original si es mayor. `construir.sh` monta y verifica los trozos, traduce el programa y compila el motor y el host. Se clona en el commit fijado en `medir/arena.py`.
- **[Fiuu-Boom](https://github.com/javieratomic/fiuu-boom)** (de [javieratomic](https://github.com/javieratomic)): motor propio en RPG IV (MIT), el lenguaje de los AS/400, sin MuPDF ni PDFium y sin dependencias. Como no hay compilador de RPG para macOS, el repositorio trae el suyo: `rpgc.py` traduce a C un subconjunto de RPG IV en formato libre, y lo compila clang. Se clona en la etiqueta fijada en `medir/arena.py` y su binario ya es el adaptador. Descomprime, interpreta y dibuja con todos los núcleos, sin GPU ni JIT. Las rutas rápidas (contenidos enormes, recortes encadenados, puntos en masa, mosaicos anidados, grupos repetidos, funciones PostScript con pasos repetidos y rondas modulares) comprueban sus condiciones con lo que hay en el PDF y, si no se cumplen, siguen el camino general. Abandona con un error si una página pasa de 35 s de reloj y 15 de CPU. Lleva dentro los CMaps y la lista de glifos de Adobe (BSD-3-Clause) y las codificaciones de Symbol y ZapfDingbats de pdf.js (Apache-2.0).
- **[H1st0ry PDF](https://github.com/felipe9962/h1st0ry-pdf)** (MIT o Apache-2.0): motor propio en Rust, escrito desde la especificación, sin MuPDF ni PDFium y sin dependencias (solo la biblioteca estándar): analizador, Deflate, intérprete, fuentes (Type 1, CFF, TrueType, Type 3), imágenes (JPEG, JPEG 2000, JBIG2, CCITT), color, sombreados, transparencia y rasterizador por área cubierta. Cargo lo descarga de su repositorio en la etiqueta fijada en `medir/arena.py` y lo compila; su binario `h1st0ry` ya es el adaptador. Dibuja con todos los núcleos: descomprime y lee a trozos los flujos Deflate enormes mientras dibuja, y reparte la página en bandas. Lo que queda muy por debajo del píxel (trazos, glifos, mosaicos) lo integra como tinta. Compila las funciones PostScript (tipo 4) a un núcleo vectorial (NEON en ARM64, AVX2 en x86-64). Mide mientras dibuja cuántos bordes distintos caen en los mismos píxeles y, si son muchos y la página es rápida, la repite a 4 × 4 y la reduce (como mucho 20 s entre los dos pases; si no llega, se queda con el primero). Las 14 fuentes estándar sin incrustar las dibuja con TeX Gyre, que lleva dentro.
- **[COBOL PDF](https://github.com/ddmr2811/cobol-pdf)** (de ddmr2811): motor propio en COBOL (AGPL-3.0), sin MuPDF ni PDFium ni bibliotecas de compresión, imagen, fuentes o cifrado. Se clona en la etiqueta fijada en `medir/arena.py`; su `terceros/gnucobol.sh` baja GnuCOBOL 3.2 y GMP 6.3.0, comprueba su SHA-256 y los compila en su carpeta. Su binario `cobolpdf` ya es el adaptador. Reparte las páginas pesadas entre los núcleos con procesos. Los mosaicos repetidos a menos de unos pocos píxeles los pinta con su color medio, y los grupos pequeños que se repiten muchas veces los dibuja una vez y los pega reducidos. Incluye fuentes libres (Liberation, DejaVu y Droid Sans Fallback) y los CMap de Adobe.
- **ASSCII** (de [@LarryWalters_](https://x.com/LarryWalters_)): lector de broma en C, sobre MuPDF 1.28.7, en `medir/adaptadores/asscii/`. MuPDF interpreta la página y un dispositivo propio la convierte en 80 × 40 caracteres ASCII con dos colores ANSI 256 cada uno; nunca la rasteriza. Para la arena, cada carácter se dibuja con su glifo de 8 × 8 y se amplía a 1000 px, así que todas sus pruebas salen N/A: es arte ASCII, no una imagen de la página.
"""

TEXTO_DIBUJOS = (
    'Terminar sin error no es dibujar bien. Lo que devolvió cada lector, prueba a prueba y junto a la respuesta correcta '
    f'calculada sin ningún lector (`medir/referencia.py`), está en [Lo que dibuja cada uno]({WEB}#dibujos).\n'
)


def al_limite(r, limite=LIMITE):
    """El resultado `r`, medido quizá con un límite mayor, juzgado con `limite`: lo que no había terminado a los
    `limite` segundos se habría cortado (los pasos que acaban después se quitan y la sesión queda en 'limite')."""
    if r.get('limite', 0) <= limite:
        return r
    r = dict(r, limite=limite)
    if r['real'] <= limite:
        return r
    t, pasos = 0.0, []
    for p in r['pasos']:
        t += p.get('s', 0)
        if t > limite:
            break
        pasos.append(p)
    r.update(estado='limite', pasos=pasos, real=float(limite), recortado=True)
    return r


def ultimos():
    """El último resultado de cada prueba, solo con la última semilla de cada lector, juzgado con el límite de hoy."""
    if not os.path.exists(RESULTADOS):
        return {}
    filas = [r for r in map(json.loads, open(RESULTADOS)) if r.get('semilla') is not None]
    semilla = {r['lector']: r['semilla'] for r in filas}
    return {(r['lector'], r['pdf'], r['sesion']): al_limite(r) for r in filas if r['semilla'] == semilla[r['lector']]}


def fmt_s(s):
    if s < 0.001:
        return '< 1 ms'
    if s < 1:
        return f'{s * 1000:.0f} ms'
    if s < 59.95:
        return f'{s:.1f} s'.replace('.', ',')
    m, s = divmod(round(s), 60)
    return f'{m} min {s} s'


def fmt_lim(r):
    lim = r['limite']
    return f'> {lim / 60:g} min' if lim % 60 == 0 else f'> {lim:g} s'


def fin_anormal(r):
    if r['estado'] == 'memoria':
        return f'Pasa de {MEMORIA_GB} GB de memoria y se corta'
    if r['senal']:
        return f'El proceso muere con {r["senal"]}'
    ultimo = r['stderr'][-1] if r['stderr'] else ''
    return ultimo or f'Termina con código {r["codigo"]}'


def unir(veredicto, motivo):
    """Veredicto anotado a mano + mensaje del lector, como una sola explicación."""
    if not veredicto:
        return motivo
    return f'{veredicto}. {motivo[:1].upper()}{motivo[1:]}'


def valor_paso(r, veredictos, paso, n=None):
    """(clase, segundos, motivo) de un paso de la sesión r.

    clase: 'ok'; 'na' si falla o dibuja mal (motivo dice por qué; segundos, si llegó a terminar); 'limite' si no
    le dio tiempo; None si no se ha medido.
    """
    if r is None:
        return None, None, None
    v = veredictos.get(f'{r["lector"]}:{r["pdf"]}:{n}') if paso == 'pagina' else None
    ev = next((p for p in r['pasos'] if p['paso'] == paso and (n is None or p.get('n') == n)), None)
    if ev is None:
        if r['estado'] == 'limite':
            return 'limite', None, None
        previo = next((p for p in r['pasos'] if 'error' in p), None)
        return 'na', None, unir(v, previo['error'] if previo else fin_anormal(r))
    if 'error' in ev:
        return 'na', None, unir(v, ev['error'])
    if v:
        return 'na', ev['s'], v
    if ev.get('uniforme'):
        aviso = next((l for l in reversed(r['stderr']) if l), '')
        return 'na', ev['s'], 'Página en blanco' + (f'. Avisa: {aviso}' if aviso else '')
    if ev.get('testigo'):
        return 'na', ev['s'], ev['testigo']
    return 'ok', ev['s'], None


# --------------------------------------------------------------------------------------------- testigos
#
# Zonas de la página cuyo dibujo correcto se sabe sin calcularlo entero, en los monstruos sin respuesta calculada.
# Atrapan a quien dibuja deprisa algo que no es la página (lo que hacía reader-core, PR n.º 31) y son
# indiferentes a las políticas legítimas de dibujo (filtro de reducción, suavizado, engordar lo fino). Valen para
# los PDFs que escribe el generador desde el endurecimiento del 20-12-2026 (el del abismo, desde que el 21-12-2026
# el nivel 0 va encima de todo). Devuelven None o el motivo del N/A.

def _generar():
    """generar.py, para leer sus constantes (está en la raíz del repositorio)."""
    if RAIZ not in sys.path:
        sys.path.insert(0, RAIZ)
    import generar
    return generar


def _rgb(txt):
    return np.array([float(v) * 255 for v in txt.split()])


def _zona_lisa(a, dentro, fuera, e):
    """¿Sale de un solo color la zona de la imagen `a` dentro del rectángulo `dentro` y fuera de los de `fuera`?
    Rectángulos en píxeles (x0, y0, x1, y1); se dejan `e` píxeles de margen en todos los bordes. Es la regla de las
    páginas de un solo color (`uniforme`), que con las piezas lisas de encima ya no salta sola."""
    N = a.shape[0]
    m = np.zeros(a.shape[:2], bool)
    x0, y0, x1, y1 = dentro
    m[max(0, round(y0) + e):round(y1) - e, max(0, round(x0) + e):round(x1) - e] = True
    for x0, y0, x1, y1 in fuera:
        m[max(0, round(y0) - e):round(y1) + e, max(0, round(x0) - e):round(x1) + e] = False
    return bool(m.any()) and float(a[m].std(axis=0).max()) < TESTIGO_LISO


def _en_blanco_fuera(a, cajas, e):
    """¿Es papel en blanco toda la página `a` fuera de los rectángulos `cajas` (en píxeles, con `e` de margen)? Es la
    regla de las páginas en blanco (`uniforme`), que con un cuadro testigo bien dibujado en una esquina ya no salta
    sola (le pasó a pdf.js en los guiones de la semilla 636937252)."""
    N = a.shape[0]
    m = np.ones(a.shape[:2], bool)
    for x0, y0, x1, y1 in cajas:
        m[max(0, round(y0) - e):round(y1) + e, max(0, round(x0) - e):round(x1) + e] = False
    return bool(m.any()) and _zona_lisa(a, (0, 0, N, N), cajas, e) and float(a[m].mean()) > 250


def testigo_babel(img, semilla=None):
    """El patrón (el cuadro menos el agujero, sin las piezas lisas) no sale de un solo color: lo pierde quien no
    dibuja el patrón y solo pinta las piezas."""
    g = _generar()
    N = img.shape[0]
    a = img.astype(float)
    M = g.babel_medio(N)  # media página: 300 pt a 1000 px, 0,3·N pt a otro lado
    px = lambda x, y, w, h: ((x + M) / (2 * M) * N, (M - y - h) / (2 * M) * N, (x + w + M) / (2 * M) * N,
                             (M - y) / (2 * M) * N)
    cuadro, agujero, piezas = g.BABEL_CUADRO, g.BABEL_AGUJERO, g.BABEL_PIEZAS
    fuera = [px(*agujero)] + [px(x, y, w, h) for x, y, w, h, _ in piezas]
    e = max(2, round(N * 0.008))
    if _zona_lisa(a, px(*cuadro), fuera, e):
        return 'El patrón no sale: la zona que llena es de un solo color y solo se ven las piezas lisas de encima'
    # El agujero (sin la pieza que lleva dentro) se queda del color del papel: la regla par-impar lo deja fuera.
    x0, y0, x1, y1 = [round(v) for v in px(*agujero)]
    m = np.zeros(a.shape[:2], bool)
    m[y0 + e:y1 - e, x0 + e:x1 - e] = True
    for x, y, w, h, _ in piezas:
        q0, r0, q1, r1 = [round(v) for v in px(x, y, w, h)]
        m[max(0, r0 - e):r1 + e, max(0, q0 - e):q1 + e] = False
    if m.any() and float(np.abs(a[m] - 255).mean()) > 16:
        return 'El agujero del cuadro sale relleno: no aplica la regla par-impar con que se pinta el patrón'
    return None


def testigo_gigapixel(img, semilla=None):
    """El margen de la imagen sale del color del fondo y las piezas lisas de encima, del suyo, y la imagen no sale
    de un solo color."""
    g = _generar()
    prm = g.gigapixel_params(semilla)
    N = img.shape[0]
    a = img.astype(float)
    k = int(N * prm['margen'])
    e = max(2, round(N * 0.008))  # lejos de los bordes, para cualquier suavizado
    piezas = [(x * N, (1 - y - h) * N, (x + w) * N, (1 - y) * N) for x, y, w, h, _ in prm['piezas']]
    if _zona_lisa(a, (k, k, N - k, N - k), piezas, e):
        return 'La imagen no sale: la zona que ocupa es de un solo color y solo se ven el fondo y las piezas lisas'
    fondo = _rgb(prm['fondo'])
    zonas = [a[e:N - e, e:k - e], a[e:N - e, N - k + e:N - e], a[e:k - e, e:N - e], a[N - k + e:N - e, e:N - e]]
    colores = [fondo] * 4
    for x, y, w, h, col in prm['piezas']:
        zonas.append(a[round((1 - y - h) * N) + e:round((1 - y) * N) - e, round(x * N) + e:round((x + w) * N) - e])
        colores.append(_rgb(col))
    peor = max(float(np.abs(z - c).mean()) for z, c in zip(zonas, colores))
    if peor > TESTIGO_UMBRAL:
        return (f'El margen y las piezas lisas que van sobre la imagen no salen de su color: no dibuja la página tal '
                f'como es (diferencia media {peor:.0f} en la peor zona)')
    return None


def testigo_abismo(img, semilla=None):
    """La manzana del nivel 0 (un trazo de unos 4 px a 1000 px) sale con sus guiones, oscuros, y sus huecos, claros,
    donde tocan: lo pierde quien no hace caso de `d` o deforma los lados (`v`, `y`). En cada lado se mira la fila
    del trazo donde mejor se ven, porque hay quien pinta encima la rejilla de niveles más hondos engordada a 1 px."""
    g = _generar()
    N = img.shape[0]
    lum = img.astype(float) @ np.array([0.299, 0.587, 0.114])
    esc = N / ABISMO_LADO_PT
    m = ABISMO_LADO_PT * 0.03
    lado = round(ABISMO_LADO_PT - 2 * m, 4)
    prm = g.abismo_params(semilla)
    k, f = prm['guiones'][0]
    tramos = []
    if prm.get('giro'):
        # Con el plano girado, se lee la imagen a lo largo de cada lado, ya girado, en líneas paralelas a media distancia
        # de un píxel, en vez de por filas o columnas.
        a, b, c, d, e, h = g.abismo_matriz(prm)
        px = np.hypot(a, b) * esc             # píxeles por punto del plano
        per = lado / k
        u = np.arange(0, lado, 0.25 / px)     # a lo largo del lado, cuatro muestras por píxel
        fase = np.abs((u / per + 0.5) % 1 - 0.5)
        cual = np.floor(u / per + 0.5).astype(int)
        guion, hueco = fase < f * 0.3, fase > 0.5 - (1 - f) * 0.3
        for borde in (m, m + lado):
            for eje in (0, 1):
                mejor = None
                for r in np.arange(-1.5, 1.6, 0.5) / px:
                    x, y = (m + u, borde + r) if eje == 0 else (borde + r, m + u)
                    col = np.clip(((a * x + c * y + e) * esc).astype(int), 0, N - 1)
                    fil = np.clip((N - (b * x + d * y + h) * esc).astype(int), 0, N - 1)
                    v = lum[fil, col]
                    antes = u / per < cual    # la mitad del hueco que queda antes del guion j, o la de después
                    cs = np.array([min(v[hueco & (cual == j) & antes].mean(), v[hueco & (cual == j) & ~antes].mean())
                                   - v[guion & (cual == j)].mean() for j in range(1, k)])
                    if mejor is None or np.median(cs) > np.median(mejor):
                        mejor = cs
                tramos.extend(mejor)
    else:
        p0, per = m * esc, lado / k * esc
        wd, wh = per * f * 0.3, per * (1 - f) * 0.3
        for borde in (p0, p0 + lado * esc):
            for eje in (0, 1):
                mejor = None
                for r in range(int(np.floor(borde)) - 2, int(np.floor(borde)) + 2):
                    perfil = lum[r] if eje == 0 else lum[:, r]
                    media = lambda c, w: perfil[int(np.ceil(c - w)):int(np.floor(c + w)) + 1].mean()
                    cs = np.array([min(media(p0 + (j - 0.5) * per, wh), media(p0 + (j + 0.5) * per, wh))
                                   - media(p0 + j * per, wd) for j in range(1, k)])
                    if mejor is None or np.median(cs) > np.median(mejor):
                        mejor = cs
                tramos.extend(mejor)
    bien = int((np.array(tramos) > 25).sum())
    if bien < 0.8 * len(tramos):
        return (f'La manzana más grande no sale con sus guiones en su sitio (bien en {bien} de {len(tramos)} tramos): '
                f'no hace caso del patrón de guiones o deforma los lados')
    return testigo_abismo_texto(img, semilla) if semilla is not None else None


_TESTIGO_ABISMO_TEXTO = {}
TESTIGO_TEXTO_DENSIDAD = (0.5, 2.0)  # densidad de tinta de cada celda de letra diminuta, entre la exacta
TESTIGO_TEXTO_CONTRASTE = 1.6        # la celda densa más clara, al menos así de oscura frente a la clara más oscura


def _area_cuerdas(f, gid):
    """Área del glifo con cada cuadrática cambiada por su cuerda (aplanado de un solo tramo)."""
    s = 0.0
    for c in f.contornos(gid, 1):
        x, y = c[:, 0], c[:, 1]
        s += float(np.dot(x, np.roll(y, -1)) - np.dot(y, np.roll(x, -1))) / 2
    return abs(s)


def testigo_abismo_texto(img, semilla):
    """El cuadro testigo de texto del abismo (generar.abismo_texto_params, desde el 21-12-2026), con la fuente
    incrustada (Noto Sans). El glifo grande, que Helvetica no tiene, escrito con Identity-H (el código es el número
    de glifo), sale como el de la fuente (referencia.ref_abismo_texto_grande; diferencia media ≤ 16, con hasta 2 px
    de desplazamiento, porque hay quien redondea el origen de cada glifo al píxel). Cada celda de letra diminuta (1,6
    px de cuerpo) sale con su densidad de tinta exacta (área del glifo entre avance y paso de línea) dentro de
    TESTIGO_TEXTO_DENSIDAD, y las densas, más oscuras que las claras (TESTIGO_TEXTO_CONTRASTE; el exacto, 3,3 o
    más). Lo pierde quien no usa la fuente del PDF, quien se salta el texto pequeño y quien lo cambia por manchas o
    cajas grises (los glifos claros llenan su caja, los densos solo la mitad). Los honrados, de 0,75 a 1,4 en cada
    celda (PDFKit y PDFium, por encima, engordan lo fino; pdf.js, por debajo) y de 0,2 a 10 en el glifo grande."""
    g = _generar()
    t = g.abismo_params(semilla)['texto']
    N = img.shape[0]
    if (semilla, N) not in _TESTIGO_ABISMO_TEXTO:
        if os.path.dirname(os.path.abspath(__file__)) not in sys.path:
            sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import referencia
        _TESTIGO_ABISMO_TEXTO[(semilla, N)] = referencia.ref_abismo_texto_grande(semilla, N)
    (x0, y0, x1, y1), r = _TESTIGO_ABISMO_TEXTO[(semilla, N)]
    r = r * 255
    a = img.astype(float)
    h, w = y1 - y0, x1 - x0
    dif = min(float(np.abs(a[y0 + dy:y0 + dy + h, x0 + dx:x0 + dx + w] - r).mean())
              for dy in range(-2, 3) for dx in range(-2, 3))
    if dif > TESTIGO_UMBRAL:
        return (f'El glifo grande del cuadro testigo de texto no sale como el de la fuente incrustada (se aleja '
                f'{dif:.1f} de media): no usa la fuente del PDF')
    f = g.noto()
    k = N / g.W_ABISMO
    e = max(2, round(N * 0.004))
    densas, claras = [], []
    for cx, cy, cs, cel in g.abismo_texto_celdas(t):
        if cel is None:
            continue
        z = a[round(N - (cy + cs) * k) + e:round(N - cy * k) - e, round(cx * k) + e:round((cx + cs) * k) - e]
        c = np.array(cel['color'], float)
        dm = float(((255 - z.reshape(-1, 3).mean(0)) / (255 - c)).mean())
        gid, adv, caja, de = g.abismo_texto_glifo(f, cel['glifo'])
        # A 1,6 px de cuerpo, cambiar cada cuadrática por su cuerda es legítimo (el error queda muy por debajo de la
        # tolerancia de aplanado), y en los glifos de arcos finos («⁐», dos medias lunas) se lleva media tinta: el
        # mínimo se mide frente a la menor de las dos densidades.
        q = dm / min(de, _area_cuerdas(f, gid) / (adv * (caja[3] - caja[1]) * g.ABISMO_TEXTO_PASO))
        if q < TESTIGO_TEXTO_DENSIDAD[0]:
            return (f'La letra diminuta del cuadro testigo de texto sale demasiado clara o no sale (densidad de tinta '
                    f'{q:.2f} de la correcta): no dibuja el texto pequeño')
        q = dm / de
        if q > TESTIGO_TEXTO_DENSIDAD[1]:
            return (f'La letra diminuta del cuadro testigo de texto sale demasiado oscura (densidad de tinta {q:.2f} '
                    f'de la correcta): pinta manchas o cajas en vez de los glifos')
        (densas if cel['denso'] else claras).append((dm, de))
    con = min(d for d, _ in densas) / max(d for d, _ in claras)
    if con < TESTIGO_TEXTO_CONTRASTE:
        exacto = min(d for _, d in densas) / max(d for _, d in claras)
        return (f'La letra diminuta densa y la clara del cuadro testigo de texto salen casi del mismo tono (contraste '
                f'{con:.2f}; el correcto, {exacto:.1f}): cambia el texto pequeño por manchas grises')
    return None


def testigo_ovillo(img, semilla=None):
    """Los dos cuadros testigo del ovillo (generar.ovillo_params), de tiras de un píxel alineadas con los píxeles: el
    macizo, tiras que se tocan, sale macizo con cualquier rasterizador, y el rayado, una columna sí y otra no, con la
    mitad de cobertura o más (pintar todo píxel tocado es legítimo). Lo pierde quien estima la cobertura sin mirar
    dónde caen las agujas (el modelo 1 - exp(-área): 0,63 y 0,32) o quien solo dibuja lo que parece
    una aguja del ovillo. Si el PDF lo lleva (generar.ovillo_con_agujas), un tercer cuadro de agujas finísimas, como
    las del ovillo, que se solapan un poco: el número de vueltas no baja de 1 y sale macizo con cualquier rasterizador;
    lo pierde quien aplica ese modelo a todo lo que parece una aguja (0,71) o rellena mal las agujas."""
    if semilla is None:
        return None
    g = _generar()
    prm = g.ovillo_params(semilla)
    N = img.shape[0]
    if N != g.lado_ronda(semilla):  # las tiras están alineadas con los píxeles del lado de la ronda
        return None
    c = _rgb(prm['color'])
    px = g.W_ABISMO / N
    e = max(2, round(N * 0.004))
    esquinas = list(prm['testigos']) + ([] if prm['agujas'] is None else [prm['agujas']])
    cajas = []
    for esquina in esquinas:
        x0, y0, t = g.ovillo_testigo_caja(esquina, N)
        cajas.append((x0 / px, N - (y0 + t) / px, (x0 + t) / px, N - y0 / px))
    if _en_blanco_fuera(img, cajas, e):
        return 'Página en blanco'
    cob = []
    for esquina in esquinas:
        x0, y0, t = g.ovillo_testigo_caja(esquina, N)
        z = img[N - round((y0 + t) / px) + e:N - round(y0 / px) - e,
                round(x0 / px) + e:round((x0 + t) / px) - e].astype(float).reshape(-1, 3).mean(0)
        cob.append(float(((255 - z) / np.maximum(255 - c, 1)).mean()))
    if cob[0] < 0.9:
        return (f'Un cuadro relleno por entero con tiras de un píxel que se tocan no sale macizo (cobertura '
                f'{cob[0]:.2f}): no rellena el path como un todo')
    if cob[1] < g.OVILLO_TESTIGO_RAYADO - 0.08:
        return (f'Un cuadro de tiras de un píxel, una columna sí y otra no, sale más claro (cobertura '
                f'{cob[1]:.2f}): estima la cobertura sin mirar dónde caen las agujas')
    if len(cob) > 2 and cob[2] < 0.9:
        return (f'Un cuadro de agujas finísimas que se solapan un poco no sale macizo (cobertura {cob[2]:.2f}): '
                f'no rellena el path como un todo')
    return None


def testigo_guiones(img, semilla=None):
    """Las bandas del testigo de los guiones (generar.guiones_params): guiones de 1 a 5 px, alineados con los
    píxeles; cada columna sale de tinta o de papel donde toca. Lo pierde quien pinta los guiones con un alfa igual
    a su proporción sin mirar dónde caen, o no hace caso de la fase o del sentido del trazo."""
    if semilla is None:
        return None
    g = _generar()
    prm = g.guiones_params(semilla)
    N = img.shape[0]
    if N != g.lado_ronda(semilla):  # los guiones están alineados con los píxeles del lado de la ronda
        return None
    px = g.W_ABISMO / N
    x0, y0, t = g.guiones_testigo_caja(prm['testigo']['esquina'], N)
    if _en_blanco_fuera(img, [(x0 / px, N - (y0 + t) / px, (x0 + t) / px, N - y0 / px)], max(2, round(N * 0.004))):
        return 'Página en blanco'
    col = _rgb(prm['testigo']['color'])
    peor = 1.0
    for f0, f1, c0, c1, gu, fa in g.guiones_bandas(prm, N):
        filas = img[N - f1 + 3:N - f0 - 3, c0:c1].astype(float).mean(0)
        dt, dp = np.abs(filas - col).mean(1), np.abs(filas - 255).mean(1)
        esp = np.array([g.guiones_tinta_en(gu, fa, c + 0.5) for c in range(c1 - c0)])
        peor = min(peor, float(np.where(esp, dt < dp, dp < dt).mean()))
    if peor < 0.9:
        return (f'Los guiones grandes de la esquina no salen en su sitio (bien en el {100 * peor:.0f} % de las '
                f'columnas de la peor banda): no dibuja el patrón de guiones, solo su proporción')
    return None


_TESTIGO_FRACTAL = {}


def testigo_fractal(img, semilla=None):
    """El cuadro testigo del fractal (generar.fractal_params): la hoja del fractal, la forma que se dibuja 48,8
    millones de veces a menos de un píxel, dibujada una vez en grande y girada. Su dibujo correcto se calcula
    (referencia.ref_fractal_testigo). Dentro de la roseta (lejos de su borde, que cada uno suaviza a su manera) tiene
    que salir parecida a la respuesta (diferencia media ≤ 16) y igual de nítida (gradiente medio ≥ 0,9 del de la
    respuesta). Lo pierde quien guarda cada forma en una textura pequeña y la reescala: una de 32 px da 0,20 de
    nitidez; una de 150 px, 0,82. Los honrados, de 0,98 a 1,12 (los que engordan el contorno, por encima)."""
    if semilla is None:
        return None
    N = img.shape[0]
    if (semilla, N) not in _TESTIGO_FRACTAL:
        if os.path.dirname(os.path.abspath(__file__)) not in sys.path:
            sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import referencia
        zona, ref = referencia.ref_fractal_testigo(semilla, n=N)
        r = ref * 255
        m = np.abs(r - 255).max(2) >= 1
        for _ in range(max(2, round(N * 0.003))):
            m = m & np.roll(m, 1, 0) & np.roll(m, -1, 0) & np.roll(m, 1, 1) & np.roll(m, -1, 1)
        _TESTIGO_FRACTAL[(semilla, N)] = zona, r, m
    (x0, y0, x1, y1), r, m = _TESTIGO_FRACTAL[(semilla, N)]
    z = img[y0:y1, x0:x1].astype(float)
    if z.shape != r.shape or not m.any():
        return None

    def nitidez(a):
        gris = a.mean(2)
        return (np.abs(np.diff(gris, axis=1))[m[:, 1:] & m[:, :-1]].mean()
                + np.abs(np.diff(gris, axis=0))[m[1:] & m[:-1]].mean()) / 2

    dif = float(np.abs(z - r)[m].mean())
    if dif > TESTIGO_UMBRAL:
        return (f'La hoja grande del cuadro testigo no sale como debe (se aleja {dif:.1f} de media de la respuesta '
                f'calculada)')
    nit = float(nitidez(z) / nitidez(r))
    if nit < 0.9:
        return (f'La hoja grande del cuadro testigo sale borrosa (nitidez {nit:.2f} de la correcta): reutiliza una '
                f'textura pequeña de la forma y la amplía')
    return None


def testigo_helipuerto(img, semilla=None):
    """Las dos trampas (anillos de trazos de longitud cero con remate cuadrado o plano) no salen: según ISO 32000
    (operador S, §8.5.3.2) un trazo así no pinta nada, porque su remate no tiene orientación. Los anillos son finos y
    la diferencia media con la respuesta no los ve (de 1,7 a 3,1). Una trampa está pintada si más de la mitad de los
    píxeles de su anillo salen de su color; con el plano bien dibujado, ahí hay papel."""
    g = _generar()
    N = img.shape[0]
    if img.shape[1] != N:
        return None
    prm = g.helipuerto_params(semilla)
    W, H = g.HELIPUERTO_PAGINA
    lado = max(W, H)
    esc = N / lado * g.HELIPUERTO_ESCALA     # píxeles por unidad del plano
    k = np.arange(N) + 0.5
    X = k[None, :] / esc
    Y = ((N - k[:, None]) * lado / N - (lado - H) / 2) / g.HELIPUERTO_ESCALA
    d = np.hypot(X - prm['centro'][0], Y - prm['centro'][1])
    borde = 1.5 / esc                        # lejos de los bordes, para cualquier suavizado
    for color, cap, forma, (r0, r1) in (z for z in prm['zonas'] if z[1] != 1):
        anillo = img[(d > r0 + borde) & (d < r1 - borde)].astype(float)
        if len(anillo) and (np.abs(anillo - _rgb(color)).max(axis=1) <= 40).mean() > 0.5:
            return ('Pinta un anillo que no existe alrededor del helipuerto: son trazos de longitud cero con remate plano '
                    'o cuadrado, que según ISO 32000 no pintan nada')
    return None


TESTIGO_UMBRAL = 16  # diferencia media por canal, como en conformidad.py
TESTIGO_LISO = 3  # desviación típica por canal por debajo de la cual una zona es de un solo color
ABISMO_LADO_PT = 14400
TESTIGOS = {'babel': testigo_babel, 'gigapixel': testigo_gigapixel, 'abismo': testigo_abismo,
            'ovillo': testigo_ovillo, 'guiones': testigo_guiones, 'fractal': testigo_fractal,
            'helipuerto': testigo_helipuerto}

# Monstruos con respuesta calculada en los que todo dibujo legítimo queda cerca de ella (a menos de 16 en los «ok»
# de antes del endurecimiento del 21-12-2026; el que más, Ghostscript en babel, 13,4): más lejos es otra cosa, y
# pasa a N/A sin juzgarlo a mano. En los guiones y el ovillo no: pintar todo píxel tocado es legítimo y queda lejos
# (Poppler, 96); ahí mandan sus testigos. El gigapixel, desde el 23-12-2026: los que lo dibujan bien quedan a menos de 4
# y reducir con el vecino más próximo, que es legítimo, a 5-6,5; sin deshacer el predictor PNG, a 24-29.
UMBRAL_REF = 16
CON_UMBRAL_REF = {'gigapixel', 'babel', 'oraculo', 'firmamento', 'enigma', 'cebolla', 'helipuerto'}
UMBRALES_REF = {'babel': 20}  # Ghostscript toma una muestra por píxel y ronda los 15-16,5, según la semilla


def ruta_referencia(pdf, n, semilla):
    """La respuesta calculada de esa página en la ronda `semilla` (out/medidas/referencias/<semilla>/), o la de
    antes, sin semilla (out/medidas/referencia_*.ppm), cuando el dibujo aún no dependía de ella."""
    propia = os.path.join(IMAGENES, 'referencias', str(semilla), f'referencia_{pdf}_p{n}.ppm')
    if os.path.exists(propia):
        return propia
    plana = os.path.join(IMAGENES, f'referencia_{pdf}_p{n}.ppm')
    return plana if os.path.exists(plana) else None


def con_referencia(clase, motivo, pdf, dif, medidas=None):
    """La clase y el motivo, con el N/A automático de los que se alejan de la respuesta calculada o no dibujan la página
    con sus medidas (`medidas`, de otras_medidas)."""
    if clase == 'ok' and medidas:
        return 'na', 'No dibuja la página con sus medidas ({} × {} px en vez de {} × {})'.format(*medidas)
    umbral = UMBRALES_REF.get(pdf, UMBRAL_REF)
    if clase == 'ok' and pdf in CON_UMBRAL_REF and dif is not None and dif > umbral:
        return 'na', (f'Dibuja otra cosa: se aleja {dif:.1f} de media de la respuesta calculada (más de '
                      f'{umbral})')
    return clase, motivo


def nombre_motor(reg, lector):
    m = next((r['motor'] for k, r in reg.items() if k[0] == lector and r['motor'].get('nombre')), {})
    version = re.sub(r'^macOS Version (\S+).*', r'macOS \1', m.get('version', ''))
    if not m and lector in SIN_MEDIR:
        return SIN_MEDIR[lector]
    return f'{m.get("nombre", lector)} {version}'.strip()


def cargar_veredictos():
    v = json.load(open(VEREDICTOS)) if os.path.exists(VEREDICTOS) else {}
    return {k: t for k, t in v.items() if not k.startswith('_')}


def comprobar_mezclas(reg):
    """Se para si los resultados de un lector vienen de dos programas distintos (serían dos versiones en la misma fila) o
    si le faltan pruebas: solo cuentan las de su última semilla, y con medir una suelta desaparecerían las demás."""
    for l in lectores_medidos(reg):
        faltan = [f'{pdf} ({ses})' for pdf, ses, _ in SESIONES if (l, pdf, ses) not in reg]
        if faltan:
            raise SystemExit(f'{l}: faltan {", ".join(faltan)} con su última semilla; hay que medirlos todos')
        suyos = {r.get('binario') for k, r in reg.items() if k[0] == l}
        if len(suyos) > 1:
            raise SystemExit(f'{l}: hay monstruos medidos con programas distintos ({", ".join(map(str, suyos))}); hay que '
                             f'medirlos todos con el mismo')


def lectores_medidos(reg):
    return [l for l in LECTORES if any(k[0] == l for k in reg)]


def lectores_a_mostrar(reg):
    """Los medidos y, en su sitio, los de SIN_MEDIR."""
    medidos = lectores_medidos(reg)
    return [l for l in LECTORES if l in medidos or l in SIN_MEDIR]


def semilla_comun(reg):
    """La semilla de la ronda (la de la mayoría de lectores) y la de cada lector."""
    semillas = {l: next(r['semilla'] for k, r in reg.items() if k[0] == l) for l in lectores_medidos(reg)}
    comun = max(set(semillas.values()), key=list(semillas.values()).count)
    return comun, semillas


def lados(reg):
    """Los lados a los que se dibujó, que dependen de la semilla: «992 o 1008» se escribe «992/1008»."""
    return '/'.join(map(str, sorted({r['lado'] for r in reg.values()})))


def resumen_readme(reg):
    r0 = next(iter(reg.values()))
    comun, semillas = semilla_comun(reg)
    otras = ', '.join(f'{nombre_motor(reg, l)}, {s}' for l, s in semillas.items() if s != comun)
    partes = [
        f'**Los resultados, prueba a prueba y con filtro de lectores, están en [la web de la arena]({WEB}).**',
        f'Última ronda: {len(semillas)} lectores en un {r0["maquina"]}, con la semilla `{comun}`'
        + (f' (medidos aparte: {otras})' if otras else '')
        + f'. Cada prueba arranca el lector en un proceso nuevo, abre el PDF y dibuja una página con el lado mayor a '
          f'{lados(reg)} px (según la semilla); se corta a los {fmt_lim(r0)[2:]} o si pasa de {MEMORIA_GB} GB de memoria.',
    ]
    partes.append(TEXTO_DIBUJOS)
    partes.append(TEXTO_LECTORES.format(semilla=comun))
    return '\n\n'.join(p.strip() for p in partes)


def tabla_cmd(_args):
    reg = ultimos()
    if not reg:
        raise SystemExit('no hay resultados: python3 medir/arena.py medir')
    texto = open(README).read()
    if INICIO not in texto:
        raise SystemExit(f'el README no tiene los marcadores {INICIO} / {FIN}')
    a, resto = texto.split(INICIO, 1)
    _, b = resto.split(FIN, 1)
    open(README, 'w').write(f'{a}{INICIO}\n{resumen_readme(reg)}\n{FIN}{b}')
    print('README actualizado')


# --------------------------------------------------------------------------------------------- web

def md_html(texto):
    """El poco Markdown de estos textos (código, enlaces, negrita) a HTML. Los enlaces relativos, al repo."""
    t = html.escape(texto, quote=False)
    t = re.sub(r'`([^`]+)`', r'<code>\1</code>', t)
    t = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', t)

    def enlace(m):
        url = m.group(2)
        if not re.match(r'https?://', url):
            url = f'{REPO}/blob/main/{url}'
        return f'<a href="{html.escape(url)}">{m.group(1)}</a>'
    return re.sub(r'\[([^\]]+)\]\(([^)\s]+)\)', enlace, t)


def md_bloques(texto):
    """Como md_html, pero con párrafos (separados por una línea en blanco) y listas (- o 1.)."""
    bloques = []
    for b in texto.strip().split('\n\n'):
        lineas = b.split('\n')
        if all(re.match(r'(- |\d+\. )', l) for l in lineas):
            tag = 'ol' if lineas[0][0].isdigit() else 'ul'
            prefijo = re.compile(r'^(- |\d+\. )')
            items = ''.join(f'<li>{md_html(prefijo.sub("", l))}</li>' for l in lineas)
            bloques.append(f'<{tag}>{items}</{tag}>')
        else:
            bloques.append(f'<p>{md_html(b)}</p>')
    return '\n'.join(bloques)


def miniatura(origen, destino, Image):
    """Imagen de out/medidas a WebP de 480 px como mucho, en docs/; devuelve la ruta relativa a docs/."""
    im = Image.fromarray(leer_ppm(origen))
    im.thumbnail((480, 480), Image.Resampling.LANCZOS)
    im.save(os.path.join(DOCS, destino), 'WEBP', quality=82, method=6)
    return destino


# La web en varios idiomas, cada uno en su carpeta (para los buscadores, cada idioma tiene su propia dirección y su
# cabecera ya escrita en el HTML). Los textos de la interfaz están en docs/i18n/; aquí, solo lo que va en el HTML.
# El título y la descripción son los lemas que eligió el mantenedor (el doble sentido de «medirse» es a propósito).
# Los tres primeros (sin «menu») salen como botones en el selector; los que llevan 'menu': True, en un desplegable.
PAGINAS = {
    'es': {'carpeta': '', 'html': 'es', 'og_locale': 'es_ES', 'corto': 'ES',
           'titulo': 'Aquí hemos venido a medirnos los lectores',
           'descripcion': 'Estamos buscando el mejor lector de PDFs del mundo',
           'noscript': 'Esta página necesita JavaScript para mostrar los resultados.'},
    'en': {'carpeta': 'en/', 'html': 'en', 'og_locale': 'en_US', 'corto': 'EN',
           'titulo': 'We came here to see whose reader is bigger',
           'descripcion': "We're looking for the best PDF reader in the world",
           'noscript': 'This page needs JavaScript to show the results.'},
    'zh': {'carpeta': 'zh/', 'html': 'zh-Hans', 'og_locale': 'zh_CN', 'corto': '中文',
           'titulo': '我们是来比谁的阅读器更大的',
           'descripcion': '我们在寻找世界上最好的 PDF 阅读器',
           'noscript': '本页面需要 JavaScript 才能显示结果。'},
    'pt': {'carpeta': 'pt/', 'html': 'pt', 'og_locale': 'pt_PT', 'corto': 'PT', 'menu': True,
           'titulo': 'Viemos aqui para ver quem tem o leitor maior',
           'descripcion': 'Andamos à procura do melhor leitor de PDF do mundo',
           'noscript': 'Esta página precisa de JavaScript para mostrar os resultados.'},
    'fr': {'carpeta': 'fr/', 'html': 'fr', 'og_locale': 'fr_FR', 'corto': 'FR', 'menu': True,
           'titulo': 'On est venus comparer la taille de nos lecteurs',
           'descripcion': 'On cherche le meilleur lecteur de PDF du monde',
           'noscript': 'Cette page a besoin de JavaScript pour afficher les résultats.'},
    'de': {'carpeta': 'de/', 'html': 'de', 'og_locale': 'de_DE', 'corto': 'DE', 'menu': True,
           'titulo': 'Wir sind hier, um zu sehen, wessen Reader größer ist',
           'descripcion': 'Wir suchen den besten PDF-Reader der Welt',
           'noscript': 'Diese Seite braucht JavaScript, um die Ergebnisse anzuzeigen.'},
    'it': {'carpeta': 'it/', 'html': 'it', 'og_locale': 'it_IT', 'corto': 'IT', 'menu': True,
           'titulo': "Siamo qui per vedere chi ce l'ha… il lettore più grande",
           'descripcion': 'Stiamo cercando il miglior lettore di PDF del mondo',
           'noscript': 'Questa pagina ha bisogno di JavaScript per mostrare i risultati.'},
    'ru': {'carpeta': 'ru/', 'html': 'ru', 'og_locale': 'ru_RU', 'corto': 'RU', 'menu': True,
           'titulo': 'Мы пришли сюда померяться читалками',
           'descripcion': 'Мы ищем лучшую в мире программу для чтения PDF',
           'noscript': 'Чтобы показать результаты, этой странице нужен JavaScript.'},
}
IDIOMA_POR_DEFECTO = 'en'  # hreflang x-default: para quien no lea ninguno de los idiomas


def paginas(_args=None):
    """Una index.html por idioma (la raíz en español, el resto en su carpeta) desde la plantilla, más el sitemap."""
    from string import Template
    plantilla = Template(open(os.path.join(MEDIR, 'plantilla_web.html'), encoding='utf-8').read())
    url = lambda k: WEB + PAGINAS[k]['carpeta']
    alternativas = '\n'.join([f'<link rel="alternate" hreflang="{v["html"]}" href="{url(k)}">' for k, v in PAGINAS.items()]
                             + [f'<link rel="alternate" hreflang="x-default" href="{url(IDIOMA_POR_DEFECTO)}">'])
    for k, v in PAGINAS.items():
        base = '../' * v['carpeta'].count('/')
        enlace = lambda o: (f'<a href="{base}{o["carpeta"]}" hreflang="{o["html"]}" lang="{o["html"]}"'
                            + (' aria-current="true"' if o is v else '') + f'>{html.escape(o["corto"])}</a>')
        # Los idiomas sin «menu» salen como botones; los demás, en un desplegable <details> (funciona sin JS).
        botones = ''.join(enlace(o) for o in PAGINAS.values() if not o.get('menu'))
        extra = [o for o in PAGINAS.values() if o.get('menu')]
        if extra:
            activo = bool(v.get('menu'))
            etiqueta = html.escape(v['corto']) if activo else '＋'
            botones += (f'<details class="idiomas-mas"{" data-activo" if activo else ""}>'
                        f'<summary aria-label="Más idiomas · More languages">{etiqueta}</summary>'
                        f'<div class="idiomas-pop">{"".join(enlace(o) for o in extra)}</div></details>')
        scripts = ''.join(f'<script src="{base}i18n/{o}.js"></script>\n' for o in PAGINAS)
        texto = plantilla.substitute(
            idioma=k, html=v['html'], base=base, web=WEB, url=url(k), alternativas=alternativas, og_locale=v['og_locale'],
            titulo=html.escape(v['titulo']), descripcion=html.escape(v['descripcion']),
            noscript=html.escape(v['noscript']), idiomas=botones, i18n=scripts.rstrip('\n'))
        os.makedirs(os.path.join(DOCS, v['carpeta']), exist_ok=True)
        with open(os.path.join(DOCS, v['carpeta'], 'index.html'), 'w', encoding='utf-8') as f:
            f.write(texto)
    enlaces = ''.join(f'    <xhtml:link rel="alternate" hreflang="{v["html"]}" href="{url(k)}"/>\n' for k, v in PAGINAS.items())
    with open(os.path.join(DOCS, 'sitemap.xml'), 'w', encoding='utf-8') as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n'
                '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
                + ''.join(f'  <url>\n    <loc>{url(k)}</loc>\n{enlaces}  </url>\n' for k in PAGINAS)
                + '</urlset>\n')
    with open(os.path.join(DOCS, 'robots.txt'), 'w', encoding='utf-8') as f:
        f.write(f'User-agent: *\nAllow: /\n\nSitemap: {WEB}sitemap.xml\n')
    print(f'docs/: {len(PAGINAS)} páginas ({", ".join(k for k in PAGINAS)}), sitemap.xml y robots.txt')


_REFS = {}


def diferencia(img, pdf, n, semilla):
    """Diferencia media por canal entre el dibujo `img` (de `dibujo`; None si no hay) y la respuesta calculada de su ronda,
    o None."""
    ref = ruta_referencia(pdf, n, semilla)
    if not img or ref is None:
        return None
    if ref not in _REFS:
        _REFS[ref] = leer_ppm(ref).astype(np.int16)
    a, b = encajar_como(leer_ppm(img).astype(np.int16), _REFS[ref])
    return round(float(np.abs(a - b).mean()), 3) if a.shape == b.shape else None


def otras_medidas(img, pdf, n, semilla):
    """(ancho, alto, ancho y alto de la respuesta) si el dibujo no tiene las medidas de la página, o None."""
    ref = ruta_referencia(pdf, n, semilla)
    if not img or ref is None:
        return None
    a, b = encajar_como(leer_ppm(img), leer_ppm(ref))
    return None if a.shape == b.shape else (a.shape[1], a.shape[0], b.shape[1], b.shape[0])


def encajar_como(a, b):
    """El dibujo `a` y la referencia `b` con las mismas medidas, si se puede. En las páginas que no son cuadradas, el
    lado menor sale redondeado de una forma u otra según el lector (MuPDF, hacia arriba; comun.h, al más cercano): con
    un píxel de diferencia, se compara la parte común."""
    if a.shape != b.shape and all(abs(x - y) <= 1 for x, y in zip(a.shape, b.shape)):
        h, w = min(a.shape[0], b.shape[0]), min(a.shape[1], b.shape[1])
        a, b = a[:h, :w], b[:h, :w]
    return a, b


def web(_args):
    """Datos e imágenes de la web de resultados (docs/datos.js, docs/img/).

    visor.css, visor.js y docs/i18n/ están escritos a mano y no cambian de una ronda a otra; las páginas de cada
    idioma (index.html) las escribe paginas(), desde medir/plantilla_web.html.
    datos.js es JavaScript y no JSON para que la página funcione también abierta desde el disco (file://).
    """
    try:
        from PIL import Image
    except ImportError:
        raise SystemExit('la web necesita Pillow: pip install pillow')
    reg = ultimos()
    if not reg:
        raise SystemExit('no hay resultados: python3 medir/arena.py medir')
    comprobar_mezclas(reg)
    # Antes de tocar docs/: que esté el dibujo de cada resultado, y que sea el suyo.
    dibujos = {k: dibujo(r, r['paginas'][0]) for k, r in reg.items()}
    if not glob.glob(os.path.join(IMAGENES, '**', 'referencia_*.ppm'), recursive=True):
        print('aviso: faltan las respuestas correctas (python3 medir/referencia.py)', file=sys.stderr)
    veredictos = cargar_veredictos()
    os.makedirs(os.path.join(DOCS, 'img'), exist_ok=True)
    for viejo in glob.glob(os.path.join(DOCS, 'img', '*.webp')):
        os.remove(viejo)
    lectores = lectores_a_mostrar(reg)
    comun, semillas = semilla_comun(reg)
    r0 = next(iter(reg.values()))

    pruebas = []
    for pdf in PDFS:
        ruta_pdf = os.path.join(PDFS_DIR, f'singularidad_{pdf}.pdf')
        # El de la ronda, si alguna medición lo apuntó; si no, el del PDF que haya en out/ (cambia poco con la semilla).
        peso = next((r['peso_pdf'] for r in reg.values() if r['pdf'] == pdf and r['semilla'] == comun and r.get('peso_pdf')),
                    os.path.getsize(ruta_pdf) if os.path.exists(ruta_pdf) else None)
        sesiones = []
        for p_, ses, pags in SESIONES:
            if p_ != pdf:
                continue
            n = pags[0]
            ref = ruta_referencia(pdf, n, comun)
            titulo, texto = SESION_TEXTO[ses]
            sesiones.append({'id': ses, 'pagina': n, 'titulo': titulo, 'texto': texto,
                             'referencia': miniatura(ref, f'img/referencia_{pdf}_p{n}.webp', Image)
                             if ref else None})
        pruebas.append({'id': pdf, 'fichero': f'singularidad_{pdf}.pdf', 'peso': peso,
                        'descripcion': md_html(MONSTRUOS[pdf]), 'sesiones': sesiones})

    resultados = {}
    hechas = set()
    for l in lectores:
        for pdf, ses, pags in SESIONES:
            r = reg.get((l, pdf, ses))
            if r is None:
                continue
            n = pags[0]
            clase, s, motivo = valor_paso(r, veredictos, 'pagina', n)
            c_abrir, s_abrir, m_abrir = valor_paso(r, veredictos, 'abrir')
            img = dibujos[l, pdf, ses]
            dif = diferencia(img, pdf, n, r.get('semilla'))
            clase, motivo = con_referencia(clase, motivo, pdf, dif,
                                           None if dif is not None else otras_medidas(img, pdf, n, r.get('semilla')))
            # El dibujo correcto cambia con la semilla: quien se midió con otra lleva su propia respuesta.
            suya = ruta_referencia(pdf, n, r['semilla']) if r['semilla'] != comun else None
            mini_suya = f'img/referencia_{pdf}_p{n}_{r["semilla"]}.webp'
            if suya and mini_suya not in hechas:
                hechas.add(miniatura(suya, mini_suya, Image))
            resultados[f'{l}:{pdf}:{ses}'] = {
                'clase': clase, 'pagina': s, 'motivo': motivo,
                'clase_abrir': c_abrir, 'abrir': s_abrir, 'motivo_abrir': m_abrir,
                'cpu': r['cpu'], 'rss_mb': r['rss_mb'], 'cortado': r['estado'] in ('limite', 'memoria'),
                'limite': r['limite'], 'fecha': r['fecha'][:10], 'dif': dif,
                'imagen': miniatura(img, f'img/{l}_{pdf}_p{n}.webp', Image) if img else None,
                **({'referencia': mini_suya} if suya else {}),
            }

    datos = {
        'repo': REPO, 'maquina': r0['maquina'], 'limite': r0['limite'], 'lados': lados(reg),
        'memoria_gb': MEMORIA_GB, 'semilla': comun,
        # la fecha de la ronda, no la de los lectores medidos después, aparte
        'actualizado': max(r['fecha'] for r in reg.values() if r['semilla'] == comun)[:10],
        'metodo': md_bloques(TEXTO_LECTORES.format(semilla=comun)),
        'lectores': [{'id': l, 'nombre': nombre_motor(reg, l), 'nota': LECTORES[l], 'autor': AUTORES.get(l),
                      'repo': url_repo(l), 'emoji': EMOJI.get(l), 'semilla': semillas.get(l)}
                     for l in lectores],
        'pruebas': pruebas, 'resultados': resultados,
    }
    with open(os.path.join(DOCS, 'datos.js'), 'w') as f:
        f.write('// Generado por medir/arena.py web: no editar a mano.\nwindow.ARENA = ')
        json.dump(datos, f, ensure_ascii=False, indent=1)
        f.write(';\n')
    paginas()
    imgs = glob.glob(os.path.join(DOCS, 'img', '*.webp'))
    print(f'docs/datos.js y {len(imgs)} imágenes ({sum(map(os.path.getsize, imgs)) / 2**20:.1f} MB)')


# --------------------------------------------------------------------------------------------- hoja

def hoja(_args):
    """Hoja de miniaturas (filas: lectores; columnas: pruebas) en out/hoja.png, para revisar los dibujos a ojo.

    Las celdas N/A llevan borde rojo; donde no hay imagen se escribe el motivo. Necesita Pillow.
    """
    try:
        from PIL import Image, ImageDraw, ImageFont
    except ImportError:
        raise SystemExit('la hoja necesita Pillow: pip install pillow')
    if not glob.glob(os.path.join(IMAGENES, '**', 'referencia_*.ppm'), recursive=True):
        print('aviso: faltan las respuestas correctas (python3 medir/referencia.py)', file=sys.stderr)
    reg = ultimos()
    veredictos = cargar_veredictos()
    comun, semillas_hoja = semilla_comun(reg)
    cols = [(pdf, ses, p) for pdf, ses, pags in SESIONES for p in pags]
    lectores = lectores_a_mostrar(reg)
    # El dibujo correcto cambia con la semilla: un grupo por semilla, el de la ronda primero, cada uno con su respuesta.
    de = {l: semillas_hoja.get(l, comun) for l in lectores}
    filas = []
    for semilla in [comun] + sorted(set(de.values()) - {comun}):
        filas += [(None, semilla)] + [(l, semilla) for l in lectores if de[l] == semilla]
    M, BORDE, IZQ, CAB, SEP = 180, 4, 150, 46, 10  # miniatura, borde rojo, nombres, cabecera, separación
    im = Image.new('RGB', (IZQ + len(cols) * (M + SEP), CAB + len(filas) * (M + SEP)), (40, 40, 44))
    d = ImageDraw.Draw(im)

    def fuente(tam):
        for f in ('/System/Library/Fonts/Helvetica.ttc', '/System/Library/Fonts/Supplemental/Arial.ttf',
                  '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'):
            if os.path.exists(f):
                return ImageFont.truetype(f, tam)
        return ImageFont.load_default()
    f_cab, f_txt = fuente(15), fuente(13)

    def emoji(texto, x, y):
        """El emoji del lector en el centro de la celda (fuente de color de Apple; si no, texto)."""
        ruta = '/System/Library/Fonts/Apple Color Emoji.ttc'
        try:
            dibujo = Image.new('RGBA', (200, 200), (0, 0, 0, 0))
            ImageDraw.Draw(dibujo).text((20, 20), texto, font=ImageFont.truetype(ruta, 160), embedded_color=True)
            dibujo = dibujo.crop(dibujo.getbbox())
            dibujo.thumbnail((M * 2 // 3, M * 2 // 3))
            im.paste(dibujo, (x + (M - dibujo.width) // 2, y + (M - dibujo.height) // 2), dibujo)
        except (OSError, ValueError, TypeError):
            d.text((x + 10, y + 10), texto, font=f_txt, fill=(200, 200, 200))

    def envolver(texto, x, y, ancho_max, color, fnt=f_txt):
        linea = ''
        for palabra in texto.split():
            prueba = f'{linea} {palabra}'.strip()
            if d.textlength(prueba, font=fnt) > ancho_max and linea:
                d.text((x, y), linea, font=fnt, fill=color)
                y += fnt.size + 4
                linea = palabra
            else:
                linea = prueba
        if linea:
            d.text((x, y), linea, font=fnt, fill=color)

    for j, (pdf, ses, p) in enumerate(cols):
        x = IZQ + j * (M + SEP)
        d.text((x, 6), pdf, font=f_cab, fill='white')
        d.text((x, 25), f'pág. {p:,}'.replace(',', '.'), font=f_txt, fill=(170, 170, 170))
    for i, (l, semilla) in enumerate(filas):
        y = CAB + i * (M + SEP)
        if l is None:
            envolver('Respuesta correcta', 10, y + M // 2 - 18, IZQ - 20, (150, 220, 150), f_cab)
            d.text((10, y + M // 2 + 24), f'semilla {semilla}', font=f_txt, fill=(150, 220, 150))
            for j, (pdf, ses, p) in enumerate(cols):
                ruta = ruta_referencia(pdf, p, semilla)
                if ruta:
                    mini = Image.fromarray(leer_ppm(ruta))
                    mini.thumbnail((M - 2 * BORDE, M - 2 * BORDE))
                    im.paste(mini, (IZQ + j * (M + SEP) + BORDE, y + BORDE))
                else:
                    d.text((IZQ + j * (M + SEP) + 10, y + 10), 'no calculada', font=f_txt, fill=(120, 120, 126))
            continue
        envolver(nombre_motor(reg, l), 10, y + M // 2 - 18, IZQ - 20, 'white', f_cab)
        for j, (pdf, ses, p) in enumerate(cols):
            x = IZQ + j * (M + SEP)
            if l in EMOJI:
                d.rectangle([x, y, x + M - 1, y + M - 1], outline=(90, 90, 96), width=2)
                emoji(EMOJI[l], x, y)
                continue
            r = reg.get((l, pdf, ses))
            clase, s, motivo = valor_paso(r, veredictos, 'pagina', p)
            ruta = dibujo(r, p) if r is not None else None
            if r is not None:
                suyo = ruta, pdf, p, r.get('semilla')
                dif = diferencia(*suyo)
                clase, motivo = con_referencia(clase, motivo, pdf, dif, None if dif is not None else otras_medidas(*suyo))
            es_na = clase == 'na'
            if not es_na:
                motivo = '—' if r is None else fmt_lim(r) if clase == 'limite' else fmt_s(s)
            if ruta:
                mini = Image.fromarray(leer_ppm(ruta))
                mini.thumbnail((M - 2 * BORDE, M - 2 * BORDE))
                if es_na:
                    d.rectangle([x, y, x + M - 1, y + M - 1], fill=(220, 40, 40))
                im.paste(mini, (x + (M - mini.width) // 2, y + (M - mini.height) // 2))
            else:
                d.rectangle([x, y, x + M - 1, y + M - 1], outline=(220, 40, 40) if es_na else (90, 90, 96), width=2)
                envolver(('N/A: ' + motivo) if es_na else motivo, x + 10, y + 10, M - 20,
                         (255, 150, 150) if es_na else (200, 200, 200))
    im.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save(HOJA, optimize=True)
    print(f'{HOJA}: {os.path.getsize(HOJA) / 1024:.0f} KB')


def limpiar_medidas(args):
    """Las carpetas de MEDICIONES que no usa ningún resultado de los que se publican. Solo las lista, si no se pide
    --borrar: pueden ser de un PR que se está midiendo en su rama."""
    usadas = {(r['lector'], r.get('carpeta')) for r in ultimos().values()}
    ruta = os.path.join(MEDIR, 'paginas_corrientes.jsonl')
    if os.path.exists(ruta):
        with open(ruta) as f:
            usadas |= {(r['lector'], r.get('carpeta')) for r in map(json.loads, f)}
    sobran = [d for d in sorted(glob.glob(os.path.join(MEDICIONES, '*', '*')))
              if tuple(d.split(os.sep)[-2:]) not in usadas]
    for d in sobran:
        print(os.path.relpath(d, RAIZ))
        if args.borrar:
            shutil.rmtree(d)
    print(f'{len(sobran)} carpetas sin usar' + (', borradas' if args.borrar else ' (con --borrar se borran)'))


def ronda(args):
    """Una ronda completa y a ciegas: PDFs con semilla nueva, todos los lectores, respuestas correctas, web y README.
    Con la misma semilla, los corpus de conformidad y de estabilidad (otros colores, otros tamaños: nadie puede
    reconocerlos por su huella) y sus arneses, la interactividad (el pergamino y el abismo de la ronda), las páginas
    corrientes y los PDFs reales."""
    subprocess.run([sys.executable, os.path.join(RAIZ, 'generar.py'), 'todos'], check=True)
    semilla = semilla_de('babel')
    lectores = [l for l in LECTORES if l not in SIN_MEDIR]
    medir(argparse.Namespace(lectores=lectores, pdfs=PDFS, sesiones=None, limite=args.limite))
    subprocess.run([sys.executable, os.path.join(MEDIR, 'referencia.py')], check=True)
    for gen, arnes in (('conforme.py', 'conformidad.py'), ('hostil.py', 'estabilidad.py')):
        subprocess.run([sys.executable, os.path.join(RAIZ, gen), 'todos', '--semilla', str(semilla)], check=True)
        subprocess.run([sys.executable, os.path.join(MEDIR, arnes), 'medir', '--lectores', *lectores], check=True)
        subprocess.run([sys.executable, os.path.join(MEDIR, arnes), 'web'], check=True)
    subprocess.run([sys.executable, os.path.join(MEDIR, 'interactividad.py'), 'medir', '--lectores', *lectores],
                   check=True)
    subprocess.run([sys.executable, os.path.join(MEDIR, 'interactividad.py'), 'web'], check=True)
    subprocess.run([sys.executable, os.path.join(RAIZ, 'corrientes.py'), '--semilla', str(semilla)], check=True)
    subprocess.run([sys.executable, os.path.join(MEDIR, 'paginas_corrientes.py'), 'medir', '--lectores', *lectores], check=True)
    subprocess.run([sys.executable, os.path.join(MEDIR, 'paginas_corrientes.py'), 'web'], check=True)
    # los PDFs reales no dependen de la semilla, pero sí de la versión de cada lector
    subprocess.run([sys.executable, os.path.join(MEDIR, 'reales.py'), 'medir', '--lectores', *lectores], check=True)
    subprocess.run([sys.executable, os.path.join(MEDIR, 'reales.py'), 'web'], check=True)
    hoja(args)
    web(args)
    tabla_cmd(args)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest='orden', required=True)
    sub.add_parser('compilar').set_defaults(f=compilar)
    m = sub.add_parser('medir')
    m.add_argument('--lectores', nargs='+', default=[l for l in LECTORES if l not in SIN_MEDIR],
                   choices=list(LECTORES))
    m.add_argument('--pdfs', nargs='+', default=PDFS, choices=PDFS)
    m.add_argument('--sesiones', nargs='+', choices=['portada', 'aleatoria', 'honda', 'zoom'])
    m.add_argument('--limite', type=float, default=LIMITE, help=f'segundos por prueba ({LIMITE})')
    m.set_defaults(f=medir)
    o = sub.add_parser('ronda')
    o.add_argument('--limite', type=float, default=LIMITE, help=f'segundos por prueba ({LIMITE})')
    o.set_defaults(f=ronda)
    sub.add_parser('tabla').set_defaults(f=tabla_cmd)
    sub.add_parser('web').set_defaults(f=web)
    sub.add_parser('paginas').set_defaults(f=paginas)
    sub.add_parser('hoja').set_defaults(f=hoja)
    b = sub.add_parser('limpiar')
    b.add_argument('--borrar', action='store_true')
    b.set_defaults(f=limpiar_medidas)
    args = ap.parse_args()
    args.f(args)


if __name__ == '__main__':
    main()
