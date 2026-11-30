// T04 · Parâmetros (02-telas/T04-parametros): o que governa o resto do sistema, em seis abas, cada uma um cadastro com
// dono (R1). A barra vem antes das abas e muda com elas (C-145); só Motivos filtra. O estado da tela nasce do mock (ou do
// caso do `?ref=`) e morre ao sair (P-05); o recorte (aba, busca, filtros, ordem, página) mora no endereço (P-03).
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Lock, Pencil, Plus } from 'lucide-react';
import { Topo } from '../../casca/Casca.jsx';
import Toolbar from '../../ds/Filtros.jsx';
import Icone from '../../ds/Icone.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { useBusca } from '../../estado/endereco.js';
import { MOCK, USUARIOS, copia } from '../../dados/mock.js';
import { bate } from '../../dados/formatos.js';
import { HOJE, AGORA } from '../../simulacao/relogio.js';
import { arquivoDaAmostra, baixa } from '../../simulacao/baixar.js';
import {
  P, ABAS, ABA, GRUPOS, ordenaLinhas, ordenaJanelas, motivosDoMock, motivosComVolume, ordemDeAbertura, valorDoMotivo, textoFoto,
  assinaturasDoMock, nomeDoRelatorio, novaDoEndereco,
} from './dados.js';
import { AbaModelos, AbaMotivos, AbaJanelas, AbaNotificacoes, AbaIdentidade, AbaEnvio, SemAcesso, SemUc } from './abas.jsx';
import { ModalConfigurar, ModalNovaLinha, ModalMotivo, ModalJanela, ModalLista, ModalIdentidade, ModalAssinatura, Historico } from './modais.jsx';
import { opcoesDeUc } from '../../dados/opcoes.js';
import { LinhaDasAbas, useLarguraUtil } from './pecas.jsx';
import './T04.css';

// o que cada referência pede (estados.md): a aba, o caso do mock e a camada aberta; no celular, os momentos de edição
// abrem a aba na consulta (decisão 27 da matriz), porque o momento não existe ali
function recorteDaRef(ref) {
  const nl = P.modelos_de_ativo.nova_linha_t04_02;
  const nm = P.motivos.novo_motivo_t04_04;
  switch (ref) {
    case 'T04-00': return { aba: 'modelos-de-ativo' };
    case 'T04-01': return { aba: 'modelos-de-ativo', modal: { tipo: 'configurar', dados: { linhaId: P.modelos_de_ativo.aberta_no_t04_01 } }, edicao: true };
    case 'T04-02': return { aba: 'modelos-de-ativo', modal: { tipo: 'novaLinha', dados: { inicial: { modelo: nl.modelo, ano: String(nl.ano), operacao: nl.operacao, copiar: nl.copiar_de } } }, edicao: true };
    case 'T04-03': return { aba: 'motivos' };
    case 'T04-04': return { aba: 'motivos', modal: { tipo: 'motivo', dados: { inicial: { nome: nm.nome, grupo: nm.grupo, quem: nm.quem_escolhe, foto: nm.foto_obrigatoria, cliente: nm.do_cliente, ativo: nm.status === 'ativo' } } }, edicao: true };
    case 'T04-05': return { aba: 'janelas-de-atividade' };
    case 'T04-06': return { aba: 'janelas-de-atividade', modal: { tipo: 'janela', dados: { inicial: P.janelas_de_atividade.nova_janela_t04_06 } }, edicao: true };
    case 'T04-07': return { aba: 'notificacoes' };
    case 'T04-08': return { aba: 'identidade-e-acesso' };
    case 'T04-09': return { aba: 'identidade-e-acesso', usuario: 'bruno-oliveira' };
    case 'T04-10': return { aba: 'notificacoes', modal: { tipo: 'lista', dados: { inicial: P.notificacoes.nova_lista_t04_10 } }, edicao: true };
    case 'T04-11': return { aba: 'identidade-e-acesso', modal: { tipo: 'identidade', dados: {} }, edicao: true };
    case 'T04-12': return { aba: 'envio-de-relatorios' };
    case 'T04-13': return { aba: 'envio-de-relatorios', modal: { tipo: 'assinatura', dados: { inicial: P.envio_de_relatorios.nova_assinatura_t04_13 } }, edicao: true };
    case 'T04-14': return { aba: 'envio-de-relatorios', modal: { tipo: 'historico', dados: { id: 'historico-de-rastreio-mensal' } } };
    case 'T04-15': return { aba: 'envio-de-relatorios', reenvio: true };
    case 'T04-16': return { aba: 'envio-de-relatorios', semAssinatura: true };
    case 'T04-17': return { aba: 'modelos-de-ativo', semUc: true };
    case 'T04-18': return { aba: 'notificacoes', semWhatsapp: true };
    case 'T04-19': return { aba: 'motivos', volume: true, pagina: 1, rolar: 'fim' };
    case 'T04-20': return { aba: 'motivos', volume: true, pagina: 2, mostrar: 40 };
    default: return {};
  }
}

