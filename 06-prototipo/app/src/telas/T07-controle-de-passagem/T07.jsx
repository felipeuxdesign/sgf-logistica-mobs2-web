// T07 · Controle de passagem (02-telas/T07-controle-de-passagem): quem passou por um lugar num período, e o que as
// tripulações fizeram fora do previsto. Duas abas: Consulta por ponto (consulta, não filtro) e Tripulações (tela de lista).
// A barra vem antes das abas e muda com a aba (C-145). O estado da consulta nasce do mock (ou do caso da referência) e morre
// quando a tela desmonta (P-05); trocar de aba guarda a consulta montada e o recorte de Tripulações (a aba vai pro endereço).
import { useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState } from 'react';
import { Mail, Download, Monitor } from 'lucide-react';
import { Topo } from '../../casca/Casca.jsx';
import Toolbar, { Chip, ConteudoDoFiltro, nomeDoFiltro } from '../../ds/Filtros.jsx';
import Abas from '../../ds/Abas.jsx';
import Ancorado from '../../ds/Ancorado.jsx';
import Icone from '../../ds/Icone.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { useBusca, useVaiPara } from '../../estado/endereco.js';
import { MOCK, USUARIOS } from '../../dados/mock.js';
import { esperaDeGerar } from '../../simulacao/baixar.js';
import ExportarRelatorio from '../T12-relatorios/Exportar.jsx';
import ConsultaPorPonto from './Consulta.jsx';
import LocaisSalvos from './LocaisSalvos.jsx';
import Tripulacoes, { LinhaDoTempo, MaisAcoes } from './Tripulacoes.jsx';
import {
  RAIO, ABERTA, FAVORITOS, TRIP, PERIODO_TRIP, LIMITE_TRIP, LINHA_DO_TEMPO, consultaDaAbertura, consultaDoMock, consultaDaEdicao, consultaSemPassagem,
  favoritosDaAbertura, favoritosDoQuadro, locaisDaAbertura, textoDaCoordenada, textoDoRaio, linhasDoRecorte, numerosDas, mesmoPeriodo,
  OPCOES_UO_TRIP, OPCOES_ATIVO_TRIP, OPCOES_OCORRENCIA, dePeriodo, paraPeriodo, somaDias,
} from './dados.js';
import { opcoesDeUc } from '../../dados/opcoes.js';
import './T07.css';

const ABAS = [{ id: 'consulta', rotulo: 'Consulta por ponto' }, { id: 'tripulacoes', rotulo: 'Tripulações' }];
const ESTILO_ABAS = { flex: '0 0 48px', padding: '1px var(--space-2) 0', background: 'var(--background)' };

// a câmera de cada referência sai do viewBox do quadro, por aparelho (anexo do mapa: cx = x + w/2, cy = y + h/2, z 1).
// É a mesma da abertura em toda referência; a passagem aberta anda pro lado do card (T07-03 e T07-17)
const CAMERA = { desk: { cx: 584, cy: 744, z: 1 }, tab: { cx: 513, cy: 744, z: 1 }, mob: { cx: 584, cy: 744, z: 1 } };
const CAMERA_ABERTA = { desk: { cx: 335, cy: 744, z: 1 }, tab: { cx: 413, cy: 626, z: 1 }, mob: { cx: 584, cy: 744, z: 1 } };
// a rodela do T07-17: o posicionamento das 08:03:33, o 13º do trecho (a 337,5 da base do começo)
const RODELA_DO_QUADRO = 12;

