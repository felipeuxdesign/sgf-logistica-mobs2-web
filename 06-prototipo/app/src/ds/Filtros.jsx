// A barra de filtros (folhas 07 e 16; 09-interacao/filtros.md): uma peça só. A tela declara a lista de recortes,
// e a barra mede a largura e decide o que cabe: os recortes vão pro Mais filtros do último pro primeiro (o que abre com
// valor por último); o estado à direita encurta; as ações secundárias vão pro ⋯; a UC encurta até 144; a busca vai de
// 260 a 200; e, se nem assim couber, duas linhas. Antes de tudo isso, o primeiro degrau: a UC e a UO, que aparecem com o
// nome inteiro quando cabe (Unidade de controle, Unidade organizacional), viram a sigla (P14). A conta é da largura,
// não do valor: escolher valor nunca tira chip da barra.
// Todo chip preenchido tem o X (C-155); sem UC, data ou período, a tela pede o que falta (C-156). No celular, a busca em
// cima, a UC curta e o Filtros, que abre a folha com Aplicar (folha 07, Mais filtros e celular).
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { Search, X, ChevronDown, ListFilter, Calendar, Ellipsis, RefreshCw } from 'lucide-react';
import Icone from './Icone.jsx';
import Ancorado from './Ancorado.jsx';
import { Opcoes } from './Lista.jsx';
import { CalendarioDia, CalendarioPeriodo, LARGURA_DO_PERIODO } from './Calendario.jsx';
import { FolhaDeBaixo } from './Camadas.jsx';
import { useGlobal } from '../estado/global.jsx';
import { useDica } from './Dica.jsx';
import { data as fData, periodo as fPeriodo } from '../dados/formatos.js';

// os nomes inteiros da UC e da UO (03-design-system/leis.md, P14): na barra, o chip mostra o nome inteiro quando cabe e
// vira a sigla no primeiro degrau de quando falta lugar; no painel do Ao vivo e no celular, a sigla. Com a sigla, o nome
// inteiro fica na dica e no leitor de tela; e sempre no título e na busca da lista, no rótulo do campo e nas frases
export const NOME_INTEIRO = { uc: 'Unidade de controle', uo: 'Unidade organizacional' };
// o nome inteiro sai do próprio rótulo, trocando só a sigla: UO de saída vira Unidade organizacional de saída
const inteiroDe = (f) => (NOME_INTEIRO[f.tipo] ? (f.rotulo || '').replace(/\bUC\b/, NOME_INTEIRO.uc).replace(/\bUO\b/, NOME_INTEIRO.uo) : null);
export const nomeDoFiltro = (f) => inteiroDe(f) || f.rotulo;

// os exemplos de UC e UO (src/dados/opcoes.js; direção do Felipe, 30/11): escolher um troca só o nome no chip e o tique
// da lista; o filtro de verdade não muda e o dado segue o recorte de antes. Some ao limpar o chip, ao escolher uma
// opção de verdade e ao trocar de tela (App.jsx)
const exemplos = { atual: {}, ouvintes: new Set() };
const avisaExemplos = () => exemplos.ouvintes.forEach((ouvinte) => ouvinte());
const poeExemplo = (id, valor) => { exemplos.atual = { ...exemplos.atual, [id]: valor }; avisaExemplos(); };
const tiraExemplo = (id) => { if (!(id in exemplos.atual)) return; const resto = { ...exemplos.atual }; delete resto[id]; exemplos.atual = resto; avisaExemplos(); };
export const limpaExemplos = () => { if (!Object.keys(exemplos.atual).length) return; exemplos.atual = {}; avisaExemplos(); };
const assina = (ouvinte) => { exemplos.ouvintes.add(ouvinte); return () => exemplos.ouvintes.delete(ouvinte); };
const useExemplos = () => useSyncExternalStore(assina, () => exemplos.atual);
const temExemplo = (f) => (f.tipo === 'uc' || f.tipo === 'uo');
const comExemplo = (f) => (f && temExemplo(f) && exemplos.atual[f.id] != null && (f.valor != null || f.tipo === 'uo') ? { ...f, valor: exemplos.atual[f.id] } : f);

