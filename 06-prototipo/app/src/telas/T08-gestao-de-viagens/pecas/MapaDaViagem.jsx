// O mapa em painel da viagem (folha 12, Mapa em painel): só a viagem, sem painel de ativos e sem contagem. O player em
// cima à esquerda, o mesmo do Replay (BarraDoPlayer, sem a régua e sem a hora; no fim, a etiqueta `ao vivo` da viagem em
// andamento), o zoom com a mira embaixo à direita, a 40 (ZoomDoMapa, C-228), e a marca do Google livre. As camadas na ordem da folha 11: a cerca, o previsto (a rota inteira, 02/12), o percorrido
// (o trecho até a 1ª entrega e o resto, sólidos e numa linha só, 02/12), as paradas,
// a UO e o veículo. A parada abre o cartão dela (a não entregue abre o Justificar, R6); o veículo só tem a dica.
// O player toca a execução do mock (D 28/11): da saída da UO ao fim, andando pela distância entre as horas que a viagem
// tem; o anterior e o próximo pulam de posicionamento em posicionamento, e onde o realizado acaba ele para (P-10).
// Nenhum número sai do desenho.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Mapa, { obstaculosDaLinha, enquadre } from '../../../mapa/Mapa.jsx';
import { ZoomDoMapa } from '../../../mapa/ControlesDoMapa.jsx';
import { Previsto, Realizado } from '../../../mapa/marcadores.jsx';
import { juntaTrechos, trecho } from '../../../mapa/geometria.js';
import { useDica } from '../../../ds/Dica.jsx';
import Icone from '../../../ds/Icone.jsx';
import BarraDoPlayer from '../../../mapa/BarraDoPlayer.jsx';
import { CabecalhoDaParada, LinhasDaParada } from '../../../mapa/ParadaNoCartao.jsx';
import { CartaoOuFolha } from '../../../mapa/CartaoNoMapa.jsx';
import { usePlayer } from '../../../simulacao/player.js';
import { MOCK } from '../../../dados/mock.js';
import { hhmm } from '../../../simulacao/relogio.js';
import { faixa as fFaixa } from '../../../dados/formatos.js';
import { CercaDaUo, MarcaUo, MarcaParada, MarcaVeiculo } from './marcas.jsx';
import {
  geometria, caminhoDoPlayer, posicaoNoPlayer, cameraDoQuadro, caixaDaViagem, nomeDaUo, PARADA,
} from '../dados.js';

// os alertas não tratados de cada veículo (o selo, C-24 e regra 8 do divergencias.md)
const ALERTAS = MOCK.alertas.alertas;
const TIPOS_DE_ALERTA = Object.fromEntries(MOCK.alertas.tipos.map((t) => [t.id, t.nome]));
function alertaDoVeiculo(v) {
  const a = ALERTAS.filter((x) => x.ativo === v.veiculo && x.tratativa === 'nao_tratado' && x.inicio?.slice(0, 10) === v.dia)
    .sort((p, q) => p.inicio.localeCompare(q.inicio));
  return a[0] || null;
}

// o cartão da parada, em cima do ponto (C-22, C-35): a casca e o conteúdo são os do Replay (src/mapa/CartaoNoMapa.jsx e
// ParadaNoCartao.jsx; direção do Felipe, 30/11: a mesma parada, a mesma peça), com o estado no instante do player e a
// chegada só da feita. O X, o Esc e o mapa vazio fecham; ao abrir, a câmera se ajeita o mínimo pro cartão caber
function CartaoDaParada({ cartao, aoFechar }) {
  const aberto = !!cartao;
  useEffect(() => {
    if (!aberto) return undefined;
    const t = (e) => { if (e.key === 'Escape') { e.stopPropagation(); aoFechar(); } };
    document.addEventListener('keydown', t);
    return () => document.removeEventListener('keydown', t);
  }, [aberto, aoFechar]);
  const p = cartao?.p;
  const estado = p ? ({ entregue: 'ok', nao_entregue: 'erro', proxima: 'proxima', fora_da_janela: 'janela' }[p.status] || 'pendente') : 'pendente';
  const feita = estado === 'ok' || estado === 'erro';
  return (
    <CartaoOuFolha aberto={aberto} ponto={cartao ? { x: cartao.xy[0], y: cartao.xy[1] } : null} lado="cima" distancia={26} largura={288}
      aoFechar={aoFechar} rotulo={p ? `Parada ${p.numero}` : undefined}
      cabecalho={p ? <CabecalhoDaParada n={p.numero} nome={p.local} estado={estado} /> : null}>
      {p ? (
        <LinhasDaParada endereco={p.endereco} janela={p.janela ? fFaixa(p.janela[0], p.janela[1]) : null} previsto={p.previsto}
          chegada={feita ? p.realizado : null} estimativa={feita ? null : p.estimativa} />
      ) : null}
    </CartaoOuFolha>
  );
}

