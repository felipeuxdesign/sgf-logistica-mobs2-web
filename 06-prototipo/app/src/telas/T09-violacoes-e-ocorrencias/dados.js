// O dado da Violações e ocorrências, a partir de alertas.json: os tipos, a tratativa, a severidade, a fila do dia, as
// contagens, o texto das células e do detalhe. Tudo vem do mock; o que o mock tem null não aparece, ou leva a meia-risca
// onde a peça tem lugar fixo (04-dados/divergencias.md, O que nenhum quadro mostra).
import { Ban, Target, OctagonPause, RouteOff, ClockAlert, CalendarX, Smartphone } from 'lucide-react';
import { MOCK, ATIVOS, ROTAS, AREAS, PESSOAS, USUARIOS } from '../../dados/mock.js';
import { data as fData, dataCurta, hora, duracao, MEIA, bate, normaliza } from '../../dados/formatos.js';
import { HOJE, AGORA, minutos, hhmm } from '../../simulacao/relogio.js';

export const A = MOCK.alertas;
export const TIPOS = Object.fromEntries(A.tipos.map((t) => [t.id, t]));
export const ICONE_DO_TIPO = {
  entrada_area_proibida: Ban, saida_area_operacao: Target, parada_nao_prevista: OctagonPause, desvio_de_rota: RouteOff,
  fora_do_horario_previsto: ClockAlert, entrega_fora_da_janela: CalendarX, ocorrencia_do_motorista: Smartphone,
};
const NOME_TRATATIVA = Object.fromEntries(A.tratativas.map((t) => [t.id, t.nome]));
const NOME_SEVERIDADE = Object.fromEntries(A.severidades.map((s) => [s.id, s.nome]));
// a cor da etiqueta (folha 09: tratativa e severidade)
export const CLASSE_TRATATIVA = { nao_tratado: 'dst', em_aberto: 'wrn', tratado: 'suc' };
export const CLASSE_SEVERIDADE = { alta: 'dst', media: 'wrn', baixa: 'inf' };
export const nomeTratativa = (id) => NOME_TRATATIVA[id] ?? id;
export const nomeSeveridade = (id) => NOME_SEVERIDADE[id] ?? id;
// a tratativa no plural, como a linha de cima diz o recorte (`não tratados e em aberto`)
const PLURAL_TRATATIVA = { nao_tratado: 'não tratados', em_aberto: 'em aberto', tratado: 'tratados' };

export const TRATATIVA_PADRAO = A.tratativa_padrao_da_fila;
export const POR_PAGINA = A.paginacao.por_pagina;
// o dia que o mock tem sem alerta nenhum (o caso dia-sem-alerta, T09-06)
export const DIA_SEM_ALERTA = A.dias.find((d) => d.contagens.total === 0)?.data;

export const diaDoAlerta = (a) => a.inicio.slice(0, 10);
export const uoDoAlerta = (a) => ATIVOS[a.ativo]?.uo ?? null;

// as contagens do dia inteiro da UC (R2): os quatro números, o Por alerta e o Por hora contam o dia, qualquer filtro
export function contagensDoDia(alertasDoDia) {
  const total = alertasDoDia.length;
  const c = { total, nao_tratado: 0, em_aberto: 0, tratado: 0 };
  const porTipo = Object.fromEntries(A.tipos.map((t) => [t.id, 0]));
  const porHora = Array.from({ length: 24 }, () => 0);
  for (const a of alertasDoDia) {
    c[a.tratativa] += 1;
    porTipo[a.tipo] = (porTipo[a.tipo] || 0) + 1;
    porHora[Number(a.inicio.slice(11, 13))] += 1;
  }
  c.pct = total ? Math.round((c.tratado / total) * 100) : null;
  return { ...c, porTipo, porHora };
}

