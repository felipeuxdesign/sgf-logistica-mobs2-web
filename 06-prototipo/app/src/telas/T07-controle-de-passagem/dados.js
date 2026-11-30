// T07 · Controle de passagem: o que a tela tira do mock (04-dados/mock/passagem.json e base.json). Nenhum número é
// escrito aqui: a abertura, a consulta do caminho feliz, as passagens, o trecho da passagem aberta, os favoritos, os
// locais salvos e Tripulações saem do mock; o que nenhum quadro desenha segue a matriz (09-interacao/telas/T07.md).
import { MOCK, ATIVOS, PESSOAS, UOS, ROTAS } from '../../dados/mock.js';
import { P } from '../../mapa/geometria.js';
import { NB, MEIA, numero, duracao, dataCurta, data as fData, hora as fHora } from '../../dados/formatos.js';
import { somaDias } from '../../simulacao/relogio.js';

export const PASSAGEM = MOCK.passagem;
export const RAIO = PASSAGEM.raio; // de 50 a 5.000 m, 100 de padrão
export const ABERTURA = PASSAGEM.abertura;
export const CONSULTA = PASSAGEM.consulta;
export const PASSAGENS = PASSAGEM.passagens.itens;
export const ABERTA = PASSAGEM.passagem_aberta;
export const EDICAO = PASSAGEM.edicao;
export const SEM_PASSAGEM = PASSAGEM.sem_passagem;
export const FAVORITOS = PASSAGEM.favoritos;
export const LOCAIS = PASSAGEM.locais_salvos;
export const TRIP = PASSAGEM.tripulacoes;
export const LIMITE_EXPORTAR = PASSAGEM.exportar.limite_dias;

// a base do mapa tem 64 px por km (05-recursos/mapa/mapa.md): o raio em metros vira o raio do círculo na base
export const PX_POR_M = 64 / 1000;
export const raioNaBase = (m) => m * PX_POR_M;
export const naBase = (ponto) => (ponto ? P(ponto[0], ponto[1]) : null);

// ---------- os nomes ----------
// as UOs e as regionais que a base ainda não tem moram em tripulacoes._fora_da_base (divergencias.md)
const FORA = TRIP._fora_da_base;
const UOS_FORA = Object.fromEntries(FORA.uos.map((u) => [u.id, u]));
const REGIONAIS = Object.fromEntries(FORA.regionais.map((r) => [r.id, r]));
const PESSOAS_FORA = Object.fromEntries(FORA.pessoas.map((p) => [p.matricula, p]));
const ATIVOS_FORA = Object.fromEntries(FORA.ativos.map((a) => [a.codigo, a]));
export const nomeDaUo = (id) => UOS[id]?.nome ?? UOS_FORA[id]?.nome ?? id ?? MEIA;
export const nomeDaRegional = (id) => REGIONAIS[id]?.nome ?? id ?? MEIA;
export const nomeDaPessoa = (mat) => PESSOAS[mat]?.nome ?? PESSOAS_FORA[mat]?.nome ?? '';
export const ativoDe = (cod) => ATIVOS[cod] ?? ATIVOS_FORA[cod] ?? null;
// as iniciais do avatar da pessoa (CM, de Carla Menezes)
export const iniciais = (nome) => (nome || '').split(' ').filter(Boolean).map((p) => p[0]).slice(0, 2).join('').toUpperCase();
export const nomeDaRota = (cod) => (ROTAS[cod] ? `${cod} · ${ROTAS[cod].nome}` : cod ?? MEIA);