// as camadas da viagem, no instante do player
function Camadas({ v, geo, caminho, instante, aoParada }) {
  const fim = !caminho || instante >= caminho.t1 - 1e-6;
  let ocioso = geo.ocioso; let realizado = geo.realizado; let pos = null;
  if (caminho) {
    pos = posicaoNoPlayer(caminho, instante);
    if (!fim) {
      const lo = caminho.comprimentoDoOcioso;
      if (geo.ocioso) ocioso = pos.d <= lo ? (pos.d > 0 ? trecho(geo.ocioso, 0, pos.d) : null) : geo.ocioso;
      if (geo.realizado) realizado = pos.d > lo ? trecho(geo.realizado, 0, pos.d - lo) : null;
    }
  }
  const percorrido = juntaTrechos(ocioso, realizado);
  // a parada no instante do player (direção do Felipe, 30/11; a mesma regra do Replay): no fim, o status da viagem; antes,
  // a parada por onde o veículo já passou mostra o desfecho, a primeira que ele ainda não alcançou é a próxima, e as
  // outras ficam pendentes. Passar é o veículo chegar no ponto do caminho mais perto da parada
  const statusNoInstante = {};
  if (caminho && !fim && pos) {
    let proximaMarcada = false;
    for (const { p, xy } of geo.paradas) {
      let melhor = -1; let dist = 2;
      for (let i = 0; i < caminho.pts.length; i += 1) { const dd = Math.hypot(caminho.pts[i][0] - xy[0], caminho.pts[i][1] - xy[1]); if (dd < dist) { dist = dd; melhor = i; } }
      // fora do caminho percorrido (depois do agora) é parada que o veículo ainda não alcançou
      if (melhor >= 0 && pos.d >= caminho.acum[melhor] - 1e-6) statusNoInstante[p.numero] = p.status === 'nao_entregue' ? 'nao_entregue' : 'entregue';
      else if (!proximaMarcada) { statusNoInstante[p.numero] = 'proxima'; proximaMarcada = true; }
      else statusNoInstante[p.numero] = 'pendente';
    }
  }
  // o veículo: na viagem em andamento fica no fim do realizado (o agora); na que acabou, só aparece enquanto o player toca
  const mostraVeiculo = caminho && (caminho.aoVivo || !fim);
  const alerta = alertaDoVeiculo(v);
  const rotuloVeiculo = alerta ? `${v.veiculo} · ${TIPOS_DE_ALERTA[alerta.tipo] ?? alerta.tipo} às ${alerta.inicio.slice(11, 16)}, não tratado` : v.veiculo;
  return (
    <>
      {geo.uo ? <CercaDaUo x={geo.uo[0]} y={geo.uo[1]} /> : null}
      {geo.previsto ? <Previsto d={traco(geo.previsto)} /> : null}
      {/* o percorrido numa linha só, sólida: o trecho até a 1ª entrega (km ocioso) não é mais pontilhado (direção do Felipe,
          02/12: parecia que o veículo não tinha andado ali), e cobre o previsto onde passa por ele, como no Replay */}
      {percorrido && percorrido.length > 1 ? <Realizado d={traco(percorrido)} base={6} /> : null}
      {geo.paradas.map(({ p, xy }) => {
        const status = statusNoInstante[p.numero] ?? p.status;
        return (
          <MarcaParada key={p.numero} x={xy[0]} y={xy[1]} n={p.numero} status={status}
            rotulo={p.local ? `Parada ${p.numero} · ${p.local}` : `Parada ${p.numero}`}
            aoClicar={() => aoParada({ ...p, status }, xy)} />
        );
      })}
      {geo.uo ? <MarcaUo x={geo.uo[0]} y={geo.uo[1]} nome={nomeDaUo(v.uo)} /> : null}
      {mostraVeiculo ? <MarcaVeiculo x={pos.xy[0]} y={pos.xy[1]} rumo={pos.rumo} alerta={!!alerta} codigo={v.veiculo} rotulo={rotuloVeiculo} /> : null}
    </>
  );
}

