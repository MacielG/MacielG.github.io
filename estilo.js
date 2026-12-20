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

  /* ---------- Pacote Rico+ · família estilo (expansão aprovada por ele
     em 20/12/2026 ~10:17 — "pacote inteiro no portfólio inteiro";
     LOTE 5: plano-conteudo, trafego-pago, sistema-pedidos, eletronica)
     Espelho da seção Rico+ do gc.js, com os nomes DESTE sistema:
     os 6 itens adaptados por página, SÓ no modo rico, opt-in pela
     página (body[data-est-ricoplus]) e por elemento:
       data-est-grow="seq"       artefato vivo em sequência: os itens
                                 pousam um a um (filhos diretos, ou as
                                 linhas da tabela de data-est-seq-items)
       data-est-draw             ícones SVG / fios do diagrama se
                                 desenham ao rolar
       data-est-tilt="graus"     inclinação 3D leve (após a entrada)
       data-est-pulso            pulso único quando entra na tela
       .est-halo / .est-letreiro brilho ambiente / letreiro (CSS puro)
     Entrada em cascata: atraso por posição entre irmãos revelados.
     No leve (na largada ou aceito no meio), nada disto instala — e o
     que já instalou se desfaz pelos cleanups ao aceitar o leve.
     Com prefers-reduced-motion, o pacote não instala (o CSS pousa
     tudo no estado final). O crescimento é da ENTRADA: re-renderizar
     um artefato já crescido mostra o estado final direto. */
  if (body.hasAttribute("data-est-ricoplus") && !lite() && !reduz) {
    docEl.classList.add("est-anim");

    /* cascata da entrada: atraso escalonado entre irmãos revelados */
    var revsE = Array.prototype.slice.call(document.querySelectorAll(".revela"));
    var porPaiE = new Map();
    revsE.forEach(function (el) {
      var p = el.parentElement;
      if (!p) return;
      if (!porPaiE.has(p)) porPaiE.set(p, []);
      porPaiE.get(p).push(el);
    });
    porPaiE.forEach(function (lista) {
      lista.forEach(function (el, i) {
        el.style.transitionDelay = Math.min(i * 70, 420) + "ms";
      });
    });
    var limpaAtrasosE = setTimeout(function () {
      revsE.forEach(function (el) { el.style.transitionDelay = ""; });
    }, 3200);
    cleanups.push(function () {
      clearTimeout(limpaAtrasosE);
      revsE.forEach(function (el) { el.style.transitionDelay = ""; });
    });

    /* artefato vivo em sequência: os itens pousam um a um ao entrar
       na tela — calendário se preenchendo, funil e cenários se
       montando, linhas de pedidos pousando */
    function crescerE(c) {
      if (c.classList.contains("est-grown")) return;
      var selItens = c.getAttribute("data-est-seq-items");
      var itens = selItens
        ? Array.prototype.slice.call(c.querySelectorAll(selItens))
        : Array.prototype.slice.call(c.children);
      var passo = 230, teto = 2600;
      itens.forEach(function (b, i) {
        b.style.transitionDelay = Math.min(i * passo, teto) + "ms";
      });
      c.classList.add("est-animando", "est-grown");
      setTimeout(function () {
        c.classList.remove("est-animando");
        itens.forEach(function (b) { b.style.transitionDelay = ""; });
      }, Math.min(itens.length * passo + 900, 3800));
    }
    var crescElsE = Array.prototype.slice.call(document.querySelectorAll("[data-est-grow]"));
    if (crescElsE.length) {
      if ("IntersectionObserver" in window) {
        var gioE = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { crescerE(en.target); gioE.unobserve(en.target); }
          });
        }, { threshold: 0.25 });
        crescElsE.forEach(function (c) { gioE.observe(c); });
        var segGrowE = setTimeout(function () { crescElsE.forEach(crescerE); }, 4500);
        cleanups.push(function () {
          clearTimeout(segGrowE);
          gioE.disconnect();
          crescElsE.forEach(crescerE);
        });
      } else {
        crescElsE.forEach(crescerE);
      }
    }

    /* ícones e fios que se desenham ao rolar */
    var drawElsE = Array.prototype.slice.call(document.querySelectorAll("[data-est-draw]"));
    if (drawElsE.length) {
      if ("IntersectionObserver" in window) {
        var dioE = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { en.target.classList.add("est-drew"); dioE.unobserve(en.target); }
          });
        }, { threshold: 0.2 });
        drawElsE.forEach(function (el) { dioE.observe(el); });
        var segDrawE = setTimeout(function () {
          drawElsE.forEach(function (el) { el.classList.add("est-drew"); });
        }, 4500);
        cleanups.push(function () {
          clearTimeout(segDrawE);
          dioE.disconnect();
          drawElsE.forEach(function (el) { el.classList.add("est-drew"); });
        });
      } else {
        drawElsE.forEach(function (el) { el.classList.add("est-drew"); });
      }
    }

    /* brilho ambiente: o halo acende quando o artefato entra na tela */
    var haloElsE = Array.prototype.slice.call(document.querySelectorAll(".est-halo"));
    if (haloElsE.length) {
      if ("IntersectionObserver" in window) {
        var hioE = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { en.target.classList.add("est-in"); hioE.unobserve(en.target); }
          });
        }, { threshold: 0.2 });
        haloElsE.forEach(function (el) { hioE.observe(el); });
        cleanups.push(function () {
          hioE.disconnect();
          haloElsE.forEach(function (el) { el.classList.add("est-in"); });
        });
      } else {
        haloElsE.forEach(function (el) { el.classList.add("est-in"); });
      }
    }

    /* inclinação 3D leve: só com ponteiro fino, só depois da entrada,
       e desfeita na hora se o visitante aceitar o leve */
    if (fino) {
      document.querySelectorAll("[data-est-tilt]").forEach(function (el) {
        var max = parseFloat(el.getAttribute("data-est-tilt")) || 2;
        var raf = null, ativado = false, espera = null;
        function ativar() {
          if (lite()) return;
          ativado = true;
          el.style.transitionDelay = "";
          el.classList.add("est-tilt-on");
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
            el.style.setProperty("--est-rx", (-py * 2 * max).toFixed(2) + "deg");
            el.style.setProperty("--est-ry", (px * 2 * max).toFixed(2) + "deg");
            raf = null;
          });
        }
        function onLeave() {
          if (raf) { cancelAnimationFrame(raf); raf = null; }
          el.style.setProperty("--est-rx", "0deg");
          el.style.setProperty("--est-ry", "0deg");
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
          el.classList.remove("est-tilt-on");
          el.style.removeProperty("--est-rx");
          el.style.removeProperty("--est-ry");
        });
      });
    }

    /* pulso único no CTA quando ele entra na tela */
    var pulsoElsE = Array.prototype.slice.call(document.querySelectorAll("[data-est-pulso]"));
    if (pulsoElsE.length && "IntersectionObserver" in window) {
      var pioE = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            pioE.unobserve(en.target);
            var alvo = en.target;
            alvo.classList.add("est-pulso");
            setTimeout(function () { alvo.classList.remove("est-pulso"); }, 2000);
          }
        });
      }, { threshold: 0.4 });
      pulsoElsE.forEach(function (el) { pioE.observe(el); });
      cleanups.push(function () {
        pioE.disconnect();
        pulsoElsE.forEach(function (el) { el.classList.remove("est-pulso"); });
      });
    }
  }

  // exposto para diagnóstico/teste
  window.__gcPerf = Perf;
})();
