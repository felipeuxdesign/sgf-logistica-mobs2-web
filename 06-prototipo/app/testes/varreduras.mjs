// As varreduras de tela (abertura, C7): página rolando de lado (1366, 1024, 768 e 390), travessão em qualquer texto,
// texto cortado sem reticências, tocável sem nome acessível e alvo de toque menor que 44 com pointer: coarse (o alvo
// pode crescer só pro lado livre: encostar no vizinho não reprova). Cada tela e cada referência dela.
// Uso: node testes/varreduras.mjs [filtro, ex.: T05] [--url=http://localhost:5173]
import { chromium } from '@playwright/test';
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';

const RAIZ = new URL('../../../', import.meta.url).pathname;
const RES = new URL('./resultados/', import.meta.url).pathname;
mkdirSync(RES, { recursive: true });
const args = process.argv.slice(2);
const filtro = args.find((a) => !a.startsWith('--')) || '';
const URL_BASE = (args.find((a) => a.startsWith('--url=')) || '--url=http://localhost:5173').split('=')[1];
const CAMINHO = { T01: '/areas', T02: '/rotas', T03: '/programacao-do-dia', T04: '/parametros', T05: '/ao-vivo', T06: '/replay', T07: '/controle-de-passagem', T08: '/gestao-de-viagens', T09: '/violacoes-e-ocorrencias', T10: '/registros-de-areas', T11: '/indicadores-operacionais', T12: '/relatorios', T13: '/log' };
const refs = [...new Set(JSON.parse(readFileSync(RAIZ + '02-telas/quadros.json', 'utf8')).map((q) => q.ref))].filter((r) => !filtro || r.startsWith(filtro));
const TAMANHOS = [[1366, 768, false], [1024, 768, true], [768, 1024, true], [390, 844, true]];
const cache = `${process.env.HOME}/Library/Caches/ms-playwright`;
const shell = readdirSync(cache).filter((d) => d.startsWith('chromium_headless_shell-')).sort().pop();
const exe = `${cache}/${shell}/chrome-headless-shell-mac-arm64/chrome-headless-shell`;
const browser = await chromium.launch({ executablePath: existsSync(exe) ? exe : undefined, ignoreDefaultArgs: ['--hide-scrollbars'] });

