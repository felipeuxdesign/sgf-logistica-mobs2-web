// As marcas próprias do Controle de passagem no mapa (folha 12, Controle de passagem; o desenho é o dos quadros da T07):
// a UO com o nome e o halo da terra, o trajeto de cada ativo na cor de série, o trecho da passagem aberta, a rodela do
// posicionamento, o pino de passagem com a pílula, o raio com a alça e os metros, e o pino do ponto da consulta.
// Tudo em coordenadas da base; o marcador e o traço mantêm o tamanho na tela em qualquer zoom (NoPonto e usePx).
import { NoPonto, usePx, useMapa } from '../../../mapa/Mapa.jsx';
import { useDica } from '../../../ds/Dica.jsx';
import { CercaDaUo, DesenhoDaUo, DesenhoDaRodela, Realizado } from '../../../mapa/marcadores.jsx';

// a dica no alvo do mapa (mouse em cima e foco): sem o ref, que o grupo do SVG não recebe
function useDicaDoAlvo(texto) { const { ref, ...d } = useDica(texto || ''); return texto ? d : {}; }

const f1 = (v) => (Math.round(v * 10) / 10).toFixed(1);

// a UO: a cerca tracejada (r 42 na base), o marcador de 28 com o armazém e o nome embaixo, com o halo da terra
export function UoMarca({ x, y, nome, aoClicar, rotulo }) {
  const dica = useDicaDoAlvo(aoClicar ? nome : '');
  const alvo = aoClicar ? {
    'data-alvo-do-mapa': '', role: 'button', tabIndex: 0, 'aria-label': rotulo || nome, onClick: aoClicar,
    onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aoClicar(e); } },
    className: 't07-alvo', ...dica,
  } : {};
  return (
    <>
      <CercaDaUo x={x} y={y} />
      <NoPonto x={x} y={y} obstaculo={false} {...alvo}><DesenhoDaUo nome={nome} /></NoPonto>
    </>
  );
}

// o trajeto do ativo perto do ponto: a cor de série sobre o contorno escuro (3,5 sobre 7,5 a 55%, como o quadro)
export function Trajeto({ pontos, cor, largura = 3.5, contorno = 7.5 }) {
  return <Realizado pontos={pontos} cor={cor} largura={largura} contorno={contorno} />;
}

// a pílula do rótulo no mapa: surface com o contorno border e o texto de 12 · 600, tabular (o quadro: 22 de altura)
export function Pilula({ x, y, largura, texto }) {
  return (
    <g>
      <rect x={f1(x)} y={f1(y)} width={f1(largura)} height="22" rx="11" style={{ fill: 'var(--surface)', stroke: 'var(--border)' }} />
      <text x={f1(x + largura / 2)} y={f1(y + 15)} textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600"
        style={{ fill: 'var(--foreground)', fontVariantNumeric: 'tabular-nums' }}>{texto}</text>
    </g>
  );
}

// o pino de passagem: o círculo de 5,5 na cor do ativo e a pílula ao lado (do lado de fora do raio; em cima do centro,
// à direita), ou embaixo à direita (a saída da passagem aberta)
export function PinoDePassagem({ x, y, cor, texto, largura, lado = 'dir', aoClicar, rotulo, marcado }) {
  const dica = useDicaDoAlvo(aoClicar ? texto : '');
  const alvo = aoClicar ? {
    'data-alvo-do-mapa': '', role: 'button', tabIndex: 0, 'aria-label': rotulo || texto, onClick: aoClicar,
    onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aoClicar(e); } },
    className: 't07-alvo', ...dica,
  } : {};
  const px = lado === 'esq' ? -12 - largura : lado === 'baixo' ? 10 : 12;
  const py = lado === 'baixo' ? 8 : -11;
  // no zoom 1 a pílula vai nas coordenadas da base, sem o grupo deslocado (o texto rasteriza igual ao quadro)
  const { z } = useMapa();
  const solta = Math.abs(z - 1) < 1e-6;
  return (
    <>
      <NoPonto x={x} y={y} obstaculo={false} {...alvo}>
        {aoClicar ? <circle r="12" className="t07-area-de-toque" /> : null}
        <circle r="5.5" strokeWidth="2" style={{ fill: cor, stroke: 'var(--surface)' }} />
        {marcado ? <circle r="10" fill="none" strokeWidth="2" style={{ stroke: cor }} /> : null}
        {texto && !solta ? <Pilula x={px} y={py} largura={largura} texto={texto} /> : null}
      </NoPonto>
      {texto && solta ? <Pilula x={x + px} y={y + py} largura={largura} texto={texto} /> : null}
    </>
  );
}

