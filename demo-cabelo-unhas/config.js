"use strict";
/* =====================================================================
   DEMONSTRAÇÃO — Agendamento por WhatsApp (página da cliente + painel)
   DEMO DO PILOTO: cabeleireiro + unha normal (esmaltação comum).
   Motor GENÉRICO para qualquer negócio que trabalha com horário
   marcado: serviços, preços, sinal e nome do negócio são DADOS deste
   bloco CONFIG — nenhum ofício está fixo no código das páginas.
   Para montar a demo de outro negócio, basta mudar os valores aqui.
   Todos os dados abaixo são FICTÍCIOS e trocáveis. O nome do negócio
   ("Espaço Bela Vista") é PROVISÓRIO: trocar só o campo negocio.nome.
   ===================================================================== */
const CONFIG = {
  negocio: {
    nome: "Espaço Bela Vista",
    aviso: "Página de demonstração: negócio fictício, nenhum agendamento aqui é de verdade.",
    endereco: "Av. das Palmeiras, 789 — Centro (endereço fictício)",
    telefone: "(11) 96666-0000",
    // A marca do negócio: UMA variável de cor que veste as DUAS páginas
    // (a da cliente e o painel da dona) — tema único por negócio (§6B).
    cor: "#9d2c5f",
    corEscura: "#7c1d49",
    corSuave: "#fdf0f5"
  },
  // Como a cliente paga o sinal — é a DONA quem define (ela pode mudar
  // tudo isto no painel, em "Meus serviços"). Valores fictícios.
  pagamentoPadrao: {
    chavePix: "pagamentos@belavista.exemplo.com.br",
    nomeRecebe: "Sandra Vieira (nome fictício)",
    instrucoes: "Depois de pagar, guarde o comprovante: é só mostrar quando você chegar."
  },
  // Regra GERAL do sinal da loja — também é a dona quem define, e cada
  // serviço pode ter a sua própria regra (ver "sinal" nos serviços).
  // cobrar: pedir ou não pedir · tipo: "percentual" (parte do valor) ou
  // "fixo" (valor fechado em R$) · os 30% são só o exemplo de partida.
  sinalPadrao: { cobrar: true, tipo: "percentual", percentual: 30, valorFixo: 50 },
  // Regra de cancelamento e remarcação — também é a DONA quem define,
  // no painel, em "Meus serviços" (mesmo padrão da regra do sinal).
  // Estes valores são só o ponto de partida.
  // quemPode: "cliente" (a cliente cancela e remarca pela página dela, e
  // a dona pelo painel) · "dona" (só a dona, pelo painel) · "ninguem"
  // (ninguém cancela por aqui — só conversando com o negócio).
  // antecedenciaHoras: a cliente só mexe na reserva até X horas antes.
  // remarcar: a cliente pode trocar o dia/horário pela página dela.
  cancelamentoPadrao: { quemPode: "cliente", antecedenciaHoras: 2, remarcar: true },
  codigoPainel: "1234",          // código de acesso do painel
  diasFuncionamento: [1, 2, 3, 4, 5, 6], // 0 = domingo ... 6 = sábado (domingo fechado)
  abre: "09:00",
  fecha: "19:00",
  intervaloMin: 30,              // de quanto em quanto tempo pode começar um atendimento
  diasParaReservar: 14,          // quantos dias à frente a cliente pode reservar
  cupons: [
    { codigo: "BEMVINDA10", percentual: 10 }
  ],
  // "sinal" em cada serviço: sem nada = segue a regra geral da loja;
  // com regra própria, é ela que vale para aquele serviço.
  servicosPadrao: [
    { id: "corte",      categoria: "Cabelo", nome: "Corte feminino",        preco: 70,  duracaoMin: 60,  ativo: true, sinal: { cobrar: false, tipo: "percentual", percentual: 30, valorFixo: 50 } },
    { id: "escova",     categoria: "Cabelo", nome: "Escova",                preco: 55,  duracaoMin: 45,  ativo: true, sinal: null },
    { id: "coloracao",  categoria: "Cabelo", nome: "Coloração completa",    preco: 190, duracaoMin: 150, ativo: true, sinal: { cobrar: true, tipo: "fixo", percentual: 30, valorFixo: 60 } },
    { id: "mechas",     categoria: "Cabelo", nome: "Mechas e luzes",        preco: 230, duracaoMin: 180, ativo: true, sinal: { cobrar: true, tipo: "percentual", percentual: 40, valorFixo: 50 } },
    { id: "hidratacao", categoria: "Cabelo", nome: "Hidratação profunda",   preco: 85,  duracaoMin: 60,  ativo: true, sinal: null },
    { id: "manicure",   categoria: "Unhas",  nome: "Manicure (esmalte comum)", preco: 40, duracaoMin: 45, ativo: true, sinal: { cobrar: false, tipo: "percentual", percentual: 30, valorFixo: 50 } },
    { id: "pedicure",   categoria: "Unhas",  nome: "Pedicure (esmalte comum)", preco: 50, duracaoMin: 60, ativo: true, sinal: null }
  ]
};

