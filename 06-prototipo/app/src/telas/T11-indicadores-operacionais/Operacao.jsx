// T11 · a aba Operação (T11-00 a T11-04): o aviso de parcial, os cinco números, os quatro turnos, a Eficiência por rota,
// as Não-entregas por motivo e a tabela por rota, agrupada por UO, da pior pra melhor (R1 a R7). O mesmo DOM dos quadros.
import { Info, X, ArrowUpDown } from 'lucide-react';
import Icone from '../../ds/Icone.jsx';
import Tabela from '../../ds/Tabela.jsx';
import { useDica } from '../../ds/Dica.jsx';
import { UOS } from '../../dados/mock.js';
import { pct } from '../../dados/formatos.js';
import { MARCAS, LEGENDA, COR_NIVEL, COMO, celulasDaRota } from './dados.js';
import { Ajuda, Traco } from './pecas.jsx';

const COMO_TEXTO = Object.fromEntries(COMO.map((c) => [c.indicador, c.texto]));
const NOTA_MOTIVOS = 'Motivos do grupo Não-entrega, de Parâmetros · Motivos. Só entram os usados no dia.';

function Valor({ kv }) {
  if (kv.vazio) return <span className="kv"><Traco /></span>;
  return (
    <span className="kv">
      {kv.texto}
      {kv.small ? <small>{kv.small}</small> : null}
      {kv.tag ? <span className={`tgx ${kv.tag.cls}`}><i />{kv.tag.rotulo}</span> : null}
    </span>
  );
}

export function Linha({ l }) {
  if (l.variacao) {
    return (
      <span className="kd" style={{ flexWrap: 'wrap' }}>
        <span className={l.variacao.cls} style={{ whiteSpace: 'nowrap' }}>{l.variacao.txt}</span>
        <span style={{ whiteSpace: 'nowrap' }}>{l.resto}</span>
      </span>
    );
  }
  return <span className="kd" style={{ flexWrap: 'wrap' }}>{l.texto}</span>;
}

function Kpi({ k, carregando }) {
  return (
    <div className="kp">
      <span className="kl">{k.rotulo}{k.ajuda ? <Ajuda texto={k.ajuda} /> : null}</span>
      {carregando ? (
        <>
          <span className="kv"><span className="sk" style={{ width: 56, height: 26, margin: '3px 0' }} /></span>
          <span className="kd"><span className="sk" style={{ width: 112, height: 10, margin: '3px 0' }} /></span>
          <span className="kd"><span className="sk" style={{ width: 80, height: 10, margin: '3px 0' }} /></span>
        </>
      ) : (
        <>
          <Valor kv={k.kv} />
          {k.kd.map((l, i) => <Linha key={i} l={l} />)}
        </>
      )}
    </div>
  );
}

function Turno({ t, carregando }) {
  return (
    <div className="trn">
      <span className="trn-h t11-trn-h">
        <b>{t.nome}</b><small>{t.faixa}</small>
        {!carregando && t.emAndamento ? <span className="tgx inf">Em andamento</span> : null}
      </span>
      {carregando ? (
        <span style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
          <span className="sk" style={{ width: 72, height: 22 }} />
          <span className="sk" style={{ width: 160, height: 10 }} />
        </span>
      ) : t.valor ? (
        <>
          <span className="trn-v"><b>{t.valor.texto}</b><span className={`tgx ${t.valor.tag.cls}`}><i />{t.valor.tag.rotulo}</span></span>
          <span className="trn-s">{t.linha}</span>
        </>
      ) : (
        <span className="trn-s" style={{ marginTop: 'auto' }}>{t.traco ? <Traco /> : t.linha}</span>
      )}
    </div>
  );
}

function BotaoOrdem({ invertido, desligado, aoClicar }) {
  const dica = useDica(desligado ? 'Nenhuma rota tem número ainda' : '');
  return (
    <button type="button" className={`bt g sm lead${desligado ? ' ds' : ''}`} aria-disabled={desligado ? 'true' : undefined}
      onClick={() => { if (!desligado) aoClicar(); }} {...(desligado ? dica : {})}>
      <Icone de={ArrowUpDown} />{invertido ? 'Melhor → pior' : 'Pior → melhor'}
    </button>
  );
}

