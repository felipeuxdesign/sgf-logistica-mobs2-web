// T09 · Violações e ocorrências (02-telas/T09-violacoes-e-ocorrencias): os alertas do dia e a tratativa de cada um.
// A fila abre no que ainda precisa de alguém (R1); os quatro números, o Por alerta e o Alertas por hora contam o dia
// inteiro da UC (R2); o detalhe mostra o trecho no mapa e a tratativa (R3); marcar abre a barra de lote (R4).
// Os estados (T09-06 a T09-11) são a mesma tela com o dado do caso (casos.json). O recorte mora no endereço (P-03);
// o alerta aberto também (`?alerta=`), e é por ele que o Ver alerta da T10 chega aqui. Tratar vale até sair (P-05).
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { CircleCheck, SearchX, CircleX, RefreshCw } from 'lucide-react';
import { Topo } from '../../casca/Casca.jsx';
import Toolbar, { Atualiza } from '../../ds/Filtros.jsx';
import { Rodape, MostrarMais, paginar } from '../../ds/Tabela.jsx';
import { Estado, Pedido } from '../../ds/Estados.jsx';
import Icone from '../../ds/Icone.jsx';
import { usePresenca } from '../../ds/presenca.js';
import { useGlobal } from '../../estado/global.jsx';
import { useBusca, useVaiPara, PARAMS_GLOBAIS } from '../../estado/endereco.js';
import { MOCK, copia } from '../../dados/mock.js';
import { data as fData, semViuva } from '../../dados/formatos.js';
import { HOJE, AGORA } from '../../simulacao/relogio.js';
import { esperaDeGerar } from '../../simulacao/baixar.js';
import PorHora from './pecas/PorHora.jsx';
import Detalhe from './Detalhe.jsx';
import Lote from './Lote.jsx';
import { TabelaDaFila, CartaoDoAlerta, BarraDeLote, TabelaCarregando, CartoesCarregando } from './Fila.jsx';
import {
  A, TIPOS, ICONE_DO_TIPO, TRATATIVA_PADRAO, POR_PAGINA, DIA_SEM_ALERTA, diaDoAlerta, contagensDoDia, textoDoRecorte,
  filtraFila, ordenaFila, recorteDoReplay, textoDoDia, alertasNaFila, opcoesDeAtivo, opcoesDeRota,
} from './dados.js';
import { opcoesDeUc, opcoesDeUo } from '../../dados/opcoes.js';
import './T09.css';

const MOM = A.momentos;
const UC_SIGLA = Object.fromEntries(MOCK.base.ucs.map((u) => [u.id, u.sigla]));

// o que cada referência pede (estados.md); o estado é a tela com o dado do caso
function recorteDaRef(ref) {
  switch (ref) {
    case 'T09-01': return { aberto: MOM['T09-01'].alerta, hover: MOM['T09-01'].linha_em_hover };
    case 'T09-02': return { marcados: MOM['T09-02'].marcados };
    case 'T09-03': return { marcados: MOM['T09-03'].alertas, lote: { motivo: MOM['T09-03'].motivo, descricao: MOM['T09-03'].descricao } };
    case 'T09-04': return { aberto: MOM['T09-04'].alerta };
    case 'T09-05': return { aberto: MOM['T09-05'].alerta, hover: MOM['T09-05'].linha_em_hover };
    case 'T09-06': return { data: DIA_SEM_ALERTA, rolar: 'fim' };
    case 'T09-07': return { severidade: ['baixa'], rolar: 'fim' };
    case 'T09-08': return { carregando: true };
    case 'T09-09': return { erro: true };
    case 'T09-10': return { semUc: true };
    case 'T09-11': return { data: null };
    default: return {};
  }
}

// o endereço de outra tela, com os parâmetros do protótipo (o href de verdade do link; o clique vai pelo roteador)
function hrefDe(caminho, recorte = {}) {
  const atual = new URLSearchParams(window.location.search);
  const p = new URLSearchParams();
  for (const k of PARAMS_GLOBAIS) if (atual.has(k)) p.set(k, atual.get(k));
  for (const [k, v] of Object.entries(recorte)) if (v != null && v !== '') p.set(k, String(v));
  const s = p.toString();
  return `${caminho}${s ? `?${s}` : ''}`;
}

