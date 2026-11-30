// Escreve o SVG de um ícone do lucide-react 0.460.0 no formato do lucide-static da pasta (05-recursos/icones/lucide).
// Uso: node scripts/icone-svg.mjs gauge users navigation
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as L from 'lucide-react';
import { writeFileSync } from 'node:fs';
const pascal = (s) => s.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join('');
for (const nome of process.argv.slice(2)) {
  const svg = renderToStaticMarkup(createElement(L[pascal(nome)], { size: 24, strokeWidth: 2 }));
  const corpo = [...svg.matchAll(/<(path|circle|line|rect|polyline|polygon|ellipse)\b([^>]*?)\/?>(?:<\/\1>)?/g)].map((m) => `  <${m[1]}${m[2].replace(/\s+$/, '')} />`).join('\n');
  const out = `<!-- @license lucide-static v0.460.0 - ISC -->\n<svg\n  class="lucide lucide-${nome}"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n${corpo}\n</svg>\n`;
  writeFileSync(new URL(`../../../05-recursos/icones/lucide/${nome}.svg`, import.meta.url), out);
  console.log(nome);
}
