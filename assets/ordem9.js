/* =====================================================================
   GC Solutions — Ordem 9: classificador proativo + seletor de acento

   CLASSIFICADOR (a decisão sai ANTES da primeira pintura; por isso as
   páginas colam a versão mínima dele inline no <head> — este arquivo
   documenta a regra e a reaplica de forma idempotente):
     leve  = prefers-reduced-motion OU Save-Data OU deviceMemory <= 2
             OU hardwareConcurrency <= 2 OU rede slow-2g/2g
     rico  = todo o resto
   Saída binária em <html data-nivel="leve|rico">. O LEVE é a versão de
   referência: nenhum nível esconde conteúdo, preço, foto, prova ou CTA.
   Monitoramento de jank é rede de segurança, não porteiro — a decisão
   não espera FPS.

   SELETOR DE ACENTO: botões [data-acento-btn="azul|verde|terracota"]
   trocam o atributo data-acento do componente [data-acento] mais
   próximo (a vitrine do catálogo). Um bloco só muda: --gc-cor.
   A escolha fica salva em localStorage "gc-acento".
   ===================================================================== */
(function () {
  "use strict";

  function classificar() {
    try {
      var rm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var conn = navigator.connection || {};
      var mem = navigator.deviceMemory || 0;
      var nc = navigator.hardwareConcurrency || 0;
      var et = conn.effectiveType || "";
      if (rm || conn.saveData || (mem && mem <= 2) || (nc && nc <= 2) || et === "slow-2g" || et === "2g") {
        return "leve";
      }
    } catch (e) {}
    return "rico";
  }

  if (!document.documentElement.dataset.nivel) {
    document.documentElement.dataset.nivel = classificar();
  }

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

  function iniciar() {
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

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }

  window.GCOrdem9 = { classificar: classificar, aplicarAcento: aplicarAcento };
})();
