// O assistente de quatro passos (R4, R7; folhas 08, 09 e 15): Nova área, e Editar área já na revisão (D · 8). O modal
// grande (lg, 1040; no tablet, a largura menos 32), com as etapas presas em cima e o corpo que rola por dentro (P11).
// O formulário nasce do mock (ou do caso da referência) e se refaz a cada abertura; fechar com algo preenchido pergunta
// antes (C-53). Salvar área carrega um instante e fecha com o toast (folha 15).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Check, CircleAlert, LoaderCircle } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import { Modal, SairSemSalvar } from '../../../ds/Camadas.jsx';
import { useDica } from '../../../ds/Dica.jsx';
import { useGlobal } from '../../../estado/global.jsx';
import { copia } from '../../../dados/mock.js';
import { PP } from '../../../mapa/geometria.js';
import { esperaDeGerar } from '../../../simulacao/baixar.js';
import { NOVA, contato, nomeDaUo, textoUso } from '../dados.js';
import { desenhoInicial, temDesenho } from './Desenho.jsx';
import Passo1, { bloqueioDoPasso1 } from './Passo1.jsx';
import Passo2, { regraNova, regraDoLote } from './Passo2.jsx';
import Passo3, { bloqueioDoPasso3 } from './Passo3.jsx';
import Passo4 from './Passo4.jsx';

const ETAPAS = ['Local', 'Ativos e regras', 'Envio de alertas', 'Revisão'];
const BASE_DA_NOVA = { tipo: 'poligono', pts: PP(NOVA.forma.pontos), centro: null, raioM: null, medida: NOVA.forma.area_km2 };
const quandoPadrao = () => ({ abertura: true, encerramento: true, escalonar: { ...NOVA.envio.quando.escalonar, ligado: false }, agrupar_repeticoes_s: null });
const pessoaDoEnvio = (p) => (typeof p === 'string' ? contato(p) : p);

export const assistenteDaRef = (ref, caso) => ({ modo: 'nova', ref, caso, chave: 0 });

function formularioNovo() {
  return {
    modo: 'nova', passo: 1, feitos: [], deRevisao: false, nome: '', uso: NOVA.uso, uo: NOVA.uo,
    d: { ...desenhoInicial(), base: BASE_DA_NOVA }, confirmaTroca: null, erroRaio: false,
    marcados: [], busca2: '', modelos: [], hover: null, lotes: [], regra: regraNova(1),
    envio: { whatsapp: true, email: true, pessoas: [], listas: [], quando: quandoPadrao(), quandoDefinido: true, previa: 'whatsapp', formulario: null },
    mudou: false,
  };
}

// o formulário de cada referência (estados.md e nova_area.passo_a_passo)
function formularioDaRef(ref) {
  const f = formularioNovo();
  const pts = PP(NOVA.forma.pontos);
  f.nome = NOVA.nome;
  f.d = { ...desenhoInicial({ tipo: 'poligono', pts, fechada: ref !== 'T01-02', medidaDoMock: NOVA.forma.area_km2, ponteiro: ref === 'T01-02' ? pts[0] : null }), base: BASE_DA_NOVA };
  if (ref === 'T01-02') return f;
  const p2 = NOVA.passo_a_passo['T01-03'];
  f.passo = 2; f.feitos = [1];
  f.lotes = copia(NOVA.lotes.filter((l) => p2.lotes_adicionados.includes(l.numero)));
  f.regra = { ...regraDoLote(NOVA.lotes.find((l) => l.numero === p2.lote_em_edicao)), editando: null };
  f.marcados = [...p2.marcados]; f.hover = 'V-044';
  if (ref === 'T01-03') return f;
  f.passo = 3; f.feitos = [1, 2]; f.hover = null; f.marcados = [];
  f.lotes = copia(NOVA.lotes); f.regra = regraNova(f.lotes.length + 1);
  const e = NOVA.envio;
  f.envio = { ...f.envio, whatsapp: e.canais.includes('whatsapp'), email: e.canais.includes('email'), pessoas: e.pessoas.map(pessoaDoEnvio), listas: [...e.listas], quando: copia(e.quando), previa: NOVA.passo_a_passo['T01-04'].previa.aba };
  if (ref === 'T01-04') return f;
  f.passo = 4; f.feitos = [1, 2, 3];
  return f;
}

