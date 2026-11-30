// O mapa (P-08; 05-recursos/mapa/mapa.md; 09-interacao/mapa.md): a base de BH com a vista da câmera, os nomes postos por
// vista (C-20), as camadas da tela por cima e os controles. Código próprio, sem biblioteca de mapa.
//
// A câmera é o centro (cx, cy, na base de 64 px por km) e o zoom (z = 1 é a base em tamanho natural, como os quadros).
// A vista (viewBox) é o tamanho da caixa dividido pelo zoom, em volta do centro. O que vai por cima mantém o tamanho na
// tela em qualquer zoom: o marcador leva scale(1 / z) e o traço, a largura dividida por z (como os quadros do Replay).
//
// Gestos: arrastar (mouse ou um dedo) move, sem atraso e sem inércia; roda, pinça e duplo clique aproximam em volta do
// ponteiro; setas movem e mais e menos aproximam, com o foco no mapa. Clique é apertar e soltar sem andar mais de 4.
// A câmera anda sozinha (enquadrar, um degrau de zoom) na curva e na duração dos tokens (--dur-slow e --dur-base).
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import bh from '@recursos/mapa/bh.json';
import { nomesDaVista } from './rotulos.js';
import { P, W, H } from './geometria.js';
import { ZoomDoMapa } from './ControlesDoMapa.jsx';
import { tempoDoToken } from '../ds/presenca.js';

const Ctx = createContext(null);
export const useMapa = () => useContext(Ctx);

export const DEGRAUS = [0.5, 0.75, 1, 1.5, 2, 3, 4];
const Z_MIN = DEGRAUS[0];
const Z_MAX = DEGRAUS[DEGRAUS.length - 1];
// o recorte da base: a câmera não deixa a vista sair dele
const LIM = { x0: -20, y0: -20, x1: W + 20, y1: H + 20 };

// a curva única dos tokens (--ease: cubic-bezier(0.16, 1, 0.3, 1)), resolvida em y(t)
function curva(x1, y1, x2, y2) {
  const bx = (t) => 3 * x1 * t * (1 - t) ** 2 + 3 * x2 * t * t * (1 - t) + t ** 3;
  const by = (t) => 3 * y1 * t * (1 - t) ** 2 + 3 * y2 * t * t * (1 - t) + t ** 3;
  return (x) => { let a = 0; let b = 1; for (let i = 0; i < 24; i += 1) { const m = (a + b) / 2; if (bx(m) < x) a = m; else b = m; } return by((a + b) / 2); };
}
function curvaDoToken() {
  const v = getComputedStyle(document.documentElement).getPropertyValue('--ease').trim();
  const m = v.match(/cubic-bezier\(([^)]+)\)/);
  const [a, b, c, d] = m ? m[1].split(',').map(Number) : [0.16, 1, 0.3, 1];
  return curva(a, b, c, d);
}

// além do recorte (direção do Felipe, 01/12: arrastar o mapa pra ver o cartão de um veículo na borda não andava): no
// arrasto, no zoom e no ajuste do cartão, a vista pode passar da borda desenhada até 40% dela, como um mapa sem borda (o
// Google Maps), e o que passa mostra o fundo do mapa. A câmera que a tela pede (a referência, o enquadre, o Centralizar)
// segue presa ao recorte, e os quadros não mudam
const ALEM = 0.4;
const prende = (cam, tam, alem = false) => {
  const w = tam.w / cam.z; const h = tam.h / cam.z;
  const mx = alem ? w * ALEM : 0; const my = alem ? h * ALEM : 0;
  const L = { x0: LIM.x0 - mx, y0: LIM.y0 - my, x1: LIM.x1 + mx, y1: LIM.y1 + my };
  let { cx, cy } = cam;
  if (w >= L.x1 - L.x0) cx = (L.x0 + L.x1) / 2; else cx = Math.min(Math.max(cx, L.x0 + w / 2), L.x1 - w / 2);
  if (h >= L.y1 - L.y0) cy = (L.y0 + L.y1) / 2; else cy = Math.min(Math.max(cy, L.y0 + h / 2), L.y1 - h / 2);
  return { cx, cy, z: cam.z };
};

