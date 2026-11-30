// O dado da T02 (04-dados/mock/rotas.json, base.json, parametros.json, programacao.json): as rotas da UC, o plano da
// R-014, a Nova rota com a planilha de exemplo, a edição da R-014 e os traçados. Nenhum número sai de conta (P-08): o km,
// os horários e o traçado vêm do mock nos casos desenhados; fora deles, a meia-risca (regra 7 de divergencias.md, D·7).
import { MOCK, ROTAS, UOS, PESSOAS, copia } from '../../dados/mock.js';
import { PP } from '../../mapa/geometria.js';
import { normaliza, MEIA, NB, numero } from '../../dados/formatos.js';
import { HOJE, AGORA, somaDias, diaDaSemana, NOMES_DIA, minutos } from '../../simulacao/relogio.js';
import { textoDosDias as textoDosDiasComum, diaDoIndice } from '../../dados/dias.js';

export const RM = MOCK.rotas;
export const R014 = ROTAS['R-014'];
export const PLANO = R014.locais;
export const PADRAO = RM.nova_rota.padrao;
export const IMPORTACAO = RM.nova_rota.importacao;
export const NAO_ACHOU = RM.nova_rota.endereco_nao_encontrado;
export const PLANILHA = RM.nova_rota.planilha_de_exemplo;
export const EDICAO = RM.edicao_r014;
export const OPCOES = RM.roteirizacao_opcoes;
export const PORTE = RM.porte_por_modelo;
export const MENU = RM.menu_da_rota.acoes;
export const MODELOS = MOCK.parametros.modelos_de_ativo.ordem_dos_modelos;
const LINHAS = MOCK.parametros.modelos_de_ativo.linhas;
export const linhaBase = (modelo) => LINHAS.find((l) => l.modelo === modelo && l.base) || null;
export const GERACAO = MOCK.programacao.geracao_na_vespera; // a véspera gera às 18:00
export const UO_IDS = MOCK.base.uos.map((u) => u.id);
export const AUXILIARES = MOCK.base.pessoas.filter((p) => p.papel === 'auxiliar');
export const MOTORISTAS = MOCK.base.pessoas.filter((p) => p.papel === 'motorista');
export const ARQUIVO_MODELO = PLANILHA.arquivo; // locais_carteira_b.xlsx (D·3: Baixar modelo e Exportar sequência)

// ---------- a lista ----------
// os dias da semana são a peça comum (src/dados/dias.js), com o domingo primeiro, como o calendário (01/12)
export { DIAS_DA_SEMANA as DIAS, ROTULO_DIA } from '../../dados/dias.js';
// a tela escreve seg a sex, seg a sáb e todos os dias (rotas.json, _notas); o resto, corrido ou em lista
export const textoDosDias = (dias) => textoDosDiasComum(dias, MEIA);
export const ROTULO_PROG = { fixa: 'Fixa', dia_unico: 'Dia único' };
export const ROTULO_STATUS = { ativa: 'Ativa', inativa: 'Inativa' };

// a linha da lista: o que a tabela e o cartão mostram de cada rota
export function linhaDaRota(r) {
  return {
    codigo: r.codigo, nome: r.nome, uo: r.uo, modelo: r.modelo, programacao: r.programacao, dias: r.dias || [],
    data: r.data || null, inicio: r.inicio, fim: r.fim, locais: r.qtd_locais, km: r.km_previsto, kmOrigem: r.km_origem,
    custo: r.custo_previsto, status: r.status,
  };
}
export const ROTAS_DO_MOCK = () => RM.rotas.map(linhaDaRota);
export const temLocais = (codigo) => Array.isArray(ROTAS[codigo]?.locais) && ROTAS[codigo].locais.length > 0;

// a escala de hoje de cada rota (programacao.json): o ativo do Abrir no Replay
export function escalaDeHoje(codigo) {
  return MOCK.programacao.dias[HOJE]?.escalas.find((e) => e.rota === codigo) || null;
}

