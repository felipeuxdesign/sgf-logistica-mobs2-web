// O detalhe da área (T01-01; folha 09, Painel lateral): no computador, o painel de 400 que empurra a lista; no tablet,
// por cima, com o véu; no celular, a tela cheia com o voltar (C-30). O mesmo conteúdo nos três: as etiquetas do uso e
// do código, o nome, o mapa pequeno da forma (D · 7: não é controle), a ficha e o Hoje; embaixo, Ver registros e
// Editar área (no celular, a linha de que editar fica no computador).
import { useEffect, useMemo } from 'react';
import { X, MapPinned, Pencil, Monitor, ChevronLeft } from 'lucide-react';
import Mapa from '../../../mapa/Mapa.jsx';
import Icone from '../../../ds/Icone.jsx';
import { PainelLateral } from '../../../ds/Camadas.jsx';
import { usePresenca } from '../../../ds/presenca.js';
import { MEIA } from '../../../dados/formatos.js';
import {
  gatilho, textoForma, nomeDaUo, textoVigencia, textoLotes, textoCanais, nomesDosDestinatarios, caixaDaForma, juntaE, NOTIF,
} from '../dados.js';
import { EtiquetaDoUso } from './ListaDasAreas.jsx';
import { FormaDaArea } from './AreasNoMapa.jsx';
import { MenuDaArea } from './MenuDaArea.jsx';

const meia = (v) => (v == null || v === '' ? <span className="t01-meia">{MEIA}</span> : v);

function destinatarios(a) {
  const e = a.envio;
  if (!e) return null;
  const nomes = [];
  if (e.pessoas?.length) nomes.push(nomesDosDestinatarios(e.pessoas));
  for (const l of e.listas || []) nomes.push(NOTIF.listas.find((x) => x.id === l)?.nome ?? l);
  return nomes.length ? juntaE(nomes) : null;
}

// o mapa pequeno: a forma no centro, no zoom 1 (ou menos, se não couber), sem gesto e sem controle
export function MapaPequeno({ a, largura, altura, encolhe = false }) {
  const fb = a._fb;
  const camera = useMemo(() => {
    if (!fb) return null;
    const [x0, y0, x1, y1] = caixaDaForma(fb);
    const z = Math.min(1, (largura - 32) / Math.max(1, x1 - x0), (altura - 32) / Math.max(1, y1 - y0));
    return { cx: Math.round((x0 + x1) / 2), cy: Math.round((y0 + y1) / 2), z };
  }, [fb, largura, altura]);
  const obstaculos = useMemo(() => {
    if (!fb) return [];
    const [x0, y0, x1, y1] = caixaDaForma(fb);
    return [[x0 - 3, y0 - 3, x1 - x0 + 6, y1 - y0 + 6]];
  }, [fb]);
  return (
    <Mapa camera={camera || undefined} interativo={false} controles={null} borda obstaculos={obstaculos} classe="t01-mapa-pequeno"
      estilo={{ width: largura, height: altura, flex: encolhe ? '0 1 auto' : '0 0 auto', minHeight: encolhe ? 96 : undefined }} rotulo={`Forma de ${a.codigo}`}
      camadas={fb ? <FormaDaArea a={a} fb={fb} /> : null} />
  );
}

function Ficha({ a }) {
  const hoje = a.hoje || null;
  const proibida = a.uso !== 'operacao';
  return (
    <>
      <dl className="kvl" style={{ margin: 0, gridTemplateColumns: '120px minmax(0, 1fr)' }}>
        <dt>Gatilho</dt><dd>{gatilho(a.uso)}</dd>
        <dt>Forma</dt><dd>{textoForma(a, { versao: false })}</dd>
        <dt>UO</dt><dd>{meia(nomeDaUo(a.uo))}</dd>
        <dt>Vigência</dt><dd>{meia(textoVigencia(a))}</dd>
        <dt>Lotes</dt><dd>{meia(textoLotes(a))}</dd>
        <dt>Canais</dt><dd>{meia(textoCanais(a.envio?.canais))}</dd>
        <dt>Destinatários</dt><dd>{meia(destinatarios(a))}</dd>
      </dl>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        <span className="fh">Hoje</span>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--space-2)' }}>
          <div className="twn" style={{ padding: '10px var(--space-3)' }}>
            <span className="kl">{proibida ? 'Entradas' : 'Saídas'}</span>
            <span className="tv" style={{ fontSize: 16, lineHeight: '24px' }}>{meia(hoje ? (proibida ? hoje.entradas : hoje.saidas) : null)}</span>
          </div>
          <div className="twn" style={{ padding: '10px var(--space-3)' }}>
            <span className="kl">Alertas abertos</span>
            <span className="tv" style={{ fontSize: 16, lineHeight: '24px' }}>{meia(hoje?.alertas_abertos)}</span>
          </div>
        </div>
      </div>
    </>
  );
}

