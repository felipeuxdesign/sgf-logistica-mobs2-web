// T01 · Áreas (02-telas/T01-areas): onde o ativo precisa ficar e onde ele não pode entrar. O mapa com todas as áreas da
// UC em cima da lista; a mesma área marcada nos dois, com o painel lateral (R2); criar e editar no assistente de quatro
// passos e no próprio mapa, que vira ferramenta de desenho (R4, R7, C-221). A lista não pagina e rola dentro do cartão
// (R8, C-214). Sem área, o vazio com o Nova área (R9); sem UC, o pedido (R10).
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Plus, Monitor } from 'lucide-react';
import { Topo } from '../../casca/Casca.jsx';
import Toolbar from '../../ds/Filtros.jsx';
import Icone from '../../ds/Icone.jsx';
import { SairSemSalvar } from '../../ds/Camadas.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { useBusca, useVaiPara } from '../../estado/endereco.js';
import { MOCK } from '../../dados/mock.js';
import { bate } from '../../dados/formatos.js';
import { areasDoCaso, formaNaBase, caixaDaForma, STATUS, DADO } from './dados.js';
import MapaDasAreas from './pecas/MapaDasAreas.jsx';
import ListaDasAreas from './pecas/ListaDasAreas.jsx';
import { MenuDaArea, ConfirmaInativar } from './pecas/MenuDaArea.jsx';
import { PainelAoLado, PainelPorCima, DetalheNoCelular } from './pecas/PainelDaArea.jsx';
import { CartoesDasAreas, AvisoDoComputador } from './pecas/Celular.jsx';
import { EstadoDaLista } from './pecas/Estados.jsx';
import { BarraDeLote, AssociarEmLote } from './pecas/Lote.jsx';
import Assistente, { assistenteDaRef } from './pecas/Assistente.jsx';
import { desenhoInicial, acoes as acoesDoDesenho, mudou, fechou, formaParaSalvar } from './pecas/Desenho.jsx';
import { opcoesDeUc, opcoesDeUo } from '../../dados/opcoes.js';
import './T01.css';

const UCS = MOCK.base.ucs;
// a câmera de cada aparelho, a do quadro (P-23): o enquadre da UC no zoom 1
const CAMERA = { desk: { cx: 700, cy: 713, z: 1 }, tab: { cx: 700, cy: 712, z: 1 }, mob: { cx: 700, cy: 712, z: 1 } };

// o que cada referência pede (02-telas/T01-areas/estados.md)
function recorteDaRef(ref) {
  switch (ref) {
    case 'T01-01': return { area: DADO.momentos['T01-01'].area, camera: { desk: { cx: 962, cy: 713, z: 1 } } };
    case 'T01-02': case 'T01-03': case 'T01-04': case 'T01-05': return { assistente: ref };
    // a conta sem o WhatsApp ativado (o caso T04-18): na Nova área, o canal apagado com o porquê (casos.json)
    case 'T04-18': return { assistente: 'T01-04', caso: 'sem-whatsapp' };
    case 'T01-06': return { edicao: DADO.momentos['T01-06'].area };
    case 'T01-07': return { caso: 'vazio', rolar: 'fim' };
    case 'T01-08': return { semUc: true };
    case 'T01-09': return { caso: 'volume' };
    case 'T01-10': return { caso: 'volume', rolarLista: 'fim' };
    default: return {};
  }
}

// a área com a forma já na base do mapa (as contas não se repetem a cada pintura)
const comForma = (a) => ({ ...a, _fb: formaNaBase(a.forma) });
const ordemDaUo = Object.fromEntries(MOCK.base.uos.map((u, i) => [u.id, i]));

