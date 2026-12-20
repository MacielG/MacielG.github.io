/* =====================================================================
   GC Solutions — movimento das demos (código próprio, sem bibliotecas).
   Texto subindo com máscara · fade ao rolar · botões magnéticos com
   retorno elástico. Versão contida, para produto de cliente.

   LOADER: demos NÃO têm loader (regra do Guilherme, 20/12/2026) — abrem
   direto no conteúdo. O loader de saudações + a cortina de transição só
   existem em página de portfólio que pedir explicitamente com
   <body data-loader="full">. Nenhuma demo usa esse atributo.

   MODO DE EXIBIÇÃO (emenda do Guilherme, 20/12/2026 ~09:53, que
   SUBSTITUI o detector antigo, igual ao sistema gc.js): "deixa sempre
   no modo rico e se travar ou demorar aparece um botão sutil para ir
   para o modo leve". Completo é o padrão para TODOS — nenhum sinal
   estático força o leve. A sonda de FPS é GATILHO: duas janelas ruins
   seguidas mostram o botão sutil; aceitar troca pro leve
   (html.gc-lite: sem magnético, reveals instantâneos) SEM recarregar;
   fechar dispensa na sessão. Escolha em sessionStorage "gc-modo"="leve"
   e dispensa em "gc-oferta-leve"="fechada". prefers-reduced-motion não
   força o leve: a oferta aparece visível desde o início. A chave
   antiga "gc-perf" foi aposentada (gravava decisões forçadas).
   ===================================================================== */
