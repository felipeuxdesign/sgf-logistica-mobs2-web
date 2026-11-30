// O dado da T05 · Ao vivo, todo tirado do mock (04-dados/mock/aovivo.json, base.json, rotas.json, viagens.json,
// alertas.json e o caso frota-de-24-ativos de volume.json). Aqui só se escolhe e se formata: nenhum número é inventado.
// A linha de baixo de cada ativo segue a receita de 04-dados/mock/_notas/mapas.md (Como ler, 3).
import { MOCK, ATIVOS, UOS, PESSOAS, ROTAS, casoDeVolume, tracadoPrevisto } from '../../dados/mock.js';
import { P } from '../../mapa/geometria.js';
import { HOJE, ONTEM, AGORA, minutos } from '../../simulacao/relogio.js';
import { MEIA, NB, numero, dataCurta, faixa as fFaixa, conta } from '../../dados/formatos.js';

export const AV = MOCK.aovivo;
const VOL = casoDeVolume('frota-de-24-ativos');
const ALERTAS = Object.fromEntries(MOCK.alertas.alertas.map((a) => [a.id, a]));
const TIPOS_DE_ALERTA = Object.fromEntries(MOCK.alertas.tipos.map((t) => [t.id, t]));
const VIAGENS_DE_HOJE = Object.fromEntries(MOCK.viagens.viagens.filter((v) => v.dia === HOJE).map((v) => [v.rota, v]));

export const LISTA_UOS = MOCK.base.uos; // na ordem do cadastro
export const UO_SUGERIDA = AV.abertura.uo_sugerida;
export const UCS = MOCK.base.ucs;
export const INTERVALO_S = AV.atualizacao.intervalo_s; // 30

// a frota da UC: os 10 do mock e, com o caso de volume ligado, os 14 a mais, todos no pátio (P-18)
export function frotaDe(volume) {
  const ativos = volume ? [...AV.ativos, ...VOL.aovivo_a_mais] : AV.ativos;
  const contagem = volume ? VOL.contagem : AV.contagem;
  return { ativos, contagem, porCod: Object.fromEntries(ativos.map((a) => [a.ativo, a])), total: ativos.length };
}

// ---------- os grupos do painel ----------
export function gruposPorUo(frota) {
  return LISTA_UOS.map((uo) => {
    const c = frota.contagem.find((x) => x.uo === uo.id);
    const ativos = frota.ativos.filter((a) => a.uo === uo.id).map((a) => a.ativo);
    return { id: uo.id, tipo: 'uo', nome: uo.nome, sub: `${conta(c.ativos, 'ativo', 'ativos')} · ${c.ignicao_ligada} com ignição ligada`, n: c.ativos, ativos };
  });
}
export function gruposPorRota(frota, volume) {
  const g = AV.por_rota.escalas.map((e) => ({
    id: e.rota, tipo: 'rota', escala: e.escala, nome: `${e.rota} · ${ROTAS[e.rota]?.nome ?? ''}`, faixa: fFaixa(e.faixa[0], e.faixa[1]),
    motorista: e.motorista, n: e.ativos.length, ativos: e.ativos.slice(),
  }));
  // os 14 do caso de volume não têm escala hoje: entram no Fora de escala
  const fora = [...AV.por_rota.fora_de_escala, ...(volume ? VOL.aovivo_a_mais.map((a) => a.ativo) : [])];
  g.push({ id: 'fora-de-escala', tipo: 'fora', nome: 'Fora de escala', sub: `${conta(fora.length, 'ativo', 'ativos')} sem rota hoje`, n: fora.length, ativos: fora });
  return g;
}

// ---------- o ativo, como o painel e o cartão escrevem ----------
export const ESTADO = { ligada: 'ok', desligada: 'alerta', sem_comunicacao: 'neutro' };
export const COR_DO_ESTADO = { ok: 'var(--success)', alerta: 'var(--warning)', neutro: 'var(--neutral-dot)' };
export const estadoDe = (a) => ESTADO[a.ignicao] || 'neutro';
const STATUS_DA_ESCALA = { nao_iniciada: 'não iniciada', em_andamento: 'em andamento', concluida: 'concluída', estourou_horario: 'estourou horário', nao_finalizada: 'não finalizada', cancelada: 'cancelada' };

