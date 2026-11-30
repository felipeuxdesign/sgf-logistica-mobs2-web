// Os passos 2 e 3 do assistente (T02-06 e T02-07) e a lista de escolha da T02.
// Passo 2 · Recorrência (R8): fixa ou dia único em cartão de opção, os dias, a vigência e o horário; o quadro da direita
// diz quando sai a próxima escala. Passo 3 · Previsão (R9): o modelo da roteirização, só leitura; o motorista com a
// sugestão no próprio select (folha 15); o km calculado ou informado; o custo, km vezes o custo por km do modelo.
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Info, CircleX } from 'lucide-react';
import Icone from '../../ds/Icone.jsx';
import Ancorado from '../../ds/Ancorado.jsx';
import { Campo } from '../../ds/Campos.jsx';
import { Opcoes } from '../../ds/Lista.jsx';
import { usePresenca } from '../../ds/presenca.js';
import { MEIA, numero, dinheiro, bate } from '../../dados/formatos.js';
import { CampoHoraT02, CampoDiaT02 } from './campos.jsx';
import { DIAS, ROTULO_DIA, proximaEscala, linhaBase, MOTORISTAS, AUXILIARES } from './dados.js';

// a lista de escolha única (folha 08): o campo com o valor e a seta; a lista da largura do campo, com busca acima de 7
export function SelectT02({ rotulo, obrigatorio, ajuda, valor, aoMudar, opcoes, placeholder = 'Escolha', largura, erro }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  const txt = opcoes.find((o) => o.valor === valor)?.rotulo;
  return (
    <Campo rotulo={rotulo} obrigatorio={obrigatorio} ajuda={ajuda} largura={largura} erro={erro}>
      <button ref={ref} type="button" className={`in in-bt${aberto ? ' fc' : ''}${erro ? ' er' : ''}`} aria-haspopup="listbox" aria-expanded={aberto}
        aria-label={`${rotulo}: ${txt || placeholder}`} onClick={() => setAberto((v) => !v)}>
        <span>{txt || <span className="pl">{placeholder}</span>}</span>
        <Icone de={ChevronDown} />
      </button>
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="pop" largura={Math.max(ref.current?.offsetWidth || 220, 220)} rotulo={rotulo}>
        <Opcoes titulo={null} tipo="unica" opcoes={opcoes} valor={valor} aoMudar={aoMudar} aoFechar={() => setAberto(false)} semRodape />
      </Ancorado>
    </Campo>
  );
}

// ---------- Passo 2 · Recorrência ----------
function CartaoDeOpcao({ on, titulo, texto, aoClicar }) {
  return (
    <button type="button" role="radio" aria-checked={on} className={`oc t02-oc${on ? ' on' : ''}`} onClick={aoClicar}>
      <span className="t02-oc-txt"><b style={on ? { color: 'var(--primary)' } : undefined}>{titulo}</b><span className="hl">{texto}</span></span>
    </button>
  );
}

