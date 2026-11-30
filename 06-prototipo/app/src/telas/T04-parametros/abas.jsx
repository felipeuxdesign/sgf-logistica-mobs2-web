// O conteúdo de cada aba da T04, nos três aparelhos: no computador e no tablet, a tabela da folha 10 (com a linha de
// 40 ou de 52, C-212) e o rodapé embaixo do cartão (C-154); no celular, um cartão por linha, com o rótulo de cada coluna,
// e o dono da aba no topo, com o que fica no computador (folha 17, seção 4).
import { useLayoutEffect, useRef, useState } from 'react';
import { Check, CircleAlert, CircleX, Download, Ellipsis, History, Info, LoaderCircle, Lock, Mail, Pencil, Plus, Trash2 } from 'lucide-react';
import Icone from '../../ds/Icone.jsx';
import Tabela, { Rodape, MostrarMais, paginar } from '../../ds/Tabela.jsx';
import { Estado, Pedido } from '../../ds/Estados.jsx';
import { useDica } from '../../ds/Dica.jsx';
import { numero, MEIA, NB, conta } from '../../dados/formatos.js';
import { PessoaSeg } from '../../dados/blocos.jsx';
import {
  OPERACAO, nomeDaLinha, textoVelocidade, textoLimite, textoParada, textoAtendimento, textoCapacidade, textoJornada, textoCusto,
  NOME_GRUPO, textoFoto, textoStatusMotivo, nomeUo, textoModeloDaJanela, textoDias, textoVigencia, statusDaJanela,
  linhasDoWhatsapp, linhasDoEmail, textoUsadaEm, CANAL, statusDoEnvio, detalheDoEnvio, destinatarioDoEnvio, P,
  linhasDaIdentidade, EVENTOS_DO_APP, TRAVA, nomeDoRelatorio, resumoDoEscopo, resumoDosDestinatarios, textoFrequencia,
  textoQuando, textoFormato, dataHoraCurta, NOME_SITUACAO, ativoLongo, ativoCurto, ABA,
} from './dados.js';
import { DonoNoCelular, MenuDeAcoes } from './pecas.jsx';
import { useGlobal } from '../../estado/global.jsx';

// as dicas dos ⓘ (decisão 1 da matriz): a frase que o quadro tem pro campo e, onde não tem, a ajuda do PM
export const DICA = {
  operacao: 'Urbana, metropolitana ou rodoviária.',
  parada: 'Tempo parado fora de um local previsto (parada da rota, cerca da unidade organizacional ou local cadastrado) que vira alerta. Pausa aberta no app não conta.',
  atendimento: 'Entra no previsto da rota quando a planilha não informa.',
  capacidade: 'Volumes e peso que a roteirização respeita ao montar a rota.',
  custo: 'Referência do custo previsto das rotas deste modelo.',
  grupo: 'O app pergunta nessa ordem: não-entrega, retorno à unidade organizacional e ocorrência.',
  quem: 'Motivo da torre não aparece no app.',
  destinatarios: 'Cada pessoa só recebe o que o perfil dela pode ver.',
};

const Base = ({ texto }) => <>{' '}<span style={{ marginLeft: 6 }}><span className="tgx ">{texto}</span></span></>;
const Titulo = ({ titulo, linha }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-3)' }}><span className="ysh">{titulo}</span><span className="hl">{linha}</span></div>
);
const Sinal = ({ cor, children }) => <span className="sts"><i style={{ background: cor }} />{children}</span>;

// o fim da lista: no computador e no tablet, o rodapé de 20 em 20; no celular, o Mostrar mais (C-154, P-20)
function Fim({ pag, nome, celular, mostrando, total, aoPagina, aoMais }) {
  if (celular) return <MostrarMais mostrando={mostrando} total={total} nome={nome} aoMais={aoMais} />;
  return <Rodape total={pag.total} ini={pag.ini} fim={pag.fim} pagina={pag.pagina} paginas={pag.paginas} nome={nome} aoPagina={aoPagina} />;
}

// o cartão do tablet: a tabela dentro do cartão, que rola de lado quando é mais larga, com o degradê na borda (P8)
function NoCartao({ tablet, degrade, children }) {
  if (!tablet) return children;
  return <div className="ttw">{children}{degrade ? <span className="fade" aria-hidden="true" /> : null}</div>;
}

// as larguras em que cada tabela cabe inteira no cartão, medidas com o mock (a linha mais comprida de cada coluna):
// abaixo delas, a tabela troca de arranjo em vez de rolar de lado (direção do Felipe, 29/11/2026; a das Rotas é a régua)
const CABE = { modelos: 994, modelosJunta: 878, envio: 920, janelas: 730, identidade: 846 };
const cabe = (util, min) => !util || util >= min;

// o cartão do tablet e do computador apertado: o do celular, que abre o mesmo que a linha (o toque e o Enter)
function CartaoQueAbre({ rotulo, aoAbrir, children }) {
  return (
    <div className="mcd t04-cartao-toque" role="button" tabIndex={0} aria-label={rotulo} onClick={aoAbrir}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aoAbrir(); } }}>{children}</div>
  );
}

