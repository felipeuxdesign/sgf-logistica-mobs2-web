// Os nomes de via e de bairro do mapa do Replay, postos a cada vista (C-20) e no tamanho da tela em qualquer zoom, como
// os quadros da T06 (no zoom 1,3 e 1,5 a fonte, o halo e o deslocamento dividem pelo zoom). Os obstáculos são as peças
// do mapa que a tela passa (em coordenadas da base) e as peças em HTML por cima do mapa marcadas com data-obstaculo,
// medidas aqui. Os nomes só se refazem quando a vista assenta (arrasto solto, animação no fim, roda parada).
import { useLayoutEffect, useRef, useState } from 'react';
import bh from '@recursos/mapa/bh.json';
import { useMapa } from '../../../mapa/Mapa.jsx';
import { nomesDaVista } from './nomes.js';

const COR = { label: 'var(--map-label)', 'label-park': 'var(--map-label-park)', 'label-city': 'var(--map-label-city)', 'label-water': 'var(--map-label-water)' };
const HALO = { land: 'var(--map-land)', park: 'var(--map-park)', water: 'var(--map-water)' };
const f2 = (v) => (Math.round(v * 100) / 100).toString();

export default function NomesDoReplay({ obstaculos = [], chave = '' }) {
  const m = useMapa();
  const ref = useRef(null);
  const [nomes, setNomes] = useState({ lista: [], k: 1 });
  const { x, y, w, h } = m.vista;
  const chaveObs = JSON.stringify(obstaculos);
  useLayoutEffect(() => {
    if (!m.tam.w || m.movendo || !ref.current) return;
    const raiz = ref.current.closest('.map');
    if (!raiz) return;
    const r = raiz.getBoundingClientRect();
    const z = m.z;
    const html = [...raiz.querySelectorAll('[data-obstaculo]')].filter((el) => !(el instanceof SVGElement)).map((el) => {
      const b = el.getBoundingClientRect();
      return [x + (b.left - r.left) / z, y + (b.top - r.top) / z, b.width / z, b.height / z];
    }).filter((b) => b[2] > 0 && b[3] > 0);
    const k = 1 / z;
    setNomes({ lista: nomesDaVista(bh, x, y, w, h, [...obstaculos, ...html], [], k), k });
  }, [x, y, w, h, m.movendo, m.tam.w, chaveObs, chave]); // eslint-disable-line react-hooks/exhaustive-deps

  const { lista, k } = nomes;
  const base = { fontFamily: 'Inter, system-ui, sans-serif', strokeWidth: f2(3.5 * k), strokeLinejoin: 'round', paintOrder: 'stroke' };
  return (
    <g ref={ref} aria-hidden="true">
      {lista.map((n, i) => {
        if (n.tipo === 'via') {
          return (
            <text key={i} fontSize={f2(12 * k)} fontWeight="500" dy={f2(4 * k)} style={{ ...base, fill: COR[n.cor], stroke: HALO[n.halo] }}>
              <textPath href={`#${n.ref}`} startOffset={n.offset} textAnchor="middle">{n.texto}</textPath>
            </text>
          );
        }
        if (n.tipo === 'icone') {
          return (
            <g key={i} transform={`translate(${n.x.toFixed(1)},${n.y.toFixed(1)}) scale(${f2(n.escala * k)})`} fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: COR[n.cor] }}>
              <path d={n.d} />
            </g>
          );
        }
        return (
          <text key={i} x={n.x.toFixed(1)} y={n.y.toFixed(1)} textAnchor={n.ancora} fontSize={f2(n.tamanho * k)} fontWeight={n.peso} fontStyle={n.italico ? 'italic' : undefined}
            letterSpacing={n.espaco} style={{ ...base, fill: COR[n.cor], stroke: HALO[n.halo] }}>{n.texto}</text>
        );
      })}
    </g>
  );
}
