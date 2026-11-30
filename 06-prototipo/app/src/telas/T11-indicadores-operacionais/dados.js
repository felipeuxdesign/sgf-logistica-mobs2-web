// T11 · os dados das duas abas, lidos do mock como estão (04-dados/mock/indicadores.json, a chave eventos_de_conducao,
// e os casos da T11 em casos.json). A tela não recalcula o que o mock guarda (divergencias.md, aviso 10): num recorte que o
// mock não tem, as listas se recortam pelas linhas dele, e o número que pediria conta nova leva a meia-risca (regra 7;
// 09-interacao/decisoes.md, 28/11). Nada é inventado.
import { MOCK, PESSOAS, ATIVOS, ROTAS, UOS, UCS } from '../../dados/mock.js';
import { numero, pct, km as fKm, MEIA, dataCurta } from '../../dados/formatos.js';
import { opcoesDeUo } from '../../dados/opcoes.js';
import { HOJE, minutos, diasEntre } from '../../simulacao/relogio.js';

export const IND = MOCK.indicadores;
export const EV = IND.eventos_de_conducao;
export const NIVEIS = IND.niveis;
export const CLASSE_NIVEL = { critica: 'dst', atencao: 'wrn', adequada: 'suc' };
export const COR_NIVEL = { critica: 'var(--destructive)', atencao: 'var(--warning)', adequada: 'var(--success)' };
const NOME_NIVEL = Object.fromEntries(NIVEIS.map((n) => [n.id, n.nome]));
// as marcas da régua (60 e 85) e a legenda, dos níveis do mock
export const MARCAS = NIVEIS.filter((n) => n.de != null).map((n) => n.de);
export const LEGENDA = NIVEIS.map((n) => ({
  id: n.id,
  texto: n.de == null ? `${n.nome} · abaixo de ${n.abaixo_de}%` : n.abaixo_de == null ? `${n.nome} · ${n.de}% ou mais` : `${n.nome} · de ${n.de}% a ${n.abaixo_de}%`,
}));
const MOTIVOS = Object.fromEntries(MOCK.parametros.motivos.itens.map((m) => [m.id, m.nome]));
export const COMO = IND.como_e_calculado;
export const COMO_RODAPE = IND.como_e_calculado_rodape;
const COMO_TEXTO = Object.fromEntries(COMO.map((c) => [c.indicador, c.texto]));
// a hora do corte do T11-03 sai do caso (casos.json, dia-antes-da-primeira-entrega)
const CASO_ANTES = MOCK.casos.casos.find((c) => c.referencia === 'T11-03');
export const HORA_ANTES = (CASO_ANTES?.descricao.match(/\d{2}:\d{2}/) || [])[0];
export const NOME_UC = (id) => UCS[id]?.nome;

const conta = (n, um, varios) => `${numero(n)} ${n === 1 ? um : varios}`;
const hh = (h) => `${h.slice(0, 2)}h`;
// a variação diz contra o quê; a seta diz se subiu ou desceu e a cor diz se foi bom (R9)
function variacao(v, { casas = 0, sufixo = '', bomSubir, menosNaQueda = true }) {
  if (v == null) return null;
  const abs = numero(Math.abs(v), casas);
  const txt = v < 0 ? `↓ ${menosNaQueda ? '−' : ''}${abs}${sufixo}` : `↑ +${abs}${sufixo}`;
  const bom = v < 0 ? !bomSubir : bomSubir;
  return { txt, cls: bom ? 'up' : 'dn' };
}

