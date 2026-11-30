// T11 · a aba Eventos de condução (T11-05 a T11-08), da regional ao motorista (R8 a R10): o aviso, o total e o EPK geral,
// um número por tipo, a tabela por regional, os rankings de UOs e de motoristas e a tabela de veículos, cuja linha abre os
// eventos dele. O marcador âmbar da regional e da base do EPK não entra (lei P9): o lugar dele fica vazio, pra a aba ficar
// onde o quadro põe cada peça.
import { Info, Gauge } from 'lucide-react';
import Icone from '../../ds/Icone.jsx';
import Tabela from '../../ds/Tabela.jsx';
import { Estado } from '../../ds/Estados.jsx';
import { TIPOS } from './dados.js';
import { Ajuda, Traco } from './pecas.jsx';
import { Linha } from './Operacao.jsx';

const AVISO = { titulo: 'Da visão geral ao detalhe', texto: 'Regional, unidade organizacional, veículo e funcionário, nessa ordem. O mesmo recorte vira o PDF que chega por e-mail, sem ninguém extrair nada da plataforma.', curto: 'Regional, unidade organizacional, veículo e funcionário. O mesmo recorte vira o PDF que chega por e-mail.' };
const NOTA_UOS = 'Pelo total dos tipos marcados no filtro. O EPK ao lado mostra quem tem mais evento pra cada km que roda.';
const DICA_EPK = 'Eventos a cada 100 km rodados.';
// as larguras das colunas do quadro, no computador e no tablet
const LARG_REGIONAL = { desk: [120, 148, 140, 96, 108, 96], tab: [96, 136, 128, 96, 108, 96] };
const GRADE_UO = { desk: 'minmax(0, 1fr) 72px 200px 40px', tab: 'minmax(0, 1fr) 68px 120px 36px', mob: 'minmax(0, 1fr) 64px 48px 28px' };
const v = (x) => (x == null ? <Traco /> : x);

function Aviso({ celular }) {
  return (
    <div className="bn inf sb">
      <Icone de={Info} />
      <span className="bc"><b>{AVISO.titulo}</b><span>{celular ? AVISO.curto : AVISO.texto}</span></span>
    </div>
  );
}

function Kpi({ k, celular }) {
  return (
    <div className="kp">
      <span className="kl">{k.rotulo}{k.ajuda && !celular ? <Ajuda texto={k.ajuda} /> : null}</span>
      <span className="kv">{v(k.valor)}</span>
      {k.variacao ? <Linha l={{ variacao: k.variacao, resto: celular && k.tipo ? '' : k.resto }} /> : null}
      {k.linha ? <span className="kd" style={{ flexWrap: 'wrap' }}>{k.linha}</span> : null}
      {k.lugarDoMarcador ? <span className="kd t11-lugar-marcador" aria-hidden="true" /> : null}
    </div>
  );
}

