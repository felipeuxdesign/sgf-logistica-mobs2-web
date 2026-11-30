// Os marcadores e as formas do mapa (folha 11; o desenho é o dos quadros, o T05-02 tem quase todos). Tudo em coordenadas
// da base; o marcador e o traço mantêm o tamanho na tela em qualquer zoom (NoPonto e usePx). Cores pelo papel (lei P2:
// primary é o realizado e a ação, accent é só o previsto).
import { NoPonto, usePx } from './Mapa.jsx';
import { caminhoReto } from './geometria.js';

const COR_STATUS = {
  ok: 'var(--success)', erro: 'var(--destructive)', alerta: 'var(--warning)', info: 'var(--info)', neutro: 'var(--neutral-dot)',
  primary: 'var(--primary)', accent: 'var(--accent)',
};
const st = (o) => ({ style: o });

// a UO: o círculo tracejado da cerca (r 42 na base) e o marcador de 28 com o armazém; o nome embaixo, com o halo da terra.
// O marcador é neutro, na cor da cerca, com o armazém e o contorno brancos, como o marcador de lugar do Google (02/12: no
// mapa claro, o quadrado no foreground virava um bloco preto).
// Uma peça só em todas as telas com mapa (direção do Felipe, 30/11: o mesmo objeto, o mesmo desenho); cada tela embrulha o
// desenho com o que é dela (o clique, a dica, o alvo de toque)
export const ARMAZEM = ['M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z', 'M6 18h12', 'M6 14h12'];
export const HALO_DO_NOME = { stroke: 'var(--map-land)', strokeWidth: 3.5, strokeLinejoin: 'round', paintOrder: 'stroke' };
// a cerca da UO: neutra (V12): não é ação nem plano, então não usa o lima nem o roxo do previsto
export function CercaDaUo({ x, y, raio = 42 }) {
  const px = usePx();
  return <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r={raio} fillOpacity="0.08" strokeWidth={px(1.5)} strokeDasharray={`${px(5)} ${px(4)}`} {...st({ fill: 'var(--muted-foreground)', stroke: 'var(--muted-foreground)' })} />;
}
export function DesenhoDaUo({ nome, nomeCor = 'var(--foreground)' }) {
  return (
    <>
      <rect x="-14" y="-14" width="28" height="28" rx="8" strokeWidth="2" {...st({ fill: 'var(--muted-foreground)', stroke: 'var(--surface)' })} />
      <g transform="translate(-8,-8) scale(0.667)" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...st({ stroke: 'var(--surface)' })}>
        {ARMAZEM.map((d) => <path key={d} d={d} />)}
        <rect width="12" height="12" x="6" y="10" />
      </g>
      {nome ? <text y="32" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" {...st({ fill: nomeCor, ...HALO_DO_NOME })}>{nome}</text> : null}
    </>
  );
}
export function Uo({ x, y, nome, cerca = true, raio = 42, aoClicar, rotulo, nomeCor = 'var(--foreground)' }) {
  return (
    <>
      {cerca ? <CercaDaUo x={x} y={y} raio={raio} /> : null}
      <NoPonto x={x} y={y} data-alvo-do-mapa={aoClicar ? '' : undefined} onClick={aoClicar} role={aoClicar ? 'button' : undefined} aria-label={aoClicar ? rotulo || nome : undefined} tabIndex={aoClicar ? 0 : undefined} style={aoClicar ? { cursor: 'pointer' } : undefined}>
        <DesenhoDaUo nome={nome} nomeCor={nomeCor} />
      </NoPonto>
    </>
  );
}