// ---------------------------------------------------------------- Operação
// as rotas com escala no dia (programacao.json), na ordem do cadastro de rotas
const ORDEM_ROTAS = MOCK.rotas.rotas.map((r) => r.codigo);
export function escalasDoDia(dia) {
  const d = MOCK.programacao.dias[dia];
  return d ? [...d.escalas].sort((a, b) => ORDEM_ROTAS.indexOf(a.rota) - ORDEM_ROTAS.indexOf(b.rota)) : [];
}
export const opcoesRota = (dia) => escalasDoDia(dia).map((e) => ({ valor: e.rota, rotulo: `${e.rota} · ${ROTAS[e.rota]?.nome ?? ''}`, chip: e.rota }));
export const OPCOES_MODELO = MOCK.parametros.modelos_de_ativo.ordem_dos_modelos.map((m) => ({ valor: m, rotulo: m }));
export const opcoesUo = (uc) => opcoesDeUo(uc);
const modeloDaEscala = (dia, rota) => {
  const e = escalasDoDia(dia).find((x) => x.rota === rota);
  return (e?.veiculo && ATIVOS[e.veiculo]?.modelo) || ROTAS[rota]?.modelo || null;
};

// o T11-03: 05:50, nenhuma entrega vencida; as rotas não iniciadas, sem saída, sem km e sem alerta (casos.json)
function antesDaPrimeira(r) {
  return {
    ...r, status_da_viagem: 'nao_iniciada', entregas: { feitas: 0, previstas: r.entregas.previstas, a_fazer: r.entregas.previstas },
    vencidas: 0, no_prazo: null, nao_entregas: 0, em_atraso: 0,
    saida_da_uo: { prevista: r.saida_da_uo.prevista, realizada: null, atraso_s: null, pontual: null },
    km_rodado: null, km_ocioso: null, alertas: { total: 0, nao_tratados: 0 }, eficiencia: null, nivel: null,
  };
}
// num dia que o mock não tem: a escala do dia (programacao.json), com o traço no lugar de todo número
function semDado(e) {
  return {
    rota: e.rota, uo: ROTAS[e.rota]?.uo, motorista: e.motorista, status_da_viagem: null, semDado: true,
    entregas: null, vencidas: null, no_prazo: null, nao_entregas: null, em_atraso: null,
    saida_da_uo: { prevista: null, realizada: null, atraso_s: null, pontual: null }, km_previsto: null, km_rodado: null, km_ocioso: null,
    alertas: null, eficiencia: null, nivel: null,
  };
}

// a eficiência ordena da pior pra melhor (o segundo clique inverte); rota sem número vai pro fim (R4)
export function ordenaEficiencia(linhas, invertido) {
  return [...linhas].sort((a, b) => {
    if (a.eficiencia == null && b.eficiencia == null) return 0;
    if (a.eficiencia == null) return 1;
    if (b.eficiencia == null) return -1;
    return invertido ? b.eficiencia - a.eficiencia : a.eficiencia - b.eficiencia;
  });
}