(function () {
  "use strict";
  var body = document.body;
  var docEl = document.documentElement;
  var reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fino = window.matchMedia("(pointer: fine)").matches && window.innerWidth > 540;
  var temLoader = body.hasAttribute("data-loader"); // só portfólio, nunca demo

  /* ================= modo de exibição (emenda 20/12/2026) ================= */
  var cleanups = [];

  /* ---------- oferta sutil da versão leve ---------- */
  var Oferta = {
    caixa: null,
    textos: {
      pt: { pergunta: "Travando?", ir: "Versão leve", fechar: "Fechar oferta" },
      en: { pergunta: "Running slow?", ir: "Light version", fechar: "Dismiss" },
      es: { pergunta: "¿Va lento?", ir: "Versión ligera", fechar: "Cerrar" }
    },
    idioma: function () {
      try {
        var s = localStorage.getItem("gc-lang");
        if (s && Oferta.textos[s]) return s;
      } catch (e) {}
      var n = (navigator.language || "pt").toLowerCase().split("-")[0];
      return Oferta.textos[n] ? n : "pt";
    },
    mostrar: function () {
      if (Oferta.caixa || Perf.mode === "lite") return;
      if (Perf.stored("gc-oferta-leve") === "fechada") return;
      var t = Oferta.textos[Oferta.idioma()];
      var caixa = document.createElement("div");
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
        Oferta.esconder();
        Perf.goLite("escolha do visitante");
      });
      var x = document.createElement("button");
      x.type = "button";
      x.className = "gc-lo-x";
      x.textContent = "×";
      x.setAttribute("aria-label", t.fechar);
      x.addEventListener("click", function () {
        Perf.store("gc-oferta-leve", "fechada");
        Oferta.esconder();
      });
      caixa.appendChild(txt);
      caixa.appendChild(ir);
      caixa.appendChild(x);
      body.appendChild(caixa);
      Oferta.caixa = caixa;
    },
    esconder: function () {
      if (Oferta.caixa && Oferta.caixa.parentNode) Oferta.caixa.parentNode.removeChild(Oferta.caixa);
      Oferta.caixa = null;
    }
  };
  window.addEventListener("gc-lang-change", function () {
    if (Oferta.caixa) { Oferta.esconder(); Oferta.mostrar(); }
  });

  var Perf = {
    mode: "full",
    decided: false,
    store: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} },
    stored: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    goLite: function (reason) {
      if (Perf.mode === "lite") return;
      Perf.mode = "lite";
      Perf.decided = true;
      Perf.store("gc-modo", "leve");
      docEl.classList.add("gc-lite");
      body.classList.add("gc-lite");
      cleanups.forEach(function (fn) { try { fn(); } catch (e) {} });
      cleanups = [];
      if (window.console && console.info) console.info("[gc] modo leve ativado:", reason);
    },
    // sonda de FPS: GATILHO da oferta, não porteiro — duas janelas ruins
    // SEGUIDAS mostram o botão; janela boa encerra; aba oculta = inconclusivo.
    probeFPS: function () {
      if (Perf.decided) return;
      var ruinsSeguidas = 0;
      function janela() {
        var frames = 0, longFrames = 0, start = 0, last = 0, aborted = false;
        var WARM = 300, WINDOW = 2000;
        function tick(t) {
          if (Perf.decided) return;
          if (document.hidden) { aborted = true; }
          if (!start) { start = last = t; requestAnimationFrame(tick); return; }
          var dt = t - last; last = t;
          if (t - start > WARM) { frames++; if (dt > 50) longFrames++; }
          if (t - start < WINDOW + WARM && !aborted) { requestAnimationFrame(tick); return; }
          if (aborted || frames < 20) { Perf.decided = true; return; }
          var fps = frames / ((t - start - WARM) / 1000);
          var longRatio = longFrames / frames;
          if (fps < 30 || longRatio > 0.35) {
            ruinsSeguidas++;
            if (ruinsSeguidas >= 2) { Perf.decided = true; Oferta.mostrar(); return; }
            janela();
          } else {
            Perf.decided = true;
          }
        }
        requestAnimationFrame(tick);
      }
      janela();
    },
    init: function () {
      if (Perf.stored("gc-modo") === "leve") {
        Perf.mode = "lite"; Perf.decided = true;
        docEl.classList.add("gc-lite"); body.classList.add("gc-lite");
        return;
      }
      if (reduz) { Perf.decided = true; Oferta.mostrar(); return; }
      Perf.probeFPS();
    }
  };
  Perf.init();
  var lite = function () { return Perf.mode === "lite"; };

  /* ---------- conteúdo nasce (sem loader: aparece na hora) ---------- */
  function nascer() {
    var conteudo = document.querySelector(".conteudo-nasce");
    if (conteudo) conteudo.classList.add("vivo");
  }

  /* ---------- loader de saudações — SÓ com data-loader (portfólio) ---------- */
  var sairLoader = null;
  if (temLoader && !lite() && !reduz) {
    var loader = document.createElement("div");
    loader.id = "gc-loader";
    loader.innerHTML = '<div class="saudacao"><span class="ponto"></span><span class="palavra">Olá.</span></div><div class="curva"></div>';
    body.appendChild(loader);
    body.classList.add("travado");
    var palavra = loader.querySelector(".palavra");
    var saud = loader.querySelector(".saudacao");
    var saudacoes = ["Hello.", "Bonjour.", "Ciao.", "Olá.", "Hallo."];
    var i = 0;
    requestAnimationFrame(function () { saud.classList.add("on"); });
    var troca = setInterval(function () {
      i++;
      if (i < saudacoes.length) { palavra.textContent = saudacoes[i]; }
    }, 150);
    sairLoader = function () {
      clearInterval(troca);
      if (loader.parentNode) loader.parentNode.removeChild(loader);
      body.classList.remove("travado");
      nascer();
    };
    setTimeout(function () {
      clearInterval(troca);
      loader.classList.add("saindo");
      body.classList.remove("travado");
      nascer();
      setTimeout(function () { loader.classList.add("fim"); }, 900);
    }, 150 * saudacoes.length + 320);
    // degradação no meio do loader: remove na hora
    cleanups.push(function () { if (sairLoader) sairLoader(); });
  } else {
    body.classList.add("sem-loader"); // CSS mata a transição de "nascer": conteúdo direto
    nascer(); // demo (ou modo leve): direto no conteúdo, sem loader nenhum
  }

  /* ---------- texto com máscara + fades ao rolar ---------- */
  document.querySelectorAll("[data-linhas]").forEach(function (el) {
    if (lite()) { el.classList.add("visivel"); return; } // leve: texto direto
    var palavras = el.textContent.trim().split(/\s+/);
    el.setAttribute("aria-label", el.textContent.trim());
    el.innerHTML = palavras.map(function (p, idx) {
      return '<span class="linha-mask" aria-hidden="true"><span style="transition-delay:' + (idx * 0.035) + 's">' + p + "</span></span>";
    }).join(" ");
  });
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".revela, [data-linhas]"));
  if (lite()) {
    revealEls.forEach(function (el) { el.classList.add("visivel"); });
  } else if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
    cleanups.push(function () {
      io.disconnect();
      revealEls.forEach(function (el) { el.classList.add("visivel"); });
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visivel"); });
  }

  /* ---------- botões magnéticos (só mouse, tela > 540px, modo completo) ---------- */
  if (fino && !lite() && !reduz) {
    document.querySelectorAll(".magnetico").forEach(function (btn) {
      var forca = parseFloat(btn.getAttribute("data-forca") || "22");
      function onMove(e) {
        var r = btn.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        btn.style.transition = "transform .9s cubic-bezier(.16,1,.3,1)";
        btn.style.transform = "translate(" + (x / r.width * forca) + "px," + (y / r.height * forca) + "px)";
      }
      function onLeave() {
        btn.style.transition = "transform 1.1s cubic-bezier(.34,1.4,.64,1)";
        btn.style.transform = "translate(0,0)";
      }
      btn.addEventListener("mousemove", onMove);
      btn.addEventListener("mouseleave", onLeave);
      cleanups.push(function () {
        btn.removeEventListener("mousemove", onMove);
        btn.removeEventListener("mouseleave", onLeave);
        btn.style.transform = "";
        btn.style.transition = "";
      });
    });
  }

  /* ---------- cortina ao sair — SÓ com data-loader (portfólio) ---------- */
  if (temLoader && !lite() && !reduz) {
    var cortina = document.createElement("div");
    cortina.id = "gc-cortina";
    cortina.innerHTML = '<div class="destino"><span class="ponto"></span><span class="nome"></span></div>';
    body.appendChild(cortina);
    document.querySelectorAll("a.cortina-link").forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (lite()) return; // degradou: navegação direta
        e.preventDefault();
        cortina.querySelector(".nome").textContent = a.getAttribute("data-destino") || "";
        cortina.classList.add("dentro");
        var href = a.getAttribute("href");
        setTimeout(function () { window.location.href = href; }, 600);
      });
    });
  }
  // nas demos, a.cortina-link é um link comum: volta ao portfólio direto.

  // exposto para diagnóstico/teste
  window.__gcPerf = Perf;
})();
