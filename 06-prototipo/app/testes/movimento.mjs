// A conferência do movimento (abertura, C8; 03-design-system/movimento.md): abre e fecha cada camada e peça comum e lê
// as transições que rodam de verdade (document.getAnimations): a propriedade, a duração e a curva, na entrada e na
// saída. Confere: só opacidade e posição nas camadas (M5), a saída mais rápida que a entrada (M3), a curva única, as
// durações da tabela; em Lento, tudo dez vezes; com reduzir movimento, zero; e abrir e fechar três vezes seguidas sem
// parar no meio do caminho (M8). Uso: node testes/movimento.mjs
import { chromium } from '@playwright/test';
import { writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';

const RES = new URL('./resultados/', import.meta.url).pathname;
mkdirSync(RES, { recursive: true });
const URL_BASE = 'http://localhost:5173';
const cache = `${process.env.HOME}/Library/Caches/ms-playwright`;
const shell = readdirSync(cache).filter((d) => d.startsWith('chromium_headless_shell-')).sort().pop();
const exe = `${cache}/${shell}/chrome-headless-shell-mac-arm64/chrome-headless-shell`;
const browser = await chromium.launch({ executablePath: existsSync(exe) ? exe : undefined });
const CURVA = 'cubic-bezier(0.16, 1, 0.3, 1)';

// o que está animando agora: [propriedade, duração, curva] das transições de CSS
const anim = (page) => page.evaluate(() => document.getAnimations().filter((a) => a.transitionProperty).map((a) => ({ p: a.transitionProperty, d: Math.round(a.effect.getTiming().duration), e: a.effect.getComputedTiming().easing || a.effect.getTiming().easing, alvo: (a.effect.target?.className?.baseVal ?? a.effect.target?.className ?? '').toString().slice(0, 40) })));

// as camadas: [nome, página, tamanho, abrir, fechar, entrada esperada, saída esperada, propriedades permitidas, seletor da camada]
const CASOS = [
  ['Popover de filtro (lista do Módulo)', '/log', [1440, 1024], async (p) => p.click('[aria-label="Módulo"] .chip-rot'), async (p) => p.keyboard.press('Escape'), 180, 120, ['opacity', 'transform'], '.cam-pop'],
  ['Calendário (Período)', '/log', [1440, 1024], async (p) => p.click('[aria-label="Período"] .chip-rot'), async (p) => p.keyboard.press('Escape'), 180, 120, ['opacity', 'transform'], '.cam-pop'],
  ['Modal (Exportar)', '/log', [1440, 1024], async (p) => p.click('button:has-text("Exportar")'), async (p) => p.keyboard.press('Escape'), 220, 180, ['opacity', 'transform'], '.cam-modal, .cam-veu'],
  ['Menu da conta', '/log', [1440, 1024], async (p) => p.click('.sb-conta-bt'), async (p) => p.keyboard.press('Escape'), 180, 120, ['opacity', 'transform'], '.cam-pop'],
  ['Gaveta (sidebar por cima, tablet)', '/log', [1024, 768], async (p) => p.click('.topo-menu'), async (p) => p.keyboard.press('Escape'), 220, 180, ['opacity', 'transform'], '.cam-gaveta, .cam-veu'],
  ['Folha de baixo (Filtros, celular)', '/log', [390, 844], async (p) => p.click('.mfl'), async (p) => p.keyboard.press('Escape'), 220, 180, ['opacity', 'transform'], '.cam-folha, .cam-veu'],
  ['Modal pequeno (vitrine)', '/_vitrine', [1440, 1024], async (p) => p.click('button:has-text("Abrir modal")'), async (p) => p.keyboard.press('Escape'), 220, 180, ['opacity', 'transform'], '.cam-modal, .cam-veu'],
];

const linhas = [];
const conferir = (nome, fase, lista, esperado, permitidas, fator) => {
  const errado = [];
  if (!lista.length && esperado * fator > 0) errado.push('nada animou');
  for (const a of lista) {
    if (!permitidas.includes(a.p)) errado.push(`anima ${a.p}`);
    if (Math.abs(a.d - esperado * fator) > 1) errado.push(`${a.p} em ${a.d} (esperado ${esperado * fator})`);
    if (a.e && a.e !== CURVA && a.e !== 'linear') errado.push(`curva ${a.e}`);
  }
  linhas.push({ peca: nome, fase, fator, visto: [...new Set(lista.map((a) => `${a.p} ${a.d}`))].join(', '), ok: !errado.length, errado });
};

for (const [modo, q, fator, reduz] of [['Normal', '', 1, false], ['Lento', '&movimento=lento', 10, false], ['Reduzir movimento', '', 0, true]]) {
  for (const [nome, rota, [w, h], abre, fecha, ent, sai, perm, sel] of CASOS) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: reduz ? 'reduce' : 'no-preference', hasTouch: w < 1200 });
    const page = await ctx.newPage();
    await page.goto(`${URL_BASE}${rota}?aviso=0&palco=0${q}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(300);
    try {
      await abre(page);
      await page.waitForTimeout(fator ? 40 : 30);
      const entrada = (await anim(page)).filter((a) => sel.split(',').some((s) => a.alvo.includes(s.trim().slice(1))));
      conferir(nome, 'entra', entrada, ent, perm, fator);
      await page.waitForTimeout(fator ? ent * fator + 120 : 60);
      await fecha(page);
      await page.waitForTimeout(fator ? 40 : 30);
      const saida = (await anim(page)).filter((a) => sel.split(',').some((s) => a.alvo.includes(s.trim().slice(1))));
      conferir(nome, 'sai', saida, sai, perm, fator);
      // abrir e fechar rápido três vezes: termina fechado, sem camada parada no meio
      if (modo === 'Normal') {
        await page.waitForTimeout(sai + 120);
        for (let i = 0; i < 3; i += 1) { await abre(page); await page.waitForTimeout(30); await fecha(page); await page.waitForTimeout(30); }
        await page.waitForTimeout(400);
        const sobrou = await page.evaluate((s) => [...document.querySelectorAll(s)].map((e) => e.getAttribute('data-estado')), sel);
        linhas.push({ peca: nome, fase: 'três vezes rápido', fator, visto: sobrou.length ? `restou ${sobrou.join(', ')}` : 'fechou limpo', ok: !sobrou.length, errado: sobrou.length ? ['camada ficou montada'] : [] });
      }
    } catch (e) { linhas.push({ peca: nome, fase: modo, fator, visto: '', ok: false, errado: [String(e.message || e).slice(0, 120)] }); }
    await ctx.close();
  }
}

// as peças que deslizam (vitrine): o traço das abas, o fundo do alternador, o interruptor; e a troca de tema sem transição
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1024 } });
  const page = await ctx.newPage();
  await page.goto(`${URL_BASE}/_vitrine?aviso=0&palco=0`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  const toca = async (nome, acao, esperado, prop) => { await acao(); await page.waitForTimeout(30); const a = (await anim(page)).filter((x) => x.p === prop); conferir(nome, 'troca', a.filter((x) => x.d === esperado).slice(0, 1).length ? a.filter((x) => x.d === esperado).slice(0, 1) : a, esperado, [prop], 1); await page.waitForTimeout(300); };
  await toca('Abas · o traço', () => page.click('.tabs .tab:nth-child(2)'), 180, 'transform');
  await toca('Alternador · o fundo da marcada', () => page.click('.sg-desliza button:nth-child(3)'), 180, 'transform');
  await toca('Interruptor · o botão', () => page.click('.sw'), 120, 'transform');
  await page.goto(`${URL_BASE}/_vitrine?aviso=0&palco=0`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  await page.evaluate(() => { window.__temaAnim = 0; const ob = () => { window.__temaAnim = Math.max(window.__temaAnim, document.getAnimations().filter((a) => a.transitionProperty).length); }; document.addEventListener('transitionrun', ob, true); });
  await page.click('.sb-conta-bt'); await page.waitForTimeout(250);
  await page.evaluate(() => { window.__temaAnim = 0; });
  await page.click('[role="radio"]:has-text("Claro")');
  await page.waitForTimeout(200);
  const n = await page.evaluate(() => window.__temaAnim);
  linhas.push({ peca: 'Trocar de tema', fase: 'troca', fator: 1, visto: n ? `${n} transições rodaram` : 'nenhuma transição', ok: n === 0, errado: n ? ['houve transição na troca de tema'] : [] });
  await ctx.close();
}

await browser.close();
writeFileSync(`${RES}movimento.json`, JSON.stringify(linhas, null, 1));
for (const l of linhas) console.log(`${l.ok ? 'ok    ' : 'DIFERE'} ${l.peca} · ${l.fase}${l.fator !== 1 ? ` (×${l.fator})` : ''}: ${l.visto}${l.errado.length ? ` · ${l.errado.join('; ')}` : ''}`);
console.log(`\n${linhas.filter((l) => l.ok).length} de ${linhas.length} linhas conferem`);