// ---------- o local da sequência ----------
// { id, chave, cliente, endereco, bairro, ponto: [lat, lng] | null, janela: [de, até] | null,
//   origem: 'plano' | 'planilha' | 'endereco' | 'nao_encontrado' | 'mapa' | 'novo', pedido, volumes, movido }
// chave é o seq do local no plano da R-014 (o mesmo dado da carteira B): é por ela que o resultado do mock se acha
export function locaisDoPlano(prefixo = 'p') {
  return PLANO.map((l) => ({
    id: `${prefixo}${l.seq}`, chave: l.seq, cliente: l.cliente, endereco: l.endereco, bairro: l.bairro, ponto: l.ponto,
    janela: l.janela, origem: 'plano', pedido: null, volumes: null, movido: false,
  }));
}
// a chave de um local qualquer: o mesmo cliente no mesmo endereço do plano
export function chaveDe(cliente, endereco) {
  const c = normaliza(cliente).trim(); const e = normaliza((endereco || '').split(' · ')[0]).trim();
  const l = PLANO.find((x) => normaliza(x.cliente).trim() === c && (!e || normaliza(x.endereco).trim() === e));
  return l ? l.seq : null;
}

// a tabela de endereços do mock (P-06): todo endereço que tem ponto em 04-dados/mock/
const ENDERECOS = (() => {
  const t = new Map();
  const anda = (o) => {
    if (Array.isArray(o)) { o.forEach(anda); return; }
    if (!o || typeof o !== 'object') return;
    if (typeof o.endereco === 'string' && Array.isArray(o.ponto) && o.ponto.length === 2 && o.ponto.every((v) => typeof v === 'number')) {
      const k = normaliza(o.endereco.split(' · ')[0]).replace(/\s+/g, ' ').trim();
      if (!t.has(k)) t.set(k, o.ponto);
    }
    Object.values(o).forEach(anda);
  };
  anda(MOCK);
  return t;
})();
// o serviço de mapa do protótipo: acha o endereço na tabela do mock; no caso endereco-nao-encontrado (T02-09), a R. do
// Ouro, 1200 volta sem resposta, como o mock manda (nova_rota.endereco_nao_encontrado.geocodificacao)
export function geocodifica(endereco, { casoNaoAchou = false } = {}) {
  if (!endereco) return null;
  const k = normaliza(String(endereco).split(' · ')[0]).replace(/\s+/g, ' ').trim();
  if (casoNaoAchou && k === normaliza(NAO_ACHOU.geocodificacao.endereco).replace(/\s+/g, ' ').trim()) return null;
  return ENDERECOS.get(k) || null;
}

// os locais da planilha de exemplo, como a importação do mock os produz (T02-02; T02-09 com o caso)
export function locaisDaCarteiraB({ casoNaoAchou = false } = {}) {
  return IMPORTACAO.sequencia.map((s) => {
    const linha = PLANILHA.linhas.find((x) => x.linha === s.linha);
    const naoAchou = casoNaoAchou && linha.linha === NAO_ACHOU.geocodificacao.linha;
    return {
      id: `b${s.seq}`, chave: chaveDe(linha.cliente, linha.endereco), cliente: linha.cliente, endereco: linha.endereco, bairro: linha.bairro,
      ponto: naoAchou ? null : s.ponto, janela: linha.janela, origem: naoAchou ? 'nao_encontrado' : (s.origem_ponto === 'endereco' ? 'endereco' : 'planilha'),
      pedido: linha.pedido, volumes: linha.volumes, movido: false,
    };
  });
}

// ---------- o resultado da sequência (o que o mock tem) ----------
const ORDEM_A = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const ORDEM_B = EDICAO.t02_05.sequencia.map((s) => s.local); // a Loja Savassi depois do Mercado (T02-05)
const igual = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
export const ORDEM_OTIMIZADA = ORDEM_A;

export const TRACADOS = {
  'r014-plano': PP(RM.tracados['r014-plano']),
  'r014-edicao-t02-05': PP(RM.tracados['r014-edicao-t02-05']),
  'carteira-b-t02-09': PP(RM.tracados['carteira-b-t02-09']),
};

