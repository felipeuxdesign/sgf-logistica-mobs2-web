// O assistente de três passos da T02 (T02-01 a T02-07, T02-09): o modal grande (lg, 1040; no tablet, a largura menos 32,
// até 720 de altura) com as etapas da folha 08. Passo 1 · Locais e sequência: nome, UO de saída e início; a planilha de
// locais lida de verdade (P-06); a sequência ao lado do mapa, o mesmo dado nos dois (folha 12); a roteirização no
// popover preso no botão (C-09). Passo 2 · Recorrência (R8). Passo 3 · Previsão (R9). Nada se salva fora da tela (P-05).
// A camada fica sempre montada: fechada, aberto={false}; o formulário nasce do useState e se refaz a cada abertura nova.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Check, CircleAlert, CircleX, LoaderCircle } from 'lucide-react';
import { Modal, SairSemSalvar } from '../../ds/Camadas.jsx';
import Icone from '../../ds/Icone.jsx';
import { useDica } from '../../ds/Dica.jsx';
import { CampoTexto } from '../../ds/Campos.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { UOS, MOCK, ROTAS } from '../../dados/mock.js';
import { baixa, esperaDeGerar } from '../../simulacao/baixar.js';
import { enquadre } from '../../mapa/Mapa.jsx';
import { P } from '../../mapa/geometria.js';
import { CampoHoraT02 } from './campos.jsx';
import { CabecalhoDaSequencia, SequenciaVazia, ListaDaSequencia, ResumoDaSequencia } from './Sequencia.jsx';
import MapaDaRota from './MapaDaRota.jsx';
import Roteirizacao from './Roteirizacao.jsx';
import { Passo2, Passo3, SelectT02, kmDoPasso3 } from './Passos.jsx';
import { lePlanilha } from './planilha.js';
import {
  R014, PADRAO, IMPORTACAO, EDICAO, PLANILHA, ARQUIVO_MODELO, ROTULO_PROG, textoDosDias, locaisDoPlano, locaisDaCarteiraB,
  resultado, linhaDaRoteirizacao, sugestaoDeMotorista, linhaBase, UO_IDS,
} from './dados.js';

// o enquadre de cada referência sai do quadro (P-23): o canto de cima à esquerda da vista e o tamanho do mapa no quadro
const VISTA_REF = { uo: [111, 741], rota: [654, 500] };
const TAM_REF = { desk: [608, 520], tab: [562, 440] };
export function cameraDaRef(qual, faixa) {
  const [x0, y0] = VISTA_REF[qual]; const [w, h] = TAM_REF[faixa === 'tab' ? 'tab' : 'desk'];
  return { cx: x0 + w / 2, cy: y0 + h / 2, z: 1, chave: `ref-${qual}` };
}
// a altura do mapa: a do quadro no computador e no tablet deitado; abaixo de 1024, o mapa vai pra cima da sequência
// (10-responsividade/regras.md, Modal grande e assistente com mapa), com 260
const ALTURA_MAPA = { desk: 520, tab: 440, pilha: 260 };
export const arranjoDoAssistente = (faixa, largura) => (faixa === 'tab' ? (largura < 1024 ? 'pilha' : 'tab') : 'desk');

let contaChave = 0; // a chave de cada movimento de câmera pedido (o mapa anda quando ela muda)
const novaChave = (nome) => { contaChave += 1; return `${nome}-${contaChave}`; };
const igualArr = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
const pontoDaUo = (uo) => P(UOS[uo].ponto[0], UOS[uo].ponto[1]);

// o estado de abertura (a semente de cada caminho, e o ponto de cada referência)
// o tamanho do mapa no modal: a caixa (a largura do modal menos a borda, o respiro e a borda dela) menos a sequência de 380
const tamPadrao = (fx, largura) => ({ w: fx === 'pilha' ? Math.min(1040, largura - 32) - 52 : (fx === 'tab' ? Math.min(1040, largura - 32) : 1040) - 432, h: ALTURA_MAPA[fx] });
// o enquadre do que a sequência mostra (C-35): a UO e os locais com ponto, longe do Incluir, do zoom e do que a caixa corta
export function cameraDaSequencia(ordem, locais, uo, tam, chave, baixo = 0) {
  const s = ordem.map((id) => locais[id]).filter((l) => l.ponto);
  if (!s.length) { const [cx, cy] = pontoDaUo(uo); return { cx, cy, z: 1, chave }; }
  const pts = [pontoDaUo(uo), ...s.map((l) => P(l.ponto[0], l.ponto[1]))];
  const xs = pts.map((q) => q[0]); const ys = pts.map((q) => q[1]);
  return { ...enquadre([Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], tam, { margem: 32, topo: 52, direita: 52, baixo }), chave };
}

