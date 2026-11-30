// A fila (folha 10): no computador e no tablet, a tabela de 52 com a caixa na 1ª coluna, o Início ordenado e o Abrir no
// Replay no fim da linha, e a barra de lote no topo quando há marcados (R4); no tablet, a tabela rola de lado dentro do
// cartão, com a 1ª coluna presa e o degradê na borda (P8); no celular, um cartão por alerta, que abre o detalhe.
// O DOM é o dos quadros (T09-00 a T09-08), com as classes deles.
import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Check, History } from 'lucide-react';
import Icone from '../../ds/Icone.jsx';
import { useDica } from '../../ds/Dica.jsx';
import { ativo as fAtivo, pessoa as fPessoa, hora } from '../../dados/formatos.js';
import { ROTAS } from '../../dados/mock.js';
import { AtivoEmBlocos, PessoaEmBlocos } from './pecas/blocos.jsx';
import { TIPOS, ICONE_DO_TIPO, CLASSE_TRATATIVA, CLASSE_SEVERIDADE, nomeTratativa, nomeSeveridade, fimDoAlerta } from './dados.js';

const COLUNAS = ['Rota', 'Alerta', 'Tratativa', 'Início', 'Fim', 'Ativo · funcionário', 'Severidade'];

// a caixa do quadro: o span .ck vira botão (o mesmo desenho), com o estado na leitura de tela
export function Caixa({ estado, aoClicar, rotulo, desligada }) {
  const dica = useDica(desligada || '');
  const on = estado === 'tudo' || estado === true;
  const meia = estado === 'parcial';
  return (
    <button type="button" role="checkbox" aria-checked={meia ? 'mixed' : on} aria-label={rotulo} aria-disabled={desligada ? 'true' : undefined}
      className={`ck t09-ck${on ? ' on' : ''}${meia ? ' pt' : ''}${desligada ? ' ds' : ''}`}
      onClick={(e) => { e.stopPropagation(); if (!desligada) aoClicar(); }} onKeyDown={(e) => { if (e.key === 'Enter') e.stopPropagation(); }} {...(desligada ? dica : {})}>
      {on ? <Icone de={Check} t={14} /> : null}
    </button>
  );
}

function CabecalhoInicio({ asc, aoOrdenar }) {
  return (
    <th className="so" aria-sort={asc ? 'ascending' : 'descending'}>
      <button type="button" className="hc cab-ordena" onClick={aoOrdenar} aria-label="Ordenar por Início">Início<Icone de={asc ? ArrowUp : ArrowDown} t={14} /></button>
    </th>
  );
}

function Cabeca({ comCaixa, estadoCab, aoCab, asc, aoOrdenar }) {
  return (
    <thead>
      <tr>
        <th className="cc">{comCaixa ? <Caixa estado={estadoCab} aoClicar={aoCab} rotulo="Marcar a página" /> : null}</th>
        <th>Rota</th><th>Alerta</th><th>Tratativa</th>
        <CabecalhoInicio asc={asc} aoOrdenar={aoOrdenar} />
        <th>Fim</th><th>Ativo · funcionário</th><th>Severidade</th><th className="ca" />
      </tr>
    </thead>
  );
}

function CelulaRota({ a, negrito = false }) {
  if (!a.rota) {
    const sem = <span style={{ color: 'var(--muted-foreground)' }}>sem rota</span>;
    return <>{negrito ? <b>{sem}</b> : sem}</>;
  }
  return <b>{a.rota}</b>;
}
const nomeDaRota = (a) => (a.rota ? ROTAS[a.rota]?.nome : 'fora de escala');

function NomeDoAlerta({ a }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
      <Icone de={ICONE_DO_TIPO[a.tipo]} style={{ color: 'var(--muted-foreground)' }} /><span className="t09-corta-alerta" title={TIPOS[a.tipo]?.nome}>{TIPOS[a.tipo]?.nome}</span>
    </span>
  );
}

function CelulaFim({ a }) {
  const f = fimDoAlerta(a);
  return f.emCurso
    ? <><span style={{ color: 'var(--warning-fg)' }}>{f.palavra}</span><small>{f.baixo}</small></>
    : <>{f.hora}<small>{f.baixo}</small></>;
}

function BotaoReplay({ a, aoReplay }) {
  const dica = useDica('Abrir no Replay');
  return (
    <button type="button" className="bt g io sm" aria-label="Abrir no Replay" onClick={(e) => { e.stopPropagation(); aoReplay(a); }}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') e.stopPropagation(); }} {...dica}>
      <Icone de={History} />
    </button>
  );
}