// "há" a partir do relógio fixo (P-02): 8 s, 15 min, 3 h
const SEG_AGORA = minutos(AGORA) * 60;
function segundosDesde(iso) {
  if (!iso) return null;
  const dia = iso.slice(0, 10);
  const [h, m, s = 0] = iso.slice(11).split(':').map(Number);
  const dias = dia === HOJE ? 0 : dia === ONTEM ? 1 : null;
  if (dias == null) return null;
  return SEG_AGORA + dias * 86400 - (h * 3600 + m * 60 + s);
}
export function haQuanto(seg) {
  if (seg == null) return null;
  if (seg < 60) return `${seg}${NB}s`;
  const min = Math.floor(seg / 60);
  if (min < 60) return `${min}${NB}min`;
  const h = Math.floor(min / 60); const r = min % 60;
  return r ? `${h}${NB}h ${String(r).padStart(2, '0')}${NB}min` : `${h}${NB}h`;
}

// a linha de baixo do painel (R-014 · 78% · 38 km/h, parado há 15 min, fora de escala · 17 km/h, sem sinal há 3 h...)
export function linhaDeBaixo(a) {
  switch (a.linha_de_baixo) {
    case 'em_rota': {
      const pct = a.progresso ? `${Math.round((a.progresso.feitas / a.progresso.previstas) * 100)}%` : null;
      const fim = a.parado_desde ? `parado há ${haQuanto(segundosDesde(a.parado_desde))}` : (a.velocidade != null ? `${a.velocidade}${NB}km/h` : null);
      return [a.rota, pct, fim].filter(Boolean).join(' · ');
    }
    case 'fora_de_escala': return ['fora de escala', a.velocidade != null ? `${a.velocidade}${NB}km/h` : null].filter(Boolean).join(' · ');
    case 'sem_sinal': return `sem sinal há ${haQuanto(segundosDesde(a.posicao_em))}`;
    case 'na_uo': return a.escala ? `na UO · ${a.rota} ${STATUS_DA_ESCALA[a.status_da_escala] ?? ''}`.trim() : 'na UO · ignição desligada';
    default: return '';
  }
}

export function cadastro(cod) {
  const c = ATIVOS[cod];
  return c ? { cod, placa: c.placa, modelo: `${c.modelo} - ${c.ano}`, nomeModelo: c.modelo, ano: c.ano } : { cod, placa: '', modelo: '' };
}
export const nomeDaPessoa = (mat) => (mat ? PESSOAS[mat]?.nome ?? null : null);
export const iniciais = (nome) => (nome ? nome.split(' ').filter(Boolean).map((p) => p[0]).slice(0, 2).join('').toUpperCase() : MEIA);

// o texto da busca de cada ativo: código, placa, modelo, motorista e matrícula (C-05)
export function textoDeBusca(a) {
  const c = cadastro(a.ativo);
  return [a.ativo, c.placa, c.nomeModelo, c.ano, a.motorista, nomeDaPessoa(a.motorista), a.rota].filter(Boolean).join(' ');
}