// ---------- a consulta ----------
// a abertura (R1, semente): a UO do usuário, o dia de hoje, o raio padrão, sem local; as horas do mock (06:00 a 11:20)
export function consultaDaAbertura() {
  return {
    uo: ABERTURA.uo,
    local: null,
    raio: ABERTURA.raio_m,
    di: ABERTURA.periodo.inicio.slice(0, 10),
    df: ABERTURA.periodo.fim.slice(0, 10),
    hi: ABERTURA.periodo.inicio.slice(11, 16),
    hf: ABERTURA.periodo.fim.slice(11, 16),
  };
}
const consultaDe = (c) => ({
  uo: c.uo,
  local: c.local ? { texto: c.local.texto, ponto: c.local.ponto, origem: 'busca' } : null,
  raio: c.raio_m,
  di: c.periodo.inicio.slice(0, 10),
  df: c.periodo.fim.slice(0, 10),
  hi: c.periodo.inicio.slice(11, 16),
  hf: c.periodo.fim.slice(11, 16),
});
export const consultaDoMock = () => consultaDe(CONSULTA);
export const consultaDaEdicao = () => consultaDe(EDICAO);
export const consultaSemPassagem = () => consultaDe(SEM_PASSAGEM);

// as horas vazias valem o dia inteiro (R2: são opcionais)
export const inicioDe = (c) => `${c.di}T${c.hi || '00:00'}`;
export const fimDe = (c) => `${c.df}T${c.hf || '23:59'}`;
export const umDia = (c) => c.di === c.df;

// o período no resumo e nas linhas (R4): de um dia, só as horas; de mais de um, a data junto da hora
export function textoDoPeriodo(c) {
  if (umDia(c)) return `${dataCurta(c.di)} · ${c.hi || '00:00'} a ${c.hf || '23:59'}`;
  return `${dataCurta(c.di)} ${c.hi || '00:00'} a ${dataCurta(c.df)} ${c.hf || '23:59'}`;
}
export const textoDoRaio = (m) => `${numero(m)}${NB}m`;

// a coordenada embaixo do endereço: a do ponto marcado, com quatro casas (R2)
export const textoDaCoordenada = (p) => `${p[0].toFixed(4)}, ${p[1].toFixed(4)}`;

// o resultado (R3, R10): as passagens do mock valem pro ponto da consulta do mock (o centro da A-02); a UO recorta pelos
// ativos dela (base.json) e o período recorta pela entrada. Outro ponto não tem passagem no mock: fica sem resultado.
// O raio não muda a lista (divergencias.md: "Aplicar com outro raio não muda a lista"; P-08, o mapa não conta distância).
const PONTO_DO_MOCK = naBase(CONSULTA.local.ponto);
export function pontoTemDado(ponto) {
  if (!ponto) return false;
  const [x, y] = naBase(ponto);
  // o mesmo lugar: dentro do raio da consulta do mock, em volta do cruzamento (só escolhe o dado, não vira número)
  return Math.hypot(x - PONTO_DO_MOCK[0], y - PONTO_DO_MOCK[1]) <= raioNaBase(CONSULTA.raio_m);
}
export function passagensDa(c) {
  if (!c?.local?.ponto || !pontoTemDado(c.local.ponto)) return [];
  const ini = inicioDe(c); const fim = fimDe(c);
  return PASSAGENS.filter((p) => ATIVOS[p.ativo]?.uo === c.uo && p.entrada.slice(0, 16) >= ini && p.entrada.slice(0, 16) <= fim);
}

// "3 ativos · V-008 duas vezes"
const VEZES = { 2: 'duas', 3: 'três', 4: 'quatro', 5: 'cinco', 6: 'seis', 7: 'sete', 8: 'oito', 9: 'nove', 10: 'dez' };
export function resumoDasPassagens(lista) {
  const n = {};
  for (const p of lista) n[p.ativo] = (n[p.ativo] || 0) + 1;
  const ativos = Object.keys(n);
  const repetidos = ativos.filter((a) => n[a] > 1).map((a) => `${a} ${VEZES[n[a]] || numero(n[a])} vezes`);
  return [`${ativos.length} ${ativos.length === 1 ? 'ativo' : 'ativos'}`, ...repetidos].join(' · ');
}
export const contaPassagens = (n) => `${n} ${n === 1 ? 'passagem' : 'passagens'}`;

