// O que o chip abre (folha 07, "O que o chip abre"; 09-interacao/filtros.md): o popover com a lista, na largura do que ela
// tem (de 224 a 340, e 280 com a busca; 03/12, C-230), única (tique no escolhido; escolher filtra e fecha), múltipla (caixa no
// fim; cada caixa filtra na hora) ou múltipla com limite (contador n de 20; no limite o resto bloqueia e o rodapé explica). A busca aparece com mais
// de 7 opções, e sempre na UC, na UO e nas listas de cadastro (comBusca; direção do Felipe, 29/11); toda múltipla
// abre com o Selecionar todos no alto (30/11), em três estados (nenhum, parte, todos), que com a busca vale pro que ela
// achou; os marcados vêm primeiro ao abrir; com a lista aberta, nada muda de lugar. Ao abrir, o foco vai pra lista, não
// pra busca (30/11: a busca não abre selecionada); digitar uma letra na lista leva pra busca.
// Como o select do navegador e os grandes (o Carbon, o Material e o M2), desde 02/12: na única, o escolhido tem o fundo da
// seleção (primary-soft) além do tique no fim, e o teclado abre nele, com ele à vista; as setas levam a lista junto; sem
// busca, digitar uma letra pula pro item que começa com ela; o Limpar só aparece quando tem o que limpar; e o vazio da
// busca só pede pra conferir o que faz sentido naquela lista (o código e a placa só nos ativos).
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Search, Check, Minus } from 'lucide-react';
import Icone from './Icone.jsx';
import { bate, normaliza } from '../dados/formatos.js';

