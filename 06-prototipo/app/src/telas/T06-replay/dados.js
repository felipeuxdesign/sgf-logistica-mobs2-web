// O dado do Replay (04-dados/mock/replay.json): os rastros de cada ativo por dia, com o traçado na base, as horas nos
// marcos (e, no dia que tem viagem, as horas da viagem: divergências, aviso 4), os posicionamentos e as paradas do ativo.
// Entre os marcos o tempo anda pela distância no traçado (replay.json, _notas). Nada aqui calcula número que a tela
// mostra: km, hora, velocidade e endereço saem do mock como estão (P-08); a geometria só põe o veículo no lugar.
import { MOCK, ATIVOS, ROTAS, VIAGENS } from '../../dados/mock.js';
import { P } from '../../mapa/geometria.js';

export const R = MOCK.replay;
export const LIMITES = R.limites; // 7 dias, 20 rotas, 20 ativos
export const FAIXAS = R.tempo_parado.faixas;

// ---------- o tempo: 'AAAA-MM-DDTHH:MM(:SS)' em minutos (conta pura, sem o relógio do computador) ----------
export function emMin(iso) {
  const [d, t = '00:00'] = iso.split('T');
  const [a, m, dd] = d.split('-').map(Number);
  const [hh, mm, ss = 0] = t.split(':').map(Number);
  return (Date.UTC(a, m - 1, dd) / 86400000) * 1440 + hh * 60 + mm + ss / 60;
}
export function deMin(min) {
  const dia = Math.floor(min / 1440);
  const x = new Date(dia * 86400000);
  const resto = min - dia * 1440;
  const s = Math.round(resto * 60);
  const hh = Math.floor(s / 3600); const mm = Math.floor((s % 3600) / 60); const ss = s % 60;
  const p = (v) => String(v).padStart(2, '0');
  return `${x.getUTCFullYear()}-${p(x.getUTCMonth() + 1)}-${p(x.getUTCDate())}T${p(hh)}:${p(mm)}:${p(ss)}`;
}
export const diaDe = (iso) => iso.slice(0, 10);
export const horaDe = (iso) => iso.slice(11, 16);

// ---------- a linha ----------
function acumulado(pts) {
  const c = [0];
  for (let i = 1; i < pts.length; i += 1) c.push(c[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return c;
}
const rumo = (a, b) => (Math.atan2(b[0] - a[0], -(b[1] - a[1])) * 180) / Math.PI;
// o ponto a uma distância d do começo, com o rumo do trecho em que ele está
export function pontoNaDist(pts, cum, d) {
  if (!pts.length) return null;
  if (pts.length === 1) return { x: pts[0][0], y: pts[0][1], rumo: null, i: 0 };
  const dd = Math.max(0, Math.min(d, cum[cum.length - 1]));
  let i = 1;
  while (i < pts.length - 1 && cum[i] < dd) i += 1;
  const seg = cum[i] - cum[i - 1];
  const u = seg ? (dd - cum[i - 1]) / seg : 0;
  return { x: pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, y: pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u, rumo: rumo(pts[i - 1], pts[i]), i };
}
// o pedaço da linha entre as distâncias a e b
export function pedaco(pts, cum, a, b) {
  if (!pts.length || b < a) return [];
  const ini = pontoNaDist(pts, cum, a); const fim = pontoNaDist(pts, cum, b);
  const out = [[ini.x, ini.y]];
  for (let i = 0; i < pts.length; i += 1) if (cum[i] > a && cum[i] < b) out.push(pts[i]);
  out.push([fim.x, fim.y]);
  return out;
}
// a distância, no traçado, do ponto da linha mais perto de p (o posicionamento cai em cima do traçado)
function projeta(pts, cum, p) {
  let melhor = { dist: Infinity, d: 0, rumo: null };
  for (let i = 1; i < pts.length; i += 1) {
    const a = pts[i - 1]; const b = pts[i];
    const dx = b[0] - a[0]; const dy = b[1] - a[1]; const L2 = dx * dx + dy * dy;
    const u = L2 ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2)) : 0;
    const x = a[0] + u * dx; const y = a[1] + u * dy;
    const dist = Math.hypot(p[0] - x, p[1] - y);
    if (dist < melhor.dist - 1e-6) melhor = { dist, d: cum[i - 1] + u * Math.sqrt(L2), rumo: rumo(a, b) };
  }
  return melhor;
}