// o cartão do ativo (T05-02): o que o mock não tem fica com a meia-risca (04-dados/divergencias.md)
export function cartaoDe(a) {
  const c = cadastro(a.ativo);
  const nome = nomeDaPessoa(a.motorista);
  const seg = segundosDesde(a.posicao_em);
  const quando = a.posicao_em ? `${dataCurta(a.posicao_em)} às ${a.posicao_em.slice(11, 16)}${seg != null ? ` · há ${haQuanto(seg)}` : ''}` : MEIA;
  return {
    cod: a.ativo, placa: c.placa, modelo: c.modelo,
    motorista: a.motorista, nome, iniciais: iniciais(nome),
    logado: a.logado_no_app, logadoDesde: a.logado_desde,
    estado: estadoDe(a), ignicao: a.ignicao,
    rota: a.rota, foraDeEscala: a.fora_de_escala,
    linhas: [
      ['Onde', a.endereco ?? MEIA],
      ['Etapa', a.etapa === 'entregas' ? 'Em entregas' : MEIA],
      ['Velocidade', a.velocidade != null ? `${a.velocidade}${NB}km/h` : MEIA],
      ['Hodômetro', a.hodometro != null ? `${numero(a.hodometro)}${NB}km` : MEIA],
      ['Progresso', a.progresso ? `${a.progresso.feitas} de ${a.progresso.previstas} entregas` : MEIA],
      ['Próxima parada', a.proxima_parada ? `${a.proxima_parada.n} · ${a.proxima_parada.nome}` : MEIA],
      ['Pontualidade', a.pontualidade ? `${a.pontualidade.atraso_min}${NB}min atrasado` : MEIA, a.pontualidade && a.pontualidade.atraso_min > 0 ? 'atraso' : null],
      ['Data e hora', quando],
    ],
    viagem: a.rota ? VIAGENS_DE_HOJE[a.rota]?.id ?? null : null,
    alertas: (a.alertas_nao_tratados || []).map((id) => ALERTAS[id]).filter(Boolean),
  };
}

// o texto de cada alerta não tratado (a dica do selo e a linha do cartão): o tipo e a hora do início
export const textoDoAlerta = (al) => `${TIPOS_DE_ALERTA[al.tipo]?.nome_curto ?? ''} às ${al.inicio.slice(11, 16)}`;

// ---------- o mapa ----------
export const pontoDe = (a) => P(a.posicao[0], a.posicao[1]);
export const pontoDaUo = (uo) => P(uo.ponto[0], uo.ponto[1]);

// a rota marcada (R-014 do V-014): o percorrido, da saída da UO até agora (o trecho até a 1ª entrega, que é km ocioso, sai
// sólido como o resto desde 02/12), e o previsto inteiro, a rota do cadastro, a mesma do Replay e da Gestão de viagens
// (direção do Felipe, 02/12; até ali era só da próxima parada em diante, com a volta)
const RM = AV.rota_marcada;
const PLANO = tracadoPrevisto(RM.rota);
const ESTADO_DA_PARADA = { entregue: 'ok', nao_entregue: 'erro', proxima: 'proxima', fora_da_janela: 'janela', pendente: 'pendente' };
export const ROTA_MARCADA = {
  escala: RM.escala, rota: RM.rota, ativo: RM.ativo,
  ocioso: RM.ocioso.map(([la, lo]) => P(la, lo)),
  realizado: RM.realizado.map(([la, lo]) => P(la, lo)),
  previsto: (PLANO || [...RM.previsto, ...RM.previsto_retorno.slice(1)]).map(([la, lo]) => P(la, lo)),
  paradas: RM.paradas.map((p) => {
    const v = VIAGENS_DE_HOJE[RM.rota]?.paradas.find((q) => q.numero === p.n);
    // o ponto com as 6 casas de viagens.json quando ele tem (o mesmo ponto; 04-dados/divergencias.md, aviso 3)
    const pt = v?.ponto || p.ponto;
    return { n: p.n, ponto: P(pt[0], pt[1]), estado: ESTADO_DA_PARADA[p.estado] || 'pendente', status: p.estado, local: v?.local ?? null, endereco: v?.endereco ?? null, janela: v?.janela ?? null, previsto: v?.previsto ?? null, realizado: v?.realizado ?? null, estimativa: v?.estimativa ?? null };
  }),
};
export const ROTULO_DA_PARADA = { entregue: 'Entregue', nao_entregue: 'Não entregue', proxima: 'Próxima', fora_da_janela: 'Fora da janela', pendente: 'Pendente' };
export const CLASSE_DA_PARADA = { entregue: 'suc', nao_entregue: 'dst', proxima: 'pri', fora_da_janela: 'dst', pendente: '' };

