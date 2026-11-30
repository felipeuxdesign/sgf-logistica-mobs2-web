// T06 · Replay (02-telas/T06-replay): o que os ativos fizeram num período, no modelo do Replay do M2 (C-223). O painel
// à direita, com três seções (rota, ativo com o período, ativos selecionados), a barra do player em cima do mapa, sem linha do tempo
// (P-10), e as camadas ligando o que o mapa desenha (C-226). Cada ativo roda com o período com que entrou (R2).
// Abre vazio, no período de hoje (R1); chega montado de outra tela pelo endereço (R10, T06-09); sem UC, pede a UC (R11).
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Topo } from '../../casca/Casca.jsx';
import Toolbar from '../../ds/Filtros.jsx';
import { FolhaDeBaixo } from '../../ds/Camadas.jsx';
import { CamadasNaFolha } from '../../mapa/ControlesDoMapa.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { useBusca } from '../../estado/endereco.js';
import { MOCK, UOS } from '../../dados/mock.js';
import { enquadre } from '../../mapa/Mapa.jsx';
import { P, W as LARGURA_BASE, H as ALTURA_BASE } from '../../mapa/geometria.js';
import MapaReplay, { LegendaTempoParado, ITENS_DAS_CAMADAS } from './pecas/MapaReplay.jsx';
import Painel, { SecaoEdicao, textoDoRepetido } from './pecas/Painel.jsx';
import { usePlayer } from '../../simulacao/player.js';
import {
  R, LIMITES, ROTAS_DESENHO, ROTAS_DA_UC, ORDEM_ATIVOS, emMin, diaDe, horaDe, itemDoMock, rastrosDoItem, kmDoItem, trilhaDoItem,
  posicionamentosDoItem, paradasDoItem, ultimoSinal, proximaSerie, mesmoPeriodo, pedaco, posicaoNoInstante, ativoDoMock, RASTROS, deMin,
} from './dados.js';
import { opcoesDeUc } from '../../dados/opcoes.js';
import './T06.css';

// as camadas da folha do celular são as do cartão (ITENS_DAS_CAMADAS, do mapa), com a linha antes do Posicionamento
const CAMADAS_VAZIAS = { rota_prevista: false, pontos_de_parada: false, posicionamento: false, pontos_do_ativo_parado: false };
const ligadas = (lista) => ({ ...CAMADAS_VAZIAS, ...Object.fromEntries((lista || []).map((c) => [c, true])) });
const camposDe = (ini, fim) => ({ ativos: [], dIni: diaDe(ini), dFim: diaDe(fim), hIni: horaDe(ini), hFim: horaDe(fim) });
const ABERTURA = R.abertura.periodo; // 17/09 de 06:00 até agora (R1)
const TRES = R.tres_ativos;
const INSTANTE_TRES = emMin('2026-09-16T09:42') - emMin(TRES.periodo.inicio); // o instante do player nos quadros (divergências, aviso 5)
const idDe = (ativo, ini, fim) => `${ativo}|${ini}|${fim}`;
const itensDosTres = () => TRES.itens.map(itemDoMock);
const id = (lista, ativo) => lista.find((i) => i.ativo === ativo)?.id ?? null;

// a câmera de cada quadro do computador (o viewBox do quadro: centro e zoom), que a regra de enquadre não reproduz
const CAMERA_DO_QUADRO = {
  'T06-00': { cx: 444, cy: 767, z: 1 }, 'T06-10': { cx: 444, cy: 767, z: 1 },
  'T06-01': { cx: 835, cy: 743, z: 1 }, 'T06-03': { cx: 835, cy: 743, z: 1 }, 'T06-06': { cx: 835, cy: 743, z: 1 },
  'T06-07': { cx: 835, cy: 743, z: 1 }, 'T06-08': { cx: 835, cy: 743, z: 1 }, 'T06-11': { cx: 835, cy: 743, z: 1 },
  'T06-02': { cx: 820.05, cy: 735, z: 1.3 },
  'T06-04': { cx: 770, cy: 689.95, z: 1.5 }, 'T06-05': { cx: 770, cy: 689.95, z: 1.5 },
  'T06-09': { cx: 762, cy: 827, z: 1 },
  'T06-12': { cx: 762, cy: 827, z: 1 },
};

