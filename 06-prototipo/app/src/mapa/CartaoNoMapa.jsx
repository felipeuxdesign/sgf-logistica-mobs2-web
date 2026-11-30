// O cartão no mapa (C-22: um por vez): a caixa de 264 (ou 288) presa em cima ou embaixo de um ponto, com o cabeçalho de 40
// e o X, o corpo e a seta pro ponto. Nasceu no Replay (o popup do posicionamento, T06-05; o do veículo, T06-11; o card
// Parada, T06-04) e é a casca de todo cartão de parada do sistema (direção do Felipe, 30/11: o mesmo objeto, a mesma peça):
// Replay, Gestão de viagens e Ao vivo. Ao abrir, o cartão vai pro outro lado do ponto se não couber no pedido (01/12), e a
// câmera se ajeita o mínimo pro cartão caber inteiro (C-22, C-35). Entra
// em 180 andando 4 na direção em que abre e sai em 120, só apagando (movimento.md · popup do posicionamento e card Parada);
// fica montado enquanto sai, com o último conteúdo.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import Icone from '../ds/Icone.jsx';
import { usePresenca } from '../ds/presenca.js';
import { FolhaDeBaixo } from '../ds/Camadas.jsx';
import { useMapa } from './Mapa.jsx';

// a linha do popup: o rótulo em muted à esquerda e o valor à direita
export function Linha({ rotulo, children }) {
  return (
    <div className="cm-linha">
      <span className="cm-rot">{rotulo}</span>
      <span className="cm-val">{children}</span>
    </div>
  );
}

// a casca: a caixa de 264 (ou 288), o cabeçalho de 40 com o X, o corpo e a seta pro ponto
// lado: 'cima' (o popup fica em cima do ponto, a seta embaixo) ou 'baixo' (embaixo dele, a seta em cima)
export function CartaoNoMapa({ aberto, ponto, lado = 'cima', distancia = 27, largura = 264, rotulo, cabecalho, children, aoFechar, aoAjustar, topo = 72 }) {
  const p = usePresenca(aberto);
  const m = useMapa();
  // sem quem ajuste, a câmera anda o mínimo pro cartão caber (o movimento da câmera do mapa, --dur-base)
  const ajusta = aoAjustar || ((dx, dy) => { const c = m.cam; m.vaiPara({ cx: c.cx + dx / c.z, cy: c.cy + dy / c.z, z: c.z }, { duracao: '--dur-base', alem: true }); });
  const ultimo = useRef({ ponto, cabecalho, children, lado, distancia, largura, rotulo });
  if (aberto && ponto) ultimo.current = { ponto, cabecalho, children, lado, distancia, largura, rotulo };
  const u = ultimo.current;
  // o lado de verdade: o pedido, se o cartão couber nele, contando o que a câmera ainda anda (C-22, C-35: ela se ajeita o
  // mínimo); senão o outro, se couber lá, como o flip dos popovers (o Floating UI, o próprio Google Maps); sem lugar nos dois,
  // o de mais espaço. Direção do Felipe, 01/12: o veículo perto da borda de baixo do recorte abria o popup embaixo, cortado,
  // porque a câmera não anda além da base
  const [ladoReal, setLadoReal] = useState(lado);
  const decidido = useRef('');
  const chaveBase = aberto && ponto ? String(rotulo) : '';
  // ao abrir, a câmera se ajeita o mínimo pro cartão caber inteiro, longe das bordas e dos controles (C-22, C-35)
  const chaveAbertura = chaveBase ? `${ladoReal}:${chaveBase}` : '';
  const ajustado = useRef('');
  useLayoutEffect(() => {
    if (!aberto) { ajustado.current = ''; decidido.current = ''; return; } // fechou: reabrir decide e ajeita de novo
    if (!p.ref.current || !chaveAbertura) return;
    const el = p.ref.current; const raiz = el.closest('.map');
    if (!raiz) return;
    if (decidido.current !== chaveBase) {
      decidido.current = chaveBase;
      const alt = el.offsetHeight;
      const [, py] = m.paraTela(u.ponto.x, u.ponto.y);
      const f = m.folga || { abaixo: 0, acima: 0 };
      const espaco = { baixo: raiz.clientHeight - 40 - (py + u.distancia) + f.abaixo, cima: py - u.distancia - topo + f.acima };
      const outro = u.lado === 'baixo' ? 'cima' : 'baixo';
      let escolhido = u.lado;
      if (espaco[u.lado] < alt) escolhido = espaco[outro] >= alt || espaco[outro] > espaco[u.lado] ? outro : u.lado;
      if (escolhido !== ladoReal) { setLadoReal(escolhido); return; } // desenha do lado certo antes de pintar; o ajuste vem depois
    }
    if (ajustado.current === chaveAbertura) return;
    ajustado.current = chaveAbertura;
    const r = raiz.getBoundingClientRect(); const b = el.getBoundingClientRect();
    const margem = 16;
    let dx = 0; let dy = 0;
    if (b.left < r.left + margem) dx = b.left - (r.left + margem);
    else if (b.right > r.right - margem) dx = b.right - (r.right - margem);
    const topoLivre = r.top + topo; // abaixo da barra do player, onde a tela tem uma
    if (b.top < topoLivre) dy = b.top - topoLivre;
    else if (b.bottom > r.bottom - 40) dy = b.bottom - (r.bottom - 40);
    // e nunca embaixo de um controle (Camadas, os botões, a legenda): anda o mínimo pro lado que livra
    if (!dx && !dy) {
      for (const c of raiz.querySelectorAll('[data-obstaculo]')) {
        if (c instanceof SVGElement || el.contains(c) || c.classList.contains('mapa-atribuicao')) continue;
        const k = c.getBoundingClientRect();
        if (!k.width || k.right <= b.left || k.left >= b.right || k.bottom <= b.top || k.top >= b.bottom) continue;
        const opcoes = [b.right - k.left + 8, -(k.right - b.left + 8)].filter((v) => b.left - v >= r.left + margem && b.right - v <= r.right - margem);
        if (opcoes.length) dx = opcoes.sort((a1, a2) => Math.abs(a1) - Math.abs(a2))[0];
        break;
      }
    }
    if (dx || dy) ajusta(dx, dy);
  });
  if (!p.montado || !u.ponto) return null;
  const [sx, sy] = m.paraTela(u.ponto.x, u.ponto.y);
  const left = Math.round(sx - u.largura / 2);
  const pos = ladoReal === 'cima' ? { bottom: Math.round(m.tam.h - sy + u.distancia) } : { top: Math.round(sy + u.distancia) };
  return (
    <div ref={p.ref} data-estado={p.estado} role="dialog" aria-label={u.rotulo} data-controle-do-mapa data-lado={ladoReal}
      className={`cartao-mapa cam-pop${ladoReal === 'cima' ? ' para-cima' : ''}`} style={{ left, width: u.largura, ...pos }}
      onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); aoFechar?.(); } }}>
      <div className="cartao-mapa-cab">
        {u.cabecalho}
        <button type="button" className="bt g io sm" aria-label="Fechar" onClick={aoFechar}><Icone de={X} /></button>
      </div>
      <div className="cartao-mapa-corpo">{u.children}</div>
      <span aria-hidden="true" className={`cartao-mapa-seta ${ladoReal === 'cima' ? 'embaixo' : 'em-cima'}`} />
    </div>
  );
}

