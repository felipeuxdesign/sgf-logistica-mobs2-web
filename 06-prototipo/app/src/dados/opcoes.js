// As opções da UC e da UO nos filtros: as do cadastro (base.ucs e base.uos, com operação) e, no fim, as de exemplo
// (ucs_a_mais e uos_a_mais, direção do Felipe, 30/11: só pra lista ter mais opções). Escolher uma de exemplo troca só
// o nome no chip: o filtro de verdade não muda e o dado segue o recorte de antes (src/ds/Filtros.jsx, os exemplos).
// Os mapas, os painéis e as contas seguem só com as do cadastro.
import { MOCK, USUARIOS, PESSOAS } from './mock.js';

const UCS_A_MAIS = MOCK.base.ucs_a_mais?.itens || [];
const UOS_A_MAIS = MOCK.base.uos_a_mais?.itens || [];

export const opcoesDeUc = () => [
  ...MOCK.base.ucs.map((u) => ({ valor: u.id, rotulo: u.nome, curto: u.sigla })),
  ...UCS_A_MAIS.map((u) => ({ valor: u.id, rotulo: u.nome, curto: u.sigla, exemplo: true })),
];
export const opcoesDeUo = (uc = null) => [
  ...MOCK.base.uos.filter((u) => !uc || u.uc === uc).map((u) => ({ valor: u.id, rotulo: u.nome })),
  ...UOS_A_MAIS.filter((u) => !uc || u.uc === uc).map((u) => ({ valor: u.id, rotulo: u.nome, exemplo: true })),
];
export const EMPRESAS = [MOCK.base.empresa, ...(MOCK.base.empresas_a_mais?.itens || [])];

// quem fez a alteração no Log (direção do Felipe, 02/12/2026): o usuário da web pelo e-mail, que não se repete (o nome
// pode repetir); o funcionário, que altera pelo app, como `matrícula - nome` (C-15), que a matrícula já faz único
export const textoDoUsuarioDoLog = (id) => (USUARIOS[id] ? (USUARIOS[id].email || USUARIOS[id].nome) : `${id} - ${PESSOAS[id]?.nome ?? ''}`);
// as opções do Usuário do Log (o chip, o Exportar e o relatório do Log): quem alterou no período, os da web pelo e-mail,
// em ordem, e depois os do app pela matrícula. O nome do usuário da web entra na busca, pra quem digita o nome
export function opcoesDoUsuarioDoLog(alteracoes, ini, fim) {
  const ids = [...new Set(alteracoes.filter((a) => (!ini || a.data_hora.slice(0, 10) >= ini) && (!fim || a.data_hora.slice(0, 10) <= fim)).map((a) => a.usuario))];
  const web = ids.filter((i) => USUARIOS[i]).sort((a, b) => textoDoUsuarioDoLog(a).localeCompare(textoDoUsuarioDoLog(b)));
  const app = ids.filter((i) => !USUARIOS[i]).sort();
  return [...web, ...app].map((i) => ({ valor: i, rotulo: textoDoUsuarioDoLog(i), tabular: !USUARIOS[i], busca: USUARIOS[i]?.nome }));
}
