// O palco do protótipo (06-prototipo/palco.md; P-01 revista, P-15 a P-18): o painel que abre por Espaço + Enter por cima
// do sistema, sem véu, e o aviso de abertura. Mora numa raiz própria (#palco), irmã da raiz do app; o que ele escolhe vai
// pro endereço, e o app só lê o endereço (nenhuma peça do produto sabe que o palco existe). Nada se guarda no navegador.
import { createRoot } from 'react-dom/client';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import quadros from '@telas/quadros.json';
import volume from '@mock/volume.json';
import versao from '@prototipo/versao.json';
import { TELAS } from '../telas/registro.js';
import './palco.css';

// ---------- o endereço ----------
const PARAMS_DO_PALCO = ['tema', 'movimento', 'aviso', 'formato', 'l', 'a', 'palco'];
const busca = () => new URLSearchParams(window.location.search);
// leva o app pro endereço: empilha no histórico e avisa o roteador do app (ele escuta o popstate)
function vai(caminho, mudancas = {}, { limpa = false, empilha = true } = {}) {
  const atual = busca();
  const p = new URLSearchParams();
  if (limpa) { for (const k of PARAMS_DO_PALCO) if (atual.has(k)) p.set(k, atual.get(k)); } else for (const [k, v] of atual) p.set(k, v);
  for (const [k, v] of Object.entries(mudancas)) { if (v == null || v === '') p.delete(k); else p.set(k, String(v)); }
  const s = p.toString();
  const url = `${caminho ?? window.location.pathname}${s ? `?${s}` : ''}`;
  const idx = (window.history.state?.idx ?? 0) + (empilha ? 1 : 0);
  window.history[empilha ? 'pushState' : 'replaceState']({ usr: null, key: Math.random().toString(36).slice(2, 10), idx }, '', url);
  window.dispatchEvent(new PopStateEvent('popstate', { state: window.history.state }));
}
// o palco ouve as mudanças de endereço do app (pushState e replaceState não avisam ninguém)
function escutaEndereco() {
  if (window.__palcoEscuta) return;
  window.__palcoEscuta = true;
  for (const m of ['pushState', 'replaceState']) {
    const orig = window.history[m];
    window.history[m] = function trocado(...args) { const r = orig.apply(this, args); window.dispatchEvent(new Event('palco:endereco')); return r; };
  }
  window.addEventListener('popstate', () => window.dispatchEvent(new Event('palco:endereco')));
}
function useEndereco() {
  const [, setN] = useState(0);
  useEffect(() => { const f = () => setN((n) => n + 1); window.addEventListener('palco:endereco', f); return () => window.removeEventListener('palco:endereco', f); }, []);
  return { caminho: window.location.pathname, p: busca() };
}

// ---------- a presença (entra, fica, sai, desmonta), com as durações do palco ----------
function usePresencaDoPalco(aberto) {
  const [montado, setMontado] = useState(aberto);
  const [estado, setEstado] = useState(aberto ? 'aberto' : 'fechado');
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (aberto) {
      setMontado(true);
      setEstado('fechado');
      const id = requestAnimationFrame(() => requestAnimationFrame(() => setEstado('aberto')));
      return () => cancelAnimationFrame(id);
    }
    if (!montado) return undefined;
    setEstado('saindo');
    const ms = parseFloat(getComputedStyle(ref.current || document.body).getPropertyValue('--palco-sai')) || 0;
    const t = setTimeout(() => setMontado(false), ms + 40);
    return () => clearTimeout(t);
  }, [aberto]); // eslint-disable-line react-hooks/exhaustive-deps
  return { montado, estado, ref };
}

// ---------- as listas ----------
const VOLUME = new Set(volume.casos.flatMap((c) => c.referencias));
const DESKTOP = quadros.filter((q) => q.device === 'desktop');
const TELA_DA_REF = (ref) => TELAS.find((t) => t.cod === ref.slice(0, 3));
function referenciasDa(cod) {
  const daTela = DESKTOP.filter((q) => q.ref.startsWith(`${cod}-`));
  const fluxo = daTela.filter((q) => q.kind !== 'estado' && !VOLUME.has(q.ref));
  const estados = [...daTela.filter((q) => q.kind === 'estado' && !VOLUME.has(q.ref)), ...daTela.filter((q) => VOLUME.has(q.ref))];
  return { fluxo, estados };
}
const toque = () => window.matchMedia('(pointer: coarse)').matches;
const ehCampo = (el) => !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

