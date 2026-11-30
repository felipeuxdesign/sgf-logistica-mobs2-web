// Os controles do mapa no modelo do M2 (C-226): o cartão Camadas, com as chaves e o recolher; o Mapa | Satélite; o zoom
// com o mais e o menos; o botão do mapa (Centralizar, Tela cheia, Camadas, Painel do CD); e, no celular, a folha de
// Camadas com o tipo de mapa em cima. Uma peça só pra todo mapa (direção do Felipe, 30/11, piloto 33: "a parte de camadas
// tem que ser igual à do Replay, não pode divergir"; e 02/12, C-228: o zoom e o botão do mapa, que eram cópias por tela,
// viraram estas). Cada tela diz as camadas dela e onde cada peça fica; o desenho, as chaves e o comportamento são os mesmos.
import { Fragment } from 'react';
import { ChevronDown, ChevronUp, Plus, Minus, Crosshair } from 'lucide-react';
import Icone from '../ds/Icone.jsx';
import { useDica } from '../ds/Dica.jsx';
import { Interruptor, Alternador } from '../ds/Campos.jsx';
import { useMapa, DEGRAUS } from './Mapa.jsx';

export const DEPOIS = 'Disponível na próxima versão';
// o Satélite fica pra próxima versão (P-14): a opção aparece apagada, com a dica
export const OPCOES_DO_TIPO = [{ valor: 'mapa', rotulo: 'Mapa' }, { valor: 'satelite', rotulo: 'Satélite', bloqueado: DEPOIS }];

// uma linha: o nome e a chave à direita; a camada que fica pra depois (o Trânsito do Ao vivo) apaga a chave, com a dica
function LinhaDaCamada({ c, ligada, aoMudar }) {
  return (
    <label className="camadas-mapa-linha">
      <span>{c.rotulo}</span>
      <Interruptor ligado={ligada} rotulo={c.rotulo} aoMudar={(v) => aoMudar(c.id, v)} desligado={!!c.bloqueada} dica={c.bloqueada ? DEPOIS : undefined} />
    </label>
  );
}

// o cartão Camadas: o título em versal com a seta recolhe e abre; `itens` são [{ id, rotulo, sep, bloqueada }], e `sep` põe a
// linha antes do item
export function PainelDeCamadas({ itens, camadas, aoMudar, aberto, aoAlternar, classe = '', estilo }) {
  return (
    <div className={`gl camadas-mapa ${classe}`.trim()} style={estilo} role="group" aria-label="Camadas" data-controle-do-mapa data-obstaculo>
      <button type="button" className="camadas-mapa-tit" aria-expanded={aberto} onClick={aoAlternar}>
        Camadas<Icone de={aberto ? ChevronUp : ChevronDown} t={14} />
      </button>
      {aberto ? itens.map((c) => (
        <Fragment key={c.id}>
          {c.sep ? <div className="msep" style={{ margin: '0 -12px' }} /> : null}
          <LinhaDaCamada c={c} ligada={!!camadas[c.id]} aoMudar={aoMudar} />
        </Fragment>
      )) : null}
    </div>
  );
}

// o Mapa | Satélite, num vidro próprio ao lado do zoom
export function TipoDeMapa({ classe = '' }) {
  return (
    <div className={`gl tipo-mapa ${classe}`.trim()} data-controle-do-mapa data-obstaculo>
      <Alternador rotulo="Tipo de mapa" colunas={false} valor="mapa" aoMudar={() => {}} opcoes={OPCOES_DO_TIPO} />
    </div>
  );
}

// o zoom, o único do sistema (C-228): o mais e o menos, como o Google Maps e o Apple Maps; no zoom máximo e no mínimo, o
// botão apaga e a dica diz por quê. Com `aoCentralizar`, a mira vem embaixo deles, na mesma caixa, em todo mapa que centraliza
// (o Ao vivo e o Replay no computador também: o mesmo zoom em toda tela). O vidro é a
// caixa que os nomes do mapa evitam; a tela que calibrou outra caixa nos quadros (as Áreas, o Controle de passagem) passa
// `obstaculo={false}` e, se for o caso, põe a dela nos `children`
export function ZoomDoMapa({ classe = '', aoCentralizar, estilo, comControle = true, obstaculo = true, children }) {
  const m = useMapa();
  const dCentro = useDica('Centralizar');
  const noMax = m.cam.z >= DEGRAUS[DEGRAUS.length - 1] - 1e-3;
  const noMin = m.cam.z <= DEGRAUS[0] + 1e-3;
  const dMais = useDica(noMax ? 'Este é o zoom máximo' : 'Aproximar');
  const dMenos = useDica(noMin ? 'Este é o zoom mínimo' : 'Afastar');
  return (
    <div className={`gl ${classe}`.trim()} style={estilo} data-controle-do-mapa={comControle ? '' : undefined} data-obstaculo={obstaculo ? '' : undefined}>
      {children}
      <div className="gz">
        <button type="button" aria-label="Aproximar" aria-disabled={noMax || undefined} onClick={() => { if (!noMax) m.degrau(1); }} {...dMais}><Icone de={Plus} /></button>
        <button type="button" aria-label="Afastar" aria-disabled={noMin || undefined} onClick={() => { if (!noMin) m.degrau(-1); }} {...dMenos}><Icone de={Minus} /></button>
        {aoCentralizar ? <button type="button" aria-label="Centralizar" onClick={aoCentralizar} {...dCentro}><Icone de={Crosshair} /></button> : null}
      </div>
    </div>
  );
}

// o botão do mapa (C-228; uma peça só pro Ao vivo e pro Replay, com o mesmo hover e o mesmo alvo de toque): o
// vidro de 38 com o ícone de 16, a dica com o nome. `aceso` enquanto o que ele abre está aberto: o ícone e a borda na cor
// de ação. O lugar é de cada tela (classe ou estilo)
export function BotaoDoMapa({ icone, rotulo, aoClicar, aceso = false, expandido, popup, classe = '', estilo, comControle = true }) {
  const d = useDica(rotulo);
  return (
    <button type="button" className={`gl bt-mapa${aceso ? ' on' : ''}${classe ? ` ${classe}` : ''}`} style={estilo} aria-label={rotulo}
      aria-expanded={expandido} aria-haspopup={popup} data-controle-do-mapa={comControle ? '' : undefined} data-obstaculo="" onClick={aoClicar} {...d}>
      <Icone de={icone} />
    </button>
  );
}

// no celular e no tablet estreito: a folha de Camadas, com o tipo de mapa em cima e as mesmas chaves, de 44
export function CamadasNaFolha({ itens, camadas, aoMudar, children }) {
  return (
    <div className="camadas-folha">
      <div className="camadas-folha-tipo">
        <span className="fh">Mapa</span>
        <Alternador rotulo="Tipo de mapa" valor="mapa" aoMudar={() => {}} largura="100%" opcoes={OPCOES_DO_TIPO} />
      </div>
      {itens.map((c) => (
        <div key={c.id}>
          {c.sep ? <div className="msep" /> : null}
          <LinhaDaCamada c={c} ligada={!!camadas[c.id]} aoMudar={aoMudar} />
        </div>
      ))}
      {children}
    </div>
  );
}
