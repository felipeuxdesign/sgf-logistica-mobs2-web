// T11 · as peças pequenas da tela, montadas com as do design system (09-interacao/controles.md):
// - Ajuda: o ícone de informação; a dica abre com o mouse parado, com o foco e, no toque, num toque (fecha no toque fora);
// - MaisAcoes: o ⋯ da barra dos Eventos; no tablet, o menu da folha 07 (item indisponível com o motivo curto à direita);
//   no celular, a folha de baixo da folha 07, com itens de 48, texto 16 e ícone 20;
// - ComoEcalculado: o popover preso no link do aviso (T11-02), onde o quadro desenha; no celular, a folha de baixo.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Info, Ellipsis, Download, LoaderCircle } from 'lucide-react';
import Icone from '../../ds/Icone.jsx';
import Ancorado from '../../ds/Ancorado.jsx';
import { FolhaDeBaixo } from '../../ds/Camadas.jsx';
import { useDica, useDicaHost } from '../../ds/Dica.jsx';
import { usePresenca } from '../../ds/presenca.js';
import { useGlobal } from '../../estado/global.jsx';
import { COMO, COMO_RODAPE } from './dados.js';

export const Traco = ({ cor = 'var(--muted-foreground)' }) => <span style={{ color: cor }}>–</span>;

export function Ajuda({ texto }) {
  const host = useDicaHost();
  const dica = useDica(texto);
  const { toque } = useGlobal();
  const noToque = (e) => {
    if (!toque || !host) return;
    e.stopPropagation();
    const el = e.currentTarget;
    host.mostra(el, texto, true);
    const fora = (ev) => { if (ev.target !== el && !el.contains(ev.target)) { host.esconde(); document.removeEventListener('pointerdown', fora, true); } };
    setTimeout(() => document.addEventListener('pointerdown', fora, true), 0);
  };
  return (
    <button type="button" className="t11-ajuda" aria-label={texto} {...dica} onPointerDown={toque ? undefined : dica.onPointerDown} onClick={noToque}>
      <Icone de={Info} t={14} />
    </button>
  );
}

function ItemMenu({ a, aoEscolher }) {
  return (
    <button type="button" role="menuitem" className={`mi${a.indisponivel ? ' ds' : ''}`} aria-disabled={a.indisponivel ? 'true' : undefined}
      onClick={() => { if (!a.indisponivel) aoEscolher(a); }}>
      {a.icone ? <Icone de={a.icone} /> : null}{a.rotulo}{a.indisponivel ? <kbd>{a.indisponivel}</kbd> : null}
    </button>
  );
}

// as setas andam entre os itens; Home e End vão pras pontas (folha 07, Teclado)
function andaNoMenu(e) {
  const itens = [...e.currentTarget.querySelectorAll('[role="menuitem"]')];
  const i = itens.indexOf(document.activeElement);
  let j = null;
  if (e.key === 'ArrowDown') j = (i + 1) % itens.length;
  else if (e.key === 'ArrowUp') j = (i - 1 + itens.length) % itens.length;
  else if (e.key === 'Home') j = 0;
  else if (e.key === 'End') j = itens.length - 1;
  if (j == null) return;
  e.preventDefault();
  itens[j]?.focus();
}

export function MaisAcoes({ acoes, celular = false }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  const escolhe = (a) => { setAberto(false); a.aoClicar?.(); };
  if (celular) {
    return (
      <>
        <button ref={ref} type="button" className="bt s io mio" aria-label="Mais ações" aria-haspopup="dialog" aria-expanded={aberto} onClick={() => setAberto(true)}>
          <Icone de={Ellipsis} />
        </button>
        <FolhaDeBaixo aberta={aberto} aoFechar={() => setAberto(false)} titulo="Mais ações" classe="t11 t11-folha t11-folha-acoes">
          <div role="menu" aria-label="Mais ações" onKeyDown={andaNoMenu}>
            {acoes.map((a) => (
              <button key={a.id} type="button" role="menuitem" className={`t11-acao${a.indisponivel ? ' ds' : ''}`} aria-disabled={a.indisponivel ? 'true' : undefined}
                onClick={() => { if (!a.indisponivel) escolhe(a); }}>
                <Icone de={a.icone} tamanho={20} /><span>{a.rotulo}</span>{a.indisponivel ? <kbd>{a.indisponivel}</kbd> : null}
              </button>
            ))}
          </div>
        </FolhaDeBaixo>
      </>
    );
  }
  return (
    <>
      <button ref={ref} type="button" className="btn" aria-label="Mais ações" aria-haspopup="menu" aria-expanded={aberto}
        style={{ width: 32, padding: 0, justifyContent: 'center' }} onClick={() => setAberto((v) => !v)}>
        <Icone de={Ellipsis} />
      </button>
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="mn t11-menu" role="menu" alinha="fim" rotulo="Mais ações">
        <div onKeyDown={andaNoMenu} style={{ display: 'contents' }}>
          {acoes.map((a) => <ItemMenu key={a.id} a={a} aoEscolher={escolhe} />)}
        </div>
      </Ancorado>
    </>
  );
}

