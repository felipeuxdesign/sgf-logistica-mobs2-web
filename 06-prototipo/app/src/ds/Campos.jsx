// Os campos (folha 08): rótulo em cima (12 · 600), campo de 32 com o contorno input, ajuda ou erro embaixo.
// O erro aparece ao sair do campo ou ao salvar, nunca a cada tecla; troca a ajuda no mesmo lugar (movimento.md:
// Campo · erro, 120, só opacidade, sem tremer). O foco não espera (Campo · foco, 0).
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Calendar, Clock, ChevronDown, X, Check, CircleX, Minus, Plus } from 'lucide-react';
import Icone from './Icone.jsx';
import Ancorado from './Ancorado.jsx';
import { Opcoes } from './Lista.jsx';
import { CalendarioDia } from './Calendario.jsx';
import { useDica } from './Dica.jsx';
import { nomeInteiro } from './Sigla.jsx';
import { data as fData } from '../dados/formatos.js';

export function Campo({ rotulo, obrigatorio, ajuda, erro, children, largura = '100%', id, dica, classe = '', idRotulo }) {
  const d = useDica(dica || '');
  return (
    <div className={`f ${classe}`.trim()} style={{ width: largura }}>
      {rotulo ? (
        <label className="fh" htmlFor={id} id={idRotulo}>
          {nomeInteiro(rotulo)}{obrigatorio ? <span className="rq">*</span> : null}
          {dica ? <span className="cab-i" tabIndex={0} aria-label={dica} {...d}><Icone de={InfoI} t={14} /></span> : null}
        </label>
      ) : null}
      {children}
      {erro ? <span className="hl er" role="alert"><Icone de={CircleX} t={14} />{erro}</span> : ajuda ? <span className="hl">{ajuda}</span> : null}
    </div>
  );
}
function InfoI(props) { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>; }

export function CampoTexto({ rotulo, obrigatorio, ajuda, erro, valor, aoMudar, placeholder, largura, aoSair, desligado, somenteLeitura, sufixo, prefixo, tipo = 'text', maxLength, autoFocus, dica, inputMode }) {
  const id = useId();
  const [foco, setFoco] = useState(false);
  return (
    <Campo rotulo={rotulo} obrigatorio={obrigatorio} ajuda={ajuda} erro={erro} largura={largura} id={id} dica={dica}>
      <div className={`in${foco ? ' fc' : ''}${erro ? ' er' : ''}${desligado ? ' ds' : ''}${somenteLeitura ? ' ro' : ''}`}>
        {prefixo ? <span className="u">{prefixo}</span> : null}
        <input id={id} type={tipo} className="in-campo-texto" value={valor ?? ''} placeholder={placeholder} disabled={desligado} readOnly={somenteLeitura}
          maxLength={maxLength} autoFocus={autoFocus} inputMode={inputMode} aria-invalid={!!erro || undefined} aria-required={obrigatorio || undefined}
          onFocus={() => setFoco(true)} onBlur={(e) => { setFoco(false); aoSair?.(e.target.value); }} onChange={(e) => aoMudar?.(e.target.value)} />
        {sufixo ? <span className="u">{sufixo}</span> : null}
      </div>
    </Campo>
  );
}

export function TextoLongo({ rotulo, obrigatorio, ajuda, erro, valor, aoMudar, placeholder, max = 500, linhas = 3 }) {
  const id = useId();
  return (
    <Campo rotulo={rotulo} obrigatorio={obrigatorio} ajuda={ajuda} erro={erro} id={id}>
      <textarea id={id} className={`in ta${erro ? ' er' : ''}`} rows={linhas} maxLength={max} value={valor ?? ''} placeholder={placeholder}
        onChange={(e) => aoMudar?.(e.target.value)} aria-required={obrigatorio || undefined} aria-invalid={erro ? true : undefined} />
      <span className="hl ta-conta" aria-live="polite">{(valor || '').length} de {max}</span>
    </Campo>
  );
}

