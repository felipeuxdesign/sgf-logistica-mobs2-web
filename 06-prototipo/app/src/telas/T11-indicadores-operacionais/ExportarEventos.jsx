// Exportar, da aba Eventos de condução: abre na própria tela o modal do relatório (T12-10), com o período e os recortes da
// aba já preenchidos (C-170, C-76). Datas e horas obrigatórias; até 31 dias (o limite do relatório, relatorios.json). Exportar
// carrega no lugar do ícone, o rodapé diz o que está gerando, baixa a amostra do formato (P-07), fecha e o toast confirma
// (o padrão do T12-06). O véu não fecha; Esc e o X fazem o mesmo que o Cancelar, inclusive interromper (decisões da T12).
import { useEffect, useRef, useState } from 'react';
import { Modal } from '../../ds/Camadas.jsx';
import { CampoData, CampoHora, CampoEscolha, Campo, Alternador } from '../../ds/Campos.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { MOCK } from '../../dados/mock.js';
import { periodo as fPeriodo } from '../../dados/formatos.js';
import { diasEntre } from '../../simulacao/relogio.js';
import { arquivoDaAmostra, baixa, esperaDeGerar } from '../../simulacao/baixar.js';
import { REGIONAIS, TIPOS, UOS_EV, OPCOES_MOTORISTA, nomeUoEv } from './dados.js';
import { BotaoExportar } from './pecas.jsx';

const REL = MOCK.relatorios.relatorios.find((r) => r.id === 'eventos-de-conducao');
const CAMPO = Object.fromEntries(REL.modal.campos.map((c) => [c.id, c]));
const LIMITE = REL.limite.dias;
const FORMATO = (f) => (f === 'excel' ? 'Excel' : 'PDF');

// o formulário nasce do recorte da aba e se refaz a cada vez que o modal abre
const inicial = (recorte) => ({
  di: recorte.periodo?.ini || null, hi: '00:00', df: recorte.periodo?.fim || null, hf: '23:59',
  regional: recorte.regionais, uo: recorte.uo, tipo: recorte.tipos, motorista: recorte.motoristas, formato: REL.modal.formato_no_quadro,
});

export default function ExportarEventos({ aberto, aoFechar, recorte }) {
  const { toast } = useGlobal();
  const [v, setV] = useState(() => inicial(recorte));
  const [gerando, setGerando] = useState(false);
  const vez = useRef(0);
  useEffect(() => {
    if (aberto) setV(inicial(recorte));
    else { vez.current += 1; setGerando(false); }
  }, [aberto]); // eslint-disable-line react-hooks/exhaustive-deps
  // mexer num campo durante a geração interrompe, e o botão volta a Exportar
  const muda = (k) => (x) => { vez.current += 1; setGerando(false); setV((o) => ({ ...o, [k]: x })); };
  const faltaCampo = !v.di || !v.df || !v.hi || !v.hf;
  const invertido = v.di && v.df && v.df < v.di;
  const acima = v.di && v.df && !invertido && diasEntre(v.di, v.df) + 1 > LIMITE;
  const bloqueio = faltaCampo ? 'Preencha as datas e as horas' : invertido ? 'A data final vem depois da inicial' : acima ? `Período acima de ${LIMITE} dias` : null;
  const fecha = () => { vez.current += 1; setGerando(false); aoFechar(); };
  const exporta = async () => {
    if (bloqueio || gerando) return;
    const minha = ++vez.current;
    setGerando(true);
    await esperaDeGerar();
    if (minha !== vez.current) return; // cancelado ou mexido no meio
    baixa(arquivoDaAmostra(REL.id, v.formato));
    setGerando(false);
    aoFechar();
    toast({ titulo: 'Eventos de condução baixados', texto: `${fPeriodo(v.di, v.df)}${v.uo ? ` · ${nomeUoEv(v.uo)}` : ''} · ${FORMATO(v.formato)}` });
  };
  return (
    <Modal aberto={aberto} aoFechar={fecha} titulo={REL.modal.titulo} subtitulo={REL.modal.subtitulo} tamanho="md" classe="t11 t11-exportar"
      rodape={(
        <>
          <span className="hl">* obrigatório</span>
          <span className="sp" />
          {gerando ? <span className="hl" aria-live="polite">Gerando o {FORMATO(v.formato)}</span> : null}
          <button type="button" className="bt s" onClick={fecha}>Cancelar</button>
          <BotaoExportar bloqueio={bloqueio} gerando={gerando} aoClicar={exporta} />
        </>
      )}>
      <div className="t11-grade-2">
        <CampoData rotulo={CAMPO.data_inicial.rotulo} obrigatorio valor={v.di} aoMudar={muda('di')} aceitaFuturo={false} erro={acima ? `Período máximo de ${LIMITE} dias` : null} />
        <CampoHora rotulo={CAMPO.hora_inicial.rotulo} obrigatorio valor={v.hi} aoMudar={muda('hi')} />
      </div>
      <div className="t11-grade-2">
        <CampoData rotulo={CAMPO.data_final.rotulo} obrigatorio valor={v.df} aoMudar={muda('df')} aceitaFuturo={false} erro={invertido ? 'A data final vem depois da inicial' : acima ? `Período máximo de ${LIMITE} dias` : null} />
        <CampoHora rotulo={CAMPO.hora_final.rotulo} obrigatorio valor={v.hf} aoMudar={muda('hf')} />
      </div>
      <div className="t11-grade-2">
        <CampoEscolha rotulo={CAMPO.regional.rotulo} multipla todos={CAMPO.regional.vazio} valor={v.regional} aoMudar={muda('regional')} opcoes={REGIONAIS.map((r) => ({ valor: r.id, rotulo: r.nome }))} />
        <CampoEscolha rotulo={CAMPO.uo.rotulo} todos={CAMPO.uo.vazio} valor={v.uo} aoMudar={muda('uo')} opcoes={UOS_EV.map((u) => ({ valor: u.id, rotulo: u.nome }))} />
      </div>
      <div className="t11-grade-2">
        <CampoEscolha rotulo={CAMPO.tipo_de_evento.rotulo} multipla todos={CAMPO.tipo_de_evento.vazio} ajuda={CAMPO.tipo_de_evento.ajuda} valor={v.tipo} aoMudar={muda('tipo')} opcoes={TIPOS.map((t) => ({ valor: t.id, rotulo: t.nome }))} />
        <CampoEscolha rotulo={CAMPO.motorista.rotulo} multipla todos={CAMPO.motorista.vazio} valor={v.motorista} aoMudar={muda('motorista')} opcoes={OPCOES_MOTORISTA} buscaPlaceholder="Buscar nome ou matrícula" />
      </div>
      <div className="t11-grade-2">
        <Campo rotulo={CAMPO.formato.rotulo}>
          <Alternador rotulo={CAMPO.formato.rotulo} valor={v.formato} aoMudar={muda('formato')} opcoes={REL.formatos.map((f) => ({ valor: f, rotulo: FORMATO(f) }))} />
        </Campo>
        <span />
      </div>
    </Modal>
  );
}
