// A ferramenta de desenho da área (C-221, P-19; 09-interacao/desenho-de-areas.md): polígono ponto a ponto, raio, alças,
// desfazer, fechar, a forma que não se cruza e a medida da própria forma. Uma peça só pra Nova área (passo 1, T01-02) e
// pro Editar forma (T01-06). A forma vive na base do mapa (64 px por km); vira latitude e longitude só ao salvar.
//
// Os gestos: clique no mapa põe ponto (no modal, o clique chega por uma película com data-alvo-do-mapa, pra o mapa
// continuar arrastando e aproximando); arrastar move o mapa; a alça do canto arrasta o ponto; a alça do meio cria um
// ponto e já arrasta; o centro e a borda do raio arrastam. Teclado: com o foco no mapa, as setas movem a mira e o Enter
// põe ponto; cada alça é alcançável por Tab, com as setas movendo e o Delete tirando.
import { useCallback, useEffect, useRef, useState } from 'react';
import { useMapa } from '../../../mapa/Mapa.jsx';
import { caminhoReto, LL } from '../../../mapa/geometria.js';
import { useGlobal } from '../../../estado/global.jsx';
import { areaKm2, arredonda1, km2, m as fm } from '../dados.js';

export const RAIO_MIN = 50;
export const RAIO_MAX = 5000;
const PX_POR_M = 64 / 1000;

// ---------- a geometria do desenho ----------
const orient = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
function cruzam(a, b, c, d) {
  const d1 = orient(c, d, a); const d2 = orient(c, d, b); const d3 = orient(a, b, c); const d4 = orient(a, b, d);
  return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0));
}
// algum par de lados que não se encostam se cruza?
export function seCruza(pts, fechada) {
  const n = pts.length;
  const lados = [];
  for (let i = 0; i < n - 1; i += 1) lados.push([i, i + 1]);
  if (fechada && n >= 3) lados.push([n - 1, 0]);
  for (let i = 0; i < lados.length; i += 1) {
    for (let j = i + 1; j < lados.length; j += 1) {
      const [a, b] = lados[i]; const [c, d] = lados[j];
      if (a === c || a === d || b === c || b === d) continue;
      if (cruzam(pts[a], pts[b], pts[c], pts[d])) return true;
    }
  }
  return false;
}
const iguaisPts = (a, b) => a.length === b.length && a.every((p, i) => Math.abs(p[0] - b[i][0]) < 1e-6 && Math.abs(p[1] - b[i][1]) < 1e-6);

// ---------- o estado do desenho ----------
// { tipo, pts, fechada, centro, raioM, marcado, ponteiro, aviso, hist, base }
// `base` é a forma do mock com que o desenho abriu (o caso desenhado, a área que existe): enquanto a forma for ela,
// a medida é a do mock (divergencias.md, aviso 2); mudou, a medida sai do desenho (P-19)
export function desenhoInicial({ tipo = 'poligono', pts = [], fechada = false, centro = null, raioM = null, medidaDoMock = null, ponteiro = null } = {}) {
  return { tipo, pts, fechada, centro, raioM, marcado: null, ponteiro, aviso: null, hist: [], base: { tipo, pts, centro, raioM, medida: medidaDoMock } };
}
const foto = (d) => ({ tipo: d.tipo, pts: d.pts, fechada: d.fechada, centro: d.centro, raioM: d.raioM });
const comHist = (d, mud) => ({ ...d, hist: [...d.hist, foto(d)], aviso: null, ...mud });

export const fechou = (d) => (d.tipo === 'raio' ? d.centro != null && d.raioM != null : d.fechada && d.pts.length >= 3);
export const temDesenho = (d) => (d.tipo === 'raio' ? d.centro != null : d.pts.length > 0);
export const mudou = (d) => d.hist.length > 0;

