// O calendário de dia único dos campos de data do modal de exportar (folha 07; 09-interacao/telas/T12.md, Data inicial e
// Data final): fecha no primeiro clique, com Hoje, Ontem e Limpar no rodapé. É o da peça comum (ds/Calendario.jsx), com o que
// o relatório pede a mais: o dia depois de hoje fica apagado, com a dica "O relatório vai até hoje" (D 28/11, 6), e as setas
// andam nos dias (←→ um dia, ↑↓ uma semana, Page Up e Page Down um mês, Home e End a semana), como a matriz pede.
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import { HOJE, ONTEM, somaDias, diaDaSemana, NOMES_MES } from '../../../simulacao/relogio.js';
import { data as fData } from '../../../dados/formatos.js';

const SEMANA = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const iso = (a, m, d) => `${a}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const mesDe = (d) => [Number(d.slice(0, 4)), Number(d.slice(5, 7))];
function somaMes(d, n) {
  const [a, m] = mesDe(d);
  const t = a * 12 + (m - 1) + n;
  const na = Math.floor(t / 12); const nm = (t % 12) + 1;
  const ult = Number(somaDias(iso(nm === 12 ? na + 1 : na, nm === 12 ? 1 : nm + 1, 1), -1).slice(8, 10));
  return iso(na, nm, Math.min(Number(d.slice(8, 10)), ult));
}
function diasDoMes(a, m) {
  const primeiro = iso(a, m, 1);
  const inicio = somaDias(primeiro, -diaDaSemana(primeiro));
  return Array.from({ length: 42 }, (_, i) => somaDias(inicio, i)).filter((d, i, arr) => i < 35 || arr.slice(35).some((x) => x.slice(5, 7) === String(m).padStart(2, '0')));
}

export const DICA_DO_FUTURO = 'O relatório vai até hoje';

export default function CalendarioDia({ valor, aoMudar, aoFechar, max = HOJE, focar = false }) {
  const [foco, setFoco] = useState(() => (valor && valor <= max ? valor : max));
  const [ym, setYm] = useState(() => mesDe(foco));
  const grade = useRef(null);
  const focaDepois = useRef(focar);
  const bloqueado = (d) => !!max && d > max;
  const dias = diasDoMes(ym[0], ym[1]);

  // o dia em foco recebe o foco do teclado quando a pessoa chega pelas setas
  useEffect(() => {
    if (!focaDepois.current) return;
    grade.current?.querySelector(`[data-dia="${foco}"]`)?.focus({ preventScroll: true });
  }, [foco, ym]);

  const vai = (d) => { focaDepois.current = true; setFoco(d); setYm(mesDe(d)); };
  const escolhe = (d) => { if (bloqueado(d)) return; aoMudar(d); aoFechar?.(); };
  const tecla = (e) => {
    const passos = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (passos[e.key] != null) { e.preventDefault(); vai(somaDias(foco, passos[e.key])); return; }
    if (e.key === 'PageUp' || e.key === 'PageDown') { e.preventDefault(); vai(somaMes(foco, e.key === 'PageUp' ? -1 : 1)); return; }
    if (e.key === 'Home') { e.preventDefault(); vai(somaDias(foco, -diaDaSemana(foco))); return; }
    if (e.key === 'End') { e.preventDefault(); vai(somaDias(foco, 6 - diaDaSemana(foco))); return; }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); escolhe(foco); }
  };
  const nav = (n) => setYm(([a, m]) => { const t = m + n; return t < 1 ? [a - 1, 12] : t > 12 ? [a + 1, 1] : [a, t]; });

  return (
    <>
      <div style={{ padding: 'var(--space-3) var(--space-4) 14px', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div className="mh">
            <button type="button" className="nav" aria-label="Mês anterior" onClick={() => nav(-1)}><Icone de={ChevronLeft} /></button>
            {cap(NOMES_MES[ym[1] - 1])} {ym[0]}
            <button type="button" className="nav" aria-label="Próximo mês" onClick={() => nav(1)}><Icone de={ChevronRight} /></button>
          </div>
          <div ref={grade} className="cal" role="grid" aria-label={`${cap(NOMES_MES[ym[1] - 1])} ${ym[0]}`} onKeyDown={tecla}>
            {SEMANA.map((s, i) => <span key={`w${i}`} className="wd" aria-hidden="true">{s}</span>)}
            {dias.map((d) => {
              const fora = Number(d.slice(5, 7)) !== ym[1];
              const ds = bloqueado(d);
              const c = `${fora ? ' m' : ''}${d === HOJE ? ' t' : ''}${d === valor ? ' s' : ''}${ds ? ' ds' : ''}`;
              return (
                <button type="button" key={d} data-dia={d} className={`d${c}`} aria-label={fData(d)} aria-pressed={d === valor}
                  aria-disabled={ds || undefined} title={ds ? DICA_DO_FUTURO : undefined} tabIndex={d === foco ? 0 : -1}
                  onClick={() => escolhe(d)}>
                  {Number(d.slice(8, 10))}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <div className="pf">
        <span>
          <button type="button" className="lk-at" onClick={() => escolhe(HOJE)}>Hoje</button>
          {' · '}
          <button type="button" className="lk-at" onClick={() => escolhe(ONTEM)}>Ontem</button>
        </span>
        <button type="button" className="btn gh t12-limpar" onClick={() => { aoMudar(null); aoFechar?.(); }}>Limpar</button>
      </div>
    </>
  );
}
