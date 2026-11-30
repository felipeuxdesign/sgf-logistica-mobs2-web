// O que o Ao vivo desenha por cima da base, na ordem da folha 11: áreas de alerta (se a camada está ligada), as UOs com
// a cerca, a rota marcada (previsto, ocioso e realizado), as paradas, os veículos e os agrupamentos. Só o que está
// marcado no painel aparece (R1). Os veículos que caem juntos na tela viram um agrupamento com a conta (folha 11, abre
// ao aproximar; o do mesmo ponto, como o pátio, abre em roda, R11); o ativo em foco fica de fora do agrupamento e por
// cima, com o halo. Cada camada que liga aparece em 180 e a que desliga some em 120 (movimento.md · Mapa · Camadas),
// e a roda também.
import { useEffect, useState } from 'react';
import { useMapa, usePx } from '../../../mapa/Mapa.jsx';
import { Area, Previsto, Realizado } from '../../../mapa/marcadores.jsx';
import { juntaTrechos } from '../../../mapa/geometria.js';
import { usePresenca } from '../../../ds/presenca.js';
import { CercaDaUo, MarcadorDaUo, MarcadorDoVeiculo, MarcadorDoAgrupamento, MarcadorDaParada } from './marcadores.jsx';
import { AREAS_DE_ALERTA, ROTA_MARCADA, ROTULO_DA_PARADA, LISTA_UOS, pontoDaUo, textoDoAlerta } from '../dados.js';

function Camada({ ligada, children }) {
  const p = usePresenca(ligada);
  if (!p.montado) return null;
  return <g ref={p.ref} data-estado={p.estado} className="cam-mapa">{children}</g>;
}

// os veículos juntos na tela (a menos de 26 de distância, o tamanho do marcador) viram um agrupamento
function agrupa(veiculos, z) {
  const lim = 26 / z;
  const usados = new Set(); const grupos = [];
  for (const v of veiculos) {
    if (usados.has(v.cod)) continue;
    const g = [v]; usados.add(v.cod);
    for (const w of veiculos) if (!usados.has(w.cod) && Math.hypot(w.x - v.x, w.y - v.y) < lim) { g.push(w); usados.add(w.cod); }
    grupos.push(g);
  }
  return grupos;
}
// os veículos no mesmo ponto (os parados no pátio da UO) ficam no ponto deles, um em cima do outro: o agrupamento com a
// conta, como os que se sobrepõem na rua (R11 revista em 04/12: a fileira de 30/11 punha os do pátio numa rua que não
// era a deles). Aproximar não separa quem divide o ponto: o clique abre o agrupamento em roda, em volta do ponto, cada
// um com o código e a seta e um fio até o ponto, como o Google Earth abre os marcadores sobrepostos. Escolher um
// veículo, clicar fora, o Esc, mudar o zoom ou o próprio agrupamento fecham a roda
const chaveDoPonto = (v) => `${Math.round(v.x * 2)}|${Math.round(v.y * 2)}`;
const noMesmoPonto = (g) => g.every((v) => chaveDoPonto(v) === chaveDoPonto(g[0]));
// pra onde a roda abre: pro lado de fora da UO mais perto, pra não cobrir o armazém nem o nome dele
function paraFora(x, y) {
  const uo = LISTA_UOS.map(pontoDaUo).sort((a, b) => Math.hypot(a[0] - x, a[1] - y) - Math.hypot(b[0] - x, b[1] - y))[0];
  return uo && Math.hypot(uo[0] - x, uo[1] - y) > 1e-6 ? Math.atan2(y - uo[1], x - uo[0]) : -Math.PI / 2;
}
// a roda: a 56 do centro (o código de cada um cabe em cima sem encostar no agrupamento), de 90 em 90 graus em volta do
// lado de fora, na ordem do agrupamento; com mais de 4, a volta inteira, e a roda cresce pro código de um não encostar
// no do lado (48 entre os centros)
function naRoda(g, x, y, z, dir) {
  const n = g.length;
  const r = Math.max(56, 48 / (2 * Math.sin(Math.PI / n)));
  const passo = Math.min(Math.PI / 2, (2 * Math.PI) / n);
  return g.map((v, i) => {
    const a = dir + (i - (n - 1) / 2) * passo;
    return { ...v, x: x + (r * Math.cos(a)) / z, y: y + (r * Math.sin(a)) / z };
  });
}
function Fios({ x, y, pontos }) {
  const px = usePx();
  return pontos.map((p) => (
    <line key={p.cod} x1={x} y1={y} x2={p.x} y2={p.y} strokeWidth={px(1.5)} strokeLinecap="round" style={{ stroke: 'var(--muted-foreground)' }} />
  ));
}
const juntaCodigos = (cs) => (cs.length <= 1 ? cs.join('') : `${cs.slice(0, -1).join(', ')} e ${cs[cs.length - 1]}`);

// o véu do mapa sem dado (abrindo e sem UC; T05-06 e T05-08): a base fica, apagada, embaixo do que vai chegar
function Veu() {
  const { vista } = useMapa();
  return <rect x={vista.x} y={vista.y} width={vista.w} height={vista.h} opacity="0.45" style={{ fill: 'var(--background)' }} pointerEvents="none" />;
}

