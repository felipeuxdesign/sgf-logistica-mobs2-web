// O painel de 336 à direita do mapa (C-223; 320 no quadro, 336 desde 01/12), com três seções no fundo dele, como no Ao vivo e no Controle de passagem (03/12):
// Adicionar rota, Adicionar ativo (ou Editar período, só pro ativo do lápis) e Ativos selecionados. Sem UC, o pedido toma o lugar das três (R11).
import { Route, Truck, Plus, X, Pencil, Eye, EyeOff, CircleAlert } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import { Pedido } from '../../../ds/Estados.jsx';
import { useDica } from '../../../ds/Dica.jsx';
import { km as fKm, MEIA, dataCurta } from '../../../dados/formatos.js';
import { CampoAtivo, CampoRota, CampoPeriodo, CampoHora } from './Campos.jsx';
import { R, ativoDoMock, horaDe, diaDe, LIMITES, ROTAS_DA_UC } from '../dados.js';

export function Secao({ icone, titulo, extra, children, classe = '' }) {
  return (
    <section className={`t06-secao ${classe}`.trim()} aria-label={typeof titulo === 'string' ? titulo : undefined}>
      <div className="t06-cab">
        <Icone de={icone} style={{ color: 'var(--muted-foreground)' }} />
        <b className="t06-cab-tit">{titulo}</b>
        {extra}
      </div>
      {children}
    </section>
  );
}

// o período do item como a lista mostra: 16/09 · 08:00 a 11:00; de um dia pro outro, 16/09 08:00 a 17/09 11:20
export function periodoDoItem(item) {
  if (diaDe(item.ini) === diaDe(item.fim)) return `${dataCurta(item.ini)} · ${horaDe(item.ini)} a ${horaDe(item.fim)}`;
  return `${dataCurta(item.ini)} ${horaDe(item.ini)} a ${dataCurta(item.fim)} ${horaDe(item.fim)}`;
}

export function AvisoRepetido({ texto }) {
  if (!texto) return null;
  return (
    <div className="bn wrn sb" role="status">
      <Icone de={CircleAlert} />
      <div className="bc"><span>{texto}</span></div>
    </div>
  );
}

// o texto do aviso: o do mock pra um ativo (replay.json, repetido); pra mais de um, a mesma frase no plural
export function textoDoRepetido(repetidos) {
  if (!repetidos.length) return null;
  if (repetidos.length === 1) return `O ${repetidos[0]} já está no replay com esse período e não entra de novo. Mude o período pra comparar outro dia.`;
  const lista = `${repetidos.slice(0, -1).map((c) => `o ${c}`).join(', ')} e o ${repetidos[repetidos.length - 1]}`;
  return `${lista.charAt(0).toUpperCase()}${lista.slice(1)} já estão no replay com esse período e não entram de novo. Mude o período pra comparar outro dia.`;
}

function BotaoLinha({ rotulo, icone, aoClicar, pressionado, desligado, dica, cor }) {
  const d = useDica(dica || '');
  return (
    <button type="button" className={`bt g io sm${desligado ? ' ds' : ''}`} aria-label={rotulo} aria-pressed={pressionado ? 'true' : undefined}
      aria-disabled={desligado ? 'true' : undefined} onClick={(e) => { e.stopPropagation(); if (!desligado) aoClicar?.(); }} {...(dica ? d : {})}>
      <Icone de={icone} style={cor ? { color: cor } : undefined} />
    </button>
  );
}

// o ativo sem posição no período: diz o dia em que ele tem trajeto, pra quem quiser trocar o período (decisão de 29/11)
function diasComTrajeto(ativo, ini, fim) {
  const d0 = ini.slice(0, 10); const d1 = fim.slice(0, 10);
  const dias = R.rastros.filter((r) => r.ativo === ativo && r.tracado.length > 1 && (r.dia < d0 || r.dia > d1)).map((r) => `${r.dia.slice(8, 10)}/${r.dia.slice(5, 7)}`);
  return dias.length ? ` · tem trajeto em ${dias.join(' e ')}` : '';
}

