// O mapa do Replay (T06; C-223 e C-226): o trajeto de cada ativo na cor de série dele, com o percorrido cheio e o que
// falta apagado (P-10), o veículo com o anel do ativo que toca, as cinco camadas, e por cima os controles do modelo do
// M2: a barra do player em cima à esquerda, Camadas em cima à direita, Tela cheia no canto, Centralizar, o zoom e
// Mapa | Satélite embaixo à direita e a legenda do tempo parado no pé. O Rotas no mapa (o botão embaixo à esquerda, com a
// lista das rotas e o olho de cada uma) saiu em 01/12, a pedido do PM e do PO.
import { useMemo, useRef, useState } from 'react';
import { Maximize2, Minimize2, Layers } from 'lucide-react';
import Mapa, { useMapa, obstaculosDaLinha } from '../../../mapa/Mapa.jsx';
import { Previsto, Realizado, Parada } from '../../../mapa/marcadores.jsx';
import { caminhoReto } from '../../../mapa/geometria.js';
import Icone from '../../../ds/Icone.jsx';
import Ancorado from '../../../ds/Ancorado.jsx';
import { useDica } from '../../../ds/Dica.jsx';
import { UOS, ROTAS, PESSOAS, VIAGENS } from '../../../dados/mock.js';
import { data as fData, km as fKm, kmh, MEIA, duracaoMin } from '../../../dados/formatos.js';
import { PessoaSeg } from '../../../dados/blocos.jsx';
import { P } from '../../../mapa/geometria.js';
import { VeiculoReplay, Rodela, PontoParado, UoReplay, RotuloDaRota, larguraDoRotulo } from './marcas.jsx';
import NomesDoReplay from './Nomes.jsx';
import { CartaoNoMapa, FolhaNoMapa, Linha } from './Popups.jsx';

// a folha do Replay: a comum, com o corpo no escopo da tela (os estilos de .t06 do conteúdo)
const FolhaDoReplay = (props) => <FolhaNoMapa {...props} classeDoCorpo="t06" />;
import BarraDoPlayer from '../../../mapa/BarraDoPlayer.jsx';
import { PainelDeCamadas, TipoDeMapa, ZoomDoMapa, BotaoDoMapa } from '../../../mapa/ControlesDoMapa.jsx';
import { CabecalhoDaParada, LinhasDaParada } from '../../../mapa/ParadaNoCartao.jsx';
import { ROTAS_DESENHO, FAIXAS, faixaDe, localDaRota, deMin, ativoDoMock, pedaco, posicaoNoInstante, tempoNaDist, emMin } from '../dados.js';

const EYEBROW = { fontSize: 11, lineHeight: '16px', fontWeight: 600, letterSpacing: 'var(--eyebrow-tracking)', textTransform: 'uppercase', color: 'var(--muted-foreground)' };
// as quatro camadas (C-223, revista em 01/12 e em 02/12, direção do Felipe): o Raio entrou nas paradas em 01/12 e saiu em
// 02/12, porque o mock não tem raio de parada e a chegada vem do app; a camada das paradas se chama Paradas da rota, como
// no Ao vivo (o mesmo objeto, o mesmo nome; o M2 dizia Pontos de parada). A linha separa as da rota marcada das do trajeto
const NOMES_CAMADAS = [['rota_prevista', 'Rota prevista'], ['pontos_de_parada', 'Paradas da rota'], ['posicionamento', 'Posicionamento'], ['pontos_do_ativo_parado', 'Pontos do ativo parado']];
const corDe = (serie) => `var(--${serie})`;

// ---------- o que o mapa desenha de cada item no instante do player ----------
function trechosDoItem(d, pos) {
  // os pedaços do trajeto do período, partidos no veículo: o percorrido cheio e o que falta apagado
  const feitos = []; const faltam = [];
  for (const p of d.partes) {
    const inteiro = () => pedaco(p.r.pts, p.r.cum, p.d0, p.d1);
    if (!pos) { faltam.push(inteiro()); continue; }
    if (p === pos.parte) {
      const dd = Math.max(p.d0, Math.min(p.d1, pos.d));
      if (dd > p.d0) feitos.push(pedaco(p.r.pts, p.r.cum, p.d0, dd));
      if (dd < p.d1) faltam.push(pedaco(p.r.pts, p.r.cum, dd, p.d1));
    } else if (p.t1 <= pos.T) feitos.push(inteiro());
    else faltam.push(inteiro());
  }
  return { feitos: feitos.filter((x) => x.length > 1), faltam: faltam.filter((x) => x.length > 1) };
}

