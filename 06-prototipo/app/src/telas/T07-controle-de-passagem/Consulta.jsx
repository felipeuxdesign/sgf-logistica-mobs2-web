// A aba Consulta por ponto (R1 a R12): o painel de 320 com a consulta em cima e as passagens embaixo, ao lado do mapa.
// É consulta, não filtro: nada roda antes do Aplicar (R1). O painel rola por dentro, com o título preso (R7, C-211, C-216);
// o rodapé com Limpar e Aplicar fica preso embaixo da área que rola. No celular, o mapa em cima e o painel numa folha de
// baixo, com a alça (17); a passagem escolhida sobe como folha.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Milestone, Search, ChevronDown, ChevronUp, MapPin, Minus, Plus, Star, X, Pencil, Download, LoaderCircle, CircleX, SearchX, ListFilter, Monitor } from 'lucide-react';
import Icone from '../../ds/Icone.jsx';
import Ancorado from '../../ds/Ancorado.jsx';
import { useDica } from '../../ds/Dica.jsx';
import { Campo, CampoData, CampoHora, CampoEscolha } from '../../ds/Campos.jsx';
import { Estado } from '../../ds/Estados.jsx';
import { FolhaDeBaixo } from '../../ds/Camadas.jsx';
import { usePresenca } from '../../ds/presenca.js';
import { MOCK } from '../../dados/mock.js';
import { numero, bate, NB } from '../../dados/formatos.js';
import { PessoaSeg } from '../../dados/blocos.jsx';
import MapaDaConsulta from './pecas/MapaDaConsulta.jsx';
import { obstaculosDaLinha, enquadre } from '../../mapa/Mapa.jsx';
import { CartaoDaPassagem, FolhaDaPassagem, PopupDoInstante, FolhaDoInstante } from './pecas/Passagem.jsx';
import {
  RAIO, ativoDe, nomeDaUo, nomeDaPessoa, textoDoPeriodo, textoDoRaio, textoDaCoordenada, passagensDa, resumoDasPassagens,
  contaPassagens, horaNaLinha, tempoNoRaio, dentroHa, corDaSerie, pinosDas, trajetosDas, trechoDa, textoDoFavorito, listaDaUo,
  nomeNaLista, contaLocais, ENDERECOS, naBase, raioNaBase, umDia, marcasDa, rodelasDaPassagem, larguraDaPilula,
} from './dados.js';

const limita = (m) => Math.min(RAIO.maximo_m, Math.max(RAIO.minimo_m, m));

// ---------- os campos da consulta ----------

// o local de consulta: digitar procura nos endereços que o mock conhece e abre a lista presa no campo; escolher marca o
// ponto (P-13: sem serviço de fora). O que o mock não tem não acha nada, e o mapa continua valendo
function BuscaDeEndereco({ local, aoEscolher, celular }) {
  const [texto, setTexto] = useState(local?.texto || '');
  const [foco, setFoco] = useState(false);
  const [aberto, setAberto] = useState(false);
  const [kb, setKb] = useState(0);
  const ref = useRef(null);
  useEffect(() => { setTexto(local?.texto || ''); }, [local?.texto]);
  const achados = useMemo(() => (texto.trim().length >= 2 ? ENDERECOS.filter((e) => bate(`${e.texto} ${e.sub}`, texto)).slice(0, 8) : []), [texto]);
  const escolhe = (e) => { setTexto(e.texto); setAberto(false); aoEscolher(e); };
  const tecla = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setAberto(true); setKb((k) => Math.min(k + 1, achados.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setKb((k) => Math.max(k - 1, 0)); }
    else if (e.key === 'Enter' && aberto && achados[kb]) { e.preventDefault(); escolhe(achados[kb]); }
    else if (e.key === 'Escape') { setAberto(false); }
  };
  return (
    <Campo rotulo="Local de consulta" obrigatorio ajuda={null}>
      <div ref={ref} className={`in${foco ? ' fc' : ''}`}>
        <Icone de={Search} />
        <input type="text" className="in-campo-texto" value={texto} placeholder="Buscar endereço" aria-label="Local de consulta" aria-required="true"
          aria-autocomplete="list" aria-expanded={aberto} role="combobox"
          onFocus={() => setFoco(true)} onBlur={() => setFoco(false)} onKeyDown={tecla}
          onChange={(e) => { setTexto(e.target.value); setKb(0); setAberto(e.target.value.trim().length >= 2); }} />
      </div>
      {local?.ponto ? (
        <span style={{ display: 'flex' }}><span className="tgx inf"><Icone de={MapPin} t={14} />{textoDaCoordenada(local.ponto)}</span></span>
      ) : null}
      <span className="hl">Ou clique no mapa; o ponto e a borda arrastam.</span>
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="lb t07-lb" largura={ref.current?.offsetWidth} role="listbox" rotulo="Endereços" focoInicial={false}>
        {achados.length ? (
          <div style={{ padding: 'var(--space-1) 0' }}>
            {achados.map((e, i) => (
              <div key={e.texto} role="option" aria-selected={i === kb} className={`li two${i === kb ? ' t07-kb' : ''}`}
                onMouseDown={(ev) => ev.preventDefault()} onClick={() => escolhe(e)} onMouseEnter={() => setKb(i)}>
                <span className="zlt"><span>{e.texto}</span><small>{e.sub}</small></span>
              </div>
            ))}
          </div>
        ) : (
          <div className="le">{`Nenhum endereço com “${texto.trim()}”. ${celular ? 'Toque' : 'Clique'} no mapa pra marcar o local.`}</div>
        )}
      </Ancorado>
    </Campo>
  );
}

