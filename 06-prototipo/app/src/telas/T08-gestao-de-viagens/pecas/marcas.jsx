// As marcas do mapa da viagem (folha 11), com o desenho dos quadros da T08: a cerca e a UO com o nome (com o halo da cor
// do mapa, como o quadro), a parada no estado dela e o veículo com o selo de alerta e o código. O marcador não cresce
// com o zoom (NoPonto); a caixa que os nomes evitam é só o desenho (data-obstaculo na marca), e o alvo de toque de 44
// fica num círculo transparente por baixo, fora da caixa, pra o toque não mudar onde os nomes caem.
import { DesenhoDoVeiculo, SeloDoVeiculo, DesenhoDaParada, CercaDaUo as Cerca, DesenhoDaUo, HALO_DO_NOME as HALO } from '../../../mapa/marcadores.jsx';
import { NoPonto } from '../../../mapa/Mapa.jsx';
import { useDica } from '../../../ds/Dica.jsx';
import { useGlobal } from '../../../estado/global.jsx';

const st = (o) => ({ style: o });
const semRef = (d) => { const { ref, ...resto } = d; return resto; }; // eslint-disable-line no-unused-vars

// a cerca da UO: primary a 8%, contorno de 1,5 tracejado 5/4, r 42 na base (folha 11, Lugares e pinos), a peça comum
export const CercaDaUo = Cerca;

// a UO: 28 em foreground com o armazém; o nome embaixo, com o halo; a dica com o nome (09-interacao/mapa.md)
export function MarcaUo({ x, y, nome }) {
  const { toque } = useGlobal();
  const dica = semRef(useDica(nome));
  return (
    <NoPonto x={x} y={y} obstaculo={false} role="img" aria-label={nome} tabIndex={0} {...dica}>
      {toque ? <circle r="22" fill="transparent" /> : null}
      <g data-obstaculo="">
        <DesenhoDaUo nome={nome} />
      </g>
    </NoPonto>
  );
}

// a parada numerada (r 12): entregue em success, não entregue em destructive, a próxima com o anel primary e o halo,
// a que passa da janela com o anel destructive, a pendente com o anel neutro (folha 11)
export function MarcaParada({ x, y, n, status, rotulo, aoClicar }) {
  const { toque } = useGlobal();
  const dica = semRef(useDica(rotulo));
  const alvo = aoClicar ? {
    'data-alvo-do-mapa': '', role: 'button', tabIndex: 0, 'aria-label': rotulo, style: { cursor: 'pointer' }, onClick: (e) => { e.stopPropagation(); aoClicar(e); },
    onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aoClicar(e); } },
  } : { role: 'img', tabIndex: 0, 'aria-label': rotulo };
  // a parada do sistema (DesenhoDaParada), com os status da viagem
  const desenho = <DesenhoDaParada n={n} estado={status === 'fora_da_janela' ? 'janela' : status === 'nao_entregue' ? 'nao_entregue' : status === 'proxima' || status === 'pendente' ? status : 'entregue'} />;
  return (
    <NoPonto x={x} y={y} obstaculo={false} {...alvo} {...dica}>
      {toque ? <circle r="22" fill="transparent" /> : null}
      <g data-obstaculo="">{desenho}</g>
    </NoPonto>
  );
}

// o veículo da viagem: o círculo de 13 em success (ignição ligada) com a seta do rumo, o halo de quem está escolhido,
// o selo de alerta quando tem alerta não tratado (C-24) e o código em cima, com o halo; só a dica, sem cartão (D 28/11)
export function MarcaVeiculo({ x, y, rumo, alerta, codigo, rotulo }) {
  const dica = semRef(useDica(rotulo));
  return (
    <NoPonto x={x} y={y} obstaculo={false} role="img" tabIndex={0} aria-label={rotulo} {...dica}>
      <g data-obstaculo="">
        <DesenhoDoVeiculo cor="var(--success)" rumo={rumo} foco />
        {alerta ? <SeloDoVeiculo /> : null}
        <text y="-27" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" {...st({ fill: 'var(--foreground)', ...HALO })}>{codigo}</text>
      </g>
    </NoPonto>
  );
}
