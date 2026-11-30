// A base de BH, uma vez, no <defs> da página (o <g id="rb"> dos quadros): todo mapa usa <use href="#rb"/> com a vista dele.
// Desde 02/12 (as cores do M2), a base é um arquivo só, o do escuro, e cada cor dele vira o token map-* do papel: o tema e a
// paleta trocam os tokens, não o arquivo, e o mapa nunca fica com a cor de antes (05-recursos/mapa/mapa.md). Os caminhos dos
// nomes de via (rbl-*) vêm junto, nos dois sentidos.
import { useLocation } from 'react-router-dom';
import arquivo from '@recursos/mapa/bh-base-escuro.svg?raw';

const corpo = (svg) => { const a = svg.indexOf('<g id="rb">') + '<g id="rb">'.length; return svg.slice(a, svg.lastIndexOf('</g>')); };
// a cor do arquivo e o token do papel dela (as 12 cores do bh-base-escuro.svg; a do claro tinha o mesmo papel em cada uma)
const TOKEN_DA_COR = {
  '#212540': 'map-land', '#171b30': 'map-water', '#333a5c': 'map-road', '#1d2c37': 'map-park', '#262a46': 'map-airport',
  '#292d4c': 'map-road-local', '#3b4370': 'map-road-arterial', '#474f7c': 'map-road-highway', '#1a1d36': 'map-road-casing',
  '#343a62': 'map-runway', '#4a5178': 'map-runway-line', '#30365a': 'map-landmark',
};
// o fill e o stroke de cada elemento viram um style com o token (o atributo com var() não vale em todo navegador)
const comTokens = (svg) => svg.replace(/<([a-z]+)([^>]*?)(\/?)>/g, (tag, nome, attrs, fecha) => {
  const estilo = [];
  const resto = attrs.replace(/\s(fill|stroke)="(#[0-9a-fA-F]{6})"/g, (m, prop, cor) => {
    const t = TOKEN_DA_COR[cor.toLowerCase()];
    if (!t) return m;
    estilo.push(`${prop}:var(--${t})`);
    return '';
  });
  return estilo.length ? `<${nome}${resto} style="${estilo.join(';')}"${fecha}>` : tag;
});
const BASE = comTokens(corpo(arquivo));

export default function BaseDoMapa() {
  const loc = useLocation();
  const tema = new URLSearchParams(loc.search).get('tema') === 'claro' ? 'claro' : 'escuro';
  return (
    <svg width="0" height="0" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }} aria-hidden="true" focusable="false">
      {/* eslint-disable-next-line react/no-danger */}
      <defs><g id="rb" key={tema} dangerouslySetInnerHTML={{ __html: BASE }} /></defs>
    </svg>
  );
}
