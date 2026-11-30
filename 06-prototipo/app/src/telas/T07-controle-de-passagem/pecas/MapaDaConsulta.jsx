// O mapa da consulta por ponto (09-interacao/mapa.md, T07): clicar marca o ponto; o ponto e a borda do raio arrastam, e o
// campo do raio acompanha, de 50 a 5.000 m; mexer no ponto com a consulta aplicada reabre a consulta (R6). Com o resultado,
// os trajetos e os pinos de passagem; com a passagem aberta, o trecho parado, as rodelas e a entrada e a saída (R5, C-224).
//
// A caixa do mapa passa 24 da altura em cima e embaixo, recortada (o mesmo recorte do viewBox dos quadros, 888 × 912 numa
// caixa de 864): assim a vista que põe os nomes é a mesma do gerador dos quadros (C-20). As peças por cima ficam no lugar
// do quadro, e a caixa delas pros nomes é a que o gerador usou (as de cima 24 acima, as de baixo 24 abaixo).
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import Mapa, { useMapa } from '../../../mapa/Mapa.jsx';
import { ZoomDoMapa } from '../../../mapa/ControlesDoMapa.jsx';
import { LL } from '../../../mapa/geometria.js';
import Icone from '../../../ds/Icone.jsx';
import { UoMarca, Trajeto, PinoDePassagem, Rodela, Raio, PinoDaConsulta } from './Marcas.jsx';
import { RAIO, PX_POR_M, raioNaBase, naBase, larguraDaPilula, textoDoRaio, corDaSerie } from '../dados.js';

// com o ponto marcado, o gerador dos quadros deixa o Prado de fora (todos os quadros com o ponto, no computador e no tablet)
const PULA_COM_PONTO = ['Prado'];
const SEM_PULO = [];
const limita = (m) => Math.min(RAIO.maximo_m, Math.max(RAIO.minimo_m, m));
const dez = (m) => Math.round(m / 10) * 10;

// a dica do que fazer, no alto do mapa (não é controle): a pílula clara com o alfinete
// centrada no alto; no mapa estreito (o celular de 360), encosta à esquerda antes de passar por baixo do zoom, e só quebra
// em duas linhas quando nem assim cabe
function DicaDoMapa({ texto, topo, refDica, centro, maximo }) {
  if (!texto) return null;
  return (
    <div ref={refDica} className="mh2 t07-dica-mapa" role="status"
      style={{ position: 'absolute', left: centro ?? '50%', top: topo, transform: 'translateX(-50%)', maxWidth: maximo || undefined }}>
      <Icone de={MapPin} />{texto}
    </div>
  );
}

// o que arrasta no mapa: o ponto e a alça do raio (09-interacao/desenho-de-areas.md · Raio). O arrasto é do ponteiro
// que apertou nele; o mapa não começa a andar. No teclado, as setas movem o ponto (8, ou 1 com Shift) e mudam o raio (10 m)
function useArrasto({ centro, aoMoverPonto, aoMudarRaio }) {
  const m = useMapa();
  const a = useRef(null);
  const daTela = (e) => { const r = a.current.r; return m.daTela(e.clientX - r.left, e.clientY - r.top); };
  const handlers = (tipo) => ({
    onPointerDown: (e) => {
      if (e.button != null && e.button !== 0) return;
      e.stopPropagation();
      const svg = e.currentTarget.ownerSVGElement;
      a.current = { tipo, id: e.pointerId, r: svg.getBoundingClientRect(), moveu: false };
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* */ }
    },
    onPointerMove: (e) => {
      const g = a.current; if (!g || g.id !== e.pointerId) return;
      g.moveu = true;
      const [bx, by] = daTela(e);
      if (tipo === 'ponto') aoMoverPonto(LL(bx, by), false);
      else aoMudarRaio(limita(dez(Math.hypot(bx - centro[0], by - centro[1]) / PX_POR_M)), false);
    },
    onPointerUp: (e) => {
      const g = a.current; if (!g || g.id !== e.pointerId) return;
      a.current = null;
      if (g.moveu) {
        const [bx, by] = daTela(e);
        if (tipo === 'ponto') aoMoverPonto(LL(bx, by), true);
        else aoMudarRaio(limita(dez(Math.hypot(bx - centro[0], by - centro[1]) / PX_POR_M)), true);
      }
    },
    onPointerCancel: () => { a.current = null; },
    onClick: (e) => e.stopPropagation(),
  });
  return handlers;
}

