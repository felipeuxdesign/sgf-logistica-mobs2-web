// Os campos do painel do Replay, no desenho dos quadros da T06: o Período (abre o calendário de período da folha 07,
// até 7 dias), a Hora digitada (a peça do ds, 30/11), e os campos que são a
// própria busca e abrem a lista presa neles, 4 abaixo e com a largura deles (Ativo, T06-07; Rota, a etiqueta do T06-02).
import { createElement, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Calendar, ChevronDown, Check, X, CircleX, Search } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import Ancorado from '../../../ds/Ancorado.jsx';
import { CalendarioPeriodo, LARGURA_DO_PERIODO } from '../../../ds/Calendario.jsx';
import { EntradaDeHora } from '../../../ds/Campos.jsx';
import { data as fData, bate } from '../../../dados/formatos.js';
import { PESSOAS } from '../../../dados/mock.js';
import { ativoDoMock, motoristasDoAtivo, textoDaRota } from '../dados.js';
import { AtivoEmBlocos } from '../../T09-violacoes-e-ocorrencias/pecas/blocos.jsx';
import { useDica } from '../../../ds/Dica.jsx';

// a largura do campo, pra lista presa nele sair com a largura dele (medida depois de montar)
function useLargura(ref) {
  const [w, setW] = useState(null);
  useLayoutEffect(() => { if (ref.current && ref.current.offsetWidth !== w) setW(ref.current.offsetWidth); });
  return w;
}

// ---------- Período ----------
export function CampoPeriodo({ rotulo = 'Período', obrigatorio = true, ini, fim, aoMudar, limiteDias = 7, emFolha }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  return (
    <div className="f" style={{ width: '100%' }}>
      <span className="fh">{rotulo}{obrigatorio ? <span className="rq">*</span> : null}</span>
      <button ref={ref} type="button" className={`in in-bt${aberto ? ' fc' : ''}`} aria-haspopup="dialog" aria-expanded={aberto} aria-label={`${rotulo}: ${fData(ini)} a ${fData(fim)}`}
        onClick={() => setAberto((v) => !v)}>
        <span className="tab-num">{`${fData(ini)} a ${fData(fim)}`}</span>
        <Icone de={Calendar} />
      </button>
      {emFolha ? createElement(emFolha, { aberto, fecha: () => setAberto(false), titulo: rotulo, conteudo: (
        <CalendarioPeriodo valor={{ ini, fim }} limiteDias={limiteDias} aoMudar={(v) => { if (v) aoMudar(v); }} aoFechar={() => setAberto(false)} />
      ) }) : (
        <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="pop" largura={LARGURA_DO_PERIODO} rotulo={rotulo} alinha="fim">
          <CalendarioPeriodo valor={{ ini, fim }} limiteDias={limiteDias} aoMudar={(v) => { if (v) aoMudar(v); }} aoFechar={() => setAberto(false)} />
        </Ancorado>
      )}
    </div>
  );
}

// ---------- Hora ----------
// digitada nas duas partes da hora, a peça do ds (EntradaDeHora, folha 08, 30/11): sem a seta e sem a lista de 15 em 15;
// o relógio continua antes, como no quadro
export function CampoHora({ rotulo, valor, aoMudar, erro, focoInicial = false }) {
  const id = useId();
  const [erroLocal, setErroLocal] = useState(null);
  const mostraErro = erroLocal || erro;
  return (
    <div className="f" style={{ width: '100%' }}>
      <label className="fh" htmlFor={id}>{rotulo}<span className="rq">*</span></label>
      <EntradaDeHora id={id} valor={valor} obrigatorio relogioAntes invalido={!!mostraErro} focoInicial={focoInicial} aoInvalido={setErroLocal}
        aoConfirmar={(n) => { if (n && n !== valor) aoMudar(n); }} />
      {mostraErro ? <span className="hl er" role="alert"><Icone de={CircleX} t={14} />{mostraErro}</span> : null}
    </div>
  );
}