// ---------- os rastros ----------
// as horas de cada rastro: os marcos com hora; o marco do fim sem hora fica no fim dos outros rastros do mesmo dia
// (divergências, aviso 5: os três rastros de 16/09 acabam no instante do player); e, com viagem no dia, a saída da UO e
// a hora realizada das paradas que o traçado marca (divergências, aviso 4)
function montaRastro(r) {
  const pts = r.tracado.map(([a, b]) => P(a, b));
  const cum = acumulado(pts);
  const marcos = [];
  for (const m of r.marcos) if (m.data_hora) marcos.push({ d: cum[m.indice] ?? 0, t: emMin(m.data_hora) });
  const semHora = r.marcos.filter((m) => !m.data_hora);
  if (semHora.length) {
    const fimDoDia = Math.max(...R.rastros.filter((o) => o.dia === r.dia && o.id !== r.id)
      .flatMap((o) => o.marcos.filter((m) => m.data_hora).map((m) => emMin(m.data_hora))));
    for (const m of semHora) if (Number.isFinite(fimDoDia) && m.indice === pts.length - 1) marcos.push({ d: cum[m.indice], t: fimDoDia });
  }
  const viagem = r.escala ? VIAGENS[r.escala] : null;
  if (viagem) {
    if (viagem.realizado?.saida_uo) marcos.push({ d: 0, t: emMin(`${r.dia}T${viagem.realizado.saida_uo}`) });
    for (const pt of r.paradas_no_tracado || []) {
      const h = viagem.paradas?.[pt.n - 1]?.realizado;
      if (h) marcos.push({ d: cum[pt.indice], t: emMin(`${r.dia}T${h}`) });
    }
  }
  marcos.sort((a, b) => a.t - b.t || a.d - b.d);
  const posicionamentos = (r.posicionamentos || []).map((p) => {
    const ponto = P(p.ponto[0], p.ponto[1]);
    const pr = projeta(pts, cum, ponto);
    return { ...p, x: ponto[0], y: ponto[1], d: pr.d, rumoDoTracado: pr.rumo };
  });
  const rr = { ...r, pts, cum, marcos, posicionamentos };
  for (const p of posicionamentos) p.t = p.data_hora ? emMin(p.data_hora) : tempoNaDist(rr, p.d);
  // o rastro que o mock traz sem posicionamento: cada ponto do traçado vira um, com a hora tirada dos marcos do próprio
  // rastro (decisão de 29/11: a camada ligada não pode ficar vazia com o trajeto na tela); o que o mock não diz
  // (velocidade, ignição, endereço) fica com a meia-risca
  if (!posicionamentos.length && pts.length > 1 && marcos.length > 1) {
    let ultimo = -Infinity;
    r.tracado.forEach(([la, lo], i) => {
      const t = tempoNaDist(rr, cum[i]);
      if (t == null || t - ultimo < 1e-6) return;
      ultimo = t;
      posicionamentos.push({ n: posicionamentos.length + 1, data_hora: deMin(t), ponto: [la, lo], velocidade: null, direcao: null, ignicao: null,
        em_movimento: null, endereco: null, km_no_intervalo: null, rota: r.rota ?? null, entre_paradas: null, na_parada: null,
        x: pts[i][0], y: pts[i][1], d: cum[i], rumoDoTracado: i < pts.length - 1 ? rumo(pts[i], pts[i + 1]) : rumo(pts[i - 1], pts[i]), t, derivado: true });
    });
  }
  rr.t0 = marcos.length ? marcos[0].t : null;
  rr.t1 = marcos.length ? marcos[marcos.length - 1].t : null;
  return rr;
}
export function tempoNaDist(r, d) {
  const m = r.marcos;
  if (!m.length) return null;
  if (d <= m[0].d) return m[0].t;
  for (let i = 1; i < m.length; i += 1) {
    if (d <= m[i].d) { const a = m[i - 1]; const b = m[i]; return b.d === a.d ? a.t : a.t + ((b.t - a.t) * (d - a.d)) / (b.d - a.d); }
  }
  return m[m.length - 1].t;
}
export function distNoTempo(r, t) {
  const m = r.marcos;
  if (!m.length) return 0;
  if (t <= m[0].t) return m[0].d;
  for (let i = 1; i < m.length; i += 1) {
    if (t <= m[i].t) { const a = m[i - 1]; const b = m[i]; return b.t === a.t ? b.d : a.d + ((b.d - a.d) * (t - a.t)) / (b.t - a.t); }
  }
  return m[m.length - 1].d;
}
export const RASTROS = Object.fromEntries(R.rastros.map((r) => [r.id, montaRastro(r)]));

