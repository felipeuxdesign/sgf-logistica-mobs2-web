// O mapa das Áreas (folhas 11 e 12; 09-interacao/mapa.md): todas as áreas da UC que a lista mostra (D · 1), a marcada
// com o contorno de 3, o clique que marca e o mapa vazio que desmarca, a coluna de zoom com o Centralizar e, no Editar
// forma (T01-06), as alças da área e a faixa com Desfazer e Salvar forma.
import { useMemo } from 'react';
import Mapa, { useMapa } from '../../../mapa/Mapa.jsx';
import ColunaDeZoom from './ColunaDeZoom.jsx';
import { caixaDaForma } from '../dados.js';
import { CamadaDasAreas, RotuloDaArea, ladoDoRotulo, FormaDaArea } from './AreasNoMapa.jsx';
import { FormaDoDesenho, AlcasDoDesenho } from './Desenho.jsx';

// a folga dos nomes do mapa em volta de cada área: 3 (os quadros T01-00 a T01-10, calibrados com testes/obstaculos.mjs)
const FOLGA_AREA = 3;

// a faixa do Editar forma, embaixo à esquerda, a 40 do pé (folha 12): a peça que os rótulos e os nomes evitam
export const FAIXA = { esquerda: 16, baixo: 40, altura: 44, largura: 429 };

function CamadaDaEdicao({ itens, edicao, marcada }) {
  // na edição, as outras áreas ficam como estão e não se clicam; a área editada é o desenho, marcado
  return (
    <>
      {itens.map(({ a, fb }) => (a.codigo === edicao.codigo
        ? <FormaDoDesenho key={a.codigo} d={edicao.d} uso={a.uso} edicao />
        : <FormaDaArea key={a.codigo} a={a} fb={fb} marcada={marcada === a.codigo} />))}
    </>
  );
}

// por cima de tudo, no modo de edição: as alças e, por cima delas, os rótulos (como o quadro T01-06 empilha)
function SobreposicaoDaEdicao({ itens, edicao }) {
  const m = useMapa();
  const faixa = [m.vista.x + FAIXA.esquerda / m.z, m.vista.y + (m.tam.h - FAIXA.baixo - FAIXA.altura) / m.z, FAIXA.largura / m.z, FAIXA.altura / m.z];
  const area = itens.find(({ a }) => a.codigo === edicao.codigo)?.a;
  return (
    <>
      <AlcasDoDesenho d={edicao.d} uso={area?.uso} aoMudar={edicao.aoMudar} rotuloArea={edicao.codigo} />
      <svg className="t01-alcas t01-rotulos-por-cima" width={m.tam.w} height={m.tam.h} viewBox={`${m.vista.x} ${m.vista.y} ${m.vista.w} ${m.vista.h}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {itens.map(({ a, fb }) => {
          const forma = a.codigo === edicao.codigo && edicao.d.tipo === 'poligono' ? { tipo: 'poligono', pts: edicao.d.pts } : fb;
          return <RotuloDaArea key={a.codigo} a={a} fb={forma} lado={ladoDoRotulo(a, forma, [faixa])} vista={m.vista} />;
        })}
      </svg>
    </>
  );
}

export default function MapaDasAreas({
  areas, marcada, aoClicarArea, aoClicarVazio, camera, aoMudarCamera, aoCentralizar, edicao, faixaDaEdicao, estilo, refMapa, semDesenho,
}) {
  // só as áreas com forma no mock entram no mapa (a A-04 e a A-06 não têm: divergencias.md); a linha delas abre o painel
  const itens = useMemo(() => (semDesenho ? [] : areas.map((a) => ({ a, fb: a._fb })).filter((x) => x.fb)), [areas, semDesenho]);
  const obstaculos = useMemo(() => itens.map(({ a, fb }) => {
    const forma = edicao && a.codigo === edicao.codigo && edicao.d.tipo === 'poligono' && edicao.d.pts.length >= 3 ? { tipo: 'poligono', pts: edicao.d.pts } : fb;
    const [x0, y0, x1, y1] = caixaDaForma(forma);
    return [x0 - FOLGA_AREA, y0 - FOLGA_AREA, x1 - x0 + 2 * FOLGA_AREA, y1 - y0 + 2 * FOLGA_AREA];
  }), [itens, edicao]);
  // o nome Gutierrez não entra no mapa das Áreas com área desenhada: os quadros não têm (desvio nomeado no relatório)
  const pular = useMemo(() => (itens.length ? ['Gutierrez'] : []), [itens.length]);
  return (
    <Mapa camera={camera} aoMudarCamera={aoMudarCamera} obstaculos={obstaculos} pularNomes={pular} estilo={estilo} rotulo="Mapa das áreas"
      refImperativo={refMapa} controles={null} borda
      aoClicarMapa={edicao ? undefined : () => aoClicarVazio?.()}
      camadas={edicao
        ? <CamadaDaEdicao itens={itens} edicao={edicao} marcada={marcada} />
        : <CamadaDasAreas itens={itens} marcada={marcada} aoClicar={aoClicarArea} />}>
      {edicao ? <SobreposicaoDaEdicao itens={itens} edicao={edicao} /> : null}
      <ColunaDeZoom aoCentralizar={aoCentralizar} />
      {edicao ? faixaDaEdicao : null}
    </Mapa>
  );
}