// seq: os locais na ordem; ctx: { uoMudou, inicioMudou }. Devolve, por local, a hora, a de antes e a espera; o km e o
// traçado; e o tipo: 'plano' (T02-02, T02-04), 't0205' (T02-05), 'sem7' (T02-09) ou 'desconhecido' (meia-risca)
export function resultado(seq, ctx = {}) {
  const chaves = seq.map((l) => l.chave);
  const todosConhecidos = seq.length === 10 && chaves.every((c) => c != null) && new Set(chaves).size === 10 && seq.every((l) => !l.movido);
  const semPonto = seq.filter((l) => !l.ponto);
  const porId = {};
  const doPlano = (l) => PLANO.find((x) => x.seq === l.chave);
  if (todosConhecidos && !ctx.uoMudou && igual(chaves, ORDEM_A)) {
    if (!semPonto.length) {
      for (const l of seq) { const p = doPlano(l); porId[l.id] = { hora: ctx.inicioMudou ? null : p.horario_previsto, antes: null, espera_s: p.espera_s }; }
      return { tipo: ctx.inicioMudou ? 'desconhecido' : 'plano', porId, km: R014.km_previsto, tracado: 'r014-plano', semPonto };
    }
    if (semPonto.length === 1 && semPonto[0].chave === 7 && !ctx.inicioMudou) {
      for (const l of seq) { const p = doPlano(l); porId[l.id] = { hora: l.chave === 7 ? null : p.horario_previsto, antes: null, espera_s: p.espera_s }; }
      return { tipo: 'sem7', porId, km: NAO_ACHOU.km_previsto, tracado: NAO_ACHOU.tracado, semPonto };
    }
  }
  if (todosConhecidos && !ctx.uoMudou && !ctx.inicioMudou && !semPonto.length && igual(chaves, ORDEM_B)) {
    const t = EDICAO.t02_05;
    for (const l of seq) { const s = t.sequencia.find((x) => x.local === l.chave); porId[l.id] = { hora: s.horario_previsto, antes: s.horario_antes, espera_s: s.espera_s }; }
    return { tipo: 't0205', porId, km: t.km_previsto, tracado: t.tracado, semPonto, soltoChave: t.sequencia.find((x) => x.solto)?.local };
  }
  // fora do que o mock tem: guarda a hora de quem segue no mesmo lugar da ordem otimizada, do começo até a primeira
  // mudança; dali em diante, e no km, a meia-risca (D·7)
  let mudou = !!ctx.uoMudou || !!ctx.inicioMudou;
  seq.forEach((l, i) => {
    if (!mudou && (l.chave !== ORDEM_A[i] || l.movido || !l.ponto)) mudou = true;
    const p = l.chave != null ? doPlano(l) : null;
    porId[l.id] = { hora: !mudou && p ? p.horario_previsto : null, antes: null, espera_s: p ? p.espera_s : 0 };
  });
  const kmVale = todosConhecidos && !ctx.uoMudou && !semPonto.length && igual(chaves, ORDEM_A);
  return { tipo: 'desconhecido', porId, km: kmVale ? R014.km_previsto : null, tracado: null, semPonto };
}

// ---------- textos que a tela monta do dado ----------
export const fKm1 = (v) => (v == null ? `${MEIA}${NB}km` : `${numero(v, 1)}${NB}km`);
export const fKmNum = (v) => (v == null ? MEIA : numero(v, 1));
export const faixaDeHora = (j) => (j ? `${j[0]}–${j[1]}` : MEIA);