function estadoInicial(cfg = {}, casoNaoAchou = false, faixa = 'desk', largura = 1440) {
  const e = {
    n: cfg.n ?? 0, modo: cfg.modo || 'nova', rota: cfg.rota || null, passo: cfg.passo || 1, alcancado: cfg.passo || 1,
    nome: '', uo: PADRAO.uo, inicio: PADRAO.inicio, arquivo: null, lendo: null, erroArquivo: null, arrastandoArquivo: false,
    locais: {}, ordem: [], historico: [], solto: null, marcado: null, cartao: null, avisoVisto: false,
    uoBase: PADRAO.uo, inicioBase: PADRAO.inicio,
    rot: { ...PADRAO.roteirizacao, areas_evitadas: [] }, rotAberta: false, incluir: null, novo: null,
    programacao: PADRAO.programacao, dias: [], desde: null, ate: null, data: null, fim: null,
    motorista: null, auxiliar: null, kmInformado: null, listaMotorista: !!cfg.listaMotorista,
    levantado: null, arrastoInicial: null, rolagemInicial: null, camera: null, salvando: false, sujo: false,
    base: null,
  };
  const comLocais = (lista) => { e.locais = Object.fromEntries(lista.map((l) => [l.id, l])); e.ordem = lista.map((l) => l.id); };
  if (cfg.modo === 'nova' && cfg.importado) {
    comLocais(locaisDaCarteiraB({ casoNaoAchou: !!cfg.casoNaoAchou }));
    e.nome = IMPORTACAO.nome; e.uo = IMPORTACAO.uo; e.inicio = IMPORTACAO.inicio; e.uoBase = e.uo; e.inicioBase = e.inicio;
    e.rot = { ...IMPORTACAO.roteirizacao }; e.arquivo = { nome: PLANILHA.arquivo, n: 10 }; e.avisoVisto = !!cfg.avisoVisto; e.rotAberta = !!cfg.roteirizacaoAberta;
    e.sujo = true;
  }
  if (cfg.modo === 'editar' || cfg.modo === 'duplicar') {
    const r = ROTAS[cfg.rota] || R014;
    comLocais(locaisDoPlano('p'));
    e.nome = cfg.modo === 'duplicar' ? `Cópia de ${r.nome}` : r.nome;
    e.uo = r.uo; e.inicio = r.inicio; e.uoBase = r.uo; e.inicioBase = r.inicio;
    e.rot = { ...r.roteirizacao }; e.programacao = r.programacao; e.dias = [...(r.dias || [])]; e.desde = r.vigente_desde || null; e.ate = r.vigente_ate || null; e.fim = r.fim;
    e.motorista = r.motorista_previsto || null; e.auxiliar = r.auxiliar_previsto || null;
    if (cfg.modo === 'duplicar') e.sujo = true;
  }
  const seqBase = e.ordem.map((id) => e.locais[id]);
  const rb = resultado(seqBase, {});
  e.base = { km: rb.km };
  if (cfg.momento === 't0204') {
    const t = EDICAO.t02_04;
    e.levantado = `p${t.arrastando.local}`;
    e.arrastoInicial = { id: `p${t.arrastando.local}`, para: 7, yConteudo: 342 };
    e.rolagemInicial = faixa === 'tab' ? 200 : 100;
    e.incluir = { alvo: 'novo' };
    const nl = t.novo_local;
    e.novo = { ponto: nl.ponto, nome: nl.cliente, pedido: nl.pedido, volumes: String(nl.volumes), de: nl.janela[0], ate: nl.janela[1] };
    e.sujo = true;
  }
  if (cfg.momento === 't0205') {
    const antes = { ordem: [...e.ordem], locais: { ...e.locais } };
    e.ordem = EDICAO.t02_05.sequencia.map((s) => `p${s.local}`);
    e.historico = [antes]; e.solto = `p${EDICAO.t02_05.sequencia.find((s) => s.solto).local}`;
    e.rolagemInicial = cfg.passo && cfg.passo > 1 ? null : (faixa === 'tab' ? 200 : 100);
    e.sujo = true;
    if (cfg.passo > 1) e.alcancado = cfg.passo;
  }
  if (cfg.casoNaoAchou) e.rolagemInicial = faixa === 'tab' ? 200 : 100;
  // a câmera: a do quadro na referência (P-23); usando, o enquadre do que a sequência mostra (C-35)
  e.camera = cfg.camera || cameraDaSequencia(e.ordem, e.locais, e.uo, tamPadrao(faixa, largura), `abre-${e.n}`);
  return e;
}

