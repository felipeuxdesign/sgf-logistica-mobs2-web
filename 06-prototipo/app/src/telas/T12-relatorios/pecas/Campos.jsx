// Os campos do modal de exportar, no DOM dos quadros da T12 (folha 08; 09-interacao/telas/T12.md). São as peças comuns de
// ds/Campos.jsx com o que o relatório pede a mais, montadas aqui como contorno local (o relatório final descreve a mudança
// comum): a data que também se digita (dd/mm/aaaa) e apaga o dia depois de hoje; a hora que aceita o erro de fora (a hora
// final antes da inicial); o número com unidade; a lista de escolha única da folha 08, que abre embaixo do campo, dentro do
// modal (T12-09), sem o X no campo (o Todas, em primeiro, esvazia: D 28/11, 7); e o Exportar que carrega no lugar do ícone.
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Calendar, ChevronDown, ChevronUp, Check, CircleX, Info, Download, LoaderCircle } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import Ancorado from '../../../ds/Ancorado.jsx';
import { useDica, useDicaHost } from '../../../ds/Dica.jsx';
import { usePresenca } from '../../../ds/presenca.js';
import { EntradaDeHora } from '../../../ds/Campos.jsx';
import { data as fData, normaliza } from '../../../dados/formatos.js';
import CalendarioDia from './Calendario.jsx';
import { nomeInteiro } from '../../../ds/Sigla.jsx';

// ---------- o que todo campo tem: o rótulo em cima, o campo, a ajuda ou o erro embaixo ----------
function Embaixo({ erro, ajuda, idAjuda }) {
  if (erro) return <span className="hl er" id={idAjuda} role="alert"><Icone de={CircleX} t={14} /><span>{erro}</span></span>;
  if (ajuda) return <span className="hl" id={idAjuda}>{ajuda}</span>;
  return null;
}

// o i do rótulo abre a dica: no mouse em cima e no foco; no toque, num toque (09-interacao/telas/T12.md, i do Só acima de)
function IconeAjuda({ texto }) {
  const dica = useDica(texto);
  const host = useDicaHost();
  const toque = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;
  useEffect(() => {
    if (!toque) return undefined;
    const fecha = () => host?.esconde();
    document.addEventListener('scroll', fecha, true);
    return () => document.removeEventListener('scroll', fecha, true);
  }, [toque, host]);
  return (
    <button type="button" className="t12-i" aria-label={`Ajuda: ${texto}`} {...dica}
      onClick={(e) => {
        if (!toque || !host) return;
        const alvo = e.currentTarget;
        host.mostra(alvo, texto, true);
        const fora = (ev) => { if (ev.target !== alvo) { host.esconde(); document.removeEventListener('pointerdown', fora, true); } };
        setTimeout(() => document.addEventListener('pointerdown', fora, true), 0);
      }}>
      <Icone de={Info} t={14} />
    </button>
  );
}

