// Passo 2 · Ativos e regras (T01-03; folha 15): a lista dos ativos no formato da P3, com a UO embaixo e a
// caixa no fim (P5), que rola por dentro; a regra do lote do lado (nome, atalhos, dias, das e até, tolerância e
// severidade), e o botão que diz quantos ativos entram. Lote adicionado vira cartão, com o lápis e a lixeira. Um ativo
// entra em um lote só por área. A mesma peça monta o Associar ativos em lote (D · 6), sem os lotes da área.
import { useRef, useState } from 'react';
import { Search, Check, Plus, Pencil, Trash2 } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import Ancorado from '../../../ds/Ancorado.jsx';
import { useDica } from '../../../ds/Dica.jsx';
import { Chip, ConteudoDoFiltro } from '../../../ds/Filtros.jsx';
import { CampoTexto, CampoHora } from '../../../ds/Campos.jsx';
import { ATIVOS } from '../../../dados/mock.js';
import { bate } from '../../../dados/formatos.js';
import {
  NOVA, ATALHOS, ORDEM_MODELOS, linhaDoAtivo, nomeDaUo, DIAS_DA_SEMANA, NOMES_DIAS, textoRegraDoLote, ativosDoLote,
} from '../dados.js';
import { Passo, Severidade, EtiquetaDaSeveridade } from './Campos.jsx';

// os ativos do passo: os do mock (`nova_area.passo_a_passo.T01-03.ativos_no_filtro`). O funcionário do dia não entra na
// linha: o ativo não é só de quem dirige hoje (direção do Felipe, 01/12)
export const ATIVOS_DO_PASSO = NOVA.passo_a_passo['T01-03'].ativos_no_filtro;

// a regra que nasce pra um lote novo: o primeiro atalho, com a tolerância e a severidade do lote 1 da semente
export function regraNova(numero) {
  const a = ATALHOS[0]; const l = NOVA.lotes[0];
  return { numero, nome: '', dias: [...a.dias], dia_inteiro: false, das: a.das, ate: a.ate, tol: Math.round(l.tolerancia_s / 60), sev: l.severidade, editando: null };
}
export const regraDoLote = (l) => ({
  numero: l.numero, nome: l.nome || '', dias: [...(l.dias || [])], dia_inteiro: !!l.dia_inteiro, das: l.das, ate: l.ate,
  tol: l.tolerancia_s != null ? Math.round(l.tolerancia_s / 60) : 0, sev: l.severidade, editando: l.numero,
});
const loteDaRegra = (r, ativos) => ({
  numero: r.numero, nome: r.nome.trim() || null, ativos: [...ativos], dias: r.dias, dia_inteiro: r.dia_inteiro,
  das: r.dia_inteiro ? null : r.das, ate: r.dia_inteiro ? null : r.ate, tolerancia_s: r.tol * 60, severidade: r.sev,
});
export const tituloDoLote = (l) => `Lote ${l.numero}${l.nome ? ` · ${l.nome}` : ''}`;

function BotaoAdicionar({ rotulo, bloqueio, aoClicar }) {
  const dica = useDica(bloqueio || '');
  return (
    <button type="button" className={`bt p lead nar${bloqueio ? ' ds' : ''}`} style={{ width: '100%', marginTop: 4 }} aria-disabled={bloqueio ? 'true' : undefined}
      onClick={() => { if (!bloqueio) aoClicar(); }} {...(bloqueio ? dica : {})}>
      <Icone de={Plus} />{rotulo}
    </button>
  );
}

function ChipDoModelo({ valor, aoMudar }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  const f = { id: 'modelo', rotulo: 'Modelo do ativo', tipo: 'multipla', valor, opcoes: ORDEM_MODELOS.map((x) => ({ valor: x, rotulo: x })) };
  return (
    <>
      <Chip f={f} aoMudar={(id, v) => aoMudar(v)} aberto={aberto} setAberto={setAberto} refChip={ref} />
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="pop" ajusta rotulo="Modelo do ativo">
        <ConteudoDoFiltro f={f} aoMudar={(id, v) => aoMudar(v)} aoFechar={() => setAberto(false)} />
      </Ancorado>
    </>
  );
}