/* ------------------------- estado compartilhado -------------------------
   As duas páginas leem e gravam o mesmo lugar no navegador: o que a
   cliente reserva aparece no painel, e o que a dona muda (preço,
   horário bloqueado, regra do sinal) aparece na página da cliente.   */
const CHAVE_ESTADO = "demoAgendamentoCabeloUnhasV1";
const CHAVE_ESTADO_ANTIGA = "demoAgendamentoCabeloUnhasV0"; // chave das versões anteriores

function estadoInicial() {
  return {
    servicos: JSON.parse(JSON.stringify(CONFIG.servicosPadrao)),
    bloqueios: [],     // { data: "2026-12-23", hora: "14:00", motivo: "Almoço" (se houver) }
    agendamentos: [],  // ver confirmarReserva() na página da cliente
    // Ajustes da loja, editáveis no painel ("Meus serviços"):
    ajustes: {
      sinalPadrao: JSON.parse(JSON.stringify(CONFIG.sinalPadrao)),
      pagamento: JSON.parse(JSON.stringify(CONFIG.pagamentoPadrao)),
      cancelamento: JSON.parse(JSON.stringify(CONFIG.cancelamentoPadrao)),
      horizonteDias: CONFIG.diasParaReservar
    }
  };
}
// Completa o que faltar num estado guardado por uma versão mais antiga,
// sem apagar nada do que já existe (reservas, bloqueios, serviços).
function completarEstado(estado) {
  if (!estado || !Array.isArray(estado.servicos) || !Array.isArray(estado.agendamentos)) return null;
  if (!Array.isArray(estado.bloqueios)) estado.bloqueios = [];
  if (!estado.ajustes) estado.ajustes = estadoInicial().ajustes;
  if (!estado.ajustes.sinalPadrao) estado.ajustes.sinalPadrao = JSON.parse(JSON.stringify(CONFIG.sinalPadrao));
  if (!estado.ajustes.pagamento) estado.ajustes.pagamento = JSON.parse(JSON.stringify(CONFIG.pagamentoPadrao));
  if (!estado.ajustes.cancelamento) estado.ajustes.cancelamento = JSON.parse(JSON.stringify(CONFIG.cancelamentoPadrao));
  if (!estado.ajustes.horizonteDias) estado.ajustes.horizonteDias = CONFIG.diasParaReservar;
  estado.servicos.forEach(s => { if (s.sinal === undefined) s.sinal = null; });
  return estado;
}
function carregarEstado() {
  try {
    const bruto = localStorage.getItem(CHAVE_ESTADO) || localStorage.getItem(CHAVE_ESTADO_ANTIGA);
    if (bruto) {
      const estado = completarEstado(JSON.parse(bruto));
      if (estado) { salvarEstado(estado); return estado; }
    }
  } catch (e) { /* se algo estiver estranho, recomeça do padrão */ }
  const inicial = estadoInicial();
  salvarEstado(inicial);
  return inicial;
}
function salvarEstado(estado) {
  localStorage.setItem(CHAVE_ESTADO, JSON.stringify(estado));
}
function apagarEstado() {
  localStorage.removeItem(CHAVE_ESTADO);
  localStorage.removeItem(CHAVE_ESTADO_ANTIGA);
}