// a rodela do posicionamento (Replay e Controle de passagem, a mesma): o círculo de 7,25 com a seta da direção, nos
// tokens da rodela (no claro, --surface com o traço e a seta em --neutral-dot); marcada (o popup aberto), clara com o halo
export const SETA_DA_RODELA = 'M0 -4.4 L3.1 2.9 L0 1.1 L-3.1 2.9 Z';
export function DesenhoDaRodela({ rumo, marcada = false }) {
  return (
    <>
      {marcada ? <circle r="12.5" fillOpacity="0.22" {...st({ fill: 'var(--foreground)' })} /> : null}
      <circle r="7.25" strokeWidth="1.5" {...st(marcada ? { fill: 'var(--foreground)', stroke: 'var(--primary-foreground)' } : { fill: 'var(--rodela-fundo)', stroke: 'var(--rodela-borda)' })} />
      {rumo != null ? <path d={SETA_DA_RODELA} transform={`rotate(${Math.round(rumo)})`} {...st({ fill: marcada ? 'var(--primary-foreground)' : 'var(--rodela-seta)' })} /> : null}
    </>
  );
}

// o veículo do sistema (direção do Felipe, 30/11: o desenho do Replay em todas as telas): o disco em --surface com o aro
// de 3 na cor (o estado no Ao vivo, na viagem e no episódio; a série no Replay), a seta da direção na cor (o parado,
// com a ignição desligada, leva a seta em --neutral-dot), o contorno fino em --border-strong e, em foco, o anel duplo
// (--surface e --primary), que entra em --dur-base e sai em --dur-fast. Sem direção (sem comunicação), só o disco
export const SETA_DO_VEICULO = 'M0 -9 L5.9 6.4 L0 2.8 L-5.9 6.4 Z';
export function DesenhoDoVeiculo({ cor, corDaSeta, rumo, foco = false }) {
  return (
    <>
      <g className={`vei-anel${foco ? ' on' : ''}`}>
        <circle r="17.6" fill="none" strokeWidth="2" {...st({ stroke: 'var(--surface)' })} />
        <circle r="19.6" fill="none" strokeWidth="2" {...st({ stroke: 'var(--primary)' })} />
      </g>
      <circle r="16.5" fill="none" strokeWidth="1" {...st({ stroke: 'var(--border-strong)' })} />
      <circle r="14.8" strokeWidth="3" {...st({ fill: 'var(--surface)', stroke: cor })} />
      {rumo != null ? <path d={SETA_DO_VEICULO} transform={`rotate(${Math.round(rumo)})`} {...st({ fill: corDaSeta || cor })} /> : null}
    </>
  );
}
// o selo de alerta no canto de cima à direita do veículo
export function SeloDoVeiculo() {
  return (
    <g transform="translate(12,-12)">
      <circle r="7" strokeWidth="2" {...st({ fill: 'var(--destructive)', stroke: 'var(--surface)' })} />
      <path d="M0 -3 V0.5 M0 3 V3.2" strokeWidth="2" strokeLinecap="round" {...st({ stroke: 'var(--primary-foreground)' })} />
    </g>
  );
}

export function Veiculo({ x, y, estado = 'ok', direcao, preso = false, alerta = false, cor, aoClicar, rotulo, foco }) {
  const c = cor || COR_STATUS[estado] || estado;
  return (
    <NoPonto x={x} y={y} data-alvo-do-mapa={aoClicar ? '' : undefined} onClick={aoClicar} role={aoClicar ? 'button' : undefined}
      aria-label={aoClicar ? rotulo : undefined} tabIndex={aoClicar ? 0 : undefined} onKeyDown={aoClicar ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aoClicar(e); } } : undefined}
      style={aoClicar ? { cursor: 'pointer' } : undefined} data-foco={foco ? '' : undefined}>
      <DesenhoDoVeiculo cor={c} rumo={direcao} foco={preso} />
      {alerta ? <SeloDoVeiculo /> : null}
    </NoPonto>
  );
}

