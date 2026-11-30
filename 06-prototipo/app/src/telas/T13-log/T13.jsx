// T13 · Log (02-telas/T13-log): quem fez o quê, quando e onde, com o antes e o depois. Só se lê (R1).
// Abre em ontem e hoje, a mais recente em cima (R2); a lista pagina de 20 (R6) e a página rola com o cabeçalho preso (R7).
// A semana de 10/09 a 17/09 tem 27 alterações (T13-05, T13-06); os 90 dias, 193, em dez páginas (T13-07, T13-08).
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Download } from 'lucide-react';
import { Topo } from '../../casca/Casca.jsx';
import Toolbar from '../../ds/Filtros.jsx';
import Tabela, { Rodape, MostrarMais, paginar, ordenar } from '../../ds/Tabela.jsx';
import { Estado, Pedido } from '../../ds/Estados.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { useBusca } from '../../estado/endereco.js';
import { MOCK, PESSOAS, USUARIOS, ROTAS, UCS, casoDeVolume } from '../../dados/mock.js';
import { data as fData, dataCurta, hora as fHora } from '../../dados/formatos.js';
import { Blocos, PessoaSeg } from '../../dados/blocos.jsx';
import ExportarLog from './ExportarLog.jsx';
import { opcoesDeUc, opcoesDoUsuarioDoLog, textoDoUsuarioDoLog } from '../../dados/opcoes.js';
import TextoCortado from '../../ds/TextoCortado.jsx';
import './T13.css';

const LOG = MOCK.log;
const PADRAO = { ini: LOG.periodo_padrao.inicio, fim: LOG.periodo_padrao.fim };
const SEMANA = { ini: LOG.semana.periodo.inicio, fim: LOG.semana.periodo.fim };
const VOLUME = casoDeVolume('log-de-90-dias');
const NOVENTA = { ini: VOLUME.periodo.inicio, fim: VOLUME.periodo.fim };
// todas as alterações que o mock escreve: as 27 da semana e as 166 de antes, que só aparecem quando o período chega nelas
const TODAS = [...LOG.alteracoes, ...VOLUME.alteracoes_a_mais];
const NOME_MODULO = Object.fromEntries(LOG.modulos.map((m) => [m.id, m.nome]));
const NOME_ACAO = Object.fromEntries(LOG.acoes.map((a) => [a.id, a.nome]));
const LINHAS_DE_MODELO = Object.fromEntries(MOCK.parametros.modelos_de_ativo.linhas.map((l) => [l.id, l]));
const OPERACOES = Object.fromEntries(MOCK.parametros.modelos_de_ativo.operacoes.map((o) => [o.id, o.nome]));
const MOTIVOS = Object.fromEntries(MOCK.parametros.motivos.itens.map((m) => [m.id, m.nome]));

// a coluna Registro escreve cada tipo como a tela dele chama
export function textoDoRegistro(r) {
  switch (r.tipo) {
    case 'rota': return `${r.id} · ${ROTAS[r.id]?.nome ?? ''}`;
    case 'area': return `${r.id} · ${MOCK.areas.areas.find((a) => a.codigo === r.id)?.nome ?? ''}`;
    case 'viagem': case 'escala': { const [d, rota] = r.id.split('/'); return `${rota} · ${dataCurta(d)}`; }
    case 'programacao': return fData(r.id);
    case 'linha_de_modelo': { const l = LINHAS_DE_MODELO[r.id]; return l ? `${l.modelo} · ${l.ano} · ${OPERACOES[l.operacao]}` : r.id; }
    case 'motivo': return MOTIVOS[r.id] ?? r.id;
    default: return r.id;
  }
}
// quem fez (direção do Felipe, 02/12/2026): o usuário da web pelo e-mail, que não se repete (o nome pode repetir), e o
// funcionário do app como matrícula - nome (C-15); sem a rodela das iniciais, que não diz quem é. Na tabela, o e-mail
// que não cabe corta com reticências e vem inteiro na dica; no cartão, ele quebra depois da @
function Quem({ id, noCartao = false }) {
  if (!USUARIOS[id]) return <PessoaSeg mat={id} nome={PESSOAS[id]?.nome} />;
  const email = textoDoUsuarioDoLog(id);
  const arroba = email.indexOf('@');
  if (noCartao && arroba > 0) return <span className="lg-email">{email.slice(0, arroba + 1)}<wbr />{email.slice(arroba + 1)}</span>;
  return <TextoCortado texto={email} linhas={1} classe="lg-email" />;
}

