// T02 · Rotas (02-telas/T02-rotas): as rotas da UC, agrupadas pela UO de saída enquanto ela está vazia (R1), com o ⋯ de
// cada uma (R2, R3); a Nova rota e o Editar no assistente de três passos (R4 a R10); o vazio (R11); a lista paginada de
// 20 em 20 (R12) e o pedido sem UC (R13). No celular, Rotas é consulta (C-27): os cartões, sem o ⋯ e sem o Nova rota, e
// os momentos de criar, importar e editar guardam o lugar com o quadro do aviso.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Plus, Ellipsis, Info, Pencil, Copy, History, Download, Trash2, RotateCcw, Route as IconeRota, Monitor } from 'lucide-react';
import { Topo } from '../../casca/Casca.jsx';
import Toolbar, { Chip } from '../../ds/Filtros.jsx';
import Tabela, { Rodape, MostrarMais, paginar, ordenar } from '../../ds/Tabela.jsx';
import { Estado, Pedido } from '../../ds/Estados.jsx';
import Ancorado from '../../ds/Ancorado.jsx';
import Icone from '../../ds/Icone.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { useBusca, useVaiPara } from '../../estado/endereco.js';
import { MOCK, UOS } from '../../dados/mock.js';
import { numero, dinheiro, bate, dataCurta, MEIA } from '../../dados/formatos.js';
import { baixa } from '../../simulacao/baixar.js';
import { HOJE, AGORA } from '../../simulacao/relogio.js';
import {
  ROTAS_DO_MOCK, ROTULO_PROG, ROTULO_STATUS, textoDosDias, temLocais, escalaDeHoje, ARQUIVO_MODELO, MODELOS, MENU, fKmNum, UO_IDS,
} from './dados.js';
import { opcoesDeUc, opcoesDeUo } from '../../dados/opcoes.js';
import Assistente, { cameraDaRef } from './Assistente.jsx';
import './T02.css';

const DICA_KM = 'Calculado pelo motor. Digitar outro valor troca pra informado, que passa a valer.'; // D·4
const ROTULO_MENU = Object.fromEntries(MENU.map((a) => [a.acao, a.rotulo]));

// o que cada referência pede (02-telas/T02-rotas/estados.md); o estado é a mesma tela com o dado do caso
function recorteDaRef(ref, faixa) {
  const rota = cameraDaRef('rota', faixa);
  switch (ref) {
    case 'T02-01': return { assistente: { modo: 'nova', camera: cameraDaRef('uo', faixa) } };
    case 'T02-02': return { assistente: { modo: 'nova', importado: true, camera: rota } };
    case 'T02-03': return { assistente: { modo: 'nova', importado: true, avisoVisto: true, roteirizacaoAberta: true, camera: rota } };
    case 'T02-04': return { assistente: { modo: 'editar', rota: 'R-014', momento: 't0204', camera: rota } };
    case 'T02-05': return { assistente: { modo: 'editar', rota: 'R-014', momento: 't0205', camera: rota } };
    case 'T02-06': return { assistente: { modo: 'editar', rota: 'R-014', momento: 't0205', passo: 2, camera: rota } };
    case 'T02-07': return { assistente: { modo: 'editar', rota: 'R-014', momento: 't0205', passo: 3, listaMotorista: true, camera: rota } };
    case 'T02-08': return { semRota: true };
    case 'T02-09': return { assistente: { modo: 'nova', importado: true, casoNaoAchou: true, camera: rota }, casoNaoAchou: true };
    case 'T02-10': return { semUc: true };
    default: return {};
  }
}

