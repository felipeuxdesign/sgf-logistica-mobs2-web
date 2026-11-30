// O M2 Design System sai do código (direção do Felipe, 02/12/2026: "tudo tirado do código, nada do canvas").
// Este script monta os arquivos do artefato (o tipo Design System do claude.ai) a partir do protótipo:
//   - os tokens: 03-design-system/tokens.css, os dois temas, com a nota de cada linha;
//   - as peças: 06-prototipo/app/src empacotado como está (pacote/entrada.jsx), num script só, window.M2;
//   - o CSS das peças: src/ds/pecas.css, app.css, extras.css e src/casca/casca.css, com os valores nos tokens;
//   - a fonte: a Inter dos arquivos de 05-recursos/fontes; a marca: 05-recursos/marca; os ícones: os Lucide que o código usa;
//   - os textos (o README, as seções, o guia e a prévia de cada peça, a capa): 03-design-system/m2/textos, como estão.
// Uso (da raiz do repositório): node 03-design-system/m2/gerar.mjs <pasta-de-saída> [--em 2026-12-02T09:00:00Z]
// A saída é <pasta>/project/..., pronta pra publicar no artefato; os ícones e a marca vão como upload (ativos.json guarda
// o id de cada um, pro índice). Nada aqui inventa valor: o que não tem lugar no tokens.json fica no bundle.css, dito.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync, existsSync, statSync, rmSync } from 'node:fs';
import { dirname, join, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = dirname(fileURLToPath(import.meta.url));
const RAIZ = resolve(AQUI, '..', '..');
const APP = join(RAIZ, '06-prototipo', 'app');
const SRC = join(APP, 'src');
const requireApp = createRequire(join(APP, 'package.json'));
const esbuild = requireApp('esbuild');

const args = process.argv.slice(2);
if (!args[0]) { console.error('uso: node 03-design-system/m2/gerar.mjs <pasta-de-saída> [--em <ISO>]'); process.exit(1); }
const SAIDA = resolve(args[0]);
const EM = args.includes('--em') ? args[args.indexOf('--em') + 1] : new Date().toISOString();
const P = join(SAIDA, 'project');
rmSync(P, { recursive: true, force: true });
const escreve = (rel, conteudo) => { const f = join(P, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, conteudo); return f; };
const avisos = [];

// ---------------------------------------------------------------- os tokens
const css = readFileSync(join(RAIZ, '03-design-system/tokens.css'), 'utf8');
function bloco(abre) {
  const i = css.indexOf(abre);
  if (i < 0) throw new Error(`sem o bloco ${abre}`);
  let n = 0; let j = css.indexOf('{', i);
  for (let k = j; k < css.length; k += 1) { if (css[k] === '{') n += 1; else if (css[k] === '}') { n -= 1; if (!n) return css.slice(j + 1, k); } }
  throw new Error('bloco sem fim');
}
function declaracoes(texto) {
  const out = []; let secao = '';
  for (const linha of texto.split('\n')) {
    const s = linha.trim();
    const sec = /^\/\*\s*(.*?)\s*(\*\/)?$/.exec(s);
    if (sec && !s.startsWith('--')) { secao = sec[1].replace(/\*\/$/, '').trim(); continue; }
    const m = /^--([a-z0-9-]+):\s*([^;]+);\s*(?:\/\*\s*(.*?)\s*\*\/)?\s*$/.exec(s);
    if (m) out.push({ nome: m[1], valor: m[2].trim(), nota: (m[3] || '').trim(), secao });
  }
  return out;
}
const ESCURO = declaracoes(bloco(':root {'));
const CLARO = declaracoes(bloco('[data-tema="claro"] {'));
const claroDe = Object.fromEntries(CLARO.map((d) => [d.nome, d]));
const eCor = (v) => /^#[0-9a-f]{3,8}$/i.test(v) || /^(rgba?|hsla?)\(\s*[0-9.,%\s]+\)$/i.test(v);
const varDe = (v) => /^var\(--([a-z0-9-]+)\)$/.exec(v)?.[1];
const FONTE = 'Inter, system-ui, sans-serif';
const semVar = (v) => v.replace(/var\(--font\)/g, FONTE);

const MEDIDAS = new Set(['sidebar-w', 'bar-h', 'row-h', 'nav-item-h', 'control-h', 'popover-filter-w', 'popover-list-min-w', 'popover-list-search-min-w', 'icon', 'touch', 'glass-blur', 'focus-offset']);
const MOVIMENTO = (n) => n === 'ease' || n.startsWith('dur-') || n === 'delay-tip' || n === 'press-scale';
const TEXTO = (n) => n === 'font' || n.startsWith('text-') || n === 'eyebrow-tracking';
const FORA = new Set(['focus-ring']); // composto com var(): mora no bundle.css

// a nota que falta (o tokens.css comenta a maioria; estas são as linhas sem comentário próprio)
const NOTA = {
  'primary-hover': 'O primary com o mouse em cima (botão principal, link, chip ligado).',
  'primary-active': 'O primary pressionado.',
  'primary-foreground': 'Texto e ícone em cima do primary (o rótulo do botão principal).',
  'primary-soft': 'Fundo da seleção: o item escolhido da lista, o chip ligado, a linha marcada.',
  'primary-soft-fg': 'Texto em cima do primary-soft.',
  'secondary': 'Fundo do botão secundário.',
  'secondary-foreground': 'Texto do botão secundário.',
  'accent-foreground': 'Texto em cima do accent.',
  'destructive-hover': 'O destrutivo com o mouse em cima.',
  'destructive-foreground': 'Texto em cima do destrutivo (o botão de excluir).',
  'glass-brd': 'Contorno do vidro (o painel que flutua sobre o mapa).',
  'glass-divider': 'Divisória dentro do vidro.',
  'glass-blur': 'O desfoque atrás do vidro.',
  'eyebrow-tracking': 'O espaço entre letras do sobretítulo em caixa alta.',
  // o tokens.css não comenta a fonte nem os degraus de espaço: a nota vem do uso medido no CSS das peças (seção 04)
  font: 'A família de todo texto: a Inter 4.0, com a do sistema de reserva. Número sempre tabular (V6).',
  'space-1': '4: o vão entre os botões do rodapé da lista, entre o gatilho e o popover, o vão das abas.',
  'space-2': '8: o vão da barra de filtros, o respiro da célula abaixo de 1440, o vão entre os botões do rodapé do modal.',
  'space-3': '12: o respiro da célula de tabela, o padding do botão, o vão da topbar, o respiro da sidebar.',
  'space-4': '16: o vão entre os blocos da página, o rodapé da lista a 16 do cartão, o padding no celular.',
  'space-5': '20: o respiro da página, da topbar e da barra de filtros; o padding do cartão de indicador.',
  'space-6': '24: o respiro lateral do modal; o toast a 24 do canto.',
  'space-8': '32: o polegar mínimo da barra de rolagem.',
  'space-10': '40: o cartão do Ao vivo a 40 do fundo do mapa.',
  'space-14': '56: o degrau mais alto da escala (a mesma altura da barra, --bar-h).',
  'focus-offset': 'A folga entre o controle e o anel de foco.',
  // as cores da base do mapa: cada cor do arquivo da base de BH vira o token do papel dela (src/mapa/BaseDoMapa.jsx:9-14),
  // e os nomes pegam a cor pelo papel (src/mapa/rotulos.js:8-9); o mapa é claro nos dois temas, nas cores do Google Maps
  'map-land': 'A terra: o fundo da base do mapa, por baixo de tudo.',
  'map-water': 'A água: a lagoa e os rios; também o halo da atribuição do mapa.',
  'map-road': 'O miolo das vias da malha principal.',
  'map-park': 'Os parques e as áreas verdes.',
  'map-airport': 'A área do aeroporto.',
  'map-road-local': 'As ruas do bairro.',
  'map-road-arterial': 'As avenidas, mais fortes que as ruas.',
  'map-road-highway': 'As vias expressas e o Anel, as mais fortes da malha.',
  'map-road-casing': 'O contorno das vias, que separa a via da terra.',
  'map-label': 'O nome de via e de bairro sobre a terra, e a atribuição do mapa (Dados do mapa).',
  'map-label-city': 'O nome da cidade.',
  'map-label-water': 'O nome da lagoa, sobre a água.',
  'map-label-park': 'O nome da serra e do parque, sobre o verde.',
  'map-runway': 'A pista do aeroporto.',
  'map-runway-line': 'A faixa no meio da pista.',
  'map-landmark': 'Os prédios e os lugares de referência.',
};

const cores = []; const sombras = []; const espacos = []; const raios = []; const medidas = []; const movimento = []; const texto = [];
const nomesDeCor = new Set(ESCURO.filter((d) => eCor(d.valor) || (varDe(d.valor) && !FORA.has(d.nome))).map((d) => d.nome));
for (const d of ESCURO) {
  if (FORA.has(d.nome)) continue;
  const c = claroDe[d.nome];
  const nota = d.nota || c?.nota || NOTA[d.nome] || '';
  if (!nota) avisos.push(`token sem nota: --${d.nome}`);
  const usage = nota ? nota.charAt(0).toUpperCase() + nota.slice(1) : '';
  if (d.nome.startsWith('shadow-')) { sombras.push({ name: d.nome, value: c ? { escuro: d.valor, claro: c.valor } : d.valor, usage }); continue; }
  if (d.nome.startsWith('space-')) { espacos.push({ name: d.nome, value: d.valor, usage: usage || `Espaço da escala de 4 (${d.valor}).` }); continue; }
  if (d.nome.startsWith('radius-')) { raios.push({ name: d.nome, value: d.valor, usage }); continue; }
  if (MEDIDAS.has(d.nome)) { medidas.push({ name: d.nome, value: d.valor, usage }); continue; }
  if (MOVIMENTO(d.nome)) { movimento.push({ name: d.nome, value: d.valor, usage }); continue; }
  if (TEXTO(d.nome)) { texto.push({ name: d.nome, value: d.nome === 'font' ? FONTE : semVar(d.valor), usage: usage || 'A família da interface.' }); continue; }
  if (nomesDeCor.has(d.nome)) {
    const val = (v) => (varDe(v) ? `{${varDe(v)}}` : v.toLowerCase().replace(/\s+/g, ' '));
    const value = c && c.valor !== d.valor ? { escuro: val(d.valor), claro: val(c.valor) } : val(d.valor);
    cores.push({ name: d.nome, value, usage });
    continue;
  }
  avisos.push(`token sem família: --${d.nome}: ${d.valor}`);
}
for (const c of CLARO) if (!ESCURO.find((d) => d.nome === c.nome)) avisos.push(`token só no claro: --${c.nome}`);

// os estilos de texto (a vista de Tipografia): o font de cada --text-*
const ESTILO = {
  'text-numero-destaque': { nome: 'numero-destaque', amostra: '1.284,6 km · 94,2%' },
  'text-titulo-pagina': { nome: 'titulo-pagina', amostra: 'Gestão de viagens' },
  'text-titulo-secao': { nome: 'titulo-secao', amostra: 'Adicionar rota' },
  'text-corpo-lg': { nome: 'corpo-lg', amostra: 'O que você mudou ainda não foi salvo.' },
  'text-corpo': { nome: 'corpo', amostra: 'V-014 | MOB-4C21 | VUC 3/4 - 2022' },
  'text-meta': { nome: 'meta', amostra: '16/09 · 08:00 a 11:00' },
  'text-eyebrow': { nome: 'eyebrow', amostra: 'CAMADAS' },
};
const estilos = ESCURO.filter((d) => ESTILO[d.nome]).map((d) => {
  const m = /^(\d+)\s+(\d+px)\/(\d+px)/.exec(d.valor);
  const e = { name: ESTILO[d.nome].nome, fontSize: m[2], lineHeight: m[3], fontWeight: Number(m[1]), sample: ESTILO[d.nome].amostra, usage: d.nota.charAt(0).toUpperCase() + d.nota.slice(1) };
  if (d.nome === 'text-eyebrow') e.letterSpacing = '0.08em';
  return e;
});
const PESOS = ['400', '500', '600', '700'];
const tokens = {
  name: 'M2 Design System',
  version: 1,
  meta: { source: 'code', paths: { tokens: ['03-design-system/tokens.css'], css: ['06-prototipo/app/src/ds/pecas.css', '06-prototipo/app/src/ds/app.css', '06-prototipo/app/src/ds/extras.css', '06-prototipo/app/src/casca/casca.css'], components: ['06-prototipo/app/src'], fonts: ['05-recursos/fontes'], assets: ['05-recursos/marca'] }, synced: EM },
  color: { themes: [{ id: 'escuro', name: 'Escuro' }, { id: 'claro', name: 'Claro' }], tokens: cores },
  type: {
    fonts: PESOS.map((w) => ({ family: 'Inter', file: `fonts/inter-${w}.woff2`, weight: w, style: 'normal' })),
    families: { sans: FONTE },
    groups: [{ name: 'Interface', family: 'sans', styles: estilos }],
  },
  spacing: { tokens: espacos },
  radius: { tokens: raios },
  shadow: { note: 'Só no que flutua (lei V7): o controle no mapa, o popover, o modal, a gaveta.', tokens: sombras },
  medidas: { note: 'A caixa inteira, com a borda dentro (lei V10).', tokens: medidas },
  movimento: { note: 'Uma curva, sem mola, teto de 220 ms; a saída usa a duração de baixo (seção Movimento).', tokens: movimento },
  texto: { note: 'A fonte e os sete degraus como o código os usa (o atalho font de cada um); a vista de Tipografia mostra os mesmos.', tokens: texto },
};
escreve('tokens.json', `${JSON.stringify(tokens, null, 2)}\n`);

// o tokens.css como o artefato compila (format.md: tokens.css as compiled); o primeiro é nosso, depois a página refaz.
// A linha 1 é a marca que o formato do artefato exige, com o sinal dele; é marca de máquina, não texto (a regra sem
// travessão vale pro texto de tela e de documento)
const cssVal = (v) => (/^\{(.+)\}$/.test(v) ? `var(--${v.slice(1, -1)})` : v);
const lin = (n, v) => `  --${n}: ${cssVal(v)};`;
const deTema = (t, tema) => (typeof t.value === 'string' ? t.value : t.value[tema] ?? t.value.escuro);
let tcss = '/* M2 Design System: generated from tokens.json */\n';
tcss += `:root, [data-theme="escuro"] {\n${[...cores, ...sombras].map((t) => lin(t.name, deTema(t, 'escuro'))).join('\n')}\n}\n`;
tcss += `[data-theme="claro"] {\n${[...cores, ...sombras].filter((t) => typeof t.value !== 'string' || /^\{/.test(t.value)).map((t) => lin(t.name, deTema(t, 'claro'))).join('\n')}\n}\n`;
tcss += `:root {\n${[...espacos, ...raios, ...medidas, ...movimento, ...texto].map((t) => lin(t.name, t.value)).join('\n')}\n  --font-sans: ${FONTE};\n}\n`;
for (const e of estilos) tcss += `.${e.name} { font-family: var(--font-sans); font-size: ${e.fontSize}; line-height: ${e.lineHeight}; font-weight: ${e.fontWeight};${e.letterSpacing ? ` letter-spacing: ${e.letterSpacing};` : ''} }\n`;
for (const w of PESOS) tcss += `@font-face { font-family: "Inter"; src: url("fonts/inter-${w}.woff2") format("woff2"); font-weight: ${w}; font-style: normal; font-display: swap; }\n`;
escreve('tokens.css', tcss);

// ---------------------------------------------------------------- a fonte
for (const w of PESOS) copyFileSync(join(RAIZ, `05-recursos/fontes/inter-${w}.woff2`), escreve(`fonts/inter-${w}.woff2`, ''));
copyFileSync(join(RAIZ, '05-recursos/fontes/LICENSE-OFL.txt'), escreve('fonts/LICENSE-OFL.txt', ''));

// ---------------------------------------------------------------- os ícones que o código usa
function arquivos(dir, ext) {
  const out = [];
  for (const n of readdirSync(dir)) { const f = join(dir, n); if (statSync(f).isDirectory()) out.push(...arquivos(f, ext)); else if (ext.test(n)) out.push(f); }
  return out;
}
const usados = new Map(); // ícone -> arquivos que usam
for (const f of arquivos(SRC, /\.(jsx?|mjs)$/)) {
  for (const m of readFileSync(f, 'utf8').matchAll(/import\s*\{([^}]*)\}\s*from\s*'lucide-react'/g)) {
    for (const parte of m[1].split(',')) {
      const nome = parte.trim().split(/\s+as\s+/)[0].trim();
      if (!nome) continue;
      if (!usados.has(nome)) usados.set(nome, new Set());
      usados.get(nome).add(relative(SRC, f));
    }
  }
}
const ICONES = [...usados.keys()].sort();
{
  const React = requireApp('react'); const { renderToStaticMarkup } = requireApp('react-dom/server'); const L = requireApp('lucide-react');
  const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z])([A-Z][a-z])/g, '$1-$2').replace(/([a-z])(\d)/g, '$1-$2').toLowerCase();
  const lista = [];
  for (const nome of ICONES) {
    if (!L[nome]) { avisos.push(`ícone que não existe no lucide-react: ${nome}`); continue; }
    const svg = renderToStaticMarkup(React.createElement(L[nome], { size: 24, strokeWidth: 1.75 }));
    const arq = `${kebab(nome)}.svg`;
    escreve(`assets/Icones/${arq}`, `${svg}\n`);
    lista.push({ nome, arq, onde: [...usados.get(nome)].sort() });
  }
  writeFileSync(join(SAIDA, 'icones.json'), JSON.stringify(lista, null, 2));
}