// o que cada referência pede (02-telas/T06-replay/estados.md), com o dado do caso (replay.json e casos.json)
function estadoDaRef(ref) {
  const base = {
    semUc: false, rotas: [], itens: [], selecionado: null, campos: camposDe(ABERTURA.inicio, ABERTURA.fim),
    editando: null, camadas: { ...CAMADAS_VAZIAS }, popup: null, listaAberta: false, hover: null, focoHoraEdicao: false,
    player: { estado: 'parado', t: 0 },
  };
  const tres = () => {
    const itens = itensDosTres();
    return { ...base, itens, selecionado: id(itens, TRES.selecionado), campos: camposDe(TRES.periodo.inicio, TRES.periodo.fim), player: { estado: 'tocando', t: INSTANTE_TRES } };
  };
  switch (ref) {
    case 'T06-01': return tres();
    case 'T06-02': {
      const s = tres();
      const ca = R.com_a_rota;
      const novo = itemDoMock(ca.itens[0]);
      const itens = s.itens.map((i) => (i.ativo === novo.ativo ? { ...novo, serie: i.serie } : i));
      return { ...s, itens, selecionado: id(itens, ca.selecionado), rotas: [...ca.rotas], camadas: ligadas(ca.camadas_ligadas),
        campos: camposDe(ca.periodo.inicio, ca.periodo.fim), player: { estado: 'tocando', t: emMin('2026-09-16T09:42') - emMin(ca.periodo.inicio) } };
    }
    case 'T06-03': { const s = tres(); return { ...s, campos: { ...s.campos, ativos: [...R.repetido.escolhidos] } }; }
    case 'T06-04': {
      const s = tres(); const pp = R.ponto_parado;
      return { ...s, selecionado: id(s.itens, pp.tocando), camadas: ligadas(pp.camadas_ligadas), player: { estado: 'pausado', t: INSTANTE_TRES },
        popup: { tipo: 'parada', item: id(s.itens, pp.tocando), indice: pp.card_aberto } };
    }
    case 'T06-05': {
      const s = tres(); const pz = R.posicionamento;
      return { ...s, selecionado: id(s.itens, pz.ativo), camadas: ligadas(pz.camadas_ligadas),
        popup: { tipo: 'posicionamento', item: id(s.itens, pz.ativo), rastro: pz.rastro, n: pz.posicionamento } };
    }
    case 'T06-06': {
      const s = tres(); const ep = R.editar_periodo;
      return { ...s, player: { estado: 'pausado', t: INSTANTE_TRES }, focoHoraEdicao: true,
        editando: { id: id(s.itens, ep.ativo), dIni: diaDe(ep.periodo_novo.inicio), dFim: diaDe(ep.periodo_novo.fim), hIni: horaDe(ep.periodo_novo.inicio), hFim: horaDe(ep.periodo_novo.fim) } };
    }
    case 'T06-07': {
      const s = tres(); const la = R.lista_de_ativos;
      return { ...s, listaAberta: true, listaPelaRef: true, hover: la.hover, campos: { ...s.campos, ativos: [...la.marcados] } };
    }
    case 'T06-08': {
      const s = tres(); const sp = R.sem_posicao;
      return { ...s, itens: [...s.itens, itemDoMock(sp.item_novo)], campos: camposDe(sp.periodo.inicio, sp.periodo.fim) };
    }
    case 'T06-09': {
      const pa = R.pelo_ao_vivo;
      const itens = pa.itens.map(itemDoMock);
      return { ...base, itens, selecionado: id(itens, pa.selecionado), rotas: [...pa.rotas], camadas: ligadas(pa.camadas_ligadas),
        campos: camposDe(pa.periodo.inicio, pa.periodo.fim), player: { estado: 'pausado', t: emMin(pa.periodo.fim) - emMin(pa.periodo.inicio) } };
    }
    // o cartão da parada 4 da R-014, entregue, com a chegada (piloto 26, promovida em 1/12)
    case 'T06-12': return { ...estadoDaRef('T06-09'), popup: { tipo: 'paradaRota', rota: 'R-014', n: 4 } };
    case 'T06-10': return { ...base, semUc: true };
    // sem quadro (casos.json, replay-com-20-rotas): como o T06-01, com as 20 primeiras das 22 rotas marcadas, o limite
    case 'T06-13': return { ...tres(), rotas: ROTAS_DA_UC.slice(0, LIMITES.rotas) };
    case 'T06-11': {
      const s = tres(); const vc = R.veiculo_clicado;
      return { ...s, selecionado: id(s.itens, vc.ativo), popup: { tipo: 'veiculo', item: id(s.itens, vc.ativo) } };
    }
    default: return base; // T06-00 e a semente: vazio, no período de hoje
  }
}

// chegar de outra tela (R10): o ativo, o período e a rota marcada, Rota prevista e Paradas da rota ligadas, o player
// parado no instante que interessa. Endereço: ?ativo=V-014&inicio=2026-09-17T06:00&fim=2026-09-17T11:20&instante=…&rota=R-014
function estadoDaChegada({ ativo, inicio, fim, instante, rota }) {
  const s = estadoDaRef(null);
  const soRota = rota && MOCK.rotas.rotas.some((r) => r.codigo === rota) ? [rota] : [];
  // sem ativo (a rota sem escala hoje, R10): só a rota, com Rota prevista e Paradas da rota ligadas
  if (!ativoDoMock(ativo) || !inicio || !fim) return soRota.length ? { ...s, rotas: soRota, camadas: ligadas(['rota_prevista', 'pontos_de_parada']) } : s;
  const item = { id: idDe(ativo, inicio, fim), ativo, serie: 'series-1', ini: inicio, fim, oculto: false, rastros: rastrosDoItem(ativo, inicio, fim) };
  const t = instante ? Math.max(0, Math.min(emMin(fim) - emMin(inicio), emMin(instante) - emMin(inicio))) : 0;
  const rotas = rota && MOCK.rotas.rotas.some((r) => r.codigo === rota) ? [rota] : [];
  return { ...s, itens: [item], selecionado: item.id, rotas, camadas: rotas.length ? ligadas(['rota_prevista', 'pontos_de_parada']) : { ...CAMADAS_VAZIAS },
    campos: camposDe(inicio, fim), player: { estado: 'pausado', t } };
}

