// T11-07 · os eventos do veículo, um a um (R8, R11): o modal de 880 do quadro (desvio nomeado, folha 09); no celular, tela
// cheia. No título, o ativo; embaixo, a UO, a regional, o motorista, o km, o total e o EPK; um número por tipo, com o EPK;
// cada evento com a hora, o tipo, o local, a velocidade e o limite (meia-risca quando o tipo não é de velocidade) e o
// Replay naquele instante (de 5 min antes a 5 min depois, C-60). O mock tem os eventos do V-014; de outro veículo, a lista
// não aparece (regra 7 do divergencias.md).
import { useRef } from 'react';
import { History } from 'lucide-react';
import { Modal } from '../../ds/Camadas.jsx';
import Icone from '../../ds/Icone.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { numero, kmh, dataCurta, hora } from '../../dados/formatos.js';
import { somaDias } from '../../simulacao/relogio.js';
import { eventosDoVeiculo, NOME_TIPO, CLASSE_TIPO } from './dados.js';
import { Traco } from './pecas.jsx';

// a data e hora do mock mais n minutos (o Replay abre de 5 min antes a 5 min depois do evento)
export function maisMinutos(dh, n) {
  const [d, h] = dh.split('T');
  let t = Number(h.slice(0, 2)) * 60 + Number(h.slice(3, 5)) + n;
  let dia = d;
  while (t < 0) { t += 1440; dia = somaDias(dia, -1); }
  while (t >= 1440) { t -= 1440; dia = somaDias(dia, 1); }
  return `${dia}T${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
}

const NOTA = (n, total) => `Os ${numero(n)} primeiros dos ${numero(total)} eventos do período. O limite da via vem do serviço de limite, com vigência e origem declarada, e o Replay abre no instante do evento.`;

export default function EventosDoVeiculo({ veiculo, filtros, periodo, aoFechar, aoReplay }) {
  const { faixa } = useGlobal();
  // o último veículo aberto fica enquanto o modal sai (a saída só apaga, com o conteúdo)
  const ultimo = useRef(null);
  if (veiculo) ultimo.current = veiculo;
  const x = veiculo || ultimo.current;
  const aberto = !!veiculo;
  const celular = faixa === 'mob';
  if (!x) return <Modal aberto={false} aoFechar={aoFechar} largura={880} classe="t11 t11-veiculo" />; // a camada existe fechada
  const d = eventosDoVeiculo(x, filtros);
  const titulo = `Eventos de ${x.codigo} | ${x.placa} | ${x.modelo}`;
  const pessoa = `${x.mat} - ${x.pessoa}`;
  const sub = celular
    ? `${x.uo} · ${pessoa} · ${numero(x.kmBruto)} km · ${numero(x.totalBruto)} eventos · EPK ${numero(x.epkBruto, 2)}`
    : `${x.uo} · ${x.regional} · ${pessoa} · ${numero(x.kmBruto)} km no período · ${numero(x.totalBruto)} eventos · EPK ${numero(x.epkBruto, 2)}`;
  const evs = d.eventos || [];
  // Abrir no Replay: de 5 min antes do primeiro evento à vista a 5 min depois do último, parado no primeiro; sem evento à
  // vista, os últimos 7 dias do recorte (o Replay aceita até 7)
  const abreTudo = () => {
    if (evs.length) aoReplay({ ativo: x.id, inicio: maisMinutos(evs[0].data_hora, -5), fim: maisMinutos(evs[evs.length - 1].data_hora, 5), instante: evs[0].data_hora });
    else aoReplay({ ativo: x.id, inicio: `${somaDias(periodo.fim, -6)}T00:00`, fim: `${periodo.fim}T23:59`, instante: `${somaDias(periodo.fim, -6)}T00:00` });
  };
  const abreUm = (e) => aoReplay({ ativo: x.id, inicio: maisMinutos(e.data_hora, -5), fim: maisMinutos(e.data_hora, 5), instante: e.data_hora });
  const quando = (e) => `${dataCurta(e.data_hora)} ${hora(e.data_hora)}`;

  return (
    <Modal aberto={aberto} aoFechar={aoFechar} titulo={titulo} subtitulo={sub} largura={880} classe="t11 t11-veiculo"
      rodape={(
        <>
          <span className="sp" />
          <button type="button" className="bt s" onClick={() => aoFechar('fechar')}>Fechar</button>
          <button type="button" className="bt p lead" onClick={abreTudo}><Icone de={History} />Abrir no Replay</button>
        </>
      )}>
      {celular ? (
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          {d.porTipo.map((t) => (
            <div key={t.id} className="twn" style={{ flex: '1 1 0', minWidth: 0, padding: '10px var(--space-3)' }}>
              <span className="kl" style={{ minHeight: 32 }}>{t.nome}</span><span className="tv">{t.valor ?? '–'}</span><span className="tp">{`EPK ${t.epk ?? '–'}`}</span>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 'var(--space-3)' }}>
          {d.porTipo.map((t) => (
            <div key={t.id} className="twn"><span className="kl">{t.nome}</span><span className="tv">{t.valor ?? '–'}</span><span className="tp">{`EPK ${t.epk ?? '–'}`}</span></div>
          ))}
        </div>
      )}
      {d.eventos == null ? null : celular ? (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {evs.map((e) => (
            <div key={e.data_hora} className="t11-evento">
              <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <b className="tab-num" style={{ fontSize: 13, fontWeight: 600 }}>{quando(e)}</b><span className={`tgx ${CLASSE_TIPO[e.tipo]}`}>{NOME_TIPO[e.tipo]}</span>
                </span>
                <span className="hl">{`${e.local}${e.velocidade_kmh != null ? ` · ${kmh(e.velocidade_kmh)}, limite de ${numero(e.limite_da_via_kmh)}` : ''}`}</span>
              </span>
              <button type="button" className="bt g io t11-replay-ev" aria-label="Abrir no Replay" onClick={() => abreUm(e)}><Icone de={History} /></button>
            </div>
          ))}
        </div>
      ) : (
        <div className="tw rola so-x tw-de-lado">
          <table className="tbl" aria-label={`Eventos de ${x.codigo}`}>
            <thead>
              <tr><th>Quando</th><th>Tipo</th><th>Onde</th><th className="r">Velocidade</th><th className="r">Limite da via</th><th className="ca" aria-label="Replay" /></tr>
            </thead>
            <tbody>
              {evs.map((e) => (
                <tr key={e.data_hora}>
                  <td className="tn" style={{ width: 108 }}>{quando(e)}</td>
                  <td style={{ width: 152 }}><span className={`tgx ${CLASSE_TIPO[e.tipo]}`}>{NOME_TIPO[e.tipo]}</span></td>
                  <td>{e.local}</td>
                  <td className="r" style={{ width: 96 }}>{e.velocidade_kmh == null ? <Traco cor="var(--subtle-foreground)" /> : kmh(e.velocidade_kmh)}</td>
                  <td className="r" style={{ width: 104 }}>{e.limite_da_via_kmh == null ? <Traco cor="var(--subtle-foreground)" /> : kmh(e.limite_da_via_kmh)}</td>
                  <td className="ca" style={{ width: 96 }}>
                    <button type="button" className="bt g sm lead" aria-label={`Abrir no Replay o evento de ${quando(e)}`} onClick={() => abreUm(e)}><Icone de={History} />Replay</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {d.eventos == null || d.filtrado ? null : <span className="hl">{NOTA(evs.length, d.total)}</span>}
    </Modal>
  );
}
