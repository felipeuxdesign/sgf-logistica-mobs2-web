// As abas (folha 08, Navegação): a linha de 48 com a aba aberta em foreground e o traço de 2 em primary embaixo.
// Teclado: as setas andam entre as abas e abrem a da vez, Home e End vão pras pontas (o foco anda, a aba abre: o padrão
// das abas que trocam o conteúdo na hora). Quando não cabem, rolam de lado e a aberta fica inteira à vista (folha 17).
// O conteúdo troca no lugar (movimento.md, Aba: 120 de opacidade); quem troca é a tela, com a classe cam-troca.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Icone from './Icone.jsx';
import { comSiglas } from './Sigla.jsx';

export default function Abas({ abas, valor, aoMudar, rotulo, estilo, classe = '', idPainel, children }) {
  const raiz = useRef(null); // a faixa que rola de lado
  const fora = useRef(null); // a linha das abas, com a borda de baixo
  const [traco, setTraco] = useState(null);
  const [pronto, setPronto] = useState(false);
  // o traço da aba aberta: uma peça só, por cima da linha de baixo, que desliza até a aba nova (movimento.md, Abas: 180)
  const mede = () => {
    const el = raiz.current?.querySelector('.tab.on');
    if (!el || !fora.current) { setTraco(null); return; }
    // a posição na tela, já com a rolagem da faixa, relativa à linha (o traço fica 8 pra dentro de cada lado da aba)
    const x = el.getBoundingClientRect().left - fora.current.getBoundingClientRect().left - fora.current.clientLeft + 8;
    setTraco({ x, w: Math.max(0, el.offsetWidth - 16) });
  };
  useLayoutEffect(mede, [valor, abas.length]);
  useEffect(() => { if (traco && !pronto) requestAnimationFrame(() => setPronto(true)); }, [traco, pronto]);
  useEffect(() => {
    const el = raiz.current; if (!el) return undefined;
    const ro = new ResizeObserver(mede); ro.observe(el);
    el.addEventListener('scroll', mede, { passive: true });
    return () => { ro.disconnect(); el.removeEventListener('scroll', mede); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  // a aberta fica à vista quando a linha rola de lado
  useLayoutEffect(() => {
    const el = raiz.current?.querySelector('.tab.on');
    if (!el || !raiz.current) return;
    const r = raiz.current; const a = el.offsetLeft; const b = a + el.offsetWidth;
    if (a < r.scrollLeft) r.scrollLeft = a - 8;
    else if (b > r.scrollLeft + r.clientWidth) r.scrollLeft = b - r.clientWidth + 8;
  }, [valor]);
  const anda = (e, i) => {
    const n = abas.length;
    let j = null;
    if (e.key === 'ArrowRight') j = (i + 1) % n;
    else if (e.key === 'ArrowLeft') j = (i - 1 + n) % n;
    else if (e.key === 'Home') j = 0;
    else if (e.key === 'End') j = n - 1;
    if (j == null) return;
    e.preventDefault();
    aoMudar(abas[j].id);
    requestAnimationFrame(() => raiz.current?.querySelectorAll('.tab')[j]?.focus());
  };
  return (
    <div ref={fora} className={`tabs tabs-com-traco ${classe}`.trim()} style={estilo}>
      <div ref={raiz} className="tabs-faixa rola so-x" role="tablist" aria-label={rotulo}>
      {abas.map((a, i) => {
        const on = a.id === valor;
        return (
          <button key={a.id} type="button" role="tab" id={`aba-${a.id}`} aria-selected={on} aria-controls={idPainel}
            tabIndex={on ? 0 : -1} className={`tab${on ? ' on' : ''}`} onClick={() => aoMudar(a.id)} onKeyDown={(e) => anda(e, i)}>
            {a.icone ? <Icone de={a.icone} /> : null}{comSiglas(a.rotulo)}{a.n != null ? <span className="n">{a.n}</span> : null}
          </button>
        );
      })}
      </div>
      {traco ? <span className={`tabs-traco${pronto ? ' anda' : ''}`} aria-hidden="true" style={{ width: traco.w, transform: `translateX(${traco.x}px)` }} /> : null}
      {children}
    </div>
  );
}