// ---------------------------------------------------------------- Modelos de ativo (T04-00, T04-01, T04-02)
export function AbaModelos({ linhas, faixa, util, pagina, mostrar, aoPagina, aoMais, aoAbrir }) {
  const celular = faixa === 'mob';
  const tablet = faixa === 'tab';
  // dez colunas onde cabem; o ano e a operação embaixo do modelo onde não cabem; cartões em duas colunas onde nem assim
  const arranjo = cabe(util, CABE.modelos) ? 'dez' : cabe(util, CABE.modelosJunta) ? 'junta' : 'cartoes';
  const pag = paginar(linhas, null, pagina);
  const corpo = (l) => (
    <dl className="kvl">
      <dt>Operação</dt><dd>{OPERACAO[l.operacao] ?? MEIA}</dd>
      <dt>Ativos</dt><dd>{numero(l.ativos.length)}</dd>
      <dt>Velocidade</dt><dd>{textoVelocidade(l)}<small>{textoLimite(l)}</small></dd>
      <dt>Parada não prevista</dt><dd>{textoParada(l)}</dd>
      <dt>Atendimento</dt><dd>{textoAtendimento(l)}</dd>
      <dt>Capacidade</dt><dd>{textoCapacidade(l)}</dd>
      <dt>Jornada</dt><dd>{textoJornada(l)}</dd>
      <dt>Custo por km</dt><dd>{textoCusto(l)}</dd>
    </dl>
  );
  const titulo = (l) => <div className="mch"><span className="mct"><span><b>{l.modelo}</b>{l.base ? <Base texto="base" /> : null}</span></span></div>;
  if (celular) {
    const vis = linhas.slice(0, mostrar);
    return (
      <>
        <DonoNoCelular dono={ABA['modelos-de-ativo'].dono} linha="Criar e editar linhas fica no computador" />
        <div className="t04-cartoes">{vis.map((l) => <div className="mcd" key={l.id}>{titulo(l)}{corpo(l)}</div>)}</div>
        <Fim celular mostrando={Math.min(mostrar, linhas.length)} total={linhas.length} nome="linhas" aoMais={aoMais} />
      </>
    );
  }
  const cabecalho = <Titulo titulo="Por modelo, ano e operação" linha="clique na linha pra configurar · o modelo base vale pros anos sem linha própria" />;
  if (arranjo === 'cartoes') {
    // com o ano no título, que o cartão do tablet tem lugar (o do celular segue o quadro, sem o ano)
    return (
      <>
        {cabecalho}
        <div className="t04-cartoes">{pag.fatia.map((l) => (
          <CartaoQueAbre key={l.id} rotulo={`Configurar ${nomeDaLinha(l)}`} aoAbrir={() => aoAbrir(l)}>
            <div className="mch"><span className="mct"><span><b>{l.modelo}</b>{l.base ? <Base texto="base" /> : null}</span><small>{l.ano}</small></span></div>
            {corpo(l)}
          </CartaoQueAbre>
        ))}</div>
        <Fim pag={pag} nome="linhas" aoPagina={aoPagina} />
      </>
    );
  }
  const junta = arranjo === 'junta';
  const colunas = [
    junta
      ? { id: 'modelo', rotulo: 'Modelo · ano · operação', tdClasse: 'two', celula: (l) => <><b>{l.modelo}</b>{l.base ? <Base texto="base" /> : null}<small>{`${l.ano} · ${OPERACAO[l.operacao] ?? MEIA}`}</small></> }
      : { id: 'modelo', rotulo: 'Modelo', celula: (l) => <><b>{l.modelo}</b>{l.base ? <Base texto="base" /> : null}</> },
    ...(junta ? [] : [
      { id: 'ano', rotulo: 'Ano', alinha: 'r', celula: (l) => l.ano },
      { id: 'operacao', rotulo: 'Operação', iconeDica: Info, dica: DICA.operacao, celula: (l) => OPERACAO[l.operacao] ?? MEIA },
    ]),
    { id: 'ativos', rotulo: 'Ativos', alinha: 'r', celula: (l) => numero(l.ativos.length) },
    { id: 'velocidade', rotulo: 'Velocidade', tdClasse: 'two', celula: (l) => <>{textoVelocidade(l)}<small>{textoLimite(l)}</small></> },
    { id: 'parada', rotulo: 'Parada não prevista', alinha: 'r', iconeDica: Info, dica: DICA.parada, celula: textoParada },
    { id: 'atendimento', rotulo: 'Atendimento', alinha: 'r', iconeDica: Info, dica: DICA.atendimento, celula: textoAtendimento },
    { id: 'capacidade', rotulo: 'Capacidade', alinha: 'r', iconeDica: Info, dica: DICA.capacidade, celula: textoCapacidade },
    { id: 'jornada', rotulo: 'Jornada', alinha: 'r', celula: textoJornada },
    { id: 'custo', rotulo: 'Custo por km', alinha: 'r', iconeDica: Info, dica: DICA.custo, celula: textoCusto },
  ];
  return (
    <>
      {cabecalho}
      <NoCartao tablet={tablet}>
        <Tabela colunas={colunas} linhas={linhas} pagina={pag.pagina} fixo={false} alta aoAbrir={aoAbrir} rotulo="Parâmetros por modelo, ano e operação"
          cabecalhoPreso classeWrap="t04-tab-modelos" />
      </NoCartao>
      <Fim pag={pag} nome="linhas" aoPagina={aoPagina} />
    </>
  );
}

// ---------------------------------------------------------------- Motivos (T04-03, T04-04, T04-19, T04-20)
// as larguras das colunas no computador, na proporção da largura da tabela, pra a coluna não mudar ao ordenar nem ao
// trocar de página: numa página só, as que o T04-03 mede em 1440; paginada, o colgroup do T04-19 e do T04-20 (a mesma
// conta, escrita com duas casas, que o navegador arredonda diferente em 1/64 de pixel)
const LARGURAS_UMA_PAGINA = [424.15625, 131.8125, 147.734375, 154.890625, 171.5, 87.90625];
const LARGURAS_PAGINADA = [424.16, 131.81, 147.73, 154.89, 171.5, 87.91];
// no tablet, as que o T04-03 do tablet mede em 1024 (o respiro da célula é de 8)
const LARGURAS_TABLET = [365.5, 107.5625, 121.609375, 127.921875, 142.578125, 68.828125];
const soma = (xs) => xs.reduce((s, x) => s + x, 0);

