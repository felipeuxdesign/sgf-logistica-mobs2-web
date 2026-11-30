// T12 · Relatórios: o que a tela tira do mock (04-dados/mock/relatorios.json e os arquivos de onde cada filtro vem).
// Nenhum número é escrito aqui: os 13 relatórios, os limites, os modais desenhados, a prévia e as opções de cada lista
// saem do mock; o que nenhum quadro desenha segue a matriz (09-interacao/telas/T12.md, decisões D 28/11).
import { FileText, Package, Ruler, Warehouse, Bell, MapPinned, MapPin, Milestone, Navigation, Gauge, Users, ScrollText, FileSpreadsheet } from 'lucide-react';
import { MOCK, PESSOAS, UOS, ATIVOS, ROTAS } from '../../dados/mock.js';
import { numero, metros, pessoa } from '../../dados/formatos.js';

const R = MOCK.relatorios;
export const RELATORIOS = R.relatorios;
export const PREVIA = RELATORIOS.find((r) => r.id === 'historico-de-rastreio').previa;
export const porId = (id) => RELATORIOS.find((r) => r.id === id);
export const momentoDe = (ref) => R.momentos.find((m) => m.referencia === ref);

// o ícone do conceito, pelo dicionário da folha 03 (tela.md, Elemento-assinatura)
export const ICONES = {
  'boletim-de-viagem': FileText,
  'resultado-das-entregas': Package,
  quilometragem: Ruler,
  'saida-e-retorno-a-uo': Warehouse,
  'alertas-e-tratativas': Bell,
  'registros-de-areas': MapPinned,
  'tempo-em-parada': MapPin,
  'passagem-no-local': Milestone,
  'historico-de-rastreio': Navigation,
  'eventos-de-conducao': Gauge,
  'controle-de-tripulacoes': Users,
  'log-de-alteracoes': ScrollText,
  'exportacao-de-viagens': FileSpreadsheet,
};

// a concordância com a primeira palavra do nome (D 28/11, 13): o toast "baixado" e o aviso "Não deu pra gerar o/a"
const GENERO = {
  'boletim-de-viagem': 'o', 'resultado-das-entregas': 'o', quilometragem: 'a', 'saida-e-retorno-a-uo': 'a',
  'alertas-e-tratativas': 'os', 'registros-de-areas': 'os', 'tempo-em-parada': 'o', 'passagem-no-local': 'a',
  'historico-de-rastreio': 'o', 'eventos-de-conducao': 'os', 'controle-de-tripulacoes': 'o', 'log-de-alteracoes': 'o',
  'exportacao-de-viagens': 'a',
};
const BAIXADO = { o: 'baixado', a: 'baixada', os: 'baixados', as: 'baixadas' };
export const tituloDoToast = (rel) => `${rel.nome} ${BAIXADO[GENERO[rel.id] || 'o']}`;
export const tituloDoAviso = (rel) => `Não deu pra gerar ${GENERO[rel.id] || 'o'} ${rel.nome}`;

export const NOME_FORMATO = { pdf: 'PDF', excel: 'Excel' };

// o limite no subtítulo do modal (R2): "um dia" no Boletim, "até N dias" nos outros
export const textoDoLimite = (rel) => (rel.limite.dias === 1 ? 'um dia' : `até ${rel.limite.dias} dias`);

// os campos do período, quando o relatório não tem quadro (D 28/11, 2): os quatro campos do período e o Formato
const CAMPOS_DO_PERIODO = [
  { id: 'data_inicial', rotulo: 'Data inicial', tipo: 'data', obrigatorio: true },
  { id: 'hora_inicial', rotulo: 'Hora inicial', tipo: 'hora', obrigatorio: true },
  { id: 'data_final', rotulo: 'Data final', tipo: 'data', obrigatorio: true },
  { id: 'hora_final', rotulo: 'Hora final', tipo: 'hora', obrigatorio: true },
];