// a mudança em duas partes (direção do Felipe, 01/12: o antes e o depois passavam batido no meio da frase). Com mudança,
// a frase do mock é `Campo: antes → depois · nota` (log.json, _notas): em cima, o campo, o antes e o depois; embaixo, a
// nota, apagada. Sem mudança (tratativa, justificativa, publicação), a frase segue corrida, nas duas linhas: ali a
// descrição é o principal, e na linha de baixo sozinha ela cortaria (24 das 193 em 1440)
const FORMATO_DA_MUDANCA = /^([^:]+): (.+?) → (.+?)(?: · (.+))?$/;
export function partesDaMudanca(a) {
  const x = a.mudanca ? a.detalhe.match(FORMATO_DA_MUDANCA) : null;
  return x ? { campo: x[1], antes: x[2], depois: x[3], nota: x[4] || null } : null;
}
// o campo, o antes apagado e riscado, a seta e o depois em destaque (como o GitHub mostra o título trocado); o leitor de
// tela ouve `de` e `para` no lugar do risco e da seta
function Detalhe({ a }) {
  const p = partesDaMudanca(a);
  if (!p) return <Blocos texto={a.detalhe} />;
  return (
    <>
      <span className="lg-mudou">
        <span className="lg-campo">{p.campo}:</span>{' '}
        <span className="ocultar-leitor">de </span><s className="lg-antes"><Blocos texto={p.antes} semViuva={false} /></s>
        <span className="lg-seta" aria-hidden="true"> → </span><span className="ocultar-leitor"> para </span>
        <span className="lg-depois"><Blocos texto={p.depois} semViuva={false} /></span>
      </span>
      {p.nota ? <><br /><small className="lg-nota"><Blocos texto={p.nota} /></small></> : null}
    </>
  );
}

// o que cada referência pede (02-telas/T13-log/estados.md)
function recorteDaRef(ref) {
  switch (ref) {
    case 'T13-02': return { periodo: PADRAO, modulo: ['rotas'], acao: ['publicacao'] };
    case 'T13-03': return { semUc: true };
    case 'T13-04': return { periodo: null };
    case 'T13-05': return { periodo: SEMANA, rolar: 'fim' };
    case 'T13-06': return { periodo: SEMANA, pagina: 2, mostrar: 40, rolar: 'fim' };
    case 'T13-07': return { periodo: NOVENTA };
    case 'T13-08': return { periodo: NOVENTA, rolar: 'fim' };
    case 'T13-01': return { exportar: true };
    case 'T13-00': return {};
    // sem referência (decisão do Felipe, 29/11): abre nos 90 dias do caso de volume, com a paginação à vista (10
    // páginas); o quadro de dois dias segue pelo ?ref=T13-00
    default: return ref ? {} : { periodo: NOVENTA };
  }
}
const dePeriodo = (s) => { if (s === 'nenhum') return null; if (!s) return undefined; const [ini, fim] = s.split('~'); return { ini, fim }; };
const paraPeriodo = (p) => (p ? `${p.ini}~${p.fim}` : 'nenhum');

