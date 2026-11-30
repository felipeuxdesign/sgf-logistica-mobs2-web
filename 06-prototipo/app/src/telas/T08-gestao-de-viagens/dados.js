// T08 · o dado da Gestão de viagens: as viagens do mock (04-dados/mock/viagens.json), os rótulos e os textos que a tela
// monta do dado, como as notas do mock mandam (04-dados/mock/_notas/viagens.md, decisões 15 a 18). Nada aqui inventa
// número: o que o mock não tem fica null e vira a meia-risca na tela (04-dados/divergencias.md, regra 7). O mapa só
// desenha: nenhum km, hora ou atraso sai da geometria (P-08).
import { MOCK, UOS, ROTAS, USUARIOS, copia, tracadoPrevisto, casoDeVolume } from '../../dados/mock.js';
import { numero, km as fKm, dinheiro, data as fData, dataCurta, hora as fHora, ativo, MEIA, SETA } from '../../dados/formatos.js';
import { HOJE, AGORA, minutos } from '../../simulacao/relogio.js';
import { P, PP, comprimento } from '../../mapa/geometria.js';

const V = MOCK.viagens;
export const MENU_DE_ACOES = V.menu_de_acoes;
export const QUEM = MOCK.base.usuario_logado; // quem salva as ações de exceção (aviso 9 do divergencias.md)
export const ORDEM_DAS_UOS = MOCK.base.uos.map((u) => u.id);
export const MOTIVOS = Object.fromEntries(MOCK.parametros.motivos.itens.map((m) => [m.id, m]));
// o Motivo do Justificar: o grupo Não-entrega de Parâmetros → Motivos (filtros.md, campos de modal)
export const MOTIVOS_DE_NAO_ENTREGA = MOCK.parametros.motivos.itens.filter((m) => m.grupo === 'nao_entrega' && m.status === 'ativo');
// a saída da UO é pontual até a tolerância da saída pontual (indicadores.json); passou dela, o horário vem em warning
const TOLERANCIA_DA_SAIDA_MIN = (MOCK.indicadores.indicadores?.saida_pontual_da_uo?.tolerancia_s ?? 600) / 60;

// o rascunho de cada ação de exceção que um quadro desenha (acoes_de_excecao): o que o modal mostra digitado
export const casoDaAcao = (acao, viagemId, parada) => V.acoes_de_excecao.find((a) => a.acao === acao && a.viagem === viagemId && (parada == null || a.alvo?.parada === parada)) || null;

// ---------- os status (01-produto/dominio.md, máquina Viagem e escala; folha 09) ----------
export const STATUS = {
  nao_iniciada: { rotulo: 'Não iniciada', um: 'não iniciada', varios: 'não iniciadas', cor: 'var(--neutral-dot)' },
  em_andamento: { rotulo: 'Em andamento', um: 'em andamento', varios: 'em andamento', cor: 'var(--info)' },
  concluida: { rotulo: 'Concluída', um: 'concluída', varios: 'concluídas', cor: 'var(--success)' },
  nao_finalizada: { rotulo: 'Não finalizada', um: 'não finalizada', varios: 'não finalizadas', cor: 'var(--warning)' },
  estourou_horario: { rotulo: 'Estourou horário', um: 'estourou', varios: 'estouraram', cor: 'var(--destructive)' },
  cancelada: { rotulo: 'Cancelada', um: 'cancelada', varios: 'canceladas', cor: 'var(--neutral-dot)', anel: true },
};
// a ordem do resumo do dia (viagens.json, resumo_do_dia: a cancelada entra no lugar da não iniciada) e a do filtro Status
export const ORDEM_DO_RESUMO = ['em_andamento', 'concluida', 'nao_iniciada', 'cancelada', 'nao_finalizada', 'estourou_horario'];
export const ORDEM_DO_FILTRO = ['nao_iniciada', 'em_andamento', 'concluida', 'nao_finalizada', 'estourou_horario', 'cancelada'];
// a bolinha do status; a Cancelada é o anel cinza (C-45)
export const sinal = (status) => (STATUS[status]?.anel
  ? { background: 'transparent', boxShadow: 'inset 0 0 0 1.5px var(--neutral-dot)' }
  : { background: STATUS[status]?.cor || 'var(--neutral-dot)' });

