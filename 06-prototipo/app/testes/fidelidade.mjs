// A fidelidade (abertura, C7): cada referência aberta pelo ?ref= no tamanho do aparelho, com ?aviso=0 e o palco fechado,
// fotografada e comparada com o png do quadro. A régua é a da exportação dos quadros: diferença de até 48 em 255 é
// antisserrilhado e passa; mais de 8 pixels acima disso, ou qualquer pixel acima de 96, é diferença de verdade.
// O png dos quadros saiu de outro Chrome (o do canvas), e o próprio html do quadro, fotografado aqui, já passa da régua
// contra o png (T13-00: 5.293 pixels acima de 48). Por isso a régua mede a foto do protótipo contra a foto do html do
// quadro no mesmo Chromium (o mesmo renderizador), e o png fica como segunda conferência, descontado o ruído do quadro.
// Uso: node testes/fidelidade.mjs [filtro de referência, ex.: T13 ou T05-02] [--device=desktop|tablet|celular] [--url=http://localhost:5173]
import { chromium } from '@playwright/test';
import { PNG } from 'pngjs';
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const aqui = (p) => fileURLToPath(new URL(p, import.meta.url));
const RAIZ = aqui('../../../');
const RES = aqui('./resultados/');
mkdirSync(RES, { recursive: true });

const args = process.argv.slice(2);
const filtro = args.find((a) => !a.startsWith('--')) || '';
const dev = (args.find((a) => a.startsWith('--device=')) || '').split('=')[1];
const URL_BASE = (args.find((a) => a.startsWith('--url=')) || '--url=http://localhost:5173').split('=')[1];
const salvaDiff = !args.includes('--sem-diff');

const TAM = { desktop: [1440, 1024], tablet: [1024, 768], celular: [390, 844] };
const CAMINHO = { T01: '/areas', T02: '/rotas', T03: '/programacao-do-dia', T04: '/parametros', T05: '/ao-vivo', T06: '/replay', T07: '/controle-de-passagem', T08: '/gestao-de-viagens', T09: '/violacoes-e-ocorrencias', T10: '/registros-de-areas', T11: '/indicadores-operacionais', T12: '/relatorios', T13: '/log' };
const pastas = Object.fromEntries(readdirSync(RAIZ + '02-telas').filter((d) => /^T\d\d-/.test(d)).map((d) => [d.slice(0, 3), d]));
const quadros = JSON.parse(readFileSync(RAIZ + '02-telas/quadros.json', 'utf8'))
  .filter((q) => (!filtro || q.id.startsWith(filtro) || q.ref.startsWith(filtro)) && (!dev || q.device === dev));

function executavel() {
  const cache = `${process.env.HOME}/Library/Caches/ms-playwright`;
  if (!existsSync(cache)) return undefined;
  const shell = readdirSync(cache).filter((d) => d.startsWith('chromium_headless_shell-')).sort().pop();
  if (shell) {
    const p = `${cache}/${shell}/chrome-headless-shell-mac-arm64/chrome-headless-shell`;
    if (existsSync(p)) return p;
  }
  return undefined;
}

// as faixas da barra de rolagem do navegador (C-211: a barra é a do navegador, pintada com os tokens): o comprimento do
// polegar sai da conta do navegador e pode ter 1 pixel a mais ou a menos que o desenho; o que cai nelas conta à parte
const naBarra = (zonas, x, y) => zonas.some((z) => x >= z.x && x < z.x + z.w && y >= z.y && y < z.y + z.h);
function compara(a, b, zonas = []) {
  const w = Math.min(a.width, b.width);
  const h = Math.min(a.height, b.height);
  let acima48 = 0; let acima96 = 0; let max = 0; let barra = 0;
  const diff = new PNG({ width: w, height: h });
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const ia = (y * a.width + x) * 4; const ib = (y * b.width + x) * 4; const id = (y * w + x) * 4;
      let d = Math.max(Math.abs(a.data[ia] - b.data[ib]), Math.abs(a.data[ia + 1] - b.data[ib + 1]), Math.abs(a.data[ia + 2] - b.data[ib + 2]));
      if (d > 48 && zonas.length && naBarra(zonas, x, y)) { barra += 1; d = 0; }
      if (d > max) max = d;
      if (d > 48) acima48 += 1;
      if (d > 96) acima96 += 1;
      const cinza = Math.round((b.data[ib] + b.data[ib + 1] + b.data[ib + 2]) / 9);
      if (d > 48) { diff.data[id] = 255; diff.data[id + 1] = d > 96 ? 0 : 160; diff.data[id + 2] = 0; }
      else { diff.data[id] = cinza; diff.data[id + 1] = cinza; diff.data[id + 2] = cinza; }
      diff.data[id + 3] = 255;
    }
  }
  return { acima48, acima96, max, diff, barra, tamanhoIgual: a.width === b.width && a.height === b.height };
}