// a medida no formato da lista (Polígono · 0,8 km², Raio · 350 m); o número sozinho vai pro leitor de tela
export function medidaDoDesenho(d) {
  if (d.tipo === 'raio') return d.raioM != null ? d.raioM : null;
  if (!fechou(d)) return null;
  const b = d.base;
  if (b.medida != null && b.tipo === 'poligono' && iguaisPts(b.pts, d.pts)) return b.medida;
  return arredonda1(areaKm2(d.pts));
}
export function textoDaMedida(d) {
  const v = medidaDoDesenho(d);
  if (v == null) return null;
  return d.tipo === 'raio' ? `Raio · ${fm(v)}` : `Polígono · ${km2(v)}`;
}
// a forma pro mock (latitude e longitude com quatro casas, como o areas.json)
const q4 = (v) => Math.round(v * 10000) / 10000;
export function formaParaSalvar(d) {
  if (d.tipo === 'raio') { const [la, ln] = LL(d.centro[0], d.centro[1]); return { tipo: 'raio', centro: [q4(la), q4(ln)], raio_m: d.raioM }; }
  return { tipo: 'poligono', pts: d.pts, pontos: d.pts.map(([x, y]) => { const [la, ln] = LL(x, y); return [q4(la), q4(ln)]; }), area_km2: medidaDoDesenho(d) };
}

// as ações (puras): cada uma devolve o estado novo, ou o mesmo com o aviso do que não pode
export const acoes = {
  porPonto(d, p, tolFechar) {
    if (d.tipo === 'raio') {
      if (d.centro == null) return comHist(d, { centro: p, raioM: null });
      if (d.raioM == null) return comHist(d, { raioM: raioDoPonto(d.centro, p) });
      return d;
    }
    if (d.fechada) return d;
    // perto do primeiro ponto, a partir do terceiro, fecha
    if (d.pts.length >= 3 && Math.hypot(p[0] - d.pts[0][0], p[1] - d.pts[0][1]) <= tolFechar) return acoes.fechar(d);
    const novo = [...d.pts, p];
    if (seCruza(novo, false)) return { ...d, aviso: 'cruza' };
    return comHist(d, { pts: novo });
  },
  fechar(d) {
    if (d.tipo !== 'poligono' || d.fechada) return d;
    if (d.pts.length < 3) return { ...d, aviso: 'minimo' };
    if (seCruza(d.pts, true)) return { ...d, aviso: 'cruza' };
    return comHist(d, { fechada: true });
  },
  desfazer(d) {
    // sem passo guardado (a forma com que o passo abriu), desfaz pelo desenho: reabre, ou tira o último ponto
    if (!d.hist.length) {
      if (d.tipo === 'poligono') {
        if (d.fechada) return { ...d, fechada: false, marcado: null, aviso: null };
        if (d.pts.length) return { ...d, pts: d.pts.slice(0, -1), marcado: null, aviso: null };
        return d;
      }
      if (d.raioM != null) return { ...d, raioM: null, aviso: null };
      if (d.centro != null) return { ...d, centro: null, aviso: null };
      return d;
    }
    const ant = d.hist[d.hist.length - 1];
    return { ...d, ...ant, hist: d.hist.slice(0, -1), marcado: null, aviso: null };
  },
  // o arrasto empilha uma vez, no começo (o desfazer volta o arrasto inteiro)
  comecarArrasto(d) { return { ...d, hist: [...d.hist, foto(d)], aviso: null }; },
  moverCanto(d, i, p) {
    const novo = d.pts.map((q, k) => (k === i ? p : q));
    if (seCruza(novo, d.fechada)) return { ...d, aviso: 'cruza' };
    return { ...d, pts: novo, aviso: null };
  },
  inserir(d, i, p) {
    const novo = [...d.pts.slice(0, i + 1), p, ...d.pts.slice(i + 1)];
    if (seCruza(novo, d.fechada)) return { ...d, aviso: 'cruza' };
    return { ...d, pts: novo, marcado: null, aviso: null };
  },
  tirar(d, i) {
    if (d.tipo !== 'poligono' || i == null) return d;
    if (d.fechada && d.pts.length <= 3) return { ...d, aviso: 'minimo' };
    const novo = d.pts.filter((_, k) => k !== i);
    if (seCruza(novo, d.fechada)) return { ...d, aviso: 'cruza' };
    return comHist(d, { pts: novo, marcado: null });
  },
  marcar(d, i) { return { ...d, marcado: d.marcado === i ? null : i, aviso: null }; },
  raio(d, metros) {
    const v = Math.min(RAIO_MAX, Math.max(RAIO_MIN, metros));
    return { ...d, raioM: v, aviso: null };
  },
  moverCentro(d, p) { return { ...d, centro: p, aviso: null }; },
  trocarTipo(d, tipo) {
    if (tipo === d.tipo) return d;
    return comHist(d, { tipo, pts: [], fechada: false, centro: null, raioM: null, marcado: null });
  },
  importar(d, pts) { return comHist(d, { tipo: 'poligono', pts, fechada: true, centro: null, raioM: null, marcado: null }); },
};
// o raio arredonda de 10 em 10 ao arrastar (desenho-de-areas.md, Raio)
export function raioDoPonto(c, p) {
  const metros = Math.hypot(p[0] - c[0], p[1] - c[1]) / PX_POR_M;
  return Math.min(RAIO_MAX, Math.max(RAIO_MIN, Math.round(metros / 10) * 10));
}

