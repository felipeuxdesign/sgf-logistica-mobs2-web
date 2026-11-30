// T03 · Programação do dia (02-telas/T03-programacao-do-dia): quem sai com qual rota, em qual veículo e em que horário.
// Abre no dia de hoje, já publicado, com a UO vazia e a tabela agrupada por UO (R2); a barra do dia diz o que falta, o que
// está pronto ou quem publicou (folha 14, R3); a linha abre a escala, editável na que não começou e só de leitura na que já
// saiu (R4, R5); a Escala avulsa e o Importar ficam na barra (R6, R7); trocar o veículo refaz o custo e guarda o original
// (R8); o dia sem escala fica sem barra (R9); a lista pagina de 20 (R10); sem UC ou sem data, a tela pede (R11).
// No celular a Programação é consulta (C-27): cartões, a escala em tela cheia só de leitura e a edição no computador.
// O recorte mora no endereço (P-03): data, UO, busca, ordem, Ver pendências, página. A edição mora na tela e morre ao sair (P-05).
import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, CalendarClock, Ellipsis, Info, Monitor, Pencil, Plus, Truck, Upload } from 'lucide-react';
import { Topo } from '../../casca/Casca.jsx';
import Toolbar from '../../ds/Filtros.jsx';
import Tabela, { Rodape, MostrarMais, paginar } from '../../ds/Tabela.jsx';
import { Estado, Pedido } from '../../ds/Estados.jsx';
import { Modal } from '../../ds/Camadas.jsx';
import Ancorado from '../../ds/Ancorado.jsx';
import Icone from '../../ds/Icone.jsx';
import { useDica, useDicaHost } from '../../ds/Dica.jsx';
import { usePresenca } from '../../ds/presenca.js';
import { useGlobal } from '../../estado/global.jsx';
import { useBusca, useVaiPara } from '../../estado/endereco.js';
import { MOCK, ROTAS } from '../../dados/mock.js';
import { numero, dinheiro, dataCurta, faixa as fFaixa, conta, NB } from '../../dados/formatos.js';
import { HOJE } from '../../simulacao/relogio.js';
import { esperaDeGerar } from '../../simulacao/baixar.js';
import {
  PROG, ORIGEM, diasIniciais, uoDaEscala, nomeDaUo, diaDaEscala, jaSaiu, textoPessoa, ativoEmBlocos, pendenciasDoDia,
  conflitosDaEscala, bateBusca, ordena, dataDaImportacao,
} from './dados.js';
import BarraDoDia from './BarraDoDia.jsx';
import ModalEscala, { Status, PessoaBlocos, BotaoAcao } from './ModalEscala.jsx';
import ModalAvulsa from './ModalAvulsa.jsx';
import ModalImportar from './ModalImportar.jsx';
import { opcoesDeUc, opcoesDeUo } from '../../dados/opcoes.js';
import { useFocoAoAbrir } from './pecas/foco.js';
import './T03.css';

const DICA_KM = 'Km da rota quando a escala foi gerada. Mudança na rota vale da próxima escala em diante.';
const D18 = '2026-09-18';
const D21 = '2026-09-21';
const juntaE = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);

// o que cada referência pede (02-telas/T03-programacao-do-dia/estados.md); no celular a edição fica no computador (C-27)
function recorteDaRef(ref, celular) {
  switch (ref) {
    case 'T03-01': return { data: D18 };
    case 'T03-02': return { data: D18, edicoes: ['resolver-r031-18-09'], publicar: !celular };
    case 'T03-03': return celular ? { data: D18, escala: { id: `${D18}/R-031` } } : { data: D18, escala: { id: `${D18}/R-031`, form: 'formulario_t03_03' } };
    case 'T03-04': return { data: HOJE, escala: { id: `${HOJE}/R-014` } };
    case 'T03-05': return celular ? { soNoComputador: 'avulsa' } : { avulsa: { doQuadro: true, veiculoAberto: true } };
    case 'T03-06': return celular ? { soNoComputador: 'importar' } : { importar: { etapa: 'envio' } };
    case 'T03-07': return celular ? { soNoComputador: 'validacao' } : { importar: { etapa: 'validacao' } };
    case 'T03-08': return celular ? { soNoComputador: 'trocar' } : { data: D18, edicoes: ['resolver-r031-18-09'], escala: { id: `${D18}/R-014`, form: 'formulario_t03_08' } };
    case 'T03-09': return { data: D18, edicoes: ['resolver-r031-18-09', 'trocar-veiculo-r014-18-09'] };
    case 'T03-10': return { data: D21 };
    case 'T03-11': return { semUc: true };
    case 'T03-12': return { data: null };
    default: return {};
  }
}