// o quadro do aviso no celular (folha 17, seção 4): o momento de criar, importar e editar guarda o lugar na ordem
const AVISOS = {
  'T02-01': ['Nova rota', 'Criar rota fica no computador. No celular, Rotas é consulta.'],
  'T02-02': ['Planilha importada', 'Importar locais fica no computador.'],
  'T02-03': ['Roteirização', 'Roteirizar fica no computador.'],
  'T02-04': ['Arrastar e incluir local', 'Editar a sequência fica no computador.'],
  'T02-05': ['Soltar e recalcular', 'Editar a sequência fica no computador.'],
  'T02-06': ['Recorrência', 'Editar rota fica no computador.'],
  'T02-07': ['Previsão e funcionário', 'Editar rota fica no computador.'],
  'T02-09': ['Endereço não encontrado', 'Criar e editar rota ficam no computador, com o Marcar no mapa.'],
};
function avisoDoEstado(ref, est) {
  if (ref && AVISOS[ref]) return AVISOS[ref];
  if (!est) return AVISOS['T02-01'];
  if (est.passo === 3) return AVISOS['T02-07'];
  if (est.passo === 2) return AVISOS['T02-06'];
  if (est.rotAberta) return AVISOS['T02-03'];
  if (est.modo === 'nova') return est.semPonto ? AVISOS['T02-09'] : est.importado ? AVISOS['T02-02'] : AVISOS['T02-01'];
  return AVISOS['T02-04'];
}
function AvisoDoCelular({ titulo, texto }) {
  return (
    <div className="t02-aviso-celular" role="status">
      <div className="t02-aviso-caixa">
        <Icone de={Monitor} tamanho={24} style={{ color: 'var(--muted-foreground)' }} />
        <b>{titulo}</b>
        <span className="hl">{texto}</span>
      </div>
    </div>
  );
}

// o ⋯ da linha (folha 07, Menu de ações): na ordem da folha, com os rótulos de menu_da_rota; o que depende dos locais só
// nas rotas que têm locais no mock; na inativa, Ativar no lugar do Inativar (D·1). Setas andam, Enter escolhe, Esc fecha
function MenuDaRota({ r, aoAcao }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  const menu = useRef(null);
  const comLocais = temLocais(r.codigo);
  const itens = [
    comLocais ? { id: 'editar', rotulo: ROTULO_MENU.editar, icone: Pencil } : null,
    comLocais ? { id: 'duplicar', rotulo: ROTULO_MENU.duplicar, icone: Copy } : null,
    { id: 'abrir_no_replay', rotulo: ROTULO_MENU.abrir_no_replay, icone: History },
    comLocais ? { id: 'exportar_sequencia', rotulo: ROTULO_MENU.exportar_sequencia, icone: Download } : null,
    { sep: true },
    r.status === 'ativa' ? { id: 'inativar', rotulo: ROTULO_MENU.inativar, icone: Trash2, perigo: true } : { id: 'ativar', rotulo: 'Ativar', icone: RotateCcw },
  ].filter(Boolean);
  const anda = (e) => {
    const bts = [...(menu.current?.querySelectorAll('[role="menuitem"]') || [])];
    const i = bts.indexOf(document.activeElement);
    let j = null;
    if (e.key === 'ArrowDown') j = (i + 1) % bts.length;
    if (e.key === 'ArrowUp') j = (i - 1 + bts.length) % bts.length;
    if (e.key === 'Home') j = 0;
    if (e.key === 'End') j = bts.length - 1;
    if (j != null) { e.preventDefault(); bts[j]?.focus(); }
  };
  return (
    <>
      <button ref={ref} type="button" className="bt g io sm" aria-label="Mais ações" aria-haspopup="menu" aria-expanded={aberto} onClick={() => setAberto((v) => !v)}>
        <Icone de={Ellipsis} />
      </button>
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="mn" role="menu" alinha="fim" rotulo={`Ações da ${r.codigo}`}>
        <div ref={menu} onKeyDown={anda} style={{ display: 'contents' }}>
          {itens.map((it, i) => (it.sep
            ? <div key={`sep${i}`} className="msep" role="separator" />
            : (
              <button key={it.id} type="button" role="menuitem" className={`mi${it.perigo ? ' dng' : ''}`} onClick={() => { setAberto(false); ref.current?.focus(); aoAcao(it.id, r); }}>
                <Icone de={it.icone} />{it.rotulo}
              </button>
            )))}
        </div>
      </Ancorado>
    </>
  );
}