// ---------- as rotas que o Replay desenha (só a R-014 tem previsto e paradas no mock) ----------
export const ROTAS_DESENHO = Object.fromEntries(R.rotas.map((r) => [r.rota, {
  ...r,
  previstoPts: r.previsto.map(([a, b]) => P(a, b)),
  paradasPts: r.paradas.map((p) => ({ n: p.n, ponto: p.ponto, x: P(p.ponto[0], p.ponto[1])[0], y: P(p.ponto[0], p.ponto[1])[1] })),
}]));
// as rotas da UC que a lista mostra (inclusive a inativa), na ordem do cadastro
// a lista do Adicionar rota: as 4 do mock e as 18 de exemplo do Replay (replay.json, rotas_de_exemplo; pedido do Felipe,
// 01/12), 22, pra lista rolar e chegar ao limite de 20 marcando à mão. As de exemplo só têm o código e o nome: entram na
// etiqueta, sem desenho no mapa, e só existem aqui
const ROTAS_DE_EXEMPLO = R.rotas_de_exemplo || [];
const NOME_DE_EXEMPLO = Object.fromEntries(ROTAS_DE_EXEMPLO.map((r) => [r.codigo, r.nome]));
export const ROTAS_DA_UC = [...MOCK.rotas.rotas.map((r) => r.codigo), ...ROTAS_DE_EXEMPLO.map((r) => r.codigo)];
export const textoDaRota = (cod) => `${cod} · ${ROTAS[cod]?.nome ?? NOME_DE_EXEMPLO[cod] ?? ''}`;
export const localDaRota = (cod, n) => ROTAS[cod]?.locais?.find((l) => l.seq === n) || null;

// ---------- os ativos ----------
// a ordem da lista de Ativo (T06-07) e quem dirige cada um no mock (a busca aceita motorista e matrícula)
export const ORDEM_ATIVOS = [...R.lista_de_ativos.ordem, ...MOCK.base.ativos.map((a) => a.codigo).filter((c) => !R.lista_de_ativos.ordem.includes(c))];
const MOTORISTAS_DO_ATIVO = (() => {
  const m = {};
  const poe = (a, p) => { if (!a || !p) return; (m[a] = m[a] || new Set()).add(p); };
  for (const v of MOCK.viagens.viagens) poe(v.veiculo, v.motorista);
  for (const dia of Object.values(MOCK.programacao.dias)) for (const e of dia.escalas || []) poe(e.veiculo, e.motorista);
  for (const r of R.rastros) poe(r.ativo, r.motorista);
  return Object.fromEntries(Object.entries(m).map(([k, v]) => [k, [...v]]));
})();
export const motoristasDoAtivo = (cod) => MOTORISTAS_DO_ATIVO[cod] || [];
export const ativoDoMock = (cod) => ATIVOS[cod];

// os rastros do ativo nos dias do período
export function rastrosDoItem(ativo, ini, fim) {
  const d0 = diaDe(ini); const d1 = diaDe(fim);
  return R.rastros.filter((r) => r.ativo === ativo && r.dia >= d0 && r.dia <= d1).map((r) => r.id);
}

// o km da lista: o do mock pro rastro e o período (km_no_periodo); período que o mock não tem fica com a meia-risca
export function kmDoItem(item) {
  if (diaDe(item.ini) !== diaDe(item.fim)) return null;
  const id = `${diaDe(item.ini)}/${item.ativo}`;
  const v = R.km_no_periodo[`${id} · ${horaDe(item.ini)} a ${horaDe(item.fim)}`];
  return v == null ? null : v;
}