// o que fica no computador, no lugar do momento de edição (T03-05 a T03-08 no celular, responsivo.md)
const SO_NO_COMPUTADOR = {
  avulsa: ['Nova escala avulsa', 'Criar escala fica no computador. No celular a Programação é consulta.'],
  importar: ['Importar programação', 'Importar planilha fica no computador.'],
  validacao: ['Validação da importação', 'Vem depois do envio, que fica no computador.'],
  trocar: ['Trocar o veículo', 'Editar escala fica no computador. O cartão mostra o custo novo depois de salvo.'],
};

// a referência nova remonta a tela no ponto dela; a mudança da pessoa tira a referência e mantém a tela como está
export default function T03() {
  const { pega } = useBusca();
  const ref = pega('ref') || pega('estado');
  const [vista, setVista] = useState({ ref, chave: 0 });
  if (vista.ref !== ref) setVista({ ref, chave: ref ? vista.chave + 1 : vista.chave });
  return <Tela key={vista.chave} refInicial={ref} />;
}

function Tela({ refInicial }) {
  const { uc: ucGlobal, setUc, faixa: fx, toast } = useGlobal();
  const celular = fx === 'mob';
  const { pega, muda } = useBusca();
  const vai = useVaiPara();
  const [daRef] = useState(() => recorteDaRef(refInicial, celular));
  const [dias, setDias] = useState(() => diasIniciais(daRef.edicoes));
  const [semUcLocal, setSemUcLocal] = useState(!!daRef.semUc);
  const [escalaAlvo, setEscalaAlvo] = useState(daRef.escala || null);
  const [avulsa, setAvulsa] = useState(daRef.avulsa || null);
  const [importar, setImportar] = useState(daRef.importar || null);
  const [confirmar, setConfirmar] = useState(!!daRef.publicar);
  const [publicando, setPublicando] = useState(false);
  const [selecao, setSelecao] = useState(() => new Set());
  const raiz = useRef(null);
  const rolagem = useRef(null);
  const uc = semUcLocal ? null : ucGlobal;

  // o recorte vive no endereço; a referência dá o ponto de partida
  const dataUrl = pega('data');
  const data = dataUrl === 'nenhuma' ? null : dataUrl || ('data' in daRef ? daRef.data : HOJE);
  const uo = pega('uo');
  const q = pega('q') || '';
  const desc = pega('ordem') === 'desc';
  const soPendencias = pega('pendencias') === '1';
  const pagina = Number(pega('pagina') || 1);
  const mostrar = Number(pega('mostrar') || 20);
  // qualquer mudança da pessoa tira a referência do endereço; mudar o filtro desmarca (folha 10)
  // a data que veio da referência vai pro endereço junto, pra o recorte inteiro ficar nele (P-03)
  const dataDaRef = dataUrl == null && data !== HOJE ? { data: data || 'nenhuma' } : {};
  const mudaRecorte = (m, { desmarca = true } = {}) => { if (desmarca) setSelecao(new Set()); muda({ ...dataDaRef, ...m, ref: null, estado: null }); };

  const doDia = uc && data ? dias[data] : null;
  const escalasDoDia = useMemo(() => doDia?.escalas ?? [], [doDia]);
  const pend = useMemo(() => pendenciasDoDia(escalasDoDia), [escalasDoDia]);
  const porId = useMemo(() => Object.fromEntries(escalasDoDia.map((e) => [e.id, e])), [escalasDoDia]);
  const linhas = useMemo(() => {
    const f = escalasDoDia.filter((e) => (!uo || uoDaEscala(e) === uo) && bateBusca(e, q) && (!soPendencias || pend.comPendencia.has(e.id)));
    return ordena(f, desc);
  }, [escalasDoDia, uo, q, soPendencias, pend, desc]);
  // resolvido tudo, a barra vira pronto e o filtro do Ver pendências sai (09-interacao/telas/T03.md)
  useEffect(() => { if (soPendencias && !pend.total) muda({ pendencias: null }); }, [soPendencias, pend.total]); // eslint-disable-line react-hooks/exhaustive-deps

  const falta = !uc ? 'uc' : !data ? 'data' : null;
  const bloqueio = falta === 'uc' ? 'Escolha a unidade de controle primeiro' : falta === 'data' ? 'Escolha a data primeiro' : null;
  const abreChip = (rotulo) => {
    if (celular && rotulo !== 'UC') { document.querySelector('.mtb .mfl')?.click(); return; }
    document.querySelector(`${rotulo === 'UC' ? '[data-tipo="uc"]' : `[aria-label="${rotulo}"]`} .chip-rot`)?.click();
  };
  // o item do ⋯ da barra (tablet) não sabe o que falta: apagado, ele abre o recorte que falta
  const quandoLivre = (fn) => () => { if (bloqueio) { abreChip(falta === 'uc' ? 'UC' : 'Data'); return; } fn(); };

  const filtros = [
    { id: 'uc', rotulo: 'UC', tipo: 'uc', valor: uc, opcoes: opcoesDeUc() },
    { id: 'uo', rotulo: 'UO', tipo: 'uo', valor: uo, opcoes: opcoesDeUo(), bloqueado: !uc ? 'Escolha a unidade de controle primeiro' : null },
    { id: 'data', rotulo: 'Data', tipo: 'data', valor: data, padrao: HOJE, aceitaFuturo: true },
  ];
  const aoMudar = (id, v) => {
    if (id === 'uc') {
      setSemUcLocal(false);
      setUc(v);
      // trocar a UC volta os filtros pro jeito que a tela abre (C-71)
      mudaRecorte({ data: HOJE, uo: null, q: null, ordem: null, pendencias: null, pagina: null, mostrar: null });
      return;
    }
    if (id === 'data') { mudaRecorte({ data: v || 'nenhuma', pendencias: null, pagina: null, mostrar: null }); return; }
    mudaRecorte({ [id]: v || null, pagina: null, mostrar: null });
  };
  const acoes = celular ? [] : [
    { id: 'importar', rotulo: 'Importar', icone: Upload, bloqueado: bloqueio, aoClicar: quandoLivre(() => setImportar({ etapa: 'envio' })) },
    { id: 'avulsa', rotulo: 'Escala avulsa', icone: Plus, estreito: true, bloqueado: bloqueio, aoClicar: quandoLivre(() => setAvulsa({})) },
  ];
  const limpaFiltros = () => mudaRecorte({ data: HOJE, uo: null, q: null, pendencias: null, pagina: null, mostrar: null });

  // a escala aberta (a que se salva vai pro dia na tela; publicado o dia, já vai pro aparelho, R5)
  const escalaAberta = escalaAlvo ? dias[escalaAlvo.id.split('/')[0]]?.escalas.find((e) => e.id === escalaAlvo.id) ?? null : null;
  const escalasDaAberta = escalaAberta ? dias[diaDaEscala(escalaAberta)].escalas : [];
  const abreEscala = (e, campo = null, fila = null) => setEscalaAlvo({ id: e.id, campo, fila, lote: !!fila });
  const salvaEscala = (id, valores) => {
    const dia = id.split('/')[0];
    setDias((d) => ({ ...d, [dia]: { ...d[dia], escalas: d[dia].escalas.map((e) => (e.id === id ? { ...e, ...valores } : e)) } }));
    // a troca em lote abre a próxima marcada, uma por vez, na ordem da tabela (09-interacao/decisoes.md, 28/11)
    if (escalaAlvo?.fila?.length) {
      const [prox, ...resto] = escalaAlvo.fila;
      setEscalaAlvo({ id: prox, campo: escalaAlvo.campo, fila: resto, lote: true, n: (escalaAlvo.n || 0) + 1 });
    } else {
      if (escalaAlvo?.lote) setSelecao(new Set());
      setEscalaAlvo(null);
    }
  };
  const verViagem = (e) => vai('/gestao-de-viagens', { data: diaDaEscala(e), viagem: e.viagem });
  const verLog = () => vai('/log', { modulo: 'programacao-do-dia' });

  // publicar o dia (T03-02): a confirmação conta as escalas e quem recebe; publicado, o toast e a barra publicada
  const publica = async () => {
    if (publicando) return;
    setPublicando(true);
    await esperaDeGerar();
    const pub = PROG.publicar_18_09.data === data ? PROG.publicar_18_09.publicacao : { em: null, por: MOCK.base.usuario_logado };
    setDias((d) => ({ ...d, [data]: { ...d[data], publicacao: { ...pub } } }));
    setPublicando(false);
    setConfirmar(false);
    toast({ titulo: 'Dia publicado', texto: 'A grade foi pros aparelhos dos funcionários.' });
  };

  // a seleção: a caixa do cabeçalho marca a página; a contagem é de todas as páginas (folha 10)
  const pag = paginar(linhas, uo ? null : uoDaEscala, pagina);
  const aoSelecionar = (id, idsPagina, tudo) => setSelecao((s) => {
    const n = new Set(s);
    if (id === '__pagina') { idsPagina.forEach((x) => (tudo ? n.delete(x) : n.add(x))); return n; }
    if (n.has(id)) n.delete(id); else n.add(id);
    return n;
  });
  const marcadas = linhas.filter((e) => selecao.has(e.id));
  const loteBloqueado = marcadas.some(jaSaiu) ? 'Escala que já saiu é só leitura' : null;
  const paginaInteira = pag.paginas > 1 && pag.fatia.every((e) => selecao.has(e.id));

  // a página volta pro topo ao trocar de página (P-20)
  const paginaAnterior = useRef(pagina);
  useEffect(() => { if (paginaAnterior.current !== pagina && rolagem.current) rolagem.current.scrollTop = 0; paginaAnterior.current = pagina; }, [pagina]);

  useDicaNoToque(raiz, bloqueio);

  if (celular && daRef.soNoComputador) return <SoNoComputador qual={daRef.soNoComputador} />;
  if (celular && (avulsa || importar)) return <SoNoComputador qual={avulsa ? 'avulsa' : importar?.etapa === 'validacao' ? 'validacao' : 'importar'} />;

  const colunas = [
    { id: 'rota', rotulo: 'Rota', ordena: true, tdClasse: 'two', celula: (e) => <><b>{e.rota}</b><small>{ROTAS[e.rota]?.nome}</small></> },
    { id: 'origem', rotulo: 'Origem', celula: (e) => <span className="tgx ">{ORIGEM[e.origem]}</span> },
    { id: 'faixa', rotulo: 'Início–fim', tdClasse: 'tn', celula: (e) => fFaixa(e.inicio, e.fim) },
    { id: 'locais', rotulo: 'Locais', alinha: 'r', tdClasse: 'tn', celula: (e) => e.qtd_locais },
    { id: 'veiculo', rotulo: 'Veículo', tdClasse: 'wrap', celula: (e) => <CelulaVeiculo e={e} cs={conflitosDaEscala(e.id, pend.conflitos, porId)} /> },
    { id: 'equipe', rotulo: 'Funcionário · auxiliar', tdClasse: 'two', celula: (e) => <CelulaEquipe e={e} cs={conflitosDaEscala(e.id, pend.conflitos, porId)} /> },
    { id: 'km', rotulo: 'Km previsto', alinha: 'r', dica: DICA_KM, iconeDica: Info, celula: (e) => numero(e.km_previsto, 1) },
    { id: 'custo', rotulo: 'Custo previsto', alinha: 'r', tdClasse: (e) => (e.custo_previsto?.ajustado != null ? 'two tn' : 'tn'), celula: (e) => <CelulaCusto e={e} /> },
    { id: 'status', rotulo: 'Status', tdClasse: (e) => (conflitosDaEscala(e.id, pend.conflitos, porId).length ? 'two' : undefined), celula: (e) => <CelulaStatus e={e} cs={conflitosDaEscala(e.id, pend.conflitos, porId)} /> },
    { id: 'acoes', rotulo: '', thClasse: 'ca', tdClasse: 'ca', celula: (e) => <MenuLinha e={e} aoEditar={() => abreEscala(e)} aoVerViagem={() => verViagem(e)} /> },
  ];

  // ---------- o conteúdo ----------
  let conteudo;
  if (falta) {
    conteudo = (
      <div className="tw t03-caixa">
        <Pedido falta={falta} texto={falta === 'uc' ? 'A programação mostra as escalas da unidade de controle no dia.' : 'A programação mostra as escalas do dia escolhido.'}
          aoEscolher={() => abreChip(falta === 'uc' ? 'UC' : 'Data')} />
      </div>
    );
  } else if (!escalasDoDia.length) {
    // o dia sem escala (R9, T03-10): depois de hoje, a véspera ainda não gerou; antes, o vazio só com o título
    const futuro = data > HOJE;
    conteudo = (
      <div className="tw t03-caixa">
        {celular ? null : <CabecalhoVazio desc={desc} />}
        <div className="t03-vazio">
          <div className="sx" style={{ flex: 1 }} role="status">
            <span className="si"><Icone de={CalendarClock} /></span>
            <b>{`Nenhuma escala em ${dataCurta(data)}`}</b>
            {futuro ? <span>{celular ? `As rotas fixas geram a escala na véspera, às${NB}18:00.` : `As rotas fixas geram a escala na véspera, às${NB}18:00. Pra adiantar, importe a planilha ou crie uma escala avulsa.`}</span> : null}
            {futuro && !celular ? (
              <div className="row" style={{ marginTop: 'var(--space-2)', gap: 'var(--space-2)', justifyContent: 'center' }}>
                <button type="button" className="bt s sm lead" onClick={() => setImportar({ etapa: 'envio' })}><Icone de={Upload} />Importar</button>
                <button type="button" className="bt s sm lead nar" onClick={() => setAvulsa({})}><Icone de={Plus} />Escala avulsa</button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    );
  } else if (!linhas.length) {
    conteudo = (
      <div className="tw t03-caixa">
        {celular ? null : <CabecalhoVazio desc={desc} />}
        <Estado titulo="Nenhuma escala neste filtro" texto="Mude a data ou limpe os filtros." acoes={[{ rotulo: 'Limpar filtros', aoClicar: limpaFiltros }]} />
      </div>
    );
  } else if (celular) {
    conteudo = (
      <>
        <Cartoes linhas={linhas.slice(0, mostrar)} agrupa={!uo} pend={pend} porId={porId} contagem={pag.contagem} aoAbrir={(e) => abreEscala(e)} />
        <MostrarMais mostrando={Math.min(mostrar, linhas.length)} total={linhas.length} nome="escalas" aoMais={() => muda({ mostrar: mostrar + 20 })} />
      </>
    );
  } else {
    conteudo = (
      <>
        <Cartao linhas={linhas} colunas={colunas} grupoDe={uo ? null : uoDaEscala} pagina={pag.pagina} desc={desc}
          aoOrdenar={() => mudaRecorte({ ordem: desc ? null : 'desc', pagina: null }, { desmarca: false })}
          selecao={selecao} aoSelecionar={aoSelecionar} aoAbrir={(e) => abreEscala(e)}
          lote={(
            <BarraDeLote n={selecao.size} total={linhas.length} paginaInteira={paginaInteira} bloqueio={loteBloqueado}
              aoMarcarTodas={() => setSelecao(new Set(linhas.map((e) => e.id)))} aoDesmarcar={() => setSelecao(new Set())}
              aoTrocar={(campo) => { const [pri, ...resto] = marcadas.map((e) => e.id); if (pri) setEscalaAlvo({ id: pri, campo, fila: resto, lote: true }); }} />
          )} />
        <Rodape total={pag.total} ini={pag.ini} fim={pag.fim} pagina={pag.pagina} paginas={pag.paginas} nome="escalas"
          aoPagina={(n) => muda({ pagina: n > 1 ? n : null, ref: null, estado: null }, { empilha: true })} />
      </>
    );
  }

  const barra = !falta && escalasDoDia.length ? (
    <BarraDoDia dia={data} escalas={escalasDoDia} pendencias={pend} publicacao={doDia?.publicacao} celular={celular}
      filtrandoPendencias={soPendencias} aoVerPendencias={() => mudaRecorte({ pendencias: soPendencias ? null : '1', pagina: null, mostrar: null })}
      aoPublicar={() => setConfirmar(true)} hrefLog="/log?modulo=programacao-do-dia" aoVerLog={verLog} />
  ) : null;

  return (
    <div ref={raiz} className="t03" style={{ display: 'contents' }}>
      <Topo titulo="Programação do dia" />
      <Toolbar rotulo={celular ? 'Filtros e ações' : 'Programação do dia: filtros e ações'} filtros={filtros} aoMudar={aoMudar}
        aoLimparTudo={() => {}} acoes={acoes}
        busca={{ placeholder: 'Buscar rota, ativo ou funcionário', valor: q, aoMudar: (v) => mudaRecorte({ q: v || null, pagina: null, mostrar: null }) }}
        direita={celular ? { curto: <span className="dsk t03-dsk"><Icone de={Monitor} /><span>Publicar, importar e editar escala ficam no computador</span></span> } : undefined} />
      <div ref={rolagem} className="tcont rola so-y com-respiro t03-pagina" tabIndex={-1}>
        {barra}
        {conteudo}
      </div>
      <ModalEscala alvo={escalaAlvo} escala={escalaAberta} escalasDoDia={escalasDaAberta} celular={celular}
        aoFechar={() => setEscalaAlvo(null)} aoSalvar={salvaEscala} aoVerViagem={verViagem} />
      <ModalAvulsa alvo={celular ? null : avulsa} diaDaTela={data && data >= HOJE ? data : HOJE} escalasDe={(d) => dias[d]?.escalas ?? []} aoFechar={() => setAvulsa(null)} />
      <ModalImportar alvo={celular ? null : importar} dataInicial={dataDaImportacao(data)} aoFechar={() => setImportar(null)} />
      <ConfirmarPublicar aberto={confirmar && !celular} dia={data} escalas={escalasDoDia} publicando={publicando} aoCancelar={() => setConfirmar(false)} aoPublicar={publica} />
    </div>
  );
}

// ---------- as células da tabela (folha 10; a falta e o conflito da folha 14) ----------
function CelulaVeiculo({ e, cs }) {
  if (!e.veiculo) return <span className="ydf">sem veículo</span>;
  const [a, b] = ativoEmBlocos(e.veiculo);
  const corpo = <><span className="seg">{a}</span> <span className="seg">{b}</span></>;
  return cs.some((c) => c.campo === 'veiculo') ? <span className="ydf">{corpo}</span> : corpo;
}
function CelulaEquipe({ e, cs }) {
  const m = cs.some((c) => c.campo === 'motorista');
  const a = cs.some((c) => c.campo === 'auxiliar');
  return (
    <>
      {!e.motorista ? <span className="ydf">sem funcionário</span> : m ? <span className="ydf">{textoPessoa(e.motorista)}</span> : textoPessoa(e.motorista)}
      <small className={a ? 'ydf' : undefined}>{e.auxiliar ? textoPessoa(e.auxiliar) : 'sem auxiliar'}</small>
    </>
  );
}
function CelulaCusto({ e }) {
  const c = e.custo_previsto || {};
  return c.ajustado != null ? <>{dinheiro(c.ajustado)}<small>{`original ${dinheiro(c.original)}`}</small></> : dinheiro(c.original);
}
const textoDoConflito = (cs) => `conflito com ${juntaE([...new Set(cs.map((c) => c.outra?.rota).filter(Boolean))])}`;
function CelulaStatus({ e, cs }) {
  return <><Status escala={e} />{cs.length ? <small className="ycf">{textoDoConflito(cs)}</small> : null}</>;
}

// o ⋯ da linha (folha 07, Menu de ações): Editar escala e Ver viagem; o que não vale fica apagado, com o motivo curto
function ItemMenu({ icone, rotulo, motivo, aoClicar }) {
  return (
    <button type="button" role="menuitem" className={`mi${motivo ? ' ds' : ''}`} aria-disabled={motivo ? 'true' : undefined}
      onClick={(ev) => { ev.stopPropagation(); if (!motivo) aoClicar(); }}>
      <Icone de={icone} />{rotulo}{motivo ? <kbd>{motivo}</kbd> : null}
    </button>
  );
}
function MenuLinha({ e, aoEditar, aoVerViagem }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  const anda = (ev) => {
    if (ev.key !== 'ArrowDown' && ev.key !== 'ArrowUp') return;
    ev.preventDefault();
    const itens = [...ev.currentTarget.querySelectorAll('[role="menuitem"]')];
    const i = itens.indexOf(document.activeElement);
    itens[(i + (ev.key === 'ArrowDown' ? 1 : -1) + itens.length) % itens.length]?.focus();
  };
  return (
    <>
      <button ref={ref} type="button" className="bt g io sm" aria-label="Mais ações" aria-haspopup="menu" aria-expanded={aberto}
        onClick={(ev) => { ev.stopPropagation(); setAberto((v) => !v); }} onKeyDown={(ev) => ev.stopPropagation()}>
        <Icone de={Ellipsis} />
      </button>
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="mn" role="menu" alinha="fim" rotulo={`Ações da escala ${e.rota}`}>
        <div className="t03-menu" onKeyDown={anda} onClick={(ev) => ev.stopPropagation()}>
          <ItemMenu icone={Pencil} rotulo="Editar escala" motivo={jaSaiu(e) ? 'já saiu' : null} aoClicar={() => { setAberto(false); aoEditar(); }} />
          <ItemMenu icone={Truck} rotulo="Ver viagem" motivo={e.viagem ? null : 'sem viagem'} aoClicar={() => { setAberto(false); aoVerViagem(); }} />
        </div>
      </Ancorado>
    </>
  );
}

// a barra de lote no topo da tabela (folha 10): a contagem de todas as páginas, Desmarcar e as trocas, uma escala por vez
function BotaoLote({ rotulo, bloqueio, aoClicar }) {
  const dica = useDica(bloqueio || '');
  return (
    <button type="button" className={`bt s sm${bloqueio ? ' ds' : ''}`} aria-disabled={bloqueio ? 'true' : undefined} data-t03-dica={bloqueio || undefined}
      onClick={() => { if (!bloqueio) aoClicar(); }} {...(bloqueio ? dica : {})}>
      {rotulo}
    </button>
  );
}
function BarraDeLote({ n, total, paginaInteira, bloqueio, aoMarcarTodas, aoDesmarcar, aoTrocar }) {
  const p = usePresenca(n > 0);
  const ultimo = useRef(n);
  if (n) ultimo.current = n;
  if (!p.montado) return null;
  const k = n || ultimo.current;
  return (
    <div ref={p.ref} data-estado={p.estado} className="bb cam-lote" role="region" aria-label="Escalas marcadas">
      <b aria-live="polite">{`${k} ${k === 1 ? 'selecionada' : 'selecionadas'}`}</b>
      {paginaInteira && n < total ? <><span className="hl">a página inteira</span><button type="button" className="bt g sm" onClick={aoMarcarTodas}>{`Marcar as ${total}`}</button></> : null}
      <button type="button" className="bt g sm" onClick={aoDesmarcar}>Desmarcar</button>
      <span style={{ flex: 1 }} />
      <BotaoLote rotulo="Trocar veículo" bloqueio={bloqueio} aoClicar={() => aoTrocar('veiculo')} />
      <BotaoLote rotulo="Trocar funcionário" bloqueio={bloqueio} aoClicar={() => aoTrocar('motorista')} />
    </div>
  );
}

// o cartão da tabela: a barra de lote em cima, a tabela da folha 10 e, quando ela não cabe (tablet e computador apertado),
// a rolagem de lado dentro do cartão, com a 1ª coluna presa e o degradê na borda direita (P8, folhas 04 e 10)
function Cartao({ linhas, colunas, grupoDe, pagina, desc, aoOrdenar, selecao, aoSelecionar, aoAbrir, lote }) {
  const refTw = useRef(null);
  const [rolaDeLado, setRolaDeLado] = useState(false);
  const [noFim, setNoFim] = useState(true);
  useLayoutEffect(() => {
    const tw = refTw.current;
    if (!tw) return undefined;
    const mede = () => {
      const tbl = tw.querySelector('table');
      if (!tbl) return;
      setRolaDeLado(tbl.offsetWidth > tw.clientWidth + 1);
      setNoFim(tw.scrollLeft + tw.clientWidth >= tw.scrollWidth - 1);
      const cc = tw.querySelector('thead th.cc');
      if (cc) tw.style.setProperty('--t03-cc', `${cc.offsetWidth}px`);
    };
    mede();
    const ro = new ResizeObserver(mede);
    ro.observe(tw);
    const tbl = tw.querySelector('table');
    if (tbl) ro.observe(tbl);
    tw.addEventListener('scroll', mede, { passive: true });
    return () => { ro.disconnect(); tw.removeEventListener('scroll', mede); };
  }, [linhas.length]);
  return (
    <div className="ttw t03-cartao">
      {lote}
      <Tabela colunas={colunas} linhas={linhas} grupoDe={grupoDe} rotuloGrupo={(g, n) => `${nomeDaUo(g)} · ${conta(n, 'escala', 'escalas')}`}
        ordem={{ col: 'rota', dir: desc ? 'desc' : 'asc' }} aoOrdenar={aoOrdenar} selecao={selecao} aoSelecionar={aoSelecionar}
        aoAbrir={aoAbrir} pagina={pagina} rotulo="Escalas do dia" refWrap={refTw} fixo={false} cabecalhoPreso rolaDeLado={rolaDeLado} />
      {rolaDeLado && !noFim ? <span className="fade" aria-hidden="true" /> : null}
    </div>
  );
}

// o cabeçalho que fica no vazio e no sem resultado (folha 09: o cabeçalho da tabela fica)
function CabecalhoVazio({ desc }) {
  const dica = useDica(DICA_KM);
  return (
    <table className="tbl" aria-hidden="false">
      <thead>
        <tr>
          <th className="cc" /><th className="so"><span className="hc">Rota<Icone de={desc ? ArrowDown : ArrowUp} t={14} /></span></th>
          <th>Origem</th><th>Início–fim</th><th className="r">Locais</th><th>Veículo</th><th>Funcionário · auxiliar</th>
          <th className="r"><span className="hc">Km previsto<span className="cab-i" tabIndex={0} aria-label={DICA_KM} {...dica}><Icone de={Info} t={14} /></span></span></th>
          <th className="r">Custo previsto</th><th>Status</th><th className="ca" />
        </tr>
      </thead>
    </table>
  );
}

// ---------- o celular: cada escala vira um cartão (folha 10, Tabela no celular), sem caixa e sem ⋯ ----------
function Cartoes({ linhas, agrupa, pend, porId, contagem, aoAbrir }) {
  // de 480 a 767 os cartões vão em duas colunas quando cabem dois de 320 (10-responsividade/regras.md); o grupo fica em cima
  const grupos = [];
  for (const e of linhas) {
    const g = agrupa ? uoDaEscala(e) : '';
    if (!grupos.length || grupos[grupos.length - 1].g !== g) grupos.push({ g, itens: [] });
    grupos[grupos.length - 1].itens.push(e);
  }
  const cartao = (e) => {
    const cs = conflitosDaEscala(e.id, pend.conflitos, porId);
    const m = cs.some((c) => c.campo === 'motorista');
    const a = cs.some((c) => c.campo === 'auxiliar');
    const v = cs.some((c) => c.campo === 'veiculo');
    const [va, vb] = e.veiculo ? ativoEmBlocos(e.veiculo) : [null, null];
    const veiculo = e.veiculo ? <><span className="seg">{va}</span> <span className="seg">{vb}</span></> : null;
    const c = e.custo_previsto || {};
    return (
      <div key={e.id} className="mcd" role="button" tabIndex={0} aria-label={`Escala ${e.rota}, ${ROTAS[e.rota]?.nome}`}
        onClick={() => aoAbrir(e)} onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); aoAbrir(e); } }}>
        <div className="mch"><span className="mct"><span><b>{e.rota}</b></span><small>{ROTAS[e.rota]?.nome}</small></span><span className="tgx ">{ORIGEM[e.origem]}</span></div>
        <div className="mst"><Status escala={e} />{cs.length ? <small className="ycf">{textoDoConflito(cs)}</small> : null}</div>
        <dl className="kvl">
          <dt>Início–fim</dt><dd>{fFaixa(e.inicio, e.fim)}</dd>
          <dt>Locais</dt><dd>{e.qtd_locais}</dd>
          <dt>Veículo</dt><dd>{!e.veiculo ? <span className="ydf">sem veículo</span> : v ? <span className="ydf">{veiculo}</span> : veiculo}</dd>
          <dt>Funcionário · auxiliar</dt>
          <dd>
            {!e.motorista ? <span className="ydf">sem funcionário</span> : m ? <span className="ydf"><PessoaBlocos mat={e.motorista} /></span> : <PessoaBlocos mat={e.motorista} />}
            <small className={a ? 'ydf' : undefined}>{e.auxiliar ? <PessoaBlocos mat={e.auxiliar} /> : 'sem auxiliar'}</small>
          </dd>
          <dt>Km previsto</dt><dd>{numero(e.km_previsto, 1)}</dd>
          <dt>Custo previsto</dt><dd>{c.ajustado != null ? <>{dinheiro(c.ajustado)}<small>{`original ${dinheiro(c.original)}`}</small></> : dinheiro(c.original)}</dd>
        </dl>
      </div>
    );
  };
  return grupos.map(({ g, itens }) => (
    <Fragment key={`g-${g}`}>
      {agrupa ? <span className="mgh">{`${nomeDaUo(g)} · ${conta(contagem[g] || 0, 'escala', 'escalas')}`}</span> : null}
      <div className="t03-cartoes">{itens.map(cartao)}</div>
    </Fragment>
  ));
}

