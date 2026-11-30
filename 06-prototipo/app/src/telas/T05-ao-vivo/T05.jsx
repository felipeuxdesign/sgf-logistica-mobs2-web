// T05 · Ao vivo (02-telas/T05-ao-vivo): onde está cada ativo agora. O painel à esquerda é uma árvore (a UO, ou a rota,
// é o grupo que abre e fecha, com a caixa que marca todos, e os ativos são os filhos); o mapa mostra só o que está
// marcado, e a contagem segue a mesma seleção (R1, R6). Clicar no ativo prende o cartão, com o halo e a rota inteira
// (R3); o Painel do CD e as Camadas abrem sob demanda nos controles do mapa (R4, R5). A cada 30 s, quem tem trecho no
// mock anda (P-09). No celular, o painel vira a folha de baixo com a alça em três alturas.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Layers, Warehouse, RefreshCw, ChevronUp } from 'lucide-react';
import { Topo } from '../../casca/Casca.jsx';
import Mapa, { enquadre, DEGRAUS, obstaculosDaLinha } from '../../mapa/Mapa.jsx';
import Icone from '../../ds/Icone.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { useBusca, useVaiPara } from '../../estado/endereco.js';
import { HOJE, AGORA } from '../../simulacao/relogio.js';
import { bate } from '../../dados/formatos.js';
import { tempoDoToken } from '../../ds/presenca.js';
import Painel from './Painel.jsx';
import CamadasDoAoVivo from './pecas/CamadasDoAoVivo.jsx';
import Contagem, { AvisoSemAtualizacao, DEGRAUS_DA_CONTAGEM } from './pecas/Contagem.jsx';
import Legenda, { ConteudoDaLegenda } from './pecas/Legenda.jsx';
import Cartao from './pecas/Cartao.jsx';
import PainelDoCd, { ConteudoDoPainelDoCd } from './pecas/PainelDoCd.jsx';
import { PainelDeCamadas, TipoDeMapa, ZoomDoMapa, CamadasNaFolha, BotaoDoMapa } from '../../mapa/ControlesDoMapa.jsx';
import CartaoDaParada from './pecas/CartaoDaParada.jsx';
import { FolhaDoPainel, FolhaPorCima } from './pecas/Folha.jsx';
import { PASSOS, noTrecho, rumoContinuo } from './simulacao.js';
import {
  frotaDe, gruposPorUo, gruposPorRota, LISTA_UOS, UO_SUGERIDA, UCS, INTERVALO_S, estadoDe, pontoDe, pontoDaUo, trechoDe, textoDeBusca,
  cartaoDe, contagemDe, camadasIniciais, ROTA_MARCADA, ultimaPosicao, minutosSemAtualizacao, CAMADAS,
} from './dados.js';
import { opcoesDeUc } from '../../dados/opcoes.js';
import './T05.css';

// as camadas do Ao vivo na peça comum do mapa (o modelo do Replay, piloto 33): o Trânsito fica pra próxima versão (P-14),
// com a chave apagada e a dica, depois da linha
const ITENS_DAS_CAMADAS = CAMADAS.itens.map((c) => ({ id: c.id, rotulo: c.rotulo, bloqueada: c.id === 'transito', sep: c.id === 'transito' }));

// a câmera de cada referência, por aparelho: o centro do viewBox do quadro, no zoom 1 (P-23; anexo do mapa).
// Sem ?ref=, a tela abre na câmera do T05-00 (a semente); onde ela cortaria uma UO, enquadra as duas.
const CAMERAS = {
  abertura: { desk: [444, 767], tab: [444, 767], mob: [454, 1032] },
  'T05-01': { desk: [734, 647], tab: [792, 614], mob: [960, 708] },
  'T05-02': { desk: [800, 700], tab: [836, 686], mob: [1000, 780] },
  'T05-03': { desk: [798, 884], tab: [810, 883], mob: [963, 880] },
  'T05-04': { desk: [734, 647], tab: [792, 536], mob: [502, 1080] },
  'T05-05': { desk: [734, 647], tab: [792, 536], mob: [960, 708] },
  'T05-07': { desk: [734, 647], tab: [792, 614], mob: [960, 584] },
};
// a rota desenhada como obstáculo dos nomes: caixas de 12 a cada 8 ao longo das linhas (calibrado nos quadros T05-02 e T05-03)
const LINHAS_DA_ROTA = [ROTA_MARCADA.previsto, ROTA_MARCADA.ocioso, ROTA_MARCADA.realizado].flatMap((l) => obstaculosDaLinha(l, { passo: 8, meia: 6 }));
// o tamanho do mapa nos quadros, por aparelho: nesse tamanho, a referência abre na câmera do quadro, sem ajuste
const MAPA_DO_QUADRO = { desk: [888, 968], tab: [704, 712], mob: [390, 788] };
const BARREIRO = (volume) => frotaDe(volume).ativos.filter((a) => a.uo === 'cd-barreiro').map((a) => a.ativo);

// o que cada referência pede (02-telas/T05-ao-vivo/estados.md): o recorte, as camadas abertas e o caso do mock
function recorteDaRef(ref, faixa) {
  const marcada = { marcadosUo: BARREIRO(false), recolhidosUo: ['cd-contagem'], camera: 'T05-01' };
  switch (ref) {
    case 'T05-01': return marcada;
    case 'T05-02': return { ...marcada, foco: 'V-014', camera: 'T05-02' };
    // o cartão da parada 3 (não entregue), o mesmo do Replay e da Gestão (piloto 25, promovida em 1/12)
    case 'T05-12': return { ...marcada, foco: 'V-014', camera: 'T05-02', parada: 3 };
    case 'T05-03': return { ...marcada, aba: 'rota', marcadosRota: [ROTA_MARCADA.ativo], recolhidosRota: ['fora-de-escala'], legenda: faixa !== 'mob', camera: 'T05-03' };
    case 'T05-04': return { ...marcada, aberto: 'cd', camera: 'T05-04' };
    case 'T05-05': return { ...marcada, aberto: 'camadas', camera: 'T05-05' };
    case 'T05-00': return { camera: 'abertura' };
    case 'T05-06': return { abrindo: true, camera: 'abertura' };
    case 'T05-07': return { ...marcada, semAtualizacao: true, camera: 'T05-07' };
    case 'T05-08': return { semUc: true, camera: 'abertura' };
    case 'T05-09': return { volume: true, camera: 'abertura' };
    case 'T05-10': return { volume: true, rolagem: 330, camera: 'abertura' };
    case 'T05-11': return { volume: true, rolagem: 'fim', camera: 'abertura' };
    // sem referência (decisão do Felipe, 29/11): abre com a CD Barreiro marcada, os veículos já no mapa, pra pessoa
    // não ter que adivinhar o que marcar; o quadro com nada marcado segue pelo ?ref=T05-00
    default: return ref ? {} : marcada;
  }
}