// o modal de cada relatório: o do quadro, quando tem (relatorios.json, modal), ou o montado pela regra
export function modalDe(rel) {
  const m = rel.modal || {};
  const subtitulo = m.subtitulo || `${rel.entrega} · ${textoDoLimite(rel)}`;
  let campos = m.campos;
  if (!campos) {
    campos = [...CAMPOS_DO_PERIODO];
    campos.push(rel.formatos.length > 1
      ? { id: 'formato', rotulo: 'Formato', tipo: 'alternador', obrigatorio: false, opcoes: rel.formatos }
      : { id: 'formato', rotulo: 'Formato', tipo: 'formato_unico', obrigatorio: false, opcoes: rel.formatos });
  }
  return { titulo: m.titulo || `Exportar ${rel.nome}`, subtitulo, campos, aviso: m.aviso || null, largura: rel.id === 'historico-de-rastreio' ? 800 : null };
}

// os valores com que cada modal abre (tela.md, Semente; a matriz, linha de cada cartão): o recorte do quadro dele
const LOG = MOCK.log;
export function valoresIniciais(rel) {
  const deMomento = (ref) => paraCampos(momentoDe(ref).valores);
  switch (rel.id) {
    case 'boletim-de-viagem': return deMomento('T12-01');
    case 'quilometragem': return deMomento('T12-04');
    case 'passagem-no-local': return deMomento('T12-09');
    case 'historico-de-rastreio': return deMomento('T12-12');
    case 'eventos-de-conducao': return deMomento('T12-10');
    case 'controle-de-tripulacoes': return deMomento('T12-11');
    case 'log-de-alteracoes':
      return { data_inicial: LOG.periodo_padrao.inicio, hora_inicial: '00:00', data_final: LOG.periodo_padrao.fim, hora_final: '23:59', modulo: [], acao: [], usuario: [], formato: 'excel' };
    default: {
      // os seis sem quadro: os 31 dias de 17/08 a 16/09, como os outros relatórios de 31 dias (T12-04, T12-10, T12-11)
      const p = momentoDe('T12-04').valores;
      return { data_inicial: p.inicio.slice(0, 10), hora_inicial: p.inicio.slice(11), data_final: p.fim.slice(0, 10), hora_final: p.fim.slice(11), formato: rel.formatos.length > 1 ? 'pdf' : rel.formatos[0] };
    }
  }
}
// o momento do mock (inicio e fim com data e hora) vira os campos do modal
export function paraCampos(val) {
  const v = { ...val };
  if (val.inicio) { v.data_inicial = val.inicio.slice(0, 10); v.hora_inicial = val.inicio.slice(11, 16); delete v.inicio; }
  if (val.fim) { v.data_final = val.fim.slice(0, 10); v.hora_final = val.fim.slice(11, 16); delete v.fim; }
  if ('tipo_de_evento' in v) v.tipo_de_evento = v.tipo_de_evento || [];
  return v;
}

// ---------- as opções de cada lista (filtros.md, "Os campos de escolha de dentro dos modais"; a matriz) ----------
const ativoTexto = (a) => `${a.codigo} | ${a.placa} | ${a.modelo} - ${a.ano}`;
const UOS_DA_UC = MOCK.base.uos;
const IND = MOCK.indicadores.eventos_de_conducao;
const TRIP = MOCK.passagem.tripulacoes;
const FORA = TRIP._fora_da_base;
const nomeDaUo = (id) => UOS[id]?.nome || FORA.uos.find((u) => u.id === id)?.nome || id;