export function Passo2({ v, muda, seq, res, edicao }) {
  const prox = proximaEscala({ programacao: v.programacao, dias: v.dias, desde: v.desde, ate: v.ate, data: v.data });
  const ultimo = seq.length ? seq[seq.length - 1] : null;
  const horaUlt = ultimo ? res.porId[ultimo.id]?.hora : null;
  const erroFim = v.fim && v.inicio && v.fim <= v.inicio ? 'O fim vem depois do início' : null;
  const erroAte = v.ate && v.desde && v.ate < v.desde ? 'A data final vem depois da inicial' : null;
  const marcaDia = (d) => muda({ dias: v.dias.includes(d) ? v.dias.filter((x) => x !== d) : DIAS.filter((x) => x === d || v.dias.includes(x)) });
  return (
    <div className="t02-p2">
      <div className="t02-p2-campos">
        <div className="f" style={{ width: '100%' }} role="radiogroup" aria-label="Programação">
          <span className="fh">Programação<span className="rq">*</span></span>
          <div className="t02-oc-par">
            <CartaoDeOpcao on={v.programacao === 'dia_unico'} titulo="Dia único" texto="Padrão de rota nova. Vira escala da data ao salvar." aoClicar={() => muda({ programacao: 'dia_unico' })} />
            <CartaoDeOpcao on={v.programacao === 'fixa'} titulo="Fixa" texto="Gera a escala nos dias marcados, na véspera às 18h." aoClicar={() => muda({ programacao: 'fixa' })} />
          </div>
        </div>
        {v.programacao === 'fixa' ? (
          <>
            <div className="f" style={{ width: '100%' }} role="group" aria-label="Dias da semana">
              <span className="fh">Dias da semana<span className="rq">*</span></span>
              <div className="t02-dias">
                {DIAS.map((d) => (
                  <button key={d} type="button" role="checkbox" aria-checked={v.dias.includes(d)} className={`tch${v.dias.includes(d) ? ' on' : ''}`} onClick={() => marcaDia(d)}>{ROTULO_DIA[d]}</button>
                ))}
              </div>
            </div>
            <div className="t02-par">
              <CampoDiaT02 rotulo="Vigente a partir de" obrigatorio valor={v.desde} aoMudar={(x) => muda({ desde: x })} />
              <CampoDiaT02 rotulo="Até" valor={v.ate} aoMudar={(x) => muda({ ate: x })} placeholder="Sem data de fim" erro={erroAte} />
            </div>
          </>
        ) : (
          <div className="t02-par">
            <CampoDiaT02 rotulo="Data" obrigatorio valor={v.data} aoMudar={(x) => muda({ data: x })} />
          </div>
        )}
        <div className="t02-par">
          <CampoHoraT02 rotulo="Início" obrigatorio valor={v.inicio} aoMudar={(x) => muda({ inicio: x })} ajuda="Saída da unidade organizacional. Os horários dos locais partem daqui." />
          <CampoHoraT02 rotulo="Fim" obrigatorio valor={v.fim} aoMudar={(x) => muda({ fim: x })} ajuda={erroFim ? null : 'Retorno limite à unidade organizacional.'} erro={erroFim} />
        </div>
      </div>
      <div className="t02-p2-lado">
        <span className="ysh">O que muda na Programação do dia</span>
        <dl className="kvl t02-kvl">
          <dt>Próxima escala</dt><dd>{prox ? prox.texto : MEIA}</dd>
          {v.programacao === 'fixa' ? <><dt>Escalas por semana</dt><dd>{v.dias.length ? numero(v.dias.length) : MEIA}</dd></> : null}
          <dt>Último local</dt><dd>{ultimo ? `${seq.length} · ${ultimo.cliente}, às ${horaUlt || MEIA}` : MEIA}</dd>
        </dl>
        {edicao ? (
          <div className="bn inf sb">
            <Icone de={Info} />
            <span className="bc"><b>Mudança vale da próxima escala em diante</b><span>A escala de hoje, já publicada, segue como está. A de amanhã sai na véspera com a recorrência nova.</span></span>
          </div>
        ) : null}
      </div>
    </div>
  );
}

