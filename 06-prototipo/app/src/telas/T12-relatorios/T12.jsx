// T12 · Relatórios (02-telas/T12-relatorios): os 13 relatórios da operação em cartões, na ordem do trabalho (R1). O cartão
// inteiro abre a exportação daquele relatório, com só os filtros dele e o limite no subtítulo do modal (R2, R3); a busca olha
// o nome e o que o relatório entrega (R9); sem UC, a grade dá lugar ao pedido (R14). A grade não pagina: os 13 cabem numa
// página, que rola por baixo da topbar e da barra quando não cabe (C-211). Nada se guarda: o modal nasce do mock (P-05).
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ChevronRight, SearchX } from 'lucide-react';
import { Topo } from '../../casca/Casca.jsx';
import Toolbar from '../../ds/Filtros.jsx';
import { Estado, Pedido } from '../../ds/Estados.jsx';
import Icone from '../../ds/Icone.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { useBusca } from '../../estado/endereco.js';
import { MOCK } from '../../dados/mock.js';
import { bate } from '../../dados/formatos.js';
import ExportarRelatorio from './Exportar.jsx';
import { RELATORIOS, ICONES, NOME_FORMATO, momentoDe, paraCampos } from './dados.js';
import { opcoesDeUc } from '../../dados/opcoes.js';
import './T12.css';

// a busca do T12-03 é a do caso (casos.json, busca-sem-resultado): “combustível”
const BUSCA_DO_CASO = (MOCK.casos.casos.find((c) => c.referencia === 'T12-03')?.descricao.match(/“(.+?)”/) || [])[1] || '';

// o que cada referência pede (02-telas/T12-relatorios/estados.md): o modal aberto, com o recorte do quadro, e o resto
function recorteDaRef(ref) {
  const modal = (id, extra = {}) => ({ abre: id, valores: paraCampos(momentoDe(ref).valores), ...extra });
  switch (ref) {
    case 'T12-01': return modal('boletim-de-viagem');
    case 'T12-02': return modal('quilometragem');
    case 'T12-03': return { busca: BUSCA_DO_CASO, focaBusca: true };
    case 'T12-04': return modal('quilometragem', { gerando: true });
    case 'T12-05': return modal('quilometragem', { falhou: true });
    case 'T12-06': return { toast: momentoDe('T12-06').toast, marcado: momentoDe('T12-06').cartao_em_hover };
    case 'T12-07': case 'T12-08': return modal('historico-de-rastreio');
    case 'T12-09': return modal('passagem-no-local', { lista: momentoDe('T12-09').lista_aberta });
    case 'T12-10': return modal('eventos-de-conducao');
    case 'T12-11': return modal('controle-de-tripulacoes');
    case 'T12-12': return modal('historico-de-rastreio', { tocados: ['ativo'] });
    case 'T12-13': return { semUc: true };
    default: return {};
  }
}

function Cartao({ rel, marcado, aoAbrir, aoEntrar, aoSair }) {
  return (
    <button type="button" className={`rpc${marcado ? ' hv' : ''}`} aria-haspopup="dialog" onClick={aoAbrir} onPointerEnter={aoEntrar} onPointerLeave={aoSair}>
      <span className="rpc-h">
        <span className="rpc-i"><Icone de={ICONES[rel.id]} /></span>
        <span style={{ flex: 1, minWidth: 0 }}>{rel.nome}</span>
        <Icone de={ChevronRight} style={{ color: 'var(--subtle-foreground)' }} />
      </span>
      <span className="rpc-d">{rel.entrega}</span>
      <span className="rpc-f">{rel.formatos.map((f) => <span key={f} className="tgx ">{NOME_FORMATO[f]}</span>)}</span>
    </button>
  );
}