// o que o chip mostra preenchido (filtros.md): Rótulo: valor; na múltipla com mais de um, n selecionados
export function textoDoValor(fReal) {
  const f = comExemplo(fReal);
  const v = f.valor;
  if (f.tipo === 'data') return v ? fData(v) : null;
  if (f.tipo === 'periodo') return v ? fPeriodo(v.ini, v.fim) : null;
  if (f.tipo === 'unica' || f.tipo === 'uc' || f.tipo === 'uo') {
    if (v == null) return null;
    const o = f.opcoes?.find((x) => x.valor === v);
    return f.tipo === 'uc' && f.curta ? (o?.curto || o?.rotulo) : (o?.chip || o?.rotulo || String(v));
  }
  const arr = v || [];
  if (!arr.length) return null;
  if (arr.length === 1) { const o = f.opcoes?.find((x) => x.valor === arr[0]); return o?.chip || o?.rotulo || String(arr[0]); }
  return `${arr.length} selecionados`;
}
export const temValor = (f) => textoDoValor(f) != null;
const vazioDe = (f) => (f.tipo === 'multipla' || f.tipo === 'limite' ? [] : null);
// o recorte saiu do jeito que a tela abre (f.padrao; sem padrao, a tela abre com ele vazio)
export const saiuDoPadrao = (f) => JSON.stringify(f.valor ?? vazioDe(f)) !== JSON.stringify(f.padrao ?? vazioDe(f));

export function Chip({ f, aoMudar, aberto, setAberto, refChip, curta, sigla = true }) {
  useExemplos();
  const txt = textoDoValor({ ...f, curta });
  const cheio = txt != null;
  const bloqueado = f.bloqueado;
  const longo = inteiroDe(f);
  const nomeUc = f.tipo === 'uc' ? f.opcoes?.find((o) => o.valor === comExemplo(f).valor)?.rotulo : null;
  // a dica diz o nome inteiro: com a sigla, sempre; com o nome à vista, só a UC preenchida, que pode estar curta
  const dicaDoNome = !longo ? '' : cheio ? (sigla || f.tipo === 'uc' ? `${longo}: ${nomeUc || txt}` : '') : (sigla ? longo : '');
  const dica = useDica(bloqueado || dicaDoNome);
  const icone = f.tipo === 'data' || f.tipo === 'periodo' ? Calendar : null;
  const rotulo = longo && !sigla ? longo : f.rotulo;
  const nome = longo || f.rotulo; // o leitor de tela ouve sempre o nome inteiro
  // o chip é um grupo: o rótulo abre o popover, e o X (quando tem valor) esvazia só ele (C-155)
  return (
    <div ref={refChip} role="group" aria-label={nome} data-tipo={f.tipo}
      className={`chip${cheio ? ' on' : ''}${aberto ? ' op' : ''}${bloqueado ? ' off' : ''}${f.tipo === 'uc' ? ' chip-uc' : ''}${longo && !sigla ? ' inteiro' : ''}`}>
      <button type="button" className="chip-rot"
        aria-haspopup={f.tipo === 'data' || f.tipo === 'periodo' ? 'dialog' : 'listbox'} aria-expanded={aberto}
        aria-disabled={bloqueado ? 'true' : undefined} aria-label={longo && sigla ? (cheio ? `${longo}: ${txt}` : longo) : undefined}
        onClick={() => { if (!bloqueado) setAberto(!aberto); }} {...dica}>
        {icone ? <Icone de={icone} t={14} /> : null}
        {cheio ? <>{`${rotulo}:`}<b>{txt}</b></> : rotulo}
        {cheio ? null : <Icone de={ChevronDown} t={14} />}
      </button>
      {cheio ? (
        <button type="button" className="chip-x" aria-label={`Limpar ${nome}`} onClick={() => { tiraExemplo(f.id); aoMudar(f.id, vazioDe(f)); }}>
          <Icone de={X} t={14} />
        </button>
      ) : null}
    </div>
  );
}