function RotaDoGrafico({ r, aoAbrir }) {
  const dica = useDica(`Abrir a ${r.rota} na Gestão de viagens`);
  return (
    <button type="button" className="efr" aria-label={`${r.rota}: ${r.eficiencia == null ? (r.texto || 'sem número') : pct(r.eficiencia)}. Abrir a ${r.rota} na Gestão de viagens`}
      onClick={() => aoAbrir(r.rota)} {...dica}>
      {r.eficiencia == null ? (
        <>
          <b style={{ color: 'var(--muted-foreground)' }}>{r.rota}</b>
          {r.texto ? <span className="hl">{r.texto}</span> : <span />}
          <span className="efv" style={{ color: 'var(--muted-foreground)' }}>–</span>
        </>
      ) : (
        <>
          <b>{r.rota}</b>
          <span className="eft">
            <i style={{ width: `${r.eficiencia.toFixed(1)}%`, background: COR_NIVEL[r.nivel] }} />
            {MARCAS.map((m) => <span key={m} className="efk" style={{ left: `${m}%` }} />)}
          </span>
          <span className="efv">{pct(r.eficiencia)}</span>
        </>
      )}
    </button>
  );
}

// a célula de dois andares da tabela e do cartão
const Dois = ({ v, sub, subClasse }) => <>{v == null ? <Traco /> : <span>{v}</span>}{sub ? <small className={subClasse}>{sub}</small> : null}</>;

// as nove colunas do quadro; No prazo e Km ocioso com a dica da linha do Como é calculado (No prazo usa a da eficiência)
function colunas() {
  const sufixo = (c) => (c ? ' two' : '');
  return [
    { id: 'rota', rotulo: 'Rota · funcionário', tdClasse: 'two', celula: (r) => { const c = celulasDaRota(r); return <><span><b>{c.rota}</b>{` · ${c.nome}`}</span><small>{`${c.mat} - ${c.pessoa}`}</small></>; } },
    { id: 'entregas', rotulo: 'Entregas', alinha: 'r', tdClasse: (r) => sufixo(celulasDaRota(r).entregas.valor).trim(), celula: (r) => { const e = celulasDaRota(r).entregas; return e.valor == null ? <Traco /> : <>{e.valor}<small>{e.sub}</small></>; } },
    { id: 'prazo', rotulo: <>No prazo<Ajuda texto={COMO_TEXTO.eficiencia} /></>, hc: true, alinha: 'r', celula: (r) => { const v = celulasDaRota(r).noPrazo; return v == null ? <Traco /> : <span>{v}</span>; } },
    { id: 'naoent', rotulo: <span style={{ fontVariantNumeric: 'normal' }}>Não-entregas</span>, alinha: 'r', celula: (r) => celulasDaRota(r).naoEntregas ?? <Traco /> },
    { id: 'saida', rotulo: 'Saída da UO', alinha: 'r', tdClasse: (r) => (celulasDaRota(r).saida.sub ? 'two' : ''), celula: (r) => { const s = celulasDaRota(r).saida; return <Dois v={s.valor} sub={s.sub} subClasse={s.atraso ? 'ycf' : undefined} />; } },
    { id: 'km', rotulo: 'Km rodado', alinha: 'r', tdClasse: (r) => (celulasDaRota(r).kmRodado.sub ? 'two' : ''), celula: (r) => { const k = celulasDaRota(r).kmRodado; return <Dois v={k.valor} sub={k.sub} />; } },
    { id: 'ocioso', rotulo: <>Km ocioso<Ajuda texto={COMO_TEXTO.km_ocioso} /></>, hc: true, alinha: 'r', celula: (r) => { const v = celulasDaRota(r).kmOcioso; return v == null ? <Traco /> : <span>{v}</span>; } },
    { id: 'alertas', rotulo: 'Alertas', alinha: 'r', tdClasse: (r) => (celulasDaRota(r).alertas.sub ? 'two' : ''), celula: (r) => { const a = celulasDaRota(r).alertas; return a.valor == null ? <Traco /> : <>{a.valor}{a.sub ? <small>{a.sub}</small> : null}</>; } },
    { id: 'eficiencia', rotulo: 'Eficiência', ordena: true, celula: (r) => { const e = celulasDaRota(r).eficiencia; return e ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}><b className="tn">{e.texto}</b><span className={`tgx ${e.cls}`}><i />{e.rotulo}</span></span> : <Traco />; } },
  ];
}

