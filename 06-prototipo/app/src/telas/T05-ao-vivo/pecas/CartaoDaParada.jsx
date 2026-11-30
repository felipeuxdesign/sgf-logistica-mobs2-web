// O cartão da parada (09-interacao/mapa.md, O que se clica no mapa: "abre o cartão da parada, com o estado e o horário
// do mock"): nenhum quadro da T05 desenha aberto. É o mesmo cartão de parada do Replay e da Gestão de viagens (direção do
// Felipe, 30/11: a mesma parada, a mesma peça): a casca de src/mapa/CartaoNoMapa.jsx, em cima da parada, e o conteúdo de
// ParadaNoCartao.jsx, com o dado de viagens.json da R-014 de hoje. Segue a parada quando o mapa anda; ao abrir, a câmera
// se ajeita o mínimo pro cartão caber, longe dos controles. Aparece e anda 4 em 180; some em 120 (movimento.md).
import { useEffect } from 'react';
import { CartaoOuFolha } from '../../../mapa/CartaoNoMapa.jsx';
import { CabecalhoDaParada, LinhasDaParada } from '../../../mapa/ParadaNoCartao.jsx';
import { faixa as fFaixa } from '../../../dados/formatos.js';

const ESTADO = { entregue: 'ok', nao_entregue: 'erro', proxima: 'proxima', fora_da_janela: 'janela' };

export default function CartaoDaParada({ parada, aoFechar }) {
  const aberto = !!parada;
  useEffect(() => {
    if (!aberto) return undefined;
    const t = (e) => { if (e.key === 'Escape') { e.stopPropagation(); aoFechar(); } };
    document.addEventListener('keydown', t);
    return () => document.removeEventListener('keydown', t);
  }, [aberto, aoFechar]);
  const q = parada;
  const estado = q ? ESTADO[q.status] || 'pendente' : 'pendente';
  const feita = estado === 'ok' || estado === 'erro';
  return (
    <CartaoOuFolha aberto={aberto} ponto={q ? { x: q.ponto[0], y: q.ponto[1] } : null} lado="cima" distancia={26} largura={288} topo={16}
      aoFechar={aoFechar} rotulo={q ? `Parada ${q.n}` : undefined}
      cabecalho={q ? <CabecalhoDaParada n={q.n} nome={q.local} estado={estado} /> : null}>
      {q ? (
        <LinhasDaParada endereco={q.endereco} janela={q.janela ? fFaixa(q.janela[0], q.janela[1]) : null} previsto={q.previsto}
          chegada={feita ? q.realizado : null} estimativa={feita ? null : q.estimativa} />
      ) : null}
    </CartaoOuFolha>
  );
}