export function AbaMotivos({ itens, faixa, pagina, mostrar, ordem, aoOrdenar, aoPagina, aoMais, aoAbrir, aoLimpar }) {
  const celular = faixa === 'mob';
  const tablet = faixa === 'tab';
  const refTw = useRef(null);
  const [largura, setLargura] = useState(1166);
  useLayoutEffect(() => {
    const el = refTw.current;
    if (!el || celular) return undefined;
    const mede = () => { const w = el.clientWidth; if (w) setLargura(w); };
    mede();
    const ro = new ResizeObserver(mede);
    ro.observe(el);
    return () => ro.disconnect();
  }, [celular, tablet, itens.length === 0]);
  const pag = paginar(itens, null, pagina);
  if (celular) {
    const vis = itens.slice(0, mostrar);
    return (
      <>
        <DonoNoCelular dono={ABA.motivos.dono} linha="Criar e editar motivos fica no computador" />
        {itens.length === 0 ? (
          <div className="tw" style={{ flex: '1 1 auto', display: 'flex', width: 'auto' }}>
            <Estado titulo="Nenhum motivo neste filtro" texto="Mude a busca ou limpe os filtros." acoes={[{ rotulo: 'Limpar filtros', aoClicar: aoLimpar }]} />
          </div>
        ) : <div className="t04-cartoes">{vis.map((m) => (
          <div className="mcd" key={m.id}>
            <div className="mch"><span className="mct"><span><b>{m.nome}</b>{m.do_cliente ? <Base texto="do cliente" /> : null}</span></span></div>
            <div className="mst"><Sinal cor={m.status === 'inativo' ? 'var(--neutral-dot)' : 'var(--success)'}>{textoStatusMotivo(m)}</Sinal></div>
            <dl className="kvl">
              <dt>Grupo</dt><dd>{NOME_GRUPO[m.grupo]}</dd>
              <dt>Foto da situação</dt><dd>{m.foto_obrigatoria ? <span className="tgx pri">obrigatória</span> : <span style={{ color: 'var(--muted-foreground)' }}>não pede</span>}</dd>
              <dt>Quem escolhe</dt><dd>{m.quem_escolhe}</dd>
              <dt>Usos em 30 dias</dt><dd>{numero(m.usos_30_dias ?? 0)}</dd>
            </dl>
          </div>
        ))}</div>}
        {itens.length ? <Fim celular mostrando={Math.min(mostrar, itens.length)} total={itens.length} nome="motivos" aoMais={aoMais} /> : null}
      </>
    );
  }
  const larguras = tablet ? LARGURAS_TABLET : itens.length > 20 ? LARGURAS_PAGINADA : LARGURAS_UMA_PAGINA;
  const k = Math.max(0, largura - 48) / soma(larguras);
  const w = (i) => larguras[i] * k;
  const colunas = [
    { id: 'nome', rotulo: 'Motivo', ordena: true, largura: w(0), celula: (m) => <><b>{m.nome}</b>{m.do_cliente ? <Base texto="do cliente" /> : null}</> },
    { id: 'grupo', rotulo: 'Grupo', ordena: true, largura: w(1), iconeDica: Info, dica: DICA.grupo, celula: (m) => NOME_GRUPO[m.grupo] },
    { id: 'foto', rotulo: 'Foto da situação', ordena: true, largura: w(2), celula: (m) => (m.foto_obrigatoria ? <span className="tgx pri">obrigatória</span> : <span style={{ color: 'var(--muted-foreground)' }}>{textoFoto(m)}</span>) },
    { id: 'quem', rotulo: 'Quem escolhe', ordena: true, largura: w(3), iconeDica: Info, dica: DICA.quem, celula: (m) => m.quem_escolhe },
    { id: 'usos', rotulo: 'Usos em 30 dias', ordena: true, alinha: 'r', largura: w(4), celula: (m) => numero(m.usos_30_dias ?? 0) },
    { id: 'status', rotulo: 'Status', ordena: true, largura: w(5), celula: (m) => <Sinal cor={m.status === 'inativo' ? 'var(--neutral-dot)' : 'var(--success)'}>{textoStatusMotivo(m)}</Sinal> },
    { id: 'acao', rotulo: '', largura: 48, thClasse: 'ca', tdClasse: 'ca', celula: (m) => (
      <button type="button" className="bt g io sm" aria-label={`Editar ${m.nome}`} onClick={(e) => { e.stopPropagation(); aoAbrir(m); }}><Icone de={Pencil} /></button>
    ) },
  ];
  const tabela = (
    <Tabela colunas={colunas} linhas={itens} pagina={pag.pagina} ordem={ordem} aoOrdenar={aoOrdenar} aoAbrir={aoAbrir}
      rotulo="Motivos" cabecalhoPreso refWrap={refTw} classeWrap={itens.length ? '' : 't04-sem-linhas'} />
  );
  if (!itens.length) {
    return (
      <div className="tw t04-vazia" style={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column' }}>
        {tabela}
        <Estado titulo="Nenhum motivo neste filtro" texto="Mude a busca ou limpe os filtros." acoes={[{ rotulo: 'Limpar filtros', aoClicar: aoLimpar }]} />
      </div>
    );
  }
  return (
    <>
      <NoCartao tablet={tablet}>{tabela}</NoCartao>
      <Fim pag={pag} nome="motivos" aoPagina={aoPagina} />
    </>
  );
}

// ---------------------------------------------------------------- Janelas de atividade (T04-05, T04-06)
const corDaJanela = (s) => (s === 'ativa' ? 'var(--success)' : s === 'vigencia_vencida' ? 'var(--warning)' : 'var(--neutral-dot)');
const rotuloDaJanela = (s) => (s === 'ativa' ? 'Ativa' : s === 'vigencia_vencida' ? 'Vigência vencida' : null);
function StatusJanela({ j }) {
  const s = statusDaJanela(j);
  const r = rotuloDaJanela(s);
  return r ? <Sinal cor={corDaJanela(s)}>{r}</Sinal> : <span style={{ color: 'var(--muted-foreground)' }}>{MEIA}</span>;
}
const tolerancia = (j) => `${numero(Math.round(j.tolerancia_s / 60))}${NB}min`;

export function AbaJanelas({ itens, faixa, util, pagina, mostrar, aoPagina, aoMais, aoAbrir }) {
  const celular = faixa === 'mob';
  const tablet = faixa === 'tab';
  const pag = paginar(itens, null, pagina);
  if (celular) {
    return (
      <>
        <DonoNoCelular dono={ABA['janelas-de-atividade'].dono} linha="Criar e editar janelas fica no computador" />
        <span className="hl" style={{ padding: '0 var(--space-1)' }}>Fora da janela, veículo em movimento gera o alerta Operação fora do horário previsto.</span>
        <div className="t04-cartoes">{itens.slice(0, mostrar).map((j) => (
          <div className="mcd" key={j.id}>
            <div className="mch"><span className="mct"><span><b>{nomeUo(j.uo)}</b></span><small>{textoModeloDaJanela(j)}</small></span></div>
            <div className="mst"><StatusJanela j={j} /></div>
            <dl className="kvl">
              <dt>Horário</dt><dd>{`${j.das}–${j.ate}`}</dd>
              <dt>Dias</dt><dd>{textoDias(j.dias)}</dd>
              <dt>Tolerância</dt><dd>{tolerancia(j)}</dd>
              <dt>Vigência</dt><dd>{textoVigencia(j)}</dd>
            </dl>
          </div>
        ))}</div>
        <Fim celular mostrando={Math.min(mostrar, itens.length)} total={itens.length} nome="janelas" aoMais={aoMais} />
      </>
    );
  }
  const colunas = [
    { id: 'uo', rotulo: 'UO · modelo', tdClasse: 'two', celula: (j) => <><b>{nomeUo(j.uo)}</b><small>{textoModeloDaJanela(j)}</small></> },
    { id: 'horario', rotulo: 'Horário', tdClasse: 'tn', celula: (j) => `${j.das}–${j.ate}` },
    // onde a tabela não cabe por pouco (768), os dias quebram em duas linhas em vez de a tabela rolar de lado
    { id: 'dias', rotulo: 'Dias', tdClasse: cabe(util, CABE.janelas) ? undefined : 'wrap', celula: (j) => textoDias(j.dias) },
    { id: 'tolerancia', rotulo: 'Tolerância', alinha: 'r', celula: tolerancia },
    { id: 'vigencia', rotulo: 'Vigência', tdClasse: 'tn', celula: textoVigencia },
    { id: 'status', rotulo: 'Status', celula: (j) => <StatusJanela j={j} /> },
    { id: 'acao', rotulo: '', thClasse: 'ca', tdClasse: 'ca', celula: (j) => (
      <button type="button" className="bt g io sm" aria-label="Editar janela" onClick={(e) => { e.stopPropagation(); aoAbrir(j); }}><Icone de={Pencil} /></button>
    ) },
  ];
  return (
    <>
      <Titulo titulo="Horário em que a unidade organizacional opera" linha="fora da janela, veículo em movimento gera o alerta Operação fora do horário previsto" />
      <NoCartao tablet={tablet}>
        <Tabela colunas={colunas} linhas={itens} pagina={pag.pagina} fixo={false} alta aoAbrir={aoAbrir} rotulo="Janelas de atividade" cabecalhoPreso />
      </NoCartao>
      <Fim pag={pag} nome="janelas" aoPagina={aoPagina} />
    </>
  );
}

// ---------------------------------------------------------------- Notificações (T04-07, T04-10, T04-18)
function CartaoDoCanal({ titulo, conectado, linhas, celular }) {
  return (
    <div className="tw" style={{ ...(celular ? { width: 'auto' } : { flex: '1 1 360px', minWidth: 0 }), padding: '4px var(--space-4) var(--space-2)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: 48, borderBottom: '1px solid var(--border)' }}>
        <b style={{ fontSize: 14, fontWeight: 600 }}>{titulo}</b><span className="sp" style={{ flex: 1 }} />
        {conectado ? <span className="tgx suc"><i />Conectado</span> : <span className="tgx "><i />Não ativado</span>}
      </div>
      <dl className="kvl" style={{ margin: 0, gridTemplateColumns: '112px minmax(0, 1fr)' }}>
        {linhas.map(([dt, dd]) => [<dt key={`t${dt}`}>{dt}</dt>, <dd key={`d${dt}`}>{dd}</dd>])}
      </dl>
    </div>
  );
}

function Destinatario({ h }) {
  const d = destinatarioDoEnvio(h);
  if (d.pessoa) return <><PessoaSeg mat={d.pessoa} nome={d.nome} />{d.resto}</>;
  return d.texto;
}

export function AbaNotificacoes({ listas, historico, whatsapp, faixa, ordemHora, aoOrdenarHora, aoNovaLista, aoEditarLista, aoExcluirLista, aoExportar }) {
  const celular = faixa === 'mob';
  const tablet = faixa === 'tab';
  const conectado = whatsapp === 'conectado';
  const hist = ordemHora === 'asc' ? [...historico].reverse() : historico;
  const canais = (
    <>
      <CartaoDoCanal titulo="WhatsApp Business" conectado={conectado} linhas={linhasDoWhatsapp(whatsapp)} celular={celular} />
      <CartaoDoCanal titulo="E-mail" conectado linhas={linhasDoEmail(whatsapp)} celular={celular} />
    </>
  );
  const cabecalhoHistorico = (
    <span className="ysh" style={celular ? { padding: 'var(--space-2) var(--space-1) 0' } : undefined}>{`Histórico de envios · ${dataCurtaDoDia()}`}<small>{conta(historico.length, 'envio hoje', 'envios hoje')}</small></span>
  );
  if (celular) {
    return (
      <>
        <DonoNoCelular dono={ABA.notificacoes.dono} linha="Configurar canais e listas fica no computador" />
        <div className="t04-cartoes">{canais}</div>
        {cabecalhoHistorico}
        <div className="t04-cartoes">{hist.map((h, i) => {
          const s = statusDoEnvio(h.status);
          const det = detalheDoEnvio(h);
          return (
            <div className="mcd" key={`${h.hora}-${i}`}>
              <div className="mch"><span className="mct"><span><b><Destinatario h={h} /></b></span><small>{h.hora}</small></span></div>
              <div className="mst"><Sinal cor={s.cor}>{s.rotulo}</Sinal>{det ? <small>{det}</small> : null}</div>
              <dl className="kvl"><dt>Canal</dt><dd>{CANAL[h.canal]}</dd><dt>Registro</dt><dd>{h.registro}</dd></dl>
            </div>
          );
        })}</div>
        <span className="ysh" style={{ padding: 'var(--space-2) var(--space-1) 0' }}>Listas de destinatários</span>
        <div className="t04-cartoes">{listas.map((l) => (
          <div className="mcd" key={l.id}>
            <div className="mch"><span className="mct"><span><b>{l.nome}</b></span></span></div>
            <dl className="kvl">
              <dt>Pessoas</dt><dd>{numero(l.contagem.pessoas)}</dd>
              <dt>WhatsApp com opt-in</dt><dd>{conectado && l.contagem.whatsapp_com_optin != null ? numero(l.contagem.whatsapp_com_optin) : MEIA}</dd>
              <dt>E-mail</dt><dd>{numero(l.contagem.email)}</dd>
              <dt>Usada em</dt><dd>{textoUsadaEm(l.usada_em_areas)}</dd>
            </dl>
          </div>
        ))}</div>
      </>
    );
  }
  const colListas = [
    { id: 'lista', rotulo: 'Lista', celula: (l) => <b>{l.nome}</b> },
    { id: 'pessoas', rotulo: 'Pessoas', alinha: 'r', celula: (l) => numero(l.contagem.pessoas) },
    { id: 'optin', rotulo: 'WhatsApp com opt-in', alinha: 'r', celula: (l) => {
      if (!conectado || l.contagem.whatsapp_com_optin == null) return <span style={{ color: 'var(--muted-foreground)' }}>{MEIA}</span>;
      const sem = l.contagem.pessoas - l.contagem.whatsapp_com_optin;
      return <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>{sem > 0 ? <span className="tgx wrn">{`${sem} sem opt-in`}</span> : null}{numero(l.contagem.whatsapp_com_optin)}</span>;
    } },
    { id: 'email', rotulo: 'E-mail', alinha: 'r', celula: (l) => numero(l.contagem.email) },
    { id: 'usada', rotulo: 'Usada em', celula: (l) => textoUsadaEm(l.usada_em_areas) },
    { id: 'acao', rotulo: '', thClasse: 'ca', tdClasse: 'ca', celula: (l) => (
      <MenuDeAcoes rotulo="Mais ações" icone={Ellipsis} itens={[
        { rotulo: 'Editar', icone: Pencil, aoClicar: () => aoEditarLista(l) },
        { rotulo: 'Excluir', icone: Trash2, perigo: true, bloqueio: l.usada_em_areas ? `Usada em ${textoUsadaEm(l.usada_em_areas)}` : null, aoClicar: () => aoExcluirLista(l) },
      ]} />
    ) },
  ];
  const colHist = [
    { id: 'hora', rotulo: 'Hora', largura: 80, ordena: true, tdClasse: 'tn', celula: (h) => h.hora },
    { id: 'destinatario', rotulo: 'Destinatário', celula: (h) => <Destinatario h={h} /> },
    { id: 'canal', rotulo: 'Canal', celula: (h) => CANAL[h.canal] },
    { id: 'registro', rotulo: 'Registro', tdClasse: 'tn', celula: (h) => h.registro },
    { id: 'status', rotulo: 'Status', tdClasse: (h) => (detalheDoEnvio(h) ? 'two' : ''), celula: (h) => {
      const s = statusDoEnvio(h.status); const det = detalheDoEnvio(h);
      return <><Sinal cor={s.cor}>{s.rotulo}</Sinal>{det ? <small>{det}</small> : null}</>;
    } },
  ];
  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)', alignItems: 'flex-start' }}>{canais}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        <span className="ysh">Listas de destinatários</span><span className="sp" style={{ flex: 1 }} />
        <button type="button" className="bt s sm lead nar" onClick={aoNovaLista}><Icone de={Plus} />Nova lista</button>
      </div>
      <NoCartao tablet={tablet}>
        <Tabela colunas={colListas} linhas={listas} paginar={false} fixo={false} rotulo="Listas de destinatários" aoAbrir={aoEditarLista} rolaDeLado={tablet} />
      </NoCartao>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        {cabecalhoHistorico}<span className="sp" style={{ flex: 1 }} />
        <button type="button" className="bt s sm lead" onClick={aoExportar}><Icone de={Download} />Exportar</button>
      </div>
      <NoCartao tablet={tablet}>
        <Tabela colunas={colHist} linhas={hist} paginar={false} fixo={false} alta rotulo="Histórico de envios" idDaLinha={(h) => `${h.hora}-${h.registro}-${h.canal}-${h.status}-${h.destinatario.pessoa || h.destinatario.email || (h.destinatario.listas || []).join('+')}`}
          ordem={{ col: 'hora', dir: ordemHora === 'asc' ? 'asc' : 'desc' }} aoOrdenar={aoOrdenarHora} cabecalhoPreso rolaDeLado={tablet} />
      </NoCartao>
    </>
  );
}
const dataCurtaDoDia = () => { const d = P.notificacoes.historico.dia; return `${d.slice(8, 10)}/${d.slice(5, 7)}`; };

// ---------------------------------------------------------------- Identidade e acesso (T04-08, T04-11)
export function AbaIdentidade({ identidade, faixa, util }) {
  const celular = faixa === 'mob';
  const tablet = faixa === 'tab';
  const linhas = linhasDaIdentidade(identidade);
  const aviso = (
    <div className="bn sb inf"><Icone de={Info} /><div className="bc"><b>É daqui que o app do funcionário se conecta</b><span>O código da empresa é o primeiro campo do login: o funcionário digita uma vez e o aparelho guarda. Sempre por código digitado, sem QR e sem convite.</span></div></div>
  );
  const eventos = EVENTOS_DO_APP.map(([dt, dd]) => [<dt key={`t${dt}`}>{dt}</dt>, <dd key={`d${dt}`}>{dd}</dd>]);
  const trava = (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {TRAVA.map(([t, s]) => (
        <div className="ysr" key={t}><span style={{ color: 'var(--success)', display: 'inline-flex' }}><Icone de={Check} /></span><span className="yst"><span>{t}</span><small className="hl">{s}</small></span></div>
      ))}
    </div>
  );
  if (celular) {
    return (
      <>
        <DonoNoCelular dono={ABA['identidade-e-acesso'].dono} linha="Editar fica no computador" />
        {aviso}
        <div className="mcd">
          <dl className="kvl" style={{ gridTemplateColumns: '112px minmax(0, 1fr)' }}>
            {linhas.map((l) => [<dt key={`t${l.id}`}>{l.parametro}</dt>, <dd key={`d${l.id}`}>{l.valor}<small>{l.governa}</small></dd>])}
          </dl>
        </div>
        <div className="mcd">
          <div className="mch"><span className="mct"><span><b>Eventos que o app devolve</b></span></span></div>
          <dl className="kvl">{eventos}</dl>
        </div>
        <div className="mcd">
          <div className="mch"><span className="mct"><span><b>Trava de encerramento</b></span><small>O app não encerra rota pela metade. Estas são as condições:</small></span></div>
          {trava}
        </div>
      </>
    );
  }
  // onde não cabe numa linha, o Parâmetro e o Valor ficam do tamanho do texto e a sobra vai pro que governa
  const inteira = cabe(util, CABE.identidade);
  const colunas = [
    { id: 'parametro', rotulo: 'Parâmetro', largura: inteira ? 200 : undefined, celula: (l) => <b>{l.parametro}</b> },
    { id: 'valor', rotulo: 'Valor', largura: inteira ? 280 : undefined, tdClasse: 'tn', celula: (l) => l.valor },
    // o que governa quebra em linhas onde a tabela não cabe numa linha só, em vez de rolar de lado
    { id: 'governa', rotulo: 'O que governa no app', tdClasse: inteira ? undefined : 'wrap', celula: (l) => l.governa },
  ];
  return (
    <>
      {aviso}
      <NoCartao tablet={tablet}>
        <Tabela colunas={colunas} linhas={linhas} paginar={false} fixo={false} rotulo="Identidade e acesso" />
      </NoCartao>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)', alignItems: 'flex-start' }}>
        <div className="tw" style={{ flex: '1 1 420px', minWidth: 0, padding: '4px var(--space-4) var(--space-2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', height: 48, borderBottom: '1px solid var(--border)' }}><b style={{ fontSize: 14, fontWeight: 600 }}>Eventos que o app devolve</b></div>
          <dl className="kvl" style={{ margin: 0, gridTemplateColumns: '200px minmax(0, 1fr)' }}>{eventos}</dl>
        </div>
        <div className="tw" style={{ flex: '1 1 420px', minWidth: 0, padding: '4px var(--space-4) var(--space-2)', alignSelf: 'flex-start' }}>
          <div style={{ display: 'flex', alignItems: 'center', height: 48, borderBottom: '1px solid var(--border)' }}><b style={{ fontSize: 14, fontWeight: 600 }}>Trava de encerramento</b></div>
          <p className="hl" style={{ margin: '12px 0 4px', fontSize: 13, lineHeight: '20px' }}>O app não encerra rota pela metade. Estas são as condições:</p>
          {trava}
        </div>
      </div>
    </>
  );
}