function Camadas({ faixa, uos, ponto, raio, trajetos, editando, pinos, aberta, trecho, marcas, rodelas, rodelaAberta, aoAbrirPino, aoAbrirRodela,
  aoMoverPonto, aoMudarRaio, aoMarcarNaUo }) {
  const m = useMapa();
  const centro = ponto ? naBase(ponto) : null;
  const handlers = useArrasto({ centro, aoMoverPonto, aoMudarRaio });
  const z = m.z;
  const cor = (s) => corDaSerie(s);
  const outros = aberta ? trajetos.filter((t) => t.ativo !== aberta.ativo) : trajetos;
  return (
    <>
      {uos.map((u) => <UoMarca key={u.id} x={u.base[0]} y={u.base[1]} nome={u.nome} aoClicar={() => aoMarcarNaUo(u)} rotulo={`${u.nome}: marcar o ponto aqui`} />)}
      {aberta || editando ? (
        <g opacity="0.3" className="t07-camada">{outros.map((t) => <Trajeto key={t.ativo} pontos={t.pontos} cor={cor(t.serie)} />)}</g>
      ) : trajetos.map((t) => <Trajeto key={t.ativo} pontos={t.pontos} cor={cor(t.serie)} />)}
      {aberta && trecho ? <Trajeto pontos={trecho.pontos} cor={cor(aberta.serie)} largura={4.5} contorno={8.5} /> : null}
      {aberta ? rodelas.map((r) => (
        <Rodela key={r.k} x={r.x} y={r.y} direcao={r.direcao} marcada={rodelaAberta === r.k}
          rotulo={`Posicionamento das ${r.dataHora.slice(11, 19)}`} aoClicar={(e) => { e.stopPropagation(); aoAbrirRodela(r.k); }} />
      )) : null}
      {!aberta && !editando ? pinos.map((p) => {
        const lado = centro && p.base[0] - centro[0] < -8 ? 'esq' : 'dir';
        return (
          <PinoDePassagem key={p.chave} x={p.base[0]} y={p.base[1]} cor={cor(p.serie)} texto={p.rotulo} largura={larguraDaPilula(p.rotulo)} lado={lado}
            rotulo={`Passagem do ${p.rotulo}`} aoClicar={(e) => { e.stopPropagation(); aoAbrirPino(p, e.currentTarget); }} />
        );
      }) : null}
      {centro ? (
        <>
          <Raio x={centro[0]} y={centro[1]} r={raioNaBase(raio)} texto={textoDoRaio(raio)} largura={larguraDaPilula(textoDoRaio(raio))}
            alcaProps={{
              'data-alvo-do-mapa': '', role: 'slider', tabIndex: 0, 'aria-label': 'Raio de detecção', 'aria-valuemin': RAIO.minimo_m, 'aria-valuemax': RAIO.maximo_m,
              'aria-valuenow': raio, 'aria-valuetext': textoDoRaio(raio), className: 't07-alca',
              onKeyDown: (e) => {
                const passo = { ArrowUp: 10, ArrowRight: 10, ArrowDown: -10, ArrowLeft: -10 }[e.key];
                if (passo) { e.preventDefault(); e.stopPropagation(); aoMudarRaio(limita(raio + passo), true); }
              },
              ...handlers('raio'),
            }} />
          <PinoDaConsulta x={centro[0]} y={centro[1]} pinoProps={{
            'data-alvo-do-mapa': '', role: 'button', tabIndex: 0, 'aria-label': 'Ponto da consulta: arraste ou use as setas', className: 't07-pino',
            onKeyDown: (e) => {
              const p = e.shiftKey ? 1 : 8;
              const mv = { ArrowLeft: [-p, 0], ArrowRight: [p, 0], ArrowUp: [0, -p], ArrowDown: [0, p] }[e.key];
              if (mv) { e.preventDefault(); e.stopPropagation(); aoMoverPonto(LL(centro[0] + mv[0] / z, centro[1] + mv[1] / z), true); }
            },
            ...handlers('ponto'),
          }} />
        </>
      ) : null}
      {aberta && marcas ? (
        <>
          <PinoDePassagem x={marcas.entrada.x} y={marcas.entrada.y} cor={cor(aberta.serie)} texto={marcas.entrada.texto} largura={marcas.entrada.largura} lado={marcas.entrada.lado} />
          {marcas.saida ? <PinoDePassagem x={marcas.saida.x} y={marcas.saida.y} cor={cor(aberta.serie)} texto={marcas.saida.texto} largura={marcas.saida.largura} lado={marcas.saida.lado} /> : null}
        </>
      ) : null}
    </>
  );
}

