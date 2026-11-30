// Confere a prévia de uma peça do M2 Design System como o artefato monta: a página com o tokens.css, a fonte, o bundle.css,
// o React e o bundle.js carregados antes, e o data-theme no <html>; fotografa nos dois temas e lista os erros do console.
// Uso (da raiz do repositório):
//   node 03-design-system/m2/conferir-previa.mjs <saida>/project <arquivo-da-prévia.html> <pasta-das-fotos> [--largura 960] [--altura 600]
// A prévia pode estar em 03-design-system/m2/textos/componentes/<Peça>/preview.html (o gerar.mjs copia pro project).
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join, resolve, basename } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const AQUI = dirname(fileURLToPath(import.meta.url));
const APP = resolve(AQUI, '..', '..', '06-prototipo', 'app');
const requireApp = createRequire(join(APP, 'package.json'));
const { chromium } = requireApp('@playwright/test');

const [proj, previa, fotos] = process.argv.slice(2).map((x) => (x ? resolve(x) : x));
if (!proj || !previa || !fotos) { console.error('uso: node conferir-previa.mjs <project> <preview.html> <fotos>'); process.exit(1); }
const num = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? Number(process.argv[i + 1]) : d; };
const LARGURA = num('--largura', 960); const ALTURA = num('--altura', 600);
mkdirSync(fotos, { recursive: true });

const ler = (r) => readFileSync(join(proj, r), 'utf8');
const tokens = ler('tokens.css').replace(/url\("fonts\//g, `url("${pathToFileURL(join(proj, 'fonts')).href}/`);
const libs = ['components/lib/react.production.min.js', 'components/lib/react-dom.production.min.js'].map(ler);
const pacote = ler('components/bundle.js');
const estilo = ler('components/bundle.css');
let doc = readFileSync(previa, 'utf8');
const marcador = /^<!--\s*@dsCard([^>]*)-->/.exec(doc.trimStart());
if (!marcador) console.log('AVISO: a linha 1 não é o marcador <!-- @dsCard ... -->');
const altura = Number(/height=(\d+)/.exec(marcador?.[1] || '')?.[1] || ALTURA);
const pre = `<style>${tokens}</style><style>${estilo}</style>${libs.map((l) => `<script>${l}</script>`).join('')}<script>${pacote}</script>`;
// injeta o que o artefato carrega antes, no começo do <head> (ou do documento)
if (/<head[^>]*>/i.test(doc)) doc = doc.replace(/<head[^>]*>/i, (m) => `${m}${pre}`);
else doc = `${pre}${doc}`;

const nome = basename(dirname(previa));
const tmp = join(fotos, `_${nome}.html`);
// a barra de rolagem aparece como no navegador de quem abre o artefato: sem ela, a foto escondia a prévia que rola
const browser = await chromium.launch(existsSync('/nao') ? {} : (() => {
  const cache = `${process.env.HOME}/Library/Caches/ms-playwright`;
  const shell = readdirSync(cache).filter((d) => d.startsWith('chromium_headless_shell-')).sort().pop();
  const exe = `${cache}/${shell}/chrome-headless-shell-mac-arm64/chrome-headless-shell`;
  return { executablePath: existsSync(exe) ? exe : undefined, ignoreDefaultArgs: ['--hide-scrollbars'] };
})());
let problemas = 0;
for (const tema of ['escuro', 'claro']) {
  const html = doc.replace(/<html([^>]*)>/i, (m, a) => `<html${a.replace(/\sdata-theme="[^"]*"/, '')} data-theme="${tema}">`);
  writeFileSync(tmp, /<html/i.test(html) ? html : `<html data-theme="${tema}">${html}</html>`);
  const ctx = await browser.newContext({ viewport: { width: LARGURA, height: Math.max(altura, 120) }, deviceScaleFactor: 1, colorScheme: tema === 'claro' ? 'light' : 'dark' });
  const page = await ctx.newPage();
  const erros = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') erros.push(`${m.type()}: ${m.text()}`); });
  page.on('pageerror', (e) => erros.push(`pageerror: ${e.message}`));
  await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  const medida = await page.evaluate(() => ({ h: document.documentElement.scrollHeight, w: document.documentElement.scrollWidth, raiz: document.body.innerText.trim().length }));
  await page.screenshot({ path: join(fotos, `${nome}-${tema}.png`), fullPage: true });
  // a altura natural: com a janela baixa, o que a prévia ocupa de verdade (a scrollHeight com a janela do marcador nunca é
  // menor que o marcador, e a sobra embaixo passava sem aviso; 03/12)
  await page.setViewportSize({ width: LARGURA, height: 120 });
  await page.waitForTimeout(150);
  const natural = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.setViewportSize({ width: LARGURA, height: Math.max(altura, 120) });
  const sobra = altura - natural;
  console.log(`${nome} ${tema}: altura do conteúdo ${medida.h}px (o marcador diz ${altura}; natural ${natural}px${sobra > 24 ? `, SOBRAM ${sobra}px embaixo` : ''}), largura ${medida.w}px${medida.w > LARGURA ? ' (ROLA DE LADO)' : ''}, ${medida.raiz} caracteres de texto`);
  if (!medida.raiz) { console.log('  AVISO: a prévia não mostra texto nenhum (ficou em branco?)'); problemas += 1; }
  for (const e of erros) { console.log(`  ${e}`); problemas += 1; }
  await ctx.close();
}
await browser.close();
console.log(problemas ? `${problemas} problema(s)` : 'ok');