// o traçado com duas casas: o mock guarda lat/lng com 6 casas, e arredondar o ponto projetado pra uma casa desloca um
// vértice ou outro em 0,1 da linha que o gerador desenhou (o antisserrilhado da borda muda); com duas, fica no lugar
const traco = (pts) => `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(' L')}`;

// a câmera da viagem: a do quadro, por aparelho; sem quadro, o enquadre do que ela desenha (C-35), no zoom até 1
// o tamanho do mapa em cada quadro: com o mapa desse tamanho ou maior, vale a vista do quadro; menor (o tablet em pé,
// o celular estreito), a viagem inteira se enquadra, afastando o zoom se preciso (folha 12: enquadra a viagem ao abrir)
const MAPA_DO_QUADRO = { desk: [798, 530], tab: [598, 510], mob: [366, 260] };
function cameraDaViagem(v, geo, faixa, tam) {
  const q = cameraDoQuadro(v.id, faixa);
  const m = MAPA_DO_QUADRO[faixa];
  if (q && (!tam.w || (tam.w >= m[0] - 2 && tam.h >= m[1] - 2))) return q;
  const caixa = caixaDaViagem(geo);
  if (!caixa || !tam.w) return geo.uo ? { cx: geo.uo[0], cy: geo.uo[1], z: 1 } : null;
  const c = enquadre(caixa, tam, { margem: 24, topo: 76, baixo: 24, direita: 56, zMax: 1 });
  return { cx: Math.round(c.cx), cy: Math.round(c.cy), z: Math.round(c.z * 100) / 100 };
}

