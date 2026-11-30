// A barra do player do mapa (o modelo do M2, R5 do Replay), a mesma no Replay e na Gestão de viagens (direção do Felipe,
// 30/11). Sem régua e sem relógio. Desde 02/12 (C-228), no desenho dos players grandes (YouTube, Spotify, Google Earth):
// um botão só de tocar e pausar, cheio na cor de ação, que mostra o que ele faz (o triângulo parado, as duas barras
// tocando); o parar ao lado, que volta ao início e apaga quando já está nele; o posicionamento anterior e o próximo; e a
// velocidade num chip, com o nome na dica. A barra é uma pílula de vidro de 38, com os botões redondos de 32 a 3 da
// borda. No fim, o lugar a mais (extra) pra etiqueta `ao vivo` da viagem em andamento. Todo botão tem a dica com o nome
// (02/12, pedido do Felipe); apagado, a dica diz o que falta
import { useRef, useState } from 'react';
import { Play, Pause, Square, SkipBack, SkipForward, ChevronDown, Check } from 'lucide-react';
import Icone from '../ds/Icone.jsx';
import Ancorado from '../ds/Ancorado.jsx';
import { useDica } from '../ds/Dica.jsx';
import { VELOCIDADES } from '../simulacao/player.js';

// um botão do player: o redondo de 32, cheio só no tocar e pausar (os sinais vêm cheios pelo CSS, .player-mapa .bt.io .i16)
function BotaoPlayer({ rotulo, icone, cheio = false, desligado, dica, aoClicar, classe = '' }) {
  const d = useDica(dica || '');
  return (
    <button type="button" className={`bt ${cheio ? 'p' : 'g'} io${desligado ? ' ds' : ''}${classe ? ` ${classe}` : ''}`} aria-label={rotulo}
      aria-disabled={desligado ? 'true' : undefined} onClick={() => { if (!desligado) aoClicar?.(); }} {...(dica ? d : {})}>
      <Icone de={icone} />
    </button>
  );
}

export default function BarraDoPlayer({ estado, apagado, velocidade, setVelocidade, tocar, pausar, parar, anterior, proximo, classe, estilo, dicaApagado = 'Adicione um ativo pra tocar', rotulo = 'Replay', extra = null }) {
  const [aberta, setAberta] = useState(false);
  const refVel = useRef(null);
  // o nome Velocidade mora na dica do chip (o rótulo visível saiu em 02/12, C-228); com a lista aberta, a dica some
  const dVel = useDica(aberta ? '' : 'Velocidade');
  const tocando = estado === 'tocando';
  const noInicio = estado === 'parado';
  return (
    <div className={`gl player-mapa${extra ? ' com-extra' : ''}${classe ? ` ${classe}` : ''}`} style={estilo} role="toolbar" aria-label={rotulo} data-controle-do-mapa data-obstaculo>
      <span className="player-grupo">
        <BotaoPlayer rotulo={tocando ? 'Pausar' : 'Reproduzir'} icone={tocando ? Pause : Play} cheio classe={`player-tocar${tocando ? '' : ' play'}`} desligado={apagado}
          dica={apagado ? dicaApagado : (tocando ? 'Pausar' : 'Reproduzir')} aoClicar={tocando ? pausar : tocar} />
        <BotaoPlayer rotulo="Parar" icone={Square} desligado={apagado || noInicio} classe="player-parar"
          dica={apagado ? dicaApagado : (noInicio ? 'Já está no início' : 'Parar e voltar ao início')} aoClicar={parar} />
      </span>
      <span className="player-sep" />
      <span className="player-grupo">
        <BotaoPlayer rotulo="Posicionamento anterior" icone={SkipBack} desligado={apagado || anterior.desligado} dica={apagado ? dicaApagado : anterior.dica} aoClicar={anterior.aoClicar} />
        <BotaoPlayer rotulo="Próximo posicionamento" icone={SkipForward} desligado={apagado || proximo.desligado} dica={apagado ? dicaApagado : proximo.dica} aoClicar={proximo.aoClicar} />
      </span>
      <span className="player-sep" />
      <button ref={refVel} type="button" className="bt g player-vel-bt" aria-haspopup="listbox" aria-expanded={aberta} aria-label={`Velocidade: ${velocidade}×`}
        onClick={() => setAberta((v) => !v)} {...dVel}>
        <span className="tab-num">{`${velocidade}×`}</span><Icone de={ChevronDown} t={14} />
      </button>
      <Ancorado alvo={refVel} aberto={aberta} aoFechar={() => setAberta(false)} className="lb player-vel" role="listbox" rotulo="Velocidade" largura={120}>
        <div style={{ padding: 'var(--space-1) 0' }}>
          {VELOCIDADES.map((v) => (
            <button key={v} type="button" role="option" aria-selected={v === velocidade} className={`li${v === velocidade ? ' sel on' : ''}`}
              onClick={() => { setVelocidade(v); setAberta(false); }}>
              <span className="tab-num">{`${v}×`}</span>{v === velocidade ? <Icone de={Check} /> : null}
            </button>
          ))}
        </div>
      </Ancorado>
      {/* o lugar a mais, no fim da barra: o `ao vivo` da viagem em andamento, na Gestão de viagens (30/11) */}
      {extra ? <><span className="player-sep" />{extra}</> : null}
    </div>
  );
}
