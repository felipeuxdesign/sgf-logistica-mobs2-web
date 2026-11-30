// Alertas por hora (folha 13, Gráfico por hora): uma barra por hora, de 00h a 23h, em primary; hora sem alerta fica
// vazia; três linhas dão a escala (0, a metade e o topo, de 4 pra cima, em número par). Desenha pronto, sem crescer
// do zero (movimento.md, Gráfico). O número aparece no mouse em cima, depois da espera da dica, e no toque, num toque;
// a barra apontada clareia (primary-hover). Não filtra. A largura é a do cartão: o eixo vai de 24 até 2 antes da borda.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePresenca, tempoDoToken } from '../../../ds/presenca.js';

const ALTURA = 150;
const BASE = 126; // a linha do zero
const TOPO = 8; // a linha do topo da escala
const X0 = 24;

export default function PorHora({ porHora = [], carregando = false }) {
  const caixa = useRef(null);
  const [w, setW] = useState(0);
  const [ativa, setAtiva] = useState(null);
  const espera = useRef(0);
  useLayoutEffect(() => {
    const el = caixa.current; if (!el) return undefined;
    const mede = () => setW(el.clientWidth);
    mede();
    const ro = new ResizeObserver(mede); ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => () => clearTimeout(espera.current), []);

  const max = Math.max(0, ...porHora);
  const topo = Math.max(4, Math.ceil(max / 2) * 2);
  const passo = w ? (w - 2 - X0) / 24 : 0;
  const yDe = (n) => BASE - (n / topo) * (BASE - TOPO);
  const tip = usePresenca(ativa != null);
  const [ultima, setUltima] = useState(null);
  useEffect(() => { if (ativa != null) setUltima(ativa); }, [ativa]);

  const mostra = (h, imediato) => {
    clearTimeout(espera.current);
    if (imediato) { setAtiva(h); return; }
    espera.current = setTimeout(() => setAtiva(h), tempoDoToken('--delay-tip'));
  };
  const esconde = () => { clearTimeout(espera.current); setAtiva(null); };
  const hh = (h) => `${String(h).padStart(2, '0')}h`;
  const conta = (n) => (n === 1 ? '1 alerta' : `${n} alertas`);

  const mostrada = ativa ?? ultima;
  return (
    <div ref={caixa} style={{ position: 'relative' }}>
      {carregando ? <span className="sk" style={{ width: '100%', height: ALTURA, borderRadius: 'var(--radius-sm)' }} /> : w ? (
        <svg viewBox={`0 0 ${w} ${ALTURA}`} width={w} height={ALTURA} style={{ display: 'block' }} role="img" aria-label="Alertas por hora">
          <line x1={X0} x2={w - 2} y1={BASE.toFixed(1)} y2={BASE.toFixed(1)} strokeWidth="1" style={{ stroke: 'var(--border)' }} />
          <text x="16" y={(BASE + 4).toFixed(1)} textAnchor="end" fontSize="12" style={{ fill: 'var(--muted-foreground)', fontVariantNumeric: 'tabular-nums' }}>0</text>
          <line x1={X0} x2={w - 2} y1={yDe(topo / 2).toFixed(1)} y2={yDe(topo / 2).toFixed(1)} strokeWidth="1" strokeDasharray="3 3" style={{ stroke: 'var(--border)' }} />
          <text x="16" y={(yDe(topo / 2) + 4).toFixed(1)} textAnchor="end" fontSize="12" style={{ fill: 'var(--muted-foreground)', fontVariantNumeric: 'tabular-nums' }}>{topo / 2}</text>
          <line x1={X0} x2={w - 2} y1={TOPO.toFixed(1)} y2={TOPO.toFixed(1)} strokeWidth="1" strokeDasharray="3 3" style={{ stroke: 'var(--border)' }} />
          <text x="16" y={(TOPO + 4).toFixed(1)} textAnchor="end" fontSize="12" style={{ fill: 'var(--muted-foreground)', fontVariantNumeric: 'tabular-nums' }}>{topo}</text>
          {porHora.map((n, h) => (n > 0 ? (
            <rect key={h} x={(X0 + h * passo + 2).toFixed(1)} y={yDe(n).toFixed(1)} width={(passo - 4).toFixed(1)} height={(BASE - yDe(n)).toFixed(1)} rx="2"
              style={{ fill: ativa === h ? 'var(--primary-hover)' : 'var(--primary)', transition: 'fill var(--dur-fast) var(--ease)' }} />
          ) : null))}
          {[0, 6, 12, 18].map((h) => (
            <text key={h} x={(X0 + h * passo + passo / 2).toFixed(1)} y="144" textAnchor="middle" fontSize="12" style={{ fill: 'var(--muted-foreground)', fontVariantNumeric: 'tabular-nums' }}>{hh(h)}</text>
          ))}
          <text x={(w - 2).toFixed(1)} y="144" textAnchor="end" fontSize="12" style={{ fill: 'var(--muted-foreground)', fontVariantNumeric: 'tabular-nums' }}>23h</text>
          {/* o alvo de cada hora com alerta: a coluna inteira, pro mouse, o toque e o teclado */}
          {porHora.map((n, h) => (n > 0 ? (
            <rect key={`a${h}`} x={(X0 + h * passo).toFixed(1)} y="0" width={passo.toFixed(1)} height={BASE} fill="transparent" tabIndex={0} role="img"
              aria-label={`${hh(h)} · ${conta(n)}`} style={{ outlineOffset: 0 }}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') mostra(h, false); }}
              onPointerLeave={(e) => { if (e.pointerType === 'mouse') esconde(); }}
              onPointerDown={(e) => { if (e.pointerType !== 'mouse') { if (ativa === h) esconde(); else mostra(h, true); } }}
              onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) mostra(h, true); }} onBlur={esconde} />
          ) : null))}
        </svg>
      ) : null}
      {tip.montado && mostrada != null && porHora[mostrada] > 0 ? (
        <span ref={tip.ref} data-estado={tip.estado} className="htip cam-dica" role="tooltip"
          style={{ left: Math.round(X0 + mostrada * passo + passo / 2), top: Math.round(yDe(porHora[mostrada]) - 8), pointerEvents: 'none', zIndex: 2 }}>
          <b style={{ fontWeight: 600 }}>{hh(mostrada)}</b> · {conta(porHora[mostrada])}
        </span>
      ) : null}
    </div>
  );
}
