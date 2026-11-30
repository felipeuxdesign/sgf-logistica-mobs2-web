// A aba Tripulações (C-166; R13 a R16): tela de lista. Junta, por UO, ativo e tripulação, as paradas em residência, os
// desvios de rota, as devoluções por falta de tempo e o motor ocioso; nada aqui é coleta nova no app. A página rola, com a
// topbar, a barra e as abas presas; a tabela de linha de 52 (C-212) pagina de 20 em 20 (C-154, C-213), e a linha abre a
// linha do tempo do veículo (R14). No tablet, a tabela rola de lado dentro do cartão, com a 1ª coluna presa (P8); no
// celular, cada tripulação vira um cartão, com o Mostrar mais (folha 17).
import { useEffect, useRef, useState } from 'react';
import { Info, Lock, Users, History, Ellipsis, Mail, Download, Monitor } from 'lucide-react';
import Icone from '../../ds/Icone.jsx';
import { useDica } from '../../ds/Dica.jsx';
import { Sigla } from '../../ds/Sigla.jsx';
import Tabela, { Rodape, MostrarMais, paginar } from '../../ds/Tabela.jsx';
import { Estado, Pedido } from '../../ds/Estados.jsx';
import { Modal, FolhaDeBaixo } from '../../ds/Camadas.jsx';
import Ancorado from '../../ds/Ancorado.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { numero, dinheiro, MEIA, NB } from '../../dados/formatos.js';
import { PessoaSeg } from '../../dados/blocos.jsx';
import {
  TRIP, LINHA_DO_TEMPO, COR_DO_EVENTO, nomeDaUo, nomeDaRegional, nomeDaPessoa, ativoDe, ativoDaLinha, motoristaDaLinha, auxiliarDaLinha,
  rotaDaLinha, litros, minutos, qtdMin, contaTripulacoes, viagemDaLinhaDoTempo,
} from './dados.js';

// as dicas dos ⓘ (D 28/11): o que vale até a decisão fechar, sem o marcador (P9)
export const DICAS = {
  residencia: 'Parada no raio de um local salvo de residência de colaborador.',
  desvio: 'Distância do traçado previsto acima do limite por mais que a tolerância, por modelo · ano · operação.',
  devolucao: 'Entrega devolvida porque a janela estourou; cada uma abre a linha do tempo do veículo.',
  motor: 'Estimado com 2,4 L por hora e R$ 6,19 o litro.',
};

function Ajuda({ texto }) {
  const { ref, ...d } = useDica(texto);
  return <span className="t07-ajuda" tabIndex={0} role="img" aria-label={texto} {...d}><Icone de={Info} t={14} /></span>;
}

const Traco = ({ cor = 'var(--subtle-foreground)' }) => <span style={{ color: cor }}>{MEIA}</span>;
const textoDoAtivo = (cod) => { const a = ativoDe(cod); return a ? [`${a.codigo} | ${a.placa}`, `${a.modelo} - ${a.ano}`] : [cod ?? MEIA, '']; };
const pessoa = (mat) => (mat ? <PessoaSeg mat={mat} nome={nomeDaPessoa(mat)} /> : MEIA);

// os quatro números do recorte (o desenho do T07-10; no celular, o texto curto e sem o ⓘ)
function Numeros({ n, celular }) {
  const itens = [
    ['Paradas em residência', DICAS.residencia, numero(n.paradas_em_residencia), null, celular ? `${n.parado_em_residencia_min} min parados` : `${n.parado_em_residencia_min} min parados em casa de colaborador`],
    ['Desvios de rota', DICAS.desvio, numero(n.desvios_de_rota), null, celular ? `${n.fora_do_tracado_min} min fora do traçado` : `${n.fora_do_tracado_min} min fora do traçado previsto`],
    ['Devoluções por falta de tempo', DICAS.devolucao, numero(n.devolucoes_por_falta_de_tempo), null, celular ? 'abrem a linha do tempo' : 'cada uma abre a linha do tempo do veículo'],
    ['Motor ocioso', DICAS.motor, numero(n.motor_ocioso_min), 'min', `${numero(n.diesel_l, 1)} L · ${dinheiro(n.custo_estimado)}${celular ? '' : ' estimados'}`],
  ];
  return (
    <div className="t07-kpis">
      {itens.map(([rot, dica, v, un, sub]) => (
        <div key={rot} className="kp">
          <span className="kl">{rot}{celular ? null : <Ajuda texto={dica} />}</span>
          <span className="kv">{v}{un ? <small>{un}</small> : null}</span>
          <span className="kd" style={{ flexWrap: 'wrap' }}>{sub}</span>
        </div>
      ))}
    </div>
  );
}

