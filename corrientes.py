#!/usr/bin/env python3
"""Genera las PÁGINAS CORRIENTES: PDFs pequeños y válidos con lo que lleva cualquier documento (formas, trazos, texto,
degradados, imágenes, transparencia, recortes, patrones, tablas...), mezclado y colocado al azar, y su respuesta correcta.

Los monstruos miden la fuerza bruta y la conformidad pregunta por una feature cada vez, con un color liso como respuesta.
Ninguno de los dos distingue a quien dibuja un triángulo de quien pinta el rectángulo que lo envuelve. Aquí sí: no hay
nada difícil, pero hay que dibujarlo de verdad.

- Cada página lleva tres elementos de TIPOS distintos sobre un fondo, y un envoltorio (ENVOLTORIOS): xref clásica o en
  stream, contenido partido o comprimido, página girada, recursos heredados...
- El reparto es fijo (`plan`): con cualquier semilla hay las mismas páginas de cada tipo, así que la dificultad no cambia.
  La semilla cambia las formas, las medidas, los colores, el sitio, las palabras y la escritura.
- La respuesta sale de la misma descripción de la escena, dibujada aquí con numpy y 4x4 muestras por píxel, sin ningún
  motor. Se comprueba con los motores maduros, que tienen que coincidir con ella.
- Solo entra lo que ISO 32000 deja claro y no depende de la política de dibujo: nada de líneas de menos de un píxel, de
  imágenes con detalle fino, de CMYK ni de fuentes sin incrustar.

  python3 corrientes.py [--semilla N] [--out DIR]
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
from concurrent.futures import ProcessPoolExecutor

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import conforme  # noqa: E402
import generar  # noqa: E402

RAIZ = os.path.dirname(os.path.abspath(__file__))
SALIDA = os.path.join(RAIZ, "out", "corrientes")
PAGINAS = 200
MUESTRAS = 4            # por píxel y eje
INTENTOS = 24           # en las 56 últimas, el doble: se les pide más


def umbral(tipos):
    """La parte de los bloques que se perdona: bordes y suavizados. En los mosaicos y las tramas, más, porque hay quien redondea la celda
    al píxel (Poppler) y los motivos se van corriendo un poco."""
    return 0.045 if {"mosaico", "trama", "celda"} & set(tipos) else 0.025


# --- matrices (a b c d e f), como en PDF: x' = a·x + c·y + e ------------------------------------------------

def por(m, n):
    """Primero `m` y después `n`."""
    a, b, c, d, e, f = m
    A, B, C, D, E, F = n
    return (a * A + b * C, a * B + b * D, c * A + d * C, c * B + d * D, e * A + f * C + E, e * B + f * D + F)


def inversa(m):
    a, b, c, d, e, f = m
    k = a * d - b * c
    return (d / k, -b / k, -c / k, a / k, (c * f - d * e) / k, (b * e - a * f) / k)


def aplica(m, p):
    p = np.asarray(p, float).reshape(-1, 2)
    return np.stack([m[0] * p[:, 0] + m[2] * p[:, 1] + m[4], m[1] * p[:, 0] + m[3] * p[:, 1] + m[5]], 1)


# --- la respuesta: un rasterizador mínimo por muestreo ------------------------------------------------------

FUSION = {
    "Normal": lambda b, s: s, "Multiply": lambda b, s: b * s, "Screen": lambda b, s: b + s - b * s,
    "Darken": np.minimum, "Lighten": np.maximum, "Difference": lambda b, s: np.abs(b - s),
}


class Lienzo:
    """Color premultiplicado y alfa por muestra (ISO 32000-1, 11.3)."""

    def __init__(self, w, h, fondo=None):
        self.w, self.h = w, h
        self.p = np.zeros((h, w, 3), np.float32)
        self.a = np.zeros((h, w), np.float32)
        if fondo is not None:
            self.p[:] = fondo
            self.a[:] = 1

    def pinta(self, zona, color, alfa=1.0, modo="Normal", recorte=None):
        """`zona`: (fila0, col0, máscara). `color`: rgb, o función de las (x, y) de las muestras a (rgb, alfa)."""
        f0, c0, m = zona
        if not m.size:
            return
        s = (slice(f0, f0 + m.shape[0]), slice(c0, c0 + m.shape[1]))
        as_ = m.astype(np.float32)
        if recorte is not None:
            as_ = as_ * recorte[s]
        if callable(color):
            y, x = np.mgrid[f0:f0 + m.shape[0], c0:c0 + m.shape[1]]
            cs, ac = color(x + 0.5, y + 0.5)
            as_ = as_ * ac
        else:
            cs = np.asarray(color, np.float32)
        as_ = (as_ * (alfa if np.isscalar(alfa) else alfa[s]))[..., None]
        p, ab = self.p[s], self.a[s][..., None]
        if modo == "Normal":
            q = (1 - as_) * p + as_ * cs
        else:
            b = np.divide(p, ab, out=np.zeros_like(p), where=ab > 0)
            q = (1 - as_) * p + as_ * ((1 - ab) * cs + ab * FUSION[modo](b, cs))
        self.p[s] = q
        self.a[s] = (ab + as_ - ab * as_)[..., 0]

    def grupo(self, otro, alfa=1.0, modo="Normal", recorte=None):
        """Un grupo aislado ya dibujado en `otro`, de las mismas medidas."""
        def color(x, y):
            return (np.divide(otro.p, otro.a[..., None], out=np.zeros_like(otro.p), where=otro.a[..., None] > 0), otro.a)
        self.pinta((0, 0, np.ones((self.h, self.w), bool)), color, alfa, modo, recorte)


def zona(polis, w, h, par=False):
    """Las muestras dentro de los polígonos (en coordenadas de muestra), con la regla no nula o la par-impar."""
    a = np.concatenate([np.asarray(p, float) for p in polis])
    b = np.concatenate([np.roll(np.asarray(p, float), -1, 0) for p in polis])
    f0, f1 = max(0, math.floor(a[:, 1].min())), min(h, math.ceil(a[:, 1].max()) + 1)
    c0, c1 = max(0, math.floor(a[:, 0].min())), min(w, math.ceil(a[:, 0].max()) + 1)
    if f1 <= f0 or c1 <= c0:
        return 0, 0, np.zeros((0, 0), bool)
    lo = np.clip(np.ceil(np.minimum(a[:, 1], b[:, 1]) - 0.5), f0, f1).astype(int)
    hi = np.clip(np.ceil(np.maximum(a[:, 1], b[:, 1]) - 0.5), f0, f1).astype(int)
    n = hi - lo
    k = np.repeat(np.arange(len(n)), n)
    fila = np.arange(len(k)) - np.repeat(np.cumsum(n) - n, n) + lo[k]
    x = a[k, 0] + (fila + 0.5 - a[k, 1]) * (b[k, 0] - a[k, 0]) / (b[k, 1] - a[k, 1])
    col = np.clip(np.ceil(x - 0.5), c0, c1).astype(int) - c0
    v = np.zeros((f1 - f0, c1 - c0 + 1), np.int32)
    np.add.at(v, (fila - f0, col), np.where(b[k, 1] > a[k, 1], 1, -1))
    v = np.cumsum(v, 1)[:, :-1]
    return f0, c0, (v & 1 if par else v) != 0


def _derecho(p):
    p = np.asarray(p, float)
    x, y = p[:, 0], p[:, 1]
    return p if np.dot(x, np.roll(y, -1)) >= np.dot(y, np.roll(x, -1)) else p[::-1]


def _disco(c, r, n=48):
    t = np.arange(n) * 2 * math.pi / n
    r = r / math.sqrt(math.sin(2 * math.pi / n) / (2 * math.pi / n))     # con la misma área que el círculo
    return np.stack([c[0] + r * np.cos(t), c[1] + r * np.sin(t)], 1)


def contorno_trazo(pts, ancho, remate, union, cerrado=False, inglete=10.0):
    """Los polígonos (todos en el mismo sentido) cuya unión es el trazo de la polilínea."""
    pts = [np.asarray(p, float) for p in pts]
    r, out, n = ancho / 2, [], len(pts)
    segs = [(pts[i], pts[(i + 1) % n]) for i in range(n if cerrado else n - 1)]
    dirs = [(b - a) / np.hypot(*(b - a)) for a, b in segs]
    for i, ((a, b), d) in enumerate(zip(segs, dirs)):
        nn = np.array([-d[1], d[0]]) * r
        if remate == 2 and not cerrado:
            a = a - d * r if i == 0 else a
            b = b + d * r if i == len(segs) - 1 else b
        out.append([a + nn, b + nn, b - nn, a - nn])
    if remate == 1 and not cerrado:
        out += [_disco(pts[0], r), _disco(pts[-1], r)]
    for i in range(len(segs) if cerrado else len(segs) - 1):
        d1, d2 = dirs[i], dirs[(i + 1) % len(segs)]
        p = segs[i][1]
        cruz, coseno = d1[0] * d2[1] - d1[1] * d2[0], float(np.dot(d1, d2))
        if abs(cruz) < 1e-9 and coseno > 0:
            continue
        if union == 1:
            out.append(_disco(p, r))
            continue
        lado = -1 if cruz > 0 else 1              # el lado de fuera de la esquina
        n1, n2 = np.array([-d1[1], d1[0]]) * r * lado, np.array([-d2[1], d2[0]]) * r * lado
        mitad = math.sqrt(max(0.0, (1 + coseno) / 2))        # el seno de medio ángulo entre los segmentos
        if union == 0 and mitad > 0 and 1 / mitad <= inglete:
            out.append([p, p + n1, p + (n1 + n2) / (1 + coseno), p + n2])
        else:
            out.append([p, p + n1, p + n2])
    return [_derecho(q) for q in out]


def partir_guiones(pts, guion, fase):
    """Los tramos con tinta de la polilínea."""
    pts = [np.asarray(p, float) for p in pts]
    if len(guion) % 2:
        guion = guion * 2
    i, queda = 0, fase
    while queda >= guion[i]:
        queda -= guion[i]
        i = (i + 1) % len(guion)
    falta, tramos, act = guion[i] - queda, [], [pts[0]] if i % 2 == 0 else None
    for a, b in zip(pts, pts[1:]):
        largo = float(np.hypot(*(b - a)))
        x = 0.0
        while largo - x > falta:
            x += falta
            p = a + (b - a) * x / largo
            if act is not None:
                tramos.append(act + [p])
                act = None
            else:
                act = [p]
            i = (i + 1) % len(guion)
            falta = guion[i]
        falta -= largo - x
        if act is not None:
            act.append(b)
    if act is not None and len(act) > 1:
        tramos.append(act)
    return tramos


def bezier(p0, p1, p2, p3, n=24):
    t = (np.arange(1, n + 1) / n)[:, None]
    p0, p1, p2, p3 = (np.asarray(p, float) for p in (p0, p1, p2, p3))
    return (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3 * p3


# --- la escena: cada elemento escribe su contenido PDF y pinta su respuesta -----------------------------------

def num(v):
    s = f"{v:.3f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


def nums(*v):
    return " ".join(num(x) for x in v)


def red(v):
    """El número tal como queda escrito."""
    return float(num(v))


@functools.lru_cache(maxsize=1)
def fuente():
    f = generar.noto()
    gids = sorted({f.cmap[u] for u in [*range(32, 127), *map(ord, LETRAS_CID)]})
    return f, zlib.compress(f.subconjunto(gids)), len(f.subconjunto(gids))


LETRAS_CID = "БДЖЗИЙЛФЦЧШЩЫЭЮЯбджзийлфцчшщыэюяΓΔΘΛΞΠΣΦΨΩαβγδζηθλμξπσφψω"
PALABRAS = ("casa rio luna pan mesa nube tren verde faro bosque cuatro lunes informe total factura mapa plano norte "
            "ancla queso viento libro puente hoja mar Pagina Kilo Watt Zumo Xilofono Jaguar Quito Yate 1984 2026 "
            "37% (7) 3+4 A&B #12 [ok]").split()


class Escena:
    def __init__(self, r, w, h, base, i=0):
        self.i = i
        # cuántas páginas van ya de su tipo nuevo: elige la variante
        self.vez = (i - 144) // (len(TIPOS) - SEGUNDOS) if i >= 144 else max(0, i - 96) // (SEGUNDOS - DE_SIEMPRE)
        self.mal = False                        # la respuesta de quien cae en la trampa de su tipo nuevo (no cambia el PDF)
        self.r, self.base = r, base             # base: del espacio de la página a las muestras
        self.lienzo = Lienzo(w, h, (1, 1, 1))
        self.ops = []
        self.rec = {}                           # categoría -> {nombre: texto del recurso}
        self.objs = {}                          # número -> cuerpo
        self.sig = 20
        self.usados = set()

    # -- recursos
    def nombre(self):
        while True:
            n = "/" + self.r.choice("ABCDEFGHJKLMNPQRSTUVXYZ") + self.r.choice("abcdefghkmnprstuvwxyz") + str(self.r.randrange(100))
            if n not in self.usados:
                self.usados.add(n)
                return n

    def obj(self, cuerpo):
        self.sig += 1
        self.objs[self.sig] = cuerpo if isinstance(cuerpo, bytes) else cuerpo.encode("latin-1")
        return self.sig

    def flujo(self, dic, datos, comprimir=True):
        datos = datos if isinstance(datos, bytes) else datos.encode("latin-1")
        if comprimir:
            datos, dic = zlib.compress(datos), dic + " /Filter /FlateDecode"
        return self.obj(f"<< {dic} /Length {len(datos)} >>\nstream\n".encode("latin-1") + datos + b"\nendstream")

    def recurso(self, cat, valor, rec=None):
        n = self.nombre()
        (self.rec if rec is None else rec).setdefault(cat, {})[n] = valor
        return n

    @staticmethod
    def dicc_recursos(rec):
        return " ".join(f"{c} << {' '.join(f'{n} {v}' for n, v in d.items())} >>" for c, d in rec.items())

    # -- colores
    def color(self, lejos=(), claro=False):
        """Un color (canales de 0 a 1, tal como se escriben) separado de los de `lejos`."""
        for sep in (0.55, 0.4, 0.25, 0.0):
            for _ in range(60):
                c = tuple(red(self.r.uniform(0.8, 1) if claro else self.r.random()) for _ in range(3))
                if all(sum(abs(a - b) for a, b in zip(c, o)) / 3 >= sep / 1.5 for o in lejos):
                    return c

    def pon_color(self, c, trazo=False, rec=None):
        """El operador que fija el color, escrito de varias formas. Las tintas planas, solo en una de cada cuatro páginas:
        en todas, a quien no las conozca le taparían lo demás."""
        k = self.r.randrange(3 if self.i % 4 == 0 else 2)
        if k == 0:
            return f"{nums(*c)} {'RG' if trazo else 'rg'}"
        if k == 1:
            return f"/DeviceRGB {'CS' if trazo else 'cs'} {nums(*c)} {'SC' if trazo else 'sc'}"
        # Separation: el matiz 1 es el color
        n = self.recurso("/ColorSpace", f"[/Separation /Tinta{self.r.randrange(99)} /DeviceRGB << /FunctionType 2 "
                         f"/Domain [0 1] /C0 [1 1 1] /C1 [{nums(*c)}] /N 1 >>]", rec)
        return f"{n} {'CS' if trazo else 'cs'} 1 {'SCN' if trazo else 'scn'}"

    # -- formas, en un espacio local de -100 a 100
    def f_poligono(self):
        r, n = self.r, self.r.choice([3, 3, 4, 5, 6, 7])
        g0 = r.uniform(0, 360)
        ang = [g0 + 360 * (i + r.uniform(-0.25, 0.25)) / n for i in range(n)]
        p = [(red(q * math.cos(math.radians(a))), red(q * math.sin(math.radians(a)))) for a in ang for q in [r.uniform(75, 100)]]
        return self._path_lineas(p), [np.array(p)]

    def f_estrella(self):
        """Estrella que se cruza a sí misma: con la regla par-impar queda hueca, y con la no nula, llena."""
        n, k = self.r.choice([(5, 2), (7, 3), (8, 3)])
        g0 = self.r.uniform(0, 360)
        p = [(red(100 * math.cos(math.radians(g0 + 360 * k * i / n))), red(100 * math.sin(math.radians(g0 + 360 * k * i / n))))
             for i in range(n)]
        return self._path_lineas(p), [np.array(p)]

    def f_curva(self):
        r, n = self.r, self.r.choice([3, 4, 5])
        g0, pol, ops = r.uniform(0, 360), [], []
        nudos = [(g0 + 360 * i / n, r.uniform(55, 88)) for i in range(n)]
        xy = lambda g, q: (red(q * math.cos(math.radians(g))), red(q * math.sin(math.radians(g))))
        act = xy(*nudos[0])
        ops.append(f"{nums(*act)} m")
        pol.append(np.array([act]))
        for i in range(n):
            (g1, q1), (g2, q2) = nudos[i], nudos[(i + 1) % n]
            g2 += 360 if i == n - 1 else 0
            c1, c2, fin = xy(g1 + 120 / n, q1 * 1.2), xy(g2 - 120 / n, q2 * r.uniform(0.9, 1.3)), xy(g2, q2)
            forma = r.choice("ccvy")
            if forma == "v":
                c1 = act
                ops.append(f"{nums(*c2, *fin)} v")
            elif forma == "y":
                c2 = fin
                ops.append(f"{nums(*c1, *fin)} y")
            else:
                ops.append(f"{nums(*c1, *c2, *fin)} c")
            pol.append(bezier(act, c1, c2, fin))
            act = fin
        return " ".join(ops) + " h", [np.concatenate(pol)]

    def f_hueco(self):
        """Un rectángulo girado con un agujero triangular: recorrido al revés o, con f*, en cualquier sentido."""
        r = self.r
        a, b = red(r.uniform(70, 100)), red(r.uniform(45, 75))
        fuera = np.array([(-a, -b), (a, -b), (a, b), (-a, b)])
        dx, dy = r.uniform(-15, 15), r.uniform(-5, 5)
        dentro = np.array([(red(dx + x), red(dy + y)) for x, y in ((-30, -25), (0, 30), (32, -20))])     # horario
        return f"{nums(-a, -b, 2 * a, 2 * b)} re " + self._path_lineas(dentro), [fuera, dentro]

    def _path_lineas(self, p):
        return f"{nums(*p[0])} m " + " ".join(f"{nums(*q)} l" for q in p[1:]) + " h"

    def forma(self):
        return self.r.choice([self.f_poligono, self.f_poligono, self.f_curva, self.f_curva, self.f_hueco])()

    # -- el sitio de cada elemento
    def sitio(self, cx, cy, radio, espejo=True):
        """Una matriz que lleva el espacio local al círculo de ese centro y radio, girada (y a veces en espejo)."""
        g, k = math.radians(self.r.uniform(0, 360)), radio / 100
        e = -1 if espejo and self.r.random() < 0.4 else 1
        m = tuple(round(v, 5) for v in (k * math.cos(g), k * math.sin(g), -k * e * math.sin(g), k * e * math.cos(g)))
        return m + (red(cx), red(cy))

    def cm(self, m):
        return " ".join(f"{v:.5f}".rstrip("0").rstrip(".") for v in m[:4]) + " " + nums(m[4], m[5]) + " cm"

    def polis(self, polis, m):
        return [aplica(por(m, self.base), p) for p in polis]

    def zona(self, polis, m, par=False):
        return zona(self.polis(polis, m), self.lienzo.w, self.lienzo.h, par)

    def mascara(self, polis, m, par=False):
        z = np.zeros((self.lienzo.h, self.lienzo.w), bool)
        f, c, k = self.zona(polis, m, par)
        z[f:f + k.shape[0], c:c + k.shape[1]] = k
        return z

    # -- los elementos: reciben la matriz de su sitio
    def e_relleno(self, m):
        """Dos formas rellenas, con f, f* o F, una encima de la otra."""
        usados = [self.fondo]
        for i, k in enumerate((1.0, 0.55)):
            path, pol = (self.f_estrella if i == 0 and self.r.random() < 0.4 else self.forma)()
            par = self.r.random() < 0.5
            c = self.color(usados)
            usados.append(c)
            mi = por((k, 0, 0, k, 0, 0), m) if i else m
            self.ops.append(f"q {self.cm(mi)} {self.pon_color(c)} {path} {'f*' if par else self.r.choice(['f', 'f', 'F'])} Q")
            self.lienzo.pinta(self.zona(pol, mi, par), c)

    def _quebrada(self, n):
        """Una polilínea que cruza la zona, con esquinas de 60 a 140 grados."""
        r = self.r
        paso = 180 / (n - 1)
        s = r.choice([-1, 1])
        return [(red(-90 + paso * i), red(s * (-1) ** i * r.uniform(35, 75))) for i in range(n)]

    def e_trazo(self, m):
        """Una quebrada abierta y un polígono cerrado, con sus remates y uniones."""
        r = self.r
        esc = math.hypot(m[0], m[1])
        usados = [self.fondo]
        for cerrado in (True, False):
            c = self.color(usados)
            usados.append(c)
            if cerrado:
                path, pol = self.f_poligono()
                pts = pol[0]
                op = r.choice([path[:-2] + " s", path + " S"])
            else:
                pts = self._quebrada(r.choice([3, 4, 5]))
                op = self._path_lineas(pts)[:-2] + " S"
            ancho, remate, union = red(r.uniform(9, 20)), r.randrange(3), r.randrange(3)
            self.ops.append(f"q {self.cm(m)} {self.pon_color(c, True)} {num(ancho)} w {remate} J {union} j 10 M {op} Q")
            t = contorno_trazo(aplica(por(m, self.base), pts), ancho * esc * self.escala, remate, union, cerrado)
            self.lienzo.pinta(zona(t, self.lienzo.w, self.lienzo.h), c)

    def e_guiones(self, m):
        r = self.r
        k = math.hypot(m[0], m[1]) * self.escala
        usados = [self.fondo]
        for dy in (-62, 0, 62):
            c = self.color(usados)
            usados.append(c)
            pts = [(x, red(y * 0.35 + dy)) for x, y in self._quebrada(r.choice([2, 3, 4]))]
            guion = [red(r.uniform(18, 36)) for _ in range(r.choice([1, 2, 2, 3, 4]))]
            ancho, remate = red(r.uniform(12, 18)), r.choice([0, 0, 1])
            if remate:                          # el remate redondo alarga cada guion un ancho: que queden huecos
                guion = [red(g if i % 2 == 0 and len(guion) % 2 == 0 else g + ancho) for i, g in enumerate(guion)]
            # la fase, menor que la suma: con un número impar de guiones, MuPDF y Poppler la reducen a su manera
            fase = red(r.uniform(0, 0.95 * sum(guion)))
            self.ops.append(f"q {self.cm(m)} {self.pon_color(c, True)} {num(ancho)} w {remate} J 1 j [{nums(*guion)}] {num(fase)} d "
                            f"{self._path_lineas(pts)[:-2]} S Q")
            t = []
            for tramo in partir_guiones(aplica(por(m, self.base), pts), [g * k for g in guion], fase * k):
                t += contorno_trazo(tramo, ancho * k, remate, 1)
            self.lienzo.pinta(zona(t, self.lienzo.w, self.lienzo.h), c)

    # -- texto
    def fuentes(self):
        """La Noto Sans incrustada, como TrueType simple con WinAnsi y como Type0 con Identity-H."""
        if not hasattr(self, "_fuentes"):
            f, prog, largo = fuente()
            k = 1000 / f.upem
            ff = self.obj(f"<< /Length {len(prog)} /Length1 {largo} /Filter /FlateDecode >>\nstream\n".encode() + prog + b"\nendstream")
            tag = "".join(self.r.choice("ABCDEFGHIJKLMNOPQRSTUVWXYZ") for _ in range(6))
            base = f"/{tag}+NotoSans-Regular"
            des = (f"<< /Type /FontDescriptor /FontName {base} /FontBBox [{' '.join(str(round(v * k)) for v in f.bbox)}] "
                   f"/ItalicAngle 0 /Ascent {round(f.ascent * k)} /Descent {round(f.descent * k)} /CapHeight {round(f.cap * k)} "
                   f"/StemV 80 /FontFile2 {ff} 0 R /Flags ")
            anchos = " ".join(str(round(f.avance(f.cmap[u]) * k)) for u in range(32, 127))
            simple = self.obj(f"<< /Type /Font /Subtype /TrueType /BaseFont {base} /FirstChar 32 /LastChar 126 /Widths [{anchos}] "
                              f"/Encoding /WinAnsiEncoding /FontDescriptor {self.obj(des + '32 >>')} 0 R >>")
            gids = sorted({f.cmap[ord(c)] for c in LETRAS_CID})
            cid = self.obj(f"<< /Type /Font /Subtype /CIDFontType2 /BaseFont {base} /CIDSystemInfo << /Registry (Adobe) "
                           f"/Ordering (Identity) /Supplement 0 >> /FontDescriptor {self.obj(des + '4 >>')} 0 R /DW 1000 "
                           f"/W [{' '.join(f'{g} [{round(f.avance(g) * k)}]' for g in gids)}] /CIDToGIDMap /Identity >>")
            t0 = self.obj(f"<< /Type /Font /Subtype /Type0 /BaseFont {base} /Encoding /Identity-H /DescendantFonts [{cid} 0 R] >>")
            self._fuentes = (f"{simple} 0 R", f"{t0} 0 R")
        return self._fuentes

    def ancho_texto(self, texto, cuerpo, tc=0.0, tw=0.0, tz=1.0):
        f = fuente()[0]
        return sum((round(f.avance(f.cmap[ord(c)]) * 1000 / f.upem) / 1000 * cuerpo + tc + (tw if c == " " else 0)) * tz for c in texto)

    def glifos(self, texto, cuerpo, tm, tc=0.0, tw=0.0, tz=1.0, ts=0.0, ajustes=None):
        """Los contornos de una línea de texto (en el espacio de `tm`) y lo que avanza. `ajustes`: {i: número de TJ tras i}."""
        f, x, out = fuente()[0], 0.0, []
        for i, c in enumerate(texto):
            g = f.cmap[ord(c)]
            mg = por((cuerpo * tz / f.upem, 0, 0, cuerpo / f.upem, x, ts), tm)
            out += [aplica(mg, p) for p in f.contornos(g)]
            x += (round(f.avance(g) * 1000 / f.upem) / 1000 * cuerpo + tc + (tw if c == " " else 0)) * tz
            x -= (ajustes or {}).get(i, 0) / 1000 * cuerpo * tz
        return out, x

    @staticmethod
    def cadena(t):
        return "(" + "".join("\\" + c if c in "()\\" else c for c in t) + ")"

    def e_texto(self, m):
        """Tres líneas con la fuente simple: Tj, TJ con ajustes, T* y ', espaciado, escala horizontal y subida."""
        r, c = self.r, self.color([self.fondo])
        n = self.recurso("/Font", self.fuentes()[0])
        lineas = []
        while len(lineas) < 3:
            t = " ".join(r.choice(PALABRAS) for _ in range(r.choice([1, 2])))
            if 7 <= len(t) <= 11:
                lineas.append(t)
        tc, tw, tz = red(r.uniform(0, 1.5)), red(r.uniform(0, 6)), r.choice([80, 90, 100, 115])
        ancho = max(self.ancho_texto(t, 1, 0, 0, tz / 100) for t in lineas)
        cuerpo = red(min(52, (185 - 11 * 1.5 - 6) / ancho))
        salto = red(cuerpo * r.uniform(1.15, 1.4))
        ini = (-92.0, red(salto * 0.75))
        ops = [f"BT {n} {num(cuerpo)} Tf {num(tc)} Tc {num(tw)} Tw {tz} Tz {num(salto)} TL {self.pon_color(c)}",
               r.choice([f"{nums(*ini)} Td", f"1 0 0 1 {nums(*ini)} Tm"])]
        polis = []
        for i, t in enumerate(lineas):
            aj, forma, ts = {}, r.randrange(3), 0.0
            if i:
                ops.append("T*") if forma != 2 else None
            if forma == 1:
                aj = {k: r.randrange(-180, 120) for k in r.sample(range(len(t) - 1), 3)}
                trozos, ult = [], 0
                for k in sorted(aj):
                    trozos.append(self.cadena(t[ult:k + 1]) + str(aj[k]))
                    ult = k + 1
                ops.append(f"[{' '.join(trozos)} {self.cadena(t[ult:])}] TJ")
            elif forma == 2 and i:
                ops.append(f"{self.cadena(t)} '")
            else:
                ts = red(r.uniform(-4, 4))
                ops.append(f"{num(ts)} Ts <{t.encode('latin-1').hex()}> Tj 0 Ts")
            polis += self.glifos(t, cuerpo, (1, 0, 0, 1, ini[0], ini[1] - i * salto), tc, tw, tz / 100, ts, aj)[0]
        self.ops.append(f"q {self.cm(m)} {' '.join(ops)} ET Q")
        self.lienzo.pinta(self.zona(polis, m), c)

    def e_texto_cid(self, m):
        """Letras cirílicas y griegas con la fuente Type0, grandes: rellenas, solo de trazo, o como recorte de unas franjas."""
        r, c = self.r, self.color([self.fondo])
        n = self.recurso("/Font", self.fuentes()[1])
        f = fuente()[0]
        t = "".join(r.choice(LETRAS_CID) for _ in range(4))
        cuerpo = red(min(95, 185 / self.ancho_texto(t, 1)))
        hexa = "".join("%04X" % f.cmap[ord(x)] for x in t)
        x0 = red(-self.ancho_texto(t, cuerpo) / 2)
        for i, y in enumerate((red(cuerpo * 0.15), red(-cuerpo * 0.95))):
            polis = self.glifos(t, cuerpo, (1, 0, 0, 1, x0, y))[0]
            modo = (0, r.choice([1, 7]))[i]
            ini = f"q {self.cm(m)}"
            fin = f"BT {n} {num(cuerpo)} Tf {modo} Tr {nums(x0, y)} Td <{hexa}> Tj ET"
            if modo == 0:
                self.ops.append(f"{ini} {self.pon_color(c)} {fin} Q")
                self.lienzo.pinta(self.zona(polis, m), c)
            elif modo == 1:
                ancho = red(cuerpo * 0.045)
                self.ops.append(f"{ini} {self.pon_color(c, True)} {num(ancho)} w 1 j {fin} Q")
                k = math.hypot(m[0], m[1]) * self.escala
                tr = []
                for p in self.polis(polis, m):
                    q = [p[0]] + [b for a, b in zip(p, p[1:]) if np.hypot(*(b - a)) > 1e-6]
                    q = q[:-1] if np.hypot(*(q[0] - q[-1])) <= 1e-6 else q
                    tr += contorno_trazo(q, ancho * k, 0, 1, True)
                self.lienzo.pinta(zona(tr, self.lienzo.w, self.lienzo.h), c)
            else:
                c2 = self.color([self.fondo, c])
                rec = self.mascara(polis, m)
                self.ops.append(f"{ini} {fin} {self._franjas([c, c2], m, rec, y - cuerpo * 0.3, y + cuerpo)} Q")

    def _franjas(self, colores, m, recorte, y0=-100, y1=100, n=6):
        ops = []
        for i in range(n):
            a, b = red(y0 + (y1 - y0) * i / n), red(y0 + (y1 - y0) * (i + 1) / n)
            c = colores[i % len(colores)]
            ops.append(f"{self.pon_color(c)} {nums(-110, a, 220, b - a)} re f")
            self.lienzo.pinta(self.zona([np.array([(-110, a), (110, a), (110, b), (-110, b)])], m), c, recorte=recorte)
        return " ".join(ops)

    # -- degradados
    def _funcion(self, colores):
        """La función de 0 a 1 que pasa por esos colores, como tipo 2, 3 o 0, y la misma en numpy."""
        n = len(colores) - 1
        if self.r.random() < 0.3:               # muestreada, con las muestras en los colores
            datos = bytes(round(v * 255) for c in colores for v in c)
            colores = [tuple(round(v * 255) / 255 for v in c) for c in colores]
            txt = f"{self.flujo(f'/FunctionType 0 /Domain [0 1] /Range [0 1 0 1 0 1] /Size [{n + 1}] /BitsPerSample 8', datos)} 0 R"
            cortes = [i / n for i in range(n + 1)]
        else:
            t2 = [f"<< /FunctionType 2 /Domain [0 1] /C0 [{nums(*a)}] /C1 [{nums(*b)}] /N 1 >>" for a, b in zip(colores, colores[1:])]
            if n == 1:
                txt, cortes = t2[0], [0, 1]
            else:
                cortes = [0] + sorted(red(i / n + self.r.uniform(-0.1, 0.1)) for i in range(1, n)) + [1]
                txt = (f"<< /FunctionType 3 /Domain [0 1] /Functions [{' '.join(t2)}] /Bounds [{nums(*cortes[1:-1])}] "
                       f"/Encode [{' '.join(['0 1'] * n)}] >>")
        return txt, lambda t: np.stack([np.interp(t, cortes, [c[k] for c in colores]) for k in range(3)], -1).astype(np.float32)

    def _colores_degradado(self):
        cs = [self.color([self.fondo])]
        for _ in range(self.r.choice([1, 2])):
            cs.append(self.color([cs[-1]]))
        return cs

    def _sombra(self, m, dic, color):
        """Pinta la forma con el sombreado, con `sh` dentro de un recorte o como patrón (con la matriz en la /Matrix)."""
        path, pol = self.forma()
        if self.r.random() < 0.5:
            n = self.recurso("/Shading", dic)
            self.ops.append(f"q {self.cm(m)} {path} W n {n} sh Q")
        else:
            mt = " ".join(f"{v:.5f}" for v in m[:4]) + " " + nums(m[4], m[5])
            n = self.recurso("/Pattern", f"<< /Type /Pattern /PatternType 2 /Matrix [{mt}] /Shading {dic} >>")
            self.ops.append(f"q {self.cm(m)} /Pattern cs {n} scn {path} f Q")
        self.lienzo.pinta(self.zona(pol, m), color)

    def e_axial(self, m):
        r = self.r
        g = math.radians(r.uniform(0, 360))
        q = red(r.uniform(60, 90))
        x0, y0, x1, y1 = (red(v) for v in (-q * math.cos(g), -q * math.sin(g), q * math.cos(g), q * math.sin(g)))
        txt, f = self._funcion(self._colores_degradado())
        inv = inversa(por(m, self.base))

        def color(x, y):
            u, v = inv[0] * x + inv[2] * y + inv[4], inv[1] * x + inv[3] * y + inv[5]
            t = ((u - x0) * (x1 - x0) + (v - y0) * (y1 - y0)) / ((x1 - x0) ** 2 + (y1 - y0) ** 2)
            return f(np.clip(t, 0, 1)), 1.0
        self._sombra(m, f"<< /ShadingType 2 /ColorSpace /DeviceRGB /Coords [{nums(x0, y0, x1, y1)}] /Extend [true true] "
                        f"/Function {txt} >>", color)

    def e_radial(self, m):
        """Dos círculos, el primero dentro del segundo y descentrado, extendidos."""
        r = self.r
        r1, r0 = red(r.uniform(70, 100)), red(r.uniform(5, 20))
        x0, y0 = red(r.uniform(-25, 25)), red(r.uniform(-25, 25))
        txt, f = self._funcion(self._colores_degradado())
        inv = inversa(por(m, self.base))

        def color(x, y):
            u, v = inv[0] * x + inv[2] * y + inv[4] - x0, inv[1] * x + inv[3] * y + inv[5] - y0
            # |(u, v) - t·d| = r0 + t·dr, con d = -(x0, y0): la raíz mayor
            dx, dy, dr = -x0, -y0, r1 - r0
            a = dx * dx + dy * dy - dr * dr
            b = u * dx + v * dy + r0 * dr
            c = u * u + v * v - r0 * r0
            t = (b - np.sqrt(np.maximum(0, b * b - a * c))) / a
            return f(np.clip(t, 0, 1)), 1.0
        self._sombra(m, f"<< /ShadingType 3 /ColorSpace /DeviceRGB /Coords [{nums(x0, y0, r0, 0, 0, r1)}] /Extend [true true] "
                        f"/Function {txt} >>", color)

    # -- imágenes
    def e_imagen(self, m):
        """Una imagen suave (cualquier filtro al ampliarla da casi lo mismo): RGB, gris o con paleta, y a veces con /SMask."""
        r = self.r
        n, alto = r.randrange(56, 73), r.randrange(40, 57)
        y, x = np.mgrid[:alto, :n]
        x, y = (x + 0.5) / n, (y + 0.5) / alto

        def onda():
            fx, fy, f0 = r.uniform(-1.3, 1.3), r.uniform(-1.3, 1.3), r.uniform(0, 1)
            return 0.5 + 0.5 * np.sin(2 * math.pi * (fx * x + fy * y + f0))
        clase = r.choice(["rgb", "rgb", "gris", "paleta"])
        if clase == "rgb":
            pix = np.stack([np.round(255 * onda()) for _ in range(3)], -1).astype(np.uint8)
            datos, canales, espacio = pix, 3, "/DeviceRGB"
            col = pix / 255
        elif clase == "gris":
            datos = np.round(255 * onda()).astype(np.uint8)
            canales, espacio, col = 1, "/DeviceGray", np.repeat(datos[..., None] / 255, 3, -1)
        else:                                   # la paleta, un degradado: los índices vecinos se parecen
            a, b = (np.array(self.color([self.fondo])) for _ in range(2))
            pal = np.round(255 * (a + (b - a) * np.arange(256)[:, None] / 255)).astype(np.uint8)
            datos = np.round(255 * onda()).astype(np.uint8)
            canales, espacio, col = 1, f"[/Indexed /DeviceRGB 255 <{pal.tobytes().hex()}>]", pal[datos] / 255
        dic = f"/Type /XObject /Subtype /Image /Width {n} /Height {alto} /BitsPerComponent 8 /ColorSpace {espacio}"
        alfa = None
        if r.random() < 0.4:
            alfa = np.round(255 * (0.25 + 0.75 * onda())).astype(np.uint8)
            dic += (f" /SMask {self.flujo(f'/Type /XObject /Subtype /Image /Width {n} /Height {alto} /BitsPerComponent 8 /ColorSpace /DeviceGray', alfa.tobytes())} 0 R")
        filas = datos.reshape(alto, -1)
        modo = r.randrange(3)
        if modo == 0:
            o = self.flujo(dic, filas.tobytes())
        elif modo == 1:                         # predictor PNG, con un filtro distinto en cada fila
            crudo, ant = bytearray(), np.zeros(filas.shape[1], int)
            for fila in filas.astype(int):
                izq = np.concatenate([np.zeros(canales, int), fila[:-canales]])
                k = r.randrange(4)
                pred = [0, izq, ant, (izq + ant) // 2][k]
                crudo += bytes([k]) + ((fila - pred) & 255).astype(np.uint8).tobytes()
                ant = fila
            d = zlib.compress(bytes(crudo))
            o = self.obj(f"<< {dic} /Filter /FlateDecode /DecodeParms << /Predictor 15 /Colors {canales} /Columns {n} >> "
                         f"/Length {len(d)} >>\nstream\n".encode("latin-1") + d + b"\nendstream")
        else:
            d = base64.a85encode(zlib.compress(filas.tobytes())) + b"~>"
            o = self.obj(f"<< {dic} /Filter [/ASCII85Decode /FlateDecode] /Length {len(d)} >>\nstream\n".encode("latin-1") + d + b"\nendstream")
        a, b = red(r.uniform(80, 100)), red(r.uniform(55, 80))
        mi = por((2 * a, 0, 0, 2 * b, -a, -b), m)
        self.ops.append(f"q {self.cm(m)} {nums(2 * a, 0, 0, 2 * b, -a, -b)} cm {self.recurso('/XObject', f'{o} 0 R')} Do Q")
        inv = inversa(por(mi, self.base))

        def color(x, y):
            u = (inv[0] * x + inv[2] * y + inv[4]) * n - 0.5
            v = (1 - (inv[1] * x + inv[3] * y + inv[5])) * alto - 0.5
            u, v = np.clip(u, 0, n - 1.001), np.clip(v, 0, alto - 1.001)
            i, j = v.astype(int), u.astype(int)
            p, q = (v - i)[..., None], (u - j)[..., None]

            def lee(t):
                return (1 - p) * ((1 - q) * t[i, j] + q * t[i, j + 1]) + p * ((1 - q) * t[i + 1, j] + q * t[i + 1, j + 1])
            return lee(col).astype(np.float32), 1.0 if alfa is None else lee(alfa[..., None] / 255)[..., 0].astype(np.float32)
        self.lienzo.pinta(self.zona([np.array([(0, 0), (1, 0), (1, 1), (0, 1)])], mi), color)

    # -- transparencia
    def _gs(self, rec=None, **k):
        partes = [f"/{c} {v if isinstance(v, str) else num(v)}" for c, v in k.items()]
        return self.recurso("/ExtGState", f"<< /Type /ExtGState {' '.join(partes)} >>", rec)

    def _tres(self):
        """Tres sitios que se pisan, dentro de la zona."""
        g0 = self.r.uniform(0, 360)
        return [(0.62, 0, 0, 0.62, red(36 * math.cos(math.radians(g0 + g))), red(36 * math.sin(math.radians(g0 + g)))) for g in (0, 120, 240)]

    def e_alfa(self, m):
        """Tres formas translúcidas, con distintos modos de fusión."""
        r, modos = self.r, self.r.sample(["Normal", "Multiply", "Darken", "Difference"], 2)
        modos.append(r.choice(["Screen", "Lighten", "Normal"]))         # sobre el fondo claro casi no se ven: el último, encima
        cs = [self.fondo]
        for mi, modo in zip(self._tres(), modos):
            path, pol = self.forma()
            c, a = self.color(cs), red(r.uniform(0.55, 1))
            cs.append(c)
            mt = por(mi, m)
            g = self._gs(ca=a, BM="/" + modo)
            self.ops.append(f"q {g} gs {self.cm(mt)} {self.pon_color(c)} {path} f Q")
            self.lienzo.pinta(self.zona(pol, mt), c, a, modo)

    def _form(self, contenido, rec, m=(1, 0, 0, 1, 0, 0), caja=(-110, -110, 110, 110), grupo=""):
        mt = f" /Matrix [{' '.join(f'{v:.5f}' for v in m[:4])} {nums(m[4], m[5])}]" if m != (1, 0, 0, 1, 0, 0) else ""
        return self.flujo(f"/Type /XObject /Subtype /Form /BBox [{nums(*caja)}]{mt}{grupo} /Resources << {self.dicc_recursos(rec)} >>", contenido)

    def e_grupo(self, m):
        """Un grupo de transparencia aislado: tres formas opacas que se pisan y el conjunto, translúcido (no cada una)."""
        r, rec, ops = self.r, {}, []
        capa = Lienzo(self.lienzo.w, self.lienzo.h)
        cs = [self.fondo]
        for mi in self._tres():
            path, pol = self.forma()
            c = self.color(cs)
            cs.append(c)
            ops.append(f"q {self.cm(mi)} {self.pon_color(c, rec=rec)} {path} f Q")
            capa.pinta(self.zona(pol, por(mi, m)), c)
        o = self._form(" ".join(ops), rec, grupo=" /Group << /S /Transparency /CS /DeviceRGB /I true >>")
        a, modo = red(r.uniform(0.45, 0.7)), r.choice(["Normal", "Normal", "Multiply"])
        self.ops.append(f"q {self._gs(ca=a, BM='/' + modo)} gs {self.cm(m)} {self.recurso('/XObject', f'{o} 0 R')} Do Q")
        self.lienzo.grupo(capa, a, modo)

    def e_mascara(self, m):
        """Una forma a través de una máscara de luminosidad: un degradado de gris y, encima, un agujero negro."""
        c = self.color([self.fondo])
        path, pol = self.forma()
        rec = {}
        n = self.recurso("/Shading", "<< /ShadingType 2 /ColorSpace /DeviceGray /Coords [-90 0 90 0] /Extend [true true] /Function "
                         "<< /FunctionType 2 /Domain [0 1] /C0 [0.15] /C1 [1] /N 1 >> >>", rec)
        path2, pol2 = self.f_poligono()
        mi = (0.4, 0, 0, 0.4, red(self.r.uniform(-20, 20)), red(self.r.uniform(-20, 20)))
        # la máscara se coloca con la CTM que hay al hacer gs
        dibujo = f"{n} sh 0 g q {self.cm(mi)} {path2} f Q"
        gris = " /Group << /S /Transparency /CS /DeviceGray /I true >>"
        if self.i % 2:                          # en las coordenadas de la página, que es lo que escriben casi todos los programas
            x, y = m[4], m[5]
            k = 160 * math.hypot(m[0], m[1])
            o = self._form(f"q {self.cm(m)} {nums(-110, -110, 220, 220)} re W n {dibujo} Q", rec, caja=(red(x - k), red(y - k), red(x + k), red(y + k)), grupo=gris)
        else:                                   # o en las del elemento, ya giradas
            o = self._form(dibujo, rec, grupo=gris)
        g = self._gs(SMask=f"<< /Type /Mask /S /Luminosity /G {o} 0 R >>")
        self.ops.append(f"q {g} gs {self.cm(m)} {self.pon_color(c)} {path} f Q" if self.i % 2 else
                        f"q {self.cm(m)} {g} gs {self.pon_color(c)} {path} f Q")
        inv = inversa(por(m, self.base))
        y, x = np.mgrid[:self.lienzo.h, :self.lienzo.w] + 0.5
        u, v = inv[0] * x + inv[2] * y + inv[4], inv[1] * x + inv[3] * y + inv[5]
        lum = np.where((abs(u) <= 110) & (abs(v) <= 110), 0.15 + 0.85 * np.clip((u + 90) / 180, 0, 1), 0)
        lum[self.mascara(pol2, por(mi, m))] = 0
        self.lienzo.pinta(self.zona(pol, m), c, lum.astype(np.float32))

    # -- estructura del dibujo
    def e_recorte(self, m):
        """Dos recortes, uno dentro de otro (con W y W*), y franjas de colores a través de los dos."""
        r = self.r
        p1, q1 = self.f_estrella() if r.random() < 0.5 else self.forma()
        p2, q2 = self.f_curva()
        par = r.random() < 0.5
        rec = self.mascara(q1, m, par) & self.mascara(q2, m)
        cs = [self.color([self.fondo])]
        cs.append(self.color([self.fondo, cs[0]]))
        self.ops.append(f"q {self.cm(m)} {p1} {'W*' if par else 'W'} n {p2} W n {self._franjas(cs, m, rec)} Q")

    def e_form(self, m):
        """Un Form con /Matrix y con una /BBox que recorta, dentro de otro, usado tres veces en sitios distintos."""
        r = self.r
        path, pol = self.f_curva() if r.random() < 0.5 else self.f_poligono()
        esc = (0.6, 0, 0, 0.6, 0, 0)
        c1, c2 = self.color([self.fondo]), None
        c2 = self.color([self.fondo, c1])
        caja = [red(v) for v in (r.uniform(-70, -45), r.uniform(-70, -45), r.uniform(45, 70), r.uniform(45, 70))]
        rec, rec2 = {}, {}
        g = math.radians(r.uniform(0, 360))
        mf = tuple(round(v, 5) for v in (math.cos(g), math.sin(g), -math.sin(g), math.cos(g))) + (red(r.uniform(-8, 8)), red(r.uniform(-8, 8)))
        dentro = self._form(f"{self.pon_color(c1, rec=rec)} {nums(-110, -110, 220, 220)} re f {self.pon_color(c2, rec=rec)} "
                            f"{self.cm(esc)} {path} f", rec, mf, caja)
        fuera = self._form(f"q {self.recurso('/XObject', f'{dentro} 0 R', rec2)} Do Q", rec2)
        n = self.recurso("/XObject", f"{fuera} 0 R")
        x0, y0, x1, y1 = caja
        rect = np.array([(x0, y0), (x1, y0), (x1, y1), (x0, y1)])
        ops = []
        for mi in self._tres():
            mt = por(mi, m)
            ops.append(f"q {self.cm(mt)} {n} Do Q")
            mm = por(mf, mt)
            z = self.mascara([rect], mm)
            self.lienzo.pinta(self.zona([rect], mm), c1)
            self.lienzo.pinta(self.zona(pol, por(esc, mm)), c2, recorte=z)
        self.ops.append(" ".join(ops))

    def e_mosaico(self, m):
        """Una forma rellena con un patrón de mosaico, con color o sin él, que repite un triángulo y un cuadrado."""
        r = self.r
        path, pol = self.forma()
        k = math.hypot(m[0], m[1])
        paso = [red(r.uniform(42, 58) * k) for _ in range(2)]
        g = math.radians(r.uniform(0, 90))
        mp = tuple(round(v, 5) for v in (math.cos(g), math.sin(g), -math.sin(g), math.cos(g))) + (red(m[4] + r.uniform(-20, 20)), red(m[5] + r.uniform(-20, 20)))    # cerca: Poppler redondea la celda al píxel
        tri = [(red(paso[0] * u), red(paso[1] * v)) for u, v in ((0.05, 0.06), (0.6, 0.1), (0.25, 0.85))]
        cua = [red(v) for v in (paso[0] * 0.6, paso[1] * 0.5, paso[0] * 0.34, paso[1] * 0.42)]
        c1 = self.color([self.fondo])
        c2 = self.color([self.fondo, c1])
        sin = r.random() < 0.4
        rec = {}
        t, q = self._path_lineas(tri), nums(*cua) + " re"
        cont = f"{t} f {q} f" if sin else f"{self.pon_color(c1, rec=rec)} {t} f {self.pon_color(c2, rec=rec)} {q} f"
        o = self.flujo(f"/Type /Pattern /PatternType 1 /PaintType {2 if sin else 1} /TilingType 1 /BBox [0 0 {nums(*paso)}] /XStep {num(paso[0])} "
                       f"/YStep {num(paso[1])} /Matrix [{' '.join(f'{v:.5f}' for v in mp[:4])} {nums(*mp[4:])}] /Resources << {self.dicc_recursos(rec)} >>", cont)
        n = self.recurso("/Pattern", f"{o} 0 R")
        if sin:
            cs = self.recurso("/ColorSpace", "[/Pattern /DeviceRGB]")
            pon = f"{cs} cs {nums(*c1)} {n} scn"
            c2 = c1
        else:
            pon = f"/Pattern cs {n} scn"
        self.ops.append(f"q {pon} {self.cm(m)} {path} f Q")
        rec = self.mascara(pol, m)
        esq = aplica(inversa(por(mp, self.base)), aplica(por(m, self.base), [(-100, -100), (100, -100), (100, 100), (-100, 100)]))
        i0, i1 = math.floor(esq[:, 0].min() / paso[0]) - 1, math.ceil(esq[:, 0].max() / paso[0]) + 1
        j0, j1 = math.floor(esq[:, 1].min() / paso[1]) - 1, math.ceil(esq[:, 1].max() / paso[1]) + 1
        for base, c in ((np.array(tri), c1), (np.array([(cua[0], cua[1]), (cua[0] + cua[2], cua[1]), (cua[0] + cua[2], cua[1] + cua[3]),
                                                        (cua[0], cua[1] + cua[3])]), c2)):
            polis = [base + (i * paso[0], j * paso[1]) for i in range(i0, i1) for j in range(j0, j1)]
            self.lienzo.pinta(self.zona([_derecho(p) for p in polis], mp), c, recorte=rec)

    def e_tabla(self, m):
        """Una tabla: celdas de colores, líneas finas (de más de un píxel) y un número en cada celda."""
        r = self.r
        nx, ny = r.choice([3, 4]), r.choice([4, 5])
        xs = [red(-92 + 184 * i / nx) for i in range(nx + 1)]
        ys = [red(-70 + 140 * i / ny) for i in range(ny + 1)]
        c1, c2 = self.color(claro=True), self.color(claro=True)
        tinta = self.color([self.fondo, c1, c2])
        ops = [f"q {self.cm(m)}"]
        rec = lambda a, b, c, d: np.array([(a, b), (c, b), (c, d), (a, d)])
        for c, k in ((c1, 0), (c2, 1)):
            celdas = [(xs[0], ys[j], xs[-1], ys[j + 1]) for j in range(ny) if j % 2 == k]
            ops.append(f"{self.pon_color(c)} " + " ".join(f"{nums(a, b, x - a, y - b)} re" for a, b, x, y in celdas) + " f")
            self.lienzo.pinta(self.zona([rec(*z) for z in celdas], m), c)
        k = math.hypot(m[0], m[1]) * self.escala
        ancho = red(max(1.4, 1.5 * MUESTRAS / k))
        lin = [((x, ys[0]), (x, ys[-1])) for x in xs] + [((xs[0], y), (xs[-1], y)) for y in ys]
        ops.append(f"{self.pon_color(tinta, True)} {num(ancho)} w 2 J " + " ".join(f"{nums(*a)} m {nums(*b)} l" for a, b in lin) + " S")
        t = [q for a, b in lin for q in contorno_trazo(aplica(por(m, self.base), [a, b]), ancho * k, 2, 0)]
        self.lienzo.pinta(zona(t, self.lienzo.w, self.lienzo.h), tinta)
        n, cuerpo = self.recurso("/Font", self.fuentes()[0]), red(140 / ny * 0.62)
        polis, act = [], (0.0, 0.0)
        ops.append(f"{self.pon_color(tinta)} BT {n} {num(cuerpo)} Tf")
        for j in range(ny):
            for i in range(nx):
                s = str(r.randrange(10, 1000)) if nx == 3 else str(r.randrange(10, 100))
                p = (red(xs[i + 1] - 5 - self.ancho_texto(s, cuerpo)), red(ys[j] + 140 / ny * 0.28))
                ops.append(f"{nums(p[0] - act[0], p[1] - act[1])} Td {self.cadena(s)} Tj")
                act = (act[0] + red(p[0] - act[0]), act[1] + red(p[1] - act[1]))
                polis += self.glifos(s, cuerpo, (1, 0, 0, 1, *act))[0]
        self.ops.append(" ".join(ops) + " ET Q")
        self.lienzo.pinta(self.zona(polis, m), tinta)

    # -- lo que un visor suele llevar por una ruta aparte: muchas repeticiones, contenidos largos, imágenes grandes
    def e_trama(self, m):
        """Una forma de color y, encima, la misma rellena con una trama fina (cuadros, rayas o rejilla) que deja ver el
        color. La celda mide 4 u 8 píxeles justos, y ella y sus marcas caen en píxeles enteros: con medidas partidas cada
        motor suaviza los bordes a su manera, y en una celda tan pequeña eso cambia el color de toda la forma."""
        r = self.r
        path, pol = self.forma()
        px = MUESTRAS / self.escala             # puntos por píxel
        c1 = self.color([self.fondo])
        c2 = self.color([self.fondo, c1])
        z = self.zona(pol, m)
        self.ops.append(f"q {self.cm(m)} {self.pon_color(c1)} {path} f Q")
        self.lienzo.pinta(z, c1)
        clase = self.vez % 3                    # las celdas de 4, solo con cuadros: Poppler deforma las rayas tan juntas
        n = r.choice([4, 8]) if clase == 0 else 8
        paso, inv = n * px, inversa(self.base)
        sx, sy = (round((m[4 + k] + r.uniform(-9, 9)) / px) for k in (0, 1))    # el origen, en una esquina de píxel
        x0, y0 = (red(o + s * px) for o, s in zip(aplica(inv, [(0, 0)])[0], (sx, sy)))
        rec = {}
        if clase == 0:                          # un cuadro, o dos en ajedrez
            lado = {4: 2, 8: r.choice([4, 5])}[n]
            ajedrez = lado * 2 == n and r.random() < 0.5
            u0, v0 = (0, 0) if ajedrez else (r.randrange(n - lado + 1), r.randrange(n - lado + 1))
            esq = [(u0, v0)] + ([(lado, lado)] if ajedrez else [])
            cont = self.pon_color(c2, rec=rec) + "".join(
                " " + self._path_lineas([(a * px, b * px), ((a + lado) * px, b * px), ((a + lado) * px, (b + lado) * px), (a * px, (b + lado) * px)])
                for a, b in esq) + " f"

            def dentro(u, v):
                return functools.reduce(np.logical_or, [(u > a) & (u < a + lado) & (v > b) & (v < b + lado) for a, b in esq])
        else:                                   # rayas o rejilla, rellenas: Ghostscript deja un halo blanco alrededor de los trazos
            w = r.choice([3, 4]) if clase == 1 else r.choice([2, 3])
            a, de_pie = r.randrange(n - w + 1), r.random() < 0.5
            lin = [f"{nums(a * px, 0, w * px, paso)} re", f"{nums(0, a * px, paso, w * px)} re"]
            lin = lin if clase == 2 else [lin[0 if de_pie else 1]]
            cont = f"{self.pon_color(c2, rec=rec)} {' '.join(lin)} f"
            du, dv = lambda u, v: (u > a) & (u < a + w), lambda u, v: (v > a) & (v < a + w)
            dentro = (lambda u, v: du(u, v) | dv(u, v)) if clase == 2 else du if de_pie else dv
        o = self.flujo(f"/Type /Pattern /PatternType 1 /PaintType 1 /TilingType 1 /BBox [0 0 {nums(paso, paso)}] /XStep {num(paso)} /YStep {num(paso)} "
                       f"/Matrix [1 0 0 1 {nums(x0, y0)}] /Resources << {self.dicc_recursos(rec)} >>", cont)
        self.ops.append(f"q /Pattern cs {self.recurso('/Pattern', f'{o} 0 R')} scn {self.cm(m)} {path} f Q")

        def color(x, y):
            u, v = inv[0] * x + inv[2] * y + inv[4] - x0, inv[1] * x + inv[3] * y + inv[5] - y0
            return np.asarray(c2, np.float32), dentro(u / px % n, v / px % n).astype(np.float32)
        self.lienzo.pinta(z, color)

    def e_puntos(self, m):
        """Líneas de puntos: guiones de longitud cero con remate redondo (ISO 32000-1, 8.4.3.3 y 8.4.3.6).
        Con remate cuadrado no: hay motores maduros que no los pintan, y con un segmento sin dirección la norma no es tajante."""
        r = self.r
        k = math.hypot(m[0], m[1]) * self.escala
        usados = [self.fondo]
        for dy in (-62, 0, 62):
            c = self.color(usados)
            usados.append(c)
            pts = [(x, red(y * 0.35 + dy)) for x, y in self._quebrada(r.choice([2, 3, 4]))]
            ancho = red(r.uniform(16, 22))
            hueco = red(ancho * r.uniform(1.4, 1.9))
            fase = red(r.uniform(0.1, 0.9) * hueco)
            self.ops.append(f"q {self.cm(m)} {self.pon_color(c, True)} {num(ancho)} w 1 J 1 j [0 {num(hueco)}] {num(fase)} d "
                            f"{self._path_lineas(pts)[:-2]} S Q")
            t, falta = [], (hueco - fase) * k
            q = aplica(por(m, self.base), pts)
            for a, b in zip(q, q[1:]):
                largo = float(np.hypot(*(b - a)))
                d, x = (b - a) / largo, falta
                while x < largo:
                    t.append(_disco(a + d * x, ancho * k / 2))
                    x += hueco * k
                falta = x - largo
            self.lienzo.pinta(zona([_derecho(p) for p in t], self.lienzo.w, self.lienzo.h), c)

    def e_heredado(self, m):
        """Un símbolo que no dice su color: un Form (en la mitad de las páginas, además, grupo aislado) que rellena y traza
        con el color, el grosor y las uniones de quien lo llama, usado tres veces con colores distintos."""
        r = self.r
        path, pol = self.f_curva() if r.random() < 0.5 else self.f_poligono()
        pts = self._quebrada(r.choice([3, 4]))
        grupo = " /Group << /S /Transparency /CS /DeviceRGB /I true >>" if self.vez % 2 else ""
        o = self._form(f"{path} f {self._path_lineas(pts)[:-2]} S", {}, grupo=grupo)
        n = self.recurso("/XObject", f"{o} 0 R")
        usados = [self.fondo]
        for mi in self._tres():
            mt = por(mi, m)
            c1 = self.color(usados[:1] + usados[-2:])
            c2 = self.color([self.fondo, c1])
            usados += [c1, c2]
            ancho, remate, union = red(r.uniform(16, 26)), r.randrange(3), r.randrange(3)
            self.ops.append(f"q {self.pon_color(c1)} {self.pon_color(c2, True)} {num(ancho)} w {remate} J {union} j 10 M {self.cm(mt)} {n} Do Q")
            self.lienzo.pinta(self.zona(pol, mt), c1)
            tr = contorno_trazo(aplica(por(mt, self.base), pts), ancho * math.hypot(mt[0], mt[1]) * self.escala, remate, union)
            self.lienzo.pinta(zona(tr, self.lienzo.w, self.lienzo.h), c2)

    def e_fusion(self, m):
        """Una forma y, encima, un Form largo que no es grupo: sus doce piezas se funden de una en una con la página."""
        r, rec, ops = self.r, {}, []
        c = self.color([self.fondo])
        path, pol = self.forma()
        self.ops.append(f"q {self.cm(m)} {self.pon_color(c)} {path} f Q")
        self.lienzo.pinta(self.zona(pol, m), c)
        modos = ["Multiply", "Difference", "Darken", "Screen", "Lighten", "Multiply"]
        r.shuffle(modos)
        g0 = r.uniform(0, 360)
        for n in range(12):
            q, g = (30, 68)[n % 2] + r.uniform(-8, 8), math.radians(g0 + 30 * n)
            mi = (0.36, 0, 0, 0.36, red(q * math.cos(g)), red(q * math.sin(g)))
            p, pl = self.forma()
            modo, a, c2 = modos[n % 6], red(r.uniform(0.7, 1)), self.color([self.fondo, c])
            ops.append(f"q {self._gs(rec, ca=a, BM='/' + modo)} gs {self.cm(mi)} {self.pon_color(c2, rec=rec)} {p} f Q")
            self.lienzo.pinta(self.zona(pl, por(mi, m)), c2, a, modo)
        self.ops.append(f"q {self.cm(m)} {self.recurso('/XObject', f'{self._form(chr(10).join(ops), rec)} 0 R')} Do Q")

    def e_funcion(self, m):
        """Un sombreado de función (tipo 1) con un programa PostScript de cuentas enteras: el azul lleva un `if` por eje y
        una cadena larga de `mul`, `add` y `and` o `mod`; el rojo y el verde, lisos. Su /Domain es menor que el de la función:
        fuera no se pinta."""
        r = self.r
        while True:
            pasos = [(r.choice([5, 9, 13, 21, 37]), r.randrange(1, 99), r.random() < 0.5) for _ in range(r.randrange(40, 120))]
            ini, val = r.randrange(200), []
            for n in range(4):
                v = ini + n
                for a, b, _ in pasos:
                    v = (v * a + b) % 256
                val.append(v / 255)
            if min(abs(a - b) for i, a in enumerate(val) for b in val[:i]) > 0.18:
                break
        cx, cy = red(r.uniform(0.42, 0.58)), red(r.uniform(0.42, 0.58))
        r0, r1, g0, g1 = red(r.uniform(0, 0.3)), red(r.uniform(0.5, 0.7)), red(r.uniform(0.7, 1)), red(-r.uniform(0.4, 0.7))
        cadena = " ".join(f"{a} mul {b} add " + ("255 and" if y else "256 mod") for a, b, y in pasos)
        prog = (f"{{ 2 copy {num(cy)} gt {{ 2 }} {{ 0 }} ifelse exch {num(cx)} gt {{ 1 }} {{ 0 }} ifelse add {ini} add {cadena} 255 div "
                f"3 1 roll {num(g1)} mul {num(g0)} add exch {num(r1)} mul {num(r0)} add 3 1 roll exch }}")
        fn = self.flujo("/FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1]", prog)
        a, b, c, d = (red(v) for v in (r.uniform(0.08, 0.2), r.uniform(0.8, 0.92), r.uniform(0.08, 0.2), r.uniform(0.8, 0.92)))
        ms = (210, 0, 0, 210, -105, -105)       # del dominio al espacio del elemento
        n = self.recurso("/Shading", f"<< /ShadingType 1 /ColorSpace /DeviceRGB /Domain [{nums(a, b, c, d)}] /Matrix [{nums(*ms)}] /Function {fn} 0 R >>")
        path, pol = self.forma()
        self.ops.append(f"q {self.cm(m)} {path} W n {n} sh Q")
        inv = inversa(por(por(ms, m), self.base))

        def color(x, y):
            u, v = inv[0] * x + inv[2] * y + inv[4], inv[1] * x + inv[3] * y + inv[5]
            azul = np.array(val)[(u > cx) + 2 * (v > cy)]
            rgb = np.stack([np.clip(r0 + r1 * u, 0, 1), np.clip(g0 + g1 * v, 0, 1), azul], -1).astype(np.float32)
            return rgb, ((u >= a) & (u <= b) & (v >= c) & (v <= d)).astype(np.float32)
        self.lienzo.pinta(self.zona(pol, m), color)

    def e_escaneo(self, m):
        """Un escaneo de más de 64 megapíxeles (un A3 a 600 ppp), en JPEG o en Flate, colocado como cualquier imagen."""
        r = self.r
        ancho, alto = (8 * r.randrange(1050, 1150) for _ in range(2))
        ondas = tuple(tuple(r.uniform(-0.9, 0.9) for _ in range(3)) for _ in range(3))
        jpg = self.vez % 2 == 0
        datos, col = _escaneo(ancho, alto, ondas, jpg)
        o = self.obj(f"<< /Type /XObject /Subtype /Image /Width {ancho} /Height {alto} /BitsPerComponent 8 /ColorSpace /DeviceRGB "
                     f"/Filter /{'DCT' if jpg else 'Flate'}Decode /Length {len(datos)} >>\nstream\n".encode() + datos + b"\nendstream")
        a, b = red(r.uniform(80, 100)), red(r.uniform(60, 80))
        mi = por((2 * a, 0, 0, 2 * b, -a, -b), m)
        self.ops.append(f"q {self.cm(m)} {nums(2 * a, 0, 0, 2 * b, -a, -b)} cm {self.recurso('/XObject', f'{o} 0 R')} Do Q")
        inv = inversa(por(mi, self.base))

        def color(x, y):
            u, v = inv[0] * x + inv[2] * y + inv[4], 1 - (inv[1] * x + inv[3] * y + inv[5])
            nb, nx = col.shape[:2]
            return col[np.clip((v * nb).astype(int), 0, nb - 1), np.clip((u * nx).astype(int), 0, nx - 1)], 1.0
        self.lienzo.pinta(self.zona([np.array([(0, 0), (1, 0), (1, 1), (0, 1)])], mi), color)

    # -- lo que las rutas rápidas dan por hecho: que la celda es sencilla, que el /Domain es [0 1], que nadie usa la /BBox...
    def e_celda(self, m):
        """Una forma rellena con un patrón de celda menos sencilla: con un agujero, con cien motivos en un solo path, con una
        /BBox mayor que el paso (cada celda pinta en las vecinas) o menor que su dibujo (y lo recorta)."""
        r, clase = self.r, self.vez % 4
        path, pol = self.forma()
        k = math.hypot(m[0], m[1])
        lado = r.uniform(95, 115) if clase == 1 else r.uniform(46, 60)
        p = [red(lado * k * r.uniform(0.95, 1.05)) for _ in range(2)]
        # la mitad, derechas; con el recorte, siempre: con la celda girada, MuPDF recorta con la caja que la envuelve
        g = math.radians(0 if self.vez < 4 or clase == 3 else r.uniform(5, 85))
        mp = tuple(round(v, 5) + 0.0 for v in (math.cos(g), math.sin(g), -math.sin(g), math.cos(g))) + (red(m[4] + r.uniform(-4, 4)), red(m[5] + r.uniform(-4, 4)))    # aún más cerca que en `e_mosaico`
        c = self.color([self.fondo])
        caja, par, op = [0, 0, *p], False, "f"

        def rect(u, v, a, b):
            """En partes del paso: el operador y el polígono."""
            x, y, w, h = red(u * p[0]), red(v * p[1]), red(a * p[0]), red(b * p[1])
            return f"{nums(x, y, w, h)} re", np.array([(x, y), (x + w, y), (x + w, y + h), (x, y + h)])
        if clase == 0:
            u, v = r.uniform(0.18, 0.3), r.uniform(0.18, 0.3)
            fig, par, op = [rect(0.04, 0.04, 0.92, 0.92), rect(u, v, 0.52, 0.52)], True, "f*"
        elif clase == 1:
            q = r.uniform(0.055, 0.065)
            fig = [rect(i / 10 + 0.02, j / 10 + 0.02, q, q) for j in range(10) for i in range(10)]
        elif clase == 2:                        # el motivo cae en la celda de al lado, o a caballo de las dos
            fig = [rect(r.uniform(0.9, 1.15), r.uniform(0.9, 1.15), r.uniform(0.5, 0.6), r.uniform(0.5, 0.6))]
            caja = [0, 0, red(1.8 * p[0]), red(1.8 * p[1])]
        else:
            u, v, a, b = (r.uniform(*x) for x in ((0.1, 0.2), (0.1, 0.2), (0.7, 0.85), (0.7, 0.85)))
            caja = [red(u * p[0]), red(v * p[1]), red(a * p[0]), red(b * p[1])]
            tri = np.array([(red(caja[0] - 40), red(caja[1] - 40)), (red(caja[2] + 40), red(caja[1] - 40)), (red(p[0] * r.uniform(0.3, 0.5)), red(caja[3] + 60))])
            fig = [(self._path_lineas(tri), tri)]
        rec = {}
        cont = f"{self.pon_color(c, rec=rec)} {' '.join(x[0] for x in fig)} {op}"
        o = self.flujo(f"/Type /Pattern /PatternType 1 /PaintType 1 /TilingType 1 /BBox [{nums(*caja)}] /XStep {num(p[0])} /YStep {num(p[1])} "
                       f"/Matrix [{' '.join(f'{v:.5f}' for v in mp[:4])} {nums(*mp[4:])}] /Resources << {self.dicc_recursos(rec)} >>", cont)
        self.ops.append(f"q /Pattern cs {self.recurso('/Pattern', f'{o} 0 R')} scn {self.cm(m)} {path} f Q")
        dentro = self.mascara(pol, m)
        esq = aplica(inversa(por(mp, self.base)), aplica(por(m, self.base), [(-100, -100), (100, -100), (100, 100), (-100, 100)]))
        ij = [range(math.floor(esq[:, n].min() / p[n]) - 2, math.ceil(esq[:, n].max() / p[n]) + 2) for n in (0, 1)]
        if self.mal:                            # sin agujero; con 64 motivos; cada celda, solo lo suyo; sin recortar
            par = False
            fig = fig[:64]
            fig = [(o, np.minimum(q, p)) for o, q in fig] if clase == 2 else fig
            caja = [0, 0, *p] if clase == 3 else caja
        copias = lambda q: [q + (i * p[0], j * p[1]) for i in ij[0] for j in ij[1]]
        if clase == 3:
            x0, y0, x1, y1 = caja
            dentro = dentro & self.mascara(copias(np.array([(x0, y0), (x1, y0), (x1, y1), (x0, y1)])), mp)
            # el triángulo se sale de su celda, y copia a copia pisaría las demás: se mira cada muestra en la suya
            y, x = np.mgrid[:self.lienzo.h, :self.lienzo.w] + 0.5
            inv = inversa(por(mp, self.base))
            u = (inv[0] * x + inv[2] * y + inv[4]) % p[0]
            v = (inv[1] * x + inv[3] * y + inv[5]) % p[1]
            for a, b in zip(tri, np.roll(tri, -1, 0)):
                dentro = dentro & ((b[0] - a[0]) * (v - a[1]) - (b[1] - a[1]) * (u - a[0]) >= 0)
            self.lienzo.pinta((0, 0, dentro), c)
        else:
            self.lienzo.pinta(self.zona([z for q in fig for z in copias(q[1])], mp, par), c, recorte=dentro)

    def e_plano(self, m):
        """Trazos de plano y de mapa: guiones con una lista larga, varias líneas en un path (los guiones empiezan de nuevo en
        cada una) con otra larguísima fuera de la página, puntos sueltos, y una curva de setenta mil puntos."""
        r, clase = self.r, self.vez % 4
        k = math.hypot(m[0], m[1]) * self.escala
        mt, c, t = por(m, self.base), self.color([self.fondo]), []
        ini, alfa = f"q {self.cm(m)} {self.pon_color(c, True)}", 1.0
        if clase == 3:                          # la respuesta, con 1.200 puntos: la curva es la misma
            a, b, f0, n = r.choice([(2, 3), (3, 2), (3, 4), (1, 2)]) + (r.uniform(0, 6.28), 70000)
            curva = lambda s: np.stack([88 * np.sin(a * s + f0), 88 * np.sin(b * s)], 1)
            ancho = red(r.uniform(12, 18))
            pts = curva(np.linspace(0, 2 * math.pi, n))
            txt = " l\n".join("%.3f %.3f" % tuple(q) for q in pts).replace(" l", " m", 1)
            self.ops.append(f"{ini} {num(ancho)} w {txt} l S Q")
            t = contorno_trazo(aplica(mt, curva(np.linspace(0, 2 * math.pi, 1200))), ancho * k, 0, 1)
            alfa = 0.6 if self.mal else 1.0
        elif clase == 2:                        # cada línea es más corta que el hueco: solo se ve su primer punto
            n, ancho = r.choice([6, 7, 8]), red(r.uniform(15, 18))
            paso = 180 / n
            hueco = red(paso * r.uniform(1.1, 1.5))
            largo = red(paso * r.uniform(0.3, 0.8))
            pts = [(red(-90 + paso * (i + 0.2)), red(-90 + paso * (j + 0.5))) for i in range(n) for j in range(n)]
            self.ops.append(f"{ini} {num(ancho)} w 1 J [0 {num(hueco)}] 0 d " + " ".join(f"{nums(x, y)} m {nums(x + largo, y)} l" for x, y in pts) + " S Q")
            t = [_disco(q, ancho * k / 2) for q in aplica(mt, pts)[:1 if self.mal else None]]
        else:
            ancho = red(r.uniform(13, 17))
            if clase == 0:
                guion = [red(r.uniform(6, 30) if i % 2 == 0 else r.uniform(10, 22)) for i in range(2 * r.randrange(9, 13))]
            else:
                guion = [red(r.uniform(38, 60)), red(r.uniform(38, 60))]
            lineas = []
            for dy in (-72, -36, 0, 36, 72):
                x0 = red(-92 + r.uniform(0, 20))
                lineas.append([(x0, dy), (red(x0 + r.uniform(150, 165)), red(dy + r.uniform(-9, 9)))])
            if clase == 0:                      # en zigzag, para que quepa la lista entera
                lineas = [[q for i, l in enumerate(lineas) for q in (l if i % 2 == 0 else l[::-1])]]
            lejos = "" if clase == 0 else f"-90 -3000 m {nums(6e6 + r.randrange(10 ** 6), -3000)} l "
            fase = red(r.uniform(0, 0.9 * guion[0]))
            self.ops.append(f"{ini} {num(ancho)} w 0 J 1 j [{nums(*guion)}] {num(fase)} d {lejos}"
                            + " ".join(self._path_lineas(l)[:-2] for l in lineas) + " S Q")
            guion = guion[:16] if self.mal else guion
            for l in lineas:
                for tramo in partir_guiones(aplica(mt, l), [g * k for g in guion], fase * k):
                    t += contorno_trazo(tramo, ancho * k, 0, 1)
                if self.mal and clase == 1:     # sin empezar de nuevo en cada línea
                    fase = (fase + math.dist(*l)) % sum(guion)
        self.lienzo.pinta(zona([_derecho(q) for q in t], self.lienzo.w, self.lienzo.h), c, alfa)

    def e_malla(self, m):
        """Una malla de triángulos (tipo 4, con tiras, o tipo 5, en retícula) la mitad con una /BBox que la recorta. Esas, sin
        girar: con la /BBox girada, MuPDF, PDFium y PDFKit recortan con la caja que la envuelve."""
        r, nx, ny = self.r, 4, 4
        k = round(math.hypot(m[0], m[1]), 5)
        recorta = self.vez % 4 < 2
        m = r.choice([(k, 0, 0, k), (0, k, -k, 0), (-k, 0, 0, k)]) + m[4:] if recorta else m
        xy = np.array([[(-105 + 210 * i / (nx - 1), -105 + 210 * j / (ny - 1)) for i in range(nx)] for j in range(ny)])
        xy[1:-1, 1:-1] += [[(r.uniform(-18, 18), r.uniform(-18, 18)) for _ in range(nx - 2)] for _ in range(ny - 2)]
        q = np.round((xy + 128) * 256).astype(int)      # de -128 a 128, con 16 bits
        xy = q * (256 / 65535) - 128
        esquinas = [self.color([self.fondo]) for _ in range(3)]
        col = np.array([[r.choice(esquinas) for _ in range(nx)] for _ in range(ny)])
        col = np.round(col * 255) / 255
        punto = lambda j, i: struct.pack(">HH3B", *q[j, i], *np.round(col[j, i] * 255).astype(int))
        dic = "/ColorSpace /DeviceRGB /BitsPerCoordinate 16 /BitsPerComponent 8 /Decode [-128 128 -128 128 0 1 0 1 0 1]"
        tris = []
        if self.vez % 2:
            datos = b"".join(punto(j, i) for j in range(ny) for i in range(nx))
            dic += f" /ShadingType 5 /VerticesPerRow {nx}"
            for j in range(ny - 1):
                for i in range(nx - 1):
                    tris += [((j, i), (j, i + 1), (j + 1, i)), ((j, i + 1), (j + 1, i), (j + 1, i + 1))]
        else:                                   # una tira por fila: tres vértices sueltos y los demás, pegados al lado vb-vc
            datos = b""
            dic += " /ShadingType 4 /BitsPerFlag 8"
            for j in range(ny - 1):
                v = [(jj, i) for i in range(nx) for jj in (j, j + 1)]
                datos += b"".join(bytes([0 if n < 3 else 1]) + punto(*w) for n, w in enumerate(v))
                tris += [v[n:n + 3] for n in range(len(v) - 2)]
        caja = [red(v) for v in (r.uniform(-65, -40), r.uniform(-65, -40), r.uniform(40, 65), r.uniform(40, 65))]
        o = self.flujo(dic + f" /BBox [{nums(*caja)}]" * recorta, datos)
        path, pol = self.forma()
        if self.vez < 4:
            self.ops.append(f"q {self.cm(m)} {path} W n {self.recurso('/Shading', f'{o} 0 R')} sh Q")
        else:
            mt = " ".join(f"{v:.5f}" for v in m[:4]) + " " + nums(m[4], m[5])
            n = self.recurso("/Pattern", f"<< /Type /Pattern /PatternType 2 /Matrix [{mt}] /Shading {o} 0 R >>")
            self.ops.append(f"q {self.cm(m)} /Pattern cs {n} scn {path} f Q")
        inv = inversa(por(m, self.base))

        def color(x, y):
            u, v = inv[0] * x + inv[2] * y + inv[4], inv[1] * x + inv[3] * y + inv[5]
            rgb = np.zeros(u.shape + (3,), np.float32)
            for t in tris:
                (ax, ay), (bx, by), (cx, cy) = (xy[w] for w in t)
                d = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy)
                a = ((by - cy) * (u - cx) + (cx - bx) * (v - cy)) / d
                b = ((cy - ay) * (u - cx) + (ax - cx) * (v - cy)) / d
                e = (a >= -1e-6) & (b >= -1e-6) & (a + b <= 1 + 1e-6)
                rgb[e] = (a[..., None] * col[t[0]] + b[..., None] * col[t[1]] + (1 - a - b)[..., None] * col[t[2]])[e]
            return rgb, 1.0 if self.mal or not recorta else ((u >= caja[0]) & (u <= caja[2]) & (v >= caja[1]) & (v <= caja[3])).astype(np.float32)
        self.lienzo.pinta(self.zona(pol, m), color)

    def e_tramo(self, m):
        """Un degradado que usa solo un tramo de su función: con su propio /Domain, o con una función definida más allá del 1.
        La mitad, sin extender."""
        r = self.r
        if self.vez % 2:                        # de tipo 2, hasta D: el sombreado, sin /Domain, solo recorre de 0 a 1
            cs = [self.color([self.fondo])]
            cs.append(self.color([cs[0]]))
            d = red(r.uniform(2, 3))
            txt = f"<< /FunctionType 2 /Domain [0 {num(d)}] /C0 [{nums(*cs[0])}] /C1 [{nums(*cs[1])}] /N 1 >>"
            dom, t0, t1, cortes = "", 0.0, 1.0, [0, d if self.mal else 1]
        else:                                   # a trozos, de a a b: el sombreado recorre de t0 a t1
            cs = [self.color([self.fondo])]
            for _ in range(3):
                cs.append(self.color(cs[-1:]))
            a = r.choice([0, red(r.uniform(-4, 2))])
            b = red(a + r.uniform(3, 9))
            cortes = [a, red(a + (b - a) * r.uniform(0.3, 0.38)), red(a + (b - a) * r.uniform(0.62, 0.7)), b]
            t0, t1 = red(a + (b - a) * r.uniform(0.15, 0.3)), red(a + (b - a) * r.uniform(0.65, 0.8))
            t2 = " ".join(f"<< /FunctionType 2 /Domain [0 1] /C0 [{nums(*p)}] /C1 [{nums(*q)}] /N 1 >>" for p, q in zip(cs, cs[1:]))
            txt = f"<< /FunctionType 3 /Domain [{nums(a, b)}] /Functions [{t2}] /Bounds [{nums(*cortes[1:3])}] /Encode [0 1 0 1 0 1] >>"
            dom = f" /Domain [{nums(t0, t1)}]"
            t0, t1 = (a, b) if self.mal else (t0, t1)
        f = lambda s: np.stack([np.interp(t0 + (t1 - t0) * np.clip(s, 0, 1), cortes, [q[n] for q in cs]) for n in range(3)], -1).astype(np.float32)
        inv = inversa(por(m, self.base))
        ext = self.vez % 4 < 2
        if self.vez % 8 < 4:
            g, q = math.radians(r.uniform(0, 360)), r.uniform(55, 75)
            x0, y0, x1, y1 = (red(v) for v in (-q * math.cos(g), -q * math.sin(g), q * math.cos(g), q * math.sin(g)))
            dic = f"/ShadingType 2 /Coords [{nums(x0, y0, x1, y1)}]"
            pos = lambda u, v: ((u - x0) * (x1 - x0) + (v - y0) * (y1 - y0)) / ((x1 - x0) ** 2 + (y1 - y0) ** 2)
        else:                                   # concéntrico
            r0, r1 = red(r.uniform(5, 20)), red(r.uniform(65, 80))
            dic = f"/ShadingType 3 /Coords [0 0 {num(r0)} 0 0 {num(r1)}]"
            pos = lambda u, v: (np.hypot(u, v) - r0) / (r1 - r0)

        def color(x, y):
            s = pos(inv[0] * x + inv[2] * y + inv[4], inv[1] * x + inv[3] * y + inv[5])
            return f(s), 1.0 if ext else ((s >= 0) & (s <= 1)).astype(np.float32)
        si = "true" if ext else "false"
        self._sombra(m, f"<< {dic} /ColorSpace /DeviceRGB{dom} /Extend [{si} {si}] /Function {txt} >>", color)

    def e_lista(self, m):
        """Un sombreado de función que elige cada color de una lista: con un `index` o un `roll` que dependen del punto o, la
        mitad de las veces, con una fila de `if`."""
        r = self.r
        n, a, b = r.choice([5, 6, 7]), r.choice([3, 4]), r.choice([3, 4])
        while True:
            cs = [tuple(red(r.random()) for _ in range(3)) for _ in range(n)]
            if min(sum(abs(p - q) for p, q in zip(c, d)) for i, c in enumerate(cs) for d in [self.fondo, *cs[:i]]) > 0.6:
                break
        s = r.randrange(1, 3)
        prog = [f"{b} mul cvi {s} mul exch {a} mul cvi add {n} mod"]            # k, el número del color
        for ch in range(3):
            lista = [num(c[ch]) for c in cs]
            if self.vez % 4 > 1:
                prog.append(lista[0] + "".join(f" {ch + 1} index {j - 1} gt {{ pop {lista[j]} }} if" for j in range(1, n)))        # con `eq` no: PDFKit lo calcula mal
            elif self.vez % 2:                  # girando la lista k veces, queda arriba el que está k por debajo
                prog.append(f"{' '.join(lista[::-1])} {n} {n + 1 + ch} index roll {n} 1 roll" + " pop" * (n - 1))
            else:
                prog.append(f"{' '.join(lista[::-1])} {n + ch} index index {n + 1} 1 roll" + " pop" * n)
        prog.append("4 -1 roll pop")
        fn = self.flujo("/FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1]", "{ " + " ".join(prog) + " }")
        ms = (210, 0, 0, 210, -105, -105)
        sh = self.recurso("/Shading", f"<< /ShadingType 1 /ColorSpace /DeviceRGB /Matrix [{nums(*ms)}] /Function {fn} 0 R >>")
        path, pol = self.forma()
        self.ops.append(f"q {self.cm(m)} {path} W n {sh} sh Q")
        inv, col = inversa(por(por(ms, m), self.base)), np.array(cs, np.float32)

        def color(x, y):
            u, v = (np.clip(inv[i] * x + inv[i + 2] * y + inv[i + 4], 0, 1) for i in (0, 1))
            return col[((v * b).astype(int) * s + (u * a).astype(int)) % n], 1.0
        self.lienzo.pinta(self.zona(pol, m), color)

    def e_estado(self, m):
        """Lo que se puede fijar con `gs` y casi nadie fija así: la fuente, las líneas, el alfa de los trazos (que dentro de un
        grupo vuelve a ser 1). Y un hueco hecho con espacios diminutos, que no pintan nada."""
        r, clase = self.r, self.vez % 4
        c = self.color([self.fondo])
        k = math.hypot(m[0], m[1]) * self.escala
        if clase == 0:
            lineas = [r.choice([w for w in PALABRAS if 4 <= len(w) <= 6]) for _ in range(3)]
            cuerpo = red(min(68, 180 / max(self.ancho_texto(s, 1) for s in lineas)))
            g = self.recurso("/ExtGState", f"<< /Type /ExtGState /Font [{self.fuentes()[0]} {num(cuerpo)}] >>")
            y0, salto = red(cuerpo * 0.75), red(cuerpo * 1.05)
            self.ops.append(f"q {self.cm(m)} {g} gs {self.pon_color(c)} {num(salto)} TL BT -90 {num(y0)} Td "
                            + " T* ".join(f"{self.cadena(s)} Tj" for s in lineas) + " ET Q")
            polis = [q for i, s in enumerate(lineas) for q in self.glifos(s, cuerpo, (1, 0, 0, 1, -90, y0 - i * salto))[0]]
            self.lienzo.pinta(self.zona(polis, m), c)
        elif clase == 1:
            c2 = self.color([self.fondo, c])
            path, pol = self.forma()
            pts, ancho = self._quebrada(r.choice([3, 4])), red(r.uniform(28, 38))
            rec = {}
            o = self._form(f"{self.pon_color(c, rec=rec)} {path} f {self.pon_color(c2, True, rec)} {num(ancho)} w 1 J 1 j "
                           f"{self._path_lineas(pts)[:-2]} S", rec, grupo=" /Group << /S /Transparency /CS /DeviceRGB%s >>" % (" /I true" if self.vez > 3 else ""))
            a = red(r.uniform(0.8, 1)) if self.vez > 3 else 1
            self.ops.append(f"q {self._gs(CA=red(r.uniform(0.1, 0.25)), ca=a)} gs {self.cm(m)} {self.recurso('/XObject', f'{o} 0 R')} Do Q")
            capa = Lienzo(self.lienzo.w, self.lienzo.h)
            capa.pinta(self.zona(pol, m), c)
            capa.pinta(zona(contorno_trazo(aplica(por(m, self.base), pts), ancho * k, 1, 1), self.lienzo.w, self.lienzo.h), c2, 0.25 if self.mal else 1)
            self.lienzo.grupo(capa, a)
        elif clase == 2:
            ancho, remate, union = red(r.uniform(22, 30)), r.choice([0, 2]), r.randrange(3)
            guion = [red(r.uniform(35, 50)), red(r.uniform(45, 60))]
            fase = red(r.uniform(0, sum(guion) * 0.9))
            g = self._gs(LW=ancho, LC=str(remate), LJ=str(union), ML="10", D=f"[[{nums(*guion)}] {num(fase)}]")
            t, txt = [], []
            for dy in (-52, 52):
                pts = [(x, red(y * 0.4 + dy)) for x, y in self._quebrada(3)]
                txt.append(self._path_lineas(pts)[:-2])
                for tramo in [aplica(por(m, self.base), pts)] if self.mal else partir_guiones(aplica(por(m, self.base), pts), [q * k for q in guion], fase * k):
                    t += contorno_trazo(tramo, ancho * k, remate, union)
            self.ops.append(f"q {self.cm(m)} {g} gs {self.pon_color(c, True)} {' '.join(txt)} S Q")
            self.lienzo.pinta(zona(t, self.lienzo.w, self.lienzo.h), c)
        else:
            path, pol = self.forma()
            c2 = self.color([self.fondo, c])
            cuerpo = red(0.8 * MUESTRAS / k)    # menos de un píxel
            # la única letra sin incrustar de todo el corpus: un espacio no pinta nada en ninguna, y en Helvetica mide 0,278
            n, filas = math.ceil(150 / (0.278 * cuerpo)), math.ceil(130 / cuerpo)
            fila = f"({' ' * n}) '"
            helv = self.recurso("/Font", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
            self.ops.append(f"q {self.cm(m)} {self.pon_color(c)} {path} f {self.pon_color(c2)} BT {helv} {num(cuerpo)} Tf "
                            f"{num(cuerpo)} TL -75 65 Td {' '.join([fila] * filas)} ET Q")
            self.lienzo.pinta(self.zona(pol, m), c)
            if self.mal:
                self.lienzo.pinta(self.zona([np.array([(-75, -65), (75, -65), (75, 65), (-75, 65)])], m), c2, 0.4)

    def e_escala(self, m):
        """Medidas que engañan: un paralelogramo en coordenadas diminutas (un plano en grados, con la escala en `cm`), un trazo
        en bisel más ancho que su figura, una estrella hueca a través de un recorte y unos guiones tan juntos que forman una línea."""
        r, clase = self.r, self.vez % 4
        c = self.color([self.fondo])
        k = math.hypot(m[0], m[1]) * self.escala
        if clase == 0:
            s = r.randrange(23000, 26000)
            a, b, d = r.uniform(72, 80), r.uniform(55, 60), r.choice([-1, 1]) * r.uniform(28, 38)
            p = [(-a, -b - d), (a, -b + d), (a, b + d), (-a, b - d)]
            p = [q[::-1] for q in p] if r.random() < 0.5 else p
            x0, y0 = r.randrange(-9, 10), r.randrange(-9, 10)       # el origen del plano, lejos de su sitio
            p = [(round(x0 + x / s, 7), round(y0 + y / s, 7)) for x, y in p]
            txt = " ".join(f"{x:.7f} {y:.7f} {'l' if i else 'm'}" for i, (x, y) in enumerate(p))
            self.ops.append(f"q {self.cm(m)} {s} 0 0 {s} {-x0 * s} {-y0 * s} cm {self.pon_color(c)} {txt} h f Q")
            q = (np.array(p) - (x0, y0)) * s
            if self.mal:                        # la caja que lo envuelve
                (a, b), (x, y) = q.min(0), q.max(0)
                q = np.array([(a, b), (x, b), (x, y), (a, y)])
            self.lienzo.pinta(self.zona([q], m), c)
        elif clase == 1:
            g0, n, q = r.uniform(0, 360), r.choice([3, 4, 4, 5]), r.uniform(20, 28)
            pts = [(red(q * math.cos(math.radians(g0 + 360 * i / n))), red(q * math.sin(math.radians(g0 + 360 * i / n)))) for i in range(n)]
            ancho = red(r.uniform(115, 135))
            self.ops.append(f"q {self.cm(m)} {self.pon_color(c, True)} {num(ancho)} w 2 j {self._path_lineas(pts)} S Q")
            self.lienzo.pinta(zona(contorno_trazo(aplica(por(m, self.base), pts), ancho * k, 0, 0 if self.mal else 2, True), self.lienzo.w, self.lienzo.h), c)
        elif clase == 2:                        # el recorte cae dentro del hueco: solo se ve lo de debajo
            c2 = self.color([self.fondo, c])
            g0, q = r.uniform(0, 360), 260
            est = [(red(q * math.cos(math.radians(g0 + 144 * i))), red(q * math.sin(math.radians(g0 + 144 * i)))) for i in range(5)]
            path, pol = self.forma()
            v = red(r.uniform(52, 56))
            self.ops.append(f"q {self.cm(m)} {self.pon_color(c)} {path} f {nums(-v, -v, 2 * v, 2 * v)} re W n {self.pon_color(c2)} {self._path_lineas(est)} f* Q")
            self.lienzo.pinta(self.zona(pol, m), c)
            self.lienzo.pinta(self.zona([est], m, not self.mal), c2, recorte=self.mascara([np.array([(-v, -v), (v, -v), (v, v), (-v, v)])], m))
        else:
            # derechas: con el remate cuadrado cada guion tapa los huecos de al lado
            ancho, lineas, m = red(r.uniform(24, 32)), [], (round(math.hypot(m[0], m[1]), 5), 0, 0, round(math.hypot(m[0], m[1]), 5)) + m[4:]
            for y in (-66, -22, 22, 66):
                x0 = red(r.uniform(-90, -50))
                lineas.append([(x0, y), (red(x0 + r.uniform(100, 135)), y)])
            self.ops.append(f"q {self.cm(m)} {self.pon_color(c, True)} {num(ancho)} w 2 J [0.0007 0.0007] 0 d "
                            + " ".join(self._path_lineas(l)[:-2] for l in lineas) + " S Q")
            t = [_derecho(q) for l in lineas for q in contorno_trazo(aplica(por(m, self.base), l), ancho * k, 2, 0)]
            self.lienzo.pinta(zona(t, self.lienzo.w, self.lienzo.h), c, 0.5 if self.mal else 1)


@functools.lru_cache(maxsize=2)
def _escaneo(ancho, alto, ondas, jpg):
    """Los datos de la imagen y sus colores (franjas x columnas de 8 píxeles x 3, de 0 a 1). Es lisa en bloques de 8x8 y solo
    tiene unas 128 filas de bloques distintas, repetidas: así se escriben 70 megapíxeles en un momento."""
    nx, filas = ancho // 8, alto // 8
    nb = 128
    cual = np.arange(filas) * nb // filas       # la franja de cada fila de bloques
    y, x = (np.arange(nb)[:, None] + 0.5) / nb, (np.arange(nx)[None] + 0.5) / nx
    pix = np.stack([np.round(255 * (0.5 + 0.5 * np.sin(2 * math.pi * (fx * x + fy * y + f0)))) for fx, fy, f0 in ondas], -1)
    if not jpg:
        z, out = zlib.compressobj(6), []
        for b in range(nb):
            fila = np.repeat(pix[b].astype(np.uint8), 8, 0).tobytes()
            out.append(z.compress(fila * (8 * int((cual == b).sum()))))
        return b"".join(out) + z.flush(), (pix / 255).astype(np.float32)
    ycc = np.round(pix @ np.array([[0.299, -0.168736, 0.5], [0.587, -0.331264, -0.418688], [0.114, 0.5, -0.081312]])).astype(int)
    ycc[..., 0] -= 128
    dif = np.diff(np.clip(ycc, -128, 127), axis=1, prepend=0)       # solo el DC, con cuantización 8: el valor del bloque
    frec = {int(k): int(n) for k, n in zip(*np.unique([int(abs(v)).bit_length() for v in dif.ravel()], return_counts=True))}
    cod, dht = conforme._huffman_jpeg(frec)
    cac, dac = conforme._huffman_jpeg({0: 1})
    pasos = {int(v): cod[conforme._bits_jpeg(int(v))[0]] + conforme._bits_jpeg(int(v))[1] + cac[0] for v in np.unique(dif)}
    franjas = [conforme._bits_a_bytes("".join(pasos[v] for v in dif[b].ravel().tolist())) for b in range(nb)]
    seg = lambda marca, d: marca + struct.pack(">H", len(d) + 2) + d
    out = [b"\xff\xd8" + seg(b"\xff\xdb", b"\x00" + bytes([8]) + bytes([1]) * 63)
           + seg(b"\xff\xc0", struct.pack(">BHHB", 8, alto, ancho, 3) + b"\x01\x11\x00\x02\x11\x00\x03\x11\x00")
           + seg(b"\xff\xc4", b"\x00" + dht) + seg(b"\xff\xc4", b"\x10" + dac) + seg(b"\xff\xdd", struct.pack(">H", nx))
           + seg(b"\xff\xda", b"\x03\x01\x00\x02\x00\x03\x00\x00\x3f\x00")]
    for i, b in enumerate(cual):                # una fila de MCUs por intervalo de reinicio
        out += [b"\xff" + bytes([0xD0 + (i - 1) % 8])] * (i > 0) + [franjas[b]]
    return b"".join(out) + b"\xff\xd9", (pix / 255).astype(np.float32)


TIPOS = {
    "relleno": "Formas rellenas: polígonos, curvas, agujeros y estrellas, con las dos reglas.",
    "trazo": "Trazos gruesos, abiertos y cerrados, con sus remates y uniones.",
    "guiones": "Trazos con guiones.",
    "texto": "Líneas de texto con espaciado, ajustes y escala.",
    "texto_cid": "Letras cirílicas y griegas: rellenas, de contorno o como recorte.",
    "axial": "Degradados lineales.",
    "radial": "Degradados radiales.",
    "imagen": "Imágenes giradas: color, gris, paleta y máscara suave.",
    "alfa": "Formas translúcidas y modos de fusión.",
    "grupo": "Grupos de transparencia.",
    "mascara": "Máscaras de luminosidad.",
    "recorte": "Recortes, uno dentro de otro.",
    "form": "Form XObjects anidados, con matriz y recorte.",
    "mosaico": "Patrones de mosaico.",
    "tabla": "Tablas: celdas, líneas y números.",
    "trama": "Tramas finas (cuadros, rayas, rejillas) que dejan ver el color de debajo.",
    "puntos": "Líneas de puntos redondos.",
    "heredado": "Símbolos que toman el color y el grosor de quien los llama.",
    "fusion": "Forms largos con modos de fusión dentro.",
    "funcion": "Sombreados de función con cuentas enteras y dominio recortado.",
    "escaneo": "Escaneos de más de 64 megapíxeles.",
    "celda": "Mosaicos de celda complicada: con agujeros, con cien motivos o que pisan a la vecina.",
    "plano": "Líneas de plano y de mapa: guiones largos, puntos sueltos y curvas de miles de puntos.",
    "malla": "Mallas de triángulos de colores, recortadas.",
    "tramo": "Degradados que usan solo un tramo de su función.",
    "lista": "Sombreados de función que eligen el color de una lista.",
    "estado": "Fuente, líneas y alfa fijados con un estado gráfico, y espacios que no pintan.",
    "escala": "Coordenadas diminutas, trazos más anchos que su figura y huecos a través de un recorte.",
}
DE_SIEMPRE = 15         # los primeros tipos, en las 96 primeras páginas
SEGUNDOS = 21           # los seis siguientes (24-12-2026), en las 48 siguientes, y los otros siete, en las 56 últimas
ENVOLTORIOS = ("normal", "partido", "stream", "girada", "caja", "heredada", "ascii85", "lzw", "form", "incremental", "girada_stream", "unidad")


def plan():
    """Los tres tipos y el envoltorio de cada página. Fijo: no depende de la semilla."""
    r = random.Random("pdf-arena:corrientes:plan")
    todos, n = list(TIPOS), 96
    while True:
        bolsa = []
        while len(bolsa) < 3 * n:
            t = todos[:DE_SIEMPRE]
            r.shuffle(t)
            bolsa += t
        tr = [bolsa[3 * i:3 * i + 3] for i in range(n)]
        if all(len(set(t)) == 3 for t in tr):
            env = [ENVOLTORIOS[i % len(ENVOLTORIOS)] for i in range(n)]
            r.shuffle(env)
            break
    # las otras: un tipo nuevo, ocho veces cada uno, y dos de siempre, con el nuevo en cualquiera de los tres sitios
    paginas = list(zip(tr, env))
    for clave, nuevos, n in ((2, todos[DE_SIEMPRE:SEGUNDOS], 48), (3, todos[SEGUNDOS:], 56)):
        r = random.Random(f"pdf-arena:corrientes:plan:{clave}")
        while True:
            bolsa = [t for _ in range(-(-2 * n // DE_SIEMPRE)) for t in r.sample(todos[:DE_SIEMPRE], DE_SIEMPRE)]
            tr = [[nuevos[i % len(nuevos)], *bolsa[2 * i:2 * i + 2]] for i in range(n)]
            if all(len(set(t)) == 3 for t in tr):
                break
        for t in tr:
            r.shuffle(t)
        env = [ENVOLTORIOS[i % len(ENVOLTORIOS)] for i in range(n)]
        r.shuffle(env)
        paginas += zip(tr, env)
    return paginas


def lado(semilla):
    """El lado mayor de los dibujos, en píxeles."""
    return random.Random(f"pdf-arena:{semilla}:corrientes:lado").choice([488, 496, 504, 512])


def bloques(img, b=8):
    """Las medias de los bloques de b x b píxeles."""
    h, w = img.shape[0] // b, img.shape[1] // b
    return img[:h * b, :w * b].reshape(h, b, w, b, 3).astype(np.float32).mean((1, 3))


def distintos(a, b):
    """La parte de los bloques de 8 x 8 en que dos dibujos se diferencian en más de 32 niveles en algún canal."""
    return float((np.abs(bloques(a) - bloques(b)).max(2) > 32).mean())


def pagina(semilla, i):
    """El PDF de la página i y su respuesta (alto x ancho x 3, de 0 a 255). Se sortea hasta que cada elemento se nota: si
    falta uno cualquiera, la página cambia bastante más de lo que se perdona (`umbral`). En las 56 últimas se tiene que notar
    también el fallo típico del tipo nuevo (`Escena.mal`)."""
    mejor, minimo = None, umbral(plan()[i][0]) + 0.02
    for intento in range(INTENTOS * (2 if i >= 144 else 1)):
        pdf, img = _pagina(semilla, i, intento)
        ve = min(distintos(img, _pagina(semilla, i, intento, sin=j)[1]) for j in range(3))
        if i >= 144 and (mejor is None or ve > mejor[0]):
            ve = min(ve, distintos(img, _pagina(semilla, i, intento, mal=True)[1]) or 1)        # 0: su fallo es no dibujarlo
        if mejor is None or ve > mejor[0]:
            mejor = ve, pdf, img
        if ve >= minimo:
            break
    return mejor[1:] + (mejor[0], intento)


def _pagina(semilla, i, intento, sin=None, mal=False):
    tipos, env = plan()[i]
    r = random.Random(f"pdf-arena:{semilla}:corrientes:{i}:{intento}")
    L = lado(semilla)
    corto = r.randrange(math.ceil(L * 0.7 / 8), L // 8 + 1) * 8
    px = (L, corto) if r.random() < 0.5 else (corto, L)                     # ancho y alto en píxeles, ya girada
    k = r.choice([0.75, 1.0, 1.25, 1.5])                                    # puntos por píxel
    giro = r.choice([90, 180, 270]) if env.startswith("girada") else 0
    wp, hp = (px[1] * k, px[0] * k) if giro in (90, 270) else (px[0] * k, px[1] * k)
    x0, y0 = (red(r.uniform(-300, 300)), red(r.uniform(-300, 300))) if env in ("caja", "form") else (0, 0)
    s = MUESTRAS / k
    base = {0: (s, 0, 0, -s, -x0 * s, (y0 + hp) * s), 90: (0, s, s, 0, -y0 * s, -x0 * s),
            180: (-s, 0, 0, s, (x0 + wp) * s, -y0 * s), 270: (0, -s, -s, 0, (y0 + hp) * s, (x0 + wp) * s)}[giro]
    e = Escena(r, px[0] * MUESTRAS, px[1] * MUESTRAS, base, i)
    e.escala, e.mal = s, mal
    # el fondo: un color claro que tapa la página
    e.fondo = e.color(claro=True)
    e.ops.append(f"{e.pon_color(e.fondo)} {nums(x0 - 50, y0 - 50, wp + 100, hp + 100)} re f")
    e.lienzo.pinta((0, 0, np.ones((e.lienzo.h, e.lienzo.w), bool)), e.fondo)
    # tres sitios en un triángulo, que se pisan un poco
    g0, cx, cy = r.uniform(0, 360), x0 + wp / 2, y0 + hp / 2
    lim = min(wp, hp)
    for j, t in enumerate(tipos):
        g = math.radians(g0 + 120 * j)
        rad = lim * r.uniform(0.27, 0.32)
        q = (lambda total: (total / 2 - rad * 1.02))
        x, y = cx + max(0, q(wp)) * math.cos(g), cy + max(0, q(hp)) * math.sin(g)
        antes = e.lienzo.p.copy() if j == sin else None
        getattr(e, "e_" + t)(e.sitio(x, y, rad))
        if j == sin:                            # la página sin este elemento
            e.lienzo.p = antes
    img = e.lienzo.p.reshape(px[1], MUESTRAS, px[0], MUESTRAS, 3).mean((1, 3))
    return escribir(e, env, (x0, y0, x0 + wp, y0 + hp), giro), np.clip(np.round(img * 255), 0, 255).astype(np.uint8)


def escribir(e, env, caja, giro):
    r, cont = e.r, e.ops
    objs = dict(e.objs)
    rec = f"<< {e.dicc_recursos(e.rec)} >>"
    if env == "form":                           # todo dentro de un Form (los patrones, con la matriz de la página: es la misma)
        o = e.flujo(f"/Type /XObject /Subtype /Form /BBox [{nums(*caja)}] /Resources {rec}", "\n".join(cont))
        objs = dict(e.objs)
        rec, cont = f"<< /XObject << /Todo {o} 0 R >> >>", ["/Todo Do"]
    texto = "\n".join(cont).encode("latin-1")
    pag = "/Type /Page /Parent 2 0 R"
    contenido = "4 0 R"
    padre = "/Type /Pages /Kids [3 0 R] /Count 1"
    mb = f"/MediaBox [{nums(*caja)}]"
    if env == "caja":
        a, b, c, d = caja
        pag += f" /MediaBox [{nums(a - 40, b - 25, c + 30, d + 45)}] /CropBox [{nums(*caja)}]"
    elif env == "heredada":
        padre += f" {mb} /Resources {rec}"
    else:
        pag += f" {mb}"
    if env != "heredada":
        pag += f" /Resources {rec}"
    if env == "partido":                        # en tres o cuatro streams; el corte, entre dos operaciones
        n = max(1, len(cont) // 3)
        trozos = ["\n".join(cont[i:i + n]).encode("latin-1") for i in range(0, len(cont), n)]
        contenido = "[" + " ".join(f"{10 + k} 0 R" for k in range(len(trozos))) + "]"
    pag += f" /Contents {contenido}"
    if giro:
        pag += f" /Rotate {giro}"
    if env == "unidad":
        pag += " /UserUnit 2"
    flujo = lambda d, f="": f"<< /Length {len(d)}{f} >>\nstream\n".encode() + d + b"\nendstream"
    if env == "partido":
        objs.update({10 + k: flujo(zlib.compress(t), " /Filter /FlateDecode") for k, t in enumerate(trozos)})
    elif env == "ascii85":
        objs[4] = flujo(base64.a85encode(zlib.compress(texto)) + b"~>", " /Filter [/ASCII85Decode /FlateDecode]")
    elif env == "lzw":
        objs[4] = flujo(conforme.lzw_encode(texto), " /Filter /LZWDecode")
    elif env in ("normal", "incremental"):
        objs[4] = flujo(texto)
    else:
        objs[4] = flujo(zlib.compress(texto), " /Filter /FlateDecode")
    objs[1] = b"<< /Type /Catalog /Pages 2 0 R >>"
    objs[2] = f"<< {padre} >>".encode("latin-1")
    objs[3] = f"<< {pag} >>".encode("latin-1")
    if env in ("stream", "girada_stream"):
        return con_objstm(objs)
    if env == "incremental":                    # la primera versión de la página está vacía; la buena, en una actualización
        viejo = conforme.construir({**objs, 4: flujo(b"1 0 0 rg 0 0 9999 9999 re f")})
        prev = int(viejo.rsplit(b"startxref\n", 1)[1].split()[0])
        out = bytearray(viejo)
        off = len(out)
        out += b"4 0 obj\n" + objs[4] + b"\nendobj\n"
        x = len(out)
        out += b"xref\n4 1\n%010d 00000 n \ntrailer\n<< /Size %d /Root 1 0 R /Prev %d >>\nstartxref\n%d\n%%%%EOF\n" % (off, max(objs) + 1, prev, x)
        return bytes(out)
    return conforme.construir(objs)


def con_objstm(objs):
    """El PDF con los diccionarios en un object stream y con xref stream."""
    out = bytearray(conforme.HEADER)
    sueltos = {k: v for k, v in objs.items() if b"stream\n" in v}
    dentro = {k: v for k, v in objs.items() if k not in sueltos}
    nst, nx = max(objs) + 1, max(objs) + 2
    cab, cuerpo = [], bytearray()
    for k, v in dentro.items():
        cab.append(b"%d %d" % (k, len(cuerpo)))
        cuerpo += v + b"\n"
    c = b" ".join(cab) + b"\n"
    d = zlib.compress(c + bytes(cuerpo))
    sueltos[nst] = (b"<< /Type /ObjStm /N %d /First %d /Filter /FlateDecode /Length %d >>\nstream\n" % (len(dentro), len(c), len(d)) + d + b"\nendstream")
    ent = {0: (0, 0, 65535)}
    for k, v in sueltos.items():
        ent[k] = (1, len(out), 0)
        out += b"%d 0 obj\n" % k + v + b"\nendobj\n"
    for i, k in enumerate(dentro):
        ent[k] = (2, nst, i)
    ent[nx] = (1, len(out), 0)
    filas = b"".join(struct.pack(">BIH", *ent.get(k, (0, 0, 0))) for k in range(nx + 1))
    d = zlib.compress(filas)
    x = len(out)
    out += (b"%d 0 obj\n<< /Type /XRef /Size %d /W [1 4 2] /Root 1 0 R /Filter /FlateDecode /Length %d >>\nstream\n" % (nx, nx + 1, len(d))
            + d + b"\nendstream\nendobj\nstartxref\n%d\n%%%%EOF\n" % x)
    return bytes(out)


def _una(a):
    semilla, i, out = a
    pdf, img, ve, n = pagina(semilla, i)
    with open(os.path.join(out, "p%02d.pdf" % i), "wb") as f:
        f.write(pdf)
    with open(os.path.join(out, "p%02d.ppm" % i), "wb") as f:
        f.write(b"P6\n%d %d\n255\n" % (img.shape[1], img.shape[0]) + img.tobytes())
    return len(pdf), ve, n


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--semilla", type=int, help="por defecto, al azar")
    ap.add_argument("--out", default=SALIDA)
    a = ap.parse_args()
    semilla = random.SystemRandom().randrange(10 ** 8, 10 ** 9) if a.semilla is None else a.semilla
    os.makedirs(a.out, exist_ok=True)
    with ProcessPoolExecutor(max(1, (os.cpu_count() or 2) - 2)) as ex:
        res = list(ex.map(_una, [(semilla, i, a.out) for i in range(PAGINAS)]))
    t = sum(x[0] for x in res)
    with open(os.path.join(a.out, "indice.json"), "w") as f:
        json.dump({"semilla": semilla, "lado": lado(semilla),
                   "paginas": [{"tipos": t, "envoltorio": v, "umbral": umbral(t), "visible": round(x[1], 4), "intentos": x[2] + 1}
                                for (t, v), x in zip(plan(), res)]}, f, ensure_ascii=False, indent=1)
    print("%d páginas corrientes en %s (%.1f MB), semilla %d, a %d px" % (PAGINAS, os.path.relpath(a.out, RAIZ), t / 2**20, semilla, lado(semilla)))


if __name__ == "__main__":
    main()
