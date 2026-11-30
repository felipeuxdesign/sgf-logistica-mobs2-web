// O responsivo (abertura, C10; 10-responsividade/larguras.md): a foto de cada tela em cada um dos 15 tamanhos, em
// 10-responsividade/prova/TNN/, e a varredura contínua de 320 a 2560, de 16 em 16, na altura de 900: a página não rola
// de lado, nada cortado sem reticências, nenhum controle da barra por cima de outro.
// Uso: node testes/responsivo.mjs [filtro de tela, ex.: T05] [--sem-fotos] [--url=http://localhost:5173]
import { chromium } from '@playwright/test';
import { writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';

const RAIZ = new URL('../../../', import.meta.url).pathname;
const args = process.argv.slice(2);
const filtro = args.find((a) => !a.startsWith('--')) || '';
const semFotos = args.includes('--sem-fotos');
const URL_BASE = (args.find((a) => a.startsWith('--url=')) || '--url=http://localhost:5173').split('=')[1];
const TELAS = { T01: '/areas', T02: '/rotas', T03: '/programacao-do-dia', T04: '/parametros', T05: '/ao-vivo', T06: '/replay', T07: '/controle-de-passagem', T08: '/gestao-de-viagens', T09: '/violacoes-e-ocorrencias', T10: '/registros-de-areas', T11: '/indicadores-operacionais', T12: '/relatorios', T13: '/log' };
const TAMANHOS = [[320, 568], [360, 800], [390, 844], [430, 932], [844, 390], [600, 960], [768, 1024], [1024, 768], [1180, 820], [1280, 720], [1366, 768], [1440, 1024], [1536, 864], [1920, 1080], [2560, 1440]];
const cache = `${process.env.HOME}/Library/Caches/ms-playwright`;
const shell = readdirSync(cache).filter((d) => d.startsWith('chromium_headless_shell-')).sort().pop();
const exe = `${cache}/${shell}/chrome-headless-shell-mac-arm64/chrome-headless-shell`;
const browser = await chromium.launch({ executablePath: existsSync(exe) ? exe : undefined, ignoreDefaultArgs: ['--hide-scrollbars'] });

function contas() {
  const out = { rolaDeLado: false, cortado: [], sobreposto: [] };
  out.rolaDeLado = document.scrollingElement.scrollWidth > innerWidth + 1 || (document.getElementById('tela')?.scrollWidth || 0) > innerWidth + 1;
  for (const el of document.querySelectorAll('#tela *')) {
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    // o texto só do leitor de tela (a sigla por extenso, P14) fica escondido de propósito, numa caixa de 1: não é cortado
    if (el.closest('.ocultar-leitor')) continue;
    const cs = getComputedStyle(el);
    if ((cs.overflowX === 'hidden' || cs.overflowX === 'clip') && el.scrollWidth > el.clientWidth + 1 && cs.textOverflow !== 'ellipsis') {
      const b = el.getBoundingClientRect(); if (b.width && b.height) out.cortado.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} "${el.textContent.trim().slice(0, 24)}"`);
    }
  }
  // os controles da barra não se encostam por cima um do outro
  for (const barra of document.querySelectorAll('.ytb, .mtb')) {
    const filhos = [...barra.querySelectorAll(':scope > *, :scope > .row > *')].filter((e) => !e.classList.contains('ytb-medidor') && getComputedStyle(e).position !== 'absolute').map((e) => [e, e.getBoundingClientRect()]).filter(([, r]) => r.width > 1 && r.height > 1);
    for (let i = 0; i < filhos.length; i += 1) for (let j = i + 1; j < filhos.length; j += 1) {
      const [a, ra] = filhos[i]; const [b, rb] = filhos[j];
      if (a.contains(b) || b.contains(a)) continue;
      if (ra.left < rb.right - 1 && rb.left < ra.right - 1 && ra.top < rb.bottom - 1 && rb.top < ra.bottom - 1) out.sobreposto.push(`${String(a.className).split(' ')[0]} × ${String(b.className).split(' ')[0]}`);
    }
  }
  return out;
}

const relatorio = [];
for (const [cod, caminho] of Object.entries(TELAS)) {
  if (filtro && !cod.startsWith(filtro)) continue;
  // as fotos dos 15 tamanhos
  if (!semFotos) {
    mkdirSync(`${RAIZ}10-responsividade/prova/${cod}`, { recursive: true });
    for (const [w, h] of TAMANHOS) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1200, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.goto(`${URL_BASE}${caminho}?aviso=0&palco=0`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(250);
      await page.screenshot({ path: `${RAIZ}10-responsividade/prova/${cod}/${w}x${h}.jpg`, type: 'jpeg', quality: 72 });
      const c = await page.evaluate(contas);
      relatorio.push({ tela: cod, tamanho: `${w}x${h}`, ...c });
      await ctx.close();
    }
  }
  // a varredura contínua
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(`${URL_BASE}${caminho}?aviso=0&palco=0`, { waitUntil: 'networkidle' });
  const falhas = [];
  for (let w = 320; w <= 2560; w += 16) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(80);
    const c = await page.evaluate(contas);
    if (c.rolaDeLado || c.cortado.length || c.sobreposto.length) falhas.push({ largura: w, ...c });
  }
  await ctx.close();
  relatorio.push({ tela: cod, varredura: falhas.length ? falhas : 'sem reprovação' });
  console.log(`${cod}: ${falhas.length ? `${falhas.length} larguras reprovam (${falhas.slice(0, 4).map((f) => `${f.largura}${f.rolaDeLado ? ' rola' : ''}${f.cortado.length ? ` cortado:${f.cortado[0]}` : ''}${f.sobreposto.length ? ` sobre:${f.sobreposto[0]}` : ''}`).join('; ')})` : 'de 320 a 2560, nenhuma reprovação'}`);
}
await browser.close();
mkdirSync(`${RAIZ}06-prototipo/app/testes/resultados`, { recursive: true });
writeFileSync(`${RAIZ}06-prototipo/app/testes/resultados/responsivo${filtro ? '-' + filtro : ''}.json`, JSON.stringify(relatorio, null, 1));