// a lista do local salvo (T07-07): os da UO escolhida, separados por tipo, com o raio, e a contagem no pé; só os ativos.
// No computador e no tablet, presa no campo; no celular, numa folha de baixo, com o pé de que gerenciar fica no computador
function ListaDeLocais({ grupos, uo, aoEscolher }) {
  const n = grupos.reduce((s, g) => s + g.itens.length, 0);
  return (
    <>
      {grupos.map((g) => (
        <div key={g.id} role="group" aria-label={g.rotulo}>
          <div className="zgh">{g.rotulo}</div>
          {g.itens.map((l) => (
            <div key={l.id} role="option" aria-selected="false" tabIndex={0} className="li two"
              onClick={() => aoEscolher(l)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aoEscolher(l); } }}>
              <span className="zlt"><span>{nomeNaLista(l)}</span><small>{`raio de ${textoDoRaio(l.raio_m)}`}</small></span>
            </div>
          ))}
        </div>
      ))}
      <div style={{ height: 4 }} />
      <div className="lf">{contaLocais(n, uo)}</div>
    </>
  );
}
function CampoLocalSalvo({ locais, uo, valor, aoEscolher, aoGerenciar, celular, abertoNoInicio }) {
  const [aberto, setAberto] = useState(!!abertoNoInicio);
  const ref = useRef(null);
  const [larg, setLarg] = useState(null);
  useLayoutEffect(() => { const w = ref.current?.offsetWidth; if (w && w !== larg) setLarg(w); });
  const grupos = listaDaUo(locais, uo);
  const escolhe = (l) => { setAberto(false); aoEscolher(l); };
  return (
    <div className="f t07-campo-local" style={{ width: '100%', position: 'relative' }}>
      <span className="fh">
        Ou usar local salvo
        {celular ? null : (<><span style={{ flex: 1 }} /><button type="button" className="lk t07-lk" onClick={aoGerenciar}>Gerenciar locais salvos</button></>)}
      </span>
      <div ref={ref} className={`in in-campo${aberto && !celular ? ' fc' : ''}`}>
        <button type="button" className="in-rot" aria-haspopup="listbox" aria-expanded={aberto} onClick={() => setAberto((v) => !v)}>
          {valor ? <span>{valor}</span> : <span><span className="pl">Escolher um local salvo</span></span>}
        </button>
        <Icone de={aberto && !celular ? ChevronUp : ChevronDown} />
      </div>
      {celular ? (
        <FolhaDeBaixo aberta={aberto} aoFechar={() => setAberto(false)} titulo={`Locais salvos do ${nomeDaUo(uo)}`} classe="t07-folha-locais">
          {grupos.map((g, gi) => (
            <div key={g.id} role="group" aria-label={g.rotulo} style={{ display: 'contents' }}>
              <span className="mgh" style={{ padding: gi ? '8px 0 0' : 0 }}>{g.rotulo}</span>
              {g.itens.map((l) => (
                <button key={l.id} type="button" className="t07-local-cel" onClick={() => escolhe(l)}>
                  <span className="t07-local-cel-n">{nomeNaLista(l)}</span>
                  <span className="hl">{`raio de ${textoDoRaio(l.raio_m)}`}</span>
                </button>
              ))}
            </div>
          ))}
          <span className="dsk"><Icone de={Monitor} /><span>Gerenciar e importar locais fica no computador</span></span>
        </FolhaDeBaixo>
      ) : (
        <Ancorado alvo={ref} aberto={aberto && !!larg} aoFechar={() => setAberto(false)} className="lb t07-lb" largura={larg} role="listbox" rotulo="Locais salvos">
          <ListaDeLocais grupos={grupos} uo={uo} aoEscolher={escolhe} />
        </Ancorado>
      )}
    </div>
  );
}

// o raio: o menos e o mais andam 50 m (D 28/11); digitar muda o raio, e fora de 50 a 5.000 a borda vai pra erro ao sair
// do campo; o número cresce com o texto (o campo é do tamanho do que se digitou, como o quadro, e o "m" fica colado)
function CampoRaio({ valor, aoMudar }) {
  const [txt, setTxt] = useState(null);
  const [erro, setErro] = useState(false);
  const noMin = valor <= RAIO.minimo_m; const noMax = valor >= RAIO.maximo_m;
  const dMenos = useDica(noMin ? 'Entre 50 e 5.000 metros.' : 'Diminuir');
  const dMais = useDica(noMax ? 'Entre 50 e 5.000 metros.' : 'Aumentar');
  const mostra = txt ?? numero(valor);
  const sai = () => {
    if (txt == null) return;
    const n = Number(String(txt).replace(/\D/g, ''));
    if (!txt.trim() || Number.isNaN(n) || n < RAIO.minimo_m || n > RAIO.maximo_m) { setErro(true); if (!Number.isNaN(n) && txt.trim()) aoMudar(limita(n)); }
    else { setErro(false); aoMudar(n); }
    setTxt(null);
  };
  return (
    <div className="f" style={{ width: '100%' }}>
      <span className="fh">Raio de detecção<span className="rq">*</span></span>
      <div className={`stp t07-stp${erro ? ' t07-er' : ''}`} style={{ width: '100%' }}>
        <button type="button" aria-label="Diminuir" aria-disabled={noMin || undefined} className={noMin ? 'ds' : ''}
          onClick={() => { if (!noMin) { setErro(false); aoMudar(limita(valor - 50)); } }} {...dMenos}><Icone de={Minus} /></button>
        <span className="v">
          <span className="t07-raio-num">
            <span aria-hidden="true">{mostra || NB}</span>
            <input type="text" inputMode="numeric" size={1} aria-label="Raio de detecção, em metros" value={mostra} aria-invalid={erro || undefined}
              onChange={(e) => { const s = e.target.value.replace(/[^\d.]/g, ''); setTxt(s); const n = Number(s.replace(/\D/g, '')); if (n >= RAIO.minimo_m && n <= RAIO.maximo_m) { setErro(false); aoMudar(n); } }}
              onBlur={sai} onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); if (e.key === 'ArrowUp') { e.preventDefault(); aoMudar(limita(valor + 10)); } if (e.key === 'ArrowDown') { e.preventDefault(); aoMudar(limita(valor - 10)); } }} />
          </span>
          <i>m</i>
        </span>
        <button type="button" aria-label="Aumentar" aria-disabled={noMax || undefined} className={noMax ? 'ds' : ''}
          onClick={() => { if (!noMax) { setErro(false); aoMudar(limita(valor + 50)); } }} {...dMais}><Icone de={Plus} /></button>
      </div>
      {erro ? <span className="hl er" role="alert"><Icone de={CircleX} t={14} />Entre 50 e 5.000 metros.</span>
        : <span className="hl">Entre 50 e 5.000 metros. O círculo no mapa acompanha.</span>}
    </div>
  );
}

