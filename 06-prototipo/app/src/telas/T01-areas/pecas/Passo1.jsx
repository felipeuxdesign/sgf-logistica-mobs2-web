// Passo 1 · Local (T01-02; folha 15; desenho-de-areas.md): o nome, o uso em cartão de opção e a forma, Polígono ou Raio,
// com o mapa que vira ferramenta de desenho. Continuar só libera com o nome e a forma fechada (R4). Importar KML troca o
// desenho por um polígono só (R5). A medida sai do próprio desenho (P-19).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Target, Ban, MapPin, CircleAlert, CircleX } from 'lucide-react';
import Mapa, { useMapa } from '../../../mapa/Mapa.jsx';
import Icone from '../../../ds/Icone.jsx';
import { CampoTexto, Alternador } from '../../../ds/Campos.jsx';
import { useGlobal } from '../../../estado/global.jsx';
import { FormaDoDesenho, AlcasDoDesenho, Mira, acoes, fechou, temDesenho, textoDaMedida, falaDoDesenho, RAIO_MIN, RAIO_MAX } from './Desenho.jsx';
import ColunaDeZoom from './ColunaDeZoom.jsx';
import { Passo } from './Campos.jsx';
import { lerArquivo, naBase, RECUSA } from '../kml.js';

// o que a dica do mapa diz (desenho-de-areas.md): o próximo passo, ou o que não pode. Com o mouse em cima do primeiro
// ponto, a partir do terceiro, ela diz que o clique fecha, como o "Fechar forma" do Google Earth (piloto 34)
function textoDaDica(d, perto = false) {
  if (d.aviso === 'cruza') return 'A forma não pode se cruzar';
  if (d.aviso === 'minimo') return 'A forma precisa de 3 pontos';
  if (d.tipo === 'raio') {
    if (d.centro == null) return 'Clique no centro da área';
    if (d.raioM == null) return 'Clique pra fixar o raio';
    return 'Arraste a borda pra ajustar o raio';
  }
  if (d.fechada) return 'Arraste os cantos pra ajustar';
  if (!d.pts.length) return 'Clique no mapa pra pôr o primeiro ponto';
  if (d.pts.length < 3) return 'Clique pra pôr o próximo ponto';
  if (perto) return 'Clique pra fechar a forma';
  return 'Clique no primeiro ponto pra fechar a forma';
}

// a dica no ponteiro (o jeito do Google Earth, piloto 34): com o mouse em cima do mapa, ela sai do alto e vai junto da
// mira só nos dois momentos em que o Google Earth faz isso: antes do primeiro ponto (no Raio, antes do centro) e em cima
// do primeiro ponto, pra fechar. Entre um ponto e outro ela fica no alto e o cursor fica limpo (o Leaflet.draw, que
// segue o tempo todo, taparia com a pílula o lugar do próximo ponto). No cursor, embaixo e à direita da mira (16, o
// --space-4), vira pro outro lado perto da borda pra nunca sair do mapa (8 de folga, o --space-2) e some em cima de
// um botão do mapa; fora do mapa, no toque e no teclado, fica no alto, onde sempre esteve
const CONTROLE_DO_MAPA = 'button, input, [data-controle-do-mapa]';
function lugarDaDica(cursor, mapa, dica) {
  if (!cursor || !mapa) return null;
  let x = cursor[0] + 16; let y = cursor[1] + 16;
  if (x + dica[0] > mapa[0] - 8) x = cursor[0] - 16 - dica[0];
  if (y + dica[1] > mapa[1] - 8) y = cursor[1] - 16 - dica[1];
  return { left: Math.max(8, x), top: Math.max(8, y) };
}