// ---------- Passo 3 · Previsão ----------
// o motorista previsto: a lista de escolha com busca e a sugestão no próprio select, presa embaixo do campo e passando
// da borda do modal (o quadro); ↑ ↓ navegam, Enter escolhe, Esc fecha. O rodapé só conta: a dica do teclado fica na
// descrição do campo, pro leitor de tela (P15, 02/12)
function MotoristaPrevisto({ valor, aoMudar, sugestao, identificador, abertoInicial = false, erro }) {
  const [aberto, setAberto] = useState(abertoInicial);
  const [busca, setBusca] = useState('');
  const [kb, setKb] = useState(0);
  const caixa = useRef(null);
  const input = useRef(null);
  const id = useId();
  const p = usePresenca(aberto);
  const todos = useMemo(() => {
    if (sugestao) return [...sugestao.sugeridos, ...sugestao.naoServem];
    return MOTORISTAS.map((m) => ({ valor: m.matricula, rotulo: `${m.matricula} - ${m.nome}`, motivo: null }));
  }, [sugestao]);
  const filtra = (l) => l.filter((o) => bate(o.rotulo, busca));
  const sug = sugestao ? filtra(sugestao.sugeridos) : filtra(todos);
  const nao = sugestao ? filtra(sugestao.naoServem) : [];
  const navegaveis = sug;
  const escolhido = todos.find((o) => o.valor === valor);
  useEffect(() => { if (!aberto) { setBusca(''); setKb(0); } }, [aberto]);
  useEffect(() => {
    if (!aberto) return undefined;
    const fora = (e) => { if (!caixa.current?.contains(e.target)) setAberto(false); };
    const tecla = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setAberto(false); } };
    document.addEventListener('pointerdown', fora, true);
    document.addEventListener('keydown', tecla, true);
    return () => { document.removeEventListener('pointerdown', fora, true); document.removeEventListener('keydown', tecla, true); };
  }, [aberto]);
  const escolhe = (o) => { if (o.desligado) return; aoMudar(o.valor); setAberto(false); };
  const tecla = (e) => {
    if (!aberto && (e.key === 'ArrowDown' || e.key === 'Enter')) { e.preventDefault(); setAberto(true); return; }
    if (!aberto) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setKb((k) => Math.min(navegaveis.length - 1, k + 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setKb((k) => Math.max(0, k - 1)); }
    if (e.key === 'Enter') { e.preventDefault(); if (navegaveis[kb]) escolhe(navegaveis[kb]); }
  };
  const total = sugestao ? MOTORISTAS.length : todos.length;
  return (
    <div ref={caixa} style={{ position: 'relative' }}>
      <div className="f" style={{ width: '100%' }}>
        <label className="fh" htmlFor={id}>Funcionário previsto<span className="rq">*</span></label>
        <div className={`in t02-motorista-campo${aberto ? ' fc' : ''}${erro && !valor ? ' er' : ''}`} onClick={() => { setAberto(true); input.current?.focus(); }}>
          <input ref={input} id={id} type="text" className="in-campo-texto" role="combobox" aria-expanded={aberto} aria-controls={`${id}-lista`} aria-autocomplete="list"
            aria-required="true" aria-describedby={`${id}-teclado`} placeholder="Escolha ou busque o funcionário" value={aberto ? busca : (escolhido?.rotulo || '')}
            onChange={(e) => { setBusca(e.target.value); setKb(0); setAberto(true); }} onFocus={() => setAberto(true)} onKeyDown={tecla} />
          <Icone de={aberto ? ChevronUp : ChevronDown} />
        </div>
        {erro && !valor && !aberto ? <span className="hl er" role="alert"><Icone de={CircleX} t={14} />{erro}</span> : null}
        {escolhido?.motivo && !aberto ? <span className="hl">{escolhido.motivo}</span> : null}
        <span id={`${id}-teclado`} className="ocultar-leitor">Digite pra buscar pela matrícula ou pelo nome. As setas andam nas opções, o Enter escolhe e o Esc fecha.</span>
      </div>
      {p.montado ? (
        <div ref={p.ref} data-estado={p.estado} id={`${id}-lista`} className="lb cam-pop t02-lista-motorista" role="listbox" aria-label="Funcionário previsto">
          {!sug.length && !nao.length ? <div className="le">Nenhum funcionário com “{busca}”. Confira a matrícula ou o nome.</div> : null}
          {sug.length ? (
            <>
              {sugestao ? <div className="zgh">Sugeridos pra {identificador}</div> : null}
              {sug.map((o, i) => (
                <div key={o.valor} role="option" aria-selected={o.valor === valor} className={`li two${i === kb ? ' hv' : ''}${o.valor === valor ? ' sel' : ''}`}
                  onMouseEnter={() => setKb(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => escolhe(o)}>
                  <span className="zlt"><span>{o.rotulo}</span>{o.motivo ? <small>{o.motivo}</small> : null}</span>
                </div>
              ))}
            </>
          ) : null}
          {nao.length ? (
            <>
              <div className="t02-lista-sep" />
              <div className="zgh">Não servem pra esta rota</div>
              {nao.map((o) => (
                <div key={o.valor} role="option" aria-disabled="true" aria-selected={false} className="li two ds" onMouseDown={(e) => e.preventDefault()}>
                  <span className="zlt"><span>{o.rotulo}</span><small>{o.motivo}</small></span>
                </div>
              ))}
            </>
          ) : null}
          <div style={{ height: 4 }} />
          <div className="lf tab-num">{sugestao ? `${sugestao.sugeridos.length} sugeridos de ${total} funcionários` : `${total} funcionários`}</div>
        </div>
      ) : null}
    </div>
  );
}

// o km previsto: calculado pelo motor (a sequência do mock); digitar outro valor troca pra informado, que passa a valer;
// apagar volta pro calculado
function KmPrevisto({ calculado, informado, aoMudar, erro }) {
  const id = useId();
  const [foco, setFoco] = useState(false);
  const vale = informado != null && informado !== '';
  const texto = vale ? informado : (calculado != null ? numero(calculado, 1) : '');
  return (
    <div className="f" style={{ width: '100%' }}>
      <label className="fh" htmlFor={id}>Km previsto<span className="rq">*</span><span style={{ marginLeft: 6 }}><span className={`tgx${vale ? ' inf' : ' '}`}>{vale ? 'informado' : 'calculado'}</span></span></label>
      <div className={`in${foco ? ' fc' : ''}${erro ? ' er' : ''}`}>
        <input id={id} type="text" inputMode="decimal" className="in-campo-texto tab-num" value={texto} aria-required="true"
          onFocus={() => setFoco(true)} onBlur={() => setFoco(false)}
          onChange={(e) => {
            const t = e.target.value.replace(/[^\d,]/g, '');
            if (!t) { aoMudar(null); return; }
            if (calculado != null && t === numero(calculado, 1)) { aoMudar(null); return; }
            aoMudar(t);
          }} />
        <span className="u">km</span>
      </div>
      {erro ? <span className="hl er" role="alert"><Icone de={CircleX} t={14} />{erro}</span> : <span className="hl">Calculado pelo motor. Digitar outro valor troca pra informado, que passa a valer.</span>}
    </div>
  );
}

export const kmDoPasso3 = (calculado, informado) => {
  if (informado != null && informado !== '') { const n = Number(String(informado).replace(',', '.')); return Number.isFinite(n) && n > 0 ? n : null; }
  return calculado;
};

export function Passo3({ v, muda, modelo, kmCalculado, sugestao, identificador, listaAberta, tentouSalvar }) {
  const linha = linhaBase(modelo);
  const km = kmDoPasso3(kmCalculado, v.kmInformado);
  const custo = km != null && linha ? Math.round(km * linha.custo_por_km * 100) / 100 : null;
  return (
    <div className="t02-p3">
      <div className="t02-col">
        <div className="f" style={{ width: '100%' }}>
          <span className="fh">Modelo do ativo</span>
          <div className="in ro" aria-readonly="true"><span>{modelo}</span></div>
          <span className="hl">Escolhido na roteirização · custo por km da linha base: {linha ? dinheiro(linha.custo_por_km) : MEIA}.</span>
        </div>
        <MotoristaPrevisto valor={v.motorista} aoMudar={(x) => muda({ motorista: x })} sugestao={sugestao} identificador={identificador} abertoInicial={listaAberta}
          erro={tentouSalvar ? 'Escolha o funcionário' : null} />
      </div>
      <div className="t02-col">
        <KmPrevisto calculado={kmCalculado} informado={v.kmInformado} aoMudar={(x) => muda({ kmInformado: x })} erro={tentouSalvar && km == null ? 'Preencha o km previsto' : null} />
        <div className="f" style={{ width: '100%' }}>
          <span className="fh">Custo previsto</span>
          <div className="in ro" aria-readonly="true"><span>{dinheiro(custo)}</span></div>
          <span className="hl">Km previsto vezes o custo/km do tipo.</span>
        </div>
        <SelectT02 rotulo="Auxiliar previsto" valor={v.auxiliar} aoMudar={(x) => muda({ auxiliar: x })} placeholder="Escolha o auxiliar"
          opcoes={AUXILIARES.map((p) => ({ valor: p.matricula, rotulo: `${p.matricula} - ${p.nome}` }))} />
      </div>
    </div>
  );
}