// o que cada referência pede (02-telas/T07-controle-de-passagem/estados.md): o estado é a mesma tela com o dado do caso
function recorteDaRef(ref) {
  const mock = () => consultaDoMock();
  switch (ref) {
    case 'T07-01': return { form: mock() };
    case 'T07-02': return { form: mock(), aplicada: mock(), modo: 'resumo' };
    case 'T07-03': return { form: mock(), aplicada: mock(), modo: 'resumo', aberta: ABERTA.passagem, camera: 'aberta' };
    case 'T07-17': return { form: mock(), aplicada: mock(), modo: 'resumo', aberta: ABERTA.passagem, rodela: RODELA_DO_QUADRO, camera: 'aberta' };
    // toda passagem com os posicionamentos (piloto 28, promovida em 1/12): a do V-008 das 06:41 e a em curso, das 11:02
    case 'T07-18': return { form: mock(), aplicada: mock(), modo: 'resumo', aberta: 1 };
    case 'T07-19': return { form: mock(), aplicada: mock(), modo: 'resumo', aberta: 4 };
    case 'T07-04': return { form: consultaDaEdicao(), aplicada: mock(), modo: 'form', favoritos: favoritosDoQuadro() };
    case 'T07-05': return { form: mock(), favoritos: favoritosDoQuadro(), favMarcado: FAVORITOS.salvo_no_quadro, rolar: 'fim', alturaFolha: 520, toastFavorito: true };
    case 'T07-06': return { form: consultaSemPassagem(), aplicada: consultaSemPassagem(), modo: 'resumo' };
    case 'T07-07': return { localAberto: true };
    case 'T07-08': return { locais: 'lista' };
    case 'T07-09': return { locais: 'importar' };
    case 'T07-13': return { locais: 'lista', semPermissao: true };
    case 'T07-10': return { aba: 'tripulacoes' };
    case 'T07-11': return { aba: 'tripulacoes', linha: LINHA_DO_TEMPO.linha };
    case 'T07-14': return { aba: 'tripulacoes', trip: { uo: TRIP.sem_ocorrencia.uo } };
    case 'T07-15': return { semUc: true };
    case 'T07-16': return { aba: 'tripulacoes', trip: { periodo: null } };
    case 'T07-00': return {};
    // sem referência (decisão do Felipe, 29/11): abre com a consulta do mock já aplicada, com o ponto, o raio e as
    // passagens à vista, pra pessoa não ter que adivinhar onde há passagem; o quadro sem consulta segue pelo ?ref=T07-00
    default: return ref ? {} : { form: mock(), aplicada: mock(), modo: 'resumo' };
  }
}

// ---------- a consulta: o estado da aba (nasce do mock ou do caso, morre ao sair, P-05) ----------
function inicial(d) {
  return {
    form: d.form ?? consultaDaAbertura(),
    aplicada: d.aplicada ?? null,
    modo: d.modo ?? 'form',
    aberta: d.aberta ?? null,
    rodela: d.rodela ?? null,
    favoritos: d.favoritos ?? favoritosDaAbertura(),
    favMarcado: d.favMarcado ?? null,
    nomeFav: '',
    locais: locaisDaAbertura(),
    aplicando: false,
  };
}
// mexer na consulta aplicada reabre a consulta, com a lista apagada embaixo até aplicar (R6)
const reabre = (s) => (s.modo === 'resumo' ? { modo: 'form', aberta: null, rodela: null } : { aberta: null, rodela: null });
function reduz(s, a) {
  const f = s.form;
  switch (a.t) {
    case 'reiniciar': return inicial({});
    case 'uo': return { ...s, ...reabre(s), form: { ...f, uo: a.uo, local: f.local?.origem === 'salvo' ? null : f.local } };
    case 'marcar': {
      // o local salvo e o favorito sem ponto guardam o nome: o clique no mapa dá o ponto deles
      const guarda = f.local && !f.local.ponto && (f.local.origem === 'salvo' || f.local.origem === 'favorito');
      const local = { texto: a.texto ?? (guarda ? f.local.texto : null), ponto: a.ponto, origem: guarda ? f.local.origem : a.origem, id: guarda ? f.local.id : undefined };
      return { ...s, ...reabre(s), form: { ...f, local }, favMarcado: guarda ? s.favMarcado : null };
    }
    case 'arrastar': return { ...s, ...reabre(s), form: { ...f, local: { ...(f.local || { texto: null, origem: 'clique' }), ponto: a.ponto } } };
    case 'raio': return a.raio === f.raio ? s : { ...s, ...reabre(s), form: { ...f, raio: a.raio } };
    case 'campo': return { ...s, ...reabre(s), form: { ...f, [a.k]: a.v } };
    case 'local': return { ...s, ...reabre(s), form: { ...f, local: { texto: a.local.nome, ponto: a.local.ponto, origem: 'salvo', id: a.local.id }, raio: a.local.raio_m } };
    case 'aplicando': return { ...s, aplicando: true };
    case 'aplicado': return { ...s, aplicando: false, aplicada: { ...f }, modo: 'resumo', aberta: null, rodela: null };
    case 'editar': return { ...s, modo: 'form', aberta: null, rodela: null };
    case 'cancelar': return s.aplicada ? { ...s, form: { ...s.aplicada }, modo: 'resumo' } : s;
    case 'limpar': return { ...s, form: consultaDaAbertura(), favMarcado: null, nomeFav: '' };
    case 'abrir': return { ...s, aberta: a.n, rodela: null };
    case 'fechar': return { ...s, aberta: null, rodela: null };
    case 'rodela': return { ...s, rodela: a.k };
    case 'nomeFav': return { ...s, nomeFav: a.v };
    case 'favoritos': return { ...s, favoritos: a.lista, favMarcado: a.marcado !== undefined ? a.marcado : s.favMarcado, nomeFav: a.nomeFav ?? s.nomeFav };
    case 'usarFav': return { ...s, ...reabre(s), form: { ...f, local: { texto: a.fav.nome, ponto: a.fav.ponto, origem: 'favorito' }, raio: a.fav.raio_m }, favMarcado: a.fav.nome };
    case 'locais': return { ...s, locais: a.locais };
    default: return s;
  }
}