// ---------------------------------------------------------------- a marca
// a marca da Mobs2, nos dois temas: o M2 é o design system de todos os sistemas da Mobs2, e a logo de cada produto (a marca
// com o nome do produto embaixo) é do produto (direção do Felipe, 02/12: nada de citar o produto no design system)
const MARCA = ['mobs2-marca-escuro.svg', 'mobs2-marca-claro.svg'];
for (const m of MARCA) copyFileSync(join(RAIZ, '05-recursos/marca', m), escreve(`assets/Marca/${m}`, ''));

// ---------------------------------------------------------------- o pacote (bundle.js)
const ALIAS = {
  '@mock': join(RAIZ, '04-dados/mock'), '@recursos': join(RAIZ, '05-recursos'), '@ds-tokens': join(RAIZ, '03-design-system'),
  '@telas': join(RAIZ, '02-telas'), '@prototipo': join(RAIZ, '06-prototipo'),
};
const globais = {
  name: 'globais-e-cru',
  setup(b) {
    const GLOBAL = { react: 'window.React', 'react-dom': 'window.ReactDOM', 'react-dom/client': 'window.ReactDOM' };
    b.onResolve({ filter: /^(react|react-dom|react-dom\/client)$/ }, (a) => ({ path: a.path, namespace: 'global' }));
    b.onLoad({ filter: /.*/, namespace: 'global' }, (a) => ({ contents: `module.exports = ${GLOBAL[a.path]};`, loader: 'js' }));
    b.onResolve({ filter: /^react\/jsx(-dev)?-runtime$/ }, () => ({ path: 'jsx', namespace: 'jsx' }));
    b.onLoad({ filter: /.*/, namespace: 'jsx' }, () => ({
      contents: 'const R = window.React; export const Fragment = R.Fragment; export function jsx(t, p, k) { return R.createElement(t, k === undefined ? p : Object.assign({}, p, { key: k })); } export const jsxs = jsx; export const jsxDEV = jsx;',
      loader: 'js',
    }));
    b.onResolve({ filter: /^m2:icones$/ }, () => ({ path: 'icones', namespace: 'm2' }));
    b.onLoad({ filter: /.*/, namespace: 'm2' }, () => ({ contents: `export { ${ICONES.join(', ')} } from 'lucide-react';`, loader: 'js', resolveDir: APP }));
    // no pacote, a Logo desenha a marca da Mobs2 e não a logo do produto: o arquivo da marca tem uma cor só, a que a Logo
    // pinta com o --logo-mark, e o nome acessível é o da marca
    b.onResolve({ filter: /\?raw$/ }, (a) => {
      let p = a.path.replace(/\?raw$/, '');
      for (const [k, v] of Object.entries(ALIAS)) if (p.startsWith(`${k}/`)) p = join(v, p.slice(k.length + 1));
      p = p.replace(/logo-logistica-escuro\.svg$/, 'mobs2-marca-escuro.svg');
      return { path: resolve(a.resolveDir, p), namespace: 'cru' };
    });
    b.onLoad({ filter: /[\\/]casca[\\/]Logo\.jsx$/ }, (a) => {
      const t = readFileSync(a.path, 'utf8');
      if (!t.includes('alt="mobs2 Logistics"')) avisos.push('Logo.jsx: o alt mudou; confira o nome da marca no pacote');
      return { contents: t.replace('alt="mobs2 Logistics"', 'alt="mobs2"'), loader: 'jsx', resolveDir: dirname(a.path) };
    });
    b.onLoad({ filter: /.*/, namespace: 'cru' }, (a) => ({ contents: readFileSync(a.path, 'utf8'), loader: 'text' }));
    // no M2 o mock é só exemplo: as notas dele (as chaves de texto com _, como _sobre, _nota e _notas) contam a história
    // do dado e ficam fora do pacote; as chaves com _ que são dado (_fora_da_base, _grupo) ficam
    const FICA = new Set(['_fora_da_base', '_grupo']);
    const soTexto = (v) => typeof v === 'string' || (Array.isArray(v) && v.every(soTexto)) || (!!v && typeof v === 'object' && Object.values(v).every(soTexto));
    const semNotas = (x) => (Array.isArray(x) ? x.map(semNotas) : x && typeof x === 'object'
      ? Object.fromEntries(Object.entries(x).filter(([k, v]) => !(k.startsWith('_') && !FICA.has(k) && soTexto(v))).map(([k, v]) => [k, semNotas(v)]))
      : x);
    b.onLoad({ filter: /[\\/]04-dados[\\/]mock[\\/][^\\/]+\.json$/ }, (a) => ({ contents: JSON.stringify(semNotas(JSON.parse(readFileSync(a.path, 'utf8')))), loader: 'json' }));
    // o CSS que uma peça importa (a casca.css) vai inteiro no bundle.css: no script ele não entra
    b.onResolve({ filter: /\.css$/ }, (a) => ({ path: a.path, namespace: 'css-fora' }));
    b.onLoad({ filter: /.*/, namespace: 'css-fora' }, () => ({ contents: '', loader: 'js' }));
  },
};
const r = await esbuild.build({
  entryPoints: [join(AQUI, 'pacote/entrada.jsx')], bundle: true, write: false, format: 'iife', minify: true, target: 'es2019',
  jsx: 'automatic', charset: 'utf8', legalComments: 'none', alias: ALIAS, plugins: [globais], nodePaths: [join(APP, 'node_modules')],
  define: { 'process.env.NODE_ENV': '"production"', 'import.meta.env.DEV': 'false', 'import.meta.env.PROD': 'true' },
  loader: { '.json': 'json' }, logLevel: 'silent', metafile: true,
});
for (const w of r.warnings) avisos.push(`esbuild: ${w.text}`);
let js = r.outputFiles[0].text;
js = js.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '\\x3C!--');
const CARTOES = JSON.parse(readFileSync(join(AQUI, 'textos/cartoes.json'), 'utf8')); // a ordem das peças no artefato
const cabeca = { format: 4, namespace: 'M2', components: CARTOES.filter((c) => c.noPacote).map((c) => ({ name: c.nome })) };
escreve('components/bundle.js', `/* @ds-bundle: ${JSON.stringify(cabeca)} */\n${js}`);

