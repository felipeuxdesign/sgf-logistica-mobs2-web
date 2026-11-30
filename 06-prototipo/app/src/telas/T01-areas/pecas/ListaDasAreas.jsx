// A lista das Áreas (folha 10; C-154, C-211, C-214, C-216): a tabela agrupada por UO enquanto a UO está vazia, ordenada
// pela Área, com a caixa na primeira coluna e o ⋯ a 16 da borda. Não pagina: no computador, só as linhas rolam, dentro do
// cartão, com o cabeçalho e a linha do grupo presos e a barra embaixo do cabeçalho; no tablet, a página rola com a lista
// inteira e o cabeçalho preso embaixo da barra (P11).
import { forwardRef, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowDown, Check, Ellipsis, Ban, Target } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import { CaixaLinha } from '../../../ds/Tabela.jsx';
import { rotuloDaLinha, textoForma, textoUso, textoAtivos, STATUS, textoHoje, corDoStatus, rotuloDoGrupo } from '../dados.js';

// as proporções das colunas de texto, as do quadro (T01-00: 419,53 · 237,52 · 204,3 · 204,66; T01-01, sem Ativos e
// lotes: 321,27 · 181,88 · 162,86, a conta do navegador no quadro); a caixa tem 44 e a ação, 56 (C-214)
const PROP4 = [419.53, 237.52, 204.3, 204.66];
const PROP3 = [321.265625, 181.875, 162.859375];
export function largurasDasColunas(interna, comAtivos) {
  const p = comAtivos ? PROP4 : PROP3;
  const soma = p.reduce((s, x) => s + x, 0);
  const resto = Math.max(0, interna - 44 - 56);
  return [44, ...p.map((x) => (resto * x) / soma), 56];
}

export function IconeDoUso({ uso }) {
  return uso === 'operacao' ? <Icone de={Target} t={14} /> : <Icone de={Ban} t={14} />;
}
export function EtiquetaDoUso({ uso }) {
  return <span className={`tgx ${uso === 'operacao' ? 'op' : 'dst'}`}><IconeDoUso uso={uso} />{textoUso(uso)}</span>;
}
export function Situacao({ a }) {
  const cor = corDoStatus(a.status);
  return (
    <span className="sts"><i style={cor ? { background: cor } : { background: 'transparent', boxShadow: 'inset 0 0 0 1.5px var(--neutral-dot)' }} />{STATUS[a.status] || a.status}</span>
  );
}

function CaixaCab({ estado, aoClicar, desligada }) {
  if (desligada) return <span className="ck" aria-hidden="true" />;
  return (
    <button type="button" role="checkbox" aria-checked={estado === 'parcial' ? 'mixed' : estado === 'tudo'} aria-label="Marcar todas as áreas da lista"
      className={`ck${estado === 'tudo' ? ' on' : estado === 'parcial' ? ' pt' : ''}`} onClick={aoClicar}>
      {estado === 'tudo' ? <Icone de={Check} t={14} /> : null}
    </button>
  );
}

function Cabecalho({ comAtivos, ordem, aoOrdenar, estadoCaixa, aoMarcarTodas, semCaixa, ca56 }) {
  const desc = ordem === 'desc';
  return (
    <thead>
      <tr>
        <th className="cc">{semCaixa ? null : <CaixaCab estado={estadoCaixa} aoClicar={aoMarcarTodas} />}</th>
        <th className="so" aria-sort={desc ? 'descending' : 'ascending'}>
          <button type="button" className="hc cab-ordena" onClick={aoOrdenar} aria-label={`Ordenar por Área, ${desc ? 'decrescente' : 'crescente'}`}>
            Área<Icone de={desc ? ArrowDown : ArrowUp} t={14} />
          </button>
        </th>
        <th>Uso</th>
        {comAtivos ? <th>Ativos e lotes</th> : null}
        <th>Status</th>
        <th className={`ca${ca56 ? ' ca56' : ''}`} aria-label="Ações" />
      </tr>
    </thead>
  );
}

function Linha({ a, comAtivos, marcada, selecionada, aoAbrir, aoMarcar, menu, refLinha, ca56 }) {
  return (
    <tr ref={refLinha} className={[selecionada ? 'sel' : '', marcada && !selecionada ? 'sel' : '', 'clicavel'].filter(Boolean).join(' ')}
      tabIndex={0} aria-selected={selecionada || undefined} data-area={a.codigo}
      onClick={() => aoAbrir(a)} onKeyDown={(e) => { if (e.key === 'Enter' && e.target === e.currentTarget) { e.preventDefault(); aoAbrir(a); } }}>
      <td className="cc"><CaixaLinha marcada={marcada} aoClicar={() => aoMarcar(a.codigo)} rotulo={`Marcar ${a.codigo}`} /></td>
      <td className="two"><b>{rotuloDaLinha(a)}</b><small>{textoForma(a)}</small></td>
      <td><EtiquetaDoUso uso={a.uso} /></td>
      {comAtivos ? <td>{textoAtivos(a)}</td> : null}
      <td className="two"><Situacao a={a} /><small>{textoHoje(a)}</small></td>
      <td className={`ca${ca56 ? ' ca56' : ''}`} onClick={(e) => e.stopPropagation()}>{menu(a)}</td>
    </tr>
  );
}

