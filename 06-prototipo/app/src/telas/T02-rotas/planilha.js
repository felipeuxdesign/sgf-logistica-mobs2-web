// A planilha de locais da Nova rota (P-06): XLSX lido de verdade com o read-excel-file e CSV com código próprio (separado
// por ponto e vírgula ou vírgula). Colunas do T02-01: cliente, pedido, volumes e latitude e longitude ou endereço; e, se
// tiver, bairro, janela_inicio e janela_fim. Linha com coordenada entra com o ponto; só com endereço, procura na tabela
// de endereços do mock e entra "pelo endereço"; endereço que a tabela não tem entra sem ponto (T02-09).
import readXlsxFile from 'read-excel-file';
import { normaliza } from '../../dados/formatos.js';
import { chaveDe, geocodifica } from './dados.js';

const NOMES = {
  cliente: ['cliente', 'nome', 'local'],
  pedido: ['pedido'],
  volumes: ['volumes', 'volume'],
  endereco: ['endereco'],
  bairro: ['bairro'],
  janela_inicio: ['janela_inicio', 'janela_de', 'inicio_da_janela'],
  janela_fim: ['janela_fim', 'janela_ate', 'fim_da_janela'],
  latitude: ['latitude', 'lat'],
  longitude: ['longitude', 'lng', 'lon'],
};
const chaveDaColuna = (t) => normaliza(String(t ?? '')).trim().replace(/\s+/g, '_');

// lê o arquivo com o progresso de verdade do FileReader (movimento.md · Envio de arquivo)
function leBytes(arquivo, aoProgresso, comoTexto) {
  return new Promise((ok, falha) => {
    const fr = new FileReader();
    fr.onprogress = (e) => { if (e.lengthComputable) aoProgresso?.(e.loaded / e.total); };
    fr.onerror = () => falha(fr.error);
    fr.onload = () => { aoProgresso?.(1); ok(fr.result); };
    if (comoTexto) fr.readAsText(arquivo, 'utf-8'); else fr.readAsArrayBuffer(arquivo);
  });
}

// o CSV: separador pela primeira linha (; ou ,), campos entre aspas aceitos
function linhasDoCsv(texto) {
  const t = texto.replace(/^﻿/, '');
  const primeira = t.split(/\r?\n/)[0] || '';
  const sep = (primeira.match(/;/g) || []).length >= (primeira.match(/,/g) || []).length ? ';' : ',';
  const linhas = [];
  let campo = ''; let linha = []; let aspas = false;
  for (let i = 0; i < t.length; i += 1) {
    const c = t[i];
    if (aspas) {
      if (c === '"' && t[i + 1] === '"') { campo += '"'; i += 1; } else if (c === '"') aspas = false; else campo += c;
    } else if (c === '"') aspas = true;
    else if (c === sep) { linha.push(campo); campo = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && t[i + 1] === '\n') i += 1;
      linha.push(campo); linhas.push(linha); linha = []; campo = '';
    } else campo += c;
  }
  if (campo !== '' || linha.length) { linha.push(campo); linhas.push(linha); }
  return linhas.filter((l) => l.some((x) => String(x).trim() !== ''));
}

const numeroDe = (v) => {
  if (v == null || v === '') return null;
  if (typeof v === 'number') return Number.isFinite(v) ? v : null;
  const n = Number(String(v).trim().replace(',', '.'));
  return Number.isFinite(n) ? n : null;
};
const horaDe = (v) => {
  if (v == null || v === '') return null;
  if (v instanceof Date) return `${String(v.getUTCHours()).padStart(2, '0')}:${String(v.getUTCMinutes()).padStart(2, '0')}`;
  if (typeof v === 'number' && v >= 0 && v < 1) { const m = Math.round(v * 24 * 60); return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; }
  const m = String(v).trim().match(/^(\d{1,2})[:h](\d{2})/);
  return m ? `${m[1].padStart(2, '0')}:${m[2]}` : null;
};
const texto = (v) => (v == null ? '' : String(v).trim());

// devolve { locais } ou { erro } (o que falta, como a folha 08 mostra no arquivo recusado)
export async function lePlanilha(arquivo, { aoProgresso, casoNaoAchou = false } = {}) {
  const nome = arquivo?.name || '';
  const ext = nome.toLowerCase().split('.').pop();
  if (!['csv', 'xlsx'].includes(ext)) return { erro: 'Use um arquivo CSV ou XLSX.' };
  let linhas;
  try {
    if (ext === 'csv') linhas = linhasDoCsv(await leBytes(arquivo, aoProgresso, true));
    else { const buf = await leBytes(arquivo, aoProgresso, false); linhas = await readXlsxFile(new Blob([buf])); }
  } catch {
    return { erro: 'Não deu pra ler o arquivo. Confira se ele é CSV ou XLSX.' };
  }
  if (!linhas?.length) return { erro: 'A planilha não tem locais.' };
  const cab = linhas[0].map(chaveDaColuna);
  const col = Object.fromEntries(Object.entries(NOMES).map(([k, alias]) => [k, cab.findIndex((c) => alias.includes(c))]));
  const falta = [];
  if (col.cliente < 0) falta.push('cliente');
  if (col.endereco < 0 && (col.latitude < 0 || col.longitude < 0)) falta.push('endereço (ou latitude e longitude)');
  if (falta.length) return { erro: falta.length === 1 ? `Falta a coluna ${falta[0]}.` : `Faltam as colunas ${falta[0]} e ${falta[1]}.` };
  const pega = (l, k) => (col[k] >= 0 ? l[col[k]] : null);
  const locais = [];
  linhas.slice(1).forEach((l, i) => {
    const cliente = texto(pega(l, 'cliente'));
    if (!cliente) return;
    const endereco = texto(pega(l, 'endereco'));
    const lat = numeroDe(pega(l, 'latitude')); const lng = numeroDe(pega(l, 'longitude'));
    const de = horaDe(pega(l, 'janela_inicio')); const ate = horaDe(pega(l, 'janela_fim'));
    let ponto = null; let origem = 'nao_encontrado';
    if (lat != null && lng != null) { ponto = [lat, lng]; origem = 'planilha'; } else {
      const g = geocodifica(endereco, { casoNaoAchou });
      if (g) { ponto = g; origem = 'endereco'; }
    }
    const pedido = texto(pega(l, 'pedido')) || null;
    const vol = numeroDe(pega(l, 'volumes'));
    locais.push({
      id: `a${i + 2}`, chave: chaveDe(cliente, endereco), cliente, endereco: endereco || null, bairro: texto(pega(l, 'bairro')) || null,
      ponto, janela: de && ate ? [de, ate] : null, origem, pedido, volumes: vol, movido: false, linha: i + 2,
    });
  });
  if (!locais.length) return { erro: 'A planilha não tem locais.' };
  return { locais };
}