function assinaturasIniciais(daRef) {
  if (daRef.semAssinatura) return [];
  const xs = assinaturasDoMock();
  if (!daRef.reenvio) return xs;
  const r = P.envio_de_relatorios.reenvio_t04_15;
  return xs.map((a) => (a.id === r.assinatura ? { ...a, situacao: r.situacao, reenvio: { pedido_em: r.pedido_em, por: r.por } } : a));
}

// as camadas da tela: cada tipo guarda se está aberto e com que dado, e um número que recomeça o formulário a cada vez
function useCamadas(inicial) {
  const [m, setM] = useState(() => (inicial ? { [inicial.tipo]: { aberto: true, dados: inicial.dados || {}, n: 1 } } : {}));
  const abre = (tipo, dados = {}) => setM((o) => ({ ...o, [tipo]: { aberto: true, dados, n: (o[tipo]?.n || 0) + 1 } }));
  const fecha = (tipo) => setM((o) => (o[tipo] ? { ...o, [tipo]: { ...o[tipo], aberto: false } } : o));
  const de = (tipo) => m[tipo] || { aberto: false, dados: {}, n: 0 };
  return { abre, fecha, de };
}

// Motivos ordena por qualquer coluna (R4); a seta de Usos ordena dentro do grupo, que é como a aba abre
const gIx = (m) => GRUPOS.findIndex((g) => g.id === m.grupo);
function ordenaMotivos(itens, ordem) {
  const base = ordemDeAbertura(itens).map((m, i) => [m, i]);
  if (ordem.col === 'usos') {
    if (ordem.dir === 'desc') return base.map(([m]) => m);
    return base.sort(([a, ia], [b, ib]) => (gIx(a) - gIx(b)) || ((a.usos_30_dias ?? 0) - (b.usos_30_dias ?? 0)) || (ia - ib)).map(([m]) => m);
  }
  return base.sort(([a, ia], [b, ib]) => {
    const x = valorDoMotivo(a, ordem.col); const y = valorDoMotivo(b, ordem.col);
    const c = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'pt-BR', { numeric: true });
    return (ordem.dir === 'desc' ? -c : c) || (ia - ib);
  }).map(([m]) => m);
}
const deOrdem = (s) => { if (!s) return { col: 'usos', dir: 'desc' }; const [col, dir] = s.split('-'); return { col, dir: dir === 'desc' ? 'desc' : 'asc' }; };

export default function T04() {
  const { pega } = useBusca();
  // a referência só dá o ponto de partida: tirar o `ref` do endereço (a pessoa mexeu) não volta a tela pro começo;
  // uma referência nova (pelo palco ou pelo endereço) recomeça a tela no caso dela
  const ref = pega('ref') || pega('estado');
  const caso = useRef(ref);
  if (ref && ref !== caso.current) caso.current = ref;
  return <Tela key={caso.current || 'semente'} caso={caso.current} />;
}

