// As peças que a T04 precisa e o design system ainda não tem (ou tem diferente do quadro), montadas com as classes dos
// quadros e os tokens: a opção única (.ln/.rd), a data com o placeholder do campo,
// o porquê do botão bloqueado (.blk), o menu do ⋯, o cabeçalho do modal com a peça a mais (Copiar de outra linha),
// a linha do dono no celular e a linha das abas do celular, com o degradê e a aba aberta no meio.
// Cada uma está descrita no relatório da tela como mudança comum a levar pro design system.
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Calendar, CircleAlert, LoaderCircle, Lock, Monitor } from 'lucide-react';
import Icone from '../../ds/Icone.jsx';
import Ancorado from '../../ds/Ancorado.jsx';
import Abas from '../../ds/Abas.jsx';
import { Campo } from '../../ds/Campos.jsx';
import { CalendarioDia } from '../../ds/Calendario.jsx';
import { useDica } from '../../ds/Dica.jsx';
import { nomeInteiro } from '../../ds/Sigla.jsx';
import { data as fData } from '../../dados/formatos.js';

// a opção única (folha 08, Opção única): até 4 opções curtas, em linha; setas andam, Espaço marca (radiogroup)
export function OpcaoUnica({ rotulo, obrigatorio, ajuda, opcoes, valor, aoMudar }) {
  const id = useId();
  const refs = useRef([]);
  const ix = opcoes.findIndex((o) => o.valor === valor);
  const anda = (e, i) => {
    let j = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % opcoes.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + opcoes.length) % opcoes.length;
    if (j == null) return;
    e.preventDefault();
    aoMudar(opcoes[j].valor);
    refs.current[j]?.focus();
  };
  return (
    <div className="f" style={{ width: '100%' }}>
      <span className="fh" id={id}>{nomeInteiro(rotulo)}{obrigatorio ? <span className="rq">*</span> : null}</span>
      <div role="radiogroup" aria-labelledby={id} aria-required={obrigatorio || undefined} style={{ display: 'flex', gap: 'var(--space-5)', height: 32, alignItems: 'center' }}>
        {opcoes.map((o, i) => {
          const on = o.valor === valor;
          return (
            <button key={o.valor} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={on}
              tabIndex={on || (ix < 0 && i === 0) ? 0 : -1} className="ln t04-opcao" onClick={() => aoMudar(o.valor)} onKeyDown={(e) => anda(e, i)}>
              <span className={`rd${on ? ' on' : ''}`} aria-hidden="true" />{o.rotulo}
            </button>
          );
        })}
      </div>
      {ajuda ? <span className="hl">{ajuda}</span> : null}
    </div>
  );
}

// a data com o placeholder do campo (o Até da vigência, `Sem data de fim`); abre o calendário de dia único (folha 07)
export function CampoDataComVazio({ rotulo, obrigatorio, valor, aoMudar, vazio = 'dd/mm/aaaa', erro }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  return (
    <Campo rotulo={rotulo} obrigatorio={obrigatorio} erro={erro} largura="auto">
      <button ref={ref} type="button" className={`in in-bt${valor ? ' tab-num' : ''}${aberto ? ' fc' : ''}`} aria-haspopup="dialog" aria-expanded={aberto}
        aria-label={`${rotulo}: ${valor ? fData(valor) : vazio}`} onClick={() => setAberto((v) => !v)}>
        <span>{valor ? fData(valor) : <span className="pl">{vazio}</span>}</span>
        <Icone de={Calendar} />
      </button>
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="pop" rotulo={rotulo}>
        <CalendarioDia valor={valor} aoMudar={aoMudar} aoFechar={() => setAberto(false)} />
      </Ancorado>
    </Campo>
  );
}

// o porquê do botão bloqueado, ao lado dele, no rodapé do modal (folha 09; P7)
export function Bloqueio({ texto }) {
  if (!texto) return null;
  return <span className="blk" role="status"><Icone de={CircleAlert} t={14} />{texto}</span>;
}