// o momento de edição no celular: o lugar dele, com a frase do que fica no computador (folha 17, seção 4)
function SoNoComputador({ qual }) {
  const [titulo, texto] = SO_NO_COMPUTADOR[qual];
  return (
    <div className="t03 t03-so-computador" role="status" aria-label={`${titulo}: só no computador`}>
      <div>
        <Icone de={Monitor} tamanho={24} />
        <b>{titulo}</b>
        <span className="hl">{texto}</span>
      </div>
    </div>
  );
}

// a confirmação do Publicar o dia (T03-02): sm, sem X; Cancelar e Esc voltam sem publicar (folha 09). A camada fica sempre
// montada (fechada, aberto={false}), pra entrar e sair com o movimento; a largura de 440 vai em linha (a classe sm da peça
// comum perde pra .md.md, contorno local no relatório)
function ConfirmarPublicar({ aberto, dia, escalas, publicando, aoCancelar, aoPublicar }) {
  const [mem, setMem] = useState(() => (aberto ? { dia, escalas } : null));
  useEffect(() => { if (aberto) setMem({ dia, escalas }); }, [aberto, dia, escalas]);
  const v = aberto ? { dia, escalas } : mem;
  const n = v?.escalas.length ?? 0;
  const mot = v ? new Set(v.escalas.map((e) => e.motorista).filter(Boolean)).size : 0;
  const aux = v ? new Set(v.escalas.map((e) => e.auxiliar).filter(Boolean)).size : 0;
  useFocoAoAbrir(aberto, '.md.t03-conf');
  const cancela = () => { if (!publicando) aoCancelar(); };
  return (
    <Modal aberto={aberto} aoFechar={cancela} titulo={v?.dia ? `Publicar a programação de ${dataCurta(v.dia)}?` : ''} tamanho="sm" largura={440} semX classe="t03-conf"
      rodape={(
        <>
          <span className="sp" />
          <button type="button" className="bt s" onClick={cancela}>Cancelar</button>
          <BotaoAcao rotulo="Publicar o dia" carregando={publicando} aoClicar={aoPublicar} />
        </>
      )}>
      {v ? (
        <span className="t03-conf-texto">
          {`${conta(n, 'escala vai', 'escalas vão')} pros aparelhos de ${conta(mot, 'funcionário', 'funcionários')} e ${conta(aux, 'auxiliar', 'auxiliares')}. Depois disso, mudança em escala que ainda não começou vai direto pro aparelho e fica no Log.`}
        </span>
      ) : null}
    </Modal>
  );
}

