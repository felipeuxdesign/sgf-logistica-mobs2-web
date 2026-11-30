// As camadas que cobrem a tela (folha 09; movimento.md · Camadas): o modal (sm 440, md 720, lg 1040), o painel lateral
// (400, vem da borda) e a folha de baixo do celular. O véu e a caixa entram juntos em --dur-slow e saem em --dur-base,
// só apagando (o painel e a folha voltam pra borda). Com a camada aberta, a página de trás não rola. O foco entra no
// primeiro campo, fica preso (Tab dá a volta) e volta pra quem abriu, na hora. Esc fecha a camada de cima, uma por vez.
// Clique no véu não fecha modal de formulário; fecha o painel lateral (09-interacao/controles.md).
import { useEffect, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft } from 'lucide-react';
import Icone from './Icone.jsx';
import { usePresenca } from './presenca.js';
import { useGlobal } from '../estado/global.jsx';

const pilha = []; // as camadas abertas, da de baixo pra de cima (o Esc fecha a de cima)

// como a pessoa chegou: pelo teclado, o foco entra no primeiro campo, com o anel; pelo mouse, pelo toque ou pelo
// endereço, a caixa recebe o foco, sem anel, e o primeiro Tab entra no primeiro campo
let viaTeclado = false;
if (typeof window !== 'undefined') {
  window.addEventListener('keydown', (e) => { if (!e.metaKey && !e.ctrlKey && !e.altKey) viaTeclado = true; }, true);
  window.addEventListener('pointerdown', () => { viaTeclado = false; }, true);
}

function useCamada(aberta, aoFechar, refCaixa) {
  const quemAbriu = useRef(null);
  const fechaRef = useRef(aoFechar);
  fechaRef.current = aoFechar;
  useEffect(() => {
    if (!aberta) return undefined;
    quemAbriu.current = document.activeElement;
    const id = Symbol('camada');
    pilha.push(id);
    const tecla = (e) => {
      if (pilha[pilha.length - 1] !== id) return;
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); fechaRef.current?.('esc'); }
      if (e.key === 'Tab' && refCaixa.current) {
        const foc = [...refCaixa.current.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])')].filter((x) => x.offsetParent !== null);
        if (!foc.length) return;
        const pri = foc[0]; const ult = foc[foc.length - 1];
        if (e.shiftKey && document.activeElement === pri) { e.preventDefault(); ult.focus(); }
        else if (!e.shiftKey && document.activeElement === ult) { e.preventDefault(); pri.focus(); }
      }
    };
    document.addEventListener('keydown', tecla);
    // a página de trás não rola (P11)
    const fundo = document.getElementById('tela');
    fundo?.setAttribute('data-com-modal', '1');
    let tentativas = 0;
    const poeFoco = () => {
      const caixa = refCaixa.current;
      if (!caixa) { if ((tentativas += 1) < 20) requestAnimationFrame(poeFoco); return; }
      const marcado = caixa.querySelector('[data-foco-inicial]');
      const corpo = caixa.querySelector('.mdb, .shb') || caixa;
      const campo = corpo.querySelector('input:not([disabled]), textarea, select, button:not([aria-disabled="true"])');
      if (marcado) marcado.focus({ preventScroll: true });
      else if (viaTeclado && campo) campo.focus({ preventScroll: true });
      else { if (!caixa.hasAttribute('tabindex')) caixa.setAttribute('tabindex', '-1'); caixa.focus({ preventScroll: true }); }
    };
    requestAnimationFrame(poeFoco);
    return () => {
      document.removeEventListener('keydown', tecla);
      const i = pilha.indexOf(id); if (i >= 0) pilha.splice(i, 1);
      if (!pilha.length) fundo?.removeAttribute('data-com-modal');
      // o foco volta pra quem abriu, na hora, sem esperar a saída
      if (quemAbriu.current && document.contains(quemAbriu.current)) quemAbriu.current.focus({ preventScroll: true });
    };
  }, [aberta, refCaixa]);
}

// o lugar do modal: no meio da janela, no pixel inteiro (como os quadros, que põem o topo em (altura - caixa) / 2, para
// baixo), com a altura de até 85% da janela (folha 09); o corpo rola por dentro quando passa disso
function useLugarDoModal(ref, ativo) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!ativo || !el) return undefined;
    const poe = () => {
      const H = window.innerHeight; const W = window.innerWidth;
      el.style.maxHeight = `${Math.floor(H * 0.85)}px`;
      const h = el.offsetHeight; const w = el.offsetWidth;
      el.style.top = `${Math.max(0, Math.floor((H - h) / 2))}px`;
      el.style.left = `${Math.max(0, Math.floor((W - w) / 2))}px`;
    };
    poe();
    const ro = new ResizeObserver(poe);
    ro.observe(el);
    window.addEventListener('resize', poe);
    return () => { ro.disconnect(); window.removeEventListener('resize', poe); };
  });
}

