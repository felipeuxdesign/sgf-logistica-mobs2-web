// O dado do Registros de áreas, a partir de registros.json: cada entrada e saída, a situação, o envio, as contagens do
// período, o Por área e o detalhe do registro em curso. A área (nome, uso, forma, lotes) mora em areas.json; o alerta
// que o registro gerou, em alertas.json; as listas do envio, em parametros.json. Nada aqui se mede no mapa (P-08).
import { MOCK, AREAS, ATIVOS, ROTAS } from '../../dados/mock.js';
import { dataCurta, hora, duracao, NB, MEIA } from '../../dados/formatos.js';
import { HOJE, AGORA, minutos, hhmm } from '../../simulacao/relogio.js';
import { textoDosDias } from '../../dados/dias.js';

export const R = MOCK.registros;
export const PADRAO = { ini: R.periodo_padrao.inicio, fim: R.periodo_padrao.fim };
export const LIMITE_DIAS = R.periodo_padrao.limite_dias;
export const POR_PAGINA = 20;
const SITUACAO = Object.fromEntries(R.situacoes.map((s) => [s.id, s]));
const STATUS_DE_ENVIO = Object.fromEntries(R.status_de_envio.map((s) => [s.id, s.nome]));
const LISTAS = Object.fromEntries(MOCK.parametros.notificacoes.listas.map((l) => [l.id, l.nome]));
const ALERTAS = Object.fromEntries(MOCK.alertas.alertas.map((a) => [a.id, a]));
const TIPOS = Object.fromEntries(MOCK.alertas.tipos.map((t) => [t.id, t]));
const TRATATIVAS = Object.fromEntries(MOCK.alertas.tratativas.map((t) => [t.id, t.nome]));

// o período que o mock tem sem registro nenhum (o caso periodo-sem-registro, T10-02)
const vazio = R.periodos.find((p) => p.contagens.registros === 0);
export const PERIODO_SEM_REGISTRO = vazio ? { ini: vazio.inicio, fim: vazio.fim } : null;
// as áreas do Por área, na ordem do mock (as três áreas de alerta da UC com registro no período de abertura)
export const AREAS_DO_POR_AREA = (R.periodos[0]?.por_area || []).map((p) => p.area);

export const diaDoRegistro = (r) => r.entrada.slice(0, 10);
export const nomeDaSituacao = (id) => SITUACAO[id]?.nome ?? id;
export const CLASSE_SITUACAO = { infracao_em_curso: 'dst', infracao_encerrada: 'wrn', abaixo_da_tolerancia: '' };
export const ehInfracao = (r) => SITUACAO[r.situacao]?.alerta === true;
export const areaDoRegistro = (r) => AREAS[r.area];
export const usoTexto = (area) => (area?.uso === 'operacao' ? 'de operação' : 'proibida');
export const ehOperacao = (area) => area?.uso === 'operacao';
export const nomeDaArea = (area) => (area ? `${area.codigo} · ${area.nome}` : MEIA);
export const uoDoRegistro = (r) => ATIVOS[r.ativo]?.uo ?? null;

// os registros do período, recortados pela UO e pelos filtros da lista (com E); o Por área e os números não passam aqui
export function registrosDoPeriodo(registros, periodo) {
  if (!periodo) return [];
  return registros.filter((r) => { const d = diaDoRegistro(r); return d >= periodo.ini && d <= periodo.fim; });
}
export function filtraLista(regs, { uo, area, uso, situacao, ativo }) {
  return regs.filter((r) => {
    if (uo && uoDoRegistro(r) !== uo) return false;
    if (area.length && !area.includes(r.area)) return false;
    if (uso && AREAS[r.area]?.uso !== uso) return false;
    if (situacao.length && !situacao.includes(r.situacao)) return false;
    if (ativo.length && !ativo.includes(r.ativo)) return false;
    return true;
  });
}
export const ordenaLista = (lista, asc) => [...lista].sort((x, y) => (asc ? x.entrada.localeCompare(y.entrada) : y.entrada.localeCompare(x.entrada)));

