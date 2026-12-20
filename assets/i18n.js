/* =====================================================================
   GC Solutions — sistema multilíngue compartilhado (PT fonte · EN · ES)
   Diretriz do Guilherme (20/12/2026): "abrir no idioma do navegador, mas
   poder selecionar qual idioma quer, inclusive nos projetos e demos".

   Como funciona:
   - Cada página carrega o seu dicionário (assets/i18n/<pagina>.js), que
     faz: (window.__GC_DICTS__ = window.__GC_DICTS__ || []).push({...})
     com strings: { "Texto em português": ["English text", "Texto en
     español"], ... } e, quando preciso, rules: [[regex, flags, en, es]].
   - Adicionar um idioma novo = adicionar uma coluna nos dicionários e
     um item em LANGS abaixo; nenhum HTML muda.
   - Detecção: localStorage "gc-lang" (escolha salva) vence; senão o
     idioma do navegador (prefixos pt, en, es); outro qualquer cai no PT,
     o idioma-fonte — o seletor corrige na hora.
   - A troca NÃO recarrega a página: o motor guarda o texto original de
     cada nó e reaplica as traduções no DOM, preservando o estado das
     demos interativas. Um MutationObserver traduz também o que os
     scripts das demos geram depois (dashboards, CRUD, simulador...).
   - Preços em R$ são o preço real do serviço: nunca são convertidos.
   - Não mexe no detector de desempenho, nos links em nova guia nem no
     loader (que só existe na home): só traduz texto.
   ===================================================================== */
