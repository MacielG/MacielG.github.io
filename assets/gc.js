/* GC Solutions — movimento compartilhado das demos (implementação própria).
   Loader com saudações + cortina curva, transição entre páginas em cortina,
   títulos com palavras subindo por máscara, entradas ao rolar e botões
   magnéticos. Sem bibliotecas. Respeita prefers-reduced-motion e toque.

   DETECTOR DE DESEMPENHO (correção de rumo de 20/12/2026): a experiência
   COMPLETA é o padrão — ninguém perde efeito por causa do pior aparelho.
   Cada visitante é medido: sinais estáticos (núcleos, memória, saveData,
   tipo de rede, tempo de carregamento) + FPS sustentado medido com
   requestAnimationFrame numa janela inicial. Se o aparelho/rede não
   aguenta, o site degrada SOZINHO para o modo leve (html.gc-lite):
   sem loader/cortina, sem magnético, reveals instantâneos — sem recarregar
   a página e sem punir quem tem máquina boa. A decisão fica guardada na
   sessão (sessionStorage "gc-perf") para valer no site inteiro. */
(function () {
  "use strict";
  var body = document.body;
  var docEl = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var loaderMode = body.getAttribute("data-gc-loader") || "short"; // full | short | off
  var revealOff = body.getAttribute("data-gc-reveal") === "off";
  var transitionOff = body.getAttribute("data-gc-transition") === "off";

  /* ================= detector de desempenho ================= */
  var cleanups = []; // funções que desfazem efeitos pesados (usadas na degradação)
  var Perf = {
    mode: "full", // "full" | "lite"
    decided: false,
    store: function (v) {
      try { sessionStorage.setItem("gc-perf", v); } catch (e) {}
    },
    stored: function () {
      try { return sessionStorage.getItem("gc-perf"); } catch (e) { return null; }
    },
    // sinais estáticos: 0 = forte, >=3 = fraco na largada
    staticScore: function () {
      var s = 0;
      var cores = navigator.hardwareConcurrency || 0;
      if (cores && cores <= 2) s += 2; else if (cores && cores <= 4) s += 1;
      var mem = navigator.deviceMemory || 0; // Chrome: 0.25–8 (GB aprox.)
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
      // desfaz tudo que já estava rodando, sem recarregar
      cleanups.forEach(function (fn) { try { fn(); } catch (e) {} });
      cleanups = [];
      if (window.console && console.info) console.info("[gc] modo leve ativado:", reason);
    },
    // mede o FPS por uma janela inicial; degrada se ficar abaixo do piso
    probeFPS: function () {
      if (Perf.decided) return;
      var frames = 0, longFrames = 0, start = 0, last = 0, aborted = false;
      var WARM = 300, WINDOW = 2000; // ms
      function tick(t) {
        if (Perf.decided) return;
        if (document.hidden) { aborted = true; }
        if (!start) { start = last = t; requestAnimationFrame(tick); return; }
        var dt = t - last; last = t;
        if (t - start > WARM) { frames++; if (dt > 50) longFrames++; }
        if (t - start < WINDOW + WARM && !aborted) { requestAnimationFrame(tick); return; }
        // janela encerrada: decide (se a aba ficou oculta, não pune — mantém completo)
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
      if (reduced) { Perf.mode = "lite"; Perf.decided = true; docEl.classList.add("gc-lite"); body.classList.add("gc-lite"); return; }
      var prev = Perf.stored();
      if (prev === "lite") { Perf.mode = "lite"; Perf.decided = true; docEl.classList.add("gc-lite"); body.classList.add("gc-lite"); return; }
      if (prev === "full") { Perf.decided = true; return; }
      if (Perf.staticScore() >= 3) { Perf.goLite("sinais estáticos fracos"); return; }
      // completo desde a largada; o FPS confirma (ou degrada) nos primeiros segundos
      Perf.probeFPS();
    }
  };
  Perf.init();
  var lite = function () { return Perf.mode === "lite"; };

  /* ---------- overlay (loader / cortina) ---------- */
  var overlay = null, word = null;
  function buildOverlay() {
    overlay = document.createElement("div");
    overlay.className = "gc-overlay";
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML = '<div class="gc-word"><span class="gc-dot"></span><span class="gc-wtext"></span></div><div class="gc-curve"></div>';
    word = overlay.querySelector(".gc-wtext");
    body.appendChild(overlay);
    return overlay;
  }
  function setWord(t) {
    if (!word || !overlay) return; // overlay pode ter saído na degradação p/ o modo leve
    var w = overlay.querySelector(".gc-word");
    w.classList.remove("gc-show");
    word.textContent = t;
    // força reflow para reiniciar a transição
    void w.offsetWidth;
    w.classList.add("gc-show");
  }
  function liftCurtain(delay) {
    if (!overlay) return;
    var ov = overlay;
    setTimeout(function () {
      ov.classList.add("gc-leaving");
      ov.style.transform = "translateY(-101%)";
      body.classList.remove("gc-lock");
      body.classList.remove("gc-loading");
      setTimeout(function () { if (ov.parentNode) ov.parentNode.removeChild(ov); if (overlay === ov) overlay = null; }, 950);
    }, delay || 0);
  }
  // degradação no meio do loader: some com a cortina na hora, sem animação
  cleanups.push(function () {
    if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    overlay = null;
    body.classList.remove("gc-lock");
    body.classList.remove("gc-loading");
  });

  /* ---------- loader (só no modo completo; nas demos, data-gc-loader="off") ---------- */
  var main = document.querySelector("main") || document.querySelector(".wrap") || body.firstElementChild;
  if (main && main !== body) main.classList.add("gc-rise");
  if (!lite() && loaderMode !== "off") {
    body.classList.add("gc-lock", "gc-loading");
    buildOverlay();
    if (loaderMode === "full") {
      var greetings = ["Hello.", "Bonjour.", "Ciao.", "Olá."];
      greetings.forEach(function (g, i) { setTimeout(function () { setWord(g); }, 90 + i * 170); });
      liftCurtain(90 + greetings.length * 170 + 260);
    } else {
      setTimeout(function () { setWord("Olá."); }, 60);
      liftCurtain(430);
    }
    // segurança: nunca prender a página
    setTimeout(function () { if (overlay) liftCurtain(0); }, 3200);
  }

  /* ---------- transição entre páginas (cortina) — só no modo completo ---------- */
  if (!transitionOff) {
    document.addEventListener("click", function (ev) {
      if (lite()) return; // modo leve: navegação direta, sem cortina
      var a = ev.target.closest ? ev.target.closest("a[href]") : null;
      if (!a || ev.defaultPrevented || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      var href = a.getAttribute("href");
      if (!href || href.charAt(0) === "#" || a.target === "_blank" || a.hasAttribute("download")) return;
      if (/^(https?:)?\/\//i.test(href) || /^(mailto:|tel:|wa\.me)/i.test(href)) return;
      if (/\.(py|csv|json|md|zip|xlsx|pdf)$/i.test(href.split(/[?#]/)[0])) return;
      ev.preventDefault();
      buildOverlay();
      overlay.classList.add("gc-entering");
      void overlay.offsetWidth;
      overlay.classList.add("gc-covering");
      overlay.style.transform = "translateY(0)";
      var label = (a.textContent || "").replace(/\s+/g, " ").trim();
      if (label.length > 30) label = label.slice(0, 30) + "…";
      setWord(label || "Olá.");
      body.classList.add("gc-lock");
      setTimeout(function () { window.location.href = href; }, 480);
    });
    window.addEventListener("pageshow", function (e) {
      if (e.persisted && overlay) { overlay.parentNode && overlay.parentNode.removeChild(overlay); overlay = null; body.classList.remove("gc-lock"); }
    });
  }

  /* ---------- títulos: palavras subindo por máscara ---------- */
  var wordsTarget = body.getAttribute("data-gc-words");
  if (wordsTarget) {
    document.querySelectorAll(wordsTarget).forEach(function (el) {
      if (el.children.length) return; // tem HTML interno: não mexer
      if (lite()) { el.classList.add("gc-in"); return; } // leve: texto direto, sem máscara
      var words = el.textContent.trim().split(/\s+/);
      el.setAttribute("aria-label", el.textContent.trim());
      el.innerHTML = words.map(function (w, i) {
        return '<span class="gc-wline" aria-hidden="true"><span class="gc-winner" style="transition-delay:' + (i * 45) + 'ms">' + w + "</span></span>";
      }).join(" ");
      el.classList.add("gc-words");
      requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add("gc-in"); }); });
    });
  }

  /* ---------- entradas ao rolar (IntersectionObserver — custo zero fora da tela) ---------- */
  if (!revealOff && "IntersectionObserver" in window) {
    var sel = "section,.panel,.card,.passo,.item,.no,.kpi,.viz,.insight,.service,.tela,.aviso,.medida,footer";
    var els = Array.prototype.slice.call(document.querySelectorAll(sel));
    if (lite()) {
      els.forEach(function (el) { el.classList.add("gc-in"); }); // leve: tudo visível, sem observer
    } else {
      docEl.classList.add("gc-anim");
      els.forEach(function (el) { el.classList.add("gc-reveal"); });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("gc-in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
      els.forEach(function (el) { io.observe(el); });
      // segurança: revela tudo em 4s mesmo se algo escapar do observer
      var safety = setTimeout(function () { els.forEach(function (el) { el.classList.add("gc-in"); }); }, 4000);
      // degradação: revela tudo na hora e desliga o observer
      cleanups.push(function () {
        clearTimeout(safety);
        io.disconnect();
        els.forEach(function (el) { el.classList.add("gc-in"); });
      });
    }
  }

  /* ---------- botões magnéticos (só mouse/trackpad, só no modo completo) ---------- */
  if (!lite() && finePointer) {
    var mags = document.querySelectorAll(".gc-magnetic, .btn, .actions a");
    mags.forEach(function (el) {
      if (el.closest(".gc-overlay")) return;
      el.classList.add("gc-magnetic");
      var strength = parseFloat(el.getAttribute("data-strength") || "22");
      var raf = null, tx = 0, ty = 0;
      function onMove(e) {
        var r = el.getBoundingClientRect();
        tx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
        ty = (e.clientY - r.top - r.height / 2) / (r.height / 2);
        el.classList.remove("gc-return");
        if (!raf) raf = requestAnimationFrame(function () {
          el.style.transform = "translate(" + (tx * strength * 0.45) + "px," + (ty * strength * 0.45) + "px)";
          raf = null;
        });
      }
      function onLeave() {
        if (raf) cancelAnimationFrame(raf), raf = null;
        el.classList.add("gc-return");
        el.style.transform = "translate(0,0)";
      }
      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      // degradação: tira os listeners e devolve o botão ao lugar
      cleanups.push(function () {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
        if (raf) cancelAnimationFrame(raf), raf = null;
        el.style.transform = "";
        el.classList.remove("gc-magnetic");
      });
    });
  }

  // exposto para diagnóstico/teste
  window.__gcPerf = Perf;
})();