function Linha({ a, marcada, hover, aoAbrir, aoMarcar, aoReplay }) {
  const tratado = a.tratativa === 'tratado';
  return (
    <tr className={[marcada ? 'sel' : '', hover ? 'hv' : '', 'clicavel'].filter(Boolean).join(' ')} tabIndex={0}
      aria-label={`${TIPOS[a.tipo]?.nome}, ${a.rota ?? 'sem rota'}, ${hora(a.inicio)}: abrir o detalhe`}
      onClick={() => aoAbrir(a)}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === 'Enter') { e.preventDefault(); aoAbrir(a); }
        if (e.key === ' ') { e.preventDefault(); if (!tratado) aoMarcar(a.id); }
      }}>
      <td className="cc"><Caixa estado={marcada} aoClicar={() => aoMarcar(a.id)} rotulo={`Marcar ${TIPOS[a.tipo]?.nome} das ${hora(a.inicio)}`} desligada={tratado ? 'Este alerta já foi tratado' : null} /></td>
      <td className="two"><CelulaRota a={a} /><small>{nomeDaRota(a)}</small></td>
      <td><NomeDoAlerta a={a} /></td>
      <td><span className={`tgx ${CLASSE_TRATATIVA[a.tratativa]}`}><i />{nomeTratativa(a.tratativa)}</span></td>
      <td className="tn">{hora(a.inicio)}</td>
      <td className="two"><CelulaFim a={a} /></td>
      <td className="two"><span className="t09-corta-ativo" title={`${fAtivo(a.ativo)} · ${fPessoa(a.motorista)}`}>{fAtivo(a.ativo)}</span><small className="t09-corta-ativo">{fPessoa(a.motorista)}</small></td>
      <td><span className={`tgx ${CLASSE_SEVERIDADE[a.severidade]}`}><i />{nomeSeveridade(a.severidade)}</span></td>
      <td className="ca"><BotaoReplay a={a} aoReplay={aoReplay} /></td>
    </tr>
  );
}

// a barra de lote (folha 10): no lugar, com opacidade; com a página inteira marcada e mais páginas, oferece marcar todos os
// do filtro; com todos marcados, conta o que está marcado em todas as páginas
export function BarraDeLote({ n, paginaInteira, todos, paginas, totalDoFiltro, aoMarcarTodos, aoDesmarcar, aoTratar, refBarra, estado }) {
  return (
    <div ref={refBarra} data-estado={estado} className="bb cam-lote" role="region" aria-label="Lote">
      <b>{n === 1 ? '1 selecionado' : `${n} selecionados`}</b>
      {todos ? <span className="hl">{`todos do filtro, nas ${paginas} páginas`}</span> : null}
      {!todos && paginaInteira && paginas > 1 ? <><span className="hl">a página inteira</span><button type="button" className="bt g sm" onClick={aoMarcarTodos}>{`Marcar os ${totalDoFiltro}`}</button></> : null}
      <button type="button" className="bt g sm" onClick={aoDesmarcar}>Desmarcar</button>
      <span style={{ flex: 1 }} />
      <button type="button" className="bt p sm" onClick={aoTratar}>Tratar em lote</button>
    </div>
  );
}

// o cabeçalho que acompanha a página quando a tabela rola de lado (o cartão vira área que rola, e o sticky não pega a página)
export function useCabecalhoQueAcompanha(refRolador, ativo) {
  useLayoutEffect(() => {
    const tw = refRolador.current;
    if (!ativo || !tw) return undefined;
    const pagina = tw.closest('.rola.so-y');
    const linha = tw.querySelector('thead tr');
    const tabela = tw.querySelector('table');
    if (!pagina || !linha || !tabela) return undefined;
    const poe = () => {
      const topo = pagina.getBoundingClientRect().top;
      const r = tabela.getBoundingClientRect();
      const d = Math.max(0, Math.min(topo - r.top, r.height - linha.offsetHeight));
      linha.style.transform = d ? `translateY(${d}px)` : '';
    };
    poe();
    pagina.addEventListener('scroll', poe, { passive: true });
    return () => { pagina.removeEventListener('scroll', poe); linha.style.transform = ''; };
  });
}