// a sequência que o mock tem pra ordem otimizada: os locais conhecidos na ordem do plano, os outros no fim
function ordemOtimizada(o) {
  const conhecidos = o.ordem.filter((id) => o.locais[id].chave != null).sort((a, b) => o.locais[a].chave - o.locais[b].chave);
  const outros = o.ordem.filter((id) => o.locais[id].chave == null);
  return [...conhecidos, ...outros];
}

export default function Assistente({ aberto, config, casoNaoAchou, aoFechar, aoSalvar, aoEstado }) {
  const { faixa, largura, toque, toast } = useGlobal();
  const fx = arranjoDoAssistente(faixa, largura);
  // em janela mais alta que o quadro (acima de 1080), a caixa e o mapa crescem até o fim do modal (85% da altura), sem vazio
  // embaixo; em 1024 de altura fica a do quadro
  const [alturaJanela, setAlturaJanela] = useState(() => window.innerHeight);
  useEffect(() => { const f = () => setAlturaJanela(window.innerHeight); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f); }, []);
  const alturaGrande = fx === 'desk' && alturaJanela > 1080 ? Math.floor(alturaJanela * 0.85) - 298 : null;
  const [e, setE] = useState(() => estadoInicial(config, casoNaoAchou, fx, largura));
  const eRef = useRef(e); eRef.current = e;
  const [sair, setSair] = useState(false);
  const nAnterior = useRef(config?.n);
  const refMapa = useRef(null);
  const refLista = useRef(null);
  const refCaixa = useRef(null);
  const refBotaoRot = useRef(null);

  // uma abertura nova refaz o formulário (o modal fechado continua montado, com aberto={false})
  useEffect(() => {
    if (config?.n === nAnterior.current) return;
    nAnterior.current = config?.n;
    setSair(false);
    setE(estadoInicial(config, casoNaoAchou, fx, largura));
  }, [config?.n]); // eslint-disable-line react-hooks/exhaustive-deps

  // trocar de passo marca a etapa na hora e troca o conteúdo com opacidade em 120, sem deslizar (movimento.md · Etapas)
  const [troca, setTroca] = useState('aberto');
  const passoVisto = useRef(e.passo);
  useLayoutEffect(() => {
    if (passoVisto.current === e.passo) return undefined;
    passoVisto.current = e.passo;
    setTroca('fechado');
    const r = requestAnimationFrame(() => setTroca('aberto'));
    return () => cancelAnimationFrame(r);
  }, [e.passo]);

  const muda = useCallback((m) => setE((o) => ({ ...o, ...(typeof m === 'function' ? m(o) : m), sujo: true })), []);
  const seq = useMemo(() => e.ordem.map((id) => e.locais[id]), [e.ordem, e.locais]);
  const ctx = { uoMudou: e.uo !== e.uoBase, inicioMudou: e.inicio !== e.inicioBase };
  const res = useMemo(() => resultado(seq, ctx), [seq, ctx.uoMudou, ctx.inicioMudou]); // eslint-disable-line react-hooks/exhaustive-deps
  const alterado = e.historico.length > 0;
  const semPonto = seq.filter((l) => !l.ponto);
  const pelaRua = seq.filter((l) => l.origem === 'endereco');

  // o estado que a tela de trás precisa (o quadro do aviso no celular)
  useEffect(() => { aoEstado?.({ modo: e.modo, passo: e.passo, importado: !!e.arquivo, semPonto: semPonto.length > 0, rotAberta: e.rotAberta }); },
    [e.modo, e.passo, e.arquivo, semPonto.length, e.rotAberta]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---------- a câmera do mapa ----------
  const tamMapa = () => refMapa.current?.tam?.() || tamPadrao(fx, largura);
  const visivel = () => { const c = refCaixa.current; return c && fx !== 'pilha' ? c.clientHeight : ALTURA_MAPA[fx]; };
  const baixoCortado = () => Math.max(0, tamMapa().h - visivel());
  const cameraDe = (pontos, chave) => {
    if (!pontos.length) return null;
    const tam = tamMapa();
    const xs = pontos.map((q) => q[0]); const ys = pontos.map((q) => q[1]);
    return { ...enquadre([Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], tam, { margem: 32, topo: 52, direita: 52, baixo: baixoCortado() }), chave };
  };
  const enquadraSequencia = (o, chave) => cameraDaSequencia(o.ordem, o.locais, o.uo, tamMapa(), chave, baixoCortado());

  // ---------- passo 1: a planilha ----------
  const aoArquivo = async (f) => {
    setE((o) => ({ ...o, erroArquivo: null, lendo: { nome: f.name, progresso: 0 }, arrastandoArquivo: false }));
    const r = await lePlanilha(f, { casoNaoAchou, aoProgresso: (pr) => setE((o) => (o.lendo ? { ...o, lendo: { ...o.lendo, progresso: pr } } : o)) });
    if (r.erro) { setE((o) => ({ ...o, lendo: null, erroArquivo: r.erro })); return; }
    let lista = r.locais;
    const chaves = lista.map((l) => l.chave);
    if (lista.length === 10 && chaves.every((c) => c != null) && new Set(chaves).size === 10) lista = [...lista].sort((a, b) => a.chave - b.chave);
    setE((o) => {
      const novo = {
        ...o, lendo: null, erroArquivo: null, arquivo: { nome: f.name, n: lista.length }, locais: Object.fromEntries(lista.map((l) => [l.id, l])),
        ordem: lista.map((l) => l.id), historico: [], solto: null, marcado: null, cartao: null, avisoVisto: false, incluir: null, novo: null, sujo: true,
      };
      const rb = resultado(lista, { uoMudou: novo.uo !== novo.uoBase, inicioMudou: novo.inicio !== novo.inicioBase });
      novo.base = { km: rb.km };
      novo.camera = enquadraSequencia(novo, novaChave(`planilha-${f.name}-${novo.n}`));
      return novo;
    });
  };
  const baixarModelo = () => baixa(ARQUIVO_MODELO);

  // ---------- a sequência ----------
  const empilha = (o) => ({ ordem: [...o.ordem], locais: { ...o.locais } });
  const igualBase = (o, ordem, locais) => {
    const base = o.historico[0];
    if (!base) return false;
    return igualArr(ordem, base.ordem) && ordem.every((id) => base.locais[id] === locais[id]);
  };
  const aoSoltar = (novaOrdem, id) => {
    setE((o) => ({ ...o, historico: [...o.historico, empilha(o)], ordem: novaOrdem, solto: id, cartao: null, sujo: true }));
    requestAnimationFrame(() => requestAnimationFrame(() => refLista.current?.mostra(id)));
  };
  const desfazer = () => setE((o) => {
    if (!o.historico.length) return o;
    const ant = o.historico[o.historico.length - 1];
    return { ...o, ordem: ant.ordem, locais: ant.locais, historico: o.historico.slice(0, -1), solto: null, cartao: null };
  });
  const otimizar = (extra = {}) => setE((o) => {
    const ordem = ordemOtimizada(o);
    // o local arrastado no mapa volta pro ponto do mock na ordem otimizada que o mock tem
    const locais = { ...o.locais };
    const volta = igualBase(o, ordem, locais);
    const mudou = !igualArr(ordem, o.ordem);
    let historico = o.historico;
    if (volta) historico = [];
    else if (mudou) historico = [...o.historico, empilha(o)];
    return { ...o, ...extra, ordem, historico, solto: null, cartao: null, sujo: true };
  });
  const aoMarcar = (id) => {
    setE((o) => ({ ...o, marcado: o.marcado === id ? null : id, cartao: null }));
    const l = eRef.current.locais[id];
    if (l?.ponto && refMapa.current) {
      const [bx, by] = P(l.ponto[0], l.ponto[1]);
      const c = refMapa.current.camera(); const t = refMapa.current.tam();
      const vx = c.cx - t.w / (2 * c.z); const vy = c.cy - t.h / (2 * c.z);
      const sx = (bx - vx) * c.z; const sy = (by - vy) * c.z;
      if (sx < 24 || sx > t.w - 24 || sy < 24 || sy > visivel() - 24) setE((o) => ({ ...o, camera: { cx: bx, cy: by, z: c.z, chave: novaChave(`marca-${id}`) } }));
    }
  };
  const aoClicarPino = (id) => {
    setE((o) => ({ ...o, marcado: id, cartao: id }));
    requestAnimationFrame(() => refLista.current?.mostra(id));
  };
  const aoMoverPino = (id, ll) => setE((o) => ({
    ...o, historico: [...o.historico, empilha(o)], locais: { ...o.locais, [id]: { ...o.locais[id], ponto: ll, movido: true } }, cartao: null, sujo: true,
  }));

  const liberaMapa = () => {}; // o motor do mapa já ignora o modal que o contém (Mapa.jsx)

  // ---------- o mapa: incluir local, marcar o que não tem ponto ----------
  const ligaIncluir = () => setE((o) => ({ ...o, incluir: o.incluir ? null : { alvo: 'novo' }, novo: o.incluir ? null : o.novo, cartao: null }));
  const aoClicarMapa = (ll) => {
    const o = eRef.current;
    if (!o.incluir) { if (o.cartao || o.marcado) setE((x) => ({ ...x, cartao: null })); return; }
    if (o.incluir.alvo !== 'novo') {
      const id = o.incluir.alvo;
      setE((x) => {
        const locais = { ...x.locais, [id]: { ...x.locais[id], ponto: ll, origem: 'mapa' } };
        const faltam = x.ordem.filter((k) => !locais[k].ponto);
        return { ...x, locais, incluir: faltam.length ? { alvo: faltam[0] } : null, sujo: true };
      });
      return;
    }
    setE((x) => ({ ...x, novo: { nome: '', pedido: '', volumes: '', de: null, ate: null, ...(x.novo || {}), ponto: ll } }));
  };
  const aoIncluirNovo = () => setE((o) => {
    const n = o.novo; if (!n?.ponto || !n.nome?.trim()) return o;
    const id = `n${Object.keys(o.locais).length + 1}-${o.historico.length}`;
    const local = {
      id, chave: null, cliente: n.nome.trim(), endereco: null, bairro: null, ponto: n.ponto, janela: n.de && n.ate ? [n.de, n.ate] : null,
      origem: 'novo', pedido: n.pedido || null, volumes: n.volumes ? Number(n.volumes) : null, movido: false,
    };
    return { ...o, historico: o.ordem.length ? [...o.historico, empilha(o)] : o.historico, locais: { ...o.locais, [id]: local }, ordem: [...o.ordem, id], incluir: null, novo: null, sujo: true };
  });
  const verNoMapa = () => {
    const o = eRef.current;
    const pts = o.ordem.map((id) => o.locais[id]).filter((l) => l.origem === 'endereco' && l.ponto).map((l) => P(l.ponto[0], l.ponto[1]));
    setE((x) => ({ ...x, avisoVisto: true, camera: cameraDe(pts, novaChave('ver')) || x.camera }));
  };
  const marcarNoMapa = () => {
    const o = eRef.current;
    const falta = o.ordem.find((id) => !o.locais[id].ponto);
    if (falta) setE((x) => ({ ...x, incluir: { alvo: falta }, novo: null, cartao: null }));
  };
  const centraliza = () => setE((o) => ({ ...o, camera: enquadraSequencia(o, novaChave('centro')) }));

  // Esc fecha as camadas da tela de cima pra baixo (o Novo local, o modo de incluir, o cartão), antes do modal
  useEffect(() => {
    if (!aberto) return undefined;
    const t = (ev) => {
      if (ev.key !== 'Escape' || sair) return;
      if ([...document.querySelectorAll('.cam-pop[data-estado="aberto"]')].some((x) => !x.classList.contains('t02-cartao'))) return;
      const o = eRef.current;
      if (o.novo || o.incluir || o.cartao) {
        ev.preventDefault(); ev.stopPropagation();
        setE((x) => (x.novo ? { ...x, novo: null } : x.incluir ? { ...x, incluir: null } : { ...x, cartao: null }));
      }
    };
    document.addEventListener('keydown', t, true);
    return () => document.removeEventListener('keydown', t, true);
  }, [aberto, sair]);

  // ---------- validação e passos ----------
  const motivo1 = (() => {
    const semNome = !e.nome.trim(); const semLocal = !seq.length;
    if (semNome && semLocal) return 'Dê um nome e inclua ao menos um local';
    if (semNome) return 'Dê um nome à rota';
    if (semLocal) return 'Inclua ao menos um local';
    if (semPonto.length === 1) return `Marque o ${semPonto[0].cliente} no mapa`;
    if (semPonto.length > 1) return `Marque os ${semPonto.length} locais sem ponto no mapa`;
    return null;
  })();
  const motivo2 = (() => {
    if (e.programacao === 'fixa') {
      if (!e.dias.length) return 'Marque ao menos um dia';
      if (!e.desde) return 'Escolha o início da vigência';
      if (e.ate && e.ate < e.desde) return 'A data final vem depois da inicial';
    } else if (!e.data) return 'Escolha a data da escala';
    if (!e.inicio) return 'Preencha o início';
    if (!e.fim) return 'Preencha o fim';
    if (e.fim <= e.inicio) return 'O fim vem depois do início';
    return null;
  })();
  const km3 = kmDoPasso3(res.km, e.kmInformado);
  const motivo3 = !e.motorista ? 'Escolha o funcionário' : km3 == null ? 'Preencha o km previsto' : null;
  const motivos = { 1: motivo1, 2: motivo2, 3: motivo3 };
  const podeIr = (k) => { for (let i = 1; i < k; i += 1) if (motivos[i]) return false; return true; };
  const vaiPasso = (k) => setE((o) => ({ ...o, passo: k, alcancado: Math.max(o.alcancado, k), rotAberta: false, incluir: null, novo: null, cartao: null, listaMotorista: false }));
  const continuar = () => { if (motivos[e.passo]) return; vaiPasso(e.passo + 1); };
  const voltar = () => vaiPasso(Math.max(1, e.passo - 1));
  const pedeFechar = () => { if (e.sujo) setSair(true); else aoFechar(); };
  // o Salvar rota fica aceso, como o T02-07 desenha; sem o que é obrigatório, o erro aparece no campo ao salvar (folha 08)
  const salvar = async () => {
    if (e.salvando) return;
    if (motivo3) { setE((o) => ({ ...o, tentouSalvar: true })); return; }
    setE((o) => ({ ...o, salvando: true }));
    await esperaDeGerar();
    const linha = linhaBase(e.rot.modelo);
    const informado = e.kmInformado != null && e.kmInformado !== '';
    aoSalvar({
      modo: e.modo, rota: e.rota, nome: e.nome.trim(), uo: e.uo, modelo: e.rot.modelo, programacao: e.programacao, dias: e.dias, data: e.data,
      inicio: e.inicio, fim: e.fim, locais: seq.length, km: km3, kmOrigem: informado ? 'informado' : 'calculado',
      custo: km3 != null && linha ? Math.round(km3 * linha.custo_por_km * 100) / 100 : null,
    });
  };

  // ---------- o que o modal mostra ----------
  const rotaOrig = e.rota ? ROTAS[e.rota] : null;
  const titulo = e.modo === 'editar' ? `Editar ${e.rota}` : 'Nova rota';
  let subtitulo = 'Locais importados, sequência a partir da unidade organizacional de saída';
  if (e.modo === 'editar' && rotaOrig) subtitulo = `${rotaOrig.nome} · ${UOS[rotaOrig.uo].nome} · ${ROTULO_PROG[rotaOrig.programacao]}, ${textoDosDias(rotaOrig.dias)}`;
  else if (e.modo === 'duplicar' && rotaOrig) subtitulo = `Cópia da ${rotaOrig.codigo} · ${seq.length} ${seq.length === 1 ? 'local' : 'locais'}`;
  else if (e.arquivo) subtitulo = `${e.arquivo.nome} · ${e.arquivo.n} ${e.arquivo.n === 1 ? 'local importado' : 'locais importados'}`;
  const larguraModal = faixa === 'tab' ? Math.min(1040, largura - 32) : undefined;

  const motivo = motivos[e.passo];
  const rodape = (
    <>
      <button type="button" className="bt s" onClick={pedeFechar}>Cancelar</button>
      <span className="sp" />
      {e.passo < 3 && motivo ? <span className="blk"><Icone de={CircleAlert} t={14} />{motivo}</span> : null}
      {e.passo > 1 ? <button type="button" className="bt s" onClick={voltar}>Voltar</button> : null}
      {e.passo < 3 ? <BotaoContinuar motivo={motivo} aoClicar={continuar} /> : (
        <BotaoSalvar salvando={e.salvando} aoClicar={salvar} />
      )}
    </>
  );

  const etapas = [['Locais e sequência', 1], ['Recorrência', 2], ['Previsão', 3]];
  const avisoDst = semPonto.length > 0;
  const avisoWrn = !avisoDst && pelaRua.length > 0 && !e.avisoVisto;
  const sugestao = sugestaoDeMotorista({ uo: e.uo, modelo: e.rot.modelo });

  return (
    <>
      <Modal aberto={aberto} aoFechar={pedeFechar} titulo={titulo} subtitulo={subtitulo} tamanho="lg" largura={larguraModal}
        classe={`t02-assist${e.passo === 3 ? ' ov' : ''}${fx === 'pilha' ? ' t02-pilha' : ''}`} rotulo={titulo} rodape={rodape}>
        <div className="t02-etapas">
          <div className="steps">
            {etapas.map(([rot, k], i) => {
              const feita = k < e.passo;
              const atual = k === e.passo;
              const clicavel = !atual && (feita || (k <= e.alcancado + 1 && podeIr(k)));
              const conteudo = <><i>{feita ? <Icone de={Check} t={14} /> : k}</i>{rot}</>;
              return [
                i > 0 ? <span key={`s${k}`} className={`ssep${k <= e.passo ? ' dn' : ''}`} /> : null,
                clicavel
                  ? <button key={k} type="button" className={`stx t02-stx${feita ? ' dn' : ''}`} onClick={() => vaiPasso(k)} aria-label={`${rot}, passo ${k}`}>{conteudo}</button>
                  : <span key={k} className={`stx${atual ? ' on' : feita ? ' dn' : ''}`} aria-current={atual ? 'step' : undefined}>{conteudo}</span>,
              ];
            })}
          </div>
        </div>
        {e.passo === 1 ? (
          <div className="t02-corpo t02-p1 rola so-y cam-troca" data-estado={troca} key="p1">
            <div className="t02-cab">
              <CampoTexto rotulo="Nome da rota" obrigatorio valor={e.nome} aoMudar={(v) => muda({ nome: v })} placeholder="Ex.: BH Sul · carteira B" />
              <SelectT02 rotulo="UO de saída" obrigatorio valor={e.uo} opcoes={UO_IDS.map((id) => ({ valor: id, rotulo: UOS[id].nome }))}
                aoMudar={(v) => setE((o) => { const [cx, cy] = pontoDaUo(v); return { ...o, uo: v, sujo: true, camera: { cx, cy, z: refMapa.current?.camera()?.z || 1, chave: novaChave(`uo-${v}`) } }; })} />
              <CampoHoraT02 rotulo="Início" obrigatorio valor={e.inicio} aoMudar={(v) => muda({ inicio: v })} />
            </div>
            {avisoDst ? (
              <div className="bn dst">
                <Icone de={CircleX} />
                <span className="bc">
                  <b>{semPonto.length === 1 ? '1 endereço não foi encontrado' : `${semPonto.length} endereços não foram encontrados`}</b>
                  <span>{semPonto.length === 1
                    ? `O ${semPonto[0].cliente} (${semPonto[0].endereco || '–'}) entrou sem ponto. Marque no mapa onde ele fica e a rota recalcula${pelaRua.length ? `; os ${pelaRua.length} que entraram pelo endereço seguem pra conferir.` : '.'}`
                    : `${semPonto.length} locais entraram sem ponto. Marque cada um no mapa e a rota recalcula.`}</span>
                </span>
                <span className="ba"><button type="button" className="lk t02-lk" onClick={marcarNoMapa}>Marcar no mapa</button></span>
              </div>
            ) : null}
            {avisoWrn ? (
              <div className="bn wrn">
                <Icone de={CircleAlert} />
                <span className="bc">
                  <b>{pelaRua.length === 1 ? '1 local entrou pelo endereço' : `${pelaRua.length} locais entraram pelo endereço`}</b>
                  <span>{pelaRua.length === 1
                    ? 'Sem latitude e longitude na planilha: foi geocodificado. Confira no mapa antes de salvar a rota.'
                    : `Sem latitude e longitude na planilha: foram geocodificados. Confira os ${pelaRua.length} no mapa antes de salvar a rota.`}</span>
                </span>
                <span className="ba"><button type="button" className="lk t02-lk" onClick={verNoMapa}>Ver no mapa</button></span>
              </div>
            ) : null}
            <div ref={refCaixa} className="t02-caixa" style={alturaGrande ? { height: alturaGrande + 2 } : undefined} onPointerDownCapture={liberaMapa} onDoubleClickCapture={liberaMapa}>
              <div className="t02-seq">
                <CabecalhoDaSequencia ref={refBotaoRot} n={seq.length} linhaRot={linhaDaRoteirizacao(e.rot)} rotAberta={e.rotAberta}
                  aoRoteirizacao={() => setE((o) => ({ ...o, rotAberta: !o.rotAberta }))} />
                {seq.length ? (
                  <>
                    <ListaDaSequencia ref={refLista} seq={seq} res={res} marcado={e.marcado} solto={e.solto} toque={toque}
                      arrastoInicial={e.arrastoInicial} rolagemInicial={e.rolagemInicial}
                      aoMarcar={aoMarcar} aoSoltar={aoSoltar} aoLevantar={(id) => setE((o) => ({ ...o, levantado: id }))} />
                    <ResumoDaSequencia res={res} seq={seq} inicio={e.inicio} base={e.base} alterado={alterado} aoDesfazer={desfazer} aoOtimizar={() => otimizar()} />
                  </>
                ) : (
                  <SequenciaVazia aoArquivo={aoArquivo} aoBaixarModelo={baixarModelo} lendo={e.lendo} erro={e.erroArquivo}
                    arrastando={e.arrastandoArquivo} setArrastando={(v) => setE((o) => ({ ...o, arrastandoArquivo: v }))} />
                )}
              </div>
              <MapaDaRota uo={e.uo} seq={seq} res={res} camera={e.camera} refMapa={refMapa} altura={fx === 'pilha' && e.novo ? 440 : (alturaGrande || ALTURA_MAPA[fx])} estilo={fx === 'pilha' ? { flex: '0 0 auto' } : undefined}
                marcado={e.marcado} solto={e.solto} levantado={e.levantado} incluir={!!e.incluir} aoIncluir={ligaIncluir}
                novo={e.novo} aoNovo={(m) => setE((o) => ({ ...o, novo: { ...o.novo, ...m } }))} aoCancelarNovo={() => setE((o) => ({ ...o, novo: null }))}
                aoIncluirNovo={aoIncluirNovo} aoClicarMapa={aoClicarMapa} aoClicarPino={aoClicarPino} aoMoverPino={aoMoverPino}
                cartao={e.cartao} aoFecharCartao={() => setE((o) => ({ ...o, cartao: null }))} aoCentralizar={centraliza} />
            </div>
            <Roteirizacao ancora={refBotaoRot} aberto={aberto && e.passo === 1 && e.rotAberta} valor={e.rot} uo={e.uo}
              aoFechar={() => setE((o) => ({ ...o, rotAberta: false }))}
              aoRoteirizar={(v) => otimizar({ rot: { ...v }, rotAberta: false, avisoVisto: true })} />
          </div>
        ) : null}
        {e.passo === 2 ? (
          <div className="t02-corpo rola so-y cam-troca" data-estado={troca} key="p2">
            <Passo2 v={e} muda={muda} seq={seq} res={res} edicao={e.modo === 'editar'} />
          </div>
        ) : null}
        {e.passo === 3 ? (
          <div className="t02-corpo cam-troca" data-estado={troca} key="p3">
            <Passo3 v={e} muda={muda} modelo={e.rot.modelo} kmCalculado={res.km} sugestao={sugestao} listaAberta={e.listaMotorista} tentouSalvar={!!e.tentouSalvar}
              identificador={e.modo === 'editar' ? e.rota : (e.nome.trim() || 'esta rota')} />
          </div>
        ) : null}
      </Modal>
      <SairSemSalvar aberto={sair} aoContinuar={() => setSair(false)} aoSair={() => { setSair(false); aoFechar(); }} />
    </>
  );
}

// o Continuar: bloqueado, diz ao lado o que falta (lei P7)
function BotaoContinuar({ motivo, aoClicar }) {
  const { ref: _r, ...dica } = useDica(motivo || '');
  return (
    <button type="button" className={`bt p${motivo ? ' ds' : ''}`} aria-disabled={motivo ? 'true' : undefined} onClick={aoClicar} {...(motivo ? dica : {})}>Continuar</button>
  );
}
// o Salvar rota: carrega com o spinner no lugar do ícone, sem mudar de largura (folha 07, Botão · Carregando)
function BotaoSalvar({ salvando, aoClicar }) {
  return (
    <button type="button" className="bt p lead" aria-disabled={salvando ? 'true' : undefined} aria-busy={salvando || undefined} onClick={aoClicar}>
      {salvando ? <Icone de={LoaderCircle} className="spinner" /> : <Icone de={Check} />}Salvar rota
    </button>
  );
}