// o conteúdo do popover de cada tipo
const LISTAS_DE_CADASTRO = /^(UC|UO|Rota|Rotas|Ativo|Ativos|Funcionário|Funcionários|Usuário|Usuários|Área|Áreas|Veículo|Veículos|Regional|Local|Modelo)/;
export function ConteudoDoFiltro({ f, aoMudar, aoFechar }) {
  if (f.tipo === 'data') return <CalendarioDia valor={f.valor} aoMudar={(v) => aoMudar(f.id, v)} aoFechar={aoFechar} aceitaFuturo={f.aceitaFuturo !== false} />;
  if (f.tipo === 'periodo') return <CalendarioPeriodo valor={f.valor} aoMudar={(v) => aoMudar(f.id, v)} aoFechar={aoFechar} limiteDias={f.limiteDias} />;
  const tipo = f.tipo === 'uc' || f.tipo === 'uo' ? 'unica' : f.tipo;
  // a busca sempre ligada na UC, na UO e nas listas de cadastro, mesmo curtas (direção do Felipe, 29/11)
  const comBusca = f.busca ?? (f.tipo === 'uc' || f.tipo === 'uo' || LISTAS_DE_CADASTRO.test(f.rotulo || ''));
  const placeholder = f.buscaPlaceholder || (f.tipo === 'uc' ? 'Buscar unidade de controle' : f.tipo === 'uo' ? 'Buscar unidade organizacional' : undefined);
  useExemplos();
  // a UC e a UO de exemplo: só o nome muda e o dado segue o recorte de antes (a UO, até com todas); sem UC, a primeira de
  // verdade entra, porque sem UC a tela pede a UC
  const muda = (v) => {
    const o = temExemplo(f) ? (f.opcoes || []).find((x) => x.valor === v) : null;
    if (o?.exemplo) {
      if (f.tipo === 'uc' && f.valor == null) { const real = (f.opcoes || []).find((x) => !x.exemplo); if (real) aoMudar(f.id, real.valor); }
      poeExemplo(f.id, v);
      return;
    }
    if (temExemplo(f)) tiraExemplo(f.id);
    aoMudar(f.id, v);
  };
  // o vazio da busca só pede pra conferir o que a lista tem (02/12): o código e a placa nos ativos, a matrícula nas pessoas
  const r = f.rotulo || '';
  const semResultado = /^(Ativo|Ativos|Veículo|Veículos)/.test(r) ? 'Confira o código, a placa ou o modelo.' : /^(Funcionário|Funcionários|Motorista|Motoristas)/.test(r) ? 'Confira a matrícula ou o nome.' : null;
  return (
    <Opcoes titulo={nomeDoFiltro(f)} tipo={tipo} opcoes={f.opcoes || []} valor={comExemplo(f).valor} limite={f.limite} buscaPlaceholder={placeholder}
      comBusca={comBusca} selecionarTodos={f.selecionarTodos} aoMudar={muda} aoFechar={aoFechar} semResultado={semResultado} />
  );
}

// a lista do chip tem a largura do que ela mostra (C-230); o calendário da data e o do período ficam nos tamanhos deles
export const ajustaDe = (f) => f.tipo !== 'data' && f.tipo !== 'periodo';
function ChipComPop({ f, aoMudar, curta, aberto, setAberto, sigla = true }) {
  const ref = useRef(null);
  const largura = f.tipo === 'periodo' ? LARGURA_DO_PERIODO : undefined;
  return (
    <>
      <Chip f={f} aoMudar={aoMudar} aberto={aberto} setAberto={setAberto} refChip={ref} curta={curta} sigla={sigla} />
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="pop" largura={largura} ajusta={ajustaDe(f)} rotulo={nomeDoFiltro(f)}>
        <ConteudoDoFiltro f={f} aoMudar={aoMudar} aoFechar={() => setAberto(false)} />
      </Ancorado>
    </>
  );
}