const X = () => <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>;
const SETA = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>;
const Teclas = () => <><kbd>Espaço</kbd><span aria-hidden="true">+</span><kbd>Enter</kbd></>;

// ---------- o aviso de abertura ----------
function Aviso({ aberto, aoFechar }) {
  const pr = usePresencaDoPalco(aberto);
  const ok = useRef(null);
  // o foco fica no botão; sem o anel quando o aviso abre sozinho, ao carregar (o desenho, PK-01), e com ele no teclado
  useEffect(() => { if (aberto) requestAnimationFrame(() => ok.current?.focus({ preventScroll: true, focusVisible: false })); }, [aberto]);
  if (!pr.montado) return null;
  const doToque = toque();
  const estreito = window.innerWidth <= 480;
  return (
    <div ref={pr.ref} className="pk pk-cena" data-estado={pr.estado} role="dialog" aria-modal="true" aria-labelledby="pk-aviso-t"
      onKeyDown={(e) => { if (e.key === 'Tab') { e.preventDefault(); ok.current?.focus(); } }}>
      <div className="pk-veu" />
      <div className="pk-aviso">
        <span className="pk-sob">Protótipo</span>
        <h3 id="pk-aviso-t">Isto é uma simulação do SGF Logística</h3>
        <p>As telas funcionam, mas os dados são de exemplo: nada aqui é salvo nem enviado. O dia é sempre quinta, 17/09/2026, às 11:20.</p>
        {doToque ? (
          <p>Pra escolher a tela, o estado, o tema e o formato, toque na aba da borda direita. O painel fecha no X.</p>
        ) : (
          <>
            <p className="t">Pra escolher a tela, o estado, o tema e o formato, aperte <Teclas /></p>
            <p>O painel abre na lateral e fecha no X.</p>
          </>
        )}
        <div className={`pk-pe${estreito ? ' col' : ''}`}>
          <small>Este aviso é do protótipo, não do sistema.</small>
          <button ref={ok} type="button" className="pk-ok" onClick={aoFechar}>OK, entendi</button>
        </div>
      </div>
    </div>
  );
}

// ---------- o painel ----------
function Seg({ rotulo, opcoes, valor, aoMudar }) {
  return (
    <div className="pk-seg" role="radiogroup" aria-label={rotulo}>
      {opcoes.map(([v, r]) => (
        <button key={v} type="button" role="radio" aria-checked={valor === v} className={valor === v ? 'on' : ''} onClick={() => aoMudar(v)}>{r}</button>
      ))}
    </div>
  );
}

// uma linha da lista: o código e a descrição do quadro; escolher abre a referência (ou a tela sem referência)
function Linha({ cod, desc, r, atual }) {
  const on = (r || null) === (atual || null);
  return (
    <button type="button" role="option" aria-selected={on} className={`pk-ln${on ? ' on' : ''}`}
      onClick={() => vai(TELA_DA_REF(cod).caminho, r ? { ref: r } : {}, { limpa: true })}>
      <code>{cod}</code><span>{desc}</span>
    </button>
  );
}