// o período em texto corrido: 16 e 17/09 (dois dias), de 10 a 17/09, de 28/08 a 03/09, ou um dia só
export function periodoEmTexto(p, { nbsp = false } = {}) {
  if (!p) return MEIA;
  const e = nbsp ? NB : ' ';
  const [, mi, di] = p.ini.split('-');
  const [, mf, df] = p.fim.split('-');
  if (p.ini === p.fim) return dataCurta(p.ini);
  const seguidos = (Date.UTC(...p.fim.split('-').map((v, i) => (i === 1 ? v - 1 : +v))) - Date.UTC(...p.ini.split('-').map((v, i) => (i === 1 ? v - 1 : +v)))) === 86400000;
  if (mi === mf) return seguidos ? `${di}${e}e${e}${df}/${mf}` : `de ${di} a ${df}/${mf}`;
  return `de ${di}/${mi} a ${df}/${mf}`;
}
// o período no título do vazio: de 12 a 13/09, de 28/08 a 03/09, em 13/09
export function periodoDeA(p) {
  if (!p) return MEIA;
  if (p.ini === p.fim) return `em ${dataCurta(p.ini)}`;
  const [, mi, di] = p.ini.split('-');
  const [, mf, df] = p.fim.split('-');
  return mi === mf ? `de ${di} a ${df}/${mf}` : `de ${di}/${mi} a ${df}/${mf}`;
}
const incluiHoje = (p) => p && p.ini <= HOJE && p.fim >= HOJE;

// os cinco números do período, da UC inteira (decisão de 28/11: os outros filtros só recortam a lista)
export function contagens(regs, periodo) {
  const c = { registros: regs.length, infracoes: 0, abaixo: 0, emCurso: [], tempo: 0, falhas: 0, envios: 0, reenviados: 0 };
  for (const r of regs) {
    if (ehInfracao(r)) { c.infracoes += 1; c.tempo += r.duracao_s || 0; } else c.abaixo += 1;
    if (r.em_curso) c.emCurso.push(r);
    if (r.envio) {
      c.envios += 1;
      if (r.envio.status === 'falhou') { c.falhas += 1; if (r.envio.recuperado_na_tentativa) c.reenviados += 1; }
    }
  }
  const s = (n, um, varios) => (n === 1 ? um : varios);
  c.textoRegistros = c.registros || periodo ? `entradas e saídas em ${periodoEmTexto(periodo, { nbsp: true })}` : '';
  c.textoInfracoes = !c.registros ? 'nenhum registro no período' : c.abaixo ? `${c.abaixo} abaixo da tolerância` : 'nenhum abaixo da tolerância';
  if (!incluiHoje(periodo)) c.textoEmCurso = 'o período já fechou';
  else if (c.emCurso.length === 1) c.textoEmCurso = `${c.emCurso[0].ativo} na ${c.emCurso[0].area}, sem saída`;
  else if (c.emCurso.length > 1) c.textoEmCurso = `${c.emCurso.length} ativos dentro, sem saída`;
  else c.textoEmCurso = 'nenhum ativo dentro agora';
  c.textoTempo = c.tempo ? duracao(c.tempo) : `0${NB}min`;
  if (!c.envios) c.textoFalhas = 'nenhum envio';
  else if (!c.falhas) c.textoFalhas = 'nenhuma falha';
  else if (c.reenviados === c.falhas) c.textoFalhas = s(c.falhas, 'reenviado sozinho', 'reenviados sozinhos');
  else c.textoFalhas = `${c.falhas - c.reenviados} sem reenvio`;
  return c;
}

// o Por área: as infrações de cada área no período, a barra pela maior
export function porArea(regs) {
  const n = Object.fromEntries(AREAS_DO_POR_AREA.map((a) => [a, 0]));
  for (const r of regs) if (ehInfracao(r) && r.area in n) n[r.area] += 1;
  const max = Math.max(0, ...Object.values(n));
  return AREAS_DO_POR_AREA.map((cod) => {
    const area = AREAS[cod];
    const inf = n[cod];
    return {
      cod, area, infracoes: inf, largura: max ? Math.round((inf / max) * 100) : 0,
      texto: inf === 0 ? 'nenhuma infração' : inf === 1 ? '1 infração' : `${inf} infrações`,
      uso: ehOperacao(area) ? 'operação · alerta ao sair' : 'proibida · alerta ao entrar',
    };
  });
}

// o tempo da linha: a duração do mock (nunca a diferença das horas), com "fora" na área de operação (divergências 11 e 12)
export const tempoDoRegistro = (r) => `${duracao(r.duracao_s)}${ehOperacao(AREAS[r.area]) ? ' fora' : ''}`.replace(/ /g, NB);

