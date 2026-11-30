// O conteúdo do cartão da parada, o mesmo no Replay e na Gestão de viagens (direção do Felipe, 30/11: é a mesma parada,
// com os mesmos dados). O cabeçalho: o número na cor do estado, o nome e a etiqueta; as linhas: Endereço, Janela,
// Previsto e, feita, a Chegada, ou, ainda não feita, a Estimativa quando há
import { MEIA } from '../dados/formatos.js';

const ROTULO = { ok: 'Entregue', erro: 'Não entregue', proxima: 'Próxima', janela: 'Fora da janela', pendente: 'Pendente' };
const meia = <span className="cm-meia">{MEIA}</span>;

export function CabecalhoDaParada({ n, nome, estado = 'pendente' }) {
  return (
    <>
      <span className={`parada-num ${estado}`}>{n}</span>
      <b className="parada-tit">{nome || `Parada ${n}`}</b>
      <span style={{ flex: 1 }} />
      <span className={`parada-etq ${estado}`}>{ROTULO[estado] ?? ROTULO.pendente}</span>
    </>
  );
}

function Linha({ rotulo, children }) {
  return (
    <div className="cm-linha">
      <span className="cm-rot">{rotulo}</span>
      <span className="cm-val">{children}</span>
    </div>
  );
}

export function LinhasDaParada({ endereco, janela, previsto, chegada, estimativa }) {
  return (
    <>
      <Linha rotulo="Endereço">{endereco || meia}</Linha>
      <Linha rotulo="Janela">{janela ? <span className="tab-num">{janela}</span> : meia}</Linha>
      <Linha rotulo="Previsto">{previsto ? <span className="tab-num">{previsto}</span> : meia}</Linha>
      {chegada ? <Linha rotulo="Chegada"><span className="tab-num">{chegada}</span></Linha> : null}
      {!chegada && estimativa ? <Linha rotulo="Estimativa"><span className="tab-num">{estimativa}</span></Linha> : null}
    </>
  );
}