// a rodela do posicionamento: o círculo de 7,25 com a seta da direção; marcada, clara com o halo (T07-17)
export function Rodela({ x, y, direcao, marcada, aoClicar, rotulo }) {
  return (
    <NoPonto x={x} y={y} obstaculo={false} data-alvo-do-mapa="" role="button" tabIndex={0} aria-label={rotulo} aria-pressed={!!marcada}
      onClick={aoClicar} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aoClicar(e); } }} className="t07-alvo">
      <circle r="12" className="t07-area-de-toque" />
      <g className="t07-rodela"><DesenhoDaRodela rumo={direcao} marcada={marcada} /></g>
    </NoPonto>
  );
}

// o raio da consulta: o círculo (a distância de verdade, cresce com o zoom), a linha tracejada até a alça, a alça que
// arrasta o raio (a 30 graus do norte, como o quadro) e os metros numa pílula ao lado dela
export function Raio({ x, y, r, texto, largura, alcaProps, ativo = true }) {
  const px = usePx();
  const ang = Math.PI / 6;
  const ax = x + r * Math.sin(ang); const ay = y - r * Math.cos(ang);
  return (
    <g className={ativo ? undefined : 't07-apagado'}>
      {/* o círculo e a linha não pegam o clique: o que está dentro do raio (as rodelas, os pinos) continua clicável */}
      <circle cx={f1(x)} cy={f1(y)} r={f1(r)} fillOpacity="0.10" strokeWidth={px(2)} style={{ fill: 'var(--primary)', stroke: 'var(--primary)', pointerEvents: 'none' }} />
      <path d={`M${f1(x)} ${f1(y)} L${f1(ax)} ${f1(ay)}`} strokeWidth={px(1.5)} strokeDasharray={`${px(3)} ${px(3)}`} style={{ stroke: 'var(--primary)', pointerEvents: 'none' }} />
      <NoPonto x={ax} y={ay} obstaculo={false} {...alcaProps}>
        <circle r="14" className="t07-area-de-toque" />
        <circle r="6" strokeWidth="2.5" style={{ fill: 'var(--surface)', stroke: 'var(--primary)' }} />
        <Pilula x={10} y={-11} largura={largura} texto={texto} />
      </NoPonto>
    </g>
  );
}

// o pino do ponto da consulta: a gota em primary com o anel no meio (o quadro), que arrasta o centro
export function PinoDaConsulta({ x, y, pinoProps }) {
  return (
    <NoPonto x={x} y={y} obstaculo={false} {...pinoProps}>
      <circle cy="-14" r="18" className="t07-area-de-toque" />
      <path d="M0 0 C -6 -8 -10 -11.5 -10 -17 A 10 10 0 1 1 10 -17 C 10 -11.5 6 -8 0 0 Z" strokeWidth="2" style={{ fill: 'var(--primary)', stroke: 'var(--surface)' }} />
      <g transform="translate(0,-17)">
        <circle r="3.6" fill="none" strokeWidth="2" style={{ stroke: 'var(--primary-foreground)' }} />
        <circle r="1.1" style={{ fill: 'var(--primary-foreground)' }} />
      </g>
    </NoPonto>
  );
}
