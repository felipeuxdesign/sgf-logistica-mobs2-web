// O dado da T01 · Áreas (04-dados/mock/areas.json, base.json, parametros.json e os casos): cada texto que a lista, o mapa,
// o painel e o assistente mostram sai daqui, pela mesma função em todo lugar. Nenhum número é escrito à mão.
import { MOCK, UOS, ATIVOS, PESSOAS, USUARIOS, casoDeVolume, copia } from '../../dados/mock.js';
import { P, PP } from '../../mapa/geometria.js';
import { numero, data as fData } from '../../dados/formatos.js';
import { ROTULO_DIA, textoDosDias } from '../../dados/dias.js';

export const DADO = MOCK.areas;
export const NOVA = DADO.nova_area;
export const VOLUME = casoDeVolume('uc-com-18-areas');
export const ATALHOS = DADO.atalhos_de_regra;
export const AGRUPAR = DADO.opcoes_de_envio.agrupar_repeticoes_s;
export const NOTIF = MOCK.parametros.notificacoes;
export const SEVERIDADES = MOCK.alertas.severidades;
export const ORDEM_MODELOS = MOCK.parametros.modelos_de_ativo.ordem_dos_modelos;

// as áreas com que a tela nasce: o mock do dia, o caso sem área (T01-07) ou o de volume (T01-09, T01-10)
export function areasDoCaso(caso) {
  if (caso === 'vazio') return [];
  if (caso === 'volume') return copia([...DADO.areas, ...VOLUME.areas_a_mais]);
  return copia(DADO.areas);
}

// ---------- os textos da lista (textos.md, T01-00) ----------
export const nomeCompleto = (a) => (a.complemento ? `${a.nome} · ${a.complemento}` : a.nome);
export const rotuloDaLinha = (a) => `${a.codigo} · ${nomeCompleto(a)}`;
// no mapa o rótulo leva código e nome (sem o complemento), e o rascunho diz que é rascunho (folha 12)
export const rotuloNoMapa = (a) => `${a.codigo} · ${a.nome}${a.status === 'rascunho' ? ' · rascunho' : ''}`;
export const textoUso = (uso) => (uso === 'operacao' ? 'Área de operação' : 'Área proibida');
export const gatilho = (uso) => (uso === 'operacao' ? 'Alerta ao sair' : 'Alerta ao entrar');
export const km2 = (v) => `${numero(v, 1)} km²`;
export const m = (v) => `${numero(v, 0)} m`;

export function textoForma(a, { versao = true } = {}) {
  const f = a.forma || {};
  const base = f.tipo === 'raio' ? `Raio · ${m(f.raio_m)}` : `Polígono · ${km2(f.area_km2)}`;
  return versao ? `${base} · versão ${a.versao}` : base;
}
export const ativosDoLote = (l) => (l.ativos ? l.ativos.length : (l.ativos_qtd ?? 0));
export const totalDeAtivos = (a) => (a.lotes || []).reduce((s, l) => s + ativosDoLote(l), 0);
export function textoAtivos(a) {
  const nl = (a.lotes || []).length;
  if (!nl) return 'sem ativos';
  const na = totalDeAtivos(a);
  return `${na} ${na === 1 ? 'ativo' : 'ativos'} em ${nl} ${nl === 1 ? 'lote' : 'lotes'}`;
}
export const STATUS = { ativa: 'Ativa', rascunho: 'Rascunho', vigencia_vencida: 'Vigência vencida', inativa: 'Inativa' };
export const naoAlerta = (a) => a.status === 'rascunho' || a.status === 'inativa';
export function textoHoje(a) {
  if (naoAlerta(a)) return 'não alerta';
  if (a.status === 'vigencia_vencida') return `desde ${fData(a.vigencia?.fim)}`;
  const h = a.hoje || {};
  if (a.uso === 'operacao') {
    const n = h.saidas ?? 0;
    return n ? `${n} ${n === 1 ? 'saída' : 'saídas'} hoje` : 'nenhuma saída hoje';
  }
  const n = h.entradas ?? 0;
  return n ? `${n} ${n === 1 ? 'entrada' : 'entradas'} hoje` : 'nenhuma entrada hoje';
}
// a bolinha do status (P1): o sinal na cor cheia; o rascunho é o anel neutro; a inativa, a bolinha neutra (D · 4)
export const corDoStatus = (s) => ({ ativa: 'var(--success)', vigencia_vencida: 'var(--warning)', inativa: 'var(--neutral-dot)' }[s] || null);
export const nomeDaUo = (id) => UOS[id]?.nome ?? '';
export const rotuloDoGrupo = (uo, n) => `${nomeDaUo(uo)} · ${n} ${n === 1 ? 'área' : 'áreas'}`;

