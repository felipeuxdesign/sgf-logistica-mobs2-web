// O trecho do alerta e o episódio de área (folha 12, "Trecho do alerta e episódio de área"): o mapa parado do modal de
// detalhe da Violações e ocorrências (T09-01, T09-04, T09-05) e do Registros de áreas (T10-01). Só arrastar e zoom
// (09-interacao/mapa.md); nada nele é clicável. O desenho é o dos quadros:
// - a área (16% e contorno 2; marcada no registro, 24% e 3), o previsto tracejado embaixo e o realizado em primary;
// - o trecho do alerta: 6 na cor da severidade por cima do realizado, sobre o contorno escuro de 10;
// - no desvio, o pino do alerta no começo do trecho e a pílula do tempo fora, em cima do trecho;
// - no episódio de área, o ponto da entrada e o da saída, cada um com a pílula da hora, e a etiqueta da área embaixo dela;
// - o veículo no fim do realizado, com o nome; parado na parada não prevista; com o halo enquanto o alerta pede alguém.
// Tudo vem do mock (alertas.json e registros.json, `mapa`; a forma da área, areas.json). Os textos das pílulas a tela
// compõe (04-dados/mock/_notas/acompanhamento.md). O mapa não mede nada (P-08): a direção do veículo é a do último
// pedaço do realizado, só pra a seta apontar pra onde ele ia.
import { useMemo } from 'react';
import Mapa, { NoPonto, obstaculosDaLinha, usePx, useMapa } from '../../../mapa/Mapa.jsx';
import { Area, Previsto, Realizado, Veiculo } from '../../../mapa/marcadores.jsx';
import { P, PP, caminhoReto } from '../../../mapa/geometria.js';

const PX_POR_M = 64 / 1000; // a base tem 64 px por km (05-recursos/mapa/mapa.md)
const COR_DA_SEVERIDADE = { alta: 'var(--destructive)', media: 'var(--warning)', baixa: 'var(--info)' };
const TEXTO_DA_SEVERIDADE = { alta: 'var(--destructive-fg)', media: 'var(--warning-fg)', baixa: 'var(--info-fg)' };

// a pílula do mapa (22 de altura, raio 11, surface com o contorno border): a largura é a dos quadros, 6,6 por letra e 8 de
// cada lado (a fonte de 12 · 600 com os números tabulares)
const larguraDaPilula = (t) => [...t].length * 6.6 + 16;

// a etiqueta da área embaixo dela: no raio, 21 abaixo do círculo (a faixa da pílula da entrada fica livre); no polígono,
// 11 abaixo do ponto mais baixo. O meio é o da forma; a A-01 fica onde o quadro do T09-04 põe (a regra do gerador não
// sai do desenho; a posição é a do quadro, em coordenadas da base)
const MEIO_DA_ETIQUETA = { 'A-01': 970.4 };

export function formaDaArea(area) {
  const f = area?.forma;
  if (!f) return null;
  if (f.tipo === 'raio' && f.centro) {
    const [cx, cy] = P(f.centro[0], f.centro[1]);
    const r = f.raio_m * PX_POR_M;
    return { tipo: 'raio', centro: [cx, cy], raio: r, caixa: [cx - r, cy - r, cx + r, cy + r] };
  }
  if (f.tipo === 'poligono' && f.pontos) {
    const pts = PP(f.pontos);
    const xs = pts.map((p) => p[0]); const ys = pts.map((p) => p[1]);
    return { tipo: 'poligono', pontos: pts, caixa: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], meioX: xs.reduce((s, v) => s + v, 0) / xs.length };
  }
  return null;
}

// a direção pra onde o veículo ia: o último pedaço do realizado (0 pra cima, em graus inteiros, como os quadros)
function direcaoNoFim(pts) {
  if (!pts || pts.length < 2) return null;
  const [ax, ay] = pts[pts.length - 2]; const [bx, by] = pts[pts.length - 1];
  return Math.round((Math.atan2(bx - ax, -(by - ay)) * 180) / Math.PI);
}

