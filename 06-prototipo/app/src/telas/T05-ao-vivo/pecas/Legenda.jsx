// A legenda do mapa (folha 11; T05-03): fechada, o botão Legenda embaixo à direita, a 40 da borda; aberta, em cima do
// próprio botão, com dois blocos e cinco grupos na ordem em que se lê o mapa. Só aparece o que está ligado nas Camadas:
// camada desligada sai da legenda (R5; 04-dados/divergencias.md, vale a camada). Abre e sai na linha do popover (180 e 120).
import { ChevronUp, ChevronDown, UserCheck, UserX } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import { usePresenca } from '../../../ds/presenca.js';
import { SETA_DO_VEICULO } from '../../../mapa/marcadores.jsx';
import { comSiglas } from '../../../ds/Sigla.jsx';

// o veículo da legenda: a miniatura do veículo do sistema (o disco claro, o aro e a seta na cor do estado)
const Veiculo = ({ cor, corDaSeta, seta = true }) => (
  <svg width="18" height="18" viewBox="-9 -9 18 18" aria-hidden="true">
    <circle r="7.4" strokeWidth="1.6" style={{ fill: 'var(--surface)', stroke: cor }} />
    {seta ? <path d={SETA_DO_VEICULO} transform="scale(0.5)" style={{ fill: corDaSeta || cor }} /> : null}
  </svg>
);
const Linha = ({ cor, largura, miolo }) => (
  <svg width="22" height="8" aria-hidden="true">{miolo ? <><path d="M3 4 H19" strokeWidth={6} strokeLinecap="round" style={{ stroke: cor }} /><path d="M3 4 H19" strokeWidth={4} strokeLinecap="round" style={{ stroke: miolo }} /></> : <path d="M2 4 H20" strokeWidth={largura} strokeLinecap="round" style={{ stroke: cor }} />}</svg>
);
const Parada = ({ fill, stroke, largura = 1.5, halo }) => (
  <svg width="20" height="20" viewBox="-10 -10 20 20" aria-hidden="true">
    {halo ? <circle r="9" fillOpacity="0.22" style={{ fill: 'var(--primary)' }} /> : null}
    <circle r="6.5" strokeWidth={largura} style={{ fill, stroke }} />
  </svg>
);
const Area = ({ cor, opacidade, traco }) => (
  <svg width="22" height="14" aria-hidden="true"><rect x="2" y="2" width="18" height="10" rx="2" fillOpacity={opacidade} strokeWidth="1.5" strokeDasharray={traco} style={{ fill: cor, stroke: cor }} /></svg>
);
const Item = ({ s, children }) => <span className="it"><span className="lgs" data-tema="claro">{s}</span>{children}</span>;

export function ConteudoDaLegenda({ camadas }) {
  const paradas = camadas['paradas-da-rota'];
  const areas = camadas['areas-de-alerta'];
  const cercas = camadas['cercas-das-uos'];
  return (
    <div className="lg">
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span className="gh">Veículo</span>
        <Item s={<Veiculo cor="var(--success)" />}>Ignição ligada</Item>
        <Item s={<Veiculo cor="var(--warning)" />}>Ignição desligada</Item>
        <Item s={<Veiculo cor="var(--neutral-dot)" />}>Sem comunicação</Item>
        <span className="gh">Funcionário</span>
        <Item s={<Icone de={UserCheck} t={14} style={{ color: 'var(--success)' }} />}>Logado no app</Item>
        <Item s={<Icone de={UserX} t={14} style={{ color: 'var(--muted-foreground)' }} />}>Sem login</Item>
        <span className="gh">Rota</span>
        <Item s={<Linha cor="var(--accent)" miolo="var(--accent-miolo)" />}>Previsto</Item>
        {/* o trecho até a 1ª entrega é realizado, sólido, desde 02/12: o Trecho ocioso pontilhado saiu da legenda */}
        <Item s={<Linha cor="var(--realizado)" largura={4} />}>Realizado</Item>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {paradas ? (
          <>
            <span className="gh">Parada</span>
            <Item s={<Parada fill="var(--success)" stroke="var(--surface)" />}>Entregue</Item>
            <Item s={<Parada fill="var(--destructive)" stroke="var(--surface)" />}>Não entregue</Item>
            <Item s={<Parada fill="var(--surface)" stroke="var(--primary)" largura={2} halo />}>Próxima</Item>
            <Item s={<Parada fill="var(--surface)" stroke="var(--muted-foreground)" largura={2} />}>Pendente</Item>
            <Item s={<Parada fill="var(--surface)" stroke="var(--destructive)" largura={2} />}>Fora da janela</Item>
          </>
        ) : null}
        {areas || cercas ? <span className="gh">Área</span> : null}
        {areas ? <Item s={<Area cor="var(--area-operacao)" opacidade={0.14} traco="4 3" />}>De operação</Item> : null}
        {areas ? <Item s={<Area cor="var(--destructive)" opacidade={0.16} />}>Proibida</Item> : null}
        {cercas ? (
          <Item s={<svg width="18" height="18" viewBox="-9 -9 18 18" aria-hidden="true"><circle r="7" fillOpacity="0.12" strokeWidth="1.5" strokeDasharray="3 2" style={{ fill: 'var(--muted-foreground)', stroke: 'var(--muted-foreground)' }} /></svg>}>{comSiglas('Cerca da UO')}</Item>
        ) : null}
      </div>
    </div>
  );
}

// no computador e no tablet: o botão e o cartão aberto em cima dele. A caixa que os nomes do mapa evitam tem 4 a mais
// à esquerda e em cima (a folga calibrada nos quadros do tablet, T05-03 e T05-06)
// no mapa baixo, aberta, ela abre ao lado da coluna de controles, pra nunca ficar por cima deles (C-35)
export default function Legenda({ aberta, aoAlternar, camadas, estilo, aoLado }) {
  const p = usePresenca(aberta);
  return (
    <div className={`t05-legenda-caixa${aoLado && p.montado ? ' ao-lado' : ''}`} data-obstaculo="" style={estilo}>
      {!aberta && !p.montado ? (
        <button type="button" className="gl t05-legenda-bt" aria-expanded="false" data-controle-do-mapa="" onClick={aoAlternar}>
          Legenda<Icone de={ChevronUp} t={14} style={{ color: 'var(--muted-foreground)' }} />
        </button>
      ) : null}
      {p.montado ? (
        <div ref={p.ref} data-estado={p.estado} className="gl t05-legenda rola so-y cam-pop para-cima" role="region" aria-label="Legenda" data-controle-do-mapa="">
          <button type="button" className="t05-legenda-cabeca" aria-expanded="true" onClick={aoAlternar}>
            Legenda<Icone de={ChevronDown} style={{ color: 'var(--muted-foreground)' }} />
          </button>
          <ConteudoDaLegenda camadas={camadas} />
        </div>
      ) : null}
    </div>
  );
}