const colunas = [
  { id: 'uo', rotulo: 'UO · regional', largura: 168, tdClasse: 'two', celula: (l) => <><b>{nomeDaUo(l.uo)}</b><small>{nomeDaRegional(l.regional)}</small></> },
  { id: 'ativo', rotulo: 'Ativo', largura: 156, tdClasse: 'two', celula: (l) => { const [a, b] = textoDoAtivo(ativoDaLinha(l)); const [cod, placa] = a.split(' | '); return <><span className="seg">{cod}</span>{placa ? <> | <span className="seg">{placa}</span></> : null}<small>{b}</small></>; } },
  { id: 'tripulacao', rotulo: 'Tripulação', tdClasse: 'two', celula: (l) => <>{pessoa(motoristaDaLinha(l))}<small>aux. {pessoa(auxiliarDaLinha(l))}</small></> },
  { id: 'rota', rotulo: 'Rota', largura: 72, tdClasse: 'tn', celula: (l) => rotaDaLinha(l) ?? MEIA },
  { id: 'residencias', rotulo: 'Residências', largura: 124, alinha: 'r', iconeDica: Info, dica: DICAS.residencia, celula: (l) => (l.paradas_em_residencia ? <span className="tgx dst">{qtdMin(l.paradas_em_residencia, 'parado_min')}</span> : <Traco />) },
  { id: 'desvios', rotulo: 'Desvios', largura: 124, alinha: 'r', celula: (l) => (l.desvios_de_rota ? <span className="tgx wrn">{qtdMin(l.desvios_de_rota, 'fora_min')}</span> : <Traco />) },
  { id: 'devolucoes', rotulo: 'Devoluções', largura: 96, alinha: 'r', celula: (l) => (l.devolucoes_por_falta_de_tempo != null ? numero(l.devolucoes_por_falta_de_tempo) : <Traco />) },
  { id: 'motor', rotulo: 'Motor ocioso', largura: 108, alinha: 'r', celula: (l) => minutos(l.motor_ocioso_min) },
  { id: 'diesel', rotulo: 'Diesel', largura: 76, alinha: 'r', celula: (l) => litros(l.diesel_l) },
];

// o cartão do celular (17): a UO com a regional no título, o ativo numa linha, e as linhas de rótulo e valor
function Cartao({ l, aoAbrir }) {
  const a = ativoDe(ativoDaLinha(l));
  const aux = auxiliarDaLinha(l);
  return (
    <div className="mcd t07-cartao" role="button" tabIndex={0} onClick={aoAbrir} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aoAbrir(); } }}>
      <div className="mch">
        <span className="mct"><span><b>{nomeDaUo(l.uo)}</b> · {nomeDaRegional(l.regional)}</span><small>{a ? `${a.codigo} | ${a.placa} | ${a.modelo} - ${a.ano}` : MEIA}</small></span>
      </div>
      <dl className="kvl">
        <dt>Tripulação</dt><dd>{pessoa(motoristaDaLinha(l))}<small>{aux ? `aux. ${aux} - ${nomeDaPessoa(aux)}` : MEIA}</small></dd>
        <dt>Rota</dt><dd>{rotaDaLinha(l) ?? MEIA}</dd>
        <dt>Residências</dt><dd>{l.paradas_em_residencia ? <span className="tgx dst">{qtdMin(l.paradas_em_residencia, 'parado_min')}</span> : <Traco cor="var(--muted-foreground)" />}</dd>
        <dt>Desvios</dt><dd>{l.desvios_de_rota ? <span className="tgx wrn">{qtdMin(l.desvios_de_rota, 'fora_min')}</span> : <Traco cor="var(--muted-foreground)" />}</dd>
        <dt>Devoluções</dt><dd>{l.devolucoes_por_falta_de_tempo != null ? numero(l.devolucoes_por_falta_de_tempo) : MEIA}</dd>
        <dt>Motor ocioso</dt><dd>{minutos(l.motor_ocioso_min)}<small>{`${litros(l.diesel_l)} de diesel`}</small></dd>
      </dl>
    </div>
  );
}