// a barra da Consulta por ponto (computador e tablet): só a UC e a nota (C-144, C-145). A barra comum não põe texto entre os
// chips e o espaço que cresce: aqui o chip é o da peça comum, e a nota vem logo depois dele (contorno local; vai no relatório).
// A UC segue a P14, como na barra comum: o nome inteiro quando cabe com a nota inteira do lado, e a sigla quando falta lugar.
// A conta é da largura, com o chip inteiro medido fora da vista
function BarraDaConsulta({ filtroUc, aoMudar }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  const raiz = useRef(null);
  const medidor = useRef(null);
  const refMedidor = useRef(null);
  const [sigla, setSigla] = useState(false);
  useLayoutEffect(() => {
    const r = raiz.current;
    const m = medidor.current;
    if (!r || !m) return undefined;
    const conta = () => {
      const cs = getComputedStyle(r);
      const util = r.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const vao = parseFloat(cs.columnGap) || 0;
      const nota = r.querySelector('.t07-nota');
      // o chip, a nota e o espaço que cresce estão no fluxo (o medidor não): dois vãos entre os três
      setSigla(m.offsetWidth + (nota ? nota.scrollWidth : 0) + 2 * vao > util);
    };
    conta();
    const ro = new ResizeObserver(conta);
    ro.observe(r);
    return () => ro.disconnect();
  }, [filtroUc.valor]);
  return (
    <div ref={raiz} role="toolbar" aria-label="Controle de passagem, Consulta por ponto" className="ytb tb t07-barra">
      <Chip f={filtroUc} aoMudar={aoMudar} aberto={aberto} setAberto={setAberto} refChip={ref} curta={false} sigla={sigla} />
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="pop" ajusta rotulo={nomeDoFiltro(filtroUc)}>
        <ConteudoDoFiltro f={filtroUc} aoMudar={aoMudar} aoFechar={() => setAberto(false)} />
      </Ancorado>
      <span className="hl t07-nota">O ponto se define aqui, na consulta, e pode ser qualquer lugar do mapa</span>
      <span className="sp" />
      <div className="ytb-medidor" aria-hidden="true">
        <span ref={medidor}><Chip f={filtroUc} aoMudar={() => {}} aberto={false} setAberto={() => {}} refChip={refMedidor} curta={false} sigla={false} /></span>
      </div>
    </div>
  );
}