export default function Passo2({ f, set, varias = null }) {
  const r = f.regra;
  const lotes = varias ? [] : f.lotes;
  // em que lote desta área o ativo já está (o lote em edição não conta)
  const loteDe = (cod) => lotes.find((l) => l.numero !== r.editando && (l.ativos || []).includes(cod))?.numero ?? null;
  const filtrados = ATIVOS_DO_PASSO.filter(({ ativo }) => {
    const a = ATIVOS[ativo];
    if (f.modelos.length && !f.modelos.includes(a?.modelo)) return false;
    return !f.busca2 || bate(linhaDoAtivo(ativo), f.busca2);
  });
  const livres = filtrados.filter(({ ativo }) => loteDe(ativo) == null);
  const marcadosLivres = livres.filter(({ ativo }) => f.marcados.includes(ativo));
  const estadoLivres = !marcadosLivres.length ? '' : marcadosLivres.length === livres.length ? 'on' : 'pt';
  const noLote = filtrados.filter(({ ativo }) => loteDe(ativo) != null);
  const lotesComAtivo = [...new Set(noLote.map(({ ativo }) => loteDe(ativo)))];
  const resumo = `${filtrados.length} ${filtrados.length === 1 ? 'ativo' : 'ativos'} no filtro`
    + (noLote.length ? (lotesComAtivo.length === 1 ? ` · ${noLote.length} já no lote ${lotesComAtivo[0]}` : ` · ${noLote.length} já em lotes`) : '');
  const marca = (cod) => set({ marcados: f.marcados.includes(cod) ? f.marcados.filter((x) => x !== cod) : [...f.marcados, cod], hover: null });
  const marcaLivres = () => {
    const ids = livres.map(({ ativo }) => ativo);
    if (estadoLivres === 'on') set({ marcados: f.marcados.filter((x) => !ids.includes(x)), hover: null });
    else set({ marcados: [...new Set([...f.marcados, ...ids])], hover: null });
  };
  const mudaRegra = (m) => set({ regra: { ...r, ...m } });
  const atalho = (a) => mudaRegra({
    ...(a.dias ? { dias: [...a.dias] } : null),
    dia_inteiro: !!a.dia_inteiro, das: a.dia_inteiro ? '00:00' : a.das, ate: a.dia_inteiro ? '23:59' : a.ate,
  });
  const n = f.marcados.length;
  const bloqueio = !n ? 'Marque ao menos um ativo' : !r.dias.length && !r.dia_inteiro ? 'Marque ao menos um dia' : (!r.dia_inteiro && (!r.das || !r.ate)) ? 'Preencha o horário' : !r.sev ? 'Escolha a severidade' : null;
  const rotuloBotao = `${r.editando ? 'Salvar lote' : 'Adicionar lote'} com ${n} ${n === 1 ? 'ativo' : 'ativos'}`;
  const adiciona = () => {
    const novo = loteDaRegra(r, f.marcados);
    if (varias) { varias.aoAdicionar(novo); return; }
    const lista = r.editando ? f.lotes.map((l) => (l.numero === r.editando ? novo : l)) : [...f.lotes, novo];
    set({ lotes: lista, marcados: [], regra: regraNova(lista.length + 1), hover: null });
  };
  const edita = (l) => set({ regra: regraDoLote(l), marcados: [...(l.ativos || [])], hover: null });
  const remove = (l) => {
    const lista = f.lotes.filter((x) => x.numero !== l.numero).map((x, i) => ({ ...x, numero: i + 1 }));
    set({ lotes: lista, regra: r.editando === l.numero ? regraNova(lista.length + 1) : { ...r, numero: r.editando ? r.numero : lista.length + 1 }, marcados: r.editando === l.numero ? [] : f.marcados });
  };
  return (
    <div className="t01-p2">
      <div className="t01-p2-ativos">
        <span className="ysh">Ativos<small>{`${n} ${n === 1 ? 'marcado' : 'marcados'}`}</small></span>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <label className="search" style={{ flex: '1 1 0', minWidth: 0 }}>
            <Icone de={Search} />
            <input type="text" placeholder="Buscar código, placa ou modelo" aria-label="Buscar ativo" value={f.busca2} onChange={(e) => set({ busca2: e.target.value })}
              onKeyDown={(e) => { if (e.key === 'Escape' && f.busca2) { e.stopPropagation(); set({ busca2: '' }); } }} />
          </label>
          <ChipDoModelo valor={f.modelos} aoMudar={(v) => set({ modelos: v || [] })} />
        </div>
        <div className="yas" style={{ height: 412 }}>
          {filtrados.length ? (
            <>
              <div className="yah">
                <span>{resumo}</span><span className="sp" />
                <button type="button" className="yal t01-yal" role="checkbox" aria-checked={estadoLivres === 'on' ? true : estadoLivres === 'pt' ? 'mixed' : false} onClick={marcaLivres}>
                  Marcar os livres<span className={`ck${estadoLivres ? ` ${estadoLivres}` : ''}`}>{estadoLivres === 'on' ? <Icone de={Check} t={14} /> : null}</span>
                </button>
              </div>
              <div className="yarw rola so-y com-respiro t01-yarw" style={{ position: 'relative' }} onPointerEnter={() => { if (f.hover) set({ hover: null }); }}>
                {filtrados.map(({ ativo }) => {
                  const lote = loteDe(ativo);
                  const outra = varias?.outraArea?.(ativo);
                  const on = f.marcados.includes(ativo);
                  return (
                    <div key={ativo} className={`yar${lote ? ' ds' : ''}${f.hover === ativo ? ' hv' : ''}`} role="checkbox" aria-checked={on}
                      aria-disabled={lote ? 'true' : undefined} tabIndex={lote ? -1 : 0}
                      onClick={() => { if (!lote) marca(ativo); }} onKeyDown={(e) => { if (!lote && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); marca(ativo); } }}>
                      <span className="yat"><span>{linhaDoAtivo(ativo)}</span><small>{nomeDaUo(ATIVOS[ativo]?.uo)}</small></span>
                      {lote ? <span className="tgx ">{`lote ${lote}`}</span> : outra ? <span className="tgx wrn">{`já em ${outra}`}</span> : null}
                      <span className={`ck${lote ? ' ds' : ''}${on ? ' on' : ''}`}>{on ? <Icone de={Check} t={14} /> : null}</span>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="sx" style={{ padding: 'var(--space-6) var(--space-4)' }} role="status">
              <b>{f.busca2 ? `Nenhum ativo com “${f.busca2}”` : 'Nenhum ativo neste filtro'}</b>
              <span>Confira o código ou a placa.</span>
            </div>
          )}
        </div>
        {lotes.length ? (
          <>
            <span className="ysh" style={{ marginTop: 8 }}>Lotes desta área<small>{lotes.length}</small></span>
            {lotes.map((l) => (
              <div key={l.numero} className="lte">
                <span className="lte-t"><b>{tituloDoLote(l)}</b>{l.severidade ? <EtiquetaDaSeveridade s={l.severidade} /> : null}</span>
                <span className="lte-x">
                  <button type="button" className="bt g io sm" aria-label="Editar lote" onClick={() => edita(l)}><Icone de={Pencil} /></button>
                  <button type="button" className="bt g io sm" aria-label="Remover lote" onClick={() => remove(l)}><Icone de={Trash2} /></button>
                </span>
                <span className="lte-r">{textoRegraDoLote(l)}</span>
                {l.ativos?.length ? <span className="lte-v">{l.ativos.map((x) => <span key={x} className="lte-a">{linhaDoAtivo(x)}</span>)}</span> : null}
              </div>
            ))}
          </>
        ) : null}
      </div>
      <div className="t01-p2-regra">
        <span className="ysh">{`Regra do lote ${r.numero}`}</span>
        <CampoTexto rotulo="Nome do lote" valor={r.nome} aoMudar={(v) => mudaRegra({ nome: v })} />
        <div className="f" style={{ width: '100%' }}>
          <span className="fh">Atalhos</span>
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            {ATALHOS.map((a) => <button key={a.rotulo} type="button" className="bt s sm" onClick={() => atalho(a)}>{a.rotulo}</button>)}
          </div>
        </div>
        <div className="f" style={{ width: '100%' }} role="group" aria-labelledby="t01-dias-rot">
          <span className="fh" id="t01-dias-rot">Dias<span className="rq">*</span></span>
          <div style={{ display: 'flex', gap: 'var(--space-1)' }}>
            {DIAS_DA_SEMANA.map((dd) => {
              const on = r.dias.includes(dd);
              return (
                <button key={dd} type="button" className={`tch${on ? ' on' : ''}`} role="checkbox" aria-checked={on}
                  onClick={() => mudaRegra({ dias: on ? r.dias.filter((x) => x !== dd) : DIAS_DA_SEMANA.filter((x) => x === dd || r.dias.includes(x)), dia_inteiro: false })}>
                  {NOMES_DIAS[dd]}
                </button>
              );
            })}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--space-4)' }}>
          <CampoHora rotulo="Das" obrigatorio valor={r.das} aoMudar={(v) => mudaRegra({ das: v, dia_inteiro: false })} />
          <CampoHora rotulo="Até" obrigatorio valor={r.ate} aoMudar={(v) => mudaRegra({ ate: v, dia_inteiro: false })} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--space-4)', alignItems: 'start' }}>
          <div className="f" style={{ width: '100%' }}>
            <span className="fh">Tolerância<span className="rq">*</span></span>
            <Passo valor={r.tol} unidade="min" min={0} max={240} rotulo="Tolerância, em minutos" aoMudar={(v) => mudaRegra({ tol: Math.min(240, Math.max(0, v)) })} />
            <span className="hl">Tempo dentro da área antes de abrir a infração.</span>
          </div>
          <div className="f" style={{ width: '100%' }}>
            <span className="fh">Severidade<span className="rq">*</span></span>
            <Severidade valor={r.sev} aoMudar={(v) => mudaRegra({ sev: v })} />
            <span className="hl">Na fila de Violações.</span>
          </div>
        </div>
        <BotaoAdicionar rotulo={rotuloBotao} bloqueio={bloqueio} aoClicar={adiciona} />
      </div>
    </div>
  );
}

export const totalDosLotes = (lotes) => lotes.reduce((s, l) => s + ativosDoLote(l), 0);
