// Baixar (P-07): o Exportar baixa sempre o mesmo arquivo de amostra, qualquer filtro. O PDF em tabela baixa a
// Quilometragem, o Boletim de viagem baixa o boletim e todo Excel baixa a Exportação de viagens (relatorios.json, amostras).
import { MOCK } from '../dados/mock.js';
import { tempoDoToken } from '../ds/presenca.js';

const A = MOCK.relatorios.amostras;
export function arquivoDaAmostra(relatorioId, formato) {
  if (formato === 'excel') return A.excel.arquivo;
  if (relatorioId === 'boletim-de-viagem') return A.pdf_boletim.arquivo;
  return A.pdf_tabela.arquivo;
}
export function baixa(arquivo) {
  const a = document.createElement('a');
  a.href = `/amostras/${arquivo}`;
  a.download = arquivo;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
// a espera curta do botão carregando (T12-04): o instante de uma volta do spinner, lido do token
export const esperaDeGerar = () => new Promise((r) => setTimeout(r, Math.max(tempoDoToken('--dur-spin'), 400)));