function formularioDaArea(a) {
  const f = formularioNovo();
  const fb = a._fb;
  f.modo = 'editar'; f.codigo = a.codigo; f.passo = 4; f.feitos = [1, 2, 3];
  f.nome = a.nome; f.uso = a.uso; f.uo = a.uo;
  f.d = !fb ? desenhoInicial() : fb.tipo === 'raio'
    ? desenhoInicial({ tipo: 'raio', centro: fb.c, raioM: a.forma.raio_m })
    : desenhoInicial({ tipo: 'poligono', pts: fb.pts, fechada: true, medidaDoMock: a.forma.area_km2 });
  f.formaDaArea = a.forma;
  f.lotes = copia(a.lotes || []); f.regra = regraNova(f.lotes.length + 1);
  const e = a.envio || {};
  f.envio = { ...f.envio, whatsapp: (e.canais || []).includes('whatsapp'), email: (e.canais || []).includes('email'), pessoas: (e.pessoas || []).map(pessoaDoEnvio), listas: [...(e.listas || [])], quando: e.quando ? copia(e.quando) : quandoPadrao(), quandoDefinido: !!e.quando };
  return f;
}

function inicial(estado, areaPorCodigo) {
  if (!estado) return formularioNovo();
  if (estado.modo === 'editar') { const a = areaPorCodigo[estado.codigo]; return a ? formularioDaArea(a) : formularioNovo(); }
  return estado.ref ? formularioDaRef(estado.ref) : formularioNovo();
}

// o passo troca no lugar, só com opacidade, em 120 (movimento.md · Etapas do assistente)
function TrocaNoLugar({ chave, children, className, refCaixa }) {
  const [e, setE] = useState('aberto');
  const primeira = useRef(true);
  useLayoutEffect(() => {
    if (primeira.current) { primeira.current = false; return undefined; }
    setE('fechado');
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setE('aberto')));
    return () => cancelAnimationFrame(r);
  }, [chave]);
  return <div ref={refCaixa} className={`cam-troca ${className}`} data-estado={e}>{children}</div>;
}

function Etapas({ passo, feitos, aoIr }) {
  return (
    <div className="t01-etapas">
      <div className="steps" role="list" aria-label="Etapas">
        {ETAPAS.map((t, i) => {
          const n = i + 1; const on = n === passo; const dn = !on && feitos.includes(n);
          return (
            <span key={t} style={{ display: 'contents' }}>
              {i ? <span className={`ssep${feitos.includes(n - 1) && n - 1 !== passo ? ' dn' : ''}`} aria-hidden="true" /> : null}
              <Etapa n={n} t={t} on={on} dn={dn} passo={passo} aoIr={aoIr} />
            </span>
          );
        })}
      </div>
    </div>
  );
}

function BotaoContinuar({ bloqueio, aoClicar }) {
  const dica = useDica(bloqueio || '');
  return (
    <button type="button" className={`bt p${bloqueio ? ' ds' : ''}`} aria-disabled={bloqueio ? 'true' : undefined}
      onClick={() => { if (!bloqueio) aoClicar(); }} {...(bloqueio ? dica : {})}>Continuar</button>
  );
}