// o Mais filtros: os recortes que não couberam, cada um num campo de 32, na ordem da barra; aplica na hora;
// o número conta os de dentro com valor; Limpar tudo volta os de dentro pro jeito que a tela abre e fecha
function MaisFiltros({ filtros, aoMudar, aoLimparTudo }) {
  useExemplos();
  const [aberto, setAberto] = useState(false);
  const [campo, setCampo] = useState(null);
  const ref = useRef(null);
  const refsCampo = useRef({});
  const n = filtros.filter(temValor).length;
  return (
    <>
      <button ref={ref} type="button" className={`chip more lead${n ? ' on' : ''}${aberto ? ' op' : ''}`} aria-haspopup="dialog" aria-expanded={aberto}
        aria-label={n ? `Mais filtros, ${n} com valor` : 'Mais filtros'} onClick={() => setAberto((v) => !v)}>
        <Icone de={ListFilter} t={14} />Mais filtros{n ? <span className="badge">{n}</span> : null}
      </button>
      <Ancorado alvo={ref} aberto={aberto} aoFechar={(como) => { if (campo && como === 'fora') return; setAberto(false); setCampo(null); }} className="pop mf" rotulo="Mais filtros">
        <div className="ph">Mais filtros</div>
        <div className="mfb">
          {filtros.map((f) => {
            const txt = textoDoValor(f);
            return (
              <div className="f" key={f.id}>
                <span className="fh">{nomeDoFiltro(f)}</span>
                <div ref={(el) => { refsCampo.current[f.id] = { current: el }; }} className={`in in-campo${txt ? ' on' : ''}${campo === f.id ? ' fc' : ''}`}>
                  <button type="button" className="in-rot" aria-haspopup="listbox" aria-expanded={campo === f.id} onClick={() => setCampo((c) => (c === f.id ? null : f.id))}>
                    {txt ? <span>{txt}</span> : <span className="pl">{f.todos || 'Todos'}</span>}
                  </button>
                  {/* com valor, só o X, como o chip com valor da barra (C-155); vazio, a seta (direção do Felipe, 01/12) */}
                  {txt
                    ? <button type="button" aria-label={`Limpar ${f.rotulo}`} className="fx" onClick={() => { tiraExemplo(f.id); aoMudar(f.id, vazioDe(f)); }}><Icone de={X} t={14} /></button>
                    : <Icone de={ChevronDown} />}
                </div>
                <Ancorado alvo={refsCampo.current[f.id]} aberto={campo === f.id} aoFechar={() => setCampo(null)} className="pop" largura={f.tipo === 'periodo' ? LARGURA_DO_PERIODO : 340} ajusta={ajustaDe(f)} rotulo={nomeDoFiltro(f)}>
                  <ConteudoDoFiltro f={f} aoMudar={aoMudar} aoFechar={() => setCampo(null)} />
                </Ancorado>
              </div>
            );
          })}
        </div>
        <div className="pf" style={{ minHeight: 45 }}>
          <span>{n ? `${n} com valor` : ''}</span>
          {n ? <button type="button" className="btn gh" style={{ height: 28, padding: '0 var(--space-2)' }} onClick={() => { aoLimparTudo(filtros.map((f) => f.id)); setAberto(false); }}>Limpar tudo</button> : null}
        </div>
      </Ancorado>
    </>
  );
}

// as ações secundárias que não couberam, no ⋯ (folha 07, Menus): na ordem da barra; a primária nunca entra
function MaisAcoes({ acoes, celular = false }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  return (
    <>
      {celular ? (
        <button ref={ref} type="button" className="bt s io mio" aria-label="Mais ações" aria-haspopup="menu" aria-expanded={aberto} onClick={() => setAberto((v) => !v)}><Icone de={Ellipsis} tamanho={20} /></button>
      ) : (
        <button ref={ref} type="button" className="btn" aria-label="Mais ações" aria-haspopup="menu" aria-expanded={aberto} style={{ width: 32, padding: 0, justifyContent: 'center' }} onClick={() => setAberto((v) => !v)}><Icone de={Ellipsis} /></button>
      )}
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="mn" role="menu" alinha="fim" rotulo="Mais ações">
        {acoes.map((a) => <ItemDoMenu key={a.id} a={a} aoFechar={() => setAberto(false)} />)}
      </Ancorado>
    </>
  );
}