// a linha do tempo do veículo (T07-11): o dia com os eventos que explicam a devolução, na linha do tempo da Gestão de
// viagens; só a linha do V-014 tem o dia no mock, e as outras abrem com a meia-risca, sem os eventos (D 28/11)
export function LinhaDoTempo({ linha, aberta, aoFechar, aoReplay }) {
  const { faixa } = useGlobal();
  const [ultima, setUltima] = useState(linha);
  if (linha && linha !== ultima) setUltima(linha);
  const l = linha || ultima;
  const temDia = l && l.linha_do_tempo && LINHA_DO_TEMPO.linha === l.n;
  const a = l ? ativoDe(ativoDaLinha(l)) : null;
  const titulo = l ? `Linha do tempo · ${a ? `${a.codigo} | ${a.placa} | ${a.modelo} - ${a.ano}` : MEIA}` : '';
  const mot = l ? motoristaDaLinha(l) : null; const aux = l ? auxiliarDaLinha(l) : null;
  return (
    <Modal aberto={aberta} aoFechar={aoFechar} tamanho="md" titulo={titulo} classe="t07-modal-dia"
      subtitulo={faixa === 'mob' ? undefined : 'O dia do veículo, do jeito que sustenta a conversa sobre a devolução por falta de tempo'}
      rodape={(
        <>
          <span className="sp" />
          <button type="button" className="bt s" onClick={aoFechar}>Fechar</button>
          {temDia ? <button type="button" className="bt p lead" onClick={aoReplay}><Icone de={History} />Abrir no Replay</button> : null}
        </>
      )}>
      {l ? (
        <>
          <dl className="kvl" style={{ margin: 0, gridTemplateColumns: '112px minmax(0, 1fr)' }}>
            <dt><Sigla s="UO" /></dt><dd>{`${nomeDaUo(l.uo)} · ${nomeDaRegional(l.regional)}`}</dd>
            <dt>Tripulação</dt><dd>{pessoa(mot)}{aux ? <> com {pessoa(aux)}</> : null}</dd>
            <dt>Viagem</dt><dd>{temDia ? viagemDaLinhaDoTempo(LINHA_DO_TEMPO) : MEIA}</dd>
          </dl>
          {temDia ? (
            <>
              <div className="tw" style={{ padding: '16px 16px 14px' }}>
                <div className="tl">
                  {LINHA_DO_TEMPO.eventos.map((e, i, arr) => (
                    <div key={e.hora} className="tle">
                      <span className="tt2">{e.hora}</span>
                      <span className="ax"><i style={{ background: COR_DO_EVENTO[e.tipo] }} />{i < arr.length - 1 ? <s /> : null}</span>
                      <span className="tlc" style={{ paddingBottom: i < arr.length - 1 ? 12 : 0 }}>{e.titulo}<small>{e.detalhe}</small></span>
                    </div>
                  ))}
                </div>
              </div>
              <span className="hl">É a linha do tempo da Gestão de viagens, só com os eventos que explicam a devolução: onde o veículo estava nas horas antes de a janela estourar.</span>
            </>
          ) : null}
        </>
      ) : null}
    </Modal>
  );
}

