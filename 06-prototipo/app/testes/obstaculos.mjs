// Descobre a regra dos obstáculos dos nomes do mapa: abre cada quadro com mapa, mede a caixa de cada peça que vai por
// cima (o que o SVG desenha depois dos nomes e o HTML posto sobre o mapa) e testa variantes de obstáculo no algoritmo
// do app (src/mapa/rotulos.js) até os nomes baterem com os do quadro. Uso: node testes/obstaculos.mjs [filtro]
import { chromium } from '@playwright/test';
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { nomesDaVista } from '../src/mapa/rotulos.js';

const RAIZ = new URL('../../../', import.meta.url).pathname;
const bh = JSON.parse(readFileSync(RAIZ + '05-recursos/mapa/bh.json', 'utf8'));
const filtro = process.argv[2] || '';
const cache = `${process.env.HOME}/Library/Caches/ms-playwright`;
const shell = readdirSync(cache).filter((d) => d.startsWith('chromium_headless_shell-')).sort().pop();
const exe = `${cache}/${shell}/chrome-headless-shell-mac-arm64/chrome-headless-shell`;
const TAM = { desktop: [1440, 1024], tablet: [1024, 768], celular: [390, 844] };
const browser = await chromium.launch({ executablePath: existsSync(exe) ? exe : undefined });
const saida = [];
for (const t of readdirSync(RAIZ + '02-telas').filter((d) => /^T\d\d-/.test(d))) {
  for (const dev of ['desktop', 'tablet', 'celular']) {
    let arqs = [];
    try { arqs = readdirSync(`${RAIZ}02-telas/${t}/quadros/${dev}/html`); } catch { continue; }
    const page = await browser.newPage({ viewport: { width: TAM[dev][0], height: TAM[dev][1] } });
    for (const a of arqs) {
      const nome = `${t.slice(0, 3)}-${a.slice(0, 2)}-${dev}`;
      if (filtro && !nome.startsWith(filtro)) continue;
      const s = readFileSync(`${RAIZ}02-telas/${t}/quadros/${dev}/html/${a}`, 'utf8');
      if (!s.includes('preserveAspectRatio="xMidYMid slice"')) continue;
      await page.goto(pathToFileURL(`${RAIZ}02-telas/${t}/quadros/${dev}/html/${a}`).href);
      await page.waitForTimeout(150);
      const mapas = await page.evaluate(() => [...document.querySelectorAll('svg[preserveAspectRatio="xMidYMid slice"]')].map((svg) => {
        const vb = svg.viewBox.baseVal; const caixa = svg.parentElement; const r = caixa.getBoundingClientRect();
        const z = r.width / vb.width;
        const nomes = []; const svgBoxes = [];
        let depoisDosNomes = false;
        for (const el of svg.children) {
          if (el.tagName === 'use') continue;
          const ehNome = el.tagName === 'text' && el.getAttribute('paint-order') === 'stroke';
          const ehIcone = el.tagName === 'g' && el.getAttribute('stroke-width') === '2.2';
          if (ehNome) {
            const tp = el.querySelector('textPath');
            nomes.push(tp ? `${tp.getAttribute('href').slice(1)}@${tp.getAttribute('startOffset')}` : `${el.textContent}@${el.getAttribute('x')},${el.getAttribute('y')}`);
            continue;
          }
          if (ehIcone) continue;
          if (el.tagName === 'rect' && el.getAttribute('fill') === '#0f1120') continue; // o véu do mapa
          depoisDosNomes = true;
          try {
            const b = el.getBBox();
            if (b.width || b.height) {
              const t = el.transform?.baseVal?.consolidate?.();
              const mt = t ? t.matrix : { a: 1, d: 1, e: 0, f: 0 };
              svgBoxes.push({ tag: el.tagName, x: mt.e + b.x * mt.a, y: mt.f + b.y * mt.d, w: b.width * mt.a, h: b.height * mt.d, sw: parseFloat(el.getAttribute('stroke-width') || '0') });
            }
          } catch { /* */ }
        }
        const html = [];
        for (const el of caixa.querySelectorAll('*')) {
          if (el.closest('svg') ) continue;
          const cs = getComputedStyle(el);
          if (cs.position !== 'absolute') continue;
          if (cs.pointerEvents === 'none' && el.getAttribute('aria-hidden') === 'true' && cs.borderStyle !== 'none' && !el.textContent.trim()) continue; // a borda do cartão do mapa
          const b = el.getBoundingClientRect();
          if (!b.width || !b.height) continue;
          html.push({ tag: el.tagName, txt: el.textContent.trim().slice(0, 30), x: vb.x + (b.x - r.x) / z, y: vb.y + (b.y - r.y) / z, w: b.width / z, h: b.height / z });
        }
        return { vb: [vb.x, vb.y, vb.width, vb.height], z, nomes, svgBoxes, html };
      }));
      for (const m of mapas) saida.push({ nome, ...m });
    }
    await page.close();
  }
}
await browser.close();
writeFileSync(new URL('./resultados/obstaculos.json', import.meta.url), JSON.stringify(saida, null, 1));

// as variantes
const iguais = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
const doApp = (m, obs) => nomesDaVista(bh, ...m.vb, obs).map((r) => (r.tipo === 'via' ? `${r.ref}@${r.offset}` : r.tipo === 'texto' ? `${r.texto}@${r.x.toFixed(1)},${r.y.toFixed(1)}` : null)).filter(Boolean);
const variantes = {
  nada: () => [],
  html: (m) => m.html.map((b) => [b.x, b.y, b.w, b.h]),
  'html+svg': (m) => [...m.html, ...m.svgBoxes].map((b) => [b.x, b.y, b.w, b.h]),
  'html+svg+traço': (m) => [...m.html.map((b) => [b.x, b.y, b.w, b.h]), ...m.svgBoxes.map((b) => [b.x - b.sw / 2, b.y - b.sw / 2, b.w + b.sw, b.h + b.sw])],
  'html+svg+4': (m) => [...m.html.map((b) => [b.x, b.y, b.w, b.h]), ...m.svgBoxes.map((b) => [b.x - 4, b.y - 4, b.w + 8, b.h + 8])],
};
const placar = Object.fromEntries(Object.keys(variantes).map((k) => [k, 0]));
for (const m of saida) {
  const ok = [];
  for (const [k, f] of Object.entries(variantes)) if (iguais(doApp(m, f(m)), m.nomes)) { placar[k] += 1; ok.push(k); }
  console.log(`${m.nome.padEnd(20)} ${ok.length ? 'bate com: ' + ok.join(', ') : 'nenhuma bate'}`);
}
console.log('\nplacar', placar, 'de', saida.length);
