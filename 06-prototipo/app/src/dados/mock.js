// A ponte com o mock: os 17 arquivos de 04-dados/mock, lidos como estão (o mock é o contrato).
// Nenhuma tela guarda dado próprio: cada tela parte daqui e volta pra cá ao sair (P-05).
import base from '@mock/base.json';
import parametros from '@mock/parametros.json';
import areas from '@mock/areas.json';
import rotas from '@mock/rotas.json';
import programacao from '@mock/programacao.json';
import viagens from '@mock/viagens.json';
import aovivo from '@mock/aovivo.json';
import replay from '@mock/replay.json';
import passagem from '@mock/passagem.json';
import alertas from '@mock/alertas.json';
import registros from '@mock/registros.json';
import indicadores from '@mock/indicadores.json';
import relatorios from '@mock/relatorios.json';
import log from '@mock/log.json';
import documentos from '@mock/documentos.json';
import casos from '@mock/casos.json';
import volume from '@mock/volume.json';

export const MOCK = { base, parametros, areas, rotas, programacao, viagens, aovivo, replay, passagem, alertas, registros, indicadores, relatorios, log, documentos, casos, volume };

// cópia funda: a tela mexe na cópia dela, nunca no mock
export const copia = (v) => (v == null ? v : JSON.parse(JSON.stringify(v)));

const porId = (lista, chave) => Object.fromEntries((lista || []).map((x) => [x[chave], x]));
export const PESSOAS = porId(base.pessoas, 'matricula');
export const USUARIOS = porId(base.usuarios, 'id');
export const UOS = porId(base.uos, 'id');
export const UCS = porId(base.ucs, 'id');
// os ativos do cadastro, mais os que os casos de volume somam (só aparecem quando o caso está ligado)
export const ATIVOS = porId(base.ativos, 'codigo');
for (const c of volume.casos) for (const a of c.ativos_a_mais || []) if (!ATIVOS[a.codigo]) ATIVOS[a.codigo] = { ...a, _volume: c.id };
// e as pessoas que eles somam (os motoristas do dia com 22 viagens, T08-13): só as viagens do caso citam elas
for (const c of volume.casos) for (const p of c.pessoas_a_mais || []) if (!PESSOAS[p.matricula]) PESSOAS[p.matricula] = { ...p, _volume: c.id };
export const ROTAS = porId(rotas.rotas, 'codigo');
// a rota prevista inteira, do cadastro (o `plano.tracado` da rota em rotas.json), em [lat, lng]: da UO de saída por todas
// as paradas e de volta à UO. É a mesma linha no Replay, na Gestão de viagens e no Ao vivo (direção do Felipe, 02/12:
// o previsto é a rota toda, e o realizado cobre onde o veículo passou). Sem traçado no cadastro, null
export const tracadoPrevisto = (codigo) => {
  const id = ROTAS[codigo]?.plano?.tracado;
  return id ? rotas.tracados[id] || null : null;
};
export const AREAS = porId(areas.areas, 'codigo');
export const VIAGENS = porId(viagens.viagens, 'id');
export const casoDeVolume = (id) => volume.casos.find((c) => c.id === id);
