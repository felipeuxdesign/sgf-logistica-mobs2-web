// O ⋯ da viagem (folha 07, Menus; R7, C-45): Corrigir km e, depois da linha, Cancelar viagem, em vermelho. O que não vale
// fica apagado, com o motivo curto no próprio item e a frase inteira na dica. No computador e no tablet, o menu de 224
// ancorado no botão, alinhado pela direita, 6 abaixo, virando pra cima se não couber; o botão fica com o anel e o item da
// vez fica marcado, as setas andam, Enter escolhe, Esc fecha e devolve o foco. No celular, a folha de baixo `Mais ações ·
// R-031`, com itens de 48, texto 16 e ícone 20. Abrir o menu não troca a viagem escolhida.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Ellipsis, Pencil, TicketX } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import { useDica } from '../../../ds/Dica.jsx';
import { usePresenca } from '../../../ds/presenca.js';
import { FolhaDeBaixo } from '../../../ds/Camadas.jsx';
import { acoesDaViagem } from '../dados.js';

const ICONE = { corrigir_km: Pencil, cancelar_viagem: TicketX };
const VAO = 6; // 6 abaixo do gatilho (folha 07, Menu)
const MARGEM = 24;

function ItemDoMenu({ a, ativo, aoAtivo, aoEscolher, id }) {
  const dica = useDica(a.vale ? '' : (a.dica || a.motivo || ''));
  const cls = `mi${a.destrutiva ? ' dng' : ''}${a.vale ? '' : ' ds'}${ativo ? ' hv' : ''}`;
  return (
    <>
      {a.destrutiva ? <div className="msep" role="separator" /> : null}
      <button id={id} type="button" role="menuitem" tabIndex={-1} className={cls} aria-disabled={a.vale ? undefined : 'true'}
        onMouseEnter={(e) => { if (a.vale) aoAtivo(); dica.onMouseEnter?.(e); }} onMouseLeave={dica.onMouseLeave}
        onClick={() => { if (a.vale) aoEscolher(a); }}>
        <Icone de={ICONE[a.acao]} />{a.rotulo}{a.vale ? null : <kbd>{a.motivo}</kbd>}
      </button>
    </>
  );
}