// ---------- os obstáculos dos nomes (calibrados contra os quadros: o relatório da T06 diz a folga de cada peça) ----------
function caixaDoMarcador(x, y, k, [ox, oy, w, h]) { return [x + ox * k, y + oy * k, w * k, h * k]; }
export function obstaculosDoReplay({ visiveis, rotasDesenho, camadas, k, mostrarUos, rotulos, aviso, tam, vista, z }) {
  const obs = [];
  for (const v of visiveis) {
    for (const pts of v.linhas) obs.push(...obstaculosDaLinha(pts, { passo: 12, meia: 8 }));
    if (v.inicio) obs.push(caixaDoMarcador(v.inicio[0], v.inicio[1], k, [-12, -36, 24, 36]));
    if (v.posObs) obs.push(caixaDoMarcador(v.posObs[0], v.posObs[1], k, v.tocando ? [-19.6, -39, 39.2, 58.6] : [-18.3, -33, 36.5, 49.5]));
    if (camadas.posicionamento) for (const q of v.rodelas) obs.push(caixaDoMarcador(q.x, q.y, k, q.aberta ? [-12.5, -12.5, 25, 25] : [-7.25, -7.25, 14.5, 14.5]));
    if (camadas.pontos_do_ativo_parado) { const e = camadas.posicionamento ? 1.2 : 1; for (const b of v.bolas) obs.push(caixaDoMarcador(b.x, b.y, k, [-13.75 * e, -13.75 * e, 27.5 * e, 27.5 * e])); }
  }
  for (const r of rotasDesenho) {
    if (camadas.rota_prevista) obs.push(...obstaculosDaLinha(r.previstoPts, { passo: 12, meia: 8 }));
    if (camadas.pontos_de_parada) for (const s of r.paradasPts) obs.push(caixaDoMarcador(s.x, s.y, k, [-12, -12, 24, 24]));
  }
  if (mostrarUos) {
    for (const uo of Object.values(UOS)) {
      const [x, y] = P(uo.ponto[0], uo.ponto[1]);
      const tw = [...uo.nome].length * 12 * 0.56;
      obs.push(caixaDoMarcador(x, y, k, [-14, -14, 28, 28]), caixaDoMarcador(x, y, k, [-tw / 2, 20, tw, 16]));
    }
  }
  for (const rr of rotulos) obs.push(caixaDoMarcador(rr.x, rr.y, k, [48, -17, larguraDoRotulo(rr.texto), 22]));
  // o pé do mapa, onde abre a legenda, e a faixa de cima, onde o player cresce: os nomes não entram
  const tela = (sx, sy, w, h) => [vista.x + sx / z, vista.y + sy / z, w / z, h / z];
  if (tam.w) {
    obs.push(tela(16, 16, Math.min(520, tam.w - 32), 44));
    obs.push(tela(16, tam.h - 88, Math.max(0, tam.w - 16 - 262), 48));
    if (aviso) obs.push(tela((tam.w - 340) / 2, tam.h / 2 - 136, 340, 79));
  }
  return obs;
}

// ---------- os controles por cima do mapa ----------


// o cartão Camadas é a peça comum do mapa (src/mapa/ControlesDoMapa.jsx), no lugar do Replay: em cima à direita, aberto
// e as mesmas na folha do celular e do tablet (T06.jsx)
export const ITENS_DAS_CAMADAS = NOMES_CAMADAS.map(([id, rotulo]) => ({ id, rotulo, sep: id === 'posicionamento' }));
function PainelCamadas({ camadas, setCamada, aberto, setAberto }) {
  return <PainelDeCamadas itens={ITENS_DAS_CAMADAS} camadas={camadas} aoMudar={setCamada} aberto={aberto} aoAlternar={() => setAberto(!aberto)} classe="t06-camadas" />;
}

export function LegendaTempoParado({ estilo, classe = '' }) {
  return (
    <div className={`gl t06-legenda ${classe}`.trim()} data-controle-do-mapa data-obstaculo style={estilo}>
      <span style={{ ...EYEBROW, lineHeight: 'inherit' }}>Tempo parado</span>
      <div className="t06-legenda-faixas">
        {FAIXAS.map((f) => <span key={f.token}><Bola token={f.token} />{f.rotulo}</span>)}
      </div>
    </div>
  );
}
export function Bola({ token }) {
  return <i className="t06-bola" style={{ borderColor: `var(--${token})`, background: `color-mix(in srgb, var(--${token}) 50%, transparent)` }} />;
}

