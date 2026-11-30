// T08 · Gestão de viagens (02-telas/T08-gestao-de-viagens): conferir a execução de cada viagem do dia. A lista em cima,
// agrupada por UO enquanto a UO está vazia (R1), e o detalhe da viagem escolhida embaixo: o mapa em painel com o player,
// o previsto × realizado e o histórico por parada (R2, R3). As exceções no ⋯ da viagem (R5, R7, R8) e na parada não
// entregue (R6); as fotos (R4); o dia sem viagem (R10); a paginação de 20 (R11); o pedido do filtro que falta (R12).
// O recorte mora no endereço (P-03): uo, data ('nenhum' = vazia), rota, status, motorista, ordem, pagina, viagem (o id
// do mock, `2026-09-17/R-014`, ou a rota do dia), aba e, no celular, aberta. É assim que a T05, a T07, a T09 e a T11
// abrem a viagem: `/gestao-de-viagens?viagem=2026-09-17/R-014`. O `?ref=` abre o quadro (P-04, recorteDaRef).
import { useCallback, useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState } from 'react';
import { ChevronLeft, History, CalendarClock, Info, Truck, Ellipsis } from 'lucide-react';
import { Topo } from '../../casca/Casca.jsx';
import Toolbar from '../../ds/Filtros.jsx';
import Tabela, { Rodape, MostrarMais, paginar } from '../../ds/Tabela.jsx';
import { Estado, Pedido } from '../../ds/Estados.jsx';
import Icone from '../../ds/Icone.jsx';
import { useDica } from '../../ds/Dica.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { useBusca, useVaiPara } from '../../estado/endereco.js';
import { PESSOAS } from '../../dados/mock.js';
import { numero, dataCurta, ativo, ativoDuasLinhas, pessoa, semViuva, MEIA } from '../../dados/formatos.js';
import { HOJE } from '../../simulacao/relogio.js';
import MapaDaViagem, { EtiquetaDaViagem } from './pecas/MapaDaViagem.jsx';
import { PrevistoRealizado, Historico, temHistorico, EtiquetaCorrigido, DetalheDaViagem } from './pecas/Detalhe.jsx';
import Fotos from './pecas/Fotos.jsx';
import { CorrigirKm, JustificarNaoEntrega, CancelarViagem } from './pecas/Excecao.jsx';
import { MaisAcoes, FolhaDeAcoes } from './pecas/Menu.jsx';
import {
  mundoInicial, cancela, corrige, justifica, viagensDoDia, rotasDoDia, ordena, resumo, textoDoResumo, rotuloDoGrupo, STATUS, ORDEM_DO_FILTRO,
  sinal, textoDasEntregas, kmDaViagem, corrigido, aFazer, casoDaAcao, fotosDaParada,
} from './dados.js';
import { opcoesDeUc, opcoesDeUo } from '../../dados/opcoes.js';
import './T08.css';

const R014 = '2026-09-17/R-014';
const R022 = '2026-09-17/R-022';
const R031 = '2026-09-17/R-031';
const DICA_DO_KM = 'Km da telemetria. O corrigido leva a etiqueta corrigido.';

// o que cada referência pede (02-telas/T08-gestao-de-viagens/estados.md); no celular, a viagem dos momentos 01 a 04 abre
// em tela cheia (responsivo.md da tela)
function recorteDaRef(ref) {
  switch (ref) {
    case 'T08-01': return { viagem: R022, aba: 'eventos', aberta: true };
    case 'T08-02': return { viagem: R014, aberta: true, fotos: { id: R014, indice: 0 } };
    case 'T08-03': return { viagem: R022, aba: 'eventos', aberta: true, corrigir: R022 };
    case 'T08-04': return { viagem: R022, aba: 'eventos', aberta: true, justificar: { id: R022, parada: 7 } };
    case 'T08-05': return { menu: R031 };
    case 'T08-06': return { cancelar: R031 };
    case 'T08-07': return { cancelada: R031 };
    case 'T08-08': return { data: '2026-09-21' };
    case 'T08-09': return { semUc: true };
    case 'T08-10': return { data: null };
    // o player no meio da manhã (09:00) e o cartão da parada 4 (piloto 27, promovida em 1/12)
    case 'T08-11': return { viagem: R014, aberta: true, playerEm: 9 * 60 };
    case 'T08-12': return { viagem: R014, aberta: true, parada: 4 };
    // o dia com 22 viagens (caso de volume, sem quadro; 03/12): o T08-00 com as 18 de exemplo, e a lista rola em cima do detalhe
    case 'T08-13': return { viagem: R014, volume: true };
    default: return {};
  }
}

