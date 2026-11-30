// As citações de arquivo e linha dos textos do M2 Design System (e da documentação) andam quando o código muda.
// Este script cuida delas, em dois modos (rode da raiz do repositório):
//   node 03-design-system/m2/citacoes.mjs conferir [--docs]
//     cada citação aponta pra um arquivo que existe, sem ambiguidade, e pra linhas dentro dele;
//   node 03-design-system/m2/citacoes.mjs remapear --antes <pasta> [--docs] [--aplicar]
//     <pasta> é uma cópia de antes da mudança, com a mesma árvore a partir da raiz (só os arquivos que importam);
//     cada arquivo citado que mudou é comparado com a cópia (git diff --no-index, histogram) e a citação vai pra linha
//     nova. A citação escrita depois da cópia (numa linha nova do texto) já está certa e fica como está.
// Sem --docs, olha só 03-design-system/m2/textos; com --docs, também a documentação do projeto (o CHANGELOG.md e o
// divergencias.md ficam de fora: são registro de quando foram escritos). Sem --aplicar, só mostra.
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync, mkdtempSync } from 'node:fs';
import { join, relative, resolve, dirname, basename } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const [modo, ...resto] = process.argv.slice(2);
const opc = (n) => { const i = resto.indexOf(n); return i >= 0 ? resto[i + 1] : null; };
const APLICAR = resto.includes('--aplicar');
const DOCS = resto.includes('--docs');
const ANTES = opc('--antes') ? resolve(opc('--antes')) : null;
if (!['conferir', 'remapear'].includes(modo) || (modo === 'remapear' && !ANTES)) {
  console.error('uso: node 03-design-system/m2/citacoes.mjs conferir [--docs] | remapear --antes <pasta> [--docs] [--aplicar]');
  process.exit(1);
}

const PULA = new Set(['node_modules', 'dist', '.git', 'resultados', '.impeccable', 'quadros', 'folhas']);
function arquivos(base, dir, ext) {
  const fora = [];
  const abs = join(base, dir);
  if (!existsSync(abs)) return fora;
  if (statSync(abs).isFile()) return ext.test(dir) ? [dir] : [];
  for (const n of readdirSync(abs)) {
    if (PULA.has(n) || n.startsWith('.')) continue;
    const rel = join(dir, n);
    if (statSync(join(base, rel)).isDirectory()) fora.push(...arquivos(base, rel, ext));
    else if (ext.test(n)) fora.push(rel);
  }
  return fora;
}

// o que pode ser citado: o código, os tokens, o mock e a documentação
const EXT = /\.(jsx|js|mjs|css|json|html|py|md)$/;
const CITAVEIS = ['06-prototipo', '03-design-system', '04-dados', '05-recursos', '01-produto', '02-telas', '07-decisoes', '08-handoff', '09-interacao', '10-responsividade', 'CHANGELOG.md', 'CLAUDE.md', 'GUIA-DE-LEITURA.md'];
const citaveis = (base) => CITAVEIS.flatMap((d) => arquivos(base, d, EXT)).filter((f) => !f.includes('/amostras/') && !f.includes('/public/'));
const atuais = citaveis(RAIZ);
const porNome = new Map();
for (const f of atuais) { const b = basename(f); if (!porNome.has(b)) porNome.set(b, []); porNome.get(b).push(f); }

// os textos que citam
const ALVOS = ['03-design-system/m2/textos', ...(DOCS ? ['01-produto', '02-telas', '03-design-system', '04-dados', '05-recursos', '07-decisoes', '08-handoff', '09-interacao', '10-responsividade', 'CLAUDE.md', '06-prototipo/CLAUDE.md', '06-prototipo/prototipo.md', '06-prototipo/palco.md'] : [])];
const FORA_DOS_ALVOS = new Set(['CHANGELOG.md', '03-design-system/m2/divergencias.md']);
const alvos = [...new Set(ALVOS.flatMap((d) => arquivos(RAIZ, d, /\.(md|json|html)$/)))]
  .filter((f) => !FORA_DOS_ALVOS.has(f) && !f.startsWith('04-dados/mock/') && !f.includes('/quadros/'));

