// O lado direito da viagem: o Previsto × realizado (os seis números) e o histórico, com Paradas e Eventos e o Fotos das
// entregas (T08-00, T08-01). Em Paradas, as fechadas antes das últimas cinco dobram numa linha, com o Ver (C-11, R2), e
// a parada fechada tem a câmera antes do realizado (C-44); a não entregue abre o Justificar (R6). Eventos mostra o que
// o app mandou (R3) e o que a torre fez na tela (a correção, a justificativa, o cancelamento).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Camera, Check } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import { useDica } from '../../../ds/Dica.jsx';
import { PessoaSeg } from '../../../dados/blocos.jsx';
import { PESSOAS, USUARIOS } from '../../../dados/mock.js';
import { numero, dataCurta, MEIA, SETA } from '../../../dados/formatos.js';
import { minutos } from '../../../simulacao/relogio.js';
import {
  previstoRealizado, dicaDoCorrigido, dobraDasParadas, notaDasParadas, fechada, nomeDoMotivo, nomeDaUo,
} from '../dados.js';

// a etiqueta corrigido (folha 15): info, antes do número; a dica diz a telemetria, quem corrigiu e quando
export function EtiquetaCorrigido({ v }) {
  const dica = useDica(dicaDoCorrigido(v));
  return <span className="tgx inf t08-etq" tabIndex={0} aria-label={`corrigido. ${dicaDoCorrigido(v)}`} {...dica}>corrigido</span>;
}

