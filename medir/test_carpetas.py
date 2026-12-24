#!/usr/bin/env python3
"""Que los dibujos de una medición no se puedan mezclar con los de otra: python3 medir/test_carpetas.py

No mide a nadie: prueba con una carpeta temporal las funciones de arena.py que guardan y buscan los dibujos."""
import os
import shutil
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import arena  # noqa: E402


class Carpetas(unittest.TestCase):
    def setUp(self):
        self.tmp, self.antes = tempfile.mkdtemp(prefix='carpetas_'), arena.MEDICIONES
        arena.MEDICIONES = self.tmp

    def tearDown(self):
        arena.MEDICIONES = self.antes
        shutil.rmtree(self.tmp)

    def medicion(self, lector, contenido, semilla=1, binario='abc'):
        """Un resultado como los de `sesion`, con un dibujo inventado."""
        carpeta = arena.carpeta_nueva(lector, semilla, binario)
        ruta = os.path.join(arena.ruta_medicion(lector, carpeta), 'babel_p1.ppm')
        with open(ruta, 'wb') as f:
            f.write(contenido)
        return {'lector': lector, 'pdf': 'babel', 'fecha': 'hoy', 'semilla': semilla, 'binario': binario,
                'carpeta': carpeta, 'dibujos': {'1': arena.huella(ruta)}}

    def leer(self, r):
        with open(arena.dibujo(r, 1), 'rb') as f:
            return f.read()

    def test_medir_otra_vez_no_toca_lo_anterior(self):
        # misma semilla y mismo programa en el mismo segundo; otra versión; otra semilla; otro lector
        rs = [self.medicion('a', b'1'), self.medicion('a', b'2'), self.medicion('a', b'3', binario='def'),
              self.medicion('a', b'4', semilla=2), self.medicion('b', b'5')]
        self.assertEqual([self.leer(r) for r in rs], [b'1', b'2', b'3', b'4', b'5'])

    def test_un_dibujo_ajeno_se_rechaza(self):
        r, otro = self.medicion('a', b'1'), self.medicion('b', b'2')
        shutil.copyfile(arena.dibujo(otro, 1), arena.dibujo(r, 1))
        self.assertRaises(SystemExit, arena.dibujo, r, 1)
        self.assertRaises(SystemExit, arena.dibujo, {**otro, 'lector': 'a'}, 1)

    def test_sin_dibujo(self):
        r = self.medicion('a', b'1')
        self.assertIsNone(arena.dibujo({**r, 'dibujos': {}}, 1))        # no dejó ninguno: no se busca otro
        os.remove(arena.dibujo(r, 1))
        self.assertRaises(SystemExit, arena.dibujo, r, 1)               # lo dejó y ya no está
        self.assertRaises(SystemExit, arena.dibujo, {k: v for k, v in r.items() if k != 'carpeta'}, 1)

    def test_dos_versiones_en_la_misma_fila(self):
        a, b = self.medicion('mupdf', b'1'), self.medicion('mupdf', b'2', binario='def')
        reg = {('mupdf', pdf, ses): a for pdf, ses, _ in arena.SESIONES}
        arena.comprobar_mezclas(reg)
        self.assertRaises(SystemExit, arena.comprobar_mezclas, {**reg, ('mupdf', 'malla', 'portada'): b})
        del reg['mupdf', 'malla', 'portada']
        self.assertRaises(SystemExit, arena.comprobar_mezclas, reg)


if __name__ == '__main__':
    unittest.main()
