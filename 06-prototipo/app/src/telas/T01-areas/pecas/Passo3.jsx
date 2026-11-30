// Passo 3 · Envio de alertas (T01-04; folha 15; R6): os canais com o interruptor, os destinatários um a um (pessoa, com o
// opt-in automático do WhatsApp), quando enviar, o agrupar repetições e a prévia da mensagem, com o alternador WhatsApp
// e E-mail. Conta sem o WhatsApp ativado: o canal apagado, com o porquê, e o envio cai pro e-mail (o caso T04-18).
import { useEffect, useRef, useState } from 'react';
import { Plus, Pencil, Trash2, Info, Check } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import { useDica } from '../../../ds/Dica.jsx';
import { Interruptor, Alternador, CampoTexto } from '../../../ds/Campos.jsx';
import { pessoa } from '../../../dados/formatos.js';
import { NOVA, NOTIF, AGRUPAR, iniciais, linhaDoAtivo, minDaTolerancia, textoDias } from '../dados.js';
import { Radios } from './Campos.jsx';

const PREVIA = NOVA.passo_a_passo['T01-04'].previa;
const TEMPLATE = NOVA.envio.template_whatsapp;
const REMETENTE = NOTIF.canais.email.remetente;
const nomeDaLista = (id) => NOTIF.listas.find((l) => l.id === id)?.nome ?? id;
export const whatsappNaoAtivado = (caso) => caso === 'sem-whatsapp' || NOTIF.canais.whatsapp.estado === 'nao_ativado';

// a etiqueta do destinatário: sem telefone, só e-mail; sem e-mail, só WhatsApp; com o opt-in pendente, o aviso
export function etiquetaDoDestinatario(p) {
  if (!p.telefone) return { cls: '', txt: 'só e-mail' };
  if (!p.email) return { cls: '', txt: 'só WhatsApp' };
  if (p.optin === 'pendente') return { cls: 'wrn', txt: 'opt-in pendente' };
  return null;
}

function Contato({ p }) {
  if (p.telefone && p.email) return <small style={{ whiteSpace: 'normal' }}><span style={{ whiteSpace: 'nowrap' }}>{p.telefone} ·</span> <span style={{ whiteSpace: 'nowrap' }}>{p.email}</span></small>;
  return <small>{p.telefone || p.email}</small>;
}

function Formulario({ inicial, aoCancelar, aoSalvar }) {
  const [v, setV] = useState(() => ({ nome: inicial?.nome || '', telefone: inicial?.telefone || '', email: inicial?.email || '' }));
  const caixa = useRef(null);
  useEffect(() => { caixa.current?.querySelector('input')?.focus(); }, []);
  const falta = !v.nome.trim() || (!v.telefone.trim() && !v.email.trim());
  const dica = useDica(falta ? 'Preencha o nome e ao menos um contato' : '');
  return (
    <div ref={caixa} className="yds t01-dest-form" style={{ padding: 'var(--space-4)', gap: 'var(--space-3)' }}>
      <CampoTexto rotulo="Nome" obrigatorio valor={v.nome} aoMudar={(x) => setV((o) => ({ ...o, nome: x }))} />
      <CampoTexto rotulo="Telefone (WhatsApp)" valor={v.telefone} placeholder="(31) 90000-0000" tipo="tel" inputMode="tel" aoMudar={(x) => setV((o) => ({ ...o, telefone: x }))} />
      <CampoTexto rotulo="E-mail" valor={v.email} placeholder="nome@empresa.com.br" tipo="email" aoMudar={(x) => setV((o) => ({ ...o, email: x }))} />
      <span className="hl">Nome e ao menos um contato. O WhatsApp só chega depois do opt-in, que sai sozinho pra número novo.</span>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)' }}>
        <button type="button" className="bt g sm" onClick={aoCancelar}>Cancelar</button>
        <button type="button" className={`bt p sm lead${falta ? ' ds' : ''}`} aria-disabled={falta ? 'true' : undefined} {...(falta ? dica : {})}
          onClick={() => { if (!falta) aoSalvar({ nome: v.nome.trim(), telefone: v.telefone.trim() || null, email: v.email.trim() || null }); }}>
          <Icone de={Check} />Salvar destinatário
        </button>
      </div>
    </div>
  );
}