// a reserva da barra: a toolbar comum encolhe a busca pra 200 antes de mandar recorte pro Mais filtros, e os quadros da T02
// (folha 16, "Busca · de 200 a 260"; filtros.md: em 1440, Modelo do ativo e Status no Mais filtros) seguram a busca em 260
// e mandam os recortes primeiro. A reserva entra só no medidor da barra, com os 60 da busca; na barra ela não aparece
// sem UC, a divisão continua a da tela como ela abre (folha 16, "A conta é da largura, não do valor"): a reserva soma a
// diferença entre o chip da UC cheio e o vazio, medida aqui
function ReservaDaBarra({ uc = 0 }) { return <span className="t02-reserva" aria-hidden="true" style={{ '--t02-reserva-uc': `${uc}px` }} />; }

function SetaOrdem({ asc }) {
  return asc
    ? <svg className="i14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 7-7 7 7" /><path d="M12 19V5" /></svg>
    : <svg className="i14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></svg>;
}
function InfoKm() {
  return <svg className="i14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>;
}

// a uma referência nova (pelo endereço ou pelo palco), a tela remonta naquele ponto; a mudança da pessoa não remonta
export default function T02() {
  const { pega } = useBusca();
  const ref = pega('ref') || pega('estado');
  const [quem, setQuem] = useState({ n: 0, ref });
  const anterior = useRef(ref);
  useEffect(() => {
    if (ref && ref !== anterior.current) setQuem((q) => ({ n: q.n + 1, ref }));
    anterior.current = ref;
  }, [ref]);
  return <Corpo key={quem.n} refInicial={quem.ref} />;
}