// o degradê da borda direita: só enquanto ainda há tabela pra rolar
export function useDegrade(refRolador, ativo) {
  const [mostra, setMostra] = useState(false);
  useLayoutEffect(() => {
    const el = refRolador.current;
    if (!ativo || !el) { setMostra(false); return undefined; }
    const mede = () => setMostra(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
    mede();
    el.addEventListener('scroll', mede, { passive: true });
    const ro = new ResizeObserver(mede); ro.observe(el);
    return () => { el.removeEventListener('scroll', mede); ro.disconnect(); };
  });
  return mostra;
}

export function TabelaDaFila({ linhas, marcados, hover, asc, aoOrdenar, aoAbrir, aoMarcar, aoMarcarPagina, aoReplay, deLado, barra, vazio, comCaixa = true }) {
  const rolador = useRef(null);
  useCabecalhoQueAcompanha(rolador, deLado && !vazio);
  const degrade = useDegrade(rolador, deLado && !vazio);
  const selecionaveis = linhas.filter((a) => a.tratativa !== 'tratado').map((a) => a.id);
  const marcadosNaPagina = selecionaveis.filter((id) => marcados.has(id)).length;
  const estadoCab = !marcadosNaPagina ? 'nada' : marcadosNaPagina === selecionaveis.length ? 'tudo' : 'parcial';
  const tabela = (
    <table className={`tbl${vazio ? '' : ' l52'}${deLado ? (vazio ? '' : ' cab-acompanha') : ' cab-preso'}`} aria-label="Fila de alertas">
      <Cabeca comCaixa={comCaixa && !vazio} estadoCab={estadoCab} aoCab={() => aoMarcarPagina(selecionaveis, estadoCab === 'tudo')} asc={asc} aoOrdenar={aoOrdenar} />
      {vazio ? null : (
        <tbody>
          {linhas.map((a) => <Linha key={a.id} a={a} marcada={marcados.has(a.id)} hover={hover === a.id} aoAbrir={aoAbrir} aoMarcar={aoMarcar} aoReplay={aoReplay} />)}
        </tbody>
      )}
    </table>
  );
  if (deLado) {
    return (
      <div className={`ttw t09-ttw${vazio ? ' t09-vazio' : ''}`}>
        {barra}
        <div ref={rolador} className={`tw${vazio ? '' : ' tw-de-lado rola so-x'}`} style={{ width: '100%' }}>
          {tabela}
          {vazio}
        </div>
        {degrade ? <span className="fade" aria-hidden="true" /> : null}
      </div>
    );
  }
  return (
    <div className={`tw t09-tw${vazio ? ' t09-vazio' : ''}`}>
      {barra}
      {tabela}
      {vazio}
    </div>
  );
}

// o cartão do alerta no celular (folha 10): a rota e a severidade em cima, a tratativa, e os dados em pares
export function CartaoDoAlerta({ a, aoAbrir }) {
  return (
    <div className="mcd t09-mcd" role="button" tabIndex={0} aria-label={`${TIPOS[a.tipo]?.nome}, ${a.rota ?? 'sem rota'}, ${hora(a.inicio)}: abrir o detalhe`}
      onClick={() => aoAbrir(a)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aoAbrir(a); } }}>
      <div className="mch">
        <span className="mct"><span><CelulaRota a={a} negrito /></span><small>{nomeDaRota(a)}</small></span>
        <span className={`tgx ${CLASSE_SEVERIDADE[a.severidade]}`}><i />{nomeSeveridade(a.severidade)}</span>
      </div>
      <div className="mst"><span className={`tgx ${CLASSE_TRATATIVA[a.tratativa]}`}><i />{nomeTratativa(a.tratativa)}</span></div>
      <dl className="kvl">
        <dt>Alerta</dt><dd><NomeDoAlerta a={a} /></dd>
        <dt>Início</dt><dd>{hora(a.inicio)}</dd>
        <dt>Fim</dt><dd><CelulaFim a={a} /></dd>
        <dt>Ativo · funcionário</dt><dd><AtivoEmBlocos cod={a.ativo} /><small><PessoaEmBlocos mat={a.motorista} /></small></dd>
      </dl>
    </div>
  );
}

// o esqueleto (T09-08): parado, sem brilho, no formato do que ele guarda; a tabela entra com o cabeçalho
const SK = [62, 78, 54, 70, 46, 66, 40, 58, 50, 72];
export function TabelaCarregando({ deLado }) {
  const corpo = (
    <table className="tbl" aria-label="Fila de alertas" aria-busy="true">
      <Cabeca comCaixa={false} asc={false} aoOrdenar={() => {}} />
      <tbody>
        {Array.from({ length: 10 }, (_, r) => (
          <tr key={r}>
            <td className="cc"><span className="sk" style={{ width: 16, height: 16 }} /></td>
            {COLUNAS.map((c, i) => <td key={c}><span className="sk" style={{ width: `${SK[(3 * r + i) % 10]}%` }} /></td>)}
            <td className="ca" />
          </tr>
        ))}
      </tbody>
    </table>
  );
  if (deLado) return <div className="ttw t09-ttw"><div className="tw" style={{ width: '100%', flex: '0 0 auto' }}>{corpo}</div></div>;
  return <div className="tw t09-tw" style={{ flex: '0 0 auto' }}>{corpo}</div>;
}

export function CartoesCarregando() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }} aria-busy="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="mcd" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span className="sk" style={{ width: 132, height: 14 }} />
          <span className="sk" style={{ width: 88, height: 12 }} />
          {[[56, 150], [48, 120], [64, 168]].map(([a, b]) => (
            <div key={a} style={{ display: 'grid', gridTemplateColumns: '96px minmax(0, 1fr)', alignItems: 'center', height: 20 }}>
              <span className="sk" style={{ width: a, height: 10 }} />
              <span className="sk" style={{ width: b, height: 12 }} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
