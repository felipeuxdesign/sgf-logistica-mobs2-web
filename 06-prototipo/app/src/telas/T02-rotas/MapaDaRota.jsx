// O mapa do assistente (folhas 11 e 12; 09-interacao/mapa.md, T02): a UO de saída com a cerca, o previsto do mock, os
// pinos dos locais na ordem da sequência e, com o Incluir local no mapa ligado, a mira, a dica e o Novo local preso no
// pino. O pino da linha que se arrasta sobe; o local solto fica em primary; arrastar o pino muda o lugar, não a ordem,
// e deixa o fantasma tracejado onde estava. O mapa não calcula nada (P-08): o km e os horários vêm do mock (D·7).
import { DesenhoDaParada, CercaDaUo, DesenhoDaUo, Previsto } from '../../mapa/marcadores.jsx';
import { useLayoutEffect, useRef, useState } from 'react';
import { Plus, MapPin, X } from 'lucide-react';
import Mapa, { NoPonto, usePx, useMapa, obstaculosDaLinha } from '../../mapa/Mapa.jsx';
import { P, LL } from '../../mapa/geometria.js';
import Icone from '../../ds/Icone.jsx';
import { useDica } from '../../ds/Dica.jsx';
import { CampoTexto } from '../../ds/Campos.jsx';
import { UOS } from '../../dados/mock.js';
import { MEIA } from '../../dados/formatos.js';
import { CampoHoraT02 } from './campos.jsx';
import { TRACADOS, faixaDeHora } from './dados.js';
import { baixoDaHora } from './Sequencia.jsx';

// a cerca da UO e o marcador de 28 com o nome e o halo da terra: a peça comum (src/mapa/marcadores.jsx)
function Cerca({ x, y }) { return <CercaDaUo x={x} y={y} />; }
function MarcadorDaUo({ x, y, nome }) { return <NoPonto x={x} y={y}><DesenhoDaUo nome={nome} /></NoPonto>; }

// o pino do local: pendente (anel muted), destacado (primary, o solto e o marcado), levantado (sobe 8 com a sombra)
function PinoDoLocal({ x, y, n, nome, estado, aoClicar, aoArrastar, rotulo }) {
  const { ref: _ref, ...d } = useDica(`${n} · ${nome}`);
  const { daTela, tam } = useMapa();
  const gesto = useRef(null);
  const aoApertar = (e) => {
    e.stopPropagation();
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const svg = e.currentTarget.ownerSVGElement || e.currentTarget.closest('svg');
    gesto.current = { x0: e.clientX, y0: e.clientY, comecou: false, svg, pid: e.pointerId };
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* */ }
  };
  const ponto = (e) => {
    const r = gesto.current.svg.getBoundingClientRect();
    return daTela(Math.max(0, Math.min(tam.w, e.clientX - r.left)), Math.max(0, Math.min(tam.h, e.clientY - r.top)));
  };
  const aoMover = (e) => {
    const g = gesto.current; if (!g || g.pid !== e.pointerId) return;
    if (!g.comecou && Math.hypot(e.clientX - g.x0, e.clientY - g.y0) <= 4) return;
    g.comecou = true;
    aoArrastar?.('move', ponto(e));
  };
  const aoSoltar = (e) => {
    const g = gesto.current; if (!g || g.pid !== e.pointerId) return;
    gesto.current = null;
    if (g.comecou) aoArrastar?.('fim', ponto(e)); else aoClicar?.();
  };
  const alvo = {
    'data-alvo-do-mapa': '', role: 'button', tabIndex: 0, 'aria-label': rotulo, style: { cursor: 'pointer', touchAction: 'none' },
    onPointerDown: aoApertar, onPointerMove: aoMover, onPointerUp: aoSoltar, onPointerCancel: () => { gesto.current = null; aoArrastar?.('cancela'); },
    onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aoClicar?.(); } },
    ...d,
  };
  if (estado === 'levantado') {
    return (
      <NoPonto x={x} y={y} {...alvo}>
        <ellipse cx="0" cy="4" rx="10" ry="3.5" opacity="0.55" style={{ fill: 'var(--veil)' }} />
        <g transform="translate(0,-8)">
          <circle r="13" strokeWidth="2" style={{ fill: 'var(--primary)', stroke: 'var(--surface)' }} />
          <text y="4.5" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="700" style={{ fill: 'var(--primary-foreground)' }}>{n}</text>
        </g>
      </NoPonto>
    );
  }
  if (estado === 'destacado') {
    return (
      <NoPonto x={x} y={y} {...alvo}>
        <DesenhoDaParada n={n} estado="destacado" />
      </NoPonto>
    );
  }
  return (
    <NoPonto x={x} y={y} {...alvo}>
      <DesenhoDaParada n={n} estado="pendente" />
    </NoPonto>
  );
}