// ---------- o que o mapa desenha ----------
const corDoUso = (uso) => (uso === 'operacao' ? 'var(--area-operacao)' : 'var(--destructive)');

// a forma (embaixo dos nomes de cima, nas camadas do mapa): aberta, o preenchimento a 12% sem contorno, o contorno
// aberto e o tracejado do último ponto até o ponteiro; fechada, a área com o desenho do uso
export function FormaDoDesenho({ d, uso, edicao = false, marcadaNaLista = false }) {
  const { z } = useMapa();
  const px = (v) => v / z;
  const c = corDoUso(uso);
  if (d.tipo === 'raio') {
    if (d.centro == null) return null;
    const rM = d.raioM ?? (d.ponteiro ? raioDoPonto(d.centro, d.ponteiro) : null);
    if (rM == null) return null;
    const r = rM * PX_POR_M;
    const fechado = d.raioM != null;
    return (
      <circle cx={d.centro[0].toFixed(1)} cy={d.centro[1].toFixed(1)} r={r.toFixed(1)} className="t01-desenho-fill"
        fillOpacity={fechado ? (uso === 'operacao' ? 0.14 : 0.16) : 0.12} strokeWidth={px(2)}
        strokeDasharray={uso === 'operacao' || !fechado ? `${px(fechado ? 8 : 5)} ${px(fechado ? 5 : 4)}` : undefined}
        style={{ fill: c, stroke: c }} data-obstaculo="" />
    );
  }
  if (!d.pts.length) return null;
  if (d.fechada) {
    const tr = uso === 'operacao' ? { strokeDasharray: `${px(8)} ${px(5)}` } : null;
    const marcada = edicao || marcadaNaLista;
    return (
      <path d={caminhoReto(d.pts, true)} className="t01-desenho-fill" fillOpacity={marcada ? 0.24 : (uso === 'operacao' ? 0.14 : 0.16)}
        strokeWidth={px(marcada ? 3 : 2)} strokeLinejoin="round" {...tr} style={{ fill: c, stroke: c }} data-obstaculo="" />
    );
  }
  const alvo = d.ponteiro;
  const erro = d.aviso === 'cruza';
  return (
    <g data-obstaculo="">
      {d.pts.length >= 3 ? <path d={caminhoReto(d.pts, true)} fillOpacity="0.12" style={{ fill: c }} /> : null}
      {d.pts.length >= 2 ? <path d={caminhoReto(d.pts)} fill="none" strokeWidth={px(2)} style={{ stroke: c }} /> : null}
      {alvo ? (
        <path d={caminhoReto([d.pts[d.pts.length - 1], alvo])} strokeWidth={px(2)} strokeDasharray={`${px(5)} ${px(4)}`}
          style={{ stroke: erro ? 'var(--destructive)' : c }} />
      ) : null}
    </g>
  );
}

