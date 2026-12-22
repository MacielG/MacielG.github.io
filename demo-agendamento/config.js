"use strict";
/* =====================================================================
   DEMONSTRAÇÃO — Agendamento de salão (página da cliente + painel da dona)
   Todos os dados abaixo são FICTÍCIOS e trocáveis: para montar a demo de
   outro salão, basta mudar os valores deste bloco CONFIG.
   ===================================================================== */
const CONFIG = {
  salao: {
    nome: "Salão Bela Flor",
    aviso: "Página de demonstração: salão fictício, nenhum agendamento aqui é de verdade.",
    endereco: "Rua das Flores, 123 — Centro (endereço fictício)",
    telefone: "(11) 99999-0000",
    chavePix: "pagamentos@belaflor.exemplo.com.br"
  },
  codigoPainel: "1234",          // código de acesso do painel da dona
  diasFuncionamento: [1, 2, 3, 4, 5, 6], // 0 = domingo ... 6 = sábado (domingo fechado)
  abre: "09:00",
  fecha: "19:00",
  intervaloMin: 30,              // de quanto em quanto tempo pode começar um atendimento
  diasParaReservar: 14,          // quantos dias à frente a cliente pode reservar
  percentualSinal: 30,           // parte do valor pedida como sinal (em %)
  cupons: [
    { codigo: "BEMVINDA10", percentual: 10 }
  ],
  servicosPadrao: [
    { id: "corte",        categoria: "Cabelo", nome: "Corte",                 preco: 60,  duracaoMin: 45,  ativo: true },
    { id: "escova",       categoria: "Cabelo", nome: "Escova",                preco: 50,  duracaoMin: 40,  ativo: true },
    { id: "coloracao",    categoria: "Cabelo", nome: "Coloração completa",    preco: 180, duracaoMin: 120, ativo: true },
    { id: "hidratacao",   categoria: "Cabelo", nome: "Hidratação",            preco: 80,  duracaoMin: 60,  ativo: true },
    { id: "manicure",     categoria: "Unhas",  nome: "Manicure",              preco: 35,  duracaoMin: 40,  ativo: true },
    { id: "pedicure",     categoria: "Unhas",  nome: "Pedicure",              preco: 45,  duracaoMin: 50,  ativo: true },
    { id: "unha-gel",     categoria: "Unhas",  nome: "Unha em gel",           preco: 120, duracaoMin: 90,  ativo: true },
    { id: "cilios",       categoria: "Cílios", nome: "Extensão de cílios",    preco: 150, duracaoMin: 120, ativo: true },
    { id: "cilios-manut", categoria: "Cílios", nome: "Manutenção de cílios",  preco: 90,  duracaoMin: 60,  ativo: true }
  ]
};

/* ------------------------- estado compartilhado -------------------------
   As duas páginas leem e gravam o mesmo lugar no navegador: o que a
   cliente reserva aparece no painel da dona, e o que a dona muda
   (preço, horário bloqueado) aparece na página da cliente.            */
const CHAVE_ESTADO = "demoAgendamentoSalaoV1";

function carregarEstado() {
  try {
    const bruto = localStorage.getItem(CHAVE_ESTADO);
    if (bruto) {
      const estado = JSON.parse(bruto);
      if (estado && Array.isArray(estado.servicos) && Array.isArray(estado.agendamentos)) return estado;
    }
  } catch (e) { /* se algo estiver estranho, recomeça do padrão */ }
  const inicial = {
    servicos: JSON.parse(JSON.stringify(CONFIG.servicosPadrao)),
    bloqueios: [],     // { data: "2026-12-23", hora: "14:00" }
    agendamentos: []   // ver confirmarReserva() na página da cliente
  };
  salvarEstado(inicial);
  return inicial;
}
function salvarEstado(estado) {
  localStorage.setItem(CHAVE_ESTADO, JSON.stringify(estado));
}
function apagarEstado() {
  localStorage.removeItem(CHAVE_ESTADO);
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

/* --------------------------- grade de horários --------------------------- */
function salaoAberto(iso) {
  return CONFIG.diasFuncionamento.includes(dataDeISO(iso).getDay());
}
// Todos os horários em que um atendimento pode COMEÇAR naquele dia.
function horariosGrade(iso, duracaoMin) {
  if (!salaoAberto(iso)) return [];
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