// o modal: tamanho sm, md ou lg; no celular, tela cheia (folha 17)
export function Modal({ aberto, aoFechar, titulo, subtitulo, tamanho = 'md', rodape, children, fechaNoVeu = false, semX = false, classe = '', rotulo, largura }) {
  const { faixa } = useGlobal();
  const veu = usePresenca(aberto);
  const caixa = usePresenca(aberto);
  useCamada(aberto, aoFechar, caixa.ref);
  const cheio = faixa === 'mob';
  useLugarDoModal(caixa.ref, caixa.montado && !cheio);
  if (!veu.montado && !caixa.montado) return null;
  return createPortal(
    <div className="modal-raiz camada-raiz">
      {veu.montado ? <div ref={veu.ref} data-estado={veu.estado} className="modal-veu cam-veu" onClick={() => { if (fechaNoVeu) aoFechar?.('veu'); }} /> : null}
      {caixa.montado ? (
        <div className="modal-lugar">
          <div ref={caixa.ref} data-estado={caixa.estado} role="dialog" aria-modal="true" aria-label={rotulo || titulo}
            className={`md md-${tamanho}${cheio ? ' fs' : ''} cam-modal ${classe}`} style={largura && !cheio ? { width: largura } : undefined}>
            {titulo ? (
              <div className="mdh">
                <div className="mt"><h3>{titulo}</h3>{subtitulo ? <small>{subtitulo}</small> : null}</div>
                {semX ? null : <button type="button" className="bt g io" aria-label="Fechar" onClick={() => aoFechar?.('x')}><Icone de={X} /></button>}
              </div>
            ) : null}
            <div className="mdb rola so-y">{children}</div>
            {rodape ? <div className="mdf">{rodape}</div> : null}
          </div>
        </div>
      ) : null}
    </div>,
    document.getElementById('tela') || document.getElementById('app'),
  );
}

// o painel lateral: 400, por cima, vem da borda da direita (abaixo de 1200 com o véu; no computador empurra a lista
// nas Áreas, e aí é a própria tela que desenha)
export function PainelLateral({ aberto, aoFechar, comVeu = true, children, rotulo, classe = '' }) {
  const veu = usePresenca(aberto && comVeu);
  const p = usePresenca(aberto);
  useCamada(aberto, aoFechar, p.ref);
  if (!veu.montado && !p.montado) return null;
  return createPortal(
    <div className="painel-raiz camada-raiz">
      {veu.montado ? <div ref={veu.ref} data-estado={veu.estado} className="modal-veu cam-veu" onClick={() => aoFechar?.('veu')} /> : null}
      {p.montado ? <aside ref={p.ref} data-estado={p.estado} className={`painel-lado cam-lado ${classe}`} role="dialog" aria-modal="true" aria-label={rotulo}>{children}</aside> : null}
    </div>,
    document.getElementById('tela') || document.getElementById('app'),
  );
}

// a folha de baixo do celular (folha 17): alça em cima, título com o X, corpo e, quando tem, o rodapé com a ação
export function FolhaDeBaixo({ aberta, aoFechar, titulo, voltar, rodape, children, comVeu = true, classe = '' }) {
  const veu = usePresenca(aberta && comVeu);
  const f = usePresenca(aberta);
  useCamada(aberta, aoFechar, f.ref);
  if (!veu.montado && !f.montado) return null;
  return createPortal(
    <div className="folha-raiz camada-raiz">
      {veu.montado ? <div ref={veu.ref} data-estado={veu.estado} className="modal-veu cam-veu" onClick={() => aoFechar?.('veu')} /> : null}
      {f.montado ? (
        <div ref={f.ref} data-estado={f.estado} className={`msh cam-folha ${classe}`} role="dialog" aria-modal="true" aria-label={titulo}>
          <div className="hdl"><i /></div>
          <div className="shh">
            {voltar ? <button type="button" className="bt g io" aria-label="Voltar" onClick={voltar}><Icone de={ChevronLeft} /></button> : null}
            <h3>{titulo}</h3>
            <button type="button" className="bt g io" aria-label="Fechar" onClick={() => aoFechar?.('x')}><Icone de={X} /></button>
          </div>
          <div className="shb rola so-y">{children}</div>
          {rodape ? <div className="shf">{rodape}</div> : null}
        </div>
      ) : null}
    </div>,
    document.getElementById('tela') || document.getElementById('app'),
  );
}

// sair sem salvar (C-53, folha 09): sm de 440, com a pergunta; o de trás não se move;
// o texto é o da tela (ex.: "A área Entorno da Savassi ainda não foi salva. Se sair agora, o desenho e as regras se perdem.")
export function SairSemSalvar({ aberto, aoContinuar, aoSair, texto = 'O que você mudou ainda não foi salvo. Se sair agora, a mudança se perde.' }) {
  return (
    <Modal aberto={aberto} aoFechar={aoContinuar} tamanho="sm" titulo="Sair sem salvar?" semX rotulo="Sair sem salvar?"
      rodape={(
        <>
          <span className="sp" />
          <button type="button" className="bt s" onClick={aoContinuar} data-foco-inicial>Continuar editando</button>
          <button type="button" className="bt dg" onClick={aoSair}>Sair sem salvar</button>
        </>
      )}>
      <p className="md-texto">{texto}</p>
    </Modal>
  );
}