// a mensagem de exemplo, com o que muda em destaque (folha 15): o ativo e a pessoa no formato da P3
function Previa({ canal, uso, nome, lote }) {
  const loteN = lote ? lote.numero : PREVIA.lote;
  const tol = `${minDaTolerancia(lote ? lote.tolerancia_s : NOVA.lotes[0].tolerancia_s)} min`;
  const ativo = linhaDoAtivo(PREVIA.ativo); const mot = pessoa(PREVIA.motorista);
  const proibida = uso !== 'operacao';
  if (canal === 'email') {
    const l = lote || NOVA.lotes[0];
    const regra = `${textoDias(l.dias, l.dia_inteiro) || ''}${l.das && l.ate ? `, ${l.das}–${l.ate}` : ''}`;
    return (
      <div className="yem">
        <dl className="yeh">
          <dt>De</dt><dd>{REMETENTE}</dd>
          <dt>Assunto</dt><dd>[Mobs2] {proibida ? 'Entrada em área proibida' : 'Saída de área de operação'} · <span className="yv">{ativo}</span></dd>
        </dl>
        <div className="yeb">
          <p style={{ margin: 0 }}><span className="yv">{ativo}</span>, com <span className="yv">{mot}</span>, {proibida ? 'entrou na área' : 'saiu da área'} <span className="yv">{nome}</span> às <span className="yv">{PREVIA.entrada}</span>, na rota <span className="yv">{PREVIA.rota}</span>, e passou dos <span className="yv">{tol}</span> de tolerância.</p>
          <p style={{ margin: 0 }}>Regra do <span className="yv">{`lote ${loteN}${l.nome ? ` · ${l.nome}` : ''}`}</span>: <span className="yv">{regra}</span>. Violação <span className="yv">{PREVIA.violacao}</span> aberta pra tratativa.</p>
          <span className="bt p t01-ver-ao-vivo" style={{ alignSelf: 'flex-start' }}>Ver no Ao vivo</span>
        </div>
      </div>
    );
  }
  return (
    <div className="ywa">
      <span className="ywh">{`Como chega · template ${TEMPLATE}, aprovado pela Meta`}</span>
      <div className="ywb">
        <p><b>{`Alerta Mobs2 · ${proibida ? 'Entrada em área proibida' : 'Saída de área de operação'}`}</b></p>
        <p><span className="yv">{ativo}</span>, com <span className="yv">{mot}</span>, {proibida ? 'entrou na área' : 'saiu da área'} <span className="yv">{nome}</span> às <span className="yv">{PREVIA.entrada}</span>.</p>
        <p>Passou dos <span className="yv">{tol}</span> de tolerância do <span className="yv">{`lote ${loteN}`}</span>.</p>
        <span className="ytm">{PREVIA.envio}</span>
        <span className="ywc">Ver no Ao vivo</span>
      </div>
    </div>
  );
}