// ---------- o mundo da tela: nasce do mock e morre ao sair (P-05) ----------
// no T08-13, o dia com 22 viagens (caso de volume dia-com-22-viagens, sem quadro), 17/09 ganha as 18 viagens de exemplo do caso
export function mundoInicial({ cancelada, volume } = {}) {
  let viagens = copia(volume ? [...V.viagens, ...casoDeVolume('dia-com-22-viagens').viagens_a_mais] : V.viagens);
  if (cancelada) viagens = viagens.map((v) => (v.id === cancelada ? cancela(v, casoDaAcao('cancelar_viagem', v.id)?.rascunho?.justificativa ?? null) : v));
  return { viagens };
}
const agoraIso = () => `${HOJE}T${AGORA}`;

// cancelar: as entregas que faltam fecham como não entregue, com o motivo Rota cancelada pela torre (R9, ao_confirmar)
export function cancela(v, justificativa) {
  const n = copia(v);
  const e = n.entregas;
  const falta = aFazer(n) ?? 0;
  n.status = 'cancelada';
  if (e && e.previstas != null) n.entregas = { ...e, nao_entregues: (e.nao_entregues || 0) + falta, em_atraso: 0 };
  for (const p of n.paradas || []) {
    if (p.status === 'entregue' || p.status === 'nao_entregue') continue;
    p.status = 'nao_entregue';
    p.estimativa = null;
    p.entregas = (p.entregas || []).map((x) => (x.desfecho ? x : { ...x, desfecho: 'nao_entregue', motivo: 'rota-cancelada-pela-torre', registro: AGORA, por: QUEM, justificativa: null }));
  }
  n.cancelamento = { em: agoraIso(), por: QUEM, motivo: 'rota-cancelada-pela-torre', justificativa };
  n.eventos = [...(n.eventos || []), { hora: AGORA, tipo: 'cancelamento', por: QUEM, motivo: 'rota-cancelada-pela-torre' }];
  return n;
}
// corrigir o km: o da telemetria fica em realizado.km; a correção entra em realizado.correcao_km (decisão 13)
export function corrige(v, kmNovo, justificativa) {
  const n = copia(v);
  n.realizado = { ...n.realizado, correcao_km: { km: kmNovo, justificativa, por: QUEM, em: agoraIso() } };
  n.eventos = [...(n.eventos || []), { hora: AGORA, tipo: 'correcao_km', de: v.realizado?.km ?? null, para: kmNovo, por: QUEM, justificativa }];
  return n;
}
// justificar a não-entrega: o motivo do motorista continua; o da torre fica em justificativa (acoes_de_excecao)
export function justifica(v, numero, motivo, texto) {
  const n = copia(v);
  const p = (n.paradas || []).find((x) => x.numero === numero);
  if (p) p.entregas = (p.entregas || []).map((x) => (x.desfecho === 'nao_entregue' ? { ...x, justificativa: { motivo, texto, por: QUEM, em: agoraIso() } } : x));
  n.eventos = [...(n.eventos || []), { hora: AGORA, tipo: 'justificativa', parada: numero, motivo, por: QUEM }];
  return n;
}

// ---------- o recorte ----------
export const viagensDoDia = (mundo, dia) => (dia ? mundo.viagens.filter((v) => v.dia === dia) : []);
// as opções do filtro Rota: as rotas do cadastro com viagem no dia e, no dia com 22 viagens, as de exemplo do Replay
export const rotasDoDia = (doDia) => [...MOCK.rotas.rotas, ...(MOCK.replay.rotas_de_exemplo || [])].filter((r) => doDia.some((v) => v.rota === r.codigo));
export function ordena(lista, dir, agrupa) {
  const s = dir === 'desc' ? -1 : 1;
  return [...lista].sort((a, b) => (agrupa ? ORDEM_DAS_UOS.indexOf(a.uo) - ORDEM_DAS_UOS.indexOf(b.uo) : 0)
    || s * a.rota.localeCompare(b.rota, 'pt-BR', { numeric: true }));
}
export function resumo(lista) {
  const c = {};
  for (const v of lista) c[v.status] = (c[v.status] || 0) + 1;
  return ORDEM_DO_RESUMO.filter((s) => c[s]).map((s) => ({ status: s, n: c[s] }));
}
export const textoDoResumo = (r) => r.map(({ status, n }) => `${n} ${n === 1 ? STATUS[status].um : STATUS[status].varios}`).join(' · ');
export const nomeDaUo = (id) => UOS[id]?.nome ?? id;
export const nomeDaRota = (cod) => ROTAS[cod]?.nome ?? null;
export const rotuloDoGrupo = (uo, n) => `${nomeDaUo(uo)} · ${n} ${n === 1 ? 'viagem' : 'viagens'}`;

