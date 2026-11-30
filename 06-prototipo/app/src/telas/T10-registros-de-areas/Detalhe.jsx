// O detalhe do registro (T10-01): o modal lg de 1040 (no tablet, a largura menos 32; no celular, tela cheia), com o
// episódio no mapa (o raio da área, a entrada e o ativo), a situação e o uso, os dados do registro e a linha do tempo,
// do sensor ao lido (R3). Abrir no Replay leva pro Replay montado (R5); Ver alerta abre o alerta que o registro gerou, na
// Violações e ocorrências; no registro abaixo da tolerância, que não gerou alerta, o Ver alerta não aparece (decisões,
// 28/11). Fechar e o X fecham. O mapa só arrasta e aproxima. O que o mock só tem pro registro em curso (o texto de
// cima, a linha do tempo e o mapa) não aparece nos outros.
import { useEffect, useState } from 'react';
import { History, Bell, Ban, Target } from 'lucide-react';
import { Modal } from '../../ds/Camadas.jsx';
import Icone from '../../ds/Icone.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { ativo as fAtivo, pessoa as fPessoa } from '../../dados/formatos.js';
import MapaDoEpisodio from '../T09-violacoes-e-ocorrencias/pecas/MapaDoEpisodio.jsx';
import LinhaDoTempo from '../T09-violacoes-e-ocorrencias/pecas/LinhaDoTempo.jsx';
import { AtivoEmBlocos, PessoaEmBlocos } from '../T09-violacoes-e-ocorrencias/pecas/blocos.jsx';
import {
  CLASSE_SITUACAO, nomeDaSituacao, areaDoRegistro, ehOperacao, nomeDaArea, rotaComNome, regraDoLote, tempoDoDetalhe,
  textoDoAlerta, alertaDoRegistro, detalheDoMock,
} from './dados.js';
import { hora } from '../../dados/formatos.js';

// a câmera do mapa como o quadro enquadra: o centro na base e a largura da vista, por aparelho (no celular o mapa é
// quadrado, como o quadro, e a vista de 260 enche ele)
const CAMERA_DO_QUADRO = { 'ZR-3112': { desk: [584, 724, 520], tab: [584, 724, 440], mob: [584, 724, 260] } };

export default function Detalhe({ registro, aberto, aoFechar, aoReplay, aoVerAlerta }) {
  const { faixa, largura } = useGlobal();
  const celular = faixa === 'mob';
  const [atual, setAtual] = useState(registro);
  useEffect(() => { if (registro) setAtual(registro); }, [registro]);
  const r = registro || atual;
  const area = r ? areaDoRegistro(r) : null;
  const doMock = r ? detalheDoMock(r) : null;
  const temAlerta = !!(r && alertaDoRegistro(r));
  const modalLargura = faixa === 'tab' ? Math.min(1040, largura - 32) : undefined;
  const lado = !celular && (modalLargura ?? 1040) >= 900;
  const mapaW = celular ? Math.max(0, largura - 32) : lado ? (faixa === 'tab' ? 440 : 520) : Math.max(0, (modalLargura ?? 1040) - 48);
  const cam = r && CAMERA_DO_QUADRO[r.id]?.[faixa];
  // no celular, o zoom do quadro (358 de mapa pra 260 de vista); mais largo, a vista abre em vez de aproximar
  const camera = cam ? { cx: cam[0], cy: cam[1], z: celular ? Math.min(mapaW, 358) / cam[2] : Math.min(mapaW, cam[2]) / cam[2] } : undefined;
  const IconeDoUso = ehOperacao(area) ? Target : Ban;

  const rodape = r ? (
    <>
      <button type="button" className="bt s lead" onClick={() => aoReplay(r)}><Icone de={History} />Abrir no Replay</button>
      {celular ? null : <span className="sp" />}
      {celular ? null : <button type="button" className="bt s" onClick={() => aoFechar()}>Fechar</button>}
      {temAlerta ? <button type="button" className="bt p lead" onClick={() => aoVerAlerta(r)}><Icone de={Bell} />Ver alerta</button> : null}
    </>
  ) : null;

  return (
    <Modal aberto={aberto} aoFechar={aoFechar} titulo={r ? `${nomeDaArea(area)} · ${r.ativo}` : ''} subtitulo={doMock?.o_que_aconteceu || undefined}
      tamanho="lg" largura={modalLargura} classe={`t10-detalhe${lado ? ' t10-lado' : ''}`} rodape={rodape}>
      {r ? (
        <>
          {doMock?.mapa ? (
            <MapaDoEpisodio key={r.id} mapa={doMock.mapa} area={area} areaMarcada severidade={alertaDoRegistro(r)?.severidade || 'alta'}
              textos={{ entrada: doMock.mapa.entrada ? `entrou · ${hora(r.entrada)}` : undefined, area: nomeDaArea(area) }}
              veiculo={{ codigo: r.ativo, estado: 'ok', preso: !!r.em_curso }} camera={camera} rotulo={`Mapa: ${nomeDaArea(area)} · ${r.ativo}`}
              estilo={celular ? { width: '100%', aspectRatio: '1 / 1', maxHeight: 358, flex: '0 0 auto' } : lado ? { width: mapaW, height: 360, flex: `0 0 ${mapaW}px` } : { width: '100%', height: 360, flex: '0 0 360px' }} />
          ) : null}
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div style={{ display: 'flex', gap: 6 }}>
              <span className={`tgx ${CLASSE_SITUACAO[r.situacao]}`}>{CLASSE_SITUACAO[r.situacao] ? <i /> : null}{nomeDaSituacao(r.situacao)}</span>
              <span className={`tgx ${ehOperacao(area) ? 'op' : 'dst'}`}><Icone de={IconeDoUso} t={14} />{ehOperacao(area) ? 'Área de operação' : 'Área proibida'}</span>
            </div>
            <dl className="kvl" style={{ margin: 0, gridTemplateColumns: '104px minmax(0, 1fr)' }}>
              <dt>Ativo</dt><dd>{celular ? <AtivoEmBlocos cod={r.ativo} /> : fAtivo(r.ativo)}</dd>
              <dt>Funcionário</dt><dd>{celular ? <PessoaEmBlocos mat={r.motorista} /> : fPessoa(r.motorista)}</dd>
              <dt>Rota</dt><dd>{rotaComNome(r.rota)}</dd>
              {regraDoLote(r) ? <><dt>Regra do lote</dt><dd>{regraDoLote(r)}</dd></> : null}
              <dt>Tempo</dt><dd>{tempoDoDetalhe(r)}</dd>
              <dt>Alerta</dt><dd>{textoDoAlerta(r)}</dd>
            </dl>
            {doMock?.linha_do_tempo?.length ? (
              <div className="tw" style={{ padding: '14px var(--space-4) var(--space-4)', background: 'var(--background)' }}>
                <span className="ysh" style={{ marginBottom: 'var(--space-3)' }}>Linha do tempo</span>
                <LinhaDoTempo eventos={doMock.linha_do_tempo} blocos={celular} />
              </div>
            ) : null}
          </div>
        </>
      ) : null}
    </Modal>
  );
}