// o ⋯ da barra no tablet e no celular (Mais ações): Enviar por e-mail e Exportar; no celular, criar a assinatura fica no
// computador (como na T04), e o item diz isso (folha 17, seção 4)
export function MaisAcoes({ celular, bloqueio, aoEnviar, aoExportar }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  const botao = celular
    ? <button ref={ref} type="button" className="bt s io mio" aria-label="Mais ações" aria-haspopup="menu" aria-expanded={aberto} onClick={() => setAberto((v) => !v)}><Icone de={Ellipsis} tamanho={20} /></button>
    : <button ref={ref} type="button" className="btn t07-mais-acoes" aria-label="Mais ações" aria-haspopup="menu" aria-expanded={aberto} onClick={() => setAberto((v) => !v)}><Icone de={Ellipsis} /></button>;
  if (celular) {
    return (
      <>
        {botao}
        <FolhaDeBaixo aberta={aberto} aoFechar={() => setAberto(false)} titulo="Mais ações" classe="t07-folha-acoes">
          <button type="button" className={`t07-acao${bloqueio ? ' ds' : ''}`} aria-disabled={bloqueio ? 'true' : undefined}
            onClick={() => { if (bloqueio) return; setAberto(false); aoExportar(); }}><Icone de={Download} />Exportar{bloqueio ? <kbd>{bloqueio}</kbd> : null}</button>
          <div className="dsk"><Icone de={Monitor} /><span>Criar e editar assinatura fica no computador</span></div>
        </FolhaDeBaixo>
      </>
    );
  }
  return (
    <>
      {botao}
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="mn" role="menu" alinha="fim" rotulo="Mais ações">
        <ItemDoMenu icone={Mail} rotulo="Enviar por e-mail" bloqueio={bloqueio} aoClicar={() => { setAberto(false); aoEnviar(); }} />
        <ItemDoMenu icone={Download} rotulo="Exportar" bloqueio={bloqueio} aoClicar={() => { setAberto(false); aoExportar(); }} />
      </Ancorado>
    </>
  );
}
function ItemDoMenu({ icone, rotulo, bloqueio, aoClicar }) {
  const d = useDica(bloqueio || '');
  return (
    <button type="button" role="menuitem" className={`mi${bloqueio ? ' ds' : ''}`} aria-disabled={bloqueio ? 'true' : undefined}
      onClick={() => { if (!bloqueio) aoClicar(); }} {...(bloqueio ? d : {})}><Icone de={icone} />{rotulo}</button>
  );
}

