// A varredura de token (abertura, C7 e C8): cor, duração, curva e sombra escritas à mão no código do app reprovam; tudo
// vem dos tokens (03-design-system/tokens.css). O palco (src/palco/) tem os tokens dele e fica de fora (palco.md); o
// pecas.css é gerado com os tokens e entra na conta. Uso: node testes/varredura-tokens.mjs
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const RAIZ = new URL('../src/', import.meta.url).pathname;
const arquivos = [];
const anda = (d) => { for (const n of readdirSync(d)) { const p = join(d, n); if (statSync(p).isDirectory()) { if (!p.includes('/palco')) anda(p); } else if (/\.(css|jsx?|mjs)$/.test(n)) arquivos.push(p); } };
anda(RAIZ);

const REGRAS = [
  { nome: 'cor escrita à mão', re: /(?<![\w-])#[0-9a-fA-F]{3,8}\b(?![\w-])|\brgba?\(\s*\d|\bhsla?\(\s*\d/g },
  // o zero não é duração: é o "na hora" da tabela (Campo · foco: 0)
  { nome: 'duração escrita à mão', re: /(?:transition|animation)(?:-duration|-delay)?\s*:[^;"'}]*?(?<![\w.-])(?!0m?s\b)\d*\.?\d+m?s\b/g },
  { nome: 'curva escrita à mão', re: /cubic-bezier\(/g },
  // o anel (0 0 0 Npx, sem desfoque) na cor de um token é contorno, não sombra; a sombra de elevação vem de --shadow-*
  { nome: 'sombra escrita à mão', re: /box-shadow\s*:(?!\s*(?:var\(|none|(?:inset\s+)?0 0 0 [\d.]+px var\(--[\w-]+\)\s*(?:[;"'}]|$)))[^;"'}]+/g },
];
// o que é dado e não estilo: o mapa de hex pra token do script de porte, o arquivo SVG da marca recolorido pelos tokens
const LIVRE = [/scripts\//, /\/\/.*$/gm];
let total = 0;
for (const f of arquivos) {
  const texto = readFileSync(f, 'utf8');
  const semComentario = texto.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' ')).replace(/(^|[^:])\/\/[^\n]*/g, (m, a) => a + ' '.repeat(m.length - a.length));
  for (const r of REGRAS) {
    for (const m of semComentario.matchAll(r.re)) {
      const linha = semComentario.slice(0, m.index).split('\n').length;
      const trecho = texto.split('\n')[linha - 1].trim().slice(0, 140);
      // a logo troca as duas cores do arquivo da marca pelos tokens: é o dado do arquivo, não estilo
      // a Logo troca as cores do arquivo da marca pelas do tema: as duas do arquivo (o lima e o lilás do M2, desde 02/12) não são cor solta
      if (f.endsWith('Logo.jsx') && /aaef00|af9bba/i.test(m[0])) continue;
      // a base do mapa troca as 12 cores do arquivo pelos tokens map-* (02/12): são o dado do arquivo, não estilo
      if (f.endsWith('BaseDoMapa.jsx') && /212540|171b30|333a5c|1d2c37|262a46|292d4c|3b4370|474f7c|1a1d36|343a62|4a5178|30365a/i.test(m[0])) continue;
      total += 1;
      console.log(`${relative(RAIZ, f)}:${linha}  ${r.nome}: ${m[0].slice(0, 60)}  |  ${trecho}`);
    }
  }
}
void LIVRE;
console.log(`\n${total ? `${total} valores fora dos tokens` : 'nenhum valor fora dos tokens'} em ${arquivos.length} arquivos`);
process.exitCode = total ? 1 : 0;