// o stepper, quando o passo é fixo (folha 08, Tolerância): o Diminuir, o número com a unidade e o Aumentar; na ponta, o botão apaga e a dica diz o limite
export function Stepper({ rotulo, obrigatorio, ajuda, valor, aoMudar, min = 0, max = 999, passo = 1, sufixo }) {
  const id = useId(); const noMin = valor <= min; const noMax = valor >= max;
  const dMenos = useDica(noMin ? `O menor valor é ${min}` : ''); const dMais = useDica(noMax ? `O maior valor é ${max}` : '');
  return (
    <Campo rotulo={rotulo} obrigatorio={obrigatorio} ajuda={ajuda} largura="auto" idRotulo={id}>
      <div className="stp" role="group" aria-labelledby={id}>
        <button type="button" aria-label="Diminuir" className={noMin ? 'ds' : undefined} aria-disabled={noMin || undefined} onClick={() => { if (!noMin) aoMudar(Math.max(min, valor - passo)); }} {...(noMin ? dMenos : {})}><Icone de={Minus} /></button>
        <span className="v" aria-live="polite">{valor}{sufixo ? <i>{sufixo}</i> : null}</span>
        <button type="button" aria-label="Aumentar" className={noMax ? 'ds' : undefined} aria-disabled={noMax || undefined} onClick={() => { if (!noMax) aoMudar(Math.min(max, valor + passo)); }} {...(noMax ? dMais : {})}><Icone de={Plus} /></button>
      </div>
    </Campo>
  );
}

export function CampoData({ rotulo, obrigatorio, ajuda, erro, valor, aoMudar, aceitaFuturo = true, largura }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  return (
    <Campo rotulo={rotulo} obrigatorio={obrigatorio} ajuda={ajuda} erro={erro} largura={largura}>
      <button ref={ref} type="button" className={`in in-bt${aberto ? ' fc' : ''}${erro ? ' er' : ''}`} aria-haspopup="dialog" aria-expanded={aberto} onClick={() => setAberto((v) => !v)}>
        <span>{valor ? <span className="tab-num">{fData(valor)}</span> : <span className="pl">dd/mm/aaaa</span>}</span>
        <Icone de={Calendar} />
      </button>
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="pop" rotulo={rotulo}>
        <CalendarioDia valor={valor} aoMudar={aoMudar} aoFechar={() => setAberto(false)} aceitaFuturo={aceitaFuturo} />
      </Ancorado>
    </Campo>
  );
}

// a hora (folha 08, Hora; direção do Felipe, 30/11): o mesmo campo, sem a lista de 15 em 15, que abria em cima e atrapalhava
// a digitação. O vazio mostra --:-- (em cinza; o 00:00 parecia meia-noite, 30/11), e a hora tem duas partes, como o
// campo de hora do sistema: clicar na primeira marca a hora, e digitar troca ela (o 2º dígito, ou um dígito que não cabe
// como dezena, pula pros minutos); clicar depois dos dois pontos marca os minutos. As setas pra cima e pra baixo somam e tiram 1, as do lado e o Tab andam entre as partes, o Backspace apaga a
// parte, e colar 8:30 ou 0830 também vale. Confirma ao sair ou no Enter; o Esc volta pra hora de antes. Uma peça só em
// todas as telas (EntradaDeHora); cada tela mantém o desenho do campo dela (o Replay, com o relógio antes).
export const HORA_INVALIDA = 'Hora vai de 00:00 a 23:59.';
export function normalizaHora(t) {
  const s = String(t || '').trim();
  if (!s) return '';
  let h; let m;
  if (s.includes(':')) {
    const [a, b = ''] = s.split(':');
    if (!/^\d{1,2}$/.test(a) || !/^\d{0,2}$/.test(b)) return null;
    h = Number(a); m = Number(b || 0);
  } else {
    const d = s.replace(/\D/g, '');
    if (!d || d.length > 4) return null;
    const q = d.length <= 2 ? `${d.padStart(2, '0')}00` : d.padStart(4, '0');
    h = Number(q.slice(0, 2)); m = Number(q.slice(2));
  }
  if (h > 23 || m > 59) return null;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}