// o que o item tem pra mostrar: os pedaços de rastro dentro do período, os posicionamentos e as paradas do ativo
export function trilhaDoItem(item) {
  const a = emMin(item.ini); const b = emMin(item.fim);
  const partes = [];
  for (const id of item.rastros) {
    const r = RASTROS[id];
    if (!r || r.pts.length < 2 || r.t0 == null) continue;
    if (r.t1 < a || r.t0 > b) continue;
    const t0 = Math.max(a, r.t0); const t1 = Math.min(b, r.t1);
    const d0 = distNoTempo(r, t0); const d1 = distNoTempo(r, t1);
    if (d1 - d0 <= 0 && t1 <= t0) continue;
    partes.push({ r, t0, t1, d0, d1 });
  }
  partes.sort((x, y) => x.t0 - y.t0);
  return partes;
}
// o ativo sem posição no período: entra com o aviso e o último sinal (do mock; sem ele, o fim do último rastro antes)
export function ultimoSinal(item) {
  const r = item.rastros.map((id) => R.rastros.find((x) => x.id === id)).find((x) => x?.ultimo_sinal);
  if (r) return horaDe(r.ultimo_sinal.data_hora);
  const a = emMin(item.ini);
  const antes = R.rastros.filter((x) => x.ativo === item.ativo).map((x) => RASTROS[x.id]).filter((x) => x.t1 != null && x.t1 < a).sort((x, y) => y.t1 - x.t1)[0];
  if (!antes) return null;
  // de outro dia, o dia vai junto (decisão de 29/11): a hora sozinha parecia do dia do período
  const iso = deMin(antes.t1);
  return diaDe(iso) === diaDe(item.ini) ? horaDe(iso) : `${horaDe(iso)} de ${iso.slice(8, 10)}/${iso.slice(5, 7)}`;
}

// a posição do veículo do item no instante t (minutos do começo do período do item)
export function posicaoNoInstante(partes, item, t) {
  if (!partes.length) return null;
  const T = Math.min(emMin(item.ini) + t, emMin(item.fim));
  let p = partes[0];
  for (const q of partes) if (q.t0 <= T) p = q;
  const tt = Math.max(p.t0, Math.min(T, p.t1));
  const d = distNoTempo(p.r, tt);
  const pt = pontoNaDist(p.r.pts, p.r.cum, d);
  // no fim do rastro, a direção é a do mock (direcao_no_fim); no meio, o rumo do trecho
  const noFim = tt >= p.r.t1 && p.r.direcao_no_fim != null;
  return { parte: p, d, T: tt, x: pt.x, y: pt.y, rumo: noFim ? p.r.direcao_no_fim : pt.rumo };
}

// os posicionamentos do item: os do mock, dentro do período (depois do começo do trajeto, até o fim)
export function posicionamentosDoItem(partes, item) {
  const a = emMin(item.ini); const b = emMin(item.fim);
  return partes.flatMap((p) => p.r.posicionamentos.filter((q) => q.t > a + 1e-6 && q.t <= b + 1e-6).map((q) => ({ ...q, rastro: p.r.id, total: p.r.posicionamentos.length })));
}