// o local novo (folha 11, Local novo): a gota em primary com o mais e o anel tracejado no ponto
function PinoNovo({ x, y }) {
  const px = usePx();
  return (
    <>
      <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r={px(9)} fill="none" strokeWidth={px(1.5)} strokeDasharray={`${px(3)} ${px(3)}`} style={{ stroke: 'var(--primary)' }} data-obstaculo="" />
      <NoPonto x={x} y={y}>
        <path d="M0 0 C -6 -8 -10 -11.5 -10 -17 A 10 10 0 1 1 10 -17 C 10 -11.5 6 -8 0 0 Z" strokeWidth="2" style={{ fill: 'var(--primary)', stroke: 'var(--surface)' }} />
        <g transform="translate(0,-17)"><path d="M0 -4.5 V4.5 M-4.5 0 H4.5" strokeWidth="2.2" strokeLinecap="round" style={{ stroke: 'var(--primary-foreground)' }} /></g>
      </NoPonto>
    </>
  );
}

// o fantasma do pino arrastado (folha 11, Parada · arrastada no mapa): o anel tracejado onde estava e o fio até o novo
function Fantasma({ de, para }) {
  const px = usePx();
  return (
    <g aria-hidden="true">
      <path d={`M${de[0].toFixed(1)} ${de[1].toFixed(1)} L${para[0].toFixed(1)} ${para[1].toFixed(1)}`} strokeWidth={px(1.5)} strokeDasharray={`${px(3)} ${px(4)}`} strokeLinecap="round" style={{ stroke: 'var(--muted-foreground)' }} />
      <circle cx={de[0].toFixed(1)} cy={de[1].toFixed(1)} r={px(11)} fillOpacity="0.6" strokeWidth={px(1.5)} strokeDasharray={`${px(3)} ${px(3)}`} style={{ fill: 'var(--surface)', stroke: 'var(--muted-foreground)' }} />
    </g>
  );
}

// o Novo local, preso no pino: do lado com espaço, a 22 dele e a 40 da borda, no mínimo; na altura, 120 acima do ponto,
// dentro do mapa (abaixo do Incluir e da dica em cima, e 48 embaixo, a linha da marca do Google)
function NovoLocal({ novo, aoMudar, aoCancelar, aoIncluir }) {
  const { paraTela, tam } = useMapa();
  const caixa = useRef(null);
  const [h, setH] = useState(286);
  useLayoutEffect(() => { if (caixa.current) setH(caixa.current.offsetHeight); });
  const [bx, by] = P(novo.ponto[0], novo.ponto[1]);
  const [sx, sy] = paraTela(bx, by);
  const W = 264;
  const esq = sx - 22 - W;
  let left = esq >= 36 ? Math.max(40, esq) : sx + 22;
  if (left + W > tam.w - 16) left = Math.max(16, tam.w - 16 - W);
  const topo = sy - 120;
  const preso = topo + h > tam.h - 48;
  // nunca em cima do Incluir nem da dica do modo (que vão até 100 do topo)
  const estilo = preso ? { left, bottom: 48, top: 'auto' } : { left, top: Math.max(100, topo) };
  const errJanela = novo.de && novo.ate && novo.ate < novo.de ? 'A hora final vem depois da inicial' : null;
  const bloqueio = !novo.nome?.trim() ? 'Dê um nome ao local' : errJanela;
  const { ref: _r, ...dica } = useDica(bloqueio || '');
  return (
    <div ref={caixa} className="mform" style={estilo} data-controle-do-mapa data-obstaculo role="dialog" aria-label="Novo local">
      <span className="t02-mform-titulo">Novo local</span>
      <CampoTexto rotulo="Nome" obrigatorio valor={novo.nome} aoMudar={(v) => aoMudar({ nome: v })} autoFocus={false} />
      <div className="t02-mform-par">
        <CampoTexto rotulo="Pedido" valor={novo.pedido} aoMudar={(v) => aoMudar({ pedido: v })} largura="auto" />
        <CampoTexto rotulo="Volumes" valor={novo.volumes ?? ''} inputMode="numeric" aoMudar={(v) => aoMudar({ volumes: v.replace(/\D/g, '') })} largura="auto" />
      </div>
      <div className="f" style={{ width: '100%' }} role="group" aria-label="Janela">
        <span className="fh">Janela</span>
        <div className="t02-mform-janela">
          <CampoHoraT02 semRotulo tabular rotuloAcessivel="Janela, de" valor={novo.de} aoMudar={(v) => aoMudar({ de: v })} />
          <span className="hl">até</span>
          <CampoHoraT02 semRotulo tabular rotuloAcessivel="Janela, até" valor={novo.ate} aoMudar={(v) => aoMudar({ ate: v })} erro={errJanela} />
        </div>
        {errJanela ? <span className="hl er" role="alert">{errJanela}</span> : null}
      </div>
      <div className="t02-mform-bts">
        <button type="button" className="bt s sm" onClick={aoCancelar}>Cancelar</button>
        <button type="button" className={`bt p sm${bloqueio ? ' ds' : ''}`} aria-disabled={bloqueio ? 'true' : undefined} onClick={() => { if (!bloqueio) aoIncluir(); }} {...(bloqueio ? dica : {})}>Incluir na rota</button>
      </div>
    </div>
  );
}