// a conta de cada número e a régua embaixo (R3); os textos são os do mock (como_e_calculado)
function Conta({ naFolha = false }) {
  return (
    <dl className="kvl" style={{ margin: 0, ...(naFolha ? null : { padding: 'var(--space-2) 14px var(--space-3)' }), gridTemplateColumns: '96px minmax(0, 1fr)' }}>
      {COMO.map((c) => [
        <dt key={`t${c.indicador}`}>{c.nome}</dt>,
        <dd key={`d${c.indicador}`} style={{ fontVariantNumeric: 'normal' }}>{c.texto}</dd>,
      ])}
    </dl>
  );
}

// o popover nasce do link e fica onde o quadro desenha: alinhado pela direita do link, 24 acima do topo dele (T11-02);
// Esc, o clique fora e o próprio link fecham; o foco fica no link (o popover não tem o que focar)
const ACIMA_DO_LINK = 24;
function PopoverComo({ aberto, aoFechar, alvo }) {
  const p = usePresenca(aberto);
  const [pos, setPos] = useState({ top: -9999, left: -9999, maxH: undefined });
  useLayoutEffect(() => {
    if (!p.montado || !alvo?.current || !p.ref.current) return undefined;
    const poe = () => {
      const r = alvo.current?.getBoundingClientRect();
      const el = p.ref.current;
      if (!r || !el) return;
      const w = el.offsetWidth;
      let left = r.right - w;
      left = Math.max(8, Math.min(left, window.innerWidth - w - 8));
      const top = Math.max(8, r.top - ACIMA_DO_LINK);
      setPos({ top, left, maxH: window.innerHeight - top - 24 });
    };
    poe();
    window.addEventListener('resize', poe);
    window.addEventListener('scroll', poe, true);
    return () => { window.removeEventListener('resize', poe); window.removeEventListener('scroll', poe, true); };
  }, [p.montado, alvo]);
  useEffect(() => {
    if (!aberto) return undefined;
    const tecla = (e) => { if (e.key === 'Escape') { e.stopPropagation(); aoFechar('esc'); alvo?.current?.focus(); } };
    const fora = (e) => { if (p.ref.current?.contains(e.target) || alvo?.current?.contains(e.target)) return; aoFechar('fora'); };
    document.addEventListener('keydown', tecla, true);
    document.addEventListener('pointerdown', fora, true);
    return () => { document.removeEventListener('keydown', tecla, true); document.removeEventListener('pointerdown', fora, true); };
  }, [aberto, aoFechar, alvo, p.ref]);
  if (!p.montado) return null;
  return createPortal(
    <div ref={p.ref} data-estado={p.estado} role="dialog" aria-label="Como é calculado" className="pop cpop t11 t11-como cam-pop"
      style={{ position: 'fixed', top: pos.top, left: pos.left, maxHeight: pos.maxH, zIndex: 150 }}>
      <div className="ph">Como é calculado</div>
      <div className="t11-como-corpo rola so-y" tabIndex={0} aria-label="A conta de cada número"><Conta /></div>
      <div className="pf"><span>{COMO_RODAPE}</span></div>
    </div>,
    document.getElementById('tela') || document.getElementById('app'),
  );
}

export function ComoEcalculado({ aberto, aoFechar, alvo }) {
  const { faixa } = useGlobal();
  if (faixa === 'mob') {
    return (
      <FolhaDeBaixo aberta={aberto} aoFechar={aoFechar} titulo="Como é calculado" classe="t11 t11-folha t11-folha-como" rodape={<span className="hl">{COMO_RODAPE}</span>}>
        <Conta naFolha />
      </FolhaDeBaixo>
    );
  }
  return <PopoverComo aberto={aberto} aoFechar={aoFechar} alvo={alvo} />;
}

// o Exportar do modal carrega no lugar do ícone e não muda de largura (folha 07, Botão · Carregando); bloqueado diz o que falta (P7)
export function BotaoExportar({ bloqueio, gerando, aoClicar }) {
  const dica = useDica(bloqueio || '');
  return (
    <button type="button" className={`bt p lead${bloqueio ? ' ds' : ''}${gerando ? ' ld' : ''}`} aria-disabled={bloqueio || gerando ? 'true' : undefined} aria-busy={gerando || undefined}
      onClick={aoClicar} {...(bloqueio ? dica : {})}>
      {gerando ? <Icone de={LoaderCircle} className="spin" /> : <Icone de={Download} />}Exportar
    </button>
  );
}