// a parada numerada do sistema (folha 11; direção do Felipe, 30/11: uma peça só em todas as telas). O disco de 24 com o
// número em 12, peso 700: pendente, o anel de 2 em --muted-foreground; a próxima, o anel em primary com o halo de 34 a 18%;
// fora da janela, o anel e o número em destructive; feita, cheia em success (entregue) ou destructive (não entregue), com
// o contorno em --surface; destacada (a que se arrasta na edição), cheia em primary
const NUM = { textAnchor: 'middle', fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 700 };
export function DesenhoDaParada({ n, estado = 'pendente' }) {
  if (estado === 'proxima') {
    return (
      <>
        <circle r="17" fillOpacity="0.18" {...st({ fill: 'var(--primary)' })} />
        <circle r="12" strokeWidth="2" {...st({ fill: 'var(--surface)', stroke: 'var(--primary)' })} />
        <text y="4" {...NUM} {...st({ fill: 'var(--foreground)' })}>{n}</text>
      </>
    );
  }
  if (estado === 'pendente' || estado === 'janela') {
    const erro = estado === 'janela';
    return (
      <>
        <circle r="12" strokeWidth="2" {...st({ fill: 'var(--surface)', stroke: erro ? 'var(--destructive)' : 'var(--muted-foreground)' })} />
        <text y="4" {...NUM} {...st({ fill: erro ? 'var(--destructive-fg)' : 'var(--foreground)' })}>{n}</text>
      </>
    );
  }
  const cheio = estado === 'nao_entregue' ? 'var(--destructive)' : estado === 'destacado' ? 'var(--primary)' : 'var(--success)';
  return (
    <>
      <circle r="12" strokeWidth="2" {...st({ fill: cheio, stroke: 'var(--surface)' })} />
      <text y="4.5" {...NUM} {...st({ fill: 'var(--primary-foreground)' })}>{n}</text>
    </>
  );
}
// a parada com o lugar no mapa e o clique; estado: ok (entregue), erro (não entregue) ou, com pendente, o anel
export function Parada({ x, y, n, estado = 'ok', proxima = false, pendente = false, aoClicar, rotulo }) {
  const alvo = aoClicar ? { 'data-alvo-do-mapa': '', onClick: aoClicar, role: 'button', 'aria-label': rotulo, tabIndex: 0, style: { cursor: 'pointer' } } : {};
  const e = proxima ? 'proxima' : pendente ? (estado === 'erro' ? 'janela' : 'pendente') : estado === 'erro' ? 'nao_entregue' : 'entregue';
  return <NoPonto x={x} y={y} {...alvo}><DesenhoDaParada n={n} estado={e} /></NoPonto>;
}

// o agrupamento de veículos (r 16 em primary, com o halo e a conta)
export function Agrupamento({ x, y, n, aoClicar, rotulo }) {
  return (
    <NoPonto x={x} y={y} data-alvo-do-mapa={aoClicar ? '' : undefined} onClick={aoClicar} role={aoClicar ? 'button' : undefined} aria-label={aoClicar ? rotulo : undefined} tabIndex={aoClicar ? 0 : undefined}>
      <circle r="22" opacity="0.25" {...st({ fill: 'var(--primary)' })} />
      <circle r="16" strokeWidth="3" {...st({ fill: 'var(--primary)', stroke: 'var(--surface)' })} />
      <text y="4.5" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="700" {...st({ fill: 'var(--primary-foreground)' })}>{n}</text>
    </NoPonto>
  );
}