// a citação: o arquivo e, logo depois, ":12", ":12-30", "`, linha 12" ou "`, linhas 12 a 30 e 40"
const RE = /((?:[A-Za-z0-9_.-]+\/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\.(?:jsx|js|mjs|css|json|html|py|md))(?::(\d+(?:-\d+)?)|(`?,?\s*linhas?\s+)(\d+(?:\s+a\s+\d+)?(?:\s*(?:,|e)\s*\d+(?:\s+a\s+\d+)?)*))/g;

function resolveArquivo(token, texto, pos, lista) {
  const nome = basename(token);
  const cands = (porNome.get(nome) || []).filter((f) => f === token || f.endsWith('/' + token));
  if (cands.length === 1) return { arquivo: cands[0] };
  if (!cands.length) {
    // C-156, regras.md e afins: o nome sem a pasta, sem candidato
    return { erro: 'arquivo que não existe' };
  }
  // ambíguo: a menção completa mais perto, antes, no mesmo parágrafo
  const antes = texto.slice(Math.max(0, pos - 900), pos);
  const par = antes.slice(antes.lastIndexOf('\n\n') + 1);
  const re = new RegExp(`((?:[A-Za-z0-9_.-]+/)+${nome.replace(/[.]/g, '\\.')})`, 'g');
  let m; let ultimo = null;
  while ((m = re.exec(par))) ultimo = m[1];
  if (ultimo) {
    const c2 = cands.filter((f) => f === ultimo || f.endsWith('/' + ultimo));
    if (c2.length === 1) return { arquivo: c2[0], por: 'contexto' };
  }
  const ds = cands.filter((f) => f.startsWith('06-prototipo/app/src/ds/'));
  if (ds.length === 1 && /\.(jsx|js|css)$/.test(nome)) return { arquivo: ds[0], por: 'ds' };
  return { erro: `ambíguo: ${cands.join(', ')}` };
}

const contaLinhas = new Map();
const linhasDe = (base, f) => {
  const k = base + '|' + f;
  if (!contaLinhas.has(k)) contaLinhas.set(k, existsSync(join(base, f)) ? readFileSync(join(base, f), 'utf8').split('\n').length : 0);
  return contaLinhas.get(k);
};

// o diff de um arquivo, em blocos @@ -a,b +c,d @@
function blocos(velho, novo) {
  let saida = '';
  try { execFileSync('git', ['diff', '--no-index', '-U0', '--histogram', '--no-color', velho, novo], { encoding: 'utf8', maxBuffer: 1 << 28 }); }
  catch (e) { saida = e.stdout || ''; }
  const hs = [];
  for (const l of saida.split('\n')) {
    const m = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/.exec(l);
    if (m) hs.push({ a: +m[1], b: m[2] === undefined ? 1 : +m[2], c: +m[3], d: m[4] === undefined ? 1 : +m[4] });
  }
  return hs;
}
const mapas = new Map();
function mapaDe(f) {
  if (mapas.has(f)) return mapas.get(f);
  const velho = join(ANTES, f); const novo = join(RAIZ, f);
  let r = null;
  if (existsSync(velho) && existsSync(novo)) {
    const a = readFileSync(velho, 'utf8'); const b = readFileSync(novo, 'utf8');
    if (a !== b) r = blocos(velho, novo);
  } else if (existsSync(velho) && !existsSync(novo)) r = 'sumiu';
  mapas.set(f, r);
  return r;
}
function leva(hs, n) {
  let delta = 0;
  for (const h of hs) {
    if (h.b === 0) { if (n > h.a) { delta += h.d; continue; } break; }
    const fim = h.a + h.b - 1;
    if (n < h.a) break;
    if (n > fim) { delta += h.d - h.b; continue; }
    const novo = h.d > 0 ? h.c + Math.min(n - h.a, h.d - 1) : h.c;
    return { linha: Math.max(1, novo), mudou: true };
  }
  return { linha: n + delta, mudou: false };
}

// no texto que cita: as linhas iguais às da cópia trazem citação velha; as linhas novas, citação já certa
function linhasVelhasDoTexto(f, novoTexto) {
  const velho = ANTES ? join(ANTES, f) : null;
  const nl = novoTexto.split('\n').length;
  if (!velho || !existsSync(velho)) return { todas: false, velhas: new Set(), textoVelho: '' };
  const textoVelho = readFileSync(velho, 'utf8');
  if (textoVelho === novoTexto) return { todas: true, velhas: null, textoVelho };
  const hs = blocos(velho, join(RAIZ, f));
  const novas = new Set();
  for (const h of hs) for (let k = 0; k < h.d; k += 1) novas.add(h.c + k);
  const velhas = new Set();
  for (let k = 1; k <= nl; k += 1) if (!novas.has(k)) velhas.add(k);
  return { todas: false, velhas, textoVelho, hs };
}

const problemas = [];
const mudancas = [];
let total = 0;
for (const f of alvos) {
  const texto = readFileSync(join(RAIZ, f), 'utf8');
  const lv = modo === 'remapear' ? linhasVelhasDoTexto(f, texto) : null;
  const inicioDaLinha = [0];
  for (let k = 0; k < texto.length; k += 1) if (texto[k] === '\n') inicioDaLinha.push(k + 1);
  const linhaDe = (pos) => { let lo = 0; let hi = inicioDaLinha.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (inicioDaLinha[m] <= pos) lo = m; else hi = m - 1; } return lo + 1; };
  let novo = '';
  let ultimo = 0;
  RE.lastIndex = 0;
  let m;
  while ((m = RE.exec(texto))) {
    total += 1;
    const [inteira, token, dp, sepLinhas, numsLinhas] = m;
    const nums = dp ?? numsLinhas;
    const onde = `${f}:${linhaDe(m.index)}`;
    const res = resolveArquivo(token, texto, m.index);
    if (res.erro) { if (!/^(C-|P-|V-)/.test(token)) problemas.push({ onde, citacao: inteira, problema: res.erro }); continue; }
    const arq = res.arquivo;
    if (modo === 'conferir') {
      const n = linhasDe(RAIZ, arq);
      const fora = (nums.match(/\d+/g) || []).map(Number).filter((x) => x < 1 || x > n);
      if (fora.length) problemas.push({ onde, citacao: inteira, problema: `linha fora do arquivo (${arq} tem ${n})` });
      if (res.por) problemas.push({ onde, citacao: inteira, problema: `resolvido por ${res.por}: ${arq}`, leve: true });
      continue;
    }
    // remapear
    const hs = mapaDe(arq);
    if (!hs) continue;
    if (hs === 'sumiu') { problemas.push({ onde, citacao: inteira, problema: `${arq} não existe mais` }); continue; }
    const ln = linhaDe(m.index);
    let velha = lv.todas || (lv.velhas && lv.velhas.has(ln));
    if (!velha && lv.textoVelho && lv.textoVelho.includes(inteira)) velha = true;
    if (!velha) continue;
    let mexeu = false;
    const novosNums = nums.replace(/\d+/g, (x) => {
      const r = leva(hs, +x);
      if (r.mudou) problemas.push({ onde, citacao: inteira, problema: `a linha ${x} de ${arq} mudou de conteúdo: confira`, leve: true });
      if (r.linha !== +x) mexeu = true;
      return String(r.linha);
    });
    if (!mexeu) continue;
    const troca = dp !== undefined ? `${token}:${novosNums}` : `${token}${sepLinhas}${novosNums}`;
    mudancas.push({ onde, de: inteira, para: troca });
    novo += texto.slice(ultimo, m.index) + troca;
    ultimo = m.index + inteira.length;
  }
  if (modo === 'remapear' && ultimo > 0) {
    novo += texto.slice(ultimo);
    if (APLICAR) writeFileSync(join(RAIZ, f), novo);
  }
}

const graves = problemas.filter((p) => !p.leve);
const leves = problemas.filter((p) => p.leve);
console.log(`${alvos.length} textos, ${total} citações`);
if (modo === 'remapear') {
  console.log(`${mudancas.length} citações ${APLICAR ? 'remapeadas' : 'a remapear'}`);
  for (const x of mudancas) console.log(`  ${x.onde}  ${x.de}  ->  ${x.para}`);
}
console.log(`${graves.length} problemas`);
for (const p of graves) console.log(`  ${p.onde}  ${p.citacao}  ${p.problema}`);
if (leves.length) {
  console.log(`${leves.length} avisos`);
  for (const p of leves) console.log(`  ${p.onde}  ${p.citacao}  ${p.problema}`);
}
process.exitCode = graves.length ? 1 : 0;