// o centro e o zoom que enquadram a caixa [x0, y0, x1, y1] na área útil (a caixa menos as margens dos painéis e controles)
export function enquadre(caixa, tam, { margem = 48, topo = 0, direita = 0, baixo = 0, esquerda = 0, zMax = 1, zMin = Z_MIN } = {}) {
  const [x0, y0, x1, y1] = caixa;
  const uw = Math.max(1, tam.w - esquerda - direita - 2 * margem);
  const uh = Math.max(1, tam.h - topo - baixo - 2 * margem);
  const z = Math.max(zMin, Math.min(zMax, uw / Math.max(1, x1 - x0), uh / Math.max(1, y1 - y0)));
  const cxUtil = esquerda + margem + uw / 2; const cyUtil = topo + margem + uh / 2;
  const cx = (x0 + x1) / 2 - (cxUtil - tam.w / 2) / z;
  const cy = (y0 + y1) / 2 - (cyUtil - tam.h / 2) / z;
  return { cx, cy, z };
}

export default function Mapa({
  camera, aoMudarCamera, obstaculos = [], pularNomes = [], semNomes = false, interativo = true, zoomNoDuploClique = true,
  classe = '', estilo, rotulo = 'Mapa', camadas, children, aoClicarMapa, aoMoverPonteiro, cursor, controles = 'zoom',
  aoCentralizar, borda = false, refImperativo,
}) {
  const raiz = useRef(null);
  const [tam, setTam] = useState({ w: 0, h: 0 });
  const [cam, setCam] = useState(() => ({ cx: camera?.cx ?? W / 2, cy: camera?.cy ?? H / 2, z: camera?.z ?? 1 }));
  const camRef = useRef(cam); camRef.current = cam;
  const tamRef = useRef(tam); tamRef.current = tam;
  const [movendo, setMovendo] = useState(false);
  const [nomes, setNomes] = useState([]);
  const anim = useRef(0);

  // o tamanho da caixa
  useLayoutEffect(() => {
    const el = raiz.current; if (!el) return undefined;
    const mede = () => setTam({ w: el.clientWidth, h: el.clientHeight });
    mede();
    const ro = new ResizeObserver(mede); ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const poe = useCallback((c, avisa = true, alem = false) => {
    const n = tamRef.current.w ? prende(c, tamRef.current, alem) : c;
    setCam(n); camRef.current = n;
    if (avisa) aoMudarCamera?.(n);
  }, [aoMudarCamera]);

  // a câmera que a tela pede (o enquadre da referência, ou um enquadre novo): anda até ela na duração do token
  const vaiPara = useCallback((alvo, { anima = true, duracao = '--dur-slow', alem = false } = {}) => {
    cancelAnimationFrame(anim.current);
    const de = camRef.current;
    const para = { cx: alvo.cx ?? de.cx, cy: alvo.cy ?? de.cy, z: Math.min(Z_MAX, Math.max(Z_MIN, alvo.z ?? de.z)) };
    const ms = anima ? tempoDoToken(duracao) : 0;
    if (!ms) { poe(para, true, alem); return; }
    const ease = curvaDoToken();
    const t0 = performance.now();
    setMovendo(true);
    const passo = (agora) => {
      const u = Math.min(1, (agora - t0) / ms); const e = ease(u);
      // o zoom anda em escala logarítmica, pra não acelerar no fim
      const z = Math.exp(Math.log(de.z) + (Math.log(para.z) - Math.log(de.z)) * e);
      poe({ cx: de.cx + (para.cx - de.cx) * e, cy: de.cy + (para.cy - de.cy) * e, z }, u === 1, alem);
      if (u < 1) anim.current = requestAnimationFrame(passo); else setMovendo(false);
    };
    anim.current = requestAnimationFrame(passo);
  }, [poe]);
  useEffect(() => () => cancelAnimationFrame(anim.current), []);

  // a câmera da tela mudou: anda até ela (a primeira vem sem animação)
  const primeira = useRef(true);
  const chaveCam = camera ? `${camera.cx},${camera.cy},${camera.z ?? 1},${camera.chave ?? ''}` : '';
  useEffect(() => {
    if (!camera) return;
    if (primeira.current) { primeira.current = false; poe({ cx: camera.cx, cy: camera.cy, z: camera.z ?? 1 }, false); return; }
    vaiPara(camera, { anima: camera.anima !== false });
  }, [chaveCam]); // eslint-disable-line react-hooks/exhaustive-deps

  // a vista
  const z = cam.z;
  const vw = tam.w / z; const vh = tam.h / z;
  const vx = cam.cx - vw / 2; const vy = cam.cy - vh / 2;
  const paraTela = useCallback((bx, by) => [(bx - vx) * z, (by - vy) * z], [vx, vy, z]);
  const daTela = useCallback((sx, sy) => [vx + sx / z, vy + sy / z], [vx, vy, z]);

  // zoom em volta de um ponto da tela
  const zoomEm = useCallback((novoZ, sx, sy, anima = false) => {
    const c = camRef.current; const t = tamRef.current;
    const z2 = Math.min(Z_MAX, Math.max(Z_MIN, novoZ));
    const bx = c.cx - t.w / (2 * c.z) + sx / c.z; const by = c.cy - t.h / (2 * c.z) + sy / c.z;
    const cx = bx - sx / z2 + t.w / (2 * z2); const cy = by - sy / z2 + t.h / (2 * z2);
    if (anima) vaiPara({ cx, cy, z: z2 }, { duracao: '--dur-base', alem: true }); else poe({ cx, cy, z: z2 }, true, true);
  }, [poe, vaiPara]);
  const degrau = useCallback((dir) => {
    const c = camRef.current; const t = tamRef.current;
    const prox = dir > 0 ? DEGRAUS.find((d) => d > c.z + 1e-3) : [...DEGRAUS].reverse().find((d) => d < c.z - 1e-3);
    if (prox) zoomEm(prox, t.w / 2, t.h / 2, true);
  }, [zoomEm]);

  // os gestos: ponteiros (mouse, dedo, caneta), com clique separado de arrasto
  const ptrs = useRef(new Map());
  const gesto = useRef(null);
  const ondeNaTela = (e) => { const r = raiz.current.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  // o que está por cima do mapa não começa gesto; o diálogo que contém o próprio mapa (o mapa dentro do modal) não conta
  const naoEhDoMapa = (e) => {
    if (e.target.closest('[data-alvo-do-mapa]')) return false;
    const el = e.target.closest('[data-controle-do-mapa], button, a, input, select, textarea, [role="dialog"]');
    return !!el && !(el.getAttribute('role') === 'dialog' && el.contains(raiz.current));
  };
  const aoApertar = (e) => {
    if (!interativo || naoEhDoMapa(e)) return;
    const p = ondeNaTela(e);
    ptrs.current.set(e.pointerId, p);
    if (ptrs.current.size === 1) gesto.current = { tipo: 'talvez', ini: p, cam: camRef.current, alvo: e.target };
    else if (ptrs.current.size === 2) {
      const [a, b] = [...ptrs.current.values()];
      gesto.current = { tipo: 'pinca', d0: Math.hypot(a[0] - b[0], a[1] - b[1]), z0: camRef.current.z, meio: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] };
    }
  };
  const aoMover = (e) => {
    const p = ondeNaTela(e);
    if (aoMoverPonteiro && ptrs.current.size === 0) aoMoverPonteiro(daTela(p[0], p[1]), p, e);
    if (!ptrs.current.has(e.pointerId)) return;
    ptrs.current.set(e.pointerId, p);
    const g = gesto.current; if (!g) return;
    if (g.tipo === 'pinca' && ptrs.current.size >= 2) {
      const [a, b] = [...ptrs.current.values()];
      const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      zoomEm(g.z0 * (d / Math.max(1, g.d0)), g.meio[0], g.meio[1]);
      return;
    }
    if (g.tipo === 'talvez' && Math.hypot(p[0] - g.ini[0], p[1] - g.ini[1]) > 4) {
      g.tipo = 'arrasto'; setMovendo(true);
      try { raiz.current.setPointerCapture(e.pointerId); } catch { /* */ }
    }
    if (g.tipo === 'arrasto') {
      const dx = (p[0] - g.ini[0]) / g.cam.z; const dy = (p[1] - g.ini[1]) / g.cam.z;
      poe({ cx: g.cam.cx - dx, cy: g.cam.cy - dy, z: g.cam.z }, true, true);
    }
  };
  const aoSoltar = (e) => {
    const g = gesto.current;
    const p = ondeNaTela(e);
    ptrs.current.delete(e.pointerId);
    if (ptrs.current.size === 0) {
      if (g?.tipo === 'talvez' && !g.alvo.closest('[data-alvo-do-mapa]')) aoClicarMapa?.(daTela(p[0], p[1]), e);
      if (g?.tipo === 'arrasto' || g?.tipo === 'pinca') setMovendo(false);
      gesto.current = null;
    } else if (ptrs.current.size === 1) {
      const [q] = [...ptrs.current.values()];
      gesto.current = { tipo: 'arrasto', ini: q, cam: camRef.current, alvo: e.target };
    }
  };
  // um arrasto que virou clique não chega aos alvos: o clique só vale quando não andou
  const aoClicarCaptura = (e) => { if (movendoRef.current) { e.stopPropagation(); e.preventDefault(); } };
  const movendoRef = useRef(false); movendoRef.current = movendo;

  // a roda: aproxima em volta do ponteiro, e a página não rola com o ponteiro em cima do mapa
  useEffect(() => {
    const el = raiz.current; if (!el || !interativo) return undefined;
    let t = 0;
    const roda = (e) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const f = Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0018));
      zoomEm(camRef.current.z * f, e.clientX - r.left, e.clientY - r.top);
      setMovendo(true); clearTimeout(t); t = setTimeout(() => setMovendo(false), 160);
    };
    el.addEventListener('wheel', roda, { passive: false });
    return () => { el.removeEventListener('wheel', roda); clearTimeout(t); };
  }, [interativo, zoomEm]);

  const aoDuploClique = (e) => {
    if (!interativo || !zoomNoDuploClique || naoEhDoMapa(e)) return;
    const [sx, sy] = ondeNaTela(e);
    zoomEm(camRef.current.z * 1.5, sx, sy, true);
  };
  const aoTecla = (e) => {
    if (!interativo || e.target !== raiz.current) return;
    const passo = 64 / camRef.current.z; const c = camRef.current;
    const m = { ArrowLeft: [-passo, 0], ArrowRight: [passo, 0], ArrowUp: [0, -passo], ArrowDown: [0, passo] }[e.key];
    if (m) { e.preventDefault(); vaiPara({ cx: c.cx + m[0], cy: c.cy + m[1], z: c.z }, { duracao: '--dur-fast' }); return; }
    if (e.key === '+' || e.key === '=') { e.preventDefault(); degrau(1); }
    if (e.key === '-' || e.key === '_') { e.preventDefault(); degrau(-1); }
  };

  // os nomes: postos quando a vista assenta (arrasto solto, animação no fim, roda parada), longe do que vai por cima.
  // Os obstáculos são os da tela (caixas na base) e as peças em HTML marcadas com data-obstaculo, medidas aqui
  const chaveObs = JSON.stringify(obstaculos);
  useLayoutEffect(() => {
    if (semNomes || !tam.w || movendo) return;
    const el = raiz.current;
    const r = el.getBoundingClientRect();
    const html = [...el.querySelectorAll('[data-obstaculo]')].map((o) => {
      const b = o.getBoundingClientRect();
      return [vx + (b.left - r.left) / z, vy + (b.top - r.top) / z, b.width / z, b.height / z];
    }).filter((b) => b[2] > 0 && b[3] > 0);
    setNomes(nomesDaVista(bh, vx, vy, vw, vh, [...obstaculos, ...html], pularNomes));
  }, [vx, vy, vw, vh, movendo, chaveObs, semNomes, tam.w, pularNomes.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { if (refImperativo) refImperativo.current = { vaiPara, degrau, zoomEm, enquadra: (cx, op) => vaiPara(enquadre(cx, tamRef.current, op)), tam: () => tamRef.current, camera: () => camRef.current }; });

  // quanto a câmera ainda anda até o limite do recorte, em pixels da tela: `abaixo` é o espaço que ela abre embaixo de um
  // ponto (a vista desce), `acima`, em cima (a vista sobe). O cartão no mapa usa pra decidir o lado (01/12)
  const folga = { abaixo: Math.max(0, (LIM.y1 - (vy + vh)) * z), acima: Math.max(0, (vy - LIM.y0) * z) };
  const ctx = useMemo(() => ({ z, vista: { x: vx, y: vy, w: vw, h: vh }, tam, cam, paraTela, daTela, P, vaiPara, degrau, movendo, folga }),
    [z, vx, vy, vw, vh, tam, cam, paraTela, daTela, vaiPara, degrau, movendo]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Ctx.Provider value={ctx}>
      <div ref={raiz} data-tema="claro" className={`map ${classe}`.trim()} style={{ ...estilo, cursor: movendo ? 'grabbing' : (cursor || (interativo ? 'grab' : 'default')), touchAction: interativo ? 'none' : 'auto' }}
        role="application" aria-roledescription="mapa" aria-label={rotulo} tabIndex={interativo ? 0 : -1}
        onPointerDown={aoApertar} onPointerMove={aoMover} onPointerUp={aoSoltar} onPointerCancel={aoSoltar}
        onClickCapture={aoClicarCaptura} onDoubleClick={aoDuploClique} onKeyDown={aoTecla}>
        {borda ? <div aria-hidden="true" className="mapa-borda" /> : null}
        {tam.w ? (
          <svg data-tema="claro" width={tam.w} height={tam.h} viewBox={`${vx} ${vy} ${vw} ${vh}`} preserveAspectRatio="xMidYMid slice"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
            <use href="#rb" />
            {nomes.map((n, i) => <Nome key={i} n={n} />)}
            {camadas}
          </svg>
        ) : null}
        {controles === 'zoom' ? <ControlesDeZoom aoCentralizar={aoCentralizar} /> : controles}
        {children}
        <span className="mapa-atribuicao" data-obstaculo>Dados do mapa ©2026 Google</span>
      </div>
    </Ctx.Provider>
  );
}

