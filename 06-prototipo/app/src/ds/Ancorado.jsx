// A camada ancorada (popover de filtro, menu, lista de escolha, calendário, Mais filtros): nasce do gatilho, 4 abaixo,
// nunca cortada pela janela. Sem espaço embaixo, abre em cima; passa da direita, alinha pela direita (folhas 07 e 16).
// Vai até 24 do fim da janela e, passou disso, rola por dentro. Esc, clique fora e o próprio gatilho fecham, e o foco
// volta pro gatilho (09-interacao/filtros.md). Entra em --dur-base andando 4 na direção em que abre; sai em --dur-fast.
// Tem o tema do gatilho: aberta de um controle do mapa, a ilha clara, é clara nos dois temas, como o que flutua nele (02/12).
// A lista do chip de filtro (ajusta) tem a largura do que ela mostra, de 224 a 340 (280 com a busca), nunca mais estreita
// que o gatilho (03/12, C-230).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePresenca } from './presenca.js';

const MARGEM = 24; // até 24 do fim da janela (folha 16, Como funciona)
const VAO = 4; // 4 abaixo do gatilho

export default function Ancorado({ alvo, aberto, aoFechar, alinha = 'inicio', largura, ajusta = false, className = 'pop', role = 'dialog', rotulo, children, focoInicial = true, preferir = 'baixo' }) {
  const p = usePresenca(aberto);
  const [pos, setPos] = useState({ top: -9999, left: -9999, maxH: undefined, cima: false });
  // a largura do que a lista mostra (ajusta): medida ao abrir, com o gatilho como mínimo, e travada enquanto aberta, pra
  // não mudar de largura com a busca nem com o vazio dela; arredondada pra cima e com a frase da busca inteira (larguraQueCabe)
  const [travada, setTravada] = useState(null);
  const comBarra = useRef(false);
  useLayoutEffect(() => { if (!p.montado) { setTravada(null); comBarra.current = false; } }, [p.montado]);

  useLayoutEffect(() => {
    if (!p.montado || !alvo?.current || !p.ref.current) return undefined;
    const calcula = () => {
      const r = alvo.current.getBoundingClientRect();
      const el = p.ref.current;
      if (!el) return;
      if (ajusta && travada == null) { setTravada(Math.ceil(Math.max(larguraQueCabe(el), r.width))); return; }
      const w = el.offsetWidth;
      const hNatural = el.scrollHeight;
      const embaixo = window.innerHeight - r.bottom - VAO - MARGEM;
      const emcima = r.top - VAO - MARGEM;
      let cima = preferir === 'cima' ? emcima >= Math.min(hNatural, 200) : hNatural > embaixo && emcima > embaixo;
      const maxH = Math.max(120, cima ? emcima : embaixo);
      const h = Math.min(hNatural, maxH);
      const top = cima ? r.top - VAO - h : r.bottom + VAO;
      let left = alinha === 'fim' ? r.right - w : r.left;
      if (left + w > window.innerWidth - 8) left = Math.max(8, r.right - w);
      if (left < 8) left = 8;
      setPos({ top, left, maxH, cima, tema: temaDaIlha(alvo.current) });
    };
    calcula();
    window.addEventListener('resize', calcula);
    window.addEventListener('scroll', calcula, true);
    return () => { window.removeEventListener('resize', calcula); window.removeEventListener('scroll', calcula, true); };
  }, [p.montado, alvo, alinha, preferir, children, ajusta, travada]);

  // a lista travada que passou a rolar: a barra (12, C-211) entra na largura, pra não cortar o texto das opções
  useLayoutEffect(() => {
    if (!ajusta || travada == null || comBarra.current || !p.ref.current) return;
    const lista = p.ref.current.querySelector('.rola');
    const barra = lista ? lista.offsetWidth - lista.clientWidth : 0;
    if (barra > 0) { comBarra.current = true; setTravada((t) => t + barra); }
  });

  // Esc e clique fora fecham; o foco volta pro gatilho, no Esc e quando a camada fecha com o foco dentro (a escolha na lista, o item do menu)
  useEffect(() => {
    if (!aberto) { if (p.montado && p.ref.current?.contains(document.activeElement)) focaGatilho(alvo); return undefined; }
    const tecla = (e) => { if (e.key === 'Escape') { e.stopPropagation(); aoFechar?.('esc'); focaGatilho(alvo); } };
    const fora = (e) => {
      if (p.ref.current?.contains(e.target) || alvo?.current?.contains(e.target)) return;
      aoFechar?.('fora');
    };
    document.addEventListener('keydown', tecla, true);
    document.addEventListener('pointerdown', fora, true);
    return () => { document.removeEventListener('keydown', tecla, true); document.removeEventListener('pointerdown', fora, true); };
  }, [aberto, aoFechar, alvo, p.ref, p.montado]);

  useEffect(() => {
    if (aberto && p.montado && focoInicial && p.ref.current) {
      // numa lista, o foco vai pra opção marcada (ou a primeira), nunca pro campo de busca: a busca não abre selecionada
      // (direção do Felipe, 30/11); digitar na lista leva pra ela. Fora de lista, o primeiro campo, como antes. Na lista, o
      // foco vai pro cursor do teclado (`.kb`, que a Opcoes abre no escolhido ou no primeiro marcado), e sem ele pra marcada
      // (a velocidade do player, em que a lista é a própria camada) ou pra primeira, uma de cada vez (02/12, C-228)
      const r = p.ref.current;
      const lista = r.matches('[role="listbox"]') || r.querySelector('[role="listbox"]');
      const f = lista
        ? (r.querySelector('[role="option"].kb') || r.querySelector('[role="option"][aria-selected="true"]:not([aria-disabled="true"])') || r.querySelector('[role="option"]:not([aria-disabled="true"])'))
        : r.querySelector('input, [role="option"], [role="menuitem"], button:not([aria-disabled="true"])');
      f?.focus({ preventScroll: true });
    }
  }, [aberto, p.montado, focoInicial, p.ref]);

  if (!p.montado) return null;
  return createPortal(
    <div ref={p.ref} data-estado={p.estado} data-tema={pos.tema} role={role} aria-label={rotulo}
      className={`${className}${ajusta ? ' ajusta' : ''} cam-pop${pos.cima ? ' para-cima' : ''}`}
      style={{ position: 'fixed', top: pos.top, left: pos.left, zIndex: 150, maxHeight: pos.maxH, width: ajusta ? (travada ?? undefined) : largura }}>
      {children}
    </div>,
    document.getElementById('tela') || document.getElementById('app'),
  );
}

