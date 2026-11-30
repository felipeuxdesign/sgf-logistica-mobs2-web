// O gate do mock: confere o contrato antes de qualquer tela usar o dado.
// Roda da raiz do repositório: node 04-dados/gate/gate.mjs
// Sai com código 1 se alguma conferência reprova. Não precisa instalar nada.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const DADOS = join(HERE, '..');
const MOCK = join(DADOS, 'mock');
const TELAS = join(DADOS, '..', '02-telas');

const fails = [];
const oks = [];
const fail = (m) => fails.push(m);
const ok = (m) => oks.push(m);

// 1. os arquivos abrem e dizem o que são
const files = readdirSync(MOCK).filter((f) => f.endsWith('.json'));
const M = {};
for (const f of files) {
  const raw = readFileSync(join(MOCK, f), 'utf8');
  if (raw.includes('\u2014')) fail(`${f}: tem travessão`);
  try {
    M[f.replace('.json', '')] = JSON.parse(raw);
  } catch (e) {
    fail(`${f}: JSON inválido (${e.message})`);
    continue;
  }
  if (!('_sobre' in M[f.replace('.json', '')])) fail(`${f}: falta o _sobre`);
}
const ESPERADOS = ['base', 'parametros', 'areas', 'rotas', 'programacao', 'viagens', 'aovivo', 'replay', 'passagem', 'alertas', 'registros', 'indicadores', 'relatorios', 'log', 'documentos', 'casos', 'volume'];
for (const e of ESPERADOS) if (!M[e]) fail(`falta mock/${e}.json`);
ok(`${files.length} arquivos abrem`);

// 2. os ids batem com o cadastro
const B = M.base;
const pessoas = new Set(B.pessoas.map((p) => p.matricula));
const ativos = new Set(B.ativos.map((a) => a.codigo));
const uos = new Set(B.uos.map((u) => u.id));
const usuarios = new Set(B.usuarios.map((u) => u.id));
const rotas = new Set(M.rotas.rotas.map((r) => r.codigo ?? r.id));
const areas = new Set(M.areas.areas.map((a) => a.codigo ?? a.id));
const viagens = new Set(M.viagens.viagens.map((v) => v.id));
// de propósito fora do cadastro: a linha 6 da importação de 18/09 aponta a R-099, que não existe (é o erro "Rota não existe")
const PERMITIDOS = new Set(['R-099']);
// o Log é registro: ele cita viagens de dias que o mock não monta (a semana de 10/09 a 16/09 e os 90 dias do caso de volume).
// Ali a viagem só precisa ter o formato e não passar do dia do mock; ela não é montada (divergencias.md, regra 4).
const VIAGEM_DE_REGISTRO = (file, path) => file === 'log' || (file === 'volume' && path.includes('alteracoes_a_mais'));
// os casos de volume somam áreas e ativos ao cadastro do mesmo dia (volume.json): dentro dele, valem os de lá também
const VOL = M.volume || { casos: [] };
const volAtivos = new Set(VOL.casos.flatMap((c) => (c.ativos_a_mais || []).map((a) => a.codigo)));
// e as pessoas do dia com 22 viagens (T08-13; 03/12): os motoristas das viagens de exemplo
const volPessoas = new Set(VOL.casos.flatMap((c) => (c.pessoas_a_mais || []).map((p) => p.matricula)));
// as rotas de exemplo do Replay (replay.json, rotas_de_exemplo; 01/12): só existem na lista do Adicionar rota e nas viagens
// de exemplo do dia com 22 viagens (volume.json, T08-13)
const rotasDeExemplo = new Set((M.replay?.rotas_de_exemplo || []).map((r) => r.codigo));
const volAreas = new Set(VOL.casos.flatMap((c) => (c.areas_a_mais || []).map((a) => a.codigo)));

