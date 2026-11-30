// As folhas de baixo do celular (folha 17; responsivo.md; C-31, C-132): a do painel, sempre ali, com a alça em três
// alturas (baixa, só com a alça, a UC e a busca; a do quadro, 360; e alta, até embaixo da contagem do mapa), e as que
// sobem por cima dela (o cartão, o Painel do CD, as Camadas e a Legenda), cobrindo ela inteira, uma por vez, sem véu.
// Arrastar a alça leva a folha do painel entre as alturas e solta na mais perto; tocar alterna entre a do quadro e a
// alta. Nas que sobem por cima, arrastar a alça pra baixo fecha. Sobe da borda em 220 e volta em 180 (movimento.md).
import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import { usePresenca } from '../../../ds/presenca.js';

// o arrasto da alça: segue o dedo, sem atraso; um toque sem andar é um toque
export function useArrastoDaAlca({ aoArrastar, aoSoltar, aoTocar }) {
  const g = useRef(null);
  return {
    onPointerDown: (e) => { g.current = { y0: e.clientY, dy: 0, andou: false, id: e.pointerId }; try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* */ } },
    onPointerMove: (e) => {
      const s = g.current; if (!s || s.id !== e.pointerId) return;
      s.dy = e.clientY - s.y0;
      if (Math.abs(s.dy) > 4) s.andou = true;
      if (s.andou) aoArrastar?.(s.dy);
    },
    onPointerUp: (e) => {
      const s = g.current; g.current = null; if (!s || s.id !== e.pointerId) return;
      if (s.andou) aoSoltar?.(s.dy); else aoTocar?.();
    },
    onPointerCancel: () => { const s = g.current; g.current = null; if (s?.andou) aoSoltar?.(0); },
  };
}

// a folha do painel: a altura sai do estado da tela; enquanto arrasta, segue o dedo
export function FolhaDoPainel({ altura, alturas, aoMudarAltura, children, cobertaPor }) {
  const [arrasto, setArrasto] = useState(null);
  const nomes = Object.keys(alturas);
  const atual = alturas[altura];
  const maisPerto = (h) => nomes.reduce((m, n) => (Math.abs(alturas[n] - h) < Math.abs(alturas[m] - h) ? n : m), nomes[0]);
  const alca = useArrastoDaAlca({
    aoArrastar: (dy) => setArrasto(Math.max(alturas.baixa, Math.min(alturas.alta, atual - dy))),
    aoSoltar: (dy) => { const h = Math.max(alturas.baixa, Math.min(alturas.alta, atual - dy)); setArrasto(null); aoMudarAltura(maisPerto(h)); },
    aoTocar: () => aoMudarAltura(altura === 'alta' ? 'media' : 'alta'),
  });
  const tecla = (e) => {
    const i = nomes.indexOf(altura);
    if (e.key === 'ArrowUp' && i < nomes.length - 1) { e.preventDefault(); aoMudarAltura(nomes[i + 1]); }
    if (e.key === 'ArrowDown' && i > 0) { e.preventDefault(); aoMudarAltura(nomes[i - 1]); }
  };
  const h = arrasto ?? atual;
  return (
    <div className={`msh t05-folha-painel${arrasto != null ? ' arrastando' : ''}`} role="region" aria-label="Painel de ativos" style={{ height: h }} inert={cobertaPor ? '' : undefined}>
      <button type="button" className="hdl t05-alca" aria-label={altura === 'alta' ? 'Baixar o painel de ativos' : 'Subir o painel de ativos'} onKeyDown={tecla} {...alca}><i /></button>
      <div style={{ flex: 1, minHeight: 0, overflow: 'hidden' }}>{children}</div>
    </div>
  );
}

// a folha que sobe por cima do painel (Painel do CD, Camadas, Legenda): alça, título com o X e o corpo
export function FolhaPorCima({ aberta, aoFechar, titulo, minAltura, classeCorpo = '', estiloCorpo, children }) {
  const p = usePresenca(aberta);
  const [dy, setDy] = useState(0);
  const alca = useArrastoDaAlca({
    aoArrastar: (d) => setDy(Math.max(0, d)),
    aoSoltar: (d) => { setDy(0); if (d > 60) aoFechar(); },
  });
  if (!p.montado) return null;
  return (
    <div ref={p.ref} data-estado={p.estado} className="msh t05-folha-cima cam-folha" role="dialog" aria-label={titulo} data-controle-do-mapa=""
      style={{ minHeight: minAltura, ...(dy ? { transform: `translateY(${dy}px)`, transition: 'none' } : null) }}>
      <div className="hdl t05-alca-cima" {...alca}><i /></div>
      <div className="shh">
        <h3>{titulo}</h3>
        <button type="button" className="bt g io t05-x-folha" aria-label="Fechar" onClick={aoFechar}><Icone de={X} tamanho={20} /></button>
      </div>
      <div className={`shb rola so-y ${classeCorpo}`.trim()} style={estiloCorpo}>{children}</div>
    </div>
  );
}
