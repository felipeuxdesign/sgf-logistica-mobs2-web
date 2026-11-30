// T11 · Indicadores operacionais (02-telas/T11-indicadores-operacionais): como o dia está indo e como se dirige, em duas
// abas. Na Operação, a eficiência do dia por turno e por rota, em parcial até a hora (R1 a R7); nos Eventos de condução, a
// velocidade, a aceleração e a frenagem brusca de um período, da regional ao motorista, com o EPK (R8 a R12).
// A barra muda com a aba (C-144, C-155, C-156); a UC é global e cada aba guarda o seu recorte, no endereço (P-03).
// O ?ref= abre a tela montada no quadro, com o dado do caso (P-04); qualquer mudança da pessoa tira o ref do endereço.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Mail, Download, RefreshCw } from 'lucide-react';
import { Topo } from '../../casca/Casca.jsx';
import Toolbar, { BotaoBarra } from '../../ds/Filtros.jsx';
import Abas from '../../ds/Abas.jsx';
import { Pedido } from '../../ds/Estados.jsx';
import Icone from '../../ds/Icone.jsx';
import { useDica } from '../../ds/Dica.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { useBusca, useVaiPara } from '../../estado/endereco.js';
import { MOCK } from '../../dados/mock.js';
import { HOJE } from '../../simulacao/relogio.js';
import {
  IND, EV, modeloOperacao, modeloEventos, opcoesRota, opcoesUo, OPCOES_MODELO, UOS_EV, REGIONAIS, TIPOS, OPCOES_MOTORISTA, PERIODO_ABERTURA,
} from './dados.js';
import Operacao from './Operacao.jsx';
import Eventos from './Eventos.jsx';
import EventosDoVeiculo from './EventosDoVeiculo.jsx';
import ExportarEventos from './ExportarEventos.jsx';
import { opcoesDeUc } from '../../dados/opcoes.js';
import { ComoEcalculado, MaisAcoes } from './pecas.jsx';
import './T11.css';

const ABAS = [{ id: 'operacao', rotulo: 'Operação' }, { id: 'eventos', rotulo: 'Eventos de condução' }];
const SEM_UC = 'Escolha a unidade de controle primeiro';
const REC_T11_08 = EV.recortes.find((r) => r.quadros?.includes('T11-08'));
const paraPeriodo = (p) => (p ? `${p.ini}~${p.fim}` : 'nenhum');
const dePeriodo = (s) => { if (s === 'nenhum') return null; if (!s) return undefined; const [ini, fim] = s.split('~'); return { ini, fim }; };
const idUo = (uo, nome) => uo || UOS_EV.find((u) => u.nome === nome)?.id;

// o que cada referência pede (02-telas/T11-indicadores-operacionais/estados.md), com o dado do mock e dos casos
function recorteDaRef(ref) {
  switch (ref) {
    case 'T11-01': return { rolar: 'fim', hover: IND.momentos['T11-01'].rota_em_hover };
    case 'T11-02': return { como: true };
    case 'T11-03': return { caso: 'antes' };
    case 'T11-04': return { caso: 'carregando' };
    case 'T11-05': return { aba: 'eventos' };
    case 'T11-06': return { aba: 'eventos', rolar: 'fim', hover: EV.momentos['T11-06'].linha_em_hover };
    case 'T11-07': return { aba: 'eventos', rolar: 'fim', hover: EV.momentos['T11-07'].ativo, veiculo: EV.momentos['T11-07'].ativo };
    case 'T11-08': return {
      aba: 'eventos', euo: idUo(REC_T11_08.uo, REC_T11_08.uo_nome),
      periodo: paraPeriodo({ ini: REC_T11_08.periodo.inicio, fim: REC_T11_08.periodo.fim }), tipo: REC_T11_08.tipos || [],
    };
    case 'T11-09': return { semUc: true };
    case 'T11-10': return { data: 'nenhuma' };
    default: return {};
  }
}
const CHAVES = ['aba', 'uo', 'data', 'rota', 'modelo', 'ordem', 'euo', 'periodo', 'regional', 'tipo', 'motorista', 'veiculo'];
const LISTAS = ['rota', 'modelo', 'regional', 'tipo', 'motorista'];

