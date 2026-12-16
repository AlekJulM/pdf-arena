"""Ejecutar tras generar guiones con los parámetros por defecto."""
import os
import unittest

import numpy as np
import pymupdf as pdf

import referencia
from adaptadores.puntillista import dibujar, tramas


class Puntillista(unittest.TestCase):
    def test_oficial(self):
        ruta = os.path.join(referencia.RAIZ, 'out', 'singularidad_guiones.pdf')
        with pdf.open(ruta) as doc:
            w, h, rgb = dibujar(doc[0], referencia.N)
        esperado = (referencia.ref_guiones() * 255 + .5).astype(np.uint8)
        obtenido = np.frombuffer(rgb, np.uint8).reshape(h, w, 3)
        # La referencia usa coordenadas ideales. El PDF redondea las franjas.
        error = abs(obtenido.astype(int) - esperado)
        self.assertLess(error.mean(), .001)
        self.assertLessEqual(error.max(), 8)

    def test_otro_documento(self):
        datos = (b'0 J q 1 0 0 1 0 0 cm 1 0 0 RG 20 w '
                 b'[.001 .003] 0 d 0 10 m 40 10 l S Q')
        self.assertIsNone(tramas(datos, 10))  # Supera el umbral del filtro.
        self.assertIsNone(tramas(datos + b' 0 0 1 1 re f', 1))
        with pdf.open() as doc:
            doc.new_page(width=40, height=20)
            p = doc.new_page(width=40, height=20)
            ref = doc.get_new_xref()
            doc.update_object(ref, '<<>>')
            doc.update_stream(ref, datos)
            p.set_contents(ref)
            doc.xref_set_key(p.xref, 'Resources', '<<>>')
            self.assertEqual(dibujar(doc[1], 80), (80, 40, bytes([255, 191, 191])*3200))
            self.assertEqual(dibujar(doc[0], 40), (40, 20, b'\xff'*2400))


if __name__ == '__main__':
    unittest.main()