export default function MapaDaViagem({ v, faixa, altura, classe, cresce = false, borda = false, aoJustificar, rotulo, inicioEm = null, paradaAberta = null }) {
  const geo = useMemo(() => geometria(v), [v]);
  const caminho = useMemo(() => caminhoDoPlayer(v, geo), [v, geo]);
  // o player do Replay (direção do Felipe e do PM, 30/11: sem a régua, pras telas não divergirem): tocar, pausar, parar,
  // o posicionamento anterior e o próximo, e a velocidade. Abre no fim (o agora, ou o fim da viagem), pausado; parar volta
  // pra saída da UO; tocar do fim recomeça da saída
  const duracao = caminho ? caminho.t1 - caminho.t0 : 0;
  // a referência pode abrir o player num instante (T08-11, 09:00) e o cartão de uma parada (T08-12)
  const tInicial = inicioEm != null && caminho ? Math.min(duracao, Math.max(0, inicioEm - caminho.t0)) : duracao;
  const player = usePlayer({ duracao, inicial: { estado: 'pausado', t: tInicial } });
  const instante = caminho ? caminho.t0 + player.t : 0;
  const [cartao, setCartao] = useState(() => {
    const g = paradaAberta != null ? geo.paradas.find(({ p }) => p.numero === paradaAberta) : null;
    return g ? { p: g.p, xy: g.xy } : null;
  }); // { p, xy }
  const [tam, setTam] = useState({ w: 0, h: 0 });
  const [sobra, setSobra] = useState(0);
  const [real, setReal] = useState(0);
  const moldura = useRef(null);
  // trocar de viagem: o player volta pro fim e para, e o cartão fecha
  const idRef = useRef(v.id);
  useEffect(() => {
    if (idRef.current === v.id) return;
    idRef.current = v.id;
    setCartao(null); player.reinicia('pausado', duracao);
  }, [v.id, caminho]); // eslint-disable-line react-hooks/exhaustive-deps
  // o fim do caminho muda (a viagem foi cancelada): o player vai pro fim novo
  const fimAntes = useRef(caminho?.t1);
  useEffect(() => {
    if (fimAntes.current === caminho?.t1) return; // na montagem, fica onde a referência abriu
    fimAntes.current = caminho?.t1;
    if (player.estado !== 'tocando' && caminho) player.reinicia('pausado', duracao);
  }, [caminho?.t1]); // eslint-disable-line react-hooks/exhaustive-deps

  // o mapa tem a altura do desenho (a do quadro: 532, 512 ou 260) e fica no meio da moldura, que é a caixa de verdade
  // (no cartão de 584 ela encolhe uns 2, como no quadro): assim a vista é a do quadro, na escala 1, e o que flutua
  // por cima conta a sobra pra ficar a 16 da borda da moldura. O tamanho da moldura também serve ao enquadre
  useLayoutEffect(() => {
    const el = moldura.current;
    if (!el) return undefined;
    const mede = () => {
      const r = el.getBoundingClientRect();
      setTam((t) => (t.w === el.clientWidth && t.h === el.clientHeight ? t : { w: el.clientWidth, h: el.clientHeight }));
      setReal(r.height);
      setSobra(Math.max(0, Math.round(((altura - r.height) / 2) * 100) / 100));
    };
    mede();
    const ro = new ResizeObserver(mede); ro.observe(el);
    return () => ro.disconnect();
  }, [altura]);

  // o posicionamento anterior e o próximo: cada ponto do caminho, com a hora tirada das âncoras da viagem
  const horas = useMemo(() => {
    if (!caminho) return [];
    const out = [];
    for (const d of caminho.acum) {
      let t = caminho.t1;
      for (let k = 1; k < caminho.ancoras.length; k += 1) {
        const a = caminho.ancoras[k - 1]; const b = caminho.ancoras[k];
        if (d <= b.d) { t = b.d === a.d ? a.t : a.t + ((d - a.d) / (b.d - a.d)) * (b.t - a.t); break; }
      }
      if (!out.length || t - out[out.length - 1] > 1e-3) out.push(t);
    }
    return out;
  }, [caminho]);
  const ant = [...horas].reverse().find((t) => t < instante - 0.01);
  const prox = horas.find((t) => t > instante + 0.01);
  const anterior = ant != null ? { desligado: false, dica: 'Posicionamento anterior', aoClicar: () => player.vaiPara(ant - caminho.t0) } : { desligado: true, dica: 'Primeiro posicionamento da viagem' };
  const proximo = prox != null ? { desligado: false, dica: 'Próximo posicionamento', aoClicar: () => player.vaiPara(prox - caminho.t0) } : { desligado: true, dica: 'Último posicionamento da viagem' };

  const aoParada = useCallback((p, xy) => {
    if (p.status === 'nao_entregue') { setCartao(null); aoJustificar?.(p.numero); return; }
    setCartao((c) => (c?.p.numero === p.numero ? null : { p, xy }));
  }, [aoJustificar]);
  const fechaCartao = useCallback(() => setCartao(null), []);

  // os nomes desviam do traçado inteiro (folha 11: longe de rastro e pino), parado, pra não pularem enquanto o player toca
  const obstaculos = useMemo(() => [...(geo.ocioso ? obstaculosDaLinha(geo.ocioso, { passo: 12, meia: 6 }) : []), ...(geo.realizado ? obstaculosDaLinha(geo.realizado, { passo: 12, meia: 6 }) : []), ...(geo.previsto ? obstaculosDaLinha(geo.previsto, { passo: 12, meia: 10 }) : [])], [geo]);
  // o Centralizar (C-228, como o Replay): a câmera da viagem de novo, com a chave nova pro Mapa andar até ela
  const [volta, setVolta] = useState(0);
  const enquadrada = cameraDaViagem(v, geo, faixa, tam);
  const camera = enquadrada && volta ? { ...enquadrada, chave: volta } : enquadrada;
  const inset = faixa === 'mob' ? 12 : 16;
  // a moldura maior que o desenho (janela maior que o quadro): o mapa ocupa a moldura inteira
  const alturaDoMapa = real > altura + 1 ? Math.floor(real) : altura;

  return (
    <div ref={moldura} className={`t08-mapa-moldura${cresce ? ' t08-cresce' : ''}${classe ? ` ${classe}` : ''}`} style={{ [cresce ? 'flexBasis' : 'height']: altura, '--t08-sobra': `${sobra}px` }}>
      <Mapa camera={camera} obstaculos={obstaculos} borda={borda} rotulo={rotulo || `Mapa da ${v.rota}`}
        estilo={{ position: 'absolute', left: 0, right: 0, top: `calc(50% - ${alturaDoMapa / 2}px)`, width: '100%', height: alturaDoMapa, borderRadius: 'inherit' }}
        controles={<ZoomDoMapa aoCentralizar={() => setVolta((n) => n + 1)} estilo={{ position: 'absolute', right: inset, bottom: (faixa === 'mob' ? 36 : 40) + sobra }} />} aoClicarMapa={fechaCartao}
        camadas={<Camadas v={v} geo={geo} caminho={caminho} instante={instante} aoParada={aoParada} />}>
        {caminho ? (
          <BarraDoPlayer estado={player.estado} velocidade={player.velocidade} setVelocidade={player.setVelocidade}
            tocar={player.tocar} pausar={player.pausar} parar={player.parar} anterior={anterior} proximo={proximo}
            rotulo="Player da viagem" estilo={{ position: 'absolute', left: inset, top: inset + sobra }}
            extra={caminho.aoVivo && instante >= caminho.t1 - 1e-6 ? <span className="tgx suc" style={{ whiteSpace: 'nowrap' }}><i />ao vivo</span> : null} />
        ) : null}
        <CartaoDaParada cartao={cartao} aoFechar={fechaCartao} />
      </Mapa>
    </div>
  );
}