export function modeloOperacao({ caso, data, uo, rotas = [], modelos = [], invertido = false }) {
  const antes = caso === 'antes';
  const doDia = data === IND.dia;
  const corte = antes ? HORA_ANTES : IND.parcial_ate;
  const filtrado = !!uo || rotas.length > 0 || modelos.length > 0;
  const base = doDia ? IND.por_rota.map((r) => (antes ? antesDaPrimeira(r) : r)) : escalasDoDia(data).map(semDado);
  // a ordem de partida é a do gráfico do mock (pior pra melhor, a sem número no fim, na ordem da saída)
  const ordemGrafico = IND.eficiencia_por_rota.grafico;
  const pos = (r) => { const i = ordemGrafico.indexOf(r.rota); return i < 0 ? ordemGrafico.length : i; };
  const linhas = base.filter((r) => (!uo || r.uo === uo) && (!rotas.length || rotas.includes(r.rota)) && (!modelos.length || modelos.includes(modeloDaEscala(data, r.rota))))
    .sort((a, b) => pos(a) - pos(b));
  const comNumero = doDia && !filtrado && !antes; // os cinco números e os turnos o mock só tem pra UC inteira, no dia

  const ind = IND.indicadores;
  const vazio = { vazio: true };
  const kpis = [
    {
      id: 'eficiencia', rotulo: 'Eficiência geral', ajuda: COMO_TEXTO.eficiencia,
      kv: comNumero ? { texto: pct(ind.eficiencia_geral.valor), tag: { cls: CLASSE_NIVEL[ind.eficiencia_geral.nivel], rotulo: NOME_NIVEL[ind.eficiencia_geral.nivel] } } : antes ? vazio : vazio,
      kd: comNumero ? [
        { variacao: variacao(ind.eficiencia_geral.comparacao.diferenca_pontos, { casas: 1, sufixo: ' pontos', bomSubir: true }), resto: `vs. ${ind.eficiencia_geral.comparacao.rotulo}` },
        { texto: `${numero(ind.eficiencia_geral.no_prazo)} de ${numero(ind.eficiencia_geral.vencidas)} no prazo` },
      ] : antes ? [{ texto: 'nenhuma entrega vencida' }] : [],
    },
    {
      id: 'realizadas', rotulo: 'Entregas realizadas', ajuda: COMO_TEXTO.realizadas,
      kv: comNumero ? { texto: numero(ind.entregas_realizadas.feitas), small: `de ${numero(ind.entregas_realizadas.vencidas)}` } : vazio,
      kd: comNumero ? [
        { texto: conta(ind.entregas_realizadas.nao_entregas, 'não-entrega', 'não-entregas') },
        { texto: `${numero(ind.entregas_realizadas.em_atraso)} em atraso` },
      ] : antes ? [{ texto: 'nenhuma vencida ainda' }] : [],
    },
    {
      id: 'saida', rotulo: 'Saída pontual da UO', ajuda: COMO_TEXTO.saida_pontual,
      kv: comNumero ? { texto: pct(ind.saida_pontual_da_uo.valor) } : vazio,
      kd: comNumero ? [
        { texto: `${numero(ind.saida_pontual_da_uo.pontuais)} de ${numero(ind.saida_pontual_da_uo.deveriam_ter_saido)} rotas até ${Math.round(ind.saida_pontual_da_uo.tolerancia_s / 60)} min do previsto` },
      ] : antes ? [{ texto: `a primeira sai às ${base.map((r) => r.saida_da_uo.prevista).filter(Boolean).sort()[0]}` }] : [],
    },
    {
      id: 'alertas', rotulo: 'Alertas não tratados', ajuda: null,
      kv: comNumero ? { texto: numero(ind.alertas_nao_tratados.valor) } : antes ? { texto: '0' } : vazio,
      kd: comNumero ? [
        { variacao: variacao(ind.alertas_nao_tratados.comparacao.diferenca, { bomSubir: false }), resto: `vs. ${ind.alertas_nao_tratados.comparacao.rotulo}` },
        { texto: `${numero(ind.alertas_nao_tratados.fora_de_escala)} deles fora de escala` },
      ] : antes ? [{ texto: 'nenhum no dia' }] : [],
    },
    {
      id: 'ocioso', rotulo: 'Km ocioso', ajuda: COMO_TEXTO.km_ocioso,
      kv: comNumero ? { texto: pct(ind.km_ocioso.valor) } : vazio,
      kd: comNumero ? [{ texto: `${numero(ind.km_ocioso.ocioso_km, 1)} de ${numero(ind.km_ocioso.rodado_km, 1)} km rodados` }] : antes ? [{ texto: 'nada rodado ainda' }] : [],
    },
  ];

  // os turnos: em andamento é o que contém a hora do corte; os números, só na UC inteira
  const corteMin = minutos(corte);
  const turnos = IND.turnos.map((t) => {
    const ini = minutos(t.faixa[0]);
    const fim = t.faixa[1] === '00:00' ? 24 * 60 : minutos(t.faixa[1]);
    const faixa = `${hh(t.faixa[0])}–${hh(t.faixa[1])}`;
    if (!doDia) return { id: t.id, nome: t.nome, faixa, emAndamento: false, linha: null, traco: true };
    const emAndamento = corteMin >= ini && corteMin < fim;
    if (t.status === 'sem_operacao_prevista') return { id: t.id, nome: t.nome, faixa, emAndamento, linha: 'Sem operação prevista' };
    if (antes || corteMin < ini) return { id: t.id, nome: t.nome, faixa, emAndamento: false, linha: 'Não iniciado' };
    if (t.eficiencia == null) return { id: t.id, nome: t.nome, faixa, emAndamento, linha: 'Não iniciado' };
    if (!comNumero) return { id: t.id, nome: t.nome, faixa, emAndamento, valor: null, linha: null, traco: true };
    return {
      id: t.id, nome: t.nome, faixa, emAndamento,
      valor: { texto: pct(t.eficiencia), tag: { cls: CLASSE_NIVEL[t.nivel], rotulo: NOME_NIVEL[t.nivel] } },
      linha: `Realizadas ${pct(t.realizadas_pct)} · ${numero(t.feitas)} de ${numero(t.vencidas)} entregas`, junto: true,
    };
  });

  // o gráfico e a tabela, da pior pra melhor
  const ordenadas = ordenaEficiencia(linhas, invertido);
  const temNumero = linhas.some((r) => r.eficiencia != null);
  const grafico = ordenadas.map((r) => ({
    rota: r.rota, eficiencia: r.eficiencia, nivel: r.nivel,
    texto: r.eficiencia == null && r.status_da_viagem === 'nao_iniciada'
      ? `não iniciada · sai às ${r.saida_da_uo.prevista}${antes ? '' : ' e entra quando tiver entrega prevista'}` : null,
  }));
  const ordemUo = IND.eficiencia_por_rota.tabela_por_uo.map((g) => g.uo);
  const tabela = [...ordenadas].sort((a, b) => ordemUo.indexOf(a.uo) - ordemUo.indexOf(b.uo)); // estável: a ordem da eficiência fica dentro de cada UO

  // as não-entregas por motivo, das viagens que ficam no recorte
  const viagensNoRecorte = new Set(linhas.map((r) => `${IND.dia}/${r.rota}`));
  const motivos = !doDia ? { sub: MEIA, linhas: [], traco: true } : (() => {
    const ls = antes ? [] : IND.nao_entregas_por_motivo.motivos.map((m) => ({
      id: m.motivo, nome: MOTIVOS[m.motivo] ?? m.motivo,
      qtd: filtrado ? m.entregas.filter((e) => viagensNoRecorte.has(e.viagem)).length : m.quantidade,
    })).filter((m) => m.qtd > 0);
    const total = ls.reduce((s, m) => s + m.qtd, 0);
    const max = Math.max(1, ...ls.map((m) => m.qtd));
    const ate = antes ? corte : IND.nao_entregas_por_motivo.ate;
    return { sub: total ? `${numero(total)} até ${ate}` : `nenhuma até ${ate}`, linhas: ls.map((m) => ({ ...m, pct: (m.qtd / max) * 100 })), vazio: total ? null : 'Nenhuma não-entrega ainda.' };
  })();

  const aviso = !doDia ? null : antes
    ? { titulo: 'O dia ainda não começou', texto: `Nenhuma das ${numero(IND.entregas_previstas_no_dia)} entregas previstas venceu ainda. Cada uma entra na conta no horário dela, e os números fecham às ${IND.fecha_as}.` }
    : { titulo: `Parcial até ${IND.parcial_ate}`, texto: `${numero(IND.entregas_vencidas)} das ${numero(IND.entregas_previstas_no_dia)} entregas previstas no dia já deveriam ter acontecido, e só elas contam. Os números fecham às ${IND.fecha_as}.` };

  return { antes, doDia, corte, filtrado, semNumeros: !comNumero, aviso, kpis, turnos, grafico, temNumero, tabela, agrupa: !uo, motivos };
}