function Tela({ caso }) {
  const { uc: ucGlobal, setUc, faixa, toast } = useGlobal();
  const { pega, lista, muda } = useBusca();
  const daRef = useMemo(() => recorteDaRef(caso), [caso]);
  const celular = faixa === 'mob';
  const [semUcLocal, setSemUcLocal] = useState(!!daRef.semUc);
  const uc = semUcLocal ? null : ucGlobal;
  const usuario = daRef.usuario || MOCK.base.usuario_logado;
  const admin = !!USUARIOS[usuario]?.administrador;
  // o caso do planejador (T04-09) é de quem está logado, não da tela: a referência fica no endereço enquanto ele navega
  const refFixo = caso === 'T04-09' ? caso : null;
  const mudaRecorte = (m, op) => muda({ ...m, ref: refFixo, estado: null }, op);

  // o dado da tela (P-05)
  const [linhas, setLinhas] = useState(() => ordenaLinhas(copia(P.modelos_de_ativo.linhas)));
  const [motivos, setMotivos] = useState(() => (daRef.volume ? motivosComVolume() : motivosDoMock()));
  const [janelas, setJanelas] = useState(() => ordenaJanelas(copia(P.janelas_de_atividade.itens)));
  const [listas, setListas] = useState(() => copia(P.notificacoes.listas));
  const [assinaturas, setAssinaturas] = useState(() => assinaturasIniciais(daRef));
  const [identidade, setIdentidade] = useState(() => copia(P.identidade_e_acesso));
  const whatsapp = daRef.semWhatsapp ? 'nao_ativado' : 'conectado';
  const historicoDoDia = P.notificacoes.historico[whatsapp === 'nao_ativado' ? 'whatsapp_nao_ativado' : 'whatsapp_conectado'];

  // o recorte (P-03)
  const aba = ABA[pega('aba')] ? pega('aba') : (daRef.aba || 'modelos-de-ativo');
  const abaAtual = ABA[aba];
  const busca = pega('busca') || '';
  const grupo = lista('grupo');
  const foto = pega('foto');
  const status = pega('status');
  const ordem = deOrdem(pega('ordem'));
  const ordemHora = pega('hora') === 'asc' ? 'asc' : 'desc';
  const pagina = Number(pega('pagina') || daRef.pagina || 1);
  const mostrar = Number(pega('mostrar') || daRef.mostrar || 20);

  // a Nova assinatura pedida por outra tela (`nova=`, a T11 no Enviar por e-mail) nasce aberta, como a referência;
  // no celular não há edição, e quem não é dono da aba vê a caixa de sem acesso
  const pedidoDeNova = useMemo(() => {
    const a = novaDoEndereco(pega('nova'), lista);
    if (!a || celular || (ABA['envio-de-relatorios'].dono === 'administrador' && !admin)) return null;
    return { tipo: 'assinatura', dados: { inicial: a } };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const inicial = daRef.modal && !(celular && daRef.edicao) ? daRef.modal : pedidoDeNova;
  const cam = useCamadas(inicial);
  // o pedido sai do endereço depois de aberto: recarregar não abre de novo, e o escopo não fica pendurado
  useEffect(() => {
    if (pega('nova') || pega('regional') || pega('uo') || pega('tipo') || pega('motorista')) {
      mudaRecorte({ nova: null, regional: null, uo: null, tipo: null, motorista: null });
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // o toast do reenvio, quando a referência abre depois dele (T04-15)
  useEffect(() => {
    if (!daRef.reenvio) return;
    const a = assinaturas.find((x) => x.situacao === 'reenviando');
    if (a) toast(textoDoReenvio(a, celular));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // a página que rola (C-211): a referência rolada até o fim abre rolada; trocar de aba ou de página leva pro topo
  const rolagem = useRef(null);
  const larguraUtil = useLarguraUtil(rolagem);
  useLayoutEffect(() => {
    if (daRef.rolar === 'fim' && rolagem.current) rolagem.current.scrollTop = rolagem.current.scrollHeight;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const anterior = useRef({ aba, pagina });
  useLayoutEffect(() => {
    const el = rolagem.current;
    if (!el) return;
    if (anterior.current.aba !== aba) {
      // o conteúdo troca no lugar, com opacidade, em 120 (movimento.md · Abas)
      el.setAttribute('data-estado', 'fechado');
      void el.offsetWidth;
      el.setAttribute('data-estado', 'aberto');
      el.scrollTop = 0;
    } else if (anterior.current.pagina !== pagina) el.scrollTop = 0;
    anterior.current = { aba, pagina };
  }, [aba, pagina]);

  // ---------- Motivos: busca, filtros, ordem e página
  const motivosVisiveis = useMemo(() => ordenaMotivos(motivos.filter((m) => bate(m.nome, busca)
    && (!grupo.length || grupo.includes(m.grupo)) && (!foto || textoFoto(m) === foto) && (!status || (m.status || 'ativo') === status)), ordem),
  [motivos, busca, grupo.join(), foto, status, ordem.col, ordem.dir]); // eslint-disable-line react-hooks/exhaustive-deps
  const aoOrdenar = (col) => {
    const nova = ordem.col === col ? { col, dir: ordem.dir === 'asc' ? 'desc' : 'asc' } : { col, dir: col === 'usos' ? 'asc' : 'asc' };
    mudaRecorte({ ordem: nova.col === 'usos' && nova.dir === 'desc' ? null : `${nova.col}-${nova.dir}`, pagina: null, mostrar: null });
  };
  const limpaMotivos = () => mudaRecorte({ busca: null, grupo: null, foto: null, status: null, pagina: null, mostrar: null });

  // ---------- a barra (folha 16): a UC, e só Motivos tem busca e filtros; a ação de cada aba, apagada sem UC
  const semAcesso = abaAtual.dono === 'administrador' && !admin;
  const bloqueio = uc ? null : 'Escolha a unidade de controle primeiro';
  const filtroUc = { id: 'uc', rotulo: 'UC', tipo: 'uc', valor: uc, opcoes: opcoesDeUc() };
  const filtros = aba === 'motivos' && !semAcesso ? [
    filtroUc,
    { id: 'grupo', rotulo: 'Grupo', tipo: 'multipla', valor: grupo, opcoes: GRUPOS.map((g) => ({ valor: g.id, rotulo: g.nome })) },
    { id: 'foto', rotulo: 'Foto', tipo: 'unica', valor: foto, opcoes: [{ valor: 'obrigatória', rotulo: 'obrigatória' }, { valor: 'não pede', rotulo: 'não pede' }] },
    { id: 'status', rotulo: 'Status', tipo: 'unica', valor: status, opcoes: [{ valor: 'ativo', rotulo: 'Ativo' }, { valor: 'inativo', rotulo: 'Inativo' }] },
  ] : [filtroUc];
  const aoMudarFiltro = (id, v) => {
    if (id === 'uc') {
      setSemUcLocal(false);
      setUc(v);
      // trocar a UC volta os filtros pro jeito que a aba abre (C-71)
      mudaRecorte({ busca: null, grupo: null, foto: null, status: null, ordem: null, pagina: null, mostrar: null });
      return;
    }
    mudaRecorte({ [id]: Array.isArray(v) ? (v.length ? v : null) : v, pagina: null, mostrar: null });
  };
  const limpaTudo = (ids) => mudaRecorte(Object.fromEntries([...ids.map((i) => [i, null]), ['pagina', null], ['mostrar', null]]));
  const acoesDaAba = () => {
    if (celular || semAcesso) return [];
    switch (aba) {
      case 'modelos-de-ativo': return [{ id: 'nova-linha', rotulo: 'Nova linha', icone: Plus, primario: true, estreito: true, bloqueado: bloqueio, aoClicar: () => cam.abre('novaLinha') }];
      case 'motivos': return [{ id: 'novo-motivo', rotulo: 'Novo motivo', icone: Plus, primario: true, estreito: true, bloqueado: bloqueio, aoClicar: () => cam.abre('motivo') }];
      case 'janelas-de-atividade': return [{ id: 'nova-janela', rotulo: 'Nova janela', icone: Plus, primario: true, estreito: true, bloqueado: bloqueio, aoClicar: () => cam.abre('janela') }];
      case 'envio-de-relatorios': return [{ id: 'nova-assinatura', rotulo: 'Nova assinatura', icone: Plus, primario: true, estreito: true, bloqueado: bloqueio, aoClicar: () => cam.abre('assinatura') }];
      case 'identidade-e-acesso': return [{ id: 'editar', rotulo: 'Editar', icone: Pencil, bloqueado: bloqueio, aoClicar: () => cam.abre('identidade') }];
      default: return [];
    }
  };
  const linhaDaBarra = () => {
    if (celular || semAcesso) return null;
    if (aba === 'notificacoes') {
      const l = <span className="hl"><Icone de={Lock} t={14} style={{ display: 'inline-block', verticalAlign: '-2px', marginRight: 6 }} />Configurar o canal é permissão de administrador</span>;
      return { longo: l, curto: l };
    }
    if (aba === 'envio-de-relatorios') {
      return {
        longo: <span className="hl">Cada assinatura gera o relatório no horário e manda por e-mail, sem ninguém entrar na plataforma</span>,
        curto: <span className="hl">O relatório chega por e-mail, no horário, sem ninguém entrar na plataforma</span>,
      };
    }
    return null;
  };
  const direita = linhaDaBarra();
  const rotuloDaBarra = semAcesso ? `Parâmetros, ${abaAtual.rotulo}` : aba === 'motivos' ? 'Parâmetros · Motivos: filtros e ações'
    : aba === 'notificacoes' ? 'Parâmetros, Notificações' : `Parâmetros, ${abaAtual.rotulo}: ações`;
  const abreUc = () => document.querySelector('[role="toolbar"] [data-tipo="uc"] .chip-rot')?.click();

  // ---------- as ações de cada aba
  const trocaAba = (id) => mudaRecorte({ aba: id, pagina: null, mostrar: null });
  const aoPagina = (n) => mudaRecorte({ pagina: n > 1 ? n : null }, { empilha: true });
  const aoMais = () => mudaRecorte({ mostrar: mostrar + 20 });
  const excluiLista = (l) => {
    const i = listas.findIndex((x) => x.id === l.id);
    setListas((xs) => xs.filter((x) => x.id !== l.id));
    toast({ titulo: 'Lista excluída', texto: l.nome, desfazer: () => setListas((xs) => { const c = [...xs]; c.splice(i, 0, l); return c; }) });
  };
  const excluiAssinatura = (a) => {
    const i = assinaturas.findIndex((x) => x.id === a.id);
    setAssinaturas((xs) => xs.filter((x) => x.id !== a.id));
    toast({ titulo: 'Assinatura excluída', texto: nomeDoRelatorio(a.relatorio), desfazer: () => setAssinaturas((xs) => { const c = [...xs]; c.splice(i, 0, a); return c; }) });
  };
  const reenvia = (a) => {
    const novo = { ...a, situacao: 'reenviando', reenvio: { pedido_em: `${HOJE}T${AGORA}`, por: usuario } };
    setAssinaturas((xs) => xs.map((x) => (x.id === a.id ? novo : x)));
    cam.fecha('historico');
    toast(textoDoReenvio(novo, celular));
  };

  let conteudo;
  const util = larguraUtil;
  if (semAcesso) conteudo = <SemAcesso aba={abaAtual} faixa={faixa} />;
  else if (!uc) conteudo = <SemUc aba={abaAtual} faixa={faixa} aoEscolher={abreUc} />;
  else if (aba === 'modelos-de-ativo') {
    conteudo = <AbaModelos linhas={linhas} faixa={faixa} util={util} pagina={pagina} mostrar={mostrar} aoPagina={aoPagina} aoMais={aoMais} aoAbrir={(l) => cam.abre('configurar', { linhaId: l.id })} />;
  } else if (aba === 'motivos') {
    conteudo = (
      <AbaMotivos itens={motivosVisiveis} faixa={faixa} pagina={pagina} mostrar={mostrar} ordem={ordem} aoOrdenar={aoOrdenar}
        aoPagina={aoPagina} aoMais={aoMais} aoAbrir={(m) => cam.abre('motivo', { motivo: m })} aoLimpar={limpaMotivos} />
    );
  } else if (aba === 'janelas-de-atividade') {
    conteudo = <AbaJanelas itens={janelas} faixa={faixa} util={util} pagina={pagina} mostrar={mostrar} aoPagina={aoPagina} aoMais={aoMais} aoAbrir={(j) => cam.abre('janela', { janela: j })} />;
  } else if (aba === 'notificacoes') {
    conteudo = (
      <AbaNotificacoes listas={listas} historico={historicoDoDia} whatsapp={whatsapp} faixa={faixa} ordemHora={ordemHora}
        aoOrdenarHora={() => mudaRecorte({ hora: ordemHora === 'asc' ? null : 'asc' })} aoNovaLista={() => cam.abre('lista')}
        aoEditarLista={(l) => cam.abre('lista', { lista: l })} aoExcluirLista={excluiLista} aoExportar={() => baixa(arquivoDaAmostra('exportacao-de-viagens', 'excel'))} />
    );
  } else if (aba === 'envio-de-relatorios') {
    conteudo = (
      <AbaEnvio assinaturas={assinaturas} faixa={faixa} util={util} pagina={pagina} mostrar={mostrar} aoPagina={aoPagina} aoMais={aoMais}
        aoVer={(a) => cam.abre('historico', { id: a.id })} aoEditar={(a) => cam.abre('assinatura', { assinatura: a })} aoExcluir={excluiAssinatura} aoNova={() => cam.abre('assinatura')} />
    );
  } else conteudo = <AbaIdentidade identidade={identidade} faixa={faixa} util={util} />;

  // ---------- as camadas
  const cConf = cam.de('configurar');
  const linhaAberta = cConf.dados.linha || linhas.find((l) => l.id === cConf.dados.linhaId);
  const cHist = cam.de('historico');
  const assinaturaDoHistorico = assinaturas.find((a) => a.id === cHist.dados.id);
  const modaisDeEdicao = !celular;

  return (
    <div className={`t04 t04-raiz t04-${faixa}`}>
      <Topo titulo="Parâmetros" />
      <Toolbar key={`${aba}-${semAcesso}`} rotulo={rotuloDaBarra} filtros={filtros} aoMudar={aoMudarFiltro} aoLimparTudo={limpaTudo} acoes={acoesDaAba()} direita={direita}
        busca={aba === 'motivos' && !semAcesso ? { placeholder: 'Buscar motivo', valor: busca, aoMudar: (t) => mudaRecorte({ busca: t || null, pagina: null, mostrar: null }) } : undefined}
        classe={`ytb tb t04-barra${direita ? ' t04-barra-linha' : ''}`} />
      <LinhaDasAbas abas={ABAS} valor={aba} aoMudar={trocaAba} dono={abaAtual.dono} celular={celular} idPainel="t04-painel" />
      <div ref={rolagem} id="t04-painel" role="tabpanel" aria-labelledby={`aba-${aba}`} tabIndex={-1} data-estado="aberto"
        className="tcont rola so-y com-respiro t04-pagina cam-troca" onClickCapture={(e) => { if (e.target.closest?.('.cab-ordena .cab-i')) e.stopPropagation(); }}>
        {conteudo}
      </div>

      {/* as camadas ficam montadas, fechadas, e abrem com a entrada da folha 09; o `?ref=` já nasce com a dele aberta */}
      <ModalConfigurar aberto={modaisDeEdicao && cConf.aberto && !!linhaAberta} n={cConf.n} linha={linhaAberta || linhas[0]} nova={!!cConf.dados.nova}
        outras={linhas.filter((l) => l.id !== (linhaAberta || linhas[0]).id)} aoFechar={() => cam.fecha('configurar')}
        aoSalvar={(l) => { setLinhas((xs) => ordenaLinhas(xs.some((x) => x.id === l.id) ? xs.map((x) => (x.id === l.id ? l : x)) : [...xs, l])); cam.fecha('configurar'); }} />
      <ModalNovaLinha aberto={modaisDeEdicao && cam.de('novaLinha').aberto} n={cam.de('novaLinha').n} linhas={linhas} inicial={cam.de('novaLinha').dados.inicial}
        aoFechar={() => cam.fecha('novaLinha')} aoCriar={(l) => { cam.fecha('novaLinha'); cam.abre('configurar', { linha: l, nova: true }); }} />
      <ModalMotivo aberto={modaisDeEdicao && cam.de('motivo').aberto} n={cam.de('motivo').n} motivo={cam.de('motivo').dados.motivo} inicial={cam.de('motivo').dados.inicial}
        aoFechar={() => cam.fecha('motivo')}
        aoSalvar={(m) => { setMotivos((xs) => (xs.some((x) => x.id === m.id) ? xs.map((x) => (x.id === m.id ? m : x)) : [...xs, m])); cam.fecha('motivo'); }} />
      <ModalJanela aberto={modaisDeEdicao && cam.de('janela').aberto} n={cam.de('janela').n} janela={cam.de('janela').dados.janela} inicial={cam.de('janela').dados.inicial}
        aoFechar={() => cam.fecha('janela')}
        aoSalvar={(j) => { setJanelas((xs) => ordenaJanelas(xs.some((x) => x.id === j.id) ? xs.map((x) => (x.id === j.id ? j : x)) : [...xs, j])); cam.fecha('janela'); }} />
      <ModalLista aberto={modaisDeEdicao && cam.de('lista').aberto} n={cam.de('lista').n} lista={cam.de('lista').dados.lista} inicial={cam.de('lista').dados.inicial}
        aoFechar={() => cam.fecha('lista')}
        aoSalvar={(l) => { setListas((xs) => (xs.some((x) => x.id === l.id) ? xs.map((x) => (x.id === l.id ? l : x)) : [...xs, l])); cam.fecha('lista'); }} />
      <ModalIdentidade aberto={modaisDeEdicao && cam.de('identidade').aberto} n={cam.de('identidade').n} identidade={identidade}
        aoFechar={() => cam.fecha('identidade')} aoSalvar={(x) => { setIdentidade(x); cam.fecha('identidade'); }} />
      <ModalAssinatura aberto={modaisDeEdicao && cam.de('assinatura').aberto} n={cam.de('assinatura').n} assinatura={cam.de('assinatura').dados.assinatura}
        inicial={cam.de('assinatura').dados.inicial} usuario={usuario} aoFechar={() => cam.fecha('assinatura')}
        aoSalvar={(a) => { setAssinaturas((xs) => (xs.some((x) => x.id === a.id) ? xs.map((x) => (x.id === a.id ? a : x)) : [...xs, a])); cam.fecha('assinatura'); }} />
      <Historico aberto={cHist.aberto && !!assinaturaDoHistorico} n={cHist.n} assinatura={assinaturaDoHistorico || assinaturas[0] || null} celular={celular}
        aoFechar={() => cam.fecha('historico')} aoReenviar={reenvia} />
    </div>
  );
}

// o toast do reenvio (T04-15): no celular, o curto
function textoDoReenvio(a, celular) {
  const nome = nomeDoRelatorio(a.relatorio);
  return { titulo: 'Reenvio na fila', texto: celular ? `${nome} sai de novo em alguns minutos.` : `${nome} sai de novo em alguns minutos, com o escopo da assinatura.` };
}