let refs = 0;
function walk(v, path, file) {
  if (Array.isArray(v)) return v.forEach((x, i) => walk(x, `${path}[${i}]`, file));
  if (v && typeof v === 'object') return Object.entries(v).forEach(([k, x]) => (k.startsWith('_') ? null : walk(x, `${path}.${k}`, file)));
  if (typeof v !== 'string') return;
  const key = path.split('.').pop().replace(/\[\d+\]$/, '');
  if (/^V-\d{3}$/.test(v)) { refs++; if (!ativos.has(v) && !(file === 'volume' && volAtivos.has(v))) fail(`${file}${path}: ativo ${v} não está na base`); }
  if (/^R-\d{3}$/.test(v)) { refs++; if (!rotas.has(v) && !PERMITIDOS.has(v) && !((file === 'replay' || file === 'volume') && rotasDeExemplo.has(v))) fail(`${file}${path}: rota ${v} não está no rotas.json`); }
  if (/^A-\d{2}$/.test(v)) { refs++; if (!areas.has(v) && !(file === 'volume' && volAreas.has(v))) fail(`${file}${path}: área ${v} não está no areas.json`); }
  if (/^(cd-barreiro|cd-contagem)$/.test(v)) refs++;
  if (/^\d{5}$/.test(v) && /(matricula|motorista|auxiliar|pessoa|usuario|por|quem)/i.test(key)) { refs++; if (!pessoas.has(v) && !(file === 'volume' && volPessoas.has(v))) fail(`${file}${path}: matrícula ${v} não está na base`); }
  if (/^\d{4}-\d{2}-\d{2}\/R-\d{3}$/.test(v) && /viagem/i.test(key)) {
    refs++;
    if (VIAGEM_DE_REGISTRO(file, path)) { if (v.slice(0, 10) > B.dia_nominal) fail(`${file}${path}: o registro cita a viagem ${v}, depois do dia do mock`); }
    else if (!viagens.has(v)) fail(`${file}${path}: viagem ${v} não está no viagens.json`);
  }
}
for (const [name, data] of Object.entries(M)) if (name !== 'base') walk(data, '', name);
ok(`${refs} referências conferidas contra o cadastro`);
for (const u of B.ativos) if (!uos.has(u.uo)) fail(`base: o ativo ${u.codigo} aponta pra UO ${u.uo}, que não existe`);
if (!usuarios.has(B.usuario_logado)) fail('base: usuario_logado não está nos usuários');

// 3. cada estado do inventário tem caso (um caso pode ter uma referência ou várias: os de volume)
const quadros = JSON.parse(readFileSync(join(TELAS, 'quadros.json'), 'utf8'));
const estados = new Set(quadros.filter((q) => q.kind === 'estado').map((q) => q.ref));
estados.add('T04-18'); // sem quadro: a conta sem o WhatsApp ativado, regra na ficha da T04 (C-83; era o T04-12 da pasta de 29/10)
// sem quadro também: o Replay com as 20 rotas marcadas (01/12) e a Gestão de viagens com 22 viagens (03/12), que abrem só
// pelo endereço
const SEM_QUADRO = new Set(['T04-18', 'T06-13', 'T08-13']);
estados.add('T06-13');
estados.add('T08-13');
const refsDeVolume = new Set(VOL.casos.flatMap((c) => c.referencias || []));
const refsDoCaso = (c) => [].concat(c.referencia || [], c.referencias || []);
const casos = new Set(M.casos.casos.flatMap(refsDoCaso));
for (const e of estados) if (!casos.has(e)) fail(`o estado ${e} não tem caso em casos.json`);
for (const c of casos) if (!estados.has(c) && !refsDeVolume.has(c)) fail(`o caso ${c} não é estado do inventário nem caso de volume`);
const idsDeVolume = new Set(VOL.casos.map((c) => c.id));
for (const c of M.casos.casos) if (c.volume && !idsDeVolume.has(c.volume)) fail(`o caso ${c.id} aponta pro caso de volume ${c.volume}, que não existe`);
for (const v of VOL.casos) if (!M.casos.casos.some((c) => c.volume === v.id)) fail(`o caso de volume ${v.id} não tem caso em casos.json`);
for (const v of VOL.casos) for (const r of v.referencias || []) if (!SEM_QUADRO.has(r) && !quadros.some((q) => q.ref === r)) fail(`o caso de volume ${v.id} cita ${r}, que não tem quadro`);
ok(`${estados.size} estados com caso, e ${VOL.casos.length} casos de volume`);