// as células da linha da rota (a tabela do computador e o cartão do celular dizem o mesmo)
export function celulasDaRota(r) {
  const p = PESSOAS[r.motorista];
  const nd = r.semDado;
  const ent = r.entregas;
  const entregas = nd || !ent ? { valor: null } : {
    valor: `${numero(ent.feitas)} de ${numero(ent.previstas)}`,
    sub: r.status_da_viagem === 'nao_iniciada' ? `sai às ${r.saida_da_uo.prevista}` : r.status_da_viagem === 'concluida' ? 'concluída' : `${numero(ent.a_fazer)} a fazer`,
  };
  const s = r.saida_da_uo;
  const atrasoMin = s.atraso_s != null ? Math.round(s.atraso_s / 60) : null;
  return {
    rota: r.rota, nome: ROTAS[r.rota]?.nome ?? '', mat: p?.matricula ?? r.motorista, pessoa: p?.nome ?? '',
    entregas,
    noPrazo: r.no_prazo == null ? null : `${numero(r.no_prazo)} de ${numero(r.vencidas)}`,
    naoEntregas: r.nao_entregas == null ? null : numero(r.nao_entregas),
    saida: { valor: s.realizada, sub: s.realizada ? `${atrasoMin} min depois` : s.prevista ? `prevista ${s.prevista}` : null, atraso: s.pontual === false },
    kmRodado: { valor: r.km_rodado == null ? null : fKm(r.km_rodado), sub: r.km_previsto == null ? null : `previsto ${numero(r.km_previsto, 1)}` },
    kmOcioso: r.km_ocioso == null ? null : fKm(r.km_ocioso),
    alertas: r.alertas == null ? { valor: null } : { valor: numero(r.alertas.total), sub: r.alertas.nao_tratados ? conta(r.alertas.nao_tratados, 'não tratado', 'não tratados') : null },
    eficiencia: r.eficiencia == null ? null : { texto: pct(r.eficiencia), cls: CLASSE_NIVEL[r.nivel], rotulo: NOME_NIVEL[r.nivel] },
  };
}
export const viagemDaRota = (dia, rota) => `${dia}/${rota}`;

