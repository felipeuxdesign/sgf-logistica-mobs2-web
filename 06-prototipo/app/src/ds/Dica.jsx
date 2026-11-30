// A dica (folha 09, Dica e bloqueio; movimento.md · Camadas · Dica): surface elevado com borda, até 260 de largura.
// Com mouse, espera --delay-tip parado e aparece em --dur-fast; a seguinte, em menos de 300 depois de uma aberta, entra sem espera.
// Com o foco do teclado, aparece igual. No toque a dica não abre: o que ela diz está em outro lugar (P7); no toque,
// o bloqueado responde ao toque abrindo a dica como popover (09-interacao/controles.md, Retorno).
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePresenca, tempoDoToken } from './presenca.js';

const Ctx = createContext(null);
let ultimaFechada = 0;

export function DicaHost({ children }) {
  const [dica, setDica] = useState(null); // { texto, alvo, id }
  const espera = useRef(0);
  const mostra = useCallback((alvo, texto, imediato = false) => {
    clearTimeout(espera.current);
    if (!texto) return;
    const atraso = imediato || performance.now() - ultimaFechada < tempoDoToken('--delay-tip') ? 0 : tempoDoToken('--delay-tip');
    espera.current = setTimeout(() => setDica({ texto, alvo, id: Math.random() }), atraso);
  }, []);
  const esconde = useCallback(() => {
    clearTimeout(espera.current);
    setDica((d) => { if (d) ultimaFechada = performance.now(); return null; });
  }, []);
  // no toque, a dica do apagado e do ícone de informação abre na hora e fecha no toque seguinte, em qualquer lugar
  const mostraNoToque = useCallback((alvo, texto) => {
    if (!texto) return;
    clearTimeout(espera.current);
    setDica({ texto, alvo, id: Math.random() });
    const fecha = () => { document.removeEventListener('pointerdown', fecha, true); esconde(); };
    setTimeout(() => document.addEventListener('pointerdown', fecha, true), 0);
  }, [esconde]);
  return (
    <Ctx.Provider value={{ mostra, esconde, mostraNoToque }}>
      {children}
      <Bolha dica={dica} />
    </Ctx.Provider>
  );
}

function Bolha({ dica }) {
  const [atual, setAtual] = useState(dica);
  useEffect(() => { if (dica) setAtual(dica); }, [dica]);
  const p = usePresenca(!!dica);
  const [pos, setPos] = useState(null);
  useLayoutEffect(() => {
    if (!p.montado || !atual?.alvo || !p.ref.current) return;
    const r = atual.alvo.getBoundingClientRect();
    const b = p.ref.current.getBoundingClientRect();
    const margem = 8;
    let top = r.top - b.height - 6;
    let embaixo = false;
    if (top < margem) { top = r.bottom + 6; embaixo = true; }
    let left = r.left + r.width / 2 - b.width / 2;
    left = Math.max(margem, Math.min(left, window.innerWidth - b.width - margem));
    setPos({ top, left, embaixo });
  }, [p.montado, atual]);
  if (!p.montado || !atual) return null;
  return createPortal(
    <div ref={p.ref} data-estado={p.estado} className="dica cam-dica" role="tooltip"
      style={{ position: 'fixed', top: pos?.top ?? -999, left: pos?.left ?? -999, zIndex: 200 }}>
      {atual.texto}
    </div>,
    document.getElementById('tela') || document.getElementById('app'),
  );
}

// as props pro gatilho: mouse (só com hover de verdade) e foco do teclado
export function useDica(texto) {
  const ctx = useContext(Ctx);
  // sem ref: a dica acha o gatilho pelo currentTarget, e uma ref aqui, espalhada depois da do gatilho, trocava a dele (02/12)
  const temHover = typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;
  if (!ctx) return {};
  return {
    onMouseEnter: temHover ? (e) => ctx.mostra(e.currentTarget, texto) : undefined,
    onMouseLeave: temHover ? () => ctx.esconde() : undefined,
    onFocus: (e) => { if (e.currentTarget.matches(':focus-visible')) ctx.mostra(e.currentTarget, texto, true); },
    onBlur: () => ctx.esconde(),
    // com mouse, o clique esconde a dica; no apagado, o clique é a pergunta "por quê?", e a dica fica (P7)
    onPointerDown: (e) => {
      if (e.pointerType === 'touch') return;
      if (e.currentTarget.getAttribute('aria-disabled') === 'true') ctx.mostra(e.currentTarget, texto, true);
      else ctx.esconde();
    },
    onPointerUp: (e) => {
      if (e.pointerType !== 'touch') return;
      const el = e.currentTarget;
      if (el.getAttribute('aria-disabled') === 'true' || el.classList.contains('cab-i') || el.hasAttribute('data-dica-no-toque')) ctx.mostraNoToque(el, texto);
    },
  };
}

export const useDicaHost = () => useContext(Ctx);