// as alças (por cima de tudo, numa camada de HTML com o mesmo viewBox, pra receber o ponteiro dentro do modal)
export function AlcasDoDesenho({ d, uso, aoMudar, rotuloArea = 'a área', mostrarMeios = true, perto = false }) {
  const m = useMapa();
  const mRef = useRef(m); mRef.current = m;
  const { toque } = useGlobal();
  const z = m.z;
  const v = m.vista;
  const c = corDoUso(uso);
  const arrasto = useRef(null);
  const raf = useRef(0);
  const ultimo = useRef(null);
  const dRef = useRef(d); dRef.current = d;
  const tamAlvo = (toque ? 22 : 10) / z; // 44 de toque (no mouse, 20)

  // a base sob o ponteiro, pela caixa do mapa
  const naTela = (e) => {
    const svg = e.currentTarget.ownerSVGElement || e.currentTarget;
    const r = svg.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };

  // com o botão apertado perto da borda, o mapa anda sozinho naquela direção, e o canto vai junto (desenho-de-areas.md)
  const andaNaBorda = useCallback(() => {
    cancelAnimationFrame(raf.current);
    const passo = () => {
      const u = ultimo.current; const a = arrasto.current; const mm = mRef.current;
      if (!u || !a || !a.andou) return;
      const [sx, sy] = u; const t = mm.tam; const borda = 24;
      const dx = sx < borda ? -(borda - sx) : sx > t.w - borda ? sx - (t.w - borda) : 0;
      const dy = sy < borda ? -(borda - sy) : sy > t.h - borda ? sy - (t.h - borda) : 0;
      if (!dx && !dy) return;
      const cam = mm.cam;
      mm.vaiPara({ cx: cam.cx + (dx * 0.25) / cam.z, cy: cam.cy + (dy * 0.25) / cam.z, z: cam.z }, { anima: false });
      raf.current = requestAnimationFrame(() => {
        const m2 = mRef.current; const p = m2.daTela(sx, sy); const d0 = dRef.current;
        if (a.tipo === 'canto') aoMudar(acoes.moverCanto(d0, a.i, p));
        else if (a.tipo === 'centro') aoMudar(acoes.moverCentro(d0, p));
        else if (a.tipo === 'borda') aoMudar(acoes.raio(d0, raioDoPonto(d0.centro, p)));
        passo();
      });
    };
    passo();
  }, [aoMudar]);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const comeca = (e, tipo, i) => {
    if (e.button != null && e.button !== 0) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    arrasto.current = { tipo, i, x0: e.clientX, y0: e.clientY, andou: false, pointerId: e.pointerId };
  };
  const move = (e) => {
    const a = arrasto.current;
    if (!a || a.pointerId !== e.pointerId) return;
    e.stopPropagation();
    if (!a.andou && Math.hypot(e.clientX - a.x0, e.clientY - a.y0) <= 3) return;
    const s = naTela(e);
    const p = m.daTela(s[0], s[1]);
    ultimo.current = s;
    if (!a.andou) {
      a.andou = true;
      let n = acoes.comecarArrasto(dRef.current);
      if (a.tipo === 'meio') { n = acoes.inserir(n, a.i, p); a.tipo = 'canto'; a.i += 1; }
      aoMudar(n);
      andaNaBorda();
      return;
    }
    const d0 = dRef.current;
    if (a.tipo === 'canto') aoMudar(acoes.moverCanto(d0, a.i, p));
    else if (a.tipo === 'centro') aoMudar(acoes.moverCentro(d0, p));
    else if (a.tipo === 'borda') aoMudar(acoes.raio(d0, raioDoPonto(d0.centro, p)));
    andaNaBorda();
  };
  const solta = (e, clique) => {
    const a = arrasto.current;
    if (!a || a.pointerId !== e.pointerId) return;
    e.stopPropagation();
    arrasto.current = null; ultimo.current = null; cancelAnimationFrame(raf.current);
    if (!a.andou && clique) clique();
  };
  // o canto: arrasta; o clique marca (a alça fica cheia); o primeiro, aberto e a partir do terceiro, fecha
  const cliqueNoCanto = (i) => {
    const d0 = dRef.current;
    if (d0.tipo === 'poligono' && !d0.fechada) {
      if (i === 0 && d0.pts.length >= 3) aoMudar(acoes.fechar(d0));
      return;
    }
    aoMudar(acoes.marcar(d0, i));
  };
  const teclaNoCanto = (e, i) => {
    const d0 = dRef.current;
    const passo = (e.shiftKey ? 1 : 8) / z;
    const mv = { ArrowLeft: [-passo, 0], ArrowRight: [passo, 0], ArrowUp: [0, -passo], ArrowDown: [0, passo] }[e.key];
    if (mv) {
      e.preventDefault(); e.stopPropagation();
      const p = [d0.pts[i][0] + mv[0], d0.pts[i][1] + mv[1]];
      aoMudar(acoes.moverCanto(acoes.comecarArrasto(d0), i, p));
      return;
    }
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); e.stopPropagation(); aoMudar(acoes.tirar(d0, i)); return; }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); cliqueNoCanto(i); }
  };

  const pts = d.tipo === 'poligono' ? d.pts : [];
  const aberto = d.tipo === 'poligono' && !d.fechada;
  const pronto = (e) => ({ onPointerMove: move, onPointerUp: (ev) => solta(ev, e), onPointerCancel: (ev) => solta(ev, null), onLostPointerCapture: (ev) => solta(ev, null) });
  const meios = !aberto && mostrarMeios && pts.length >= 3 ? pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, i]; }) : [];

  return (
    <svg className="t01-alcas" width={m.tam.w} height={m.tam.h} viewBox={`${v.x} ${v.y} ${v.w} ${v.h}`} preserveAspectRatio="xMidYMid slice">
      {/* o meio de cada lado: a alça do canto menor e mais apagada; arrastar cria o ponto */}
      {meios.map(([x, y, i]) => (
        <g key={`m${i}`} className="t01-alca meio" data-obstaculo="" onPointerDown={(e) => comeca(e, 'meio', i)} {...pronto(null)}>
          <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r={tamAlvo} className="t01-alca-alvo" />
          <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r={(4 / z).toFixed(2)} fillOpacity="0.5" strokeWidth={1.5 / z} style={{ fill: 'var(--surface)', stroke: c }} />
        </g>
      ))}
      {pts.map((p, i) => {
        const primeiro = aberto && i === 0 && pts.length >= 3;
        const r = primeiro ? (perto ? 9 : 7) : aberto ? 5 : 5.5;
        const marcado = d.marcado === i;
        return (
          <g key={`c${i}`} className={`t01-alca canto${marcado ? ' marcado' : ''}${primeiro ? ' primeiro' : ''}`} data-obstaculo=""
            role="button" tabIndex={0} aria-label={primeiro ? `Fechar a forma no primeiro ponto de ${rotuloArea}` : `Canto ${i + 1} de ${pts.length} de ${rotuloArea}`}
            onPointerDown={(e) => comeca(e, 'canto', i)} {...pronto(() => cliqueNoCanto(i))}
            onDoubleClick={(e) => { e.stopPropagation(); const d0 = dRef.current; if (aberto && i === pts.length - 1) aoMudar(acoes.fechar(d0)); else if (!aberto) aoMudar(acoes.tirar(d0, i)); }}
            onKeyDown={(e) => teclaNoCanto(e, i)}>
            <circle cx={p[0].toFixed(1)} cy={p[1].toFixed(1)} r={tamAlvo} className="t01-alca-alvo" />
            <circle className="t01-alca-ponto" cx={p[0].toFixed(1)} cy={p[1].toFixed(1)} r={(r / z).toFixed(2)} strokeWidth={2 / z}
              style={{ fill: marcado ? c : 'var(--surface)', stroke: c }} />
          </g>
        );
      })}
      {d.tipo === 'raio' && d.centro ? (
        <>
          <g className="t01-alca centro" data-obstaculo="" role="button" tabIndex={0} aria-label={`Centro de ${rotuloArea}`}
            onPointerDown={(e) => comeca(e, 'centro', 0)} {...pronto(null)}
            onKeyDown={(e) => {
              const passo = (e.shiftKey ? 1 : 8) / z;
              const mv = { ArrowLeft: [-passo, 0], ArrowRight: [passo, 0], ArrowUp: [0, -passo], ArrowDown: [0, passo] }[e.key];
              if (mv) { e.preventDefault(); e.stopPropagation(); const d0 = dRef.current; aoMudar(acoes.moverCentro(acoes.comecarArrasto(d0), [d0.centro[0] + mv[0], d0.centro[1] + mv[1]])); }
            }}>
            <circle cx={d.centro[0].toFixed(1)} cy={d.centro[1].toFixed(1)} r={tamAlvo} className="t01-alca-alvo" />
            <circle className="t01-alca-ponto" cx={d.centro[0].toFixed(1)} cy={d.centro[1].toFixed(1)} r={(5.5 / z).toFixed(2)} strokeWidth={2 / z} style={{ fill: 'var(--surface)', stroke: c }} />
          </g>
          {d.raioM != null ? <AlcaDaBorda d={d} c={c} z={z} tamAlvo={tamAlvo} comeca={comeca} pronto={pronto} aoMudar={aoMudar} dRef={dRef} rotuloArea={rotuloArea} /> : null}
          <MetrosAoLado d={d} z={z} />
        </>
      ) : null}
    </svg>
  );
}

