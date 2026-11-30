// O pacote do M2 Design System: as peças do protótipo como estão no código, num script só (window.M2), pra as prévias
// e pra quem for construir com elas. Nada aqui redesenha nem copia: cada nome é o export do arquivo de origem, em
// 06-prototipo/app/src. O gerar.mjs empacota este arquivo com o esbuild (React e ReactDOM vêm da página).
import { MemoryRouter } from 'react-router-dom';

import '../../../06-prototipo/app/src/ds/entrada.js';
import { EstadoGlobal, useGlobal, useLargura } from '../../../06-prototipo/app/src/estado/global.jsx';
import { MOCK } from '../../../06-prototipo/app/src/dados/mock.js';
import * as formatos from '../../../06-prototipo/app/src/dados/formatos.js';
import * as relogio from '../../../06-prototipo/app/src/simulacao/relogio.js';
import * as geometria from '../../../06-prototipo/app/src/mapa/geometria.js';

// as peças (src/ds)
import Abas from '../../../06-prototipo/app/src/ds/Abas.jsx';
import Ancorado from '../../../06-prototipo/app/src/ds/Ancorado.jsx';
import { CalendarioDia, CalendarioPeriodo } from '../../../06-prototipo/app/src/ds/Calendario.jsx';
import { Modal, PainelLateral, FolhaDeBaixo, SairSemSalvar } from '../../../06-prototipo/app/src/ds/Camadas.jsx';
import {
  Campo, CampoTexto, TextoLongo, Stepper, CampoData, EntradaDeHora, CampoHora, CampoEscolha, Alternador, Interruptor, Caixa,
} from '../../../06-prototipo/app/src/ds/Campos.jsx';
import { DicaHost, useDica } from '../../../06-prototipo/app/src/ds/Dica.jsx';
import { Estado, Pedido } from '../../../06-prototipo/app/src/ds/Estados.jsx';
import Toolbar, { Chip, ConteudoDoFiltro, BotaoBarra, Atualiza } from '../../../06-prototipo/app/src/ds/Filtros.jsx';
import Icone from '../../../06-prototipo/app/src/ds/Icone.jsx';
import { Opcoes } from '../../../06-prototipo/app/src/ds/Lista.jsx';
import { Sigla } from '../../../06-prototipo/app/src/ds/Sigla.jsx';
import Tabela, { Rodape, MostrarMais, CaixaLinha, ordenar, paginar } from '../../../06-prototipo/app/src/ds/Tabela.jsx';
import TextoCortado from '../../../06-prototipo/app/src/ds/TextoCortado.jsx';
import ToastHost from '../../../06-prototipo/app/src/ds/Toast.jsx';
import { Presenca, usePresenca } from '../../../06-prototipo/app/src/ds/presenca.js';

// a casca
import { Sidebar, Gaveta, Topo } from '../../../06-prototipo/app/src/casca/Casca.jsx';
import Logo from '../../../06-prototipo/app/src/casca/Logo.jsx';

// o mapa
import Mapa, { ControlesDeZoom, NoPonto, useMapa } from '../../../06-prototipo/app/src/mapa/Mapa.jsx';
import BaseDoMapa from '../../../06-prototipo/app/src/mapa/BaseDoMapa.jsx';
import { PainelDeCamadas, TipoDeMapa, ZoomDoMapa, BotaoDoMapa, CamadasNaFolha } from '../../../06-prototipo/app/src/mapa/ControlesDoMapa.jsx';
import { CartaoNoMapa, FolhaNoMapa, CartaoOuFolha, Linha } from '../../../06-prototipo/app/src/mapa/CartaoNoMapa.jsx';
import { CabecalhoDaParada, LinhasDaParada } from '../../../06-prototipo/app/src/mapa/ParadaNoCartao.jsx';
import {
  Uo, Veiculo, Parada, Agrupamento, Area, Previsto, Realizado, EtiquetaDeArea, CercaDaUo,
  DesenhoDaUo, DesenhoDoVeiculo, DesenhoDaParada, DesenhoDaRodela, SeloDoVeiculo,
} from '../../../06-prototipo/app/src/mapa/marcadores.jsx';
import BarraDoPlayer from '../../../06-prototipo/app/src/mapa/BarraDoPlayer.jsx';

// os ícones Lucide que o código usa (a lista sai do código, no gerar.mjs)
import * as Icones from 'm2:icones';

// No artefato o tema vem no data-theme da página; o código lê o data-tema (03-design-system/tokens.css). Um espelha o outro.
function espelhaTema() {
  const r = document.documentElement;
  const copia = () => {
    const t = r.getAttribute('data-theme');
    if (t === 'claro') r.setAttribute('data-tema', 'claro');
    else if (t) r.removeAttribute('data-tema');
  };
  copia();
  new MutationObserver(copia).observe(r, { attributes: true, attributeFilter: ['data-theme'] });
}
if (typeof document !== 'undefined') espelhaTema();

// As camadas (dica, toast, popover, modal) vão pro #tela ou, sem ele, pro #app, como no index.html do protótipo: numa página
// sem nenhum dos dois, o Provedor cria o #app no fim do body antes do primeiro desenho.
function garanteRaizDasCamadas() {
  if (typeof document === 'undefined' || document.getElementById('tela') || document.getElementById('app')) return;
  const d = document.createElement('div');
  d.id = 'app';
  document.body.appendChild(d);
}

// A raiz que toda peça espera, igual à do App.jsx: o endereço (em memória), o estado global (empresa, UC, toasts, a faixa
// de largura), o anfitrião das dicas, a base do mapa (uma vez por página) e o anfitrião dos toasts.
function Provedor({ children, rota = '/' }) {
  garanteRaizDasCamadas();
  return (
    <MemoryRouter initialEntries={[rota]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <EstadoGlobal>
        <DicaHost>
          <BaseDoMapa />
          {children}
          <ToastHost />
        </DicaHost>
      </EstadoGlobal>
    </MemoryRouter>
  );
}

const M2 = {
  Provedor,
  // peças
  Abas, Ancorado, CalendarioDia, CalendarioPeriodo, Modal, PainelLateral, FolhaDeBaixo, SairSemSalvar,
  Campo, CampoTexto, TextoLongo, Stepper, CampoData, EntradaDeHora, CampoHora, CampoEscolha, Alternador, Interruptor, Caixa,
  DicaHost, useDica, Estado, Pedido, Toolbar, Chip, ConteudoDoFiltro, BotaoBarra, Atualiza, Icone, Opcoes, Sigla,
  Tabela, Rodape, MostrarMais, CaixaLinha, TextoCortado, ToastHost, Presenca, usePresenca,
  // casca
  Sidebar, Gaveta, Topo, Logo,
  // mapa
  Mapa, ControlesDeZoom, NoPonto, useMapa, BaseDoMapa, PainelDeCamadas, TipoDeMapa, ZoomDoMapa, BotaoDoMapa, CamadasNaFolha,
  CartaoNoMapa, FolhaNoMapa, CartaoOuFolha, Linha, CabecalhoDaParada, LinhasDaParada,
  Uo, Veiculo, Parada, Agrupamento, Area, Previsto, Realizado, EtiquetaDeArea, CercaDaUo,
  DesenhoDaUo, DesenhoDoVeiculo, DesenhoDaParada, DesenhoDaRodela, SeloDoVeiculo, BarraDoPlayer,
  // apoio: o estado global, os formatos, o relógio fixo, a projeção do mapa, o mock e os ícones
  useGlobal, useLargura, formatos, relogio, geometria, mock: MOCK, Icones, ordenar, paginar,
};

window.M2 = Object.assign(window.M2 || {}, M2);