// ---------------------------------------------------------------- o CSS das peças (bundle.css)
const CSS_DAS_PECAS = ['ds/pecas.css', 'ds/app.css', 'ds/extras.css', 'casca/casca.css'];
let bcss = `/* M2 Design System: o CSS das peças, tirado do código (06-prototipo/app/src: ${CSS_DAS_PECAS.join(', ')}).
   Os valores vêm do tokens.css (o tokens.json); aqui fica só o que o tokens.json não guarda: o anel de foco, que é
   composto com o primary; o color-scheme de cada tema; o que muda com reduzir movimento; e a ilha clara do mapa, o
   .map com data-tema="claro", que tem os tokens do claro nos dois temas, como no app. */
:root { color-scheme: dark; --focus-ring: 2px solid var(--primary); }
:is([data-tema="claro"], [data-theme="claro"]) { color-scheme: light; }
@media (prefers-reduced-motion: reduce) { :root { --dur-fast: 0ms; --dur-base: 0ms; --dur-slow: 0ms; --dur-marker: 0ms; } }
[data-tema="claro"] {
${CLARO.map((d) => `  --${d.nome}: ${d.valor};`).join('\n')}
}
`;
for (const f of CSS_DAS_PECAS) {
  let t = readFileSync(join(SRC, f), 'utf8');
  // o que é da página do app e não da peça: a altura da raiz e a rolagem do body (a prévia rola)
  t = t.replace(/^html, body, #app \{ height: 100%; \}\n/m, '').replace(/^body \{ overflow: hidden; \}\n/m, '').replace(/^#app \{ position: relative; \}\n/m, '');
  t = t.replace(/\[data-tema="claro"\]/g, ':is([data-tema="claro"], [data-theme="claro"])');
  // o M2 é da Mobs2 inteira: o cabeçalho do pecas.css (escrito pelo portar-css.py do app) não leva o nome do produto
  t = t.replace('/* As peças do SGF Logística web:', '/* As peças do M2:');
  bcss += `\n/* ===== ${f} ===== */\n${t}`;
}
if (/<\/style/i.test(bcss)) throw new Error('bundle.css com </style');
if (/SGF/.test(bcss)) throw new Error('bundle.css cita o SGF: o M2 é o design system da Mobs2 inteira');
escreve('components/bundle.css', bcss);

// ---------------------------------------------------------------- as bibliotecas (o React 18.3.1 do próprio app, em UMD)
copyFileSync(join(APP, 'node_modules/react/umd/react.production.min.js'), escreve('components/lib/react.production.min.js', ''));
copyFileSync(join(APP, 'node_modules/react-dom/umd/react-dom.production.min.js'), escreve('components/lib/react-dom.production.min.js', ''));

// ---------------------------------------------------------------- os tipos (index.d.ts), lidos das assinaturas
// Uma declaração pra cada chave do window.M2, na ordem do objeto M2 da entrada, e nada além dele. Cada nome é procurado no
// arquivo de onde a entrada o importa (o Provedor, na própria entrada): a função dá as props ou os parâmetros, com o padrão;
// o módulo inteiro (formatos, relogio, geometria) dá os nomes que exporta; o comentário de cima vira a documentação.
{
  const ENTRADA = readFileSync(join(AQUI, 'pacote/entrada.jsx'), 'utf8');
  const linhaDe = (t, i) => t.slice(0, i).split('\n').length;
  // o que está entre o ( e o ) que fecha, pulando o que está entre aspas
  const dentro = (t, i) => {
    let prof = 0; let q = null;
    for (let j = i; j < t.length; j += 1) {
      const c = t[j];
      if (q) { if (c === '\\') j += 1; else if (c === q) q = null; continue; }
      if (c === "'" || c === '"' || c === '`') { q = c; continue; }
      if ('([{'.includes(c)) prof += 1;
      else if (')]}'.includes(c)) { prof -= 1; if (!prof) return t.slice(i + 1, j); }
    }
    return '';
  };
  // as partes separadas pela vírgula de fora (nem entre aspas, nem dentro de () [] {})
  const partes = (s) => {
    const r = []; let prof = 0; let q = null; let atual = '';
    for (let j = 0; j < s.length; j += 1) {
      const c = s[j];
      if (q) { atual += c; if (c === '\\') { atual += s[j + 1] ?? ''; j += 1; } else if (c === q) q = null; continue; }
      if (c === "'" || c === '"' || c === '`') { q = c; atual += c; continue; }
      if ('([{'.includes(c)) prof += 1;
      if (')]}'.includes(c)) prof -= 1;
      if (c === ',' && !prof) { r.push(atual); atual = ''; } else atual += c;
    }
    if (atual.trim()) r.push(atual);
    return r.map((p) => p.trim()).filter(Boolean);
  };
  const semComentario = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
  const tipoDo = (padrao) => (!padrao ? 'any' : /^['"`]/.test(padrao) ? 'string' : /^-?[\d.]+$/.test(padrao) ? 'number'
    : /^(true|false)$/.test(padrao) ? 'boolean' : /^\[/.test(padrao) ? 'any[]' : 'any');
  const campo = (p) => {
    const [k, ...resto] = p.split('=');
    const padrao = resto.join('=').trim().replace(/\s+/g, ' ');
    return { nome: k.split(':')[0].trim(), padrao, tipo: tipoDo(padrao) };
  };
  // a declaração de um nome num arquivo: function ou const, com o comentário de cima e o do fim da linha
  const acha = (t, nome) => {
    const re = new RegExp(`((?:^[ \\t]*//.*\\n)*)^(?:export (?:default )?)?(?:function ${nome}\\(|const ${nome} = )`, 'm');
    const m = re.exec(t);
    if (!m) return null;
    const ini = m.index + m[1].length;
    const fimDaLinha = t.indexOf('\n', ini);
    const doFim = (t.slice(ini, fimDaLinha === -1 ? undefined : fimDaLinha).match(/;\s*\/\/\s?(.*)$/) || [])[1];
    const doc = [m[1].trim().split('\n').map((l) => l.trim().replace(/^\/\/\s?/, '')).filter(Boolean).join(' '), doFim].filter(Boolean).join(' ');
    const linha = linhaDe(t, ini);
    const depois = m.index + m[0].length;
    if (m[0].endsWith('(')) return { fn: true, args: dentro(t, depois - 1), doc, linha };
    const resto = t.slice(depois);
    const seta = resto.match(/^(?:async )?\(/);
    if (seta) {
      const abre = depois + seta[0].length - 1;
      const args = dentro(t, abre);
      if (/^\s*=>/.test(t.slice(abre + args.length + 2))) return { fn: true, args, doc, linha };
    }
    const um = resto.match(/^(\w+) =>/);
    if (um) return { fn: true, args: um[1], doc, linha };
    const valor = resto.split(/;|\n/)[0].trim();
    return { fn: false, valor, doc, linha };
  };
  const comentario = (doc, onde, recuo = '') => `${recuo}/** ${doc ? `${doc} ` : ''}(${onde}) */\n`;
  // os parâmetros de uma função que não é peça: nome?: tipo, na ordem
  const parametros = (args) => partes(semComentario(args)).filter((p) => !p.startsWith('...')).map((p, i) => {
    if (/^[[{]/.test(p)) return `arg${i + 1}?: any`;
    const c = campo(p);
    return `${c.nome}?: ${c.tipo}`;
  }).join(', ');

  // as chaves do objeto M2, com o grupo de cada uma (o comentário que vem antes no objeto)
  const ini = ENTRADA.indexOf('const M2 = {');
  const corpo = ENTRADA.slice(ini + 'const M2 = {'.length, ENTRADA.indexOf('\n};', ini));
  const chaves = []; let grupo = 'a raiz: tudo vai dentro dela';
  for (const l of corpo.split('\n')) {
    const g = l.trim().match(/^\/\/\s?(.*)$/);
    if (g) { grupo = g[1]; continue; }
    for (const p of l.split(',').map((s) => s.trim()).filter(Boolean)) {
      const [chave, local] = p.split(':').map((s) => s.trim());
      chaves.push({ chave, local: local || chave, grupo });
    }
  }
  // de onde a entrada importa cada nome: o padrão, os nomeados ou o módulo inteiro
  const origem = {};
  for (const m of ENTRADA.matchAll(/^import ([^;']+?) from '\.\.\/\.\.\/\.\.\/06-prototipo\/app\/src\/([^']+)';/gm)) {
    const cl = m[1].replace(/\s+/g, ' ').trim(); const rel = m[2];
    const ns = cl.match(/^\* as (\w+)$/);
    if (ns) { origem[ns[1]] = { rel, modulo: true }; continue; }
    const nomeados = cl.match(/\{([^}]*)\}/);
    const padrao = cl.replace(/\{[^}]*\}/, '').replace(/,/g, ' ').trim();
    if (padrao) origem[padrao] = { rel };
    if (nomeados) for (const n of nomeados[1].split(',').map((s) => s.trim()).filter(Boolean)) {
      const [nome, como] = n.split(/\s+as\s+/);
      origem[como || nome] = { rel, nome };
    }
  }

  let dts = `// M2 Design System: os tipos de tudo o que o window.M2 tem, lidos das assinaturas no código (src é o 06-prototipo/app/src).\n// Documentação, não checagem: toda prop e todo parâmetro são opcionais aqui; o guia de cada peça diz qual é obrigatório\n// e o que ele espera.\nimport type * as React from 'react';\n\n`;
  let grupoAtual = null;
  const faltou = [];
  for (const { chave, local, grupo: g } of chaves) {
    if (g !== grupoAtual) { dts += `// ---- ${g}\n\n`; grupoAtual = g; }
    if (chave === 'Icones') {
      dts += `/** Os ${ICONES.length} ícones Lucide que o código usa (lucide-react 0.460.0), pelo nome: vão pro Icone em \`de\` (\`Icone({ de: Icones.Plus })\`). */\n`;
      dts += `export type NomeDoIcone =\n${ICONES.map((n) => `  | '${n}'`).join('\n')};\nexport declare const Icones: Record<NomeDoIcone, React.ComponentType<any>>;\n\n`;
      continue;
    }
    const o = chave === 'Provedor' ? { rel: null, nome: 'Provedor' } : origem[local];
    if (!o) { faltou.push(chave); continue; }
    const arq = o.rel ? join(SRC, o.rel) : join(AQUI, 'pacote/entrada.jsx');
    const onde = o.rel ? `src/${o.rel}` : '03-design-system/m2/pacote/entrada.jsx';
    const t = readFileSync(arq, 'utf8');
    if (o.modulo) {
      const nomes = [...t.matchAll(/^export (?:const|function|let) (\w+)/gm)].map((m) => m[1]);
      const membros = nomes.map((n) => {
        const d = acha(t, n);
        const doc = d.doc ? `  /** ${d.doc} */\n` : '';
        return d.fn ? `${doc}  ${n}(${parametros(d.args)}): any;` : `${doc}  readonly ${n}: ${tipoDo(d.valor)};`;
      });
      dts += `/** ${onde} */\nexport declare const ${chave}: {\n${membros.join('\n')}\n};\n\n`;
      continue;
    }
    const nome = o.nome || local;
    const d = acha(t, nome);
    if (!d) { faltou.push(chave); continue; }
    const aqui = `${onde}:${d.linha}`;
    if (!d.fn && local === 'MOCK') {
      const arquivos = (d.valor.match(/\{([^}]*)\}/) || [, ''])[1].split(',').map((s) => s.trim()).filter(Boolean);
      dts += `/** O dado de 04-dados/mock, um objeto por arquivo, sem as notas (as chaves de texto que começam com _) (${aqui}) */\nexport declare const ${chave}: {\n${arquivos.map((a) => `  readonly ${a}: any;`).join('\n')}\n};\n\n`;
      continue;
    }
    if (!d.fn) { dts += comentario(d.doc, aqui) + `export declare const ${chave}: ${tipoDo(d.valor)};\n\n`; continue; }
    if (/^[A-Z]/.test(chave)) {
      const args = semComentario(d.args).trim();
      let linhas;
      if (args.startsWith('{')) {
        linhas = partes(dentro(args, 0)).filter((p) => !p.startsWith('...')).map(campo)
          .filter((c) => c.nome !== 'children')
          .map((c) => `  ${c.nome}?: ${c.tipo};${c.padrao ? ` // padrão: ${c.padrao}` : ''}`);
      } else linhas = args ? ['  [prop: string]: any;'] : [];
      dts += `export interface ${chave}Props {\n${linhas.join('\n')}${linhas.length ? '\n' : ''}  children?: React.ReactNode;\n}\n`;
      dts += comentario(d.doc, aqui) + `export declare function ${chave}(props: ${chave}Props): React.ReactElement | null;\n\n`;
    } else dts += comentario(d.doc, aqui) + `export declare function ${chave}(${parametros(d.args)}): any;\n\n`;
  }
  if (faltou.length) throw new Error(`index.d.ts: sem a declaração de ${faltou.join(', ')} (o window.M2 tem, o código não achou)`);
  dts += `declare global {\n  interface Window {\n    M2: {\n${chaves.map(({ chave }) => `      ${chave}: typeof ${chave};`).join('\n')}\n    };\n  }\n}\n`;
  escreve('components/index.d.ts', dts);
}

// ---------------------------------------------------------------- os textos (README, seções, guias e prévias, capa)
const TEXTOS = join(AQUI, 'textos');
if (existsSync(join(TEXTOS, 'README.md'))) escreve('README.md', readFileSync(join(TEXTOS, 'README.md')));
else avisos.push('falta textos/README.md');
if (existsSync(join(TEXTOS, 'secoes'))) for (const n of readdirSync(join(TEXTOS, 'secoes')).filter((x) => x.endsWith('.md')).sort()) escreve(n, readFileSync(join(TEXTOS, 'secoes', n)));
for (const c of CARTOES) {
  const d = join(TEXTOS, 'componentes', c.nome);
  for (const arq of ['README.md', 'preview.html']) {
    if (existsSync(join(d, arq))) escreve(`components/${c.nome}/${arq}`, readFileSync(join(d, arq)));
    else avisos.push(`falta componentes/${c.nome}/${arq}`);
  }
}
if (existsSync(join(TEXTOS, 'capa.html'))) escreve('components/Cover/preview.html', readFileSync(join(TEXTOS, 'capa.html')));
else avisos.push('falta textos/capa.html');
for (const g of ['Marca', 'Icones']) if (existsSync(join(TEXTOS, `ativos-${g}.md`))) escreve(`assets/${g}/README.md`, readFileSync(join(TEXTOS, `ativos-${g}.md`)));

// ---------------------------------------------------------------- o índice (design-system.json): vai por último, com os uploads
const ATIVOS = join(AQUI, 'ativos.json'); // { "Marca/arquivo.svg": { blob, size, type } } depois de subir
const subidos = existsSync(ATIVOS) ? JSON.parse(readFileSync(ATIVOS, 'utf8')) : {};
const grupo = (g, tile) => {
  const nomes = readdirSync(join(P, 'assets', g)).filter((n) => !n.endsWith('.md')).sort();
  const files = {};
  for (const n of nomes) { const s = subidos[`${g}/${n}`]; if (s) files[n] = { name: n, blob: s.blob, size: s.size, type: s.type }; else avisos.push(`sem upload: assets/${g}/${n}`); }
  return { name: g, tile, order: nomes.filter((n) => files[n]), files };
};
// o marcador do artefato publicado (https://claude.ai/artifact/QkPLX616gGoGkr4BBJLvH5): a hora em que o sistema nasceu,
// que nunca muda; e o editing "code": a página fica só de leitura e diz que o sistema vem do código (mudou o código, gere
// de novo e publique), pra nenhuma edição na página se afastar do código
const CRIADO = '2026-12-02T13:05:29.483Z';
const indice = {
  v: 3, layout: 'files', editing: 'code', createdOnFiles: { v: 1, at: CRIADO }, title: 'M2 Design System', namespace: 'M2',
  libraries: [
    { name: 'react', version: '18.3.1', global: 'React', file: 'components/lib/react.production.min.js' },
    { name: 'react-dom', version: '18.3.1', global: 'ReactDOM', file: 'components/lib/react-dom.production.min.js' },
  ],
  sections: {}, groups: ['Marca', 'Icones'],
  assetGroups: { Marca: grupo('Marca', 'l'), Icones: grupo('Icones', 's') },
  blobs: {}, docs: { readme: 'project/README.md', sections: [] },
  lastChange: { by: 'Felipe Correia', at: EM, via: 'Claude Code · 03-design-system/m2/gerar.mjs', note: 'Gerado do código: os tokens, as peças, o CSS e os textos.' },
};
writeFileSync(join(SAIDA, 'design-system.json'), `${JSON.stringify(indice, null, 2)}\n`);
escreve('design-system.json', `${JSON.stringify(indice, null, 2)}\n`); // o índice vai na mesma chamada, por último

// o que sobe como arquivo (os ícones e a marca já são upload: vão pelo índice, não como arquivo)
{
  const lista = {};
  for (const f of arquivos(P, /.*/)) {
    const rel = relative(SAIDA, f).split('\\').join('/');
    if (/^project\/assets\/[^/]+\/(?!README\.md$)[^/]+$/.test(rel)) continue;
    if (rel === 'project/design-system.json') continue;
    lista[rel] = rel;
  }
  writeFileSync(join(SAIDA, 'arquivos.json'), `${JSON.stringify(lista, null, 1)}\n`);
  console.log(`arquivos pra publicar: ${Object.keys(lista).length} + o índice`);
}

// ---------------------------------------------------------------- o resumo
const tam = (f) => statSync(join(P, f)).size;
console.log(`tokens: ${cores.length} cores, ${sombras.length} sombras, ${espacos.length} espaços, ${raios.length} raios, ${medidas.length} medidas, ${movimento.length} de movimento, ${texto.length} de texto, ${estilos.length} estilos`);
console.log(`ícones: ${ICONES.length}; bundle.js ${(tam('components/bundle.js') / 1024).toFixed(0)} KB; bundle.css ${(tam('components/bundle.css') / 1024).toFixed(0)} KB`);
if (avisos.length) console.log(`avisos (${avisos.length}):\n- ${avisos.join('\n- ')}`);