// o botão primário do rodapé: carrega um instante (folha 07, Botão carregando: o spinner no lugar do ícone ou, sem ícone,
// no meio, com a largura igual) e fica apagado com o porquê (P7)
export function BotaoDoRodape({ rotulo, bloqueio, carregando, aoClicar, icone, bloqueioSemDica = false }) {
  const dica = useDica(bloqueio && !bloqueioSemDica ? bloqueio : '');
  const cls = `bt p${icone ? ' lead' : ''}${bloqueio ? ' ds' : ''}${carregando ? ' ld' : ''}${carregando && !icone ? ' ctr' : ''}`;
  return (
    <button type="button" className={cls} aria-disabled={bloqueio || carregando ? 'true' : undefined}
      aria-busy={carregando || undefined} onClick={() => { if (!bloqueio && !carregando) aoClicar(); }} {...(bloqueio ? dica : {})}>
      {icone ? <Icone de={carregando ? LoaderCircle : icone} className={carregando ? 'spin' : ''} /> : null}
      {icone ? rotulo : <span className="lbl">{rotulo}</span>}
      {carregando && !icone ? <Icone de={LoaderCircle} className="spin" /> : null}
    </button>
  );
}

// o menu de ações do ⋯ (folha 07, Menu de ações): 224, ancorado no botão, itens com o porquê quando bloqueados
export function MenuDeAcoes({ rotulo, itens, classeBotao = 'bt g io sm', icone }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  return (
    <>
      <button ref={ref} type="button" className={classeBotao} aria-label={rotulo} aria-haspopup="menu" aria-expanded={aberto}
        onClick={(e) => { e.stopPropagation(); setAberto((v) => !v); }} onKeyDown={(e) => e.stopPropagation()}>
        <Icone de={icone} />
      </button>
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="mn" role="menu" alinha="fim" rotulo={rotulo}>
        {itens.map((it) => <ItemDoMenu key={it.rotulo} it={it} aoFechar={() => setAberto(false)} />)}
      </Ancorado>
    </>
  );
}
function ItemDoMenu({ it, aoFechar }) {
  const dica = useDica(it.bloqueio || '');
  return (
    <button type="button" role="menuitem" className={`mi${it.perigo ? ' dng' : ''}${it.bloqueio ? ' ds' : ''}`} aria-disabled={it.bloqueio ? 'true' : undefined}
      onClick={(e) => { e.stopPropagation(); if (it.bloqueio) return; aoFechar(); it.aoClicar(); }} {...(it.bloqueio ? dica : {})}>
      {it.icone ? <Icone de={it.icone} /> : null}{it.rotulo}
    </button>
  );
}

// a peça a mais no cabeçalho do modal (T04-01: Copiar de outra linha), entre o título e o X: o modal do design system
// não tem esse lugar, então ela entra no cabeçalho dele pelo portal, na ordem certa pro Tab
export function NoCabecalhoDoModal({ children }) {
  const marca = useRef(null);
  const [alvo, setAlvo] = useState(null);
  useLayoutEffect(() => {
    const md = marca.current?.closest('.md');
    const cab = md?.querySelector(':scope > .mdh');
    if (!cab) return undefined;
    const lugar = document.createElement('div');
    lugar.className = 't04-cab-extra';
    cab.appendChild(lugar);
    setAlvo(lugar);
    return () => { lugar.remove(); setAlvo(null); };
  }, []);
  return (
    <>
      <span ref={marca} hidden />
      {alvo ? createPortal(children, alvo) : null}
    </>
  );
}

// o dono da aba, que no celular vai pro topo do conteúdo, com a linha do que fica no computador (T04 · celular)
export function DonoNoCelular({ dono, linha }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
      <span className="hl" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '0 var(--space-1)' }}><Icone de={Lock} t={14} />{`Dono da aba: ${dono}`}</span>
      {linha ? <span className="dsk"><Icone de={Monitor} /><span>{linha}</span></span> : null}
    </div>
  );
}