// 4. os números-âncora
const V = Object.fromEntries(M.viagens.viagens.map((v) => [v.id, v]));
const ancora = (id, campo, esperado) => {
  const v = V[id];
  if (!v) return fail(`âncora: falta a viagem ${id}`);
  const got = campo.split('.').reduce((o, k) => (o == null ? o : o[k]), v);
  if (got !== esperado) fail(`âncora: ${id} ${campo} é ${JSON.stringify(got)}, o contrato diz ${JSON.stringify(esperado)}`);
};
ancora('2026-09-17/R-014', 'entregas.previstas', 18);
ancora('2026-09-17/R-014', 'entregas.feitas', 14);
ancora('2026-09-17/R-014', 'entregas.nao_entregues', 1);
ancora('2026-09-17/R-014', 'status', 'em_andamento');
ancora('2026-09-17/R-014', 'veiculo', 'V-014');
ancora('2026-09-17/R-014', 'motorista', '20418');
ancora('2026-09-17/R-014', 'auxiliar', '30112');
ancora('2026-09-17/R-022', 'entregas.previstas', 12);
ancora('2026-09-17/R-022', 'entregas.feitas', 11);
ancora('2026-09-17/R-022', 'status', 'concluida');
ancora('2026-09-17/R-008', 'entregas.previstas', 9);
ancora('2026-09-17/R-008', 'entregas.feitas', 7);
ancora('2026-09-17/R-008', 'status', 'estourou_horario');
ancora('2026-09-17/R-031', 'entregas.previstas', 24);
ancora('2026-09-17/R-031', 'entregas.feitas', 0);
const r14 = V['2026-09-17/R-014'];
if (r14) {
  const e = r14.entregas;
  if (e.previstas - e.feitas - e.nao_entregues !== 3) fail('âncora: a R-014 tem que ter 3 a fazer (previstas - feitas - não-entregas)');
}
if (B.ativos.length !== 10) fail(`âncora: a frota tem ${B.ativos.length} ativos, o contrato diz 10`);
const porUO = B.ativos.reduce((m, a) => ((m[a.uo] = (m[a.uo] || 0) + 1), m), {});
if (porUO['cd-barreiro'] !== 6 || porUO['cd-contagem'] !== 4) fail(`âncora: a frota por UO é ${JSON.stringify(porUO)}, o contrato diz 6 e 4`);
if (B.dia_nominal !== '2026-09-17' || B.hora_nominal !== '11:20') fail('âncora: o dia e a hora do protótipo são 2026-09-17 às 11:20');
ok('números-âncora conferidos');

// 5. a cobertura no tempo: tela de dia e de histórico precisa de mais de um dia
const dias = (arr) => new Set(arr.filter(Boolean));
const dProg = dias(Object.keys(M.programacao.dias || {}));
const dViag = dias(M.viagens.viagens.map((v) => v.dia));
const dLog = dias((M.log.alteracoes || []).map((a) => (a.data_hora || a.quando || a.em || '').slice(0, 10)));
for (const [nome, d] of [['programacao', dProg], ['viagens', dViag], ['log', dLog]]) {
  if (d.size < 2) fail(`tempo: ${nome} tem ${d.size} dia; tela de dia e de histórico precisa de mais de um`);
}
ok(`tempo: programação ${dProg.size} dias, viagens ${dViag.size}, log ${dLog.size}`);

// 6. as amostras que o protótipo baixa existem
const AMOSTRAS = join(DADOS, '..', '06-prototipo', 'amostras');
const amostras = M.relatorios.amostras || {};
const nomes = JSON.stringify(amostras).match(/[\w.-]+\.(pdf|xlsx|csv|kml)/g) || [];
for (const n of new Set(nomes)) if (!existsSync(join(AMOSTRAS, n))) fail(`amostra: falta 06-prototipo/amostras/${n}`);
ok(`${new Set(nomes).size} amostras de download conferidas`);

for (const m of oks) console.log('ok   ' + m);
for (const m of fails) console.log('FALHA ' + m);
console.log(fails.length ? `\nReprovado: ${fails.length} falha(s).` : '\nAprovado.');
process.exit(fails.length ? 1 : 0);