// a película do desenho: dentro do modal o mapa ignora o clique (o motor trata o diálogo como controle), então o clique
// que põe o ponto chega por aqui; com data-alvo-do-mapa, o arrastar, a roda e a pinça continuam do mapa
function Pelicula({ aoPor, aoDuplo }) {
  const m = useMapa();
  const ponto = (e) => { const r = e.currentTarget.getBoundingClientRect(); return m.daTela(e.clientX - r.left, e.clientY - r.top); };
  return (
    <div className="t01-pelicula" data-alvo-do-mapa="" aria-hidden="true"
      onClick={(e) => aoPor(ponto(e), e)} onDoubleClick={(e) => { e.stopPropagation(); aoDuplo(ponto(e), e); }} />
  );
}

// a mira do teclado precisa da câmera: nasce no centro da vista
function useCentro() { const m = useMapa(); return [m.cam.cx, m.cam.cy, m.z]; }
function Teclado({ ativo, mira, setMira, aoPor, aoDesfazer }) {
  const [cx, cy, z] = useCentro();
  useEffect(() => {
    if (!ativo) return undefined;
    const raiz = document.querySelector('.t01-mapa-desenho .map');
    if (!raiz) return undefined;
    const tecla = (e) => {
      if (e.target !== raiz) return;
      const passo = (e.shiftKey ? 1 : 8) / z;
      const mv = { ArrowLeft: [-passo, 0], ArrowRight: [passo, 0], ArrowUp: [0, -passo], ArrowDown: [0, passo] }[e.key];
      if (mv) { e.preventDefault(); e.stopPropagation(); setMira((p) => { const b = p || [cx, cy]; return [b[0] + mv[0], b[1] + mv[1]]; }); return; }
      if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); if (!mira) setMira([cx, cy]); else aoPor(mira); return; }
      if (e.key === 'Backspace') { e.preventDefault(); e.stopPropagation(); aoDesfazer(); }
    };
    raiz.addEventListener('keydown', tecla, true);
    return () => raiz.removeEventListener('keydown', tecla, true);
  }, [ativo, mira, cx, cy, z, setMira, aoPor, aoDesfazer]);
  return null;
}