function LinhaDoItem({ d, selecionado, editando, aoSelecionar, aoTirar, aoEditar, aoOlho }) {
  const { item } = d;
  const a = ativoDoMock(item.ativo);
  const apagado = item.oculto ? { opacity: 0.55 } : undefined;
  const sem = d.semPosicao;
  return (
    <div className={`t06-linha${selecionado ? ' on' : ''}`} onClick={() => aoSelecionar(item.id)}>
      <div className="t06-linha-1">
        <span className="dot" style={{ background: `var(--${item.serie})`, flex: '0 0 8px', ...apagado }} />
        <button type="button" className="t06-linha-nome" style={apagado} aria-pressed={selecionado} aria-label={`${a.codigo} ${a.placa}: tocar no player`}
          onClick={(e) => { e.stopPropagation(); aoSelecionar(item.id); }}>
          <b style={{ fontWeight: 600 }}>{a.codigo}</b> | <small style={{ fontSize: 12, color: 'var(--muted-foreground)', marginLeft: 2 }}>{a.placa}</small>
        </button>
        <span className="tab-num" style={{ fontWeight: 600, whiteSpace: 'nowrap', ...apagado }}>{d.km != null ? fKm(d.km) : MEIA}</span>
        <span style={{ display: 'flex' }}>
          <BotaoLinha rotulo={`Tirar ${a.codigo} do replay`} icone={X} aoClicar={() => aoTirar(item.id)} />
          <BotaoLinha rotulo={`Editar o período do ${a.codigo}`} icone={Pencil} pressionado={editando} cor={editando ? 'var(--primary)' : undefined} aoClicar={() => aoEditar(item.id)} />
          {sem ? (
            <BotaoLinha rotulo={`Nada pra mostrar do ${a.codigo}`} icone={Eye} desligado dica={`Nada pra mostrar do ${a.codigo}`} />
          ) : (
            <BotaoLinha rotulo={item.oculto ? `Mostrar ${a.codigo}` : `Ocultar ${a.codigo}`} icone={item.oculto ? EyeOff : Eye} cor={item.oculto ? 'var(--muted-foreground)' : undefined} aoClicar={() => aoOlho(item.id)} />
          )}
        </span>
      </div>
      <small className="tab-num t06-linha-2" style={apagado}>{`${periodoDoItem(item)}${editando ? ' · editando' : ''}`}</small>
      {sem ? <small className="t06-linha-aviso">{`sem posição no período${d.ultimoSinal ? ` · último sinal às ${d.ultimoSinal}` : ''}${diasComTrajeto(item.ativo, item.ini, item.fim)}`}</small> : null}
    </div>
  );
}

// o Adicionar e o Limpar apagados dizem por quê (P7, C-220)
function BotaoAdicionar({ b, aoAdicionar }) {
  const dica = useDica(b.desligado ? b.dica : '');
  return (
    <button type="button" className={`bt p lead nar${b.desligado ? ' ds' : ''}`} style={{ width: '100%' }} aria-disabled={b.desligado ? 'true' : undefined}
      onClick={() => { if (!b.desligado) aoAdicionar(); }} {...(b.desligado ? dica : {})}>
      <Icone de={Plus} />{b.rotulo}
    </button>
  );
}
function BotaoLimpar({ ativo, aoLimpar }) {
  const dica = useDica(ativo ? '' : 'Nenhum ativo no replay');
  return (
    <button type="button" className={`bt g sm${ativo ? '' : ' ds'}`} style={{ marginRight: -10 }} aria-disabled={ativo ? undefined : 'true'}
      onClick={() => { if (ativo) aoLimpar(); }} {...(ativo ? {} : dica)}>Limpar</button>
  );
}

