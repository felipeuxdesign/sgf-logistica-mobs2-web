// A entrada: os tokens do design system (03-design-system/tokens.css), a Inter dos arquivos da pasta,
// as peças e o app. O palco mora noutra raiz (#palco), com os tokens e a fonte dele, e não entra na moldura (P-16).
import { createRoot } from 'react-dom/client';
import '@ds-tokens/tokens.css';
import '@recursos/fontes/inter-arquivos.css';
import './ds/pecas.css';
import './ds/app.css';
import './ds/extras.css';
import './ds/entrada.js';
import App from './App.jsx';

const p = new URLSearchParams(window.location.search);
const naMoldura = p.get('moldura') === '0';

createRoot(document.getElementById('app')).render(<App />);

if (!naMoldura) {
  import('./palco/Palco.jsx').then(({ montaPalco }) => montaPalco(document.getElementById('palco')));
} else {
  // a instância de dentro da moldura do formato: sem palco e sem aviso, só a ponte com o palco de fora
  import('./palco/ponte.js').then(({ montaPonte }) => montaPonte());
}
