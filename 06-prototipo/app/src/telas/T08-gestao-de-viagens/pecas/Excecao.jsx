// As três ações de exceção (folha 09, modal md de 720, com o aviso em cima e o rodapé que diz o que fazem, C-142):
// Corrigir km realizado (T08-03, R5), Justificar não-entrega (T08-04, R6) e Cancelar viagem (T08-06, R8, C-45).
// O botão principal espera o que é obrigatório e diz o que falta (P7); salvo, carrega um instante, fecha e a tela já
// mostra o que mudou. Cancelar, Voltar, o X e o Esc fecham; com alteração, o Sair sem salvar (C-53). A camada fica
// sempre montada (aberto false quando fechada); o formulário nasce do rascunho do caso e se refaz ao abrir.
import { useEffect, useId, useState } from 'react';
import { CircleAlert, CircleX, Camera, LoaderCircle } from 'lucide-react';
import { Modal, SairSemSalvar } from '../../../ds/Camadas.jsx';
import { CampoEscolha } from '../../../ds/Campos.jsx';
import Icone from '../../../ds/Icone.jsx';
import { useDica } from '../../../ds/Dica.jsx';
import { numero, km as fKm, dataCurta, ativo, pessoa, MEIA } from '../../../dados/formatos.js';
import { esperaDeGerar } from '../../../simulacao/baixar.js';
import {
  casoDaAcao, subtituloDaViagem, nomeDaUo, aFazer, naoEntregaDa, nomeDoMotivo, MOTIVOS_DE_NAO_ENTREGA, MOTIVOS, fotosDaParada,
} from '../dados.js';

// o campo de número com a unidade (folha 08): 280 de largura, como o quadro; o erro aparece ao sair do campo
function CampoKm({ valor, aoMudar, aoSair, erro, ajuda }) {
  const id = useId();
  const [foco, setFoco] = useState(false);
  return (
    <div className="f">
      <label className="fh" htmlFor={id}>Km realizado<span className="rq">*</span></label>
      <div className={`in t08-in-km${foco ? ' fc' : ''}${erro ? ' er' : ''}`} onPointerDown={(e) => { if (e.target === e.currentTarget) { e.preventDefault(); document.getElementById(id)?.focus(); } }}>
        <input id={id} type="text" inputMode="decimal" className="in-campo-texto tab-num" value={valor} aria-required="true" aria-invalid={!!erro || undefined}
          onFocus={() => setFoco(true)} onBlur={() => { setFoco(false); aoSair?.(); }} onChange={(e) => aoMudar(e.target.value)} />
        <span className="u">km</span>
      </div>
      {erro ? <span className="hl er" role="alert"><Icone de={CircleX} t={14} />{erro}</span> : <span className="hl">{ajuda}</span>}
    </div>
  );
}
// a justificativa: o texto longo de 72 do quadro, sem contador
function CampoJustificativa({ valor, aoMudar, erro, ajuda }) {
  const id = useId();
  return (
    <div className="f" style={{ width: '100%' }}>
      <label className="fh" htmlFor={id}>Justificativa<span className="rq">*</span></label>
      <textarea id={id} className={`in ta t08-ta${erro ? ' er' : ''}`} value={valor} aria-required="true" aria-invalid={!!erro || undefined} onChange={(e) => aoMudar(e.target.value)} />
      {erro ? <span className="hl er" role="alert"><Icone de={CircleX} t={14} />{erro}</span> : <span className="hl">{ajuda}</span>}
    </div>
  );
}
// o botão principal: bloqueado diz o que falta (P7); carregando, o spinner no meio e a largura igual (folha 07)
function BotaoPrincipal({ rotulo, bloqueio, salvando, aoClicar, perigo = false }) {
  const dica = useDica(bloqueio || '');
  return (
    <button type="button" className={`bt ${perigo ? 'dg' : 'p'}${bloqueio ? ' ds' : ''}${salvando ? ' ld ctr' : ''}`} aria-disabled={bloqueio || salvando ? 'true' : undefined}
      aria-busy={salvando || undefined} onClick={aoClicar} {...(bloqueio ? dica : {})}>
      <span className="lbl">{rotulo}</span>
      {salvando ? <Icone de={LoaderCircle} className="spin" /> : null}
    </button>
  );
}
function useSairSemSalvar(alterado, fecha) {
  const [pergunta, setPergunta] = useState(false);
  const tenta = () => { if (alterado) setPergunta(true); else fecha(); };
  const sai = () => { setPergunta(false); fecha(); };
  return { pergunta, tenta, sai, continua: () => setPergunta(false) };
}