export default function Painel(p) {
  const {
    semUc, aoEscolherUc, rotas, setRotas, derivados, selecionado, aoSelecionar, aoTirar, aoEditar, aoOlho, aoLimpar,
    campos, setCampos, erroHora, botaoAdicionar, aoAdicionar, avisoRepetido, listaAberta, setListaAberta, hoverInicial, listaPelaRef,
    editando, setEditando, erroHoraEdicao, aoSalvarEdicao, aoCancelarEdicao, avisoEdicao, focoHoraEdicao, emFolha, edicaoNaFolha,
  } = p;
  if (semUc) {
    return (
      <Pedido falta="uc" texto="Os ativos e as rotas do replay vêm da unidade de controle escolhida." aoEscolher={aoEscolherUc} />
    );
  }
  const itemEditado = editando ? derivados.find((d) => d.item.id === editando.id)?.item : null;
  const aEditado = itemEditado ? ativoDoMock(itemEditado.ativo) : null;
  const noReplay = derivados.length;
  return (
    <>
      <Secao icone={Route} titulo="Adicionar rota">
        <CampoRota opcoes={ROTAS_DA_UC} marcadas={rotas} aoMudar={setRotas} limite={LIMITES.rotas} emFolha={emFolha} />
      </Secao>
      {itemEditado && !edicaoNaFolha ? (
        <SecaoEdicao item={itemEditado} a={aEditado} editando={editando} setEditando={setEditando} erroHora={erroHoraEdicao}
          aoSalvar={aoSalvarEdicao} aoCancelar={aoCancelarEdicao} aviso={avisoEdicao} focoHora={focoHoraEdicao} emFolha={emFolha} />
      ) : (
        <Secao icone={Truck} titulo="Adicionar ativo">
          <CampoAtivo ordem={p.ordemAtivos} marcados={campos.ativos} aoMudar={(v) => setCampos({ ativos: v })} noReplay={noReplay} limite={LIMITES.ativos}
            aberto={listaAberta} setAberto={setListaAberta} hoverInicial={hoverInicial} abertoPelaRef={listaPelaRef} emFolha={emFolha} />
          <CampoPeriodo ini={campos.dIni} fim={campos.dFim} limiteDias={LIMITES.dias} aoMudar={(v) => setCampos({ dIni: v.ini, dFim: v.fim })} emFolha={emFolha} />
          <div className="t06-horas-grade">
            <CampoHora rotulo="Hora inicial" valor={campos.hIni} aoMudar={(v) => setCampos({ hIni: v })} />
            <CampoHora rotulo="Hora final" valor={campos.hFim} aoMudar={(v) => setCampos({ hFim: v })} erro={erroHora} />
          </div>
          <span className="hl" style={{ marginTop: -6 }}>Até 7 dias. Cada ativo entra com o seu período.</span>
          <BotaoAdicionar b={botaoAdicionar} aoAdicionar={aoAdicionar} />
          <AvisoRepetido texto={avisoRepetido} />
        </Secao>
      )}
      <Secao icone={Truck} titulo="Ativos selecionados" extra={(
        <>
          <span className="tab-num t06-conta">{noReplay}</span>
          <span style={{ flex: 1 }} />
          <BotaoLimpar ativo={!!noReplay} aoLimpar={aoLimpar} />
        </>
      )}>
        {noReplay ? (
          <div className="t06-lista-itens">
            {derivados.map((d) => (
              <LinhaDoItem key={d.item.id} d={d} selecionado={d.item.id === selecionado} editando={editando?.id === d.item.id}
                aoSelecionar={aoSelecionar} aoTirar={aoTirar} aoEditar={aoEditar} aoOlho={aoOlho} />
            ))}
          </div>
        ) : <span className="hl" style={{ padding: '10px 0 6px', textAlign: 'center' }}>Nenhum ativo selecionado</span>}
      </Secao>
    </>
  );
}

export function SecaoEdicao({ item, a, editando, setEditando, erroHora, aoSalvar, aoCancelar, aviso, focoHora, emFolha, semCasca }) {
  const corpo = (
    <>
      <div className="f" style={{ width: '100%' }}>
        <span className="fh">Ativo</span>
        <div className="in ro"><span><span className="seg">{`${a.codigo} | ${a.placa} |`}</span> <span className="seg">{`${a.modelo} - ${a.ano}`}</span></span></div>
      </div>
      <CampoPeriodo ini={editando.dIni} fim={editando.dFim} limiteDias={LIMITES.dias} aoMudar={(v) => setEditando({ dIni: v.ini, dFim: v.fim })} emFolha={emFolha} />
      <div className="t06-horas-grade">
        <CampoHora rotulo="Hora inicial" valor={editando.hIni} aoMudar={(v) => setEditando({ hIni: v })} focoInicial={focoHora} />
        <CampoHora rotulo="Hora final" valor={editando.hFim} aoMudar={(v) => setEditando({ hFim: v })} erro={erroHora} />
      </div>
      <span className="hl" style={{ marginTop: -6 }}>{`Até 7 dias. Muda só o ${a.codigo}; os outros seguem com o período deles.`}</span>
      <div className="t06-horas-grade">
        <button type="button" className="bt s" onClick={aoCancelar}>Cancelar</button>
        <button type="button" className={`bt p${erroHora ? ' ds' : ''}`} aria-disabled={erroHora ? 'true' : undefined} onClick={() => { if (!erroHora) aoSalvar(); }}>Salvar período</button>
      </div>
      <AvisoRepetido texto={aviso} />
    </>
  );
  if (semCasca) return corpo;
  return <Secao icone={Truck} titulo={`Editar período · ${item.ativo}`}>{corpo}</Secao>;
}
