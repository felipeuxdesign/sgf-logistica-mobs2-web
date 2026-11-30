// A casca (folhas 04 e 05, C-69): sidebar de 232 com a empresa, os 13 itens e a conta; abaixo de 1200, a gaveta de 264
// por cima, com o véu (C-25); a topbar de 56 com o nome da tela e, no tablet e no celular, o menu antes dele.
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronsUpDown, ChevronUp, Menu, X, Moon, Sun, LogOut, Check } from 'lucide-react';
import { useGlobal } from '../estado/global.jsx';
import { useBusca, useVaiPara } from '../estado/endereco.js';
import { TELAS, SECOES } from '../telas/registro.js';
import { MOCK, USUARIOS } from '../dados/mock.js';
import { EMPRESAS } from '../dados/opcoes.js';
import Icone from '../ds/Icone.jsx';
import Ancorado from '../ds/Ancorado.jsx';
import { Opcoes } from '../ds/Lista.jsx';
import { usePresenca } from '../ds/presenca.js';
import { useDica } from '../ds/Dica.jsx';
import Logo from './Logo.jsx';
import './casca.css';

function Itens({ aoEscolher }) {
  const loc = useLocation();
  const vai = useVaiPara();
  return (
    <div className="sb-itens rola so-y">
      {SECOES.map((s) => (
        <div key={s} role="group" aria-label={s}>
          <div className="grp" aria-hidden="true">{s}</div>
          {TELAS.filter((t) => t.secao === s).map((t) => {
            const on = loc.pathname === t.caminho || (loc.pathname === '/' && t.cod === 'T05');
            return (
              <button key={t.cod} type="button" className={`it${on ? ' on' : ''}`} aria-current={on ? 'page' : undefined}
                onClick={() => { vai(t.caminho); aoEscolher?.(); }}>
                <Icone de={t.icone} />{t.nome}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}

// a empresa: a Log Minas e as de exemplo (base.json, empresas_a_mais; direção do Felipe, 30/11), numa lista que rola.
// Escolher outra troca só o nome aqui: o dado das telas continua o da Log Minas. Na sidebar, a lista tem os 280 da
// folha 04, por cima do conteúdo (no campo de 207, o nome escolhido cortaria); na gaveta, a largura do campo, alinhada
// nas duas beiras dele e sem passar da beira da gaveta pro véu (direção do Felipe, 01/12: abria 28 pra fora)
function Empresa({ naGaveta }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  const { empresa, setEmpresa } = useGlobal();
  const emp = EMPRESAS.find((e) => e.id === empresa) || EMPRESAS[0];
  const dica = useDica(aberto ? '' : emp.nome); // com a lista aberta, a dica não cobre o rótulo
  return (
    <div className="sb-emp">
      <span className="sb-rot">Empresa</span>
      <button ref={ref} type="button" className="sb-emp-bt" aria-haspopup="listbox" aria-expanded={aberto}
        onClick={() => setAberto((v) => !v)} onMouseEnter={dica.onMouseEnter} onMouseLeave={dica.onMouseLeave}>
        <span>{emp.nome}</span><Icone de={ChevronsUpDown} t={14} />
      </button>
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="pop sb-emp-pop" largura={naGaveta ? ref.current?.offsetWidth : 280} rotulo="Empresa">
        {/* a lista dos filtros (folha 07): o tique na escolhida, a busca a partir de 8, e a rolagem por dentro depois da 7ª */}
        <Opcoes titulo="Empresa" tipo="unica" opcoes={EMPRESAS.map((e) => ({ valor: e.id, rotulo: e.nome, busca: e.codigo }))} valor={emp.id}
          buscaPlaceholder="Buscar empresa" semRodape aoMudar={(v) => setEmpresa(v)} aoFechar={() => setAberto(false)} />
      </Ancorado>
    </div>
  );
}

// o menu da conta: 216 na sidebar (folha 04); na gaveta, a largura do botão, como a lista da Empresa (01/12)
function Conta({ usuarioId, naGaveta }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  const { pega, muda } = useBusca();
  const u = USUARIOS[usuarioId] || USUARIOS[MOCK.base.usuario_logado];
  const tema = pega('tema') === 'claro' ? 'claro' : 'escuro';
  const dicaEN = useDica('Disponível na próxima versão');
  const dicaES = useDica('Disponível na próxima versão');
  const sair = () => { window.location.assign('/'); }; // recomeça o protótipo do zero (P-11)
  return (
    <div className="sb-conta">
      <button ref={ref} type="button" className="sb-conta-bt" aria-haspopup="menu" aria-expanded={aberto}
        aria-label={`Conta de ${u.nome}: preferências e sair`} onClick={() => setAberto((v) => !v)}>
        <span className="av">{u.iniciais}</span>
        <span className="sb-conta-nome"><span>{u.nome}</span><span>{u.papel}</span></span>
        <Icone de={ChevronUp} />
      </button>
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="mn menu-conta" role="menu" rotulo="Conta" preferir="cima" largura={naGaveta ? ref.current?.offsetWidth : 216}>
        <div className="grupo">
          <span className="fh">Tema</span>
          <div className="sg" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }} role="radiogroup" aria-label="Tema">
            <button type="button" role="radio" aria-checked={tema === 'escuro'} className={tema === 'escuro' ? 'on' : ''} style={{ justifyContent: 'center' }} onClick={() => muda({ tema: null })}><Icone de={Moon} t={14} />Escuro</button>
            <button type="button" role="radio" aria-checked={tema === 'claro'} className={tema === 'claro' ? 'on' : ''} style={{ justifyContent: 'center' }} onClick={() => muda({ tema: 'claro' })}><Icone de={Sun} t={14} />Claro</button>
          </div>
        </div>
        <div className="grupo">
          <span className="fh">Idioma</span>
          <div className="sg" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }} role="radiogroup" aria-label="Idioma">
            <button type="button" role="radio" aria-checked="true" className="on" style={{ justifyContent: 'center' }}>PT</button>
            <button type="button" role="radio" aria-checked="false" aria-disabled="true" className="ds" style={{ justifyContent: 'center' }} {...dicaEN}>EN</button>
            <button type="button" role="radio" aria-checked="false" aria-disabled="true" className="ds" style={{ justifyContent: 'center' }} {...dicaES}>ES</button>
          </div>
        </div>
        <div className="msep" style={{ margin: '0 -12px' }} />
        <button type="button" role="menuitem" className="mi" style={{ margin: '-4px -4px 0' }} onClick={sair}><Icone de={LogOut} />Sair da conta</button>
      </Ancorado>
    </div>
  );
}

export function Sidebar({ usuarioId, aoEscolher, naGaveta = false }) {
  return (
    <nav aria-label="Menu principal" className="sb-raiz">
      <div className="sb-logo"><Logo /></div>
      <Empresa naGaveta={naGaveta} />
      <Itens aoEscolher={aoEscolher} />
      <Conta usuarioId={usuarioId} naGaveta={naGaveta} />
    </nav>
  );
}

export function Gaveta({ usuarioId }) {
  const { gavetaAberta, setGavetaAberta } = useGlobal();
  const veu = usePresenca(gavetaAberta);
  const g = usePresenca(gavetaAberta);
  const fecha = () => setGavetaAberta(false);
  useEffect(() => {
    if (!gavetaAberta) return undefined;
    const t = (e) => { if (e.key === 'Escape') fecha(); };
    document.addEventListener('keydown', t);
    return () => document.removeEventListener('keydown', t);
  });
  return (
    <>
      {veu.montado ? <div ref={veu.ref} data-estado={veu.estado} className="gaveta-veu cam-veu" onClick={fecha} /> : null}
      {g.montado ? (
        <div ref={g.ref} data-estado={g.estado} className="gaveta cam-gaveta" role="dialog" aria-modal="true" aria-label="Menu principal">
          <Sidebar usuarioId={usuarioId} aoEscolher={fecha} naGaveta />
          <button type="button" className="gaveta-x" aria-label="Fechar o menu" onClick={fecha}><Icone de={X} /></button>
        </div>
      ) : null}
    </>
  );
}

export function Topo({ titulo, children }) {
  const { faixa, setGavetaAberta } = useGlobal();
  return (
    <header className="topo">
      {faixa !== 'desk' ? (
        <button type="button" className="topo-menu" aria-label="Abrir menu" onClick={() => setGavetaAberta(true)}><Icone de={Menu} tamanho={20} /></button>
      ) : null}
      <h2>{titulo}</h2>
      <span className="topo-esp" />
      {children}
    </header>
  );
}