// o cartão da parada (09-interacao/mapa.md, Parada e local da rota; D·5): o número, o nome, o endereço e o horário do mock
function CartaoDaParada({ l, n, r, aoFechar }) {
  const { paraTela, tam } = useMapa();
  const caixa = useRef(null);
  const [h, setH] = useState(88);
  useLayoutEffect(() => { if (caixa.current) setH(caixa.current.offsetHeight); });
  if (!l.ponto) return null;
  const [bx, by] = P(l.ponto[0], l.ponto[1]);
  const [sx, sy] = paraTela(bx, by);
  const W = 248;
  const left = Math.max(8, Math.min(tam.w - 8 - W, sx - W / 2));
  const top = sy - 22 - h >= 8 ? sy - 22 - h : Math.min(tam.h - 8 - h, sy + 22);
  const b = baixoDaHora(l, r);
  return (
    <div ref={caixa} className="t02-cartao cam-pop" data-estado="aberto" style={{ left, top, width: W }} data-controle-do-mapa role="dialog" aria-label={`${n} · ${l.cliente}`}>
      <div className="t02-cartao-cab">
        <span className="t02-cartao-n">{n}</span>
        <b>{l.cliente}</b>
        <button type="button" className="bt g io sm" aria-label="Fechar" onClick={aoFechar}><Icone de={X} /></button>
      </div>
      <small>{l.endereco ? `${l.endereco}${l.bairro ? ` · ${l.bairro}` : ''}` : MEIA}</small>
      <span className="t02-cartao-hora tab-num">{r?.hora || MEIA}{l.janela ? ` · janela ${faixaDeHora(l.janela)}` : ''}</span>
      {b && (b.texto === 'pelo endereço' || b.texto.startsWith('espera') || b.texto.startsWith('antes')) ? <small style={b.cor ? { color: b.cor } : undefined}>{b.texto}</small> : null}
    </div>
  );
}

// a dica do Incluir: no meio do topo; desce pra baixo do botão quando bateria nele
function DicaDoIncluir({ refBotao }) {
  const el = useRef(null);
  const { tam } = useMapa();
  const [topo, setTopo] = useState(16);
  useLayoutEffect(() => {
    const b = refBotao.current; const d = el.current;
    if (!b || !d) return;
    const esq = tam.w / 2 - d.offsetWidth / 2;
    setTopo(esq < b.offsetLeft + b.offsetWidth + 8 ? b.offsetTop + b.offsetHeight + 8 : 16);
  }, [tam.w, refBotao]);
  return (
    <div ref={el} className="mh2 t02-dica-mapa" style={{ top: topo }} data-obstaculo aria-live="polite">
      <Icone de={MapPin} />Clique no mapa onde fica o local
    </div>
  );
}

