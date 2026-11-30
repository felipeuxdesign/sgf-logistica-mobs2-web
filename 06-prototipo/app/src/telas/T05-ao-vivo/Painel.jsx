// O painel do Ao vivo (tela.md, Chrome; folha 10, regra 6; C-144, C-145, C-211, C-215, C-216): a UC e a busca numa
// faixa, as abas Por UO e Por rota, a lista em árvore e o rodapé da contagem. Só a lista rola, com a barra dentro do
// painel; a linha do grupo fica presa no topo enquanto os ativos dele passam, com o fio embaixo, e dá lugar à seguinte.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Search, X, ChevronDown, Check, UserCheck, UserX } from 'lucide-react';
import Icone from '../../ds/Icone.jsx';
import Ancorado from '../../ds/Ancorado.jsx';
import { Chip, ConteudoDoFiltro } from '../../ds/Filtros.jsx';
import { Estado, Pedido } from '../../ds/Estados.jsx';
import { useDica } from '../../ds/Dica.jsx';
import { useBloqueio } from './pecas/CamadasDoMapa.jsx';
import { PessoaSeg } from '../../dados/blocos.jsx';
import { COR_DO_ESTADO, estadoDe, cadastro, linhaDeBaixo, nomeDaPessoa } from './dados.js';
import { comSiglas, porExtenso } from '../../ds/Sigla.jsx';

// o chip da UC, o primeiro (C-144), com o X como todo chip preenchido (C-155) e a lista de UCs ancorada nele
export function ChipDaUc({ uc, opcoes, aoMudar, aberto, setAberto }) {
  const ref = useRef(null);
  const f = { id: 'uc', rotulo: 'UC', tipo: 'uc', valor: uc, opcoes };
  return (
    <div style={{ display: 'flex' }}>
      <Chip f={f} aoMudar={(id, v) => aoMudar(v)} aberto={aberto} setAberto={setAberto} refChip={ref} />
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="pop" ajusta rotulo="UC">
        <ConteudoDoFiltro f={f} aoMudar={(id, v) => aoMudar(v)} aoFechar={() => setAberto(false)} />
      </Ancorado>
    </div>
  );
}