// o botão ⋯ da linha, com o menu ancorado
export function MaisAcoes({ v, aberto, aoAbrir, aoFechar, aoAcao, focoNoAbrir = false }) {
  const botao = useRef(null);
  const p = usePresenca(aberto);
  const acoes = acoesDaViagem(v);
  const primeiro = Math.max(0, acoes.findIndex((a) => a.vale));
  const [ativo, setAtivo] = useState(primeiro);
  const [pos, setPos] = useState({ top: -9999, left: -9999, cima: false });
  useEffect(() => { if (aberto) setAtivo(acoes.some((a) => a.vale) ? primeiro : -1); }, [aberto]); // eslint-disable-line react-hooks/exhaustive-deps
  // o menu que abre pelo endereço (T08-05) nasce com o foco no gatilho, como o quadro
  useEffect(() => { if (aberto && focoNoAbrir) botao.current?.focus({ preventScroll: true }); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useLayoutEffect(() => {
    if (!p.montado || !botao.current || !p.ref.current) return undefined;
    const calcula = () => {
      if (!botao.current || !p.ref.current) return;
      const r = botao.current.getBoundingClientRect();
      const w = p.ref.current.offsetWidth; const h = p.ref.current.offsetHeight;
      const cima = window.innerHeight - r.bottom - VAO - MARGEM < h && r.top - VAO - MARGEM > window.innerHeight - r.bottom - VAO - MARGEM;
      let left = Math.min(r.right - w, window.innerWidth - w - 8);
      if (left < 8) left = 8;
      setPos({ top: cima ? r.top - VAO - h : r.bottom + VAO, left, cima });
    };
    calcula();
    window.addEventListener('resize', calcula);
    window.addEventListener('scroll', calcula, true);
    return () => { window.removeEventListener('resize', calcula); window.removeEventListener('scroll', calcula, true); };
  }, [p.montado]);

  // o clique fora fecha
  useEffect(() => {
    if (!aberto) return undefined;
    const fora = (e) => { if (p.ref.current?.contains(e.target) || botao.current?.contains(e.target)) return; aoFechar(); };
    document.addEventListener('pointerdown', fora, true);
    return () => document.removeEventListener('pointerdown', fora, true);
  }, [aberto, aoFechar, p.ref]);

  const escolhe = (a) => { aoFechar(); aoAcao(a.acao); };
  const anda = (d) => {
    const validos = acoes.map((a, i) => (a.vale ? i : -1)).filter((i) => i >= 0);
    if (!validos.length) return;
    const k = validos.indexOf(ativo);
    setAtivo(validos[(k + d + validos.length) % validos.length]);
  };
  const tecla = (e) => {
    if (!aberto) {
      if (e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); aoAbrir(); }
      return;
    }
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); aoFechar(); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); anda(1); return; }
    if (e.key === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); anda(-1); return; }
    if (e.key === 'Home') { e.preventDefault(); setAtivo(acoes.findIndex((a) => a.vale)); return; }
    if (e.key === 'End') { e.preventDefault(); let u = -1; acoes.forEach((a, i) => { if (a.vale) u = i; }); setAtivo(u); return; }
    if ((e.key === 'Enter' || e.key === ' ') && acoes[ativo]?.vale) { e.preventDefault(); e.stopPropagation(); escolhe(acoes[ativo]); return; }
    if (e.key === 'Tab') aoFechar();
  };
  const idMenu = `t08-menu-${v.rota}`;
  return (
    <>
      <button ref={botao} type="button" className="bt g io sm" aria-label={`Mais ações · ${v.rota}`} aria-haspopup="menu" aria-expanded={aberto}
        aria-controls={aberto ? idMenu : undefined} aria-activedescendant={aberto && ativo >= 0 ? `${idMenu}-${ativo}` : undefined}
        onClick={(e) => { e.stopPropagation(); if (aberto) aoFechar(); else aoAbrir(); }} onKeyDown={tecla}>
        <Icone de={Ellipsis} />
      </button>
      {p.montado ? createPortal(
        <div ref={p.ref} id={idMenu} data-estado={p.estado} role="menu" aria-label="Ações da viagem" className={`mn t08-menu cam-pop${pos.cima ? ' para-cima' : ''}`}
          style={{ position: 'fixed', top: pos.top, left: pos.left, zIndex: 150 }} onKeyDown={tecla}>
          {acoes.map((a, i) => (
            <ItemDoMenu key={a.acao} id={`${idMenu}-${i}`} a={a} ativo={i === ativo} aoAtivo={() => setAtivo(i)} aoEscolher={escolhe} />
          ))}
        </div>,
        document.getElementById('tela') || document.body,
      ) : null}
    </>
  );
}

// no celular: a folha de baixo com os mesmos itens e os mesmos motivos (folha 17)
export function FolhaDeAcoes({ v, aberta, aoFechar, aoAcao }) {
  const [ultimo, setUltimo] = useState(v);
  useEffect(() => { if (v) setUltimo(v); }, [v]);
  const dado = v || ultimo;
  const acoes = dado ? acoesDaViagem(dado) : [];
  return (
    <FolhaDeBaixo aberta={aberta} aoFechar={aoFechar} titulo={dado ? `Mais ações · ${dado.rota}` : ''} classe="t08-folha">
      <div role="menu" aria-label="Ações da viagem" className="t08-folha-itens">
        {acoes.map((a) => (
          <div key={a.acao} style={{ display: 'contents' }}>
            {a.destrutiva ? <div className="t08-folha-sep" role="separator" /> : null}
            <button type="button" role="menuitem" className={`t08-folha-mi${a.destrutiva ? ' dng' : ''}${a.vale ? '' : ' ds'}`} aria-disabled={a.vale ? undefined : 'true'}
              onClick={() => { if (a.vale) { aoFechar(); aoAcao(a.acao); } }}>
              <Icone de={ICONE[a.acao]} tamanho={20} />
              <span className="t08-folha-rot">{a.rotulo}</span>
              {a.vale ? null : <span className="t08-folha-motivo">{a.motivo}</span>}
            </button>
          </div>
        ))}
      </div>
    </FolhaDeBaixo>
  );
}
