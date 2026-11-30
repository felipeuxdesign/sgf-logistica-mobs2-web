// T10 · Registros de áreas (02-telas/T10-registros-de-areas): cada entrada e saída nas áreas de alerta e o que virou
// infração (R1). Abre em ontem e hoje (R2); os cinco números e o Por área contam a UC no período, e os outros filtros só
// recortam a lista (decisão de 28/11); clicar numa área filtra a lista por ela. O detalhe vai do sensor ao lido (R3).
// Vindo de Áreas (Ver registros), abre com a área no filtro (`?area=A-01`, R4, P-03). A lista pagina de 20 (R7).
// Os estados (T10-02 a T10-04) são a mesma tela com o dado do caso (casos.json).
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Ban, Target, MapPinned } from 'lucide-react';
import { Topo } from '../../casca/Casca.jsx';
import Toolbar from '../../ds/Filtros.jsx';
import { Rodape, MostrarMais, paginar } from '../../ds/Tabela.jsx';
import { Estado, Pedido } from '../../ds/Estados.jsx';
import Icone from '../../ds/Icone.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { useBusca, useVaiPara } from '../../estado/endereco.js';
import { MOCK, copia } from '../../dados/mock.js';
import { ativo as fAtivo, pessoa as fPessoa, hora, semViuva } from '../../dados/formatos.js';
import { AtivoEmBlocos, PessoaEmBlocos } from '../T09-violacoes-e-ocorrencias/pecas/blocos.jsx';
import { useCabecalhoQueAcompanha, useDegrade } from '../T09-violacoes-e-ocorrencias/Fila.jsx';
import Detalhe from './Detalhe.jsx';
import {
  R, PADRAO, LIMITE_DIAS, POR_PAGINA, PERIODO_SEM_REGISTRO, CLASSE_SITUACAO, nomeDaSituacao, areaDoRegistro, usoTexto,
  ehOperacao, nomeDaArea, registrosDoPeriodo, filtraLista, ordenaLista, contagens, porArea, tempoDoRegistro, envioDoRegistro,
  rotaDoRegistro, recorteDoReplay, periodoDeA, alertaDoRegistro, diaDoRegistro, opcoesDeArea, opcoesDeUso,
  opcoesDeSituacao, opcoesDeAtivo,
} from './dados.js';
import { opcoesDeUc, opcoesDeUo } from '../../dados/opcoes.js';
import './T10.css';

// o que cada referência pede (estados.md)
function recorteDaRef(ref) {
  switch (ref) {
    case 'T10-01': return { aberto: R.detalhe_em_curso.registro };
    case 'T10-02': return { periodo: PERIODO_SEM_REGISTRO, rolar: 'fim' };
    case 'T10-03': return { semUc: true };
    case 'T10-04': return { periodo: null };
    default: return {};
  }
}
const dePeriodo = (s) => { if (s === 'nenhum') return null; if (!s) return undefined; const [ini, fim] = s.split('~'); return { ini, fim }; };
const paraPeriodo = (p) => (p ? `${p.ini}~${p.fim}` : 'nenhum');

// a célula da área: o nome com o ícone do uso e o uso embaixo
function NomeDaArea({ area }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
      <b className="t10-corta-area" title={nomeDaArea(area)}>{nomeDaArea(area)}</b>
      <Icone de={ehOperacao(area) ? Target : Ban} t={14} style={{ color: ehOperacao(area) ? 'var(--area-operacao)' : 'var(--destructive)' }} />
    </span>
  );
}
const Saida = ({ r }) => (r.em_curso || !r.saida ? <span style={{ color: 'var(--destructive-fg)' }}>em curso</span> : hora(r.saida));
function Envio({ r }) {
  const e = envioDoRegistro(r);
  if (!e) return <span className="hl">não alerta</span>;
  return <><span className="sts"><i style={{ background: e.cor }} />{e.status}</span><small>{e.baixo}</small></>;
}
const Situacao = ({ r }) => <span className={`tgx ${CLASSE_SITUACAO[r.situacao]}`}>{CLASSE_SITUACAO[r.situacao] ? <i /> : null}{nomeDaSituacao(r.situacao)}</span>;