// as pílulas e os pontos da área vão em coordenadas da base, como os quadros desenham (o texto dentro de um grupo
// transladado sai com o antisserrilhado diferente); fora do zoom 1, a medida se divide pelo zoom e o tamanho na tela fica
const um = (v) => Math.round(v * 10) / 10;
function PilulaNaBase({ x, y, w, texto, cor = 'var(--foreground)' }) {
  // (x, y): o canto de cima à esquerda; (cx): o meio do texto; tudo na base
  const { z } = useMapa();
  const k = 1 / z;
  const rx = um(x); const ry = um(y);
  return (
    <g data-obstaculo="">
      <rect x={rx} y={ry} width={um(w * k)} height={22 * k} rx={11 * k} strokeWidth={k} style={{ fill: 'var(--surface)', stroke: 'var(--border)' }} />
      <text x={um(rx + (w * k) / 2)} y={um(ry + 15 * k)} textAnchor="middle" fontFamily="Inter, sans-serif" fontSize={12 * k} fontWeight="600" style={{ fill: cor, fontVariantNumeric: 'tabular-nums' }}>{texto}</text>
    </g>
  );
}
// a pílula ao lado de um ponto (a entrada à direita, a saída à esquerda), a 12 dele, com o meio na altura do ponto
function Pilula({ x, y, dx, texto, cor, alinha = 'inicio' }) {
  const { z } = useMapa();
  const k = 1 / z; const w = larguraDaPilula(texto);
  const rx = alinha === 'fim' ? x - (dx + w) * k : x + dx * k;
  return <PilulaNaBase x={rx} y={y - 11 * k} w={w} texto={texto} cor={cor} />;
}
// a pílula em cima de um ponto (o topo do trecho), com a borda de baixo a `acima` dele
function PilulaEmCima({ x, y, texto, cor, acima = 11 }) {
  const { z } = useMapa();
  const k = 1 / z; const w = larguraDaPilula(texto);
  return <PilulaNaBase x={um(x) - (w / 2) * k} y={y - (acima + 22) * k} w={w} texto={texto} cor={cor} />;
}
// a pílula embaixo de um ponto (a etiqueta da área), com a borda de cima a `abaixo` dele
function PilulaEmbaixo({ x, y, texto, cor, abaixo }) {
  const { z } = useMapa();
  const k = 1 / z; const w = larguraDaPilula(texto);
  return <PilulaNaBase x={um(x) - (w / 2) * k} y={y + abaixo * k} w={w} texto={texto} cor={cor} />;
}

// o ponto da entrada ou da saída da área: 5,5 na cor da área, com o contorno surface de 2
function PontoDaArea({ x, y, cor }) {
  const { z } = useMapa();
  return <circle cx={um(x)} cy={um(y)} r={5.5 / z} strokeWidth={2 / z} data-obstaculo="" style={{ fill: cor, stroke: 'var(--surface)' }} />;
}

// o pino do alerta (o desvio): a gota na cor da severidade, com o ícone do tipo de alerta dentro, a ponta no lugar
function PinoDoAlerta({ x, y, cor, Icone }) {
  return (
    <NoPonto x={x} y={y}>
      <path d="M0 0 C -6 -8 -10 -11.5 -10 -17 A 10 10 0 1 1 10 -17 C 10 -11.5 6 -8 0 0 Z" strokeWidth="2" style={{ fill: cor, stroke: 'var(--surface)' }} />
      {Icone ? <Icone x={-6.5} y={-23.5} width={13} height={13} strokeWidth={2.4} aria-hidden="true" focusable="false" style={{ color: 'var(--primary-foreground)' }} /> : null}
    </NoPonto>
  );
}

// o trecho do alerta: 6 na cor da severidade, por cima do contorno escuro de 10 a 60%
function Trecho({ pontos, cor }) {
  const px = usePx();
  const d = caminhoReto(pontos);
  return (
    <>
      <path d={d} fill="none" strokeOpacity="0.6" strokeWidth={px(10)} strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--background)' }} />
      <path d={d} fill="none" strokeWidth={px(6)} strokeLinecap="round" strokeLinejoin="round" style={{ stroke: cor }} />
    </>
  );
}

// o nome do veículo em cima do marcador, com o halo da terra (21 acima do círculo; 27 com o halo)
function NomeDoVeiculo({ x, y, nome, halo }) {
  return (
    <NoPonto x={x} y={y}>
      <text y={halo ? -27 : -21} textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" strokeWidth="3.5" strokeLinejoin="round"
        style={{ fill: 'var(--foreground)', stroke: 'var(--map-land)', paintOrder: 'stroke' }}>{nome}</text>
    </NoPonto>
  );
}

// a folga dos nomes do mapa em volta da área e ao longo das linhas, calibrada contra os quadros (T09-01, T09-04,
// T09-05 e T10-01, nos três aparelhos); o resto (veículo, pílulas, pino, a marca do Google) o mapa mede sozinho
const FOLGA_DA_AREA = 10;
const LINHA = { passo: 4, meia: 1 };

