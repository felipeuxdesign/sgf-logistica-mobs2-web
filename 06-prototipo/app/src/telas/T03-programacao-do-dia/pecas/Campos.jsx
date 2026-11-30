// Os campos dos modais da Programação do dia, com o DOM dos quadros (T03-03 a T03-08) e as peças da folha 08:
// - Escolha: a lista de escolha de formulário (folha 08, Lista de escolha): combobox com a largura do campo, 4 abaixo,
//   até 8 itens inteiros e o 9º cortado, o escolhido com o tique, o rodapé com quantos tem; digitar filtra quando passa de
//   7 opções; setas navegam, Enter escolhe, Esc fecha. O item pode ter duas linhas (o veículo e a situação dele, T03-05).
// - CampoHora: digitada nas duas partes da hora, a peça do ds (EntradaDeHora, folha 08, 30/11).
// - CampoDia: o campo de data que abre o calendário de dia único (folha 07).
// - Leitura: o campo só de leitura (T03-04), com o contorno de borda e sem fundo.
// O texto do valor sai sem algarismo tabular, como nos quadros; a lista da hora usa o tabular, como a folha 08.
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Calendar, Check, ChevronDown, ChevronUp, CircleX } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import Ancorado from '../../../ds/Ancorado.jsx';
import { CalendarioDia } from '../../../ds/Calendario.jsx';
import { EntradaDeHora } from '../../../ds/Campos.jsx';
import { tempoDoToken } from '../../../ds/presenca.js';
import { useDica } from '../../../ds/Dica.jsx';
import { nomeInteiro } from '../../../ds/Sigla.jsx';
import { bate, data as fData } from '../../../dados/formatos.js';

function Rotulo({ id, htmlFor, rotulo, obrigatorio }) {
  return <label className="fh" id={id} htmlFor={htmlFor}>{nomeInteiro(rotulo)}{obrigatorio ? <span className="rq">*</span> : null}</label>;
}
function Ajuda({ erro, ajuda, id }) {
  if (erro) return <span className="hl er" id={id} role="alert"><Icone de={CircleX} t={14} /><span>{erro}</span></span>;
  return ajuda ? <span className="hl" id={id}>{ajuda}</span> : null;
}

