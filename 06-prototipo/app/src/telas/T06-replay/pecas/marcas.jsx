// As peças do mapa do Replay, copiadas dos quadros da T06 (C-223: as do Replay do SGF Waste, nas cores do Logística):
// o veículo com o anel do ativo que toca, a rodela do posicionamento, o ponto do ativo parado na cor da faixa (a cerca da
// parada, o raio, saiu em 02/12), a UO com o nome no halo e o rótulo da rota no começo do previsto. Tudo em coordenadas da base; o
// marcador mantém o tamanho na tela em qualquer zoom (NoPonto) e o traço divide pelo zoom (usePx), como os quadros.
import { DesenhoDoVeiculo, DesenhoDaRodela, CercaDaUo, DesenhoDaUo } from '../../../mapa/marcadores.jsx';
import { NoPonto } from '../../../mapa/Mapa.jsx';

const st = (o) => ({ style: o });
const teclaDeClique = (fn) => (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(e); } };

// o alvo invisível: 24 no mouse e 44 no toque (09-interacao/mapa.md, O que se clica no mapa)
function Alvo({ r = 12 }) {
  return <circle className="t06-alvo" r={r} style={{ fill: 'transparent' }} />;
}

// o veículo: o anel do ativo que toca (aparece em 180, some em 120), o contorno, o círculo na cor de série com a seta
// da direção e o código em cima, que sobe pra dar lugar ao anel
export function VeiculoReplay({ x, y, cor, rumo, codigo, tocando, aoClicar, rotulo }) {
  return (
    <NoPonto x={x} y={y} data-alvo-do-mapa="" onClick={aoClicar} role="button" aria-label={rotulo} tabIndex={0}
      onKeyDown={teclaDeClique(aoClicar)} className="t06-alvo-mapa">
      <Alvo r={16.5} />
      <DesenhoDoVeiculo cor={cor} rumo={rumo} foco={tocando} />
      <text y={tocando ? -27 : -21} className={`t06-nome${tocando ? ' alto' : ''}`} textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" strokeWidth="3.5" strokeLinejoin="round"
        {...st({ fill: 'var(--foreground)', stroke: 'var(--map-land)', paintOrder: 'stroke' })}>{codigo}</text>
      {/* o foco do teclado, por cima do desenho: o anel de 2 com folga de 2 por fora do anel do ativo que toca (r 19,6), o
          mesmo no veículo escolhido ou não, como no Ao vivo (04/12); antes ficava embaixo do veículo e quase não se via */}
      <circle className="t06-foco" r="23.6" />
    </NoPonto>
  );
}

// a rodela do posicionamento: cinza, com a seta da direção; aberta, clara com o halo; o mouse em cima faz crescer
export function Rodela({ x, y, rumo, aberta = false, aoClicar, rotulo }) {
  const clicavel = !!aoClicar;
  return (
    <NoPonto x={x} y={y} data-alvo-do-mapa={clicavel ? '' : undefined} onClick={aoClicar} role={clicavel ? 'button' : undefined}
      aria-label={clicavel ? rotulo : undefined} aria-pressed={clicavel ? aberta : undefined} tabIndex={clicavel ? 0 : undefined}
      onKeyDown={clicavel ? teclaDeClique(aoClicar) : undefined} className={clicavel ? 't06-alvo-mapa' : undefined}
      style={clicavel ? undefined : { pointerEvents: 'none' }}>
      {clicavel ? <Alvo /> : null}
      <g className="t06-rodela"><DesenhoDaRodela rumo={rumo} marcada={aberta} /></g>
    </NoPonto>
  );
}

// o ponto do ativo parado: a bola na cor da faixa de tempo, com o contorno escuro
// grande: com o Posicionamento ligado, o ponto cresce 20% pra se destacar das rodelas e ficar fácil de clicar (decisão
// do Felipe, 30/11); o tamanho na tela não muda com o zoom (o zoom separa, não aumenta)
export function PontoParado({ x, y, faixa, aoClicar, rotulo, dica, grande = false }) {
  const c = `var(--${faixa})`;
  const e = grande ? 1.2 : 1;
  const { ref: _ref, ...dicaSemRef } = dica || {}; // eslint-disable-line no-unused-vars
  return (
    <NoPonto x={x} y={y} data-alvo-do-mapa="" onClick={aoClicar} role="button" aria-label={rotulo} tabIndex={0}
      onKeyDown={teclaDeClique(aoClicar)} className="t06-alvo-mapa" {...dicaSemRef}>
      <Alvo r={13.75 * e} />
      <circle r={13.75 * e} fill="none" strokeWidth="1.5" {...st({ stroke: 'var(--surface)' })} />
      <circle r={12 * e} fillOpacity="0.5" strokeWidth="2" {...st({ fill: c, stroke: c })} />
    </NoPonto>
  );
}

// a UO: a cerca tracejada (r 42 na base), o marcador de 28 com o armazém e o nome embaixo, com o halo da terra
export function UoReplay({ x, y, nome }) {
  return (
    <>
      <CercaDaUo x={x} y={y} />
      <NoPonto x={x} y={y}><DesenhoDaUo nome={nome} /></NoPonto>
    </>
  );
}

// o rótulo da rota: o chip em accent no começo do previsto, com o código e o nome (folha 11; o T06-09)
export const larguraDoRotulo = (texto) => [...texto].length * 12 * 0.5375 + 20;
export function RotuloDaRota({ x, y, texto }) {
  const w = larguraDoRotulo(texto);
  return (
    <NoPonto x={x} y={y} obstaculo={false}>
      <rect x="48" y="-17" width={w.toFixed(1)} height="22" rx="11" {...st({ fill: 'var(--surface)', stroke: 'var(--accent-brd)' })} />
      <text x={(48 + w / 2).toFixed(1)} y="-2" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" {...st({ fill: 'var(--accent-fg)', fontVariantNumeric: 'tabular-nums' })}>{texto}</text>
    </NoPonto>
  );
}