// a área: operação em info a 14% com contorno 2 tracejado 8/5; proibida em destructive a 16% com contorno 2 contínuo;
// marcada, 24% e contorno 3; rascunho, 6% com o pontilhado 1,5/5 (folhas 11, 12 e 15)
export function Area({ uso = 'proibida', pontos, centro, raio, marcada = false, rascunho = false, apagada = false, aoClicar, rotulo, d, obstaculo = true }) {
  const px = usePx();
  const c = uso === 'operacao' ? 'var(--area-operacao)' : 'var(--destructive)';
  const op = rascunho ? 0.06 : marcada ? 0.24 : uso === 'operacao' ? 0.14 : 0.16;
  const traco = rascunho ? { strokeWidth: px(1.75), strokeDasharray: `${px(1.5)} ${px(5)}`, strokeLinecap: 'round' } : uso === 'operacao' ? { strokeWidth: px(marcada ? 3 : 2), strokeDasharray: `${px(8)} ${px(5)}` } : { strokeWidth: px(marcada ? 3 : 2) };
  const comum = { fillOpacity: op, strokeLinejoin: 'round', ...traco, style: { fill: c, stroke: c, opacity: apagada ? 0.35 : undefined, cursor: aoClicar ? 'pointer' : undefined } };
  const alvo = aoClicar ? { 'data-alvo-do-mapa': '', onClick: aoClicar, role: 'button', 'aria-label': rotulo, tabIndex: 0 } : {};
  const obs = obstaculo ? { 'data-obstaculo': '' } : {};
  if (centro && raio != null) return <circle cx={centro[0].toFixed(1)} cy={centro[1].toFixed(1)} r={raio.toFixed(1)} {...comum} {...alvo} {...obs} />;
  return <path d={d || caminhoReto(pontos, true)} {...comum} {...alvo} {...obs} />;
}

// a rota: o previsto contínuo e claro, como as rotas alternativas do Google (C-231): a borda de 1 em accent e o miolo de 4 em
// accent-miolo, o accent diluído na terra do mapa (6 ao todo), por baixo; o realizado contínuo na cor do ativo (--realizado, o verde
// da series-1) (4) sobre o contorno na cor do fundo (8 a 55%), claro no mapa, por cima. O trecho até a 1ª entrega (km ocioso) é realizado
export function Previsto({ d, pontos }) {
  const px = usePx(); const dd = d || caminhoReto(pontos); const comum = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
  return <><path d={dd} {...comum} strokeWidth={px(6)} style={{ stroke: 'var(--accent)' }} /><path d={dd} {...comum} strokeWidth={px(4)} style={{ stroke: 'var(--accent-miolo)' }} /></>;
}
// `apagado`: o trecho que o veículo ainda vai fazer no período (o Replay, C-223), a 40%. `base`: por baixo, uma linha opaca na cor do chão
// do mapa, na largura da linha (o apagado, sem `base`) ou na do previsto (6, nas telas que desenham os dois), que o contorno a 55% não esconde: o que
// está embaixo não aparece através dele, e o realizado sempre cobre o previsto (sem a base, o previsto pareceria por cima do trecho)
export function Realizado({ d, pontos, cor = 'var(--realizado)', largura = 4, contorno = null, apagado = false, base = null }) {
  const px = usePx(); const chao = base ?? (apagado ? largura : 0);
  const dd = d || caminhoReto(pontos);
  const linha = (
    <>
      <path d={dd} fill="none" strokeOpacity="0.55" strokeWidth={px(contorno ?? largura * 2)} strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--background)' }} />
      <path d={dd} fill="none" strokeWidth={px(largura)} strokeLinecap="round" strokeLinejoin="round" style={{ stroke: cor }} />
    </>
  );
  if (!chao) return linha;
  return (
    <>
      <path d={dd} fill="none" strokeWidth={px(chao)} strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--map-land)' }} />
      {apagado ? <g className="realizado-apagado">{linha}</g> : linha}
    </>
  );
}

// a etiqueta da área no mapa: a pílula de 22 em surface com o contorno border e o nome na cor do uso
export function EtiquetaDeArea({ x, y, largura, texto, uso = 'proibida', rascunho = false }) {
  const cor = rascunho ? 'var(--muted-foreground)' : uso === 'operacao' ? 'var(--area-operacao)' : 'var(--destructive-fg)';
  return (
    <NoPonto x={x} y={y}>
      <rect x={(-largura / 2).toFixed(1)} y="-15" width={largura.toFixed(1)} height="22" rx="11" style={{ fill: 'var(--surface)', stroke: 'var(--border)' }} />
      <text y="0" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" style={{ fill: cor, fontVariantNumeric: 'tabular-nums' }}>{texto}</text>
    </NoPonto>
  );
}
