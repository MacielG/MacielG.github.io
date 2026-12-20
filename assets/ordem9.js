/* =====================================================================
   GC Solutions — Ordem 9: modo de exibição + seletor de acento

   MODO DE EXIBIÇÃO — EMENDA DO GUILHERME (20/12/2026 ~09:53), que
   SUBSTITUI a degradação proativa da Ordem 9: "deixa sempre no modo
   rico e se travar ou demorar aparece um botão sutil para ir para o
   modo leve". Regra vigente:
     - RICO é o padrão para TODOS. Nenhum sinal estático (memória,
       núcleos, rede, Save-Data) força o leve antes da pintura — o
       classificador antigo fazia iPhone cair no leve só pelo número
       de núcleos que o Safari expõe, e notebook modesto pelo escore.
     - A sonda de FPS continua, mas como GATILHO: duas janelas seguidas
       de FPS baixo sustentado (<30 ou >35% de quadros longos) mostram
       um BOTÃO SUTIL oferecendo o leve. Uma janela ruim isolada
       (pico de carregamento, térmica momentânea) NÃO dispara nada.
     - O botão é dispensável: fechar uma vez e ele não volta na sessão
       (sessionStorage "gc-oferta-leve"="fechada").
     - Aceitar troca SEM recarregar: html[data-nivel] vira "leve" na
       hora (a camada rica é CSS puro atrás desse atributo) e a escolha
       fica na sessão (sessionStorage "gc-modo"="leve") — as próximas
       páginas já abrem leves, pelo script inline do <head>.
     - prefers-reduced-motion NÃO força o leve em silêncio (decisão
       registrada na emenda): o modo continua rico, as animações já são
       contidas pelo CSS (@media reduce) e o botão de oferta aparece
       visível desde o início — o caminho pro leve fica a um toque,
       com rastro, nunca imposto.
   A chave antiga "gc-perf" (sessionStorage) foi APOSENTADA: ela
   gravava decisões FORÇADAS pelo detector antigo, não escolhas.

   SELETOR DE ACENTO: botões [data-acento-btn="azul|verde|terracota"]
   trocam o atributo data-acento do componente [data-acento] mais
   próximo (a vitrine do catálogo). Um bloco só muda: --gc-cor.
   A escolha fica salva em localStorage "gc-acento".

   Miolo de /projetos: IntersectionObserver marca .miolo-demo.viu UMA
   vez (as barras e a linha do gráfico se desenham na entrada — camada
   rica, só CSS depois da classe).
   ===================================================================== */
