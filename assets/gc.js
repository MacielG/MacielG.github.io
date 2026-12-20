/* GC Solutions — movimento compartilhado das demos (implementação própria).
   Loader com saudações + cortina curva, transição entre páginas em cortina,
   títulos com palavras subindo por máscara, entradas ao rolar e botões
   magnéticos. Sem bibliotecas. Respeita prefers-reduced-motion e toque. */
(function () {
  "use strict";
  var body = document.body;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var loaderMode = body.getAttribute("data-gc-loader") || "short"; // full | short | off
  var revealOff = body.getAttribute("data-gc-reveal") === "off";
  var transitionOff = body.getAttribute("data-gc-transition") === "off";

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
    if (!word) return;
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

  /* ---------- loader ---------- */
  var main = document.querySelector("main") || document.querySelector(".wrap") || body.firstElementChild;
  if (main && main !== body) main.classList.add("gc-rise");
  if (!reduced && loaderMode !== "off") {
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

  /* ---------- transição entre páginas (cortina) ---------- */
  if (!reduced && !transitionOff) {
    document.addEventListener("click", function (ev) {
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
  if (!reduced && wordsTarget) {
    document.querySelectorAll(wordsTarget).forEach(function (el) {
      if (el.children.length) return; // tem HTML interno: não mexer
      var words = el.textContent.trim().split(/\s+/);
      el.setAttribute("aria-label", el.textContent.trim());
      el.innerHTML = words.map(function (w, i) {
        return '<span class="gc-wline" aria-hidden="true"><span class="gc-winner" style="transition-delay:' + (i * 45) + 'ms">' + w + "</span></span>";
      }).join(" ");
      el.classList.add("gc-words");
      requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add("gc-in"); }); });
    });
  }

  /* ---------- entradas ao rolar ---------- */
  if (!reduced && !revealOff && "IntersectionObserver" in window) {
    document.documentElement.classList.add("gc-anim");
    var sel = "section,.panel,.card,.passo,.item,.no,.kpi,.viz,.insight,.service,.tela,.aviso,.medida,footer";
    var els = Array.prototype.slice.call(document.querySelectorAll(sel));
    els.forEach(function (el) { el.classList.add("gc-reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("gc-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
    els.forEach(function (el) { io.observe(el); });
    // segurança: revela tudo em 4s mesmo se algo escapar do observer
    setTimeout(function () { els.forEach(function (el) { el.classList.add("gc-in"); }); }, 4000);
  }

  /* ---------- botões magnéticos (só mouse/trackpad) ---------- */
  if (!reduced && finePointer) {
    var mags = document.querySelectorAll(".gc-magnetic, .btn, .actions a");
    mags.forEach(function (el) {
      if (el.closest(".gc-overlay")) return;
      el.classList.add("gc-magnetic");
      var strength = parseFloat(el.getAttribute("data-strength") || "22");
      var raf = null, tx = 0, ty = 0;
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        tx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
        ty = (e.clientY - r.top - r.height / 2) / (r.height / 2);
        el.classList.remove("gc-return");
        if (!raf) raf = requestAnimationFrame(function () {
          el.style.transform = "translate(" + (tx * strength * 0.45) + "px," + (ty * strength * 0.45) + "px)";
          raf = null;
        });
      });
      el.addEventListener("mouseleave", function () {
        if (raf) cancelAnimationFrame(raf), raf = null;
        el.classList.add("gc-return");
        el.style.transform = "translate(0,0)";
      });
    });
  }
})();
