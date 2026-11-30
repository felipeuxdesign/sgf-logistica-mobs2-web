// O foco ao abrir a camada (09-interacao/controles.md: "o foco entra no primeiro campo do modal ao abrir, fica preso nele e
// volta pra quem abriu ao fechar"). A peça comum (useCamada, em ds/Camadas.jsx) põe o foco num quadro de pintura em que a
// caixa ainda não montou quando o modal nasce fechado e abre depois (o padrão de deixar a camada sempre montada): o foco
// fica em quem abriu. Contorno local, enquanto a peça comum não espera a caixa: no quadro seguinte à montagem, se o foco
// ainda está fora, ele entra como a peça comum faria (pelo teclado, no primeiro campo; pelo mouse ou toque, na caixa,
// sem anel; o [data-foco-inicial] ganha dos dois). O foco preso e a volta pra quem abriu continuam com a peça comum.
import { useEffect } from 'react';

let viaTeclado = false;
if (typeof window !== 'undefined') {
  window.addEventListener('keydown', (e) => { if (!e.metaKey && !e.ctrlKey && !e.altKey) viaTeclado = true; }, true);
  window.addEventListener('pointerdown', () => { viaTeclado = false; }, true);
}

export const SAIR_SEM_SALVAR = '.md[aria-label="Sair sem salvar?"]';

export function useFocoAoAbrir(aberto, seletor) {
  useEffect(() => {
    if (!aberto) return undefined;
    let tentativas = 0;
    let raf = 0;
    const poe = () => {
      const caixa = document.querySelector(seletor);
      if (!caixa) { if (tentativas < 12) { tentativas += 1; raf = requestAnimationFrame(poe); } return; }
      if (caixa.contains(document.activeElement)) return;
      const marcado = caixa.querySelector('[data-foco-inicial]');
      const corpo = caixa.querySelector('.mdb') || caixa;
      const campo = corpo.querySelector('input:not([disabled]):not([type="file"]), textarea, select, button:not([aria-disabled="true"])');
      if (marcado) marcado.focus({ preventScroll: true });
      else if (viaTeclado && campo) campo.focus({ preventScroll: true });
      else { if (!caixa.hasAttribute('tabindex')) caixa.setAttribute('tabindex', '-1'); caixa.focus({ preventScroll: true }); }
    };
    raf = requestAnimationFrame(() => { raf = requestAnimationFrame(poe); });
    return () => cancelAnimationFrame(raf);
  }, [aberto, seletor]);
}