(function () {
  "use strict";

  var CHAVE_MODO = "gc-modo";          // "leve" = escolha do visitante
  var CHAVE_OFERTA = "gc-oferta-leve"; // "fechada" = dispensou o botão

  function ler(chave) { try { return sessionStorage.getItem(chave); } catch (e) { return null; } }
  function gravar(chave, valor) { try { sessionStorage.setItem(chave, valor); } catch (e) {} }

  function nivelAtual() {
    return document.documentElement.dataset.nivel || "rico";
  }
  function aplicarNivel(n) {
    document.documentElement.dataset.nivel = n;
  }

  /* ponto de partida: rico, salvo escolha registrada na sessão */
  if (!document.documentElement.dataset.nivel) {
    aplicarNivel(ler(CHAVE_MODO) === "leve" ? "leve" : "rico");
  }

  /* ---------------- botão sutil de oferta do leve ---------------- */
  var TEXTOS = {
    pt: { pergunta: "Travando?", ir: "Versão leve", fechar: "Fechar oferta" },
    en: { pergunta: "Running slow?", ir: "Light version", fechar: "Dismiss" },
    es: { pergunta: "¿Va lento?", ir: "Versión ligera", fechar: "Cerrar" }
  };
  function idioma() {
    try {
      var salvo = localStorage.getItem("gc-lang");
      if (salvo && TEXTOS[salvo]) return salvo;
    } catch (e) {}
    var nav = (navigator.language || "pt").toLowerCase().split("-")[0];
    return TEXTOS[nav] ? nav : "pt";
  }

  var caixa = null;
  function mostrarOferta() {
    if (caixa || nivelAtual() === "leve" || ler(CHAVE_OFERTA) === "fechada") return;
    var t = TEXTOS[idioma()];
    caixa = document.createElement("div");
    caixa.className = "gc-leve-oferta";
    caixa.setAttribute("data-i18n-skip", "");
    caixa.setAttribute("role", "group");
    caixa.setAttribute("aria-label", t.pergunta);
    var txt = document.createElement("span");
    txt.className = "gc-lo-txt";
    txt.textContent = t.pergunta;
    var ir = document.createElement("button");
    ir.type = "button";
    ir.className = "gc-lo-ir";
    ir.textContent = t.ir;
    ir.addEventListener("click", function () {
      gravar(CHAVE_MODO, "leve");
      aplicarNivel("leve");
      esconderOferta();
    });
    var x = document.createElement("button");
    x.type = "button";
    x.className = "gc-lo-x";
    x.textContent = "×";
    x.setAttribute("aria-label", t.fechar);
    x.addEventListener("click", function () {
      gravar(CHAVE_OFERTA, "fechada");
      esconderOferta();
    });
    caixa.appendChild(txt);
    caixa.appendChild(ir);
    caixa.appendChild(x);
    document.body.appendChild(caixa);
  }
  function esconderOferta() {
    if (caixa && caixa.parentNode) caixa.parentNode.removeChild(caixa);
    caixa = null;
  }
  /* o seletor de idioma avisa quando troca: o botão acompanha */
  try {
    window.addEventListener("gc-lang-change", function () {
      if (!caixa) return;
      var pai = caixa.parentNode;
      esconderOferta();
      if (pai) mostrarOferta();
    });
  } catch (e) {}

  /* ---------------- sonda de FPS: gatilho, não porteiro ----------------
     Janela de 2s após 300ms de aquecimento (moldes da sonda antiga).
     Ruim = FPS médio < 30 OU > 35% de quadros acima de 50ms.
     Só oferece depois de DUAS janelas ruins SEGUIDAS (sustentado).
     Aba oculta no meio = inconclusivo, sem oferta e sem punição. */
  function sondar() {
    if (nivelAtual() === "leve" || ler(CHAVE_OFERTA) === "fechada") return;
    var ruinsSeguidas = 0;
    function janela() {
      var frames = 0, longos = 0, inicio = 0, ultimo = 0, abortou = false;
      function tick(t) {
        if (nivelAtual() === "leve" || ler(CHAVE_OFERTA) === "fechada") return;
        if (document.hidden) abortou = true;
        if (!inicio) { inicio = ultimo = t; requestAnimationFrame(tick); return; }
        var dt = t - ultimo; ultimo = t;
        if (t - inicio > 300) { frames++; if (dt > 50) longos++; }
        if (t - inicio < 2300 && !abortou) { requestAnimationFrame(tick); return; }
        if (abortou || frames < 20) return; // inconclusivo: não oferece
        var fps = frames / ((t - inicio - 300) / 1000);
        var ruim = fps < 30 || (longos / frames) > 0.35;
        if (!ruim) return; // janela boa encerra a sonda sem oferta
        ruinsSeguidas++;
        if (ruinsSeguidas >= 2) { mostrarOferta(); return; }
        janela(); // confirma numa segunda janela antes de oferecer
      }
      requestAnimationFrame(tick);
    }
    janela();
  }

  function iniciarModo() {
    var reduz = false;
    try {
      reduz = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {}
    if (nivelAtual() === "leve") return;
    if (reduz) { mostrarOferta(); return; } // oferta visível desde o início
    sondar();
  }

  /* ---------------- miolo de /projetos: desenha ao entrar ---------------- */
  function iniciarMiolo() {
    var alvos = document.querySelectorAll(".miolo-demo");
    if (!alvos.length) return;
    if (!("IntersectionObserver" in window)) {
      for (var i = 0; i < alvos.length; i++) alvos[i].classList.add("viu");
      return;
    }
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("viu"); io.unobserve(en.target); }
      });
    }, { threshold: 0.25 });
    for (var j = 0; j < alvos.length; j++) io.observe(alvos[j]);
  }

  /* ---------------- seletor de acento (inalterado) ---------------- */
  function aplicarAcento(comp, nome) {
    if (!comp) return;
    comp.setAttribute("data-acento", nome);
    try { localStorage.setItem("gc-acento", nome); } catch (e) {}
    var btns = comp.querySelectorAll("[data-acento-btn]");
    for (var i = 0; i < btns.length; i++) {
      var ativo = btns[i].getAttribute("data-acento-btn") === nome;
      btns[i].classList.toggle("on", ativo);
      btns[i].setAttribute("aria-pressed", ativo ? "true" : "false");
    }
    var rotulo = comp.querySelector("[data-acento-nome]");
    if (rotulo) {
      var nomes = { azul: "azul", verde: "verde-comércio", terracota: "terracota" };
      rotulo.textContent = nomes[nome] || nome;
    }
  }

  function iniciarAcento() {
    var salvo = null;
    try { salvo = localStorage.getItem("gc-acento"); } catch (e) {}
    var comps = document.querySelectorAll("[data-acento]");
    for (var c = 0; c < comps.length; c++) {
      (function (comp) {
        if (salvo) aplicarAcento(comp, salvo);
        var btns = comp.querySelectorAll("[data-acento-btn]");
        for (var i = 0; i < btns.length; i++) {
          btns[i].addEventListener("click", function () {
            aplicarAcento(comp, this.getAttribute("data-acento-btn"));
          });
        }
      })(comps[c]);
    }
  }

  function iniciar() {
    iniciarModo();
    iniciarMiolo();
    iniciarAcento();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }

  window.GCOrdem9 = {
    nivel: nivelAtual,
    aplicarNivel: aplicarNivel,
    mostrarOferta: mostrarOferta
  };
})();
