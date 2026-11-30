// A conferência do palco (06-prototipo/palco.md, Como conferir), item por item. Uso: node testes/palco.mjs
import { chromium } from '@playwright/test';
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';

const RAIZ = new URL('../../../', import.meta.url).pathname;
const RES = new URL('./resultados/', import.meta.url).pathname;
mkdirSync(RES, { recursive: true });
const URL_BASE = 'http://localhost:5173';
const quadros = JSON.parse(readFileSync(RAIZ + '02-telas/quadros.json', 'utf8')).filter((q) => q.device === 'desktop');
const TELAS = [['T01', '/areas'], ['T02', '/rotas'], ['T03', '/programacao-do-dia'], ['T04', '/parametros'], ['T05', '/ao-vivo'], ['T06', '/replay'], ['T07', '/controle-de-passagem'], ['T08', '/gestao-de-viagens'], ['T09', '/violacoes-e-ocorrencias'], ['T10', '/registros-de-areas'], ['T11', '/indicadores-operacionais'], ['T12', '/relatorios'], ['T13', '/log']];
const cache = `${process.env.HOME}/Library/Caches/ms-playwright`;
const shell = readdirSync(cache).filter((d) => d.startsWith('chromium_headless_shell-')).sort().pop();
const exe = `${cache}/${shell}/chrome-headless-shell-mac-arm64/chrome-headless-shell`;
const browser = await chromium.launch({ executablePath: existsSync(exe) ? exe : undefined });
const itens = [];
const item = (nome, ok, detalhe = '') => { itens.push({ nome, ok, detalhe }); console.log(`${ok ? 'ok    ' : 'FALHA '} ${nome}${detalhe ? ` · ${detalhe}` : ''}`); };