// a largura do gatilho, pra lista ter a largura do campo
function useLargura(ref, ativo) {
  const [w, setW] = useState(undefined);
  useLayoutEffect(() => {
    if (!ativo || !ref.current) return undefined;
    const poe = () => setW(ref.current ? ref.current.offsetWidth : undefined);
    poe();
    const ro = new ResizeObserver(poe);
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, [ativo, ref]);
  return w;
}

// a lista que abre junto com o modal (?ref=T03-05) espera a caixa assentar pra se pôr no lugar dela
function useReposicionaAoAbrir(ativo) {
  const [, setN] = useState(0);
  useEffect(() => {
    if (!ativo) return undefined;
    const t = setTimeout(() => setN((n) => n + 1), tempoDoToken('--dur-slow') + 30);
    return () => clearTimeout(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
}

export function Escolha({
  rotulo, obrigatorio, ajuda, erro, valor, aoMudar, opcoes, placeholder = 'Escolha', rodape, duasLinhas = false,
  abertoInicial = false, semResultado, nomeDoAlvo, desligado,
}) {
  const id = useId();
  const dica = useDica(desligado || '');
  const [aberto, setAberto] = useState(!!abertoInicial);
  const [busca, setBusca] = useState('');
  const refIn = useRef(null);
  const refBt = useRef(null);
  const refLista = useRef(null);
  const pesquisavel = opcoes.length > 7;
  const visiveis = useMemo(() => (pesquisavel && busca ? opcoes.filter((o) => bate(`${o.rotulo} ${o.busca || ''}`, busca)) : opcoes), [opcoes, busca, pesquisavel]);
  const primeiraLivre = (lista) => { const i = lista.findIndex((o) => o.valor === valor && !o.desligada); return i >= 0 ? i : lista.findIndex((o) => !o.desligada); };
  const [ativo, setAtivo] = useState(() => primeiraLivre(opcoes));
  const largura = useLargura(refIn, aberto);
  useReposicionaAoAbrir(abertoInicial);
  const atual = valor != null ? opcoes.find((o) => o.valor === valor) : null;

  const abre = () => { if (desligado) return; setBusca(''); setAtivo(primeiraLivre(opcoes)); setAberto(true); };
  const fecha = (devolveFoco = true) => {
    setAberto(false); setBusca('');
    if (devolveFoco) requestAnimationFrame(() => refBt.current?.focus({ preventScroll: true }));
  };
  const escolhe = (o) => { if (!o || o.desligada) return; aoMudar(o.valor); fecha(); };
  const anda = (passo) => {
    if (!visiveis.length) return;
    let i = ativo;
    for (let k = 0; k < visiveis.length; k += 1) {
      i = (i + passo + visiveis.length) % visiveis.length;
      if (!visiveis[i].desligada) break;
    }
    setAtivo(i);
  };
  // o item ativo fica à vista quando a lista rola
  useEffect(() => {
    if (!aberto || ativo < 0) return;
    const el = refLista.current?.querySelector(`[data-i="${ativo}"]`);
    el?.scrollIntoView?.({ block: 'nearest' });
  }, [ativo, aberto]);

  const tecla = (e) => {
    if (!aberto) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); abre(); }
      return;
    }
    if (e.key === 'ArrowDown') { e.preventDefault(); anda(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); anda(-1); }
    else if (e.key === 'Home') { e.preventDefault(); setAtivo(visiveis.findIndex((o) => !o.desligada)); }
    else if (e.key === 'End') { e.preventDefault(); for (let i = visiveis.length - 1; i >= 0; i -= 1) if (!visiveis[i].desligada) { setAtivo(i); break; } }
    else if (e.key === 'Enter') { e.preventDefault(); escolhe(visiveis[ativo]); }
    else if (e.key === 'Tab') fecha(false);
  };
  const idLista = `${id}-lista`;
  const idAjuda = `${id}-ajuda`;
  const activedescendant = aberto && ativo >= 0 && visiveis[ativo] ? `${id}-o-${ativo}` : undefined;
  const comuns = {
    role: 'combobox', 'aria-expanded': aberto, 'aria-controls': idLista, 'aria-activedescendant': activedescendant,
    'aria-required': obrigatorio || undefined, 'aria-invalid': erro ? true : undefined, 'aria-labelledby': `${id}-rot`,
    'aria-describedby': erro || ajuda ? idAjuda : undefined, onKeyDown: tecla,
  };

  return (
    <div className="f" style={{ width: '100%' }}>
      <Rotulo id={`${id}-rot`} htmlFor={`${id}-bt`} rotulo={rotulo} obrigatorio={obrigatorio} />
      <div ref={refIn} className={`in in-campo${aberto ? ' fc' : ''}${erro ? ' er' : ''}${desligado ? ' ds' : ''}`}>
        {aberto && pesquisavel ? (
          <input id={`${id}-bt`} type="text" className="in-campo-texto" autoFocus autoComplete="off" value={busca}
            placeholder={atual?.rotulo || placeholder} onChange={(e) => { setBusca(e.target.value); setAtivo(0); }} {...comuns} />
        ) : (
          <button ref={refBt} id={`${id}-bt`} type="button" className="in-rot" aria-haspopup="listbox" aria-disabled={desligado ? 'true' : undefined}
            onClick={() => (aberto ? fecha() : abre())} {...comuns} {...(desligado ? { onMouseEnter: dica.onMouseEnter, onMouseLeave: dica.onMouseLeave, onFocus: dica.onFocus, onBlur: dica.onBlur } : {})}>
            {atual ? <span>{atual.rotulo}</span> : <span className="pl">{placeholder}</span>}
          </button>
        )}
        <Icone de={aberto ? ChevronUp : ChevronDown} />
      </div>
      <Ajuda erro={erro} ajuda={ajuda} id={idAjuda} />
      <Ancorado alvo={refIn} aberto={aberto} aoFechar={() => fecha(false)} className="lb t03-lb" role="presentation" largura={largura} focoInicial={false}>
        {visiveis.length ? (
          <>
            <div className="t03-lb-vao" />
            <div ref={refLista} id={idLista} role="listbox" aria-label={rotulo} className={`rola so-y t03-lb-itens${duasLinhas ? ' duas' : ''}`}>
              {visiveis.map((o, i) => {
                const sel = o.valor === valor;
                return (
                  <div key={String(o.valor)} id={`${id}-o-${i}`} data-i={i} role="option" aria-selected={sel} aria-disabled={o.desligada || undefined}
                    className={`li${duasLinhas ? ' two' : ''}${i === ativo ? ' hv' : ''}${sel ? ' sel' : ''}${o.desligada ? ' ds' : ''}`}
                    onMouseDown={(e) => e.preventDefault()} onMouseEnter={() => { if (!o.desligada) setAtivo(i); }} onClick={() => escolhe(o)}>
                    {duasLinhas ? <span className="zlt"><span>{o.rotulo}</span><small>{o.detalhe}</small></span> : <span>{o.rotulo}</span>}
                    {sel ? <Icone de={Check} /> : null}
                  </div>
                );
              })}
            </div>
            <div className="t03-lb-vao" />
            {rodape ? <div className="lf tab-num">{typeof rodape === 'function' ? rodape(visiveis.length, busca) : rodape}</div> : null}
          </>
        ) : (
          <div className="le" role="status">{semResultado ? semResultado(busca) : `Nenhum ${nomeDoAlvo || 'item'} com “${busca}”.`}</div>
        )}
      </Ancorado>
    </div>
  );
}

// a hora (folha 08): digita ou escolhe; a lista de 15 em 15 filtra enquanto digita e rola até a hora escolhida
export function CampoHora({ rotulo, obrigatorio, ajuda, valor, aoMudar }) {
  const id = useId();
  const [erro, setErro] = useState(null);
  return (
    <div className="f" style={{ width: '100%' }}>
      <Rotulo htmlFor={id} rotulo={rotulo} obrigatorio={obrigatorio} />
      <EntradaDeHora id={id} valor={valor} obrigatorio={obrigatorio} invalido={!!erro} aoInvalido={setErro} tabular={false}
        aoConfirmar={(n) => { if (n && n !== valor) aoMudar(n); }} />
      <Ajuda erro={erro} ajuda={ajuda} />
    </div>
  );
}

// a data: o campo abre o calendário de dia único, que aceita futuro (folha 07)
export function CampoDia({ rotulo, obrigatorio, ajuda, valor, aoMudar }) {
  const id = useId();
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  return (
    <div className="f" style={{ width: '100%' }}>
      <Rotulo htmlFor={id} rotulo={rotulo} obrigatorio={obrigatorio} />
      <button ref={ref} id={id} type="button" className={`in in-bt${aberto ? ' fc' : ''}`} aria-haspopup="dialog" aria-expanded={aberto}
        aria-required={obrigatorio || undefined} onClick={() => setAberto((v) => !v)}>
        <span>{valor ? fData(valor) : <span className="pl">dd/mm/aaaa</span>}</span>
        <Icone de={Calendar} />
      </button>
      <Ajuda ajuda={ajuda} />
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="pop" rotulo={rotulo}>
        <CalendarioDia valor={valor} aoMudar={(v) => { if (v) aoMudar(v); }} aoFechar={() => setAberto(false)} aceitaFuturo />
      </Ancorado>
    </div>
  );
}

// o campo só de leitura (T03-04): mostra o valor, não edita
export function Leitura({ rotulo, children, ajuda }) {
  return (
    <div className="f" style={{ width: '100%' }}>
      <span className="fh">{nomeInteiro(rotulo)}</span>
      <div className="in ro"><span>{children}</span></div>
      {ajuda ? <span className="hl">{ajuda}</span> : null}
    </div>
  );
}

// duas colunas, como os quadros (no celular a tela cheia põe uma embaixo da outra, folha 17)
export function Duas({ children }) {
  return <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--space-4)', alignItems: 'start' }}>{children}</div>;
}