function ControlesDoMapa({ telaCheia, setTelaCheia, aoCentralizar, compacto, aoAbrirCamadas }) {
  const cheia = (
    <BotaoDoMapa icone={telaCheia ? Minimize2 : Maximize2} rotulo={telaCheia ? 'Sair da tela cheia' : 'Tela cheia'} aoClicar={() => setTelaCheia(!telaCheia)} classe="t06-bt t06-cheia" />
  );
  // abaixo de 1024, a coluna do celular e do tablet (folha 17, como o Ao vivo): o zoom com o Centralizar em cima à direita,
  // Camadas e Tela cheia embaixo dele; Mapa | Satélite e a legenda moram na folha de Camadas
  if (compacto) {
    return (
      <div className="t06-coluna-mapa" data-controle-do-mapa>
        <ZoomDoMapa aoCentralizar={aoCentralizar} comControle={false} />
        <div className="t06-coluna-bts">
          <BotaoDoMapa icone={Layers} rotulo="Camadas" popup="dialog" aoClicar={aoAbrirCamadas} comControle={false} />
          {cheia}
        </div>
      </div>
    );
  }
  return (
    <>
      {cheia}
      <TipoDeMapa classe="t06-tipo" />
      <ZoomDoMapa classe="t06-zoom" aoCentralizar={aoCentralizar} />
    </>
  );
}

// ---------- os popups ----------
const segundos = (iso) => (iso && iso.length === 16 ? `${iso}:00` : iso);
const dataHora = (iso) => (iso ? `${fData(iso)} ${segundos(iso).slice(11, 19)}` : MEIA);
const coord = (v) => v.toFixed(5).replace('.', ',');
function Ignicao({ v }) {
  if (v === 'ligada') return <span className="t06-etq ok">Ligada</span>;
  if (v === 'desligada') return <span className="t06-etq">Desligada</span>;
  return <span className="t06-meia">{MEIA}</span>;
}
function textoDaRotaNoPonto(rota, q) {
  if (!rota) return MEIA;
  if (q?.entre_paradas) return `${rota} · entre a ${q.entre_paradas[0]} e a ${q.entre_paradas[1]}`;
  if (q?.na_parada != null) return `${rota} · na parada ${q.na_parada}`;
  return rota;
}
function ConteudoDoPonto({ d, q, instante }) {
  const a = ativoDoMock(d.item.ativo);
  const rastro = q ? d.partes.find((p) => p.r.id === q.rastro)?.r : d.partes[0]?.r;
  const mot = rastro?.motorista;
  const quando = q?.data_hora || instante || null;
  return (
    <>
      {/* o ativo fica só no cabeçalho, no padrão (direção do Felipe, 01/12); a ignição desce pra cá, com o rótulo, porque o
          ativo inteiro ocupa o cabeçalho, e sem dado ela mostra o traço como as outras linhas */}
      <Linha rotulo="Data e hora">{quando ? <span className="tab-num">{dataHora(quando)}</span> : <span className="t06-meia">{MEIA}</span>}</Linha>
      <Linha rotulo="Ignição"><Ignicao v={q?.ignicao} /></Linha>
      <Linha rotulo="Velocidade">{q?.velocidade != null ? <span className="tab-num">{kmh(q.velocidade)}</span> : <span className="t06-meia">{MEIA}</span>}</Linha>
      <Linha rotulo="Funcionário">{mot ? <PessoaSeg mat={mot} nome={PESSOAS[mot]?.nome} /> : <span className="t06-meia">{MEIA}</span>}</Linha>
      <Linha rotulo="Rota">{rastro?.rota ? textoDaRotaNoPonto(rastro.rota, q) : <span className="t06-meia">{MEIA}</span>}</Linha>
      <Linha rotulo="Km no intervalo">{q?.km_no_intervalo != null ? <span className="tab-num">{fKm(q.km_no_intervalo)}</span> : <span className="t06-meia">{MEIA}</span>}</Linha>
      <Linha rotulo="Endereço">{q?.endereco || <span className="t06-meia">{MEIA}</span>}</Linha>
    </>
  );
}
// o cabeçalho é o ativo, no padrão `código | placa | modelo - ano` (P3; direção do Felipe, 01/12: o ativo só aqui, e não
// numa linha do corpo): o código em destaque e o resto no secundário, como a placa já era, pra caber inteiro nos 288 (os
// 20 ativos do mock cabem; o Felipe achou o popup de 320 grande demais)
function CabecalhoDoPonto({ d }) {
  const a = ativoDoMock(d.item.ativo);
  return (
    <>
      <span className="dot" style={{ background: corDe(d.item.serie), flex: '0 0 8px' }} />
      <span className="t06-cab-ativo">
        <b>{a.codigo}</b><small>{` | ${a.placa} | ${a.modelo} - ${a.ano}`}</small>
      </span>
    </>
  );
}