function AlcaDaBorda({ d, c, z, tamAlvo, comeca, pronto, aoMudar, dRef, rotuloArea }) {
  const r = d.raioM * PX_POR_M;
  const x = d.centro[0] + r; const y = d.centro[1];
  return (
    <g className="t01-alca borda" data-obstaculo="" role="slider" tabIndex={0} aria-label={`Raio de ${rotuloArea}`}
      aria-valuemin={RAIO_MIN} aria-valuemax={RAIO_MAX} aria-valuenow={d.raioM} aria-valuetext={fm(d.raioM)}
      onPointerDown={(e) => comeca(e, 'borda', 0)} {...pronto(null)}
      onKeyDown={(e) => {
        const passo = e.shiftKey ? 10 : 50;
        const dv = { ArrowRight: passo, ArrowUp: passo, ArrowLeft: -passo, ArrowDown: -passo }[e.key];
        if (dv) { e.preventDefault(); e.stopPropagation(); const d0 = dRef.current; aoMudar(acoes.raio(acoes.comecarArrasto(d0), d0.raioM + dv)); }
      }}>
      <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r={tamAlvo} className="t01-alca-alvo" />
      <circle className="t01-alca-ponto" cx={x.toFixed(1)} cy={y.toFixed(1)} r={(5.5 / z).toFixed(2)} strokeWidth={2 / z} style={{ fill: 'var(--surface)', stroke: c }} />
    </g>
  );
}