// a largura que a lista do filtro precisa (ajusta): a do que ela mostra, sem fração de pixel (a fração arredondada pra baixo
// punha reticência na opção mais larga), e, se a frase da busca não cabe no campo, o que falta pra ela caber (o campo não
// entra no max-content com a frase). O CSS para em 340 (--popover-filter-w)
function larguraQueCabe(el) {
  const w = el.getBoundingClientRect().width;
  const busca = el.querySelector('.search input');
  if (!busca?.placeholder) return w;
  const cs = getComputedStyle(busca);
  const ctx = document.createElement('canvas').getContext('2d');
  ctx.font = cs.font;
  const precisa = ctx.measureText(busca.placeholder).width + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight)
    + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth);
  return w + Math.max(0, precisa - busca.getBoundingClientRect().width);
}

// o tema que a camada leva: só o de uma ilha dentro da página (o mapa, claro nos dois temas). O da página não se copia,
// herda: copiado ao abrir, ficava o velho quando o tema trocava com a camada aberta (o menu da conta, do claro pro escuro)
function temaDaIlha(gatilho) {
  const ilha = gatilho.closest('[data-tema]');
  return ilha && ilha !== document.documentElement ? ilha.getAttribute('data-tema') : undefined;
}

// o gatilho que recebe o foco: o próprio, ou o primeiro que recebe foco dentro dele (no campo de escolha, o gatilho é a
// caixa do campo, e quem recebe o foco é o botão dela); sem isso, o foco caía na página
function focaGatilho(alvo) {
  const a = alvo?.current;
  if (!a) return;
  const focavel = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
  (a.matches(focavel) ? a : a.querySelector(focavel))?.focus({ preventScroll: true });
}
