// A varredura de interação (abertura, C9; C-220): em cada referência, clica em cada controle visível, um por vez, com a
// tela recarregada, e confere que ele faz alguma coisa: muda o endereço, muda a tela (DOM), baixa um arquivo ou move o
// foco. O bloqueado tem de explicar (a dica aparece, P7). Controle morto: nenhum desses. A dica de mouse em cima não
// conta como resposta de clique. O clique cai no ponto conferido visível: no controle cortado pela borda da janela, o meio
// dele fica fora, e clicar lá não acertava nada (02/12). Uso: node testes/interacao.mjs [filtro de referência] [--device=desktop|tablet|celular]
import { chromium } from '@playwright/test';
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';

const RAIZ = new URL('../../../', import.meta.url).pathname;
const RES = new URL('./resultados/', import.meta.url).pathname;
mkdirSync(RES, { recursive: true });
const args = process.argv.slice(2);
const filtro = args.find((a) => !a.startsWith('--')) || '';
const dev = (args.find((a) => a.startsWith('--device=')) || '--device=desktop').split('=')[1];
const URL_BASE = (args.find((a) => a.startsWith('--url=')) || '--url=http://localhost:5173').split('=')[1];
const TAM = { desktop: [1440, 1024], tablet: [1024, 768], celular: [390, 844] };
const CAMINHO = { T01: '/areas', T02: '/rotas', T03: '/programacao-do-dia', T04: '/parametros', T05: '/ao-vivo', T06: '/replay', T07: '/controle-de-passagem', T08: '/gestao-de-viagens', T09: '/violacoes-e-ocorrencias', T10: '/registros-de-areas', T11: '/indicadores-operacionais', T12: '/relatorios', T13: '/log' };
const refs = [...new Set(JSON.parse(readFileSync(RAIZ + '02-telas/quadros.json', 'utf8')).filter((q) => q.device === dev).map((q) => q.ref))].filter((r) => !filtro || r.startsWith(filtro));
const cache = `${process.env.HOME}/Library/Caches/ms-playwright`;
const shell = readdirSync(cache).filter((d) => d.startsWith('chromium_headless_shell-')).sort().pop();
const exe = `${cache}/${shell}/chrome-headless-shell-mac-arm64/chrome-headless-shell`;
const browser = await chromium.launch({ executablePath: existsSync(exe) ? exe : undefined });
const ctx = await browser.newContext({ viewport: { width: TAM[dev][0], height: TAM[dev][1] }, hasTouch: dev !== 'desktop', reducedMotion: 'reduce', acceptDownloads: true });

const TOCAVEL = 'button, a[href], [role="button"], [role="tab"], [role="option"], [role="checkbox"], [role="radio"], [role="menuitem"], [role="switch"], select, input[type="checkbox"], input[type="radio"]';
const lista = (sel) => [...document.querySelectorAll(sel)].filter((el) => {
  if (el.closest('#palco') || el.closest('.ytb-medidor')) return false;
  const b = el.getBoundingClientRect(); const cs = getComputedStyle(el);
  if (!(b.width > 0 && b.height > 0 && cs.visibility !== 'hidden' && b.bottom > 0 && b.right > 0 && b.top < innerHeight && b.left < innerWidth)) return false;
  const cx = Math.min(innerWidth - 1, b.left + b.width / 2); const cy = Math.min(innerHeight - 1, b.top + b.height / 2);
  const t = document.elementFromPoint(cx, cy);
  return t && (t === el || el.contains(t));
}).map((el) => { const b = el.getBoundingClientRect(); return { x: Math.min(innerWidth - 1, b.left + b.width / 2), y: Math.min(innerHeight - 1, b.top + b.height / 2), nome: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 40), bloqueado: el.getAttribute('aria-disabled') === 'true' || el.disabled }; });

const resultado = [];
for (const ref of refs) {
  const page = await ctx.newPage();
  const url = `${URL_BASE}${CAMINHO[ref.slice(0, 3)]}?ref=${ref}&aviso=0&palco=0`;
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(200);
  const controles = await page.evaluate(lista, TOCAVEL);
  const porRef = { ref, total: controles.length, respondem: 0, bloqueados: [], mortos: [] };
  for (let i = 0; i < controles.length; i += 1) {
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(150);
    const atual = (await page.evaluate(lista, TOCAVEL))[i];
    if (!atual) continue;
    await page.evaluate(() => {
      window.__mud = 0; window.__dica = 0;
      const ob = new MutationObserver((ms) => { for (const m of ms) { const alvo = m.target.nodeType === 1 ? m.target : m.target.parentElement; if (alvo?.closest?.('.dica, .cam-dica')) window.__dica += 1; else window.__mud += 1; } });
      ob.observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true });
      window.__foco = document.activeElement;
    });
    let baixou = false;
    const aoBaixar = () => { baixou = true; };
    page.on('download', aoBaixar);
    const antes = page.url();
    await page.mouse.click(atual.x, atual.y);
    await page.waitForTimeout(350);
    page.off('download', aoBaixar);
    const r = await page.evaluate(() => ({ mud: window.__mud, dica: window.__dica, foco: document.activeElement !== window.__foco && document.activeElement !== document.body }));
    const mudouEndereco = page.url() !== antes;
    if (atual.bloqueado) { porRef.bloqueados.push(`${atual.nome}${r.dica || r.mud ? '' : ' (sem a dica do porquê)'}`); if (r.dica || r.mud) porRef.respondem += 1; else porRef.mortos.push(atual.nome); continue; }
    if (mudouEndereco || r.mud > 0 || baixou || r.foco) porRef.respondem += 1; else porRef.mortos.push(atual.nome || `controle ${i}`);
  }
  await page.close();
  resultado.push(porRef);
  console.log(`${ref} ${dev}: ${porRef.respondem} de ${porRef.total} respondem${porRef.bloqueados.length ? ` · ${porRef.bloqueados.length} bloqueados` : ''}${porRef.mortos.length ? ` · MORTOS: ${porRef.mortos.join(' | ')}` : ''}`);
}
await browser.close();
const soma = (k) => resultado.reduce((s, r) => s + (Array.isArray(r[k]) ? r[k].length : r[k]), 0);
const resumo = { referencias: resultado.length, controles: soma('total'), respondem: soma('respondem'), bloqueados: soma('bloqueados'), mortos: soma('mortos') };
writeFileSync(`${RES}interacao-${dev}${filtro ? '-' + filtro : ''}.json`, JSON.stringify({ resumo, resultado }, null, 1));
console.log('\nresumo', resumo);
