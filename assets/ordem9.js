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

   PACOTE RICO+ — LOTE 1 (aprovação dele em 20/12/2026 ~10:17,
   "pacote inteiro no portfólio inteiro"): este arquivo também cuida
   da revelação ao rolar (.revela, .cluster e .gc-cruzamento ganham
   .viu uma vez) e da inclinação 3D leve ([data-inclina], com o
   holofote --mx/--my dos miolos). Tudo só no rico, só com ponteiro
   fino e sem reduced-motion; os efeitos visuais moram no tokens.css.
   A classe "o9js" no <html> é o sinal de que há JS: os pré-estados
   que escondem conteúdo no CSS só valem com ela — sem JS, nada some.
   Mapeamento item×página: demos-ampliacao-progresso.md.

   FILTRO POR GÊNERO — /projetos (decisão dele em 20/12/2026):
   a página foi reorganizada por gêneros; os chips [data-filtro] no
   topo da grade filtram os cartões [data-generos]. É FUNCIONAL, não
   decorativo: vale igual no rico e no leve, sem recarregar, e a
   escolha vai para o hash (#genero=<id>) — abrir com o hash já vem
   filtrado. Um cartão pode ter 2 gêneros ("sob-medida" é o
   secundário). As contagens dos chips são calculadas do DOM na
   largada (a verdade é o DOM, não o número digitado no HTML).
   ===================================================================== */
(function () {
  "use strict";

  document.documentElement.classList.add("o9js");

  var CHAVE_MODO = "gc-modo";          // "leve" = escolha do visitante
  var CHAVE_OFERTA = "gc-oferta-leve"; // "fechada" = dispensou o botão

  function ler(chave) { try { return sessionStorage.getItem(chave); } catch (e) { return null; } }
  function gravar(chave, valor) { try { sessionStorage.setItem(chave, valor); } catch (e) {} }

  function nivelAtual() {
    return document.documentElement.dataset.nivel || "rico";
  }
  function aplicarNivel(n) {
    document.documentElement.dataset.nivel = n;
    if (n === "leve") {
      /* o leve é a referência intocada: desfaz qualquer inclinação
         aplicada pelo Rico+ antes da troca */
      var els = document.querySelectorAll("[data-inclina]");
      for (var i = 0; i < els.length; i++) els[i].style.transform = "";
    }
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

  /* ---------------- Rico+: revelação ao rolar ----------------
     Marca .viu UMA vez em .revela (blocos abaixo da dobra), .cluster
     (ícones que se desenham em /projetos) e .gc-cruzamento (pulso do
     CTA). O visual é CSS (tokens.css), atrás de html.o9js + rico. */
  function iniciarRevela() {
    var alvos = document.querySelectorAll(".revela, .cluster, .gc-cruzamento");
    if (!alvos.length) return;
    if (!("IntersectionObserver" in window)) {
      for (var i = 0; i < alvos.length; i++) alvos[i].classList.add("viu");
      return;
    }
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("viu"); io.unobserve(en.target); }
      });
    }, { threshold: 0.18 });
    for (var j = 0; j < alvos.length; j++) io.observe(alvos[j]);
  }

  /* ---------------- Rico+: inclinação 3D leve + holofote ----------------
     [data-inclina="graus"]: inclina o artefato seguindo o ponteiro
     (máx. o valor do atributo) e alimenta --mx/--my, o holofote do
     miolo em /projetos. Só no rico, só ponteiro fino, nunca com
     reduced-motion. No leve, o handler nem age (e aplicarNivel limpa
     o que estiver aplicado). */
  function iniciarInclinacao() {
    var els = document.querySelectorAll("[data-inclina]");
    if (!els.length) return;
    var fino = false, reduz = false;
    try {
      fino = window.matchMedia("(pointer:fine)").matches;
      reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {}
    if (!fino || reduz) return;
    for (var i = 0; i < els.length; i++) {
      (function (el) {
        var max = parseFloat(el.getAttribute("data-inclina")) || 3.5;
        if (el.parentElement) el.parentElement.style.perspective = "1000px";
        el.addEventListener("pointermove", function (ev) {
          if (nivelAtual() === "leve") return;
          var r = el.getBoundingClientRect();
          if (!r.width || !r.height) return;
          var px = (ev.clientX - r.left) / r.width;
          var py = (ev.clientY - r.top) / r.height;
          el.style.transition = "transform .12s ease-out";
          el.style.transform =
            "rotateY(" + ((px - 0.5) * 2 * max).toFixed(2) + "deg)" +
            " rotateX(" + ((0.5 - py) * 2 * max).toFixed(2) + "deg)";
          el.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
          el.style.setProperty("--my", (py * 100).toFixed(1) + "%");
        });
        el.addEventListener("pointerleave", function () {
          el.style.transition = "transform .55s cubic-bezier(.22,1,.36,1)";
          el.style.transform = "";
        });
      })(els[i]);
    }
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

  /* ---------------- /projetos: filtro por gênero ----------------
     Sem chips na página, não faz nada (home e /catalogo intactas).
     Cartão exibido nunca fica preso no pré-estado do Rico+: quem já
     está na viewport ganha .viu na hora; quem está abaixo da dobra,
     o IntersectionObserver da revelação resolve ao rolar (ele
     observa o cartão, esteja ele oculto ou não). */
  function iniciarFiltro() {
    var chips = document.querySelectorAll("[data-filtro]");
    if (!chips.length) return;
    var cartoes = document.querySelectorAll("[data-generos]");
    var secoes = document.querySelectorAll("section.cluster");
    var i, j;

    function generosDe(el) {
      return (el.getAttribute("data-generos") || "").split(/\s+/);
    }

    /* contagens a partir do DOM */
    var cont = { todos: cartoes.length };
    for (i = 0; i < cartoes.length; i++) {
      var gs = generosDe(cartoes[i]);
      for (j = 0; j < gs.length; j++) {
        if (gs[j]) cont[gs[j]] = (cont[gs[j]] || 0) + 1;
      }
    }
    for (i = 0; i < chips.length; i++) {
      var n = chips[i].querySelector(".chip-n");
      var f0 = chips[i].getAttribute("data-filtro");
      if (n && cont[f0] != null) n.textContent = cont[f0];
    }

    function aplicar(f) {
      for (i = 0; i < chips.length; i++) {
        var ativo = chips[i].getAttribute("data-filtro") === f;
        chips[i].classList.toggle("on", ativo);
        chips[i].setAttribute("aria-pressed", ativo ? "true" : "false");
      }
      for (i = 0; i < cartoes.length; i++) {
        var mostra = f === "todos" || generosDe(cartoes[i]).indexOf(f) >= 0;
        cartoes[i].hidden = !mostra;
        if (mostra && !cartoes[i].classList.contains("viu")) {
          var r = cartoes[i].getBoundingClientRect();
          if (r.top < (window.innerHeight || 0) && r.bottom > 0) {
            cartoes[i].classList.add("viu");
          }
        }
      }
      for (i = 0; i < secoes.length; i++) {
        var algum = false;
        var dentro = secoes[i].querySelectorAll("[data-generos]");
        for (j = 0; j < dentro.length; j++) {
          if (!dentro[j].hidden) { algum = true; break; }
        }
        secoes[i].hidden = !algum;
      }
    }

    for (i = 0; i < chips.length; i++) {
      chips[i].addEventListener("click", function () {
        var f = this.getAttribute("data-filtro");
        aplicar(f);
        try {
          history.replaceState(null, "", f === "todos"
            ? location.pathname + location.search
            : "#genero=" + f);
        } catch (e) {}
      });
    }

    var inicial = "todos";
    var m = /genero=([a-z-]+)/.exec(location.hash || "");
    if (m) {
      for (i = 0; i < chips.length; i++) {
        if (chips[i].getAttribute("data-filtro") === m[1]) inicial = m[1];
      }
    }
    aplicar(inicial);
  }

  /* ---------------- /projetos: pré-visualização ao passar o mouse ----------------
     Pedido expresso do Guilherme (20/12/2026): "é o front end que vende
     o projeto" — sobre o cartão com [data-previa-slug], no RICO e com
     ponteiro fino (mouse/caneta), uma janelinha flutuante (exceção C1)
     mostra o print principal REAL do projeto, carregado preguiçosamente
     de assets/prints/<slug>.js. No leve e no toque, nada: o cartão
     segue link normal para a apresentação. A janelinha é decorativa
     (aria-hidden, pointer-events:none), fecha ao sair do cartão, ao
     rolar, ao filtrar e ao aceitar o leve — e nunca prende cartão
     oculto pelo filtro (cartão [hidden] não recebe ponteiro/foco). */
  function iniciarPrevia() {
    var cards = document.querySelectorAll("[data-previa-slug]");
    if (!cards.length) return;
    var fino = false;
    try { fino = window.matchMedia("(pointer:fine)").matches; } catch (e) {}
    if (!fino) return;
    var caixa = null, alvo = null, carregando = {};
    function fechar() {
      if (caixa && caixa.parentNode) caixa.parentNode.removeChild(caixa);
      caixa = null; alvo = null;
    }
    function posicionar(card) {
      if (!caixa) return;
      var r = card.getBoundingClientRect();
      var w = caixa.offsetWidth, h = caixa.offsetHeight;
      var x = Math.min(Math.max(8, r.left), Math.max(8, window.innerWidth - w - 8));
      var y = r.top - h - 10;
      if (y < 8) y = Math.min(r.bottom + 10, Math.max(8, window.innerHeight - h - 8));
      caixa.style.left = x + "px";
      caixa.style.top = y + "px";
    }
    function mostrar(card) {
      if (nivelAtual() !== "rico") return;
      var slug = card.getAttribute("data-previa-slug");
      var P = (window.__GC_PRINTS__ || {})[slug];
      if (!P || !P.principal) { carregar(slug, card); return; }
      if (alvo === card && caixa) { posicionar(card); return; }
      fechar();
      alvo = card;
      caixa = document.createElement("div");
      caixa.className = "previa-flut";
      caixa.setAttribute("aria-hidden", "true");
      caixa.setAttribute("data-i18n-skip", "");
      var im = document.createElement("img");
      im.alt = "";
      im.src = P.principal;
      caixa.appendChild(im);
      var titulo = card.querySelector("h3");
      if (titulo) {
        var leg = document.createElement("span");
        leg.className = "previa-leg";
        leg.textContent = titulo.textContent;
        caixa.appendChild(leg);
      }
      document.body.appendChild(caixa);
      posicionar(card);
    }
    function carregar(slug, card) {
      alvo = card;
      if (carregando[slug]) return;
      carregando[slug] = true;
      var s = document.createElement("script");
      s.src = "../assets/prints/" + slug + ".js";
      s.onload = function () { if (alvo === card) mostrar(card); };
      document.head.appendChild(s);
    }
    for (var i = 0; i < cards.length; i++) {
      (function (card) {
        card.addEventListener("pointerenter", function (ev) {
          if (ev.pointerType && ev.pointerType !== "mouse" && ev.pointerType !== "pen") return;
          mostrar(card);
        });
        card.addEventListener("pointerleave", fechar);
        card.addEventListener("focusin", function () { mostrar(card); });
        card.addEventListener("focusout", fechar);
      })(cards[i]);
    }
    window.addEventListener("scroll", fechar, { passive: true });
    window.addEventListener("resize", fechar);
    var chips = document.querySelectorAll("[data-filtro]");
    for (var j = 0; j < chips.length; j++) chips[j].addEventListener("click", fechar);
    document.addEventListener("click", function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest(".gc-lo-ir")) fechar();
    });
  }

  function iniciar() {
    iniciarModo();
    iniciarMiolo();
    iniciarRevela();
    iniciarInclinacao();
    iniciarAcento();
    iniciarFiltro();
    iniciarPrevia();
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
