// Onde estão os pixels que diferem: node testes/onde.mjs <ref-device> (lê testes/resultados/<ref>-diff.png)
import { PNG } from 'pngjs';
import { readFileSync } from 'node:fs';
const d = PNG.sync.read(readFileSync(`testes/resultados/${process.argv[2]}-diff.png`));
const pts = [];
for (let y = 0; y < d.height; y += 1) for (let x = 0; x < d.width; x += 1) { const i = (y * d.width + x) * 4; if (d.data[i] === 255 && d.data[i + 2] === 0 && (d.data[i + 1] === 160 || d.data[i + 1] === 0)) pts.push([x, y]); }
const g = {};
for (const [x, y] of pts) { const k = `${Math.floor(x / 40) * 40},${Math.floor(y / 40) * 40}`; g[k] = (g[k] || 0) + 1; }
console.log(pts.length, 'pixels; caixas de 40 com mais:', Object.entries(g).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([k, n]) => `${k}:${n}`).join('  '));