// a legenda lembra se ficou aberta enquanto se navega, e volta fechada ao recarregar (matriz T05; P-05; nada no navegador)
let legendaLembrada = false;

// o tamanho do mapa, pela faixa e pela janela (a casca é fixa: sidebar de 232, topbar de 56, painel de 320)
function tamanhoDoMapa(faixa) {
  const W = window.innerWidth; const H = window.innerHeight - 56;
  if (faixa === 'desk') return { w: W - 232 - 320, h: H };
  if (faixa === 'tab') return { w: W - 320, h: H };
  return { w: W, h: H };
}

export default function T05() {
  const { pega } = useBusca();
  const ref = pega('ref') || pega('estado');
  // a referência monta a tela de novo; tirar a referência do endereço (a pessoa mexeu) não desmonta nada
  const [aplicada, setAplicada] = useState(ref || '');
  useEffect(() => { if (ref && ref !== aplicada) setAplicada(ref); }, [ref, aplicada]);
  return <AoVivo key={aplicada} refDaTela={ref} />;
}

function AoVivo({ refDaTela }) {
  const { uc: ucGlobal, setUc, faixa } = useGlobal();
  const { pega, lista, muda } = useBusca();
  const vai = useVaiPara();
  const [janela, setJanela] = useState(() => ({ h: window.innerHeight }));
  useEffect(() => { const f = () => setJanela({ h: window.innerHeight }); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f); }, []);
  // o arranjo do celular: abaixo de 768 e no celular deitado (até 480 de altura, na faixa do tablet: 10-responsividade/regras.md,
  // A altura); deitado, a folha fica à esquerda, com 360, e o mapa usa o resto, sem a folha cobrir a coluna de controles
  const lateral = faixa === 'tab' && janela.h <= 480;
  const celular = faixa === 'mob' || lateral;
  const LARG_LATERAL = 360;
  const [daRef] = useState(() => recorteDaRef(refDaTela, faixa));
  const daUrl = useMemo(() => (refDaTela ? {} : {
    aba: pega('aba') === 'rota' ? 'rota' : undefined, marcadosUo: lista('marcados'), marcadosRota: lista('marcadosRota'),
    foco: pega('foco'), busca: pega('busca') || '', buscaRota: pega('buscaRota') || '',
  }), []); // eslint-disable-line react-hooks/exhaustive-deps

  // o estado da tela: nasce do mock (ou do caso da referência) e morre quando ela desmonta (P-05)
  const [volume] = useState(!!daRef.volume);
  const [abrindo] = useState(!!daRef.abrindo);
  const [semAtualizacao] = useState(!!daRef.semAtualizacao);
  const [semUcLocal, setSemUcLocal] = useState(!!daRef.semUc);
  const uc = semUcLocal ? null : ucGlobal;
  const frota = useMemo(() => frotaDe(volume), [volume]);
  const [aba, setAba] = useState(daRef.aba || daUrl.aba || 'uo');
  const valido = (cs) => (cs || []).filter((c) => frota.porCod[c]);
  const [marcados, setMarcados] = useState(() => ({ uo: new Set(valido(daRef.marcadosUo || daUrl.marcadosUo)), rota: new Set(valido(daRef.marcadosRota || daUrl.marcadosRota)) }));
  const [recolhidos, setRecolhidos] = useState(() => ({ uo: new Set(daRef.recolhidosUo || []), rota: new Set(daRef.recolhidosRota || []) }));
  const [busca, setBusca] = useState(() => ({ uo: daUrl.busca || '', rota: daUrl.buscaRota || '' }));
  const [foco, setFoco] = useState(() => { const f = daRef.foco || daUrl.foco; return f && frota.porCod[f] ? f : null; });
  const [comAlerta, setComAlerta] = useState(false);
  const [aberto, setAberto] = useState(daRef.aberto || null); // 'cd' ou 'camadas': um fecha o outro (C-22)
  // o par Camadas + Painel do CD desce pra baixo da contagem quando ela não cabe longa ao lado dele (medido no layout)
  const [parEmbaixo, setParEmbaixo] = useState(false);
  const parTopoRef = useRef(16);
  const [legenda, setLegendaEstado] = useState(daRef.legenda ?? (refDaTela ? false : legendaLembrada));
  const setLegenda = (v) => { legendaLembrada = v; setLegendaEstado(v); };
  const [cdUo, setCdUo] = useState(UO_SUGERIDA);
  const [camadas, setCamadas] = useState(camadasIniciais);
  const [parada, setParada] = useState(() => (daRef.parada ? ROTA_MARCADA.paradas.find((p) => p.n === daRef.parada) || null : null));
  const fechaParada = useCallback(() => setParada(null), []);
  const [chipAberto, setChipAberto] = useState(false);
  const [alturaFolha, setAlturaFolha] = useState('media');
  const [passo, setPasso] = useState(0);
  const refMapa = useRef(null);

  // ---------- o recorte no endereço (P-03): qualquer mudança da pessoa tira a referência ----------
  const mexeu = useRef(false);
  const mudou = () => { mexeu.current = true; };
  useEffect(() => {
    if (!mexeu.current) return;
    muda({
      ref: null, estado: null, aba: aba === 'rota' ? 'rota' : null,
      marcados: [...marcados.uo], marcadosRota: [...marcados.rota], foco, busca: busca.uo || null, buscaRota: busca.rota || null,
    });
  }, [aba, marcados, foco, busca]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---------- o que está no mapa ----------
  const marc = marcados[aba];
  const gruposUo = useMemo(() => gruposPorUo(frota), [frota]);
  const gruposRota = useMemo(() => gruposPorRota(frota, volume), [frota, volume]);
  const grupos = aba === 'uo' ? gruposUo : gruposRota;
  const ativo = !!uc && !abrindo;
  const noMapa = ativo ? frota.ativos.filter((a) => marc.has(a.ativo)) : [];
  const contagem = contagemDe(noMapa);
  const focoNoMapa = foco && marc.has(foco) && ativo ? foco : null;
  const grupoDaRota = gruposRota.find((g) => g.escala === ROTA_MARCADA.escala);
  const rotaMarcadaNaAba = aba === 'rota' && grupoDaRota && grupoDaRota.ativos.every((c) => marc.has(c));
  const rotaDesenhada = ativo && (rotaMarcadaNaAba || (aba === 'uo' && focoNoMapa === ROTA_MARCADA.ativo));
  const destacados = useMemo(() => new Set([...(focoNoMapa ? [focoNoMapa] : []), ...(ativo && rotaMarcadaNaAba ? [ROTA_MARCADA.ativo] : [])]), [focoNoMapa, ativo, rotaMarcadaNaAba]);

  // a posição de cada ativo: a do mock; quem tem trecho anda um passo a cada 30 s (P-09)
  const rumos = useRef({});
  const veiculos = noMapa.map((a) => {
    let [x, y] = pontoDe(a); let direcao = a.direcao;
    const t = trechoDe(a);
    if (t && passo > 0) { const p = noTrecho(t, passo / (PASSOS + 1)); x = p.x; y = p.y; direcao = p.rumo; }
    if (direcao != null) { direcao = rumoContinuo(rumos.current[a.ativo], direcao); rumos.current[a.ativo] = direcao; }
    return { cod: a.ativo, x, y, direcao, estado: estadoDe(a), selo: a.selo_alerta, alertas: cartaoDe(a).alertas, uo: a.uo };
  });
  useEffect(() => {
    if (!ativo || semAtualizacao) return undefined;
    const t = setInterval(() => setPasso((p) => Math.min(PASSOS, p + 1)), INTERVALO_S * 1000);
    return () => clearInterval(t);
  }, [ativo, semAtualizacao]);

  // a busca do painel: a UO (ou a rota) que bate mostra os ativos dela; o ativo que bate aparece dentro do grupo dele
  const termo = busca[aba];
  const gruposVisiveis = useMemo(() => {
    if (!termo.trim()) return grupos;
    return grupos.map((g) => {
      const vis = bate(g.nome, termo) ? g.ativos : g.ativos.filter((c) => frota.porCod[c] && bate(textoDeBusca(frota.porCod[c]), termo));
      return vis.length ? { ...g, visiveis: vis } : null;
    }).filter(Boolean);
  }, [grupos, termo, frota]);

  // ---------- a câmera ----------
  const tamMapa = () => { const t = refMapa.current?.tam?.(); return t && t.w ? t : tamanhoDoMapa(faixa); };
  // as três alturas da folha do painel (D 28/11): baixa (a alça, a UC e a busca), a do quadro (360) e alta. A folha nunca
  // cobre a coluna de controles: o teto é a altura do mapa menos 232 (12 + a coluna de 208 + 12); quando a Legenda e a
  // marca do Google não cabem mais entre a coluna e a folha, elas vão pro lado da coluna
  const alturas = useMemo(() => {
    const teto = lateral ? janela.h - 56 - 12 : Math.max(114, janela.h - 56 - 232);
    return { baixa: 114, media: Math.min(360, teto), alta: teto };
  }, [janela.h, lateral]);
  const hFolha = celular ? alturas[alturaFolha] : 0;
  const folhaEmbaixo = celular && !lateral ? hFolha : 0; // o que a folha tira de baixo do mapa
  const folhaAoLado = lateral ? LARG_LATERAL : 0; // e o que ela tira da esquerda, deitado
  const temContagem = !!uc && !abrindo && marcados[aba].size > 0;
  const margens = useCallback((comCartao) => (celular
    ? { margem: 16, topo: temContagem ? 12 + 90 + 8 : 12, direita: 62, baixo: folhaEmbaixo + 12, esquerda: folhaAoLado }
    : { margem: 24, topo: temContagem ? 16 + 38 + 8 + (parEmbaixo ? 38 + 8 : 0) : 16 + 38 + 8, direita: 62, baixo: 40 + 36, esquerda: comCartao ? 16 + 288 + 16 : 0 }), [celular, folhaEmbaixo, folhaAoLado, temContagem, parEmbaixo]);
  const [camera, setCamera] = useState(() => {
    const c = CAMERAS[daRef.camera] || CAMERAS.abertura;
    const [cx, cy] = c[faixa] || c.desk;
    return { cx, cy, z: 1, chave: 0 };
  });
  const vaiPra = (alvo, anima = true) => setCamera((c) => ({ cx: alvo.cx, cy: alvo.cy, z: alvo.z, chave: c.chave + 1, anima }));
  const caixaDe = (pts, pad = [22, 36, 22, 22]) => {
    const xs = pts.map((p) => p[0]); const ys = pts.map((p) => p[1]);
    return [Math.min(...xs) - pad[0], Math.min(...ys) - pad[1], Math.max(...xs) + pad[2], Math.max(...ys) + pad[3]];
  };
  // na janela maior que a base desenhada, o zoom não fica abaixo do que enche o mapa: nada de faixa vazia em volta
  // (a base tem 1340 × 1240, mais a folga de 20 da câmera); no tamanho dos quadros, isso é o zoom 1 deles
  const zEnche = () => { const t = tamMapa(); return Math.max(t.w / 1380, t.h / 1280); };
  const zDe = (z) => Math.max(z, zEnche());
  const enquadra = (pts, { comCartao = false, zMax = 1 } = {}) => {
    if (!pts.length) return;
    vaiPra(enquadre(caixaDe(pts), tamMapa(), { ...margens(comCartao), zMax: Math.max(zMax, zEnche()), zMin: Math.max(0.5, zEnche()) }));
  };
  const pontosDosAtivos = (cods) => cods.map((c) => frota.porCod[c]).filter(Boolean).map(pontoDe);
  const pontosDaRota = () => [...ROTA_MARCADA.ocioso, ...ROTA_MARCADA.realizado, ...ROTA_MARCADA.previsto];
  // no celular, o grupo que importa: os veículos em movimento (C-34)
  const importantes = (cods) => {
    if (!celular) return cods;
    const mov = cods.filter((c) => frota.porCod[c]?.ignicao === 'ligada' && frota.porCod[c]?.velocidade > 0);
    return mov.length ? mov : cods;
  };
  const enquadraAbertura = (anima = true) => {
    const [cx, cy] = (CAMERAS.abertura[faixa] || CAMERAS.abertura.desk);
    const t = tamMapa(); const m = margens(false);
    const uos = (celular ? LISTA_UOS.filter((u) => u.id === UO_SUGERIDA) : LISTA_UOS).map(pontoDaUo);
    // a UO com a cerca inteira dentro do mapa, fora da coluna de controles e acima da folha (C-35)
    const cabe = uos.every(([x, y]) => {
      const sx = x - cx + t.w / 2; const sy = y - cy + t.h / 2;
      return sx - 42 >= 8 + folhaAoLado && sx + 42 <= t.w - m.direita && sy - 42 >= 8 && sy + 48 <= t.h - (folhaEmbaixo || 8);
    });
    // já cabe: não mexe (a câmera de abertura vale como está; mexer prenderia a vista na borda da base)
    if (cabe) { if (anima || zEnche() > 1.001) vaiPra({ cx, cy, z: zDe(1) }, anima); } else vaiPra(enquadre(caixaDe(uos, [44, 44, 44, 50]), t, { ...m, zMax: Math.max(1, zEnche()), zMin: Math.max(0.5, zEnche()) }), anima);
  };
  // a câmera de abertura confere, depois de medir, se não corta uma UO (C-35); a da referência fica como o quadro no
  // tamanho do quadro e, em outro tamanho, parte do centro dele e anda o mínimo pra nada ficar cortado ou embaixo de
  // controle, cartão ou folha (C-35, P-23)
  useEffect(() => {
    const t = tamMapa(); const q = MAPA_DO_QUADRO[lateral ? 'lateral' : faixa];
    if (daRef.camera && q && Math.abs(t.w - q[0]) < 1 && Math.abs(t.h - q[1]) < 1) return;
    if (!daRef.camera || daRef.camera === 'abertura') { enquadraAbertura(false); return; }
    andaOMinimo(daRef.aberto || (daRef.legenda ? 'legenda' : null));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  // o mínimo: o que importa (o ativo em foco, ou os marcados) inteiro na parte livre; se não cabe, enquadra. E o cartão
  // que abre ao lado da coluna (Painel do CD, Camadas) ou a legenda aberta não cobrem o que está marcado: a câmera anda o
  // mínimo pra esquerda; se não dá sem tirar alguém da vista, enquadra na parte que sobra (C-22, C-35)
  const RETANGULO = {
    cd: (w) => [w - 16 - 320, parTopoRef.current + 46, w - 16, parTopoRef.current + 46 + 240],
    camadas: (w) => [w - 62 - 224, parTopoRef.current, w - 62, parTopoRef.current + 210],
    legenda: (w, h) => [w - 62 - 136 - 392, h - 40 - 300, w - 62 - 136, h - 40],
  };
  const naTela = (c, t, [x, y]) => [(x - c.cx) * c.z + t.w / 2, (y - c.cy) * c.z + t.h / 2];
  const minimo = (c, t, pts, comCartao) => {
    const m = margens(comCartao);
    const xy = pts.map((p) => naTela(c, t, p));
    const a0 = Math.min(...xy.map((p) => p[0])) - 22; const a1 = Math.max(...xy.map((p) => p[0])) + 22;
    const b0 = Math.min(...xy.map((p) => p[1])) - 36; const b1 = Math.max(...xy.map((p) => p[1])) + 22;
    const L = m.esquerda + 8; const R = t.w - m.direita - 8; const T = m.topo; const B = t.h - m.baixo;
    if (a1 - a0 > R - L || b1 - b0 > B - T) return enquadre(caixaDe(pts), t, { ...m, zMax: Math.max(1, zEnche()), zMin: Math.max(0.5, zEnche()) });
    const dx = a0 < L ? a0 - L : a1 > R ? a1 - R : 0; const dy = b0 < T ? b0 - T : b1 > B ? b1 - B : 0;
    return { cx: c.cx + dx / c.z, cy: c.cy + dy / c.z, z: c.z };
  };
  const afastado = (c, t, qual, pts) => {
    if (celular || !qual || !pts.length) return c;
    const [l, tp, r, b] = RETANGULO[qual](t.w, t.h);
    const xy = pts.map((p) => naTela(c, t, p));
    const dentro = xy.filter(([x, y]) => x > l - 24 && x < r + 24 && y > tp - 24 && y < b + 24);
    if (!dentro.length) return c;
    const dx = Math.max(...dentro.map(([x]) => x - (l - 24)));
    const m = margens(!!focoNoMapa);
    if (Math.min(...xy.map(([x]) => x)) - dx >= m.esquerda + 16) return { cx: c.cx + dx / c.z, cy: c.cy, z: c.z };
    return enquadre(caixaDe(pts), t, { ...m, direita: t.w - l + 8, zMax: Math.max(1, zEnche()), zMin: Math.max(0.5, zEnche()) });
  };
  const andaOMinimo = (qual) => {
    const c0 = refMapa.current?.camera?.(); const t = tamMapa(); if (!c0) return;
    const cods = focoNoMapa ? [focoNoMapa] : importantes(noMapa.map((a) => a.ativo));
    const pts = pontosDosAtivos(cods); if (!pts.length) return;
    let c = minimo({ ...c0, z: zDe(c0.z) }, t, pts, !celular && !!focoNoMapa);
    c = afastado(c, t, qual, pontosDosAtivos(noMapa.map((a) => a.ativo)));
    if (Math.abs(c.cx - c0.cx) > 0.5 || Math.abs(c.cy - c0.cy) > 0.5 || Math.abs(c.z - c0.z) > 1e-3) vaiPra(c, false);
  };
  const afastaDe = (qual) => {
    const c0 = refMapa.current?.camera?.(); const t = tamMapa(); if (!c0) return;
    const c = afastado(c0, t, qual, pontosDosAtivos(noMapa.map((a) => a.ativo)));
    if (c !== c0) vaiPra(c);
  };
  const centraliza = () => {
    if (focoNoMapa === ROTA_MARCADA.ativo && rotaDesenhada) { enquadra(pontosDaRota(), { comCartao: !celular && !!focoNoMapa }); return; }
    if (noMapa.length) { enquadra(pontosDosAtivos(importantes(noMapa.map((a) => a.ativo))), { comCartao: !celular && !!focoNoMapa }); return; }
    enquadraAbertura();
  };
  // o ponto está na parte livre do mapa (sem controle, sem cartão, sem a folha)?
  const visivel = ([x, y], comCartao) => {
    const c = refMapa.current?.camera?.(); const t = tamMapa(); if (!c) return true;
    const m = margens(comCartao);
    const sx = (x - c.cx) * c.z + t.w / 2; const sy = (y - c.cy) * c.z + t.h / 2;
    return sx >= m.esquerda + 16 && sx <= t.w - m.direita - 16 && sy >= m.topo && sy <= t.h - m.baixo;
  };

  // dois cartões nunca se sobrepõem (C-22): onde o mapa é estreito ou baixo, abrir um fecha o que bateria nele
  const conflita = (a, b) => {
    if (celular) return false;
    const { w, h } = tamMapa();
    const par = [a, b].sort().join('+');
    if (par === 'cartao+cd') return w < 16 + 288 + 16 + 320 + 62;
    if (par === 'camadas+cartao') return w < 16 + 288 + 16 + 224 + 62;
    if (par === 'cartao+legenda') return w < 16 + 288 + 16 + 392 + 16;
    if (par === 'cd+legenda' || par === 'camadas+legenda') return h < 770;
    return false;
  };

  // ---------- as ações ----------
  const setMarcadosDaAba = (fn) => setMarcados((m) => ({ ...m, [aba]: fn(m[aba]) }));
  const aoMarcarAtivo = (cod) => {
    mudou(); setParada(null);
    const tinha = marc.has(cod);
    setMarcadosDaAba((s) => { const n = new Set(s); if (tinha) n.delete(cod); else n.add(cod); return n; });
    if (tinha && foco === cod) setFoco(null);
    if (!tinha) { const p = pontosDosAtivos([cod]); if (p.length && !visivel(p[0], !!focoNoMapa)) enquadra(pontosDosAtivos(importantes([...marc, cod]))); }
  };
  const marcaGrupo = (cods, enq = true) => {
    const novo = new Set([...marc, ...cods]);
    setMarcadosDaAba(() => novo);
    if (enq) enquadra(pontosDosAtivos(importantes([...novo])));
  };
  const aoMarcarGrupo = (g, estado) => {
    mudou(); setParada(null);
    if (estado === 'todos') {
      setMarcadosDaAba((s) => { const n = new Set(s); g.ativos.forEach((c) => n.delete(c)); return n; });
      if (foco && g.ativos.includes(foco)) setFoco(null);
      return;
    }
    // pela metade, o clique marca todos (D 28/11); marcar enquadra o conjunto (R1); a rota marcada enquadra a rota
    if (g.escala === ROTA_MARCADA.escala) { setMarcadosDaAba((s) => new Set([...s, ...g.ativos])); enquadra(pontosDaRota()); return; }
    marcaGrupo(g.ativos);
  };
  const aoFocar = (cod) => {
    mudou(); setParada(null); setComAlerta(false);
    if (!marc.has(cod)) setMarcadosDaAba((s) => new Set([...s, cod]));
    setFoco(cod);
    if (celular) { setAberto(null); setLegenda(false); }
    else { if (aberto && conflita('cartao', aberto)) setAberto(null); if (legenda && conflita('cartao', 'legenda')) setLegenda(false); }
    // a rota aparece inteira e o mapa enquadra ela ao lado do cartão, nunca embaixo (folha 11)
    if (cod === ROTA_MARCADA.ativo && aba === 'uo') { enquadra(pontosDaRota(), { comCartao: !celular }); return; }
    const p = pontosDosAtivos([cod]);
    if (p.length && !visivel(p[0], !celular)) enquadra(p, { comCartao: !celular });
  };
  const aoSoltar = () => { mudou(); setFoco(null); setComAlerta(false); };
  const aoRecolher = (gid) => setRecolhidos((r) => { const n = new Set(r[aba]); if (n.has(gid)) n.delete(gid); else n.add(gid); return { ...r, [aba]: n }; });
  const aoMudarAba = (a) => {
    if (a === aba) return;
    mudou(); setParada(null); setAba(a);
    if (foco && !marcados[a].has(foco)) { setFoco(null); setComAlerta(false); }
  };
  const aoBuscar = (t) => { mudou(); setBusca((b) => ({ ...b, [aba]: t })); };
  const aoLimpar = () => { mudou(); setParada(null); setMarcadosDaAba(() => new Set()); setFoco(null); setComAlerta(false); };
  const aoMudarUc = (v) => {
    setChipAberto(false);
    if (v) {
      // escolher a UC volta o painel pro jeito que abre, sem nada marcado (C-71, R10)
      setSemUcLocal(false); setUc(v); mudou();
      setMarcados({ uo: new Set(), rota: new Set() }); setFoco(null); setAba('uo'); setParada(null);
      enquadraAbertura();
      return;
    }
    // o X da UC esvazia o chip; a UC é global: as outras telas também pedem a UC (P-21)
    setSemUcLocal(false); setUc(null); mudou(); setFoco(null); setParada(null);
  };
  const mostrarSugerida = () => { mudou(); marcaGrupo(frota.ativos.filter((a) => a.uo === UO_SUGERIDA).map((a) => a.ativo)); };
  const aoClicarUo = (id) => {
    if (!ativo) return;
    mudou();
    const cods = frota.ativos.filter((a) => a.uo === id).map((a) => a.ativo);
    // já marcada, enquadra; senão soma à marcação, como a caixa dela (D 28/11)
    if (cods.length && cods.every((c) => marc.has(c))) { enquadra(pontosDosAtivos(importantes(cods))); return; }
    marcaGrupo(cods);
  };
  // o agrupamento aproxima um degrau em volta dele; no último degrau, o que ainda está junto abre em roda, como o do mesmo
  // ponto (R11, 04/12; até 04/12 abria o Painel do CD da UO, D 28/11)
  const aoClicarAgrupamento = (g, x, y, abreEmRoda) => {
    const c = refMapa.current?.camera?.(); const t = tamMapa();
    const prox = c ? DEGRAUS.find((d) => d > c.z + 1e-3) : null;
    if (c && prox) { refMapa.current.zoomEm(prox, (x - c.cx) * c.z + t.w / 2, (y - c.cy) * c.z + t.h / 2, true); return; }
    abreEmRoda?.();
  };
  const abrePainel = (qual) => {
    setParada(null);
    if (aberto === qual) { setAberto(null); return; }
    if (qual === 'cd') {
      // abre na UO marcada; com as duas ou nenhuma, na sugerida (D 28/11)
      const uos = [...new Set(frota.ativos.filter((a) => marcados.uo.has(a.ativo)).map((a) => a.uo))];
      setCdUo(uos.length === 1 ? uos[0] : UO_SUGERIDA);
    }
    setAberto(qual);
    if (celular) setLegenda(false);
    else { if (focoNoMapa && conflita('cartao', qual)) aoSoltar(); if (legenda && conflita(qual, 'legenda')) setLegenda(false); afastaDe(qual); }
  };
  const alternaLegenda = () => {
    const abre = !legenda;
    setLegenda(abre);
    if (celular) { if (abre) setAberto(null); return; }
    if (abre) { if (focoNoMapa && conflita('cartao', 'legenda')) aoSoltar(); if (aberto && conflita(aberto, 'legenda')) setAberto(null); afastaDe('legenda'); }
  };
  const aoReplay = () => {
    if (!foco) return;
    const a = frota.porCod[foco];
    // o Replay montado (T06-09): o ativo e a rota da viagem, de 06:00 até agora, parado no agora (C-60)
    if (foco === ROTA_MARCADA.ativo) { vai('/replay', { ref: 'T06-09' }); return; }
    vai('/replay', { ativo: foco, rota: a?.rota || null, inicio: `${HOJE}T06:00`, fim: `${HOJE}T${AGORA}`, instante: `${HOJE}T${AGORA}` }); // o contrato do Replay (T06)
  };
  const aoVerViagem = () => {
    const c = foco && cartaoDe(frota.porCod[foco]);
    if (c?.viagem) vai('/gestao-de-viagens', { data: HOJE, viagem: c.viagem });
  };

  // ---------- os nomes do mapa: o que vai por cima muda, os nomes se refazem (C-20) ----------
  const [versaoNomes, setVersaoNomes] = useState(0);
  useEffect(() => {
    const raiz = document.querySelector('.t05 .map');
    if (!raiz) return undefined;
    let t = 0;
    // só o que é da tela (os marcadores e o que vai por cima); os nomes do próprio mapa não contam
    const mo = new MutationObserver((ms) => {
      if (!ms.some((m) => m.target.closest?.('.t05-camadas-svg, .t05-sobre'))) return;
      clearTimeout(t); t = setTimeout(() => setVersaoNomes((v) => v + 1), 0);
    });
    mo.observe(raiz, { childList: true, subtree: true });
    return () => { mo.disconnect(); clearTimeout(t); };
  }, [celular]);
  // depois que o veículo desliza, os nomes desviam da posição nova
  useEffect(() => { if (!passo) return undefined; const t = setTimeout(() => setVersaoNomes((v) => v + 1), tempoDoToken('--dur-marker') + 20); return () => clearTimeout(t); }, [passo]);
  const obstaculos = useMemo(() => [...(rotaDesenhada ? LINHAS_DA_ROTA : []), [-100000 - versaoNomes, -100000, 0, 0]], [rotaDesenhada, versaoNomes]);

  // ---------- a contagem: cabe inteira, encurta ou quebra (folha 16; responsivo.md) ----------
  const medidores = useRef({}); const refCont = useRef(null);
  const [modo, setModo] = useState(celular ? 'quebrada' : 'longa');
  const [largCont, setLargCont] = useState(null);
  const [altCont, setAltCont] = useState(0);
  const refAviso = useRef(null); const [altAviso, setAltAviso] = useState(0);
  const [fontes, setFontes] = useState(0);
  useEffect(() => { let vivo = true; document.fonts?.ready.then(() => { if (vivo) setFontes((f) => f + 1); }); return () => { vivo = false; }; }, []);
  useLayoutEffect(() => {
    let m = 'quebrada';
    if (!celular) {
      // a contagem fica na faixa de cima, ao lado do par Camadas + Painel do CD (o arranjo do Replay), numa linha só: o
      // primeiro degrau que cabe ali (Contagem.jsx). Só num mapa estreito demais até pra mínima, o par desce pra logo
      // abaixo dela e a contagem ganha a faixa inteira (direção do Felipe, 30/11, piloto 33)
      const w = tamMapa().w;
      const larg = (k) => medidores.current[k]?.getBoundingClientRect().width || 0;
      const cabe = (disp) => Object.keys(DEGRAUS_DA_CONTAGEM).find((k) => larg(k) && larg(k) <= disp);
      const aoLado = cabe(w - 16 - 8 - (62 + 224));
      if (!aoLado !== parEmbaixo) setParEmbaixo(!aoLado);
      m = aoLado || cabe(w - 16 - 16) || 'quebrada';
      // sem atualização, a contagem e o aviso têm a mesma largura: a da contagem, no pixel inteiro (T05-07)
      setLargCont(m !== 'quebrada' ? Math.ceil(larg(m)) : null);
    } else setLargCont(null);
    setModo(m);
    if (refCont.current) setAltCont(Math.round(refCont.current.getBoundingClientRect().height));
    setAltAviso(refAviso.current ? Math.round(refAviso.current.getBoundingClientRect().height) : 0);
  });
  void fontes;

  const verContagem = ativo && contagem.n > 0;
  const nadaNoMapa = !abrindo && (!uc || contagem.n === 0);
  const cartaoAtual = focoNoMapa ? cartaoDe(frota.porCod[focoNoMapa]) : null;
  const semResultado = !!uc && !abrindo && termo.trim() && !gruposVisiveis.length;

  const painel = (
    <Painel celular={celular} uc={uc} ucs={opcoesDeUc()} aoMudarUc={aoMudarUc}
      chipAberto={chipAberto} setChipAberto={setChipAberto} busca={termo} aoBuscar={aoBuscar} aba={aba} aoMudarAba={aoMudarAba} abrindo={abrindo}
      grupos={gruposVisiveis} frota={frota} marcados={marc} recolhidos={recolhidos[aba]} destacados={destacados} aoFocar={aoFocar}
      aoMarcarAtivo={aoMarcarAtivo} aoMarcarGrupo={aoMarcarGrupo} aoRecolher={aoRecolher} rolagemInicial={daRef.rolagem} chaveRolagem={aba}
      contagem={contagem.n} total={frota.total} aoLimpar={aoLimpar} semResultado={semResultado} aoLimparBusca={() => aoBuscar('')} />
  );

  const camadasDoMapa = (
    <g className="t05-camadas-svg"><CamadasDoAoVivo veu={!uc || abrindo} mostrarUos={!!uc && !abrindo} camadas={camadas} veiculos={veiculos} destacados={destacados} rotaDesenhada={!!rotaDesenhada}
      aoClicarUo={aoClicarUo} aoClicarVeiculo={aoFocar} aoClicarSelo={(cod) => { aoFocar(cod); setComAlerta(true); }}
      aoClicarAgrupamento={aoClicarAgrupamento} aoClicarParada={(p) => setParada(p)} /></g>
  );

  const borda = celular ? 12 : 16;
  // o que está preso em cima à esquerda (a contagem e o aviso): o cartão e a legenda nunca sobem até lá
  const topoLivre = verContagem ? borda + (altCont || 38) + 8 + (semAtualizacao ? (altAviso || 60) + 8 : 0) : borda;
  // onde fica o par Camadas + CD: na faixa de cima, ou logo abaixo da contagem (e do aviso, quando ele aparece)
  const parTopo = !celular && parEmbaixo && verContagem ? topoLivre : borda;
  parTopoRef.current = parTopo;
  const mapa = (
    <Mapa camera={camera} refImperativo={refMapa} obstaculos={obstaculos} camadas={camadasDoMapa} rotulo="Mapa do Ao vivo"
      estilo={celular ? { position: 'absolute', inset: 0, borderRadius: 0, '--t05-folha': `${folhaEmbaixo}px`, '--t05-folha-l': `${folhaAoLado}px`, '--t05-topo': `${topoLivre}px` } : { flex: '1 1 auto', minWidth: 0, borderRadius: 0, '--t05-topo': `${parTopo !== borda ? parTopo + 38 + 8 : topoLivre}px`, '--t05-par': `${parTopo}px`, '--t05-cont-dir': parEmbaixo ? '16px' : '294px' }}
      controles={celular ? <ZoomDoMapa aoCentralizar={centraliza} estilo={{ position: 'absolute', right: borda, top: borda }} /> : null}
      aoClicarMapa={() => { setParada(null); if (foco) aoSoltar(); }}>
      <div className="t05-sobre">
        {verContagem ? (
          <Contagem ref={refCont} c={contagem} modo={modo} semAtualizacao={semAtualizacao} ultima={ultimaPosicao} intervalo={INTERVALO_S} largura={semAtualizacao && modo !== 'quebrada' ? largCont : null} />
        ) : null}
        {!celular ? (
          <div className="t05-medidores" aria-hidden="true">
            {Object.keys(DEGRAUS_DA_CONTAGEM).map((k) => (
              <Contagem key={k} ref={(el) => { medidores.current[k] = el; }} c={contagem} modo={k} semAtualizacao={semAtualizacao} ultima={ultimaPosicao} intervalo={INTERVALO_S} medidor />
            ))}
          </div>
        ) : null}
        {celular ? (
          <BotaoDoMapa icone={Layers} rotulo="Camadas" aceso={aberto === 'camadas'} expandido={aberto === 'camadas'} aoClicar={() => abrePainel('camadas')} classe="t05-bt t05-bt-camadas" />
        ) : (
          <>
            {/* o arranjo do Replay (C-226, piloto 33): Camadas em cima à direita; no pé, a Legenda e o Mapa | Satélite, e na
                borda o zoom com a mira, a mesma caixa de toda tela (02/12, C-228) */}
            <PainelDeCamadas itens={ITENS_DAS_CAMADAS} camadas={camadas} aoMudar={(id, v) => setCamadas((c) => ({ ...c, [id]: v }))}
              aberto={aberto === 'camadas'} aoAlternar={() => abrePainel('camadas')} classe="t05-camadas-m2" />
            <div className="t05-pe">
              <Legenda aberta={legenda} aoAlternar={alternaLegenda} camadas={camadas} />
              <TipoDeMapa />
            </div>
            <ZoomDoMapa classe="t05-zoom" aoCentralizar={centraliza} />
          </>
        )}
        {!celular ? null : (
          <div className="t05-legenda-caixa" data-obstaculo="">
            <button type="button" className="gl t05-legenda-bt" aria-expanded={legenda} data-controle-do-mapa="" onClick={alternaLegenda}>
              Legenda<Icone de={ChevronUp} t={14} style={{ color: 'var(--muted-foreground)' }} />
            </button>
          </div>
        )}
        <BotaoDoMapa icone={Warehouse} rotulo="Painel do CD" aceso={aberto === 'cd'} expandido={aberto === 'cd'} aoClicar={() => abrePainel('cd')} classe="t05-bt t05-bt-cd" />
        {!celular ? (
          <>
            <Cartao cartao={cartaoAtual} aberto={!!cartaoAtual} comAlerta={comAlerta} aoFechar={aoSoltar} aoReplay={aoReplay} aoVerViagem={aoVerViagem} />
            <PainelDoCd aberto={aberto === 'cd'} aoFechar={() => setAberto(null)} uo={cdUo} aoMudarUo={setCdUo} semUc={!uc} />
          </>
        ) : null}
        {semAtualizacao && verContagem ? (
          <AvisoSemAtualizacao minutos={minutosSemAtualizacao} refAviso={refAviso}
            estilo={celular ? { left: 12 + folhaAoLado, right: 62, top: 12 + altCont + 8 } : { left: 16, top: 16 + (altCont || 38) + 8, width: largCont || undefined }} />
        ) : null}
        {nadaNoMapa ? (
          <>
            <div className="t05-nada" data-controle-do-mapa="">
              <b>Nada no mapa ainda</b>
              <span>{uc ? 'Escolha uma unidade organizacional ou um ativo no painel.' : 'Escolha a unidade de controle no painel.'}</span>
              {uc ? <button type="button" className={`bt p ${celular ? 'mbt' : 'sm'}`} style={{ marginTop: 6 }} onClick={mostrarSugerida}>{`Mostrar ${LISTA_UOS.find((u) => u.id === UO_SUGERIDA)?.nome}`}</button> : null}
            </div>
            <div className="t05-nada-reserva" data-obstaculo="" aria-hidden="true" />
          </>
        ) : null}
        {abrindo ? (
          <div className="gl t05-carregando" role="status" data-obstaculo="" data-controle-do-mapa="">
            <Icone de={RefreshCw} className="spinner" style={{ color: 'var(--primary)' }} />Carregando posições
          </div>
        ) : null}
        <CartaoDaParada parada={parada} aoFechar={fechaParada} />
        {celular ? <div className="t05-folha-reserva" data-obstaculo="" aria-hidden="true" /> : null}
        <div className="t05-atrib-reserva" data-obstaculo="" aria-hidden="true" />
      </div>
    </Mapa>
  );

  if (celular) {
    const cobre = aberto || legenda || cartaoAtual;
    return (
      <>
        <Topo titulo="Ao vivo" />
        <div className={`tcont t05 t05-mob${lateral ? ' t05-lateral' : ''}${!lateral && janela.h - 56 - hFolha - 70 < 228 ? ' t05-junto' : ''}`} style={{ padding: 0, '--t05-folha': `${folhaEmbaixo}px`, '--t05-folha-l': `${folhaAoLado}px`, '--t05-teto': `${alturas.alta}px` }}>
          {mapa}
          <FolhaDoPainel altura={alturaFolha} alturas={alturas} aoMudarAltura={setAlturaFolha} cobertaPor={cobre}>{painel}</FolhaDoPainel>
          <Cartao celular cartao={!aberto && !legenda ? cartaoAtual : null} aberto={!!cartaoAtual && !aberto && !legenda} comAlerta={comAlerta}
            aoFechar={aoSoltar} aoReplay={aoReplay} aoVerViagem={aoVerViagem} minAltura={hFolha} />
          <FolhaPorCima aberta={aberto === 'cd'} aoFechar={() => setAberto(null)} titulo="Painel do CD" minAltura={hFolha} estiloCorpo={{ padding: '0 4px 8px' }}>
            <ConteudoDoPainelDoCd uo={cdUo} aoMudarUo={setCdUo} semUc={!uc} />
          </FolhaPorCima>
          <FolhaPorCima aberta={aberto === 'camadas'} aoFechar={() => setAberto(null)} titulo="Camadas" minAltura={hFolha}>
            <CamadasNaFolha itens={ITENS_DAS_CAMADAS} camadas={camadas} aoMudar={(id, v) => setCamadas((c) => ({ ...c, [id]: v }))} />
          </FolhaPorCima>
          <FolhaPorCima aberta={legenda && !aberto} aoFechar={() => setLegenda(false)} titulo="Legenda" minAltura={hFolha}>
            <ConteudoDaLegenda camadas={camadas} />
          </FolhaPorCima>
        </div>
      </>
    );
  }
  return (
    <>
      <Topo titulo="Ao vivo" />
      <div className={`tcont t05 t05-${faixa}`} style={{ padding: 0, flexDirection: 'row', gap: 0 }}>
        {painel}
        {mapa}
      </div>
    </>
  );
}