function MapaDoDesenho({ d, setD, uso, camera, setCamera, aoMudarCamera, refMapa, confirmaKml, pedeConfirmaKml, rotuloArea }) {
  const { toque } = useGlobal(); // no toque não há ponteiro: o tracejado é o lado que fecha a forma
  const [ponteiro, setPonteiro] = useState(d.ponteiro || null);
  const [doMouse, setDoMouse] = useState(false); // o primeiro ponto só cresce com o ponteiro de verdade perto
  const [mira, setMira] = useState(null);
  const [aviso, setAviso] = useState(null);
  const [fala, setFala] = useState('');
  // onde está o mouse, pra dica andar com ele: [x, y] na tela do mapa; 'controle' em cima de um botão do mapa; null fora
  const [cursor, setCursor] = useState(null);
  const ultimo = useRef(null);
  const [medidas, setMedidas] = useState({ mapa: null, dica: [0, 0] });
  const refDica = useRef(null);
  const arquivo = useRef(null);
  const antes = useRef(d);
  const desenhando = d.tipo === 'poligono' ? !d.fechada : d.raioM == null;
  const z = camera?.z || 1;
  const tol = (toque ? 22 : 12) / z;
  const perto = !!(doMouse && ponteiro && d.tipo === 'poligono' && !d.fechada && d.pts.length >= 3 && Math.hypot(ponteiro[0] - d.pts[0][0], ponteiro[1] - d.pts[0][1]) <= tol);

  // o leitor ouve cada ponto e o fechamento
  useEffect(() => { const t = falaDoDesenho(d, antes.current); if (t) setFala(t); antes.current = d; }, [d]);

  const muda = (n) => { setAviso(null); setD(n); };
  const por = (p) => { if (!desenhando) return; muda(acoes.porPonto(d, p, tol)); };
  const duplo = () => {
    if (d.tipo !== 'poligono' || d.fechada) return;
    // o duplo clique fecha no último ponto (a decisão de 27/11): o segundo clique do duplo não fica como ponto
    let n = d;
    if (n.pts.length >= 4) { const [a, b] = n.pts.slice(-2); if (Math.hypot(a[0] - b[0], a[1] - b[1]) * z <= 4) n = acoes.desfazer(n); }
    muda(acoes.fechar(n));
  };
  const importar = async (file) => {
    if (!file) return;
    const r = await lerArquivo(file);
    if (r.recusa) { setAviso(r.recusa); return; }
    const pts = naBase(r.pontos);
    setD(acoes.importar(d, pts));
    setAviso(null);
    // a câmera enquadra a forma (movimento.md · Mapa · Enquadrar)
    const xs = pts.map((p) => p[0]); const ys = pts.map((p) => p[1]);
    const t = refMapa.current?.tam?.() || { w: 640, h: 452 };
    const zz = Math.max(0.5, Math.min(2, (t.w - 160) / Math.max(1, Math.max(...xs) - Math.min(...xs)), (t.h - 160) / Math.max(1, Math.max(...ys) - Math.min(...ys))));
    setCamera((c) => ({ cx: (Math.min(...xs) + Math.max(...xs)) / 2, cy: (Math.min(...ys) + Math.max(...ys)) / 2, z: zz, chave: (c?.chave || 0) + 1 }));
  };
  const clicouImportar = () => {
    if (temDesenho(d) && !confirmaKml) { pedeConfirmaKml(); return; }
    arquivo.current?.click();
  };
  // o Centralizar enquadra a forma; sem desenho, volta pra câmera com que o passo abriu
  const centralizar = () => {
    if (!temDesenho(d)) { setCamera((c) => ({ ...c, chave: (c?.chave || 0) + 1 })); return; }
    let caixa;
    if (d.tipo === 'raio') { const r = ((d.raioM ?? 0) * 64) / 1000; caixa = [d.centro[0] - r, d.centro[1] - r, d.centro[0] + r, d.centro[1] + r]; }
    else { const xs = d.pts.map((p) => p[0]); const ys = d.pts.map((p) => p[1]); caixa = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; }
    const t = refMapa.current?.tam?.() || { w: 640, h: 452 };
    const cam = refMapa.current?.camera?.() || camera || { z: 1 };
    const zz = Math.max(0.5, Math.min(cam.z, (t.w - 160) / Math.max(1, caixa[2] - caixa[0]), (t.h - 160) / Math.max(1, caixa[3] - caixa[1])));
    setCamera((c) => ({ cx: (caixa[0] + caixa[2]) / 2, cy: (caixa[1] + caixa[3]) / 2, z: zz, chave: (c?.chave || 0) + 1 }));
  };
  const dica = textoDaDica(d, perto);
  const erro = d.aviso === 'cruza' || d.aviso === 'minimo';
  // a dica vai pro cursor só no começo (nada posto ainda) e no fechar (o mouse em cima do primeiro ponto)
  const momentoDoCursor = d.tipo === 'raio' ? d.centro == null : (!d.pts.length || perto);
  const noCursor = desenhando && momentoDoCursor && !!cursor && !aviso;
  // o tamanho da dica e do mapa, pra ela virar antes da borda
  useLayoutEffect(() => {
    if (!noCursor) return;
    const el = refDica.current; const t = refMapa.current?.tam?.();
    if (!el || !t) return;
    const novo = { mapa: [t.w, t.h], dica: [el.offsetWidth, el.offsetHeight] };
    setMedidas((m) => (m.mapa?.[0] === novo.mapa[0] && m.mapa?.[1] === novo.mapa[1] && m.dica[0] === novo.dica[0] && m.dica[1] === novo.dica[1] ? m : novo));
  });
  const moveuMouse = (e) => {
    if (e.pointerType !== 'mouse') return;
    if (e.target.closest?.(CONTROLE_DO_MAPA)) { setCursor('controle'); return; }
    const r = e.currentTarget.firstElementChild?.getBoundingClientRect();
    if (r) { const c = [e.clientX - r.left, e.clientY - r.top]; ultimo.current = c; setCursor(c); }
  };
  const lugar = noCursor ? lugarDaDica(Array.isArray(cursor) ? cursor : ultimo.current, medidas.mapa, medidas.dica) : null;
  return (
    <div className="t01-mapa-desenho" onPointerMove={moveuMouse} onPointerLeave={() => setCursor(null)}
      onDragOver={(e) => { if ([...(e.dataTransfer?.items || [])].some((i) => i.kind === 'file')) e.preventDefault(); }}
      onDrop={(e) => { e.preventDefault(); const file = e.dataTransfer?.files?.[0]; if (file) importar(file); }}>
      <Mapa camera={camera} aoMudarCamera={aoMudarCamera} refImperativo={refMapa} estilo={{ width: '100%', height: 452 }} controles={null} borda rotulo={`Mapa de desenho de ${rotuloArea}`}
        zoomNoDuploClique={!desenhando} cursor={desenhando ? 'crosshair' : undefined}
        aoMoverPonteiro={(p, s, e) => { if (e.pointerType === 'mouse') { setPonteiro(p); setDoMouse(true); } }}
        camadas={<><FormaDoDesenho d={{ ...d, ponteiro: !desenhando ? null : toque ? (d.tipo === 'poligono' && d.pts.length >= 3 ? d.pts[0] : null) : ponteiro }} uso={uso} /><Mira p={mira} /></>}>
        {desenhando ? <Pelicula aoPor={por} aoDuplo={duplo} /> : null}
        <Teclado ativo={desenhando} mira={mira} setMira={setMira} aoPor={por} aoDesfazer={() => muda(acoes.desfazer(d))} />
        <AlcasDoDesenho d={d} uso={uso} aoMudar={muda} perto={perto} rotuloArea={rotuloArea} />
        {aviso ? (
          <div className="bn dst t01-aviso-kml" role="alert" data-obstaculo=""><Icone de={CircleX} /><span className="bc"><b>{RECUSA[aviso]}</b></span></div>
        ) : (
          <div ref={refDica} className={`mh2 t01-dica${erro ? ' erro' : ''}${noCursor ? ` no-cursor${cursor === 'controle' ? ' sob-controle' : ''}` : ''}`}
            data-obstaculo={noCursor ? undefined : ''} aria-live="polite" style={lugar || undefined}><Icone de={erro ? CircleAlert : MapPin} />{dica}</div>
        )}
        <ColunaDeZoom aoCentralizar={centralizar} />
        <div className="gl t01-desenho-botoes" data-controle-do-mapa="" data-obstaculo="">
          <button type="button" className={`bt g sm${temDesenho(d) ? '' : ' ds'}`} aria-disabled={temDesenho(d) ? undefined : 'true'}
            onClick={() => { if (temDesenho(d)) muda(acoes.desfazer(d)); }}>Desfazer ponto</button>
          <button type="button" className="bt g sm" onClick={clicouImportar}>Importar KML</button>
        </div>
      </Mapa>
      <input ref={arquivo} type="file" accept=".kml,application/vnd.google-earth.kml+xml" hidden
        onChange={(e) => { importar(e.target.files?.[0]); e.target.value = ''; }} />
      <span className="ocultar-leitor" aria-live="polite">{fala}</span>
    </div>
  );
}

