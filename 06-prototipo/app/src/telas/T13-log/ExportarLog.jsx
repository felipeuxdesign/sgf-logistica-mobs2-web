// T13-01 · Exportar Log de alterações: o modal md de 720, que vem com o recorte da tela (R4). Datas e horas são
// obrigatórias; o formato é PDF ou Excel; o limite continua 90 dias. Exportar carrega, baixa a amostra (P-07), fecha
// e o toast confirma (o padrão do T12-06).
import { useEffect, useState } from 'react';
import { Download, LoaderCircle } from 'lucide-react';
import { Modal } from '../../ds/Camadas.jsx';
import { CampoData, CampoHora, CampoEscolha, Campo, Alternador } from '../../ds/Campos.jsx';
import Icone from '../../ds/Icone.jsx';
import { useDica } from '../../ds/Dica.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { MOCK } from '../../dados/mock.js';
import { periodo as fPeriodo } from '../../dados/formatos.js';
import { diasEntre } from '../../simulacao/relogio.js';
import { arquivoDaAmostra, baixa, esperaDeGerar } from '../../simulacao/baixar.js';

const LOG = MOCK.log;

export default function ExportarLog({ aberto, aoFechar, periodo, modulo, acao, usuario, opcoesUsuario }) {
  const { toast } = useGlobal();
  // o modal existe fechado antes de abrir (a entrada anima, movimento.md · Modal); a cada abertura, vem com o recorte da tela
  const doRecorte = () => ({ di: periodo?.ini || null, hi: '00:00', df: periodo?.fim || null, hf: '23:59', modulo, acao, usuario, formato: 'excel' });
  const [v, setV] = useState(doRecorte);
  const [gerando, setGerando] = useState(false);
  useEffect(() => {
    if (aberto) setV(doRecorte());
    else setGerando(false);
  }, [aberto]); // eslint-disable-line react-hooks/exhaustive-deps
  const muda = (k) => (x) => { setGerando(false); setV((o) => ({ ...o, [k]: x })); };
  const faltaCampo = !v.di || !v.df || !v.hi || !v.hf;
  const invertido = v.di && v.df && v.df < v.di;
  const acima = v.di && v.df && !invertido && diasEntre(v.di, v.df) + 1 > LOG.periodo_padrao.limite_dias;
  const bloqueio = faltaCampo ? 'Preencha as datas e as horas' : invertido ? 'A data final vem depois da inicial' : acima ? 'Período acima de 90 dias' : null;
  const exporta = async () => {
    if (bloqueio || gerando) return;
    setGerando(true);
    await esperaDeGerar();
    baixa(arquivoDaAmostra('log-de-alteracoes', v.formato));
    setGerando(false);
    aoFechar();
    toast({ titulo: 'Log de alterações baixado', texto: `${fPeriodo(v.di, v.df)} · ${v.formato === 'excel' ? 'Excel' : 'PDF'}` });
  };
  return (
    <Modal aberto={aberto} aoFechar={aoFechar} titulo="Exportar Log de alterações" subtitulo="Vem com o recorte da tela · até 90 dias" tamanho="md"
      rodape={(
        <>
          <span className="hl">* obrigatório</span>
          <span className="sp" />
          <button type="button" className="bt s" onClick={aoFechar}>Cancelar</button>
          <BotaoExportar bloqueio={bloqueio} gerando={gerando} aoClicar={exporta} />
        </>
      )}>
      <div className="grade-2">
        <CampoData rotulo="Data inicial" obrigatorio valor={v.di} aoMudar={muda('di')} erro={acima ? 'Período máximo de 90 dias' : null} />
        <CampoHora rotulo="Hora inicial" obrigatorio valor={v.hi} aoMudar={muda('hi')} />
      </div>
      <div className="grade-2">
        <CampoData rotulo="Data final" obrigatorio valor={v.df} aoMudar={muda('df')} erro={invertido ? 'A data final vem depois da inicial' : acima ? 'Período máximo de 90 dias' : null} />
        <CampoHora rotulo="Hora final" obrigatorio valor={v.hf} aoMudar={muda('hf')} />
      </div>
      <div className="grade-2">
        <CampoEscolha rotulo="Módulo" multipla todos="Todos" valor={v.modulo} aoMudar={muda('modulo')} opcoes={LOG.modulos.map((m) => ({ valor: m.id, rotulo: m.nome }))} />
        <CampoEscolha rotulo="Ação" multipla todos="Todas" valor={v.acao} aoMudar={muda('acao')} opcoes={LOG.acoes.map((a) => ({ valor: a.id, rotulo: a.nome }))} />
      </div>
      <div className="grade-2">
        <CampoEscolha rotulo="Usuário" multipla todos="Todos" valor={v.usuario} aoMudar={muda('usuario')} opcoes={opcoesUsuario} buscaPlaceholder="Buscar e-mail, nome ou matrícula" />
        <Campo rotulo="Formato">
          <Alternador rotulo="Formato" valor={v.formato} aoMudar={muda('formato')} opcoes={[{ valor: 'pdf', rotulo: 'PDF' }, { valor: 'excel', rotulo: 'Excel' }]} />
        </Campo>
      </div>
    </Modal>
  );
}

// o Exportar carrega no lugar do ícone e não muda de largura (folha 07, Botão · Carregando); bloqueado diz o que falta (P7)
export function BotaoExportar({ bloqueio, gerando, aoClicar, rotulo = 'Exportar' }) {
  const dica = useDica(bloqueio || '');
  return (
    <button type="button" className={`bt p lead${bloqueio ? ' ds' : ''}`} aria-disabled={bloqueio || gerando ? 'true' : undefined} aria-busy={gerando || undefined}
      onClick={aoClicar} {...(bloqueio ? dica : {})}>
      {gerando ? <Icone de={LoaderCircle} className="spinner" /> : <Icone de={Download} />}{rotulo}
    </button>
  );
}
