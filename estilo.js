/* =====================================================================
   GC Solutions — movimento das demos (código próprio, sem bibliotecas).
   Texto subindo com máscara · fade ao rolar · botões magnéticos com
   retorno elástico. Versão contida, para produto de cliente.

   LOADER: demos NÃO têm loader (regra do Guilherme, 20/12/2026) — abrem
   direto no conteúdo. O loader de saudações + a cortina de transição só
   existem em página de portfólio que pedir explicitamente com
   <body data-loader="full">. Nenhuma demo usa esse atributo.

   DETECTOR DE DESEMPENHO (correção de rumo de 20/12/2026): a experiência
   completa é o padrão. Sinais estáticos (núcleos, memória, saveData,
   rede, tempo de carregamento) + FPS sustentado via requestAnimationFrame
   decidem, por visitante, se algo precisa degradar para o modo leve
   (html.gc-lite): sem magnético, reveals instantâneos — sem recarregar.
   A decisão fica em sessionStorage ("gc-perf"), igual ao sistema gc.js.
   ===================================================================== */
(function () {
  "use strict";
  var body = document.body;
  var docEl = document.documentElement;
  var reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fino = window.matchMedia("(pointer: fine)").matches && window.innerWidth > 540;
  var temLoader = body.hasAttribute("data-loader"); // só portfólio, nunca demo

  /* ================= detector de desempenho ================= */
  var cleanups = [];
  var Perf = {
    mode: "full",
    decided: false,
    store: function (v) { try { sessionStorage.setItem("gc-perf", v); } catch (e) {} },
    stored: function () { try { return sessionStorage.getItem("gc-perf"); } catch (e) { return null; } },
    staticScore: function () {
      var s = 0;
      var cores = navigator.hardwareConcurrency || 0;
      if (cores && cores <= 2) s += 2; else if (cores && cores <= 4) s += 1;
      var mem = navigator.deviceMemory || 0;
      if (mem && mem <= 2) s += 2; else if (mem && mem <= 4) s += 1;
      var conn = navigator.connection || {};
      if (conn.saveData) s += 2;
      var et = conn.effectiveType || "";
      if (et === "slow-2g" || et === "2g") s += 2; else if (et === "3g") s += 1;
      try {
        var nav = performance.getEntriesByType("navigation")[0];
        if (nav && nav.domInteractive > 0) {
          if (nav.domInteractive > 4500) s += 2;
          else if (nav.domInteractive > 2500) s += 1;
        }
      } catch (e) {}
      return s;
    },
    goLite: function (reason) {
      if (Perf.mode === "lite") return;
      Perf.mode = "lite";
      Perf.decided = true;
      Perf.store("lite");
      docEl.classList.add("gc-lite");
      body.classList.add("gc-lite");
      cleanups.forEach(function (fn) { try { fn(); } catch (e) {} });
      cleanups = [];
      if (window.console && console.info) console.info("[gc] modo leve ativado:", reason);
    },
    probeFPS: function () {
      if (Perf.decided) return;
      var frames = 0, longFrames = 0, start = 0, last = 0, aborted = false;
      var WARM = 300, WINDOW = 2000;
      function tick(t) {
        if (Perf.decided) return;
        if (document.hidden) { aborted = true; }
        if (!start) { start = last = t; requestAnimationFrame(tick); return; }
        var dt = t - last; last = t;
        if (t - start > WARM) { frames++; if (dt > 50) longFrames++; }
        if (t - start < WINDOW + WARM && !aborted) { requestAnimationFrame(tick); return; }
        if (aborted || frames < 20) { Perf.decided = true; Perf.store("full"); return; }
        var fps = frames / ((t - start - WARM) / 1000);
        var longRatio = longFrames / frames;
        if (fps < 30 || longRatio > 0.35) {
          Perf.goLite("fps " + fps.toFixed(1) + ", quadros longos " + Math.round(longRatio * 100) + "%");
        } else {
          Perf.decided = true;
          Perf.store("full");
        }
      }
      requestAnimationFrame(tick);
    },
    init: function () {
      if (reduz) { Perf.mode = "lite"; Perf.decided = true; docEl.classList.add("gc-lite"); body.classList.add("gc-lite"); return; }
      var prev = Perf.stored();
      if (prev === "lite") { Perf.mode = "lite"; Perf.decided = true; docEl.classList.add("gc-lite"); body.classList.add("gc-lite"); return; }
      if (prev === "full") { Perf.decided = true; return; }
      if (Perf.staticScore() >= 3) { Perf.goLite("sinais estáticos fracos"); return; }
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
  if (temLoader && !lite()) {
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
  if (fino && !lite()) {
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
  if (temLoader && !lite()) {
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
