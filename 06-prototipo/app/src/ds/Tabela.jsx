// A tabela (folha 10) e o rodapé da lista (folha 08; C-154 e C-213): uma peça só, que aguenta qualquer quantidade.
// - duas alturas de linha, 40 e 52, uma por tabela (V11, C-212): a variante é da tabela (.l52), não da célula;
// - agrupa por UO quando a tela pede; a linha do grupo não conta nos 20, e o grupo que passa de página repete a linha
//   dele no topo da seguinte, com a contagem do grupo inteiro;
// - ordena pelo cabeçalho com a seta (o primeiro clique crescente, o segundo inverte); ordenar e filtrar voltam pra página 1;
// - pagina de 20 em 20, sem seletor, com a página no endereço; trocar de página mantém filtro, ordem e marcação e leva a
//   lista pro topo, com o cabeçalho à vista; numa página só, só o total; no celular, o Mostrar mais de 20 em 20;
// - a seleção: a caixa do cabeçalho marca a página; com ela inteira marcada e mais páginas, a barra de lote oferece
//   marcar todos os do filtro (a tela desenha a barra).
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { ArrowUp, ArrowDown, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import Icone from './Icone.jsx';
import { useDica } from './Dica.jsx';
import { comSiglas, porExtenso } from './Sigla.jsx';
import { numero } from '../dados/formatos.js';

export const POR_PAGINA = 20;

// as páginas de 20, com os grupos: cada página leva até 20 linhas de dado; o grupo que continua repete a linha dele
export function paginar(linhas, grupoDe, pagina, porPagina = POR_PAGINA) {
  const total = linhas.length;
  const paginas = Math.max(1, Math.ceil(total / porPagina));
  const p = Math.min(Math.max(1, pagina), paginas);
  const fatia = linhas.slice((p - 1) * porPagina, p * porPagina);
  const contagem = {};
  if (grupoDe) for (const l of linhas) { const g = grupoDe(l); contagem[g] = (contagem[g] || 0) + 1; }
  return { total, paginas, pagina: p, fatia, contagem, ini: total ? (p - 1) * porPagina + 1 : 0, fim: Math.min(p * porPagina, total) };
}

// os sete lugares do rodapé: com mais de 7 páginas, a primeira, a última e as vizinhas da atual, com reticências
export function lugares(atual, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (atual <= 4) return [1, 2, 3, 4, 5, '…', total];
  if (atual >= total - 3) return [1, '…', total - 4, total - 3, total - 2, total - 1, total];
  return [1, '…', atual - 1, atual, atual + 1, '…', total];
}

function Seta({ lado, desligada, aoClicar }) {
  const rotulo = lado === 'antes' ? 'Página anterior' : 'Próxima página';
  const dica = useDica(desligada ? (lado === 'antes' ? 'Esta é a primeira página' : 'Esta é a última página') : rotulo);
  return (
    <button type="button" className={`bt g sm io pgv${desligada ? ' ds' : ''}`} aria-label={rotulo} aria-disabled={desligada || undefined}
      onClick={() => { if (!desligada) aoClicar(); }} {...dica}>
      <Icone de={lado === 'antes' ? ChevronLeft : ChevronRight} />
    </button>
  );
}

// o rodapé embaixo do cartão, fora dele, a 16, com 32 de altura (C-154); a seta de cada lado (C-213)
export function Rodape({ total, ini, fim, pagina, paginas, nome, aoPagina }) {
  if (total === 0) return null;
  if (paginas <= 1) return <div className="tpg"><span className="pg"><b>{numero(total)}</b> {nome}</span></div>;
  return (
    <div className="tpg" role="navigation" aria-label="Paginação">
      <span className="pg" aria-live="polite"><b>{numero(ini)}–{numero(fim)}</b> de {numero(total)} {nome}</span>
      <span className="pga pgc">
        <Seta lado="antes" desligada={pagina <= 1} aoClicar={() => aoPagina(pagina - 1)} />
        <span className="pgs">
          {lugares(pagina, paginas).map((n, i) => (n === '…'
            ? <span key={`r${i}`} className="pgr" aria-hidden="true">…</span>
            : <button key={n} type="button" className={`bt g sm pgn${n === pagina ? ' on' : ''}`} aria-current={n === pagina ? 'page' : undefined}
              aria-label={n === pagina ? `Página ${n}, a atual` : `Página ${n}`} onClick={() => aoPagina(n)}>{n}</button>))}
        </span>
        <Seta lado="depois" desligada={pagina >= paginas} aoClicar={() => aoPagina(pagina + 1)} />
      </span>
    </div>
  );
}

// o fim da lista no celular: o que já veio e o Mostrar mais, de 40 com 44 de toque; com tudo à vista, só o total
export function MostrarMais({ mostrando, total, nome, aoMais }) {
  if (total === 0) return null;
  if (mostrando >= total) return <div className="tpgm"><span className="pg"><b>{numero(total)}</b> {nome}</span></div>;
  return (
    <div className="tpgm">
      <span className="pg" aria-live="polite"><b>{numero(mostrando)}</b> de {numero(total)} {nome}</span>
      <button type="button" className="bt s" onClick={aoMais}>Mostrar mais</button>
    </div>
  );
}

function CaixaCab({ estado, aoClicar }) {
  return (
    <button type="button" role="checkbox" aria-checked={estado === 'parcial' ? 'mixed' : estado === 'tudo'} aria-label="Marcar a página"
      className={`ck${estado === 'tudo' ? ' on' : estado === 'parcial' ? ' pt' : ''}`} onClick={aoClicar}>
      {estado === 'tudo' ? <Icone de={Check} t={14} /> : null}
    </button>
  );
}

export function CaixaLinha({ marcada, aoClicar, rotulo }) {
  return (
    <button type="button" role="checkbox" aria-checked={marcada} aria-label={rotulo} className={`ck${marcada ? ' on' : ''}`}
      onClick={(e) => { e.stopPropagation(); aoClicar(); }}>
      {marcada ? <Icone de={Check} t={14} /> : null}
    </button>
  );
}

function Cabecalho({ c, ordem, aoOrdenar }) {
  const sorted = ordem?.col === c.id;
  const dica = useDica(c.dica || '');
  const cls = [c.alinha === 'r' ? 'r' : '', sorted ? 'so' : '', c.thClasse || ''].filter(Boolean).join(' ');
  const conteudo = (
    <>
      {comSiglas(c.rotulo)}
      {c.ordena ? <Icone de={sorted && ordem.dir === 'desc' ? ArrowDown : ArrowUp} t={14} className={sorted ? '' : 'seta-livre'} /> : null}
      {c.iconeDica ? <span className="cab-i" tabIndex={0} aria-label={c.dica} {...dica}><Icone de={c.iconeDica} t={14} /></span> : null}
    </>
  );
  return (
    <th className={cls || undefined} style={c.largura ? { width: c.largura } : undefined} aria-sort={sorted ? (ordem.dir === 'desc' ? 'descending' : 'ascending') : undefined}>
      {c.ordena ? (
        <button type="button" className="hc cab-ordena" onClick={() => aoOrdenar(c.id)} aria-label={`Ordenar por ${porExtenso(c.rotulo)}`}>{conteudo}</button>
      ) : (c.iconeDica || c.hc ? <span className="hc">{conteudo}</span> : comSiglas(c.rotulo))}
    </th>
  );
}

// com a tabela rolando de lado dentro do cartão (o tablet, C-212 e P8), o cartão vira área que rola e o sticky deixa de
// valer pra página: o cabeçalho acompanha a rolagem da página por translação, e continua preso no topo
function useCabecalhoQueAcompanha(refWrap, ativo) {
  useLayoutEffect(() => {
    const tw = refWrap.current;
    if (!ativo || !tw) return undefined;
    const pagina = tw.parentElement?.closest('.rola'); // o próprio cartão também é .rola (rola de lado): a página é a de fora
    const linha = tw.querySelector('thead tr');
    if (!pagina || !linha) return undefined;
    const poe = () => {
      const topo = pagina.getBoundingClientRect().top;
      const r = tw.getBoundingClientRect();
      const corpo = r.height - linha.offsetHeight;
      const d = Math.max(0, Math.min(topo - r.top, corpo));
      linha.style.transform = d ? `translateY(${d}px)` : '';
    };
    poe();
    pagina.addEventListener('scroll', poe, { passive: true });
    return () => { pagina.removeEventListener('scroll', poe); linha.style.transform = ''; };
  });
}

export default function Tabela({
  colunas, linhas, grupoDe, rotuloGrupo, ordem, aoOrdenar, selecao, aoSelecionar, aoAbrir, linhaClasse, alta = false,
  pagina = 1, paginar: comPagina = true, largura, classeWrap = '', rotulo, idDaLinha = (l) => l.id, refWrap, cabecalhoPreso = false, fixo = true,
  rolaDeLado = false, larguraMinima, rotuloDaCaixa,
}) {
  const refProprio = useRef(null);
  const refTw = refWrap || refProprio;
  useCabecalhoQueAcompanha(refTw, cabecalhoPreso && rolaDeLado);
  const pag = comPagina ? paginar(linhas, grupoDe, pagina) : { fatia: linhas, contagem: null };
  const contagem = useMemo(() => {
    if (!grupoDe) return {};
    const c = {}; for (const l of linhas) { const g = grupoDe(l); c[g] = (c[g] || 0) + 1; } return c;
  }, [linhas, grupoDe]);
  const nCol = colunas.length + (selecao ? 1 : 0);
  const idsPagina = pag.fatia.map(idDaLinha);
  const marcadosNaPagina = selecao ? idsPagina.filter((id) => selecao.has(id)).length : 0;
  const estadoCab = !selecao ? null : marcadosNaPagina === 0 ? 'nada' : marcadosNaPagina === idsPagina.length ? 'tudo' : 'parcial';
  const corpo = [];
  let grupoAtual = null;
  for (const l of pag.fatia) {
    const g = grupoDe ? grupoDe(l) : null;
    if (grupoDe && g !== grupoAtual) {
      grupoAtual = g;
      corpo.push(
        <tr key={`g-${g}`} className="grp">
          <td colSpan={nCol} style={{ paddingLeft: 16 }}>{rotuloGrupo ? rotuloGrupo(g, contagem[g]) : g}</td>
        </tr>,
      );
    }
    const id = idDaLinha(l);
    const marcada = selecao?.has(id);
    corpo.push(
      <tr key={id} className={[marcada ? 'sel' : '', aoAbrir ? 'clicavel' : '', linhaClasse?.(l) || ''].filter(Boolean).join(' ') || undefined}
        tabIndex={aoAbrir ? 0 : undefined} onClick={aoAbrir ? () => aoAbrir(l) : undefined}
        onKeyDown={aoAbrir ? (e) => { if (e.key === 'Enter' && e.target === e.currentTarget) aoAbrir(l); } : undefined}>
        {selecao ? <td className="cc"><CaixaLinha marcada={marcada} aoClicar={() => aoSelecionar(id)} rotulo={rotuloDaCaixa ? rotuloDaCaixa(l) : `Marcar ${id}`} /></td> : null}
        {colunas.map((c) => (
          <td key={c.id} className={[c.alinha === 'r' ? 'r' : '', typeof c.tdClasse === 'function' ? c.tdClasse(l) : c.tdClasse || ''].filter(Boolean).join(' ') || undefined}>
            {c.celula(l)}
          </td>
        ))}
      </tr>,
    );
  }
  return (
    <div ref={refTw} className={`tw ${rolaDeLado ? 'rola so-x tw-de-lado ' : ''}${classeWrap}`.trim()} style={largura ? { width: largura } : undefined}>
      <table className={`tbl${alta ? ' l52' : ''}${cabecalhoPreso && !rolaDeLado ? ' cab-preso' : ''}${cabecalhoPreso && rolaDeLado ? ' cab-acompanha' : ''}`}
        style={{ ...(fixo ? { tableLayout: 'fixed' } : null), ...(rolaDeLado && larguraMinima ? { minWidth: larguraMinima } : null) }} aria-label={rotulo}>
        <thead>
          <tr>
            {selecao ? <th className="cc"><CaixaCab estado={estadoCab} aoClicar={() => aoSelecionar('__pagina', idsPagina, estadoCab === 'tudo')} /></th> : null}
            {colunas.map((c) => <Cabecalho key={c.id} c={c} ordem={ordem} aoOrdenar={aoOrdenar} />)}
          </tr>
        </thead>
        <tbody>{corpo}</tbody>
      </table>
    </div>
  );
}

// ordenação: texto de A a Z, número do menor pro maior, data da mais antiga pra mais nova; o segundo clique inverte
export function ordenar(linhas, ordem, valorDe) {
  if (!ordem?.col) return linhas;
  const v = (l) => valorDe(l, ordem.col);
  const s = [...linhas].sort((a, b) => {
    const x = v(a); const y = v(b);
    if (x == null && y == null) return 0;
    if (x == null) return 1;
    if (y == null) return -1;
    if (typeof x === 'number' && typeof y === 'number') return x - y;
    return String(x).localeCompare(String(y), 'pt-BR', { numeric: true });
  });
  return ordem.dir === 'desc' ? s.reverse() : s;
}

// a lista volta pro topo, com o cabeçalho à vista, quando a página troca
export function useTopoAoPaginar(pagina, refRolagem) {
  const primeira = useRef(true);
  useEffect(() => {
    if (primeira.current) { primeira.current = false; return; }
    const el = refRolagem?.current;
    if (el) el.scrollTo({ top: 0 });
  }, [pagina, refRolagem]);
}