// abrir o Replay sem referência (decisão do Felipe, 29/11): a tela já vem pronta pra tocar, com o player parado no
// começo; o quadro T06-00 (vazio) segue pelo ?ref=T06-00
function estadoAberto() {
  // o V-014 na R-014 de hoje (a chegada do Ao vivo) e o V-022 na R-022 na lista, com o olho fechado; as duas rotas, com
  // Rota prevista e Posicionamento ligados (decisão do Felipe, 30/11). Os trajetos de hoje estão no mock do Replay
  const s = estadoDaRef('T06-09');
  const pa = R.pelo_ao_vivo;
  const v022 = itemDoMock({ ativo: 'V-022', serie: 'series-2', periodo: pa.periodo, rota: 'R-022', rastro: '2026-09-17/V-022', oculto: true });
  return { ...s, itens: [...s.itens, v022], rotas: ['R-014', 'R-022'],
    camadas: ligadas(['rota_prevista', 'posicionamento']), player: { estado: 'parado', t: 0 } };
}

export default function T06() {
  const { pega } = useBusca();
  const ref = pega('ref') || pega('estado');
  const chegada = pega('ativo') || pega('rota') ? { ativo: pega('ativo'), inicio: pega('inicio'), fim: pega('fim'), instante: pega('instante'), rota: pega('rota') } : null;
  // a referência (ou a chegada) monta a tela de novo; a mudança da pessoa tira a referência do endereço e a tela fica
  const sinal = ref ? `ref:${ref}` : chegada ? `chegada:${JSON.stringify(chegada)}` : null;
  const visto = useRef({ url: null, gen: 0 });
  if (sinal && sinal !== visto.current.url) visto.current = { url: sinal, gen: visto.current.gen + 1 };
  if (!sinal) visto.current.url = null;
  return <Replay key={visto.current.gen} refAtual={ref} chegada={chegada} />;
}

