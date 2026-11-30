// Data e período (folha 07): calendários diferentes. O dia único fecha no primeiro clique, com Hoje e Ontem no rodapé;
// o período mostra um mês só (direção do Felipe e do PO, 01/12; a folha 07 ainda mostra dois), com os atalhos à
// esquerda, fecha no segundo clique, e o rodapé confirma o intervalo e a duração. O limite de dias da tela bloqueia os
// dias além dele, e o período não passa de hoje (as telas com período mostram o que já aconteceu); o porquê aparece na
// dica do mouse e, no clique ou no toque, no rodapé (P7; 01/12: no toque não há dica). Hoje com anel, escolhido cheio.
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Icone from './Icone.jsx';
import { HOJE, ONTEM, somaDias, diasEntre, diaDaSemana, NOMES_MES } from '../simulacao/relogio.js';
import { data as fData } from '../dados/formatos.js';

const SEMANA = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const iso = (a, m, d) => `${a}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function diasDoMes(a, m) {
  const primeiro = iso(a, m, 1);
  const inicio = somaDias(primeiro, -diaDaSemana(primeiro));
  return Array.from({ length: 42 }, (_, i) => somaDias(inicio, i)).filter((d, i, arr) => i < 35 || arr.slice(35).some((x) => x.slice(5, 7) === String(m).padStart(2, '0')));
}

function Mes({ a, m, navAntes, navDepois, depoisBloqueado, aoNav, classeDe, aoClicar, aoPassar, dicaDe }) {
  const dias = diasDoMes(a, m);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div className="mh">
        {navAntes ? <button type="button" className="nav" aria-label="Mês anterior" onClick={() => aoNav(-1)}><Icone de={ChevronLeft} /></button> : <span style={{ width: 28 }} />}
        {cap(NOMES_MES[m - 1])} {a}
        {navDepois ? (
          <button type="button" className={`nav${depoisBloqueado ? ' ds' : ''}`} aria-label="Próximo mês" aria-disabled={depoisBloqueado ? 'true' : undefined}
            title={depoisBloqueado || undefined} onClick={() => aoNav(1)}><Icone de={ChevronRight} /></button>
        ) : <span style={{ width: 28 }} />}
      </div>
      {/* o mouse que sai do mês apaga a prévia do intervalo (01/12) */}
      <div className="cal" role="grid" onMouseLeave={() => aoPassar?.(null)}>
        {SEMANA.map((s, i) => <span key={`w${i}`} className="wd" aria-hidden="true">{s}</span>)}
        {dias.map((d) => {
          const fora = Number(d.slice(5, 7)) !== m;
          const c = classeDe(d);
          return (
            <button type="button" key={d} className={`d${fora ? ' m' : ''}${c}`} aria-label={fData(d)} title={dicaDe?.(d) || undefined}
              aria-disabled={c.includes(' ds') || undefined} onClick={() => aoClicar(d)} onMouseEnter={() => aoPassar?.(d)}>
              {Number(d.slice(8, 10))}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function CalendarioDia({ valor, aoMudar, aoFechar, aceitaFuturo = true }) {
  const base = valor || HOJE;
  const [ym, setYm] = useState([Number(base.slice(0, 4)), Number(base.slice(5, 7))]);
  const nav = (n) => setYm(([a, m]) => { const t = m + n; return t < 1 ? [a - 1, 12] : t > 12 ? [a + 1, 1] : [a, t]; });
  const bloqueado = (d) => !aceitaFuturo && d > HOJE;
  const classe = (d) => `${d === HOJE ? ' t' : ''}${d === valor ? ' s' : ''}${bloqueado(d) ? ' ds' : ''}`;
  return (
    <>
      <div style={{ padding: '12px 16px 14px', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <Mes a={ym[0]} m={ym[1]} navAntes navDepois aoNav={nav} classeDe={classe}
          dicaDe={(d) => (bloqueado(d) ? 'Esta tela não mostra dia que ainda não chegou' : '')}
          aoClicar={(d) => { if (bloqueado(d)) return; aoMudar(d); aoFechar?.(); }} />
      </div>
      <div className="pf">
        <span>
          <button type="button" className="lk-at" onClick={() => { aoMudar(HOJE); aoFechar?.(); }}>Hoje</button>
          {' · '}
          <button type="button" className="lk-at" onClick={() => { aoMudar(ONTEM); aoFechar?.(); }}>Ontem</button>
        </span>
        <button type="button" className="btn gh" style={{ height: 28, padding: '0 var(--space-2)' }} onClick={() => { aoMudar(null); aoFechar?.(); }}>Limpar</button>
      </div>
    </>
  );
}

// cada atalho com o maior intervalo que ele pode dar: o que não cabe no limite de dias da tela não aparece nela, em
// vez de ficar sempre apagado (direção do Felipe, 01/12: no Replay, de 7 dias, os três de 30 dias ou mais nunca
// acendiam). A conta é pelo maior intervalo, e não pelo de hoje, pra lista não mudar com o dia do mês
const ATALHOS = [
  ['Hoje', 1, () => [HOJE, HOJE]],
  ['Ontem', 1, () => [ONTEM, ONTEM]],
  ['Últimos 7 dias', 7, () => [somaDias(HOJE, -6), HOJE]],
  ['Últimos 30 dias', 30, () => [somaDias(HOJE, -29), HOJE]],
  ['Este mês', 31, () => [`${HOJE.slice(0, 8)}01`, HOJE]],
  ['Mês passado', 31, () => { const a = Number(HOJE.slice(0, 4)); const m = Number(HOJE.slice(5, 7)); const pm = m === 1 ? 12 : m - 1; const pa = m === 1 ? a - 1 : a; const ult = somaDias(iso(a, m, 1), -1); return [iso(pa, pm, 1), ult]; }],
];

// a largura do período aberto: os atalhos (160) e o mês (280, com 20 de cada lado), mais a borda da camada
export const LARGURA_DO_PERIODO = 482;

const FUTURO = 'Esta tela não mostra dia que ainda não chegou';

export function CalendarioPeriodo({ valor, aoMudar, aoFechar, limiteDias, aceitaFuturo = false }) {
  // abre no mês do fim do período (o fim costuma ser hoje, e o hoje fica à vista); o começo que caiu no mês de antes
  // aparece marcado nos dias de fora da primeira linha, e a seta volta um mês
  const base = valor?.fim || valor?.ini || HOJE;
  const [ym, setYm] = useState([Number(base.slice(0, 4)), Number(base.slice(5, 7))]);
  const [meio, setMeio] = useState(null); // o primeiro clique, esperando o segundo
  const [passando, setPassando] = useState(null);
  const [aviso, setAviso] = useState(null); // o porquê do clique que não deu, no rodapé (no toque não há a dica do mouse)
  const alemDoLimite = (d) => limiteDias && meio && Math.abs(diasEntre(meio, d)) + 1 > limiteDias;
  const motivo = (d) => (!aceitaFuturo && d > HOJE ? FUTURO : alemDoLimite(d) ? `O período vai até ${limiteDias} dias` : '');
  // depois do mês de hoje, só dia que ainda não chegou: a seta pra frente para no mês de hoje
  const depoisBloqueado = !aceitaFuturo && iso(ym[0], ym[1], 1) >= `${HOJE.slice(0, 8)}01` ? FUTURO : null;
  const nav = (n) => {
    if (n > 0 && depoisBloqueado) { setAviso(depoisBloqueado); return; }
    setAviso(null);
    setYm(([a, m]) => { const t = m + n; return t < 1 ? [a - 1, 12] : t > 12 ? [a + 1, 1] : [a, t]; });
  };
  // a prévia do intervalo segue o mouse só até onde dá pra escolher
  const ini = meio || valor?.ini;
  const fim = meio ? (passando && passando >= meio && !motivo(passando) ? passando : null) : valor?.fim;
  const classe = (d) => {
    let c = '';
    if (d === HOJE) c += ' t';
    if (ini && fim && d > ini && d < fim) c += ' r';
    if (ini && d === ini) c += fim && fim !== ini ? ' rs' : ' s';
    if (fim && d === fim && fim !== ini) c += ' re';
    if (motivo(d)) c += ' ds';
    return c;
  };
  const clica = (d) => {
    const m = motivo(d);
    if (m) { setAviso(m); return; }
    setAviso(null);
    if (!meio) { setMeio(d); return; }
    const [a, b] = d < meio ? [d, meio] : [meio, d];
    setMeio(null); aoMudar({ ini: a, fim: b }); aoFechar?.();
  };
  const atalhos = ATALHOS.filter(([, maior]) => !limiteDias || maior <= limiteDias);
  // com o primeiro clique esperando o segundo, nenhum atalho fica marcado: o período à vista já não é o dele
  const ativo = meio ? null : atalhos.find(([, , f]) => { const [a, b] = f(); return valor && a === valor.ini && b === valor.fim; })?.[0];
  const dur = ini && fim ? diasEntre(ini, fim) + 1 : null;
  return (
    <>
      {/* a peça mede a própria largura: onde os atalhos não cabem do lado do mês, eles sobem (extras.css, .cal-periodo) */}
      <div className="cal-periodo">
        <div className="cal-corpo">
          <div className="cal-atalhos">
            {atalhos.map(([r, , f]) => {
              const [a, b] = f();
              return (
                <button type="button" key={r} className={`at${ativo === r ? ' on' : ''}`}
                  onClick={() => { aoMudar({ ini: a, fim: b }); aoFechar?.(); }}>{r}</button>
              );
            })}
          </div>
          <div className="cal-meses">
            {/* um mês só, com as duas setas: os atalhos do lado e o mês, como nos painéis e sistemas de gestão */}
            <Mes a={ym[0]} m={ym[1]} navAntes navDepois depoisBloqueado={depoisBloqueado} aoNav={nav} classeDe={classe} aoClicar={clica}
              aoPassar={(d) => { setPassando(d); if (d && !motivo(d)) setAviso(null); }} dicaDe={motivo} />
          </div>
        </div>
      </div>
      <div className="pf">
        <span aria-live="polite">
          {aviso || (ini && fim ? `${fData(ini)} a ${fData(fim)} · ${dur} ${dur === 1 ? 'dia' : 'dias'}`
            : meio ? (limiteDias ? `Escolha o último dia · até ${limiteDias} dias` : 'Escolha o último dia') : '')}
        </span>
        <button type="button" className="btn gh" style={{ height: 28, padding: '0 var(--space-2)' }} onClick={() => { setMeio(null); setAviso(null); aoMudar(null); aoFechar?.(); }}>Limpar</button>
      </div>
    </>
  );
}