export default function MapaDaConsulta({
  faixa, camera, refMapa, aoMudarCamera, dica, uos, ponto, raio, trajetos, editando, pinos, aberta, trecho, marcas, rodelas, rodelaAberta,
  aoMarcar, aoMoverPonto, aoMudarRaio, aoAbrirPino, aoAbrirRodela, aoCentralizar, children, obstaculosExtras = [],
}) {
  const corte = faixa === 'mob' ? 0 : 24;
  const margem = faixa === 'mob' ? 12 : 16;
  const refDica = useRef(null);
  const caixa = useRef(null);
  const [medidas, setMedidas] = useState({ dica: 0, w: 0, h: 0 });
  useLayoutEffect(() => {
    const w = caixa.current?.clientWidth || 0; const h = caixa.current?.clientHeight || 0;
    const d = refDica.current?.offsetWidth || 0;
    if (w !== medidas.w || h !== medidas.h || d !== medidas.dica) setMedidas({ dica: d, w, h });
  });
  const livre = medidas.w ? medidas.w - 2 * margem - 38 - 8 : 0;
  const centroDaDica = medidas.w && medidas.dica ? Math.max(margem + medidas.dica / 2, Math.min(medidas.w / 2, medidas.w - margem - 38 - medidas.dica / 2)) : null;
  // a câmera de agora, pra caixa das peças pros nomes (a do gerador dos quadros)
  const [cam, setCam] = useState(camera);
  const obstaculos = useMemo(() => {
    const c = cam || camera; if (!c || !medidas.w) return obstaculosExtras;
    const z = c.z || 1; const W = medidas.w / z; const H = (medidas.h + 2 * corte) / z;
    const vx = c.cx - W / 2; const vy = c.cy - H / 2;
    const obs = [];
    // a dica no alto e a coluna de zoom: o gerador pôs no topo da vista inteira (o recorte de cima não conta)
    if (dica && medidas.dica) obs.push([vx + ((centroDaDica ?? medidas.w / 2) - medidas.dica / 2) / z, vy + 16 / z, medidas.dica / z, 32 / z]);
    obs.push([vx + W - (margem + 38) / z, vy + margem / z, 38 / z, 112 / z]);
    return [...obs, ...obstaculosExtras];
  }, [cam?.cx, cam?.cy, cam?.z, camera?.cx, camera?.cy, medidas.w, medidas.h, medidas.dica, dica, corte, margem, JSON.stringify(obstaculosExtras)]); // eslint-disable-line react-hooks/exhaustive-deps

  // Enter com o foco no mapa marca o ponto no centro da vista (a mira); as setas já movem o mapa
  const tecla = (e) => {
    if (e.key !== 'Enter' || !e.target.classList?.contains('map')) return;
    const c = refMapa.current?.camera(); if (!c) return;
    e.preventDefault();
    aoMarcar(LL(c.cx, c.cy));
  };
  const centro = ponto ? naBase(ponto) : null;
  return (
    <div ref={caixa} className="t07-mapa-caixa" onKeyDown={tecla}>
      <Mapa camera={camera} refImperativo={refMapa} aoMudarCamera={(c) => { setCam(c); aoMudarCamera?.(c); }} obstaculos={obstaculos}
        classe="t07-mapa" estilo={{ position: 'absolute', left: 0, right: 0, top: -corte, bottom: -corte, borderRadius: 0 }} controles={null}
        rotulo="Mapa da consulta por ponto" cursor={undefined} pularNomes={ponto ? PULA_COM_PONTO : SEM_PULO}
        aoClicarMapa={(b) => aoMarcar(LL(b[0], b[1]))}
        camadas={(
          <Camadas faixa={faixa} uos={uos} ponto={ponto} raio={raio} trajetos={trajetos} editando={editando} pinos={pinos} aberta={aberta}
            trecho={trecho} marcas={marcas} rodelas={rodelas || []} rodelaAberta={rodelaAberta} aoAbrirPino={aoAbrirPino} aoAbrirRodela={aoAbrirRodela}
            aoMoverPonto={aoMoverPonto} aoMudarRaio={aoMudarRaio} aoMarcarNaUo={(u) => aoMarcar(u.ponto)} />
        )}>
        <DicaDoMapa texto={dica} topo={corte + 16} refDica={refDica} centro={centroDaDica} maximo={livre > 0 ? livre : null} />
        {/* a coluna de zoom (folha 11): o ZoomDoMapa, sem a marca de obstáculo, porque a caixa dela pros nomes é a do gerador */}
        <ZoomDoMapa aoCentralizar={aoCentralizar} obstaculo={false} estilo={{ position: 'absolute', right: margem, top: corte + margem }} />
        <span className="t07-atribuicao" style={{ bottom: corte + 6 }}>Dados do mapa ©2026 Google</span>
        {children}
      </Mapa>
    </div>
  );
}