/* ------------------------------ utilidades ------------------------------ */
function paraMinutos(hhmm) {
  const partes = String(hhmm).split(":");
  return Number(partes[0]) * 60 + Number(partes[1]);
}
function paraHora(min) {
  const h = Math.floor(min / 60), m = min % 60;
  return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
}
function isoData(d) {
  const p = n => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
}
function dataDeISO(iso) {
  const p = String(iso).split("-").map(Number);
  return new Date(p[0], p[1] - 1, p[2]);
}
const DIAS_SEMANA = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];
const DIAS_CURTO = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
function dataPorExtenso(iso) {
  const d = dataDeISO(iso);
  return DIAS_SEMANA[d.getDay()] + ", " + d.getDate() + " de " + MESES[d.getMonth()];
}
function fmtPreco(v) {
  return Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
function fmtDuracao(min) {
  if (min < 60) return min + " min";
  const h = Math.floor(min / 60), m = min % 60;
  return m ? h + "h" + String(m).padStart(2, "0") : h + "h";
}

/* ------------------------------ política do sinal ------------------------------
   Quem manda é a dona: a regra do serviço, se ele tiver uma; senão, a
   regra geral da loja. Nada de percentual fixo no código.              */
function politicaSinal(estado, servico) {
  const p = (servico && servico.sinal) ? servico.sinal : estado.ajustes.sinalPadrao;
  return {
    cobrar: !!p.cobrar,
    tipo: p.tipo === "fixo" ? "fixo" : "percentual",
    percentual: Number(p.percentual) || 0,
    valorFixo: Number(p.valorFixo) || 0
  };
}
// Quanto é o sinal deste serviço para este total (0 quando não cobra).
function calcularSinal(estado, servico, total) {
  const pol = politicaSinal(estado, servico);
  if (!pol.cobrar || !(total > 0)) return 0;
  let v = pol.tipo === "fixo" ? pol.valorFixo : total * pol.percentual / 100;
  if (v > total) v = total; // o sinal nunca passa do valor do serviço
  return Math.round(v * 100) / 100;
}
// A regra escrita em palavras, para mostrar no painel e nos resumos.
function textoPoliticaSinal(pol) {
  if (!pol.cobrar) return "não pede sinal";
  return pol.tipo === "fixo"
    ? "sinal de " + fmtPreco(pol.valorFixo)
    : "sinal de " + pol.percentual + "% do valor";
}

/* --------------------- política de cancelamento ---------------------
   Quem manda é a dona, como no sinal: quem pode cancelar, até quando
   a cliente pode mexer na reserva e se remarcar pela página pode.   */
function politicaCancelamento(estado) {
  const p = (estado && estado.ajustes && estado.ajustes.cancelamento) || CONFIG.cancelamentoPadrao;
  return {
    quemPode: ["cliente", "dona", "ninguem"].includes(p.quemPode) ? p.quemPode : "cliente",
    antecedenciaHoras: Math.max(0, Number(p.antecedenciaHoras) || 0),
    remarcar: p.remarcar !== false
  };
}
// A dona pode cancelar pelo painel? (Com "ninguem", nem ela usa o botão:
// cancelar vira conversa, como ela mesma definiu.)
function donaPodeCancelar(estado) {
  return politicaCancelamento(estado).quemPode !== "ninguem";
}
// O instante em que a reserva acontece (dia + hora), para comparar prazos.
function instanteReserva(a) {
  const d = dataDeISO(a.data);
  const m = paraMinutos(a.hora);
  d.setHours(Math.floor(m / 60), m % 60, 0, 0);
  return d;
}
// A cliente pode mexer nesta reserva agora (cancelar/remarcar pela
// página)? Devolve { pode, motivo } — o motivo é a explicação em
// palavra que a página mostra quando não pode.
function clientePodeMexer(estado, a, agora) {
  const pol = politicaCancelamento(estado);
  if (a.estado === "cancelado") return { pode: false, motivo: "Esta reserva já foi cancelada." };
  if (pol.quemPode !== "cliente") {
    return { pode: false, motivo: "Para cancelar ou remarcar, fale com o negócio pelo WhatsApp " + CONFIG.negocio.telefone + "." };
  }
  const limite = new Date(instanteReserva(a).getTime() - pol.antecedenciaHoras * 3600 * 1000);
  if (agora > limite) {
    return { pode: false, motivo: "Falta pouco para o horário (menos de " + pol.antecedenciaHoras +
      "h). Para mudar algo agora, fale com o negócio pelo WhatsApp " + CONFIG.negocio.telefone + "." };
  }
  return { pode: true, motivo: "" };
}
// A regra escrita em palavras, para o painel mostrar o que está valendo.
function textoPoliticaCancelamento(pol) {
  if (pol.quemPode === "ninguem") return "ninguém cancela por aqui — só conversando com o negócio";
  if (pol.quemPode === "dona") return "só a dona cancela, pelo painel";
  return "a cliente pode cancelar" + (pol.remarcar ? " e remarcar" : "") +
    " pela página, até " + pol.antecedenciaHoras + "h antes do horário — e a dona pode cancelar pelo painel";
}
// Quantos dias à frente a cliente enxerga e pode marcar: é a DONA quem
// define no painel (o CONFIG só traz o valor inicial).
function horizonteDias(estado) {
  const v = estado && estado.ajustes ? Number(estado.ajustes.horizonteDias) : NaN;
  if (Number.isFinite(v) && v >= 1) return Math.min(60, Math.floor(v));
  return CONFIG.diasParaReservar;
}

/* --------------------------- grade de horários --------------------------- */
function negocioAberto(iso) {
  return CONFIG.diasFuncionamento.includes(dataDeISO(iso).getDay());
}
// Todos os horários em que um atendimento pode COMEÇAR naquele dia.
function horariosGrade(iso, duracaoMin) {
  if (!negocioAberto(iso)) return [];
  const ini = paraMinutos(CONFIG.abre), fim = paraMinutos(CONFIG.fecha);
  const lista = [];
  for (let t = ini; t + duracaoMin <= fim; t += CONFIG.intervaloMin) lista.push(paraHora(t));
  return lista;
}
function cruza(aIni, aFim, bIni, bFim) { return aIni < bFim && bIni < aFim; }
// Horários livres de verdade: tira os bloqueados pela dona e os já reservados.
function horariosLivres(estado, iso, servico) {
  const agora = new Date();
  const hojeISO = isoData(agora);
  const agoraMin = agora.getHours() * 60 + agora.getMinutes();
  return horariosGrade(iso, servico.duracaoMin).filter(hora => {
    const ini = paraMinutos(hora), fim = ini + servico.duracaoMin;
    if (iso === hojeISO && ini <= agoraMin) return false; // já passou
    const bloqueado = estado.bloqueios.some(b =>
      b.data === iso && cruza(ini, fim, paraMinutos(b.hora), paraMinutos(b.hora) + CONFIG.intervaloMin));
    if (bloqueado) return false;
    const ocupado = estado.agendamentos.some(a =>
      a.data === iso && a.estado !== "cancelado" &&
      cruza(ini, fim, paraMinutos(a.hora), paraMinutos(a.hora) + a.duracaoMin));
    return !ocupado;
  });
}
