/* GC Solutions — movimento compartilhado das demos (implementação própria).
   Loader com saudações + cortina curva, transição entre páginas em cortina,
   títulos com palavras subindo por máscara, entradas ao rolar e botões
   magnéticos. Sem bibliotecas. Respeita prefers-reduced-motion e toque.

   MODO DE EXIBIÇÃO (emenda do Guilherme, 20/12/2026 ~09:53, que
   SUBSTITUI o detector antigo): "deixa sempre no modo rico e se travar
   ou demorar aparece um botão sutil para ir para o modo leve".
   - A experiência COMPLETA é o padrão para TODOS: nenhum sinal
     estático (núcleos, memória, Save-Data, rede, tempo de carga) força
     o leve — o detector antigo fazia exatamente isso e ainda gravava
     "lite" na sessão, contaminando o site inteiro.
   - A sonda de FPS vira GATILHO: duas janelas seguidas de FPS baixo
     sustentado mostram um botão sutil oferecendo o leve (html.gc-lite:
     sem loader/cortina, sem magnético, reveals instantâneos). Aceitar
     troca SEM recarregar; fechar dispensa o botão na sessão.
   - A escolha fica na sessão: sessionStorage "gc-modo"="leve" (só
     gravado por clique do visitante) e "gc-oferta-leve"="fechada".
   - prefers-reduced-motion NÃO força o leve em silêncio: o CSS já
     contém o movimento (@media reduce) e a oferta aparece visível
     desde o início. A chave antiga "gc-perf" foi aposentada. */