export default function Passo3({ f, set, caso }) {
  const e = f.envio;
  const naoAtivado = whatsappNaoAtivado(caso);
  const muda = (m) => set({ envio: { ...e, ...m } });
  const mudaQuando = (m) => muda({ quando: { ...e.quando, ...m } });
  const salvaPessoa = (dados) => {
    const form = e.formulario;
    if (form?.id) muda({ pessoas: e.pessoas.map((p) => (p.id === form.id ? { ...p, ...dados, optin: dados.telefone && dados.telefone !== p.telefone ? 'pendente' : p.optin } : p)), formulario: null });
    else muda({ pessoas: [...e.pessoas, { id: `novo-${e.pessoas.length + 1}-${Date.now() % 1000}`, ...dados, optin: dados.telefone ? 'pendente' : null }], formulario: null });
  };
  const esc = e.quando.escalonar || {};
  return (
    <div className="t01-p3">
      <div className="t01-p3-esq">
        <span className="ysh">Canais</span>
        <div className="ysw">
          <div className="ysr">
            <span className="yst" style={naoAtivado ? { color: 'var(--subtle-foreground)' } : undefined}>
              <span>WhatsApp</span>
              <small className="hl">{naoAtivado ? 'Ainda não ativado na conta. Os alertas saem por e-mail.' : `Template ${TEMPLATE}`}</small>
            </span>
            <Interruptor ligado={!naoAtivado && e.whatsapp} desligado={naoAtivado} rotulo="WhatsApp" aoMudar={(v) => muda({ whatsapp: v })} />
          </div>
          <div className="ysr">
            <span className="yst"><span>E-mail</span><small className="hl">{`Remetente ${REMETENTE}`}</small></span>
            <Interruptor ligado={e.email} rotulo="E-mail" aoMudar={(v) => muda({ email: v })} />
          </div>
        </div>
        <span className="ysh" style={{ marginTop: 8 }}>
          Destinatários<small>{e.pessoas.length}</small><span className="sp" />
          <button type="button" className="bt s sm lead nar" onClick={() => muda({ formulario: { id: null } })}><Icone de={Plus} />Adicionar destinatário</button>
        </span>
        {e.pessoas.length ? (
          <div className="yds">
            {e.pessoas.map((p) => {
              const et = etiquetaDoDestinatario(p);
              return (
                <div key={p.id} className="ydr">
                  <span className="av">{iniciais(p.nome)}</span>
                  <span className="yat"><span>{p.nome}</span><Contato p={p} /></span>
                  {et ? <span className={`tgx ${et.cls}`}>{et.txt}</span> : null}
                  <span className="yx">
                    <button type="button" className="bt g io sm" aria-label={`Editar ${p.nome}`} onClick={() => muda({ formulario: { id: p.id } })}><Icone de={Pencil} /></button>
                    <button type="button" className="bt g io sm" aria-label={`Remover ${p.nome}`} onClick={() => muda({ pessoas: e.pessoas.filter((x) => x.id !== p.id) })}><Icone de={Trash2} /></button>
                  </span>
                </div>
              );
            })}
          </div>
        ) : !e.formulario ? (
          <div className="yds">
            <div className="sx" style={{ padding: 'var(--space-5) var(--space-4)' }}>
              <b>Nenhum destinatário</b>
              <span>Adicione ao menos uma pessoa pro alerta sair.</span>
              <button type="button" className="bt s sm lead nar" style={{ marginTop: 4 }} onClick={() => muda({ formulario: { id: null } })}><Icone de={Plus} />Adicionar destinatário</button>
            </div>
          </div>
        ) : null}
        {e.formulario ? (
          <Formulario key={e.formulario.id || 'novo'} inicial={e.pessoas.find((p) => p.id === e.formulario.id)}
            aoCancelar={() => muda({ formulario: null })} aoSalvar={salvaPessoa} />
        ) : null}
        <span className="ysh" style={{ marginTop: 8 }}>Quando enviar</span>
        <div className="ysw">
          <div className="ysr">
            <span className="yst"><span>Abertura da infração</span><small className="hl">Depois que a tolerância do lote vence, nunca na borda</small></span>
            <Interruptor ligado={e.quando.abertura} rotulo="Abertura da infração" aoMudar={(v) => mudaQuando({ abertura: v })} />
          </div>
          <div className="ysr">
            <span className="yst"><span>Encerramento</span><small className="hl">Quando o ativo sai da área, com a duração</small></span>
            <Interruptor ligado={e.quando.encerramento} rotulo="Encerramento" aoMudar={(v) => mudaQuando({ encerramento: v })} />
          </div>
          <div className="ysr">
            <span className="yst"><span>{`Escalonar se passar de ${Math.round((esc.depois_de_s ?? 1800) / 60)} min`}</span><small className="hl">{`Reenvia pra ${nomeDaLista(esc.lista || 'gestores-de-frota')} com a infração ainda aberta`}</small></span>
            <Interruptor ligado={!!esc.ligado} rotulo={`Escalonar se passar de ${Math.round((esc.depois_de_s ?? 1800) / 60)} min`} aoMudar={(v) => mudaQuando({ escalonar: { ...esc, ligado: v } })} />
          </div>
        </div>
        <div className="f" style={{ width: '100%' }}>
          <span className="fh" id="t01-agrupar-rot">Agrupar repetições</span>
          <Radios rotulo="Agrupar repetições" valor={e.quando.agrupar_repeticoes_s} aoMudar={(v) => mudaQuando({ agrupar_repeticoes_s: v })}
            opcoes={AGRUPAR.map((s) => ({ valor: s, rotulo: s == null ? 'Não agrupar' : `${s / 60} min` }))} />
          <span className="hl">Mesmo ativo na mesma área: o que se repete na janela vira uma mensagem só, com a contagem.</span>
        </div>
      </div>
      <div className="t01-p3-dir">
        <span className="ysh">Prévia<span className="sp" />
          <Alternador rotulo="Prévia" colunas={false} valor={e.previa} aoMudar={(v) => muda({ previa: v })}
            opcoes={[{ valor: 'whatsapp', rotulo: 'WhatsApp' }, { valor: 'email', rotulo: 'E-mail' }]} />
        </span>
        <Previa canal={e.previa} uso={f.uso} nome={f.nome} lote={f.lotes[0]} />
        {e.previa === 'whatsapp' ? (
          <span className="hl" style={{ display: 'flex', gap: 6 }}><Icone de={Info} t={14} style={{ marginTop: 1, flex: 'none', color: 'var(--muted-foreground)' }} /><span>O WhatsApp só aceita template aprovado: muda só o que está em destaque, por isso o texto não se edita aqui.</span></span>
        ) : null}
      </div>
    </div>
  );
}

export function bloqueioDoPasso3(f, caso) {
  const e = f.envio;
  const wpp = e.whatsapp && !whatsappNaoAtivado(caso);
  if (!wpp && !e.email) return 'Ligue ao menos um canal';
  if (!e.pessoas.length) return 'Adicione ao menos um destinatário';
  return null;
}
