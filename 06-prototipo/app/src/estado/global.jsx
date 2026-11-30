// O estado global do protótipo (P-05): a empresa, a UC, a sidebar e os toasts. Fica enquanto se navega
// e só zera no recarregar. O tema vai no endereço (P-11). Nada se guarda no navegador.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { MOCK } from '../dados/mock.js';

const Ctx = createContext(null);

// a faixa de largura (02-telas/responsivo.md): computador a partir de 1200, tablet de 768 a 1199, celular abaixo de 768
function faixaDe(w) { return w >= 1200 ? 'desk' : w >= 768 ? 'tab' : 'mob'; }
export function useLargura() {
  const [w, setW] = useState(() => window.innerWidth);
  useEffect(() => {
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setW(window.innerWidth)); };
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  return w;
}

export function EstadoGlobal({ children }) {
  const [empresa, setEmpresa] = useState(MOCK.base.empresa.id); // a de exemplo troca só o nome na sidebar (30/11)
  const [uc, setUc] = useState(MOCK.base.ucs[0].id); // a UC pode ficar vazia pelo X (C-155, P-21)
  const [gavetaAberta, setGavetaAberta] = useState(false);
  const [toasts, setToasts] = useState([]);
  const seq = useRef(0);
  const largura = useLargura();
  const faixa = faixaDe(largura);
  const toque = useMemo(() => window.matchMedia('(pointer: coarse)').matches, []);

  const toast = useCallback((t) => {
    seq.current += 1;
    const id = seq.current;
    setToasts((xs) => [...xs, { id, ...t }]);
    return id;
  }, []);
  const fechaToast = useCallback((id) => setToasts((xs) => xs.map((x) => (x.id === id ? { ...x, saindo: true } : x))), []);
  const removeToast = useCallback((id) => setToasts((xs) => xs.filter((x) => x.id !== id)), []);

  const valor = useMemo(() => ({
    empresa, setEmpresa, uc, setUc, gavetaAberta, setGavetaAberta, toasts, toast, fechaToast, removeToast, largura, faixa, toque,
    usuarioLogado: MOCK.base.usuario_logado,
  }), [empresa, uc, gavetaAberta, toasts, toast, fechaToast, removeToast, largura, faixa, toque]);
  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

export const useGlobal = () => useContext(Ctx);