export default function MapaDoEpisodio({
  mapa, area, areaMarcada = false, severidade = 'media', IconeDoAlerta, textos = {}, veiculo, camera, estilo, rotulo,
}) {
  const geo = useMemo(() => {
    const forma = formaDaArea(area);
    const previsto = mapa?.previsto ? PP(mapa.previsto) : null;
    const realizado = mapa?.realizado ? PP(mapa.realizado) : null;
    const trecho = mapa?.trecho ? PP(mapa.trecho) : null;
    const entrada = mapa?.entrada ? P(...mapa.entrada) : null;
    const saida = mapa?.saida ? P(...mapa.saida) : null;
    const pino = mapa?.ponto_do_alerta && mapa?.trecho ? P(...mapa.ponto_do_alerta) : null;
    const carro = mapa?.veiculo ? P(...mapa.veiculo) : null;
    const caixaTrecho = trecho ? [Math.min(...trecho.map((p) => p[0])), Math.min(...trecho.map((p) => p[1])), Math.max(...trecho.map((p) => p[0])), Math.max(...trecho.map((p) => p[1]))] : null;
    const obs = [];
    if (forma) { const [x0, y0, x1, y1] = forma.caixa; obs.push([x0 - FOLGA_DA_AREA, y0 - FOLGA_DA_AREA, x1 - x0 + 2 * FOLGA_DA_AREA, y1 - y0 + 2 * FOLGA_DA_AREA]); }
    for (const l of [realizado, previsto, trecho]) if (l) obs.push(...obstaculosDaLinha(l, LINHA));
    return { forma, previsto, realizado, trecho, entrada, saida, pino, carro, caixaTrecho, obs, direcao: direcaoNoFim(realizado) };
  }, [mapa, area]);

  const corArea = area?.uso === 'operacao' ? 'var(--area-operacao)' : 'var(--destructive)';
  const corEtiqueta = area?.uso === 'operacao' ? 'var(--area-operacao)' : 'var(--destructive-fg)';
  const { forma } = geo;
  // a etiqueta da área só no episódio (com a entrada desenhada)
  let etiqueta = null;
  if (forma && geo.entrada && textos.area) {
    if (forma.tipo === 'raio') etiqueta = { x: forma.centro[0], y: forma.centro[1] + forma.raio, abaixo: 21 };
    else etiqueta = { x: MEIO_DA_ETIQUETA[area.codigo] ?? forma.meioX, y: forma.caixa[3], abaixo: 11 };
  }

  const camadas = (
    <>
      {forma ? (forma.tipo === 'raio'
        ? <Area uso={area.uso} centro={forma.centro} raio={forma.raio} marcada={areaMarcada} obstaculo={false} />
        : <Area uso={area.uso} pontos={forma.pontos} marcada={areaMarcada} obstaculo={false} />) : null}
      {geo.previsto ? <Previsto pontos={geo.previsto} /> : null}
      {geo.realizado ? <Realizado pontos={geo.realizado} base={6} /> : null}
      {geo.trecho ? <Trecho pontos={geo.trecho} cor={COR_DA_SEVERIDADE[severidade]} /> : null}
      {geo.entrada ? <PontoDaArea x={geo.entrada[0]} y={geo.entrada[1]} cor={corArea} /> : null}
      {geo.entrada && textos.entrada ? <Pilula x={geo.entrada[0]} y={geo.entrada[1]} dx={12} texto={textos.entrada} /> : null}
      {geo.saida ? <PontoDaArea x={geo.saida[0]} y={geo.saida[1]} cor={corArea} /> : null}
      {geo.saida && textos.saida ? <Pilula x={geo.saida[0]} y={geo.saida[1]} dx={12} alinha="fim" texto={textos.saida} /> : null}
      {geo.carro ? (
        <>
          <Veiculo x={geo.carro[0]} y={geo.carro[1]} estado={veiculo?.estado || 'ok'} direcao={geo.direcao} preso={!!veiculo?.preso} />
          <NomeDoVeiculo x={geo.carro[0]} y={geo.carro[1]} nome={veiculo?.codigo} halo={!!veiculo?.preso} />
        </>
      ) : null}
      {geo.pino ? <PinoDoAlerta x={geo.pino[0]} y={geo.pino[1]} cor={COR_DA_SEVERIDADE[severidade]} Icone={IconeDoAlerta} /> : null}
      {geo.caixaTrecho && textos.trecho ? (
        <PilulaEmCima x={(geo.caixaTrecho[0] + geo.caixaTrecho[2]) / 2} y={geo.caixaTrecho[1]} texto={textos.trecho} cor={TEXTO_DA_SEVERIDADE[severidade]} />
      ) : null}
      {etiqueta ? <PilulaEmbaixo x={etiqueta.x} y={etiqueta.y} abaixo={etiqueta.abaixo} texto={textos.area} cor={corEtiqueta} /> : null}
    </>
  );

  return (
    <Mapa camera={camera} controles={null} borda obstaculos={geo.obs} camadas={camadas} estilo={estilo} rotulo={rotulo} />
  );
}

// a câmera que enquadra o que o mapa mostra, quando o quadro não diz (C-35: enquadrar sem cortar)
export function caixaDoEpisodio(mapa, area) {
  const pts = [];
  const forma = formaDaArea(area);
  if (forma) { pts.push([forma.caixa[0], forma.caixa[1]], [forma.caixa[2], forma.caixa[3]]); }
  for (const k of ['previsto', 'realizado', 'trecho']) if (mapa?.[k]) pts.push(...PP(mapa[k]));
  for (const k of ['entrada', 'saida', 'veiculo', 'ponto_do_alerta']) if (mapa?.[k]) pts.push(P(...mapa[k]));
  if (!pts.length) return null;
  const xs = pts.map((p) => p[0]); const ys = pts.map((p) => p[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}