// um nome do mapa: ao longo da via (textPath) ou num ponto, com o halo da cor de baixo
const COR = { label: 'var(--map-label)', 'label-park': 'var(--map-label-park)', 'label-city': 'var(--map-label-city)', 'label-water': 'var(--map-label-water)' };
const HALO = { land: 'var(--map-land)', park: 'var(--map-park)', water: 'var(--map-water)' };
function Nome({ n }) {
  const base = { fontFamily: 'Inter, system-ui, sans-serif', strokeWidth: 3.5, strokeLinejoin: 'round', paintOrder: 'stroke' };
  if (n.tipo === 'via') {
    return (
      <text fontSize="12" fontWeight="500" dy="4" style={{ ...base, fill: COR[n.cor], stroke: HALO[n.halo] }}>
        <textPath href={`#${n.ref}`} startOffset={n.offset} textAnchor="middle">{n.texto}</textPath>
      </text>
    );
  }
  if (n.tipo === 'icone') {
    return (
      <g transform={`translate(${n.x.toFixed(1)},${n.y.toFixed(1)}) scale(${n.escala})`} fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: COR[n.cor] }}>
        <path d={n.d} />
      </g>
    );
  }
  return (
    <text x={n.x.toFixed(1)} y={n.y.toFixed(1)} textAnchor={n.ancora} fontSize={n.tamanho} fontWeight={n.peso} fontStyle={n.italico ? 'italic' : undefined}
      letterSpacing={n.espaco} style={{ ...base, fill: COR[n.cor], stroke: HALO[n.halo] }}>{n.texto}</text>
  );
}

