// A passagem aberta (R5, C-224): o card no mapa, com o que não cabe na lista (data, velocidade, endereço e rota), e o popup
// do instante de cada rodela do trecho (T07-17), o mesmo do Replay. No celular, o card sobe como folha, por cima da folha
// da consulta, e o popup também, uma folha por vez (C-132). Os dois entram com o mecanismo de presença (movimento.md:
// cartão do ativo e popup do posicionamento, 180 entrando e andando 4; saem em 120).
import { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, History } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import { usePresenca } from '../../../ds/presenca.js';
import { useDica } from '../../../ds/Dica.jsx';
import { FolhaDeBaixo } from '../../../ds/Camadas.jsx';
import { PessoaSeg } from '../../../dados/blocos.jsx';
import { data as fData, hora as fHora, MEIA, semViuva, kmh } from '../../../dados/formatos.js';
import { ativoDe, nomeDaPessoa, iniciais, nomeDaRota, tempoNoRaio, corDaSerie } from '../dados.js';

const corpo = (p) => {
  const a = ativoDe(p.ativo);
  return {
    a,
    linhas: [
      ['Data', <span className="tab-num">{fData(p.entrada)}</span>],
      ['Entrada', <span className="tab-num">{fHora(p.entrada)}</span>],
      ['Saída', p.saida ? <span className="tab-num">{fHora(p.saida)}</span> : 'agora'],
      ['No raio', tempoNoRaio(p.tempo_no_raio_s)],
      ['Velocidade', p.velocidade_media != null ? `${kmh(p.velocidade_media)} de média` : MEIA],
      ['Endereço', p.endereco ? semViuva(p.endereco) : MEIA],
      ['Rota', p.rota ? nomeDaRota(p.rota) : MEIA],
    ],
  };
};

function Botoes({ p, aoReplay, aoViagem }) {
  const dica = useDica(p.escala ? '' : 'Sem viagem nesse dia');
  return (
    <>
      <button type="button" className="bt p sm lead" style={{ flex: 1 }} onClick={aoReplay}><Icone de={History} />Abrir no Replay</button>
      <button type="button" className={`bt s sm${p.escala ? '' : ' ds'}`} style={{ flex: 1 }} aria-disabled={p.escala ? undefined : 'true'}
        onClick={() => { if (p.escala) aoViagem(); }} {...(p.escala ? {} : dica)}>Ver viagem</button>
    </>
  );
}

function Cabeca({ p, a, aoFechar, celular }) {
  return (
    <div className="t07-card-cab" style={{ padding: celular ? '8px 8px 8px 16px' : undefined }}>
      <span className="av">{iniciais(nomeDaPessoa(p.motorista))}</span>
      <span className="t07-card-quem">
        <b style={{ fontWeight: 600 }}><span className="seg">{p.ativo}</span> | <span className="seg">{a?.placa}</span></b>
        <span className="hl"><span className="seg">{a ? `${a.modelo} - ${a.ano}` : MEIA}</span></span>
        <span className="hl t07-card-pessoa"><PessoaSeg mat={p.motorista} nome={nomeDaPessoa(p.motorista)} /></span>
      </span>
      <button type="button" className="bt g io sm" aria-label="Fechar" onClick={aoFechar}><Icone de={X} /></button>
    </div>
  );
}

// o card no mapa (computador e tablet): 288, a 16 da esquerda e 40 de baixo
export function CartaoDaPassagem({ passagem, aberto, aoFechar, aoReplay, aoViagem, baixo = 40, refCartao }) {
  const pres = usePresenca(aberto);
  const [ultima, setUltima] = useState(passagem);
  if (passagem && passagem !== ultima) setUltima(passagem);
  const p = passagem || ultima;
  if (!pres.montado || !p) return null;
  const { a, linhas } = corpo(p);
  return (
    <div ref={(el) => { pres.ref.current = el; if (refCartao) refCartao.current = el; }} data-estado={pres.estado} role="dialog" aria-label={`Passagem do ${p.ativo}`}
      className="t07-card cam-pop para-cima" data-controle-do-mapa style={{ bottom: baixo }}>
      <Cabeca p={p} a={a} aoFechar={aoFechar} />
      <dl className="kvl t07-card-kvl">
        {linhas.map(([k, v]) => [<dt key={`t${k}`}>{k}</dt>, <dd key={`d${k}`}>{v}</dd>])}
      </dl>
      <div className="t07-card-pe"><Botoes p={p} aoReplay={aoReplay} aoViagem={aoViagem} /></div>
    </div>
  );
}