// a hora opcional: a peça comum, com o exemplo do dia inteiro no lugar vazio (00:00 e 23:59, como o quadro)
function HoraOpcional({ rotulo, valor, aoMudar, exemplo }) {
  const ref = useRef(null);
  useLayoutEffect(() => { const i = ref.current?.querySelector('input'); if (i && i.placeholder !== exemplo) i.placeholder = exemplo; });
  return (
    <div ref={ref} style={{ display: 'contents' }}>
      <CampoHora rotulo={<>{rotulo}<span style={{ fontWeight: 400 }}>(opcional)</span></>} valor={valor || null} aoMudar={(v) => aoMudar(v || null)} />
    </div>
  );
}

// os favoritos, no fim da consulta (R9, C-167): o nome, o mais (Salvar favorito) e as etiquetas; tocar repete a consulta,
// o x apaga
function Etiqueta({ f, marcada, aoUsar, aoApagar }) {
  return (
    <span className={`chip t07-fav${marcada ? ' on' : ''}`} role="group" aria-label={textoDoFavorito(f)} style={{ maxWidth: '100%' }}>
      <button type="button" className="t07-fav-rot" aria-pressed={marcada} onClick={aoUsar}>
        <Icone de={Star} t={14} /><span className="t07-fav-txt">{textoDoFavorito(f)}</span>
      </button>
      <button type="button" className="t07-fav-x" aria-label={`Excluir o favorito ${f.nome}`} onClick={aoApagar}><Icone de={X} t={14} /></button>
    </span>
  );
}
function Favoritos({ favoritos, marcado, nome, aoNome, podeSalvar, aoSalvar, aoUsar, aoApagar, celular }) {
  const [foco, setFoco] = useState(false);
  const dica = useDica(podeSalvar ? 'Salvar favorito' : 'Marque o ponto primeiro');
  return (
    <div className="f" style={{ width: '100%' }}>
      <span className="fh">Favoritos</span>
      <div className="t07-fav-linha" style={{ display: 'flex', gap: 'var(--space-2)' }}>
        <div className={`in${foco ? ' fc' : ''}`} style={{ flex: 1 }}>
          <input type="text" className="in-campo-texto" value={nome} placeholder="Nome do favorito" aria-label="Nome do favorito" maxLength={60}
            onFocus={() => setFoco(true)} onBlur={() => setFoco(false)} onChange={(e) => aoNome(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && podeSalvar) aoSalvar(); }} />
        </div>
        <button type="button" className={`bt s io${podeSalvar ? ' ' : ' ds'}`} aria-label="Salvar favorito" aria-disabled={podeSalvar ? undefined : 'true'}
          onClick={() => { if (podeSalvar) aoSalvar(); }} {...dica}><Icone de={Plus} /></button>
      </div>
      <span className="hl">Salva o ponto e o raio atuais pra repetir a consulta depois.</span>
      {favoritos.length ? (
        <div className="t07-favs" style={{ display: 'flex', flexWrap: 'wrap', gap: celular ? '12px 6px' : '6px' }}>
          {favoritos.map((f) => <Etiqueta key={f.nome} f={f} marcada={marcado === f.nome} aoUsar={() => aoUsar(f)} aoApagar={() => aoApagar(f)} />)}
        </div>
      ) : null}
    </div>
  );
}

// ---------- os blocos do painel ----------

function Cabecalho({ selo }) {
  return (
    <div className="t07-cab">
      <Icone de={Milestone} style={{ color: 'var(--muted-foreground)' }} />
      <b className="t07-cab-t">Ponto de controle</b>
      <span style={{ flex: 1 }} />
      {selo === 'pronto' ? <span className="tgx suc"><i />Pronto</span> : selo === 'falta' ? <span className="tgx wrn">Defina o ponto</span> : null}
    </div>
  );
}

function Pe({ editando, podeAplicar, porque, aplicando, aoLimpar, aoCancelar, aoAplicar, semUc, celular }) {
  const dicaA = useDica(porque || '');
  const dicaL = useDica(semUc ? 'Escolha a unidade de controle primeiro' : '');
  const mbt = celular ? ' mbt' : '';
  const bloqueado = !podeAplicar || semUc;
  return (
    <div className="t07-pe">
      {editando ? <button type="button" className={`bt s${mbt}`} style={{ flex: 1 }} onClick={aoCancelar}>Cancelar</button>
        : (
          <button type="button" className={`bt ${semUc ? 'g ds' : 's'}${mbt}`} style={{ flex: 1 }} aria-disabled={semUc ? 'true' : undefined}
            onClick={() => { if (!semUc) aoLimpar(); }} {...(semUc ? dicaL : {})}>Limpar</button>
        )}
      <button type="button" className={`bt p lead${bloqueado ? ' ds' : ''}${mbt}`} style={{ flex: 1 }} aria-disabled={bloqueado || aplicando ? 'true' : undefined}
        aria-busy={aplicando || undefined} onClick={() => { if (!bloqueado && !aplicando) aoAplicar(); }} {...(bloqueado ? dicaA : {})}>
        {aplicando ? <Icone de={LoaderCircle} className="spinner" /> : <Icone de={Search} />}Aplicar
      </button>
    </div>
  );
}

