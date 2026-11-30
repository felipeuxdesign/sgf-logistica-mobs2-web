// As 13 telas do menu, na ordem e nas seções da sidebar (C-36), com o endereço de cada uma (P-03)
// e o ícone do dicionário (05-recursos/icones/icones.md, folha 03).
import { Map, Route, CalendarClock, SlidersHorizontal, Radio, History, Milestone, Truck, TriangleAlert, MapPinned, LayoutDashboard, FileChartColumn, ScrollText } from 'lucide-react';

export const SECOES = ['Planejamento', 'Monitoramento', 'Análise', 'Configurações'];

export const TELAS = [
  { cod: 'T01', nome: 'Áreas', caminho: '/areas', secao: 'Planejamento', icone: Map },
  { cod: 'T02', nome: 'Rotas', caminho: '/rotas', secao: 'Planejamento', icone: Route },
  { cod: 'T03', nome: 'Programação do dia', caminho: '/programacao-do-dia', secao: 'Planejamento', icone: CalendarClock },
  { cod: 'T04', nome: 'Parâmetros', caminho: '/parametros', secao: 'Planejamento', icone: SlidersHorizontal },
  { cod: 'T05', nome: 'Ao vivo', caminho: '/ao-vivo', secao: 'Monitoramento', icone: Radio },
  { cod: 'T06', nome: 'Replay', caminho: '/replay', secao: 'Monitoramento', icone: History },
  { cod: 'T07', nome: 'Controle de passagem', caminho: '/controle-de-passagem', secao: 'Monitoramento', icone: Milestone },
  { cod: 'T08', nome: 'Gestão de viagens', caminho: '/gestao-de-viagens', secao: 'Monitoramento', icone: Truck },
  { cod: 'T09', nome: 'Violações e ocorrências', caminho: '/violacoes-e-ocorrencias', secao: 'Monitoramento', icone: TriangleAlert },
  { cod: 'T10', nome: 'Registros de áreas', caminho: '/registros-de-areas', secao: 'Monitoramento', icone: MapPinned },
  { cod: 'T11', nome: 'Indicadores operacionais', caminho: '/indicadores-operacionais', secao: 'Monitoramento', icone: LayoutDashboard },
  { cod: 'T12', nome: 'Relatórios', caminho: '/relatorios', secao: 'Análise', icone: FileChartColumn },
  { cod: 'T13', nome: 'Log', caminho: '/log', secao: 'Configurações', icone: ScrollText },
];

export const telaPorCaminho = (p) => TELAS.find((t) => t.caminho === p);
export const telaPorCodigo = (c) => TELAS.find((t) => t.cod === c);