// a linha de baixo do título da sequência (a escolha da roteirização)
const PARTIDA_TXT = { uo_de_saida: 'Sai da UO', residencia_do_motorista: 'Sai da residência do funcionário' };
const FIM_TXT = { volta_a_uo: 'volta à UO', ultimo_local: 'termina no último local', residencia_do_motorista: 'volta à residência do funcionário' };
export const ROTULO_OBJETIVO = { menor_distancia: 'Menor distância', menor_tempo: 'Menor tempo', cumprir_janelas: 'Cumprir as janelas primeiro' };
export const linhaDaRoteirizacao = (r) => `${PARTIDA_TXT[r.partida]} e ${FIM_TXT[r.fim]} · ${r.modelo} · ${ROTULO_OBJETIVO[r.objetivo].toLowerCase()}`;
// o porte e as áreas que o modelo evita, onde o mock tem (C-38: só o VUC 3/4)
export function porteDoModelo(modelo) {
  const p = PORTE[modelo];
  if (!p) return null;
  return `${numero(p.altura_m, 1)} m alt · ${numero(p.largura_m, 1)} m larg · ${numero(p.comprimento_m, 1)} m comp · ${numero(p.pbt_t)} t PBT · CNH ${p.cnh_minima}`;
}
// o texto do T02-03 pra A-01 (o quadro; divergencias.md, "Quem a A-01 proíbe", na fila do desenho)
export function areasQueEvita(modelo, areas) {
  if (!PORTE[modelo] || !areas?.length) return null;
  const a = MOCK.areas.areas.find((x) => x.codigo === areas[0]);
  return a ? `Evita a ${a.codigo} · ${a.nome}, proibida pros VUC.` : null;
}
export const textoDoObjetivo = (o) => {
  const outros = Object.keys(ROTULO_OBJETIVO).filter((k) => k !== o).map((k) => ROTULO_OBJETIVO[k].toLowerCase());
  return `Também: ${outros[0]}, ou ${outros[1]}.`;
};

// a próxima escala (T02-06): o primeiro dia depois de hoje que a recorrência gera; a véspera gera às 18:00
export function proximaEscala({ programacao, dias, desde, ate, data }) {
  if (programacao === 'dia_unico') {
    if (!data) return null;
    return { data, texto: `${NOMES_DIA[diaDaSemana(data)]}, ${data.slice(8, 10)}/${data.slice(5, 7)} · gerada ao salvar` };
  }
  if (!dias?.length || !desde) return null;
  for (let i = 1; i <= 400; i += 1) {
    const d = somaDias(HOJE, i);
    if (desde && d < desde) continue;
    if (ate && d > ate) return null;
    if (!dias.includes(diaDoIndice(diaDaSemana(d)))) continue;
    const vespera = somaDias(d, -1);
    const quando = vespera === HOJE ? (minutos(AGORA) < minutos(GERACAO) ? 'hoje' : null) : vespera === somaDias(HOJE, 1) ? 'amanhã' : `em ${vespera.slice(8, 10)}/${vespera.slice(5, 7)}`;
    if (!quando) continue;
    return { data: d, texto: `${NOMES_DIA[diaDaSemana(d)]}, ${d.slice(8, 10)}/${d.slice(5, 7)} · gerada ${quando} às ${GERACAO}` };
  }
  return null;
}

// a sugestão de motorista (T02-07; rotas.json, edicao_r014.t02_07.sugestao_de_motorista): os sugeridos, do mais perto
// da partida pro mais longe, e quem não serve, com o motivo. É da partida no CD Barreiro com o VUC 3/4
const SUG = EDICAO.t02_07.sugestao_de_motorista;
export function sugestaoDeMotorista({ uo, modelo }) {
  if (uo !== R014.uo || modelo !== R014.modelo) return null;
  const sugeridos = SUG.sugeridos.map((s) => {
    const p = PESSOAS[s.motorista];
    return { valor: s.motorista, rotulo: `${p.matricula} - ${p.nome}`, motivo: `mora a ${numero(s.mora_a_km_da_partida, 1)} km da partida · CNH ${p.cnh} · livre no horário` };
  });
  const naoServem = SUG.nao_servem.map((s) => {
    const p = PESSOAS[s.motorista];
    let motivo = MEIA;
    if (s.motivo === 'em_outra_rota_no_horario') { const r = ROTAS[s.rota]; motivo = `já na ${s.rota}, de ${r.inicio} a ${r.fim}`; }
    if (s.motivo === 'cnh_abaixo_do_modelo') motivo = `CNH ${p.cnh}; o ${modelo} pede ${PORTE[modelo]?.cnh_minima ?? MEIA}`;
    return { valor: s.motorista, rotulo: `${p.matricula} - ${p.nome}`, motivo, desligado: true };
  });
  return { sugeridos, naoServem };
}

export { UOS, PESSOAS, copia };