// o recorte que a linha de cima diz: a tratativa, os outros filtros e a busca; e, com os tratados fora, por onde voltam
const junta = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);
export function textoDoRecorte({ tratativa, severidade, tipo, rota, uo, ativo, q }, { tratadosDoDia, curto }) {
  const partes = [];
  const t = tratativa.length ? tratativa : A.tratativas.map((x) => x.id);
  partes.push(junta(A.tratativas.filter((x) => t.includes(x.id)).map((x) => PLURAL_TRATATIVA[x.id])));
  if (uo) partes.push(MOCK.base.uos.find((u) => u.id === uo)?.nome ?? uo);
  if (rota.length) partes.push(rota.length > 2 ? `${rota.length} rotas` : junta(rota));
  if (tipo.length) partes.push(tipo.length > 2 ? `${tipo.length} tipos de alerta` : junta(tipo.map((x) => (TIPOS[x]?.nome_curto ?? x).toLowerCase())));
  if (severidade.length) partes.push(`severidade ${junta(A.severidades.filter((s) => severidade.includes(s.id)).map((s) => s.nome.toLowerCase()))}`);
  if (ativo.length) partes.push(ativo.length > 2 ? `${ativo.length} ativos` : junta(ativo));
  if (q) partes.push(`“${q}”`);
  const soOsDaFila = !t.includes('tratado');
  if (!curto && soOsDaFila && tratadosDoDia > 0 && partes.length === 1) partes.push(`os ${tratadosDoDia} tratados saem pela Tratativa`);
  return partes.join(' · ');
}

// a fila: o dia, a UO e os recortes, somados com E; a busca procura na rota (código e nome) e no motorista (nome e matrícula)
export function filtraFila(alertasDoDia, { uo, rota, tipo, tratativa, severidade, ativo, q }) {
  return alertasDoDia.filter((a) => {
    if (uo && uoDoAlerta(a) !== uo) return false;
    if (rota.length && !rota.includes(a.rota)) return false;
    if (tipo.length && !tipo.includes(a.tipo)) return false;
    if (tratativa.length && !tratativa.includes(a.tratativa)) return false;
    if (severidade.length && !severidade.includes(a.severidade)) return false;
    if (ativo.length && !ativo.includes(a.ativo)) return false;
    if (q) {
      const r = a.rota ? `${a.rota} ${ROTAS[a.rota]?.nome ?? ''}` : '';
      const p = PESSOAS[a.motorista];
      if (!bate(`${r} ${a.motorista ?? ''} ${p?.nome ?? ''}`, q)) return false;
    }
    return true;
  });
}
export const ordenaFila = (fila, asc) => [...fila].sort((x, y) => (asc ? x.inicio.localeCompare(y.inicio) : y.inicio.localeCompare(x.inicio)));

// a célula Fim: em curso, a palavra do que ele está fazendo e há quanto tempo; sem duração, sem hora final
const PALAVRA_EM_CURSO = { parada_nao_prevista: 'parado', entrada_area_proibida: 'dentro', saida_area_operacao: 'fora', desvio_de_rota: 'fora da rota' };
export function fimDoAlerta(a) {
  if (a.em_curso || !a.fim) {
    const palavra = PALAVRA_EM_CURSO[a.tipo] || 'em curso';
    return { emCurso: true, palavra, baixo: a.duracao_s != null ? `${palavra} há ${duracao(a.duracao_s)}` : 'sem hora final' };
  }
  return { emCurso: false, hora: hora(a.fim), baixo: duracao(a.duracao_s) };
}

// o título do detalhe e da fila do lote: o alerta e a rota (fora de escala, o ativo)
export const tituloDoAlerta = (a) => `${TIPOS[a.tipo]?.nome ?? a.tipo} · ${a.rota ?? a.ativo}`;
export const rotaComNome = (cod) => (cod ? `${cod} · ${ROTAS[cod]?.nome ?? ''}` : MEIA);
const tolerancia = (s) => (s == null ? null : duracao(s));
const nomeDoUsuario = (id) => USUARIOS[id]?.nome ?? PESSOAS[id]?.nome ?? id;