// o que roda dentro da página
function confere(comToque) {
  const r = { rolagemLateral: false, travessao: [], cortado: [], semNome: [], alvo: [] };
  const vis = (el) => { const b = el.getBoundingClientRect(); const cs = getComputedStyle(el); return b.width > 0 && b.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && b.bottom > 0 && b.right > 0 && b.top < innerHeight && b.left < innerWidth; };
  const desc = (el) => `${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : ''}${el.getAttribute('aria-label') ? `[${el.getAttribute('aria-label')}]` : ''} "${(el.textContent || '').trim().slice(0, 30)}"`;
  const se = document.scrollingElement;
  r.rolagemLateral = se.scrollWidth > innerWidth + 1 || (document.getElementById('tela')?.scrollWidth || 0) > innerWidth + 1;
  // o travessão (U+2014) em qualquer texto visível ou nome acessível
  const tudo = document.body.innerText + [...document.querySelectorAll('[aria-label],[title],[placeholder]')].map((e) => `${e.getAttribute('aria-label') || ''}${e.getAttribute('title') || ''}${e.getAttribute('placeholder') || ''}`).join(' ');
  if (tudo.includes('—')) r.travessao.push(tudo.slice(Math.max(0, tudo.indexOf('—') - 40), tudo.indexOf('—') + 40));
  // texto cortado sem reticências: a caixa esconde o que passa, numa linha só, sem ellipsis
  for (const el of document.querySelectorAll('#tela *')) {
    if (!el.childNodes.length || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    // o texto só do leitor de tela (a sigla por extenso, P14) fica escondido de propósito, numa caixa de 1: não é cortado
    if (el.closest('.ocultar-leitor')) continue;
    const cs = getComputedStyle(el);
    if (cs.overflowX !== 'hidden' && cs.overflowX !== 'clip') continue;
    if (el.scrollWidth > el.clientWidth + 1 && cs.textOverflow !== 'ellipsis' && vis(el)) r.cortado.push(desc(el));
  }
  // os tocáveis
  const TOCAVEL = 'button, a[href], [role="button"], [role="tab"], [role="option"], [role="checkbox"], [role="radio"], [role="menuitem"], [role="switch"], input:not([type="hidden"]), select, textarea, [tabindex="0"]';
  const nome = (el) => {
    if (el.getAttribute('aria-label')?.trim()) return true;
    const lb = el.getAttribute('aria-labelledby'); if (lb && lb.split(/\s+/).some((id) => document.getElementById(id)?.textContent.trim())) return true;
    if (el.getAttribute('title')?.trim()) return true;
    if ((el.textContent || '').trim()) return true;
    if (el.id && document.querySelector(`label[for="${el.id}"]`)?.textContent.trim()) return true;
    if (el.closest('label')?.textContent.trim()) return true;
    if (el.getAttribute('placeholder')?.trim()) return true;
    return !!el.querySelector('img[alt]:not([alt=""])');
  };
  const tocaveis = [...document.querySelectorAll(TOCAVEL)].filter((el) => vis(el) && !el.closest('#palco') && el.getAttribute('aria-hidden') !== 'true');
  for (const el of tocaveis) if (!nome(el)) r.semNome.push(desc(el));
  if (comToque) {
    const VIZINHO = `${TOCAVEL}, .chip, [data-alvo-do-mapa], [role="listbox"], .lb`; // a lista aberta do campo encosta nele: é o vizinho
    for (const el of tocaveis) {
      const b = el.getBoundingClientRect();
      if (b.width >= 44 && b.height >= 44) continue;
      const cx = b.left + b.width / 2; const cy = b.top + b.height / 2;
      // peça coberta (por modal, folha ou painel) não se toca agora: fica de fora
      const noCentro = document.elementFromPoint(Math.min(innerWidth - 1, Math.max(0, cx)), Math.min(innerHeight - 1, Math.max(0, cy)));
      if (!noCentro || !(noCentro === el || el.contains(noCentro) || noCentro.contains(el))) continue;
      // o alcance da área em cada direção, pixel a pixel, a partir do centro: até sair da peça. Encostar num vizinho tocável
      // ou na borda da janela é o limite (o lado não é livre, e conta como cumprido); a área pode ser deslocada (o
      // cabeçalho preso desce pra dentro da área que rola), então vale a soma dos dois lados, não a simetria
      const alcance = (dx, dy) => {
        for (let k = 1; k <= 44; k += 1) {
          const x = cx + dx * k; const y = cy + dy * k;
          if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) return Infinity;
          const a = document.elementFromPoint(x, y);
          if (a && (el === a || el.contains(a) || a.contains(el))) continue;
          return a && a.closest(VIZINHO) ? Infinity : k - 1;
        }
        return 44;
      };
      const curto = (menos, mais) => menos !== Infinity && mais !== Infinity && menos + mais + 1 < 43.5;
      const falha = (b.width < 44 && curto(alcance(-1, 0), alcance(1, 0))) || (b.height < 44 && curto(alcance(0, -1), alcance(0, 1)));
      if (falha) r.alvo.push(`${desc(el)} ${Math.round(b.width)}×${Math.round(b.height)}`);
    }
  }
  return r;
}

const saida = [];
for (const [w, h, toque] of TAMANHOS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: toque, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  for (const ref of refs) {
    const t = ref.slice(0, 3);
    try {
      await page.goto(`${URL_BASE}${CAMINHO[t]}?ref=${ref}&aviso=0&palco=0`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(200);
      const r = await page.evaluate(confere, toque);
      const falhas = (r.rolagemLateral ? 1 : 0) + r.travessao.length + r.cortado.length + r.semNome.length + r.alvo.length;
      saida.push({ ref, tamanho: `${w}x${h}`, ...r });
      if (falhas) console.log(`${ref} ${w}x${h}: ${r.rolagemLateral ? 'ROLA DE LADO · ' : ''}${r.travessao.length ? `travessão ${r.travessao.length} · ` : ''}${r.cortado.length ? `cortado ${r.cortado.length} (${r.cortado.slice(0, 2).join('; ')}) · ` : ''}${r.semNome.length ? `sem nome ${r.semNome.length} (${r.semNome.slice(0, 2).join('; ')}) · ` : ''}${r.alvo.length ? `alvo < 44: ${r.alvo.length} (${r.alvo.slice(0, 2).join('; ')})` : ''}`);
    } catch (e) { saida.push({ ref, tamanho: `${w}x${h}`, erro: String(e.message || e) }); console.log(`ERRO ${ref} ${w}x${h}: ${e.message}`); }
  }
  await ctx.close();
}
await browser.close();
const conta = (k) => saida.reduce((s, x) => s + (Array.isArray(x[k]) ? x[k].length : x[k] ? 1 : 0), 0);
const resumo = { vistas: saida.length, rolagemLateral: conta('rolagemLateral'), travessao: conta('travessao'), cortado: conta('cortado'), semNome: conta('semNome'), alvo: conta('alvo'), erros: saida.filter((x) => x.erro).length };
writeFileSync(`${RES}varreduras${filtro ? '-' + filtro : ''}.json`, JSON.stringify({ resumo, saida }, null, 1));
console.log('\nresumo', resumo);