// a coluna de zoom (folha 11), a que o Mapa põe com controles='zoom': o ZoomDoMapa (C-228, o zoom único: o mais, o menos e,
// com a tela dizendo pra onde voltar, a mira), a 16 do alto e da direita
export function ControlesDeZoom({ aoCentralizar, estilo }) {
  return <ZoomDoMapa aoCentralizar={aoCentralizar} estilo={{ position: 'absolute', right: 16, top: 16, ...estilo }} />;
}

// o marcador que não cresce com o zoom: translate no ponto e scale(1 / z), como os quadros
// (é obstáculo dos nomes, como manda a C-20: o nome que bate num marcador some ou anda)
export function NoPonto({ x, y, children, obstaculo = true, ...resto }) {
  const { z } = useMapa();
  const s = Math.abs(z - 1) < 1e-6 ? '' : ` scale(${(1 / z).toFixed(4)})`;
  return <g transform={`translate(${x.toFixed(1)},${y.toFixed(1)})${s}`} data-obstaculo={obstaculo ? '' : undefined} {...resto}>{children}</g>;
}
// o rastro e a rota como obstáculo dos nomes: caixas pequenas ao longo da linha (a cada `passo` na base)
export function obstaculosDaLinha(pontos, { passo = 12, meia = 4 } = {}) {
  const out = [];
  for (let i = 1; i < pontos.length; i += 1) {
    const [ax, ay] = pontos[i - 1]; const [bx, by] = pontos[i];
    const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / passo));
    for (let k = 0; k < n; k += 1) { const u = k / n; out.push([ax + (bx - ax) * u - meia, ay + (by - ay) * u - meia, 2 * meia, 2 * meia]); }
  }
  if (pontos.length) { const [x, y] = pontos[pontos.length - 1]; out.push([x - meia, y - meia, 2 * meia, 2 * meia]); }
  return out;
}
// a largura de traço que não cresce com o zoom
export const usePx = () => { const { z } = useMapa(); return (v) => v / z; };