function reduz(m, a) {
  switch (a.tipo) {
    case 'corrige': return { viagens: m.viagens.map((v) => (v.id === a.id ? corrige(v, a.km, a.texto) : v)) };
    case 'justifica': return { viagens: m.viagens.map((v) => (v.id === a.id ? justifica(v, a.parada, a.motivo, a.texto) : v)) };
    case 'cancela': return { viagens: m.viagens.map((v) => (v.id === a.id ? cancela(v, a.texto) : v)) };
    default: return m;
  }
}

// o resumo do dia na barra (folha 16, C-144): a bolinha de cada status com o número; o texto inteiro na dica
function ResumoCurto({ itens }) {
  const texto = textoDoResumo(itens);
  const dica = useDica(texto);
  return (
    <span className="ytx t08-resumo" tabIndex={0} aria-label={texto} {...dica}>
      {itens.map(({ status, n }, i) => (
        <span key={status} className="t08-resumo-item" style={i ? { marginLeft: 4 } : undefined}><i style={sinal(status)} />{n}</span>
      ))}
    </span>
  );
}

function Status({ status }) {
  return <span className="sts"><i style={sinal(status)} />{STATUS[status]?.rotulo ?? status}</span>;
}

// o topo da viagem aberta no celular: o voltar no lugar do menu (C-30)
function TopoDaViagem({ titulo, aoVoltar }) {
  return (
    <header className="topo">
      <button type="button" className="topo-menu" aria-label="Voltar para Gestão de viagens" onClick={aoVoltar}><Icone de={ChevronLeft} tamanho={20} /></button>
      <h2>{titulo}</h2>
    </header>
  );
}