const partes = (v) => { const n = normalizaHora(v); return n ? { h: n.slice(0, 2), m: n.slice(3) } : { h: '', m: '' }; };
const doisDigitos = (x) => (x === '' ? '--' : x.padStart(2, '0'));
export function EntradaDeHora({ id, valor, aoConfirmar, aoInvalido, aoSair, rotuloAcessivel, obrigatorio, invalido, descritoPor, desligado, tabular = true, focoInicial = false, relogioAntes = false, classe = '' }) {
  const input = useRef(null);
  const st = useRef({ ...partes(valor), seg: 'h', pend: false, foco: false });
  const [, render] = useState(0);
  const mouse = useRef(false); // o clique escolhe a parte: enquanto o botão está apertado, o foco não marca a hora
  const vazioNoClique = useRef(false); // no campo vazio, o clique cai no --:-- que ainda não existia: começa pela hora
  const muda = (patch) => { Object.assign(st.current, patch); render((x) => x + 1); };
  useEffect(() => { if (!st.current.foco) muda({ ...partes(valor), pend: false }); }, [valor]); // eslint-disable-line react-hooks/exhaustive-deps
  const { h, m, seg, foco } = st.current;
  const vazio = h === '' && m === '';
  const texto = foco || !vazio ? `${doisDigitos(h)}:${doisDigitos(m)}` : '';
  // a parte marcada fica selecionada, como o campo de hora do sistema
  useLayoutEffect(() => {
    const el = input.current;
    if (!el || !foco || mouse.current || document.activeElement !== el) return;
    const [a, b] = seg === 'h' ? [0, 2] : [3, 5];
    if (el.selectionStart !== a || el.selectionEnd !== b) el.setSelectionRange(a, b);
  });
  const valorFinal = () => {
    const { h: hh, m: mm } = st.current;
    if (hh === '' && mm === '') return '';
    return `${(hh || '0').padStart(2, '0')}:${(mm || '0').padStart(2, '0')}`;
  };
  const confirma = () => { const n = valorFinal(); aoInvalido?.(null); muda({ ...partes(n), pend: false }); aoConfirmar?.(n); };
  const digito = (d) => {
    const c = st.current; const n = Number(d);
    if (c.seg === 'h') {
      if (c.pend && Number(c.h + d) <= 23) { muda({ h: c.h + d, pend: false, seg: 'm' }); return; }
      if (n > 2) { muda({ h: `0${d}`, pend: false, seg: 'm' }); return; }
      muda({ h: d, pend: true });
      return;
    }
    if (c.pend) { muda({ m: c.m + d, pend: false }); return; }
    if (n > 5) { muda({ m: `0${d}`, pend: false }); return; }
    muda({ m: d, pend: true });
  };
  const soma = (k) => {
    const c = st.current;
    if (c.seg === 'h') muda({ h: String(((Number(c.h || 0) + k) % 24 + 24) % 24).padStart(2, '0'), pend: false });
    else muda({ m: String(((Number(c.m || 0) + k) % 60 + 60) % 60).padStart(2, '0'), pend: false });
  };
  // o que entra pelo teclado de qualquer aparelho, inclusive o do celular, chega aqui; nada chega no texto sem passar
  useEffect(() => {
    const el = input.current;
    if (!el) return undefined;
    const antes = (e) => {
      e.preventDefault();
      const c = st.current;
      if (e.inputType === 'insertText' && e.data) {
        for (const ch of e.data) {
          if (/\d/.test(ch)) digito(ch);
          else if (ch === ':' && st.current.seg === 'h') muda({ seg: 'm', pend: false });
        }
      } else if (e.inputType === 'insertFromPaste' || e.inputType === 'insertReplacementText') {
        const n = normalizaHora(e.data ?? e.dataTransfer?.getData('text') ?? '');
        if (n) muda({ ...partes(n), seg: 'm', pend: false });
      } else if (e.inputType && e.inputType.startsWith('delete')) {
        if (c.seg === 'm' && c.m === '' && e.inputType === 'deleteContentBackward') muda({ seg: 'h', h: '', pend: false });
        else muda(c.seg === 'h' ? { h: '', pend: false } : { m: '', pend: false });
      }
    };
    el.addEventListener('beforeinput', antes);
    return () => el.removeEventListener('beforeinput', antes);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (focoInicial) input.current?.focus(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const relogio = <Icone de={Clock} />;
  return (
    <div className={`in${foco ? ' fc' : ''}${invalido ? ' er' : ''}${desligado ? ' ds' : ''}${classe ? ` ${classe}` : ''}`}
      onMouseDown={(e) => { if (desligado || e.target === input.current) return; e.preventDefault(); input.current?.focus(); }}>
      {relogioAntes ? relogio : null}
      <input ref={input} id={id} type="text" inputMode="numeric" autoComplete="off" spellCheck={false} className={`in-campo-texto${tabular ? ' tab-num' : ''}`}
        value={texto} placeholder="--:--" disabled={desligado} aria-label={rotuloAcessivel} aria-required={obrigatorio || undefined}
        aria-invalid={invalido || undefined} aria-describedby={descritoPor}
        onMouseDown={() => { mouse.current = true; vazioNoClique.current = !st.current.foco && st.current.h === '' && st.current.m === ''; }}
        onFocus={() => muda(mouse.current ? { foco: true, pend: false } : { foco: true, seg: 'h', pend: false })}
        onMouseUp={(e) => { mouse.current = false; const p = vazioNoClique.current ? 0 : (e.currentTarget.selectionStart ?? 0); vazioNoClique.current = false; muda({ seg: p <= 2 ? 'h' : 'm', pend: false }); }}
        onChange={() => {}}
        onBlur={() => { st.current.foco = false; confirma(); aoSair?.(); }}
        onKeyDown={(e) => {
          const c = st.current;
          if (e.key === 'ArrowLeft' || (e.key === 'Tab' && e.shiftKey && c.seg === 'm')) { e.preventDefault(); muda({ seg: 'h', pend: false }); }
          else if (e.key === 'ArrowRight' || (e.key === 'Tab' && !e.shiftKey && c.seg === 'h')) { e.preventDefault(); muda({ seg: 'm', pend: false }); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); soma(1); }
          else if (e.key === 'ArrowDown') { e.preventDefault(); soma(-1); }
          else if (e.key === 'Home') { e.preventDefault(); muda({ seg: 'h', pend: false }); }
          else if (e.key === 'End') { e.preventDefault(); muda({ seg: 'm', pend: false }); }
          else if (e.key === 'Enter') { e.preventDefault(); confirma(); muda({ foco: true }); }
          else if (e.key === 'Escape' && valorFinal() !== (normalizaHora(valor) || '')) { e.preventDefault(); e.stopPropagation(); muda({ ...partes(valor), pend: false }); }
        }} />
      {relogioAntes ? null : relogio}
    </div>
  );
}
export function CampoHora({ rotulo, obrigatorio, ajuda, erro: erroDeFora, valor, aoMudar, largura, desligado }) {
  const id = useId();
  const [erro, setErro] = useState(null);
  return (
    <Campo rotulo={rotulo} obrigatorio={obrigatorio} ajuda={ajuda} erro={erro || erroDeFora} largura={largura} id={id}>
      <EntradaDeHora id={id} valor={valor} obrigatorio={obrigatorio} invalido={!!(erro || erroDeFora)} desligado={desligado}
        aoInvalido={setErro} aoConfirmar={(n) => { if ((n || null) !== (valor || null)) aoMudar?.(n || null); }} />
    </Campo>
  );
}

// a lista de escolha: o mesmo componente pra modelo, motorista, UO, motivo (folha 08); múltipla usa a caixa no fim (P5)
export function CampoEscolha({ rotulo, obrigatorio, ajuda, erro, valor, aoMudar, opcoes, multipla = false, placeholder, todos, largura, desligado, dica, buscaPlaceholder, limite }) {
  const [aberto, setAberto] = useState(false); const idRot = useId(); const idBt = useId(); const nome = typeof rotulo === 'string' ? nomeInteiro(rotulo) : null;
  const ref = useRef(null);
  const d = useDica(desligado || '');
  const marc = multipla ? valor || [] : valor;
  const txt = multipla
    ? (marc.length === 0 ? null : marc.length === 1 ? opcoes.find((o) => o.valor === marc[0])?.rotulo : `${marc.length} selecionados`)
    : opcoes.find((o) => o.valor === valor)?.rotulo;
  return (
    <Campo rotulo={rotulo} obrigatorio={obrigatorio} ajuda={ajuda} erro={erro} largura={largura} dica={dica} idRotulo={idRot}>
      <div ref={ref} className={`in in-campo${aberto ? ' fc' : ''}${erro ? ' er' : ''}${desligado ? ' ds' : ''}`}>
        <button type="button" id={idBt} className="in-rot" aria-labelledby={rotulo ? `${idRot} ${idBt}` : undefined} aria-haspopup="listbox" aria-expanded={aberto} aria-disabled={desligado ? 'true' : undefined}
          onClick={() => { if (!desligado) setAberto((v) => !v); }} {...(desligado ? d : {})}>
          {txt ? <span>{txt}</span> : <span className="pl">{todos || placeholder || 'Escolha'}</span>}
        </button>
        {txt && !obrigatorio && !desligado ? <button type="button" className="fx" aria-label={nome ? `Limpar ${nome}` : 'Limpar'} onClick={() => aoMudar(multipla ? [] : null)}><Icone de={X} t={14} /></button> : null}
        <Icone de={ChevronDown} />
      </div>
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="pop" largura={Math.max(ref.current?.offsetWidth || 280, 280)} rotulo={rotulo}>
        <Opcoes titulo={null} tipo={multipla ? (limite ? 'limite' : 'multipla') : 'unica'} opcoes={opcoes} valor={valor} limite={limite} buscaPlaceholder={buscaPlaceholder || (nome ? `Buscar ${nome.toLowerCase()}` : undefined)}
          aoMudar={aoMudar} aoFechar={() => setAberto(false)} semRodape={!multipla} />
      </Ancorado>
    </Campo>
  );
}

// o alternador: 2 ou 3 vistas da mesma coisa (folha 08); o fundo da opção marcada desliza até a nova em 180
// o alternador: o fundo da opção marcada desliza até a nova, em --dur-base (movimento.md, Alternador). O fundo é uma peça
// só, posta embaixo da opção marcada, com a mesma caixa e o mesmo raio da opção; só a posição anda (M5)
export function Alternador({ opcoes, valor, aoMudar, rotulo, largura, colunas = true }) {
  const raiz = useRef(null);
  const [marca, setMarca] = useState(null);
  const [pronto, setPronto] = useState(false);
  useLayoutEffect(() => {
    const el = raiz.current?.querySelector('button.on');
    if (!el) { setMarca(null); return; }
    setMarca({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
  }, [valor, largura, opcoes.length]);
  useEffect(() => { if (marca && !pronto) requestAnimationFrame(() => setPronto(true)); }, [marca, pronto]);
  // teclado, como o grupo de rádio: o Tab entra na opção marcada (ou na primeira), as setas andam e marcam, com a volta
  // na ponta, e Home e End vão pras pontas. A bloqueada recebe o foco, com a dica do porquê, e não marca
  const comMarcada = opcoes.some((o) => o.valor === valor);
  const anda = (e, i) => {
    const n = opcoes.length;
    let j = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % n;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + n) % n;
    else if (e.key === 'Home') j = 0;
    else if (e.key === 'End') j = n - 1;
    if (j == null) return;
    e.preventDefault();
    if (!opcoes[j].bloqueado) aoMudar(opcoes[j].valor);
    raiz.current?.querySelectorAll('button[role="radio"]')[j]?.focus();
  };
  return (
    <div ref={raiz} className={`sg sg-desliza${marca ? ' com-marca' : ''}`} role="radiogroup" aria-label={rotulo} style={colunas ? { display: 'grid', gridTemplateColumns: `repeat(${opcoes.length}, minmax(0, 1fr))`, width: largura } : { width: largura }}>
      {marca ? <span className={`sg-marca${pronto ? ' anda' : ''}`} aria-hidden="true" style={{ width: marca.w, height: marca.h, top: marca.y, transform: `translateX(${marca.x}px)` }} /> : null}
      {opcoes.map((o, i) => (
        <BotaoAlternador key={o.valor} o={o} on={o.valor === valor} daVez={comMarcada ? o.valor === valor : i === 0} aoMudar={aoMudar} aoTecla={(e) => anda(e, i)} />
      ))}
    </div>
  );
}
function BotaoAlternador({ o, on, daVez, aoMudar, aoTecla }) {
  const d = useDica(o.bloqueado || '');
  return (
    <button type="button" role="radio" aria-checked={on} aria-disabled={o.bloqueado ? 'true' : undefined} className={`${on ? 'on' : ''}${o.bloqueado ? ' ds' : ''}`}
      tabIndex={daVez ? 0 : -1} style={{ justifyContent: 'center' }} onClick={() => { if (!o.bloqueado) aoMudar(o.valor); }} onKeyDown={aoTecla} {...(o.bloqueado ? d : {})}>
      {o.icone ? <Icone de={o.icone} t={14} /> : null}{o.rotulo}
    </button>
  );
}

export function Interruptor({ ligado, aoMudar, rotulo, desligado, dica }) {
  const d = useDica(dica || '');
  return (
    <button type="button" role="switch" aria-checked={!!ligado} aria-label={rotulo} aria-disabled={desligado ? 'true' : undefined}
      className={`sw${ligado ? ' on' : ''}${desligado ? ' ds' : ''}`} onClick={() => { if (!desligado) aoMudar(!ligado); }} {...(dica ? d : {})} />
  );
}

export function Caixa({ marcada, parcial, aoMudar, rotulo, desligada, children }) {
  // o desenho das caixas das telas (02/12): em parte, a .ck.pt, o traço no meio (antes, a .mx, que não é caixa); desligada
  // com o porquê em texto, a dica diz o porquê (P7, como a fila da T09); com o texto dentro, a linha .ln (vão de 10, 13/20)
  const dica = useDica(typeof desligada === 'string' ? desligada : '');
  return (
    <label className={`ckl${children ? ' ln' : ''}${desligada ? ' ds' : ''}`}>
      <button type="button" role="checkbox" aria-checked={parcial ? 'mixed' : !!marcada} aria-label={children ? undefined : rotulo} aria-disabled={desligada ? 'true' : undefined}
        className={`ck${parcial ? ' pt' : marcada ? ' on' : ''}${desligada ? ' ds' : ''}`} onClick={() => { if (!desligada) aoMudar(!marcada); }} {...(typeof desligada === 'string' ? dica : {})}>
        {parcial ? null : marcada ? <Icone de={Check} t={14} /> : null}
      </button>
      {children}
    </label>
  );
}