// ---------- os números da viagem ----------
export const kmDaViagem = (v) => v.realizado?.correcao_km?.km ?? v.realizado?.km ?? null;
export const corrigido = (v) => !!v.realizado?.correcao_km;
export function aFazer(v) {
  const e = v.entregas;
  if (!e || e.previstas == null || e.feitas == null) return null;
  return Math.max(0, e.previstas - e.feitas - (e.nao_entregues || 0));
}
export const textoDasEntregas = (v) => (v.entregas?.feitas != null && v.entregas?.previstas != null ? `${v.entregas.feitas} de ${v.entregas.previstas}` : MEIA);
// a dica da etiqueta corrigido (folha 15): a telemetria, quem corrigiu e quando
export function dicaDoCorrigido(v) {
  const c = v.realizado?.correcao_km;
  if (!c) return '';
  return `Telemetria: ${fKm(v.realizado.km)}. Corrigido por ${USUARIOS[c.por]?.nome ?? c.por} em ${dataCurta(c.em)}, às ${fHora(c.em)}.`;
}
const lista = (ns) => (ns.length <= 1 ? `na ${ns[0]}` : `nas ${ns.slice(0, -1).join(', ')} e ${ns[ns.length - 1]}`);
const naoEntreguesDe = (v) => (v.paradas || []).filter((p) => p.status === 'nao_entregue').map((p) => p.numero);

// o previsto × realizado, os seis números (notas do mock, decisão 17); `alerta` pinta o valor em warning
export function previstoRealizado(v) {
  const pr = v.previsto || {}; const re = v.realizado || {};
  const saidaAtrasada = re.saida_uo && pr.saida_uo && minutos(re.saida_uo) - minutos(pr.saida_uo) > TOLERANCIA_DA_SAIDA_MIN;
  const k = kmDaViagem(v);
  const af = aFazer(v);
  const ne = v.entregas?.nao_entregues || 0;
  let abaixoEntregas = null;
  if (af > 0) abaixoEntregas = `${af} a fazer`;
  else if (ne > 0) { const ns = naoEntreguesDe(v); abaixoEntregas = `${ne} ${ne === 1 ? 'não entregue' : 'não entregues'}${ns.length ? `, ${lista(ns)}` : ''}`; } else if (af === 0) abaixoEntregas = 'todas entregues';
  let quarto;
  if (v.status === 'concluida') {
    const dentro = re.chegada_uo && pr.chegada_uo ? minutos(re.chegada_uo) <= minutos(pr.chegada_uo) : null;
    quarto = { rotulo: 'Chegada na UO', valor: re.chegada_uo || MEIA, abaixo: dentro == null ? null : dentro ? 'dentro da janela' : 'depois da janela', alerta: dentro === false };
  } else {
    const pt = v.status === 'em_andamento' ? v.pontualidade : null;
    let valor = MEIA; let alerta = false;
    if (pt?.atraso_min != null) {
      if (pt.atraso_min > 0) { valor = `${pt.atraso_min} min atrasado`; alerta = true; } else if (pt.atraso_min < 0) valor = `${-pt.atraso_min} min adiantado`; else valor = 'no horário';
    }
    quarto = { rotulo: 'Pontualidade', valor, abaixo: pt ? 'na próxima parada' : null, alerta };
  }
  const trechos = re.ocioso_trechos || [];
  return [
    { id: 'saida', rotulo: 'Saída da UO', valor: re.saida_uo || MEIA, abaixo: pr.saida_uo ? `prevista ${pr.saida_uo}` : null, alerta: !!saidaAtrasada },
    { id: 'km', rotulo: 'Km', valor: fKm(k), abaixo: pr.km != null ? `previsto ${fKm(pr.km)}` : null, alerta: k != null && pr.km != null && k > pr.km, corrigido: corrigido(v) },
    { id: 'entregas', rotulo: 'Entregas', valor: textoDasEntregas(v), abaixo: abaixoEntregas, alerta: false },
    { id: 'quarto', ...quarto },
    { id: 'custo', rotulo: 'Custo', valor: dinheiro(re.custo), abaixo: pr.custo != null ? `previsto ${dinheiro(pr.custo)}` : null, alerta: re.custo != null && pr.custo != null && re.custo > pr.custo },
    { id: 'ocioso', rotulo: 'Km ocioso', valor: fKm(re.km_ocioso), abaixo: trechos.includes('volta') ? 'ida à 1ª entrega e volta' : trechos.includes('ida') ? 'da UO à 1ª entrega' : null, alerta: false },
  ];
}

