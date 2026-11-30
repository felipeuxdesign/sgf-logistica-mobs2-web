// Mede o ruído do renderizador: fotografa o html solto do quadro no mesmo Chromium dos testes e compara com o png.
// Uso: node testes/base-do-quadro.mjs T13-00 [desktop]
import { chromium } from '@playwright/test';
import { PNG } from 'pngjs';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RAIZ = fileURLToPath(new URL('../../../', import.meta.url));
const [ref, dev = 'desktop'] = process.argv.slice(2);
const TAM = { desktop: [1440, 1024], tablet: [1024, 768], celular: [390, 844] };
const pastas = Object.fromEntries(readdirSync(RAIZ + '02-telas').filter((d) => /^T\d\d-/.test(d)).map((d) => [d.slice(0, 3), d]));
const q = JSON.parse(readFileSync(RAIZ + '02-telas/quadros.json', 'utf8')).find((x) => x.ref === ref && x.device === dev);
const cache = `${process.env.HOME}/Library/Caches/ms-playwright`;
const shell = readdirSync(cache).filter((d) => d.startsWith('chromium_headless_shell-')).sort().pop();
const exe = process.env.CHROME_EXE || `${cache}/${shell}/chrome-headless-shell-mac-arm64/chrome-headless-shell`;
const b = await chromium.launch({ executablePath: existsSync(exe) ? exe : undefined });
const p = await b.newPage({ viewport: { width: TAM[dev][0], height: TAM[dev][1] } });
const arq = `${RAIZ}02-telas/${pastas[ref.slice(0, 3)]}/quadros/${dev}/html/${q.file}.html`;
await p.goto(pathToFileURL(arq).href);
await p.waitForTimeout(400);
const foto = PNG.sync.read(await p.screenshot());
const png = PNG.sync.read(readFileSync(arq.replace('/html/', '/png/').replace('.html', '.png')));
let a48 = 0; let a96 = 0; let max = 0;
for (let i = 0; i < png.data.length; i += 4) {
  const d = Math.max(Math.abs(foto.data[i] - png.data[i]), Math.abs(foto.data[i + 1] - png.data[i + 1]), Math.abs(foto.data[i + 2] - png.data[i + 2]));
  if (d > max) max = d; if (d > 48) a48 += 1; if (d > 96) a96 += 1;
}
console.log(`${ref} ${dev}: html solto contra o png >48: ${a48} >96: ${a96} max: ${max}`);
await b.close();