// no celular, o card sobe como folha (a passagem escolhida), por cima da folha da consulta
export function FolhaDaPassagem({ passagem, aberto, aoFechar, aoReplay, aoViagem }) {
  const pres = usePresenca(aberto);
  const [ultima, setUltima] = useState(passagem);
  if (passagem && passagem !== ultima) setUltima(passagem);
  const p = passagem || ultima;
  const alvo = typeof document !== 'undefined' ? document.getElementById('tela') : null;
  if (!pres.montado || !p || !alvo) return null;
  const { a, linhas } = corpo(p);
  return createPortal(
    <div ref={pres.ref} data-estado={pres.estado} role="dialog" aria-label={`Passagem do ${p.ativo}`} className="t07-folha-passagem cam-folha">
      <div className="t07-folha-alca"><i /></div>
      <Cabeca p={p} a={a} aoFechar={aoFechar} celular />
      <dl className="kvl t07-card-kvl">
        {linhas.map(([k, v]) => [<dt key={`t${k}`}>{k}</dt>, <dd key={`d${k}`}>{v}</dd>])}
      </dl>
      <div style={{ flex: '1 0 12px' }} />
      <div className="t07-card-pe" style={{ marginTop: 0 }}><Botoes p={p} aoReplay={aoReplay} aoViagem={aoViagem} /></div>
    </div>,
    alvo,
  );
}

