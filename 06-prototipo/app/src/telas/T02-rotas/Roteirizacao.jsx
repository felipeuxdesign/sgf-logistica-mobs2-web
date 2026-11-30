// A Roteirização (T02-03; C-09, C-38, R6): o popover preso no botão, por cima da sequência, com o mapa à vista atrás.
// Partida e fim da rota em cartão de opção única, o modelo do ativo com o porte e as áreas que ele evita, e o objetivo.
// Roteirizar refaz a ordem (no protótipo, a ordem otimizada do mock, D·7) e o modelo segue pro passo 3, só leitura.
// Preso no botão pela direita, 4 abaixo dele, até 16 do fim da janela (o quadro do tablet), com o corpo rolando e o
// Roteirizar preso embaixo; aparece e anda 4 em 180, some em 120 (movimento.md · Popover).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Route as IconeRota } from 'lucide-react';
import Icone from '../../ds/Icone.jsx';
import { usePresenca } from '../../ds/presenca.js';
import { UOS } from '../../dados/mock.js';
import { MODELOS, ROTULO_OBJETIVO, porteDoModelo, areasQueEvita, textoDoObjetivo } from './dados.js';
import { SelectT02 } from './Passos.jsx';
import { comSiglas } from '../../ds/Sigla.jsx';

const PARTIDAS = [
  { valor: 'uo_de_saida', rotulo: 'UO de saída' },
  { valor: 'residencia_do_motorista', rotulo: 'Residência', small: 'do funcionário' },
];
const FINS = [
  { valor: 'volta_a_uo', rotulo: 'Volta à UO', small: 'padrão' },
  { valor: 'ultimo_local', rotulo: 'Último local', small: 'sem retorno' },
  { valor: 'residencia_do_motorista', rotulo: 'Residência', small: 'do funcionário' },
];

// o cartão de opção em linha (o sg do quadro, com a segunda linha): marca em 120, sem deslizar (opção única)
function Opcoes({ rotulo, opcoes, valor, aoMudar }) {
  const anda = (e, i) => {
    const n = opcoes.length; let j = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % n;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + n) % n;
    if (j == null) return;
    e.preventDefault(); aoMudar(opcoes[j].valor);
    const grupo = e.currentTarget.parentElement;
    requestAnimationFrame(() => grupo?.querySelectorAll('button')[j]?.focus());
  };
  return (
    <div className="sg t02-sg2" role="radiogroup" aria-label={rotulo} style={{ display: 'grid', gridTemplateColumns: `repeat(${opcoes.length}, minmax(0, 1fr))`, width: '100%' }}>
      {opcoes.map((o, i) => {
        const on = o.valor === valor;
        return (
          <button key={o.valor} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} className={on ? 'on' : ''} onClick={() => aoMudar(o.valor)} onKeyDown={(e) => anda(e, i)}>
            {/* a opção é curta (três por linha): a sigla, com o nome inteiro na dica e pro leitor de tela (P14) */}
            <span>{comSiglas(o.rotulo)}</span><small>{o.small}</small>
          </button>
        );
      })}
    </div>
  );
}

