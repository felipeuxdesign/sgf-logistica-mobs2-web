// O detalhe do alerta (T09-01, T09-04, T09-05): o modal lg de 1040 (no tablet, a largura menos 32; no celular, tela
// cheia), com o trecho no mapa, a linha do tempo, a tratativa e a severidade, os dados do alerta, a regra e onde ela se
// configura (R3, R5), e a tratativa: o formulário, com Motivo e Descrição obrigatórios, no não tratado e no em aberto;
// a tratativa salva, com quem tratou e quando, no tratado. Salvar tratativa fica apagado até os dois campos (P7);
// salvar carrega um instante e fecha (09-interacao/decisoes.md, 28/11). Fechar e o X fecham; com algo preenchido, o
// Sair sem salvar (C-53). O mapa só arrasta e aproxima.
import { useEffect, useId, useRef, useState } from 'react';
import { History, CircleAlert, LoaderCircle, Info } from 'lucide-react';
import { Modal, SairSemSalvar } from '../../ds/Camadas.jsx';
import { CampoEscolha } from '../../ds/Campos.jsx';
import Icone from '../../ds/Icone.jsx';
import { useDica } from '../../ds/Dica.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { semViuva, ativo as fAtivo, pessoa as fPessoa } from '../../dados/formatos.js';
import { AREAS } from '../../dados/mock.js';
import MapaDoEpisodio from './pecas/MapaDoEpisodio.jsx';
import LinhaDoTempo from './pecas/LinhaDoTempo.jsx';
import { AtivoEmBlocos, PessoaEmBlocos } from './pecas/blocos.jsx';
import {
  A, TIPOS, ICONE_DO_TIPO, CLASSE_TRATATIVA, CLASSE_SEVERIDADE, nomeTratativa, nomeSeveridade, linhasDoDetalhe,
  tituloDoAlerta, tituloDaTratativa, quemTratou, textosDoMapa,
} from './dados.js';

const MOTIVOS = A.motivos_de_tratativa.map((m) => ({ valor: m, rotulo: m }));

// a câmera de cada mapa do detalhe, como o quadro enquadra (o centro na base e a largura da vista, por aparelho): o
// enquadre do gerador não sai de uma regra (09-interacao/decisoes.md, nesta rodada)
export const CAMERA_DO_QUADRO = {
  '2026-09-17/V-022/10:42': { desk: [579, 615, 520], tab: [579, 615, 520], mob: [609, 667, 358] },
  'OC-2216': { desk: [1025, 625, 520], tab: [1025, 625, 520], mob: [957, 583, 358] },
  '2026-09-17/V-008/11:05': { desk: [584, 724, 520], tab: [584, 724, 520], mob: [584, 724, 358] },
};

// o porquê do Salvar apagado, no tom do quadro (P7): o que falta
export function porqueBloqueia(motivo, descricao) {
  const semMotivo = !motivo; const semTexto = !descricao?.trim();
  if (semMotivo && semTexto) return 'Escolha o motivo e descreva';
  if (semMotivo) return 'Escolha o motivo';
  if (semTexto) return 'Descreva o que foi apurado';
  return null;
}

// a descrição: o texto longo da folha 08, com a altura do quadro e o texto quebrando dentro
export function CampoDescricao({ valor, aoMudar, altura, fimDoCampo, focoInicial = false }) {
  const id = useId();
  return (
    <div className="f" style={{ width: '100%' }}>
      <label className="fh" htmlFor={id}>Descrição<span className="rq">*</span></label>
      <textarea id={id} className="in ta t09-ta" style={{ height: altura }} value={valor} placeholder="O que foi apurado e o que foi feito" aria-required="true"
        maxLength={500} onChange={(e) => aoMudar(e.target.value)} {...(focoInicial ? { 'data-foco-inicial': '' } : {})} />
      {fimDoCampo}
    </div>
  );
}

// o botão de salvar que carrega: o spinner no meio, o texto guardado no lugar (a largura não muda; folha 07)
export function BotaoQueSalva({ rotulo, bloqueio, salvando, aoClicar }) {
  // apagado, o clique também diz o que falta (P7), além da linha ao lado
  const dica = useDica(bloqueio || '');
  return (
    <button type="button" className={`bt p${bloqueio ? ' ds' : ''}${salvando ? ' ld ctr' : ''}`} aria-disabled={bloqueio || salvando ? 'true' : undefined}
      aria-busy={salvando || undefined} onClick={() => { if (!bloqueio && !salvando) aoClicar(); }} {...(bloqueio ? dica : {})}>
      <span className="lbl">{rotulo}</span>
      {salvando ? <Icone de={LoaderCircle} className="spin" /> : null}
    </button>
  );
}

