// A presença: o mecanismo único de toda camada que entra e sai (popover, menu, lista, dica, toast, modal,
// painel, folha, cartão do mapa). movimento.md, No código, 3 e 4:
// - a camada monta fechada e abre no mesmo quadro de pintura seguinte, então a transição de entrada sempre roda;
// - fechar marca data-estado="saindo" e só desmonta quando a transição de saída acaba (M3);
// - reabrir no meio da saída volta pra "aberto" sem desmontar: a transição vira dali mesmo (M8);
// - abrir e fechar rápido nunca deixa a peça no meio: o estado final é sempre um ponto de descanso.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

// lê um token de tempo (ex.: '--dur-base') do jeito que ele está agora na raiz: o reduzir movimento
// e a chave Movimento do palco trocam o valor, e quem lê aqui segue junto
export function tempoDoToken(nome, el = document.documentElement) {
  const v = getComputedStyle(el).getPropertyValue(nome).trim();
  if (!v) return 0;
  return v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000;
}

// a maior duração de transição declarada agora no elemento (pra reserva, quando o transitionend não vem)
function duracaoDaTransicao(el) {
  if (!el) return 0;
  const cs = getComputedStyle(el);
  const d = cs.transitionDuration.split(',').map((x) => parseFloat(x) * (x.trim().endsWith('ms') ? 1 : 1000));
  const a = cs.transitionDelay.split(',').map((x) => parseFloat(x) * (x.trim().endsWith('ms') ? 1 : 1000));
  return Math.max(0, ...d.map((x, i) => x + (a[i] || a[0] || 0)));
}

export function usePresenca(aberto) {
  const [montado, setMontado] = useState(!!aberto);
  const [estado, setEstado] = useState(aberto ? 'aberto' : 'fechado');
  const ref = useRef(null);
  const primeira = useRef(true);

  useEffect(() => {
    if (primeira.current) { primeira.current = false; if (aberto) return; }
    if (aberto) {
      if (!montado) { setMontado(true); setEstado('fechado'); }
      else setEstado('aberto');
    } else if (montado) {
      setEstado('saindo');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aberto]);

  // montou fechada: força o estilo do fechado e abre, pra a transição de entrada rodar
  useLayoutEffect(() => {
    if (montado && estado === 'fechado' && aberto) {
      if (ref.current) void ref.current.getBoundingClientRect();
      setEstado('aberto');
    }
  }, [montado, estado, aberto]);

  // saindo: espera a transição de saída acabar e só então desmonta
  useEffect(() => {
    if (estado !== 'saindo') return undefined;
    const el = ref.current;
    let feito = false;
    const fim = () => { if (feito) return; feito = true; setMontado(false); setEstado('fechado'); };
    const dur = duracaoDaTransicao(el);
    if (!el || dur === 0) { fim(); return undefined; }
    const aoFim = (e) => { if (e.target === el) fim(); };
    el.addEventListener('transitionend', aoFim);
    const t = setTimeout(fim, dur + 60);
    return () => { clearTimeout(t); el.removeEventListener('transitionend', aoFim); };
  }, [estado]);

  return { montado, estado, ref };
}

// o mesmo mecanismo, como componente: <Presenca aberto={x}>{(p) => <div ref={p.ref} data-estado={p.estado} className="cam-pop" />}</Presenca>
export function Presenca({ aberto, children }) {
  const p = usePresenca(aberto);
  if (!p.montado) return null;
  return children(p);
}