export default function Roteirizacao({ ancora, aberto, aoFechar, valor, uo, aoRoteirizar }) {
  const p = usePresenca(aberto);
  const [v, setV] = useState(valor);
  const [pos, setPos] = useState({ top: -9999, left: -9999, maxH: undefined });
  useEffect(() => { if (aberto) setV(valor); }, [aberto]); // eslint-disable-line react-hooks/exhaustive-deps

  useLayoutEffect(() => {
    if (!p.montado || !ancora.current || !p.ref.current) return undefined;
    const calcula = () => {
      const r = ancora.current.getBoundingClientRect(); const el = p.ref.current; if (!el) return;
      const w = el.offsetWidth;
      const top = r.bottom + 4;
      let left = r.right - w; if (left < 8) left = 8;
      const livre = window.innerHeight - top - 16;
      setPos({ top, left, maxH: Math.max(160, livre) });
    };
    calcula();
    // o botão anda com o modal (que se centra depois do primeiro quadro e quando muda de altura): segue ele a cada quadro
    let ultimo = ''; let raf = 0;
    const segue = () => {
      const r = ancora.current?.getBoundingClientRect();
      const k = r ? `${r.right},${r.bottom},${window.innerHeight}` : '';
      if (k !== ultimo) { ultimo = k; calcula(); }
      raf = requestAnimationFrame(segue);
    };
    raf = requestAnimationFrame(segue);
    return () => cancelAnimationFrame(raf);
  }, [p.montado, ancora]);

  // Esc e o clique fora fecham (a lista de dentro, aberta, fecha primeiro); o foco volta pro botão
  useEffect(() => {
    if (!aberto) return undefined;
    const tecla = (e) => {
      if (e.key !== 'Escape') return;
      const outra = [...document.querySelectorAll('.cam-pop[data-estado="aberto"]')].some((x) => x !== p.ref.current && !p.ref.current?.contains(x));
      if (outra) return;
      e.preventDefault(); e.stopPropagation(); aoFechar(); ancora.current?.focus();
    };
    const fora = (e) => {
      if (p.ref.current?.contains(e.target) || ancora.current?.contains(e.target) || e.target.closest?.('.cam-pop')) return;
      aoFechar();
    };
    document.addEventListener('keydown', tecla, true);
    document.addEventListener('pointerdown', fora, true);
    return () => { document.removeEventListener('keydown', tecla, true); document.removeEventListener('pointerdown', fora, true); };
  }, [aberto, aoFechar, ancora, p.ref]);
  useEffect(() => {
    if (aberto && p.montado) requestAnimationFrame(() => p.ref.current?.querySelector('button[role="radio"][aria-checked="true"]')?.focus({ preventScroll: true }));
  }, [aberto, p.montado]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!p.montado) return null;
  const porte = porteDoModelo(v.modelo);
  const evita = areasQueEvita(v.modelo, v.areas_evitadas);
  const partidas = PARTIDAS.map((o) => (o.valor === 'uo_de_saida' ? { ...o, small: UOS[uo]?.nome } : o));
  return createPortal(
    <div ref={p.ref} data-estado={p.estado} className="pop cpop t02-rot cam-pop" role="dialog" aria-label="Roteirização"
      style={{ position: 'fixed', top: pos.top, left: pos.left, maxHeight: pos.maxH, zIndex: 150 }}>
      <div className="ph">Roteirização</div>
      <div className="t02-rot-corpo rola so-y">
        <div className="f" style={{ width: '100%' }}>
          <span className="fh">Partida</span>
          <Opcoes rotulo="Partida" opcoes={partidas} valor={v.partida} aoMudar={(x) => setV((o) => ({ ...o, partida: x }))} />
          <span className="hl">Residência serve pra quem leva o veículo pra casa e sai direto pra 1ª&nbsp;entrega.</span>
        </div>
        <div className="f" style={{ width: '100%' }}>
          <span className="fh">Fim da rota</span>
          <Opcoes rotulo="Fim da rota" opcoes={FINS} valor={v.fim} aoMudar={(x) => setV((o) => ({ ...o, fim: x }))} />
        </div>
        <div className="t02-rot-campo">
          <SelectT02 rotulo="Modelo do ativo" valor={v.modelo} aoMudar={(x) => setV((o) => ({ ...o, modelo: x }))}
            opcoes={MODELOS.map((m) => ({ valor: m, rotulo: m }))} />
          {porte ? <span className="hl">{porte}</span> : null}
          {evita ? <span className="hl" style={{ color: 'var(--foreground)' }}>{evita}</span> : null}
        </div>
        <div className="t02-rot-campo">
          <SelectT02 rotulo="Objetivo" valor={v.objetivo} aoMudar={(x) => setV((o) => ({ ...o, objetivo: x }))}
            opcoes={Object.entries(ROTULO_OBJETIVO).map(([k, r]) => ({ valor: k, rotulo: r }))} />
          <span className="hl">{textoDoObjetivo(v.objetivo).replace(/ (\S+)\.$/, ' $1.')}</span>
        </div>
      </div>
      <div className="t02-rot-pe">
        <span style={{ flex: 1 }} />
        <button type="button" className="bt p sm lead" onClick={() => aoRoteirizar(v)}><Icone de={IconeRota} />Roteirizar</button>
      </div>
    </div>,
    document.getElementById('tela') || document.getElementById('app'),
  );
}