function Resumo({ c, aoEditar }) {
  return (
    <div className="t07-resumo">
      <div className="t07-linha16"><span className="fh">Consulta</span><button type="button" style={{ marginRight: -10 }} className="bt g sm" onClick={aoEditar}><Icone de={Pencil} />Editar</button></div>
      <b className="t07-resumo-t">{c.local.texto || textoDaCoordenada(c.local.ponto)}</b>
      <span className="hl">{`raio ${textoDoRaio(c.raio)} · ${nomeDaUo(c.uo)}`}</span>
      <span className="hl tab-num">{textoDoPeriodo(c)}</span>
    </div>
  );
}

function CabecaDaLista({ n, subtitulo, apagada, aoExportar }) {
  const dica = useDica(apagada ? 'Aplique pra atualizar a lista' : '');
  return (
    <div className="t07-lista-cab">
      <div className="t07-linha16">
        <span className="fh">{contaPassagens(n)}</span>
        <button type="button" style={{ marginRight: -10 }} className={`bt g sm${apagada ? ' ds' : ''}`} aria-disabled={apagada ? 'true' : undefined}
          onClick={() => { if (!apagada) aoExportar(); }} {...(apagada ? dica : {})}><Icone de={Download} />Exportar</button>
      </div>
      <span className="hl">{subtitulo}</span>
    </div>
  );
}

function Linha({ p, c, marcada, apagada, aoAbrir }) {
  const a = ativoDe(p.ativo);
  return (
    <div className={`pq2 t07-linha${marcada ? ' on' : ''}`} role={apagada ? undefined : 'button'} tabIndex={apagada ? -1 : 0} aria-pressed={apagada ? undefined : marcada}
      onClick={apagada ? undefined : aoAbrir} onKeyDown={apagada ? undefined : (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aoAbrir(); } }}>
      <span className="dot" style={{ background: corDaSerie(p.serie) }} />
      <span>
        <b style={{ fontWeight: 600 }}>{p.ativo}</b> | <span className="seg">{a?.placa}</span>
        <small><span className="seg">{a ? `${a.modelo} - ${a.ano}` : ''}</span></small>
        <small><PessoaSeg mat={p.motorista} nome={nomeDaPessoa(p.motorista)} /></small>
      </span>
      <span className="t07-linha-h">
        {horaNaLinha(p.entrada, c)} →{p.saida ? ` ${horaNaLinha(p.saida, c)}` : null}
        {p.saida ? null : <> <span className="t07-agora">agora</span></>}
        <small>{p.dentro_agora ? dentroHa(p.tempo_no_raio_s) : tempoNoRaio(p.tempo_no_raio_s)}</small>
      </span>
    </div>
  );
}

function Lista({ lista, c, aberta, apagada, aoAbrir }) {
  return (
    <div className="t07-lista" style={apagada ? { opacity: 0.4 } : undefined} aria-hidden={apagada || undefined}>
      {lista.map((p) => <Linha key={p.n} p={p} c={c} marcada={aberta === p.n} apagada={apagada} aoAbrir={() => aoAbrir(p.n)} />)}
    </div>
  );
}