// ---------- as paradas (folha 11: entregue, não entregue, próxima, fora da janela, pendente) ----------
export const PARADA = {
  entregue: { rotulo: 'Entregue' },
  nao_entregue: { rotulo: 'Não entregue' },
  proxima: { rotulo: 'Próxima' },
  fora_da_janela: { rotulo: 'Fora da janela' },
  pendente: { rotulo: 'Pendente' },
};
export const fechada = (p) => p.status === 'entregue' || p.status === 'nao_entregue';
export const rotuloDaParada = (p) => (p.local ? `${p.numero} · ${p.local}` : String(p.numero));
// as fechadas antes das últimas cinco dobram numa linha (C-11, R2); a linha diz quais e a não-entrega delas
export function dobraDasParadas(v) {
  const ps = v.paradas || [];
  const ultimas = Math.max(0, ps.length - 5);
  let n = 0;
  while (n < ultimas && fechada(ps[n])) n += 1;
  if (n === 0) return { dobradas: [], abertas: ps, texto: null };
  const dobradas = ps.slice(0, n);
  const a = dobradas[0].numero; const b = dobradas[n - 1].numero;
  const ne = dobradas.filter((p) => p.status === 'nao_entregue').map((p) => p.numero);
  const quais = a === b ? `Parada ${a}` : `Paradas ${a} a ${b}`;
  const como = ne.length === 0 ? 'todas entregues' : `${ne.length} ${ne.length === 1 ? 'não entregue' : 'não entregues'}, ${lista(ne)}`;
  return { dobradas, abertas: ps.slice(n), texto: `${quais} · ${como}` };
}
// a linha de baixo das paradas: a estimativa da próxima e as que passam da janela (T08-00)
export function notaDasParadas(v) {
  const ps = v.paradas || [];
  const prox = ps.find((p) => p.status === 'proxima' && p.estimativa);
  if (!prox) return null;
  const fora = ps.filter((p) => p.status === 'fora_da_janela').map((p) => p.numero);
  if (!fora.length) return `${prox.estimativa} é estimativa.`;
  return `${prox.estimativa} é estimativa; com esse atraso, ${fora.length === 1 ? `a ${fora[0]} passa` : `as ${fora.slice(0, -1).join(', ')} e ${fora[fora.length - 1]} passam`} da janela.`;
}
// a entrega não entregue da parada (a primeira) e o motivo dela
export const naoEntregaDa = (p) => (p?.entregas || []).find((x) => x.desfecho === 'nao_entregue') || null;
export const nomeDoMotivo = (id) => MOTIVOS[id]?.nome ?? null;

// ---------- as fotos (notas do mock, decisão 18) ----------
export function tipoDaFoto(f, v) {
  if (f.tipo === 'canhoto') return 'Canhoto assinado';
  if (f.tipo === 'assinatura') return 'Assinatura do recebedor';
  if (f.tipo === 'fachada') return 'Fachada do local';
  if (f.tipo === 'situacao') {
    const p = (v.paradas || []).find((x) => x.numero === f.parada);
    const e = (p?.entregas || []).find((x) => x.desfecho === 'nao_entregue' && (!f.pedido || x.pedido === f.pedido)) || naoEntregaDa(p);
    const m = nomeDoMotivo(e?.motivo);
    return m ? `Situação · ${m.toLowerCase()}` : 'Situação';
  }
  return f.tipo;
}
export const textoDaPosicao = (pt) => (pt ? `${pt[0].toFixed(4)}, ${pt[1].toFixed(4)}` : MEIA);
export const textoDoRegistro = (iso) => (iso ? `${fData(iso)} ${fHora(iso)}` : MEIA);
export const fotosDaParada = (v, n) => (v.fotos || []).map((f, i) => ({ f, i })).filter((x) => x.f.parada === n);