// o popup do instante (T07-17): o ativo, a ignição, e as linhas de rótulo e valor; preso embaixo da rodela, com a ponta
const linhasDoInstante = (p, r, velocidade) => {
  const a = ativoDe(p.ativo);
  return [
    ['Ativo', a ? `${a.modelo} - ${a.ano}` : MEIA],
    ['Data e hora', <span className="tab-num">{`${fData(r.dataHora)} ${r.dataHora.slice(11, 19)}`}</span>],
    ['Velocidade', <span className="tab-num">{velocidade != null ? kmh(velocidade) : MEIA}</span>],
    ['Funcionário', <PessoaSeg mat={p.motorista} nome={nomeDaPessoa(p.motorista)} />],
    ['Rota', p.rota ? nomeDaRota(p.rota) : MEIA],
    ['Endereço', p.endereco ? semViuva(p.endereco) : MEIA],
  ];
};
function CabecaDoInstante({ p, aoFechar, ligada }) {
  const a = ativoDe(p.ativo);
  return (
    <div className="t07-pop-cab">
      <span className="dot" style={{ background: corDaSerie(p.serie), flex: '0 0 8px' }} />
      <b style={{ fontWeight: 600 }}>{p.ativo}</b>
      <small className="t07-pop-placa">{a?.placa}</small>
      <span style={{ flex: 1 }} />
      {ligada ? <span className="t07-pop-ign">Ligada</span> : null}
      <span style={{ flex: 1 }} />
      <button type="button" className="bt g io sm" aria-label="Fechar" onClick={aoFechar}><Icone de={X} /></button>
    </div>
  );
}
export function PopupDoInstante({ passagem, rodela, aberto, velocidade, x, y, larguraMapa, alturaMapa, evita = null, topoLivre = 8, aoFechar }) {
  const pres = usePresenca(aberto);
  const [ultimo, setUltimo] = useState({ passagem, rodela, x, y });
  if (aberto && (rodela !== ultimo.rodela || x !== ultimo.x || y !== ultimo.y || passagem !== ultimo.passagem)) setUltimo({ passagem, rodela, x, y });
  const ref = useRef(null);
  const [alt, setAlt] = useState(0);
  useLayoutEffect(() => { if (ref.current && ref.current.offsetHeight !== alt) setAlt(ref.current.offsetHeight); });
  const u = aberto ? { passagem, rodela, x, y } : ultimo;
  if (!pres.montado || !u.passagem || !u.rodela) return null;
  // embaixo da rodela, com a ponta a 92 da esquerda (o quadro); sem lugar embaixo, em cima; nunca passa da caixa
  // e não cobre o card da passagem (evita): bate no card embaixo, vai pra cima; bate em cima também, encosta à direita dele
  const W = 264;
  const prende = (l) => Math.max(8, Math.min(l, (larguraMapa || 0) - W - 8));
  let left = prende(Math.round(u.x - 92));
  const bate = (l, t) => !!evita && !!alt && l < evita[2] + 8 && l + W > evita[0] - 8 && t < evita[3] + 8 && t + alt > evita[1] - 8;
  const cabeEmbaixo = !alturaMapa || !alt || u.y + 28 + alt <= alturaMapa - 8;
  const cabeEmCima = !!alt && u.y - 28 - alt >= topoLivre;
  const tBaixo = Math.round(u.y + 27.8); const tCima = Math.round(u.y - 27.8 - alt);
  let embaixo = cabeEmbaixo || !cabeEmCima;
  if (embaixo && bate(left, tBaixo) && cabeEmCima && !bate(left, tCima)) embaixo = false;
  const top = embaixo ? tBaixo : tCima;
  if (bate(left, top)) { const l = Math.round(evita[2] + 8); if (l + W <= (larguraMapa || 0) - 8 && u.x >= l + 12) left = l; }
  const ponta = Math.max(12, Math.min(W - 22, Math.round(u.x - left - 5)));
  return (
    <div ref={(el) => { pres.ref.current = el; ref.current = el; }} data-estado={pres.estado} role="dialog" aria-label={`${u.passagem.ativo} às ${u.rodela.dataHora.slice(11, 19)}`}
      className={`t07-pop cam-pop${embaixo ? '' : ' para-cima'}`} data-controle-do-mapa style={{ left, top }}>
      <CabecaDoInstante p={u.passagem} aoFechar={aoFechar} ligada={velocidade > 0} />
      <div className="t07-pop-corpo">
        {linhasDoInstante(u.passagem, u.rodela, velocidade).map(([k, v]) => (
          <div key={k} className="t07-pop-linha"><span className="t07-pop-k">{k}</span><span className="t07-pop-v">{v}</span></div>
        ))}
      </div>
      <span aria-hidden="true" className={`t07-pop-ponta${embaixo ? '' : ' em-baixo'}`} style={{ left: ponta }} />
    </div>
  );
}
// no celular, o popup sobe como folha, uma por vez (C-132)
export function FolhaDoInstante({ passagem, rodela, aberto, velocidade, aoFechar }) {
  const [ultimo, setUltimo] = useState({ passagem, rodela });
  if (aberto && (rodela !== ultimo.rodela || passagem !== ultimo.passagem)) setUltimo({ passagem, rodela });
  const u = aberto ? { passagem, rodela } : ultimo;
  const titulo = u.passagem ? `${u.passagem.ativo} | ${ativoDe(u.passagem.ativo)?.placa ?? ''}` : '';
  return (
    <FolhaDeBaixo aberta={aberto} aoFechar={aoFechar} titulo={titulo} comVeu={false} classe="t07-folha-instante">
      {u.passagem && u.rodela ? (
        <div className="t07-pop-corpo" style={{ padding: 0 }}>
          {velocidade > 0 ? <span className="t07-pop-ign" style={{ alignSelf: 'flex-start' }}>Ligada</span> : null}
          {linhasDoInstante(u.passagem, u.rodela, velocidade).map(([k, v]) => (
            <div key={k} className="t07-pop-linha"><span className="t07-pop-k">{k}</span><span className="t07-pop-v">{v}</span></div>
          ))}
        </div>
      ) : null}
    </FolhaDeBaixo>
  );
}