export function BotaoMais({ aoClicar, refBotao, aberto, sm = true, rotulo = 'Mais ações' }) {
  return (
    <button ref={refBotao} type="button" className={`bt g io${sm ? ' sm' : ''}`} aria-label={rotulo} aria-haspopup="menu" aria-expanded={aberto}
      onClick={(e) => { e.stopPropagation(); aoClicar(); }}>
      <Icone de={Ellipsis} />
    </button>
  );
}

// os grupos, na ordem do cadastro das UOs, com a contagem do grupo inteiro
function emGrupos(linhas, agrupar) {
  if (!agrupar) return [{ uo: null, itens: linhas }];
  const g = new Map();
  for (const a of linhas) { if (!g.has(a.uo)) g.set(a.uo, []); g.get(a.uo).push(a); }
  return [...g.entries()].map(([uo, itens]) => ({ uo, itens }));
}

const ListaDasAreas = forwardRef(function ListaDasAreas({
  linhas, agrupar, comAtivos = true, selecionada, marcadas, aoAbrir, aoMarcar, aoMarcarTodas, ordem, aoOrdenar, menu,
  modo = 'rola', estado, barraDeLote, refRolagem, refsLinha, vazio = false,
}, ref) {
  const cartao = useRef(null);
  const [interna, setInterna] = useState(1166);
  useLayoutEffect(() => {
    const el = cartao.current; if (!el || modo !== 'rola') return undefined;
    const mede = () => setInterna(el.clientWidth);
    mede();
    const ro = new ResizeObserver(mede); ro.observe(el);
    return () => ro.disconnect();
  }, [modo]);
  const nMarc = linhas.filter((a) => marcadas.has(a.codigo)).length;
  const estadoCaixa = nMarc === 0 ? 'nada' : nMarc === linhas.length ? 'tudo' : 'parcial';
  const grupos = emGrupos(linhas, agrupar);
  const nCol = comAtivos ? 6 : 5;
  // a ação de 56 é a da lista que rola no cartão (C-214); no tablet e no estado, a de 48 dos quadros
  const ca56 = modo === 'rola' && !estado;
  const cab = <Cabecalho comAtivos={comAtivos} ordem={ordem} aoOrdenar={aoOrdenar} estadoCaixa={estadoCaixa} aoMarcarTodas={aoMarcarTodas} semCaixa={!!estado} ca56={ca56} />;
  const corpoDo = (g) => (
    <tbody key={g.uo || 'todas'}>
      {g.uo ? <tr className="grp"><td colSpan={nCol} style={{ paddingLeft: 16 }}>{rotuloDoGrupo(g.uo, g.itens.length)}</td></tr> : null}
      {g.itens.map((a) => (
        <Linha key={a.codigo} a={a} comAtivos={comAtivos} marcada={marcadas.has(a.codigo)} selecionada={selecionada === a.codigo}
          aoAbrir={aoAbrir} aoMarcar={aoMarcar} menu={menu} ca56={ca56} refLinha={(el) => { if (refsLinha) refsLinha.current[a.codigo] = el; }} />
      ))}
    </tbody>
  );
  const corpo = grupos.map(corpoDo);

  // o tablet: uma tabela só, no cartão da página (a ttw dos quadros), e a página rola
  if (modo === 'pagina') {
    return (
      <div ref={ref} className="ttw t01-lista-pagina">
        {barraDeLote}
        <div className="tw" style={{ width: '100%' }}>
          <table className="tbl" aria-label="Áreas">
            {cab}
            {estado ? null : corpo}
          </table>
          {estado ? <div className="t01-estado-lista">{estado}</div> : null}
        </div>
      </div>
    );
  }

  // o computador: o cabeçalho numa tabela e, na área que rola, uma tabela por grupo, todas com as larguras da mesma conta.
  // A linha do grupo presa fica dentro da tabela dela, então a do grupo seguinte chega por baixo e empurra a de cima pra
  // fora (C-214). Numa tabela só, o Chrome prende a célula na tabela inteira, não no corpo do grupo, e a linha do grupo
  // seguinte passava por cima da presa, com os dois nomes embaralhados
  const larg = largurasDasColunas(interna, comAtivos);
  const largTotal = larg.reduce((s, w) => s + w, 0);
  const cols = <colgroup>{larg.map((w, i) => <col key={i} style={{ width: `${w}px` }} />)}</colgroup>;
  if (estado) {
    return (
      <div ref={(el) => { cartao.current = el; if (typeof ref === 'function') ref(el); else if (ref) ref.current = el; }} className="tw t01-lista t01-lista-estado">
        <table className="tbl" aria-label="Áreas">{cab}</table>
        <div className="t01-estado-lista">{estado}</div>
      </div>
    );
  }
  return (
    <div ref={(el) => { cartao.current = el; if (typeof ref === 'function') ref(el); else if (ref) ref.current = el; }} className="tw t01-lista">
      {barraDeLote}
      <table className="tbl t01-cab" style={{ tableLayout: 'fixed' }} aria-hidden="false">{cols}{cab}</table>
      <div ref={refRolagem} className="t01-lro rola so-y" tabIndex={-1}>
        {grupos.map((g) => (
          <table key={g.uo || 'todas'} className="tbl" style={{ tableLayout: 'fixed', width: `${largTotal}px` }}
            aria-label={g.uo ? rotuloDoGrupo(g.uo, g.itens.length) : 'Áreas'}>
            {cols}{corpoDo(g)}
          </table>
        ))}
      </div>
    </div>
  );
});

export default ListaDasAreas;
export { emGrupos };