export default function T08() {
  const { uc: ucGlobal, setUc, faixa, toast } = useGlobal();
  const { pega, lista, muda } = useBusca();
  const vai = useVaiPara();
  const ref = pega('ref') || pega('estado');
  const daRef = useMemo(() => recorteDaRef(ref), []); // eslint-disable-line react-hooks/exhaustive-deps
  const refAtual = useMemo(() => recorteDaRef(ref), [ref]);
  const [semUcLocal, setSemUcLocal] = useState(!!daRef.semUc);
  const uc = semUcLocal ? null : ucGlobal;
  const [mundo, despacha] = useReducer(reduz, daRef, mundoInicial);
  const celular = faixa === 'mob';
  const tablet = faixa === 'tab';

  // ---------- o recorte, do endereço; a referência só dá o ponto de partida ----------
  const viagemParam = pega('viagem') ?? refAtual.viagem ?? null;
  const dataParam = pega('data');
  const data = dataParam === 'nenhum' ? null : dataParam || ('data' in refAtual ? refAtual.data : (viagemParam && viagemParam.includes('/') ? viagemParam.split('/')[0] : HOJE));
  const uo = pega('uo') || null;
  const rotas = lista('rota');
  const status = lista('status');
  const motoristas = lista('motorista');
  const dir = pega('ordem') === 'desc' ? 'desc' : 'asc';
  const pagina = Number(pega('pagina') || 1);
  const aba = pega('aba') || refAtual.aba || 'paradas';
  const aberta = celular && (pega('aberta') === '1' || (pega('aberta') == null && !!refAtual.aberta));
  const mostrar = Number(pega('mostrar') || 20);

  // qualquer mudança da pessoa tira a referência do endereço; o que vinha dela vai junto, pra a tela não pular
  const mudaRecorte = useCallback((m, opcoes) => {
    const daRefNoEndereco = ref ? {
      viagem: pega('viagem') ?? refAtual.viagem ?? null,
      aba: pega('aba') ?? refAtual.aba ?? null,
      data: pega('data') ?? ('data' in refAtual ? (refAtual.data == null ? 'nenhum' : refAtual.data) : null),
      aberta: pega('aberta') ?? (refAtual.aberta ? '1' : null),
    } : {};
    muda({ ...daRefNoEndereco, ...m, ref: null, estado: null }, opcoes);
  }, [ref, refAtual, pega, muda]);

  // ---------- as viagens do dia, o recorte e a escolhida ----------
  const doDia = useMemo(() => (uc && data ? viagensDoDia(mundo, data) : []), [mundo, uc, data]);
  const agrupa = !uo;
  const filtradas = useMemo(() => ordena(doDia.filter((v) => (!uo || v.uo === uo)
    && (!rotas.length || rotas.includes(v.rota)) && (!status.length || status.includes(v.status))
    && (!motoristas.length || motoristas.includes(v.motorista))), dir, agrupa), [doDia, uo, rotas.join(), status.join(), motoristas.join(), dir, agrupa]); // eslint-disable-line react-hooks/exhaustive-deps
  const escolhida = useMemo(() => {
    if (!filtradas.length) return null;
    if (viagemParam) {
      const v = filtradas.find((x) => x.id === viagemParam || (!viagemParam.includes('/') && x.rota === viagemParam));
      if (v) return v;
    }
    return filtradas[0]; // trocar o dia ou filtrar escolhe a primeira (D 28/11)
  }, [filtradas, viagemParam]);
  const pag = paginar(filtradas, agrupa ? (v) => v.uo : null, pagina);
  // a tabela rola de lado dentro do cartão só quando não cabe (tablet em pé, P8); deitado, cabe inteira (responsivo.md)
  const { largura } = useGlobal();
  const refLista = useRef(null);
  const [rolaTabela, setRolaTabela] = useState(false);
  useLayoutEffect(() => {
    if (!tablet) { setRolaTabela(false); return; }
    const t = refLista.current?.querySelector('.tbl');
    const caixa = refLista.current;
    if (!t || !caixa) return;
    const antes = t.style.width; t.style.width = 'min-content';
    const minimo = t.getBoundingClientRect().width; t.style.width = antes;
    setRolaTabela(minimo > caixa.clientWidth - 2 + 0.5);
  }, [tablet, largura, filtradas]);

  // ---------- as camadas da tela (nascem da referência; as do endereço nascem abertas, sem animar) ----------
  // o ⋯ do T08-05: o menu no computador e no tablet; no celular, a folha de baixo `Mais ações · R-031`
  const [menu, setMenu] = useState(daRef.menu && !celular ? daRef.menu : null);
  const [folha, setFolha] = useState(daRef.menu && celular ? { id: daRef.menu, aberta: true } : null); // { id, aberta }
  const [fotos, setFotos] = useState(() => {
    if (!daRef.fotos) return null;
    const v = mundo.viagens.find((x) => x.id === daRef.fotos.id);
    return v ? { v, lista: v.fotos || [], indice: daRef.fotos.indice } : null;
  });
  const [fachada, setFachada] = useState(null);
  const [corrigir, setCorrigir] = useState(daRef.corrigir ? { id: daRef.corrigir, aberto: true } : { id: null, aberto: false });
  const [justificar, setJustificar] = useState(daRef.justificar ? { ...daRef.justificar, aberto: true } : { id: null, parada: null, aberto: false });
  const [cancelar, setCancelar] = useState(daRef.cancelar ? { id: daRef.cancelar, aberto: true } : { id: null, aberto: false });
  const viagemPorId = (id) => mundo.viagens.find((x) => x.id === id) || null;

  // o toast do T08-07 nasce com a referência (o mesmo do Cancelar viagem confirmado)
  const toastFeito = useRef(false);
  useEffect(() => {
    if (!daRef.cancelada || toastFeito.current) return;
    toastFeito.current = true;
    const t = casoDaAcao('cancelar_viagem', daRef.cancelada)?.toast;
    if (t) toast({ titulo: t.titulo, texto: t.texto, info: true });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ---------- os filtros (folha 16; 09-interacao/filtros.md) ----------
  const opcoesRota = useMemo(() => rotasDoDia(doDia).map((r) => ({ valor: r.codigo, rotulo: `${r.codigo} · ${r.nome}`, chip: r.codigo })), [doDia]);
  const opcoesMotorista = useMemo(() => [...new Set(doDia.map((v) => v.motorista))].sort().map((m) => ({ valor: m, rotulo: pessoa(m), chip: pessoa(m), tabular: true })), [doDia]);
  const filtros = [
    { id: 'uc', rotulo: 'UC', tipo: 'uc', valor: uc, opcoes: opcoesDeUc() },
    { id: 'uo', rotulo: 'UO', tipo: 'uo', valor: uo, opcoes: opcoesDeUo(), bloqueado: uc ? null : 'Escolha a unidade de controle primeiro' },
    { id: 'data', rotulo: 'Data', tipo: 'data', valor: data, padrao: HOJE },
    { id: 'rota', rotulo: 'Rota', tipo: 'multipla', valor: rotas, opcoes: opcoesRota },
    { id: 'status', rotulo: 'Status', tipo: 'multipla', valor: status, opcoes: ORDEM_DO_FILTRO.map((s) => ({ valor: s, rotulo: STATUS[s].rotulo })) },
    { id: 'motorista', rotulo: 'Funcionário', tipo: 'multipla', valor: motoristas, opcoes: opcoesMotorista, buscaPlaceholder: 'Buscar nome ou matrícula' },
  ];
  const aoMudar = (id, valor) => {
    setMenu(null);
    if (id === 'uc') {
      setSemUcLocal(false);
      setUc(valor);
      if (valor && ucGlobal && valor !== ucGlobal) mudaRecorte({ uo: null, data: null, rota: null, status: null, motorista: null, pagina: null, viagem: null, ordem: null, aberta: null }); // C-71
      return;
    }
    if (id === 'data') { mudaRecorte({ data: valor ? (valor === HOJE ? null : valor) : 'nenhum', pagina: null, viagem: null, mostrar: null }); return; }
    if (id === 'uo') { mudaRecorte({ uo: valor, pagina: null, mostrar: null }); return; }
    mudaRecorte({ [id]: valor && valor.length ? valor : null, pagina: null, mostrar: null });
  };
  const limpaTudo = (ids) => mudaRecorte(Object.fromEntries([...ids.map((i) => [i, null]), ['pagina', null], ['mostrar', null]]));
  const limpaFiltros = () => mudaRecorte({ uo: null, rota: null, status: null, motorista: null, data: null, pagina: null, viagem: null, mostrar: null });

  const falta = !uc ? 'uc' : !data ? 'data' : null;
  const resumoDoDia = resumo(doDia);
  // o resumo do dia à direita da barra; sem viagem, sem UC ou sem data, ele sai (R10, R12), mas a barra conta o lugar
  // dele do mesmo jeito, pra os chips não mudarem de lugar ao trocar o dia (ver T08.css, .t08-direita)
  const temResumo = !falta && doDia.length > 0;
  let direita;
  if (celular) direita = temResumo ? { curto: <span className="hl t08-resumo-longo">{textoDoResumo(resumoDoDia)}</span> } : null;
  else {
    const lado = <span className="t08-direita">{temResumo ? <ResumoCurto itens={resumoDoDia} /> : null}</span>;
    direita = { longo: lado, curto: lado };
  }

  // ---------- as ações ----------
  const escolhe = (v) => {
    setMenu(null);
    if (celular) mudaRecorte({ viagem: v.id, aberta: '1' }, { empilha: true });
    else mudaRecorte({ viagem: v.id });
  };
  const volta = () => {
    if (window.history.state && window.history.length > 1 && pega('aberta') === '1' && !ref) window.history.back();
    else mudaRecorte({ aberta: null });
  };
  const aoAcao = (v, acao) => {
    if (acao === 'corrigir_km') setCorrigir({ id: v.id, aberto: true });
    if (acao === 'cancelar_viagem') setCancelar({ id: v.id, aberto: true });
  };
  const abreFotos = (v, parada) => {
    const todas = v.fotos || [];
    if (parada == null) { setFotos({ v, lista: todas, indice: 0 }); return; }
    const daParada = fotosDaParada(v, parada);
    if (daParada.length) setFotos({ v, lista: todas, indice: daParada[0].i });
    else setFotos({ v, lista: [], indice: 0, titulo: `Fotos · ${v.rota} · parada ${parada}`, vazio: `Nenhuma foto da parada ${parada}` });
  };
  const abreJustificar = (v, parada) => setJustificar({ id: v.id, parada, aberto: true });

  const salvaCorrecao = (km, texto) => { despacha({ tipo: 'corrige', id: corrigir.id, km, texto }); setCorrigir((c) => ({ ...c, aberto: false })); };
  const salvaJustificativa = (motivo, texto) => { despacha({ tipo: 'justifica', id: justificar.id, parada: justificar.parada, motivo, texto }); setJustificar((j) => ({ ...j, aberto: false })); };
  const confirmaCancelamento = (texto) => {
    const v = viagemPorId(cancelar.id);
    const n = v ? aFazer(v) ?? 0 : 0;
    despacha({ tipo: 'cancela', id: cancelar.id, texto });
    setCancelar((c) => ({ ...c, aberto: false }));
    const caso = casoDaAcao('cancelar_viagem', cancelar.id)?.toast;
    const textoDoToast = caso?.texto ?? `${n === 0 ? '' : `${n} ${n === 1 ? 'entrega fechou' : 'entregas fecharam'} como não entregue. `}Ficou no Log.`;
    toast({ titulo: caso?.titulo ?? `${v?.rota} cancelada`, texto: textoDoToast, info: true });
  };

  // ---------- a tabela (folha 10, a linha de 40; C-212) ----------
  const colunas = [
    { id: 'rota', rotulo: 'Rota', ordena: true, celula: (v) => <b>{v.rota}</b> },
    { id: 'veiculo', rotulo: 'Veículo', celula: (v) => ativo(v.veiculo) },
    { id: 'motorista', rotulo: 'Funcionário', celula: (v) => pessoa(v.motorista) },
    { id: 'entregas', rotulo: 'Entregas', alinha: 'r', celula: (v) => textoDasEntregas(v) },
    { id: 'kmPrevisto', rotulo: 'Km previsto', alinha: 'r', celula: (v) => numero(v.previsto?.km, 1) },
    { id: 'kmRealizado', rotulo: 'Km realizado', alinha: 'r', iconeDica: Info, dica: DICA_DO_KM,
      celula: (v) => (corrigido(v) ? <span className="t08-km-corrigido"><EtiquetaCorrigido v={v} /><span>{numero(kmDaViagem(v), 1)}</span></span> : numero(kmDaViagem(v), 1)) },
    { id: 'status', rotulo: 'Status', celula: (v) => <Status status={v.status} /> },
    { id: 'acoes', rotulo: '', thClasse: 'ca', tdClasse: 'ca',
      celula: (v) => <MaisAcoes v={v} aberto={menu === v.id} aoAbrir={() => setMenu(v.id)} aoFechar={() => setMenu((m) => (m === v.id ? null : m))} aoAcao={(a) => aoAcao(v, a)} focoNoAbrir={daRef.menu === v.id} /> },
  ];

  // ---------- o conteúdo ----------
  const cabecalhoSo = (
    <table className="tbl">
      <thead><tr>{colunas.map((c) => <th key={c.id} className={[c.alinha === 'r' ? 'r' : '', c.id === 'rota' ? 'so' : '', c.thClasse || ''].filter(Boolean).join(' ') || undefined}>
        {c.id === 'rota' ? <span className="hc">Rota<SetaOrdem desc={dir === 'desc'} /></span> : c.iconeDica ? <span className="hc">{c.rotulo}<Icone de={Info} t={14} /></span> : c.rotulo}
      </th>)}</tr></thead>
    </table>
  );

  let conteudo;
  if (falta) {
    conteudo = (
      <div className="tw t08-cheio">
        <Pedido falta={falta} texto={falta === 'uc' ? 'A lista mostra as viagens da unidade de controle no dia.' : 'A lista mostra as viagens do dia escolhido.'}
          aoEscolher={() => document.querySelector(`${falta === 'uc' ? '[data-tipo="uc"]' : '[aria-label="Data"]'} .chip-rot`)?.click()} />
      </div>
    );
  } else if (!doDia.length || !filtradas.length) {
    const semDia = !doDia.length;
    const estado = semDia
      ? <Estado icone={Truck} titulo={`Nenhuma viagem em ${dataCurta(data)}`} texto={semViuva('As viagens saem da escala do dia, que as rotas fixas geram na véspera, às 18:00.')}
        acoes={[{ rotulo: 'Abrir a Programação do dia', icone: CalendarClock, aoClicar: () => vai('/programacao-do-dia', data !== HOJE ? { data } : {}) }]} />
      : <Estado titulo="Nenhuma viagem neste filtro" texto="Mude a data ou limpe os filtros." acoes={[{ rotulo: 'Limpar filtros', aoClicar: limpaFiltros }]} />;
    conteudo = celular ? <div className="tw t08-cheio">{estado}</div> : (
      <div className={`tw t08-cheio${tablet ? ' t08-ttw' : ''}`}>
        {cabecalhoSo}
        <div className="t08-cheio-corpo">{estado}</div>
      </div>
    );
  } else if (celular && aberta && escolhida) {
    conteudo = <ViagemAberta v={escolhida} refInicial={daRef} aba={aba} aoAba={(x) => mudaRecorte({ aba: x === 'paradas' ? null : x })} aoFotos={(n) => abreFotos(escolhida, n)} aoJustificar={(n) => abreJustificar(escolhida, n)} />;
  } else if (celular) {
    const visiveis = filtradas.slice(0, mostrar);
    const cartoes = [];
    let grupo = null;
    for (const v of visiveis) {
      if (agrupa && v.uo !== grupo) { grupo = v.uo; cartoes.push(<span key={`g-${v.uo}`} className="mgh">{rotuloDoGrupo(v.uo, filtradas.filter((x) => x.uo === v.uo).length)}</span>); }
      cartoes.push(<CartaoDaViagem key={v.id} v={v} marcada={escolhida?.id === v.id} aoAbrir={() => escolhe(v)} aoMais={() => setFolha({ id: v.id, aberta: true })} />);
    }
    conteudo = (
      <>
        <div className="t08-cartoes">{cartoes}</div>
        {filtradas.length > 20 ? <MostrarMais mostrando={Math.min(mostrar, filtradas.length)} total={filtradas.length} nome="viagens" aoMais={() => muda({ mostrar: mostrar + 20 })} /> : null}
      </>
    );
  } else {
    const tabela = (
      <Tabela colunas={colunas} linhas={filtradas} pagina={pag.pagina} grupoDe={agrupa ? (v) => v.uo : undefined} rotuloGrupo={rotuloDoGrupo}
        ordem={{ col: 'rota', dir }} aoOrdenar={() => mudaRecorte({ ordem: dir === 'asc' ? 'desc' : null, pagina: null })}
        aoAbrir={escolhe} linhaClasse={(v) => (escolhida?.id === v.id ? 'sel' : '')} fixo={false} rotulo="Viagens do dia"
        rolaDeLado={rolaTabela} classeWrap={tablet ? '' : 'rola so-y t08-lista'} />
    );
    conteudo = (
      <>
        {tablet ? <div ref={refLista} className="ttw">{tabela}</div> : tabela}
        {pag.paginas > 1 ? <Rodape total={pag.total} ini={pag.ini} fim={pag.fim} pagina={pag.pagina} paginas={pag.paginas} nome="viagens" aoPagina={(p) => muda({ pagina: p > 1 ? p : null }, { empilha: true })} /> : null}
        {escolhida ? (
          <DetalheDaViagem liga={!tablet && !celular} marcada={escolhida.id} paginaDaLista={pag.pagina}>
            <CartaoDoMapa v={escolhida} refInicial={daRef} faixa={faixa} aoJustificar={(n) => abreJustificar(escolhida, n)} />
            <div className="t08-lado">
              <PrevistoRealizado v={escolhida} />
              {temHistorico(escolhida) ? <Historico v={escolhida} aba={aba} aoAba={(x) => mudaRecorte({ aba: x === 'paradas' ? null : x })} aoFotos={(n) => abreFotos(escolhida, n)} aoJustificar={(n) => abreJustificar(escolhida, n)} /> : null}
            </div>
          </DetalheDaViagem>
        ) : null}
      </>
    );
  }

  const vCorrigir = viagemPorId(corrigir.id);
  const vJustificar = viagemPorId(justificar.id);
  const vCancelar = viagemPorId(cancelar.id);
  const vFolha = folha ? viagemPorId(folha.id) : null;

  return (
    <div className="t08">
      {celular && aberta && escolhida && !falta
        ? <TopoDaViagem titulo={`${escolhida.rota} · ${dataCurta(escolhida.dia)}`} aoVoltar={volta} />
        : <Topo titulo="Gestão de viagens" />}
      {celular && aberta && escolhida && !falta ? null : (
        <Toolbar rotulo={celular ? 'Filtros e ações' : 'Gestão de viagens: filtros e ações'} filtros={filtros} aoMudar={aoMudar} aoLimparTudo={limpaTudo} direita={direita} />
      )}
      <div className={`tcont rola so-y com-respiro t08-pagina${celular && aberta ? ' t08-pagina-viagem' : ''}`} tabIndex={-1}>
        {conteudo}
      </div>
      <Fotos abrir={fotos} aoFechar={() => setFotos(null)} celular={celular} />
      <CorrigirKm v={vCorrigir} aberto={corrigir.aberto} aoFechar={() => setCorrigir((c) => ({ ...c, aberto: false }))} aoSalvar={salvaCorrecao} />
      <JustificarNaoEntrega v={vJustificar} parada={justificar.parada} aberto={justificar.aberto} aoFechar={() => setJustificar((j) => ({ ...j, aberto: false }))}
        aoSalvar={salvaJustificativa} aoVerFachada={(x) => setFachada({ v: vJustificar, lista: [x.f], indice: 0, titulo: `Fotos · ${vJustificar.rota} · parada ${x.f.parada}` })} />
      <Fotos abrir={fachada} aoFechar={() => setFachada(null)} celular={celular} />
      <CancelarViagem v={vCancelar} aberto={cancelar.aberto} aoFechar={() => setCancelar((c) => ({ ...c, aberto: false }))} aoConfirmar={confirmaCancelamento} />
      <FolhaDeAcoes v={vFolha} aberta={!!folha?.aberta} aoFechar={() => setFolha((f) => (f ? { ...f, aberta: false } : f))} aoAcao={(a) => vFolha && aoAcao(vFolha, a)} />
    </div>
  );
}

function SetaOrdem({ desc }) {
  return desc
    ? <svg className="i14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></svg>
    : <svg className="i14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 7-7 7 7" /><path d="M12 19V5" /></svg>;
}

// o cartão do mapa no computador e no tablet (folha 12): o título, o ativo e o motorista, o status, e o mapa embaixo
function CartaoDoMapa({ v, faixa, aoJustificar, refInicial = {} }) {
  const tablet = faixa === 'tab';
  const etiqueta = [ativo(v.veiculo), pessoa(v.motorista)]; // o funcionário só entra quando cabe inteiro (EtiquetaDaViagem)
  return (
    <div className="t08-mapa-cartao">
      {tablet ? (
        <div className="t08-mapa-cab t08-mapa-cab-2">
          <div className="t08-mapa-cab-linha">
            <Icone de={History} />
            <b className="t08-mapa-titulo">{`Execução da ${v.rota}`}</b>
            <span className="sp" />
            <Status status={v.status} />
          </div>
          <div className="t08-mapa-cab-tag"><EtiquetaDaViagem partes={etiqueta} /></div>
        </div>
      ) : (
        <div className="t08-mapa-cab">
          <Icone de={History} />
          <b className="t08-mapa-titulo">{`Execução da ${v.rota}`}</b>
          <EtiquetaDaViagem partes={etiqueta} />
          <span className="sp" />
          <Status status={v.status} />
        </div>
      )}
      <MapaDaViagem v={v} faixa={faixa} altura={tablet ? 512 : 532} cresce aoJustificar={aoJustificar} inicioEm={refInicial.playerEm} paradaAberta={refInicial.parada} />
    </div>
  );
}

// o cartão da viagem no celular (folha 10): a rota, o ⋯, o status e as linhas; o da escolhida fica marcado
function CartaoDaViagem({ v, marcada, aoAbrir, aoMais }) {
  const [a1, a2] = ativoDuasLinhas(v.veiculo);
  const p = PESSOAS[v.motorista];
  return (
    <div className={`mcd t08-cartao${marcada ? ' sel' : ''}`} role="button" tabIndex={0} aria-label={`Abrir a ${v.rota}`} onClick={aoAbrir}
      onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) { e.preventDefault(); aoAbrir(); } }}>
      <div className="mch">
        <span className="mct"><span><b>{v.rota}</b></span></span>
        <button type="button" className="bt g io t08-mais-cartao" aria-label={`Mais ações · ${v.rota}`} aria-haspopup="menu" onClick={(e) => { e.stopPropagation(); aoMais(); }}>
          <Icone de={Ellipsis} tamanho={20} />
        </button>
      </div>
      <div className="mst"><Status status={v.status} /></div>
      <dl className="kvl">
        <dt>Veículo</dt><dd><span className="seg">{`${a1} -`}</span> <span className="seg">{a2}</span></dd>
        <dt>Funcionário</dt><dd>{p ? <><span className="seg">{`${p.matricula} -`}</span> <span className="seg">{p.nome}</span></> : MEIA}</dd>
        <dt>Entregas</dt><dd>{textoDasEntregas(v)}</dd>
        <dt>Km previsto</dt><dd>{numero(v.previsto?.km, 1)}</dd>
        <dt>Km realizado</dt><dd>{corrigido(v) ? <span className="t08-km-corrigido"><EtiquetaCorrigido v={v} /><span>{numero(kmDaViagem(v), 1)}</span></span> : numero(kmDaViagem(v), 1)}</dd>
      </dl>
    </div>
  );
}

// a viagem aberta no celular, em tela cheia (C-30): o status, o ativo e o motorista, o mapa, o previsto × realizado e o histórico
function ViagemAberta({ v, aba, aoAba, aoFotos, aoJustificar, refInicial = {} }) {
  return (
    <>
      <div className="t08-viagem-topo">
        <Status status={v.status} />
        <span className="hl">{`${ativo(v.veiculo)} · ${pessoa(v.motorista)}`}</span>
      </div>
      <MapaDaViagem v={v} faixa="mob" borda altura={260} classe="t08-mapa-solto" aoJustificar={aoJustificar} inicioEm={refInicial.playerEm} paradaAberta={refInicial.parada} />
      <div className="t08-viagem-lado">
        <PrevistoRealizado v={v} />
        {temHistorico(v) ? <Historico v={v} aba={aba} aoAba={aoAba} aoFotos={aoFotos} aoJustificar={aoJustificar} celular /> : null}
      </div>
    </>
  );
}