// ---------- o painel (T01-01) ----------
export function textoVigencia(a) {
  const v = a.vigencia;
  if (!v) return null;
  if (v.inicio && !v.fim) return `desde ${fData(v.inicio)}`;
  if (v.fim && !v.inicio) return `até ${fData(v.fim)}`;
  if (v.inicio && v.fim) return `${fData(v.inicio)} a ${fData(v.fim)}`;
  return null;
}
export function textoLotes(a) {
  const nl = (a.lotes || []).length;
  if (!nl) return null;
  const na = totalDeAtivos(a);
  return `${nl} ${nl === 1 ? 'lote' : 'lotes'} · ${na} ${na === 1 ? 'ativo' : 'ativos'}`;
}
export function textoCanais(canais) {
  if (!canais?.length) return null;
  const n = canais.map((c) => (c === 'whatsapp' ? 'WhatsApp' : 'e-mail'));
  return n.length === 2 ? `${n[0]} e ${n[1]}` : n[0].charAt(0).toUpperCase() + n[0].slice(1);
}
export const juntaE = (xs) => (xs.length <= 1 ? (xs[0] || '') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);

// ---------- os destinatários (parametros.json, notificacoes.contatos; base.json) ----------
export function contato(id) {
  const c = NOTIF.contatos.find((x) => x.id === id) || { id };
  const u = c.usuario ? USUARIOS[c.usuario] : USUARIOS[id];
  const p = c.pessoa ? PESSOAS[c.pessoa] : null;
  const nome = c.nome || u?.nome || p?.nome || id;
  return {
    id, nome,
    telefone: c.telefone !== undefined ? c.telefone : (u?.telefone ?? p?.telefone ?? null),
    email: c.email !== undefined ? c.email : (u?.email ?? p?.email ?? null),
    optin: c.optin_whatsapp ?? null,
  };
}
export const iniciais = (nome) => nome.split(' ').filter(Boolean).map((x) => x[0]).filter((x) => x === x.toUpperCase()).slice(0, 2).join('').toUpperCase();
export const nomesDosDestinatarios = (pessoas) => juntaE(pessoas.map((p) => (typeof p === 'string' ? contato(p).nome : p.nome)));

// ---------- os ativos (base.json; o motorista vem do mock do passo 2) ----------
export function linhaDoAtivo(cod) {
  const a = ATIVOS[cod];
  return a ? `${a.codigo} | ${a.placa} | ${a.modelo} - ${a.ano}` : cod;
}
// os dias da semana são a peça comum (src/dados/dias.js), com o domingo primeiro, como o calendário (01/12)
export { DIAS_DA_SEMANA } from '../../dados/dias.js';
export const NOMES_DIAS = ROTULO_DIA;
// "seg a sex", "sáb", "todos os dias" (a regra do lote no cartão, folha 15); sem dia marcado e o dia inteiro, todos os dias
export function textoDias(dias, diaInteiro) {
  if (!dias || !dias.length) return diaInteiro ? 'todos os dias' : null;
  return textoDosDias(dias);
}
export const minDaTolerancia = (s) => Math.round((s ?? 0) / 60);
export function textoRegraDoLote(l) {
  const partes = [`${ativosDoLote(l)} ${ativosDoLote(l) === 1 ? 'ativo' : 'ativos'}`];
  const d = textoDias(l.dias, l.dia_inteiro);
  if (d) partes.push(d);
  if (l.dia_inteiro) partes.push('24h');
  else if (l.das && l.ate) partes.push(`${l.das}–${l.ate}`);
  if (l.tolerancia_s != null) partes.push(`tolerância ${minDaTolerancia(l.tolerancia_s)} min`);
  return partes.join(' · ');
}
export const textoSeveridade = (s) => SEVERIDADES?.find?.((x) => x.id === s)?.nome ?? { alta: 'Alta', media: 'Média', baixa: 'Baixa' }[s] ?? s;
export const classeSeveridade = (s) => ({ alta: 'dst', media: 'wrn', baixa: 'inf' }[s] || '');