function Tabela({ linhas, asc, aoOrdenar, aoAbrir, deLado, vazio }) {
  const rolador = useRef(null);
  useCabecalhoQueAcompanha(rolador, deLado && !vazio);
  const degrade = useDegrade(rolador, deLado && !vazio);
  const tabela = (
    <table className={`tbl${vazio ? '' : ' l52'}${deLado ? (vazio ? '' : ' cab-acompanha') : ' cab-preso'}`} aria-label="Registros de áreas">
      <thead>
        <tr>
          <th>Área</th><th>Ativo · funcionário</th>
          <th className="so" aria-sort={asc ? 'ascending' : 'descending'}>
            <button type="button" className="hc cab-ordena" onClick={aoOrdenar} aria-label="Ordenar por Entrada">Entrada<Icone de={asc ? ArrowUp : ArrowDown} t={14} /></button>
          </th>
          <th>Saída</th><th className="r">Tempo</th><th>Situação</th><th>Alerta</th>
        </tr>
      </thead>
      {vazio ? null : (
        <tbody>
          {linhas.map((r) => {
            const area = areaDoRegistro(r);
            return (
              <tr key={r.id} className="clicavel" tabIndex={0} aria-label={`${nomeDaArea(area)}, ${r.ativo}, entrada ${hora(r.entrada)}: abrir o detalhe`}
                onClick={() => aoAbrir(r)} onKeyDown={(e) => { if (e.target === e.currentTarget && e.key === 'Enter') { e.preventDefault(); aoAbrir(r); } }}>
                <td className="two"><NomeDaArea area={area} /><small>{usoTexto(area)}</small></td>
                <td className="two"><span className="t10-corta-ativo" title={`${fAtivo(r.ativo)} · ${fPessoa(r.motorista)} · ${rotaDoRegistro(r)}`}>{fAtivo(r.ativo)}</span><small className="t10-corta-ativo">{`${fPessoa(r.motorista)} · ${rotaDoRegistro(r)}`}</small></td>
                <td className="tn">{hora(r.entrada)}</td>
                <td className="tn"><Saida r={r} /></td>
                <td className="r">{tempoDoRegistro(r)}</td>
                <td><Situacao r={r} /></td>
                <td className={r.envio ? 'two' : undefined}><Envio r={r} /></td>
              </tr>
            );
          })}
        </tbody>
      )}
    </table>
  );
  if (deLado) {
    return (
      <div className={`ttw t10-ttw${vazio ? ' t10-vazio' : ''}`}>
        <div ref={rolador} className={`tw${vazio ? '' : ' tw-de-lado rola so-x'}`} style={{ width: '100%' }}>
          {tabela}
          {vazio}
        </div>
        {degrade ? <span className="fade" aria-hidden="true" /> : null}
      </div>
    );
  }
  return <div className={`tw t10-tw${vazio ? ' t10-vazio' : ''}`}>{tabela}{vazio}</div>;
}

function Cartao({ r, aoAbrir }) {
  const area = areaDoRegistro(r);
  return (
    <div className="mcd t10-mcd" role="button" tabIndex={0} aria-label={`${nomeDaArea(area)}, ${r.ativo}, entrada ${hora(r.entrada)}: abrir o detalhe`}
      onClick={() => aoAbrir(r)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aoAbrir(r); } }}>
      <div className="mch"><span className="mct"><span><NomeDaArea area={area} /></span><small>{usoTexto(area)}</small></span></div>
      <div className="mst"><Situacao r={r} /></div>
      <dl className="kvl">
        <dt>Ativo · funcionário</dt><dd><AtivoEmBlocos cod={r.ativo} /><small><PessoaEmBlocos mat={r.motorista} />{` · ${rotaDoRegistro(r)}`}</small></dd>
        <dt>Entrada</dt><dd>{hora(r.entrada)}</dd>
        <dt>Saída</dt><dd><Saida r={r} /></dd>
        <dt>Tempo</dt><dd>{tempoDoRegistro(r)}</dd>
        <dt>Alerta</dt><dd><Envio r={r} /></dd>
      </dl>
    </div>
  );
}

