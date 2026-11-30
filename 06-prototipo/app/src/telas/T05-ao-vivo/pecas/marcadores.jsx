// Os marcadores do Ao vivo, com o desenho dos quadros (T05-01 e T05-02; folha 11) e o que a tela tem de próprio:
// o nome do veículo em cima (camada Nomes dos veículos), o véu claro no mouse em cima, o halo do ativo em foco, o selo
// de alerta com a dica, o agrupamento que aproxima e a parada que abre o cartão. O veículo desliza até a posição nova
// em --dur-marker, linear, e gira pro rumo novo (P-09, movimento.md · Mapa · Veículo); com reduzir movimento, pula.
// Cada marcador é alcançável por Tab (09-interacao/mapa.md) e tem 44 de toque com pointer: coarse, por um círculo
// transparente fora do grupo que os nomes do mapa medem (o desenho e os nomes não mudam).
import { useMapa } from '../../../mapa/Mapa.jsx';
import { useDica } from '../../../ds/Dica.jsx';
import { COR_DO_ESTADO } from '../dados.js';
import { DesenhoDoVeiculo, DesenhoDaParada, CercaDaUo as Cerca, DesenhoDaUo, HALO_DO_NOME } from '../../../mapa/marcadores.jsx';

const st = (o) => ({ style: o });
const TEXTO = { fontFamily: 'Inter, sans-serif', fontSize: 12 };
const f1 = (v) => v.toFixed(1);
const escala = (z) => (Math.abs(z - 1) < 1e-6 ? undefined : `scale(${(1 / z).toFixed(4)})`);
const tecla = (fn) => (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); fn(e); } };

// a UO: a cerca (r 42 na base, não é obstáculo dos nomes) e o marcador de 28 com o armazém e o nome embaixo, com halo
// (a peça comum de src/mapa/marcadores.jsx)
export const CercaDaUo = Cerca;
export function MarcadorDaUo({ x, y, nome, aoClicar, rotulo, dica }) {
  const { z } = useMapa();
  const d = useDica(dica || '');
  return (
    <g transform={`translate(${f1(x)},${f1(y)})`} className="t05-alvo-mapa" data-alvo-do-mapa="" role="button" tabIndex={0} aria-label={rotulo}
      onClick={aoClicar} onKeyDown={tecla(aoClicar)} {...d}>
      <g transform={escala(z)}>
        <circle className="t05-toque" r="22" />
        <g data-obstaculo="">
          <DesenhoDaUo nome={nome} />
        </g>
        <rect className="t05-anel" x="-18" y="-18" width="36" height="36" rx="11" />
      </g>
    </g>
  );
}


// o veículo: 26 na cor do estado, a seta da direção (graus, 0 pra cima), o selo de alerta no canto e o código em cima
export function MarcadorDoVeiculo({ cod, x, y, estado, direcao, halo, selo, nome, aoClicar, aoClicarSelo, rotulo, dicaSelo, dicaDoCodigo }) {
  const { z } = useMapa();
  const cor = COR_DO_ESTADO[estado] || COR_DO_ESTADO.neutro;
  const dCod = useDica(dicaDoCodigo || '');
  const dSelo = useDica(dicaSelo || '');
  return (
    <g className="t05-vei" style={{ transform: `translate(${f1(x)}px, ${f1(y)}px)` }} data-cod={cod}>
      <g transform={escala(z)} className="t05-alvo-mapa" data-alvo-do-mapa="" role="button" tabIndex={0} aria-label={rotulo}
        onClick={aoClicar} onKeyDown={tecla(aoClicar)} {...dCod}>
        <circle className="t05-toque" r="22" />
        <g data-obstaculo="">
          <circle className="t05-veu" r="21" fillOpacity="0.10" {...st({ fill: 'var(--foreground)' })} />
          <DesenhoDoVeiculo cor={cor} rumo={direcao} foco={halo} />
          {selo ? (
            <g transform="translate(12,-12)" onClick={aoClicarSelo ? (e) => { e.stopPropagation(); aoClicarSelo(e); } : undefined} {...dSelo}>
              <circle r="7" strokeWidth="2" {...st({ fill: 'var(--destructive)', stroke: 'var(--surface)' })} />
              <path d="M0 -3 V0.5 M0 3 V3.2" strokeWidth="2" strokeLinecap="round" {...st({ stroke: 'var(--primary-foreground)' })} />
            </g>
          ) : null}
          {nome ? <text y={halo ? -27 : -21} className={`t05-nome${halo ? ' alto' : ''}`} textAnchor="middle" fontWeight="600" {...TEXTO} style={{ fill: 'var(--foreground)', ...HALO_DO_NOME }}>{cod}</text> : null}
        </g>
        {/* o foco do teclado: o anel de 2 com folga de 2 por fora do anel da seleção (r 19,6), o mesmo no veículo escolhido ou
            não, pra o foco nunca parecer seleção; o código sobe pra dar lugar a ele, como sobe pro anel (04/12) */}
        <circle className="t05-anel" r="23.6" />
      </g>
    </g>
  );
}

// o agrupamento: os veículos juntos viram um círculo em primary com a conta (folha 11); abre ao aproximar e, com os que
// dividem o mesmo ponto (o pátio), abre em roda em volta dele (R11): aí ele diz se está aberto (aria-expanded)
export function MarcadorDoAgrupamento({ x, y, n, aoClicar, rotulo, dica, aberto }) {
  const { z } = useMapa();
  const d = useDica(dica || '');
  return (
    <g transform={`translate(${f1(x)},${f1(y)})`} className="t05-alvo-mapa" data-alvo-do-mapa="" role="button" tabIndex={0} aria-label={rotulo}
      aria-expanded={aberto} onClick={aoClicar} onKeyDown={tecla(aoClicar)} {...d}>
      <g transform={escala(z)}>
        <circle className="t05-toque" r="22" />
        <g data-obstaculo="">
          <circle r="22" opacity="0.25" {...st({ fill: 'var(--primary)' })} />
          <circle r="16" strokeWidth="3" {...st({ fill: 'var(--primary)', stroke: 'var(--surface)' })} />
          <text y="4.5" textAnchor="middle" fontWeight="700" {...TEXTO} style={{ fill: 'var(--primary-foreground)' }}>{n}</text>
        </g>
        <circle className="t05-anel" r="25" />
      </g>
    </g>
  );
}

// a parada numerada: entregue (success), não entregue (destructive), a próxima (anel em primary com o halo), fora da
// janela (anel e número em destructive) e pendente (anel em muted)
export function MarcadorDaParada({ x, y, n, estado, aoClicar, rotulo, dica }) {
  const { z } = useMapa();
  const d = useDica(dica || '');
  // a parada do sistema (DesenhoDaParada): janela é a fora da janela, erro é a não entregue
  const corpo = <DesenhoDaParada n={n} estado={estado === 'erro' ? 'nao_entregue' : estado === 'ok' ? 'entregue' : estado} />;
  return (
    <g transform={`translate(${f1(x)},${f1(y)})`} className="t05-alvo-mapa" data-alvo-do-mapa="" role="button" tabIndex={0} aria-label={rotulo}
      onClick={aoClicar} onKeyDown={tecla(aoClicar)} {...d}>
      <g transform={escala(z)}>
        <circle className="t05-toque" r="22" />
        <g data-obstaculo="">{corpo}</g>
        <circle className="t05-anel" r="16" />
      </g>
    </g>
  );
}