(function () {
  "use strict";

  var LANGS = ["pt", "en", "es"];
  var HTML_LANG = { pt: "pt-BR", en: "en", es: "es" };
  var STORAGE_KEY = "gc-lang";

  /* ---------------- idioma atual ---------------- */
  function detect() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && LANGS.indexOf(saved) >= 0) return saved;
    } catch (e) {}
    var navs = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || "pt"];
    for (var i = 0; i < navs.length; i++) {
      var code = String(navs[i] || "").toLowerCase().split("-")[0];
      if (LANGS.indexOf(code) >= 0) return code;
    }
    return "pt";
  }
  var lang = detect();

  /* ---------------- dicionários ---------------- */
  var STR = {};   // texto PT normalizado -> [en, es]
  var RULES = []; // [RegExp, enTemplate, esTemplate]
  var META = {};  // chaves especiais: __title__, __meta__
  function ingest() {
    var list = window.__GC_DICTS__ || [];
    for (var i = 0; i < list.length; i++) {
      var d = list[i] || {};
      var s = d.strings || {};
      for (var k in s) {
        if (!Object.prototype.hasOwnProperty.call(s, k)) continue;
        if (k === "__title__" || k === "__meta__") { META[k] = s[k]; continue; }
        STR[normalize(k)] = s[k];
      }
      var r = d.rules || [];
      for (var j = 0; j < r.length; j++) {
        try { RULES.push([new RegExp(r[j][0], r[j][1] || ""), r[j][2], r[j][3]]); } catch (e) {}
      }
    }
  }
  function normalize(s) { return String(s).replace(/\s+/g, " ").trim(); }

  function translate(core) {
    if (lang === "pt" || !core) return core;
    var hit = STR[normalize(core)];
    if (hit) return lang === "en" ? hit[0] : hit[1];
    // rules em várias passadas: um nó pode juntar duas frases com regra
    // (ex.: insights gerados), e cada rule traduz um trecho dele
    var out = core;
    for (var pass = 0; pass < 3; pass++) {
      var changed = false;
      for (var i = 0; i < RULES.length; i++) {
        var re = RULES[i][0];
        re.lastIndex = 0;
        if (re.test(out)) {
          re.lastIndex = 0;
          var next = out.replace(re, lang === "en" ? RULES[i][1] : RULES[i][2]);
          if (next !== out) { out = next; changed = true; }
        }
      }
      if (!changed) break;
    }
    return out;
  }

  /* ---------------- guarda de originais ---------------- */
  var nodeOrig = new WeakMap(); // Text -> {orig, applied}
  var elOrig = new WeakMap();   // Element -> {attr: valor}
  var titleOrig = new Map();    // Element (título partido) -> texto completo PT
  var applying = false;

  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1, PRE: 1 };
  function skipped(el) {
    var n = el;
    while (n && n !== document.body) {
      if (n.nodeType === 1) {
        if (SKIP_TAGS[n.tagName]) return true;
        if (n.hasAttribute && (n.hasAttribute("data-i18n-skip") || n.getAttribute("translate") === "no")) return true;
        if (n.classList && (n.classList.contains("gc-lang-switch") || n.classList.contains("gc-overlay") ||
            n.id === "gc-loader" || n.id === "gc-cortina")) return true;
      }
      n = n.parentNode;
    }
    return false;
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* ----- títulos partidos em palavras (gc.js / estilo.js) ----- */
  function splitInfo(el) {
    if (!el.children || !el.children.length) return null;
    var first = el.children[0];
    if (first.classList && first.classList.contains("gc-wline")) return "gc";
    if (first.classList && first.classList.contains("linha-mask")) return "estilo";
    return null;
  }
  function splitOriginal(el, kind) {
    if (titleOrig.has(el)) return titleOrig.get(el);
    var full = el.getAttribute("aria-label");
    if (!full) {
      var parts = [];
      for (var i = 0; i < el.children.length; i++) {
        var inner = el.children[i].firstElementChild || el.children[i];
        parts.push(inner.textContent);
      }
      full = parts.join(" ");
    }
    full = normalize(full);
    titleOrig.set(el, full);
    return full;
  }
  function applySplitTitle(el) {
    var kind = splitInfo(el);
    if (!kind) return false;
    var orig = splitOriginal(el, kind);
    var full = lang === "pt" ? orig : translate(orig);
    var words = full.split(/\s+/);
    var html = "";
    var i, w;
    if (kind === "gc") {
      for (i = 0; i < words.length; i++) {
        w = words[i];
        html += '<span class="gc-wline" aria-hidden="true"><span class="gc-winner" style="transition-delay:' + (i * 45) + 'ms">' + esc(w) + "</span></span>";
      }
      el.innerHTML = html;
      el.classList.add("gc-words", "gc-in");
    } else {
      for (i = 0; i < words.length; i++) {
        w = words[i];
        html += '<span class="linha-mask" aria-hidden="true"><span style="transition-delay:' + (i * 0.035) + 's">' + esc(w) + "</span></span>";
      }
      el.innerHTML = html;
      el.classList.add("visivel");
    }
    el.setAttribute("aria-label", full);
    return true;
  }

  /* ----- nós de texto ----- */
  function applyTextNode(node) {
    var rec = nodeOrig.get(node);
    var current = node.nodeValue;
    if (!rec) {
      rec = { orig: current, applied: current };
      nodeOrig.set(node, rec);
    } else if (current !== rec.applied && current !== rec.orig) {
      // o script da demo trocou o conteúdo: o valor novo é o novo original
      rec.orig = current;
    }
    var raw = rec.orig;
    var m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
    var core = m ? m[2] : raw;
    if (!core) { rec.applied = raw; return; }
    var out = (m[1] || "") + translate(core) + (m[3] || "");
    rec.applied = out;
    if (out !== current) node.nodeValue = out;
  }

  /* ----- atributos ----- */
  var ATTRS = ["placeholder", "title", "aria-label", "alt"];
  function applyAttrs(el) {
    var rec = elOrig.get(el);
    if (!rec) { rec = {}; elOrig.set(el, rec); }
    var list = ATTRS.slice();
    if (el.tagName === "INPUT" && /^(submit|button|reset)$/i.test(el.type || "")) list.push("value");
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      if (a === "aria-label" && splitInfo(el)) continue; // título partido: tratado à parte
      if (!el.hasAttribute(a)) continue;
      var cur = el.getAttribute(a);
      if (!(a in rec) || (cur !== rec[a].applied && cur !== rec[a].orig)) {
        rec[a] = { orig: cur, applied: cur };
      }
      var out = translate(rec[a].orig);
      rec[a].applied = out;
      if (out !== cur) el.setAttribute(a, out);
    }
  }

  /* ----- varredura ----- */
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { if (!skipped(root.parentNode)) applyTextNode(root); return; }
    if (root.nodeType !== 1 && root !== document) return;
    var scope = root === document ? document.body : root;
    if (!scope) return;
    if (scope.nodeType === 1 && skipped(scope)) return;

    // títulos partidos primeiro (o walker não enxerga as palavras como frases)
    var splits = scope.querySelectorAll ? scope.querySelectorAll("[data-gc-words], [data-linhas]") : [];
    for (var s = 0; s < splits.length; s++) {
      if (!skipped(splits[s])) applySplitTitle(splits[s]);
    }
    if (scope.nodeType === 1 && (scope.hasAttribute("data-gc-words") || scope.hasAttribute("data-linhas"))) {
      applySplitTitle(scope);
    }

    var walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (skipped(n.parentNode)) return NodeFilter.FILTER_REJECT;
        // palavras de título partido não são frases: fora
        var p = n.parentNode;
        if (p && p.classList && (p.classList.contains("gc-winner") || p.classList.contains("linha-mask"))) return NodeFilter.FILTER_REJECT;
        if (p && p.parentNode && p.parentNode.classList && p.parentNode.classList.contains("linha-mask")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    for (var i = 0; i < nodes.length; i++) applyTextNode(nodes[i]);

    var els = scope.querySelectorAll ? scope.querySelectorAll("[placeholder], [title], [aria-label], [alt], input[type=submit], input[type=button], input[type=reset]") : [];
    for (var j = 0; j < els.length; j++) { if (!skipped(els[j])) applyAttrs(els[j]); }
    if (scope.nodeType === 1) applyAttrs(scope);
  }

  function applyMeta() {
    if (META.__title__) {
      if (!applyMeta.titleOrig) applyMeta.titleOrig = document.title;
      document.title = lang === "pt" ? applyMeta.titleOrig
        : (lang === "en" ? META.__title__[0] : META.__title__[1]);
    }
    if (META.__meta__) {
      var m = document.querySelector('meta[name="description"]');
      if (m) {
        if (!applyMeta.metaOrig) applyMeta.metaOrig = m.getAttribute("content");
        m.setAttribute("content", lang === "pt" ? applyMeta.metaOrig
          : (lang === "en" ? META.__meta__[0] : META.__meta__[1]));
      }
    }
  }

  function applyAll() {
    applying = true;
    try {
      document.documentElement.setAttribute("lang", HTML_LANG[lang]);
      walk(document);
      applyMeta();
    } finally { applying = false; }
  }

  /* ---------------- seletor ---------------- */
  var CSS = [
    ".gc-lang-switch{position:fixed;right:14px;bottom:14px;z-index:99990;display:flex;gap:2px;",
    "background:#1C1D20;border:1px solid #3a3b41;border-radius:999px;padding:3px;",
    "box-shadow:0 6px 24px rgba(0,0,0,.45);font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}",
    ".gc-lang-switch button{appearance:none;border:0;background:transparent;color:#999D9E;",
    "font:600 12px/1 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;letter-spacing:.04em;",
    "padding:7px 11px;border-radius:999px;cursor:pointer}",
    ".gc-lang-switch button:hover{color:#EDEEF0}",
    ".gc-lang-switch button.on{background:#455CE9;color:#fff}",
    "@media(max-width:560px){.gc-lang-switch{right:10px;bottom:10px}.gc-lang-switch button{padding:6px 9px}}"
  ].join("");
  function buildSwitch() {
    if (document.querySelector(".gc-lang-switch")) return;
    var st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);
    var box = document.createElement("div");
    box.className = "gc-lang-switch";
    box.setAttribute("data-i18n-skip", "");
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Idioma / Language / Idioma");
    LANGS.forEach(function (L) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = L.toUpperCase();
      b.setAttribute("data-lang", L);
      if (L === lang) b.classList.add("on");
      b.addEventListener("click", function () { setLang(L); });
      box.appendChild(b);
    });
    document.body.appendChild(box);
  }
  function syncSwitch() {
    var btns = document.querySelectorAll(".gc-lang-switch button");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("on", btns[i].getAttribute("data-lang") === lang);
    }
  }

  function setLang(next) {
    if (LANGS.indexOf(next) < 0) return;
    lang = next;
    try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
    syncSwitch();
    applyAll();
    try { window.dispatchEvent(new CustomEvent("gc-lang-change", { detail: { lang: lang } })); } catch (e) {}
  }

  /* ---------------- observador (conteúdo gerado pelas demos) ---------------- */
  function observe() {
    if (!("MutationObserver" in window) || !document.body) return;
    var mo = new MutationObserver(function (muts) {
      if (applying || lang === "pt") return;
      applying = true;
      try {
        for (var i = 0; i < muts.length; i++) {
          var m = muts[i];
          if (m.type === "characterData") {
            if (!skipped(m.target.parentNode)) applyTextNode(m.target);
          } else {
            for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
          }
        }
      } finally { applying = false; }
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  /* ---------------- início ---------------- */
  function start() {
    ingest();
    buildSwitch();
    applyAll();
    observe();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }

  // API pública (demos podem consultar/traduzir strings próprias)
  window.GCI18n = {
    t: function (s) { return translate(String(s)); },
    get lang() { return lang; },
    setLang: setLang,
    refresh: applyAll
  };
})();
