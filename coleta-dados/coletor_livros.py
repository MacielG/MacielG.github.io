#!/usr/bin/env python3
"""
Coletor de livros — demonstração de coleta de dados públicos (scraping).

Coleta título, preço, avaliação, disponibilidade e link dos livros da loja
de demonstração https://books.toscrape.com — um site público criado
justamente para praticar coleta de dados — e grava um CSV limpo.

Uso:
    python3 coletor_livros.py                 # coleta 3 páginas (60 livros)
    python3 coletor_livros.py --paginas 5     # coleta 5 páginas
    python3 coletor_livros.py --saida meu.csv # outro arquivo de saída

Sem dependências externas: só a biblioteca padrão do Python.
Limites respeitados: apenas dados públicos de página aberta, pausa entre
requisições, User-Agent identificado e nenhum acesso a área restrita.
"""
import argparse
import csv
import re
import sys
import time
import urllib.request
from html import unescape
from urllib.parse import urljoin

BASE = "https://books.toscrape.com/"
USER_AGENT = "ColetorDemo/1.0 (demonstracao de coleta de dados publicos)"
PAUSA_S = 0.5  # pausa entre páginas: coleta educada, sem martelar o servidor

AVALIACOES = {"One": 1, "Two": 2, "Three": 3, "Four": 4, "Five": 5}


def baixar(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read().decode("utf-8", errors="replace")


def extrair_livros(html: str, url_pagina: str) -> list[dict]:
    """Extrai os livros de uma página de listagem do site de demonstração."""
    livros = []
    # Cada livro fica num bloco <article class="product_pod"> ... </article>
    for bloco in re.findall(r'<article class="product_pod">(.*?)</article>', html, re.S):
        m_titulo = re.search(r'<h3><a href="([^"]+)" title="([^"]+)"', bloco)
        m_preco = re.search(r'<p class="price_color">£([\d.]+)</p>', bloco)
        m_aval = re.search(r'<p class="star-rating (\w+)"', bloco)
        em_estoque = "In stock" in bloco
        if not (m_titulo and m_preco and m_aval):
            continue
        livros.append({
            "titulo": unescape(m_titulo.group(2)).strip(),
            "preco_gbp": f"{float(m_preco.group(1)):.2f}",
            "avaliacao": AVALIACOES.get(m_aval.group(1), ""),
            "disponibilidade": "Em estoque" if em_estoque else "Fora de estoque",
            "link": urljoin(url_pagina, m_titulo.group(1)),
        })
    return livros


def proxima_pagina(html: str, url_atual: str) -> str | None:
    m = re.search(r'<li class="next"><a href="([^"]+)"', html)
    if not m:
        return None
    base = url_atual.rsplit("/", 1)[0] + "/"
    return base + m.group(1)


def main() -> int:
    ap = argparse.ArgumentParser(description="Coleta livros da loja de demonstração.")
    ap.add_argument("--paginas", type=int, default=3, help="quantas páginas coletar (padrão: 3)")
    ap.add_argument("--saida", default="livros_coletados.csv", help="arquivo CSV de saída")
    args = ap.parse_args()

    url = BASE + "index.html"
    todos: list[dict] = []
    for pagina in range(1, args.paginas + 1):
        if not url:
            break
        print(f"Página {pagina}: {url}")
        html = baixar(url)
        livros = extrair_livros(html, url)
        print(f"  {len(livros)} livros extraídos")
        todos.extend(livros)
        url = proxima_pagina(html, url)
        if url and pagina < args.paginas:
            time.sleep(PAUSA_S)

    campos = ["titulo", "preco_gbp", "avaliacao", "disponibilidade", "link"]
    with open(args.saida, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=campos)
        w.writeheader()
        w.writerows(todos)
    print(f"\nPronto: {len(todos)} livros gravados em {args.saida}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