function Painel({ aberto, aoFechar, aoSobre, refPainel }) {
  const pr = usePresencaDoPalco(aberto);
  const { caminho, p } = useEndereco();
  const tela = TELAS.find((t) => t.caminho === caminho) || (caminho === '/' ? TELAS.find((t) => t.cod === 'T05') : null) || TELAS[0];
  const ref = p.get('ref') || p.get('estado');
  const { fluxo, estados } = useMemo(() => referenciasDa(tela.cod), [tela.cod]);
  const lista = useRef(null);
  const tema = p.get('tema') === 'claro' ? 'claro' : 'escuro';
  const formato = ['tablet', 'celular', 'livre'].includes(p.get('formato')) ? p.get('formato') : 'janela';
  const movimento = ['lento', 'desligado'].includes(p.get('movimento')) ? p.get('movimento') : 'normal';
  useEffect(() => { if (aberto) requestAnimationFrame(() => refPainel.current?.querySelector('.pk-x')?.focus({ preventScroll: true })); }, [aberto, refPainel]);
  // a linha marcada fica à vista
  useEffect(() => { lista.current?.querySelector('.pk-ln.on')?.scrollIntoView({ block: 'nearest' }); }, [ref, tela.cod, pr.montado]);
  if (!pr.montado) return null;
  const anda = (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const itens = [...lista.current.querySelectorAll('.pk-ln')];
    const i = itens.indexOf(document.activeElement);
    const j = e.key === 'ArrowDown' ? Math.min(itens.length - 1, i + 1) : Math.max(0, i - 1);
    e.preventDefault();
    itens[j]?.focus();
  };
  return (
    <aside ref={(el) => { pr.ref.current = el; refPainel.current = el; }} className="pk pk-painel" data-estado={pr.estado} aria-label="Painel do protótipo">
      <div className="pk-cab">
        <div><span className="pk-sob">Protótipo</span><b>SGF Logística web</b></div>
        <button type="button" className="pk-x" aria-label="Fechar o painel do protótipo" onClick={aoFechar}><X /></button>
      </div>
      <div className="pk-bl">
        <span className="pk-sob" id="pk-tela">Tela</span>
        <div className="pk-sel">
          <select aria-labelledby="pk-tela" value={tela.cod} onChange={(e) => vai(TELAS.find((t) => t.cod === e.target.value).caminho, {}, { limpa: true })}>
            {TELAS.map((t) => <option key={t.cod} value={t.cod}>{`${t.cod} · ${t.nome}`}</option>)}
          </select>
          <SETA />
        </div>
        <span className="pk-sob" id="pk-refs" style={{ marginTop: 10 }}>Momentos e estados desta tela</span>
      </div>
      <div ref={lista} className="pk-lista" role="listbox" aria-labelledby="pk-refs" onKeyDown={anda}>
        <span className="pk-gr">Como abre</span>
        <Linha cod={tela.cod} desc="a tela, sem referência" r={null} atual={ref} />
        <span className="pk-gr">No fluxo</span>
        {fluxo.map((q) => <Linha key={q.ref} cod={q.ref} desc={q.desc} r={q.ref} atual={ref} />)}
        {estados.length ? <span className="pk-gr">Estados</span> : null}
        {estados.map((q) => <Linha key={q.ref} cod={q.ref} desc={q.desc} r={q.ref} atual={ref} />)}
      </div>
      <div className="pk-bl" style={{ paddingTop: 20 }}>
        <span className="pk-sob">Tema</span>
        <Seg rotulo="Tema" valor={tema} opcoes={[['escuro', 'Escuro'], ['claro', 'Claro']]} aoMudar={(v) => vai(null, { tema: v === 'claro' ? 'claro' : null }, { empilha: false })} />
        <span className="pk-sob" style={{ marginTop: 4 }}>Formato</span>
        <Seg rotulo="Formato" valor={formato} opcoes={[['janela', 'Janela'], ['tablet', 'Tablet'], ['celular', 'Celular'], ['livre', 'Livre']]}
          aoMudar={(v) => vai(null, { formato: v === 'janela' ? null : v, l: v === 'livre' ? (p.get('l') || 1024) : null, a: v === 'livre' ? (p.get('a') || 768) : null }, { empilha: false })} />
        <span className="pk-sob" style={{ marginTop: 4 }}>Movimento</span>
        <Seg rotulo="Movimento" valor={movimento} opcoes={[['normal', 'Normal'], ['lento', 'Lento'], ['desligado', 'Desligado']]} aoMudar={(v) => vai(null, { movimento: v === 'normal' ? null : v }, { empilha: false })} />
      </div>
      <div className="pk-rod">
        <span className="l"><Teclas /> abre e fecha</span>
        <button type="button" className="lk" onClick={aoSobre}>Sobre o protótipo</button>
        <code>{versao.rotulo}</code>
      </div>
    </aside>
  );
}