// ---------------------------------------------------------------- Envio de relatórios (T04-12 a T04-16)
function Situacao({ a }) {
  if (a.situacao === 'falhou') return <span className="tgx dst"><Icone de={CircleX} t={14} />{NOME_SITUACAO.falhou}</span>;
  if (a.situacao === 'reenviando') return <span className="tgx inf"><Icone de={LoaderCircle} t={14} />{NOME_SITUACAO.reenviando}</span>;
  if (a.situacao === 'entregue') return <span className="tgx suc"><i />{NOME_SITUACAO.entregue}</span>;
  return <span style={{ color: 'var(--muted-foreground)' }}>{MEIA}</span>;
}
function Escopo({ a, curto }) {
  const e = resumoDoEscopo(a);
  if (!e.ativo) return e.texto;
  if (curto) return ativoCurto(e.ativo);
  const partes = ativoLongo(e.ativo).split(' | ');
  return partes.map((p, i) => <span key={i}>{i ? ' | ' : ''}<span className="seg">{p}</span></span>);
}
const textoDoEscopo = (a, curto) => { const e = resumoDoEscopo(a); return e.ativo ? (curto ? ativoCurto(e.ativo) : ativoLongo(e.ativo)) : e.texto; };
function UltimoEnvio({ a }) {
  if (!a.ultimo_envio) return MEIA;
  return dataHoraCurta(a.ultimo_envio.data_hora);
}
const pedeAtencao = (a) => a.situacao === 'falhou' || a.situacao === 'reenviando';
// a assinatura que falhou no aviso do topo (R12)
function AvisoDeFalha({ a, celular, aoVer }) {
  const h = a.historico?.find((x) => x.situacao === 'falhou');
  const quando = h ? `${h.agendado.slice(8, 10)}/${h.agendado.slice(5, 7)}` : '';
  const n = h ? h.tentativas.length : 3;
  return (
    <div className="bn sb dst">
      <Icone de={CircleAlert} />
      <span className="bc"><b>1 assinatura não está chegando</b><span>{`${nomeDoRelatorio(a.relatorio)} falhou em ${quando}, nas ${n} tentativas.${celular ? '' : ' O dono da assinatura foi avisado.'}`}</span></span>
      {celular ? null : <span className="ba"><button type="button" className="bt g sm" onClick={aoVer}>Ver o histórico</button></span>}
    </div>
  );
}
// os destinatários na célula: o avulso em cima, as pessoas embaixo; com mais de dois, `e mais N`, com todos na dica
function Destinatarios({ a }) {
  const d = resumoDosDestinatarios(a.destinatarios);
  const dica = useDica(d.todos);
  if (a.destinatarios.length > 2) {
    return <span tabIndex={0} aria-label={d.todos} style={{ display: 'block' }} {...dica}>{d.linha1}<small>{d.linha2}</small></span>;
  }
  return <>{d.linha1}{d.linha2 ? <small>{d.linha2}</small> : null}</>;
}
function BotaoHistoricoSo({ a, aoVer }) {
  const rotulo = `Histórico de ${nomeDoRelatorio(a.relatorio)}`;
  const dica = useDica(rotulo);
  return <button type="button" className="bt g io sm" aria-label={rotulo} onClick={(e) => { e.stopPropagation(); aoVer(a); }} {...dica}><Icone de={History} /></button>;
}

