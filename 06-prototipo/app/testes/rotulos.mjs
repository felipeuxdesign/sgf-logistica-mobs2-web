// Confere os nomes do mapa postos pelo app (src/mapa/rotulos.js) contra os quadros: pra cada quadro com mapa, a vista
// (viewBox) do quadro, os nomes que ele desenha e os que o algoritmo põe sem obstáculo nenhum.
// Uso: node testes/rotulos.mjs [filtro]
import { readFileSync, readdirSync } from 'node:fs';
import { nomesDaVista } from '../src/mapa/rotulos.js';
const RAIZ = new URL('../../../', import.meta.url).pathname;
const bh = JSON.parse(readFileSync(RAIZ + '05-recursos/mapa/bh.json', 'utf8'));
const filtro = process.argv[2] || '';
let iguais = 0; let total = 0;
for (const t of readdirSync(RAIZ + '02-telas').filter((d) => /^T\d\d-/.test(d))) {
  for (const dev of ['desktop', 'tablet', 'celular']) {
    let arqs = [];
    try { arqs = readdirSync(`${RAIZ}02-telas/${t}/quadros/${dev}/html`); } catch { continue; }
    for (const a of arqs) {
      const nome = `${t.slice(0, 3)}-${a.slice(0, 2)}-${dev}`;
      if (filtro && !nome.startsWith(filtro)) continue;
      const s = readFileSync(`${RAIZ}02-telas/${t}/quadros/${dev}/html/${a}`, 'utf8');
      for (const m of s.matchAll(/<svg width="([\d.]+)" height="([\d.]+)" viewBox="([-\d. ]+)" preserveAspectRatio="xMidYMid slice"[^>]*>([\s\S]*?)<\/svg>/g)) {
        const [x, y, w, h] = m[3].split(' ').map(Number);
        const corpo = m[4];
        const doQuadro = [...corpo.matchAll(/<textPath href="#(rbl-[^"]+)" startOffset="([\d.]+%)"[^>]*>([^<]+)</g)].map((r) => `${r[1]}@${r[2]}`)
          .concat([...corpo.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)"[^>]*paint-order="stroke"[^>]*>([^<]+)</g)].map((r) => `${r[3]}@${r[1]},${r[2]}`));
        const meus = nomesDaVista(bh, x, y, w, h).map((r) => (r.tipo === 'via' ? `${r.ref}@${r.offset}` : r.tipo === 'texto' ? `${r.texto}@${r.x.toFixed(1)},${r.y.toFixed(1)}` : null)).filter(Boolean);
        const faltam = doQuadro.filter((v) => !meus.includes(v)); const sobram = meus.filter((v) => !doQuadro.includes(v));
        total += 1; if (!faltam.length && !sobram.length) iguais += 1;
        if (faltam.length || sobram.length) console.log(`${nome} [${m[3]}]\n   no quadro e não no app: ${faltam.join(' | ')}\n   no app e não no quadro: ${sobram.join(' | ')}`);
      }
    }
  }
}
console.log(`\n${iguais} de ${total} vistas iguais (sem obstáculo)`);
