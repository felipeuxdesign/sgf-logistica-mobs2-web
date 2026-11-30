// A sequência da rota (folha 12, Sequência da rota; tela.md, Elemento-assinatura): o título com a Roteirização, a lista
// arrastável que rola por dentro da coluna (R10, C-211, C-216) e o resumo com o km e os horários (R7). Sem local, a área
// de soltar a planilha (folha 08, Envio de arquivo), o Baixar modelo e a linha do Incluir local no mapa (T02-01).
// Arrastar: a linha sobe com a sombra e a borda de seleção, o lugar onde vai cair fica tracejado e o pino sobe no mapa;
// perto da borda a lista rola sozinha; Esc devolve; no teclado, Espaço pega, as setas movem e Espaço solta (D·6).
import { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { GripVertical, Route as IconeRota, Upload, Download, CircleX } from 'lucide-react';
import Icone from '../../ds/Icone.jsx';
import { MEIA } from '../../dados/formatos.js';
import { fKm1, faixaDeHora } from './dados.js';
import { duracao } from '../../dados/formatos.js';

const ALTURA = 50; // a linha da sequência (folha 12)

// o texto de baixo da hora: o que importa daquele local (sem ponto, a hora de antes, pelo endereço, a espera, a janela)
export function baixoDaHora(l, r) {
  if (!l.ponto) return { texto: 'endereço não encontrado', cor: 'var(--destructive-fg)' };
  if (r?.antes) return { texto: `antes ${r.antes}`, cor: null };
  if (l.origem === 'endereco') return { texto: 'pelo endereço', cor: 'var(--warning-fg)' };
  if (r?.espera_s > 0) return { texto: `espera ${duracao(r.espera_s)}`, cor: 'var(--warning-fg)' };
  if (l.janela) return { texto: `janela ${faixaDeHora(l.janela)}`, cor: null };
  return null;
}
const enderecoDe = (l) => {
  if (l.endereco) return l.bairro ? `${l.endereco} · ${l.bairro}` : l.endereco;
  if (l.ponto) return `${l.ponto[0].toFixed(4)}, ${l.ponto[1].toFixed(4)}`;
  return MEIA;
};

function Linha({ l, n, r, classe = '', props = {}, alca = {} }) {
  const b = baixoDaHora(l, r);
  return (
    <div className={`sq ${classe}`.trim()} {...props}>
      <span className="g t02-alca" {...alca}><Icone de={GripVertical} /></span>
      <span className="n">{n}</span>
      <span style={{ minWidth: 0 }}>
        <span className="t02-sq-nome">{l.cliente}</span>
        <small className="t02-sq-end">{enderecoDe(l)}</small>
      </span>
      <span className="tm">{r?.hora || MEIA}{b ? <small style={b.cor ? { color: b.cor } : undefined}>{b.texto}</small> : null}</span>
    </div>
  );
}

// o título da coluna: Sequência, a contagem e a Roteirização; embaixo, a escolha que gerou a ordem
export const CabecalhoDaSequencia = forwardRef(function CabecalhoDaSequencia({ n, linhaRot, rotAberta, aoRoteirizacao }, ref) {
  return (
    <div className="t02-seq-cab">
      <div className="t02-seq-titulo">
        <span className="t02-seq-nome"><b>Sequência</b><span className="hl tab-num">{n ? `${n} ${n === 1 ? 'local' : 'locais'}` : 'nenhum local'}</span></span>
        <button ref={ref} type="button" className={`bt g sm lead${rotAberta ? ' hv' : ''}`} style={{ marginRight: -10 }} aria-haspopup="dialog" aria-expanded={rotAberta}
          onClick={aoRoteirizacao}>
          <Icone de={IconeRota} />Roteirização
        </button>
      </div>
      <span className="hl t02-seq-rot">{linhaRot}</span>
    </div>
  );
});

// sem local: a área de soltar a planilha, o Baixar modelo e a linha do Incluir local no mapa
export function SequenciaVazia({ aoArquivo, aoBaixarModelo, lendo, erro, arrastando, setArrastando }) {
  const input = useRef(null);
  const abre = () => input.current?.click();
  const solta = (e) => {
    e.preventDefault(); setArrastando(false);
    const f = e.dataTransfer?.files?.[0];
    if (f) aoArquivo(f);
  };
  return (
    <div className="t02-seq-vazia">
      <div className={`dz t02-dz${arrastando ? ' on' : ''}${erro ? ' er' : ''}`} role="button" tabIndex={0}
        aria-label="Arraste a planilha de locais ou clique pra escolher. CSV ou XLSX"
        onClick={abre} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abre(); } }}
        onDragEnter={(e) => { e.preventDefault(); setArrastando(true); }} onDragOver={(e) => { e.preventDefault(); if (!arrastando) setArrastando(true); }}
        onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setArrastando(false); }} onDrop={solta}>
        <Icone de={Upload} />
        {lendo ? (
          <>
            <b>{lendo.nome}</b>
            <span className="t02-progresso" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(lendo.progresso * 100)}><i style={{ transform: `scaleX(${lendo.progresso})` }} /></span>
          </>
        ) : arrastando ? (
          <><b>Solte pra importar</b><small>CSV ou XLSX · cliente, pedido, volumes e latitude e longitude ou endereço</small></>
        ) : (
          <><b>Arraste a planilha de locais ou clique pra escolher</b><small>CSV ou XLSX · cliente, pedido, volumes e latitude e longitude ou endereço</small></>
        )}
        <input ref={input} type="file" accept=".csv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden
          onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) aoArquivo(f); }} />
      </div>
      {erro ? (
        <span className="hl er" role="alert"><Icone de={CircleX} t={14} /><span>{erro} <button type="button" className="lk t02-lk" style={{ fontSize: 12 }} onClick={aoBaixarModelo}>Baixar modelo</button></span></span>
      ) : null}
      <button type="button" className="bt s sm lead" style={{ alignSelf: 'flex-start' }} onClick={aoBaixarModelo}><Icone de={Download} />Baixar modelo</button>
      <span className="hl">A sequência sai pronta, a partir da unidade organizacional de saída. Também dá pra incluir local a local, no mapa.</span>
    </div>
  );
}