// ---------- a moldura do formato ----------
const ATALHOS = [360, 390, 768, 1024, 1280, 1366, 1440, 1920];
const ROTULO = { tablet: 'Tablet', celular: 'Celular', livre: 'Livre' };
function enderecoDeDentro() {
  const p = busca();
  for (const k of ['formato', 'l', 'a', 'palco', 'aviso']) p.delete(k);
  p.set('moldura', '0');
  return `${window.location.pathname}?${p.toString()}`;
}
function Moldura({ formato, painelAberto }) {
  const { p } = useEndereco();
  const [jan, setJan] = useState({ w: window.innerWidth, h: window.innerHeight });
  useEffect(() => { const f = () => setJan({ w: window.innerWidth, h: window.innerHeight }); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f); }, []);
  const tam = formato === 'tablet' ? [1024, 768] : formato === 'celular' ? [390, 844]
    : [Math.max(320, Math.min(Number(p.get('l')) || 1024, Math.max(320, jan.w))), Math.max(480, Math.min(Number(p.get('a')) || 768, Math.max(480, jan.h)))];
  const [W, H] = tam;
  const margemTopo = 64; const margem = 32;
  const escala = Math.min(1, (jan.w - 2 * margem) / W, (jan.h - margemTopo - margem) / H);
  const w = W * escala; const h = H * escala;
  const x = Math.round((jan.w - w) / 2); const y = Math.round(margemTopo + (jan.h - margemTopo - margem - h) / 2);
  const iframe = useRef(null);
  const [src] = useState(enderecoDeDentro); // a instância de dentro carrega uma vez; depois, a conversa é por mensagem
  // o endereço de fora mudou (pelo painel): a de dentro vai junto, sem recarregar
  const chave = `${window.location.pathname}?${(() => { const q = busca(); for (const k of ['formato', 'l', 'a', 'palco', 'aviso']) q.delete(k); return q.toString(); })()}`;
  useEffect(() => {
    const win = iframe.current?.contentWindow;
    if (win) win.postMessage({ tipo: 'palco:ir', endereco: enderecoDeDentro() }, window.location.origin);
  }, [chave]);
  // arrastar as alças do Livre
  const arrasta = (lado) => (e) => {
    e.preventDefault();
    const ini = [e.clientX, e.clientY]; const de = [W, H];
    const move = (ev) => {
      const dx = (ev.clientX - ini[0]) / escala; const dy = (ev.clientY - ini[1]) / escala;
      if (lado === 'd') vai(null, { l: Math.round(Math.max(320, Math.min(jan.w, de[0] + dx * 2))) }, { empilha: false });
      else vai(null, { a: Math.round(Math.max(480, Math.min(jan.h, de[1] + dy))) }, { empilha: false });
    };
    const solta = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', solta); };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', solta);
  };
  const rotulo = `${ROTULO[formato]} · ${W} × ${H}${escala < 0.999 ? ` · em ${Math.round(escala * 100)}%` : ''}`;
  return (
    <div className="pk pk-mesa" style={painelAberto ? undefined : undefined}>
      <span className="pk-rot" style={{ left: x, top: y - 24 }} aria-live="polite">{rotulo}</span>
      {formato === 'livre' ? (
        <div className="pk-chips" style={{ right: jan.w - x - w, top: y - 26 }} role="group" aria-label="Largura">
          {ATALHOS.map((v) => <button key={v} type="button" className={v === W ? 'on' : ''} onClick={() => vai(null, { l: Math.min(v, jan.w) }, { empilha: false })}>{v}</button>)}
        </div>
      ) : null}
      <div className="pk-mold" style={{ left: x, top: y, width: W, height: H, transform: escala < 0.999 ? `scale(${escala})` : undefined }}>
        <iframe ref={iframe} title={`O protótipo no formato ${ROTULO[formato]}`} src={src} />
      </div>
      {formato === 'livre' ? (
        <>
          <button type="button" className="pk-alca d" aria-label="Arrastar pra mudar a largura" style={{ left: x + w + 6, top: y + h / 2 - 24 }} onPointerDown={arrasta('d')}
            onKeyDown={(e) => { const d = e.key === 'ArrowRight' ? 16 : e.key === 'ArrowLeft' ? -16 : 0; if (d) { e.preventDefault(); vai(null, { l: Math.max(320, Math.min(jan.w, W + d)) }, { empilha: false }); } }} />
          <button type="button" className="pk-alca b" aria-label="Arrastar pra mudar a altura" style={{ left: x + w / 2 - 24, top: y + h + 6 }} onPointerDown={arrasta('b')}
            onKeyDown={(e) => { const d = e.key === 'ArrowDown' ? 16 : e.key === 'ArrowUp' ? -16 : 0; if (d) { e.preventDefault(); vai(null, { a: Math.max(480, Math.min(jan.h, H + d)) }, { empilha: false }); } }} />
        </>
      ) : null}
    </div>
  );
}