// o item do ⋯: o bloqueado fica apagado e diz o que falta (P7), sem fazer nada
function ItemDoMenu({ a, aoFechar }) {
  const dica = useDica(a.bloqueado || '');
  return (
    <button type="button" role="menuitem" className="mi" aria-disabled={a.bloqueado ? 'true' : undefined}
      onClick={() => { if (a.bloqueado) return; aoFechar(); a.aoClicar?.(); }} {...(a.bloqueado ? dica : {})}>
      {a.icone ? <Icone de={a.icone} /> : null}{a.rotulo}
    </button>
  );
}

// o botão da barra: primário, secundário, ou apagado com a dica do que falta (P7, C-156)
export function BotaoBarra({ a }) {
  const dica = useDica(a.bloqueado || a.dica || '');
  const cls = `btn${a.primario ? ' pri' : ''}${a.icone ? ' lead' : ''}${a.icone === undefined ? '' : ''}${a.estreito ? ' nar' : ''}${a.bloqueado ? ' ds' : ''}`;
  return (
    <button type="button" className={cls} aria-disabled={a.bloqueado ? 'true' : undefined} onClick={() => { if (!a.bloqueado) a.aoClicar?.(); }} {...(a.bloqueado || a.dica ? dica : {})}>
      {a.icone ? <Icone de={a.icone} /> : null}{a.rotulo}
    </button>
  );
}