function Onde({ onde, hrefDe, vai }) {
  if (!onde) return null;
  if (!onde.link) return onde.texto;
  if (!onde.destino) return <>{onde.link}{onde.resto}</>;
  const href = hrefDe(onde.destino.caminho, onde.destino.recorte);
  return (
    <>
      <a className="lk" href={href} onClick={(e) => { e.preventDefault(); vai(onde.destino.caminho, onde.destino.recorte); }}>{onde.link}</a>
      {onde.resto}
    </>
  );
}

export default function Detalhe({ alerta, aberto, aoFechar, aoSalvar, aoReplay, hrefDe, vai }) {
  const { faixa, largura } = useGlobal();
  const celular = faixa === 'mob';
  // o último alerta aberto fica enquanto o modal sai (a saída anima com o conteúdo)
  const [atual, setAtual] = useState(alerta);
  useEffect(() => { if (alerta) setAtual(alerta); }, [alerta]);
  const inicial = () => ({ motivo: null, descricao: '' });
  const [form, setForm] = useState(inicial);
  const [salvando, setSalvando] = useState(false);
  const [perguntando, setPerguntando] = useState(false);
  const abertoAntes = useRef(false);
  useEffect(() => {
    if (aberto && !abertoAntes.current) { setForm(inicial()); setSalvando(false); setPerguntando(false); }
    abertoAntes.current = aberto;
  }, [aberto]);
  const a = alerta || atual;
  const editavel = a && a.tratativa !== 'tratado';
  const sujo = editavel && (form.motivo || form.descricao.trim());
  const fecha = () => { if (sujo && !salvando) setPerguntando(true); else aoFechar(); };
  const bloqueio = editavel ? porqueBloqueia(form.motivo, form.descricao) : null;
  const salva = async () => {
    setSalvando(true);
    await aoSalvar(a.id, form.motivo, form.descricao.trim());
    setSalvando(false);
  };

  // a medida do quadro: no computador, o mapa de 520 x 360 à esquerda; no tablet, a mesma com o modal de 992 (a largura
  // menos 32); abaixo de 1000, o mapa vai pra cima; no celular, tela cheia, o mapa de 260 na largura da tela
  const modalLargura = faixa === 'tab' ? Math.min(1040, largura - 32) : undefined;
  const lado = !celular && (modalLargura ?? 1040) >= 960;
  const temMapa = !!a?.mapa;
  const linhaDoTempo = a?.linha_do_tempo?.length ? a.linha_do_tempo : null;
  const cam = a && CAMERA_DO_QUADRO[a.id]?.[faixa];
  const mapaW = celular ? Math.max(0, largura - 32) : lado ? 520 : Math.max(0, (modalLargura ?? 1040) - 48);
  // o zoom do quadro na largura dele; mais largo que o quadro, a vista abre em vez de aproximar
  const camera = cam ? { cx: cam[0], cy: cam[1], z: Math.min(mapaW, cam[2]) / cam[2] } : undefined;
  const severidade = a?.severidade;
  const veiculo = a ? { codigo: a.ativo, estado: a.tipo === 'parada_nao_prevista' && a.em_curso ? 'alerta' : 'ok', preso: a.tratativa !== 'tratado' } : null;

  const rodape = a ? (
    <>
      <button type="button" className="bt s lead" onClick={() => aoReplay(a)}><Icone de={History} />Abrir no Replay</button>
      <span className="sp" />
      {editavel && bloqueio ? <span className="blk"><Icone de={CircleAlert} t={14} />{bloqueio}</span> : null}
      {!editavel || !celular ? <button type="button" className="bt s" onClick={fecha}>Fechar</button> : null}
      {editavel ? <BotaoQueSalva rotulo="Salvar tratativa" bloqueio={bloqueio} salvando={salvando} aoClicar={salva} /> : null}
    </>
  ) : null;

  return (
    <>
      <Modal aberto={aberto} aoFechar={fecha} titulo={a ? tituloDoAlerta(a) : ''} subtitulo={a?.o_que_aconteceu || undefined} tamanho="lg" largura={modalLargura}
        classe={`t09-detalhe${lado ? ' t09-lado' : ''}`} rodape={rodape}>
        {a ? (
          <>
            {temMapa || linhaDoTempo ? (
              <div className="t09-col-mapa" style={{ display: 'flex', flexDirection: 'column', gap: linhaDoTempo ? 'var(--space-4)' : undefined, width: lado ? 520 : '100%', flex: lado ? '0 0 520px' : '0 0 auto' }}>
                {temMapa ? (
                  <MapaDoEpisodio key={a.id} mapa={a.mapa} area={a.mapa.area ? AREAS[a.mapa.area] : null} severidade={severidade} IconeDoAlerta={ICONE_DO_TIPO[a.tipo]}
                    textos={textosDoMapa(a)} veiculo={veiculo} camera={camera} rotulo={`Mapa: ${tituloDoAlerta(a)}`}
                    estilo={{ width: lado ? 520 : '100%', height: celular ? 260 : 360, flex: celular ? '0 0 260px' : '0 0 360px' }} />
                ) : null}
                {linhaDoTempo ? <LinhaDoTempo eventos={linhaDoTempo} estilo={{ padding: 'var(--space-1) var(--space-1) 0' }} blocos={celular} /> : null}
              </div>
            ) : null}
            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div style={{ display: 'flex', gap: 6 }}>
                <span className={`tgx ${CLASSE_TRATATIVA[a.tratativa]}`}><i />{nomeTratativa(a.tratativa)}</span>
                <span className={`tgx ${CLASSE_SEVERIDADE[a.severidade]}`}><i />{nomeSeveridade(a.severidade)}</span>
              </div>
              <dl className="kvl" style={{ margin: 0, gridTemplateColumns: '124px minmax(0, 1fr)' }}>
                {linhasDoDetalhe(a).map((l) => (
                  <Linha key={l.rotulo} rotulo={l.rotulo}>
                    {l.ativo ? (celular ? <AtivoEmBlocos cod={l.ativo} /> : fAtivo(l.ativo))
                      : l.pessoa ? (celular ? <PessoaEmBlocos mat={l.pessoa} /> : fPessoa(l.pessoa))
                        : l.onde ? <Onde onde={l.onde} hrefDe={hrefDe} vai={vai} /> : l.valor}
                  </Linha>
                ))}
              </dl>
              {TIPOS[a.tipo]?.explicacao ? (
                <div className="bn inf sb">
                  <Icone de={Info} />
                  <div className="bc"><b>{TIPOS[a.tipo].explicacao.titulo}</b><span>{TIPOS[a.tipo].explicacao.texto}</span></div>
                </div>
              ) : null}
              {editavel ? (
                <div className="tw t09-tratativa" style={{ padding: '14px var(--space-4) var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', background: 'var(--background)' }}>
                  <span className="ysh">{tituloDaTratativa(a)}</span>
                  <CampoEscolha rotulo="Motivo" obrigatorio valor={form.motivo} aoMudar={(v) => setForm((f) => ({ ...f, motivo: v }))} opcoes={MOTIVOS} placeholder="Escolha o motivo" />
                  <CampoDescricao valor={form.descricao} aoMudar={(v) => setForm((f) => ({ ...f, descricao: v }))} altura={64} />
                  {a.tratativa === 'nao_tratado' ? <span className="hl">{semViuva('Tratar pede permissão própria e fica no Log, com quem tratou e quando.')}</span> : null}
                </div>
              ) : a.tratamento ? (
                <div className="tw t09-tratativa" style={{ padding: '14px var(--space-4) var(--space-4)', display: 'flex', flexDirection: 'column', gap: 10, background: 'var(--background)' }}>
                  <span className="ysh">Tratativa</span>
                  <dl className="kvl" style={{ margin: 0, gridTemplateColumns: '124px minmax(0, 1fr)' }}>
                    <dt>Motivo</dt><dd>{a.tratamento.motivo}</dd>
                    <dt>Descrição</dt><dd>{a.tratamento.descricao}</dd>
                    <dt>Por</dt><dd>{quemTratou(a.tratamento)}</dd>
                  </dl>
                </div>
              ) : null}
            </div>
          </>
        ) : null}
      </Modal>
      <SairSemSalvar aberto={perguntando} aoContinuar={() => setPerguntando(false)} aoSair={() => { setPerguntando(false); aoFechar(); }} />
    </>
  );
}

function Linha({ rotulo, children }) {
  return <><dt>{rotulo}</dt><dd>{children}</dd></>;
}