export default function T07() {
  const { uc: ucGlobal, setUc, faixa, toast, usuarioLogado } = useGlobal();
  const { pega, lista, muda } = useBusca();
  const vai = useVaiPara();
  const ref = pega('ref') || pega('estado');
  const daRef = useMemo(() => recorteDaRef(ref), [ref]);
  const [refInicial] = useState(daRef);
  const [semUcLocal, setSemUcLocal] = useState(!!refInicial.semUc);
  const uc = semUcLocal ? null : ucGlobal;
  const celular = faixa === 'mob';
  const tablet = faixa === 'tab';
  const comPermissao = !refInicial.semPermissao && (USUARIOS[usuarioLogado]?.permissoes || []).includes('tripulações');

  // a aba e o recorte de Tripulações moram no endereço (P-03); a referência só dá o ponto de partida
  const aba = pega('aba') === 'tripulacoes' ? 'tripulacoes' : pega('aba') === 'consulta' ? 'consulta' : (daRef.aba || 'consulta');
  const trip = daRef.trip || {};
  const periodoUrl = dePeriodo(pega('periodo'));
  const periodo = periodoUrl !== undefined ? periodoUrl : ('periodo' in trip ? trip.periodo : PERIODO_TRIP);
  const tUo = pega('uo') != null ? (pega('uo') || null) : (trip.uo ?? null);
  const tAtivos = lista('ativo');
  const tCom = lista('com');
  const pagina = Number(pega('pagina') || 1);
  const mostrar = Number(pega('mostrar') || 20);
  // qualquer mudança da pessoa tira a referência do endereço, e o recorte inteiro passa pro endereço
  const recorteAtual = () => ({ aba: aba === 'tripulacoes' ? 'tripulacoes' : null, uo: tUo, periodo: mesmoPeriodo(periodo, PERIODO_TRIP) ? null : paraPeriodo(periodo), ativo: tAtivos, com: tCom });
  const mudaRecorte = (m) => muda({ ...recorteAtual(), ...m, ref: null, estado: null });

  const [s, d] = useReducer(reduz, refInicial, inicial);
  const refMapa = useRef(null);
  const [locaisAbertos, setLocaisAbertos] = useState(refInicial.locais || null);
  const [linhaAberta, setLinhaAberta] = useState(refInicial.linha || null);
  const [exportar, setExportar] = useState(null); // 'passagem' | 'tripulacoes'
  const [sessaoExportar, setSessaoExportar] = useState(0);
  const refRolagem = useRef(null);
  const camera = useMemo(() => ({ ...(refInicial.camera === 'aberta' ? CAMERA_ABERTA : CAMERA)[faixa], chave: faixa }), [faixa]); // eslint-disable-line react-hooks/exhaustive-deps

  // o toast do favorito salvo, quando a referência abre nele (T07-05)
  const mostrouToast = useRef(false);
  useEffect(() => {
    if (!refInicial.toastFavorito || mostrouToast.current) return;
    mostrouToast.current = true;
    const fav = s.favoritos.find((x) => x.nome === FAVORITOS.salvo_no_quadro);
    if (fav) toast({ titulo: 'Favorito salvo', texto: textoDoFavoritoSalvo(fav, celular) });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Aplicar: o botão carrega por um instante, e a consulta fecha no resumo com as passagens (R3)
  const dispatch = (a) => {
    if (a.t === 'aplicar') { if (s.aplicando) return; d({ t: 'aplicando' }); esperaDeGerar().then(() => d({ t: 'aplicado' })); return; }
    if (a.t === 'salvarFav') {
      const f = s.form; if (!f.local?.ponto) return;
      const nome = s.nomeFav.trim() || f.local.texto || textoDaCoordenada(f.local.ponto);
      const fav = { nome, raio_m: f.raio, ponto: f.local.ponto };
      const listaNova = [...s.favoritos.filter((x) => x.nome !== nome), fav];
      d({ t: 'favoritos', lista: listaNova, marcado: nome, nomeFav: '' });
      toast({ titulo: 'Favorito salvo', texto: textoDoFavoritoSalvo(fav, celular) });
      return;
    }
    if (a.t === 'apagarFav') {
      const antes = s.favoritos; const marcado = s.favMarcado;
      d({ t: 'favoritos', lista: antes.filter((x) => x.nome !== a.fav.nome), marcado: marcado === a.fav.nome ? null : marcado });
      toast({ titulo: 'Favorito excluído', texto: `${a.fav.nome}, com raio de ${textoDoRaio(a.fav.raio_m)}.`, desfazer: () => d({ t: 'favoritos', lista: antes, marcado }) });
      return;
    }
    if (ref && ['marcar', 'arrastar', 'raio', 'campo', 'local', 'aplicar', 'editar', 'cancelar', 'limpar', 'abrir', 'fechar', 'rodela', 'usarFav', 'uo'].includes(a.t)) muda({ ref: null, estado: null });
    d(a);
  };

  // a UC: trocar volta a tela pro jeito que abre (C-71); o X esvazia a UC, que é global (P-21)
  const filtroUc = { id: 'uc', rotulo: 'UC', tipo: 'uc', valor: uc, opcoes: opcoesDeUc() };
  const mudaUc = (id, v) => {
    setSemUcLocal(false);
    setUc(v);
    d({ t: 'reiniciar' });
    mudaRecorte({ uo: null, periodo: null, ativo: null, com: null, pagina: null, mostrar: null });
  };
  const escolheUc = () => {
    const chip = document.querySelector('[role="toolbar"] [data-tipo="uc"] .chip-rot');
    chip?.click();
  };

  // ---------- Tripulações ----------
  const faltaTrip = !uc ? 'uc' : !periodo ? 'periodo' : null;
  const linhas = useMemo(() => (faltaTrip ? [] : linhasDoRecorte({ uo: tUo, periodo, ativos: tAtivos, com: tCom })),
    [faltaTrip, tUo, periodo?.ini, periodo?.fim, tAtivos.join(), tCom.join()]); // eslint-disable-line react-hooks/exhaustive-deps
  const inteira = !tUo && !tAtivos.length && !tCom.length;
  const numeros = numerosDas(linhas, inteira);
  const filtrosTrip = [
    filtroUc,
    { id: 'uo', rotulo: 'UO', tipo: 'uo', valor: tUo, opcoes: OPCOES_UO_TRIP },
    { id: 'periodo', rotulo: 'Período', tipo: 'periodo', valor: periodo, padrao: PERIODO_TRIP, limiteDias: LIMITE_TRIP },
    { id: 'ativo', rotulo: 'Ativo', tipo: 'limite', limite: 20, valor: tAtivos, opcoes: OPCOES_ATIVO_TRIP, buscaPlaceholder: 'Buscar código ou placa' },
    { id: 'com', rotulo: 'Com ocorrência', tipo: 'multipla', valor: tCom, opcoes: OPCOES_OCORRENCIA },
  ];
  const mudaTrip = (id, v) => {
    if (id === 'uc') { mudaUc(id, v); return; }
    if (id === 'periodo') { mudaRecorte({ periodo: paraPeriodo(v), pagina: null, mostrar: null }); return; }
    if (id === 'uo') { mudaRecorte({ uo: v || '', pagina: null, mostrar: null }); return; }
    mudaRecorte({ [id]: v?.length ? v : null, pagina: null, mostrar: null });
  };
  // Limpar filtros volta os filtros da aba pro jeito que ela abre (C-50): UO, Ativo e Com ocorrência vazios, o período do mock
  const limpaTrip = () => mudaRecorte({ uo: '', periodo: null, ativo: null, com: null, pagina: null, mostrar: null });
  const limpaTudo = (ids) => mudaRecorte(Object.fromEntries([...ids.map((i) => [i, i === 'uo' ? '' : null]), ['pagina', null], ['mostrar', null]]));
  const bloqueioTrip = faltaTrip === 'uc' ? 'Escolha a unidade de controle primeiro' : faltaTrip === 'periodo' ? 'Escolha o período primeiro' : null;
  const enviar = () => vai('/parametros', { aba: 'envio-de-relatorios', assinatura: 'nova', relatorio: 'controle-de-tripulacoes', uo: tUo, periodo: periodo ? paraPeriodo(periodo) : null });
  const abreExportar = (qual) => { setSessaoExportar((n) => n + 1); setExportar(qual); };
  const acoesTrip = [
    { id: 'enviar', rotulo: 'Enviar por e-mail', icone: Mail, bloqueado: bloqueioTrip, aoClicar: enviar },
    { id: 'exportar', rotulo: 'Exportar', icone: Download, bloqueado: bloqueioTrip, aoClicar: () => abreExportar('tripulacoes') },
  ];
  const maisAcoes = <MaisAcoes celular={celular} bloqueio={bloqueioTrip} aoEnviar={enviar} aoExportar={() => abreExportar('tripulacoes')} />;
  const escolheFalta = () => {
    if (celular) { document.querySelector('.mtb .mfl')?.click(); return; }
    document.querySelector(`[role="toolbar"] ${faltaTrip === 'uc' ? '[data-tipo="uc"]' : '[aria-label="Período"]'} .chip-rot`)?.click();
  };
  const linhaDoTempo = linhaAberta != null ? TRIP.linhas.find((l) => l.n === linhaAberta) : null;

  // ---------- os caminhos pra outras telas (01-produto/fluxos.md) ----------
  const replayDaPassagem = (p) => {
    if (!p) return;
    const mais = (iso, min) => { const [dd, hh] = iso.split('T'); const [h, m, sg] = hh.split(':').map(Number); let t = h * 60 + m + min; let dia = dd; if (t < 0) { t += 1440; dia = somaDias(dd, -1); } if (t >= 1440) { t -= 1440; dia = somaDias(dd, 1); } return `${dia}T${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}${sg != null ? `:${String(sg).padStart(2, '0')}` : ''}`; };
    const r = p.n === ABERTA.passagem ? ABERTA.abrir_no_replay : null;
    const inicio = r ? r.itens[0].periodo.inicio : mais(p.entrada, -5);
    const fim = r ? r.itens[0].periodo.fim : p.saida ? mais(p.saida, 5) : `${MOCK.base.dia_nominal}T${MOCK.base.hora_nominal}`;
    vai('/replay', { ativo: p.ativo, rota: r ? r.rotas : p.rota, inicio, fim, instante: r ? r.instante : p.entrada, origem: 'T07' });
  };
  const viagemDaPassagem = (p) => { if (p?.escala) vai('/gestao-de-viagens', { data: p.escala.slice(0, 10), viagem: p.escala }); };
  const replayDaLinha = () => {
    const r = LINHA_DO_TEMPO.abrir_no_replay;
    vai('/replay', { ativo: r.itens[0].ativo, rota: r.rotas, inicio: r.itens[0].periodo.inicio, fim: r.itens[0].periodo.fim, instante: r.instante, origem: 'T07' });
  };

  // ---------- os modais de exportar (os da T12: Passagem no local e Controle de tripulações) ----------
  const exportarInicial = useMemo(() => {
    if (exportar === 'passagem' && s.aplicada) {
      const c = s.aplicada;
      return { valores: { data_inicial: c.di, hora_inicial: c.hi || '00:00', data_final: c.df, hora_final: c.hf || '23:59', uo: c.uo, local_salvo: c.local?.origem === 'salvo' ? c.local.id : null, local_da_consulta: { texto: c.local?.texto || textoDaCoordenada(c.local.ponto), raio_m: c.raio, ponto: c.local?.ponto } } };
    }
    if (exportar === 'tripulacoes' && periodo) return { valores: { data_inicial: periodo.ini, hora_inicial: '00:00', data_final: periodo.fim, hora_final: '23:59', uo: tUo, ativo: tAtivos[0] || null } };
    return undefined;
  }, [sessaoExportar]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---------- o celular: os quadros que guardam o lugar do que fica no computador (T07-08, T07-09 e T07-13) ----------
  if (celular && ['T07-08', 'T07-09', 'T07-13'].includes(ref)) {
    const t = {
      'T07-08': ['Gerenciar locais salvos', 'A lista, o novo local e a importação ficam no computador. No celular, o local salvo se escolhe na consulta.'],
      'T07-09': ['Importar locais em lote', 'A planilha se valida no computador, linha a linha.'],
      'T07-13': ['Locais salvos sem a permissão', 'A lista de locais salvos fica no computador; lá, o endereço de residência aparece mascarado pra quem não tem a permissão de tripulações.'],
    }[ref];
    return (
      <div className="t07 t07-so-no-computador" role="status">
        <div className="t07-snc">
          <Icone de={Monitor} tamanho={24} style={{ color: 'var(--muted-foreground)' }} />
          <b className="t07-snc-t">{t[0]}</b>
          <span className="hl t07-snc-x">{t[1]}</span>
        </div>
      </div>
    );
  }

  const trocaAba = (id) => mudaRecorte({ aba: id === 'tripulacoes' ? 'tripulacoes' : null, linha: null });
  const abas = (
    <Abas abas={ABAS} valor={aba} aoMudar={trocaAba} rotulo="Controle de passagem" classe={celular ? 't07-abas t07-abas-cel' : 't07-abas'} estilo={ESTILO_ABAS}
      idPainel={aba === 'tripulacoes' ? 't07-painel-tripulacoes' : 't07-painel-consulta'} />
  );

  return (
    <div className={`t07 t07-${faixa}`}>
      <Topo titulo="Controle de passagem" />
      {aba === 'consulta' ? (
        celular
          ? <Toolbar rotulo="Filtros e ações" filtros={[filtroUc]} aoMudar={mudaUc} aoLimparTudo={() => {}} />
          : <BarraDaConsulta filtroUc={filtroUc} aoMudar={mudaUc} />
      ) : (
        <Toolbar rotulo={celular ? 'Filtros e ações' : 'Controle de passagem, Tripulações: filtros e ações'} classe={`ytb tb t07-barra-trip${tablet ? '' : ' t07-barra-trip-mais'}`}
          filtros={filtrosTrip} aoMudar={mudaTrip} aoLimparTudo={limpaTudo}
          acoes={celular || tablet ? [] : acoesTrip}
          direita={celular || tablet ? { longo: maisAcoes, curto: maisAcoes } : undefined} />
      )}
      {abas}
      {aba === 'consulta' ? (
        <ConsultaPorPonto s={s} d={dispatch} uc={uc} faixa={faixa} camera={camera} refMapa={refMapa} daRef={refInicial}
          aoGerenciar={() => setLocaisAbertos('lista')} aoExportar={() => abreExportar('passagem')} aoEscolherUc={escolheUc}
          aoReplay={replayDaPassagem} aoViagem={viagemDaPassagem} />
      ) : (
        <Tripulacoes faixa={faixa} falta={faltaTrip} comPermissao={comPermissao} linhas={linhas} numeros={numeros} uo={tUo} pagina={pagina} mostrar={mostrar}
          aoPagina={(n) => muda({ pagina: n > 1 ? n : null }, { empilha: true })} aoMais={() => muda({ mostrar: mostrar + 20 })}
          aoAbrir={(l) => setLinhaAberta(l.n)} aoLimpar={limpaTrip} aoEscolher={escolheFalta} refRolagem={refRolagem} />
      )}
      <LocaisSalvos aberto={!!locaisAbertos && !celular} etapaInicial={refInicial.locais === 'importar' ? 'importar' : 'lista'} locais={s.locais} comPermissao={comPermissao}
        aoFechar={() => { setLocaisAbertos(null); if (ref) muda({ ref: null, estado: null }); }} aoMudarLocais={(locais) => d({ t: 'locais', locais })} />
      <LinhaDoTempo linha={linhaDoTempo} aberta={!!linhaDoTempo && aba === 'tripulacoes'} aoFechar={() => { setLinhaAberta(null); if (ref) muda({ ref: null, estado: null }); }} aoReplay={replayDaLinha} />
      <ExportarRelatorio relatorioId="passagem-no-local" aberto={exportar === 'passagem'} sessao={sessaoExportar} inicial={exportar === 'passagem' ? exportarInicial : undefined} aoFechar={() => setExportar(null)} />
      <ExportarRelatorio relatorioId="controle-de-tripulacoes" aberto={exportar === 'tripulacoes'} sessao={sessaoExportar} inicial={exportar === 'tripulacoes' ? exportarInicial : undefined} aoFechar={() => setExportar(null)} />
    </div>
  );
}

// o retorno do Salvar favorito (T07-05): o nome e o raio; no computador e no tablet, onde ele fica
function textoDoFavoritoSalvo(fav, celular) {
  return `${fav.nome}, com raio de ${textoDoRaio(fav.raio_m)}.${celular ? '' : ' Fica no fim do painel.'}`;
}