// o dono no fim da linha das abas (C-12), com a dica `Quem responde por esta aba`
export function DonoDaAba({ dono }) {
  const dica = useDica('Quem responde por esta aba');
  return (
    <span className="hl t04-dono" tabIndex={0} data-dica-no-toque {...dica}
      style={{ marginLeft: 'auto', alignSelf: 'center', paddingRight: 'var(--space-3)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
      <Icone de={Lock} t={14} />{`Dono da aba: ${dono}`}
    </span>
  );
}

// a linha das abas: no computador e no tablet, a das peças, com o dono no fim; no celular, rola de lado com o degradê
// na borda e a aba aberta no meio da linha, como os quadros do celular
// o traço da aba aberta no pixel inteiro, de ponta a ponta da aba menos 8 de cada lado, como o traço do quadro (a peça
// mede pelo offsetWidth, que arredonda, anda por transform com fração e não se mede de novo quando a fonte chega): a
// posição e a largura são corrigidas a cada vez que a peça mexe no traço, quando a fonte chega e quando a aba muda de tamanho
function useTracoExato(casca) {
  useLayoutEffect(() => {
    const raiz = casca.current;
    if (!raiz) return undefined;
    const ajusta = () => {
      const t = raiz.querySelector('.tabs-traco');
      const on = raiz.querySelector('.tab.on');
      const linha = t?.parentElement;
      if (!t || !on || !linha) return;
      const r = on.getBoundingClientRect();
      const base = linha.getBoundingClientRect().left + linha.clientLeft;
      const ini = Math.round(r.left + 8); const fim = Math.round(r.right - 8);
      const w = `${Math.max(0, fim - ini)}px`; const tr = `translateX(${ini - base}px)`;
      if (t.style.width !== w) t.style.width = w;
      if (t.style.transform !== tr) t.style.transform = tr;
    };
    ajusta();
    let vivo = true;
    document.fonts?.ready.then(() => { if (vivo) ajusta(); });
    const mo = new MutationObserver(ajusta);
    mo.observe(raiz, { subtree: true, childList: true, attributes: true, attributeFilter: ['style', 'class'] });
    const ro = new ResizeObserver(ajusta);
    raiz.querySelectorAll('.tab').forEach((x) => ro.observe(x));
    const faixa = raiz.querySelector('.tabs-faixa');
    faixa?.addEventListener('scroll', ajusta, { passive: true });
    return () => { vivo = false; mo.disconnect(); ro.disconnect(); faixa?.removeEventListener('scroll', ajusta); };
  }, [casca]);
}

// a linha das abas: no computador e no tablet, a das peças, com o dono no fim; no celular, rola de lado, com o degradê
// do lado que ainda tem aba e a aberta no meio da linha, como os quadros do celular
export function LinhaDasAbas({ abas, valor, aoMudar, dono, celular, idPainel }) {
  const casca = useRef(null);
  const [bordas, setBordas] = useState({ e: false, d: !!celular });
  useTracoExato(casca);
  // no computador e no tablet as abas cabem na linha (1024 e acima); mais estreito, a faixa rola e ganha o degradê
  useLayoutEffect(() => {
    if (celular) return undefined;
    const faixa = casca.current?.querySelector('.tabs-faixa');
    if (!faixa) return undefined;
    const lados = () => {
      const max = faixa.scrollWidth - faixa.clientWidth;
      setBordas((o) => { const n = { e: faixa.scrollLeft > 0.5, d: faixa.scrollLeft < max - 0.5 }; return o.e === n.e && o.d === n.d ? o : n; });
    };
    // a aberta fica inteira à vista, fora do degradê de 40
    const vista = () => {
      const on = faixa.querySelector('.tab.on');
      if (on && faixa.scrollWidth > faixa.clientWidth + 1) {
        const a = on.offsetLeft - faixa.offsetLeft; const z = a + on.offsetWidth;
        if (a - 40 < faixa.scrollLeft) faixa.scrollLeft = Math.max(0, a - 40);
        else if (z + 40 > faixa.scrollLeft + faixa.clientWidth) faixa.scrollLeft = z + 40 - faixa.clientWidth;
      }
      lados();
    };
    vista();
    const ro = new ResizeObserver(vista);
    ro.observe(faixa);
    faixa.querySelectorAll('.tab').forEach((t) => ro.observe(t));
    faixa.addEventListener('scroll', lados, { passive: true });
    return () => { ro.disconnect(); faixa.removeEventListener('scroll', lados); };
  }, [celular, valor]);
  useLayoutEffect(() => {
    if (!celular) return undefined;
    const faixa = casca.current?.querySelector('.tabs-faixa');
    if (!faixa) return undefined;
    const lados = () => {
      const max = faixa.scrollWidth - faixa.clientWidth;
      setBordas((o) => { const n = { e: faixa.scrollLeft > 0.5, d: faixa.scrollLeft < max - 0.5 }; return o.e === n.e && o.d === n.d ? o : n; });
    };
    const centra = () => {
      const on = faixa.querySelector('.tab.on');
      if (!on) return;
      const meio = on.offsetLeft + on.offsetWidth / 2;
      faixa.scrollLeft = Math.round(Math.max(0, Math.min(meio - faixa.clientWidth / 2, faixa.scrollWidth - faixa.clientWidth)));
      lados();
    };
    centra();
    // a medida muda quando a fonte chega (e com a largura da janela): a aberta volta pro meio
    let vivo = true;
    document.fonts?.ready.then(() => { if (vivo) centra(); });
    const ro = new ResizeObserver(centra);
    faixa.querySelectorAll('.tab').forEach((t) => ro.observe(t));
    ro.observe(faixa);
    faixa.addEventListener('scroll', lados, { passive: true });
    return () => { vivo = false; ro.disconnect(); faixa.removeEventListener('scroll', lados); };
  }, [valor, celular]);
  if (celular) {
    // no celular a aba tem 44 e o traço fica nela, 2 acima da linha de baixo (os quadros do celular): a linha das abas
    // tem 45 por dentro da faixa de 48, que leva a linha de baixo e o degradê
    return (
      <div ref={casca} className="t04-abas-cel">
        <Abas abas={abas} valor={valor} aoMudar={aoMudar} rotulo="Parâmetros" idPainel={idPainel}
          estilo={{ height: 45, padding: '1px 0 0', borderBottom: 0 }} />
        {bordas.e ? <span className="t04-abas-degrade esq" aria-hidden="true" /> : null}
        {bordas.d ? <span className="t04-abas-degrade" aria-hidden="true" /> : null}
      </div>
    );
  }
  return (
    <div ref={casca} style={{ display: 'contents' }}>
      <Abas abas={abas} valor={valor} aoMudar={aoMudar} rotulo="Parâmetros" idPainel={idPainel} classe={`t04-abas${bordas.e ? ' corta-e' : ''}${bordas.d ? ' corta-d' : ''}`}
        estilo={{ flex: '0 0 48px', padding: '1px var(--space-2) 0', background: 'var(--background)' }}>
        <DonoDaAba dono={dono} />
      </Abas>
    </div>
  );
}

// o foco no primeiro campo quando o modal abre (o Nome do motivo, o Nome da lista: `com o foco ao abrir`), depois que o
// modal do design system põe o foco na caixa
export function useFocoAoAbrir(ref, ativo) {
  useEffect(() => {
    if (!ativo) return undefined;
    let r2 = 0;
    const r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => ref.current?.querySelector('input')?.focus({ preventScroll: true })); });
    return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); };
  }, [ativo, ref]);
}

// a largura útil da página (sem o respiro e o trilho), medida: cada tabela troca de arranjo pela largura que tem pra
// caber, não só pela da janela (10-responsividade/telas/T04.md). Zero enquanto não mediu: vale o arranjo do quadro.
export function useLarguraUtil(ref) {
  const [w, setW] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const mede = () => {
      const cs = getComputedStyle(el);
      setW(Math.floor(el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)));
    };
    mede();
    const ro = new ResizeObserver(mede);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return w;
}