// ---------- a data: digita ou escolhe no calendário ----------
const DIAS_NO_MES = (a, m) => new Date(Date.UTC(a, m, 0)).getUTCDate();
export function lerData(t) {
  const s = t.trim();
  let d; let m; let a;
  const sep = s.match(/^(\d{1,2})\D(\d{1,2})\D(\d{4})$/);
  if (sep) { [, d, m, a] = sep.map(Number); }
  else if (/^\d{8}$/.test(s)) { d = Number(s.slice(0, 2)); m = Number(s.slice(2, 4)); a = Number(s.slice(4)); }
  else return null;
  if (m < 1 || m > 12 || d < 1 || d > DIAS_NO_MES(a, m)) return null;
  return `${a}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

export function CampoData({ rotulo, obrigatorio, ajuda, erro, marcaErro, valor, aoMudar, aoSair, max }) {
  const id = useId();
  const [txt, setTxt] = useState(valor ? fData(valor) : '');
  const [erroDigitado, setErroDigitado] = useState(null);
  const [aberto, setAberto] = useState(false);
  const [focaCal, setFocaCal] = useState(false);
  const caixa = useRef(null);
  const campo = useRef(null);
  useEffect(() => { setTxt(valor ? fData(valor) : ''); setErroDigitado(null); }, [valor]);

  const confirma = () => {
    const t = txt.trim();
    if (!t) { setErroDigitado(null); if (valor != null) aoMudar(null); aoSair?.(); return; }
    const iso = lerData(t);
    if (!iso) { setErroDigitado('A data vai no formato dd/mm/aaaa.'); aoSair?.(); return; }
    setErroDigitado(null);
    if (iso !== valor) aoMudar(iso); else setTxt(fData(iso));
    aoSair?.();
  };
  const abre = (focar) => { setFocaCal(!!focar); setAberto(true); };
  const mostraErro = erroDigitado || erro;
  return (
    <div className="f" style={{ width: '100%' }}>
      <label className="fh" htmlFor={id}>{nomeInteiro(rotulo)}{obrigatorio ? <span className="rq">*</span> : null}</label>
      <div ref={caixa} className={`in${aberto ? ' fc' : ''}${mostraErro || marcaErro ? ' er' : ''}`} onPointerDown={() => { if (!aberto) abre(false); }}>
        <input ref={campo} id={id} type="text" inputMode="numeric" autoComplete="off" className="in-campo-texto tab-num" value={txt} placeholder="dd/mm/aaaa"
          aria-required={obrigatorio || undefined} aria-invalid={!!(mostraErro || marcaErro) || undefined} aria-haspopup="dialog" aria-expanded={aberto}
          aria-describedby={mostraErro || ajuda ? `${id}-a` : undefined}
          onChange={(e) => setTxt(e.target.value)} onBlur={confirma}
          onKeyDown={(e) => {
            if (e.key === 'Enter') { e.preventDefault(); setAberto(false); confirma(); }
            else if (e.key === 'ArrowDown') { e.preventDefault(); abre(true); }
          }} />
        <button type="button" className="t12-bt-icone" tabIndex={-1} aria-label={`Abrir o calendário: ${rotulo}`}
          onPointerDown={(e) => e.stopPropagation()} onClick={() => (aberto ? setAberto(false) : abre(false))}>
          <Icone de={Calendar} />
        </button>
      </div>
      <Embaixo erro={mostraErro} ajuda={ajuda} idAjuda={`${id}-a`} />
      <Ancorado alvo={caixa} aberto={aberto} focoInicial={false} className="pop t12-cal" rotulo={`Calendário: ${rotulo}`}
        aoFechar={(como) => { setAberto(false); if (como === 'esc') campo.current?.focus({ preventScroll: true }); }}>
        <CalendarioDia valor={valor} max={max} focar={focaCal}
          aoMudar={(d) => { setErroDigitado(null); setTxt(d ? fData(d) : ''); aoMudar(d); aoSair?.(); }}
          aoFechar={() => { setAberto(false); campo.current?.focus({ preventScroll: true }); }} />
      </Ancorado>
    </div>
  );
}

// ---------- a hora: digitada nas duas partes da hora, a peça do ds (EntradaDeHora, folha 08, 30/11) ----------
export function CampoHora({ rotulo, obrigatorio, ajuda, erro, marcaErro, valor, aoMudar, aoSair }) {
  const id = useId();
  const [erroDigitado, setErroDigitado] = useState(null);
  useEffect(() => { setErroDigitado(null); }, [valor]);
  const mostraErro = erroDigitado || erro;
  return (
    <div className="f" style={{ width: '100%' }}>
      <label className="fh" htmlFor={id}>{nomeInteiro(rotulo)}{obrigatorio ? <span className="rq">*</span> : null}</label>
      <EntradaDeHora id={id} valor={valor} obrigatorio={obrigatorio} invalido={!!(mostraErro || marcaErro)} descritoPor={mostraErro || ajuda ? `${id}-a` : undefined}
        aoInvalido={setErroDigitado} aoSair={aoSair} aoConfirmar={(n) => { if ((n || null) !== (valor || null)) aoMudar(n || null); }} />
      <Embaixo erro={mostraErro} ajuda={ajuda} idAjuda={`${id}-a`} />
    </div>
  );
}

// ---------- o número com unidade: o Só acima de (km/h) ----------
export function CampoNumero({ rotulo, ajuda, dica, valor, aoMudar, placeholder, unidade, max = 999 }) {
  const id = useId();
  const [foco, setFoco] = useState(false);
  return (
    <div className="f" style={{ width: '100%' }}>
      <div className="fh"><label htmlFor={id} className="t12-rot">{nomeInteiro(rotulo)}</label>{dica ? <IconeAjuda texto={dica} /> : null}</div>
      <div className={`in${foco ? ' fc' : ''}`}>
        <input id={id} type="text" inputMode="numeric" autoComplete="off" className="in-campo-texto tab-num" value={valor == null ? '' : String(valor)} placeholder={placeholder}
          aria-describedby={ajuda ? `${id}-a` : undefined}
          onFocus={() => setFoco(true)} onBlur={() => setFoco(false)}
          onChange={(e) => { const d = e.target.value.replace(/\D/g, '').replace(/^0+(?=\d)/, '').slice(0, 3); aoMudar(d === '' ? null : Math.min(Number(d), max)); }} />
        <span className="u">{unidade}</span>
      </div>
      <Embaixo ajuda={ajuda} idAjuda={`${id}-a`} />
    </div>
  );
}

// ---------- o formato que não tem alternador: a Exportação de viagens sai só em Excel (folha 13; D 28/11, 1) ----------
export function FormatoUnico({ rotulo, texto }) {
  return (
    <div className="f" style={{ width: '100%' }}>
      <span className="fh">{nomeInteiro(rotulo)}</span>
      <div className="in ro" role="note" aria-label={`${rotulo}: ${texto}`}><span>{texto}</span></div>
    </div>
  );
}

// ---------- a lista de escolha única (folha 08): o campo vira combobox, a lista tem a largura dele e abre 4 abaixo ----------
// Com mais de 7 opções, digitar filtra (o trecho fica sublinhado) e o rodapé conta (`2 de 10 ativos`); sem filtro, o
// rodapé diz `N opções`. A dica do teclado não aparece na tela (P15, 02/12): fica na descrição do campo, pro leitor de
// tela. Até 8 itens inteiros e o 9º cortado. A lista mora dentro do corpo do modal, embaixo do campo, e o corpo abre
// espaço pra ela (T12-09): quem abre e fecha é o modal (aberto, aoAbrir, aoFechar).
function marca(rotulo, busca) {
  const b = normaliza(busca).trim();
  if (!b) return rotulo;
  const i = normaliza(rotulo).indexOf(b);
  if (i < 0) return rotulo;
  return <>{rotulo.slice(0, i)}<mark>{rotulo.slice(i, i + b.length)}</mark>{rotulo.slice(i + b.length)}</>;
}
function Segmentos({ o }) {
  if (!o.segmentos) return o.rotulo;
  return o.segmentos.map((s, i) => <span key={i}>{i ? (o.sep ?? ' - ') : ''}<span className="seg">{s}</span></span>);
}

export function CampoLista({
  rotulo, obrigatorio, ajuda, erro, valor, aoMudar, opcoes, vazio, todos, aberto, aoAbrir, aoFechar, aoSair,
  focoNaAbertura = false, nome = 'opções', semResultado, rodape, duasLinhas = false, aoMudarLista,
}) {
  const id = useId();
  const idLista = `${id}-lista`;
  const raiz = useRef(null);
  const botao = useRef(null);
  const campoBusca = useRef(null);
  const itens = useRef(null);
  const devolveFoco = useRef(false);
  const abertoAgora = useRef(aberto);
  abertoAgora.current = aberto;
  const comBusca = opcoes.length > 7;
  const todas = useMemo(() => (todos ? [{ valor: null, rotulo: todos }, ...opcoes] : opcoes), [todos, opcoes]);
  const [busca, setBusca] = useState('');
  const [ativo, setAtivo] = useState(0);
  const [topo, setTopo] = useState(58);
  // a lista aparece e anda 4 pra baixo em 180 e some sem deslocar em 120 (movimento.md · Popover, lista de escolha)
  const presenca = usePresenca(aberto);
  const visiveis = useMemo(() => (busca.trim() ? opcoes.filter((o) => normaliza(`${o.rotulo} ${o.segmentos ? o.segmentos.join(' ') : ''}`).includes(normaliza(busca).trim())) : todas), [busca, opcoes, todas]);
  const escolhida = opcoes.find((o) => o.valor === valor);

  // ao abrir: sem busca, com a escolhida (ou a primeira) marcada; a lista começa 4 abaixo do campo
  useLayoutEffect(() => {
    if (!aberto) return;
    setBusca('');
    const i = todas.findIndex((o) => o.valor === (valor ?? null));
    setAtivo(i >= 0 && (valor != null || todos) ? i : 0);
    const caixa = raiz.current?.querySelector('.in');
    if (caixa) setTopo(caixa.offsetTop + caixa.offsetHeight + 4);
  }, [aberto]); // eslint-disable-line react-hooks/exhaustive-deps
  // a lista montou ou mudou de tamanho (a busca filtrou): o modal mede de novo o espaço que ela pede
  useLayoutEffect(() => { if (presenca.montado) aoMudarLista?.(); }, [presenca.montado, visiveis.length]); // eslint-disable-line react-hooks/exhaustive-deps
  // fechou pelo teclado ou escolhendo: o foco volta pro campo
  useEffect(() => {
    if (!aberto && devolveFoco.current) { devolveFoco.current = false; botao.current?.focus({ preventScroll: true }); }
  }, [aberto]);
  // o clique fora fecha, sem escolher
  useEffect(() => {
    if (!aberto) return undefined;
    const fora = (e) => { if (!raiz.current?.contains(e.target)) aoFechar('fora'); };
    document.addEventListener('pointerdown', fora, true);
    return () => document.removeEventListener('pointerdown', fora, true);
  }, [aberto, aoFechar]);
  // a opção marcada pelo teclado fica à vista (e a escolhida, ao abrir)
  useEffect(() => {
    if (!aberto || !presenca.montado || !itens.current) return;
    const el = itens.current.querySelector('.hv');
    if (!el) return;
    const c = itens.current;
    if (el.offsetTop < c.scrollTop) c.scrollTop = el.offsetTop;
    else if (el.offsetTop + el.offsetHeight > c.scrollTop + c.clientHeight) c.scrollTop = el.offsetTop + el.offsetHeight - c.clientHeight;
  }, [ativo, aberto, presenca.montado]);

  const escolhe = (o) => { devolveFoco.current = true; aoMudar(o.valor); aoFechar('escolheu'); aoSair?.(); };
  const tecla = (e) => {
    if (!aberto) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); aoAbrir(); }
      return;
    }
    if (e.key === 'ArrowDown') { e.preventDefault(); setAtivo((a) => Math.min(a + 1, visiveis.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAtivo((a) => Math.max(a - 1, 0)); }
    else if ((e.key === 'Home' || e.key === 'End') && !comBusca) { e.preventDefault(); setAtivo(e.key === 'Home' ? 0 : visiveis.length - 1); }
    else if (e.key === 'Enter' || (e.key === ' ' && !comBusca)) { e.preventDefault(); if (visiveis[ativo]) escolhe(visiveis[ativo]); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); devolveFoco.current = true; aoFechar('esc'); }
    else if (e.key === 'Tab') { aoFechar('tab'); }
  };

  const textoRodape = duasLinhas ? rodape
    : busca.trim() ? `${visiveis.length} de ${opcoes.length} ${nome}`
      : `${visiveis.length} ${visiveis.length === 1 ? 'opção' : 'opções'}`;
  // o que o teclado faz, só pro leitor de tela (P15): a tela não ensina tecla
  const idTeclado = `${id}-teclado`;
  const textoTeclado = `${comBusca ? 'Digite pra filtrar. ' : ''}As setas andam nas opções, o Enter escolhe e o Esc fecha.`;
  const idAtivo = aberto && visiveis[ativo] ? `${idLista}-${ativo}` : undefined;
  const textoNoCampo = escolhida ? <Segmentos o={escolhida} /> : <span className="pl">{vazio}</span>;

  return (
    <div ref={raiz} className="f" style={{ width: '100%', position: 'relative' }}>
      <label className="fh" htmlFor={id}>{nomeInteiro(rotulo)}{obrigatorio ? <span className="rq">*</span> : null}</label>
      {aberto && comBusca ? (
        <div className={`in fc${erro ? ' er' : ''}`}>
          <input ref={campoBusca} id={id} type="text" autoComplete="off" className="in-campo-texto" value={busca} autoFocus
            placeholder={escolhida ? escolhida.rotulo : vazio} role="combobox" aria-expanded="true" aria-controls={idLista} aria-activedescendant={idAtivo}
            aria-autocomplete="list" aria-describedby={idTeclado} onChange={(e) => { setBusca(e.target.value); setAtivo(0); }} onKeyDown={tecla} />
          <Icone de={ChevronUp} />
        </div>
      ) : (
        <button ref={botao} id={id} type="button" className={`in in-bt${aberto ? ' fc' : ''}${erro ? ' er' : ''}`} role="combobox" aria-haspopup="listbox"
          aria-expanded={aberto} aria-controls={aberto ? idLista : undefined} aria-activedescendant={idAtivo} aria-required={obrigatorio || undefined}
          aria-invalid={!!erro || undefined} aria-describedby={erro || ajuda ? `${id}-a ${idTeclado}` : idTeclado} data-foco-inicial={aberto && focoNaAbertura ? '' : undefined}
          onClick={() => (aberto ? aoFechar('campo') : aoAbrir())} onKeyDown={tecla}
          onBlur={() => setTimeout(() => { if (!abertoAgora.current && !raiz.current?.contains(document.activeElement)) aoSair?.(); }, 0)}>
          <span>{textoNoCampo}</span>
          <Icone de={aberto ? ChevronUp : ChevronDown} />
        </button>
      )}
      <Embaixo erro={erro} ajuda={ajuda} idAjuda={`${id}-a`} />
      <span id={idTeclado} className="ocultar-leitor">{textoTeclado}</span>
      {presenca.montado ? (
        <div ref={presenca.ref} data-estado={presenca.estado} className={`lb t12-lista cam-pop${duasLinhas ? ' t12-lista-2l' : ''}`} role="listbox" id={idLista} aria-label={rotulo}
          style={{ position: 'absolute', left: 0, right: 0, top: topo, width: 'auto', zIndex: 3 }}>
          {visiveis.length === 0 ? (
            <div className="le">{semResultado ? semResultado(busca.trim()) : `Nenhuma opção com “${busca.trim()}”.`}</div>
          ) : (
            <>
              {duasLinhas ? null : <div style={{ height: 'var(--space-1)' }} />}
              <div ref={itens} className="rola so-y t12-lista-itens">
                {visiveis.map((o, i) => {
                  const sel = (o.valor ?? null) === (valor ?? null) && (valor != null || todos);
                  return (
                    <div key={String(o.valor)} id={`${idLista}-${i}`} role="option" aria-selected={!!sel}
                      className={`li${o.sub ? ' two' : ''}${sel ? ' sel' : ''}${i === ativo ? ' hv' : ''}`}
                      onMouseDown={(e) => e.preventDefault()} onMouseEnter={() => setAtivo(i)} onClick={() => escolhe(o)}>
                      {o.sub ? <span className="zlt"><span>{o.rotulo}</span><small>{o.sub}</small></span> : <span>{marca(o.rotulo, busca)}</span>}
                      {sel ? <Icone de={Check} /> : null}
                    </div>
                  );
                })}
              </div>
              <div style={{ height: 'var(--space-1)' }} />
              <div className={`lf${duasLinhas ? '' : ' tab-num'}`}>{textoRodape}</div>
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}

// ---------- o Exportar: carrega no lugar do ícone (folha 07, Botão · Carregando); bloqueado, diz o que falta (P7) ----------
export function BotaoExportar({ rotulo = 'Exportar', icone = Download, bloqueio, gerando, aoClicar, idPorque }) {
  const dica = useDica(bloqueio || '');
  if (gerando) {
    return <button type="button" className="bt p ld" aria-busy="true" aria-disabled="true"><Icone de={LoaderCircle} className="spin" />{rotulo}</button>;
  }
  return (
    <button type="button" className={`bt p${bloqueio ? ' ds' : ''} lead`} aria-disabled={bloqueio ? 'true' : undefined} aria-describedby={bloqueio && idPorque ? idPorque : undefined}
      onClick={() => { if (!bloqueio) aoClicar(); }} {...(bloqueio ? dica : {})}>
      <Icone de={icone} />{rotulo}
    </button>
  );
}