// as paradas do ativo no período: o ponto do mock, ou o da parada da rota em que ele parou
export function paradasDoItem(partes, item) {
  const a = emMin(item.ini); const b = emMin(item.fim);
  const out = [];
  R.paradas_do_ativo.forEach((pa, i) => {
    const p = partes.find((x) => x.r.id === pa.rastro);
    if (!p) return;
    let ponto = pa.ponto;
    if (!ponto && pa.na_parada_da_rota != null) ponto = ROTAS_DESENHO[p.r.rota]?.paradas.find((s) => s.n === pa.na_parada_da_rota)?.ponto;
    if (!ponto) return;
    const [x, y] = P(ponto[0], ponto[1]);
    const t = pa.inicio ? emMin(pa.inicio) : tempoNaDist(p.r, projeta(p.r.pts, p.r.cum, [x, y]).d);
    if (t < a || t > b) return;
    const pr = projeta(p.r.pts, p.r.cum, [x, y]);
    out.push({ ...pa, indice: i, ponto, x, y, t, rumoDoTracado: pr.rumo });
  });
  // as entregas da viagem do rastro que têm chegada e saída (viagens.json), quando o mock do Replay não traz aquela parada:
  // o ponto da parada, de quanto tempo ficou, na faixa do tempo parado (decisão de 29/11)
  for (const p of partes) {
    const viagem = VIAGENS[p.r.escala || `${p.r.dia}/${p.r.rota}`];
    if (!viagem) continue;
    for (const pv of viagem.paradas || []) {
      if (!pv.realizado || !pv.saida || !pv.ponto) continue;
      if (R.paradas_do_ativo.some((pa) => pa.rastro === p.r.id && pa.na_parada_da_rota === pv.numero)) continue;
      const t0 = emMin(`${p.r.dia}T${pv.realizado}`); const t1 = emMin(`${p.r.dia}T${pv.saida}`);
      const minutos = Math.round(t1 - t0);
      if (minutos < 1 || t0 < a || t0 > b || t0 < p.r.t0 || t0 > p.r.t1) continue;
      const f = FAIXAS.find((x) => minutos >= x.de_min && (x.ate_min == null || minutos < x.ate_min)) || FAIXAS[FAIXAS.length - 1];
      const [x, y] = P(pv.ponto[0], pv.ponto[1]);
      const pr = projeta(p.r.pts, p.r.cum, [x, y]);
      out.push({ rastro: p.r.id, na_parada_da_rota: pv.numero, inicio: `${p.r.dia}T${pv.realizado}`, fim: `${p.r.dia}T${pv.saida}`, minutos, faixa: f.token,
        ponto: pv.ponto, endereco: pv.endereco || pv.local || null, indice: 2000 + out.length, x, y, t: t0, rumoDoTracado: pr.rumo, derivado: true });
    }
  }
  // o tempo parado que o próprio rastro mostra: dois marcos no mesmo lugar, com 1 minuto ou mais entre eles (a espera
  // na UO antes da saída, decisão de 29/11), quando o mock não traz a parada daquele rastro
  for (const p of partes) {
    if (R.paradas_do_ativo.some((pa) => pa.rastro === p.r.id)) continue;
    const m = p.r.marcos;
    for (let k = 1; k < m.length; k += 1) {
      if (Math.abs(m[k].d - m[k - 1].d) > 1e-6) continue;
      const t0 = Math.max(m[k - 1].t, a); const t1 = Math.min(m[k].t, b);
      const minutos = Math.round(t1 - t0);
      if (minutos < 1) continue;
      const f = FAIXAS.find((x) => minutos >= x.de_min && (x.ate_min == null || minutos < x.ate_min)) || FAIXAS[FAIXAS.length - 1];
      const pt = pontoNaDist(p.r.pts, p.r.cum, m[k].d);
      const iv = p.r.cum.findIndex((c) => Math.abs(c - m[k].d) < 1e-6);
      out.push({ rastro: p.r.id, inicio: deMin(t0), fim: deMin(t1), minutos, faixa: f.token, ponto: iv >= 0 ? p.r.tracado[iv] : null, endereco: null,
        indice: 1000 + out.length, x: pt.x, y: pt.y, t: t0, rumoDoTracado: pt.rumo, derivado: true });
    }
  }
  return out;
}

// o posicionamento "em que o veículo está" (o último do mock até o instante), pro popup do veículo
export function posicionamentoNoInstante(posicionamentos, T) {
  let q = null;
  for (const p of posicionamentos) if (p.t <= T + 1e-6) q = p;
  return q;
}

// a faixa do tempo parado
export const faixaDe = (token) => FAIXAS.find((f) => f.token === token);

// ---------- os casos do mock ----------
// um item como o mock guarda (replay.json, itens) vira o item da tela
export function itemDoMock(it) {
  const ini = it.periodo.inicio; const fim = it.periodo.fim;
  return { id: `${it.ativo}|${ini}|${fim}`, ativo: it.ativo, serie: it.serie, ini, fim, oculto: !!it.oculto, rastros: rastrosDoItem(it.ativo, ini, fim) };
}
// a próxima cor de série: a primeira que nenhum item usa; com as cinco em uso, repete pela ordem de entrada (C-225)
export const SERIES = ['series-1', 'series-2', 'series-3', 'series-4', 'series-5'];
export function proximaSerie(itens) {
  const livre = SERIES.find((s) => !itens.some((i) => i.serie === s));
  return livre || SERIES[itens.length % SERIES.length];
}
export const mesmoPeriodo = (a, b) => a.ini === b.ini && a.fim === b.fim;