// o trecho que o ativo anda a cada 30 s (P-09): só quem tem trecho_seguinte no mock (o V-014, até antes da parada 9)
export function trechoDe(a) { return a.trecho_seguinte ? a.trecho_seguinte.pontos.map(([la, lo]) => P(la, lo)) : null; }

// o Painel do CD (T05-04): quem sai do pátio hoje, o resto do pátio pelo código
const STATUS_DE_SAIDA = { no_horario: ['No horário', 'suc'], atrasado: ['Atrasado', 'dst'] };
function desde(iso) {
  if (!iso) return MEIA;
  const dia = iso.slice(0, 10); const h = iso.slice(11, 16);
  if (dia === HOJE) return `hoje às ${h}`;
  if (dia === ONTEM) return `ontem às ${h}`;
  return `${dataCurta(iso)} às ${h}`;
}
const juntaComE = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e${NB}${xs[xs.length - 1]}`);
export function painelDoCd(uo) {
  const p = AV.painel_do_cd.uos.find((x) => x.uo === uo);
  if (!p) return { saem: [], patio: '' };
  // passou da saída e segue no pátio: Atrasado, e sobe pro topo (R4)
  const saem = p.saem_hoje.map((s) => {
    const c = cadastro(s.ativo);
    const [rotulo, classe] = STATUS_DE_SAIDA[s.status] || [s.status, ''];
    return { cod: s.ativo, placa: c.placa, linha: `${c.modelo} · ${s.rota} · saída prevista ${s.saida_prevista}`, motorista: s.motorista, nome: nomeDaPessoa(s.motorista), logado: s.logado_no_app, desde: `No pátio desde ${desde(s.no_patio_desde)}`, rotulo, classe, atrasado: s.status === 'atrasado' };
  }).sort((a, b) => Number(b.atrasado) - Number(a.atrasado));
  const patio = p.tambem_no_patio.length ? `Também no pátio, sem escala hoje: ${juntaComE(p.tambem_no_patio)}.` : '';
  return { saem, patio };
}

// as camadas (T05-05) e o que cada uma tira do mapa e da legenda (R5)
export const CAMADAS = AV.camadas;
export const camadasIniciais = () => Object.fromEntries(CAMADAS.itens.map((c) => [c.id, c.ligada]));

// as áreas de alerta (camada Áreas de alerta): as ativas que têm forma no mock (areas.json)
export const AREAS_DE_ALERTA = MOCK.areas.areas
  .filter((a) => a.status === 'ativa' && a.forma && ((a.forma.tipo === 'poligono' && a.forma.pontos?.length) || (a.forma.tipo === 'raio' && a.forma.centro)))
  .map((a) => (a.forma.tipo === 'raio'
    ? { codigo: a.codigo, nome: a.nome, uso: a.uso, centro: P(a.forma.centro[0], a.forma.centro[1]), raio: (a.forma.raio_m / 1000) * 64 }
    : { codigo: a.codigo, nome: a.nome, uso: a.uso, pontos: a.forma.pontos.map(([la, lo]) => P(la, lo)) }));

// a contagem do mapa: o que está marcado, pelo estado da ignição (R1)
export function contagemDe(ativos) {
  const c = { n: ativos.length, ligada: 0, desligada: 0, sem: 0 };
  for (const a of ativos) { if (a.ignicao === 'ligada') c.ligada += 1; else if (a.ignicao === 'desligada') c.desligada += 1; else c.sem += 1; }
  return c;
}
export const ultimaPosicao = AV.sem_atualizacao.ultima; // 11:18
export const minutosSemAtualizacao = minutos(AGORA) - minutos(AV.sem_atualizacao.ultima); // 2
export const nomeDaUo = (id) => UOS[id]?.nome ?? id;