// ---------------------------------------------------------------- Eventos de condução
export const TIPOS = EV.tipos;
export const REGIONAIS = EV.regionais;
const NOME_REGIONAL = Object.fromEntries(REGIONAIS.map((r) => [r.id, r.nome]));
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const idUo = (uo, nome) => uo || (nome ? slug(nome) : null);
// as 6 UOs da aba, com o nome do quadro (divergencias.md: fora da base, o texto do mock)
export const UOS_EV = EV.uos.map((u) => ({ id: idUo(u.uo, u.uo_nome), nome: u.uo ? UOS[u.uo]?.nome : u.uo_nome, regional: u.regional }));
const UO_EV = Object.fromEntries(UOS_EV.map((u) => [u.id, u]));
export const nomeUoEv = (id) => UO_EV[id]?.nome ?? id;
const ABERTURA = EV.recortes.find((r) => r.id === EV.recorte_de_abertura);
export const PERIODO_ABERTURA = { ini: ABERTURA.periodo.inicio, fim: ABERTURA.periodo.fim };
const matDe = (m, texto) => m || (texto ? texto.split(' - ')[0] : null);
const textoPessoa = (m, texto) => (m ? `${m} - ${PESSOAS[m]?.nome ?? ''}` : texto);
// os motoristas da aba, matrícula - nome (o filtro Motorista do Mais filtros)
export const OPCOES_MOTORISTA = ABERTURA.motoristas_com_mais_eventos.map((m) => ({ valor: matDe(m.motorista, m.motorista_texto), rotulo: textoPessoa(m.motorista, m.motorista_texto), tabular: true }));

const mesmo = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
const conjunto = (arr, todos) => (!arr || !arr.length || arr.length === todos.length ? null : [...arr].sort());
function normaliza({ uo, periodo, regionais, tipos, motoristas }) {
  return {
    uo: uo || null, periodo,
    regionais: conjunto(regionais, REGIONAIS), tipos: conjunto(tipos, TIPOS), motoristas: conjunto(motoristas, OPCOES_MOTORISTA),
  };
}
const doRecorte = (r) => ({
  uo: idUo(r.uo, r.uo_nome), periodo: { ini: r.periodo.inicio, fim: r.periodo.fim },
  regionais: r.regionais ? [...r.regionais].sort() : null, tipos: r.tipos ? [...r.tipos].sort() : null, motoristas: r.motoristas ? [...r.motoristas].sort() : null,
});

