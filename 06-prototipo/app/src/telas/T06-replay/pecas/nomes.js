// Os nomes do mapa do Replay, que mantêm o tamanho na tela em qualquer zoom, como os quadros da T06 (z 1,3 e 1,5:
// fonte, halo e deslocamento divididos pelo zoom). É o algoritmo de src/mapa/rotulos.js (o do gerador da base,
// 05-recursos/mapa/fonte/bh.py), com as medidas multiplicadas por k = 1 / z. Contorno local: o motor põe os nomes no
// tamanho da base, que cresce com o zoom (ver o relatório da T06). Funções puras: rodam no navegador e no Node.
import { P, PP, amostraSuave, comprimento, trecho, distLinhaCaixa, distLinhaLinha, linhaTocaCaixa } from '../../../mapa/geometria.js';
import { CIDADES, LUGARES, AVIAO, larguraDoTexto } from '../../../mapa/rotulos.js';

const COR = { via: 'label', serra: 'label-park' };
const LINHAS = new Map();
function linhaDoNome(bh, nome) {
  if (LINHAS.has(nome.via)) return LINHAS.get(nome.via);
  let suave; let pts;
  if (nome.pontos) { suave = true; pts = PP(nome.pontos); } else { const v = bh.vias[nome.via]; suave = v.suave; pts = PP(v.pontos); }
  const l = suave ? amostraSuave(pts, false, 12) : pts;
  LINHAS.set(nome.via, l);
  return l;
}

export function nomesDeLugar(bh, x, y, w, h, obstaculos = [], pular = [], k = 1) {
  const obs = obstaculos.map(([ox, oy, ow, oh]) => [ox - 6 * k, oy - 6 * k, ox + ow + 6 * k, oy + oh + 6 * k]);
  const bate = (b) => obs.some(([a0, b0, a1, b1]) => !(b[2] < a0 || b[0] > a1 || b[3] < b0 || b[1] > b1));
  const m = 4 * k;
  const fora = (b) => b[0] < x + m || b[2] > x + w - m || b[1] < y + m || b[3] > y + h - m;
  const itens = [
    ...bh.bairros.map((b) => [b.lat, b.lng, b.nome, 11, 600, true, 0.06, 'label']),
    ...CIDADES.map(([a, b, t]) => [a, b, t, 15, 600, false, 0.02, 'label-city']),
  ];
  const desenho = []; const caixas = [];
  for (const [lat, lng, t, tam, peso, maiusc, esp, cor] of itens) {
    if (pular.includes(t)) continue;
    const [cx, cy] = P(lat, lng);
    const tw = larguraDoTexto(t, tam, maiusc, esp) * k;
    const b = [cx - tw / 2, cy - tam * 0.78 * k, cx + tw / 2, cy + tam * 0.22 * k];
    if (fora(b) || bate(b)) continue;
    desenho.push({ tipo: 'texto', x: cx, y: cy, texto: maiusc ? t.toUpperCase() : t, tamanho: tam, peso, cor, halo: 'land', espaco: `${esp}em`, ancora: 'middle' });
    caixas.push([b[0] - 3 * k, b[1] - 3 * k, b[2] + 3 * k, b[3] + 3 * k]);
  }
  for (const [lat, lng, linhas, tam, peso, cor, halo, it, icone] of LUGARES) {
    const [cx, cy] = P(lat, lng);
    const tw = (Math.max(...linhas.map((t) => larguraDoTexto(t, tam, false, 0))) + (icone ? 18 : 0)) * k;
    const hh = tam * 1.25 * linhas.length * k;
    const b = [cx - tw / 2, cy - tam * k, cx + tw / 2, cy - tam * k + hh];
    if (fora(b) || bate(b)) continue;
    if (icone) {
      desenho.push({ tipo: 'icone', x: b[0], y: cy - 10 * k, escala: 0.62, cor, d: AVIAO });
      desenho.push({ tipo: 'texto', x: b[0] + 18 * k, y: cy + 2 * k, texto: linhas[0], tamanho: tam, peso, cor, halo, ancora: 'start' });
    } else {
      // a segunda linha fica no passo da base, como nos quadros do Replay (só a fonte divide pelo zoom)
      linhas.forEach((t, i) => desenho.push({ tipo: 'texto', x: cx, y: cy + i * tam * 1.25, texto: t, tamanho: tam, peso, cor, halo, italico: it, ancora: 'middle' }));
    }
    caixas.push([b[0] - 3 * k, b[1] - 3 * k, b[2] + 3 * k, b[3] + 3 * k]);
  }
  return { desenho, caixas };
}

export function nomesDeVia(bh, x, y, w, h, obstaculos = [], postos = [], k = 1) {
  const inner = [x + 6 * k, y + 6 * k, x + w - 6 * k, y + h - 6 * k];
  const obs = [...obstaculos.map(([ox, oy, ow, oh]) => [ox - 4 * k, oy - 4 * k, ox + ow + 4 * k, oy + oh + 4 * k]), ...postos];
  const out = []; const tomados = [];
  for (const nome of bh.nomes_de_via) {
    const ln = linhaDoNome(bh, nome);
    const L = comprimento(ln);
    const tw = (larguraDoTexto(nome.texto, 12, false, 0) + 6) * k;
    if (tw > L * 0.9 || !linhaTocaCaixa(ln, inner)) continue;
    const f0 = nome.posicao;
    const cands = [f0];
    for (let i = 1; i < 95; i += 1) for (const s of [-1, 1]) cands.push(f0 + s * i * 0.01);
    for (const f of cands) {
      const a = f * L - tw / 2; const b = f * L + tw / 2;
      if (a < 0 || b > L) continue;
      const seg = trecho(ln, a, b);
      const [sx, sy] = seg[0]; const [ex, ey] = seg[seg.length - 1];
      if (Math.hypot(ex - sx, ey - sy) < 0.92 * comprimento(seg)) continue;
      const m = 8 * k;
      if (!seg.every(([px, py]) => px >= inner[0] + m && px <= inner[2] - m && py >= inner[1] + m && py <= inner[3] - m)) continue;
      if (obs.some((o) => distLinhaCaixa(seg, o) <= m)) continue;
      if (tomados.some((t) => distLinhaLinha(seg, t) <= 16 * k)) continue;
      const dx = ex - sx; const dy = ey - sy;
      const vira = Math.abs(dx) >= Math.abs(dy) * 0.6 ? dx < 0 : dy > 0;
      out.push({ tipo: 'via', ref: vira ? `rbl-${nome.via}-r` : `rbl-${nome.via}`, offset: `${((vira ? 1 - f : f) * 100).toFixed(1)}%`, texto: nome.texto, cor: COR[nome.via] || 'label', halo: nome.via === 'serra' ? 'park' : 'land' });
      tomados.push(seg);
      break;
    }
  }
  return out;
}

// a vista inteira: primeiro os nomes de via (que desviam dos de lugar), depois os de lugar
export function nomesDaVista(bh, x, y, w, h, obstaculos = [], pular = [], k = 1) {
  const lugares = nomesDeLugar(bh, x, y, w, h, obstaculos, pular, k);
  return [...nomesDeVia(bh, x, y, w, h, obstaculos, lugares.caixas, k), ...lugares.desenho];
}
