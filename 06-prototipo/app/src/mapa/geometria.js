// A geometria do mapa (05-recursos/mapa/mapa.md): a projeção plana de 64 px por km, norte pra cima, e as contas de linha
// que o gerador da base faz (05-recursos/mapa/fonte/bh.py), portadas sem mudar uma vírgula pra o rótulo cair no mesmo
// lugar dos quadros. Funções puras: rodam no navegador e no Node (os testes de rótulo).

export const PXKM = 64.0;
export const KX = 104.66 * PXKM; // px por grau de longitude em -19,92
export const KY = 110.75 * PXKM; // px por grau de latitude
export const LNG0 = -44.085;
export const LAT0 = -19.835;
export const W = 1340;
export const H = 1240;

// lat/lng → ponto da base; e de volta
export const P = (lat, lng) => [(lng - LNG0) * KX, (LAT0 - lat) * KY];
export const LL = (x, y) => [LAT0 - y / KY, LNG0 + x / KX];
export const PP = (pts) => pts.map(([a, b]) => P(a, b));

const f1 = (v) => (Math.round(v * 10) / 10).toFixed(1);

// o caminho suave (Catmull-Rom em Bézier), igual ao smooth() do gerador
export function caminhoSuave(pts, fechado = false, t = 0.5) {
  if (pts.length < 3) return 'M' + pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join(' L');
  const Q = fechado ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${f1(Q[1][0])} ${f1(Q[1][1])}`;
  for (let i = 1; i < Q.length - 2; i += 1) {
    const [p0, p1, p2, p3] = [Q[i - 1], Q[i], Q[i + 1], Q[i + 2]];
    const c1 = [p1[0] + ((p2[0] - p0[0]) * t) / 3, p1[1] + ((p2[1] - p0[1]) * t) / 3];
    const c2 = [p2[0] - ((p3[0] - p1[0]) * t) / 3, p2[1] - ((p3[1] - p1[1]) * t) / 3];
    d += ` C${f1(c1[0])} ${f1(c1[1])} ${f1(c2[0])} ${f1(c2[1])} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d + (fechado ? ' Z' : '');
}
export const caminhoReto = (pts, fechado = false) => 'M' + pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join(' L') + (fechado ? ' Z' : '');

// a curva amostrada, pra conta ver o mesmo desenho que o SVG (densify_smooth)
export function amostraSuave(pts, fechado = false, n = 8, t = 0.5) {
  if (pts.length < 3) return pts.slice();
  const Q = fechado ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  const out = [];
  for (let i = 1; i < Q.length - 2; i += 1) {
    const [p0, p1, p2, p3] = [Q[i - 1], Q[i], Q[i + 1], Q[i + 2]];
    const c1 = [p1[0] + ((p2[0] - p0[0]) * t) / 3, p1[1] + ((p2[1] - p0[1]) * t) / 3];
    const c2 = [p2[0] - ((p3[0] - p1[0]) * t) / 3, p2[1] - ((p3[1] - p1[1]) * t) / 3];
    for (let k = 0; k < n; k += 1) {
      const u = k / n;
      const a = (1 - u) ** 3; const b = 3 * (1 - u) ** 2 * u; const c = 3 * (1 - u) * u ** 2; const d = u ** 3;
      out.push([a * p1[0] + b * c1[0] + c * c2[0] + d * p2[0], a * p1[1] + b * c1[1] + c * c2[1] + d * p2[1]]);
    }
  }
  out.push(Q[Q.length - 2]);
  return out;
}

// ---------- a linha (o LineString do shapely, no que o rótulo usa) ----------
export function comprimento(l) {
  let s = 0;
  for (let i = 1; i < l.length; i += 1) s += Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]);
  return s;
}
// o ponto a uma distância d do começo
export function pontoEm(l, d) {
  if (d <= 0) return l[0].slice();
  let s = 0;
  for (let i = 1; i < l.length; i += 1) {
    const seg = Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]);
    if (s + seg >= d) {
      const u = seg ? (d - s) / seg : 0;
      return [l[i - 1][0] + (l[i][0] - l[i - 1][0]) * u, l[i - 1][1] + (l[i][1] - l[i - 1][1]) * u];
    }
    s += seg;
  }
  return l[l.length - 1].slice();
}
// o trecho entre as distâncias a e b (substring do shapely)
export function trecho(l, a, b) {
  const out = [pontoEm(l, a)];
  let s = 0;
  for (let i = 1; i < l.length; i += 1) {
    const seg = Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]);
    s += seg;
    if (s > a && s < b) out.push(l[i].slice());
  }
  out.push(pontoEm(l, b));
  return out;
}
// duas linhas seguidas numa só (o trecho até a 1ª entrega e o resto do percorrido): o ponto em comum entra uma vez
export function juntaTrechos(a, b) {
  if (!a || a.length < 2) return b && b.length ? b : null;
  if (!b || b.length < 2) return a;
  const [ux, uy] = a[a.length - 1];
  return Math.hypot(b[0][0] - ux, b[0][1] - uy) < 0.5 ? [...a, ...b.slice(1)] : [...a, ...b];
}

// ---------- distâncias ----------
const dist2PontoSeg = (px, py, ax, ay, bx, by) => {
  const dx = bx - ax; const dy = by - ay;
  const L2 = dx * dx + dy * dy;
  let u = L2 ? ((px - ax) * dx + (py - ay) * dy) / L2 : 0;
  u = Math.max(0, Math.min(1, u));
  const x = ax + u * dx - px; const y = ay + u * dy - py;
  return x * x + y * y;
};
const cruza = (a, b, c, d) => {
  const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  const d1 = o(c, d, a); const d2 = o(c, d, b); const d3 = o(a, b, c); const d4 = o(a, b, d);
  return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0));
};
export function distSegSeg(a, b, c, d) {
  if (cruza(a, b, c, d)) return 0;
  return Math.sqrt(Math.min(
    dist2PontoSeg(a[0], a[1], c[0], c[1], d[0], d[1]), dist2PontoSeg(b[0], b[1], c[0], c[1], d[0], d[1]),
    dist2PontoSeg(c[0], c[1], a[0], a[1], b[0], b[1]), dist2PontoSeg(d[0], d[1], a[0], a[1], b[0], b[1]),
  ));
}
export function distLinhaLinha(l1, l2) {
  let m = Infinity;
  for (let i = 1; i < l1.length; i += 1) for (let j = 1; j < l2.length; j += 1) {
    const v = distSegSeg(l1[i - 1], l1[i], l2[j - 1], l2[j]);
    if (v < m) { m = v; if (m === 0) return 0; }
  }
  return m;
}
const dentro = (p, [x0, y0, x1, y1]) => p[0] >= x0 && p[0] <= x1 && p[1] >= y0 && p[1] <= y1;
// distância da linha à caixa [x0, y0, x1, y1] (0 se toca ou entra)
export function distLinhaCaixa(l, cx) {
  const [x0, y0, x1, y1] = cx;
  if (l.some((p) => dentro(p, cx))) return 0;
  const lados = [[[x0, y0], [x1, y0]], [[x1, y0], [x1, y1]], [[x1, y1], [x0, y1]], [[x0, y1], [x0, y0]]];
  let m = Infinity;
  for (let i = 1; i < l.length; i += 1) for (const [a, b] of lados) m = Math.min(m, distSegSeg(l[i - 1], l[i], a, b));
  return m;
}
// a linha toca a caixa (intersects)
export const linhaTocaCaixa = (l, cx) => distLinhaCaixa(l, cx) === 0;