// as linhas do detalhe (kvl), no modelo de cada quadro: o desvio (T09-01), o episódio de área (T09-04) e a parada (T09-05)
export function linhasDoDetalhe(a) {
  const linhas = [{ rotulo: 'Rota', valor: a.rota ? rotaComNome(a.rota) : 'sem rota · fora de escala' }];
  const area = a.area ? AREAS[a.area] : null;
  const ehArea = a.tipo === 'entrada_area_proibida' || a.tipo === 'saida_area_operacao';
  if (ehArea && area) {
    const uso = area.uso === 'operacao' ? 'de operação' : 'proibida';
    linhas.push({ rotulo: 'Área', valor: `${area.codigo} · ${area.nome} · ${uso}` });
    const tempo = a.em_curso
      ? `${hora(a.inicio)} até agora · ${duracao(a.duracao_s)}`
      : `${hora(a.inicio)} a ${hora(a.fim)} · ${duracao(a.duracao_s)}`;
    linhas.push({ rotulo: area.uso === 'operacao' ? 'Fora' : 'Dentro', valor: tempo });
  } else if (a.tipo === 'parada_nao_prevista') {
    linhas.push({ rotulo: 'Início', valor: `${fData(a.inicio)} ${hora(a.inicio)}` });
    linhas.push({ rotulo: 'Duração', valor: a.em_curso ? `parado há ${duracao(a.duracao_s)}, em curso` : `${duracao(a.duracao_s)}, até ${hora(a.fim)}` });
  } else {
    linhas.push({ rotulo: 'Início', valor: `${fData(a.inicio)} ${hora(a.inicio)}` });
    let fim = MEIA;
    if (a.fim) fim = `${hora(a.fim)} · ${duracao(a.duracao_s)}${a.tipo === 'desvio_de_rota' ? ' fora do previsto' : ''}`;
    linhas.push({ rotulo: 'Fim', valor: fim });
  }
  linhas.push({ rotulo: 'Ativo', ativo: a.ativo });
  linhas.push({ rotulo: 'Funcionário', pessoa: a.motorista });
  if (a.relato_do_app) linhas.push({ rotulo: 'Relato do app', valor: a.relato_do_app });
  // a regra e onde se configura: o texto do mock; nos alertas de área sem texto, o lote do areas.json (o modelo do T09-04)
  const regra = regraDoAlerta(a);
  if (regra.regra) linhas.push({ rotulo: 'Regra', valor: regra.regra });
  if (regra.onde) linhas.push({ rotulo: 'Onde se configura', onde: regra.onde });
  return linhas;
}

export function regraDoAlerta(a) {
  const out = { regra: a.regra?.texto ?? null, onde: null };
  const o = a.onde_se_configura;
  if (o?.texto) {
    out.onde = o.link
      ? { link: o.link, resto: o.texto.slice(o.link.length), destino: destinoDoLink(a) }
      : { texto: o.texto };
  }
  if (a.regra?.area && (!out.regra || !out.onde)) {
    const area = AREAS[a.regra.area];
    const lote = area?.lotes?.find((l) => l.numero === a.regra.lote);
    if (lote) {
      const tol = tolerancia(lote.tolerancia_s);
      if (!out.regra) out.regra = `lote ${lote.numero}${tol ? ` · tolerância de ${tol}` : ''}`;
      if (!out.onde) out.onde = { link: `Áreas → ${area.codigo} · lote ${lote.numero}`, resto: ', com os dias, o horário e a tolerância', destino: { caminho: '/areas', recorte: { area: area.codigo, lote: lote.numero } } };
    }
  }
  return out;
}
function destinoDoLink(a) {
  const o = a.onde_se_configura;
  if (o?.tela === 'T01') return { caminho: '/areas', recorte: { area: o.area, lote: o.lote } };
  if (o?.tela === 'T04') return { caminho: '/parametros', recorte: { aba: 'modelos-de-ativo', linha: a.regra?.linha_de_modelo } };
  return null;
}