// ---------- a forma na base do mapa ----------
// polígono: os pontos na base; raio: o centro e o raio em px (64 px por km); sem forma no mock, null (divergencias.md)
export function formaNaBase(forma) {
  if (!forma) return null;
  if (forma.tipo === 'raio') {
    if (!forma.centro) return null;
    return { tipo: 'raio', c: P(forma.centro[0], forma.centro[1]), r: (forma.raio_m * 64) / 1000 };
  }
  if (!forma.pontos || forma.pontos.length < 3) return null;
  return { tipo: 'poligono', pts: PP(forma.pontos) };
}
export function caixaDaForma(fb) {
  if (!fb) return null;
  if (fb.tipo === 'raio') return [fb.c[0] - fb.r, fb.c[1] - fb.r, fb.c[0] + fb.r, fb.c[1] + fb.r];
  const xs = fb.pts.map((p) => p[0]); const ys = fb.pts.map((p) => p[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

// ---------- o rótulo da área no mapa (folha 12) ----------
// A pílula de 22 com código e nome; a largura é a do gerador do canvas (6,6 por letra e 16 de respiro). Fica em cima da
// forma, ou embaixo nas áreas que os quadros desenham embaixo (T01-00, T01-09); quando o lado dela bate numa peça do mapa
// (a faixa do Editar forma, T01-06), vai pro outro lado. Com o centro dentro da vista, não passa da borda (8 de folga).
export const LADO_DO_ROTULO = { 'A-03': 'baixo', 'A-05': 'baixo', 'A-07': 'baixo' };
export const larguraDoRotulo = (txt) => [...txt].length * 6.6 + 16;
export function rotuloDaForma(fb, texto, lado, z = 1) {
  const w = larguraDoRotulo(texto);
  const [, y0, , y1] = caixaDaForma(fb);
  const x = fb.tipo === 'raio' ? fb.c[0] : fb.pts.reduce((s, p) => s + p[0], 0) / fb.pts.length;
  // a linha de base do texto fica 15 abaixo do topo da pílula; embaixo, a pílula fica a 7 da forma; em cima, a 3
  // (a 5 no círculo e no lado trocado). O vão é de tela: com zoom, a conta divide por ele, e a pílula não cresce
  let y;
  if (lado === 'baixo') y = y1 + (7 + 15) / z;
  else if (lado === 'cima-trocado' || fb.tipo === 'raio') y = y0 - (5 + 7) / z;
  else y = y0 - (3 + 7) / z;
  return { x, y, w, caixa: [x - w / 2 / z, y - 15 / z, w / z, 22 / z] };
}

// ---------- a medida da forma desenhada (P-19) ----------
// o polígono pela área dos pontos na base (64 px por km), com uma casa; o raio em metros. A forma que é a do mock
// (o caso desenhado, a área que existe sem mudança) mostra o número do mock, como manda o divergencias.md (aviso 2)
export function areaKm2(ptsBase) {
  let s = 0;
  for (let i = 0; i < ptsBase.length; i += 1) {
    const [x0, y0] = ptsBase[i]; const [x1, y1] = ptsBase[(i + 1) % ptsBase.length];
    s += x0 * y1 - x1 * y0;
  }
  return Math.abs(s / 2) / (64 * 64);
}
export const arredonda1 = (v) => Math.round(v * 10) / 10;