export default function Assistente({ estado, aberto, aoFechar, areaPorCodigo, faixa, aoSalvar, aoEditarForma, cameraDaTela }) {
  const { largura } = useGlobal();
  const [f, setF] = useState(() => inicial(estado, areaPorCodigo));
  const primeiraAbertura = useRef(!!estado?.ref);
  const [camera, setCamera] = useState(() => ({ cx: 1005, cy: 735, z: 1, chave: 0 }));
  const ultimaCamera = useRef(null);
  const refMapa = useRef(null);
  const [sair, setSair] = useState(null);
  const [salvando, setSalvando] = useState(false);
  const refCorpo = useRef(null);
  const caso = estado?.caso;

  // a cada abertura, o formulário se refaz (a referência já nasce aberta e montada)
  useEffect(() => {
    if (!aberto) return;
    if (primeiraAbertura.current) { primeiraAbertura.current = false; return; }
    setF(inicial(estado, areaPorCodigo));
    const c = estado?.camera || cameraDaTela;
    setCamera({ cx: c?.cx ?? 700, cy: c?.cy ?? 713, z: c?.z ?? 1, chave: Date.now() % 100000 });
    ultimaCamera.current = null;
    setSalvando(false);
  }, [aberto, estado?.chave]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = (m) => setF((o) => ({ ...o, ...m, mudou: true }));
  const irPara = (n, deRevisao = false) => {
    if (n === 1 && ultimaCamera.current) setCamera({ ...ultimaCamera.current, chave: Date.now() % 100000 });
    setF((o) => ({ ...o, passo: n, deRevisao: deRevisao || (o.deRevisao && n !== 4), confirmaTroca: null }));
  };
  const editarLocal = () => {
    if (f.modo === 'editar') {
      if (f.mudou) { setSair(() => () => aoEditarForma(f.codigo)); return; }
      aoEditarForma(f.codigo); return;
    }
    irPara(1, true);
  };
  const continuar = () => {
    setF((o) => {
      const feitos = o.feitos.includes(o.passo) ? o.feitos : [...o.feitos, o.passo];
      const prox = o.deRevisao ? 4 : o.passo + 1;
      return { ...o, feitos, passo: prox, deRevisao: prox === 4 ? false : o.deRevisao };
    });
  };
  const preenchido = f.modo === 'editar' ? f.mudou : !!(f.nome.trim() || temDesenho(f.d) || f.lotes.length || f.envio.pessoas.length);
  const pedeFechar = () => { if (salvando) return; if (preenchido) setSair(() => aoFechar); else aoFechar(); };
  const salvar = async () => {
    if (salvando) return;
    setSalvando(true);
    await esperaDeGerar();
    const e = f.envio;
    const envio = {
      canais: [...(e.whatsapp ? ['whatsapp'] : []), ...(e.email ? ['email'] : [])],
      pessoas: e.pessoas.map((p) => (contato(p.id).nome === p.nome && !String(p.id).startsWith('novo-') ? p.id : p)),
      listas: e.listas, quando: e.quandoDefinido ? e.quando : null,
    };
    aoSalvar({ modo: f.modo, codigo: f.codigo, nome: f.nome.trim(), mudancas: { nome: f.nome.trim(), uso: f.uso, lotes: f.lotes, envio } });
  };

  // o corpo corta no fim de um bloco quando o corte de 85% cairia no meio dele (o quadro T01-04): no computador, a barra
  // pintada avisa que rola; no toque não há barra, e o corte no meio do bloco é que avisa (C-211)
  useLayoutEffect(() => {
    const corpo = refCorpo.current; const md = corpo?.closest('.md');
    if (!md) return undefined;
    const calcula = () => {
      delete md.dataset.corte;
      if (faixa !== 'desk') return;
      const conteudo = corpo.firstElementChild; if (!conteudo) return;
      const fixo = md.offsetHeight - corpo.clientHeight;
      const livre = Math.floor(window.innerHeight * 0.85) - fixo;
      const coluna = getComputedStyle(conteudo).flexDirection === 'row' ? conteudo.firstElementChild : conteudo;
      const topo = conteudo.getBoundingClientRect().top;
      const blocos = [...coluna.children].map((b) => { const r = b.getBoundingClientRect(); return [r.top - topo, r.bottom - topo]; });
      const corta = blocos.find(([a, b]) => a < livre && b > livre);
      if (!corta) return;
      const antes = blocos.filter(([, b]) => b <= livre).pop();
      if (!antes) return;
      const vao = parseFloat(getComputedStyle(coluna).rowGap) || 0;
      md.style.setProperty('--t01-corte', `${fixo + antes[1] + vao}px`);
      md.dataset.corte = '1';
    };
    calcula();
    window.addEventListener('resize', calcula);
    return () => window.removeEventListener('resize', calcula);
  }, [f.passo, aberto, faixa, f.envio.pessoas.length, !!f.envio.formulario]); // eslint-disable-line react-hooks/exhaustive-deps

  const nomeUo = nomeDaUo(f.uo);
  const titulo = f.modo === 'editar' ? `Editar ${f.codigo}` : 'Nova área';
  const subtitulo = f.modo === 'nova' && f.passo === 1 ? `UO ${nomeUo}` : `${f.nome} · ${textoUso(f.uso).toLowerCase()} · UO ${nomeUo}`;
  const bloqueio = f.passo === 1 ? bloqueioDoPasso1(f) : f.passo === 2 ? (f.lotes.length ? null : 'Adicione ao menos um lote') : f.passo === 3 ? bloqueioDoPasso3(f, caso) : null;
  const rodape = (
    <>
      <button type="button" className="bt s" onClick={pedeFechar}>Cancelar</button>
      <span className="sp" />
      {bloqueio ? <span className="blk"><Icone de={CircleAlert} t={14} />{bloqueio}</span> : null}
      {f.passo > 1 ? <button type="button" className="bt s" onClick={() => irPara(f.passo - 1)}>Voltar</button> : null}
      {f.passo < 4 ? <BotaoContinuar bloqueio={bloqueio} aoClicar={continuar} /> : (
        <button type="button" className="bt p lead" onClick={salvar} aria-busy={salvando || undefined}>
          {salvando ? <Icone de={LoaderCircle} className="spinner" /> : <Icone de={Check} />}Salvar área
        </button>
      )}
    </>
  );
  const tab = faixa === 'tab';
  const nomeAoSair = f.modo === 'nova' && f.nome.trim() ? `A área ${f.nome.trim()} ainda não foi salva. Se sair agora, o desenho e as regras se perdem.` : f.modo === 'nova' ? 'A área ainda não foi salva. Se sair agora, o desenho e as regras se perdem.' : undefined;
  return (
    <>
      <Modal aberto={aberto} aoFechar={pedeFechar} titulo={titulo} subtitulo={subtitulo} tamanho="lg" rotulo={titulo}
        classe={`t01-assist passo-${f.passo}`} largura={tab ? Math.min(1040, largura - 32) : undefined} rodape={rodape}>
        <Etapas passo={f.passo} feitos={f.modo === 'editar' ? [1, 2, 3, 4] : f.feitos} aoIr={(n) => irPara(n)} />
        <TrocaNoLugar chave={f.passo} className="t01-passo rola so-y com-respiro" refCaixa={refCorpo}>
          {f.passo === 1 ? <Passo1 f={f} set={set} camera={camera} setCamera={setCamera} aoMudarCamera={(c) => { ultimaCamera.current = c; }} refMapa={refMapa} /> : null}
          {f.passo === 2 ? <Passo2 f={f} set={set} /> : null}
          {f.passo === 3 ? <Passo3 f={f} set={(m) => set(m.envio && m.envio.quando !== f.envio.quando ? { ...m, envio: { ...m.envio, quandoDefinido: true } } : m)} caso={caso} /> : null}
          {f.passo === 4 ? <Passo4 f={f} caso={caso} irPara={(n) => (n === 1 ? editarLocal() : irPara(n, true))} /> : null}
        </TrocaNoLugar>
      </Modal>
      <SairSemSalvar aberto={!!sair} texto={nomeAoSair} aoContinuar={() => setSair(null)}
        aoSair={() => { const fn = sair; setSair(null); fn?.(); }} />
    </>
  );
}

// cada etapa do topo: a feita volta pra ela; a atual e as de depois ficam bloqueadas e dizem por quê (P7, C-220)
function Etapa({ n, t, on, dn, passo, aoIr }) {
  const dica = useDica(dn ? '' : on ? 'Você está neste passo' : `Conclua o passo ${passo} antes`);
  return (
    <button type="button" role="listitem" className={`stx${on ? ' on' : dn ? ' dn' : ''}`} aria-current={on ? 'step' : undefined}
      aria-disabled={!dn ? 'true' : undefined} tabIndex={dn ? 0 : -1} onClick={() => { if (dn) aoIr(n); }} {...(dn ? {} : dica)}>
      <i>{dn ? <Icone de={Check} t={14} /> : n}</i>{t}
    </button>
  );
}