(function () {
  "use strict";
  var body = document.body;
  var docEl = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var loaderMode = body.getAttribute("data-gc-loader") || "short"; // full | short | off
  var revealOff = body.getAttribute("data-gc-reveal") === "off";
  var transitionOff = body.getAttribute("data-gc-transition") === "off";

  /* ================= modo de exibição (emenda 20/12/2026) ================= */
  var cleanups = []; // funções que desfazem efeitos pesados (usadas ao ir pro leve)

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
    mode: "full", // "full" | "lite"
    decided: false,
    store: function (k, v) {
      try { sessionStorage.setItem(k, v); } catch (e) {}
    },
    stored: function (k) {
      try { return sessionStorage.getItem(k); } catch (e) { return null; }
    },
    goLite: function (reason) {
      if (Perf.mode === "lite") return;
      Perf.mode = "lite";
      Perf.decided = true;
      Perf.store("gc-modo", "leve");
      docEl.classList.add("gc-lite");
      body.classList.add("gc-lite");
      // desfaz tudo que já estava rodando, sem recarregar
      cleanups.forEach(function (fn) { try { fn(); } catch (e) {} });
      cleanups = [];
      if (window.console && console.info) console.info("[gc] modo leve ativado:", reason);
    },
    // sonda de FPS: GATILHO da oferta, não porteiro. Duas janelas ruins
    // SEGUIDAS (FPS < 30 ou > 35% de quadros longos) mostram o botão;
    // janela boa encerra sem oferta; aba oculta = inconclusivo.
    probeFPS: function () {
      if (Perf.decided) return;
      var ruinsSeguidas = 0;
      function janela() {
        var frames = 0, longFrames = 0, start = 0, last = 0, aborted = false;
        var WARM = 300, WINDOW = 2000; // ms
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
            janela(); // confirma numa segunda janela antes de oferecer
          } else {
            Perf.decided = true;
          }
        }
        requestAnimationFrame(tick);
      }
      janela();
    },
    init: function () {
      // escolha registrada na sessão: abre leve direto (é do visitante)
      if (Perf.stored("gc-modo") === "leve") {
        Perf.mode = "lite"; Perf.decided = true;
        docEl.classList.add("gc-lite"); body.classList.add("gc-lite");
        return;
      }
      // reduced-motion não força o leve: oferta visível desde o início
      if (reduced) { Perf.decided = true; Oferta.mostrar(); return; }
      // completo desde a largada; a sonda só OFERECE se travar de verdade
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
  if (!lite() && !reduced && loaderMode !== "off") {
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
  if (!lite() && !reduced && finePointer) {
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

  /* ---------- Pacote Rico+ · família gc (expansão aprovada por ele em
     20/12/2026 ~10:17 — "pacote inteiro no portfólio inteiro") ----------
     Os 6 itens adaptados por página, SÓ no modo rico, opt-in pela
     página (body[data-gc-ricoplus]) e por elemento:
       data-gc-grow="y|x|funil"  artefato vivo: barras/funil crescem
       data-gc-grow="seq"        artefato vivo em sequência (lote 3):
                                 os filhos diretos pousam/acendem um a um
       data-gc-draw              ícones SVG se desenham ao rolar
       data-gc-tilt="graus"      inclinação 3D leve (após a entrada)
       data-gc-pulso             pulso único quando entra na tela
       .gc-halo / .gc-letreiro   brilho ambiente / letreiro (CSS puro)
     Entrada em cascata: atraso por posição entre irmãos revelados.
     No leve (na largada ou aceito no meio), nada disto instala — e o
     que já instalou se desfaz pelos cleanups ao aceitar o leve.
     Com prefers-reduced-motion, o pacote não instala (o CSS pousa
     tudo no estado final). Filtros das demos não são tocados: o
     crescimento é da ENTRADA; re-renderizar um gráfico já crescido
     mostra o estado final direto, sem desfazer nada. */
  if (body.hasAttribute("data-gc-ricoplus") && !lite() && !reduced) {

    /* cascata da entrada: atraso escalonado entre irmãos revelados */
    var revs = Array.prototype.slice.call(document.querySelectorAll(".gc-reveal"));
    var porPai = new Map();
    revs.forEach(function (el) {
      var p = el.parentElement;
      if (!p) return;
      if (!porPai.has(p)) porPai.set(p, []);
      porPai.get(p).push(el);
    });
    porPai.forEach(function (lista) {
      lista.forEach(function (el, i) {
        el.style.transitionDelay = Math.min(i * 70, 420) + "ms";
      });
    });
    var limpaAtrasos = setTimeout(function () {
      revs.forEach(function (el) { el.style.transitionDelay = ""; });
    }, 3200);
    cleanups.push(function () {
      clearTimeout(limpaAtrasos);
      revs.forEach(function (el) { el.style.transitionDelay = ""; });
    });

    /* artefato vivo: barras (y/x) e funil crescem ao entrar na tela;
       no tipo "seq" (lote 3), os filhos diretos pousam um a um, com
       passo maior — nós do fluxo acendendo, linhas da saída, registros,
       balões e dias do calendário pousando em sequência */
    function crescer(c) {
      if (c.classList.contains("gc-grown")) return;
      var seq = c.getAttribute("data-gc-grow") === "seq";
      var itens = seq
        ? Array.prototype.slice.call(c.children)
        : Array.prototype.slice.call(c.querySelectorAll(".bar,.fill,.etapa"));
      var passo = seq ? 230 : 45, teto = seq ? 2600 : 540;
      itens.forEach(function (b, i) {
        b.style.transitionDelay = Math.min(i * passo, teto) + "ms";
      });
      c.classList.add("gc-animando", "gc-grown");
      setTimeout(function () {
        c.classList.remove("gc-animando");
        itens.forEach(function (b) { b.style.transitionDelay = ""; });
      }, seq ? Math.min(itens.length * passo + 900, 3800) : 2100);
    }
    var crescEls = Array.prototype.slice.call(document.querySelectorAll("[data-gc-grow]"));
    if (crescEls.length) {
      if ("IntersectionObserver" in window) {
        var gio = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { crescer(en.target); gio.unobserve(en.target); }
          });
        }, { threshold: 0.25 });
        crescEls.forEach(function (c) { gio.observe(c); });
        var segGrow = setTimeout(function () { crescEls.forEach(crescer); }, 4500);
        cleanups.push(function () {
          clearTimeout(segGrow);
          gio.disconnect();
          crescEls.forEach(crescer);
        });
      } else {
        crescEls.forEach(crescer);
      }
    }

    /* ícones que se desenham ao rolar */
    var drawEls = Array.prototype.slice.call(document.querySelectorAll("[data-gc-draw]"));
    if (drawEls.length) {
      if ("IntersectionObserver" in window) {
        var dio = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { en.target.classList.add("gc-drew"); dio.unobserve(en.target); }
          });
        }, { threshold: 0.2 });
        drawEls.forEach(function (el) { dio.observe(el); });
        var segDraw = setTimeout(function () {
          drawEls.forEach(function (el) { el.classList.add("gc-drew"); });
        }, 4500);
        cleanups.push(function () {
          clearTimeout(segDraw);
          dio.disconnect();
          drawEls.forEach(function (el) { el.classList.add("gc-drew"); });
        });
      } else {
        drawEls.forEach(function (el) { el.classList.add("gc-drew"); });
      }
    }

    /* inclinação 3D leve: só com ponteiro fino, só depois da entrada,
       e desfeita na hora se o visitante aceitar o leve */
    if (finePointer) {
      document.querySelectorAll("[data-gc-tilt]").forEach(function (el) {
        var max = parseFloat(el.getAttribute("data-gc-tilt")) || 2;
        var raf = null, ativado = false, espera = null;
        function ativar() {
          if (lite()) return;
          ativado = true;
          el.style.transitionDelay = "";
          el.classList.add("gc-tilt-on");
        }
        var tio = null;
        if ("IntersectionObserver" in window) {
          tio = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
              if (en.isIntersecting) {
                tio.unobserve(el);
                espera = setTimeout(ativar, 1150);
              }
            });
          }, { threshold: 0.15 });
          tio.observe(el);
        } else {
          ativar();
        }
        function onMove(ev) {
          if (!ativado || lite()) return;
          var r = el.getBoundingClientRect();
          if (!r.width || !r.height) return;
          var px = (ev.clientX - r.left) / r.width - 0.5;
          var py = (ev.clientY - r.top) / r.height - 0.5;
          if (!raf) raf = requestAnimationFrame(function () {
            el.style.setProperty("--gc-rx", (-py * 2 * max).toFixed(2) + "deg");
            el.style.setProperty("--gc-ry", (px * 2 * max).toFixed(2) + "deg");
            raf = null;
          });
        }
        function onLeave() {
          if (raf) { cancelAnimationFrame(raf); raf = null; }
          el.style.setProperty("--gc-rx", "0deg");
          el.style.setProperty("--gc-ry", "0deg");
        }
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        cleanups.push(function () {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
          if (tio) tio.disconnect();
          if (espera) clearTimeout(espera);
          if (raf) { cancelAnimationFrame(raf); raf = null; }
          ativado = false;
          el.classList.remove("gc-tilt-on");
          el.style.removeProperty("--gc-rx");
          el.style.removeProperty("--gc-ry");
        });
      });
    }

    /* pulso único no CTA quando ele entra na tela */
    var pulsoEls = Array.prototype.slice.call(document.querySelectorAll("[data-gc-pulso]"));
    if (pulsoEls.length && "IntersectionObserver" in window) {
      var pio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            pio.unobserve(en.target);
            var alvo = en.target;
            alvo.classList.add("gc-pulso");
            setTimeout(function () { alvo.classList.remove("gc-pulso"); }, 2000);
          }
        });
      }, { threshold: 0.4 });
      pulsoEls.forEach(function (el) { pio.observe(el); });
      cleanups.push(function () {
        pio.disconnect();
        pulsoEls.forEach(function (el) { el.classList.remove("gc-pulso"); });
      });
    }
  }

  // exposto para diagnóstico/teste
  window.__gcPerf = Perf;
})();
