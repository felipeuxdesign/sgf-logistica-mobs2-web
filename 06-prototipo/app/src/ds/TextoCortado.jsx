// O texto que passa do lugar (lei P4; C-212): até as linhas que a peça permite e, passou disso, reticências, com o texto
// inteiro na dica. A dica só existe quando o texto foi cortado de verdade (a medida é a da caixa, refeita quando ela
// muda de tamanho); com mouse, abre parada em cima; com o teclado, no foco; no toque, no toque (P7, a dica no toque).
import { useLayoutEffect, useRef, useState } from 'react';
import { useDica } from './Dica.jsx';

export default function TextoCortado({ texto, linhas = 2, children, classe = '' }) {
  const ref = useRef(null);
  const [cortado, setCortado] = useState(false);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const mede = () => setCortado(el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1);
    mede();
    const ro = new ResizeObserver(mede);
    ro.observe(el);
    return () => ro.disconnect();
  }, [texto, linhas]);
  const dica = useDica(cortado ? texto : '');
  const { ref: _r, ...props } = cortado ? dica : {};
  return (
    <span ref={ref} className={`texto-cortado ${classe}`.trim()} style={{ WebkitLineClamp: linhas }}
      tabIndex={cortado ? 0 : undefined} data-dica-no-toque={cortado ? '' : undefined} aria-label={cortado ? texto : undefined} {...props}>
      {children ?? texto}
    </span>
  );
}