const FILTROS_DA_FILA = ['uo', 'rota', 'tipo', 'tratativa', 'severidade', 'ativo', 'q'];

export default function T09() {
  const { uc: ucGlobal, setUc, faixa, largura, usuarioLogado } = useGlobal();
  const { pega, lista, muda } = useBusca();
  const vai = useVaiPara();
  const ref = pega('ref') || pega('estado');
  const daRef = useMemo(() => recorteDaRef(ref), [ref]);
  const rolagem = useRef(null);
  const celular = faixa === 'mob';
  const tablet = faixa === 'tab';

  // o dia de trabalho da tela: a cópia do mock, onde a tratativa grava até sair (P-05)
  const [alertas, setAlertas] = useState(() => copia(A.alertas));
  const [semUcLocal, setSemUcLocal] = useState(!!daRef.semUc);
  const [carregando, setCarregando] = useState(!!daRef.carregando);
  const [erro, setErro] = useState(!!daRef.erro);
  const [marcados, setMarcados] = useState(() => new Set(daRef.marcados || []));
  const [todosDoFiltro, setTodosDoFiltro] = useState(false);
  const [loteAberto, setLoteAberto] = useState(!!daRef.lote);
  const uc = semUcLocal ? null : ucGlobal;

  // o recorte, do endereço; a referência só dá o ponto de partida
  const dataUrl = pega('data');
  const dia = dataUrl === 'nenhum' ? null : dataUrl || ('data' in daRef ? daRef.data : HOJE);
  const uo = pega('uo');
  const rota = lista('rota');
  const tipo = lista('tipo');
  const tratativaUrl = pega('tratativa');
  const tratativa = tratativaUrl === 'nenhuma' ? [] : tratativaUrl ? lista('tratativa') : TRATATIVA_PADRAO;
  const severidade = pega('severidade') != null ? lista('severidade') : (daRef.severidade || []);
  const ativo = lista('ativo');
  const q = pega('q') || '';
  const asc = pega('ordem') === 'asc';
  const pagina = Number(pega('pagina') || 1);
  const mostrar = Number(pega('mostrar') || 20);
  const idAberto = pega('alerta') ?? daRef.aberto ?? null;

  // qualquer mudança da pessoa tira a referência do endereço; o que a referência dava fica escrito no endereço
  const mudaRecorte = (m) => {
    const fixa = ref ? {
      data: dia ?? 'nenhum',
      severidade: severidade.length ? severidade : null,
    } : {};
    muda({ ...fixa, ...m, ref: null, estado: null });
  };
  const limpaSelecao = () => { setMarcados(new Set()); setTodosDoFiltro(false); };

  // o dia da UC
  const alertasDoDia = useMemo(() => (uc && dia ? alertas.filter((a) => diaDoAlerta(a) === dia) : []), [alertas, uc, dia]);
  const cont = useMemo(() => contagensDoDia(alertasDoDia), [alertasDoDia]);
  const recorte = { uo, rota, tipo, tratativa, severidade, ativo, q };
  const fila = useMemo(() => ordenaFila(filtraFila(alertasDoDia, recorte), asc),
    [alertasDoDia, uo, rota.join(), tipo.join(), tratativa.join(), severidade.join(), ativo.join(), q, asc]); // eslint-disable-line react-hooks/exhaustive-deps
  const pag = paginar(fila, null, pagina, POR_PAGINA);
  const visiveis = celular ? fila.slice(0, mostrar) : pag.fatia;
  const diaDoMock = A.dias.find((d) => d.data === dia);
  const ate = dia === HOJE ? (diaDoMock?.ate || AGORA) : null;

  // a barra
  const filtros = [
    { id: 'uc', rotulo: 'UC', tipo: 'uc', valor: uc, opcoes: opcoesDeUc() },
    { id: 'uo', rotulo: 'UO', tipo: 'uo', valor: uo, opcoes: opcoesDeUo(), bloqueado: uc ? null : 'Escolha a unidade de controle primeiro' },
    { id: 'data', rotulo: 'Data', tipo: 'data', valor: dia, padrao: HOJE, aceitaFuturo: false },
    { id: 'rota', rotulo: 'Rota', tipo: 'multipla', valor: rota, opcoes: opcoesDeRota(dia || HOJE), todos: 'Todas', buscaPlaceholder: 'Buscar código ou nome' },
    { id: 'tipo', rotulo: 'Alerta', tipo: 'multipla', valor: tipo, opcoes: A.tipos.map((t) => ({ valor: t.id, rotulo: t.nome })) },
    { id: 'tratativa', rotulo: 'Tratativa', tipo: 'multipla', valor: tratativa, padrao: TRATATIVA_PADRAO, abreComValor: true, todas: 'Todas', opcoes: A.tratativas.map((t) => ({ valor: t.id, rotulo: t.nome })) },
    { id: 'severidade', rotulo: 'Severidade', tipo: 'multipla', valor: severidade, todos: 'Todas', opcoes: A.severidades.map((s) => ({ valor: s.id, rotulo: s.nome })) },
    { id: 'ativo', rotulo: 'Ativo', tipo: 'limite', limite: 20, valor: ativo, opcoes: opcoesDeAtivo(dia || HOJE), buscaPlaceholder: 'Buscar código, placa ou funcionário' },
  ];
  const paraUrl = (id, v) => {
    if (id === 'tratativa') return v.length ? v : 'nenhuma';
    if (Array.isArray(v)) return v.length ? v : null;
    return v ?? null;
  };
  const aoMudar = (id, v) => {
    limpaSelecao();
    if (id === 'uc') {
      const vinhaVazia = !uc;
      setSemUcLocal(false);
      setUc(v);
      if (!v) { mudaRecorte({ pagina: null, mostrar: null }); return; }
      // trocar de UC volta os filtros pro jeito que a tela abre (C-71); escolher a UC que faltava guarda o que se escolheu (D 28/11)
      if (vinhaVazia) mudaRecorte({ pagina: null, mostrar: null });
      else mudaRecorte({ data: null, uo: null, rota: null, tipo: null, tratativa: null, severidade: null, ativo: null, q: null, pagina: null, mostrar: null, ordem: null });
      return;
    }
    if (id === 'data') { mudaRecorte({ data: v || 'nenhum', pagina: null, mostrar: null, alerta: null }); return; }
    mudaRecorte({ [id]: paraUrl(id, v), pagina: null, mostrar: null });
  };
  // o Limpar tudo do Mais filtros volta os de dentro pro jeito que a tela abre
  const limpaTudo = (ids) => { limpaSelecao(); mudaRecorte({ ...Object.fromEntries(ids.map((i) => [i, null])), pagina: null, mostrar: null }); };
  // o Limpar filtros do estado (T09-07): os filtros e a busca voltam pro jeito que a tela abre, e os 8 voltam
  const limpaFiltros = () => { limpaSelecao(); muda({ ...Object.fromEntries(FILTROS_DA_FILA.map((k) => [k, null])), data: dia && dia !== HOJE ? dia : null, severidade: null, pagina: null, mostrar: null, ref: null, estado: null }); };

  const falta = !uc ? 'uc' : !dia ? 'data' : null;
  const busca = { placeholder: 'Buscar rota ou funcionário', valor: q, aoMudar: (t) => { limpaSelecao(); mudaRecorte({ q: t || null, pagina: null, mostrar: null }); } };

  // o detalhe
  const alertaAberto = idAberto ? alertas.find((a) => a.id === idAberto) || null : null;
  const abreDetalhe = (a) => mudaRecorte({ alerta: a.id });
  const fechaDetalhe = () => mudaRecorte({ alerta: null });
  const abreReplay = (a) => vai('/replay', recorteDoReplay(a));
  // tratar: o alerta vira tratado, com quem tratou e quando (o relógio do protótipo), e sai da fila no lugar
  const grava = (ids, motivo, descricao) => {
    const em = `${HOJE}T${AGORA}`;
    setAlertas((xs) => xs.map((a) => (ids.includes(a.id) ? {
      ...a, tratativa: 'tratado', tratamento: { motivo, descricao, por: usuarioLogado, em },
      linha_do_tempo: a.linha_do_tempo ? [...a.linha_do_tempo, { hora: AGORA, titulo: 'Tratado', detalhe: `por ${MOCK.base.usuarios.find((u) => u.id === usuarioLogado)?.nome ?? ''}` }] : a.linha_do_tempo,
    } : a)));
    setMarcados((s) => { const n = new Set(s); ids.forEach((id) => n.delete(id)); return n; });
  };
  const salvaTratativa = async (id, motivo, descricao) => { await esperaDeGerar(); grava([id], motivo, descricao); fechaDetalhe(); };
  const trataLote = async (ids, motivo, descricao) => { await esperaDeGerar(); grava(ids, motivo, descricao); limpaSelecao(); setLoteAberto(false); };

  // a marcação: a caixa da linha, a do cabeçalho (a página) e o Marcar os N (todos do filtro)
  const marca = (id) => { setTodosDoFiltro(false); setMarcados((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; }); };
  const marcaPagina = (ids, tira) => { setTodosDoFiltro(false); setMarcados((s) => { const n = new Set(s); ids.forEach((id) => (tira ? n.delete(id) : n.add(id))); return n; }); };
  const selecionaveisDoFiltro = fila.filter((a) => a.tratativa !== 'tratado').map((a) => a.id);
  const selecionaveisDaPagina = pag.fatia.filter((a) => a.tratativa !== 'tratado').map((a) => a.id);
  const paginaInteira = selecionaveisDaPagina.length > 0 && selecionaveisDaPagina.every((id) => marcados.has(id));
  const marcadosValidos = [...marcados].filter((id) => alertas.some((a) => a.id === id && a.tratativa !== 'tratado'));
  const nMarcados = marcadosValidos.length;
  const barra = usePresenca(nMarcados > 0 && !celular);

  // a referência rolada até o fim abre rolada (T09-06 e T09-07 no tablet e no celular)
  useLayoutEffect(() => {
    if (daRef.rolar !== 'fim' || !rolagem.current) return undefined;
    const fim = () => { if (rolagem.current) rolagem.current.scrollTop = rolagem.current.scrollHeight; };
    fim();
    // a fonte que chega depois muda a altura das linhas: rola de novo quando ela assenta
    let vivo = true;
    document.fonts?.ready?.then(() => { if (vivo) requestAnimationFrame(fim); });
    return () => { vivo = false; };
  }, [daRef.rolar, fila.length, faixa]);
  const paginaAntes = useRef(pagina);
  useEffect(() => {
    if (paginaAntes.current !== pagina && rolagem.current) rolagem.current.scrollTop = 0;
    paginaAntes.current = pagina;
  }, [pagina]);

  // os números, o Por alerta e o Alertas por hora
  const maxTipo = Math.max(0, ...Object.values(cont.porTipo));
  const largo = !celular && !tablet && largura >= 1440;
  const kp = (rotulo, cor, valor, rodape) => (
    <div className="kp" style={{ padding: 'var(--space-3) var(--space-4)' }}>
      <span className="kl">{cor ? <span className="dot" style={{ background: cor }} /> : null}{rotulo}</span>
      <span className="kv" style={{ fontSize: 24, lineHeight: '32px' }}>{carregando ? <span className="sk" style={{ width: 40, height: 24, margin: '4px 0' }} /> : valor}</span>
      <span className="kd">{carregando ? <span className="sk" style={{ width: 96, height: 10, margin: '3px 0' }} /> : rodape}</span>
    </div>
  );
  const numeros = (
    <div className="t09-numeros">
      {kp('Total', null, cont.total, `em ${fData(dia)}`)}
      {kp('Não tratados', 'var(--destructive)', cont.nao_tratado, 'aguardam tratativa')}
      {kp('Em aberto', 'var(--warning)', cont.em_aberto, 'com alguém cuidando')}
      {kp('Tratados', 'var(--success)', cont.tratado, cont.total ? `${cont.pct}% do dia` : 'nenhum no dia')}
    </div>
  );
  const porAlerta = (
    <div className="chart t09-chart-alerta">
      <div className="chart-h"><span className="chart-t">Por alerta</span><span className="chart-s">{celular ? 'toque filtra a fila' : 'clique filtra a fila'}</span></div>
      <div style={{ display: 'flex', flexDirection: 'column', margin: '0 -10px' }}>
        {A.tipos.map((t) => {
          const n = cont.porTipo[t.id] || 0;
          const on = tipo.includes(t.id);
          if (carregando) {
            return (
              <div key={t.id} className="br t09-br">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', minWidth: 0, color: 'var(--muted-foreground)' }}>
                  <Icone de={ICONE_DO_TIPO[t.id]} t={14} style={{ color: 'var(--subtle-foreground)' }} />
                  <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.nome_curto}</span>
                </span>
                <span className="bk" />
                <span className="sk" style={{ width: 12, height: 10, justifySelf: 'end' }} />
              </div>
            );
          }
          return (
            <button key={t.id} type="button" className={`br t09-br${n ? '' : ' zr'}${on ? ' on' : ''}`} aria-pressed={on}
              aria-label={`${t.nome_curto}: ${n} ${n === 1 ? 'alerta' : 'alertas'}. ${on ? 'Tirar o filtro' : 'Filtrar a fila'}`}
              onClick={() => { limpaSelecao(); mudaRecorte({ tipo: tipo.length === 1 && tipo[0] === t.id ? null : [t.id], pagina: null, mostrar: null }); }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', minWidth: 0 }}>
                <Icone de={ICONE_DO_TIPO[t.id]} t={14} style={{ color: on ? undefined : 'var(--muted-foreground)' }} />
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.nome_curto}</span>
              </span>
              <span className="bk"><i style={{ width: `${maxTipo ? Math.round((n / maxTipo) * 100) : 0}%` }} /></span>
              <span className="bn2">{n}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
  const porHora = (
    <div className="chart t09-chart-hora">
      <div className="chart-h">
        <span className="chart-t">Alertas por hora</span>
        {carregando ? <span className="sk" style={{ width: 132, height: 10 }} /> : <span className="chart-s">{textoDoDia(dia, cont.total, ate)}</span>}
      </div>
      <PorHora porHora={cont.porHora} carregando={carregando} />
    </div>
  );

  // a linha de cima da fila: quantos e o recorte
  const linhaDeCima = carregando ? (
    celular
      ? <div style={{ padding: 'var(--space-2) var(--space-1) 0' }}><span className="sk" style={{ width: 148, height: 14 }} /></div>
      : <div style={{ display: 'flex', alignItems: 'center', height: 20 }}><span className="sk" style={{ width: 148, height: 14 }} /></div>
  ) : (
    <div className={celular ? 't09-cima-mob' : 't09-cima'}>
      <span className="ysh">{alertasNaFila(fila.length)}</span>
      <span className="hl">{textoDoRecorte(recorte, { tratadosDoDia: cont.tratado, curto: celular })}</span>
    </div>
  );

  // o vazio da fila: o dia sem alerta (R6) ou o filtro que zerou (R7)
  const diaVazio = alertasDoDia.length === 0;
  const estadoVazio = diaVazio ? (
    <Estado icone={CircleCheck} titulo="Dia sem alerta" texto={semViuva(`Nenhuma violação nem ocorrência na unidade de controle Operação ${UC_SIGLA[uc] || ''} em ${fData(dia).slice(0, 5)}.`)} />
  ) : (
    <Estado icone={SearchX} titulo="Nenhum alerta neste filtro" texto={semViuva('Mude os filtros ou limpe pra ver a fila do dia.')} acoes={[{ rotulo: 'Limpar filtros', aoClicar: limpaFiltros }]} />
  );

  let conteudo;
  if (falta) {
    conteudo = (
      <div className="tw" style={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column' }}>
        <Pedido falta={falta} texto={falta === 'uc' ? 'A fila mostra os alertas da unidade de controle no dia.' : 'A fila mostra os alertas do dia escolhido.'}
          aoEscolher={() => document.querySelector(`.t09 ${falta === 'uc' ? '[data-tipo="uc"]' : '[aria-label="Data"]'} .chip-rot`)?.click()} />
      </div>
    );
  } else if (erro) {
    conteudo = (
      <div className="tw" style={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column' }}>
        <Estado classe="t09-erro" icone={CircleX} titulo="Não deu pra carregar os alertas" texto={semViuva('Os filtros continuam aqui. Tente de novo em alguns segundos.')}
          acoes={[{ rotulo: 'Tentar de novo', icone: RefreshCw, aoClicar: () => { setErro(false); mudaRecorte({}); } }]} />
      </div>
    );
  } else {
    const barraDeLote = barra.montado ? (
      <BarraDeLote refBarra={barra.ref} estado={barra.estado} n={todosDoFiltro ? selecionaveisDoFiltro.length : nMarcados} paginaInteira={paginaInteira} todos={todosDoFiltro}
        paginas={pag.paginas} totalDoFiltro={selecionaveisDoFiltro.length}
        aoMarcarTodos={() => { setMarcados(new Set(selecionaveisDoFiltro)); setTodosDoFiltro(true); }}
        aoDesmarcar={limpaSelecao} aoTratar={() => setLoteAberto(true)} />
    ) : null;
    conteudo = (
      <>
        {largo ? (
          <div className="t09-topo-largo">{numeros}{porAlerta}{porHora}</div>
        ) : (
          <>
            {numeros}
            <div className="t09-graficos">{porAlerta}{porHora}</div>
          </>
        )}
        {linhaDeCima}
        {carregando ? (celular ? <CartoesCarregando /> : <TabelaCarregando deLado={tablet} />)
          : celular ? (
            fila.length ? (
              <>
                <div className="t09-cartoes">{visiveis.map((a) => <CartaoDoAlerta key={a.id} a={a} aoAbrir={abreDetalhe} />)}</div>
                <MostrarMais mostrando={Math.min(mostrar, fila.length)} total={fila.length} nome={fila.length === 1 ? 'alerta' : 'alertas'} aoMais={() => muda({ mostrar: mostrar + 20 })} />
              </>
            ) : (
              <div className={`tw t09-caixa-vazia${diaVazio ? '' : ' com-acao'}`}>{estadoVazio}</div>
            )
          ) : (
            <>
              <TabelaDaFila linhas={pag.fatia} marcados={new Set(marcadosValidos)} hover={daRef.hover} asc={asc} deLado={tablet}
                aoOrdenar={() => { mudaRecorte({ ordem: asc ? null : 'asc', pagina: null }); }}
                aoAbrir={abreDetalhe} aoMarcar={marca} aoMarcarPagina={marcaPagina} aoReplay={abreReplay}
                barra={barraDeLote} vazio={fila.length ? null : <div className="t09-area-vazia">{estadoVazio}</div>} />
              <Rodape total={pag.total} ini={pag.ini} fim={pag.fim} pagina={pag.pagina} paginas={pag.paginas} nome={pag.total === 1 ? 'alerta' : 'alertas'}
                aoPagina={(n) => muda({ pagina: n > 1 ? n : null, ref: null, estado: null }, { empilha: true })} />
            </>
          )}
      </>
    );
  }

  return (
    <div className="t09 t09-tela">
      <Topo titulo="Violações e ocorrências" />
      <Toolbar rotulo="Violações e ocorrências: filtros e ações" busca={busca} filtros={filtros} aoMudar={aoMudar} aoLimparTudo={limpaTudo} direita={celular ? undefined : Atualiza({ segundos: 30 })} />
      <div ref={rolagem} className="tcont rola so-y com-respiro t09-pagina" tabIndex={-1}>
        {conteudo}
      </div>
      <Detalhe alerta={alertaAberto} aberto={!!alertaAberto && !falta && !erro} aoFechar={fechaDetalhe} aoSalvar={salvaTratativa} aoReplay={abreReplay} hrefDe={hrefDe} vai={vai} />
      <Lote alertas={alertas.filter((a) => marcadosValidos.includes(a.id))} aberto={loteAberto && !celular && nMarcados > 0} aoFechar={() => setLoteAberto(false)} aoTratar={trataLote}
        preenchido={ref === 'T09-03' ? daRef.lote : null} />
    </div>
  );
}