const MINIMO_DA_TABELA = 1124;
export default function Tripulacoes({ faixa, falta, comPermissao, linhas, numeros, uo, pagina, mostrar, aoPagina, aoMais, aoAbrir, aoLimpar, aoEscolher, refRolagem }) {
  const celular = faixa === 'mob';
  const tablet = faixa === 'tab';
  // no tablet, a tabela rola de lado só quando não cabe: com folga pro mínimo das colunas (as fixas, 924, e a tripulação
  // com o nome mais comprido do mock), ela cabe no cartão; no tablet do quadro (1024) não cabe e rola, como no quadro
  const [janela, setJanela] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1024));
  useEffect(() => {
    const mede = () => setJanela(window.innerWidth);
    window.addEventListener('resize', mede);
    return () => window.removeEventListener('resize', mede);
  }, []);
  const larguraDaTabela = janela - 2 * 20 >= MINIMO_DA_TABELA ? MINIMO_DA_TABELA : 1168;
  // o esmaecido da direita só aparece enquanto há tabela pra rolar daquele lado
  const refTtw = useRef(null);
  const [temMais, setTemMais] = useState(true);
  const confereMais = () => {
    const el = refTtw.current?.querySelector('.tw'); if (!el) return;
    setTemMais(el.scrollWidth - el.clientWidth - el.scrollLeft > 1);
  };
  useEffect(confereMais);
  let conteudo;
  if (falta) {
    conteudo = (
      <div className="tw" style={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column' }}>
        <Pedido falta={falta} texto={falta === 'uc' ? 'A lista mostra as tripulações da unidade de controle escolhida.' : 'A lista mostra as tripulações do período escolhido.'} aoEscolher={aoEscolher} />
      </div>
    );
  } else if (!comPermissao) {
    conteudo = (
      <div className="tw" style={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column' }}>
        <Estado icone={Lock} titulo="Sem acesso a esta aba" texto="Tripulações pede a permissão de tripulações. Peça acesso a um administrador da Log Minas." />
      </div>
    );
  } else {
    const avisos = (
      <>
        <div className="bn inf sb">
          <Icone de={Info} />
          <span className="bc"><b>Nada aqui é coleta nova no app</b><span>{celular ? 'Sai do ponto salvo, do trajeto previsto, da linha do tempo e da ignição do embarcado.' : 'Sai do ponto salvo, do trajeto previsto, da linha do tempo da viagem e da ignição do embarcado.'}</span></span>
        </div>
        <div className="bn wrn sb">
          <Icone de={Lock} />
          <span className="bc"><b>Residência de colaborador é dado pessoal</b><span>{celular ? 'Só vê quem tem a permissão de tripulações, e a consulta fica no Log.' : 'Finalidade: controle de jornada e de desvio de rota. Só vê quem tem a permissão de tripulações, e a consulta fica no Log.'}</span></span>
        </div>
      </>
    );
    const comOcorrencia = linhas.some((l) => l.paradas_em_residencia || l.desvios_de_rota || l.devolucoes_por_falta_de_tempo);
    let lista;
    if (!comOcorrencia) {
      lista = (
        <div className="tw" style={{ flex: '1 1 auto', display: 'flex', width: celular ? 'auto' : undefined }}>
          <Estado icone={Users} titulo="Sem ocorrência no recorte"
            texto={`Nenhuma tripulação${uo ? ` do ${nomeDaUo(uo)}` : ''} teve parada em residência, desvio ou devolução no${NB}período.`}
            acoes={[{ rotulo: 'Limpar filtros', aoClicar: aoLimpar }]} />
        </div>
      );
    } else {
      const pag = paginar(linhas, null, pagina);
      const tabela = (
        <Tabela colunas={colunas} linhas={linhas} pagina={pag.pagina} fixo={false} rotulo="Por tripulação" aoAbrir={aoAbrir} idDaLinha={(l) => l.n}
          rolaDeLado={tablet} larguraMinima={larguraDaTabela} cabecalhoPreso />
      );
      lista = celular ? (
        <>
          <Numeros n={numeros} celular />
          <div className="t07-titulo-cel"><span className="ysh">Por tripulação</span><span className="hl">o cartão abre a linha do tempo</span></div>
          <div className="t07-cartoes">{linhas.slice(0, mostrar).map((l) => <Cartao key={l.n} l={l} aoAbrir={() => aoAbrir(l)} />)}</div>
          <MostrarMais mostrando={Math.min(mostrar, linhas.length)} total={linhas.length} nome="tripulações" aoMais={aoMais} />
        </>
      ) : (
        <>
          <Numeros n={numeros} />
          <span className="ysh">Por tripulação<small>{`${linhas.length} no período · a linha abre a linha do tempo do veículo`}</small></span>
          {tablet ? <div ref={refTtw} className="ttw t07-ttw" onScrollCapture={confereMais}>{tabela}{temMais ? <span className="fade" /> : null}</div> : tabela}
          <Rodape total={pag.total} ini={pag.ini} fim={pag.fim} pagina={pag.pagina} paginas={pag.paginas} nome={pag.total === 1 ? 'tripulação' : 'tripulações'} aoPagina={aoPagina} />
        </>
      );
    }
    conteudo = (
      <>
        {celular ? avisos : <div className="t07-avisos">{avisos}</div>}
        {lista}
      </>
    );
  }
  return (
    <div ref={refRolagem} className="tcont rola so-y com-respiro t07-pagina" tabIndex={-1} id="t07-painel-tripulacoes" role="tabpanel" aria-labelledby="aba-tripulacoes">
      {conteudo}
    </div>
  );
}

export { contaTripulacoes };