// ---------- a lista presa no campo (Ativo e Rota): título com o contador, a lista que rola e o rodapé, presos ----------
// a caixa no fim (P5); no 20, o resto bloqueia e o rodapé explica (folha 07). O ativo vem no padrão
// `código | placa | modelo - ano` (P3; direção do Felipe, 01/12: na busca também), numa linha onde cabe e, onde não
// cabe (o campo de 277 do painel), quebrando só antes do modelo (P4), sem cortar; `duasLinhas` fica pra quem pedir.
// A busca fica no alto da lista, como nas listas do design system (folha 07; direção do Felipe, 01/12: antes, o próprio
// campo virava a busca, e não se via que dava pra buscar); na folha do celular, ela fica em cima da lista, fora dela
export function ListaPresa({ titulo, opcoes, marcados, aoMarcar, aoLimpar, contador, limite, foco, setFoco, hover, setHover, duasLinhas, nomeUm, nomeVarios, idBase, busca = '', campoBusca }) {
  const cheio = contador >= limite;
  const rodape = cheio ? 'limite atingido · tire um pra trocar' : marcados.length ? `${marcados.length} ${marcados.length === 1 ? nomeUm : nomeVarios}` : '';
  const area = useRef(null);
  // a opção do teclado fica à vista na lista que rola
  useEffect(() => {
    const el = area.current?.querySelector(`[data-i="${foco}"]`);
    if (el && area.current) {
      const a = area.current; const top = el.offsetTop; const bot = top + el.offsetHeight;
      if (top < a.scrollTop) a.scrollTop = top; else if (bot > a.scrollTop + a.clientHeight) a.scrollTop = bot - a.clientHeight;
    }
  }, [foco]);
  return (
    <>
      <div className="ph">{titulo}<span style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--foreground)' }}>{`${contador} de ${limite}`}</span></div>
      <div className="pb" style={{ paddingBottom: 0 }}>
        {campoBusca ? (
          <label className="search"><Icone de={Search} />
            <input ref={campoBusca.ref} type="text" value={busca} placeholder={campoBusca.placeholder} aria-label={campoBusca.placeholder}
              role="combobox" aria-expanded="true" aria-controls={`${idBase}-lista`} aria-activedescendant={foco >= 0 ? `${idBase}-op-${foco}` : undefined}
              onChange={(e) => campoBusca.aoMudar(e.target.value)} onKeyDown={campoBusca.aoTecla} autoComplete="off" />
          </label>
        ) : null}
        <div ref={area} className={`rola so-y t06-lista${duasLinhas ? ' duas' : ''}`} id={`${idBase}-lista`} role="listbox" aria-multiselectable="true" aria-label={titulo}
          onMouseLeave={() => setHover?.(null)}>
          {opcoes.length === 0 ? (
            <div className="opt dis" role="presentation" style={{ flex: '0 0 auto' }}><span>{busca ? `Nenhum resultado com “${busca}”. ` : ''}Confira o código, a placa ou o nome.</span></div>
          ) : opcoes.map((o, i) => {
            const sel = marcados.includes(o.valor);
            const dis = !sel && cheio;
            return (
              <div key={o.valor} id={`${idBase}-op-${i}`} data-i={i} role="option" aria-selected={sel} aria-disabled={dis || undefined}
                className={`opt${o.ativo ? ' t06-opt-ativo' : ''}${dis ? ' dis' : ''}${hover === o.valor ? ' hv' : ''}${i === foco ? ' kb' : ''}`}
                style={duasLinhas ? { height: 48, flex: '0 0 auto' } : { flex: '0 0 auto' }}
                onMouseDown={(e) => e.preventDefault()} onClick={() => { if (!dis) aoMarcar(o.valor); setFoco(i); }}
                onMouseEnter={() => setHover?.(o.valor)} title={dis ? 'O limite é de 20. Tire um pra trocar.' : undefined}>
                {duasLinhas ? (
                  <span style={{ display: 'flex', flexDirection: 'column' }}>
                    <span className="tab-num" style={{ lineHeight: '18px' }}>{o.linha1}</span>
                    <small style={{ fontSize: 12, lineHeight: '16px', color: 'var(--muted-foreground)' }}>{o.linha2}</small>
                  </span>
                ) : <span>{o.ativo ? <AtivoEmBlocos cod={o.ativo} /> : o.rotulo}</span>}
                <span className={`cb${sel ? ' on' : ''}${dis ? ' dis' : ''}`}>{sel ? <Icone de={Check} t={14} style={{ strokeWidth: 3 }} /> : null}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="pf">
        <span style={cheio ? { color: 'var(--warning-fg)' } : undefined}>{rodape}</span>
        <button type="button" className="btn gh" style={{ height: 28, padding: '0 var(--space-2)' }} aria-disabled={marcados.length ? undefined : 'true'}
          onMouseDown={(e) => e.preventDefault()} onClick={() => { if (marcados.length) aoLimpar(); }}>Limpar</button>
      </div>
    </>
  );
}

// a busca do ativo: código, placa, modelo, motorista e matrícula (R1)
export function textoDeBuscaDoAtivo(cod) {
  const a = ativoDoMock(cod);
  const mot = motoristasDoAtivo(cod).map((m) => `${m} ${PESSOAS[m]?.nome ?? ''}`).join(' ');
  return `${a?.codigo} ${a?.placa} ${a?.modelo} ${a?.ano} ${mot}`;
}

// ---------- Ativo: o campo abre a lista, com a busca no alto dela (01/12); mostra os marcados separados por vírgula ----------
// digitar com o foco no campo leva a letra pra busca da lista; ao abrir, o foco não vai pra busca (folha 07, 30/11)
function teclaQueBusca(e, { aberto, setAberto, setBusca, setFoco, refBusca, tecla }) {
  if (e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    e.preventDefault();
    if (!aberto) setAberto(true);
    setBusca((b) => b + e.key); setFoco(0);
    requestAnimationFrame(() => requestAnimationFrame(() => refBusca.current?.focus()));
    return;
  }
  tecla(e);
}
export function CampoAtivo({ ordem, marcados, aoMudar, noReplay, limite, aberto, setAberto, hoverInicial, abertoPelaRef, emFolha }) {
  const ref = useRef(null);
  const larguraDoCampo = useLargura(ref);
  const refBusca = useRef(null);
  const [busca, setBusca] = useState('');
  const [foco, setFoco] = useState(-1);
  const [hover, setHover] = useState(hoverInicial || null);
  const ordemAberta = useRef(null);
  // ao abrir, os marcados vêm primeiro; com a lista aberta, nada muda de lugar
  if (aberto && !ordemAberta.current) {
    ordemAberta.current = abertoPelaRef ? ordem : [...ordem.filter((c) => marcados.includes(c)), ...ordem.filter((c) => !marcados.includes(c))];
  }
  if (!aberto && ordemAberta.current) ordemAberta.current = null;
  useEffect(() => { if (!aberto) { setBusca(''); setFoco(-1); setHover(null); } }, [aberto]);
  const opcoes = useMemo(() => (ordemAberta.current || ordem)
    .filter((c) => bate(textoDeBuscaDoAtivo(c), busca))
    .map((c) => { const a = ativoDoMock(c); return { valor: c, ativo: c, rotulo: `${a.codigo} | ${a.placa} | ${a.modelo} - ${a.ano}` }; }), [busca, aberto, ordem]); // eslint-disable-line react-hooks/exhaustive-deps
  const contador = noReplay + marcados.length;
  const marca = (c) => {
    if (marcados.includes(c)) aoMudar(marcados.filter((x) => x !== c));
    else if (contador < limite) aoMudar([...marcados, c]);
  };
  const tecla = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (!aberto) setAberto(true); setFoco((f) => Math.min(f + 1, opcoes.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setFoco((f) => Math.max(f - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); if (!aberto) setAberto(true); else if (opcoes[foco]) marca(opcoes[foco].valor); }
    else if (e.key === 'Escape' && aberto) { e.preventDefault(); e.stopPropagation(); setAberto(false); }
  };
  const texto = marcados.join(', ');
  const BUSCA = 'Buscar ativo, placa ou funcionário';
  const mudaBusca = (v) => { setBusca(v); setFoco(0); };
  const lista = (comBusca) => (
    <ListaPresa titulo="Ativos" opcoes={opcoes} marcados={marcados} aoMarcar={marca} aoLimpar={() => aoMudar([])} contador={contador} limite={limite}
      foco={foco} setFoco={setFoco} hover={hover} setHover={setHover} nomeUm="selecionado" nomeVarios="selecionados" idBase="t06-ativo" busca={busca}
      campoBusca={comBusca ? { ref: refBusca, placeholder: BUSCA, aoMudar: mudaBusca, aoTecla: tecla } : null} />
  );
  return (
    <div className="f" style={{ width: '100%', position: 'relative' }}>
      <span className="fh">Ativo<span className="rq">*</span></span>
      <div ref={ref} className={`in in-campo${aberto ? ' fc' : ''}`} onClick={() => setAberto(!aberto)}>
        <button type="button" className="in-rot" aria-haspopup="listbox" aria-expanded={aberto} aria-label={texto ? `Ativo: ${texto}` : 'Ativo: escolha o ativo'}
          onKeyDown={(e) => teclaQueBusca(e, { aberto, setAberto, setBusca, setFoco, refBusca, tecla })}>
          {texto ? <span>{texto}</span> : <span><span className="pl">Escolha o ativo</span></span>}
        </button>
        <Icone de={ChevronDown} />
      </div>
      {emFolha ? createElement(emFolha, { aberto, fecha: () => setAberto(false), titulo: 'Ativo', conteudo: (
        <>
          <label className="search t06-busca-folha"><Icone de={Search} /><input ref={refBusca} type="text" value={busca} placeholder={BUSCA} aria-label={BUSCA}
            onChange={(e) => mudaBusca(e.target.value)} onKeyDown={tecla} autoComplete="off" /></label>
          <div className="pop t06-pop-lista t06-lista-na-folha">{lista(false)}</div>
        </>
      ) }) : (
        <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="pop t06-pop-lista" largura={larguraDoCampo || undefined} rotulo="Ativos" focoInicial={false} role="presentation">
          {lista(true)}
        </Ancorado>
      )}
    </div>
  );
}

// ---------- Rota: as marcadas entram no campo como etiqueta e saem pelo X (R7) ----------
// A etiqueta leva só o código, com o nome na dica (direção do Felipe, 01/12: com o nome, cada rota ocupava uma linha
// inteira do campo): as rotas ficam lado a lado, todas à vista, e só descem pra outra linha quando a de cima enche
function EtiquetaDaRota({ cod, aoTirar }) {
  const dica = useDica(textoDaRota(cod));
  return (
    <span className="t06-etiqueta" onMouseEnter={dica.onMouseEnter} onMouseLeave={dica.onMouseLeave}>
      <span className="t06-etiqueta-txt">{cod}</span>
      <button type="button" className="t06-etiqueta-x" aria-label={`Tirar ${textoDaRota(cod)}`} onClick={(e) => { e.stopPropagation(); aoTirar(); }}><Icone de={X} t={14} /></button>
    </span>
  );
}

export function CampoRota({ opcoes: todas, marcadas, aoMudar, limite, emFolha }) {
  const ref = useRef(null);
  const larguraDoCampo = useLargura(ref);
  const refBusca = useRef(null);
  const [aberto, setAberto] = useState(false);
  const [busca, setBusca] = useState('');
  const [foco, setFoco] = useState(-1);
  const [hover, setHover] = useState(null);
  const ordemAberta = useRef(null);
  if (aberto && !ordemAberta.current) ordemAberta.current = [...todas.filter((c) => marcadas.includes(c)), ...todas.filter((c) => !marcadas.includes(c))];
  if (!aberto && ordemAberta.current) ordemAberta.current = null;
  useEffect(() => { if (!aberto) { setBusca(''); setFoco(-1); setHover(null); } }, [aberto]);
  const opcoes = (ordemAberta.current || todas).filter((c) => bate(textoDaRota(c), busca)).map((c) => ({ valor: c, rotulo: textoDaRota(c) }));
  const marca = (c) => {
    if (marcadas.includes(c)) aoMudar(marcadas.filter((x) => x !== c));
    else if (marcadas.length < limite) aoMudar([...marcadas, c]);
  };
  const tecla = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (!aberto) setAberto(true); setFoco((f) => Math.min(f + 1, opcoes.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setFoco((f) => Math.max(f - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); if (!aberto) setAberto(true); else if (opcoes[foco]) marca(opcoes[foco].valor); }
    else if (e.key === 'Escape' && aberto) { e.preventDefault(); e.stopPropagation(); setAberto(false); }
  };
  const BUSCA = 'Buscar rota';
  const mudaBusca = (v) => { setBusca(v); setFoco(0); };
  const teclaDoCampo = (e) => teclaQueBusca(e, { aberto, setAberto, setBusca, setFoco, refBusca, tecla });
  const lista = (comBusca) => (
    <ListaPresa titulo="Rotas" opcoes={opcoes} marcados={marcadas} aoMarcar={marca} aoLimpar={() => aoMudar([])} contador={marcadas.length} limite={limite}
      foco={foco} setFoco={setFoco} hover={hover} setHover={setHover} nomeUm="selecionada" nomeVarios="selecionadas" idBase="t06-rota" busca={busca}
      campoBusca={comBusca ? { ref: refBusca, placeholder: BUSCA, aoMudar: mudaBusca, aoTecla: tecla } : null} />
  );
  const etiquetas = marcadas.map((c) => <EtiquetaDaRota key={c} cod={c} aoTirar={() => aoMudar(marcadas.filter((x) => x !== c))} />);
  return (
    <div className="f" style={{ width: '100%' }}>
      <span className="fh">Rota</span>
      <div ref={ref} className={`in in-campo t06-campo-rota${aberto ? ' fc' : ''}${marcadas.length ? ' com-etiqueta' : ''}`} onClick={() => setAberto(!aberto)}>
        <span className="t06-etiquetas">
          {etiquetas}
          {marcadas.length ? (
            <button type="button" className="t06-abre-rota" aria-label="Rota: abrir a lista" aria-haspopup="listbox" aria-expanded={aberto} onKeyDown={teclaDoCampo} />
          ) : (
            <button type="button" className="in-rot t06-rot-rota" aria-haspopup="listbox" aria-expanded={aberto} aria-label="Rota: escolha a rota, opcional" onKeyDown={teclaDoCampo}>
              <span className="pl">Escolha a rota · opcional</span>
            </button>
          )}
        </span>
        <Icone de={ChevronDown} />
      </div>
      {emFolha ? createElement(emFolha, { aberto, fecha: () => setAberto(false), titulo: 'Rota', conteudo: (
        <>
          <label className="search t06-busca-folha"><Icone de={Search} /><input ref={refBusca} type="text" value={busca} placeholder={BUSCA} aria-label={BUSCA}
            onChange={(e) => mudaBusca(e.target.value)} onKeyDown={tecla} autoComplete="off" /></label>
          <div className="pop t06-pop-lista t06-lista-na-folha">{lista(false)}</div>
        </>
      ) }) : (
        <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="pop t06-pop-lista" largura={larguraDoCampo || undefined} rotulo="Rotas" focoInicial={false} role="presentation">
          {lista(true)}
        </Ancorado>
      )}
    </div>
  );
}