// ---------- o menu de ações (viagens.json, menu_de_acoes; R7, C-45; decisão de 28/11 pra Estourou e Cancelada) ----------
const MOTIVO_A_MAIS = {
  corrigir_km: { estourou_horario: 'ao concluir', cancelada: 'cancelada', nao_finalizada: 'ao concluir' },
  cancelar_viagem: { estourou_horario: 'estourou horário', cancelada: 'cancelada', nao_finalizada: 'não finalizada' },
};
const DICA_DO_MOTIVO = {
  corrigir_km: { 'ao concluir': 'Corrigir km espera a viagem concluir.', cancelada: 'A viagem foi cancelada.' },
  cancelar_viagem: { 'concluída': 'Cancelar viagem fica indisponível na viagem concluída.', 'estourou horário': 'Cancelar viagem só vale em viagem não iniciada ou em andamento.', 'não finalizada': 'Cancelar viagem só vale em viagem não iniciada ou em andamento.', cancelada: 'A viagem já foi cancelada.' },
};
export function acoesDaViagem(v) {
  const permissoes = USUARIOS[QUEM]?.permissoes || [];
  return MENU_DE_ACOES.map((a) => {
    const vale = a.vale_em.includes(v.status) && permissoes.includes(a.permissao);
    const motivo = vale ? null : (!permissoes.includes(a.permissao) ? `só com a permissão de ${a.permissao}` : a.motivo_quando_nao_vale?.[v.status] ?? MOTIVO_A_MAIS[a.acao]?.[v.status] ?? null);
    return { acao: a.acao, rotulo: a.acao === 'corrigir_km' ? 'Corrigir km' : 'Cancelar viagem', destrutiva: a.destrutiva, vale, motivo, dica: motivo ? (DICA_DO_MOTIVO[a.acao]?.[motivo] ?? null) : null };
  });
}