// ---------- o mapa inteiro ----------
export default function MapaReplay(props) {
  const {
    camera, refMapa, semUc, derivados, selecionado, t, camadas, setCamada, camadasAberto, setCamadasAberto,
    rotasMarcadas, rotasOcultas, popup, setPopup, aoSelecionar,
    player, apagado, anterior, proximo, telaCheia, setTelaCheia, aoCentralizar, compacto, colunaAbaixo, curto, aoAbrirCamadas, avisoTexto,
  } = props;

  const vazio = !derivados.length;
  // a parada no instante do player (direção do Felipe, 30/11): com o veículo da rota no Replay, a parada por onde ele já
  // passou mostra o desfecho da viagem (entregue em success, não entregue em destructive), como o Ao vivo; a que ele ainda
  // não alcançou fica pendente. A passagem é a hora em que o rastro chega no ponto da parada; o desfecho é o da viagem
  const estadosDasParadas = (rota) => {
    const out = {};
    for (const d of derivados) {
      if (d.item.oculto) continue;
      const T = emMin(d.item.ini) + t;
      for (const p of d.partes) {
        if (p.r.rota !== rota) continue;
        const viagem = VIAGENS[p.r.escala || `${p.r.dia}/${rota}`];
        for (const pt of p.r.paradas_no_tracado || []) {
          const chega = tempoNaDist(p.r, p.r.cum[pt.indice]);
          if (chega == null || T < chega - 1e-6) continue;
          const st = viagem?.paradas?.[pt.n - 1]?.status;
          out[pt.n] = { estado: st === 'nao_entregue' ? 'erro' : 'ok', chegada: chega };
        }
      }
    }
    return out;
  };
  const rotasDesenho = rotasMarcadas.filter((c) => !rotasOcultas.includes(c) && ROTAS_DESENHO[c]).map((c) => ({ ...ROTAS_DESENHO[c], estados: estadosDasParadas(c) }));
  const mostrarUos = !semUc && (vazio || rotasMarcadas.some((c) => !rotasOcultas.includes(c)));
  // o rótulo de cada rota com a Rota prevista ligada; a âncora (o ponto da rota onde ele nasce) sai em CamadasDoMapa, com a vista
  const rotulos = camadas.rota_prevista ? rotasDesenho.map((r) => ({ pts: r.previstoPts, texto: `${r.rota} · ${ROTAS[r.rota]?.nome ?? ''}` })) : [];

  // o instante de cada item visível, os trechos, as rodelas e as bolas
  const tocandoAgora = player.estado === 'tocando';
  const visiveis = useMemo(() => derivados.filter((d) => !d.item.oculto && d.partes.length).map((d) => {
    const pos = posicaoNoInstante(d.partes, d.item, t);
    const tr = trechosDoItem(d, pos);
    // o veículo que anda entra nos obstáculos dos nomes em degraus de 16 (os nomes não se refazem a cada quadro);
    // parado ou no fim do rastro, no lugar exato, como nos quadros
    const andando = tocandoAgora && pos && pos.T < pos.parte.t1 - 1e-6;
    const posObs = pos ? (andando ? [Math.round(pos.x / 16) * 16, Math.round(pos.y / 16) * 16] : [pos.x, pos.y]) : null;
    return { d, pos, posObs, ...tr, bolas: d.paradas, tocando: d.item.id === selecionado };
  }), [derivados, t, selecionado, tocandoAgora]);

  const popupItem = popup ? derivados.find((d) => d.item.id === popup.item) : null;

  return (
    <Mapa camera={camera} refImperativo={refMapa} controles={null} semNomes rotulo="Mapa do replay" classe={`${colunaAbaixo ? 't06-coluna-abaixo' : ''}${curto ? ' t06-curto' : ''}`}
      estilo={{ flex: '1 1 auto', minWidth: 0, height: '100%', borderRadius: 0 }}
      camadas={(
        <CamadasDoMapa visiveis={visiveis} rotasDesenho={rotasDesenho} camadas={camadas} mostrarUos={mostrarUos} rotulos={rotulos}
          popup={popup} setPopup={setPopup} aoSelecionar={aoSelecionar} aviso={vazio || semUc} chave={`${camadasAberto}|${compacto}|${telaCheia}`} />
      )}>
      {vazio || semUc ? (
        <div className="t06-aviso" role="status">
          <b>Nada pra reproduzir ainda</b>
          <span>{avisoTexto}</span>
        </div>
      ) : null}
      <BarraDoPlayer estado={player.estado} apagado={apagado} velocidade={player.velocidade} setVelocidade={player.setVelocidade}
        tocar={player.tocar} pausar={player.pausar} parar={player.parar} anterior={anterior} proximo={proximo} classe="t06-player" />
      {compacto ? null : <PainelCamadas camadas={camadas} setCamada={setCamada} aberto={camadasAberto} setAberto={setCamadasAberto} />}
      <ControlesDoMapa telaCheia={telaCheia} setTelaCheia={setTelaCheia} aoCentralizar={aoCentralizar} compacto={compacto} aoAbrirCamadas={aoAbrirCamadas} />
      {camadas.pontos_do_ativo_parado && !compacto ? <LegendaTempoParado /> : null}
      <PopupsDoMapa popup={popup} popupItem={popupItem} visiveis={visiveis} setPopup={setPopup} compacto={compacto}
        estadosDasRotas={Object.fromEntries(rotasDesenho.map((r) => [r.rota, r.estados]))} />
    </Mapa>
  );
}