// os metros ao lado do ponteiro (ou da alça da borda), na pílula do rótulo da área (folha 12)
function MetrosAoLado({ d, z }) {
  const rM = d.raioM ?? (d.ponteiro ? raioDoPonto(d.centro, d.ponteiro) : null);
  if (rM == null) return null;
  const r = rM * PX_POR_M;
  const txt = fm(rM);
  const w = [...txt].length * 6.6 + 16;
  const x = d.centro[0] + r + 14 / z + w / 2 / z; const y = d.centro[1] + 4 / z;
  return (
    <g transform={`translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${(1 / z).toFixed(4)})`} pointerEvents="none" data-obstaculo="">
      <rect x={(-w / 2).toFixed(1)} y="-15" width={w.toFixed(1)} height="22" rx="11" style={{ fill: 'var(--surface)', stroke: 'var(--border)' }} />
      <text y="0" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" style={{ fill: 'var(--foreground)', fontVariantNumeric: 'tabular-nums' }}>{txt}</text>
    </g>
  );
}

// a mira do teclado (desenho-de-areas.md, Teclado): uma cruz no ponto que o Enter marca
export function Mira({ p }) {
  const { z } = useMapa();
  if (!p) return null;
  const s = 8 / z;
  return (
    <g className="t01-mira" pointerEvents="none" style={{ stroke: 'var(--foreground)' }} strokeWidth={1.5 / z}>
      <path d={`M${p[0] - s} ${p[1]} H${p[0] + s} M${p[0]} ${p[1] - s} V${p[1] + s}`} />
      <circle cx={p[0]} cy={p[1]} r={3 / z} fill="none" />
    </g>
  );
}

// a frase do leitor de tela: "Ponto 4 de 4", "Forma fechada, 0,8 quilômetro quadrado"
export function falaDoDesenho(d, antes) {
  if (!antes) return '';
  if (d.tipo === 'poligono') {
    if (d.fechada && !antes.fechada) {
      const v = medidaDoDesenho(d);
      return `Forma fechada, ${String(v).replace('.', ',')} ${v === 1 ? 'quilômetro quadrado' : 'quilômetro quadrado'}`;
    }
    if (!d.fechada && d.pts.length > antes.pts.length) return `Ponto ${d.pts.length} de ${d.pts.length}`;
    if (d.pts.length < antes.pts.length) return `Ponto tirado, ${d.pts.length} ${d.pts.length === 1 ? 'ponto' : 'pontos'}`;
  } else if (d.raioM != null && antes.raioM == null) return `Forma fechada, raio de ${d.raioM} metros`;
  return '';
}

export { fm as metros };
