// A ponte da instância de dentro da moldura do formato (06-prototipo/palco.md, O formato): ela não tem palco nem aviso
// (moldura=0); repassa o comando Espaço + Enter pro palco de fora, conta pra ele quando o endereço muda e recebe dele
// as escolhas do painel (tela, referência, tema, movimento), sem recarregar a tela.
const ehCampo = (el) => !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

export function montaPonte() {
  if (window.parent === window) return;
  const origem = window.location.origin;
  let aplicando = false;
  const conta = () => { if (!aplicando) window.parent.postMessage({ tipo: 'palco:endereco', caminho: window.location.pathname, busca: window.location.search }, origem); };
  for (const m of ['pushState', 'replaceState']) {
    const orig = window.history[m];
    window.history[m] = function trocado(...args) { const r = orig.apply(this, args); conta(); return r; };
  }
  window.addEventListener('popstate', conta);
  // as escolhas do painel chegam por mensagem: o roteador do app escuta o popstate
  window.addEventListener('message', (e) => {
    if (e.origin !== origem || e.data?.tipo !== 'palco:ir') return;
    const alvo = new URL(e.data.endereco, origem);
    if (alvo.pathname + alvo.search === window.location.pathname + window.location.search) return;
    aplicando = true;
    window.history.pushState({ usr: null, key: Math.random().toString(36).slice(2, 10), idx: (window.history.state?.idx ?? 0) + 1 }, '', alvo.pathname + alvo.search);
    window.dispatchEvent(new PopStateEvent('popstate', { state: window.history.state }));
    aplicando = false;
  });
  // o comando
  let espaco = false;
  window.addEventListener('keydown', (e) => {
    if ((e.key === ' ' || e.code === 'Space') && !ehCampo(e.target)) { espaco = true; return; }
    if (e.key === 'Enter' && espaco) { e.preventDefault(); e.stopPropagation(); window.parent.postMessage({ tipo: 'palco:alternar' }, origem); }
  }, true);
  window.addEventListener('keyup', (e) => { if (e.key === ' ' || e.code === 'Space') espaco = false; }, true);
}