export function Opcoes({ titulo, tipo = 'unica', opcoes, valor, aoMudar, limite, buscaPlaceholder, contadorBase = 0, semRodape = false, aoFechar, rotuloLimite, comBusca = false, selecionarTodos, semResultado }) {
  const [busca, setBusca] = useState('');
  const temBusca = comBusca || opcoes.length > 7;
  // o Selecionar todos em toda lista de múltipla escolha com mais de uma opção (direção do Felipe, 30/11); a com limite não tem
  const temTodos = selecionarTodos ?? (tipo === 'multipla' && opcoes.filter((o) => !o.desligada).length >= 2);
  const marcados = tipo === 'unica' ? (valor != null ? [valor] : []) : (valor || []);
  // os marcados vêm primeiro ao abrir (só nas listas com busca); a ordem fica parada enquanto aberta
  const ordem = useRef(null);
  if (!ordem.current) {
    ordem.current = temBusca && tipo !== 'unica'
      ? [...opcoes.filter((o) => marcados.includes(o.valor)), ...opcoes.filter((o) => !marcados.includes(o.valor))]
      : opcoes;
  }
  const visiveis = useMemo(() => ordem.current.filter((o) => bate(`${o.rotulo} ${o.busca || ''}`, busca)), [busca]);
  const total = contadorBase + marcados.length;
  const cheio = tipo === 'limite' && limite && total >= limite;
  // ao abrir, o teclado começa no escolhido (na única), como no select do navegador; na múltipla, no primeiro marcado (C-228)
  const [foco, setFoco] = useState(() => {
    const i = tipo === 'unica' ? (valor == null ? -1 : ordem.current.findIndex((o) => o.valor === valor))
      : ordem.current.findIndex((o) => !o.desligada && marcados.includes(o.valor));
    return i >= 0 ? i : 0;
  });
  // o item do teclado fica à vista: ao abrir (o escolhido) e a cada seta, a lista rola o mínimo, só dentro dela; e, quando
  // quem andou foi o teclado, o foco vai junto pro item (o anel do teclado segue as setas, em vez de ficar no primeiro)
  const refLista = useRef(null);
  const peloTeclado = useRef(false);
  useLayoutEffect(() => {
    const c = refLista.current; const el = c?.querySelector('.opt.kb');
    if (!c || !el) return;
    const cr = c.getBoundingClientRect(); const er = el.getBoundingClientRect();
    if (er.top < cr.top) c.scrollTop -= cr.top - er.top;
    else if (er.bottom > cr.bottom) c.scrollTop += er.bottom - cr.bottom;
    if (peloTeclado.current) { peloTeclado.current = false; el.focus({ preventScroll: true }); }
  }, [foco, busca]);

  const escolhe = (o) => {
    if (o.desligada) return;
    if (tipo === 'unica') { aoMudar(o.valor); aoFechar?.(); return; }
    const tem = marcados.includes(o.valor);
    if (!tem && cheio) return;
    aoMudar(tem ? marcados.filter((x) => x !== o.valor) : [...marcados, o.valor]);
  };
  const refBusca = useRef(null);
  const tecla = (e) => {
    // digitar na lista leva pra busca, com a letra
    if (temBusca && e.target.tagName !== 'INPUT' && e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault(); setBusca((b) => b + e.key); setFoco(0); refBusca.current?.focus(); return;
    }
    // sem busca, uma letra pula pro próximo item que começa com ela (dá a volta), como no select do navegador
    if (!temBusca && e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const l = normaliza(e.key); const n = visiveis.length;
      for (let k = 1; k <= n; k += 1) { const j = (foco + k) % n; if (!visiveis[j].desligada && normaliza(visiveis[j].rotulo).startsWith(l)) { peloTeclado.current = true; setFoco(j); break; } }
      e.preventDefault(); return;
    }
    if (e.key === 'ArrowDown') { e.preventDefault(); peloTeclado.current = true; setFoco((f) => Math.min(f + 1, visiveis.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); peloTeclado.current = true; setFoco((f) => Math.max(f - 1, 0)); }
    else if (e.key === 'Home') { e.preventDefault(); peloTeclado.current = true; setFoco(0); }
    else if (e.key === 'End') { e.preventDefault(); peloTeclado.current = true; setFoco(visiveis.length - 1); }
    else if (e.key === 'Enter' || (e.key === ' ' && e.target.tagName !== 'INPUT')) { e.preventDefault(); if (visiveis[foco]) escolhe(visiveis[foco]); }
  };
  // o Selecionar todos: vale pro que está à vista (com a busca, pro que ela achou)
  const alvoTodos = visiveis.filter((o) => !o.desligada);
  const marcadosNaVista = alvoTodos.filter((o) => marcados.includes(o.valor)).length;
  const estadoTodos = marcadosNaVista === 0 ? 'nenhum' : marcadosNaVista === alvoTodos.length ? 'todos' : 'parte';
  const alternaTodos = () => {
    const vals = alvoTodos.map((o) => o.valor);
    aoMudar(estadoTodos === 'todos' ? marcados.filter((v) => !vals.includes(v)) : [...marcados, ...vals.filter((v) => !marcados.includes(v))]);
  };
  const rotuloTodos = busca.trim() ? `Selecionar os ${alvoTodos.length} encontrados` : 'Selecionar todos';
  // o rodapé: na única não tem texto (escolher já filtra e fecha) e só aparece com valor, pro Limpar; na múltipla, a conta
  const temValor = marcados.length > 0;
  const rodape = tipo === 'unica'
    ? ''
    : cheio ? (rotuloLimite || 'limite atingido · tire um pra trocar') : marcados.length ? `${marcados.length} ${marcados.length === 1 ? 'selecionado' : 'selecionados'}` : '';

  return (
    <>
      {titulo ? (
        <div className="ph">{titulo}{tipo === 'limite' && limite ? <span style={{ fontVariantNumeric: 'tabular-nums', color: 'var(--foreground)' }}>{total} de {limite}</span> : null}</div>
      ) : null}
      <div ref={refLista} className="pb rola so-y" role="listbox" aria-multiselectable={tipo !== 'unica' || undefined} aria-label={titulo} onKeyDown={tecla}>
        {temBusca ? (
          <label className="search"><Icone de={Search} /><input ref={refBusca} type="text" placeholder={buscaPlaceholder || (titulo ? `Buscar ${String(titulo).toLowerCase()}` : 'Buscar')} aria-label={buscaPlaceholder || (titulo ? `Buscar ${titulo}` : 'Buscar')} value={busca} onChange={(e) => { setBusca(e.target.value); setFoco(0); }} /></label>
        ) : null}
        {temTodos && alvoTodos.length > 1 ? (
          <div role="option" aria-selected={estadoTodos === 'todos'} aria-checked={estadoTodos === 'parte' ? 'mixed' : estadoTodos === 'todos'} tabIndex={0}
            className="opt opt-todos" onClick={alternaTodos} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); alternaTodos(); } }}>
            <span>{rotuloTodos}</span>
            <span className={`cb${estadoTodos === 'todos' ? ' on' : estadoTodos === 'parte' ? ' pt' : ''}`}>{estadoTodos === 'todos' ? <Icone de={Check} t={14} /> : estadoTodos === 'parte' ? <Icone de={Minus} t={14} /> : null}</span>
          </div>
        ) : null}
        {visiveis.length === 0 ? (
          <div className="opt dis vazio-busca" role="presentation"><span>{`Nenhum resultado com “${busca}”.${semResultado ? ` ${semResultado}` : ''}`}</span></div>
        ) : visiveis.map((o, i) => {
          const sel = marcados.includes(o.valor);
          const dis = o.desligada || (!sel && cheio);
          return (
            <div key={String(o.valor)} role="option" aria-selected={sel} aria-disabled={dis || undefined} tabIndex={i === foco ? 0 : -1}
              className={`opt${sel && tipo === 'unica' ? ' sel' : ''}${dis ? ' dis' : ''}${i === foco ? ' kb' : ''}`}
              onClick={() => escolhe(o)} onMouseEnter={() => { peloTeclado.current = false; setFoco(i); }} title={o.dica || undefined}>
              <span style={o.sinal ? { display: 'flex', alignItems: 'center', gap: 'var(--space-2)' } : (o.tabular ? { fontVariantNumeric: 'tabular-nums' } : undefined)}>
                {o.sinal ? <span style={{ width: 8, height: 8, borderRadius: 'var(--radius-full)', background: o.sinal, flex: '0 0 8px' }} /> : null}
                {o.rotulo}
              </span>
              {tipo === 'unica' ? (sel ? <Icone de={Check} /> : null) : <span className={`cb${sel ? ' on' : ''}${dis ? ' dis' : ''}`}>{sel ? <Icone de={Check} t={14} /> : null}</span>}
            </div>
          );
        })}
      </div>
      {/* o rodapé só aparece com o que contar (03/12, C-230): sem nada marcado, a múltipla fica sem ele (.vazio), e a lista
          aberta pra cima guarda o lugar dele, pra nada subir quando a primeira caixa marca (a lista aberta não muda de lugar) */}
      {semRodape || (tipo === 'unica' && !temValor) ? null : (
        <div className={`pf${temValor || cheio ? '' : ' vazio'}`}>
          <span style={cheio ? { color: 'var(--warning-fg)' } : undefined}>{rodape}</span>
          {/* sem nada marcado, o Limpar some sem mexer no rodapé (no lugar guardado da lista aberta pra cima) */}
          <button type="button" className="btn gh" style={{ height: 28, padding: '0 var(--space-2)', visibility: temValor ? undefined : 'hidden' }} aria-hidden={temValor ? undefined : true} tabIndex={temValor ? undefined : -1}
            onClick={() => { aoMudar(tipo === 'unica' ? null : []); aoFechar?.(); }}>Limpar</button>
        </div>
      )}
    </>
  );
}
