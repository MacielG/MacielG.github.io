/* =====================================================================
   GC Solutions — movimento das demos (código próprio, sem bibliotecas).
   Loader com saudações + cortina curva · texto subindo com máscara ·
   fade ao rolar · botões magnéticos com retorno elástico ·
   cortina ao trocar de página. Versão contida, para produto de cliente.
   ===================================================================== */
(function () {
  "use strict";
  var reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fino = window.matchMedia("(pointer: fine)").matches && window.innerWidth > 540;

  /* ---------- loader ---------- */
  var loader = document.createElement("div");
  loader.id = "gc-loader";
  loader.innerHTML = '<div class="saudacao"><span class="ponto"></span><span class="palavra">Olá.</span></div><div class="curva"></div>';
  document.body.appendChild(loader);
  document.body.classList.add("travado");
  var palavra = loader.querySelector(".palavra");
  var saud = loader.querySelector(".saudacao");
  var saudacoes = ["Hello.", "Bonjour.", "Ciao.", "Olá.", "Hallo."];
  var i = 0;
  requestAnimationFrame(function () { saud.classList.add("on"); });
  var troca = setInterval(function () {
    i++;
    if (i < saudacoes.length) { palavra.textContent = saudacoes[i]; }
  }, reduz ? 0 : 150);
  function sairLoader() {
    clearInterval(troca);
    loader.classList.add("saindo");
    document.body.classList.remove("travado");
    var conteudo = document.querySelector(".conteudo-nasce");
    if (conteudo) conteudo.classList.add("vivo");
    setTimeout(function () { loader.classList.add("fim"); }, 900);
  }
  if (reduz) { loader.classList.add("fim"); document.body.classList.remove("travado"); }
  else { setTimeout(sairLoader, 150 * saudacoes.length + 320); }

  /* ---------- texto com máscara + fades ao rolar ---------- */
  document.querySelectorAll("[data-linhas]").forEach(function (el) {
    var palavras = el.textContent.trim().split(/\s+/);
    el.setAttribute("aria-label", el.textContent.trim());
    el.innerHTML = palavras.map(function (p, idx) {
      return '<span class="linha-mask" aria-hidden="true"><span style="transition-delay:' + (idx * 0.035) + 's">' + p + "</span></span>";
    }).join(" ");
  });
  var io = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".revela, [data-linhas]").forEach(function (el) { io.observe(el); });

  /* ---------- botões magnéticos (só mouse, tela > 540px) ---------- */
  if (fino && !reduz) {
    document.querySelectorAll(".magnetico").forEach(function (btn) {
      var forca = parseFloat(btn.getAttribute("data-forca") || "22");
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        btn.style.transition = "transform .9s cubic-bezier(.16,1,.3,1)";
        btn.style.transform = "translate(" + (x / r.width * forca) + "px," + (y / r.height * forca) + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transition = "transform 1.1s cubic-bezier(.34,1.4,.64,1)";
        btn.style.transform = "translate(0,0)";
      });
    });
  }

  /* ---------- cortina ao sair para outra página ---------- */
  var cortina = document.createElement("div");
  cortina.id = "gc-cortina";
  cortina.innerHTML = '<div class="destino"><span class="ponto"></span><span class="nome"></span></div>';
  document.body.appendChild(cortina);
  document.querySelectorAll("a.cortina-link").forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (reduz) return;
      e.preventDefault();
      cortina.querySelector(".nome").textContent = a.getAttribute("data-destino") || "";
      cortina.classList.add("dentro");
      var href = a.getAttribute("href");
      setTimeout(function () { window.location.href = href; }, 600);
    });
  });
})();
