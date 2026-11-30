// O ⋯ da área, na linha e no painel (D · 3, folha 07): Editar área, Ver registros e, depois da linha, Inativar (Ativar,
// na inativa, D · 5). Inativar pede a confirmação da folha 09; confirmada, a área para de alertar e o toast traz o
// Desfazer (D · 4). O menu anda com as setas, o Enter escolhe, e o Esc e o clique fora fecham, com o foco no ⋯.
import { useRef, useState } from 'react';
import { Pencil, MapPinned, CircleOff, Power } from 'lucide-react';
import Ancorado from '../../../ds/Ancorado.jsx';
import Icone from '../../../ds/Icone.jsx';
import { Modal } from '../../../ds/Camadas.jsx';
import { BotaoMais } from './ListaDasAreas.jsx';

export function MenuDaArea({ a, aoEditar, aoVerRegistros, aoInativar, aoAtivar, sm = true }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  const menu = useRef(null);
  const anda = (e) => {
    const itens = [...(menu.current?.querySelectorAll('[role="menuitem"]') || [])];
    const i = itens.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); itens[(i + 1) % itens.length]?.focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); itens[(i - 1 + itens.length) % itens.length]?.focus(); }
    if (e.key === 'Home') { e.preventDefault(); itens[0]?.focus(); }
    if (e.key === 'End') { e.preventDefault(); itens[itens.length - 1]?.focus(); }
  };
  const escolhe = (f) => () => { setAberto(false); f?.(a); };
  return (
    <>
      <BotaoMais refBotao={ref} aberto={aberto} sm={sm} rotulo={`Mais ações de ${a.codigo}`} aoClicar={() => setAberto((v) => !v)} />
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="mn" role="menu" alinha="fim" rotulo={`Ações de ${a.codigo}`}>
        <div ref={menu} onKeyDown={anda} style={{ display: 'contents' }}>
          <button type="button" role="menuitem" className="mi" onClick={escolhe(aoEditar)}><Icone de={Pencil} />Editar área</button>
          <button type="button" role="menuitem" className="mi" onClick={escolhe(aoVerRegistros)}><Icone de={MapPinned} />Ver registros</button>
          <div className="msep" role="separator" />
          {a.status === 'inativa'
            ? <button type="button" role="menuitem" className="mi" onClick={escolhe(aoAtivar)}><Icone de={Power} />Ativar</button>
            : <button type="button" role="menuitem" className="mi dng" onClick={escolhe(aoInativar)}><Icone de={CircleOff} />Inativar</button>}
        </div>
      </Ancorado>
    </>
  );
}

// a confirmação da folha 09: sm de 440, sem X (decide nos botões); o Esc é o Cancelar
export function ConfirmaInativar({ a, aberto, aoCancelar, aoConfirmar }) {
  return (
    <Modal aberto={aberto} aoFechar={aoCancelar} tamanho="sm" titulo={a ? `Inativar a área ${a.codigo}?` : ''} semX rotulo={a ? `Inativar a área ${a.codigo}?` : 'Inativar a área'}
      rodape={(
        <>
          <span className="sp" />
          <button type="button" className="bt s" onClick={aoCancelar} data-foco-inicial>Cancelar</button>
          <button type="button" className="bt dg" onClick={aoConfirmar}>Inativar área</button>
        </>
      )}>
      <p className="md-texto">{a ? `Os alertas de ${a.nome} param na hora. O histórico continua no Log e nos relatórios.` : ''}</p>
    </Modal>
  );
}
