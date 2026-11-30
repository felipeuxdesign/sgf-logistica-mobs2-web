// O toast (folha 09; movimento.md · Camadas · Toast): 360, no canto de baixo à direita. Sobe 8 e aparece em --dur-base,
// fica --dur-toast (o tempo para com o mouse em cima), sai em --dur-fast só apagando. Erro fica até fechar (C-54).
// Quando entra outro, os de cima sobem em --dur-base. No celular, a 15 dos lados e 16 de baixo (folha 17).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CircleCheck, CircleAlert, X, Info } from 'lucide-react';
import { useGlobal } from '../estado/global.jsx';
import { usePresenca, tempoDoToken } from './presenca.js';
import Icone from './Icone.jsx';

function UmToast({ t, deslocamento, aoAltura }) {
  const { fechaToast, removeToast } = useGlobal();
  const p = usePresenca(!t.saindo);
  const pausa = useRef(false);
  const caixa = useRef(null);
  useLayoutEffect(() => { if (caixa.current) aoAltura(t.id, caixa.current.offsetHeight); });
  useEffect(() => {
    if (t.erro || t.saindo) return undefined;
    let resta = tempoDoToken('--dur-toast');
    let inicio = performance.now();
    let timer = setTimeout(() => fechaToast(t.id), resta);
    const el = caixa.current;
    const entra = () => { pausa.current = true; clearTimeout(timer); resta -= performance.now() - inicio; };
    const sai = () => { pausa.current = false; inicio = performance.now(); timer = setTimeout(() => fechaToast(t.id), Math.max(resta, 0)); };
    el?.addEventListener('mouseenter', entra);
    el?.addEventListener('mouseleave', sai);
    return () => { clearTimeout(timer); el?.removeEventListener('mouseenter', entra); el?.removeEventListener('mouseleave', sai); };
  }, [t.id, t.erro, t.saindo, fechaToast]);
  useEffect(() => { if (!p.montado) removeToast(t.id); }, [p.montado, removeToast, t.id]);
  if (!p.montado) return null;
  const IconeT = t.erro ? CircleAlert : t.info ? Info : CircleCheck;
  return (
    <div className="toast-lugar" style={{ transform: `translateY(${-deslocamento}px)` }}>
      <div ref={(el) => { p.ref.current = el; caixa.current = el; }} data-estado={p.estado}
        className={`ts cam-toast${t.erro ? ' er' : ''}`} role={t.erro ? 'alert' : 'status'} aria-live={t.erro ? 'assertive' : 'polite'}>
        <Icone de={IconeT} style={{ color: t.erro ? 'var(--destructive)' : t.info ? 'var(--info)' : 'var(--success)' }} />
        <div className="bc">
          <b>{t.titulo}</b>
          {t.texto ? <span>{t.texto}</span> : null}
          {t.desfazer ? <button type="button" className="lk" onClick={() => { t.desfazer(); fechaToast(t.id); }}>Desfazer</button> : null}
        </div>
        <button type="button" className="bt g io sm" aria-label="Fechar o aviso" onClick={() => fechaToast(t.id)}><Icone de={X} /></button>
      </div>
    </div>
  );
}

export default function ToastHost() {
  const { toasts } = useGlobal();
  const [alturas, setAlturas] = useState({});
  const aoAltura = (id, h) => setAlturas((a) => (a[id] === h ? a : { ...a, [id]: h }));
  // o mais novo fica embaixo; os de cima sobem a altura dos de baixo e o vão de 8
  const lista = [...toasts];
  let acumulado = 0;
  const desl = {};
  for (let i = lista.length - 1; i >= 0; i -= 1) { desl[lista[i].id] = acumulado; acumulado += (alturas[lista[i].id] || 0) + 8; }
  return createPortal(
    <div className="toast-pilha" aria-label="Avisos">
      {lista.map((t) => <UmToast key={t.id} t={t} deslocamento={desl[t.id] || 0} aoAltura={aoAltura} />)}
    </div>,
    document.getElementById('tela') || document.getElementById('app'),
  );
}
