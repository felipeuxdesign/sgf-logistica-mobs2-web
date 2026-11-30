// De onde veio a última entrada: o teclado ou o ponteiro (02/12). Fica no <html> como data-entrada, e o CSS só pinta o
// cursor do teclado das listas (o .hv das listas de escolha) quando ela é o teclado: aberta com o mouse, a lista mostra
// só o escolhido e o hover de verdade, sem parecer que o mouse já está em cima de um item. Como o :focus-visible do
// navegador, mas pras listas que andam com aria-activedescendant, sem o foco sair do campo.
const raiz = typeof document !== 'undefined' ? document.documentElement : null;
const poe = (v) => { if (raiz && raiz.dataset.entrada !== v) raiz.dataset.entrada = v; };
if (raiz) {
  poe('ponteiro');
  window.addEventListener('keydown', (e) => { if (!['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) poe('teclado'); }, true);
  window.addEventListener('pointerdown', () => poe('ponteiro'), true);
  window.addEventListener('pointermove', () => poe('ponteiro'), true);
}
