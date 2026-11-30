// Mede onde as peças caem na tela do protótipo: node testes/medir.mjs <caminho?ref=...> <largura>x<altura> <seletor> [<seletor>...]
import { chromium } from '@playwright/test';
import { existsSync, readdirSync } from 'node:fs';
const [, , caminho, tam, ...sels] = process.argv;
const [w, h] = (tam || '1440x1024').split('x').map(Number);
const cache = `${process.env.HOME}/Library/Caches/ms-playwright`;
const shell = readdirSync(cache).filter((d) => d.startsWith('chromium_headless_shell-')).sort().pop();
const exe = `${cache}/${shell}/chrome-headless-shell-mac-arm64/chrome-headless-shell`;
const b = await chromium.launch({ ignoreDefaultArgs: ['--hide-scrollbars'], executablePath: existsSync(exe) ? exe : undefined });
const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
const sep = caminho.includes('?') ? '&' : '?';
await p.goto(caminho.startsWith('/Users') ? `file://${caminho}` : `http://localhost:5173${caminho}${sep}aviso=0&palco=0`, { waitUntil: 'networkidle' });
await p.waitForTimeout(400);
for (const s of sels) {
  const r = await p.$$eval(s, (els) => els.slice(0, 6).map((e) => { const b = e.getBoundingClientRect(); const cs = getComputedStyle(e); return `${Math.round(b.x * 10) / 10},${Math.round(b.y * 10) / 10} ${Math.round(b.width * 10) / 10}x${Math.round(b.height * 10) / 10} cw=${e.clientWidth} sw=${e.scrollWidth} pad=${cs.padding} lh=${cs.lineHeight}`; }));
  console.log(s, '\n  ', r.join('\n   '));
}
await b.close();