// a frase do vazio (T11-08), montada com a UO, o tipo e o período do recorte; no celular, a mais curta
export function fraseDoVazio(f, uc, curta = false) {
  const sujeito = f.uo ? `O ${nomeUoEv(f.uo)}` : `A ${NOME_UC(uc) ?? 'UC'}`;
  const nomes = (f.tipos && f.tipos.length < TIPOS.length ? TIPOS.filter((t) => f.tipos.includes(t.id)) : []).map((t) => t.nome.toLowerCase());
  const tipos = !nomes.length ? 'evento de condução' : nomes.length === 1 ? nomes[0] : `${nomes.slice(0, -1).join(', ')} nem ${nomes[nomes.length - 1]}`;
  const { ini, fim } = f.periodo;
  const quando = ini === fim ? `em ${dataCurta(ini)}` : !curta && diasEntre(ini, fim) === 6 ? `na semana de ${dataCurta(ini)} a ${dataCurta(fim)}` : `de ${dataCurta(ini)} a ${dataCurta(fim)}`;
  return `${sujeito} não teve ${tipos} ${quando}. Mude o período ou o tipo de evento.`;
}

const epk = (v) => (v == null ? null : numero(v, 2));
const n0 = (v) => (v == null ? null : numero(v));

export function modeloEventos(filtros, uc) {
  const f = normaliza(filtros);
  const exato = EV.recortes.find((r) => mesmo(doRecorte(r), f));
  const vazio = () => ({ vazio: true, frase: fraseDoVazio(f, uc), fraseCurta: fraseDoVazio(f, uc, true), f });
  if (exato && !exato.total.eventos) return vazio();
  if (!exato && !mesmo(f.periodo, PERIODO_ABERTURA)) return vazio(); // período que o mock não tem fica sem evento
  const rec = exato || ABERTURA;
  const livre = !!exato; // o recorte do mock, inteiro
  const tiposOn = (id) => !f.tipos || f.tipos.includes(id);
  const todosTipos = !f.tipos;
  const umTipo = f.tipos?.length === 1 ? f.tipos[0] : null; // com um tipo só, o total é o número dele (o mock tem)
  const totalDe = (linha) => (todosTipos ? linha.total : umTipo ? linha.por_tipo[umTipo] : null);
  const uoDaLinha = (l) => idUo(l.uo, l.uo_nome);
  const regDaUo = (id) => UO_EV[id]?.regional;
  const motsSel = f.motoristas;
  const passaUo = (id) => (!f.uo || id === f.uo) && (!f.regionais || f.regionais.includes(regDaUo(id)));

  // as linhas de cada lista, recortadas pelo que a linha tem
  const motoristas = rec.motoristas_com_mais_eventos.filter((m) => passaUo(uoDaLinha(m)) && (!motsSel || motsSel.includes(matDe(m.motorista, m.motorista_texto))));
  const veiculos = rec.veiculos_com_mais_eventos.filter((v) => passaUo(uoDaLinha(v)) && (!motsSel || motsSel.includes(matDe(v.motorista, v.motorista_texto))));
  const uosDosMotoristas = motsSel ? new Set([...motoristas, ...veiculos].map(uoDaLinha)) : null;
  const uosRank = rec.uos_com_mais_eventos.filter((u) => passaUo(uoDaLinha(u)) && (!uosDosMotoristas || uosDosMotoristas.has(uoDaLinha(u))));
  const regsVisiveis = new Set(uosRank.map((u) => regDaUo(uoDaLinha(u))));
  const regionais = rec.por_regional.filter((r) => (!f.regionais || f.regionais.includes(r.regional)) && (!(f.uo || motsSel) || regsVisiveis.has(r.regional)));
  if (!motoristas.length && !veiculos.length && !uosRank.length && !regionais.length) return vazio();

  // o que vale como está: a linha inteira só quando ela é o recorte (sem UO nem motorista por cima da regional, e com todos os tipos)
  const regInteira = livre || !(f.uo || motsSel);
  const uoInteira = livre || !motsSel;
  const linhaTipos = (por) => TIPOS.map((t) => ({ id: t.id, valor: tiposOn(t.id) ? n0(por[t.id]) : null }));

  const tabRegional = regionais.map((r) => ({
    id: r.regional, nome: NOME_REGIONAL[r.regional],
    uos: UOS_EV.filter((u) => u.regional === r.regional && (!f.uo || u.id === f.uo) && (!uosDosMotoristas || uosDosMotoristas.has(u.id))).map((u) => u.nome).join(' · '),
    tipos: regInteira ? linhaTipos(r.por_tipo) : TIPOS.map((t) => ({ id: t.id, valor: null })),
    total: regInteira ? n0(totalDe(r)) : null,
    km: regInteira ? n0(r.km_rodado) : null,
    epk: regInteira && todosTipos ? epk(r.epk) : null,
  }));
  const maxUo = Math.max(1, ...uosRank.map((u) => u.eventos));
  const rankUo = uosRank.map((u) => {
    const ok = uoInteira && todosTipos;
    return { id: uoDaLinha(u), nome: nomeUoEv(uoDaLinha(u)), epk: ok ? epk(u.epk) : null, eventos: ok ? n0(u.eventos) : null, pct: ok ? Math.round((u.eventos / maxUo) * 1000) / 10 : 0 };
  });
  const rankMot = motoristas.map((m, i) => ({
    pos: `${i + 1}º`, mat: matDe(m.motorista, m.motorista_texto), nome: m.motorista ? PESSOAS[m.motorista]?.nome : m.motorista_texto.split(' - ').slice(1).join(' - '),
    linha: [nomeUoEv(uoDaLinha(m)), ...TIPOS.filter((t) => tiposOn(t.id)).map((t) => `${t.na_linha} ${numero(m.por_tipo[t.id])}`)].join(' · '),
    total: n0(totalDe(m)),
  }));
  const tabVeic = veiculos.map((v) => {
    const a = v.ativo ? ATIVOS[v.ativo] : null;
    const partes = a ? null : v.ativo_texto.split(' - ');
    return {
      id: v.ativo || partes[0], ativo: v.ativo, codigo: a ? a.codigo : partes[0], placa: a ? a.placa : partes[1],
      modelo: a ? `${a.modelo} - ${a.ano}` : partes.slice(2).join(' - '),
      uo: nomeUoEv(uoDaLinha(v)), uoId: uoDaLinha(v), regional: NOME_REGIONAL[regDaUo(uoDaLinha(v))],
      mat: matDe(v.motorista, v.motorista_texto), pessoa: v.motorista ? PESSOAS[v.motorista]?.nome : v.motorista_texto.split(' - ').slice(1).join(' - '),
      tipos: linhaTipos(v.por_tipo), porTipo: v.por_tipo, total: n0(totalDe(v)), totalBruto: v.total,
      km: n0(v.km_rodado), kmBruto: v.km_rodado, epk: todosTipos ? epk(v.epk) : null, epkBruto: v.epk,
    };
  });

  // os cinco números: o recorte do mock como está; fora dele, só o que uma linha do mock diz por inteiro
  const t = rec.total;
  const soUo = f.uo && !f.regionais && !motsSel && todosTipos;
  const umaRegional = !f.uo && !motsSel && f.regionais?.length === 1 ? rec.por_regional.find((r) => r.regional === f.regionais[0]) : null;
  const umMotorista = !f.uo && !f.regionais && motsSel?.length === 1 ? rec.motoristas_com_mais_eventos.find((m) => matDe(m.motorista, m.motorista_texto) === motsSel[0]) : null;
  const soTipos = !f.uo && !f.regionais && !motsSel && f.tipos;
  const linhaUo = soUo ? rec.uos_com_mais_eventos.find((u) => uoDaLinha(u) === f.uo) : null;
  const doTipo = umTipo ? rec.indicadores_por_tipo.find((i) => i.tipo === umTipo) : null;
  const kTotal = livre && !f.tipos ? { eventos: t.eventos, variacao: t.variacao_pct, km: t.km_rodado, epk: t.epk }
    : (livre || soTipos) && doTipo ? { eventos: doTipo.eventos, variacao: doTipo.variacao_pct, km: t.km_rodado, epk: doTipo.epk }
    : linhaUo ? { eventos: linhaUo.eventos, epk: linhaUo.epk }
      : umaRegional && todosTipos ? { eventos: umaRegional.total, km: umaRegional.km_rodado, epk: umaRegional.epk }
        : umMotorista && todosTipos ? { eventos: umMotorista.total } : {};
  const porTipoDe = (id) => {
    if (!tiposOn(id)) return {};
    if (livre || soTipos) { const x = rec.indicadores_por_tipo.find((i) => i.tipo === id); return x ? { eventos: x.eventos, variacao: x.variacao_pct, epk: x.epk } : {}; }
    if (umaRegional) return { eventos: umaRegional.por_tipo[id] };
    if (umMotorista) return { eventos: umMotorista.por_tipo[id] };
    return {};
  };
  const vEv = (v) => variacao(v, { casas: 1, sufixo: '%', bomSubir: false, menosNaQueda: false });
  const kpis = [
    { id: 'eventos', rotulo: 'Eventos no período', valor: n0(kTotal.eventos), variacao: vEv(kTotal.variacao), resto: `vs. ${rec.comparacao?.rotulo ?? ABERTURA.comparacao.rotulo}`, linha: kTotal.km != null ? `${numero(kTotal.km)} km rodados` : null },
    { id: 'epk', rotulo: 'EPK geral', ajuda: 'Eventos a cada 100 km rodados.', valor: epk(kTotal.epk), linha: `eventos a cada ${EV.epk_a_cada_km} km`, lugarDoMarcador: true },
    ...TIPOS.map((tp) => { const x = porTipoDe(tp.id); return { id: tp.id, rotulo: tp.nome, valor: n0(x.eventos), variacao: vEv(x.variacao), resto: `vs. ${rec.comparacao?.rotulo ?? ABERTURA.comparacao.rotulo}`, linha: x.epk != null ? `EPK ${epk(x.epk)}` : null, tipo: true }; }),
  ];
  return { vazio: false, f, kpis, regionais: tabRegional, uos: rankUo, motoristas: rankMot, veiculos: tabVeic, livre, todosTipos };
}

// os eventos do veículo, um a um (T11-07): o mock tem os do V-014 no recorte de abertura
export function eventosDoVeiculo(v, f) {
  const e = EV.eventos_do_veiculo.find((x) => x.ativo === v.ativo && x.recorte === EV.recorte_de_abertura);
  const tiposOn = (id) => !f?.tipos || f.tipos.includes(id);
  const porTipo = TIPOS.map((t) => {
    const i = e?.indicadores_por_tipo.find((x) => x.tipo === t.id);
    return { id: t.id, nome: t.nome, valor: tiposOn(t.id) ? numero(v.porTipo[t.id]) : null, epk: tiposOn(t.id) && i ? numero(i.epk, 2) : null };
  });
  const eventos = e ? e.eventos.filter((x) => tiposOn(x.tipo)) : null;
  return { porTipo, eventos, total: e?.total ?? v.totalBruto, filtrado: !!f?.tipos };
}
export const NOME_TIPO = Object.fromEntries(TIPOS.map((t) => [t.id, t.nome]));
export const CLASSE_TIPO = { velocidade: 'dst', aceleracao_brusca: 'wrn', frenagem_brusca: 'inf' };
export { HOJE };