const browser = await chromium.launch({ ignoreDefaultArgs: ['--hide-scrollbars'], executablePath: executavel() });
const resultados = [];
for (const d of ['desktop', 'tablet', 'celular']) {
  const lista = quadros.filter((q) => q.device === d);
  if (!lista.length) continue;
  const ctx = await browser.newContext({ viewport: { width: TAM[d][0], height: TAM[d][1] }, deviceScaleFactor: 1, hasTouch: d !== 'desktop', isMobile: false, colorScheme: 'dark', reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const pageQ = await ctx.newPage();
  for (const q of lista) {
    const url = `${URL_BASE}${CAMINHO[q.ref.slice(0, 3)]}?ref=${q.ref}&aviso=0&palco=0`;
    try {
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(250);
      // as faixas de 12 da barra vertical (e de baixo, da horizontal) de cada área que rola e tem barra
      const zonas = await page.evaluate(() => [...document.querySelectorAll('*')].flatMap((el) => {
        const cs = getComputedStyle(el); if (!/(auto|scroll)/.test(cs.overflowY + cs.overflowX)) return [];
        const r = el.getBoundingClientRect(); const z = [];
        const bv = el.offsetWidth - el.clientWidth - (parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth));
        const bh = el.offsetHeight - el.clientHeight - (parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth));
        if (bv > 0 && el.scrollHeight > el.clientHeight) z.push({ x: Math.round(r.right - parseFloat(cs.borderRightWidth) - bv), y: Math.round(r.top), w: Math.ceil(bv), h: Math.round(r.height) });
        if (bh > 0 && el.scrollWidth > el.clientWidth) z.push({ x: Math.round(r.left), y: Math.round(r.bottom - parseFloat(cs.borderBottomWidth) - bh), w: Math.round(r.width), h: Math.ceil(bh) });
        return z;
      }));
      const buf = await page.screenshot({ type: 'png' });
      const nome = `${q.ref}-${d}`;
      writeFileSync(`${RES}${nome}.png`, buf);
      const arqQ = `${RAIZ}02-telas/${pastas[q.ref.slice(0, 3)]}/quadros/${d}/html/${q.file}.html`;
      await pageQ.goto(pathToFileURL(arqQ).href);
      await pageQ.waitForTimeout(300);
      const bufQ = await pageQ.screenshot({ type: 'png' });
      writeFileSync(`${RES}${nome}-quadro.png`, bufQ);
      const png = PNG.sync.read(readFileSync(arqQ.replace('/html/', '/png/').replace('.html', '.png')));
      const foto = PNG.sync.read(buf);
      const quadro = PNG.sync.read(bufQ);
      const c = compara(foto, quadro, zonas);
      const cPng = compara(foto, png);
      const ruido = compara(quadro, png);
      const passa = c.acima48 <= 8 && c.acima96 === 0 && c.tamanhoIgual;
      const passaPng = cPng.acima48 <= ruido.acima48 + 8 && cPng.max <= Math.max(96, ruido.max);
      if (!passa && salvaDiff) writeFileSync(`${RES}${nome}-diff.png`, PNG.sync.write(c.diff));
      resultados.push({ ref: q.ref, device: d, passa, acima48: c.acima48, acima96: c.acima96, max: c.max, naBarra: c.barra, png: { acima48: cPng.acima48, acima96: cPng.acima96, max: cPng.max, ruidoDoQuadro: ruido.acima48, passa: passaPng } });
      console.log(`${passa ? 'passa ' : 'difere'} ${nome.padEnd(18)} contra o quadro >48: ${String(c.acima48).padStart(7)} >96: ${String(c.acima96).padStart(7)} max: ${String(c.max).padStart(3)}${c.barra ? ` (barra: ${c.barra})` : ''} | contra o png >48: ${cPng.acima48} (ruído do quadro ${ruido.acima48})`);
    } catch (e) {
      resultados.push({ ref: q.ref, device: d, passa: false, erro: String(e.message || e) });
      console.log(`ERRO   ${q.ref}-${d}: ${e.message}`);
    }
  }
  await ctx.close();
}
await browser.close();
const passam = resultados.filter((r) => r.passa).length;
writeFileSync(`${RES}fidelidade${filtro ? '-' + filtro : ''}${dev ? '-' + dev : ''}.json`, JSON.stringify({ quando: 'na rodada', total: resultados.length, passam, resultados }, null, 1));
console.log(`\n${passam} de ${resultados.length} passam`);