// o esqueleto da tabela no carregando (T11-04): seis linhas, a largura de cada barra no ritmo do quadro
const RITMO = [62, 78, 54, 70, 46, 66, 40, 58, 50, 72];
function TabelaCarregando({ cols }) {
  return (
    <table className="tbl">
      <thead><tr>{cols.map((c) => <th key={c.id} className={[c.alinha === 'r' ? 'r' : '', c.ordena ? 'so' : ''].filter(Boolean).join(' ') || undefined}>{c.hc || c.ordena ? <span className="hc">{c.rotulo}{c.ordena ? <SetaCima /> : null}</span> : c.rotulo}</th>)}</tr></thead>
      <tbody>
        {Array.from({ length: 6 }, (_, i) => (
          <tr key={i}>{cols.map((c, j) => <td key={c.id}><span className="sk" style={{ width: `${RITMO[(3 * i + j) % 10]}%` }} /></td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}
const SetaCima = () => <svg className="i14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 7-7 7 7" /><path d="M12 19V5" /></svg>;

function CartaoRota({ r, aoAbrir, hover }) {
  const c = celulasDaRota(r);
  return (
    <div className={`mcd t11-cartao${hover ? ' sel' : ''}`} role="button" tabIndex={0} onClick={() => aoAbrir(r.rota)}
      onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) { e.preventDefault(); aoAbrir(r.rota); } }}>
      <div className="mch">
        <span className="mct">
          <span><span><b>{c.rota}</b>{` · ${c.nome}`}</span></span>
          <small><span className="seg">{`${c.mat} -`}</span> <span className="seg">{c.pessoa}</span></small>
        </span>
      </div>
      <div className="mst">
        {c.eficiencia ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}><b className="tn">{c.eficiencia.texto}</b><span className={`tgx ${c.eficiencia.cls}`}><i />{c.eficiencia.rotulo}</span></span> : <Traco />}
      </div>
      <dl className="kvl">
        <dt>Entregas</dt><dd>{c.entregas.valor == null ? <Traco /> : <>{c.entregas.valor}<small>{c.entregas.sub}</small></>}</dd>
        <dt>No prazo</dt><dd>{c.noPrazo == null ? <Traco /> : <span>{c.noPrazo}</span>}</dd>
        <dt>Não-entregas</dt><dd>{c.naoEntregas ?? <Traco />}</dd>
        <dt>Saída da UO</dt><dd><Dois v={c.saida.valor} sub={c.saida.sub} subClasse={c.saida.atraso ? 'ycf' : undefined} /></dd>
        <dt>Km rodado</dt><dd><Dois v={c.kmRodado.valor} sub={c.kmRodado.sub} /></dd>
        <dt>Km ocioso</dt><dd>{c.kmOcioso == null ? <Traco /> : <span>{c.kmOcioso}</span>}</dd>
        <dt>Alertas</dt><dd>{c.alertas.valor == null ? <Traco /> : <>{c.alertas.valor}{c.alertas.sub ? <small>{c.alertas.sub}</small> : null}</>}</dd>
      </dl>
    </div>
  );
}

function CartaoCarregando() {
  const l = [[56, 150], [48, 120], [64, 168]];
  return (
    <div className="mcd" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <span className="sk" style={{ width: 132, height: 14 }} />
      <span className="sk" style={{ width: 88, height: 12 }} />
      {l.map(([a, b], i) => (
        <div key={i} style={{ display: 'grid', gridTemplateColumns: '96px minmax(0, 1fr)', alignItems: 'center', height: 20 }}>
          <span className="sk" style={{ width: a, height: 10 }} /><span className="sk" style={{ width: b, height: 12 }} />
        </div>
      ))}
    </div>
  );
}

export default function Operacao({ m, carregando, arranjo, avisoFechado, aoFecharAviso, aoComo, refLink, invertido, aoInverter, aoAbrirRota, hoverRota, rolaDeLado, fade, refTabela }) {
  const celular = arranjo === 'mob';
  const cols = colunas();
  const agrupada = m.agrupa;
  const grupos = agrupada ? [...new Set(m.tabela.map((r) => r.uo))] : [null];
  const rotuloGrupo = (g, n) => `${UOS[g]?.nome ?? g} · ${n} ${n === 1 ? 'rota' : 'rotas'}`;
  const comAviso = m.aviso && !avisoFechado;

  return (
    <>
      {carregando ? (
        <span className="sk t11-sk-aviso" />
      ) : comAviso ? (
        <div className="bn inf sb">
          <Icone de={Info} />
          <span className="bc">
            <b>{m.aviso.titulo}</b>
            <span>{m.aviso.texto}{celular ? <> <button ref={refLink} type="button" className="lk t11-lk" aria-haspopup="dialog" onClick={aoComo}>Como é calculado</button></> : null}</span>
          </span>
          <span className="ba">
            {celular ? null : <button ref={refLink} type="button" className="lk t11-lk" aria-haspopup="dialog" onClick={aoComo}>Como é calculado</button>}
            <button type="button" className="bt g io sm" aria-label="Fechar" onClick={aoFecharAviso}><Icone de={X} /></button>
          </span>
        </div>
      ) : null}

      <div className={`t11-kpis t11-kpis-op${(carregando || m.semNumeros) && !celular ? ' t11-kpis-fixo' : ''}`}>
        {m.kpis.map((k) => <Kpi key={k.id} k={k} carregando={carregando} />)}
      </div>

      <div className="t11-turnos">
        {m.turnos.map((t) => <Turno key={t.id} t={t} carregando={carregando} />)}
      </div>

      <div className={`t11-graficos t11-graficos-op${carregando ? ' t11-graficos-carregando' : ''}`}>
        <div className="chart t11-grafico-ef">
          <div className="chart-h" style={{ alignItems: 'center' }}>
            <span className="chart-t">Eficiência por rota</span>
            <BotaoOrdem invertido={invertido} desligado={carregando || !m.temNumero} aoClicar={aoInverter} />
          </div>
          {carregando ? <span className="sk t11-sk-grafico" /> : (
            <>
              <div className="efl">{m.grafico.map((r) => <RotaDoGrafico key={r.rota} r={r} aoAbrir={aoAbrirRota} />)}</div>
              <div className="eflg">{LEGENDA.map((l) => <span key={l.id}><i style={{ background: COR_NIVEL[l.id] }} />{l.texto}</span>)}</div>
            </>
          )}
        </div>
        <div className="chart t11-grafico-mot">
          <div className="chart-h">
            <span className="chart-t">Não-entregas por motivo</span>
            {carregando ? <span className="sk" style={{ width: 72, height: 10 }} /> : <span className="chart-s">{m.motivos.sub}</span>}
          </div>
          {carregando ? <span className="sk t11-sk-grafico" /> : (
            <>
              {m.motivos.linhas.length ? (
                <div style={{ display: 'flex', flexDirection: 'column', margin: '0 -10px' }}>
                  {m.motivos.linhas.map((l) => (
                    <div key={l.id} className="br" style={{ gridTemplateColumns: 'minmax(0, 1fr) 120px 24px' }}>
                      <span>{l.nome}</span><span className="bk"><i style={{ width: `${l.pct}%` }} /></span><span className="bn2">{l.qtd}</span>
                    </div>
                  ))}
                </div>
              ) : m.motivos.vazio ? (
                <span className="hl" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{m.motivos.vazio}</span>
              ) : null}
              <span className="hl" style={{ marginTop: 'auto', paddingTop: 10, borderTop: '1px solid var(--border)' }}>{NOTA_MOTIVOS}</span>
            </>
          )}
        </div>
      </div>

      {carregando && celular ? (
        <>
          <div style={{ padding: 'var(--space-2) var(--space-1) 0' }}><span className="sk" style={{ width: 96, height: 14 }} /></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}><CartaoCarregando /><CartaoCarregando /><CartaoCarregando /></div>
        </>
      ) : (
        <>
          <div className="t11-titulo" style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-3)' }}>
            <span className="ysh">Por rota</span>
            <span className="hl">{celular ? 'o cartão abre a viagem' : 'a linha abre a viagem na Gestão de viagens'}</span>
          </div>
          {celular ? (
            <div className="t11-cartoes">
              {grupos.map((g) => {
                const rs = m.tabela.filter((r) => !agrupada || r.uo === g);
                return [
                  agrupada ? <span key={`g${g}`} className="mgh">{rotuloGrupo(g, rs.length)}</span> : null,
                  ...rs.map((r) => <CartaoRota key={r.rota} r={r} aoAbrir={aoAbrirRota} hover={hoverRota === r.rota} />),
                ];
              })}
            </div>
          ) : carregando ? (
            <div className="tw t11-tw" style={{ flex: '0 0 auto' }}><TabelaCarregando cols={cols} /></div>
          ) : (
            <div className={rolaDeLado ? 'ttw t11-ttw' : 't11-sem-ttw'}>
              <Tabela colunas={cols} linhas={m.tabela} paginar={false} fixo={false} rotulo="Por rota" classeWrap={rolaDeLado ? 't11-tw-lado' : 't11-tw'}
                grupoDe={agrupada ? (r) => r.uo : undefined} rotuloGrupo={rotuloGrupo} idDaLinha={(r) => r.rota}
                ordem={{ col: 'eficiencia', dir: invertido ? 'desc' : 'asc' }} aoOrdenar={aoInverter}
                aoAbrir={(r) => aoAbrirRota(r.rota)} linhaClasse={(r) => (r.rota === hoverRota ? 'hv' : '')}
                rolaDeLado={rolaDeLado} refWrap={refTabela} />
              {rolaDeLado && fade ? <span className="fade" aria-hidden="true" /> : null}
            </div>
          )}
        </>
      )}
    </>
  );
}
