// A coluna de zoom das Áreas: o ZoomDoMapa (mapa/ControlesDoMapa.jsx, C-228: o mais, o menos e a mira, no vidro, a 16 da
// borda), com a caixa que os nomes do mapa evitam calibrada nos quadros (testes/obstaculos.mjs): meio pixel mais curta
// embaixo, pra o SANTA EFIGÊNIA do T01-07 do tablet ficar, como o gerador do canvas pôs.
import { ZoomDoMapa } from '../../../mapa/ControlesDoMapa.jsx';

export default function ColunaDeZoom({ aoCentralizar }) {
  return (
    <ZoomDoMapa aoCentralizar={aoCentralizar} obstaculo={false} estilo={{ position: 'absolute', right: 16, top: 16 }}>
      <span data-obstaculo="" aria-hidden="true" className="t01-zoom-folga" />
    </ZoomDoMapa>
  );
}