// o indicador da direita na Operação: não é controle; no tablet encurta pra ⟳ 30 s, com o texto inteiro na dica (folha 16)
function AtualizaCurto() {
  const dica = useDica('Atualiza em 30 s');
  return <span className="ytx" role="img" aria-label="Atualiza em 30 s" {...dica}><Icone de={RefreshCw} t={14} /><span aria-hidden="true">30 s</span></span>;
}
const ATUALIZA_LONGO = <span className="ytx"><Icone de={RefreshCw} t={14} />Atualiza em 30 s</span>;

export default function T11() {
  const { uc: ucGlobal, setUc, faixa, largura } = useGlobal();
  const { pega, lista, muda } = useBusca();
  const vai = useVaiPara();
  const ref = pega('ref') || pega('estado');
  const daRef = useMemo(() => recorteDaRef(ref), [ref]);

  // o mundo que a referência monta (a UC vazia só nesta tela, o corte das 05:50, o carregando) fica até outra referência
  const [semUcLocal, setSemUcLocal] = useState(!!daRef.semUc);
  const [caso, setCaso] = useState(daRef.caso || null);
  const [comoAberto, setComoAberto] = useState(!!daRef.como);
  const [avisoFechado, setAvisoFechado] = useState(false);
  const [exportar, setExportar] = useState(false);
  const [mexeu, setMexeu] = useState(false);
  const [trocouAba, setTrocouAba] = useState(false); // a entrada da tela não anima; a troca de aba, sim (movimento.md · Abas)
  const refAnterior = useRef(ref);
  useEffect(() => {
    if (ref === refAnterior.current) return;
    refAnterior.current = ref;
    // a pessoa mexeu: o mundo fica como estava (o corte das 05:50 continua); o carregando acaba, o dado chegou
    if (!ref) { setCaso((c) => (c === 'carregando' ? null : c)); return; }
    setSemUcLocal(!!daRef.semUc); setCaso(daRef.caso || null); setComoAberto(!!daRef.como); setAvisoFechado(false); setExportar(false); setMexeu(false);
  }, [ref, daRef]);

  // o recorte: o endereço manda; sem ele, a referência; sem as duas, o jeito que a aba abre
  const val = (k, padrao) => (pega(k) != null ? pega(k) : (k in daRef ? daRef[k] : padrao));
  const lst = (k) => (pega(k) != null ? lista(k) : (daRef[k] || []));
  const aba = val('aba', 'operacao') === 'eventos' ? 'eventos' : 'operacao';
  const uo = val('uo', null) || null;
  const dataStr = val('data', HOJE);
  const data = dataStr === 'nenhuma' ? null : dataStr;
  const rotas = lst('rota');
  const modelos = lst('modelo');
  const invertido = val('ordem', null) === 'desc';
  const evUo = val('euo', null) || null;
  const per = dePeriodo(val('periodo', null));
  const periodo = per === undefined ? PERIODO_ABERTURA : per;
  const regionais = lst('regional');
  const tipos = lst('tipo');
  const motoristas = lst('motorista');
  const veiculoId = val('veiculo', null);
  const uc = semUcLocal ? null : ucGlobal;

  // qualquer mudança da pessoa tira a referência; o que ela montava vai pro endereço, pra tela não mudar sozinha
  const mudaRecorte = useCallback((m) => {
    const base = {};
    if (ref) for (const k of CHAVES) if (pega(k) == null && k in daRef) base[k] = daRef[k];
    muda({ ...base, ...m, ref: null, estado: null });
  }, [ref, daRef, pega, muda]);

  // a largura: o arranjo do computador quando cabe inteiro (1168 de conteúdo); o do tablet até lá; o do celular abaixo de 768
  const larguraUtil = largura - (faixa === 'desk' ? 232 : 0) - (faixa === 'mob' ? 24 : 40);
  const arranjo = faixa === 'mob' ? 'mob' : larguraUtil >= 1168 ? 'desk' : 'tab';
  const lado = arranjo === 'desk' || (arranjo === 'tab' && larguraUtil >= 984);
  const rolaDeLado = arranjo === 'tab';
  const celular = arranjo === 'mob';

  const carregando = caso === 'carregando';
  const falta = !uc ? 'uc' : aba === 'operacao' ? (!data ? 'data' : null) : (!periodo ? 'periodo' : null);
  const mOp = useMemo(() => (aba === 'operacao' && data ? modeloOperacao({ caso, data, uo, rotas, modelos, invertido }) : null),
    [aba, caso, data, uo, rotas.join(), modelos.join(), invertido]); // eslint-disable-line react-hooks/exhaustive-deps
  const mEv = useMemo(() => (aba === 'eventos' && periodo ? modeloEventos({ uo: evUo, periodo, regionais, tipos, motoristas }, uc) : null),
    [aba, evUo, periodo?.ini, periodo?.fim, regionais.join(), tipos.join(), motoristas.join(), uc]); // eslint-disable-line react-hooks/exhaustive-deps

  // a barra de cada aba (09-interacao/filtros.md): na Operação, UC, UO, Data, Rota e Modelo do ativo; nos Eventos, UC, UO,
  // Período e, no Mais filtros, Regional, Tipo de evento e Motorista
  const filtroUc = { id: 'uc', rotulo: 'UC', tipo: 'uc', valor: uc, opcoes: opcoesDeUc() };
  const filtros = aba === 'operacao' ? [
    filtroUc,
    { id: 'uo', rotulo: 'UO', tipo: 'uo', valor: uo, todos: 'Todas', opcoes: opcoesUo(ucGlobal || MOCK.base.ucs[0].id), bloqueado: uc ? null : SEM_UC },
    { id: 'data', rotulo: 'Data', tipo: 'data', valor: data, padrao: HOJE },
    { id: 'rota', rotulo: 'Rota', tipo: 'multipla', valor: rotas, opcoes: opcoesRota(data || HOJE), buscaPlaceholder: 'Buscar código ou nome' },
    { id: 'modelo', rotulo: 'Modelo do ativo', tipo: 'multipla', valor: modelos, opcoes: OPCOES_MODELO },
  ] : [
    filtroUc,
    { id: 'euo', rotulo: 'UO', tipo: 'uo', valor: evUo, todos: 'Todas', opcoes: UOS_EV.map((u) => ({ valor: u.id, rotulo: u.nome })), bloqueado: uc ? null : SEM_UC },
    { id: 'periodo', rotulo: 'Período', tipo: 'periodo', valor: periodo, padrao: PERIODO_ABERTURA, limiteDias: EV.limite_dias },
    { id: 'regional', rotulo: 'Regional', tipo: 'multipla', valor: regionais, todos: 'Todas', opcoes: REGIONAIS.map((r) => ({ valor: r.id, rotulo: r.nome })) },
    { id: 'tipo', rotulo: 'Tipo de evento', tipo: 'multipla', valor: tipos, opcoes: TIPOS.map((t) => ({ valor: t.id, rotulo: t.nome })) },
    { id: 'motorista', rotulo: 'Funcionário', tipo: 'multipla', valor: motoristas, opcoes: OPCOES_MOTORISTA, buscaPlaceholder: 'Buscar nome ou matrícula' },
  ];
  const ABERTURA_DA_ABA = { uo: null, data: null, rota: null, modelo: null, ordem: null, euo: null, periodo: null, regional: null, tipo: null, motorista: null, veiculo: null };
  const aoMudar = (id, v) => {
    if (id === 'uc') {
      setSemUcLocal(false);
      setUc(v);
      mudaRecorte(ABERTURA_DA_ABA); // trocar a UC volta os filtros pro jeito que a tela abre (C-71)
      return;
    }
    if (id === 'data') { setAvisoFechado(false); mudaRecorte({ data: v ? (v === HOJE ? null : v) : 'nenhuma' }); return; }
    if (id === 'periodo') { mudaRecorte({ periodo: v ? paraPeriodo(v) : 'nenhum', veiculo: null }); return; }
    if (id === 'uo' || id === 'euo') { mudaRecorte({ [id]: v || null, veiculo: null }); return; }
    mudaRecorte({ [id]: v && v.length ? v : null, veiculo: null });
  };
  const limpaTudo = (ids) => mudaRecorte(Object.fromEntries([...ids.map((i) => [i, null]), ['veiculo', null]]));
  const limpaEventos = () => mudaRecorte({ euo: null, periodo: null, regional: null, tipo: null, motorista: null, veiculo: null });

  // Enviar por e-mail leva pra Nova assinatura dos Parâmetros (T04-13), com o relatório e o escopo da aba (C-170, R11)
  const enviarPorEmail = () => vai('/parametros', {
    aba: 'envio-de-relatorios', nova: 'eventos-de-conducao',
    regional: regionais.length ? regionais : null, uo: evUo, tipo: tipos.length ? tipos : null, motorista: motoristas.length ? motoristas : null,
  });
  const bloqueioAcoes = !uc ? SEM_UC : !periodo ? 'Escolha o período primeiro' : null;
  const acoesEv = [
    { id: 'email', rotulo: 'Enviar por e-mail', icone: Mail, bloqueado: uc ? null : SEM_UC, aoClicar: enviarPorEmail },
    { id: 'exportar', rotulo: 'Exportar', icone: Download, bloqueado: bloqueioAcoes, aoClicar: () => setExportar(true) },
  ];
  let direita = null;
  if (aba === 'operacao') {
    if (faixa === 'desk') direita = { longo: ATUALIZA_LONGO, curto: <AtualizaCurto /> };
    else if (faixa === 'tab') direita = { longo: <AtualizaCurto />, curto: <AtualizaCurto /> };
  } else if (celular) {
    // no celular, criar assinatura fica no computador: o item fica no ⋯, indisponível, com o motivo (folha 07, C-170)
    direita = { curto: <MaisAcoes celular acoes={[{ ...acoesEv[0], indisponivel: 'fica no computador' }, { ...acoesEv[1], indisponivel: acoesEv[1].bloqueado }]} /> };
  } else {
    direita = {
      longo: <span className="t11-acoes">{acoesEv.map((a) => <BotaoBarra key={a.id} a={a} />)}</span>,
      curto: <MaisAcoes acoes={acoesEv.map((a) => ({ ...a, indisponivel: a.bloqueado }))} />,
    };
  }

  // a rolagem da página: a referência rolada até o fim abre rolada (T11-01, T11-06, T11-07); trocar de aba volta pro topo
  const rolagem = useRef(null);
  useLayoutEffect(() => {
    const el = rolagem.current;
    if (!el || daRef.rolar !== 'fim') return undefined;
    const fim = () => { if (rolagem.current) rolagem.current.scrollTop = rolagem.current.scrollHeight; };
    fim();
    let vivo = true;
    document.fonts?.ready.then(() => { if (vivo) fim(); });
    return () => { vivo = false; };
  }, [ref, aba, arranjo, daRef.rolar]);
  const abaAnterior = useRef(aba);
  useEffect(() => {
    if (abaAnterior.current !== aba && rolagem.current && daRef.rolar !== 'fim') rolagem.current.scrollTop = 0;
    abaAnterior.current = aba;
  }, [aba, daRef.rolar]);

  // a tabela que rola de lado (tablet): o degradê na borda direita enquanto tem mais pra ver
  const refTabela = useRef(null);
  const [fade, setFade] = useState(false);
  useLayoutEffect(() => {
    const el = refTabela.current;
    if (!el || !rolaDeLado) { setFade(false); return undefined; }
    const mede = () => setFade(el.scrollWidth - el.clientWidth > 1 && el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
    mede();
    el.addEventListener('scroll', mede, { passive: true });
    const ro = new ResizeObserver(mede);
    ro.observe(el);
    return () => { el.removeEventListener('scroll', mede); ro.disconnect(); };
  });

  const trocaAba = (id) => { setComoAberto(false); setTrocouAba(true); mudaRecorte({ aba: id === 'eventos' ? 'eventos' : null, veiculo: null }); };
  const abreRota = (rota) => vai('/gestao-de-viagens', { data, viagem: `${data}/${rota}` });
  const hover = ref && !mexeu ? daRef.hover : null;
  const refLink = useRef(null);
  const veiculo = aba === 'eventos' && !falta && mEv && !mEv.vazio ? mEv.veiculos.find((x) => x.id === veiculoId) || null : null;

  // o pedido do filtro que falta (C-156): o botão abre a lista da UC, o calendário da data ou o do período; no celular,
  // a data e o período moram na folha de Filtros, e o botão abre a folha
  const escolher = () => {
    const alvo = falta === 'uc' ? '[data-tipo="uc"]' : `[aria-label="${falta === 'data' ? 'Data' : 'Período'}"]`;
    const chip = document.querySelector(`[role="toolbar"] ${alvo} .chip-rot`);
    if (chip) chip.click(); else document.querySelector('.mtb .mfl')?.click();
  };
  const TEXTO_PEDIDO = { uc: 'Os indicadores contam a unidade de controle escolhida.', data: 'Os indicadores contam o dia escolhido.', periodo: 'Os indicadores contam o período escolhido.' };

  let conteudo;
  if (falta) {
    conteudo = (
      <div className="tw" style={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column' }}>
        <Pedido falta={falta} texto={TEXTO_PEDIDO[falta]} aoEscolher={escolher} />
      </div>
    );
  } else if (aba === 'operacao') {
    conteudo = (
      <Operacao m={mOp} carregando={carregando} arranjo={arranjo} avisoFechado={avisoFechado} aoFecharAviso={() => { setAvisoFechado(true); setComoAberto(false); }}
        aoComo={() => setComoAberto((x) => !x)} refLink={refLink} invertido={invertido} aoInverter={() => mudaRecorte({ ordem: invertido ? null : 'desc' })}
        aoAbrirRota={abreRota} hoverRota={hover} rolaDeLado={rolaDeLado} fade={fade} refTabela={refTabela} />
    );
  } else {
    conteudo = (
      <Eventos m={mEv} arranjo={arranjo} aoAbrirVeiculo={(id) => mudaRecorte({ veiculo: id })} hoverVeiculo={hover} aoLimpar={limpaEventos}
        rolaDeLado={rolaDeLado} fade={fade} refTabela={refTabela} />
    );
  }

  return (
    <div className={`t11 t11-tela t11-${faixa}`}>
      <Topo titulo="Indicadores operacionais" />
      <Toolbar rotulo={aba === 'operacao' ? 'Indicadores operacionais: filtros e ações' : 'Indicadores operacionais, Eventos de condução: filtros e ações'}
        classe={`ytb tb t11-barra${aba === 'eventos' ? ' t11-barra-ev' : ''}`} filtros={filtros} aoMudar={aoMudar} aoLimparTudo={limpaTudo} acoes={[]} direita={direita} />
      <Abas abas={ABAS} valor={aba} aoMudar={trocaAba} rotulo="Indicadores operacionais" classe="t11-abas" idPainel="t11-painel"
        estilo={{ flex: '0 0 48px', padding: '1px var(--space-2) 0', background: 'var(--background)' }} />
      <div ref={rolagem} id="t11-painel" role="tabpanel" aria-labelledby={`aba-${aba}`} tabIndex={-1}
        className={`tcont rola so-y com-respiro t11-pagina t11-a-${arranjo}${lado ? ' t11-lado' : ''}`}
        onPointerMove={hover ? () => setMexeu(true) : undefined}>
        <div key={aba} className={`t11-troca${trocouAba ? ' t11-anima' : ''}`}>{conteudo}</div>
      </div>
      <ComoEcalculado aberto={comoAberto && aba === 'operacao' && !falta && !carregando && !!mOp?.aviso && !avisoFechado} aoFechar={() => setComoAberto(false)} alvo={refLink} />
      <EventosDoVeiculo veiculo={veiculo} filtros={mEv?.f} periodo={periodo || PERIODO_ABERTURA} aoFechar={() => mudaRecorte({ veiculo: null })} aoReplay={(p) => vai('/replay', p)} />
      <ExportarEventos aberto={exportar && aba === 'eventos'} aoFechar={() => setExportar(false)} recorte={{ periodo, uo: evUo, regionais, tipos, motoristas }} />
    </div>
  );
}