function Corpo({ refInicial }) {
  const { uc: ucGlobal, setUc, faixa, toast } = useGlobal();
  const { pega, lista, muda } = useBusca();
  const vai = useVaiPara();
  const daRef = useMemo(() => recorteDaRef(refInicial, faixa), []); // eslint-disable-line react-hooks/exhaustive-deps
  const [semUcLocal, setSemUcLocal] = useState(!!daRef.semUc);
  const uc = semUcLocal ? null : ucGlobal;
  const [rotas, setRotas] = useState(() => (daRef.semRota ? [] : ROTAS_DO_MOCK()));
  const casoNaoAchou = !!daRef.casoNaoAchou;
  const [assist, setAssist] = useState(() => (daRef.assistente ? { aberto: true, config: { n: 1, ...daRef.assistente } } : { aberto: false, config: { n: 0, modo: 'nova' } }));
  const [estAssist, setEstAssist] = useState(null);
  const rolagem = useRef(null);
  const celular = faixa === 'mob';

  // o recorte vive no endereço (P-03)
  const q = pega('q') || '';
  const uo = pega('uo');
  const prog = pega('programacao');
  const modelos = lista('modelo');
  const status = lista('status');
  const desc = pega('ordem') === 'desc';
  const pagina = Number(pega('pagina') || 1);
  const mostrar = Number(pega('mostrar') || 20);
  const mudaRecorte = (m) => muda({ ...m, ref: null, estado: null });

  const linhas = useMemo(() => {
    if (!uc) return [];
    const f = rotas.filter((r) => {
      if (q && !bate(`${r.codigo} ${r.nome}`, q)) return false;
      if (uo && r.uo !== uo) return false;
      if (prog && r.programacao !== prog) return false;
      if (modelos.length && !modelos.includes(r.modelo)) return false;
      if (status.length && !status.includes(r.status)) return false;
      return true;
    });
    const porCodigo = ordenar(f, { col: 'rota', dir: desc ? 'desc' : 'asc' }, (r) => r.codigo);
    // agrupada pela UO de saída enquanto ela está vazia (R1): os grupos na ordem das UOs, cada um na ordem da coluna
    if (uo) return porCodigo;
    return [...porCodigo].sort((a, b) => UO_IDS.indexOf(a.uo) - UO_IDS.indexOf(b.uo));
  }, [uc, rotas, q, uo, prog, modelos.join(), status.join(), desc]); // eslint-disable-line react-hooks/exhaustive-deps

  const filtros = [
    { id: 'uc', rotulo: 'UC', tipo: 'uc', valor: uc, opcoes: opcoesDeUc() },
    { id: 'uo', rotulo: 'UO de saída', tipo: 'uo', valor: uc ? uo : null, opcoes: opcoesDeUo(), bloqueado: uc ? null : 'Escolha a unidade de controle primeiro' },
    { id: 'programacao', rotulo: 'Programação', tipo: 'unica', valor: prog, opcoes: [{ valor: 'fixa', rotulo: 'Fixa' }, { valor: 'dia_unico', rotulo: 'Dia único' }] },
    { id: 'modelo', rotulo: 'Modelo do ativo', tipo: 'multipla', valor: modelos, opcoes: MODELOS.map((m) => ({ valor: m, rotulo: m })) },
    { id: 'status', rotulo: 'Status', tipo: 'multipla', valor: status, opcoes: [{ valor: 'ativa', rotulo: 'Ativa' }, { valor: 'inativa', rotulo: 'Inativa' }] },
  ];
  const aoMudar = (id, v) => {
    if (id === 'uc') {
      setSemUcLocal(false);
      setUc(v);
      // trocar a UC volta os filtros pro jeito que a tela abre (C-71)
      mudaRecorte({ q: null, uo: null, programacao: null, modelo: null, status: null, pagina: null, mostrar: null, ordem: null });
      return;
    }
    mudaRecorte({ [id]: Array.isArray(v) ? (v.length ? v : null) : v, pagina: null, mostrar: null });
  };
  const limpaTudo = (ids) => mudaRecorte(Object.fromEntries([...ids.map((i) => [i, null]), ['pagina', null], ['mostrar', null]]));
  const limpaFiltros = () => mudaRecorte({ q: null, uo: null, programacao: null, modelo: null, status: null, pagina: null, mostrar: null });

  // o assistente: sempre montado; abrir é uma abertura nova (o formulário se refaz)
  const abre = (config) => { setAssist((a) => ({ aberto: true, config: { ...config, n: a.config.n + 1 } })); mudaRecorte({}); };
  const fecha = () => setAssist((a) => ({ ...a, aberto: false }));
  const abreNova = () => abre({ modo: 'nova' });

  const aoAcao = (acao, r) => {
    if (acao === 'editar') abre({ modo: 'editar', rota: r.codigo });
    if (acao === 'duplicar') abre({ modo: 'duplicar', rota: r.codigo });
    if (acao === 'exportar_sequencia') baixa(ARQUIVO_MODELO);
    if (acao === 'abrir_no_replay') {
      // a rota e o ativo da escala de hoje, de 06:00 até agora, parado no agora (T06-09); sem escala hoje, só a rota
      const esc = escalaDeHoje(r.codigo);
      vai('/replay', { rota: r.codigo, ativo: esc?.veiculo || null, inicio: `${HOJE}T06:00`, fim: `${HOJE}T${AGORA}`, instante: `${HOJE}T${AGORA}` });
    }
    if (acao === 'inativar' || acao === 'ativar') {
      const para = acao === 'inativar' ? 'inativa' : 'ativa';
      const de = r.status;
      setRotas((xs) => xs.map((x) => (x.codigo === r.codigo ? { ...x, status: para } : x)));
      toast({
        titulo: acao === 'inativar' ? 'Rota inativada' : 'Rota ativada', texto: `${r.codigo} · ${r.nome}`,
        desfazer: () => setRotas((xs) => xs.map((x) => (x.codigo === r.codigo ? { ...x, status: de } : x))),
      });
    }
  };
  const aoSalvar = (d) => {
    fecha();
    if (d.modo === 'editar') {
      setRotas((xs) => xs.map((x) => (x.codigo === d.rota ? {
        ...x, nome: d.nome, uo: d.uo, modelo: d.modelo, programacao: d.programacao, dias: d.dias, data: d.data, inicio: d.inicio, fim: d.fim,
        locais: d.locais, km: d.km, kmOrigem: d.kmOrigem, custo: d.custo,
      } : x)));
      toast({ titulo: 'Rota salva', texto: `${d.rota} · ${d.nome}` });
    } else {
      toast({ titulo: 'Rota salva', texto: d.nome });
    }
  };

  const falta = !uc ? 'uc' : null;
  const acoes = celular ? [] : [{ id: 'nova', rotulo: 'Nova rota', icone: Plus, primario: true, estreito: true, bloqueado: falta ? 'Escolha a unidade de controle primeiro' : null, aoClicar: abreNova }];
  // a diferença do chip da UC cheio pro vazio, pra reserva da barra sem UC
  const [difUc, setDifUc] = useState(0);
  const medidorUc = useRef(null);
  useLayoutEffect(() => {
    if (celular || uc || !medidorUc.current) { if (difUc) setDifUc(0); return; }
    const [a, b] = [...medidorUc.current.children].map((x) => x.getBoundingClientRect().width);
    const d = Math.round(Math.max(0, a - b) * 10) / 10;
    if (d !== difUc) setDifUc(d);
  }, [uc, celular, faixa]); // eslint-disable-line react-hooks/exhaustive-deps
  // no celular, no lugar do Nova rota, a linha do computador (C-27); no computador e no tablet, a reserva da conta da barra
  const direita = celular
    ? { longo: null, curto: <span className="dsk t02-dsk"><Icone de={Monitor} /><span>Criar, importar e editar rotas ficam no computador</span></span> }
    : { longo: <ReservaDaBarra uc={difUc} />, curto: <ReservaDaBarra uc={difUc} /> };
  const pag = paginar(linhas, uo ? null : (r) => r.uo, pagina);

  // trocar de página leva a lista pro topo, com o cabeçalho à vista
  const paginaAnterior = useRef(pagina);
  useEffect(() => {
    if (paginaAnterior.current !== pagina && rolagem.current) rolagem.current.scrollTop = 0;
    paginaAnterior.current = pagina;
  }, [pagina]);

  const colunas = [
    { id: 'rota', rotulo: 'Rota', ordena: true, tdClasse: 'two', celula: (r) => <><b>{r.codigo}</b><small>{r.nome}</small></> },
    { id: 'modelo', rotulo: 'Modelo', celula: (r) => r.modelo },
    { id: 'programacao', rotulo: 'Programação', tdClasse: 'two', celula: (r) => <>{ROTULO_PROG[r.programacao]}<small>{r.programacao === 'fixa' ? textoDosDias(r.dias) : dataCurta(r.data)}</small></> },
    { id: 'iniciofim', rotulo: 'Início–fim', tdClasse: 'tn', celula: (r) => `${r.inicio || MEIA}–${r.fim || MEIA}` },
    { id: 'locais', rotulo: 'Locais', alinha: 'r', celula: (r) => numero(r.locais) },
    {
      id: 'km', rotulo: 'Km previsto', alinha: 'r', iconeDica: Info, dica: DICA_KM,
      celula: (r) => (r.kmOrigem === 'informado'
        ? <span className="t02-km-inf"><span className="tgx inf">informado</span><span>{fKmNum(r.km)}</span></span>
        : fKmNum(r.km)),
    },
    { id: 'custo', rotulo: 'Custo previsto', alinha: 'r', celula: (r) => dinheiro(r.custo) },
    { id: 'status', rotulo: 'Status', celula: (r) => <span className="sts"><i style={{ background: r.status === 'ativa' ? 'var(--success)' : 'var(--neutral-dot)' }} />{ROTULO_STATUS[r.status]}</span> },
    { id: 'acoes', rotulo: '', thClasse: 'ca', tdClasse: 'ca', celula: (r) => <MenuDaRota r={r} aoAcao={aoAcao} /> },
  ];
  const cabecalhoSo = (
    <table className="tbl">
      <thead><tr>{colunas.map((c) => {
        const cls = [c.alinha === 'r' ? 'r' : '', c.id === 'rota' ? 'so' : '', c.thClasse || ''].filter(Boolean).join(' ');
        let inner = c.rotulo;
        if (c.id === 'rota') inner = <span className="hc">Rota<SetaOrdem asc={!desc} /></span>;
        if (c.id === 'km') inner = <span className="hc">Km previsto<InfoKm /></span>;
        return <th key={c.id} className={cls || undefined}>{inner}</th>;
      })}</tr></thead>
    </table>
  );
  const nomeTotal = (n) => (n === 1 ? 'rota' : 'rotas');

  let conteudo;
  if (falta) {
    const escolher = () => document.querySelector('[role="group"][data-tipo="uc"] .chip-rot')?.click();
    conteudo = (
      <div className="tw t02-cheio">
        <Pedido falta="uc" texto="A lista mostra as rotas da unidade de controle escolhida." aoEscolher={escolher} />
      </div>
    );
  } else if (!linhas.length && !rotas.length) {
    // a UC sem rota (T02-08): o vazio da folha 09, do tamanho do conteúdo, com o cabeçalho e o Nova rota (R11)
    conteudo = celular ? (
      <div className="tw t02-cheio">
        <Estado icone={IconeRota} titulo="Nenhuma rota cadastrada" texto="Quando tiver rota na unidade de controle, ela aparece aqui pra consulta." />
      </div>
    ) : (
      <div className="tw t02-cheio t02-vazio">
        {cabecalhoSo}
        <div className="t02-vazio-corpo">
          <div className="sx" style={{ flex: 1 }} role="status">
            <span className="si"><Icone de={IconeRota} /></span>
            <b>Nenhuma rota cadastrada</b>
            <span>Crie a primeira rota; os locais entram nela, um a um ou por planilha.</span>
            <div className="row" style={{ marginTop: 8, gap: 8, justifyContent: 'center' }}>
              <button type="button" className="bt p sm lead nar" onClick={abreNova}><Icone de={Plus} />Nova rota</button>
            </div>
          </div>
        </div>
      </div>
    );
  } else if (!linhas.length) {
    // o filtro que zera a lista (folha 09, sem resultado)
    conteudo = (
      <div className="tw t02-cheio t02-vazio">
        {celular ? null : cabecalhoSo}
        <div className="t02-vazio-corpo">
          <Estado titulo="Nenhuma rota neste filtro" texto="Mude a busca ou limpe os filtros." acoes={[{ rotulo: 'Limpar filtros', aoClicar: limpaFiltros }]} />
        </div>
      </div>
    );
  } else if (celular) {
    const vis = linhas.slice(0, mostrar);
    // os cartões por UO de saída; de 480 a 767, em duas colunas quando cabem dois de 320 (10-responsividade/regras.md)
    const grupos = [];
    vis.forEach((r) => {
      const g = uo ? '_' : r.uo;
      if (!grupos.length || grupos[grupos.length - 1].g !== g) grupos.push({ g, itens: [] });
      grupos[grupos.length - 1].itens.push(r);
    });
    const cartao = (r) => (
      <div className="mcd" key={r.codigo}>
        <div className="mch"><span className="mct"><span><b>{r.codigo}</b></span><small>{r.nome}</small></span></div>
        <div className="mst"><span className="sts"><i style={{ background: r.status === 'ativa' ? 'var(--success)' : 'var(--neutral-dot)' }} />{ROTULO_STATUS[r.status]}</span></div>
        <dl className="kvl">
          <dt>Modelo</dt><dd>{r.modelo}</dd>
          <dt>Programação</dt><dd>{ROTULO_PROG[r.programacao]}<small>{r.programacao === 'fixa' ? textoDosDias(r.dias) : dataCurta(r.data)}</small></dd>
          <dt>Início–fim</dt><dd>{`${r.inicio || MEIA}–${r.fim || MEIA}`}</dd>
          <dt>Locais</dt><dd>{numero(r.locais)}</dd>
          <dt>Km previsto</dt><dd>{r.kmOrigem === 'informado' ? <span className="t02-km-inf"><span className="tgx inf">informado</span><span>{fKmNum(r.km)}</span></span> : fKmNum(r.km)}</dd>
          <dt>Custo previsto</dt><dd>{dinheiro(r.custo)}</dd>
        </dl>
      </div>
    );
    const blocos = grupos.flatMap(({ g, itens }) => {
      const n = linhas.filter((x) => x.uo === g).length;
      return [
        g !== '_' ? <span key={`g-${g}`} className="mgh">{`${UOS[g].nome} · ${n} ${nomeTotal(n)}`}</span> : null,
        <div key={`c-${g}`} className="t02-cartoes">{itens.map(cartao)}</div>,
      ];
    });
    conteudo = (
      <>
        {blocos}
        <MostrarMais mostrando={Math.min(mostrar, linhas.length)} total={linhas.length} nome={nomeTotal(linhas.length)} aoMais={() => muda({ mostrar: mostrar + 20 })} />
      </>
    );
  } else {
    conteudo = (
      <>
        <Tabela colunas={colunas} linhas={linhas} pagina={pag.pagina} grupoDe={uo ? undefined : (r) => r.uo}
          rotuloGrupo={(gid, n) => `${UOS[gid].nome} · ${n} ${nomeTotal(n)}`} idDaLinha={(r) => r.codigo} rotulo="Rotas" fixo={false}
          ordem={{ col: 'rota', dir: desc ? 'desc' : 'asc' }} aoOrdenar={() => mudaRecorte({ ordem: desc ? null : 'desc', pagina: null })}
          cabecalhoPreso rolaDeLado={faixa === 'tab'} larguraMinima={982} classeWrap="t02-tw" />
        <Rodape total={pag.total} ini={pag.ini} fim={pag.fim} pagina={pag.pagina} paginas={pag.paginas} nome={nomeTotal(pag.total)} aoPagina={(n) => muda({ pagina: n > 1 ? n : null }, { empilha: true })} />
      </>
    );
  }

  // no celular, o momento do assistente é o quadro do aviso (folha 17, seção 4)
  const avisoCelular = celular && assist.aberto ? avisoDoEstado(refInicial && AVISOS[refInicial] ? refInicial : null, estAssist) : null;

  return (
    <div className="t02" style={{ display: 'contents' }}>
      {avisoCelular ? <AvisoDoCelular titulo={avisoCelular[0]} texto={avisoCelular[1]} /> : (
        <>
          <Topo titulo="Rotas" />
          {!celular && !uc ? (
            <div ref={medidorUc} className="ytb t02-medidor-uc" aria-hidden="true">
              <span><Chip f={{ ...filtros[0], valor: MOCK.base.ucs[0].id }} aoMudar={() => {}} aberto={false} setAberto={() => {}} /></span>
              <span><Chip f={{ ...filtros[0], valor: null }} aoMudar={() => {}} aberto={false} setAberto={() => {}} /></span>
            </div>
          ) : null}
          <Toolbar key={`barra-${difUc}`} rotulo={celular ? 'Filtros e ações' : 'Rotas: filtros e ações'} filtros={filtros} aoMudar={aoMudar} aoLimparTudo={limpaTudo} acoes={acoes} direita={direita}
            busca={{ placeholder: 'Buscar código ou nome', valor: q, aoMudar: (v) => mudaRecorte({ q: v || null, pagina: null, mostrar: null }) }} />
          <div ref={rolagem} className="tcont rola so-y com-respiro t02-pagina" tabIndex={-1}>
            {conteudo}
          </div>
        </>
      )}
      <Assistente aberto={assist.aberto && !celular} config={assist.config} casoNaoAchou={casoNaoAchou}
        aoFechar={fecha} aoSalvar={aoSalvar} aoEstado={setEstAssist} />
    </div>
  );
}