// a hora na linha: só a hora no período de um dia; a data junto em mais de um (R4)
export const horaNaLinha = (iso, c) => (umDia(c) ? fHora(iso) : `${dataCurta(iso)} ${fHora(iso)}`);
// o tempo no raio: do campo em segundos (divergencias.md, aviso 11), com os espaços que não quebram, como o quadro
export const tempoNoRaio = (seg) => duracao(seg);
export const dentroHa = (seg) => `dentro há ${duracao(seg)}`.replace(/ /g, NB);

// a cor de série de cada ativo é a do quadro (divergencias.md, aviso 24)
export const corDaSerie = (s) => `var(--${s})`;

// os pinos de passagem: uma passagem por ponto de entrada; o mesmo ativo no mesmo ponto divide o pino (V-008 · 06:41 e 11:02)
export function pinosDas(lista, c) {
  const grupos = [];
  for (const p of lista) {
    const g = grupos.find((x) => x.ativo === p.ativo && x.ponto[0] === p.ponto_de_entrada[0] && x.ponto[1] === p.ponto_de_entrada[1]);
    if (g) g.passagens.push(p); else grupos.push({ ativo: p.ativo, serie: p.serie, ponto: p.ponto_de_entrada, passagens: [p] });
  }
  return grupos.map((g) => {
    const horas = g.passagens.map((p) => horaNaLinha(p.entrada, c));
    const juntas = horas.length === 1 ? horas[0] : `${horas.slice(0, -1).join(', ')} e ${horas[horas.length - 1]}`;
    return { ...g, chave: `${g.ativo}-${g.passagens[0].n}`, rotulo: `${g.ativo} · ${juntas}`, base: naBase(g.ponto) };
  });
}
// a pílula do rótulo no mapa: a largura que o gerador dos quadros dá (6,6 por letra e 16 de respiro)
export const larguraDaPilula = (txt) => [...txt].length * 6.6 + 16;

// os trajetos no mapa: um por ativo, o mais longo das passagens dele (o quadro desenha um só do V-008)
export function trajetosDas(lista) {
  const por = {};
  for (const p of lista) if (!por[p.ativo] || p.trajeto.length > por[p.ativo].trajeto.length) por[p.ativo] = p;
  return Object.values(por).map((p) => ({ ativo: p.ativo, serie: p.serie, pontos: p.trajeto.map(([a, b]) => P(a, b)) }));
}

