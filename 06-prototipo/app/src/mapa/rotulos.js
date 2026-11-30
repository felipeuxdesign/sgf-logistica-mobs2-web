// Os nomes do mapa postos por vista (C-20; 05-recursos/mapa/mapa.md, Os nomes): o road_labels e o place_labels do gerador
// da base (05-recursos/mapa/fonte/bh.py), portados. O nome de via fica no ponto mais perto do preferido em que cabe
// inteiro dentro da vista, num trecho quase reto, longe dos obstáculos (o que vai por cima do mapa) e dos outros nomes;
// sem lugar, some. O nome de bairro, de cidade e de lugar que bate num obstáculo some. Funções puras: devolvem a lista
// do que desenhar, em coordenadas da base.
import { P, PP, amostraSuave, comprimento, trecho, distLinhaCaixa, distLinhaLinha, linhaTocaCaixa } from './geometria.js';

// as cores pelo papel (tokens map-*): o nome de via e de bairro em map-label sobre a terra; a serra em map-label-park
// sobre o parque; a cidade em map-label-city; a lagoa em map-label-water sobre a água
const COR = { via: 'label', serra: 'label-park' };
export const CIDADES = [[-19.9265, -44.0590, 'Contagem'], [-19.9930, -43.9230, 'Nova Lima']];
// (lat, lng, linhas, tamanho, peso, cor, halo, itálico, ícone)
export const LUGARES = [
  [-19.8505, -43.9862, ['Lagoa da', 'Pampulha'], 12, 500, 'label-water', 'water', true, null],
  [-19.9530, -43.9168, ['Parque das', 'Mangabeiras'], 12, 500, 'label-park', 'park', false, null],
  [-19.8425, -43.9440, ['Aeroporto da Pampulha'], 12, 500, 'label', 'land', false, 'aviao'],
];
export const AVIAO = 'M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z';

export function larguraDoTexto(t, tamanho, maiuscula, espacoEm) {
  const n = [...t].length;
  const por = (maiuscula ? 0.70 : 0.56) * tamanho;
  return n * por + Math.max(0, n - 1) * espacoEm * tamanho;
}

// as linhas dos nomes de via, amostradas uma vez
const LINHAS = new Map();
function linhaDoNome(bh, nome) {
  if (LINHAS.has(nome.via)) return LINHAS.get(nome.via);
  let suave; let pts;
  if (nome.pontos) { suave = true; pts = PP(nome.pontos); } else { const v = bh.vias[nome.via]; suave = v.suave; pts = PP(v.pontos); }
  const l = suave ? amostraSuave(pts, false, 12) : pts;
  LINHAS.set(nome.via, l);
  return l;
}

// os nomes de bairro, cidade e lugar que cabem (place_labels); devolve também as caixas, pros nomes de via desviarem
export function nomesDeLugar(bh, x, y, w, h, obstaculos = [], pular = []) {
  const obs = obstaculos.map(([ox, oy, ow, oh]) => [ox - 6, oy - 6, ox + ow + 6, oy + oh + 6]);
  const bate = (b) => obs.some(([a0, b0, a1, b1]) => !(b[2] < a0 || b[0] > a1 || b[3] < b0 || b[1] > b1));
  const fora = (b) => b[0] < x + 4 || b[2] > x + w - 4 || b[1] < y + 4 || b[3] > y + h - 4;
  const itens = [
    ...bh.bairros.map((b) => [b.lat, b.lng, b.nome, 11, 600, true, 0.06, 'label']),
    ...CIDADES.map(([a, b, t]) => [a, b, t, 15, 600, false, 0.02, 'label-city']),
  ];
  const desenho = []; const caixas = [];
  for (const [lat, lng, t, tam, peso, maiusc, esp, cor] of itens) {
    if (pular.includes(t)) continue;
    const [cx, cy] = P(lat, lng);
    const tw = larguraDoTexto(t, tam, maiusc, esp);
    const b = [cx - tw / 2, cy - tam * 0.78, cx + tw / 2, cy + tam * 0.22];
    if (fora(b) || bate(b)) continue;
    desenho.push({ tipo: 'texto', x: cx, y: cy, texto: maiusc ? t.toUpperCase() : t, tamanho: tam, peso, cor, halo: 'land', espaco: `${esp}em`, ancora: 'middle' });
    caixas.push([b[0] - 3, b[1] - 3, b[2] + 3, b[3] + 3]);
  }
  for (const [lat, lng, linhas, tam, peso, cor, halo, it, icone] of LUGARES) {
    const [cx, cy] = P(lat, lng);
    const tw = Math.max(...linhas.map((t) => larguraDoTexto(t, tam, false, 0))) + (icone ? 18 : 0);
    const hh = tam * 1.25 * linhas.length;
    const b = [cx - tw / 2, cy - tam, cx + tw / 2, cy - tam + hh];
    if (fora(b) || bate(b)) continue;
    if (icone) {
      desenho.push({ tipo: 'icone', x: b[0], y: cy - 10, escala: 0.62, cor, d: AVIAO });
      desenho.push({ tipo: 'texto', x: b[0] + 18, y: cy + 2, texto: linhas[0], tamanho: tam, peso, cor, halo, ancora: 'start' });
    } else {
      linhas.forEach((t, i) => desenho.push({ tipo: 'texto', x: cx, y: cy + i * tam * 1.25, texto: t, tamanho: tam, peso, cor, halo, italico: it, ancora: 'middle' }));
    }
    caixas.push([b[0] - 3, b[1] - 3, b[2] + 3, b[3] + 3]);
  }
  return { desenho, caixas };
}