function Conteudo({ a, aoFechar, acoes }) {
  return (
    <>
      <div className="t01-painel-cab">
        <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ display: 'flex', gap: 6 }}><EtiquetaDoUso uso={a.uso} /><span className="tgx ">{a.codigo}</span></span>
          <span className="t01-painel-nome">{a.nome}</span>
        </span>
        <MenuDaArea a={a} sm={false} aoEditar={acoes.editar} aoVerRegistros={acoes.verRegistros} aoInativar={acoes.inativar} aoAtivar={acoes.ativar} />
        <button type="button" className="bt g io" aria-label="Fechar" onClick={aoFechar}><Icone de={X} /></button>
      </div>
      <div className="t01-painel-corpo rola so-y">
        <MapaPequeno a={a} largura={368} altura={168} encolhe />
        <Ficha a={a} />
      </div>
      <div className="t01-painel-pe">
        <button type="button" className="bt s lead" style={{ flex: 1 }} onClick={() => acoes.verRegistros(a)}><Icone de={MapPinned} />Ver registros</button>
        <button type="button" className="bt p lead" style={{ flex: 1 }} onClick={() => acoes.editar(a)}><Icone de={Pencil} />Editar área</button>
      </div>
    </>
  );
}

// no computador: ao lado da lista, empurrando (movimento.md, Painel de detalhe que empurra a lista)
export function PainelAoLado({ a, aberto, aoFechar, acoes }) {
  const p = usePresenca(aberto && !!a);
  // o Esc fecha o painel de onde estiver o foco, desde que nenhuma camada esteja por cima (folha 09)
  useEffect(() => {
    if (!aberto) return undefined;
    const tecla = (e) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      if (document.getElementById('tela')?.hasAttribute('data-com-modal')) return;
      if (e.target?.closest?.('input, textarea, .cam-pop')) return;
      e.preventDefault(); aoFechar();
    };
    document.addEventListener('keydown', tecla);
    return () => document.removeEventListener('keydown', tecla);
  }, [aberto, aoFechar]);
  if (!p.montado || !a) return null;
  return (
    <aside ref={p.ref} data-estado={p.estado} className="t01-painel-lado cam-empurra" aria-label="Detalhe da área">
      <Conteudo a={a} aoFechar={aoFechar} acoes={acoes} />
    </aside>
  );
}

// no tablet: por cima, entrando pela direita, com o véu (que fecha)
export function PainelPorCima({ a, aberto, aoFechar, acoes }) {
  return (
    <PainelLateral aberto={aberto && !!a} aoFechar={aoFechar} rotulo="Detalhe da área" classe="t01-painel">
      {a ? <Conteudo a={a} aoFechar={aoFechar} acoes={acoes} /> : null}
    </PainelLateral>
  );
}

// no celular: a tela cheia, com o voltar no lugar do menu e o Ver registros preso embaixo
export function DetalheNoCelular({ a, aoVoltar, acoes }) {
  return (
    <>
      <header className="topo">
        <button type="button" className="topo-menu" aria-label="Voltar para Áreas" onClick={aoVoltar}><Icone de={ChevronLeft} tamanho={20} /></button>
        <h2>{`${a.codigo} · ${a.nome}`}</h2>
      </header>
      <div className="tcont rola so-y t01-detalhe-cel">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span style={{ display: 'flex', gap: 6 }}><EtiquetaDoUso uso={a.uso} /><span className="tgx ">{a.codigo}</span></span>
            <MapaPequeno a={a} largura={366} altura={200} />
            <Ficha a={a} />
          </span>
        </div>
      </div>
      <div className="t01-detalhe-pe">
        <span className="dsk"><Icone de={Monitor} /><span>Editar a área fica no computador</span></span>
        <button type="button" className="bt s mbt lead" style={{ width: '100%', justifyContent: 'center' }} onClick={() => acoes.verRegistros(a)}><Icone de={MapPinned} />Ver registros</button>
      </div>
    </>
  );
}