const PASSO_DA_RODELA_NA_TELA = 16;
function CamadasDoMapa({ visiveis, rotasDesenho, camadas, mostrarUos, rotulos: rotulosDasRotas, popup, setPopup, aoSelecionar, aviso, chave }) {
  const m = useMapa();
  // o rótulo nasce no primeiro ponto da rota em que ele cabe inteiro na vista (à direita do ponto, a 48, com 8 de folga
  // da borda); sem ponto assim, não entra, em vez de entrar cortado na borda. Escolhido com a vista assentada: arrastando,
  // ele fica onde estava (sem o Rotas no mapa, que escondia o rótulo, o rótulo fica sempre à vista; 01/12)
  const ancoras = useRef({});
  const rotulos = useMemo(() => {
    if (m.movendo) return rotulosDasRotas.map((r) => ancoras.current[r.texto]).filter(Boolean);
    const v = m.vista; const z = m.z || 1;
    const out = [];
    for (const r of rotulosDasRotas) {
      const w = larguraDoRotulo(r.texto);
      const p = r.pts.find(([x, y]) => x + 48 / z >= v.x + 8 / z && x + (48 + w + 8) / z <= v.x + v.w && y - 25 / z >= v.y && y + 13 / z <= v.y + v.h);
      const a = p ? { x: p[0], y: p[1], texto: r.texto } : null;
      ancoras.current[r.texto] = a;
      if (a) out.push(a);
    }
    return out;
  }, [rotulosDasRotas, m.vista.x, m.vista.y, m.vista.w, m.vista.h, m.z, m.movendo]); // eslint-disable-line react-hooks/exhaustive-deps
  const k = 1 / m.z;
  // as rodelas de cada item (o posicionamento aberto fica por cima) e as bolas do ativo parado
  const comRodelas = visiveis.map((v) => {
    const raioBola = 12 * k;
    const escondidas = new Set();
    const setaDaBola = {};
    if (camadas.pontos_do_ativo_parado) {
      v.bolas.forEach((b) => {
        const perto = v.d.pos.filter((q) => Math.hypot(q.x - b.x, q.y - b.y) <= raioBola);
        perto.forEach((q) => escondidas.add(`${q.rastro}:${q.n}`));
        if (perto[0]) setaDaBola[b.indice] = perto[0].direcao ?? perto[0].rumoDoTracado;
      });
    }
    // a rodela tirada do traçado (o mock sem posicionamento) só entra a 16 px da anterior na tela: a rodela tem 14,5 e,
    // com o traçado denso, elas encostavam e viravam um cordão (30/11). Aproximar o mapa mostra as outras; a do mock e a
    // aberta entram sempre
    let ultima = null;
    const rodelas = v.d.pos.filter((q) => !escondidas.has(`${q.rastro}:${q.n}`)).map((q) => ({
      ...q, aberta: popup?.tipo === 'posicionamento' && popup.item === v.d.item.id && popup.rastro === q.rastro && popup.n === q.n,
    })).filter((q) => {
      if (!q.derivado || q.aberta || !ultima || Math.hypot(q.x - ultima.x, q.y - ultima.y) / k >= PASSO_DA_RODELA_NA_TELA) { ultima = q; return true; }
      return false;
    });
    const bolas = v.bolas.map((b) => ({ ...b, rumo: setaDaBola[b.indice] ?? b.rumoDoTracado }));
    const inicio = v.d.partes[0] ? pedaco(v.d.partes[0].r.pts, v.d.partes[0].r.cum, v.d.partes[0].d0, v.d.partes[0].d0 + 0.001)[0] : null;
    return { ...v, rodelas, bolas, linhas: v.d.linhas, inicio };
  });
  const obstaculos = obstaculosDoReplay({ visiveis: comRodelas, rotasDesenho, camadas, k, mostrarUos, rotulos, aviso, tam: m.tam, vista: m.vista, z: m.z });
  const abreRodela = (v, q) => { aoSelecionar(v.d.item.id); setPopup({ tipo: 'posicionamento', item: v.d.item.id, rastro: q.rastro, n: q.n }); };
  return (
    <>
      <NomesDoReplay obstaculos={obstaculos} chave={chave} />
      {mostrarUos ? Object.values(UOS).map((uo) => { const [x, y] = P(uo.ponto[0], uo.ponto[1]); return <UoReplay key={uo.id} x={x} y={y} nome={uo.nome} />; }) : null}
      {camadas.rota_prevista ? rotasDesenho.map((r) => <Previsto key={r.rota} d={caminhoReto(r.previstoPts)} />) : null}
      {comRodelas.map((v) => (
        <g key={v.d.item.id}>
          {v.faltam.length ? <g className="t06-falta">{v.faltam.map((pts, i) => <Realizado key={i} d={caminhoReto(pts)} cor={corDe(v.d.item.serie)} apagado base={6} />)}</g> : null}
          {v.feitos.map((pts, i) => <Realizado key={i} d={caminhoReto(pts)} cor={corDe(v.d.item.serie)} base={6} />)}
        </g>
      ))}
      {camadas.posicionamento ? comRodelas.flatMap((v) => v.rodelas.filter((q) => !q.aberta).map((q) => (
        <Rodela key={`${v.d.item.id}-${q.rastro}-${q.n}`} x={q.x} y={q.y} rumo={q.direcao ?? q.rumoDoTracado}
          rotulo={`Posicionamento ${q.n} de ${q.total} do ${v.d.item.ativo}`} aoClicar={() => abreRodela(v, q)} />
      ))) : null}
      {camadas.pontos_do_ativo_parado ? comRodelas.flatMap((v) => v.bolas.map((b) => (
        <BolaNoMapa key={`${v.d.item.id}-b${b.indice}`} v={v} b={b} comSeta={camadas.posicionamento}
          aoClicar={() => { aoSelecionar(v.d.item.id); setPopup({ tipo: 'parada', item: v.d.item.id, indice: b.indice }); }} />
      ))) : null}
      {camadas.pontos_de_parada ? rotasDesenho.flatMap((r) => r.paradasPts.map((s) => (
        <ParadaDaRota key={`${r.rota}-p${s.n}`} rota={r.rota} s={s} estado={r.estados?.[s.n]?.estado} aoClicar={() => setPopup({ tipo: 'paradaRota', rota: r.rota, n: s.n })} />
      ))) : null}
      {camadas.posicionamento ? comRodelas.flatMap((v) => v.rodelas.filter((q) => q.aberta).map((q) => (
        <Rodela key={`${v.d.item.id}-${q.rastro}-${q.n}-aberta`} x={q.x} y={q.y} rumo={q.direcao ?? q.rumoDoTracado} aberta
          rotulo={`Posicionamento ${q.n} de ${q.total} do ${v.d.item.ativo}`} aoClicar={() => abreRodela(v, q)} />
      ))) : null}
      {[...comRodelas].reverse().map((v) => (v.pos ? (
        <VeiculoReplay key={`v-${v.d.item.id}`} x={v.pos.x} y={v.pos.y} cor={corDe(v.d.item.serie)} rumo={v.pos.rumo} codigo={v.d.item.ativo} tocando={v.tocando}
          rotulo={`${v.d.item.ativo}: abrir o ponto em que ele está`}
          aoClicar={() => { aoSelecionar(v.d.item.id); setPopup({ tipo: 'veiculo', item: v.d.item.id }); }} />
      ) : null))}
      {rotulos.map((r) => <RotuloDaRota key={r.texto} x={r.x} y={r.y} texto={r.texto} />)}
    </>
  );
}