// o cartão como folha de baixo (C-132): o cabeçalho do cartão em cima do corpo, com o X da folha; fica com o último
// conteúdo enquanto sai. Ao abrir, a câmera se ajeita o mínimo pro ponto ficar à vista em cima da folha (C-35)
export function FolhaNoMapa({ aberto, rotulo, cabecalho, children, aoFechar, ponto, semCabecalhoNaFolha, classeDoCorpo = '' }) {
  const ultimo = useRef({ rotulo, cabecalho, children, semCabecalhoNaFolha });
  if (aberto) ultimo.current = { rotulo, cabecalho, children, semCabecalhoNaFolha };
  const u = ultimo.current;
  const m = useMapa();
  const marca = useRef(null);
  const chave = aberto && ponto ? String(rotulo) : '';
  const feito = useRef('');
  useEffect(() => {
    if (!aberto) { feito.current = ''; return; }
    if (!chave || feito.current === chave) return;
    feito.current = chave;
    const [sx, sy] = m.paraTela(ponto.x, ponto.y);
    // o mapa que a folha cobre (o Replay, de tela inteira): o ponto vai pra 28% da altura, em cima da folha. O mapa que
    // fica em cima da folha (a Gestão de viagens no celular): o ponto vai pro meio dele, abaixo do player
    const caixa = marca.current?.closest('.map')?.getBoundingClientRect();
    const coberto = !caixa || caixa.bottom > window.innerHeight * 0.55;
    const alvoY = coberto ? m.tam.h * 0.28 : Math.max(72, (m.tam.h + 56) / 2);
    const foraY = coberto ? (sy > m.tam.h * 0.4 || sy < 72) : Math.abs(sy - alvoY) > m.tam.h * 0.25;
    const foraX = sx < 32 || sx > m.tam.w - 32;
    if (foraY || foraX) {
      const c = m.cam;
      m.vaiPara({ cx: foraX ? c.cx + (sx - m.tam.w / 2) / c.z : c.cx, cy: foraY ? c.cy + (sy - alvoY) / c.z : c.cy, z: c.z }, { duracao: '--dur-base', alem: true });
    }
  }, [chave, aberto]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
    <span ref={marca} hidden />
    <FolhaDeBaixo aberta={aberto} aoFechar={aoFechar} titulo={u.rotulo || ''} classe="folha-mapa">
      <div className={`folha-mapa-corpo ${classeDoCorpo}`.trim()}>
        {u.semCabecalhoNaFolha ? null : <div className="cartao-mapa-cab cab-na-folha">{u.cabecalho}</div>}
        <div className="cartao-mapa-corpo">{u.children}</div>
      </div>
    </FolhaDeBaixo>
    </>
  );
}

// o cartão ou a folha: o cartão preso no ponto quando ele cabe no mapa; quando o mapa é baixo ou estreito demais pro
// cartão com a seta, as folgas e o que fica em cima (o player), ele sobe como folha de baixo (C-132, como o Replay
// abaixo de 1024). Quem já sabe o arranjo (o Replay) passa `compacto`
export function CartaoOuFolha({ compacto, ...props }) {
  const m = useMapa();
  const semEspaco = m.tam.h < (props.topo ?? 72) + (props.distancia ?? 27) + 240 || m.tam.w < (props.largura ?? 264) + 32;
  const Casca = (compacto ?? semEspaco) ? FolhaNoMapa : CartaoNoMapa;
  return <Casca {...props} />;
}
