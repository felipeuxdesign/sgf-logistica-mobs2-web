// Como o dado vira texto na tela (04-dados/formatos.md): uma função por tipo, usada em todo lugar
// (lista, tabela, cartão, modal, filtro, Log, busca, documento).
import { PESSOAS, ATIVOS, USUARIOS, UOS } from './mock.js';

export const NB = ' '; // espaço que não quebra: número e unidade nunca se separam
export const MEIA = '–'; // meia-risca: faixa prevista e célula sem valor (C-19)
export const SETA = '→'; // o que aconteceu e a mudança

const nf = (casas) => new Intl.NumberFormat('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
export const numero = (v, casas = 0) => (v == null ? MEIA : nf(casas).format(v));
export const dinheiro = (v) => (v == null ? MEIA : `R$${NB}${nf(2).format(v)}`);
export const km = (v, casas = 1) => (v == null ? MEIA : `${nf(casas).format(v)}${NB}km`);
export const pct = (v, casas = 1) => (v == null ? MEIA : `${nf(casas).format(v)}%`);
export const metros = (v) => (v == null ? MEIA : `${nf(0).format(v)}${NB}m`);
export const kmh = (v) => (v == null ? MEIA : `${nf(0).format(v)}${NB}km/h`);

// pessoa: matrícula - nome; usuário da web: só o nome (C-15)
export function pessoa(mat) {
  if (mat == null) return MEIA;
  const p = PESSOAS[mat];
  if (p) return `${p.matricula} - ${p.nome}`;
  const u = USUARIOS[mat];
  if (u) return u.nome;
  return String(mat);
}
export const nomeDaPessoa = (mat) => PESSOAS[mat]?.nome ?? USUARIOS[mat]?.nome ?? String(mat ?? '');

// o ativo, em qualquer lugar (lista, filtro, cartão, tabela, título): código | placa | modelo - ano. É o padrão do
// sistema (03-design-system/leis.md, O ativo e o funcionário): a barra separa os três campos,
// e o hífen fica só entre o modelo e o ano. Em tabela e cartão, duas linhas por hierarquia (C-17): código | placa em
// cima e modelo - ano embaixo; na lista de escolha e na busca, uma linha, que quebra só antes do modelo (P4). No popup
// do mapa, o ativo é o cabeçalho. No mapa, o marcador fica só com o código
export const SEP_ATIVO = ' | ';
export const ativoPorExtenso = (a) => `${a.codigo}${SEP_ATIVO}${a.placa}${SEP_ATIVO}${a.modelo} - ${a.ano}`;
export function ativo(cod) {
  const a = ATIVOS[cod];
  if (!a) return cod ?? MEIA;
  return ativoPorExtenso(a);
}
export function ativoDuasLinhas(cod) {
  const a = ATIVOS[cod];
  if (!a) return [cod ?? MEIA, ''];
  return [`${a.codigo}${SEP_ATIVO}${a.placa}`, `${a.modelo} - ${a.ano}`];
}
export const uo = (id) => UOS[id]?.nome ?? id ?? MEIA;

export function data(iso) { if (!iso) return MEIA; const [a, m, d] = iso.slice(0, 10).split('-'); return `${d}/${m}/${a}`; }
export function dataCurta(iso) { if (!iso) return MEIA; const [, m, d] = iso.slice(0, 10).split('-'); return `${d}/${m}`; }
export function hora(v) { if (!v) return MEIA; return v.includes('T') ? v.slice(11, 16) : v.slice(0, 5); }

// o que aconteceu e a mudança: seta com espaço dos dois lados (o leitor de tela lê "a")
export const mudanca = (a, b) => `${a ?? MEIA} ${SETA} ${b ?? MEIA}`;
// faixa prevista: meia-risca sem espaço
export const faixa = (a, b) => `${a ?? ''}${MEIA}${b ?? ''}`;
// o período do chip: 16/09 a 17/09/2026; um dia só mostra a data
export function periodo(ini, fim) {
  if (!ini || !fim) return MEIA;
  if (ini === fim) return data(ini);
  return `${dataCurta(ini)} a ${data(fim)}`;
}
// duração: 40 s, 1 min 50 s, 16 min, 1 h 05 min
export function duracao(seg) {
  if (seg == null) return MEIA;
  if (seg < 60) return `${seg}${NB}s`;
  const h = Math.floor(seg / 3600);
  const m = Math.floor((seg % 3600) / 60);
  const s = seg % 60;
  if (h > 0) return `${h}${NB}h ${String(m).padStart(2, '0')}${NB}min`;
  if (s) return `${m}${NB}min ${s}${NB}s`;
  return `${m}${NB}min`;
}
export const duracaoMin = (min) => (min == null ? MEIA : duracao(Math.round(min * 60)));

// a última palavra não fica sozinha na linha de baixo (o espaço antes dela não quebra), como nos quadros
export function semViuva(txt) {
  if (!txt) return txt;
  // com o ponto do meio (via · bairro), o ponto fica com a palavra de antes e a linha quebra depois dele
  if (txt.includes(' · ')) return txt.replace(/ · /g, `${NB}· `);
  const i = txt.lastIndexOf(' ');
  return i > 0 ? txt.slice(0, i) + NB + txt.slice(i + 1) : txt;
}

// busca sem diferenciar maiúscula nem acento
const ACENTOS = new RegExp('[\\u0300-\\u036f]', 'g');
export const normaliza = (s) => (s ?? '').toString().normalize('NFD').replace(ACENTOS, '').toLowerCase();
export const bate = (alvo, busca) => { const b = normaliza(busca).trim(); return !b || normaliza(alvo).includes(b); };

// singular e plural: "1 área", "4 áreas"
export const conta = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