// a tratativa salva (T09-04): motivo, descrição e quem tratou, com a hora; em aberto: com quem está e desde quando
export const quemTratou = (t) => `${nomeDoUsuario(t.por)} às ${hora(t.em)}`;
export const tituloDaTratativa = (a) => (a.tratativa === 'em_aberto'
  ? `Tratativa · com ${a.responsavel ? nomeDoUsuario(a.responsavel) : MEIA} desde ${a.em_aberto_desde ? hora(a.em_aberto_desde) : MEIA}`
  : 'Tratativa');

// os textos das pílulas do mapa, que a tela compõe (04-dados/mock/_notas/acompanhamento.md)
export function textosDoMapa(a) {
  const t = {};
  // o tempo fora, em cima do trecho, é do desvio; o episódio de área leva a entrada e a saída
  if (a.mapa?.trecho && a.fim && !a.mapa?.entrada) t.trecho = `${hora(a.inicio)} a ${hora(a.fim)} · ${duracao(a.duracao_s)} fora`;
  if (a.mapa?.entrada) t.entrada = `entrou · ${hora(a.inicio)}`;
  if (a.mapa?.saida && a.fim) t.saida = `saiu · ${hora(a.fim)} · ${duracao(a.duracao_s)}`;
  const area = a.mapa?.area ? AREAS[a.mapa.area] : null;
  if (area) t.area = `${area.codigo} · ${area.nome}`;
  return t;
}

// o Replay do alerta (C-60): de 5 min antes do início a 5 min depois do fim, parado no início; sem hora final, até agora
export function recorteDoReplay(a) {
  const dia = diaDoAlerta(a);
  const ini = hhmm(Math.max(0, minutos(hora(a.inicio)) - 5));
  const fim = a.fim ? hhmm(Math.min(24 * 60 - 1, minutos(hora(a.fim)) + 5)) : (dia === HOJE ? AGORA : hora(a.inicio));
  return { ativo: a.ativo, rota: a.rota, inicio: `${dia}T${ini}`, fim: `${dia}T${fim}`, instante: a.inicio };
}

// a chamada da Por hora e do Total
export const textoDoDia = (dia, total, ate) => {
  if (!total) return `${dataCurta(dia)} · nenhum alerta`;
  const n = total === 1 ? '1 alerta' : `${total} alertas`;
  return ate ? `${dataCurta(dia)} · ${n} até ${ate}` : `${dataCurta(dia)} · ${n}`;
};
export const alertasNaFila = (n) => (n === 0 ? 'Nenhum alerta na fila' : n === 1 ? '1 alerta na fila' : `${n} alertas na fila`);

// a busca dentro da lista de ativos: código, placa, modelo e os motoristas que andaram com ele no dia
export function opcoesDeAtivo(dia) {
  const motoristas = {};
  const esc = MOCK.programacao.dias?.[dia]?.escalas || [];
  for (const e of esc) if (e.veiculo && e.motorista) (motoristas[e.veiculo] ||= new Set()).add(e.motorista);
  for (const a of A.alertas) if (diaDoAlerta(a) === dia && a.motorista) (motoristas[a.ativo] ||= new Set()).add(a.motorista);
  return MOCK.base.ativos.map((x) => ({
    valor: x.codigo,
    rotulo: `${x.codigo} | ${x.placa} | ${x.modelo} - ${x.ano}`,
    busca: [...(motoristas[x.codigo] || [])].map((m) => `${m} ${PESSOAS[m]?.nome ?? ''}`).join(' '),
  }));
}
export function opcoesDeRota(dia) {
  const esc = MOCK.programacao.dias?.[dia]?.escalas || [];
  const vistas = [...new Set(esc.map((e) => e.rota))];
  return vistas.map((r) => ({ valor: r, rotulo: rotaComNome(r) }));
}
export { normaliza };