// ---------- Corrigir km realizado (T08-03) ----------
const KM_VALIDO = /^\d{1,4}([.,]\d)?$/;
const lerKm = (s) => (KM_VALIDO.test(s.trim()) ? Number(s.trim().replace(',', '.')) : null);
export function CorrigirKm({ v, aberto, aoFechar, aoSalvar }) {
  const inicial = () => { const r = v ? casoDaAcao('corrigir_km', v.id)?.rascunho : null; return { km: r?.km != null ? numero(r.km, 1) : '', just: r?.justificativa ?? '' }; };
  const [f, setF] = useState(inicial);
  const [base, setBase] = useState(inicial);
  const [erros, setErros] = useState({});
  const [salvando, setSalvando] = useState(false);
  useEffect(() => { if (aberto) { const i = inicial(); setF(i); setBase(i); setErros({}); setSalvando(false); } }, [aberto, v?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const kmLido = lerKm(f.km);
  const kmInvalido = f.km.trim() !== '' && (kmLido == null || kmLido <= 0);
  const falta = [f.km.trim() === '' ? 'km' : null, f.just.trim() === '' ? 'just' : null].filter(Boolean);
  const bloqueio = falta.length === 2 ? 'Preencha o km realizado e a justificativa' : falta[0] === 'km' ? 'Preencha o km realizado' : kmInvalido ? 'Corrija o km realizado' : falta[0] === 'just' ? 'Escreva a justificativa' : null;
  const alterado = f.km !== base.km || f.just !== base.just;
  const sss = useSairSemSalvar(alterado, aoFechar);
  const salva = async () => {
    if (salvando) return;
    if (bloqueio) { setErros({ km: f.km.trim() === '' ? 'Preencha o km realizado.' : kmInvalido ? 'Km com até uma casa decimal, como 98,6.' : null, just: f.just.trim() === '' ? 'Escreva a justificativa.' : null }); return; }
    setSalvando(true);
    await esperaDeGerar();
    aoSalvar(kmLido, f.just.trim());
  };
  return (
    <>
      <Modal aberto={aberto} aoFechar={() => sss.tenta()} titulo="Corrigir km realizado" subtitulo={v ? subtituloDaViagem(v) : ''} tamanho="md" classe="t08-modal"
        rodape={(
          <>
            <span className="hl">* obrigatório</span>
            <span className="sp" />
            <button type="button" className="bt s" onClick={() => sss.tenta()}>Cancelar</button>
            <BotaoPrincipal rotulo="Salvar correção" bloqueio={bloqueio} salvando={salvando} aoClicar={salva} />
          </>
        )}>
        {v ? (
          <>
            <div className="bn wrn"><Icone de={CircleAlert} /><span className="bc"><span>Ação de exceção: pede permissão própria e guarda quem corrigiu, quando e o valor anterior.</span></span></div>
            <CampoKm valor={f.km} aoMudar={(x) => { setF((o) => ({ ...o, km: x })); setErros((e) => ({ ...e, km: null })); }}
              aoSair={() => setErros((e) => ({ ...e, km: kmInvalido ? 'Km com até uma casa decimal, como 98,6.' : null }))}
              erro={erros.km} ajuda={`Telemetria: ${fKm(v.realizado?.km)}. Previsto: ${fKm(v.previsto?.km)}.`} />
            <CampoJustificativa valor={f.just} aoMudar={(x) => { setF((o) => ({ ...o, just: x })); setErros((e) => ({ ...e, just: null })); }} erro={erros.just} ajuda="Aparece no histórico da viagem e no Log." />
          </>
        ) : null}
      </Modal>
      <SairSemSalvar aberto={sss.pergunta} aoContinuar={sss.continua} aoSair={sss.sai} />
    </>
  );
}

// ---------- Justificar não-entrega (T08-04) ----------
export function JustificarNaoEntrega({ v, parada, aberto, aoFechar, aoSalvar, aoVerFachada }) {
  const p = v ? (v.paradas || []).find((x) => x.numero === parada) : null;
  const e = naoEntregaDa(p);
  const inicial = () => {
    const r = v && p ? casoDaAcao('justificar_nao_entrega', v.id, p.numero)?.rascunho : null;
    return { motivo: r?.motivo ?? e?.justificativa?.motivo ?? e?.motivo ?? null, just: r?.justificativa ?? e?.justificativa?.texto ?? '' };
  };
  const [f, setF] = useState(inicial);
  const [base, setBase] = useState(inicial);
  const [erros, setErros] = useState({});
  const [salvando, setSalvando] = useState(false);
  useEffect(() => { if (aberto) { const i = inicial(); setF(i); setBase(i); setErros({}); setSalvando(false); } }, [aberto, v?.id, parada]); // eslint-disable-line react-hooks/exhaustive-deps
  const bloqueio = !f.motivo && !f.just.trim() ? 'Escolha o motivo e escreva a justificativa' : !f.motivo ? 'Escolha o motivo' : !f.just.trim() ? 'Escreva a justificativa' : null;
  const alterado = f.motivo !== base.motivo || f.just !== base.just;
  const sss = useSairSemSalvar(alterado, aoFechar);
  const fachada = v && p ? fotosDaParada(v, p.numero).find((x) => x.f.tipo === 'fachada') : null;
  const salva = async () => {
    if (salvando) return;
    if (bloqueio) { setErros({ motivo: !f.motivo ? 'Escolha o motivo.' : null, just: !f.just.trim() ? 'Escreva a justificativa.' : null }); return; }
    setSalvando(true);
    await esperaDeGerar();
    aoSalvar(f.motivo, f.just.trim());
  };
  const subtitulo = v && p ? `${v.rota} · ${dataCurta(v.dia)} · parada ${p.numero}${p.local ? ` · ${p.local}` : ''}` : '';
  return (
    <>
      <Modal aberto={aberto} aoFechar={() => sss.tenta()} titulo="Justificar não-entrega" subtitulo={subtitulo} tamanho="md" classe="t08-modal"
        rodape={(
          <>
            <span className="hl">* obrigatório</span>
            <span className="sp" />
            <button type="button" className="bt s" onClick={() => sss.tenta()}>Cancelar</button>
            <BotaoPrincipal rotulo="Salvar justificativa" bloqueio={bloqueio} salvando={salvando} aoClicar={salva} />
          </>
        )}>
        {p ? (
          <>
            <div className="bn wrn"><Icone de={CircleAlert} /><span className="bc"><span>Ação de exceção: pede permissão própria e guarda quem justificou, quando e o motivo que o funcionário escolheu.</span></span></div>
            <dl className="kvl t08-kvl-136">
              <dt>Pedido</dt>
              <dd>{`${e?.pedido || MEIA}${e?.volumes ? ` · ${e.volumes} ${e.volumes === 1 ? 'volume' : 'volumes'}` : ''}`}</dd>
              <dt>Motivo do funcionário</dt>
              <dd>
                {`${nomeDoMotivo(e?.motivo) || MEIA}${e?.registro ? ` · ${e.registro}` : ''}`}
                {fachada ? <>{' '}<button type="button" className="lk t08-lk t08-lk-icone" onClick={() => aoVerFachada(fachada)}><Icone de={Camera} t={14} />Ver foto da fachada</button></> : null}
              </dd>
            </dl>
            <CampoEscolha rotulo="Motivo" obrigatorio valor={f.motivo} erro={erros.motivo}
              aoMudar={(x) => { setF((o) => ({ ...o, motivo: x })); setErros((er) => ({ ...er, motivo: null })); }}
              opcoes={MOTIVOS_DE_NAO_ENTREGA.map((m) => ({ valor: m.id, rotulo: m.nome }))}
              ajuda="Do grupo Não-entrega, em Parâmetros → Motivos. Trocar o motivo também fica no Log." />
            <CampoJustificativa valor={f.just} aoMudar={(x) => { setF((o) => ({ ...o, just: x })); setErros((er) => ({ ...er, just: null })); }} erro={erros.just}
              ajuda="Aparece no histórico da viagem, no relatório Resultado das entregas e no Log." />
          </>
        ) : null}
      </Modal>
      <SairSemSalvar aberto={sss.pergunta} aoContinuar={sss.continua} aoSair={sss.sai} />
    </>
  );
}

// ---------- Cancelar viagem (T08-06): sem desfazer; o botão de sair é Voltar, pra não ter dois Cancelar ----------
export function CancelarViagem({ v, aberto, aoFechar, aoConfirmar }) {
  const inicial = () => ({ just: v ? casoDaAcao('cancelar_viagem', v.id)?.rascunho?.justificativa ?? '' : '' });
  const [f, setF] = useState(inicial);
  const [base, setBase] = useState(inicial);
  const [erro, setErro] = useState(null);
  const [salvando, setSalvando] = useState(false);
  useEffect(() => { if (aberto) { const i = inicial(); setF(i); setBase(i); setErro(null); setSalvando(false); } }, [aberto, v?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const bloqueio = !f.just.trim() ? 'Escreva a justificativa' : null;
  const sss = useSairSemSalvar(f.just !== base.just, aoFechar);
  const pend = v ? aFazer(v) ?? 0 : 0;
  const feitas = v?.entregas?.feitas ?? 0;
  const confirma = async () => {
    if (salvando) return;
    if (bloqueio) { setErro('Escreva a justificativa.'); return; }
    setSalvando(true);
    await esperaDeGerar();
    aoConfirmar(f.just.trim());
  };
  const motivo = MOTIVOS['rota-cancelada-pela-torre']?.nome ?? MEIA;
  const quantas = pend === 1 ? 'A entrega que falta fecha como não entregue' : `As ${pend} entregas fecham como não entregue`;
  return (
    <>
      <Modal aberto={aberto} aoFechar={() => sss.tenta()} titulo="Cancelar viagem" subtitulo={v ? `${v.rota} · ${dataCurta(v.dia)} · ${ativo(v.veiculo)} · ${pessoa(v.motorista)}` : ''} tamanho="md" classe="t08-modal"
        rodape={(
          <>
            <span className="hl">* obrigatório</span>
            <span className="sp" />
            <button type="button" className="bt s" onClick={() => sss.tenta()}>Voltar</button>
            <BotaoPrincipal rotulo="Cancelar viagem" bloqueio={bloqueio} salvando={salvando} aoClicar={confirma} perigo />
          </>
        )}>
        {v ? (
          <>
            <div className="bn dst"><Icone de={CircleX} /><span className="bc"><b>Não dá pra desfazer.</b><span>{`${quantas}, com o motivo ${motivo}, e o app do funcionário recebe a viagem cancelada.`}</span></span></div>
            <dl className="kvl t08-kvl-136">
              <dt>Saída prevista</dt><dd>{`${v.previsto?.saida_uo || MEIA} · ${nomeDaUo(v.uo)}`}</dd>
              <dt>Entregas</dt><dd>{`${pend} ${pend === 1 ? 'pendente' : 'pendentes'} · ${feitas === 0 ? 'nenhuma feita' : `${feitas} ${feitas === 1 ? 'feita' : 'feitas'}`}`}</dd>
              <dt>Motivo</dt><dd>{motivo} <span className="t08-apagado">· de Parâmetros → Motivos, só a torre usa</span></dd>
            </dl>
            <CampoJustificativa valor={f.just} aoMudar={(x) => { setF({ just: x }); setErro(null); }} erro={erro} ajuda="Aparece no histórico da viagem, no relatório Resultado das entregas e no Log." />
          </>
        ) : null}
      </Modal>
      <SairSemSalvar aberto={sss.pergunta} aoContinuar={sss.continua} aoSair={sss.sai} />
    </>
  );
}