// ---------- a passagem aberta (R5, C-224) ----------
// o trecho de 5 min antes da entrada a 5 min depois da saída, parado. A do V-022 tem o traçado do Replay; as outras, o
// trajeto delas com os marcos do mock (direção do Felipe, 30/11: toda passagem abre com os posicionamentos)
const comprimentos = (pts) => { const c = [0]; for (let i = 1; i < pts.length; i += 1) c.push(c[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return c; };
function pontoNoArco(pts, cum, d) {
  for (let i = 1; i < pts.length; i += 1) {
    if (cum[i] >= d) {
      const seg = cum[i] - cum[i - 1]; const u = seg ? (d - cum[i - 1]) / seg : 0;
      return { x: pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, y: pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u, i };
    }
  }
  const n = pts.length - 1; return { x: pts[n][0], y: pts[n][1], i: n };
}
// a hora de um ponto do trecho, interpolada pela distância entre os marcos (passagem.json, posicionamento_aberto._nota)
function horaNoArco(marcos, cum, d) {
  const seg = (iso) => { const [h, m, s] = iso.slice(11, 19).split(':').map(Number); return h * 3600 + m * 60 + (s || 0); };
  for (let k = 1; k < marcos.length; k += 1) {
    const a = cum[marcos[k - 1].indice]; const b = cum[marcos[k].indice];
    if (d <= b || k === marcos.length - 1) {
      const u = b > a ? Math.min(1, Math.max(0, (d - a) / (b - a))) : 0;
      const t = Math.round(seg(marcos[k - 1].data_hora) + (seg(marcos[k].data_hora) - seg(marcos[k - 1].data_hora)) * u);
      const hh = String(Math.floor(t / 3600)).padStart(2, '0'); const mm = String(Math.floor((t % 3600) / 60)).padStart(2, '0'); const ss = String(t % 60).padStart(2, '0');
      return `${marcos[0].data_hora.slice(0, 10)}T${hh}:${mm}:${ss}`;
    }
  }
  return marcos[marcos.length - 1].data_hora;
}

// a passagem aberta: o trecho (na base), as marcas de entrada e saída e as rodelas dos posicionamentos
export function trechoDa(p) {
  if (!p) return null;
  const temReplay = p.n === ABERTA.passagem && ABERTA.replay;
  const entrada = naBase(p.ponto_de_entrada);
  if (!temReplay) {
    // as outras passagens: o trajeto delas, com os marcos que o mock tira do próprio trajeto (passagem.json, passagens._nota)
    const pontos = p.trajeto.map(([a, b]) => P(a, b));
    const marcos = p.marcos || [];
    if (marcos.length < 2) return { pontos, entrada, saida: null, rodelas: [], comPosicionamento: false };
    const iSaida = marcos.find((m) => m.o_que.startsWith('saída'))?.indice;
    return { pontos, entrada, saida: iSaida != null ? pontos[iSaida] : null, marcos, cum: comprimentos(pontos), comPosicionamento: true };
  }
  const r = ABERTA.replay;
  const pontos = r.tracado.map(([a, b]) => P(a, b));
  const marcos = r.marcos;
  const iEntrada = marcos.find((m) => m.o_que.startsWith('entrada'))?.indice;
  const iSaida = marcos.find((m) => m.o_que.startsWith('saída'))?.indice;
  return {
    pontos,
    entrada: iEntrada != null ? pontos[iEntrada] : entrada,
    saida: iSaida != null ? pontos[iSaida] : null,
    marcos,
    cum: comprimentos(pontos),
    comPosicionamento: true,
  };
}

// as rodelas: um posicionamento a cada 27 da base ao longo do trecho, a partir de 13,5 (o passo dos quadros: uns 26 s a
// 59 km/h); a rodela que bateria numa marca (entrada, saída, o pino do ponto, as pílulas) fica de fora, como no quadro
export const PASSO_DA_RODELA = 27;
export function rodelasDo(trecho, obstaculos, z = 1) {
  if (!trecho?.comPosicionamento) return [];
  const { pontos, cum, marcos } = trecho;
  const total = cum[cum.length - 1];
  const out = [];
  const R = (7.25 + 2) / z; // o raio da rodela e a folga, na tela
  const bate = (x, y) => obstaculos.some((o) => {
    if (o.r != null) return Math.hypot(x - o.x, y - o.y) < o.r + R;
    const cx = Math.max(o.x0, Math.min(x, o.x1)); const cy = Math.max(o.y0, Math.min(y, o.y1));
    return Math.hypot(x - cx, y - cy) < R;
  });
  for (let d = PASSO_DA_RODELA / 2, k = 0; d <= total; d += PASSO_DA_RODELA, k += 1) {
    const { x, y, i } = pontoNoArco(pontos, cum, d);
    if (bate(x, y)) continue;
    const a = pontos[Math.max(0, i - 1)]; const b = pontos[i];
    const direcao = (Math.atan2(b[0] - a[0], -(b[1] - a[1])) * 180) / Math.PI;
    out.push({ k, x, y, direcao: Math.round(direcao), dataHora: horaNoArco(marcos, cum, d) });
  }
  return out;
}

// a entrada e a saída da passagem aberta no mapa: a pílula da entrada tem a largura do rótulo do pino (o quadro reaproveita
// a do V-022 · 08:03); a da saída fica embaixo à direita, 10 mais estreita (o desenho do quadro). Quando a pílula bateria
// na pílula dos metros do raio, no pino do ponto ou na outra pílula, ela troca de lado (o primeiro lado livre)
const caixaDaPilula = (x, y, lado, largura, z) => {
  const dx = lado === 'esq' ? -12 - largura : lado === 'baixo' ? 10 : 12; const dy = lado === 'baixo' ? 8 : -11;
  return [x + dx / z, y + dy / z, x + (dx + largura) / z, y + (dy + 22) / z];
};
const batem = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
export function marcasDa(p, trecho, centro, raio = null, z = 1) {
  if (!p || !trecho) return null;
  const ocupado = [];
  if (centro) {
    ocupado.push([centro[0] - 10 / z, centro[1] - 27 / z, centro[0] + 10 / z, centro[1]]);
    if (raio) {
      const r = raioNaBase(raio); const ax = centro[0] + r * Math.sin(Math.PI / 6); const ay = centro[1] - r * Math.cos(Math.PI / 6);
      ocupado.push([ax - 7.25 / z, ay - 7.25 / z, ax + (10 + larguraDaPilula(textoDoRaio(raio))) / z, ay + 11 / z]);
    }
  }
  const poe = (x, y, largura, lados) => {
    const lado = lados.find((l) => !ocupado.some((o) => batem(o, caixaDaPilula(x, y, l, largura, z)))) || lados[0];
    ocupado.push(caixaDaPilula(x, y, lado, largura, z));
    return lado;
  };
  const ladoNatural = centro && trecho.entrada[0] - centro[0] < -8 ? 'esq' : 'dir';
  const larguraE = larguraDaPilula(`${p.ativo} · ${fHora(p.entrada)}`);
  const ladoE = poe(trecho.entrada[0], trecho.entrada[1], larguraE, [ladoNatural, ladoNatural === 'esq' ? 'dir' : 'esq', 'baixo']);
  const entrada = { x: trecho.entrada[0], y: trecho.entrada[1], texto: `Entrada · ${fHora(p.entrada)}`, largura: larguraE, lado: ladoE };
  let saida = null;
  if (trecho.saida && p.saida) {
    const larguraS = larguraDaPilula(`Saída · ${fHora(p.saida)}`) - 10;
    const ladoS = poe(trecho.saida[0], trecho.saida[1], larguraS, ['baixo', 'dir', 'esq']);
    saida = { x: trecho.saida[0], y: trecho.saida[1], texto: `Saída · ${fHora(p.saida)}`, largura: larguraS, lado: ladoS };
  }
  return { entrada, saida };
}
// as rodelas desviam das marcas: a entrada, a saída, as pílulas delas, o pino do ponto e a alça do raio com os metros
export function rodelasDaPassagem(trecho, marcas, centro, raio, z = 1) {
  if (!trecho?.comPosicionamento) return [];
  const obs = [];
  const pil = (mk) => {
    const dx = mk.lado === 'esq' ? -12 - mk.largura : mk.lado === 'baixo' ? 10 : 12; const dy = mk.lado === 'baixo' ? 8 : -11;
    obs.push({ x: mk.x, y: mk.y, r: 6.5 / z });
    obs.push({ x0: mk.x + dx / z, y0: mk.y + dy / z, x1: mk.x + (dx + mk.largura) / z, y1: mk.y + (dy + 22) / z });
  };
  if (marcas?.entrada) pil(marcas.entrada);
  if (marcas?.saida) pil(marcas.saida);
  if (centro) {
    obs.push({ x0: centro[0] - 10 / z, y0: centro[1] - 27 / z, x1: centro[0] + 10 / z, y1: centro[1] });
    const r = raioNaBase(raio); const ax = centro[0] + r * Math.sin(Math.PI / 6); const ay = centro[1] - r * Math.cos(Math.PI / 6);
    obs.push({ x: ax, y: ay, r: 7.25 / z });
    obs.push({ x0: ax + 10 / z, y0: ay - 11 / z, x1: ax + (10 + larguraDaPilula(textoDoRaio(raio))) / z, y1: ay + 11 / z });
  }
  return rodelasDo(trecho, obs, z);
}

// ---------- os favoritos e os locais salvos ----------
export const favoritosDaAbertura = () => FAVORITOS.itens.filter((f) => f.nome !== FAVORITOS.salvo_no_quadro).map((f) => ({ ...f }));
export const favoritosDoQuadro = () => FAVORITOS.itens.map((f) => ({ ...f }));
export const textoDoFavorito = (f) => `${f.nome} · ${textoDoRaio(f.raio_m)}`;

export const TIPOS = Object.fromEntries(LOCAIS.tipos.map((t) => [t.id, t]));
export const GRUPOS = LOCAIS.grupos;
export const STATUS = Object.fromEntries(LOCAIS.status.map((s) => [s.id, s]));
export const locaisDaAbertura = () => LOCAIS.itens.map((l) => ({ ...l }));
// a etiqueta do tipo, na cor do quadro: ponto de operação em info, residência em aviso, o resto neutro
export const CLASSE_DO_TIPO = { ponto_de_operacao: 'inf', residencia_de_colaborador: 'wrn' };
// a lista do campo: só os ativos da UO, os da operação e depois as residências (T07-07); a residência mostra a pessoa
export function listaDaUo(locais, uo) {
  const da = locais.filter((l) => l.uo === uo && l.status === 'ativo');
  return GRUPOS.map((g) => ({ ...g, itens: da.filter((l) => TIPOS[l.tipo]?.grupo === g.id) })).filter((g) => g.itens.length);
}
export const nomeNaLista = (l) => (l.pessoa ? `${l.pessoa} - ${nomeDaPessoa(l.pessoa)}` : l.nome);
export const contaLocais = (n, uo) => `${n} ${n === 1 ? 'local salvo' : 'locais salvos'} do ${nomeDaUo(uo)}`;
export const rodapeDosLocais = (locais) => {
  const ativos = locais.filter((l) => l.status === 'ativo').length;
  return `${locais.length} ${locais.length === 1 ? 'local' : 'locais'} · ${ativos} ${ativos === 1 ? 'ativo' : 'ativos'}`;
};

// os endereços que o mock conhece, pra busca (P-13, sem serviço de fora): o local da consulta, os locais das rotas e as UOs
export const ENDERECOS = [
  { texto: CONSULTA.local.texto, sub: 'cruzamento', ponto: CONSULTA.local.ponto },
  ...MOCK.rotas.rotas.flatMap((r) => (r.locais || []).filter((l) => l.ponto).map((l) => ({ texto: `${l.endereco} · ${l.bairro}`, sub: l.cliente, ponto: l.ponto }))),
  ...MOCK.base.uos.map((u) => ({ texto: u.nome, sub: 'UO', ponto: u.ponto })),
].filter((e, i, arr) => arr.findIndex((x) => x.texto === e.texto) === i);

// ---------- Tripulações (C-166) ----------
export const PERIODO_TRIP = { ini: TRIP.abertura.periodo.inicio, fim: TRIP.abertura.periodo.fim };
export const LIMITE_TRIP = MOCK.relatorios.relatorios.find((r) => r.id === 'controle-de-tripulacoes')?.limite?.dias ?? 31;
export const OCORRENCIAS = TRIP.ocorrencias;
const doCampo = (l, k) => l[k] ?? l._fora_da_base?.[k] ?? null;
export const ativoDaLinha = (l) => doCampo(l, 'ativo');
export const motoristaDaLinha = (l) => doCampo(l, 'motorista');
export const auxiliarDaLinha = (l) => doCampo(l, 'auxiliar');
export const rotaDaLinha = (l) => doCampo(l, 'rota');
export const temOcorrencia = (l) => !!(l.paradas_em_residencia || l.desvios_de_rota || l.devolucoes_por_falta_de_tempo);
export const OPCOES_UO_TRIP = [...new Set(TRIP.linhas.map((l) => l.uo))].map((id) => ({ valor: id, rotulo: nomeDaUo(id) }));
export const OPCOES_ATIVO_TRIP = TRIP.linhas.map(ativoDaLinha).filter(Boolean).map((cod) => {
  const a = ativoDe(cod);
  return { valor: cod, rotulo: a ? `${a.codigo} | ${a.placa} | ${a.modelo} - ${a.ano}` : cod, chip: cod };
});
export const OPCOES_OCORRENCIA = OCORRENCIAS.map((o) => ({ valor: o.id, rotulo: o.rotulo }));
export const mesmoPeriodo = (a, b) => !!a && !!b && a.ini === b.ini && a.fim === b.fim;

// as linhas do recorte: a UO, o ativo e o com ocorrência recortam; o período que o mock não tem fica sem linha (como a T11)
export function linhasDoRecorte({ uo, periodo, ativos, com }) {
  if (!periodo || !mesmoPeriodo(periodo, PERIODO_TRIP)) return [];
  return TRIP.linhas.filter((l) => (!uo || l.uo === uo)
    && (!ativos?.length || ativos.includes(ativoDaLinha(l)))
    && (!com?.length || com.some((id) => l[id])));
}
// os quatro números: do mock com a aba inteira; recortado, a soma das linhas (o resumo fecha com elas), e o custo com o
// preço do diesel que vale até decidir (ate_decidir)
export function numerosDas(linhas, inteira) {
  if (inteira) return TRIP.resumo;
  const soma = (f) => linhas.reduce((s, l) => s + (f(l) || 0), 0);
  const diesel = Math.round(soma((l) => l.diesel_l) * 10) / 10;
  return {
    paradas_em_residencia: soma((l) => l.paradas_em_residencia?.quantidade),
    parado_em_residencia_min: soma((l) => l.paradas_em_residencia?.parado_min),
    desvios_de_rota: soma((l) => l.desvios_de_rota?.quantidade),
    fora_do_tracado_min: soma((l) => l.desvios_de_rota?.fora_min),
    devolucoes_por_falta_de_tempo: soma((l) => l.devolucoes_por_falta_de_tempo),
    motor_ocioso_min: soma((l) => l.motor_ocioso_min),
    diesel_l: diesel,
    custo_estimado: Math.round(diesel * TRIP.ate_decidir.diesel_reais_por_l * 100) / 100,
  };
}
export const litros = (v) => `${numero(v, 1)}${NB}L`;
export const minutos = (v) => `${numero(v)}${NB}min`;
export const qtdMin = (o, k) => (o ? `${o.quantidade} · ${o[k]} min` : null);
export const contaTripulacoes = (n) => `${n} ${n === 1 ? 'tripulação' : 'tripulações'}`;

// a linha do tempo do veículo: só a linha 1 tem o dia montado (T07-11); as outras abrem com a meia-risca (D 28/11)
export const LINHA_DO_TEMPO = TRIP.linha_do_tempo;
export const COR_DO_EVENTO = {
  saida_da_uo: 'var(--success)', inicio_das_entregas: 'var(--success)', entrada_em_residencia: 'var(--destructive)',
  saida_da_residencia: 'var(--neutral-dot)', desvio_de_rota: 'var(--warning)', devolucao_por_falta_de_tempo: 'var(--destructive)',
  retorno_a_uo: 'var(--neutral-dot)',
};
export const viagemDaLinhaDoTempo = (lt) => { const [d, r] = lt.viagem.split('/'); return `${r} · ${fData(d)}`; };

// o período padrão do Exportar de Tripulações e o texto do período no endereço
export const dePeriodo = (s) => { if (s === 'nenhum') return null; if (!s) return undefined; const [ini, fim] = s.split('~'); return { ini, fim }; };
export const paraPeriodo = (p) => (p ? `${p.ini}~${p.fim}` : 'nenhum');
export { somaDias };