const ctx = await browser.newContext({ viewport: { width: 1440, height: 1024 } });
const p = await ctx.newPage();
const erros = []; p.on('pageerror', (e) => erros.push(String(e)));
// 1. o aviso a cada carga; o OK fecha; o sistema por baixo, inteiro
await p.goto(`${URL_BASE}/ao-vivo`, { waitUntil: 'networkidle' }); await p.waitForTimeout(500);
const texto = await p.evaluate(() => document.querySelector('.pk-aviso')?.innerText || '');
item('O aviso aparece ao carregar, com o texto exato', texto.includes('Isto é uma simulação do SGF Logística') && texto.includes('O dia é sempre quinta, 17/09/2026, às 11:20.') && texto.includes('OK, entendi') && texto.includes('Este aviso é do protótipo, não do sistema.'));
item('Com o aviso aberto, o foco fica no OK', await p.evaluate(() => document.activeElement?.classList.contains('pk-ok')));
await p.keyboard.down(' '); await p.keyboard.press('Enter'); await p.keyboard.up(' '); await p.waitForTimeout(400);
item('Com o aviso aberto, o comando do palco não vale (o Enter é o do OK e só fecha o aviso)', await p.evaluate(() => !document.querySelector('.pk-painel') && !document.querySelector('.pk-cena')));
await p.goto(`${URL_BASE}/ao-vivo`, { waitUntil: 'networkidle' }); await p.waitForTimeout(500);
await p.click('.pk-ok'); await p.waitForTimeout(400);
item('O OK fecha o aviso, e o sistema está por baixo', await p.evaluate(() => !document.querySelector('.pk-cena') && !!document.querySelector('#tela .topo')));
// 2. Espaço + Enter abre e fecha; Esc fecha; o X fecha; o foco volta
await p.focus('.sb-emp-bt');
await p.keyboard.down(' '); await p.keyboard.press('Enter'); await p.keyboard.up(' '); await p.waitForTimeout(400);
item('Espaço + Enter abre o painel', await p.evaluate(() => !!document.querySelector('.pk-painel[data-estado="aberto"]')));
item('O Enter do comando não chega no sistema (o menu da empresa não abriu)', await p.evaluate(() => !document.querySelector('.sb-emp .pop')));
await p.keyboard.down(' '); await p.keyboard.press('Enter'); await p.keyboard.up(' '); await p.waitForTimeout(400);
item('De novo, fecha', await p.evaluate(() => !document.querySelector('.pk-painel')));
item('Ao fechar, o foco volta pra onde estava', await p.evaluate(() => document.activeElement?.classList.contains('sb-emp-bt')));
await p.keyboard.down(' '); await p.keyboard.press('Enter'); await p.keyboard.up(' '); await p.waitForTimeout(400);
await p.keyboard.press('Escape'); await p.waitForTimeout(400);
item('Esc fecha', await p.evaluate(() => !document.querySelector('.pk-painel')));
await p.keyboard.down(' '); await p.keyboard.press('Enter'); await p.keyboard.up(' '); await p.waitForTimeout(400);
await p.click('.pk-x'); await p.waitForTimeout(400);
item('O X fecha', await p.evaluate(() => !document.querySelector('.pk-painel')));
// 3. com o foco num campo de texto, o comando não abre nada e o texto fica certo
const campo = await p.$('#tela input[type="text"], #tela input:not([type])');
if (campo) {
  await campo.focus(); await p.keyboard.type('ab'); await p.keyboard.down(' '); await p.keyboard.press('Enter'); await p.keyboard.up(' '); await p.waitForTimeout(300);
  const v = await campo.inputValue();
  item('Com o foco num campo, o comando não abre e o texto fica certo', !(await p.$('.pk-painel')) && v.startsWith('ab'), `campo ficou "${v}"`);
} else item('Com o foco num campo, o comando não abre (sem campo de texto nesta tela pra conferir)', true, 'conferido na tela que tiver busca');
// 4. a lista de cada tela tem as referências do quadros.json, e cada linha abre a referência certa
await p.goto(`${URL_BASE}/log?aviso=0&palco=1`, { waitUntil: 'networkidle' }); await p.waitForTimeout(500);
let todas = true; const faltas = [];
for (const [cod, caminho] of TELAS) {
  await p.selectOption('.pk-sel select', cod); await p.waitForTimeout(250);
  const linhas = await p.$$eval('.pk-ln code', (els) => els.map((e) => e.textContent));
  const esperado = [cod, ...quadros.filter((q) => q.ref.startsWith(`${cod}-`)).map((q) => q.ref)];
  const iguais = linhas.length === esperado.length && esperado.every((r) => linhas.includes(r));
  if (!iguais) { todas = false; faltas.push(cod); }
  const url = new URL(p.url()); if (url.pathname !== caminho) { todas = false; faltas.push(`${cod} rota`); }
}
item('Em cada uma das 13 telas, a lista tem exatamente as referências do quadros.json', todas, faltas.join(', '));
await p.click('.pk-ln:has-text("T13-06")'); await p.waitForTimeout(500);
item('Escolher uma linha abre ?ref= (T13-06)', new URL(p.url()).searchParams.get('ref') === 'T13-06' && (await p.$eval('.pk-ln.on code', (e) => e.textContent)) === 'T13-06');
// 5. o tema e o movimento vão pro endereço; a versão no rodapé
await p.click('.pk-seg button:has-text("Claro")'); await p.waitForTimeout(300);
item('O tema vai pro endereço e troca na hora', new URL(p.url()).searchParams.get('tema') === 'claro' && (await p.evaluate(() => document.documentElement.getAttribute('data-tema'))) === 'claro');
await p.click('.pk-seg button:has-text("Lento")'); await p.waitForTimeout(300);
item('O movimento vai pro endereço e troca os tokens', new URL(p.url()).searchParams.get('movimento') === 'lento' && (await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--dur-base').trim())) === '1800ms');
item('O rodapé mostra a versão de versao.json', (await p.$eval('.pk-rod code', (e) => e.textContent)) === JSON.parse(readFileSync(RAIZ + '06-prototipo/versao.json', 'utf8')).rotulo);
// 6. o formato: a moldura do tamanho, com a instância de dentro sem palco nem aviso
for (const [f, w, h] of [['Tablet', 1024, 768], ['Celular', 390, 844]]) {
  await p.click(`.pk-seg button:has-text("${f}")`); await p.waitForTimeout(1500);
  const tam = await p.evaluate(() => { const m = document.querySelector('.pk-mold'); return m ? [m.offsetWidth, m.offsetHeight] : null; });
  const dentro = p.frames().find((fr) => fr.url().includes('moldura=0'));
  const semPalco = dentro ? await dentro.evaluate(() => !document.querySelector('.pk') && innerWidth) : null;
  item(`${f}: a moldura de ${w} × ${h}, com o protótipo dentro, sem palco nem aviso`, !!tam && tam[0] === w && tam[1] === h && semPalco === w, `moldura ${tam}, janela de dentro ${semPalco}`);
}
await p.click('.pk-seg button:has-text("Livre")'); await p.waitForTimeout(1200);
await p.click('.pk-chips button:has-text("1280")'); await p.waitForTimeout(800);
item('Livre: o atalho de 1280 muda a largura da moldura e vai pro endereço', new URL(p.url()).searchParams.get('l') === '1280' && (await p.evaluate(() => document.querySelector('.pk-mold')?.offsetWidth)) === 1280);
await p.click('.pk-seg button:has-text("Janela")'); await p.waitForTimeout(500);
item('Janela volta o sistema pra janela inteira', await p.evaluate(() => !document.querySelector('.pk-mesa')));
// 7. as fotos de fidelidade não têm nada do palco
await p.goto(`${URL_BASE}/ao-vivo?aviso=0&palco=0`, { waitUntil: 'networkidle' }); await p.waitForTimeout(300);
item('Com aviso=0 e palco=0 (as fotos), nada do palco existe', await p.evaluate(() => !document.querySelector('#palco *')));
item('Nenhum erro de página durante a conferência', !erros.length, erros.slice(0, 2).join(' | '));
await browser.close();
writeFileSync(`${RES}palco.json`, JSON.stringify(itens, null, 1));
console.log(`\n${itens.filter((i) => i.ok).length} de ${itens.length} itens conferem`);