function BolaNoMapa({ v, b, comSeta, aoClicar }) {
  const f = faixaDe(b.faixa);
  const dica = useDica(f ? `${duracaoMin(b.minutos)} parado` : '');
  return (
    <>
      <PontoParado x={b.x} y={b.y} faixa={b.faixa} aoClicar={aoClicar} rotulo={`Parada do ${v.d.item.ativo}: ${duracaoMin(b.minutos)}`} dica={dica} grande={comSeta} />
      {comSeta ? <Rodela x={b.x} y={b.y} rumo={b.rumo} /> : null}
    </>
  );
}

function ParadaDaRota({ rota, s, estado, aoClicar }) {
  const local = localDaRota(rota, s.n);
  const dica = useDica(local ? `${s.n} · ${local.cliente}` : String(s.n));
  return (
    <g onMouseEnter={dica.onMouseEnter} onMouseLeave={dica.onMouseLeave} onFocus={(e) => dica.onFocus?.({ currentTarget: e.target })} onBlur={dica.onBlur}>
      <Parada x={s.x} y={s.y} n={s.n} estado={estado || 'var(--muted-foreground)'} pendente={!estado} aoClicar={aoClicar}
        rotulo={`${local ? `Parada ${s.n}: ${local.cliente}` : `Parada ${s.n}`}${estado === 'ok' ? ', entregue' : estado === 'erro' ? ', não entregue' : ''}`} />
    </g>
  );
}