export default function T10() {
  const { uc: ucGlobal, setUc, faixa } = useGlobal();
  const { pega, lista, muda } = useBusca();
  const vai = useVaiPara();
  const ref = pega('ref') || pega('estado');
  const daRef = useMemo(() => recorteDaRef(ref), [ref]);
  const rolagem = useRef(null);
  const celular = faixa === 'mob';
  const tablet = faixa === 'tab';
  const [registros] = useState(() => copia(R.registros));
  const [semUcLocal, setSemUcLocal] = useState(!!daRef.semUc);
  const uc = semUcLocal ? null : ucGlobal;

  // o recorte, do endereço; a referência só dá o ponto de partida
  const periodoUrl = dePeriodo(pega('periodo'));
  const periodo = periodoUrl !== undefined ? periodoUrl : ('periodo' in daRef ? daRef.periodo : PADRAO);
  const uo = pega('uo');
  const area = lista('area');
  const uso = pega('uso');
  const situacao = lista('situacao');
  const ativo = lista('ativo');
  const asc = pega('ordem') === 'asc';
  const pagina = Number(pega('pagina') || 1);
  const mostrar = Number(pega('mostrar') || 20);
  const idAberto = pega('registro') ?? daRef.aberto ?? null;
  const mudaRecorte = (m) => muda({ ...(ref ? { periodo: paraPeriodo(periodo) } : {}), ...m, ref: null, estado: null });

  const doPeriodo = useMemo(() => (uc ? registrosDoPeriodo(registros, periodo) : []), [registros, uc, periodo?.ini, periodo?.fim]); // eslint-disable-line react-hooks/exhaustive-deps
  const cont = useMemo(() => contagens(doPeriodo, periodo), [doPeriodo]); // eslint-disable-line react-hooks/exhaustive-deps
  const areas = useMemo(() => porArea(doPeriodo), [doPeriodo]);
  const recorte = { uo, area, uso, situacao, ativo };
  const linhas = useMemo(() => ordenaLista(filtraLista(doPeriodo, recorte), asc), [doPeriodo, uo, area.join(), uso, situacao.join(), ativo.join(), asc]); // eslint-disable-line react-hooks/exhaustive-deps
  const pag = paginar(linhas, null, pagina, POR_PAGINA);
  const visiveis = celular ? linhas.slice(0, mostrar) : pag.fatia;

  const filtros = [
    { id: 'uc', rotulo: 'UC', tipo: 'uc', valor: uc, opcoes: opcoesDeUc() },
    { id: 'uo', rotulo: 'UO', tipo: 'uo', valor: uo, opcoes: opcoesDeUo(), bloqueado: uc ? null : 'Escolha a unidade de controle primeiro' },
    { id: 'periodo', rotulo: 'Período', tipo: 'periodo', valor: periodo, padrao: PADRAO, limiteDias: LIMITE_DIAS },
    { id: 'area', rotulo: 'Área', tipo: 'multipla', valor: area, todos: 'Todas', opcoes: opcoesDeArea(), buscaPlaceholder: 'Buscar código ou nome' },
    { id: 'uso', rotulo: 'Uso', tipo: 'unica', valor: uso, opcoes: opcoesDeUso() },
    { id: 'situacao', rotulo: 'Situação', tipo: 'multipla', valor: situacao, todos: 'Todas', opcoes: opcoesDeSituacao() },
    { id: 'ativo', rotulo: 'Ativo', tipo: 'limite', limite: 20, valor: ativo, opcoes: opcoesDeAtivo(), buscaPlaceholder: 'Buscar código, placa ou funcionário' },
  ];
  const aoMudar = (id, v) => {
    if (id === 'uc') {
      const vinhaVazia = !uc;
      setSemUcLocal(false);
      setUc(v);
      // trocar de UC volta os filtros pro jeito que a tela abre (C-71); escolher a UC que faltava guarda a escolha (D 28/11)
      if (!v || vinhaVazia) mudaRecorte({ pagina: null, mostrar: null });
      else mudaRecorte({ periodo: null, uo: null, area: null, uso: null, situacao: null, ativo: null, pagina: null, mostrar: null, ordem: null });
      return;
    }
    if (id === 'periodo') { mudaRecorte({ periodo: paraPeriodo(v), pagina: null, mostrar: null }); return; }
    mudaRecorte({ [id]: Array.isArray(v) ? (v.length ? v : null) : v, pagina: null, mostrar: null });
  };
  const limpaTudo = (ids) => mudaRecorte({ ...Object.fromEntries(ids.map((i) => [i, null])), pagina: null, mostrar: null });
  const falta = !uc ? 'uc' : !periodo ? 'periodo' : null;

  const registroAberto = idAberto ? registros.find((r) => r.id === idAberto) || null : null;
  const abre = (r) => mudaRecorte({ registro: r.id });
  const fecha = () => mudaRecorte({ registro: null });
  const abreReplay = (r) => vai('/replay', recorteDoReplay(r));
  const verAlerta = (r) => { const a = alertaDoRegistro(r); if (a) vai('/violacoes-e-ocorrencias', { data: a.inicio.slice(0, 10), alerta: a.id }); };

  // a referência rolada até o fim abre rolada (T10-02 no celular)
  useLayoutEffect(() => {
    if (daRef.rolar !== 'fim' || !rolagem.current) return undefined;
    const fim = () => { if (rolagem.current) rolagem.current.scrollTop = rolagem.current.scrollHeight; };
    fim();
    let vivo = true;
    document.fonts?.ready?.then(() => { if (vivo) requestAnimationFrame(fim); });
    return () => { vivo = false; };
  }, [daRef.rolar, linhas.length, faixa]);
  const paginaAntes = useRef(pagina);
  useEffect(() => {
    if (paginaAntes.current !== pagina && rolagem.current) rolagem.current.scrollTop = 0;
    paginaAntes.current = pagina;
  }, [pagina]);

  const kp = (rotulo, cor, valor, rodape, extra) => (
    <div className="kp" style={{ padding: 'var(--space-3) var(--space-4)', minWidth: 0, ...extra }}>
      <span className="kl">{cor ? <span className="dot" style={{ background: cor }} /> : null}{rotulo}</span>
      <span className="kv" style={{ fontSize: 24, lineHeight: '32px' }}>{valor}</span>
      <span className="kd">{rodape}</span>
    </div>
  );
  const vazio = (
    <Estado icone={MapPinned} titulo={`Nenhum registro ${periodoDeA(periodo)}`}
      texto={semViuva('Nenhum ativo entrou nem saiu das áreas no período.')} />
  );

  let conteudo;
  if (falta) {
    conteudo = (
      <div className="tw" style={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column' }}>
        <Pedido falta={falta} texto={falta === 'uc' ? 'A lista mostra os registros das áreas da unidade de controle.' : 'A lista mostra os registros do período escolhido.'}
          aoEscolher={() => document.querySelector(`.t10 ${falta === 'uc' ? '[data-tipo="uc"]' : '[aria-label="Período"]'} .chip-rot`)?.click()} />
      </div>
    );
  } else {
    conteudo = (
      <>
        <div className="t10-numeros">
          {kp('Registros', null, cont.registros, cont.textoRegistros, celular ? { gridColumn: '1 / -1' } : undefined)}
          {kp('Viraram infração', 'var(--destructive)', cont.infracoes, cont.textoInfracoes)}
          {kp('Em curso agora', 'var(--destructive)', cont.emCurso.length, cont.textoEmCurso)}
          {kp('Tempo em infração', null, cont.textoTempo, 'soma das infrações')}
          {kp('Envios com falha', 'var(--warning)', cont.falhas, cont.textoFalhas)}
        </div>
        <div className="chart t10-por-area">
          <div className="chart-h"><span className="chart-t">Por área</span><span className="chart-s">{celular ? 'toque filtra' : 'clique filtra · registro só vira infração depois da tolerância do lote'}</span></div>
          <div className="t10-areas">
            {areas.map((a, i) => {
              const on = area.includes(a.cod);
              return (
                <button key={a.cod} type="button" className={`t10-area${on ? ' on' : ''}${i ? ' t10-area-seg' : ''}`} aria-pressed={on}
                  aria-label={`${nomeDaArea(a.area)}: ${a.texto}. ${on ? 'Tirar o filtro' : 'Filtrar a lista'}`}
                  onClick={() => mudaRecorte({ area: area.length === 1 && area[0] === a.cod ? null : [a.cod], pagina: null, mostrar: null })}>
                  <span className="t10-area-cima"><b style={{ fontWeight: 600 }}>{nomeDaArea(a.area)}</b><span className="hl tab-num">{a.texto}</span></span>
                  <span className="hl">{a.uso}</span>
                  <span className="t10-area-barra"><i style={{ width: `${a.largura}%` }} /></span>
                </button>
              );
            })}
          </div>
        </div>
        {celular ? (
          linhas.length ? (
            <>
              <div className="t10-cartoes">{visiveis.map((r) => <Cartao key={r.id} r={r} aoAbrir={abre} />)}</div>
              <MostrarMais mostrando={Math.min(mostrar, linhas.length)} total={linhas.length} nome={linhas.length === 1 ? 'registro' : 'registros'} aoMais={() => muda({ mostrar: mostrar + 20 })} />
            </>
          ) : <div className="tw t10-caixa-vazia">{vazio}</div>
        ) : (
          <>
            <Tabela linhas={pag.fatia} asc={asc} deLado={tablet} aoAbrir={abre} aoOrdenar={() => mudaRecorte({ ordem: asc ? null : 'asc', pagina: null })}
              vazio={linhas.length ? null : <div className="t10-area-vazia">{vazio}</div>} />
            <Rodape total={pag.total} ini={pag.ini} fim={pag.fim} pagina={pag.pagina} paginas={pag.paginas} nome={pag.total === 1 ? 'registro' : 'registros'}
              aoPagina={(n) => muda({ pagina: n > 1 ? n : null, ref: null, estado: null }, { empilha: true })} />
          </>
        )}
      </>
    );
  }

  return (
    <div className="t10 t10-tela">
      <Topo titulo="Registros de áreas" />
      <Toolbar rotulo="Registros de áreas: filtros e ações" filtros={filtros} aoMudar={aoMudar} aoLimparTudo={limpaTudo} />
      <div ref={rolagem} className="tcont rola so-y com-respiro t10-pagina" tabIndex={-1}>
        {conteudo}
      </div>
      <Detalhe registro={registroAberto} aberto={!!registroAberto && !falta} aoFechar={fecha} aoReplay={abreReplay} aoVerAlerta={verAlerta} />
    </div>
  );
}