// ---------- o mapa da viagem (só desenho; P-08) ----------
export const pontoDaUo = (uo) => { const u = MOCK.base.uos.find((x) => x.id === uo); return u ? P(u.ponto[0], u.ponto[1]) : null; };
export function geometria(v) {
  const m = v.mapa || {};
  // o previsto é a rota inteira do cadastro (02/12), a mesma do Replay: com o player, o tracejado tem de passar por todas
  // as paradas em qualquer instante; o mock da viagem guardava só o que faltava às 11:20. Sem traçado no cadastro (a
  // R-022), fica o previsto da viagem
  const plano = m.previsto ? tracadoPrevisto(v.rota) : null;
  return {
    uo: pontoDaUo(v.uo),
    ocioso: m.ocioso ? PP(m.ocioso) : null,
    realizado: m.realizado ? PP(m.realizado) : null,
    previsto: plano ? PP(plano) : m.previsto ? PP(m.previsto) : null,
    paradas: (v.paradas || []).filter((p) => p.ponto).map((p) => ({ p, xy: P(p.ponto[0], p.ponto[1]) })),
  };
}
// o caminho do veículo no player: o ocioso (da UO à 1ª entrega) e o realizado, emendados; as horas que a viagem tem
// prendem o caminho (a saída, a chegada de cada parada com hora, o fim) e entre elas o veículo anda pela distância
export function caminhoDoPlayer(v, geo) {
  const ini = v.realizado?.saida_uo;
  if (!ini || (!geo.realizado && !geo.ocioso)) return null;
  const oc = geo.ocioso || [];
  const re = geo.realizado || [];
  const pts = oc.length && re.length && Math.hypot(oc[oc.length - 1][0] - re[0][0], oc[oc.length - 1][1] - re[0][1]) < 0.5 ? [...oc, ...re.slice(1)] : [...oc, ...re];
  if (pts.length < 2) return null;
  const acum = [0];
  for (let i = 1; i < pts.length; i += 1) acum.push(acum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = acum[acum.length - 1];
  const fimHora = v.status === 'em_andamento' ? AGORA : (v.cancelamento ? fHora(v.cancelamento.em) : (v.realizado?.encerrada || v.realizado?.chegada_uo || AGORA));
  const t0 = minutos(ini); const t1 = Math.max(t0 + 1, minutos(fimHora));
  const ancoras = [{ d: 0, t: t0 }];
  for (const { p, xy } of geo.paradas) {
    if (!p.realizado) continue;
    let melhor = -1; let dist = 2;
    for (let i = 0; i < pts.length; i += 1) { const dd = Math.hypot(pts[i][0] - xy[0], pts[i][1] - xy[1]); if (dd < dist) { dist = dd; melhor = i; } }
    const t = minutos(p.realizado);
    const ult = ancoras[ancoras.length - 1];
    if (melhor >= 0 && acum[melhor] > ult.d && t > ult.t && t < t1) ancoras.push({ d: acum[melhor], t });
  }
  ancoras.push({ d: total, t: t1 });
  return { pts, acum, total, ancoras, t0, t1, comprimentoDoOcioso: oc.length ? comprimento(oc) : 0, aoVivo: v.status === 'em_andamento' };
}
// onde o veículo está no instante t (minutos): a distância no caminho, o ponto e o rumo (0 pra cima, sentido horário)
export function posicaoNoPlayer(c, t) {
  const tt = Math.min(Math.max(t, c.t0), c.t1);
  let d = c.total;
  for (let i = 1; i < c.ancoras.length; i += 1) {
    const a = c.ancoras[i - 1]; const b = c.ancoras[i];
    if (tt <= b.t) { d = a.d + ((tt - a.t) / Math.max(1e-6, b.t - a.t)) * (b.d - a.d); break; }
  }
  let i = 1;
  while (i < c.pts.length - 1 && c.acum[i] < d) i += 1;
  const a = c.pts[i - 1]; const b = c.pts[i];
  const seg = c.acum[i] - c.acum[i - 1];
  const u = seg ? Math.min(1, Math.max(0, (d - c.acum[i - 1]) / seg)) : 1;
  let j = i;
  while (j > 1 && Math.hypot(c.pts[j][0] - c.pts[j - 1][0], c.pts[j][1] - c.pts[j - 1][1]) < 0.01) j -= 1;
  const rumo = (Math.atan2(c.pts[j][0] - c.pts[j - 1][0], -(c.pts[j][1] - c.pts[j - 1][1])) * 180) / Math.PI;
  return { d, xy: [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], rumo: (rumo + 360) % 360 };
}
// a câmera de cada viagem que tem quadro, por aparelho: o centro da vista do quadro (o viewBox), no zoom 1 (P-23)
const CAMERAS = {
  '2026-09-17/R-014': { desk: [768, 798], tab: [847, 788], mob: [769, 798] },
  '2026-09-17/R-022': { desk: [401, 637], tab: [401, 649], mob: [484, 714] },
};
export const cameraDoQuadro = (id, faixa) => { const c = CAMERAS[id]?.[faixa]; return c ? { cx: c[0], cy: c[1], z: 1 } : null; };
// a caixa de tudo que a viagem desenha, pra enquadrar quem não tem quadro (C-35: o traçado pode sair, o ponto não)
export function caixaDaViagem(geo) {
  const pts = [...(geo.paradas || []).map((x) => x.xy), ...(geo.realizado || []), ...(geo.ocioso || [])];
  if (geo.uo) pts.push([geo.uo[0] - 42, geo.uo[1] - 42], [geo.uo[0] + 42, geo.uo[1] + 42]);
  if (!pts.length) return null;
  const xs = pts.map((p) => p[0]); const ys = pts.map((p) => p[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

// ---------- textos de cabeçalho ----------
export const textoDoAtivoEMotorista = (v, pessoa) => `${ativo(v.veiculo)} · ${pessoa(v.motorista)}`;
export const subtituloDaViagem = (v) => `${v.rota} · ${dataCurta(v.dia)} · ${ativo(v.veiculo)}`;
export const textoDoKm = (n) => numero(n, 1);
export { SETA, MEIA };