// a etiqueta do ativo e do funcionário no cabeçalho do cartão do mapa (folha 12): o funcionário só entra quando cabe
// inteiro (direção do Felipe, 03/12: cortado no meio do nome, ele não diz nada); sem lugar, fica o ativo, que identifica a
// viagem, e o funcionário segue na linha marcada da lista, logo acima. Nem o ativo cabe: reticências, com a etiqueta
// inteira na dica (P4). As duas formas são medidas escondidas, fora do fluxo, e a conta refaz quando o cabeçalho muda
export function EtiquetaDaViagem({ partes }) {
  const [doAtivo, doFuncionario] = partes;
  const inteira = `${doAtivo} · ${doFuncionario}`;
  const ref = useRef(null);
  const medida = useRef(null);
  const [cabe, setCabe] = useState({ inteira: true, ativo: true });
  useLayoutEffect(() => {
    const el = ref.current; const m = medida.current; const pai = el?.parentElement;
    if (!el || !m || !pai) return undefined;
    const mede = () => {
      // no cabeçalho de uma linha, o lugar é o da etiqueta mais o do espaçador ao lado; sozinha na linha (tablet), a linha toda
      const sp = el.nextElementSibling?.classList.contains('sp') ? el.nextElementSibling : null;
      const cs = getComputedStyle(pai);
      const lugar = sp ? el.getBoundingClientRect().width + sp.getBoundingClientRect().width
        : pai.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const [a, b] = [...m.children].map((c) => c.getBoundingClientRect().width);
      const novo = { inteira: a <= lugar + 0.5, ativo: b <= lugar + 0.5 };
      setCabe((x) => (x.inteira === novo.inteira && x.ativo === novo.ativo ? x : novo));
    };
    mede();
    const ro = new ResizeObserver(mede);
    ro.observe(pai);
    for (const c of pai.children) if (c !== m && c !== el) ro.observe(c);
    return () => ro.disconnect();
  }, [inteira]);
  const cortada = !cabe.inteira && !cabe.ativo;
  const dica = useDica(cortada ? inteira : '');
  return (
    <>
      <span ref={medida} className="t08-etiqueta-medida" aria-hidden="true"><span className="tgx">{inteira}</span><span className="tgx">{doAtivo}</span></span>
      <span ref={ref} className="tgx t08-etiqueta" tabIndex={cortada ? 0 : undefined} data-dica-no-toque={cortada ? '' : undefined}
        aria-label={cortada ? inteira : undefined} {...(cortada ? dica : {})}>
        <span>{cabe.inteira ? inteira : doAtivo}</span>
      </span>
    </>
  );
}
