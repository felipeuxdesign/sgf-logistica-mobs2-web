// Tratar em lote (T09-03): o modal md de 720 com os marcados, um embaixo do outro, e um motivo e uma descrição que valem
// pra todos (R4). Tratar N alertas fica apagado até os dois campos, com o mesmo porquê do detalhe; tratar carrega um
// instante, fecha, os marcados viram tratados e saem da fila, a marcação limpa e a barra de lote sai (decisões, 28/11).
// Cancelar e o X fecham sem tratar; com alteração, o Sair sem salvar (C-53).
import { useEffect, useRef, useState } from 'react';
import { CircleAlert } from 'lucide-react';
import { Modal, SairSemSalvar } from '../../ds/Camadas.jsx';
import { CampoEscolha } from '../../ds/Campos.jsx';
import Icone from '../../ds/Icone.jsx';
import { ativo as fAtivo, pessoa as fPessoa, hora } from '../../dados/formatos.js';
import { A, ICONE_DO_TIPO, CLASSE_SEVERIDADE, nomeSeveridade, tituloDoAlerta } from './dados.js';
import { CampoDescricao, BotaoQueSalva, porqueBloqueia } from './Detalhe.jsx';

const MOTIVOS = A.motivos_de_tratativa.map((m) => ({ valor: m, rotulo: m }));
const junta = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);

// o subtítulo: o ativo e o motorista, quando os marcados são do mesmo; senão, os ativos
function subtituloDoLote(alertas) {
  const ativos = [...new Set(alertas.map((a) => a.ativo))];
  const motoristas = [...new Set(alertas.map((a) => a.motorista).filter(Boolean))];
  if (ativos.length === 1) return motoristas.length === 1 ? `${fAtivo(ativos[0])} · ${fPessoa(motoristas[0])}` : fAtivo(ativos[0]);
  return junta(ativos);
}

export default function Lote({ alertas, aberto, aoFechar, aoTratar, preenchido }) {
  const inicial = () => ({ motivo: preenchido?.motivo ?? null, descricao: preenchido?.descricao ?? '' });
  const [form, setForm] = useState(inicial);
  const [salvando, setSalvando] = useState(false);
  const [perguntando, setPerguntando] = useState(false);
  const [lista, setLista] = useState(alertas);
  const abertoAntes = useRef(aberto);
  useEffect(() => {
    if (aberto && !abertoAntes.current) { setForm(inicial()); setSalvando(false); setPerguntando(false); }
    if (aberto) setLista(alertas);
    abertoAntes.current = aberto;
  }, [aberto]); // eslint-disable-line react-hooks/exhaustive-deps
  const n = lista.length;
  const rotulo = n === 1 ? 'Tratar 1 alerta' : `Tratar ${n} alertas`;
  const sujo = form.motivo !== (preenchido?.motivo ?? null) || form.descricao !== (preenchido?.descricao ?? '');
  const fecha = () => { if (sujo && !salvando) setPerguntando(true); else aoFechar(); };
  const bloqueio = porqueBloqueia(form.motivo, form.descricao);
  const trata = async () => {
    setSalvando(true);
    await aoTratar(lista.map((a) => a.id), form.motivo, form.descricao.trim());
    setSalvando(false);
  };
  return (
    <>
      <Modal aberto={aberto} aoFechar={fecha} titulo={rotulo} subtitulo={n ? subtituloDoLote(lista) : undefined} tamanho="md"
        rodape={(
          <>
            <span className="hl">* obrigatório</span>
            <span className="sp" />
            {bloqueio ? <span className="blk"><Icone de={CircleAlert} t={14} />{bloqueio}</span> : null}
            <button type="button" className="bt s" onClick={fecha}>Cancelar</button>
            <BotaoQueSalva rotulo={rotulo} bloqueio={bloqueio} salvando={salvando} aoClicar={trata} />
          </>
        )}>
        <div className="tw" style={{ padding: 'var(--space-1) var(--space-4)' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {lista.map((a, i) => (
              <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 44, borderBottom: i === n - 1 ? 0 : '1px solid var(--border)', fontSize: 13 }}>
                <Icone de={ICONE_DO_TIPO[a.tipo]} style={{ color: 'var(--muted-foreground)' }} />
                <span style={{ flex: 1 }}>{tituloDoAlerta(a)}</span>
                <span className="hl tab-num">{hora(a.inicio)}</span>
                <span className={`tgx ${CLASSE_SEVERIDADE[a.severidade]}`}><i />{nomeSeveridade(a.severidade)}</span>
              </div>
            ))}
          </div>
        </div>
        <CampoEscolha rotulo="Motivo" obrigatorio valor={form.motivo} aoMudar={(v) => setForm((f) => ({ ...f, motivo: v }))} opcoes={MOTIVOS} placeholder="Escolha o motivo" />
        <CampoDescricao valor={form.descricao} aoMudar={(v) => setForm((f) => ({ ...f, descricao: v }))} altura={72} focoInicial={!!preenchido?.descricao}
          fimDoCampo={<span className="hl">{n === 1 ? 'Vale pro alerta. Fica no Log, com quem tratou e quando.' : `Vale pros ${n} alertas. Fica no Log, com quem tratou e quando.`}</span>} />
      </Modal>
      <SairSemSalvar aberto={perguntando} aoContinuar={() => setPerguntando(false)} aoSair={() => { setPerguntando(false); aoFechar(); }} />
    </>
  );
}