function TabelaRegional({ linhas, arranjo }) {
  const larg = LARG_REGIONAL[arranjo] || LARG_REGIONAL.desk;
  return (
    <div className="tw t11-tw">
      <table className="tbl" aria-label="Por regional">
        <thead>
          <tr>
            <th>Regional</th>
            {TIPOS.map((t, i) => <th key={t.id} className="r" style={{ width: larg[i] }}>{t.nome}</th>)}
            <th className="r" style={{ width: larg[3] }}>Total</th>
            <th className="r" style={{ width: larg[4] }}>Km</th>
            <th className="r" style={{ width: larg[5] }}><span className="hc">EPK<Ajuda texto={DICA_EPK} /></span></th>
          </tr>
        </thead>
        <tbody>
          {linhas.map((r) => (
            <tr key={r.id}>
              <td className="two"><b>{r.nome}</b><small>{r.uos}</small></td>
              {r.tipos.map((t) => <td key={t.id} className="r">{v(t.valor)}</td>)}
              <td className="r">{v(r.total)}</td>
              <td className="r">{v(r.km)}</td>
              <td className="r">{r.epk == null ? <Traco /> : <b>{r.epk}</b>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CartaoRegional({ r }) {
  return (
    <div className="mcd">
      <div className="mch"><span className="mct"><span><b>{r.nome}</b></span><small>{r.uos}</small></span></div>
      <div className="mst">
        <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 'var(--space-2)' }}><b className="tn">{v(r.total)}</b><span className="hl">{`eventos · EPK ${r.epk ?? '–'}`}</span></span>
      </div>
      <dl className="kvl" style={{ gridTemplateColumns: '136px minmax(0, 1fr)' }}>
        {TIPOS.map((t, i) => [<dt key={`t${t.id}`}>{t.nome}</dt>, <dd key={`d${t.id}`}>{v(r.tipos[i].valor)}</dd>])}
        <dt>Km</dt><dd>{v(r.km)}</dd>
      </dl>
    </div>
  );
}

function RankingUos({ uos, arranjo }) {
  return (
    <div className="chart t11-rank-uo">
      <div className="chart-h"><span className="chart-t">UOs com mais eventos</span><span className="chart-s">{`${uos.length} ${uos.length === 1 ? 'UO' : 'UOs'}`}</span></div>
      <div style={{ display: 'flex', flexDirection: 'column', margin: '0 -10px' }}>
        {uos.map((u) => (
          <div key={u.id} className="br" style={{ gridTemplateColumns: GRADE_UO[arranjo] }}>
            <span>{u.nome}</span>
            <span className="bn2" style={{ textAlign: 'left' }}>{`EPK ${u.epk ?? '–'}`}</span>
            <span className="bk"><i style={{ width: `${u.pct.toFixed(1)}%` }} /></span>
            <span className="bn2">{u.eventos ?? '–'}</span>
          </div>
        ))}
      </div>
      <span className="hl" style={{ marginTop: 'auto', paddingTop: 10, borderTop: '1px solid var(--border)' }}>{NOTA_UOS}</span>
    </div>
  );
}

function RankingMotoristas({ motoristas }) {
  return (
    <div className="chart t11-rank-mot" style={{ paddingBottom: 6 }}>
      <div className="chart-h"><span className="chart-t">Funcionários com mais eventos</span><span className="chart-s">os tipos na linha de baixo</span></div>
      <div style={{ margin: '0 calc(-1 * var(--space-2))' }}>
        <table className="tbl" aria-label="Funcionários com mais eventos">
          <tbody>
            {motoristas.map((m) => (
              <tr key={m.mat}>
                <td className="r" style={{ width: 36, color: 'var(--muted-foreground)' }}>{m.pos}</td>
                <td className="two"><span className="seg">{m.mat}</span> - <span className="seg">{m.nome}</span><small>{m.linha}</small></td>
                <td className="r">{m.total == null ? <Traco /> : <b>{m.total}</b>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function colunasVeiculos(arranjo) {
  const larg = arranjo === 'tab' || arranjo === 'desk' ? [168, 132, null, 104, 140, 132, 80, 88, 80] : [];
  return [
    { id: 'ativo', rotulo: 'Ativo', largura: larg[0], tdClasse: 'two', celula: (x) => <><span className="seg">{x.codigo}</span> | <span className="seg">{x.placa}</span><small>{x.modelo}</small></> },
    { id: 'uo', rotulo: 'UO', largura: larg[1], celula: (x) => x.uo },
    { id: 'motorista', rotulo: 'Funcionário', celula: (x) => <><span className="seg">{x.mat}</span> - <span className="seg">{x.pessoa}</span></> },
    ...TIPOS.map((t, i) => ({ id: t.id, rotulo: t.nome, largura: larg[3 + i], alinha: 'r', celula: (x) => v(x.tipos[i].valor) })),
    { id: 'total', rotulo: 'Total', largura: larg[6], alinha: 'r', celula: (x) => v(x.total) },
    { id: 'km', rotulo: 'Km', largura: larg[7], alinha: 'r', celula: (x) => v(x.km) },
    { id: 'epk', rotulo: 'EPK', largura: larg[8], alinha: 'r', celula: (x) => (x.epk == null ? <Traco /> : <b>{x.epk}</b>) },
  ];
}

function CartaoVeiculo({ x, aoAbrir, hover }) {
  return (
    <div className={`mcd t11-cartao${hover ? ' hv' : ''}`} role="button" tabIndex={0} aria-haspopup="dialog" onClick={() => aoAbrir(x.id)}
      onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) { e.preventDefault(); aoAbrir(x.id); } }}>
      <div className="mch">
        <span className="mct">
          <span><b>{`${x.codigo} | ${x.placa}`}</b>{` | ${x.modelo}`}</span>
          <small>{`${x.uo} · ${x.mat} - ${x.pessoa}`}</small>
        </span>
      </div>
      <div className="mst">
        <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 'var(--space-2)' }}><b className="tn">{v(x.total)}</b><span className="hl">{`eventos · EPK ${x.epk ?? '–'}`}</span></span>
      </div>
      <dl className="kvl" style={{ gridTemplateColumns: '136px minmax(0, 1fr)' }}>
        {TIPOS.map((t, i) => [<dt key={`t${t.id}`}>{t.nome}</dt>, <dd key={`d${t.id}`}>{v(x.tipos[i].valor)}</dd>])}
        <dt>Km</dt><dd>{v(x.km)}</dd>
      </dl>
    </div>
  );
}

export default function Eventos({ m, arranjo, aoAbrirVeiculo, hoverVeiculo, aoLimpar, rolaDeLado, fade, refTabela }) {
  const celular = arranjo === 'mob';
  if (m.vazio) {
    return (
      <>
        <Aviso celular={celular} />
        <div className="tw" style={{ flex: '1 1 auto', display: 'flex', ...(celular ? { width: 'auto' } : null) }}>
          <Estado icone={Gauge} titulo="Nenhum evento de condução no recorte" texto={celular ? m.fraseCurta : m.frase}
            acoes={[{ rotulo: 'Limpar filtros', aoClicar: aoLimpar }]} />
        </div>
      </>
    );
  }
  return (
    <>
      <Aviso celular={celular} />
      <div className="t11-kpis t11-kpis-ev">
        {m.kpis.map((k) => <Kpi key={k.id} k={k} celular={celular} />)}
      </div>

      <div className="t11-titulo" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}><span className="ysh">Por regional</span></div>
      {celular ? (
        <div className="t11-cartoes">{m.regionais.map((r) => <CartaoRegional key={r.id} r={r} />)}</div>
      ) : m.regionais.length ? <TabelaRegional linhas={m.regionais} arranjo={arranjo} /> : null}

      <div className="t11-graficos t11-graficos-ev">
        <RankingUos uos={m.uos} arranjo={arranjo} />
        <RankingMotoristas motoristas={m.motoristas} />
      </div>

      <div className="t11-titulo" style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-3)' }}>
        <span className="ysh">Veículos com mais eventos</span>
        <span className="hl">{celular ? 'o cartão abre os eventos' : 'a linha abre os eventos do veículo, um a um'}</span>
      </div>
      {celular ? (
        <div className="t11-cartoes">{m.veiculos.map((x) => <CartaoVeiculo key={x.id} x={x} aoAbrir={aoAbrirVeiculo} />)}</div>
      ) : (
        <div className={rolaDeLado ? 'ttw t11-ttw' : 't11-sem-ttw'}>
          <Tabela colunas={colunasVeiculos(arranjo)} linhas={m.veiculos} paginar={false} fixo={false} rotulo="Veículos com mais eventos"
            classeWrap={rolaDeLado ? 't11-tw-lado' : 't11-tw'} aoAbrir={(x) => aoAbrirVeiculo(x.id)} linhaClasse={(x) => (x.id === hoverVeiculo ? 'hv' : '')}
            rolaDeLado={rolaDeLado} larguraMinima={1168} refWrap={refTabela} />
          {rolaDeLado && fade ? <span className="fade" aria-hidden="true" /> : null}
        </div>
      )}
      <div className="t11-lugar-decisao" aria-hidden="true" />
    </>
  );
}