function Replay({ refAtual, chegada }) {
  const { uc: ucGlobal, setUc, faixa, largura } = useGlobal();
  const { muda } = useBusca();
  const inicial = useState(() => (refAtual ? estadoDaRef(refAtual) : chegada ? estadoDaChegada(chegada) : estadoAberto()))[0];
  const [semUcLocal, setSemUcLocal] = useState(inicial.semUc);
  const uc = semUcLocal ? null : ucGlobal;
  const semUc = !uc;
  const [rotas, setRotasEstado] = useState(inicial.rotas);
  const [itens, setItens] = useState(inicial.itens);
  // a rota some com o ativo dela (direção do Felipe, 30/11): a rota que só tem ativos com o olho fechado fica escondida no
  // mapa, com a Rota prevista e as Paradas da rota dela; abrir o olho de um ativo dela mostra a rota de novo
  const rotasDosOcultos = useMemo(() => {
    const porRota = {};
    for (const i of itens) for (const id of i.rastros) { const r = RASTROS[id]?.rota; if (r) (porRota[r] ||= new Set()).add(i); }
    return Object.keys(porRota).filter((r) => [...porRota[r]].every((i) => i.oculto));
  }, [itens]);
  const ocultasNoMapa = rotasDosOcultos;
  const [selecionado, setSelecionado] = useState(inicial.selecionado);
  const [campos, setCamposEstado] = useState(inicial.campos);
  const [editando, setEditandoEstado] = useState(inicial.editando);
  const [camadas, setCamadas] = useState(inicial.camadas);
  const [popup, setPopupEstado] = useState(inicial.popup);
  const [listaAberta, setListaAberta] = useState(inicial.listaAberta);
  const [listaPelaRef, setListaPelaRef] = useState(!!inicial.listaPelaRef);
  const [focoHoraEdicao, setFocoHoraEdicao] = useState(inicial.focoHoraEdicao);
  const [avisoEdicao, setAvisoEdicao] = useState(null);
  const [telaCheia, setTelaCheia] = useState(false);
  const [folhaCamadas, setFolhaCamadas] = useState(false);

  // as faixas desta tela (02-telas/T06-replay/responsivo.md): de 1024 pra cima, o arranjo do computador; abaixo, o mapa em
  // cima e o painel numa folha de baixo. Camadas nasce recolhido com menos de 768 de mapa
  const compacto = largura < 1024;
  // a coluna tem 336 (01/12; T06.css): em 1024 o mapa fica com 688. Na tela cheia a sidebar fica atrás, e o mapa ganha os
  // 232 dela; a coluna fica (pedido do PO, 01/12)
  const larguraDoMapa = compacto ? largura : largura - (faixa === 'desk' && !telaCheia ? 232 : 0) - 336;
  const [camadasAberto, setCamadasAberto] = useState(() => larguraDoMapa >= 768);
  // a coluna de controles do mapa desce pra baixo da barra do player quando as duas não cabem lado a lado: o player tem
  // 219 (227 em 10×), e 12 + 227 + 8 + 38 + 12 dá 297 (C-228; antes, com o rótulo Velocidade e três botões de estado, 336)
  const colunaAbaixo = compacto && larguraDoMapa < 300;
  // a folha do painel: baixa (só a alça e o começo da primeira seção), meia ou alta; nasce meia, ou baixa em janela baixa
  const refConteudo = useRef(null);
  const [alturaConteudo, setAlturaConteudo] = useState(0);
  useLayoutEffect(() => {
    const el = refConteudo.current; if (!el) return undefined;
    const mede = () => setAlturaConteudo(el.clientHeight);
    mede();
    const ro = new ResizeObserver(mede); ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const [folha, setFolha] = useState(null);
  const estadoDaFolha = folha || (alturaConteudo && alturaConteudo < 560 ? 'baixa' : 'meia');
  const alturaDaFolha = !compacto || !alturaConteudo ? 0
    : estadoDaFolha === 'baixa' ? 56
      : estadoDaFolha === 'alta' ? Math.max(56, alturaConteudo - 112)
        : Math.max(56, Math.min(Math.round(alturaConteudo / 2), 420));

  // qualquer mudança da pessoa tira a referência e a chegada do endereço: a tela já não é o quadro
  const tiraRef = useCallback(() => muda({ ref: null, estado: null, ativo: null, inicio: null, fim: null, instante: null, rota: null }), [muda]);
  const mexeu = useRef(false);
  const marca = useCallback(() => { if (!mexeu.current) { mexeu.current = true; tiraRef(); } setListaPelaRef(false); setFocoHoraEdicao(false); }, [tiraRef]);

  // ---------- o derivado de cada item ----------
  const derivados = useMemo(() => itens.map((item) => {
    const partes = trilhaDoItem(item);
    return {
      item, partes, km: kmDoItem(item), semPosicao: partes.length === 0, ultimoSinal: partes.length ? null : ultimoSinal(item),
      pos: posicionamentosDoItem(partes, item), paradas: paradasDoItem(partes, item),
      linhas: partes.map((p) => pedaco(p.r.pts, p.r.cum, p.d0, p.d1)).filter((x) => x.length > 1),
      dur: emMin(item.fim) - emMin(item.ini),
    };
  }), [itens]);
  const duracao = Math.max(0, ...derivados.map((d) => d.dur));
  const player = usePlayer({ duracao, inicial: inicial.player });
  // tocar do começo leva a 1 minuto antes do primeiro veículo visível sair do lugar: o tempo parado antes da saída (a
  // R-014 sai da CD Barreiro às 06:42, o período começa às 06:00) não vira espera no player (decisão de 29/11)
  const inicioDoMovimento = useMemo(() => {
    let menor = Infinity;
    for (const d of derivados) {
      if (d.item.oculto) continue;
      for (const p of d.partes) {
        const m = p.r.marcos; const ini = emMin(d.item.ini);
        for (let i = 1; i < m.length; i += 1) {
          if (m[i].d > m[i - 1].d + 1e-6) { const t = Math.max(p.t0, m[i - 1].t) - ini; if (t < menor) menor = t; break; }
        }
      }
    }
    return Number.isFinite(menor) ? Math.max(0, menor - 1) : 0;
  }, [derivados]);
  const apagado = semUc || !itens.length;

  // ---------- a câmera ----------
  const refMapa = useRef(null);
  const refCaixa = useRef(null);
  const [camera, setCamera] = useState(() => (refAtual && faixa === 'desk' && CAMERA_DO_QUADRO[refAtual] ? { ...CAMERA_DO_QUADRO[refAtual] } : null));
  const nCam = useRef(0);
  // o enquadre do que está no replay (os trajetos visíveis e as rotas marcadas); sem ativo, a UC (C-35, sem cortar)
  const caixaDoReplay = useCallback((ds = derivados, rs = rotas, ocultas = ocultasNoMapa) => {
    const pts = [];
    for (const d of ds) if (!d.item.oculto) for (const l of d.linhas) pts.push(...l);
    for (const c of rs) if (!ocultas.includes(c) && ROTAS_DESENHO[c]) pts.push(...ROTAS_DESENHO[c].previstoPts);
    if (!pts.length) {
      for (const uo of Object.values(UOS)) { const [x, y] = P(uo.ponto[0], uo.ponto[1]); pts.push([x - 42, y - 42], [x + 42, y + 42]); }
    }
    const xs = pts.map((p) => p[0]); const ys = pts.map((p) => p[1]);
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  }, [derivados, rotas, ocultasNoMapa]);
  const margens = useRef({});
  margens.current = compacto
    ? { margem: 24, topo: colunaAbaixo ? 68 : 56, baixo: 28, direita: 50, zMax: 1 }
    : { margem: 48, topo: 60, baixo: 40, zMax: 1 };
  const cameraDoEnquadre = useCallback((caixa, tam) => {
    // a vista nunca passa da base (o motor centra a base quando a vista é maior que ela, e o enquadre se perde embaixo da folha)
    const zMin = Math.max(0.5, (tam.h + 1) / (ALTURA_BASE + 40), (tam.w + 1) / (LARGURA_BASE + 40));
    const c = enquadre(caixa, tam, { ...margens.current, zMin, zMax: Math.max(margens.current.zMax, zMin) });
    const w = tam.w / c.z; const h = tam.h / c.z;
    const cx = w >= LARGURA_BASE ? LARGURA_BASE / 2 : Math.min(Math.max(c.cx, w / 2), LARGURA_BASE - w / 2);
    const cy = h >= ALTURA_BASE ? ALTURA_BASE / 2 : Math.min(Math.max(c.cy, h / 2), ALTURA_BASE - h / 2);
    return { cx, cy, z: c.z };
  }, []);
  const enquadra = useCallback((ds, rs, oc) => {
    const el = refCaixa.current; if (!el) return;
    const tam = { w: el.clientWidth, h: el.clientHeight };
    if (!tam.w) return;
    nCam.current += 1;
    setCamera({ ...cameraDoEnquadre(caixaDoReplay(ds, rs, oc), tam), chave: nCam.current });
  }, [caixaDoReplay, cameraDoEnquadre]);
  useLayoutEffect(() => {
    if (camera) return;
    if (compacto && !alturaConteudo) return;
    const el = refCaixa.current; if (!el) return;
    const tam = { w: el.clientWidth, h: el.clientHeight };
    if (tam.w) setCamera(cameraDoEnquadre(caixaDoReplay(), tam));
  }); // eslint-disable-line react-hooks/exhaustive-deps
  // abrir o olho de um ativo ou de uma rota enquadra o que ficou à vista, pro que apareceu não ficar fora do mapa
  const reenquadra = useRef(false);
  useEffect(() => {
    if (!reenquadra.current) return;
    reenquadra.current = false;
    enquadra(derivados, rotas, ocultasNoMapa);
  }, [derivados, ocultasNoMapa]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---------- as ações ----------
  const setPopup = useCallback((p) => { marca(); setPopupEstado(p); }, [marca]);
  // escolher um ativo sem trajeto no período dos campos, e com trajeto em outro dia: o período já vira o desse trajeto
  // (decisão do Felipe, 29/11: a pessoa não tem como adivinhar onde o ativo tem dado)
  const setCampos = (m) => {
    marca();
    setCamposEstado((c) => {
      const n = { ...c, ...m };
      if (m.ativos && m.ativos.length === 1 && !c.ativos.length) {
        const a = m.ativos[0]; const ini = `${n.dIni}T${n.hIni}`; const fim = `${n.dFim}T${n.hFim}`;
        const temNoPeriodo = R.rastros.some((r) => r.ativo === a && r.tracado.length > 1 && RASTROS[r.id]?.t0 != null && RASTROS[r.id].t1 >= emMin(ini) && RASTROS[r.id].t0 <= emMin(fim));
        const outro = R.rastros.find((r) => r.ativo === a && r.tracado.length > 1 && RASTROS[r.id]?.t0 != null);
        if (!temNoPeriodo && outro) {
          const t0 = deMin(Math.floor(RASTROS[outro.id].t0)); const t1 = deMin(Math.ceil(RASTROS[outro.id].t1));
          return { ...n, dIni: diaDe(t0), dFim: diaDe(t1), hIni: horaDe(t0), hFim: horaDe(t1) };
        }
      }
      return n;
    });
  };
  const setEditando = (m) => { marca(); setAvisoEdicao(null); setEditandoEstado((e) => (e ? { ...e, ...m } : e)); };
  const setRotas = (lista) => {
    marca();
    const novas = lista.filter((c) => !rotas.includes(c));
    setRotasEstado(lista);
    if (popup?.tipo === 'paradaRota' && !lista.includes(popup.rota)) setPopupEstado(null);
    if (novas.length) enquadra(derivados, lista, ocultasNoMapa);
  };
  const aoSelecionar = useCallback((itemId) => { marca(); setSelecionado(itemId); }, [marca]);

  // o período dos campos e o que entra: o mesmo ativo com o mesmo período é avisado e não conta no botão (R3)
  const periodoDosCampos = { ini: `${campos.dIni}T${campos.hIni}`, fim: `${campos.dFim}T${campos.hFim}` };
  const horaInvalida = (c) => c.dIni === c.dFim && c.hFim && c.hIni && c.hFim <= c.hIni;
  const erroHora = horaInvalida(campos) ? 'A hora final vem depois da inicial.' : null;
  const repetidos = campos.ativos.filter((a) => itens.some((i) => i.ativo === a && mesmoPeriodo(i, periodoDosCampos)));
  const entram = campos.ativos.filter((a) => !repetidos.includes(a));
  const botaoAdicionar = {
    desligado: !entram.length || !!erroHora,
    rotulo: entram.length ? `Adicionar ${entram.length} ${entram.length === 1 ? 'ativo' : 'ativos'}` : 'Adicionar',
    // o apagado diz por quê (P7)
    dica: erroHora ? 'Acerte a hora final' : !campos.ativos.length ? 'Escolha o ativo primeiro' : !entram.length ? 'Esse ativo já está no replay com esse período' : '',
  };
  const aoAdicionar = () => {
    marca();
    let lista = [...itens];
    for (const a of entram) {
      if (lista.length >= LIMITES.ativos) break;
      lista = [...lista, { id: idDe(a, periodoDosCampos.ini, periodoDosCampos.fim), ativo: a, serie: proximaSerie(lista), ini: periodoDosCampos.ini, fim: periodoDosCampos.fim, oculto: false, rastros: rastrosDoItem(a, periodoDosCampos.ini, periodoDosCampos.fim) }];
    }
    const eraVazio = !itens.length;
    setItens(lista);
    setCamposEstado((c) => ({ ...c, ativos: c.ativos.filter((x) => repetidos.includes(x)) }));
    setListaAberta(false);
    if (!selecionado || !lista.some((i) => i.id === selecionado)) setSelecionado(lista[itens.length]?.id ?? lista[0]?.id ?? null);
    if (eraVazio) player.reinicia('parado', 0);
    const ds = lista.map((item) => ({ item, linhas: trilhaDoItem(item).map((p) => pedaco(p.r.pts, p.r.cum, p.d0, p.d1)) }));
    enquadra(ds, rotas, ocultasNoMapa);
  };
  const aoTirar = (itemId) => {
    marca();
    const lista = itens.filter((i) => i.id !== itemId);
    setItens(lista);
    if (selecionado === itemId) setSelecionado(lista[0]?.id ?? null);
    if (editando?.id === itemId) setEditandoEstado(null);
    if (popup?.item === itemId) setPopupEstado(null);
    if (!lista.length) player.reinicia('parado', 0);
  };
  const aoEditar = (itemId) => {
    marca();
    if (editando?.id === itemId) { setEditandoEstado(null); return; }
    const it = itens.find((i) => i.id === itemId);
    setAvisoEdicao(null);
    setListaAberta(false);
    setEditandoEstado({ id: itemId, dIni: diaDe(it.ini), dFim: diaDe(it.fim), hIni: horaDe(it.ini), hFim: horaDe(it.fim) });
  };
  const erroHoraEdicao = editando && horaInvalida(editando) ? 'A hora final vem depois da inicial.' : null;
  const aoSalvarEdicao = () => {
    marca();
    const it = itens.find((i) => i.id === editando.id);
    const ini = `${editando.dIni}T${editando.hIni}`; const fim = `${editando.dFim}T${editando.hFim}`;
    if (itens.some((i) => i.id !== it.id && i.ativo === it.ativo && i.ini === ini && i.fim === fim)) { setAvisoEdicao(textoDoRepetido([it.ativo])); return; }
    const novoId = idDe(it.ativo, ini, fim);
    setItens(itens.map((i) => (i.id === it.id ? { ...i, id: novoId, ini, fim, rastros: rastrosDoItem(i.ativo, ini, fim) } : i)));
    if (selecionado === it.id) setSelecionado(novoId);
    if (popup?.item === it.id) setPopupEstado(null);
    setEditandoEstado(null);
  };
  const aoCancelarEdicao = () => { marca(); setEditandoEstado(null); setAvisoEdicao(null); };
  const aoOlho = (itemId) => {
    marca();
    if (itens.find((i) => i.id === itemId)?.oculto) reenquadra.current = true;
    setItens(itens.map((i) => (i.id === itemId ? { ...i, oculto: !i.oculto } : i)));
    if (popup?.item === itemId) setPopupEstado(null);
  };
  const aoLimpar = () => { marca(); setItens([]); setSelecionado(null); setEditandoEstado(null); setPopupEstado(null); player.reinicia('parado', 0); };
  const setCamada = (c, v) => {
    marca();
    setCamadas((x) => ({ ...x, [c]: v }));
    if (!v && c === 'posicionamento' && popup?.tipo === 'posicionamento') setPopupEstado(null);
    if (!v && c === 'pontos_do_ativo_parado' && popup?.tipo === 'parada') setPopupEstado(null);
    if (!v && c === 'pontos_de_parada' && popup?.tipo === 'paradaRota') setPopupEstado(null);
  };

  // a UC (R11): o X esvazia; escolher de novo volta o Replay vazio, como abre (C-71)
  const aoMudarFiltro = (fid, v) => {
    if (fid !== 'uc') return;
    marca();
    setSemUcLocal(false);
    setUc(v);
    const s = estadoDaRef(null);
    setItens([]); setRotasEstado([]); setSelecionado(null); setCamposEstado(s.campos); setEditandoEstado(null);
    setCamadas({ ...CAMADAS_VAZIAS }); setPopupEstado(null); setListaAberta(false); player.reinicia('parado', 0);
    if (v) requestAnimationFrame(() => enquadra([], [], []));
  };
  const filtros = [{ id: 'uc', rotulo: 'UC', tipo: 'uc', valor: uc, opcoes: opcoesDeUc() }];

  // ---------- o player: anterior e próximo posicionamento do ativo que toca (R5) ----------
  const dSel = derivados.find((d) => d.item.id === selecionado);
  const navegacao = useMemo(() => {
    const sem = { desligado: true, dica: 'Sem posicionamento no período' };
    if (!dSel || !dSel.pos.length || dSel.item.oculto) return { anterior: sem, proximo: sem };
    const ini = emMin(dSel.item.ini);
    const aberto = popup?.tipo === 'posicionamento' && popup.item === dSel.item.id ? dSel.pos.find((q) => q.rastro === popup.rastro && q.n === popup.n) : null;
    const T = aberto ? aberto.t : posicaoNoInstante(dSel.partes, dSel.item, player.t)?.T ?? ini;
    const ant = [...dSel.pos].reverse().find((q) => q.t < T - 1e-6);
    const prox = dSel.pos.find((q) => q.t > T + 1e-6);
    const vai = (q) => () => {
      marca();
      player.vaiPara(q.t - ini);
      if (aberto) setPopupEstado({ tipo: 'posicionamento', item: dSel.item.id, rastro: q.rastro, n: q.n });
    };
    return {
      anterior: ant ? { desligado: false, dica: 'Posicionamento anterior', aoClicar: vai(ant) } : { desligado: true, dica: 'Primeiro posicionamento do período' },
      proximo: prox ? { desligado: false, dica: 'Próximo posicionamento', aoClicar: vai(prox) } : { desligado: true, dica: 'Último posicionamento do período' },
    };
  }, [dSel, popup, player.t, player.vaiPara, marca]); // eslint-disable-line react-hooks/exhaustive-deps
  const controlePlayer = {
    estado: player.estado, velocidade: player.velocidade,
    setVelocidade: (v) => { marca(); player.setVelocidade(v); },
    tocar: () => { marca(); if (inicioDoMovimento > 0 && ((player.estado === 'parado' && player.t < 1e-6) || player.t >= duracao - 1e-6)) player.vaiPara(inicioDoMovimento); player.tocar(); }, pausar: () => { marca(); player.pausar(); }, parar: () => { marca(); player.parar(); },
  };

  // Esc fecha a camada de cima: a lista (no campo), depois o popup ou o card, depois a tela cheia
  useEffect(() => {
    const t = (e) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      if (popup) { setPopupEstado(null); return; }
      if (telaCheia) setTelaCheia(false);
    };
    document.addEventListener('keydown', t);
    return () => document.removeEventListener('keydown', t);
  }, [popup, telaCheia]);

  // ---------- o desenho ----------
  const aoCentralizar = () => { marca(); enquadra(derivados, rotas, ocultasNoMapa); };
  const avisoTexto = semUc ? 'Escolha a unidade de controle no painel pra adicionar os ativos dela.' : 'Adicione ativos no painel pra ver o trajeto no período. As rotas são opcionais e desenham o previsto por cima.';
  const painel = (
    <Painel semUc={semUc} aoEscolherUc={() => {
      // a barra da UC fica atrás da tela cheia: sai dela primeiro, e a lista da UC abre no chip, à vista
      const abre = () => document.querySelector('.t06 [data-tipo="uc"] .chip-rot')?.click();
      if (telaCheia) { setTelaCheia(false); requestAnimationFrame(() => requestAnimationFrame(abre)); } else abre();
    }}
      rotas={rotas} setRotas={setRotas} derivados={derivados} selecionado={selecionado} aoSelecionar={aoSelecionar}
      aoTirar={aoTirar} aoEditar={aoEditar} aoOlho={aoOlho} aoLimpar={aoLimpar}
      campos={campos} setCampos={setCampos} erroHora={erroHora} botaoAdicionar={botaoAdicionar} aoAdicionar={aoAdicionar}
      avisoRepetido={textoDoRepetido(repetidos)} listaAberta={listaAberta} setListaAberta={(v) => { marca(); setListaAberta(v); }}
      hoverInicial={inicial.hover} listaPelaRef={listaPelaRef} ordemAtivos={ORDEM_ATIVOS}
      editando={editando} setEditando={setEditando} erroHoraEdicao={erroHoraEdicao} aoSalvarEdicao={aoSalvarEdicao}
      aoCancelarEdicao={aoCancelarEdicao} avisoEdicao={avisoEdicao} focoHoraEdicao={focoHoraEdicao}
      edicaoNaFolha={compacto} emFolha={compacto ? FolhaDoCampo : undefined} />
  );
  const itemEditado = editando ? itens.find((i) => i.id === editando.id) : null;

  return (
    <div className={`t06${compacto ? ' t06-compacto' : ''}`} style={{ display: 'contents' }}>
      <Topo titulo="Replay" />
      <Toolbar rotulo="Replay: UC" filtros={filtros} aoMudar={aoMudarFiltro} classe="ytb tb t06-barra" />
      {/* a tela cheia cobre a casca, a topbar e a barra da UC, e fica com o mapa e o painel: a coluna no computador e a
          folha de baixo abaixo de 1024 (pedido do PO, 01/12: antes, só o mapa ocupava a janela) */}
      <div ref={refConteudo} className={`tcont t06-conteudo${telaCheia ? ' cheia' : ''}`} style={compacto ? { '--t06-folha': `${alturaDaFolha}px` } : undefined}>
        <div ref={refCaixa} className="t06-mapa">
          <MapaReplay camera={camera} refMapa={refMapa} semUc={semUc} derivados={semUc ? [] : derivados} selecionado={selecionado} t={player.t}
            camadas={camadas} setCamada={setCamada} camadasAberto={camadasAberto} setCamadasAberto={(v) => { marca(); setCamadasAberto(v); }}
            rotasMarcadas={semUc ? [] : rotas} rotasOcultas={ocultasNoMapa} popup={popup} setPopup={setPopup} aoSelecionar={aoSelecionar}
            player={controlePlayer} apagado={apagado} anterior={navegacao.anterior} proximo={navegacao.proximo}
            telaCheia={telaCheia} setTelaCheia={(v) => { marca(); setTelaCheia(v); }} aoCentralizar={aoCentralizar}
            compacto={compacto} colunaAbaixo={colunaAbaixo} curto={compacto && alturaConteudo > 0 && alturaConteudo - alturaDaFolha + 16 < 300} aoAbrirCamadas={() => { marca(); setFolhaCamadas(true); }} avisoTexto={avisoTexto} />
        </div>
        {compacto ? (
          <FolhaDoPainel estado={estadoDaFolha} setEstado={setFolha} altura={alturaDaFolha} semUc={semUc}>{painel}</FolhaDoPainel>
        ) : (
          <div className={`mtree t06-coluna rola so-y${semUc ? ' sem-uc' : ''}`}>
            {semUc ? painel : <div className="t06-coluna-dentro">{painel}</div>}
          </div>
        )}
      </div>
      {compacto ? (
        <>
          <FolhaDeBaixo aberta={folhaCamadas} aoFechar={() => setFolhaCamadas(false)} titulo="Camadas" classe="t06-folha-camadas">
            <div className="t06">
              <CamadasNaFolha itens={ITENS_DAS_CAMADAS} camadas={camadas} aoMudar={setCamada}>
                {camadas.pontos_do_ativo_parado ? <LegendaTempoParado classe="na-folha" /> : null}
              </CamadasNaFolha>
            </div>
          </FolhaDeBaixo>
          <FolhaDeBaixo aberta={!!itemEditado} aoFechar={aoCancelarEdicao} titulo={itemEditado ? `Editar período · ${itemEditado.ativo}` : 'Editar período'} classe="t06-folha-edicao">
            {itemEditado ? (
              <div className="t06 t06-edicao-folha">
                <SecaoEdicao item={itemEditado} a={ativoDoMock(itemEditado.ativo)} editando={editando} setEditando={setEditando} erroHora={erroHoraEdicao}
                  aoSalvar={aoSalvarEdicao} aoCancelar={aoCancelarEdicao} aviso={avisoEdicao} focoHora={false} emFolha={FolhaDoCampo} semCasca />
              </div>
            ) : null}
          </FolhaDeBaixo>
        </>
      ) : null}
    </div>
  );
}

// abaixo de 1024: o que abre de um campo (a lista de Ativo e de Rota, o calendário) sobe como folha, uma por vez (C-132)
function FolhaDoCampo({ aberto, fecha, conteudo, titulo }) {
  const ultimo = useRef({ conteudo, titulo });
  if (aberto) ultimo.current = { conteudo, titulo };
  return (
    <FolhaDeBaixo aberta={aberto} aoFechar={fecha} titulo={ultimo.current.titulo || ''} classe="t06-folha-campo">
      <div className="t06 t06-folha-lista">{ultimo.current.conteudo}</div>
    </FolhaDeBaixo>
  );
}

// abaixo de 1024: o painel numa folha de baixo com alça, as três seções uma embaixo da outra, na ordem do computador. A alça sobe
// e desce (toque, arrasto ou teclado): baixa, meia e alta
const ORDEM_FOLHA = ['baixa', 'meia', 'alta'];
function FolhaDoPainel({ estado, setEstado, altura, semUc, children }) {
  const arrasto = useRef(null);
  const i = ORDEM_FOLHA.indexOf(estado);
  const sobe = () => setEstado(ORDEM_FOLHA[Math.min(2, i + 1)]);
  const desce = () => setEstado(ORDEM_FOLHA[Math.max(0, i - 1)]);
  return (
    <section className={`msh t06-folha ${estado}`} aria-label="Painel do replay" style={{ height: altura }}>
      <button type="button" className="hdl t06-alca" aria-label={estado === 'alta' ? 'Baixar o painel' : 'Subir o painel'} aria-expanded={estado !== 'baixa'}
        onClick={() => { if (arrasto.current?.andou) return; setEstado(estado === 'alta' ? 'meia' : 'alta'); }}
        onKeyDown={(e) => { if (e.key === 'ArrowUp') { e.preventDefault(); sobe(); } if (e.key === 'ArrowDown') { e.preventDefault(); desce(); } }}
        onPointerDown={(e) => { arrasto.current = { y: e.clientY, andou: false }; try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* */ } }}
        onPointerMove={(e) => { if (arrasto.current && Math.abs(e.clientY - arrasto.current.y) > 8) arrasto.current.andou = true; }}
        onPointerUp={(e) => {
          const a = arrasto.current; if (!a) return;
          const dy = e.clientY - a.y;
          if (dy < -24) sobe(); else if (dy > 24) desce();
          setTimeout(() => { arrasto.current = null; }, 0);
        }}>
        <i />
      </button>
      <div className={`t06-folha-corpo rola so-y${semUc ? ' sem-uc' : ''}`}>{children}</div>
    </section>
  );
}