function PopupsDoMapa({ popup, popupItem, visiveis, setPopup, compacto, estadosDasRotas = {} }) {
  const m = useMapa();
  const fecha = () => setPopup(null);
  const ajusta = (dx, dy) => { const c = m.cam; m.vaiPara({ cx: c.cx + dx / c.z, cy: c.cy + dy / c.z, z: c.z }, { duracao: '--dur-base', alem: true }); };
  // o posicionamento aberto
  let pos = null;
  if (popup?.tipo === 'posicionamento' && popupItem) {
    const q = popupItem.pos.find((x) => x.rastro === popup.rastro && x.n === popup.n);
    if (q) pos = { q, d: popupItem };
  }
  // o veículo clicado: o ponto em que ele está naquele instante (o último posicionamento do mock até ali)
  let vei = null;
  if (popup?.tipo === 'veiculo' && popupItem) {
    const v = visiveis.find((x) => x.d.item.id === popupItem.item.id);
    if (v?.pos) {
      const T = v.pos.T;
      let q = null;
      for (const x of popupItem.pos) if (x.t <= T + 1e-6) q = x;
      const exato = q && Math.abs(q.t - T) < 0.5 / 60 ? q : null;
      const marco = v.pos.parte.r.marcos.find((mm) => Math.abs(mm.t - T) < 0.5 / 60);
      vei = { d: popupItem, ponto: { x: v.pos.x, y: v.pos.y }, q: exato || q, instante: exato?.data_hora || (marco ? deMin(marco.t) : null) };
    }
  }
  // a parada do ativo
  let par = null;
  if (popup?.tipo === 'parada' && popupItem) {
    const b = popupItem.paradas.find((x) => x.indice === popup.indice);
    if (b) par = { b, d: popupItem };
  }
  // a parada da rota
  let pr = null;
  if (popup?.tipo === 'paradaRota') {
    const s = ROTAS_DESENHO[popup.rota]?.paradasPts.find((x) => x.n === popup.n);
    if (s) pr = { s, rota: popup.rota, local: localDaRota(popup.rota, popup.n), noInstante: estadosDasRotas[popup.rota]?.[popup.n] || null };
  }
  // abaixo de 1024, o popup e o card sobem como folha, uma por vez (responsivo.md, C-132). Todos com 288, a caixa do cartão
  // da parada (01/12): com 264, o rótulo Funcionário empurrava o nome pra segunda linha
  const Casca = compacto ? FolhaDoReplay : CartaoNoMapa;
  return (
    <>
      <Casca aberto={!!pos} ponto={pos ? { x: pos.q.x, y: pos.q.y } : null} lado="cima" distancia={27} largura={288} aoFechar={fecha} aoAjustar={ajusta}
        rotulo={pos ? `Posicionamento ${pos.q.n} de ${pos.q.total} do ${pos.d.item.ativo}` : undefined}
        cabecalho={pos ? <CabecalhoDoPonto d={pos.d} q={pos.q} /> : null}>
        {pos ? <ConteudoDoPonto d={pos.d} q={pos.q} /> : null}
      </Casca>
      <Casca aberto={!!vei} ponto={vei?.ponto || null} lado="baixo" distancia={30} largura={288} aoFechar={fecha} aoAjustar={ajusta}
        rotulo={vei ? `O ponto do ${vei.d.item.ativo}` : undefined}
        cabecalho={vei ? <CabecalhoDoPonto d={vei.d} q={vei.q} /> : null}>
        {vei ? <ConteudoDoPonto d={vei.d} q={vei.q} instante={vei.instante} /> : null}
      </Casca>
      {/* o card Parada no padrão dos outros popups (P3; direção do Felipe, 02/12): o ativo é o cabeçalho, com a cor do
          veículo, e o corpo não repete. Com o ativo no corpo, os VUC 3/4 quebravam em duas linhas nos 288 */}
      <Casca aberto={!!par} ponto={par ? { x: par.b.x, y: par.b.y } : null} lado="cima" distancia={30} largura={288} aoFechar={fecha} aoAjustar={ajusta}
        rotulo={par ? `Parada do ${par.d.item.ativo}` : undefined}
        cabecalho={par ? <CabecalhoDoPonto d={par.d} /> : null}>
        {par ? <ConteudoDaParada par={par} /> : null}
      </Casca>
      <Casca aberto={!!pr} ponto={pr ? { x: pr.s.x, y: pr.s.y } : null} lado="cima" distancia={26} largura={288} aoFechar={fecha} aoAjustar={ajusta}
        rotulo={pr ? `Parada ${pr.s.n}` : undefined}
        cabecalho={pr ? <CabecalhoDaParada n={pr.s.n} nome={pr.local?.cliente} estado={pr.noInstante?.estado || 'pendente'} /> : null}>
        {pr ? (
          <LinhasDaParada endereco={pr.local ? `${pr.local.endereco} · ${pr.local.bairro}` : null}
            janela={pr.local?.janela ? `${pr.local.janela[0]}–${pr.local.janela[1]}` : null} previsto={pr.local?.horario_previsto}
            chegada={pr.noInstante ? deMin(pr.noInstante.chegada).slice(11, 16) : null} />
        ) : null}
      </Casca>
    </>
  );
}

function ConteudoDaParada({ par }) {
  const { b } = par;
  const meia = <span className="t06-meia">{MEIA}</span>;
  return (
    <>
      {/* o ativo fica só no cabeçalho; a cor da faixa (a do ponto no mapa e a da legenda) vem com o tempo parado */}
      <Linha rotulo="Início">{b.inicio ? <span className="tab-num">{dataHora(b.inicio)}</span> : meia}</Linha>
      <Linha rotulo="Fim">{b.fim ? <span className="tab-num">{dataHora(b.fim)}</span> : meia}</Linha>
      <Linha rotulo="Tempo parado">{b.minutos != null ? <span className="t06-tempo-parado"><Bola token={b.faixa} /><span className="tab-num">{duracaoMin(b.minutos)}</span></span> : meia}</Linha>
      <Linha rotulo="Coordenadas">{b.ponto ? <span className="tab-num">{`${coord(b.ponto[0])}; ${coord(b.ponto[1])}`}</span> : meia}</Linha>
      <Linha rotulo="Endereço">{b.endereco || meia}</Linha>
    </>
  );
}
