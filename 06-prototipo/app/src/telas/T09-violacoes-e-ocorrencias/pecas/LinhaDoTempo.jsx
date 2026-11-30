// A linha do tempo do detalhe (folha 10, Listas de leitura): a hora à direita, o eixo com o ponto e o traço, o evento com
// o detalhe embaixo. Serve o detalhe do alerta (T09-04, T09-05) e o do registro de área (T10-01). O mock traz a hora, o
// título e o detalhe; a cor do ponto é a do papel do evento, como os quadros pintam: a entrada e a infração em
// destructive, o próprio alerta e a parada em warning, o em aberto em info, o tratado e o lido em success, o resto neutro.
import { TextoComPessoa } from './blocos.jsx';

const COR_DO_EVENTO = {
  'Entrada na área': 'var(--destructive)',
  'Entrada detectada': 'var(--destructive)',
  'Tolerância vencida': 'var(--destructive)',
  Alerta: 'var(--warning)',
  'Parada não prevista': 'var(--warning)',
  'Em aberto': 'var(--info)',
  Tratado: 'var(--success)',
  'WhatsApp lido': 'var(--success)',
};
const corDoEvento = (titulo) => COR_DO_EVENTO[titulo] || (/^Entrada na /.test(titulo) ? 'var(--destructive)' : 'var(--neutral-dot)');

export default function LinhaDoTempo({ eventos, estilo, blocos = false }) {
  if (!eventos?.length) return null;
  return (
    <div className="tl" style={estilo}>
      {eventos.map((e, i) => {
        const ultimo = i === eventos.length - 1;
        return (
          <div className="tle" key={`${e.hora}-${i}`}>
            <span className="tt2">{e.hora}</span>
            <span className="ax"><i style={{ background: corDoEvento(e.titulo) }} />{ultimo ? null : <s />}</span>
            <span className="tlc" style={ultimo ? { paddingBottom: 0 } : undefined}>
              {e.titulo}
              {e.detalhe ? <small>{blocos ? <TextoComPessoa texto={e.detalhe} /> : e.detalhe}</small> : null}
            </span>
          </div>
        );
      })}
    </div>
  );
}