// ---------- o palco inteiro ----------
function Palco() {
  const inicial = useRef(busca());
  const [aviso, setAviso] = useState(() => inicial.current.get('aviso') !== '0');
  const [painel, setPainel] = useState(() => inicial.current.get('palco') === '1');
  const { p } = useEndereco();
  const refPainel = useRef(null);
  const quemTinhaFoco = useRef(null);
  const formato = ['tablet', 'celular', 'livre'].includes(p.get('formato')) ? p.get('formato') : 'janela';
  const comAba = !aviso && !painel && (toque() || inicial.current.get('palco') === '1');

  const abre = useCallback(() => { quemTinhaFoco.current = document.activeElement; setPainel(true); }, []);
  const fecha = useCallback(() => {
    setPainel(false);
    const f = quemTinhaFoco.current;
    if (f && document.contains(f) && f !== document.body) requestAnimationFrame(() => f.focus({ preventScroll: true }));
  }, []);
  const alterna = useCallback(() => { if (aviso) return; if (painel) fecha(); else abre(); }, [aviso, painel, abre, fecha]);

  // o comando: Espaço + Enter (com o foco fora de campo de texto); Esc fecha. O Enter do comando não chega no sistema,
  // e a rolagem que o espaço fez é desfeita
  useEffect(() => {
    let espaco = false; let rolados = []; let usou = false;
    const desce = (e) => {
      if (aviso) return;
      if (e.key === ' ' || e.code === 'Space') {
        if (ehCampo(e.target)) return;
        if (!espaco) {
          espaco = true; usou = false;
          rolados = [document.scrollingElement, ...document.querySelectorAll('.rola')].filter(Boolean).map((el) => [el, el.scrollTop, el.scrollLeft]);
        }
        return;
      }
      if (e.key === 'Enter' && espaco) {
        e.preventDefault(); e.stopPropagation();
        usou = true;
        for (const [el, t, l] of rolados) { el.scrollTop = t; el.scrollLeft = l; }
        alterna();
        return;
      }
      if (e.key === 'Escape' && painel && !document.querySelector('[role="dialog"][aria-modal="true"]:not(.pk-cena)')) { e.preventDefault(); fecha(); }
    };
    const sobe = (e) => {
      if (e.key === ' ' || e.code === 'Space') {
        if (usou) { e.preventDefault(); e.stopPropagation(); }
        espaco = false;
      }
    };
    const blur = () => { espaco = false; };
    // a instância de dentro da moldura repassa o comando
    const msg = (e) => {
      if (e.origin !== window.location.origin) return;
      if (e.data?.tipo === 'palco:alternar') alterna();
      if (e.data?.tipo === 'palco:endereco') {
        const q = new URLSearchParams(e.data.busca); q.delete('moldura');
        const fora = busca(); for (const k of PARAMS_DO_PALCO) fora.delete(k);
        if (e.data.caminho === window.location.pathname && q.toString() === fora.toString()) return;
        vai(e.data.caminho, Object.fromEntries(q), { limpa: true, empilha: false });
      }
    };
    window.addEventListener('keydown', desce, true);
    window.addEventListener('keyup', sobe, true);
    window.addEventListener('blur', blur);
    window.addEventListener('message', msg);
    return () => { window.removeEventListener('keydown', desce, true); window.removeEventListener('keyup', sobe, true); window.removeEventListener('blur', blur); window.removeEventListener('message', msg); };
  }, [aviso, painel, alterna, fecha]);

  return (
    <>
      {formato !== 'janela' ? <Moldura formato={formato} painelAberto={painel} /> : null}
      {comAba ? <button type="button" className="pk pk-aba" aria-label="Abrir o painel do protótipo" onClick={abre} /> : null}
      <Painel aberto={painel} aoFechar={fecha} aoSobre={() => setAviso(true)} refPainel={refPainel} />
      <Aviso aberto={aviso} aoFechar={() => setAviso(false)} />
    </>
  );
}

export function montaPalco(el) {
  if (!el) return;
  // palco=0: as fotos de fidelidade (P-24). Nada do palco aparece, nem a aba do toque, que o toque emulado mostraria
  if (busca().get('palco') === '0') return;
  escutaEndereco();
  createRoot(el).render(<Palco />);
}