export default function CamadasDoAoVivo({
  veu, mostrarUos, camadas, veiculos, destacados, rotaDesenhada, aoClicarUo, aoClicarVeiculo, aoClicarSelo, aoClicarAgrupamento, aoClicarParada,
}) {
  const { z } = useMapa();
  const nomes = camadas['nomes-dos-veiculos'];
  const soltos = veiculos.filter((v) => !destacados.has(v.cod));
  const emFoco = veiculos.filter((v) => destacados.has(v.cod));
  const grupos = agrupa(soltos, z);
  // a roda aberta: a chave do agrupamento (os códigos dele); mudar o zoom fecha
  const [roda, setRoda] = useState(null);
  useEffect(() => { setRoda(null); }, [z]);
  useEffect(() => {
    if (!roda) return undefined;
    const tecla = (e) => { if (e.key === 'Escape') { e.stopPropagation(); setRoda(null); } };
    const fora = (e) => { if (!e.target.closest?.('[data-roda]')) setRoda(null); };
    document.addEventListener('keydown', tecla, true);
    document.addEventListener('pointerdown', fora, true);
    return () => { document.removeEventListener('keydown', tecla, true); document.removeEventListener('pointerdown', fora, true); };
  }, [roda]);
  const veiculo = (v, depois) => (
    <MarcadorDoVeiculo key={v.cod} cod={v.cod} x={v.x} y={v.y} estado={v.estado} direcao={v.direcao} halo={destacados.has(v.cod)} selo={v.selo}
      nome={nomes} rotulo={`${v.cod}: abrir o cartão do ativo`} aoClicar={() => { aoClicarVeiculo(v.cod); depois?.(); }}
      aoClicarSelo={v.selo ? () => { aoClicarSelo(v.cod); depois?.(); } : undefined} dicaSelo={v.selo ? v.alertas.map(textoDoAlerta).join(' · ') : ''}
      dicaDoCodigo={nomes ? '' : v.cod} />
  );
  return (
    <>
      {veu ? <Veu /> : null}
      <Camada ligada={camadas['areas-de-alerta']}>
        {AREAS_DE_ALERTA.map((a) => <Area key={a.codigo} uso={a.uso} pontos={a.pontos} centro={a.centro} raio={a.raio} />)}
      </Camada>
      {mostrarUos ? LISTA_UOS.map((uo) => {
        const [x, y] = pontoDaUo(uo);
        return (
          <g key={uo.id}>
            <Camada ligada={camadas['cercas-das-uos']}><CercaDaUo x={x} y={y} /></Camada>
            <MarcadorDaUo x={x} y={y} nome={uo.nome} dica={uo.nome} rotulo={`${uo.nome}: mostrar no mapa`} aoClicar={() => aoClicarUo(uo.id)} />
          </g>
        );
      }) : null}
      <Camada ligada={rotaDesenhada}>
        <Previsto pontos={ROTA_MARCADA.previsto} />
        {/* o percorrido numa linha só, sólida, da saída da UO até agora (02/12: o trecho até a 1ª entrega não é mais pontilhado) */}
        <Realizado pontos={juntaTrechos(ROTA_MARCADA.ocioso, ROTA_MARCADA.realizado)} base={6} />
      </Camada>
      <Camada ligada={rotaDesenhada && camadas['paradas-da-rota']}>
        {ROTA_MARCADA.paradas.map((p) => (
          <MarcadorDaParada key={p.n} x={p.ponto[0]} y={p.ponto[1]} n={p.n} estado={p.estado}
            rotulo={`Parada ${p.n}${p.local ? ` · ${p.local}` : ''}, ${ROTULO_DA_PARADA[p.status] ?? ''}`} dica={`${p.n}${p.local ? ` · ${p.local}` : ''}`}
            aoClicar={() => aoClicarParada(p)} />
        ))}
      </Camada>
      {grupos.filter((g) => g.length === 1).map((g) => veiculo(g[0]))}
      {grupos.filter((g) => g.length > 1).map((g) => {
        const x = g.reduce((s, v) => s + v.x, 0) / g.length; const y = g.reduce((s, v) => s + v.y, 0) / g.length;
        const cods = g.map((v) => v.cod);
        const chave = cods.join('|');
        const aberta = roda === chave;
        const alterna = () => setRoda((r) => (r === chave ? null : chave));
        const juntos = noMesmoPonto(g);
        const dir = paraFora(x, y);
        const pontos = naRoda(g, x, y, z, dir);
        // o ativo em foco no mesmo ponto fica por cima, no lugar dele; o agrupamento dos outros sai de trás dele, embaixo e
        // pro lado de fora (21 e 21: longe do código, que fica em cima, e do selo, no canto de cima), com a conta à vista
        const atras = juntos && emFoco.some((v) => chaveDoPonto(v) === chaveDoPonto(g[0]));
        const lado = Math.cos(dir) >= 0 ? 1 : -1;
        const bx = atras ? x + (lado * 21) / z : x;
        const by = atras ? y + 21 / z : y;
        return (
          <g key={chave} data-roda="">
            <Camada ligada={aberta}><Fios x={x} y={y} pontos={pontos} /></Camada>
            <MarcadorDoAgrupamento x={bx} y={by} n={g.length} dica={juntaCodigos(cods)} aberto={juntos || aberta ? aberta : undefined}
              rotulo={juntos ? `${g.length} ativos no mesmo ponto: ${juntaCodigos(cods)}` : `${g.length} ativos juntos: ${juntaCodigos(cods)}. Aproximar`}
              aoClicar={() => (juntos || aberta ? alterna() : aoClicarAgrupamento(g, x, y, alterna))} />
            <Camada ligada={aberta}>{pontos.map((v) => veiculo(v, () => setRoda(null)))}</Camada>
          </g>
        );
      })}
      {emFoco.map((v) => veiculo(v))}
    </>
  );
}
