#!/usr/bin/env python3
"""Suíte do checker de links/travas — offline (sem HTTP externo).
Roda com: python3 -m unittest discover -s checagens/testes -v
(a partir da raiz do site)
"""
import os
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
import checagens  # noqa: E402


class TestClassificar(unittest.TestCase):
    def test_ignorar(self):
        for url in ["#topo", "mailto:a@b.c", "tel:+5511", "javascript:void(0)",
                    "data:image/png;base64,xx", ""]:
            self.assertEqual(checagens.classificar(url), "ignorar", url)

    def test_externo(self):
        for url in ["https://wa.me/5511", "http://github.com/MacielG",
                    "//cdn.jsdelivr.net/lib.js", "https://www.instagram.com/x"]:
            self.assertEqual(checagens.classificar(url), "externo", url)

    def test_interno(self):
        for url in ["pagina.html", "../assets/gc.css", "/projetos/",
                    "https://macielg.github.io/projetos/", "//macielg.github.io/x"]:
            self.assertEqual(checagens.classificar(url), "interno", url)


class TestResolver(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        raiz = Path(self.tmp.name)
        (raiz / "index.html").write_text("home")
        (raiz / "assets").mkdir()
        (raiz / "assets" / "gc.css").write_text("css")
        (raiz / "projetos" / "demo").mkdir(parents=True)
        (raiz / "projetos" / "demo" / "index.html").write_text("demo")
        (raiz / "projetos" / "index.html").write_text("lista")
        self.raiz = raiz

    def tearDown(self):
        self.tmp.cleanup()

    def test_relativo_irmao(self):
        d = checagens.resolver_interno(self.raiz, "projetos/demo/index.html", "../../assets/gc.css")
        self.assertTrue(d.exists())

    def test_absoluto_na_raiz(self):
        d = checagens.resolver_interno(self.raiz, "projetos/demo/index.html", "/index.html")
        self.assertTrue(d.exists())

    def test_dominio_proprio(self):
        d = checagens.resolver_interno(self.raiz, "index.html",
                                       "https://macielg.github.io/projetos/")
        self.assertTrue(d.exists())
        self.assertEqual(d.name, "index.html")

    def test_diretorio_vira_index(self):
        d = checagens.resolver_interno(self.raiz, "index.html", "projetos/demo/")
        self.assertEqual(d.name, "index.html")
        self.assertTrue(d.exists())

    def test_inexistente(self):
        d = checagens.resolver_interno(self.raiz, "index.html", "nao-existe.html")
        self.assertFalse(d.exists())

    def test_escapar_da_raiz(self):
        d = checagens.resolver_interno(self.raiz, "index.html", "../../../etc/passwd")
        self.assertIsNone(d)


class TestTravas(unittest.TestCase):
    def test_medir(self):
        with tempfile.TemporaryDirectory() as t:
            p = Path(t) / "a.txt"
            p.write_bytes(b"abc" * 1000)
            bruto, gz = checagens.medir(p)
            self.assertEqual(bruto, 3000)
            self.assertLess(gz, bruto)

    def test_violacao_e_respeito(self):
        with tempfile.TemporaryDirectory() as t:
            raiz = Path(t)
            (raiz / "grande.html").write_bytes(b"x" * 2000)
            (raiz / "pequeno.html").write_bytes(b"x" * 100)
            travas = [{"glob": "grande.html", "max_bruto_bytes": 1000,
                       "max_gzip_bytes": 90000, "origem": "teste"},
                      {"glob": "pequeno.html", "max_bruto_bytes": 1000,
                       "max_gzip_bytes": 90000, "origem": "teste"}]
            arquivos = [raiz / "grande.html", raiz / "pequeno.html"]
            violacoes, tamanhos = checagens.avaliar_travas(raiz, arquivos, travas)
            self.assertEqual([v["arquivo"] for v in violacoes], ["grande.html"])
            self.assertEqual(tamanhos[0][0], "grande.html")


if __name__ == "__main__":
    unittest.main()