export default function T01() {
  const { uc: ucGlobal, setUc, faixa, toast } = useGlobal();
  const { pega, muda } = useBusca();
  const vai = useVaiPara();
  const ref = pega('ref') || pega('estado');
  const daRef = useMemo(() => recorteDaRef(ref), [ref]);
  const inicial = useRef(daRef).current; // o ponto de partida da referência: o resto vem do uso
  const [semUcLocal, setSemUcLocal] = useState(!!inicial.semUc);
  const uc = semUcLocal ? null : ucGlobal;
  const desk = faixa === 'desk'; const tab = faixa === 'tab'; const mob = faixa === 'mob';

  // o dado: as áreas da UC, que nascem do mock (ou do caso) e morrem ao sair da tela (P-05)
  const [areas, setAreas] = useState(() => areasDoCaso(inicial.caso).map(comForma));
  const areaPorCodigo = useMemo(() => Object.fromEntries(areas.map((a) => [a.codigo, a])), [areas]);

  // o recorte, no endereço (P-03)
  const busca = pega('busca') || '';
  const uo = pega('uo'); const uso = pega('uso'); const status = pega('status');
  const ordem = pega('ordem') === 'desc' ? 'desc' : 'asc';
  const selecionada = pega('area') ?? (ref ? daRef.area : null) ?? null;
  const mudaRecorte = useCallback((m, op) => muda({ ...m, ref: null, estado: null }, op), [muda]);

  // as linhas: só as que batem com a busca e os chips; agrupadas por UO enquanto a UO está vazia (R2)
  const agrupar = !uo;
  const linhas = useMemo(() => {
    if (!uc) return [];
    const f = areas.filter((a) => (!uo || a.uo === uo) && (!uso || a.uso === uso) && (!status || a.status === status)
      && (!busca || bate(`${a.codigo} ${a.nome} ${a.complemento || ''}`, busca)));
    const porCodigo = (x, y) => x.codigo.localeCompare(y.codigo, 'pt-BR', { numeric: true }) * (ordem === 'desc' ? -1 : 1);
    return [...f].sort((x, y) => (agrupar ? (ordemDaUo[x.uo] ?? 9) - (ordemDaUo[y.uo] ?? 9) : 0) || porCodigo(x, y));
  }, [areas, uc, uo, uso, status, busca, ordem, agrupar]);
  const temFiltro = !!(busca || uo || uso || status);
  const area = selecionada ? areaPorCodigo[selecionada] : null;

  // a seleção em lote (a caixa da linha, D · 6)
  const [marcadas, setMarcadas] = useState(() => new Set());
  const aoMarcar = (cod) => setMarcadas((s) => { const n = new Set(s); if (n.has(cod)) n.delete(cod); else n.add(cod); return n; });
  const aoMarcarTodas = () => setMarcadas((s) => (linhas.every((a) => s.has(a.codigo)) ? new Set() : new Set(linhas.map((a) => a.codigo))));
  const [lote, setLote] = useState(false);

  // a câmera do mapa: a da referência no aparelho, ou o enquadre da UC
  const camInicial = (inicial.camera && inicial.camera[faixa]) || CAMERA[faixa];
  const [camera, setCamera] = useState(() => ({ ...camInicial, chave: 0 }));
  const refMapa = useRef(null);
  const refRolagem = useRef(null);
  const refPagina = useRef(null);
  const refsLinha = useRef({});

  // marcar uma área, na lista ou no mapa (R2): marca nos dois e abre o painel; no computador, o mapa enquadra a área
  // ao lado do painel, e a lista rola até a linha dela (R8)
  const enquadrarArea = useCallback((a) => {
    const fb = a?._fb; const mapa = refMapa.current;
    if (!fb || !mapa) return;
    const t = mapa.tam(); const cam = mapa.camera();
    const [x0, y0, x1, y1] = caixaDaForma(fb);
    const larg = desk ? t.w - 400 : t.w; // o painel toma 400 da largura do mapa
    const w = larg / cam.z; const h = t.h / cam.z;
    const cabe = (x1 - x0) + 96 / cam.z <= w && (y1 - y0) + 96 / cam.z <= h;
    if (!cabe) {
      const zx = (larg - 96) / Math.max(1, x1 - x0); const zy = (t.h - 96) / Math.max(1, y1 - y0);
      setCamera((c) => ({ cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, z: Math.max(0.5, Math.min(cam.z, zx, zy)), chave: c.chave + 1 }));
      return;
    }
    const vy0 = cam.cy - h / 2; const vy1 = cam.cy + h / 2;
    const cy = y0 - 40 / cam.z < vy0 || y1 + 40 / cam.z > vy1 ? (y0 + y1) / 2 : cam.cy;
    setCamera((c) => ({ cx: (x0 + x1) / 2, cy, z: cam.z, chave: c.chave + 1 }));
  }, [desk]);
  const rolarAteALinha = useCallback((cod) => {
    const el = refsLinha.current[cod]; const box = refRolagem.current;
    if (!el || !box) return;
    const cab = 36; // a linha do grupo presa em cima
    // a posição da linha no que rola: cada grupo é uma tabela, e o offsetTop da linha conta só da tabela dela
    const top = el.getBoundingClientRect().top - box.getBoundingClientRect().top - box.clientTop + box.scrollTop;
    const bottom = top + el.offsetHeight;
    if (top - cab < box.scrollTop) box.scrollTop = top - cab;
    else if (bottom > box.scrollTop + box.clientHeight) box.scrollTop = bottom - box.clientHeight;
  }, []);
  const abrir = useCallback((a, { doMapa = false } = {}) => {
    if (!a) return;
    mudaRecorte({ area: a.codigo });
    if (desk && selecionada !== a.codigo) requestAnimationFrame(() => enquadrarArea(a));
    if (doMapa) requestAnimationFrame(() => rolarAteALinha(a.codigo));
  }, [mudaRecorte, desk, selecionada, enquadrarArea, rolarAteALinha]);
  const fechar = useCallback(() => {
    const cod = selecionada;
    mudaRecorte({ area: null });
    // o foco volta pra linha (folha 09)
    requestAnimationFrame(() => refsLinha.current[cod]?.focus({ preventScroll: true }));
  }, [mudaRecorte, selecionada]);
  const centralizar = useCallback(() => {
    if (area?._fb) { enquadrarArea(area); return; }
    setCamera((c) => ({ ...CAMERA[faixa], chave: c.chave + 1 }));
  }, [area, enquadrarArea, faixa]);

  // ---------- os caminhos: Ver registros (R3), Editar área (R7), Inativar e Ativar (D · 3 a D · 5) ----------
  const verRegistros = useCallback((a) => vai('/registros-de-areas', { area: a.codigo }), [vai]);
  const [assistente, setAssistente] = useState(() => (inicial.assistente ? assistenteDaRef(inicial.assistente, inicial.caso) : null));
  const [assistAberto, setAssistAberto] = useState(!!inicial.assistente);
  const abrirNova = () => { setAssistente({ modo: 'nova', chave: Date.now() % 100000, camera: refMapa.current?.camera() }); setAssistAberto(true); };
  const editar = (a) => { setAssistente({ modo: 'editar', codigo: a.codigo, chave: Date.now() % 100000 }); setAssistAberto(true); };
  const [inativando, setInativando] = useState(null);
  const trocaStatus = (cod, st) => setAreas((xs) => xs.map((x) => (x.codigo === cod ? { ...x, status: st, _statusAntes: x.status } : x)));
  const inativar = (a) => setInativando(a);
  const confirmaInativar = () => {
    const a = inativando; setInativando(null);
    if (!a) return;
    const antes = a.status;
    trocaStatus(a.codigo, 'inativa');
    toast({ titulo: 'Área inativada', texto: `${a.codigo} · ${a.nome}`, info: true, desfazer: () => trocaStatus(a.codigo, antes) });
  };
  const ativar = (a) => {
    const antes = a.status;
    trocaStatus(a.codigo, a._statusAntes && a._statusAntes !== 'inativa' ? a._statusAntes : 'ativa');
    toast({ titulo: 'Área ativada', texto: `${a.codigo} · ${a.nome}`, desfazer: () => trocaStatus(a.codigo, antes) });
  };
  const acoesDaArea = { editar, verRegistros, inativar, ativar };
  const menu = (a) => <MenuDaArea a={a} aoEditar={editar} aoVerRegistros={verRegistros} aoInativar={inativar} aoAtivar={ativar} />;

  // ---------- o Editar forma no mapa (T01-06, R7) ----------
  const [edicao, setEdicao] = useState(() => {
    if (!inicial.edicao) return null;
    const a = areas.find((x) => x.codigo === inicial.edicao);
    return a ? edicaoDe(a) : null;
  });
  function edicaoDe(a) {
    const fb = a._fb;
    if (!fb) return null;
    return {
      codigo: a.codigo,
      d: fb.tipo === 'raio'
        ? desenhoInicial({ tipo: 'raio', centro: fb.c, raioM: a.forma.raio_m })
        : desenhoInicial({ tipo: 'poligono', pts: fb.pts, fechada: true, medidaDoMock: a.forma.area_km2 }),
    };
  }
  const [sairDaEdicao, setSairDaEdicao] = useState(null); // o que fazer depois do Sair sem salvar
  const mudaDesenho = useCallback((d) => setEdicao((e) => (e ? { ...e, d } : e)), []);
  const terminarEdicao = useCallback((depois) => {
    if (edicao && mudou(edicao.d)) { setSairDaEdicao(() => depois || (() => {})); return; }
    setEdicao(null); depois?.();
  }, [edicao]);
  const salvarForma = () => {
    const e = edicao; if (!e) return;
    if (!mudou(e.d) || !fechou(e.d)) { setEdicao(null); return; }
    const a = areaPorCodigo[e.codigo];
    const f = formaParaSalvar(e.d);
    const versao = DADO.momentos['T01-06']?.area === a.codigo ? DADO.momentos['T01-06'].versao_ao_salvar : a.versao + 1;
    const nova = f.tipo === 'raio' ? { tipo: 'raio', centro: f.centro, raio_m: f.raio_m } : { tipo: 'poligono', pontos: f.pontos, area_km2: f.area_km2 };
    setAreas((xs) => xs.map((x) => (x.codigo === a.codigo ? comForma({ ...x, forma: nova, versao }) : x)));
    setEdicao(null);
    toast({ titulo: 'Forma salva', texto: `${a.codigo} · ${a.nome} · versão ${versao}` });
  };
  // o Desfazer volta um passo; sem passo pra voltar, sai da edição (nada mudou)
  const desfazerEdicao = () => { if (!edicao) return; if (!mudou(edicao.d)) { setEdicao(null); return; } mudaDesenho(acoesDoDesenho.desfazer(edicao.d)); };
  useEffect(() => {
    if (!edicao) return undefined;
    const tecla = (e) => {
      if (document.getElementById('tela')?.hasAttribute('data-com-modal')) return;
      const alvo = e.target;
      if (alvo && (alvo.tagName === 'INPUT' || alvo.tagName === 'TEXTAREA')) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); desfazerEdicao(); return; }
      if (e.key === 'Escape') { e.preventDefault(); terminarEdicao(); return; }
      if ((e.key === 'Delete' || e.key === 'Backspace') && !alvo.closest?.('.t01-alca')) {
        e.preventDefault();
        if (edicao.d.marcado != null) mudaDesenho(acoesDoDesenho.tirar(edicao.d, edicao.d.marcado));
        else desfazerEdicao();
      }
    };
    document.addEventListener('keydown', tecla);
    return () => document.removeEventListener('keydown', tecla);
  });

  // ---------- o painel e a lista ----------
  const painelAberto = !!area && !edicao && uc && !mob;
  const empurra = desk && painelAberto;
  const marcadaNoMapa = edicao ? edicao.codigo : area?.codigo;

  // a referência rolada abre rolada (T01-10: a lista até o fim; T01-07 no tablet: a página até a lista)
  useLayoutEffect(() => {
    if (inicial.rolarLista === 'fim' && refRolagem.current) refRolagem.current.scrollTop = refRolagem.current.scrollHeight;
    if (inicial.rolar === 'fim' && refPagina.current && !desk) refPagina.current.scrollTop = refPagina.current.scrollHeight;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // trocar a UC volta a tela como ela abre (C-71); o X esvazia a UC do protótipo inteiro (P-21)
  const aoMudarFiltro = (id, v) => {
    if (id === 'uc') {
      setSemUcLocal(false);
      setUc(v);
      setMarcadas(new Set());
      mudaRecorte({ busca: null, uo: null, uso: null, status: null, ordem: null, area: null });
      setCamera((c) => ({ ...CAMERA[faixa], chave: c.chave + 1 }));
      return;
    }
    mudaRecorte({ [id]: v || null });
  };
  const limpaTudo = (ids) => mudaRecorte(Object.fromEntries(ids.map((i) => [i, null])));
  const limparFiltros = () => mudaRecorte({ busca: null, uo: null, uso: null, status: null });
  const statusNoDado = ['ativa', 'rascunho', 'vigencia_vencida', ...(areas.some((a) => a.status === 'inativa') ? ['inativa'] : [])];
  const filtros = [
    { id: 'uc', rotulo: 'UC', tipo: 'uc', valor: uc, opcoes: opcoesDeUc() },
    { id: 'uo', rotulo: 'UO', tipo: 'uo', valor: uo, opcoes: opcoesDeUo(uc || UCS[0].id), bloqueado: uc ? null : 'Escolha a unidade de controle primeiro' },
    { id: 'uso', rotulo: 'Uso', tipo: 'unica', valor: uso, opcoes: [{ valor: 'operacao', rotulo: 'Área de operação' }, { valor: 'proibida', rotulo: 'Área proibida' }] },
    { id: 'status', rotulo: 'Status', tipo: 'unica', valor: status, opcoes: statusNoDado.map((s) => ({ valor: s, rotulo: STATUS[s] })) },
  ];
  const buscaDaBarra = { placeholder: mob ? 'Buscar código ou nome' : 'Buscar área', valor: busca, aoMudar: (v) => mudaRecorte({ busca: v || null }) };
  const acoesDaBarra = mob ? [] : [{ id: 'nova', rotulo: 'Nova área', icone: Plus, primario: true, estreito: true, bloqueado: uc ? null : 'Escolha a unidade de controle primeiro', aoClicar: abrirNova }];
  const escolherUc = () => document.querySelector('[data-tipo="uc"] .chip-rot')?.click();

  // o que a lista mostra no lugar das linhas: o pedido (sem UC), o vazio (UC sem área) e o sem resultado (D · 2)
  let estado = null;
  if (!uc) estado = <EstadoDaLista tipo="pedido" aoEscolher={escolherUc} celular={mob} />;
  else if (!areas.length) estado = <EstadoDaLista tipo="vazio" aoNova={abrirNova} celular={mob} />;
  else if (!linhas.length) estado = <EstadoDaLista tipo="filtro" aoLimpar={limparFiltros} celular={mob} />;

  const barraDeLote = marcadas.size && !estado && !mob ? (
    <BarraDeLote n={[...marcadas].filter((c) => areaPorCodigo[c]).length} aoDesmarcar={() => setMarcadas(new Set())} aoAssociar={() => setLote(true)} />
  ) : null;

  // ---------- a faixa do Editar forma ----------
  const faixaDaEdicao = edicao ? (
    <div className="gl t01-faixa" data-controle-do-mapa>
      <span data-obstaculo className="t01-faixa-folga" aria-hidden="true" />
      <span aria-live="polite">{edicao.d.aviso === 'cruza' ? 'A forma não pode se cruzar' : edicao.d.aviso === 'minimo' ? 'A forma precisa de 3 pontos' : <>Editando <b style={{ fontWeight: 600 }}>{edicao.codigo}</b> · arraste os cantos</>}</span>
      <button type="button" className="bt g sm" onClick={desfazerEdicao}>Desfazer</button>
      <button type="button" className="bt p sm" onClick={salvarForma}>Salvar forma</button>
    </div>
  ) : null;

  const mapa = (
    <MapaDasAreas areas={linhas} marcada={marcadaNoMapa} semDesenho={!uc}
      aoClicarArea={(a) => { if (edicao) return; if (mob) { mudaRecorte({ area: a.codigo }); return; } abrir(a, { doMapa: true }); }}
      aoClicarVazio={() => { if (area && !mob) fechar(); }}
      camera={camera} aoCentralizar={centralizar} refMapa={refMapa}
      edicao={edicao ? { ...edicao, aoMudar: mudaDesenho } : null} faixaDaEdicao={faixaDaEdicao}
      estilo={mob ? { width: '100%', height: 280, flex: '0 0 280px' } : tab ? { width: '100%', height: 436, flex: '0 0 436px' } : { width: '100%' }} />
  );

  // ---------- o celular: consulta (C-27) ----------
  if (mob) {
    const doRef = ref && ['T01-02', 'T01-03', 'T01-04', 'T01-05', 'T01-06'].includes(ref);
    if (doRef || assistAberto || edicao) return <AvisoDoComputador qual={doRef ? ref : edicao ? 'T01-06' : 'T01-02'} />;
    if (area && uc) return <DetalheNoCelular a={area} aoVoltar={() => mudaRecorte({ area: null })} acoes={acoesDaArea} />;
    return (
      <>
        <Topo titulo="Áreas" />
        <div className="t01-barra-cel">
          <Toolbar rotulo="Filtros e ações" busca={buscaDaBarra} filtros={filtros} aoMudar={aoMudarFiltro} aoLimparTudo={limpaTudo} acoes={[]} />
          <div className="t01-dsk-linha"><span className="dsk"><Icone de={Monitor} /><span>Criar e editar áreas ficam no computador</span></span></div>
        </div>
        <div ref={refPagina} className="tcont rola so-y t01 t01-cel">
          {mapa}
          {estado ? <div className="tw t01-estado-cel">{estado}</div> : (
            <CartoesDasAreas linhas={linhas} agrupar={agrupar} aoAbrir={(a) => mudaRecorte({ area: a.codigo })} />
          )}
        </div>
      </>
    );
  }

  const lista = (
    <ListaDasAreas linhas={linhas} agrupar={agrupar} comAtivos={!empurra} selecionada={edicao ? edicao.codigo : area?.codigo} marcadas={marcadas}
      aoAbrir={(a) => { if (edicao) { terminarEdicao(() => abrir(a)); return; } abrir(a); }}
      aoMarcar={aoMarcar} aoMarcarTodas={aoMarcarTodas} ordem={ordem}
      aoOrdenar={() => mudaRecorte({ ordem: ordem === 'asc' ? 'desc' : null })} menu={menu}
      modo={tab ? 'pagina' : 'rola'} estado={estado} barraDeLote={barraDeLote} refRolagem={refRolagem} refsLinha={refsLinha} />
  );

  return (
    <>
      <Topo titulo="Áreas" />
      <Toolbar rotulo="Áreas: filtros e ações" busca={buscaDaBarra} filtros={filtros} aoMudar={aoMudarFiltro} aoLimparTudo={limpaTudo} acoes={acoesDaBarra} />
      <div className={`t01 t01-corpo${tab ? ' t01-tab' : ''}`}>
        <div ref={refPagina} className={`tcont rola so-y${tab ? ' t01-pagina' : ''}`}>
          {mapa}
          {lista}
        </div>
        {desk ? <PainelAoLado a={area} aberto={painelAberto} aoFechar={fechar} acoes={acoesDaArea} /> : null}
      </div>
      {tab ? <PainelPorCima a={area} aberto={painelAberto} aoFechar={fechar} acoes={acoesDaArea} /> : null}
      <ConfirmaInativar a={inativando} aberto={!!inativando} aoCancelar={() => setInativando(null)} aoConfirmar={confirmaInativar} />
      <SairSemSalvar aberto={!!sairDaEdicao} aoContinuar={() => setSairDaEdicao(null)}
        aoSair={() => { const f = sairDaEdicao; setSairDaEdicao(null); setEdicao(null); f?.(); }} />
      <Assistente estado={assistente} aberto={assistAberto && !!assistente} aoFechar={() => setAssistAberto(false)}
        areaPorCodigo={areaPorCodigo} faixa={faixa} cameraDaTela={assistente?.camera}
        aoSalvar={(r) => {
          setAssistAberto(false);
          if (r.modo === 'editar') {
            setAreas((xs) => xs.map((x) => (x.codigo === r.codigo ? comForma({ ...x, ...r.mudancas }) : x)));
            toast({ titulo: 'Área salva', texto: `${r.codigo} · ${r.nome}` });
          } else toast({ titulo: 'Área salva', texto: r.nome });
        }}
        aoEditarForma={(cod) => { setAssistAberto(false); const a = areaPorCodigo[cod]; if (a) { setEdicao(edicaoDe(a)); mudaRecorte({ area: null }); } }} />
      <AssociarEmLote aberto={lote} aoFechar={() => setLote(false)} areas={[...marcadas].map((c) => areaPorCodigo[c]).filter(Boolean)}
        aoSalvar={(novo, cods) => {
          setLote(false);
          setAreas((xs) => xs.map((x) => (cods.includes(x.codigo) ? { ...x, lotes: [...(x.lotes || []), { ...novo, numero: (x.lotes || []).length + 1 }] } : x)));
          setMarcadas(new Set());
          toast({ titulo: 'Lote adicionado', texto: cods.join(', ') });
        }} />
    </>
  );
}