// os nomes de via (road_labels)
export function nomesDeVia(bh, x, y, w, h, obstaculos = [], postos = []) {
  const inner = [x + 6, y + 6, x + w - 6, y + h - 6];
  const obs = [...obstaculos.map(([ox, oy, ow, oh]) => [ox - 4, oy - 4, ox + ow + 4, oy + oh + 4]), ...postos];
  const out = []; const tomados = [];
  for (const nome of bh.nomes_de_via) {
    const ln = linhaDoNome(bh, nome);
    const L = comprimento(ln);
    const tw = larguraDoTexto(nome.texto, 12, false, 0) + 6;
    if (tw > L * 0.9 || !linhaTocaCaixa(ln, inner)) continue;
    const f0 = nome.posicao;
    const cands = [f0];
    for (let k = 1; k < 95; k += 1) for (const s of [-1, 1]) cands.push(f0 + s * k * 0.01);
    for (const f of cands) {
      const a = f * L - tw / 2; const b = f * L + tw / 2;
      if (a < 0 || b > L) continue;
      const seg = trecho(ln, a, b);
      const [sx, sy] = seg[0]; const [ex, ey] = seg[seg.length - 1];
      if (Math.hypot(ex - sx, ey - sy) < 0.92 * comprimento(seg)) continue;
      // o buffer de 8 inteiro dentro da vista, longe dos obstáculos e dos nomes já postos
      if (!seg.every(([px, py]) => px >= inner[0] + 8 && px <= inner[2] - 8 && py >= inner[1] + 8 && py <= inner[3] - 8)) continue;
      if (obs.some((o) => distLinhaCaixa(seg, o) <= 8)) continue;
      if (tomados.some((t) => distLinhaLinha(seg, t) <= 16)) continue;
      const dx = ex - sx; const dy = ey - sy;
      const vira = Math.abs(dx) >= Math.abs(dy) * 0.6 ? dx < 0 : dy > 0;
      out.push({ tipo: 'via', ref: vira ? `rbl-${nome.via}-r` : `rbl-${nome.via}`, offset: `${((vira ? 1 - f : f) * 100).toFixed(1)}%`, texto: nome.texto, cor: COR[nome.via] || 'label', halo: nome.via === 'serra' ? 'park' : 'land' });
      tomados.push(seg);
      break;
    }
  }
  return out;
}

// a vista inteira: primeiro os nomes de via (que desviam dos de lugar), depois os de lugar, como o view() do gerador
export function nomesDaVista(bh, x, y, w, h, obstaculos = [], pular = []) {
  const lugares = nomesDeLugar(bh, x, y, w, h, obstaculos, pular);
  return [...nomesDeVia(bh, x, y, w, h, obstaculos, lugares.caixas), ...lugares.desenho];
}
