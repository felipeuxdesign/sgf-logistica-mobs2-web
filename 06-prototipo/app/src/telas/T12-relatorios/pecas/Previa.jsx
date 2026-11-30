// A prévia do Histórico de rastreio (folha 13, Relatório com prévia; T12-07 e T12-08): as primeiras linhas do período, antes
// de exportar, com a velocidade acima do limite da via em vermelho (R10). Com o Só acima de, só as linhas acima dele: é o
// controle de velocidade (R11). As linhas são as do mock, como a amostra do arquivo (D 28/11, 8). No celular, viram cartão:
// as duas primeiras, com a hora e o endereço em cima e a chave e o valor embaixo (responsivo.md).
import { SearchX } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import { kmh, numero } from '../../../dados/formatos.js';
import { PREVIA, linhasNoPeriodo } from '../dados.js';

const hora = (dh) => dh.slice(11, 19);
const coordenada = (p) => `${p[0].toFixed(4)}, ${p[1].toFixed(4)}`;
const limite = (l) => (l.via_sem_limite || l.limite_da_via_kmh == null ? 'sem limite' : kmh(l.limite_da_via_kmh));
const acimaDaVia = (l) => l.limite_da_via_kmh != null && l.velocidade_kmh > l.limite_da_via_kmh;
const VERMELHO = { color: 'var(--destructive-fg)', fontWeight: 600 };
const COR_DA_IGNICAO = { ligada: 'var(--success)', desligada: 'var(--neutral-dot)' };

export default function Previa({ acima, celular }) {
  const filtradas = acima == null ? PREVIA.linhas : PREVIA.linhas.filter((l) => l.velocidade_kmh > acima);
  const linhas = celular ? filtradas.slice(0, PREVIA.mostra_no_celular) : filtradas;
  const sub = acima == null
    ? (celular ? `${linhas.length} das cerca de ${linhasNoPeriodo()} linhas` : `${linhas.length} das cerca de ${linhasNoPeriodo()} linhas do período`)
    : (celular ? `só acima de ${numero(acima)} km/h` : `só as linhas acima de ${numero(acima)} km/h`);
  const nota = acima == null
    ? 'Sem o filtro de velocidade, o arquivo traz todos os posicionamentos recebidos no período, com hodômetro, funcionário, rota e etapa em cada linha. Em vermelho, a velocidade acima do limite da via.'
    : `Com o filtro de ${numero(acima)} km/h, o arquivo traz só o que passou desse valor: é o controle de velocidade, sem relatório à parte. Em vermelho, o que também passou do limite da via.`;
  const vazio = (
    <div className="tw" style={{ display: 'flex' }}>
      <div className="sx" style={{ flex: 1 }} role="status">
        <span className="si"><Icone de={SearchX} /></span>
        <b>{`Nenhuma linha acima de ${numero(acima)} km/h`}</b>
      </div>
    </div>
  );

  if (celular) {
    return (
      <>
        <span className="ysh">Prévia<small>{sub}</small></span>
        {linhas.length ? linhas.map((l) => (
          <div className="mcd" key={l.data_hora}>
            <div className="mch"><span className="mct"><span><b className="tab-num">{hora(l.data_hora)}</b></span><small>{l.endereco}</small></span></div>
            <dl className="kvl">
              <dt>Velocidade</dt><dd style={acimaDaVia(l) ? VERMELHO : undefined}>{kmh(l.velocidade_kmh)}</dd>
              <dt>Limite da via</dt><dd>{limite(l)}</dd>
              <dt>Ignição</dt><dd>{l.ignicao}</dd>
              <dt>Coordenada</dt><dd>{coordenada(l.ponto)}</dd>
            </dl>
          </div>
        )) : vazio}
        <span className="hl">{nota}</span>
      </>
    );
  }
  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        <span className="ysh">Prévia<small>{sub}</small></span>
        {linhas.length ? (
          <div className="tw rola so-x">
            <table className="tbl">
              <thead>
                <tr>
                  <th style={{ width: 84 }}>Hora</th>
                  <th style={{ width: 156 }}>Coordenada</th>
                  <th className="r" style={{ width: 96 }}>Velocidade</th>
                  <th className="r" style={{ width: 88 }}>Limite da via</th>
                  <th style={{ width: 108 }}>Ignição</th>
                  <th>Endereço</th>
                </tr>
              </thead>
              <tbody>
                {linhas.map((l) => (
                  <tr key={l.data_hora}>
                    <td className="tn">{hora(l.data_hora)}</td>
                    <td className="tn">{coordenada(l.ponto)}</td>
                    <td className="r tn" style={acimaDaVia(l) ? VERMELHO : undefined}>{kmh(l.velocidade_kmh)}</td>
                    <td className="r tn">{limite(l)}</td>
                    <td><span className="sts"><i style={{ background: COR_DA_IGNICAO[l.ignicao] }} />{l.ignicao}</span></td>
                    <td>{l.endereco}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : vazio}
      </div>
      <span className="hl">{nota}</span>
    </>
  );
}
