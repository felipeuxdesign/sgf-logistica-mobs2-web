// Passo 4 · Revisão (T01-05; folha 15): um cartão por passo, na ordem, com o tique de feito e o Editar, que volta pro
// passo com tudo preenchido. O que pede atenção aparece no cartão (o opt-in pendente) e não bloqueia. O mapa pequeno do
// cartão Local é a figura da forma (D · 7).
import { Fragment } from 'react';
import { Check, Pencil } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import { caminhoReto } from '../../../mapa/geometria.js';
import { textoUso, nomeDaUo, textoCanais, juntaE, textoRegraDoLote, NOTIF, km2, m as fm, gatilho } from '../dados.js';
import { medidaDoDesenho } from './Desenho.jsx';
import { EtiquetaDaSeveridade } from './Campos.jsx';
import { totalDosLotes } from './Passo2.jsx';
import { etiquetaDoDestinatario, whatsappNaoAtivado } from './Passo3.jsx';

// a miniatura da forma (240 × 136): a base do mapa com a área no centro, no zoom 1, sem nome e sem gesto
function Miniatura({ d, uso }) {
  const c = uso === 'operacao' ? 'var(--area-operacao)' : 'var(--destructive)';
  let caixa;
  if (d.tipo === 'raio') { const r = (d.raioM * 64) / 1000; caixa = [d.centro[0] - r, d.centro[1] - r, d.centro[0] + r, d.centro[1] + r]; }
  else { const xs = d.pts.map((p) => p[0]); const ys = d.pts.map((p) => p[1]); caixa = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; }
  const z = Math.min(1, 208 / Math.max(1, caixa[2] - caixa[0]), 104 / Math.max(1, caixa[3] - caixa[1]));
  const w = 240 / z; const h = 136 / z;
  // o centro na conta do desenho (os pontos com uma casa, como o caminho do SVG)
  const um = (v) => Math.round(v * 10) / 10;
  const cx = Math.round((um(caixa[0]) + um(caixa[2])) / 2); const cy = Math.round((um(caixa[1]) + um(caixa[3])) / 2);
  const op = uso === 'operacao' ? 0.14 : 0.16;
  const tr = uso === 'operacao' ? { strokeDasharray: `${8 / z} ${5 / z}` } : null;
  return (
    <div className="zth">
      <svg data-tema="claro" width="240" height="136" viewBox={`${cx - w / 2} ${cy - h / 2} ${w} ${h}`} preserveAspectRatio="xMidYMid slice"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
        <use href="#rb" />
        {d.tipo === 'raio'
          ? <circle cx={d.centro[0].toFixed(1)} cy={d.centro[1].toFixed(1)} r={((d.raioM * 64) / 1000).toFixed(1)} fillOpacity={op} strokeWidth={2 / z} strokeLinejoin="round" {...tr} style={{ fill: c, stroke: c }} />
          : <path d={caminhoReto(d.pts, true)} fillOpacity={op} strokeWidth={2 / z} strokeLinejoin="round" {...tr} style={{ fill: c, stroke: c }} />}
      </svg>
    </div>
  );
}

function Cartao({ titulo, sub, aoEditar, children }) {
  return (
    <div className="zrv">
      <span className="zrh"><i><Icone de={Check} t={14} /></i>{titulo}{sub ? <small style={{ fontSize: 12, lineHeight: '16px', fontWeight: 400, color: 'var(--muted-foreground)' }}>{sub}</small> : null}</span>
      <button type="button" className="bt g sm lead" onClick={aoEditar} aria-label={`Editar ${titulo}`}><Icone de={Pencil} />Editar</button>
      <div className="zrb">{children}</div>
    </div>
  );
}

const primeiroNome = (n) => n.split(' ')[0];
function textoQuando(q) {
  if (!q) return null;
  const partes = [];
  const ab = [q.abertura ? 'abertura' : null, q.encerramento ? 'encerramento' : null, q.escalonar?.ligado ? 'escalonamento' : null].filter(Boolean);
  if (ab.length) { const t = juntaE(ab); partes.push(t.charAt(0).toUpperCase() + t.slice(1)); }
  if (q.agrupar_repeticoes_s) partes.push(`repetições juntas em ${q.agrupar_repeticoes_s / 60} min`);
  return partes.join(' · ') || null;
}

export default function Passo4({ f, irPara, caso }) {
  const d = f.d;
  const v = medidaDoDesenho(d);
  const forma = d.tipo === 'raio' ? `Raio de ${fm(v)}` : `Polígono de ${d.pts.length} pontos · ${km2(v)}`;
  const naoAtivado = whatsappNaoAtivado(caso);
  const e = f.envio;
  const canais = textoCanais([...(e.whatsapp && !naoAtivado ? ['whatsapp'] : []), ...(e.email ? ['email'] : [])]);
  const nomes = [...e.pessoas.map((p) => p.nome), ...(e.listas || []).map((l) => NOTIF.listas.find((x) => x.id === l)?.nome ?? l)];
  const pendentes = e.whatsapp && !naoAtivado ? e.pessoas.filter((p) => etiquetaDoDestinatario(p)?.txt === 'opt-in pendente') : [];
  const atencao = pendentes.length
    ? `${juntaE(pendentes.map((p) => primeiroNome(p.nome)))} com opt-in pendente: por enquanto, só e-mail`
    : naoAtivado && e.whatsapp ? 'WhatsApp ainda não ativado na conta: por enquanto, só e-mail' : null;
  const quando = textoQuando(e.quando);
  const total = totalDosLotes(f.lotes);
  return (
    <div className="mdb t01-p4">
      <Cartao titulo="Local" aoEditar={() => irPara(1, true)}>
        <Miniatura d={d} uso={f.uso} />
        <dl className="kvl">
          <dt>Nome</dt><dd>{f.nome}</dd>
          <dt>Uso</dt><dd>{`${textoUso(f.uso)} · ${gatilho(f.uso).toLowerCase()}`}</dd>
          <dt>Forma</dt><dd>{forma}</dd>
          <dt>UO</dt><dd>{nomeDaUo(f.uo)}</dd>
        </dl>
      </Cartao>
      <Cartao titulo="Ativos e regras" sub={`${total} ${total === 1 ? 'ativo' : 'ativos'} em ${f.lotes.length} ${f.lotes.length === 1 ? 'lote' : 'lotes'}`} aoEditar={() => irPara(2, true)}>
        <dl className="kvl">
          {f.lotes.map((l) => (
            <Fragment key={l.numero}>
              <dt>Lote {l.numero}</dt>
              <dd><span className="zlt"><span>{l.nome ? `${l.nome} ` : ''}{l.severidade ? <EtiquetaDaSeveridade s={l.severidade} /> : null}</span><small>{textoRegraDoLote(l)}</small></span></dd>
            </Fragment>
          ))}
        </dl>
      </Cartao>
      <Cartao titulo="Envio de alertas" aoEditar={() => irPara(3, true)}>
        <dl className="kvl">
          <dt>Canais</dt><dd>{canais || '–'}</dd>
          <dt>Destinatários</dt>
          <dd>{atencao ? <span className="zlt"><span>{juntaE(nomes)}</span><small>{atencao}</small></span> : juntaE(nomes) || '–'}</dd>
          {quando ? <><dt>Quando</dt><dd>{quando}</dd></> : null}
        </dl>
      </Cartao>
    </div>
  );
}
