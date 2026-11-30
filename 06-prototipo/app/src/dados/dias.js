// Os dias da semana, uma peça só pra todo seletor e todo texto de dias (Áreas, Rotas, Parâmetros e Registros de áreas).
// A semana começa no domingo, como no calendário (D S T Q Q S S) e no índice do Date (0 é domingo): direção do Felipe,
// 01/12. O mock guarda os dias como quiser; a ordem de mostrar é esta.
export const DIAS_DA_SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
export const ROTULO_DIA = { dom: 'Dom', seg: 'Seg', ter: 'Ter', qua: 'Qua', qui: 'Qui', sex: 'Sex', sab: 'Sáb' };
export const DIA_CURTO = { dom: 'dom', seg: 'seg', ter: 'ter', qua: 'qua', qui: 'qui', sex: 'sex', sab: 'sáb' };
export const DIA_LONGO = { dom: 'domingo', seg: 'segunda', ter: 'terça', qua: 'quarta', qui: 'quinta', sex: 'sexta', sab: 'sábado' };

// o dia de uma data (o índice do Date, 0 é domingo)
export const diaDoIndice = (i) => DIAS_DA_SEMANA[i];

// os dias marcados, na ordem da semana
export const emOrdem = (dias) => DIAS_DA_SEMANA.filter((d) => (dias || []).includes(d));

// "seg a sex", "seg a sáb", "todos os dias", "sáb", "seg e qua", "seg, qua e sex": três ou mais seguidos viram o intervalo
export function textoDosDias(dias, vazio = null) {
  const d = emOrdem(dias);
  if (!d.length) return vazio;
  if (d.length === 7) return 'todos os dias';
  const idx = d.map((x) => DIAS_DA_SEMANA.indexOf(x));
  const seguidos = idx.every((v, i) => i === 0 || v === idx[i - 1] + 1);
  if (seguidos && d.length >= 3) return `${DIA_CURTO[d[0]]} a ${DIA_CURTO[d[d.length - 1]]}`;
  if (d.length === 1) return DIA_CURTO[d[0]];
  return `${d.slice(0, -1).map((x) => DIA_CURTO[x]).join(', ')} e ${DIA_CURTO[d[d.length - 1]]}`;
}
