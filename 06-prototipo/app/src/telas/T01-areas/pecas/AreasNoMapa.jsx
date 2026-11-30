// As áreas da UC no mapa (folhas 11 e 12, Áreas no mapa): o desenho é o do `Area` do motor (mapa/marcadores.jsx), com o
// que a tela pede a mais: o alvo de teclado (Tab chega, Enter marca), o mouse em cima que sobe o preenchimento (M2), a
// vencida e a inativa neutras e tracejadas (D · 4) e o rótulo com código e nome, que não passa da borda da vista.
import { useMapa, NoPonto, usePx } from '../../../mapa/Mapa.jsx';
import { caminhoReto } from '../../../mapa/geometria.js';
import { rotuloDaForma, rotuloNoMapa, LADO_DO_ROTULO } from '../dados.js';

const COR = { operacao: 'var(--area-operacao)', proibida: 'var(--destructive)', neutra: 'var(--neutral-dot)' };

// a forma de uma área: operação em info a 14% com o tracejado 8/5; proibida em destructive a 16%, contínua; marcada, 24%
// e contorno de 3; rascunho, 6% com o pontilhado 1,5/5; vencida e inativa, neutras e tracejadas, como a operação
export function FormaDaArea({ a, fb, marcada = false, aoClicar, rotulo, focavel = true }) {
  const px = usePx();
  const neutra = a.status === 'vigencia_vencida' || a.status === 'inativa';
  const rascunho = a.status === 'rascunho';
  const c = neutra ? COR.neutra : COR[a.uso] || COR.proibida;
  const op = rascunho ? 0.06 : marcada ? 0.24 : a.uso === 'operacao' || neutra ? 0.14 : 0.16;
  const tracejada = !rascunho && (a.uso === 'operacao' || neutra);
  const traco = rascunho
    ? { strokeWidth: px(1.75), strokeDasharray: `${px(1.5)} ${px(5)}`, strokeLinecap: 'round' }
    : { strokeWidth: px(marcada ? 3 : 2), ...(tracejada ? { strokeDasharray: `${px(8)} ${px(5)}` } : null) };
  const alvo = aoClicar ? {
    'data-alvo-do-mapa': '', role: 'button', 'aria-label': rotulo, 'aria-pressed': marcada, tabIndex: focavel ? 0 : -1,
    onClick: (e) => { e.stopPropagation(); aoClicar(e); },
    onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aoClicar(e); } },
  } : {};
  const comum = {
    className: `t01-forma${aoClicar ? ' clicavel' : ''}${marcada ? ' marcada' : ''}`,
    fillOpacity: op, strokeLinejoin: 'round', ...traco,
    style: { fill: c, stroke: c },
    'data-obstaculo': '', ...alvo,
  };
  if (fb.tipo === 'raio') return <circle cx={fb.c[0].toFixed(1)} cy={fb.c[1].toFixed(1)} r={fb.r.toFixed(1)} {...comum} />;
  return <path d={caminhoReto(fb.pts, true)} {...comum} />;
}

// o rótulo: a pílula de 22 em surface com a borda e o nome na cor do uso; o retângulo de fora, invisível, é a folga
// de 1 que os nomes do mapa respeitam (os quadros)
export function RotuloDaArea({ a, fb, lado, aoClicar, vista }) {
  const { z } = useMapa();
  const texto = rotuloNoMapa(a);
  const r = rotuloDaForma(fb, texto, lado, z);
  // com o centro dentro da vista, a pílula fica inteira dentro dela, a 8 da borda (T01-01, celular)
  let x = r.x;
  if (vista && x >= vista.x && x <= vista.x + vista.w) {
    const meia = r.w / 2 / z;
    x = Math.min(Math.max(x, vista.x + 8 / z + meia), vista.x + vista.w - 8 / z - meia);
  }
  const neutra = a.status === 'vigencia_vencida' || a.status === 'inativa' || a.status === 'rascunho';
  const cor = neutra ? 'var(--muted-foreground)' : a.uso === 'operacao' ? 'var(--area-operacao)' : 'var(--destructive-fg)';
  const clique = aoClicar ? { 'data-alvo-do-mapa': '', onClick: (e) => { e.stopPropagation(); aoClicar(e); } } : null;
  const classe = `t01-rotulo${aoClicar ? ' clicavel' : ''}`;
  // a folga que os nomes do mapa respeitam em volta da pílula: 1; no rótulo trocado de lado (que fugiu da faixa do Editar
  // forma), a folga de 4 da faixa (calibrada no T01-06 com testes/obstaculos.mjs)
  const f = lado === 'cima-trocado' ? 4 : 1;
  const corpo = (dx, dy) => (
    <>
      <rect x={(dx - r.w / 2 - f).toFixed(1)} y={(dy - 15 - f).toFixed(1)} width={(r.w + 2 * f).toFixed(1)} height={22 + 2 * f} fill="none" stroke="none" />
      <rect x={(dx - r.w / 2).toFixed(1)} y={(dy - 15).toFixed(1)} width={r.w.toFixed(1)} height="22" rx="11" style={{ fill: 'var(--surface)', stroke: 'var(--border)' }} />
      <text x={dx.toFixed(1)} y={dy.toFixed(1)} textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" style={{ fill: cor, fontVariantNumeric: 'tabular-nums' }}>{texto}</text>
    </>
  );
  // no zoom 1, sem transformação, como o quadro desenha (o texto cai no mesmo pixel); fora dele, a pílula não cresce
  if (Math.abs(z - 1) < 1e-6) return <g className={classe} data-obstaculo="" {...clique}>{corpo(x, r.y)}</g>;
  return <NoPonto x={x} y={r.y} className={classe} {...clique}>{corpo(0, 0)}</NoPonto>;
}

// o lado do rótulo: o do desenho; trocado quando bate numa peça do mapa (a faixa do Editar forma)
export function ladoDoRotulo(a, fb, pecas = []) {
  const lado = LADO_DO_ROTULO[a.codigo] || 'cima';
  if (!pecas.length) return lado;
  const r = rotuloDaForma(fb, rotuloNoMapa(a), lado);
  const [x, y, w, h] = r.caixa;
  const bate = pecas.some(([px0, py0, pw, ph]) => !(x + w < px0 || x > px0 + pw || y + h < py0 || y > py0 + ph));
  if (!bate) return lado;
  return lado === 'baixo' ? 'cima-trocado' : 'baixo';
}

// a camada inteira: as formas primeiro, os rótulos por cima
export function CamadaDasAreas({ itens, marcada, aoClicar, pecas = [], semClique = false }) {
  const { vista } = useMapa();
  return (
    <g className="t01-areas">
      {itens.map(({ a, fb }) => (
        <FormaDaArea key={`f-${a.codigo}`} a={a} fb={fb} marcada={marcada === a.codigo}
          aoClicar={semClique ? null : () => aoClicar(a)} rotulo={`${a.codigo} · ${a.nome}`} />
      ))}
      {itens.map(({ a, fb }) => (
        <RotuloDaArea key={`r-${a.codigo}`} a={a} fb={fb} lado={ladoDoRotulo(a, fb, pecas)} vista={vista}
          aoClicar={semClique ? null : () => aoClicar(a)} />
      ))}
    </g>
  );
}