export default function Passo1({ f, set, camera, setCamera, aoMudarCamera, refMapa }) {
  const d = f.d;
  const setD = (n) => set({ d: n, confirmaTroca: null });
  const trocaForma = (tipo) => {
    if (tipo === d.tipo) { set({ confirmaTroca: null }); return; }
    // com desenho, o alternador pede confirmação: a dica e o segundo clique (desenho-de-areas.md)
    if (temDesenho(d) && f.confirmaTroca !== tipo) { set({ confirmaTroca: tipo }); return; }
    set({ d: acoes.trocarTipo(d, tipo), confirmaTroca: null });
  };
  const medida = fechou(d) ? textoDaMedida(d) : null;
  const usos = [
    { valor: 'operacao', rotulo: 'Área de operação', texto: 'Alerta quando sai.', icone: Target, fundo: 'var(--area-operacao-bg)', cor: 'var(--area-operacao)' },
    { valor: 'proibida', rotulo: 'Área proibida', texto: 'Alerta quando entra.', icone: Ban, fundo: 'var(--destructive-bg)', cor: 'var(--destructive)' },
  ];
  const andaUso = (e, i) => {
    const j = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!j) return;
    e.preventDefault();
    const k = (i + j + usos.length) % usos.length;
    set({ uso: usos[k].valor });
    requestAnimationFrame(() => e.currentTarget?.parentElement?.querySelectorAll('[role="radio"]')[k]?.focus());
  };
  return (
    <div className="t01-p1">
      <div className="t01-p1-form">
        <CampoTexto rotulo="Nome da área" obrigatorio valor={f.nome} aoMudar={(v) => set({ nome: v })} ajuda="Aparece no alerta e no Log." />
        <div className="f" style={{ width: '100%' }} role="radiogroup" aria-labelledby="t01-uso-rot">
          <span className="fh" id="t01-uso-rot">Uso<span className="rq">*</span></span>
          {usos.map((u, i) => {
            const on = f.uso === u.valor;
            return (
              <button key={u.valor} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} className={`oc t01-oc${on ? ' on' : ''}`}
                style={{ padding: '10px var(--space-3)' }} onClick={() => set({ uso: u.valor })} onKeyDown={(e) => andaUso(e, i)}>
                <span className="oi" style={{ background: u.fundo, color: u.cor }}><Icone de={u.icone} /></span>
                <span style={{ display: 'flex', flexDirection: 'column', fontSize: 13, lineHeight: '18px' }}>
                  <b style={{ fontWeight: 600, color: on ? 'var(--primary)' : undefined }}>{u.rotulo}</b>
                  <span className="hl">{u.texto}</span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="f" style={{ width: '100%' }}>
          <span className="fh" id="t01-forma-rot">Forma</span>
          <Alternador rotulo="Forma" valor={d.tipo} aoMudar={trocaForma}
            opcoes={[{ valor: 'poligono', rotulo: 'Polígono' }, { valor: 'raio', rotulo: 'Raio' }]} />
          {f.confirmaTroca ? <span className="hl t01-aviso-troca" role="status">Trocar apaga o desenho</span>
            : medida ? <span className="hl" aria-live="polite">{medida}</span> : null}
        </div>
        {d.tipo === 'raio' && d.raioM != null ? (
          <div className="f" style={{ width: '100%' }}>
            <span className="fh">Raio<span className="rq">*</span></span>
            <Passo valor={d.raioM} unidade="m" passo={10} min={RAIO_MIN} max={RAIO_MAX} rotulo="Raio, em metros"
              aoMudar={(v) => {
                if (v < RAIO_MIN || v > RAIO_MAX) set({ d: acoes.raio(acoes.comecarArrasto(d), v), erroRaio: true });
                else set({ d: acoes.raio(acoes.comecarArrasto(d), v), erroRaio: false });
              }} />
            {f.erroRaio ? <span className="hl er" role="alert"><Icone de={CircleX} t={14} />Entre 50 e 5.000 metros.</span>
              : <span className="hl">Entre 50 e 5.000 metros. O círculo no mapa acompanha.</span>}
          </div>
        ) : null}
      </div>
      <MapaDoDesenho d={d} setD={setD} uso={f.uso} camera={camera} setCamera={setCamera} aoMudarCamera={aoMudarCamera} refMapa={refMapa} rotuloArea={f.nome || 'a área'}
        confirmaKml={f.confirmaTroca === 'kml'} pedeConfirmaKml={() => set({ confirmaTroca: 'kml' })} />
    </div>
  );
}

export const passo1Valido = (f) => !!f.nome.trim() && fechou(f.d);
export function bloqueioDoPasso1(f) {
  const semNome = !f.nome.trim(); const aberta = !fechou(f.d);
  if (semNome && aberta) return 'Dê um nome e feche a forma no mapa';
  if (semNome) return 'Dê um nome à área';
  if (aberta) return 'Feche a forma no mapa';
  return null;
}