export default function T13() {
  const { uc: ucGlobal, setUc, faixa } = useGlobal();
  const { pega, lista, muda } = useBusca();
  const ref = pega('ref') || pega('estado');
  const daRef = useMemo(() => recorteDaRef(ref), [ref]);
  const [semUcLocal, setSemUcLocal] = useState(!!daRef.semUc);
  const uc = semUcLocal ? null : ucGlobal;
  const rolagem = useRef(null);
  const [exportar, setExportar] = useState(!!daRef.exportar);
  const [abreUc, setAbreUc] = useState(0);

  // o recorte vive no endereço (P-03); a referência só dá o ponto de partida
  const periodoUrl = dePeriodo(pega('periodo'));
  const periodo = periodoUrl !== undefined ? periodoUrl : ('periodo' in daRef ? daRef.periodo : PADRAO);
  const modulo = pega('modulo') != null ? lista('modulo') : (daRef.modulo || []);
  const acao = pega('acao') != null ? lista('acao') : (daRef.acao || []);
  const usuario = lista('usuario');
  const asc = pega('ordem') === 'asc';
  const pagina = Number(pega('pagina') || daRef.pagina || 1);
  const mostrar = Number(pega('mostrar') || daRef.mostrar || 20);

  // qualquer mudança da pessoa tira a referência do endereço: a tela já não é o quadro
  const mudaRecorte = (m) => muda({ ...m, ref: null, estado: null });

  const linhas = useMemo(() => {
    if (!uc || !periodo) return [];
    const f = TODAS.filter((a) => {
      const d = a.data_hora.slice(0, 10);
      if (d < periodo.ini || d > periodo.fim) return false;
      if (modulo.length && !modulo.includes(a.modulo)) return false;
      if (acao.length && !acao.includes(a.acao)) return false;
      if (usuario.length && !usuario.includes(a.usuario)) return false;
      return true;
    });
    return ordenar(f, { col: 'quando', dir: asc ? 'asc' : 'desc' }, (l) => l.data_hora);
  }, [uc, periodo?.ini, periodo?.fim, modulo.join(), acao.join(), usuario.join(), asc]);

  // quem aparece na coluna Usuário, no período (filtros.md: os da web pelo e-mail, os do app como matrícula - nome)
  const opcoesUsuario = useMemo(() => opcoesDoUsuarioDoLog(TODAS, periodo?.ini, periodo?.fim), [periodo?.ini, periodo?.fim]);

  const filtros = [
    { id: 'uc', rotulo: 'UC', tipo: 'uc', valor: uc, opcoes: opcoesDeUc() },
    { id: 'periodo', rotulo: 'Período', tipo: 'periodo', valor: periodo, padrao: PADRAO, limiteDias: LOG.periodo_padrao.limite_dias },
    { id: 'modulo', rotulo: 'Módulo', tipo: 'multipla', valor: modulo, opcoes: LOG.modulos.map((m) => ({ valor: m.id, rotulo: m.nome })) },
    { id: 'acao', rotulo: 'Ação', tipo: 'multipla', valor: acao, todos: 'Todas', opcoes: LOG.acoes.map((a) => ({ valor: a.id, rotulo: a.nome })) },
    { id: 'usuario', rotulo: 'Usuário', tipo: 'multipla', valor: usuario, opcoes: opcoesUsuario, buscaPlaceholder: 'Buscar e-mail, nome ou matrícula' },
  ];
  const aoMudar = (id, v) => {
    if (id === 'uc') {
      setSemUcLocal(false);
      setUc(v);
      // trocar a UC volta os filtros pro jeito que a tela abre (C-71)
      mudaRecorte({ periodo: null, modulo: null, acao: null, usuario: null, pagina: null, mostrar: null, ordem: null });
      return;
    }
    if (id === 'periodo') { mudaRecorte({ periodo: paraPeriodo(v), pagina: null, mostrar: null }); return; }
    mudaRecorte({ [id]: v.length ? v : null, pagina: null, mostrar: null });
  };
  const limpaTudo = (ids) => mudaRecorte(Object.fromEntries([...ids.map((i) => [i, null]), ['pagina', null], ['mostrar', null]]));

  const falta = !uc ? 'uc' : !periodo ? 'periodo' : null;
  const acoes = [{ id: 'exportar', rotulo: 'Exportar', icone: Download, bloqueado: falta === 'uc' ? 'Escolha a unidade de controle primeiro' : falta === 'periodo' ? 'Escolha o período primeiro' : null, aoClicar: () => setExportar(true) }];

  const pag = paginar(linhas, null, pagina);
  const celular = faixa === 'mob';
  const visiveis = celular ? linhas.slice(0, mostrar) : pag.fatia;

  // a referência rolada até o fim abre rolada (T13-05, T13-06 no celular, T13-08)
  useLayoutEffect(() => {
    if (daRef.rolar === 'fim' && rolagem.current) rolagem.current.scrollTop = rolagem.current.scrollHeight;
  }, [daRef.rolar, linhas.length]);
  // trocar de página leva a lista pro topo, com o cabeçalho à vista
  const paginaAnterior = useRef(pagina);
  useEffect(() => {
    if (paginaAnterior.current !== pagina && rolagem.current && !daRef.rolar) rolagem.current.scrollTop = 0;
    paginaAnterior.current = pagina;
  }, [pagina, daRef.rolar]);

  // o arranjo pela largura útil da página (10-responsividade/telas/T13.md): com 1100 ou mais, as seis colunas do quadro;
  // de 900 a 1099, cinco, com o Módulo na segunda linha do Registro, pra o Detalhe ter lugar; abaixo de 900, cartões
  // (dois por linha quando cabem dois de 320). A tabela cabe inteira em toda largura, sem rolar de lado.
  const util = useLarguraUtil(rolagem, faixa);
  const modo = celular ? 'cartoes' : util >= 1100 ? 'seis' : util >= 900 ? 'cinco' : 'cartoes';
  const tablet = faixa === 'tab';
  // o Usuário com 224 (no tablet, 216; o quadro tinha 208 e 192, com a rodela e o nome): o e-mail do mock mais comprido,
  // `bruno.oliveira@logminas.com.br`, cabe inteiro com o respiro da célula (02/12); o que passar disso corta com a dica
  const detalhe = { id: 'detalhe', rotulo: 'Detalhe', tdClasse: 'wrap', celula: (a) => <TextoCortado texto={a.detalhe}><Detalhe a={a} /></TextoCortado> };
  const quando = { id: 'quando', rotulo: 'Data e hora', largura: tablet ? 96 : 112, ordena: true, tdClasse: 'two tn', celula: (a) => <>{fHora(a.data_hora)}<small>{fData(a.data_hora)}</small></> };
  const acaoCol = { id: 'acao', rotulo: 'Ação', largura: tablet ? 100 : 112, celula: (a) => <span className="tgx ">{NOME_ACAO[a.acao]}</span> };
  const colunas = modo === 'cinco' ? [
    quando,
    { id: 'usuario', rotulo: 'Usuário', largura: tablet ? 216 : 224, celula: (a) => <Quem id={a.usuario} /> },
    { id: 'registro', rotulo: 'Registro', largura: 200, tdClasse: 'two', celula: (a) => <><TextoCortado texto={textoDoRegistro(a.registro)} linhas={1} /><small>{NOME_MODULO[a.modulo]}</small></> },
    acaoCol,
    detalhe,
  ] : [
    quando,
    { id: 'usuario', rotulo: 'Usuário', largura: 224, celula: (a) => <Quem id={a.usuario} /> },
    { id: 'modulo', rotulo: 'Módulo', largura: 176, celula: (a) => NOME_MODULO[a.modulo] },
    { id: 'registro', rotulo: 'Registro', largura: tablet ? 164 : 188, celula: (a) => textoDoRegistro(a.registro) },
    acaoCol,
    detalhe,
  ];
  const cartao = (a) => (
    <div className="mcd" key={a.id}>
      <div className="mch"><span className="mct"><span><b>{textoDoRegistro(a.registro)}</b></span><small>{NOME_MODULO[a.modulo]}</small></span><span className="tgx ">{NOME_ACAO[a.acao]}</span></div>
      <dl className="kvl">
        <dt>Data e hora</dt><dd>{fHora(a.data_hora)}<small>{fData(a.data_hora)}</small></dd>
        <dt>Usuário</dt><dd><Quem id={a.usuario} noCartao /></dd>
        <dt>Detalhe</dt><dd><Detalhe a={a} /></dd>
      </dl>
    </div>
  );

  let conteudo;
  if (falta) {
    conteudo = (
      <div className="tw" style={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column' }}>
        <Pedido falta={falta} texto={falta === 'uc' ? 'O log mostra as alterações feitas na unidade de controle.' : 'O log mostra as alterações do período, até 90 dias.'}
          aoEscolher={() => document.querySelector(`${falta === 'uc' ? '[data-tipo="uc"]' : '[aria-label="Período"]'} .chip-rot`)?.click()} />
      </div>
    );
  } else if (!linhas.length) {
    conteudo = (
      <div className="tw" style={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column' }}>
        {modo === 'cartoes' ? null : <table className="tbl" style={{ tableLayout: 'fixed' }}>
          <thead><tr>{colunas.map((c) => <th key={c.id} className={c.ordena ? 'so' : undefined} style={c.largura ? { width: c.largura } : undefined}>{c.ordena ? <span className="hc">{c.rotulo}<SetaOrdem asc={asc} /></span> : c.rotulo}</th>)}</tr></thead>
        </table>}
        <Estado titulo="Nada alterado neste recorte" texto="Amplie o período ou limpe os filtros."
          acoes={[{ rotulo: 'Limpar filtros', aoClicar: () => mudaRecorte({ modulo: null, acao: null, usuario: null, periodo: null, pagina: null }) }]} />
      </div>
    );
  } else if (celular) {
    conteudo = (
      <>
        <div className="t13-cartoes">{visiveis.map(cartao)}</div>
        <MostrarMais mostrando={Math.min(mostrar, linhas.length)} total={linhas.length} nome="registros" aoMais={() => muda({ mostrar: mostrar + 20 })} />
      </>
    );
  } else if (modo === 'cartoes') {
    // a janela estreita fora do celular (tablet em pé, computador apertado): os cartões, com a paginação de 20
    conteudo = (
      <>
        <div className="t13-cartoes">{pag.fatia.map(cartao)}</div>
        <Rodape total={pag.total} ini={pag.ini} fim={pag.fim} pagina={pag.pagina} paginas={pag.paginas} nome="registros" aoPagina={(n) => muda({ pagina: n > 1 ? n : null }, { empilha: true })} />
      </>
    );
  } else {
    conteudo = (
      <>
        <Tabela colunas={colunas} linhas={linhas} pagina={pag.pagina} largura={undefined} classeWrap="tw-log" rotulo="Alterações"
          ordem={{ col: 'quando', dir: asc ? 'asc' : 'desc' }} aoOrdenar={() => mudaRecorte({ ordem: asc ? null : 'asc', pagina: null })} cabecalhoPreso />
        <Rodape total={pag.total} ini={pag.ini} fim={pag.fim} pagina={pag.pagina} paginas={pag.paginas} nome="registros" aoPagina={(n) => muda({ pagina: n > 1 ? n : null }, { empilha: true })} />
      </>
    );
  }

  return (
    <>
      <Topo titulo="Log" />
      <Toolbar rotulo="Log: filtros e ações" filtros={filtros} aoMudar={aoMudar} aoLimparTudo={limpaTudo} acoes={acoes} />
      <div ref={rolagem} className="tcont rola so-y com-respiro t13-pagina" tabIndex={-1}>
        {conteudo}
      </div>
      <ExportarLog aberto={exportar} aoFechar={() => setExportar(false)} periodo={periodo} modulo={modulo} acao={acao} usuario={usuario} opcoesUsuario={opcoesUsuario} />
    </>
  );
}

// a largura útil da página (sem o respiro e o trilho), medida na caixa que rola; antes da medida, a conta pela janela
function useLarguraUtil(ref, faixa) {
  const [w, setW] = useState(() => window.innerWidth - (faixa === 'desk' ? 232 : 0) - 40);
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return undefined;
    const mede = () => { const cs = getComputedStyle(el); setW(el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)); };
    mede();
    const ro = new ResizeObserver(mede); ro.observe(el);
    return () => ro.disconnect();
  }, [ref, faixa]);
  return w;
}

function SetaOrdem({ asc }) {
  return asc
    ? <svg className="i14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 7-7 7 7" /><path d="M12 19V5" /></svg>
    : <svg className="i14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></svg>;
}