export default function T12() {
  const { uc: ucGlobal, setUc, toast, faixa } = useGlobal();
  const { pega, muda } = useBusca();
  const ref = pega('ref') || pega('estado');
  const daRef = useMemo(() => recorteDaRef(ref), [ref]);

  const [semUcLocal, setSemUcLocal] = useState(!!daRef.semUc);
  // o modal fica sempre montado, fechado até um cartão abrir (a entrada anima); pelo endereço, nasce aberto, sem animar
  const [modal, setModal] = useState(() => (daRef.abre ? { id: daRef.abre, sessao: 1, inicial: daRef } : { id: RELATORIOS[0].id, sessao: 0, inicial: null }));
  const [aberto, setAberto] = useState(!!daRef.abre);
  const [marcado, setMarcado] = useState(daRef.abre || daRef.marcado || null);
  const sessoes = useRef(1);
  const uc = semUcLocal ? null : ucGlobal;

  // o recorte vive no endereço (P-03); a referência só dá o ponto de partida, e qualquer gesto da pessoa a tira de lá
  const busca = pega('busca') ?? daRef.busca ?? '';
  const tiraRef = (m = {}) => muda({ busca: busca || null, ...m, ref: null, estado: null });

  // a referência que chega com a tela já aberta (pelo palco ou pelo endereço) monta a tela naquele ponto
  const refAplicada = useRef(ref);
  useLayoutEffect(() => {
    if (ref === refAplicada.current || !ref) { refAplicada.current = ref; return; }
    refAplicada.current = ref;
    setSemUcLocal(!!daRef.semUc);
    sessoes.current += 1;
    if (daRef.abre) setModal({ id: daRef.abre, sessao: sessoes.current, inicial: daRef });
    setAberto(!!daRef.abre);
    setMarcado(daRef.abre || daRef.marcado || null);
  }, [ref, daRef]);
  // o toast do T12-06 e o foco na busca do T12-03 (a pessoa acabou de digitar)
  useEffect(() => {
    if (daRef.toast) toast({ titulo: daRef.toast.titulo, texto: daRef.toast.detalhe });
    if (daRef.focaBusca) document.querySelector('.ytb .search input, .mtb .msr input')?.focus({ preventScroll: true });
  }, [ref]); // eslint-disable-line react-hooks/exhaustive-deps

  const lista = useMemo(() => RELATORIOS.filter((r) => bate(`${r.nome} ${r.entrega}`, busca)), [busca]);

  const abre = (id) => {
    sessoes.current += 1;
    setModal({ id, sessao: sessoes.current, inicial: null });
    setAberto(true);
    setMarcado(id);
    if (ref) tiraRef();
  };
  const fecha = () => { setAberto(false); if (ref) tiraRef(); };
  const gerou = () => { setAberto(false); if (ref) tiraRef(); };
  const mexeu = () => { if (ref) tiraRef(); };

  const filtros = [{ id: 'uc', rotulo: 'UC', tipo: 'uc', valor: uc, opcoes: opcoesDeUc() }];
  const aoMudar = (id, v) => {
    if (id !== 'uc') return;
    // o X esvazia a UC do protótipo inteiro (C-155, P-21); escolher volta a grade, e a busca continua valendo (D 28/11, 12)
    setSemUcLocal(false);
    setUc(v);
    if (ref) tiraRef();
  };
  const limpaBusca = () => {
    tiraRef({ busca: null });
    document.querySelector('.ytb .search input, .mtb .msr input')?.focus({ preventScroll: true });
  };

  let conteudo;
  if (!uc) {
    conteudo = (
      <div className="tw" style={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column' }}>
        <Pedido falta="uc" texto="Os relatórios saem com os dados da unidade de controle escolhida." aoEscolher={() => document.querySelector('[data-tipo="uc"] .chip-rot')?.click()} />
      </div>
    );
  } else if (!lista.length) {
    conteudo = (
      <div className="tw" style={{ flex: '1 1 auto', display: 'flex' }}>
        <Estado icone={SearchX} titulo={`Nenhum relatório com “${busca.trim()}”`}
          texto={`A busca olha o nome e o que cada relatório entrega. Limpe pra ver os ${RELATORIOS.length}.`}
          acoes={[{ rotulo: 'Limpar busca', aoClicar: limpaBusca }]} />
      </div>
    );
  } else {
    conteudo = (
      <div className="rpg">
        {lista.map((r) => (
          <Cartao key={r.id} rel={r} marcado={marcado === r.id} aoAbrir={() => abre(r.id)}
            aoEntrar={() => { if (!aberto && marcado && marcado !== r.id) setMarcado(null); }}
            aoSair={() => { if (!aberto && marcado === r.id) setMarcado(null); }} />
        ))}
      </div>
    );
  }

  return (
    <div className={`t12 t12-${faixa}`}>
      <Topo titulo="Relatórios" />
      <Toolbar rotulo="Relatórios: filtros e ações" filtros={filtros} aoMudar={aoMudar} aoLimparTudo={() => {}}
        busca={{ placeholder: MOCK.relatorios.busca.placeholder, valor: busca, aoMudar: (x) => tiraRef({ busca: x || null }) }} />
      <div className="tcont rola so-y com-respiro t12-pagina" tabIndex={-1}>
        {conteudo}
      </div>
      <ExportarRelatorio relatorioId={modal.id} sessao={modal.sessao} inicial={modal.inicial} aberto={aberto} aoFechar={fecha} aoGerou={gerou} aoMexer={mexeu} />
    </div>
  );
}