// a lista que rola, com o arrasto
export const ListaDaSequencia = forwardRef(function ListaDaSequencia({
  seq, res, marcado, solto, aoMarcar, aoSoltar, aoLevantar, arrastoInicial, rolagemInicial, toque,
}, ref) {
  const lista = useRef(null);
  const area = useRef(null);
  const [arr, setArr] = useState(arrastoInicial ? { ...arrastoInicial, y: arrastoInicial.yConteudo - (rolagemInicial || 0) } : null);
  const arrRef = useRef(arr); arrRef.current = arr;
  const gesto = useRef(null);
  const ponteiroY = useRef(null);
  const raf = useRef(0);
  const focoDepois = useRef(null);

  // a referência abre rolada (T02-04, T02-05 e T02-09: a lista mostra o local que interessa)
  useLayoutEffect(() => { if (rolagemInicial != null && lista.current) lista.current.scrollTop = rolagemInicial; }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useImperativeHandle(ref, () => ({
    // a lista rola até a linha ficar à vista (o pino clicado, o local solto, C-43)
    mostra: (id, comportamento = 'smooth') => {
      const el = lista.current?.querySelector(`[data-local="${id}"]`);
      if (!el || !lista.current) return;
      const L = lista.current; const topo = el.offsetTop; const fim = topo + el.offsetHeight;
      if (topo < L.scrollTop) L.scrollTo({ top: topo, behavior: comportamento });
      else if (fim > L.scrollTop + L.clientHeight) L.scrollTo({ top: fim - L.clientHeight, behavior: comportamento });
    },
    elemento: () => lista.current,
  }));

  const ids = seq.map((l) => l.id);
  const posDe = Object.fromEntries(ids.map((id, i) => [id, i]));
  const n = seq.length;

  // o lugar onde a linha cai: o meio da linha levantada, na altura da lista
  const paraDe = (yNaArea) => {
    const L = lista.current;
    const centro = yNaArea + ALTURA / 2 + (L ? L.scrollTop : 0);
    return Math.max(0, Math.min(n - 1, Math.floor(centro / ALTURA)));
  };
  const comeca = (id, yNaArea, dy, teclado = false) => {
    const a = { id, para: posDe[id], y: yNaArea, dy, teclado };
    setArr(a); aoLevantar?.(id);
  };
  const termina = (soltar) => {
    const a = arrRef.current;
    cancelAnimationFrame(raf.current);
    gesto.current = null; ponteiroY.current = null;
    setArr(null); aoLevantar?.(null);
    if (!a) return;
    if (soltar) {
      const resto = ids.filter((x) => x !== a.id);
      const nova = [...resto.slice(0, a.para), a.id, ...resto.slice(a.para)];
      if (nova.some((x, i) => x !== ids[i])) aoSoltar(nova, a.id);
    }
    if (a.teclado) focoDepois.current = a.id;
  };
  useEffect(() => {
    if (focoDepois.current) { lista.current?.querySelector(`[data-local="${focoDepois.current}"]`)?.focus({ preventScroll: false }); focoDepois.current = null; }
  });

  // perto da borda da lista, ela rola sozinha naquela direção (R10)
  const rolaNaBorda = () => {
    const L = lista.current; const a = arrRef.current;
    if (!L || !a || a.teclado || ponteiroY.current == null) return;
    const r = L.getBoundingClientRect();
    const y = ponteiroY.current;
    const faixa = 36;
    let v = 0;
    if (y < r.top + faixa) v = -Math.ceil((r.top + faixa - y) / 4);
    else if (y > r.bottom - faixa) v = Math.ceil((y - (r.bottom - faixa)) / 4);
    if (v) {
      L.scrollTop += v;
      setArr((x) => (x ? { ...x, para: paraDe(x.y) } : x));
    }
    raf.current = requestAnimationFrame(rolaNaBorda);
  };

  // o ponteiro: a alça arrasta em qualquer aparelho; com o mouse, a linha inteira também; no toque, só a alça (a lista rola)
  // o gesto segue na janela: a linha levantada sai da lista (e do DOM), então a captura do ponteiro não serviria
  const aoApertar = (e, id, naAlca) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (!naAlca && e.pointerType !== 'mouse') return;
    const row = e.currentTarget.closest('.sq');
    const ra = area.current.getBoundingClientRect(); const rr = row.getBoundingClientRect();
    gesto.current = { id, x0: e.clientX, y0: e.clientY, topo: rr.top - ra.top, dy: e.clientY - rr.top, comecou: false, pid: e.pointerId };
    if (naAlca) e.preventDefault();
    const mover = (ev) => {
      const g = gesto.current; if (!g || ev.pointerId !== g.pid) return;
      ponteiroY.current = ev.clientY;
      if (!g.comecou) {
        if (Math.hypot(ev.clientX - g.x0, ev.clientY - g.y0) <= 4) return;
        g.comecou = true;
        comeca(g.id, g.topo + (ev.clientY - g.y0), g.dy);
        raf.current = requestAnimationFrame(rolaNaBorda);
        return;
      }
      if (ev.cancelable) ev.preventDefault();
      const ra2 = area.current.getBoundingClientRect();
      const y = Math.max(-ALTURA / 2, Math.min(ra2.height - ALTURA / 2, ev.clientY - ra2.top - g.dy));
      setArr((x) => (x ? { ...x, y, para: paraDe(y) } : x));
    };
    const fim = (ev, cancela) => {
      const g = gesto.current; if (!g || ev.pointerId !== g.pid) return;
      window.removeEventListener('pointermove', mover); window.removeEventListener('pointerup', solta); window.removeEventListener('pointercancel', cancelaG);
      if (g.comecou) termina(!cancela);
      else { gesto.current = null; if (!cancela) aoMarcar(id); }
    };
    const solta = (ev) => fim(ev, false);
    const cancelaG = (ev) => fim(ev, true);
    window.addEventListener('pointermove', mover, { passive: false });
    window.addEventListener('pointerup', solta);
    window.addEventListener('pointercancel', cancelaG);
  };

  // Esc devolve ao lugar de antes (antes do Esc do modal)
  useEffect(() => {
    if (!arr) return undefined;
    const t = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); termina(false); } };
    document.addEventListener('keydown', t, true);
    return () => document.removeEventListener('keydown', t, true);
  }, [!!arr]); // eslint-disable-line react-hooks/exhaustive-deps

  const aoTecla = (e, id) => {
    const a = arrRef.current;
    if (e.key === ' ' || (e.key === 'Enter' && a?.teclado)) {
      e.preventDefault();
      if (a?.teclado) { termina(true); return; }
      if (!a) {
        const L = lista.current; const i = posDe[id];
        comeca(id, i * ALTURA - (L ? L.scrollTop : 0), 0, true);
        requestAnimationFrame(() => L?.focus({ preventScroll: true }));
      }
      return;
    }
    if (e.key === 'Enter' && !a) { e.preventDefault(); aoMarcar(id); return; }
    if (a?.teclado && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      const para = Math.max(0, Math.min(n - 1, a.para + (e.key === 'ArrowDown' ? 1 : -1)));
      const L = lista.current;
      if (L) {
        const topo = para * ALTURA; const fim = topo + ALTURA;
        if (topo < L.scrollTop) L.scrollTop = topo; else if (fim > L.scrollTop + L.clientHeight) L.scrollTop = fim - L.clientHeight;
      }
      setArr({ ...a, para, y: para * ALTURA - (L ? L.scrollTop : 0) });
    }
  };

  // as linhas: a levantada sai do fluxo e o lugar onde ela cai fica tracejado
  const linhas = [];
  const resto = arr ? seq.filter((l) => l.id !== arr.id) : seq;
  resto.forEach((l, i) => {
    if (arr && i === arr.para) linhas.push(<div key="__lugar" className="sqh" aria-hidden="true" />);
    const nPos = posDe[l.id] + 1;
    const cls = [solto === l.id && !arr ? 'drop' : '', marcado === l.id && solto !== l.id ? 't02-marcada' : '', !l.ponto ? 'nf' : ''].filter(Boolean).join(' ');
    linhas.push(
      <Linha key={l.id} l={l} n={nPos} r={res.porId[l.id]} classe={cls}
        props={{
          'data-local': l.id, tabIndex: 0, role: 'listitem',
          'aria-label': `${nPos} · ${l.cliente} · ${res.porId[l.id]?.hora || 'sem hora'}`,
          'aria-roledescription': 'local arrastável', 'aria-current': marcado === l.id ? 'true' : undefined,
          onPointerDown: (e) => aoApertar(e, l.id, !!e.target.closest('.t02-alca')),
          onKeyDown: (e) => aoTecla(e, l.id),
        }} />,
    );
  });
  if (arr && arr.para >= resto.length) linhas.push(<div key="__lugar" className="sqh" aria-hidden="true" />);
  const levantado = arr ? seq.find((l) => l.id === arr.id) : null;

  return (
    <div ref={area} className="t02-seq-area">
      <div ref={lista} className={`t02-seq-lista rola so-y${toque ? '' : ' com-respiro'}`} role="list" aria-label="Sequência de locais" tabIndex={-1}
        onKeyDown={(e) => { if (arrRef.current?.teclado && e.target === lista.current) aoTecla(e, arrRef.current.id); }}>{linhas}</div>
      {levantado ? (
        <div className="t02-seq-voo" aria-hidden="true">
          <div style={{ position: 'absolute', left: 0, right: 0, top: arr.y }}>
            <Linha l={levantado} n={posDe[levantado.id] + 1} r={res.porId[levantado.id]} classe="lift" />
          </div>
        </div>
      ) : null}
    </div>
  );
});