export default function MapaDaRota({
  uo, seq, res, camera, aoMudarCamera, refMapa, altura, estilo, marcado, solto, levantado, incluir, aoIncluir, novo, aoNovo, aoCancelarNovo, aoIncluirNovo,
  aoClicarMapa, aoClicarPino, aoMoverPino, cartao, aoFecharCartao, aoCentralizar, obstaculosExtra = [],
}) {
  const botao = useRef(null);
  const [arr, setArr] = useState(null); // o pino que se arrasta: { id, de, para }
  const pUo = P(UOS[uo].ponto[0], UOS[uo].ponto[1]);
  const pontos = res.tracado ? TRACADOS[res.tracado] : null;
  const pos = Object.fromEntries(seq.map((l, i) => [l.id, i + 1]));
  const comPonto = seq.filter((l) => l.ponto);
  const especiais = new Set([levantado, solto, marcado, arr?.id].filter(Boolean));
  const ordem = [...comPonto.filter((l) => !especiais.has(l.id)), ...comPonto.filter((l) => especiais.has(l.id) && l.id !== levantado && l.id !== arr?.id), ...comPonto.filter((l) => l.id === levantado || l.id === arr?.id)];
  // o previsto é obstáculo dos nomes com a folga de 6 de cada lado (calibrada contra os quadros T02-02 a T02-05)
  const obstaculos = [...(pontos ? obstaculosDaLinha(pontos, { passo: 4, meia: 6 }) : []), ...obstaculosExtra];
  const camadas = (
    <>
      <Cerca x={pUo[0]} y={pUo[1]} />
      {pontos ? <Previsto pontos={pontos} /> : null}
      {arr ? <Fantasma de={arr.de} para={arr.para} /> : null}
      {ordem.map((l) => {
        const [x, y] = arr?.id === l.id ? arr.para : P(l.ponto[0], l.ponto[1]);
        const estado = l.id === levantado || arr?.id === l.id ? 'levantado' : (l.id === solto || l.id === marcado ? 'destacado' : 'pendente');
        return (
          <PinoDoLocal key={l.id} x={x} y={y} n={pos[l.id]} nome={l.cliente} estado={estado} rotulo={`${pos[l.id]} · ${l.cliente}`}
            aoClicar={() => aoClicarPino(l.id)}
            aoArrastar={(fase, p) => {
              if (fase === 'move') setArr({ id: l.id, de: P(l.ponto[0], l.ponto[1]), para: p });
              else if (fase === 'fim') { setArr(null); aoMoverPino(l.id, LL(p[0], p[1])); }
              else setArr(null);
            }} />
        );
      })}
      <MarcadorDaUo x={pUo[0]} y={pUo[1]} nome={UOS[uo].nome} />
      {novo?.ponto ? (() => { const [x, y] = P(novo.ponto[0], novo.ponto[1]); return <PinoNovo x={x} y={y} />; })() : null}
    </>
  );
  const lCartao = cartao ? seq.find((l) => l.id === cartao) : null;
  return (
    <Mapa camera={camera} aoMudarCamera={aoMudarCamera} refImperativo={refMapa} rotulo="Mapa da rota" cursor={incluir ? 'crosshair' : undefined}
      estilo={{ position: 'relative', flex: 1, height: altura, borderRadius: 0, ...estilo }} obstaculos={obstaculos} camadas={camadas}
      aoClicarMapa={(p) => aoClicarMapa(LL(p[0], p[1]))} aoCentralizar={aoCentralizar}>
      <button ref={botao} type="button" className={`gl t02-incluir${incluir ? ' on' : ''}`} aria-pressed={!!incluir} data-controle-do-mapa data-obstaculo onClick={aoIncluir}>
        <Icone de={Plus} />Incluir local no mapa
      </button>
      {incluir ? <DicaDoIncluir refBotao={botao} /> : null}
      {novo?.ponto ? <NovoLocal novo={novo} aoMudar={aoNovo} aoCancelar={aoCancelarNovo} aoIncluir={aoIncluirNovo} /> : null}
      {lCartao ? <CartaoDaParada l={lCartao} n={pos[lCartao.id]} r={res.porId[lCartao.id]} aoFechar={aoFecharCartao} /> : null}
    </Mapa>
  );
}