// ---------- o painel inteiro: o mesmo no computador, no tablet e na folha do celular ----------
function Painel({ s, d, uc, celular, aoGerenciar, aoExportar, aoEscolherUc, rolar, localAberto }) {
  const rola = useRef(null);
  const f = s.form;
  const semUc = !uc;
  const editando = s.modo === 'form' && !!s.aplicada;
  const lista = useMemo(() => passagensDa(s.aplicada), [s.aplicada]);
  // o que falta pro Aplicar (P7): o ponto; a data final antes da inicial
  const porque = !f.local?.ponto ? 'Marque o ponto no mapa' : !f.di || !f.df ? 'Escolha as datas' : f.df < f.di ? 'A data final vem depois da inicial' : (umDia(f) && f.hi && f.hf && f.hf < f.hi) ? 'A hora final vem depois da inicial' : null;
  useLayoutEffect(() => {
    if (rolar === 'fim' && rola.current) rola.current.scrollTop = rola.current.scrollHeight;
  }, [rolar]);
  // o campo UO da consulta fica só com as UOs com operação: a consulta é do dado (as de exemplo são só dos chips)
  const uos = MOCK.base.uos.filter((u) => u.uc === uc).map((u) => ({ valor: u.id, rotulo: u.nome }));
  const comLista = editando;
  return (
    <>
      {s.modo === 'form' || semUc ? <Cabecalho selo={semUc ? null : f.local?.ponto ? 'pronto' : 'falta'} /> : null}
      <div ref={rola} className={`rola so-y com-respiro t07-rola${comLista ? ' t07-com-lista' : ''}`}>
        {semUc ? (
          <div className="t07-pedido">
            <Estado icone={ListFilter} titulo="Escolha a unidade de controle" texto="A consulta usa as unidades organizacionais e os locais salvos da unidade de controle escolhida."
              acoes={[{ rotulo: 'Escolher a unidade de controle', aoClicar: aoEscolherUc }]} />
          </div>
        ) : s.modo === 'form' ? (
          <div className="t07-corpo">
            <CampoEscolha rotulo="UO" obrigatorio valor={f.uo} opcoes={uos} aoMudar={(v) => d({ t: 'uo', uo: v })} />
            <BuscaDeEndereco local={f.local} celular={celular} aoEscolher={(e) => d({ t: 'marcar', ponto: e.ponto, texto: e.texto, origem: 'busca' })} />
            <CampoLocalSalvo locais={s.locais} uo={f.uo} celular={celular} abertoNoInicio={localAberto}
              valor={f.local?.origem === 'salvo' ? f.local.texto : null} aoGerenciar={aoGerenciar}
              aoEscolher={(l) => d({ t: 'local', local: l })} />
            <CampoRaio valor={f.raio} aoMudar={(m) => d({ t: 'raio', raio: m, fim: true })} />
            <div className="t07-grade2">
              <CampoData rotulo="Data inicial" obrigatorio valor={f.di} aoMudar={(v) => d({ t: 'campo', k: 'di', v })} />
              <CampoData rotulo="Data final" obrigatorio valor={f.df} aoMudar={(v) => d({ t: 'campo', k: 'df', v })}
                erro={f.di && f.df && f.df < f.di ? 'A data final vem depois da inicial' : null} />
            </div>
            <div className="t07-grade2">
              <HoraOpcional rotulo="Hora início" valor={f.hi} exemplo="00:00" aoMudar={(v) => d({ t: 'campo', k: 'hi', v })} />
              <HoraOpcional rotulo="Hora fim" valor={f.hf} exemplo="23:59" aoMudar={(v) => d({ t: 'campo', k: 'hf', v })} />
            </div>
            <Favoritos favoritos={s.favoritos} marcado={s.favMarcado} nome={s.nomeFav} celular={celular}
              aoNome={(v) => d({ t: 'nomeFav', v })} podeSalvar={!!f.local?.ponto} aoSalvar={() => d({ t: 'salvarFav' })}
              aoUsar={(fav) => d({ t: 'usarFav', fav })} aoApagar={(fav) => d({ t: 'apagarFav', fav })} />
          </div>
        ) : (
          <>
            <Resumo c={s.aplicada} aoEditar={() => d({ t: 'editar' })} />
            {lista.length ? (
              <>
                <CabecaDaLista n={lista.length} subtitulo={resumoDasPassagens(lista)} aoExportar={aoExportar} />
                <Lista lista={lista} c={s.aplicada} aberta={s.aberta} aoAbrir={(n) => d({ t: 'abrir', n })} />
              </>
            ) : (
              <Estado icone={SearchX} titulo="Ninguém passou no raio" classe="t07-vazio"
                texto={`Nenhum ativo da ${nomeDaUo(s.aplicada.uo)} passou no período. Em Editar, mude o período, o raio ou o${NB}local.`} />
            )}
          </>
        )}
        {semUc || s.modo === 'form' ? (
          <Pe editando={editando} podeAplicar={!porque} porque={porque} aplicando={s.aplicando} semUc={semUc} celular={celular}
            aoLimpar={() => d({ t: 'limpar' })} aoCancelar={() => d({ t: 'cancelar' })} aoAplicar={() => d({ t: 'aplicar' })} />
        ) : null}
        {editando && lista.length ? (
          <>
            <CabecaDaLista n={lista.length} subtitulo="Ainda da consulta anterior" apagada aoExportar={() => {}} />
            <Lista lista={lista} c={s.aplicada} aberta={null} apagada aoAbrir={() => {}} />
          </>
        ) : null}
      </div>
    </>
  );
}

// a folha do celular: a alça sobe e desce entre as três alturas (D 28/11): baixa (a alça e o título), a do quadro (400) e
// alta (520, a do T07-05); o resto do painel é o mesmo
const ALTURAS = [112, 400, 520];
function FolhaDaConsulta({ altura, aoAltura, children }) {
  const alvo = typeof document !== 'undefined' ? document.getElementById('tela') : null;
  const arrasto = useRef(null);
  const pres = usePresenca(true);
  if (!alvo) return null;
  const solta = (dy) => {
    const atual = ALTURAS.indexOf(altura);
    if (dy < -24) aoAltura(ALTURAS[Math.min(ALTURAS.length - 1, atual + 1)]);
    else if (dy > 24) aoAltura(ALTURAS[Math.max(0, atual - 1)]);
  };
  return createPortal(
    <div ref={pres.ref} className="msh t07-folha-consulta" role="dialog" aria-label="Consulta e passagens" style={{ height: altura }}>
      <button type="button" className="hdl t07-alca-folha" aria-label={altura === ALTURAS[ALTURAS.length - 1] ? 'Baixar a folha' : 'Subir a folha'}
        onPointerDown={(e) => { arrasto.current = e.clientY; }} onPointerUp={(e) => { if (arrasto.current != null) { const dy = e.clientY - arrasto.current; arrasto.current = null; if (Math.abs(dy) > 24) solta(dy); } }}
        onClick={(e) => { if (e.detail === 0 || arrasto.current == null) { const i = ALTURAS.indexOf(altura); aoAltura(ALTURAS[(i + 1) % ALTURAS.length]); } }}>
        <i />
      </button>
      <div style={{ flex: 1, minHeight: 0, overflow: 'hidden' }}>
        <div className="mtree t07-painel t07-painel-cel">{children}</div>
      </div>
    </div>,
    alvo,
  );
}