// UO: as UOs da UC (base.json)
export const opcoesUo = () => UOS_DA_UC.map((u) => ({ valor: u.id, rotulo: u.nome }));
// Ativo: os ativos da UC, código - placa - modelo - ano (base.json); busca pelo código, pela placa e pelo modelo
export const opcoesAtivo = () => MOCK.base.ativos.map((a) => ({ valor: a.codigo, rotulo: ativoTexto(a), segmentos: [a.codigo, a.placa, `${a.modelo} - ${a.ano}`], sep: ' | ' }));
// Motorista: os motoristas, matrícula - nome (base.json, pessoas)
export const opcoesMotorista = () => MOCK.base.pessoas.filter((p) => p.papel === 'motorista').map((p) => ({ valor: p.matricula, rotulo: pessoa(p.matricula), segmentos: [p.matricula, p.nome] }));
// Rota: as rotas com viagem no dia, código · nome (viagens.json, rotas.json)
export function opcoesRota(dia) {
  const codigos = [...new Set(MOCK.viagens.viagens.filter((v) => v.id.slice(0, 10) === dia).map((v) => v.rota))];
  return codigos.map((c) => ({ valor: c, rotulo: `${c} · ${ROTAS[c]?.nome ?? ''}` }));
}
// Eventos de condução: as listas da aba de origem (indicadores.json, eventos_de_conducao)
export const opcoesRegional = () => IND.regionais.map((r) => ({ valor: r.id, rotulo: r.nome }));
export const opcoesUoDosEventos = () => IND.uos.map((u) => ({ valor: u.uo || u.uo_nome, rotulo: u.uo ? nomeDaUo(u.uo) : u.uo_nome }));
export const opcoesTipoDeEvento = () => IND.tipos.map((t) => ({ valor: t.id, rotulo: t.nome }));
export function opcoesMotoristaDosEventos() {
  const rec = IND.recortes.find((r) => r.id === 'abertura');
  return rec.motoristas_com_mais_eventos.map((m) => (m.motorista
    ? { valor: m.motorista, rotulo: pessoa(m.motorista), segmentos: [m.motorista, PESSOAS[m.motorista]?.nome ?? ''] }
    : { valor: m.motorista_texto, rotulo: m.motorista_texto, segmentos: m.motorista_texto.split(' - ') }));
}
// Controle de tripulações: as listas da aba de origem (passagem.json, tripulacoes): as 6 UOs, os ativos e os motoristas das linhas
export const opcoesUoDasTripulacoes = () => [...new Set(TRIP.linhas.map((l) => l.uo))].map((id) => ({ valor: id, rotulo: nomeDaUo(id) }));
export function opcoesAtivoDasTripulacoes() {
  return TRIP.linhas.map((l) => {
    const cod = l.ativo || l._fora_da_base?.ativo;
    const a = ATIVOS[cod] || FORA.ativos.find((x) => x.codigo === cod);
    return a ? { valor: a.codigo, rotulo: ativoTexto(a), segmentos: [a.codigo, a.placa, `${a.modelo} - ${a.ano}`], sep: ' | ' } : null;
  }).filter(Boolean);
}
export function opcoesMotoristaDasTripulacoes() {
  return TRIP.linhas.map((l) => {
    const mat = l.motorista || l._fora_da_base?.motorista;
    const p = PESSOAS[mat] || FORA.pessoas.find((x) => x.matricula === mat);
    return p ? { valor: p.matricula, rotulo: `${p.matricula} - ${p.nome}`, segmentos: [p.matricula, p.nome] } : null;
  }).filter(Boolean);
}
// Log de alterações: as do modal do T13-01 (log.json)
export const opcoesModulo = () => LOG.modulos.map((m) => ({ valor: m.id, rotulo: m.nome }));
export const opcoesAcao = () => LOG.acoes.map((a) => ({ valor: a.id, rotulo: a.nome }));

// Local salvo: os locais salvos da UO, ativos, primeiro os da operação e depois as residências (passagem.json, locais_salvos),
// com o tipo e o raio embaixo do nome, em minúscula (R12)
const LS = MOCK.passagem.locais_salvos;
export function opcoesLocalSalvo(uo) {
  const grupoDe = (tipo) => LS.tipos.find((t) => t.id === tipo)?.grupo;
  const daUo = LS.itens.filter((l) => l.uo === uo && l.status === 'ativo');
  const ordem = [...daUo.filter((l) => grupoDe(l.tipo) !== 'residencia_de_colaborador'), ...daUo.filter((l) => grupoDe(l.tipo) === 'residencia_de_colaborador')];
  return ordem.map((l) => ({ valor: l.id, rotulo: l.nome, sub: `${(LS.tipos.find((t) => t.id === l.tipo)?.rotulo || '').toLowerCase()} · raio de ${metros(l.raio_m)}` }));
}
export const rodapeDosLocais = (uo, n) => `${n} ${n === 1 ? 'local salvo' : 'locais salvos'} do ${nomeDaUo(uo)} · os mesmos do Controle de passagem`;

// o número da prévia: 4.200 vira "4.200"
export const linhasNoPeriodo = () => numero(PREVIA.linhas_no_periodo_cerca_de);
export { nomeDaUo, ativoTexto };