// o resumo da sequência: o km e os horários; depois de mexer, o de antes, o Desfazer e o Otimizar de novo (T02-05)
export function ResumoDaSequencia({ res, seq, inicio, base, alterado, aoDesfazer, aoOtimizar }) {
  const esperas = seq.filter((l) => res.porId[l.id]?.espera_s > 0 && l.ponto).length;
  const fim = seq.length ? res.porId[seq[seq.length - 1].id]?.hora : null;
  const semPonto = seq.map((l, i) => (!l.ponto ? i + 1 : null)).filter(Boolean);
  let esquerda;
  if (semPonto.length) {
    esquerda = <span style={{ color: 'var(--destructive-fg)' }}>{semPonto.length === 1 ? `km e horários sem a ${semPonto[0]}` : `km e horários sem ${semPonto.length} locais`}</span>;
  } else {
    esquerda = <><b className="t02-resumo-km">{fKm1(res.km)}</b> · {inicio || MEIA} a {fim || MEIA}</>;
  }
  let antes = null;
  if (alterado) {
    const partes = [];
    if (base?.km != null) partes.push(`antes ${fKm1(base.km)}`);
    const refeitos = seq.filter((l) => res.porId[l.id]?.antes).length;
    if (refeitos) partes.push(`${refeitos} ${refeitos === 1 ? 'horário refeito' : 'horários refeitos'}`);
    partes.push('nada salvo ainda');
    antes = partes.join(' · ');
  }
  return (
    <div className="t02-seq-resumo">
      <span className="hl tab-num t02-resumo-linha">
        <span>{esquerda}</span>
        {esperas ? <span style={{ color: 'var(--warning-fg)' }}>{esperas} {esperas === 1 ? 'espera' : 'esperas'}</span> : null}
      </span>
      {alterado ? (
        <>
          <span className="hl tab-num" style={{ marginTop: -6 }}>{antes}</span>
          <div className="t02-resumo-bts">
            <button type="button" className="bt g sm" style={{ flex: 1 }} onClick={aoDesfazer}>Desfazer</button>
            <button type="button" className="bt s sm" style={{ flex: 1 }} onClick={aoOtimizar}>Otimizar de novo</button>
          </div>
        </>
      ) : (
        <button type="button" className="bt s sm" style={{ width: '100%' }} onClick={aoOtimizar}>Otimizar de novo</button>
      )}
    </div>
  );
}
