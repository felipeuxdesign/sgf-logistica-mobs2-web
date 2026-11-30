// O tema (P-11) e a chave do movimento do palco (P-17): os dois só trocam valores na raiz do app.
// O tema troca o data-tema e desliga as transições por um quadro (movimento.md, No código, 7).
// O movimento troca o valor dos tokens de duração: Lento multiplica por 10, Desligado zera (palco.md).

const raiz = () => document.documentElement;

export function aplicaTema(tema) {
  const r = raiz();
  const novo = tema === 'claro' ? 'claro' : null;
  const atual = r.getAttribute('data-tema');
  if ((atual || null) === novo) return;
  r.classList.add('sem-transicao');
  if (novo) r.setAttribute('data-tema', novo); else r.removeAttribute('data-tema');
  // dois quadros: o primeiro pinta com o tema novo sem transição, o segundo devolve as transições
  requestAnimationFrame(() => requestAnimationFrame(() => r.classList.remove('sem-transicao')));
}

// os tokens que a chave mexe; a espera da dica entra no Lento, e os 4 s do toast nunca mudam (são leitura)
const DURACOES = ['--dur-fast', '--dur-base', '--dur-slow', '--dur-marker'];
const LENTO_TAMBEM = ['--delay-tip'];
let base = null;
function leBase() {
  if (base) return base;
  const r = raiz();
  const guardado = r.style.cssText;
  for (const t of [...DURACOES, ...LENTO_TAMBEM]) r.style.removeProperty(t);
  const cs = getComputedStyle(r);
  base = Object.fromEntries([...DURACOES, ...LENTO_TAMBEM].map((t) => [t, cs.getPropertyValue(t).trim()]));
  r.style.cssText = guardado;
  return base;
}
const ms = (v) => (v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000);

export function aplicaMovimento(modo) {
  const b = leBase();
  const r = raiz();
  for (const t of [...DURACOES, ...LENTO_TAMBEM]) r.style.removeProperty(t);
  r.setAttribute('data-movimento', modo || 'normal');
  if (modo === 'lento') {
    for (const t of [...DURACOES, ...LENTO_TAMBEM]) r.style.setProperty(t, `${ms(b[t]) * 10}ms`);
  } else if (modo === 'desligado') {
    for (const t of DURACOES) r.style.setProperty(t, '0ms');
  }
}
