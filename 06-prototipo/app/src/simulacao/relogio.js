// O relógio é fixo (P-02): quinta, 17/09/2026, 11:20, no fuso de BH. Nada lê o relógio do computador
// pra decidir o que a tela mostra: mesma entrada, mesma saída.
import { MOCK } from '../dados/mock.js';

export const HOJE = MOCK.base.dia_nominal; // '2026-09-17'
export const AGORA = MOCK.base.hora_nominal; // '11:20'

export function somaDias(iso, n) {
  const [a, m, d] = iso.split('-').map(Number);
  const x = new Date(Date.UTC(a, m - 1, d) + n * 86400000);
  return `${x.getUTCFullYear()}-${String(x.getUTCMonth() + 1).padStart(2, '0')}-${String(x.getUTCDate()).padStart(2, '0')}`;
}
export const ONTEM = somaDias(HOJE, -1);

export function diasEntre(a, b) {
  const p = (s) => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
  return Math.round((p(b) - p(a)) / 86400000);
}

// dia da semana pela data ISO (0 = domingo), calculado, sem o relógio do computador
export function diaDaSemana(iso) {
  const [a, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(a, m - 1, d)).getUTCDay();
}
export const NOMES_DIA = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
export const NOMES_MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

export const minutos = (hhmm) => { const [h, m] = String(hhmm).split(':').map(Number); return h * 60 + m; };
export const hhmm = (min) => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(Math.round(min % 60)).padStart(2, '0')}`;