// a dica no toque (P7, controles.md · Retorno): o toque no i, no Publicar o dia apagado e nas ações apagadas abre o mesmo
// texto, que fecha no toque fora (a peça comum só abre a dica com mouse e teclado)
function useDicaNoToque(raiz, bloqueio) {
  const host = useDicaHost();
  const refBloqueio = useRef(bloqueio);
  refBloqueio.current = bloqueio;
  useEffect(() => {
    const el = raiz.current;
    if (!el || !host) return undefined;
    let aberta = null;
    const texto = (alvo) => alvo.getAttribute('data-t03-dica') || alvo.getAttribute('aria-label') || refBloqueio.current;
    const toque = (ev) => {
      if (ev.pointerType !== 'touch' && ev.pointerType !== 'pen') return;
      const alvo = ev.target.closest?.('[data-t03-dica], .cab-i, .ytb .btn.ds, .chip.off .chip-rot');
      if (!alvo || !el.contains(alvo)) return;
      const t = texto(alvo);
      if (t) { host.mostra(alvo, t, true); aberta = alvo; }
    };
    const fora = (ev) => { if (aberta && !aberta.contains(ev.target)) { host.esconde(); aberta = null; } };
    el.addEventListener('pointerup', toque);
    document.addEventListener('pointerdown', fora, true);
    return () => { el.removeEventListener('pointerup', toque); document.removeEventListener('pointerdown', fora, true); };
  }, [host, raiz]);
}