export function PrevistoRealizado({ v }) {
  const itens = previstoRealizado(v);
  return (
    <div className="tw t08-pr">
      <span className="ysh">Previsto × realizado</span>
      <div className="t08-pr-grade">
        {itens.map((i) => (
          <div key={i.id} className="twn t08-pr-n">
            {i.corrigido ? <span className="kl t08-kl-etq">{i.rotulo}<EtiquetaCorrigido v={v} /></span> : <span className="kl">{i.rotulo}</span>}
            <span className="tv t08-tv"><span style={i.alerta ? { color: 'var(--warning-fg)' } : undefined}>{i.valor}</span></span>
            <span className="tp">{i.abaixo ?? MEIA}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// o alternador Paradas e Eventos, como abas (role tab), com o fundo da marcada deslizando (movimento.md, Alternador: 180)
function AbasDoHistorico({ aba, aoAba }) {
  const raiz = useRef(null);
  const [marca, setMarca] = useState(null);
  const [pronto, setPronto] = useState(false);
  useLayoutEffect(() => {
    const el = raiz.current?.querySelector('button.on');
    if (el) setMarca({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
  }, [aba]);
  useEffect(() => { if (marca && !pronto) requestAnimationFrame(() => setPronto(true)); }, [marca, pronto]);
  const abas = [{ id: 'paradas', rotulo: 'Paradas' }, { id: 'eventos', rotulo: 'Eventos' }];
  const tecla = (e, i) => {
    let j = null;
    if (e.key === 'ArrowRight') j = (i + 1) % abas.length;
    else if (e.key === 'ArrowLeft') j = (i - 1 + abas.length) % abas.length;
    else if (e.key === 'Home') j = 0;
    else if (e.key === 'End') j = abas.length - 1;
    if (j == null) return;
    e.preventDefault();
    aoAba(abas[j].id);
    requestAnimationFrame(() => raiz.current?.querySelectorAll('button')[j]?.focus());
  };
  return (
    <div ref={raiz} className={`sg sg-desliza t08-abas${marca ? ' com-marca' : ''}`} role="tablist" aria-label="Histórico da viagem">
      {marca ? <span className={`sg-marca${pronto ? ' anda' : ''}`} aria-hidden="true" style={{ width: marca.w, height: marca.h, top: marca.y, transform: `translateX(${marca.x}px)` }} /> : null}
      {abas.map((a, i) => (
        <button key={a.id} type="button" role="tab" aria-selected={aba === a.id} tabIndex={aba === a.id ? 0 : -1} className={aba === a.id ? 'on' : ''}
          onClick={() => aoAba(a.id)} onKeyDown={(e) => tecla(e, i)}>{a.rotulo}</button>
      ))}
    </div>
  );
}

// a troca do histórico no lugar, com opacidade, em 120 (movimento.md, Abas: o conteúdo)
function useTroca(chave) {
  const [estado, setEstado] = useState('aberto');
  const primeira = useRef(true);
  useLayoutEffect(() => {
    if (primeira.current) { primeira.current = false; return undefined; }
    setEstado('fechado');
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setEstado('aberto')));
    return () => cancelAnimationFrame(r);
  }, [chave]);
  return estado;
}

const ESTILO_DO_NUMERO = {
  entregue: { background: 'var(--success)', boxShadow: 'inset 0 0 0 1.5px var(--success)', color: 'var(--primary-foreground)' },
  nao_entregue: { background: 'var(--destructive)', boxShadow: 'inset 0 0 0 1.5px var(--destructive)', color: 'var(--primary-foreground)' },
  proxima: { background: 'var(--surface)', boxShadow: 'inset 0 0 0 1.5px var(--primary)', color: 'var(--foreground)' },
  fora_da_janela: { background: 'var(--surface)', boxShadow: 'inset 0 0 0 1.5px var(--destructive)', color: 'var(--destructive-fg)' },
  pendente: { background: 'var(--surface)', boxShadow: 'inset 0 0 0 1.5px var(--neutral-dot)', color: 'var(--foreground)' },
};

function LinhaDaParada({ p, aoFotos, aoJustificar }) {
  const ne = p.status === 'nao_entregue';
  const fech = fechada(p);
  let real; let cor = 'var(--foreground)';
  if (p.realizado) real = p.realizado;
  else if (p.estimativa) { real = p.estimativa; cor = p.previsto && minutos(p.estimativa) > minutos(p.previsto) ? 'var(--warning-fg)' : 'var(--foreground)'; } else if (fech) { real = MEIA; cor = 'var(--muted-foreground)'; } else { real = 'pendente'; cor = 'var(--muted-foreground)'; }
  const abre = ne ? () => aoJustificar(p.numero) : undefined;
  return (
    <div className={`t08-par${ne ? ' t08-par-clica' : ''}`} role={ne ? 'button' : undefined} tabIndex={ne ? 0 : undefined}
      aria-label={ne ? `Justificar a não-entrega da parada ${p.numero}` : undefined} onClick={abre}
      onKeyDown={ne ? (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) { e.preventDefault(); abre(); } } : undefined}>
      <span className="t08-par-n" style={ESTILO_DO_NUMERO[p.status] || ESTILO_DO_NUMERO.pendente}>{p.numero}</span>
      <span className={`t08-par-nome${p.status === 'proxima' ? ' t08-forte' : ''}`}>{p.local || MEIA}</span>
      <span className="tab-num t08-par-prev">{p.previsto || MEIA}</span>
      <span className="tab-num t08-par-real" style={{ color: cor }}>
        {fech && p.camera ? (
          <button type="button" className="t08-cam" aria-label={`Fotos da parada ${p.numero}`} onClick={(e) => { e.stopPropagation(); aoFotos(p.numero); }}>
            <Icone de={Camera} t={14} />
          </button>
        ) : null}
        <span>{real}</span>
      </span>
    </div>
  );
}

function Paradas({ v, aberta, aoAbrir, aoFotos, aoJustificar }) {
  const dobra = dobraDasParadas(v);
  const nota = notaDasParadas(v);
  const linha = (p) => <LinhaDaParada key={p.numero} p={p} aoFotos={aoFotos} aoJustificar={aoJustificar} />;
  return (
    <>
      <div className="t08-par-cab" aria-hidden="true"><span /><span>Parada</span><span className="t08-dir">Previsto</span><span className="t08-dir">Realizado</span></div>
      {dobra.texto && !aberta ? (
        <div className="t08-par-dobra">
          <Icone de={Check} t={14} />
          <span>{dobra.texto}</span>
          <span className="sp" />
          <button type="button" className="lk t08-lk" onClick={aoAbrir} aria-label={`Ver ${dobra.texto.split(' · ')[0].toLowerCase()}`}>Ver</button>
        </div>
      ) : null}
      {dobra.dobradas.length ? <div className={`recolhe t08-recolhe${aberta ? '' : ' fechado'}`}><div>{dobra.dobradas.map(linha)}</div></div> : null}
      {dobra.abertas.map(linha)}
      {nota ? <span className="hl t08-par-nota">{nota}</span> : null}
    </>
  );
}

// o texto de cada evento (notas do mock, decisão 16), com as pessoas inteiras (P4)
const COR_DO_EVENTO = {
  troca: 'var(--info)', saida_uo: 'var(--neutral-dot)', inicio_entregas: 'var(--info)', pausa: 'var(--neutral-dot)', retomada: 'var(--info)',
  fim_entregas: 'var(--success)', ocorrencia_aberta: 'var(--warning)', chegada_uo: 'var(--success)',
  correcao_km: 'var(--info)', justificativa: 'var(--info)', cancelamento: 'var(--neutral-dot)',
};
const nomeDe = (id) => USUARIOS[id]?.nome ?? PESSOAS[id]?.nome ?? id;
function textoDoEvento(e, v) {
  const local = (n) => (v.paradas || []).find((p) => p.numero === n)?.local;
  switch (e.tipo) {
    case 'troca':
      return [`Troca de ${e.papel || 'auxiliar'} pelo app`, <><PessoaSeg mat={e.de} nome={PESSOAS[e.de]?.nome} /> {SETA} <PessoaSeg mat={e.para} nome={PESSOAS[e.para]?.nome} />{e.onde ? ` · ${e.onde}` : ''}</>];
    case 'saida_uo': return ['Saída da UO', e.onde || null];
    case 'inicio_entregas': return ['Início das entregas', e.parada != null ? `parada ${e.parada}` : null];
    case 'pausa': {
      const p = v.realizado?.pausa;
      const dur = p && p[0] && p[1] ? `${minutos(p[1]) - minutos(p[0])} min` : null;
      return [e.finalidade ? `Pausa pra ${e.finalidade}` : 'Pausa', [e.aberta_pelo ? `aberta pelo ${e.aberta_pelo}` : null, dur].filter(Boolean).join(' · ') || null];
    }
    case 'retomada': return ['Retomada', e.proxima_parada != null ? `próxima ${e.proxima_parada}${local(e.proxima_parada) ? ` · ${local(e.proxima_parada)}` : ''}` : null];
    case 'fim_entregas': return ['Fim das entregas', e.parada != null ? `parada ${e.parada}` : null];
    case 'ocorrencia_aberta': return ['Ocorrência aberta', e.relato || null];
    case 'chegada_uo': return ['Chegada na UO', v.realizado?.encerrada ? `viagem encerrada às ${v.realizado.encerrada}` : null];
    case 'correcao_km': return [`Km realizado: ${numero(e.de, 1)} ${SETA} ${numero(e.para, 1)} km`, [dataCurta(v.dia), nomeDe(e.por), e.justificativa].filter(Boolean).join(' · ')];
    case 'justificativa': return [`Não-entrega justificada · parada ${e.parada}`, [nomeDoMotivo(e.motivo), nomeDe(e.por)].filter(Boolean).join(' · ')];
    case 'cancelamento': return ['Viagem cancelada', [nomeDoMotivo(e.motivo), nomeDe(e.por)].filter(Boolean).join(' · ')];
    default: return [e.tipo, null];
  }
}

function Eventos({ v }) {
  const evs = [...(v.eventos || [])].map((e, i) => ({ e, i })).sort((a, b) => a.e.hora.localeCompare(b.e.hora) || a.i - b.i).map((x) => x.e);
  if (!evs.length) return <span className="hl">{MEIA}</span>;
  return (
    <div className="tl t08-tl">
      {evs.map((e, i) => {
        const [titulo, detalhe] = textoDoEvento(e, v);
        const ult = i === evs.length - 1;
        return (
          <div className="tle" key={`${e.hora}-${e.tipo}-${i}`}>
            <span className="tt2">{e.hora}</span>
            <span className="ax"><i style={{ background: COR_DO_EVENTO[e.tipo] || 'var(--neutral-dot)' }} />{ult ? null : <s />}</span>
            <span className="tlc" style={{ paddingBottom: ult ? 0 : 8 }}>{titulo}{detalhe ? <small>{detalhe}</small> : null}</span>
          </div>
        );
      })}
    </div>
  );
}

// o histórico tem dado? (a viagem sem paradas, eventos e fotos no mock não mostra o cartão: regra 7)
export const temHistorico = (v) => !!((v.paradas && v.paradas.length) || (v.eventos && v.eventos.length) || (v.fotos && v.fotos.length));

export function Historico({ v, aba, aoAba, aoFotos, aoJustificar, celular = false }) {
  const [aberta, setAberta] = useState(false);
  useEffect(() => { setAberta(false); }, [v.id]); // trocar de viagem dobra de novo (D 28/11)
  const estado = useTroca(aba);
  return (
    <div className={`tw t08-hist${celular ? ' t08-hist-solto' : ''}`}>
      <div className="t08-hist-cab">
        <AbasDoHistorico aba={aba} aoAba={aoAba} />
        <span className="sp" />
        <button type="button" className="bt s sm lead" onClick={() => aoFotos(null)}><Icone de={Camera} />Fotos das entregas</button>
      </div>
      <div className={`t08-hist-lista rola so-y cam-troca${aberta ? ' t08-aberta' : ''}`} data-estado={estado} role="tabpanel" aria-label={aba === 'paradas' ? 'Paradas' : 'Eventos'}>
        {aba === 'paradas'
          ? (v.paradas?.length ? <Paradas v={v} aberta={aberta} aoAbrir={() => setAberta(true)} aoFotos={aoFotos} aoJustificar={aoJustificar} /> : <span className="hl">{MEIA}</span>)
          : <Eventos v={v} />}
      </div>
    </div>
  );
}

export { nomeDaUo };

// a lista em cima e o detalhe embaixo, no computador (C-229; 10-responsividade/telas/T08.md, A altura): a página não rola
// enquanto der. O detalhe fica com o que sobra embaixo da lista, de 470 pra cima (a janela do Full HD encolhe ele). Quando a
// lista não cabe inteira com o detalhe em 470 (um dia com muitas viagens), ela rola dentro do cartão com o que sobra, com o
// cabeçalho e a linha do grupo presos (C-214) e a barra embaixo do cabeçalho (C-211), e o detalhe fica em 470. Se nem o
// cabeçalho e três viagens cabem, a página rola, com a lista inteira e o detalhe nos 584 do quadro e o histórico inteiro,
// pra não ficar uma rolagem dentro da outra (P11). O arranjo vai pra página em data-arranjo (inteira, dividida ou
// natural) e a altura da lista em --t08-lista; a conta é refeita quando a janela, a lista ou o detalhe mudam
const DETALHE_MINIMO = 470;
export function DetalheDaViagem({ liga, marcada, paginaDaLista, children }) {
  const ref = useRef(null);
  const [alto, setAlto] = useState(false);
  const daPagina = useRef(null); // a página e a lista da última conta, pra desfazer o arranjo ao sair
  useLayoutEffect(() => {
    const el = ref.current;
    const pagina = liga ? el?.closest('.t08-pagina') : null;
    const lista = pagina?.querySelector(':scope > .t08-lista');
    const tabela = lista?.querySelector('table');
    if (!el || !pagina || !tabela) { setAlto(false); return undefined; }
    daPagina.current = { pagina, lista };
    // a barra da lista que rola tira 12 da largura (no toque não há barra desenhada, P12); na janela mais estreita a tabela,
    // já com o respiro de 8, pode não caber assim: aí a lista não rola por dentro e a página rola, pra nada cortar
    const cabeComBarra = () => {
      const barra = window.matchMedia('(pointer: coarse)').matches ? 0 : parseFloat(getComputedStyle(lista).getPropertyValue('--space-3')) || 0;
      const largura = tabela.style.width;
      tabela.style.width = 'min-content';
      const precisa = tabela.getBoundingClientRect().width;
      tabela.style.width = largura;
      return precisa <= lista.getBoundingClientRect().width - 2 * lista.clientLeft - barra + 0.5;
    };
    const mede = () => {
      const filhos = [...pagina.children];
      const cs = getComputedStyle(pagina);
      const ultimo = filhos[filhos.length - 1];
      const conteudo = ultimo.getBoundingClientRect().bottom + (parseFloat(getComputedStyle(ultimo).marginBottom) || 0)
        - filhos[0].getBoundingClientRect().top + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
      const juntos = pagina.getBoundingClientRect().height - (conteudo - lista.getBoundingClientRect().height - el.getBoundingClientRect().height);
      const inteira = tabela.getBoundingClientRect().height + lista.offsetHeight - lista.clientHeight;
      const linhas = tabela.querySelectorAll('tbody tr:not(.grp)');
      const terceira = linhas[Math.min(2, linhas.length - 1)];
      const minimo = terceira ? terceira.offsetTop + terceira.offsetHeight + lista.offsetHeight - lista.clientHeight : inteira;
      let arranjo = 'natural';
      if (juntos - inteira >= DETALHE_MINIMO - 0.5) arranjo = 'inteira';
      else if (juntos - DETALHE_MINIMO >= minimo && cabeComBarra()) arranjo = 'dividida';
      if (arranjo === 'dividida') pagina.style.setProperty('--t08-lista', `${Math.floor(juntos - DETALHE_MINIMO)}px`);
      else pagina.style.removeProperty('--t08-lista');
      if (pagina.dataset.arranjo !== arranjo) pagina.dataset.arranjo = arranjo;
      setAlto(arranjo === 'natural');
      empurra();
    };
    // a linha do grupo fica presa embaixo do cabeçalho enquanto as viagens dela passam, e a do grupo seguinte empurra ela
    const empurra = () => {
      const celulas = [...tabela.querySelectorAll('tr.grp > td')];
      const dividida = pagina.dataset.arranjo === 'dividida';
      const cab = tabela.tHead ? tabela.tHead.offsetHeight : 0;
      celulas.forEach((td, i) => {
        const tr = td.parentElement;
        const ate = (celulas[i + 1] ? celulas[i + 1].parentElement.offsetTop : tabela.offsetHeight) - tr.offsetHeight;
        const d = dividida ? Math.max(0, Math.min(lista.scrollTop + cab, ate) - tr.offsetTop) : 0;
        td.style.transform = d ? `translateY(${d}px)` : '';
      });
    };
    mede();
    const ro = new ResizeObserver(mede);
    for (const c of [pagina, ...pagina.children, tabela]) ro.observe(c);
    lista.addEventListener('scroll', empurra, { passive: true });
    return () => { ro.disconnect(); lista.removeEventListener('scroll', empurra); };
  });
  // ao sair, a página volta ao arranjo de sempre
  useLayoutEffect(() => () => {
    const d = daPagina.current;
    if (!d) return;
    delete d.pagina.dataset.arranjo;
    d.pagina.style.removeProperty('--t08-lista');
    for (const td of d.lista.querySelectorAll('tr.grp > td')) td.style.transform = '';
  }, []);
  // a viagem marcada fica à vista na lista que rola: embaixo do cabeçalho e da linha do grupo, ou acima do pé do cartão
  useLayoutEffect(() => {
    const d = daPagina.current;
    if (!liga || !d || d.pagina.dataset.arranjo !== 'dividida') return;
    const linha = d.lista.querySelector('tbody tr.sel');
    if (!linha) return;
    const tabela = d.lista.querySelector('table');
    const preso = (tabela.tHead ? tabela.tHead.offsetHeight : 0) + (d.lista.querySelector('tr.grp')?.offsetHeight || 0);
    const l = d.lista.getBoundingClientRect();
    const r = linha.getBoundingClientRect();
    const topo = l.top + d.lista.clientTop + preso;
    const pe = l.top + d.lista.clientTop + d.lista.clientHeight;
    if (r.top < topo) d.lista.scrollTop -= topo - r.top;
    else if (r.bottom > pe) d.lista.scrollTop += r.bottom - pe;
  }, [liga, marcada]);
  // trocar de página leva a lista pro topo, com o cabeçalho à vista (a peça Tabela)
  const paginaAntes = useRef(paginaDaLista);
  useLayoutEffect(() => {
    if (paginaAntes.current === paginaDaLista) return;
    paginaAntes.current = paginaDaLista;
    const d = daPagina.current;
    if (!d) return;
    d.lista.scrollTop = 0;
    d.pagina.scrollTop = 0;
  }, [paginaDaLista]);
  return <div ref={ref} className={`t08-detalhe${alto ? ' t08-detalhe-alto' : ''}`}>{children}</div>;
}