// o envio: o status, o canal e a lista (ou o que aconteceu, quando falhou)
const CANAL = { whatsapp: 'WhatsApp', email: 'e-mail' };
const COR_DO_STATUS = { lido: 'var(--success)', entregue: 'var(--info)', falhou: 'var(--destructive)', sem_optin: 'var(--neutral-dot)' };
export function envioDoRegistro(r) {
  if (!r.envio) return null;
  const e = r.envio;
  const resto = e.observacao || (e.lista ? LISTAS[e.lista] : null);
  return { status: STATUS_DE_ENVIO[e.status] ?? e.status, cor: COR_DO_STATUS[e.status] || 'var(--neutral-dot)', baixo: [CANAL[e.canal] ?? e.canal, resto].filter(Boolean).join(' · ') };
}
export const rotaDoRegistro = (r) => (r.rota ? r.rota : 'fora de escala');
export const rotaComNome = (cod) => (cod ? `${cod} · ${ROTAS[cod]?.nome ?? ''}` : 'fora de escala');

// o detalhe: o lote que vale pro ativo, a regra em texto, o tempo e o alerta
// os dias da semana são a peça comum (src/dados/dias.js), com o domingo primeiro (01/12)
const diasEmTexto = (dias) => textoDosDias(dias);
export function loteDoRegistro(r) {
  const area = AREAS[r.area];
  return area?.lotes?.find((l) => l.ativos?.includes(r.ativo)) || area?.lotes?.[0] || null;
}
export function regraDoLote(r) {
  const l = loteDoRegistro(r);
  if (!l) return null;
  const janela = l.dia_inteiro ? '24h' : l.das && l.ate ? `${diasEmTexto(l.dias) ? `${diasEmTexto(l.dias)}, ` : ''}${l.das}–${l.ate}` : diasEmTexto(l.dias);
  const tol = l.tolerancia_s != null ? `tolerância ${duracao(l.tolerancia_s)}` : null;
  return [l.nome, janela, tol].filter(Boolean).join(' · ') || null;
}
export function tempoDoDetalhe(r) {
  const op = ehOperacao(AREAS[r.area]);
  if (r.em_curso || !r.saida) return `${hora(r.entrada)} até agora · ${duracao(r.duracao_s)}${op ? ' fora' : ''}`;
  return `${hora(r.entrada)} a ${hora(r.saida)} · ${duracao(r.duracao_s)}${op ? ' fora' : ''}`;
}
export const alertaDoRegistro = (r) => (r.alerta ? ALERTAS[r.alerta] || null : null);
export function textoDoAlerta(r) {
  const a = alertaDoRegistro(r);
  if (!a) return r.alerta ? MEIA : 'não alerta';
  return `${TIPOS[a.tipo]?.nome ?? a.tipo} · ${(TRATATIVAS[a.tratativa] ?? a.tratativa).toLowerCase()}`;
}
// o que o mock tem só pro registro em curso (T10-01): o texto de cima, a linha do tempo e o episódio no mapa
export const detalheDoMock = (r) => (R.detalhe_em_curso?.registro === r.id ? R.detalhe_em_curso : null);

// o Replay do registro (R5): de 5 min antes da entrada a 5 min depois da saída, parado na entrada; em curso, até agora
export function recorteDoReplay(r) {
  const dia = diaDoRegistro(r);
  const ini = hhmm(Math.max(0, minutos(hora(r.entrada)) - 5));
  const fim = r.saida ? hhmm(Math.min(24 * 60 - 1, minutos(hora(r.saida)) + 5)) : (dia === HOJE ? AGORA : hora(r.entrada));
  return { ativo: r.ativo, rota: r.rota, inicio: `${dia}T${ini}`, fim: `${dia}T${fim}`, instante: r.entrada };
}

// as opções dos filtros
export const opcoesDeArea = () => MOCK.areas.areas.map((a) => ({ valor: a.codigo, rotulo: `${a.codigo} · ${a.nome}` }));
export const opcoesDeUso = () => [{ valor: 'operacao', rotulo: 'Área de operação' }, { valor: 'proibida', rotulo: 'Área proibida' }];
export const opcoesDeSituacao = () => R.situacoes.map((s) => ({ valor: s.id, rotulo: s.nome }));
export function opcoesDeAtivo() {
  const motoristas = {};
  for (const r of R.registros) if (r.motorista) (motoristas[r.ativo] ||= new Set()).add(r.motorista);
  return MOCK.base.ativos.map((x) => ({
    valor: x.codigo,
    rotulo: `${x.codigo} | ${x.placa} | ${x.modelo} - ${x.ano}`,
    busca: [...(motoristas[x.codigo] || [])].map((m) => `${m} ${MOCK.base.pessoas.find((p) => p.matricula === m)?.nome ?? ''}`).join(' '),
  }));
}