// ---------- a aba ----------
export default function ConsultaPorPonto({ s, d, uc, faixa, camera, refMapa, daRef, aoGerenciar, aoExportar, aoEscolherUc, aoReplay, aoViagem }) {
  const celular = faixa === 'mob';
  const semUc = !uc;
  const f = s.form;
  const editando = s.modo === 'form' && !!s.aplicada;
  const lista = useMemo(() => passagensDa(s.aplicada), [s.aplicada]);
  const mostraResultado = !!s.aplicada && lista.length > 0;
  const aberta = s.aberta != null ? lista.find((p) => p.n === s.aberta) || null : null;
  const trecho = useMemo(() => trechoDa(aberta), [aberta]);
  const [zoom, setZoom] = useState(camera?.z || 1);
  // com o popup do instante aberto, a tela redesenha quando a câmera anda, pro popup seguir a rodela
  const [, setCamInstante] = useState('');
  const [menuPino, setMenuPino] = useState(null);
  const refMenu = useRef(null);
  const [altura, setAltura] = useState(daRef.alturaFolha || 400);

  // o que o mapa mostra: as UOs da UC; o ponto do formulário (ou o da consulta aplicada, no resumo)
  const uos = semUc ? [] : MOCK.base.uos.filter((u) => u.uc === uc).map((u) => ({ ...u, base: naBase(u.ponto) }));
  const pontoNoMapa = semUc ? null : (s.modo === 'form' ? f.local?.ponto : s.aplicada?.local?.ponto) || null;
  const raioNoMapa = s.modo === 'form' ? f.raio : s.aplicada?.raio;
  const trajetos = useMemo(() => (mostraResultado ? trajetosDas(lista) : []), [mostraResultado, lista]);
  const pinos = useMemo(() => (mostraResultado ? pinosDas(lista, s.aplicada) : []), [mostraResultado, lista, s.aplicada]);
  const centro = pontoNoMapa ? naBase(pontoNoMapa) : null;
  const marcas = useMemo(() => marcasDa(aberta, trecho, centro, raioNoMapa, zoom), [aberta, trecho, centro?.[0], centro?.[1], raioNoMapa, zoom]); // eslint-disable-line react-hooks/exhaustive-deps
  const rodelas = useMemo(() => rodelasDaPassagem(trecho, marcas, centro, raioNoMapa, zoom), [trecho, marcas, centro?.[0], centro?.[1], raioNoMapa, zoom]); // eslint-disable-line react-hooks/exhaustive-deps
  const rodela = s.rodela != null ? rodelas.find((r) => r.k === s.rodela) || null : null;

  // o Esc fecha o que está aberto no mapa, um por vez, como os cartões do Replay e da Gestão de viagens: primeiro o
  // popup da rodela, depois o card da passagem. Fica de fora quando outra camada (menu, lista, modal) já tratou a tecla
  useEffect(() => {
    if (!aberta) return undefined;
    const t = (e) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      e.preventDefault();
      if (s.rodela != null) d({ t: 'rodela', k: null }); else d({ t: 'fechar' });
    };
    document.addEventListener('keydown', t);
    return () => document.removeEventListener('keydown', t);
  }, [aberta, s.rodela, d]);

  // o que vai por cima do mapa e os nomes evitam (C-20): o raio com a alça e os metros, o pino do ponto, os trajetos, os
  // pinos de passagem com as pílulas e, com a passagem aberta, o trecho, as marcas e as rodelas
  const obstaculos = useMemo(() => {
    const z = zoom; const o = [];
    if (centro) {
      const r = raioNaBase(raioNoMapa || RAIO.padrao_m);
      const ax = centro[0] + r * Math.sin(Math.PI / 6); const ay = centro[1] - r * Math.cos(Math.PI / 6);
      o.push([centro[0] - r, centro[1] - r, 2 * r, 2 * r]);
      o.push([centro[0], ay, ax - centro[0], centro[1] - ay]);
      o.push([ax - 6 / z, ay - 6 / z, 12 / z, 12 / z]);
      o.push([ax + 10 / z, ay - 11 / z, larguraDaPilula(textoDoRaio(raioNoMapa || RAIO.padrao_m)) / z, 22 / z]);
      o.push([centro[0] - 10 / z, centro[1] - 27 / z, 20 / z, 27 / z]);
    }
    for (const t of trajetos) o.push(...obstaculosDaLinha(t.pontos));
    if (!aberta && !editando) {
      for (const p of pinos) {
        const lado = centro && p.base[0] - centro[0] < -8 ? 'esq' : 'dir'; const w = larguraDaPilula(p.rotulo);
        o.push([p.base[0] - 5.5 / z, p.base[1] - 5.5 / z, 11 / z, 11 / z]);
        o.push([p.base[0] + (lado === 'esq' ? -12 - w : 12) / z, p.base[1] - 11 / z, w / z, 22 / z]);
      }
    }
    if (aberta && trecho) {
      o.push(...obstaculosDaLinha(trecho.pontos));
      for (const mk of [marcas?.entrada, marcas?.saida].filter(Boolean)) {
        const dx = mk.lado === 'esq' ? -12 - mk.largura : mk.lado === 'baixo' ? 10 : 12; const dy = mk.lado === 'baixo' ? 8 : -11;
        o.push([mk.x - 5.5 / z, mk.y - 5.5 / z, 11 / z, 11 / z]);
        o.push([mk.x + dx / z, mk.y + dy / z, mk.largura / z, 22 / z]);
      }
      for (const r of rodelas) o.push([r.x - 7.25 / z, r.y - 7.25 / z, 14.5 / z, 14.5 / z]);
    }
    return o;
  }, [centro?.[0], centro?.[1], raioNoMapa, trajetos, pinos, aberta, trecho, marcas, rodelas, editando, zoom]); // eslint-disable-line react-hooks/exhaustive-deps
  const dica = semUc ? null : s.modo === 'resumo' ? null : editando ? 'Aplique pra atualizar a lista'
    : f.local?.ponto ? 'Arraste o ponto ou a borda pra ajustar' : celular ? 'Toque no mapa pra marcar o local' : 'Clique no mapa pra marcar o local';

  // a câmera se ajeita o mínimo pro que importa caber na parte livre do mapa (09-interacao/mapa.md; C-35: enquadrar sem
  // cortar): a UC sem ponto; o ponto com o raio e os pinos; com a passagem aberta, o trecho ao lado do card. No tamanho dos
  // quadros, a referência abre na câmera do quadro (P-23) e só se ajeita quando a pessoa mexe
  const refCartao = useRef(null);
  const ajusta = (anima) => {
    const m = refMapa.current; if (!m) return false;
    const c = m.camera(); const t = m.tam(); if (!t?.w) return false;
    const corte = celular ? 0 : 24;
    const xs = []; const ys = [];
    const poe = (x0, y0, x1, y1) => { xs.push(x0, x1); ys.push(y0, y1); };
    const r = raioNaBase(raioNoMapa || RAIO.padrao_m);
    // do trecho, o que passa perto do raio (a entrada, a saída e as rodelas em volta); o resto do caminho pode sair da vista
    if (aberta && trecho) for (const p of trecho.pontos) if (!centro || Math.hypot(p[0] - centro[0], p[1] - centro[1]) <= 2.5 * r) poe(p[0], p[1], p[0], p[1]);
    if (centro) {
      poe(centro[0] - r, Math.min(centro[1] - r, centro[1] - 28 / c.z), centro[0] + r, centro[1] + r);
      if (!aberta) for (const p of pinos) poe(p.base[0] - 8 / c.z, p.base[1] - 11 / c.z, p.base[0] + 8 / c.z, p.base[1] + 11 / c.z);
    } else for (const u of uos) poe(u.base[0] - 42, u.base[1] - 42, u.base[0] + 42, u.base[1] + 50);
    // com o instante aberto (T07-17), o popup embaixo da rodela também cabe
    if (rodela && !celular) poe(rodela.x - 92 / c.z, rodela.y - 8 / c.z, rodela.x + 172 / c.z, rodela.y + (28 + 224 + 8) / c.z);
    if (!xs.length) return true;
    const dir = celular ? 12 + 38 + 8 : 16 + 38 + 16;
    const topo = corte + (dica ? 56 : 16); const baixo = corte + (celular ? 66 : 16);
    // com o card aberto, o trecho fica ao lado dele; no mapa estreito (o tablet em pé), em cima dele, o que der mais zoom
    const altCartao = refCartao.current?.offsetHeight || 383;
    const arranjos = aberta && !celular
      ? [{ esquerda: 16 + 288 + 16, direita: dir, topo, baixo }, { esquerda: 0, direita: dir, topo, baixo: corte + 40 + altCartao + 16 }]
      : [{ esquerda: 0, direita: dir, topo, baixo }];
    const caixa = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    const vx = c.cx - t.w / (2 * c.z); const vy = c.cy - t.h / (2 * c.z);
    const util = (a) => [vx + (a.esquerda + 8) / c.z, vx + (t.w - a.direita) / c.z, vy + a.topo / c.z, vy + (t.h - a.baixo) / c.z];
    for (const a of arranjos) {
      const [u0, u1, v0, v1] = util(a);
      if (caixa[0] >= u0 && caixa[2] <= u1 && caixa[1] >= v0 && caixa[3] <= v1) return true;
    }
    for (const a of arranjos) {
      const [u0, u1, v0, v1] = util(a);
      if (caixa[2] - caixa[0] <= u1 - u0 && caixa[3] - caixa[1] <= v1 - v0) {
        const dx = caixa[0] < u0 ? caixa[0] - u0 : caixa[2] > u1 ? caixa[2] - u1 : 0;
        const dy = caixa[1] < v0 ? caixa[1] - v0 : caixa[3] > v1 ? caixa[3] - v1 : 0;
        m.vaiPara({ cx: c.cx + dx, cy: c.cy + dy, z: c.z }, { anima });
        return true;
      }
    }
    // o arranjo em que a caixa cabe com mais folga (sem o piso do zoom, que empataria os dois)
    const folga = (a) => enquadre(caixa, t, { ...a, margem: 8, zMax: 99, zMin: 0 }).z;
    const melhor = arranjos.reduce((x, y) => (folga(y) > folga(x) + 0.01 ? y : x));
    m.vaiPara(enquadre(caixa, t, { ...melhor, margem: 8, zMax: Math.min(1, c.z) }), { anima });
    return true;
  };
  const FRAME = { desk: [888, 912], tab: [704, 656], mob: [390, 324] }[faixa];
  const primeira = useRef(true);
  useEffect(() => {
    let n = 0; let id = 0;
    const tenta = () => {
      const t = refMapa.current?.tam();
      if (!t?.w) { if (n++ < 10) id = requestAnimationFrame(tenta); return; }
      // o popup do instante se posiciona com o tamanho e a câmera já medidos
      if (s.rodela != null) { const c = refMapa.current.camera(); setCamInstante(`${t.w},${t.h},${c.cx},${c.cy},${c.z}`); }
      // o T07-17 só tem quadro no computador: no tablet e no celular a câmera se ajeita desde o começo
      const noQuadro = Math.round(t.w) === FRAME[0] && Math.round(t.h) === FRAME[1] && !(daRef.rodela != null && faixa !== 'desk');
      const foi = primeira.current; primeira.current = false;
      if (foi && noQuadro) return;
      ajusta(!foi);
    };
    id = requestAnimationFrame(tenta);
    return () => cancelAnimationFrame(id);
  }, [s.aberta, s.modo, s.aplicada, s.rodela]); // eslint-disable-line react-hooks/exhaustive-deps

  // o Centralizar enquadra o ponto, o raio e os trajetos (ou a UC, sem ponto) em 220
  const centraliza = () => {
    const m = refMapa.current; if (!m) return;
    let caixa;
    if (pontoNoMapa) {
      const [x, y] = naBase(pontoNoMapa); const r = raioNaBase(raioNoMapa);
      const xs = [x - r, x + r]; const ys = [y - r - 28, y + r];
      for (const t of (aberta && trecho ? [{ pontos: trecho.pontos }] : trajetos)) for (const p of t.pontos) { xs.push(p[0]); ys.push(p[1]); }
      caixa = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    } else if (uos.length) {
      const xs = uos.flatMap((u) => [u.base[0] - 42, u.base[0] + 42]); const ys = uos.flatMap((u) => [u.base[1] - 42, u.base[1] + 50]);
      caixa = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    } else return;
    const corte = celular ? 0 : 24;
    m.enquadra(caixa, { esquerda: aberta && !celular ? 16 + 288 + 16 : 0, direita: celular ? 56 : 70, topo: corte + 56, baixo: corte + (celular ? 90 : 16), margem: 16, zMax: 1 });
  };

  const abrePino = (p, el) => {
    if (p.passagens.length === 1) { d({ t: 'abrir', n: p.passagens[0].n }); return; }
    refMenu.current = el; setMenuPino(p);
  };

  const painel = (
    <Painel s={s} d={d} uc={uc} celular={celular} aoGerenciar={aoGerenciar} aoExportar={aoExportar} aoEscolherUc={aoEscolherUc}
      rolar={daRef.rolar} localAberto={daRef.localAberto} />
  );
  const larguraMapa = refMapa.current?.tam()?.w || 0;
  const alturaMapa = refMapa.current?.tam()?.h || 0;
  const posRodela = rodela && refMapa.current ? (() => { const c = refMapa.current.camera(); const t = refMapa.current.tam(); return [(rodela.x - (c.cx - t.w / (2 * c.z))) * c.z, (rodela.y - (c.cy - t.h / (2 * c.z))) * c.z]; })() : [0, 0];

  return (
    <div id="t07-painel-consulta" role="tabpanel" aria-labelledby="aba-consulta" className={`tcont t07-consulta${celular ? ' t07-consulta-cel' : ''}`}>
      {celular ? null : <div className="mtree t07-painel">{painel}</div>}
      <MapaDaConsulta faixa={faixa} camera={camera} refMapa={refMapa} dica={dica} uos={uos} ponto={pontoNoMapa} raio={raioNoMapa || RAIO.padrao_m}
        trajetos={trajetos} editando={editando} pinos={pinos} aberta={aberta} trecho={trecho} marcas={marcas} rodelas={rodelas} rodelaAberta={s.rodela}
        aoMudarCamera={(c) => { if (Math.abs(c.z - zoom) > 1e-6) setZoom(c.z); if (rodela) setCamInstante(`${c.cx},${c.cy},${c.z}`); }} obstaculosExtras={obstaculos}
        aoMarcar={(ponto) => d({ t: 'marcar', ponto, origem: 'clique' })}
        aoMoverPonto={(ponto, fim) => d({ t: 'arrastar', ponto, fim })}
        aoMudarRaio={(m, fim) => d({ t: 'raio', raio: m, fim })}
        aoAbrirPino={abrePino} aoAbrirRodela={(k) => d({ t: 'rodela', k })} aoCentralizar={centraliza}>
        {celular ? null : (
          <CartaoDaPassagem passagem={aberta} aberto={!!aberta} refCartao={refCartao} baixo={40 + 24}
            aoFechar={() => d({ t: 'fechar' })} aoReplay={() => aoReplay(aberta)} aoViagem={() => aoViagem(aberta)} />
        )}
        {celular ? null : (
          <PopupDoInstante passagem={aberta} rodela={rodela} aberto={!!(aberta && rodela)} velocidade={aberta?.velocidade_media}
            x={posRodela[0]} y={posRodela[1]} larguraMapa={larguraMapa} alturaMapa={alturaMapa} topoLivre={24 + 8}
            evita={refCartao.current ? [16, alturaMapa - 64 - refCartao.current.offsetHeight, 16 + 288, alturaMapa - 64] : null} aoFechar={() => d({ t: 'rodela', k: null })} />
        )}
      </MapaDaConsulta>
      {celular ? <FolhaDaConsulta altura={altura} aoAltura={setAltura}>{painel}</FolhaDaConsulta> : null}
      {celular ? (
        <FolhaDaPassagem passagem={aberta} aberto={!!aberta} aoFechar={() => d({ t: 'fechar' })} aoReplay={() => aoReplay(aberta)} aoViagem={() => aoViagem(aberta)} />
      ) : null}
      {celular ? (
        <FolhaDoInstante passagem={aberta} rodela={rodela} aberto={!!(aberta && rodela)} velocidade={aberta?.velocidade_media} aoFechar={() => d({ t: 'rodela', k: null })} />
      ) : null}
      <Ancorado alvo={refMenu} aberto={!!menuPino} aoFechar={() => setMenuPino(null)} className="mn" role="menu" rotulo="Passagens neste ponto">
        {menuPino?.passagens.map((p) => (
          <button key={p.n} type="button" role="menuitem" className="mi" onClick={() => { setMenuPino(null); d({ t: 'abrir', n: p.n }); }}>
            <span className="dot" style={{ background: corDaSerie(p.serie) }} />
            {`${p.ativo} · ${horaNaLinha(p.entrada, s.aplicada)}${p.saida ? ` → ${horaNaLinha(p.saida, s.aplicada)}` : ' → agora'}`}
          </button>
        ))}
      </Ancorado>
    </div>
  );
}