function Busca({ valor, aoMudar, placeholder }) {
  return (
    <label className="search t05-busca" style={{ marginTop: 'var(--space-2)' }}>
      <Icone de={Search} />
      <input type="text" placeholder={placeholder} aria-label={porExtenso(placeholder)} value={valor} onChange={(e) => aoMudar(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Escape' && valor) { e.stopPropagation(); aoMudar(''); } }} />
      {valor ? <button type="button" className="t05-busca-x" aria-label="Limpar a busca" onClick={() => aoMudar('')}><Icone de={X} t={14} /></button> : null}
    </label>
  );
}

// as abas Por UO e Por rota (C-03): a linha de 48 do quadro, com o traço que desliza (movimento.md · Abas: 180)
function AbasDoPainel({ aba, aoMudar }) {
  const abas = [{ id: 'uo', rotulo: 'Por UO' }, { id: 'rota', rotulo: 'Por rota' }];
  const raiz = useRef(null);
  const anda = (e, i) => {
    let j = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') j = (i + 1) % 2;
    else if (e.key === 'Home') j = 0;
    else if (e.key === 'End') j = 1;
    if (j == null) return;
    e.preventDefault(); aoMudar(abas[j].id);
    requestAnimationFrame(() => raiz.current?.querySelectorAll('.tab')[j]?.focus());
  };
  return (
    <div ref={raiz} className="ptabs t05-abas" role="tablist" aria-label="Ver os ativos" style={{ height: 48, paddingTop: 1, flex: '0 0 48px' }}>
      {abas.map((a, i) => (
        <button key={a.id} type="button" role="tab" id={`t05-aba-${a.id}`} aria-selected={aba === a.id} aria-controls="t05-lista"
          tabIndex={aba === a.id ? 0 : -1} className={`tab${aba === a.id ? ' on' : ''}`} onClick={() => aoMudar(a.id)} onKeyDown={(e) => anda(e, i)}>{comSiglas(a.rotulo)}</button>
      ))}
      <span className="tabs-traco anda t05-traco" aria-hidden="true" style={{ transform: aba === 'rota' ? 'translateX(calc(100% + var(--space-4)))' : 'none' }} />
    </div>
  );
}

// o ícone do motorista: logado no app ou sem login (não é controle; a dica diz qual)
export function IconeDoMotorista({ logado, t = 16, texto }) {
  const rot = texto || (logado ? 'Funcionário logado no app' : 'Funcionário sem login no app');
  const d = useDica(rot);
  return (
    <span className="lo" role="img" aria-label={logado ? 'Funcionário logado no app' : 'Funcionário sem login no app'} {...d}>
      <Icone de={logado ? UserCheck : UserX} t={t} style={{ color: logado ? 'var(--success)' : 'var(--subtle-foreground)' }} />
    </span>
  );
}

function CaixaDoGrupo({ estado, aoClicar, rotulo }) {
  return (
    <button type="button" role="checkbox" aria-checked={estado === 'todos' ? 'true' : estado === 'alguns' ? 'mixed' : 'false'} aria-label={rotulo}
      className={`ck t05-ck${estado === 'todos' ? ' on' : estado === 'alguns' ? ' pt' : ''}`} onClick={(e) => { e.stopPropagation(); aoClicar(); }}>
      {estado === 'todos' ? <Icone de={Check} t={14} /> : null}
    </button>
  );
}

function LinhaDoAtivo({ a, marcado, on, aoFocar, aoMarcar }) {
  const c = cadastro(a.ativo);
  const estado = estadoDe(a);
  const linha = linhaDeBaixo(a);
  return (
    <div className={`trow t05-linha${on ? ' on' : ''}`} onClick={() => aoFocar(a.ativo)} data-cod={a.ativo}>
      <span className="dot" style={{ background: COR_DO_ESTADO[estado] }} />
      <button type="button" className="t05-linha-alvo" aria-current={on ? 'true' : undefined}
        aria-label={`${a.ativo}, ${c.placa}, ${c.modelo}, ${linha}. Abrir o cartão do ativo`}>
        <b>{a.ativo}</b> | <span className="seg">{c.placa}</span>
        <small><span className="seg">{c.modelo}</span></small>
        <small>{linha}</small>
      </button>
      <IconeDoMotorista logado={a.logado_no_app} />
      <button type="button" role="checkbox" aria-checked={marcado} aria-label={`Mostrar ${a.ativo} no mapa`} className={`ck t05-ck${marcado ? ' on' : ''}`}
        onClick={(e) => { e.stopPropagation(); aoMarcar(a.ativo); }}>
        {marcado ? <Icone de={Check} t={14} /> : null}
      </button>
    </div>
  );
}

// a linha do grupo: a UO (ou a rota, ou o Fora de escala), com a seta que recolhe, a contagem, o número e a caixa
function LinhaDoGrupo({ g, primeiro, recolhido, presa, estadoCaixa, aoRecolher, aoMarcar }) {
  const alta = g.tipo === 'rota';
  return (
    <div className={`tgrp t05-grupo-linha${presa ? ' presa' : ''}`} style={{ ...(primeiro ? { borderTop: 0 } : null), ...(alta ? { height: 64 } : null) }} onClick={aoRecolher}>
      <button type="button" className="t05-seta" aria-expanded={!recolhido} aria-label={`${recolhido ? 'Mostrar' : 'Recolher'} os ativos de ${g.nome}`} onClick={(e) => { e.stopPropagation(); aoRecolher(); }}>
        <Icone de={ChevronDown} className={`seta-recolhe${recolhido ? ' fechado' : ''}`} style={{ color: 'var(--muted-foreground)' }} />
      </button>
      {g.tipo === 'rota' ? (
        <span><b>{g.nome}</b><small>{g.faixa}</small><small><PessoaSeg mat={g.motorista} nome={nomeDaPessoa(g.motorista)} /></small></span>
      ) : (
        <span><b>{g.nome}</b><small>{g.sub}</small></span>
      )}
      <span className="cnt n">{g.n}</span>
      <CaixaDoGrupo estado={estadoCaixa} aoClicar={aoMarcar} rotulo={`Mostrar ${g.tipo === 'uo' ? 'a ' : g.tipo === 'rota' ? 'a rota ' : 'os ativos '}${g.tipo === 'rota' ? g.id : g.nome} no mapa`} />
    </div>
  );
}

// o esqueleto do painel abrindo (T05-06, R8): parado, sem brilho, no formato das linhas
const ESQ = [[[112, 80, 128], [96, 96, 104], [120, 72, 140], [104, 88, 116]], [[88, 80, 128], [112, 96, 104], [96, 72, 140]]];
const ESQ_GRUPO = [[96, 152], [104, 140]];
function Esqueleto() {
  return (
    <div style={{ flex: 1, minHeight: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      {ESQ.map((linhas, gi) => (
        <div key={gi} style={{ display: 'contents' }}>
          <div className="tgrp" style={gi === 0 ? { borderTop: 0 } : undefined}>
            <span className="sk" style={{ width: 16, height: 16 }} />
            <span style={{ display: 'flex', flexDirection: 'column', gap: 6 }}><span className="sk" style={{ width: ESQ_GRUPO[gi][0], height: 12 }} /><span className="sk" style={{ width: ESQ_GRUPO[gi][1], height: 10 }} /></span>
            <span className="sk" style={{ width: 20, height: 16 }} />
            <span className="sk" style={{ width: 16, height: 16 }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: 4 }}>
            {linhas.map(([a, b, c], i) => (
              <div className="trow" key={i}>
                <span className="sk" style={{ width: 12, height: 12, borderRadius: 'var(--radius-full)', marginTop: 3 }} />
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <span className="sk" style={{ width: a, height: 12, marginTop: 3 }} />
                  <span className="sk" style={{ width: b, height: 10, marginTop: 6 }} />
                  <span className="sk" style={{ width: c, height: 10, marginTop: 6, marginBottom: 3 }} />
                </span>
                <span />
                <span className="sk" style={{ width: 16, height: 16 }} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// a lista que rola: as UOs (ou rotas) com os ativos; a linha do grupo presa no topo (C-215)
function Lista({ grupos, frota, marcados, recolhidos, destacados, aoFocar, aoMarcarAtivo, aoMarcarGrupo, aoRecolher, rolagemInicial, aoRolar, chave }) {
  const raiz = useRef(null);
  const [presa, setPresa] = useState(null);
  const [barra, setBarra] = useState(0);
  // qual linha de grupo está presa agora: a do grupo que passa pelo topo (o fio só aparece enquanto presa)
  const confere = () => {
    const el = raiz.current; if (!el) return;
    const t = el.scrollTop;
    let p = null;
    for (const s of el.querySelectorAll(':scope > .t05-grupo')) { if (s.offsetTop < t - 0.5 && s.offsetTop + s.offsetHeight > t) { p = s.dataset.grupo; break; } }
    setPresa(p);
    // a barra do navegador ocupa 12 da largura: o respiro da direita cede o mesmo, e a caixa fica no lugar do quadro (C-211)
    setBarra(el.offsetWidth - el.clientWidth);
  };
  useLayoutEffect(() => {
    const el = raiz.current; if (!el) return;
    if (rolagemInicial != null) el.scrollTop = rolagemInicial === 'fim' ? el.scrollHeight : rolagemInicial;
    confere();
  }, [chave]); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => { confere(); });
  useEffect(() => {
    const el = raiz.current; if (!el) return undefined;
    const ro = new ResizeObserver(() => confere()); ro.observe(el);
    return () => ro.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div ref={raiz} id="t05-lista" role="tabpanel" className="t05-lista rola so-y" style={{ '--t05-barra': `${barra}px` }}
      onScroll={() => { confere(); aoRolar?.(raiz.current.scrollTop); }}>
      {grupos.map((g, gi) => {
        const nMarcados = g.ativos.filter((c) => marcados.has(c)).length;
        const estadoCaixa = nMarcados === 0 ? 'nenhum' : nMarcados === g.ativos.length ? 'todos' : 'alguns';
        const recolhido = recolhidos.has(g.id);
        const visiveis = g.visiveis || g.ativos;
        return (
          <div key={g.id} className="t05-grupo" data-grupo={g.id}>
            <LinhaDoGrupo g={g} primeiro={gi === 0} recolhido={recolhido} presa={presa === g.id} estadoCaixa={estadoCaixa}
              aoRecolher={() => aoRecolher(g.id)} aoMarcar={() => aoMarcarGrupo(g, estadoCaixa)} />
            <div className={`recolhe${recolhido ? ' fechado' : ''}`} aria-hidden={recolhido || undefined}>
              <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: 4 }}>
                {visiveis.map((c) => {
                  const a = frota.porCod[c];
                  if (!a) return null;
                  return <LinhaDoAtivo key={c} a={a} marcado={marcados.has(c)} on={destacados.has(c)} aoFocar={aoFocar} aoMarcar={aoMarcarAtivo} />;
                })}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// o painel inteiro; no celular, o mesmo conteúdo vai dentro da folha de baixo
export default function Painel({
  celular, uc, ucs, aoMudarUc, chipAberto, setChipAberto, busca, aoBuscar, aba, aoMudarAba, abrindo,
  grupos, frota, marcados, recolhidos, destacados, aoFocar, aoMarcarAtivo, aoMarcarGrupo, aoRecolher,
  rolagemInicial, chaveRolagem, contagem, total, aoLimpar, semResultado, aoLimparBusca,
}) {
  const dicaLimpar = useBloqueio('Nada no mapa ainda');
  const placeholder = aba === 'rota' ? 'Buscar rota, código ou ativo' : 'Buscar UO, ativo ou funcionário';
  let lista;
  if (!uc) {
    lista = (
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        <Pedido falta="uc" texto="O painel mostra as unidades organizacionais e os ativos da unidade de controle escolhida." aoEscolher={() => setChipAberto(true)} />
      </div>
    );
  } else if (abrindo) {
    lista = <Esqueleto />;
  } else if (semResultado) {
    lista = (
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        <Estado titulo={aba === 'rota' ? `Nenhuma rota com “${busca}”` : `Nenhum ativo com “${busca}”`}
          texto={aba === 'rota' ? 'A busca olha o código e o nome da rota e os ativos dela. Limpe pra ver todas.' : `A busca olha a unidade organizacional, o código, a placa, o modelo, o funcionário e a matrícula. Limpe pra ver os ${total}.`}
          acoes={[{ rotulo: 'Limpar busca', aoClicar: aoLimparBusca }]} />
      </div>
    );
  } else {
    lista = (
      <Lista grupos={grupos} frota={frota} marcados={marcados} recolhidos={recolhidos} destacados={destacados} aoFocar={aoFocar}
        aoMarcarAtivo={aoMarcarAtivo} aoMarcarGrupo={aoMarcarGrupo} aoRecolher={aoRecolher} rolagemInicial={rolagemInicial} chave={chaveRolagem} />
    );
  }
  const vazio = contagem === 0;
  return (
    <div className={`mtree t05-painel${celular ? ' t05-painel-mob' : ''}`} aria-busy={abrindo || undefined}>
      <div className="t05-cabeca">
        <ChipDaUc uc={uc} opcoes={ucs} aoMudar={aoMudarUc} aberto={chipAberto} setAberto={setChipAberto} />
        <Busca valor={busca} aoMudar={aoBuscar} placeholder={placeholder} />
      </div>
      <AbasDoPainel aba={aba} aoMudar={aoMudarAba} />
      {lista}
      <div className="t05-rodape">
        {abrindo ? <span className="sk" style={{ width: 132, height: 12 }} /> : (
          <span><b>{contagem}</b>{uc ? ` de ${total} ativos no mapa` : (contagem === 1 ? ' ativo no mapa' : ' ativos no mapa')}</span>
        )}
        <button type="button" className={`bt g sm${vazio ? ' ds' : ''}`} aria-disabled={vazio || undefined} {...(vazio ? dicaLimpar : { onClick: aoLimpar })}>Limpar</button>
      </div>
    </div>
  );
}
