// O app: as 13 rotas (P-03), a / abrindo o Ao vivo (P-02), a casca, o tema e o movimento no endereço (P-11, P-17).
import { Component, Suspense, lazy, useEffect, useRef } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { EstadoGlobal, useGlobal } from './estado/global.jsx';
import { aplicaTema, aplicaMovimento } from './estado/tema.js';
import { Sidebar, Gaveta } from './casca/Casca.jsx';
import { DicaHost } from './ds/Dica.jsx';
import ToastHost from './ds/Toast.jsx';
import BaseDoMapa from './mapa/BaseDoMapa.jsx';
import { TELAS } from './telas/registro.js';
import { MOCK } from './dados/mock.js';
import { limpaExemplos } from './ds/Filtros.jsx';

const COMPONENTES = {
  T01: lazy(() => import('./telas/T01-areas/T01.jsx')),
  T02: lazy(() => import('./telas/T02-rotas/T02.jsx')),
  T03: lazy(() => import('./telas/T03-programacao-do-dia/T03.jsx')),
  T04: lazy(() => import('./telas/T04-parametros/T04.jsx')),
  T05: lazy(() => import('./telas/T05-ao-vivo/T05.jsx')),
  T06: lazy(() => import('./telas/T06-replay/T06.jsx')),
  T07: lazy(() => import('./telas/T07-controle-de-passagem/T07.jsx')),
  T08: lazy(() => import('./telas/T08-gestao-de-viagens/T08.jsx')),
  T09: lazy(() => import('./telas/T09-violacoes-e-ocorrencias/T09.jsx')),
  T10: lazy(() => import('./telas/T10-registros-de-areas/T10.jsx')),
  T11: lazy(() => import('./telas/T11-indicadores-operacionais/T11.jsx')),
  T12: lazy(() => import('./telas/T12-relatorios/T12.jsx')),
  T13: lazy(() => import('./telas/T13-log/T13.jsx')),
};
const Vitrine = lazy(() => import('./ds/Vitrine.jsx'));

// uma tela que não carrega (ou quebra) não derruba a casca nem as outras: o lugar dela fica vazio até trocar de endereço
class Barreira extends Component {
  constructor(props) { super(props); this.state = { erro: null }; }
  static getDerivedStateFromError(erro) { return { erro }; }
  componentDidCatch(erro) { console.error('A tela não abriu:', erro); } // eslint-disable-line no-console
  componentDidUpdate(antes) { if (antes.chave !== this.props.chave && this.state.erro) this.setState({ erro: null }); }
  render() { return this.state.erro ? null : this.props.children; }
}

// o tema e o movimento seguem o endereço
function Ambiente() {
  const loc = useLocation();
  useEffect(() => {
    const p = new URLSearchParams(loc.search);
    aplicaTema(p.get('tema'));
    aplicaMovimento(p.get('movimento'));
  }, [loc.search]);
  return null;
}

function Moldura() {
  const { faixa, setUc } = useGlobal();
  const loc = useLocation();
  // trocar de tela volta a tela ao estado inicial, a UC junto (direção do Felipe, 29/11): a UC esvaziada pelo X vale só
  // enquanto se está na tela; revê a R12 ("esvaziada aqui, as outras telas também pedem a UC")
  const caminho = useRef(loc.pathname);
  useEffect(() => {
    if (caminho.current === loc.pathname) return;
    caminho.current = loc.pathname;
    setUc(MOCK.base.ucs[0].id);
    limpaExemplos(); // a UC e a UO de exemplo dos chips voltam ao nome de verdade
  }, [loc.pathname, setUc]);
  // o usuário da casca: Thacyo Lima; no caso do planejador na aba do administrador (T04-09), Bruno Oliveira (P-12)
  const ref = new URLSearchParams(loc.search).get('ref') || new URLSearchParams(loc.search).get('estado');
  const usuarioId = ref === 'T04-09' ? 'bruno-oliveira' : undefined;
  const classe = `tela${faixa === 'tab' ? ' dtab' : faixa === 'mob' ? ' dmob' : ''}`;
  return (
    <div className={classe} id="tela">
      {faixa === 'desk' ? <Sidebar usuarioId={usuarioId} /> : null}
      <div className="tmain">
        <Barreira chave={loc.pathname + loc.search}>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Navigate to={{ pathname: '/ao-vivo', search: loc.search }} replace />} />
            {TELAS.map((t) => {
              const C = COMPONENTES[t.cod];
              return <Route key={t.cod} path={t.caminho} element={<C />} />;
            })}
            <Route path="/_vitrine" element={<Vitrine />} />
            <Route path="*" element={<Navigate to={{ pathname: '/ao-vivo', search: loc.search }} replace />} />
          </Routes>
        </Suspense>
        </Barreira>
      </div>
      {faixa !== 'desk' ? <Gaveta usuarioId={usuarioId} /> : null}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <EstadoGlobal>
        <DicaHost>
          <Ambiente />
          <BaseDoMapa />
          <Moldura />
          <ToastHost />
        </DicaHost>
      </EstadoGlobal>
    </BrowserRouter>
  );
}
