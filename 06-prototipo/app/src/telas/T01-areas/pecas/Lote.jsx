// A barra de lote das Áreas (D · 6, folha 10) e o Associar ativos em lote (o passo Ativos e regras num modal lg).
import { Modal } from '../../../ds/Camadas.jsx';

export function BarraDeLote({ n, aoDesmarcar, aoAssociar }) {
  return (
    <div className="bb t01-lote">
      <b>{`${n} ${n === 1 ? 'selecionada' : 'selecionadas'}`}</b>
      <button type="button" className="bt g sm" onClick={aoDesmarcar}>Desmarcar</button>
      <span style={{ flex: 1 }} />
      <button type="button" className="bt s sm" onClick={aoAssociar}>Associar ativos em lote</button>
    </div>
  );
}

export function AssociarEmLote({ aberto, aoFechar }) {
  return <Modal aberto={aberto} aoFechar={aoFechar} titulo="Associar ativos em lote" tamanho="lg">{null}</Modal>;
}
