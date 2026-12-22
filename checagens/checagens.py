#!/usr/bin/env python3
"""Checagens mecânicas do portfólio (Item 10 do inventário de
externalização, 21/12/2026). Pacote e conta de cota:
~/workspace/criando/atestados/2026-12-21-checagens-mecanicas-portfolio-atestado.md

Três checagens sobre a árvore do site (a mesma que vai ao ar em
MacielG/MacielG.github.io):
  (a) links internos resolvem para arquivo existente; links externos
      respondem (HEAD/GET, timeout 10 s, no máximo 1 retentativa);
  (c) travas de tamanho de travas.json (bruto e gzip); arquivo sem
      trava casada é só reportado (10 maiores), sem veredito.
A checagem (b), o laboratório jsdom, roda à parte (checagens/lab/).

Exit: 0 = nada a reportar · 1 = quebra dura (interno quebrado ou
trava violada) · 2 = só externos falhos.
A checagem APONTA; não corrige nada (nenhum push automático).
"""
import argparse
import fnmatch
import gzip
import json
import os
import sys
import urllib.error
import urllib.request
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlparse

MAX_TENTATIVAS_EXTERNO = 2  # 1 tentativa + 1 retentativa (teto fechado da cota)
TIMEOUT_EXTERNO_S = 10
DOMINIO_PROPRIO = "macielg.github.io"
EXCLUIR_PADRAO = [".git", "node_modules", "checagens/testes"]
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                    "(KHTML, like Gecko) Chrome/120.0 Safari/537.36"}