// a toolbar inteira
export default function Toolbar({ rotulo, busca, filtros = [], aoMudar, aoLimparTudo, acoes = [], direita, larguraFixa, classe = 'ytb tb' }) {
  const { faixa } = useGlobal();
  const raiz = useRef(null);
  const medidor = useRef(null);
  const [plano, setPlano] = useState({ siglas: false, dentro: [], acoesNoMenu: false, curto: false, ucCurta: false, duasLinhas: false, buscaW: 260 });
  const [aberto, setAberto] = useState(null);
  const [folhaAberta, setFolhaAberta] = useState(false);

  // a divisão sai da tela como ela abre (os chips sem valor), com a UO escolhida: muda com a largura e a UO
  const chave = filtros.map((f) => `${f.id}:${f.tipo === 'uo' ? f.valor : ''}`).join('|') + `|${acoes.length}|${faixa}`;
  const calcula = useCallback(() => {
    const el = raiz.current; const m = medidor.current;
    if (!el || !m) return;
    const W = el.clientWidth - 40; // o respiro de 20 de cada lado da barra
    const w = (sel) => { const x = m.querySelector(sel); return x ? x.getBoundingClientRect().width : 0; };
    const gap = 8;
    const recortes = filtros.filter((f) => !['uc', 'uo', 'data', 'periodo'].includes(f.tipo));
    const fixos = filtros.filter((f) => ['uc', 'uo', 'data', 'periodo'].includes(f.tipo));
    const acoesP = acoes.filter((a) => a.primario);
    const acoesS = acoes.filter((a) => !a.primario);
    const larg = {
      busca: busca ? 260 : 0,
      fixos: fixos.reduce((s, f) => s + w(`[data-m="${f.id}"]`) + gap, 0),
      recortes: Object.fromEntries(recortes.map((f) => [f.id, w(`[data-m="${f.id}"]`) + gap])),
      lugar: 68.75 + gap,
      mais: w('[data-m="__mais"]') + gap,
      maisN: w('[data-m="__maisN"]') + gap,
      dirLonga: direita ? w('[data-m="__dir"]') + gap : 0,
      dirCurta: direita ? w('[data-m="__dirC"]') + gap : 0,
      acoesP: acoesP.reduce((s, a) => s + w(`[data-m="a-${a.id}"]`) + gap, 0),
      acoesS: acoesS.reduce((s, a) => s + w(`[data-m="a-${a.id}"]`) + gap, 0),
      menu: 32 + gap,
      uc: w('[data-m="uc"]'),
      ucS: w('[data-m="uc__s"]'),
      // o que a UC e a UO devolvem quando viram a sigla
      siglas: fixos.filter((f) => NOME_INTEIRO[f.tipo]).reduce((s, f) => { const k = f.tipo === 'uc' ? 'uc' : f.id; return s + Math.max(0, w(`[data-m="${k}"]`) - w(`[data-m="${k}__s"]`)); }, 0),
    };
    // do último pro primeiro da barra, e o que abre com valor por último (folha 16)
    const ordem = [...recortes].reverse().sort((a, b) => (a.abreComValor ? 1 : 0) - (b.abreComValor ? 1 : 0));
    // tenta cada passo, do mais leve ao mais pesado (folha 16, A toolbar quando não cabe)
    const soma = (o) => (busca ? o.buscaW + gap : 0) + larg.fixos + recortes.filter((f) => !o.dentro.includes(f.id)).reduce((s, f) => s + larg.recortes[f.id], 0)
      + larg.lugar + (o.dentro.length ? (o.dentro.some((id) => recortes.find((f) => f.id === id)?.abreComValor) ? larg.maisN : larg.mais) : 0)
      + (o.curto ? larg.dirCurta : larg.dirLonga) + larg.acoesP + (o.acoesNoMenu ? larg.menu : larg.acoesS)
      - (o.siglas ? larg.siglas : 0) - (o.ucCurta ? Math.max(0, (o.siglas ? larg.ucS : larg.uc) - 144) : 0);
    let o = { siglas: false, dentro: [], acoesNoMenu: false, curto: false, ucCurta: false, duasLinhas: false, buscaW: 260 };
    const cabe = () => soma(o) <= W;
    // os passos, do mais leve ao mais pesado (folha 16 e os quadros da T09): a UC e a UO viram a sigla, que não tira
    // função nenhuma (P14); os recortes pro Mais filtros; o estado à direita encurta; as ações secundárias pro ⋯; a UC
    // encurta; a busca vai a 200; e, nem assim, duas linhas
    if (!cabe() && larg.siglas) o = { ...o, siglas: true };
    for (const f of ordem) { if (cabe()) break; o = { ...o, dentro: [f.id, ...o.dentro] }; }
    if (!cabe() && direita) o = { ...o, curto: true };
    if (!cabe() && acoesS.length) o = { ...o, acoesNoMenu: true };
    if (!cabe()) o = { ...o, ucCurta: true };
    if (!cabe() && busca) o = { ...o, buscaW: 200 };
    if (!cabe()) o = { ...o, duasLinhas: true };
    o.dentro = recortes.filter((f) => o.dentro.includes(f.id)).map((f) => f.id); // na ordem da barra
    setPlano(o);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chave]);

  useLayoutEffect(() => {
    if (faixa === 'mob') return undefined;
    calcula();
    const ro = new ResizeObserver(() => calcula());
    if (raiz.current) ro.observe(raiz.current);
    return () => ro.disconnect();
  }, [calcula, faixa]);
  // a largura mudou com um popover aberto: ele fecha (10-responsividade/regras.md)
  useEffect(() => { const f = () => setAberto(null); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f); }, []);

  const recortesFora = filtros.filter((f) => !plano.dentro.includes(f.id));
  const recortesDentro = filtros.filter((f) => plano.dentro.includes(f.id));
  const acoesP = acoes.filter((a) => a.primario);
  const acoesS = acoes.filter((a) => !a.primario);

  if (faixa === 'mob') {
    const uc = filtros.find((f) => f.tipo === 'uc');
    const outros = filtros.filter((f) => f.tipo !== 'uc');
    const n = outros.filter(saiuDoPadrao).length;
    return (
      <div className="mtb" role="toolbar" aria-label={rotulo}>
        {busca ? (
          <label className="msr"><Icone de={Search} /><input type="text" placeholder={busca.placeholder} aria-label={busca.placeholder} value={busca.valor || ''} onChange={(e) => busca.aoMudar(e.target.value)} /></label>
        ) : null}
        <div className="row">
          {uc ? <ChipComPop f={uc} aoMudar={aoMudar} curta aberto={aberto === uc.id} setAberto={(v) => setAberto(v ? uc.id : null)} /> : null}
          {outros.length ? (
            <button type="button" className={`chip mfl lead${n ? ' on' : ''}`} onClick={() => setFolhaAberta(true)} aria-label={n ? `Filtros, ${n} mudados` : 'Filtros'}>
              <Icone de={ListFilter} t={14} tamanho={16} />Filtros{n ? <span className="badge">{n}</span> : null}
            </button>
          ) : null}
          <span className="sp" />
          {direita?.curto ?? null}
          {acoesS.length ? <MaisAcoes acoes={acoesS} celular /> : null}
          {acoesP.map((a) => <BotaoBarra key={a.id} a={a} />)}
        </div>
        <FolhaFiltros aberta={folhaAberta} aoFechar={() => setFolhaAberta(false)} filtros={outros} aoMudar={aoMudar} />
      </div>
    );
  }

  return (
    <div ref={raiz} role="toolbar" aria-label={rotulo} className={`${classe}${plano.duasLinhas ? ' duas' : ''}`} style={larguraFixa ? { width: larguraFixa } : undefined}>
      {busca ? (
        <label className="search" style={{ flex: `0 1 ${plano.buscaW}px` }}><Icone de={Search} /><input type="text" placeholder={busca.placeholder} aria-label={busca.placeholder} value={busca.valor || ''} onChange={(e) => busca.aoMudar(e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape') busca.aoMudar(''); }} /></label>
      ) : null}
      {recortesFora.map((f) => (
        <ChipComPop key={f.id} f={f} aoMudar={aoMudar} curta={false} sigla={plano.siglas} aberto={aberto === f.id} setAberto={(v) => setAberto(v ? f.id : null)} />
      ))}
      {recortesDentro.length ? <MaisFiltros filtros={recortesDentro} aoMudar={aoMudar} aoLimparTudo={aoLimparTudo} /> : null}
      <span className="ylugar" aria-hidden="true" />
      <span className="sp" />
      {direita ? (plano.curto ? direita.curto : direita.longo) : null}
      {plano.acoesNoMenu && acoesS.length ? <MaisAcoes acoes={acoesS} /> : acoesS.map((a) => <BotaoBarra key={a.id} a={a} />)}
      {acoesP.map((a) => <BotaoBarra key={a.id} a={a} />)}
      {/* o medidor: as peças na forma como a tela abre, fora da vista, pra conta da largura */}
      <div ref={medidor} className="ytb-medidor" aria-hidden="true">
        {filtros.map((f) => <span key={f.id} data-m={f.tipo === 'uc' ? 'uc' : f.id}><Chip f={{ ...f, valor: f.tipo === 'uc' || f.tipo === 'uo' || f.tipo === 'data' || f.tipo === 'periodo' || f.abreComValor ? f.valor : vazioDe(f), bloqueado: null }} aoMudar={() => {}} aberto={false} setAberto={() => {}} sigla={false} /></span>)}
        {filtros.filter((f) => NOME_INTEIRO[f.tipo]).map((f) => <span key={`${f.id}s`} data-m={`${f.tipo === 'uc' ? 'uc' : f.id}__s`}><Chip f={{ ...f, bloqueado: null }} aoMudar={() => {}} aberto={false} setAberto={() => {}} /></span>)}
        <span data-m="__mais"><button type="button" className="chip more lead"><Icone de={ListFilter} t={14} />Mais filtros</button></span>
        <span data-m="__maisN"><button type="button" className="chip more lead on"><Icone de={ListFilter} t={14} />Mais filtros<span className="badge">1</span></button></span>
        {direita ? <span data-m="__dir">{direita.longo}</span> : null}
        {direita ? <span data-m="__dirC">{direita.curto}</span> : null}
        {acoes.map((a) => <span key={a.id} data-m={`a-${a.id}`}><BotaoBarra a={a} /></span>)}
      </div>
    </div>
  );
}

// o indicador "Atualiza a cada 30 s", que encurta pra ⟳ 30 s (não é controle; o número troca no lugar, M7)
export function Atualiza({ segundos = 30 }) {
  return {
    longo: <span className="ytx"><Icone de={RefreshCw} t={14} />Atualiza a cada {segundos}&nbsp;s</span>,
    curto: <span className="ytx" title={`Atualiza a cada ${segundos} s`}><Icone de={RefreshCw} t={14} />{segundos}&nbsp;s</span>,
  };
}

// a folha de Filtros do celular: os recortes numa folha de baixo, com Aplicar (o rascunho só filtra no Aplicar)
function FolhaFiltros({ aberta, aoFechar, filtros, aoMudar }) {
  useExemplos();
  const [rascunho, setRascunho] = useState(() => Object.fromEntries(filtros.map((f) => [f.id, f.valor])));
  const [campo, setCampo] = useState(null);
  useEffect(() => { if (aberta) setRascunho(Object.fromEntries(filtros.map((f) => [f.id, f.valor]))); }, [aberta]); // eslint-disable-line
  const muda = (id, v) => setRascunho((r) => ({ ...r, [id]: v }));
  const fAtual = campo ? { ...filtros.find((f) => f.id === campo), valor: rascunho[campo] } : null;
  return (
    <FolhaDeBaixo aberta={aberta} aoFechar={aoFechar} titulo={fAtual ? fAtual.rotulo : 'Filtros'} voltar={fAtual ? () => setCampo(null) : null}
      rodape={(
        <>
          <button type="button" className="bt g" onClick={() => { if (fAtual) muda(fAtual.id, vazioDe(fAtual)); else filtros.forEach((f) => muda(f.id, f.padrao ?? vazioDe(f))); }}>{fAtual ? 'Limpar' : 'Limpar tudo'}</button>
          <button type="button" className="bt p" onClick={() => { filtros.forEach((f) => { if (JSON.stringify(rascunho[f.id]) !== JSON.stringify(f.valor)) aoMudar(f.id, rascunho[f.id]); }); aoFechar(); }}>Aplicar</button>
        </>
      )}>
      {fAtual ? (
        <ConteudoDoFiltro f={fAtual} aoMudar={muda} aoFechar={() => setCampo(null)} />
      ) : (
        <div className="mfb">
          {filtros.map((f) => {
            const txt = textoDoValor({ ...f, valor: rascunho[f.id] });
            return (
              <div className="f" key={f.id}>
                <span className="fh">{nomeDoFiltro(f)}</span>
                <button type="button" className={`in in-bt${f.bloqueado ? ' ds' : txt ? ' on' : ''}`} aria-disabled={f.bloqueado ? 'true' : undefined}
                  onClick={() => { if (!f.bloqueado) setCampo(f.id); }}>
                  {f.tipo === 'data' || f.tipo === 'periodo' ? <Icone de={Calendar} /> : null}
                  {txt ? <span>{txt}</span> : <span className="pl">{f.todos || 'Todos'}</span>}<Icone de={ChevronDown} />
                </button>
                {f.bloqueado ? <span className="hl">{f.bloqueado}</span> : null}
              </div>
            );
          })}
        </div>
      )}
    </FolhaDeBaixo>
  );
}

// o recorte vazio que a tela precisa (C-156): sem UC, sem data, sem período
export function useFiltroQueFalta(filtros) {
  return useMemo(() => {
    const uc = filtros.find((f) => f.tipo === 'uc');
    if (uc && !uc.valor) return 'uc';
    const d = filtros.find((f) => (f.tipo === 'data' || f.tipo === 'periodo') && f.obrigatorio !== false);
    if (d && !d.valor) return d.tipo;
    return null;
  }, [filtros]);
}
