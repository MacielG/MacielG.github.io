/* Cópia vendada para o CI (pacote checagens-mecanicas-portfolio,
   Item 10 da externalização, 21/12/2026). Única diferença para o
   original em ~/space-prova/lab/lab-navegacao.js: a base vem de
   LAB_BASE, com o mesmo padrão 127.0.0.1:8901. */
/* Laboratório de NAVEGAÇÃO (caso permanente de regressão — defeito
   relatado pelo Guilherme em 20/12/2026: "o logo não volta"):
   em TODA página do chassis, a marca (selo GC + nome) é UM link que
   volta um nível — projeto → /projetos; /projetos → home; /catalogo →
   home; home → ela mesma. E o destino resolve e carrega (200). */
const { JSDOM } = require("jsdom");

const BASE = process.env.LAB_BASE || "http://127.0.0.1:8901";
const PAGINAS = [
  ["/", "/"],
  ["/projetos/", "/"],
  ["/catalogo/", "/"],
  ["/projetos/admute/", "/projetos/"],
  ["/projetos/corrida-drl/", "/projetos/"],
  ["/projetos/ecosim/", "/projetos/"],
  ["/projetos/ia-scientist/", "/projetos/"],
  ["/projetos/mesclador/", "/projetos/"],
  ["/projetos/music-analyzer/", "/projetos/"],
  ["/projetos/otimizador/", "/projetos/"],
  ["/projetos/pronunciation-trainer/", "/projetos/"],
  ["/projetos/raytracer/", "/projetos/"],
  ["/projetos/report-generator/", "/projetos/"],
  ["/projetos/wine-recommender/", "/projetos/"],
  ["/projetos/simulacao-particulas/", "/projetos/"],
];

async function carregar(caminho) {
  const dom = await JSDOM.fromURL(BASE + caminho, {
    runScripts: "dangerously", resources: "usable", pretendToBeVisual: true,
  });
  await new Promise((r) => setTimeout(r, 350));
  return dom;
}

(async () => {
  let falhas = 0;
  for (const [pagina, destinoEsperado] of PAGINAS) {
    const dom = await carregar(pagina);
    const link = dom.window.document.querySelector("header.gc-topo a.gc-marca-link");
    let ok = !!link;
    let detalhe = "sem a.gc-marca-link no cabeçalho";
    if (link) {
      const resolvido = new URL(link.getAttribute("href"), BASE + pagina).pathname;
      const selo = link.querySelector(".gc-selo");
      const marca = link.querySelector(".gc-marca");
      ok = resolvido === destinoEsperado && !!selo && !!marca &&
           marca.textContent.includes("GC Solutions");
      detalhe = `href=${link.getAttribute("href")} → ${resolvido} (esperado ${destinoEsperado})`;
      // o destino carrega?
      if (ok) {
        const alvo = await carregar(destinoEsperado);
        ok = !!alvo.window.document.querySelector("header.gc-topo");
        detalhe += ok ? " · destino carrega" : " · destino NÃO carrega";
        alvo.window.close();
      }
    }
    console.log((ok ? "PASS" : "FAIL") + " | " + pagina + " | " + detalhe);
    if (!ok) falhas++;
    dom.window.close();
  }
  console.log(falhas === 0 ? "NAV-OK" : "NAV-FALHOU " + falhas);
  process.exit(falhas ? 1 : 0);
})();