class Coletor(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.refs = []

    def handle_starttag(self, tag, attrs):
        for nome, valor in attrs:
            if nome in ("href", "src") and valor:
                self.refs.append(valor.strip())


def classificar(url):
    """-> 'ignorar' | 'interno' | 'externo'"""
    if not url or url.startswith("#"):
        return "ignorar"
    esquema = urlparse(url).scheme.lower()
    if esquema in ("mailto", "tel", "javascript", "data", "sms", "ftp"):
        return "ignorar"
    if esquema in ("http", "https"):
        host = (urlparse(url).hostname or "").lower()
        return "interno" if host == DOMINIO_PROPRIO else "externo"
    if url.startswith("//"):
        host = (urlparse("https:" + url).hostname or "").lower()
        return "interno" if host == DOMINIO_PROPRIO else "externo"
    return "interno"


def caminho_alvo(url):
    """Parte de caminho de uma URL interna (sem query/fragmento)."""
    p = urlparse(url)
    return unquote(p.path or "")


def resolver_interno(raiz, pagina_rel, url):
    """Resolve uma referência interna para um Path sob `raiz` (ou None
    se escapar da árvore). pagina_rel é o caminho da página, relativo
    à raiz, em formato posix."""
    alvo = caminho_alvo(url)
    base = Path(os.path.normpath(raiz))
    if alvo.startswith("/"):
        destino = base / alvo.lstrip("/")
    else:
        destino = base / Path(pagina_rel).parent / alvo
    destino = Path(os.path.normpath(destino))
    try:
        destino.relative_to(base)
    except ValueError:
        return None  # escapa da árvore
    if destino.is_dir():
        destino = destino / "index.html"
    return destino


def medir(caminho):
    dados = Path(caminho).read_bytes()
    return len(dados), len(gzip.compress(dados, compresslevel=9))


def excluido(rel_posix, padroes):
    for padrao in padroes:
        if "/" not in padrao:
            # nome solto (ex.: node_modules, .git): casa qualquer segmento
            if padrao in rel_posix.split("/"):
                return True
        elif rel_posix == padrao or rel_posix.startswith(padrao.rstrip("/") + "/"):
            return True
    return False


def varrer(raiz, excluir):
    """Devolve (paginas, arquivos): listas de Path relativos à raiz."""
    raiz = Path(raiz)
    paginas, arquivos = [], []
    for dirpath, dirnames, filenames in os.walk(raiz):
        rel_dir = Path(dirpath).relative_to(raiz).as_posix()
        dirnames[:] = [d for d in dirnames
                       if not excluido((rel_dir + "/" + d).lstrip("./"), excluir)]
        for nome in filenames:
            rel = (rel_dir + "/" + nome).lstrip("./")
            if excluido(rel, excluir):
                continue
            arquivos.append(Path(dirpath) / nome)
            if nome.lower().endswith((".html", ".htm")):
                paginas.append(Path(dirpath) / nome)
    return paginas, arquivos


def checar_interno(raiz, pagina):
    """Devolve a lista de referências internas quebradas de uma página."""
    raiz = Path(raiz)
    pagina_rel = pagina.relative_to(raiz).as_posix()
    coletor = Coletor()
    coletor.feed(pagina.read_text(encoding="utf-8", errors="replace"))
    quebrados = []
    for ref in coletor.refs:
        if classificar(ref) != "interno":
            continue
        destino = resolver_interno(raiz, pagina_rel, ref)
        if destino is None or not destino.exists():
            quebrados.append(ref)
    return quebrados


def coletar_externos(raiz, paginas):
    urls = set()
    for pagina in paginas:
        coletor = Coletor()
        coletor.feed(pagina.read_text(encoding="utf-8", errors="replace"))
        for ref in coletor.refs:
            if classificar(ref) == "externo":
                urls.add("https:" + ref if ref.startswith("//") else ref)
    return sorted(urls)


def checar_externo(url):
    """Até MAX_TENTATIVAS_EXTERNO tentativas. Devolve (ok, detalhe)."""
    detalhe = ""
    for tentativa in range(MAX_TENTATIVAS_EXTERNO):
        for metodo in ("HEAD", "GET"):
            try:
                req = urllib.request.Request(url, headers=UA, method=metodo)
                with urllib.request.urlopen(req, timeout=TIMEOUT_EXTERNO_S) as r:
                    return (r.status < 400), f"HTTP {r.status} ({metodo})"
            except urllib.error.HTTPError as e:
                detalhe = f"HTTP {e.code} ({metodo})"
                if e.code in (405, 501) and metodo == "HEAD":
                    continue  # tenta GET
                if e.code < 500:
                    return False, detalhe
                break  # 5xx: vai para a retentativa
            except Exception as e:  # timeout, DNS, conexão
                detalhe = f"{type(e).__name__}: {str(e)[:80]}"
                break
    return False, detalhe


def avaliar_travas(raiz, arquivos, travas):
    """Devolve (violacoes, tamanhos) — tamanhos: [(rel, bruto, gzip)]."""
    raiz = Path(raiz)
    violacoes, tamanhos = [], []
    for arq in arquivos:
        rel = arq.relative_to(raiz).as_posix()
        bruto, gz = medir(arq)
        tamanhos.append((rel, bruto, gz))
        for trava in travas:
            if fnmatch.fnmatch(rel, trava["glob"]):
                if bruto > trava["max_bruto_bytes"] or gz > trava["max_gzip_bytes"]:
                    violacoes.append({
                        "arquivo": rel, "bruto": bruto, "gzip": gz,
                        "max_bruto": trava["max_bruto_bytes"],
                        "max_gzip": trava["max_gzip_bytes"],
                        "origem": trava.get("origem", ""),
                    })
                break
    tamanhos.sort(key=lambda t: -t[1])
    return violacoes, tamanhos


def main(argv=None):
    ap = argparse.ArgumentParser(description="Checagens mecanicas do portfolio")
    ap.add_argument("--raiz", required=True)
    ap.add_argument("--travas", default=None,
                    help="padrao: <raiz>/checagens/travas.json se existir")
    ap.add_argument("--saida", default=None, help="arquivo do relatorio (md)")
    ap.add_argument("--sem-externos", action="store_true",
                    help="pula a conferencia HTTP dos links externos")
    ap.add_argument("--excluir", action="append", default=None,
                    help="padrao extra de exclusao (repetivel)")
    args = ap.parse_args(argv)

    raiz = Path(args.raiz).resolve()
    excluir = list(EXCLUIR_PADRAO) + (args.excluir or [])
    caminho_travas = Path(args.travas) if args.travas else raiz / "checagens" / "travas.json"
    travas = []
    if caminho_travas.exists():
        travas = json.loads(caminho_travas.read_text(encoding="utf-8"))

    paginas, arquivos = varrer(raiz, excluir)

    internos_quebrados = []
    for pagina in paginas:
        for ref in checar_interno(raiz, pagina):
            internos_quebrados.append((pagina.relative_to(raiz).as_posix(), ref))

    externos_falhos = []
    urls_externas = []
    if not args.sem_externos:
        urls_externas = coletar_externos(raiz, paginas)
        for url in urls_externas:
            ok, detalhe = checar_externo(url)
            if not ok:
                externos_falhos.append((url, detalhe))

    violacoes, tamanhos = avaliar_travas(raiz, arquivos, travas)

    linhas = ["# Relatório — checagens mecânicas do portfólio", ""]
    linhas.append(f"- Páginas varridas: {len(paginas)} · arquivos medidos: {len(arquivos)}")
    linhas.append(f"- Links externos únicos conferidos: {len(urls_externas)}"
                  + (" (conferência pulada)" if args.sem_externos else ""))
    linhas.append("")
    linhas.append(f"## Links internos quebrados: {len(internos_quebrados)}")
    for pagina, ref in internos_quebrados:
        linhas.append(f"- `{pagina}` → `{ref}`")
    linhas.append("")
    linhas.append(f"## Links externos falhos: {len(externos_falhos)}")
    for url, detalhe in externos_falhos:
        linhas.append(f"- {url} — {detalhe}")
    linhas.append("")
    linhas.append(f"## Travas de tamanho violadas: {len(violacoes)}")
    for v in violacoes:
        linhas.append(f"- `{v['arquivo']}`: bruto {v['bruto']} B (máx {v['max_bruto']}), "
                      f"gzip {v['gzip']} B (máx {v['max_gzip']}) — {v['origem']}")
    linhas.append("")
    linhas.append("## Maiores arquivos (só relatório, sem veredito)")
    for rel, bruto, gz in tamanhos[:10]:
        linhas.append(f"- `{rel}`: {bruto} B (gzip {gz} B)")
    relatorio = "\n".join(linhas) + "\n"

    if args.saida:
        Path(args.saida).write_text(relatorio, encoding="utf-8")
    print(relatorio)

    if internos_quebrados or violacoes:
        return 1
    if externos_falhos:
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