export function AbaEnvio({ assinaturas, faixa, util, pagina, mostrar, aoPagina, aoMais, aoVer, aoEditar, aoExcluir, aoNova }) {
  const { largura: janela } = useGlobal();
  const celular = faixa === 'mob';
  const tablet = faixa === 'tab';
  // abaixo de 1440 a tabela do computador não cabe (precisa de ~1160): vale o arranjo do tablet, que precisa de ~930
  const compacta = tablet || janela < 1440;
  const falhas = assinaturas.filter((a) => a.situacao === 'falhou');
  const pag = paginar(assinaturas, null, pagina);
  if (!assinaturas.length) {
    return (
      <>
        {celular ? <DonoNoCelular dono={ABA['envio-de-relatorios'].dono} linha="Criar e editar assinatura fica no computador" /> : null}
        <div className="tw" style={{ flex: '1 1 auto', display: 'flex', ...(celular ? { width: 'auto' } : null) }}>
          <Estado icone={Mail} titulo="Nenhum relatório chega sozinho ainda"
            texto={celular ? 'A assinatura se cria no computador: o relatório, a frequência e quem recebe.' : 'Assine um relatório e escolha a frequência, o formato e quem recebe por e-mail.'}
            acoes={celular ? [] : [{ rotulo: 'Nova assinatura', icone: Plus, primario: true, aoClicar: aoNova }]} classe="t04-vazio-envio" />
        </div>
      </>
    );
  }
  if (celular) {
    // a que pede atenção primeiro; as outras pelo último envio, a mais recente primeiro (decisão 22)
    const ordem = [...assinaturas].map((a, i) => [a, i]).sort(([a, ia], [b, ib]) => (pedeAtencao(b) - pedeAtencao(a))
      || String(b.ultimo_envio?.data_hora || '').localeCompare(String(a.ultimo_envio?.data_hora || '')) || (ia - ib)).map(([a]) => a);
    return (
      <>
        <DonoNoCelular dono={ABA['envio-de-relatorios'].dono} linha="Criar e editar assinatura fica no computador" />
        {falhas.length ? <AvisoDeFalha a={falhas[0]} celular /> : null}
        <div className="t04-cartoes">{ordem.slice(0, mostrar).map((a) => {
          const d = resumoDosDestinatarios(a.destinatarios);
          return (
            <div className="mcd t04-cartao-toque" key={a.id} role="button" tabIndex={0} aria-label={`Histórico de envio de ${nomeDoRelatorio(a.relatorio)}`}
              onClick={() => aoVer(a)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aoVer(a); } }}>
              <div className="mch"><span className="mct"><span><b>{nomeDoRelatorio(a.relatorio)}</b></span><small>{resumoDoEscopo(a).ativo ? ativoLongo(resumoDoEscopo(a).ativo) : resumoDoEscopo(a).texto}</small></span></div>
              <div className="mst"><Situacao a={a} />{a.situacao === 'falhou' ? <small className="ycf">{`${a.ultimo_envio?.tentativa}ª tentativa · toque pra ver o histórico`}</small> : null}</div>
              <dl className="kvl">
                <dt>Quando</dt><dd>{textoQuando(a)}</dd>
                <dt>Formato</dt><dd>{textoFormato(a.formatos)}</dd>
                <dt>Destinatários</dt><dd>{d.umaLinha}</dd>
                <dt>Último envio</dt><dd><UltimoEnvio a={a} /></dd>
              </dl>
            </div>
          );
        })}</div>
        <Fim celular mostrando={Math.min(mostrar, assinaturas.length)} total={assinaturas.length} nome="assinaturas" aoMais={aoMais} />
      </>
    );
  }
  const colunaUltimo = { id: 'ultimo', rotulo: 'Último envio', largura: compacta ? 104 : 124, tdClasse: (a) => (a.situacao === 'falhou' || a.situacao === 'reenviando' ? 'two tn' : 'tn'), celula: (a) => (
    <><UltimoEnvio a={a} />{a.situacao === 'falhou' ? <small className="ycf">{`${a.ultimo_envio?.tentativa}ª tentativa`}</small> : a.situacao === 'reenviando' ? <small className="">agora, reenvio</small> : null}</>
  ) };
  const colunaDest = { id: 'destinatarios', rotulo: 'Destinatários', largura: compacta ? 208 : 236, tdClasse: 'two', iconeDica: Info, dica: DICA.destinatarios, celula: (a) => <Destinatarios a={a} /> };
  const menu = (a) => (
    <MenuDeAcoes rotulo={`Mais ações de ${nomeDoRelatorio(a.relatorio)}`} icone={Ellipsis} itens={[
      { rotulo: 'Editar', icone: Pencil, aoClicar: () => aoEditar(a) },
      { rotulo: 'Excluir', icone: Trash2, perigo: true, aoClicar: () => aoExcluir(a) },
    ]} />
  );
  if (!cabe(util, CABE.envio)) {
    // a tabela compacta não cabe: cada assinatura vira o cartão do celular, com o Histórico e o ⋯ no título; tocar no
    // cartão abre o histórico, como a linha
    return (
      <>
        {falhas.length ? <AvisoDeFalha a={falhas[0]} aoVer={() => aoVer(falhas[0])} /> : null}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}><span className="ysh">Assinaturas<small>{conta(assinaturas.length, 'relatório chega sozinho', 'relatórios chegam sozinhos')}</small></span></div>
        <div className="t04-cartoes">{pag.fatia.map((a) => {
          const d = resumoDosDestinatarios(a.destinatarios);
          return (
            <div className="mcd t04-cartao-toque" key={a.id} onClick={() => aoVer(a)}>
              <div className="mch">
                <span className="mct"><span><b>{nomeDoRelatorio(a.relatorio)}</b></span><small>{textoDoEscopo(a)}</small></span>
                <span style={{ display: 'flex', gap: 2, flex: '0 0 auto' }}><BotaoHistoricoSo a={a} aoVer={aoVer} />{menu(a)}</span>
              </div>
              <div className="mst"><Situacao a={a} />{a.situacao === 'falhou' ? <small className="ycf">{`${a.ultimo_envio?.tentativa}ª tentativa`}</small> : null}</div>
              <dl className="kvl">
                <dt>Quando</dt><dd>{textoQuando(a)}</dd>
                <dt>Formato</dt><dd>{textoFormato(a.formatos)}</dd>
                <dt>Destinatários</dt><dd>{d.umaLinha}</dd>
                <dt>Último envio</dt><dd><UltimoEnvio a={a} /></dd>
              </dl>
            </div>
          );
        })}</div>
        <Fim pag={pag} nome="assinaturas" aoPagina={aoPagina} />
        <span className="hl" style={{ maxWidth: 760 }}>Envio que falha é repetido três vezes, com 15 min entre as tentativas. Depois disso, a assinatura fica em vermelho aqui e o dono dela recebe o aviso.</span>
      </>
    );
  }
  const colunas = compacta ? [
    { id: 'relatorio', rotulo: 'Relatório · escopo', tdClasse: 'two t04-col-elastica', celula: (a) => <><b title={nomeDoRelatorio(a.relatorio)}>{nomeDoRelatorio(a.relatorio)}</b><small title={textoDoEscopo(a, true)}><Escopo a={a} curto /></small></> },
    { id: 'quando', rotulo: 'Quando', largura: 176, celula: textoQuando },
    { id: 'formato', rotulo: 'Formato', largura: 92, celula: (a) => textoFormato(a.formatos) },
    colunaDest, colunaUltimo,
    { id: 'situacao', rotulo: 'Situação', largura: 124, celula: (a) => <Situacao a={a} /> },
    { id: 'acao', rotulo: '', largura: 84, thClasse: 'ca', tdClasse: 'ca', celula: (a) => (
      <span style={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}><BotaoHistoricoSo a={a} aoVer={aoVer} />{menu(a)}</span>
    ) },
  ] : [
    { id: 'relatorio', rotulo: 'Relatório · escopo', tdClasse: 'two', celula: (a) => <><b>{nomeDoRelatorio(a.relatorio)}</b><small><Escopo a={a} /></small></> },
    { id: 'frequencia', rotulo: 'Frequência', largura: 148, celula: textoFrequencia },
    { id: 'horario', rotulo: 'Horário', largura: 76, tdClasse: 'tn', celula: (a) => a.horario },
    { id: 'formato', rotulo: 'Formato', largura: 100, celula: (a) => textoFormato(a.formatos) },
    colunaDest, colunaUltimo,
    { id: 'situacao', rotulo: 'Situação', largura: 132, celula: (a) => <Situacao a={a} /> },
    { id: 'acao', rotulo: '', largura: 148, thClasse: 'ca', tdClasse: 'ca', celula: (a) => (
      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 2 }}>
        <button type="button" className="bt g sm lead" onClick={(e) => { e.stopPropagation(); aoVer(a); }}><Icone de={History} />Histórico</button>{menu(a)}
      </span>
    ) },
  ];
  return (
    <>
      {falhas.length ? <AvisoDeFalha a={falhas[0]} aoVer={() => aoVer(falhas[0])} /> : null}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}><span className="ysh">Assinaturas<small>{conta(assinaturas.length, 'relatório chega sozinho', 'relatórios chegam sozinhos')}</small></span></div>
      <Tabela colunas={colunas} linhas={assinaturas} pagina={pag.pagina} fixo={false} alta aoAbrir={aoVer} rotulo="Assinaturas" cabecalhoPreso />
      <Fim pag={pag} nome="assinaturas" aoPagina={aoPagina} />
      <span className="hl" style={{ maxWidth: 760 }}>Envio que falha é repetido três vezes, com 15 min entre as tentativas. Depois disso, a assinatura fica em vermelho aqui e o dono dela recebe o aviso.</span>
    </>
  );
}

// ---------------------------------------------------------------- os estados da aba
// sem acesso (R10, T04-09): a aba e o dono ficam; o conteúdo vira o sem acesso da 09, com o nome da aba no texto
export function SemAcesso({ aba, faixa }) {
  return (
    <>
      {faixa === 'mob' ? <DonoNoCelular dono={aba.dono} /> : null}
      <div className="tw" style={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column', ...(faixa === 'mob' ? { width: 'auto' } : null) }}>
        <Estado icone={Lock} titulo="Sem acesso a esta aba" texto={`${aba.rotulo} é do administrador. Peça${NB}acesso a um administrador da Log Minas.`} />
      </div>
    </>
  );
}
// sem UC (R16, C-156, T04-17): o pedido no lugar do conteúdo da aba, com o Escolher a UC
export function SemUc({ aba, faixa, aoEscolher }) {
  return (
    <>
      {faixa === 'mob' ? <DonoNoCelular dono={aba.dono} /> : null}
      <div className="tw" style={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column', ...(faixa === 'mob' ? { width: 'auto' } : null) }}>
        <Pedido falta="uc" texto="Os parâmetros valem pra unidade de controle escolhida." aoEscolher={aoEscolher} />
      </div>
    </>
  );
}

