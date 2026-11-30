# Mapa

O mapa do M2 é código próprio, sem biblioteca de mapa: uma base em SVG desenhada em latitude e longitude, uma câmera (centro e zoom), os nomes de via e de bairro postos a cada vista, as camadas da tela por cima e os controles no vidro. No produto, o fundo é o Google Maps; a base do protótipo tem as cores dele e a mesma atribuição, então trocar o fundo é trocar só o fundo: tudo o que vai por cima está em latitude e longitude (`05-recursos/mapa/mapa.md`).

O código: `src/mapa/Mapa.jsx` (a câmera, os gestos, os nomes, o zoom), `src/mapa/BaseDoMapa.jsx` (a base com os tokens), `src/mapa/geometria.js` (a projeção), `src/mapa/rotulos.js` (os nomes por vista), `src/mapa/marcadores.jsx` (veículo, parada, rodela, UO, área, rota), `src/mapa/ControlesDoMapa.jsx` (Camadas, Mapa e Satélite, o zoom e o botão do mapa), `src/mapa/CartaoNoMapa.jsx` (o cartão e a folha), `src/mapa/ParadaNoCartao.jsx` (o conteúdo da parada), `src/mapa/BarraDoPlayer.jsx` (o player) e `src/simulacao/player.js` (o relógio do player). O CSS mora em `src/ds/pecas.css:394-400`, `src/ds/extras.css:206-401` e `src/ds/app.css:67-73` (`.cam-pop`) e `:124-127` (`.cam-mapa`); o lugar de cada controle é do CSS da tela (`telas/T05-ao-vivo/T05.css`, `telas/T06-replay/T06.css`). Os caminhos abaixo partem de `06-prototipo/app/src/`.

## As regras em uma página

- Toda tela com mapa usa a peça `Mapa`. Nunca desenhe um mapa à parte, nunca use outra biblioteca.
- O fundo é a base com os tokens `--map-*`. Nada por cima dele usa `--map-*`, fora o halo dos nomes e dos códigos (`--map-land`), a base opaca do trecho apagado (`--map-land`) e a atribuição (`--map-label`, `--map-water`).
- O marcador e o traço têm o mesmo tamanho na tela em qualquer zoom: o marcador vai dentro de `NoPonto`, o traço passa por `usePx`.
- O previsto é contínuo e claro: a borda em `--accent` e o miolo em `--accent-miolo`, por baixo. O realizado é contínuo e forte na cor do ativo (`--realizado`, ou a `--series-N` no Replay), por cima. O lima (`--primary`) é ação, nunca rota (lei P2).
- Todo controle que flutua sobre o mapa é vidro (`.gl`), com 38 de altura quando é de uma linha, e marca `data-controle-do-mapa` (não começa arrasto) e `data-obstaculo` (os nomes desviam). O cartão no mapa e o aviso de mapa vazio não são vidro: são `--surface` com a borda e `--shadow-md`.
- Um cartão por vez. O cartão nunca fica cortado nem embaixo de um controle: a câmera anda o mínimo, e se não couber ele abre do outro lado do ponto.
- O que não existe ainda aparece apagado e diz por quê na dica: `Disponível na próxima versão` (Satélite, Trânsito).
- A atribuição `Dados do mapa ©2026 Google` fica no canto de baixo à direita de todo mapa grande; só os mapas pequenos das Áreas (o do painel e o da ferramenta de desenho) a escondem.

## A base

### A projeção

Plana, norte pra cima, 64 px por km na base (`mapa/geometria.js:5-16`):

| Constante | Valor | O que é |
|---|---|---|
| `PXKM` | 64.0 | pixels por km na base |
| `KX` | 104,66 × 64 = 6698,24 | px por grau de longitude (na latitude −19,92) |
| `KY` | 110,75 × 64 = 7088,00 | px por grau de latitude |
| `LNG0`, `LAT0` | −44,085 e −19,835 | o canto de cima à esquerda da base |
| `W`, `H` | 1340 e 1240 | o tamanho da base em px (uns 20,9 × 19,4 km de BH) |

```js
// mapa/geometria.js:14-15
export const P = (lat, lng) => [(lng - LNG0) * KX, (LAT0 - lat) * KY];   // lat/lng → ponto da base
export const LL = (x, y) => [LAT0 - y / KY, LNG0 + x / KX];             // e de volta
```

Todo dado que tem coordenada (área, rota, parada, veículo, o KML e a planilha que a pessoa importa) entra pelo `P` e cai no lugar certo. Ponto fora da base aparece em cima do fundo liso (terra): é limite do protótipo, não do produto (`05-recursos/mapa/mapa.md`, Ponto fora da base).

### As cores: os tokens `--map-*`, as do Google Maps

A base é um arquivo só, `05-recursos/mapa/bh-base-escuro.svg`. O `BaseDoMapa` troca cada uma das 12 cores escritas nele pelo token do papel (`mapa/BaseDoMapa.jsx:10-26`): o `fill` e o `stroke` de cada elemento viram um `style` com `var(--map-…)` (o atributo com `var()` não vale em todo navegador). Isso acontece uma vez, num `<svg>` de tamanho 0 com o `<defs>` da página (`<g id="rb">`); todo mapa usa `<use href="#rb"/>` com a vista dele. O tema troca os tokens, nunca o arquivo. Monte o `BaseDoMapa` uma vez na página, antes de qualquer `Mapa`. Os tokens são as cores do Google Maps da web, medidas na tela, e são as mesmas nos dois temas: o mapa não escurece no tema escuro (lei V12). A caixa `.map` inteira leva `data-tema="claro"` (`mapa/Mapa.jsx:258`), então o que vai desenhado no mapa (traço, marcador, área, rodela, cerca) e o que flutua nele (o vidro, a barra do topo, as Camadas, o zoom, a legenda, o player, o cartão no mapa) pegam os tokens do claro, e a letra herdada também (`.map { color }` no `extras.css`): como no Google Maps, o controle tem a cor do mapa. A tela em volta segue o tema da página. A miniatura do passo 4 da Nova área e os desenhos da legenda também levam `data-tema="claro"` (`03-design-system/tokens.css:72-91`).

Dos 16 tokens abaixo, 12 pintam a base (a chave `TOKEN_DA_COR`); os 4 de nome (`--map-label`, `--map-label-city`, `--map-label-water`, `--map-label-park`) pintam os nomes postos por vista e a atribuição.

| Token | Cor (os dois temas) | Papel |
|---|---|---|
| `--map-land` | `#f3f3f5` | terra; também o fundo da caixa `.map` e o halo dos nomes |
| `--map-water` | `#a0d7eb` | água |
| `--map-road` | `#ffffff` | via (o peso secundário) |
| `--map-park` | `#c6ecd2` | parque e serra |
| `--map-airport` | `#e7ebf5` | aeroporto |
| `--map-road-local` | `#ffffff` | via local |
| `--map-road-arterial` | `#b9c5d5` | via arterial (avenida) |
| `--map-road-highway` | `#a2b2c7` | rodovia e anel |
| `--map-road-casing` | `#d6dbe3` | contorno da via |
| `--map-label` | `#5f6368` | nome de via e de bairro; a atribuição |
| `--map-label-city` | `#3c4043` | nome de cidade |
| `--map-label-water` | `#22598a` | nome de água |
| `--map-label-park` | `#2f6e4e` | nome de parque |
| `--map-runway` | `#dfe3ec` | pista do aeroporto (só na base desenhada) |
| `--map-runway-line` | `#ffffff` | faixa da pista (só na base desenhada) |
| `--map-landmark` | `#e4e6eb` | contorno do estádio (só na base desenhada) |

O mapa é o único lugar com as cores do Google. O vidro, os controles, a legenda e os cartões por cima dele seguem o M2 no tema claro (o branco com o roxo), em qualquer tema da página.

Os 12 hex escritos no arquivo (`#212540`, `#171b30`, `#333a5c` e os outros de `mapa/BaseDoMapa.jsx:10-14`) são a chave de troca, não cor de tela: é uma das duas exceções da varredura de tokens (a outra é o arquivo da logo).

### Os nomes do mapa (C-20)

Os nomes de via, de bairro, de cidade e de lugar não estão na base: são postos a cada vista (`mapa/rotulos.js`), quando a vista assenta (o arrasto solto, a animação no fim, a roda parada; `mapa/Mapa.jsx:234-246`).

- Primeiro os nomes de lugar (bairro, cidade, lugar fixo), depois os de via, que desviam deles (`nomesDaVista`, `mapa/rotulos.js:107-110`).
- O nome de via corre ao longo da via (`textPath`; o caminho `rbl-<via>` ou o invertido `rbl-<via>-r`, pra nunca ler de cabeça pra baixo), no ponto mais perto do preferido (`posicao`) em que cabe, andando de 1% em 1% pros dois lados (`mapa/rotulos.js:74-104`). Ele só entra se: o texto (com 6 a mais) ocupa até 90% da linha; o trecho é quase reto (a reta entre as pontas tem pelo menos 92% do comprimento); o trecho fica a 8 dentro da vista (que já tem 6 de margem); passa a mais de 8 de todo obstáculo (que já tem 4 de folga); e passa a mais de 16 de outro nome de via. Sem lugar, some.
- O nome de bairro, de cidade e de lugar que bate num obstáculo (com 6 de folga em volta do obstáculo) ou que passa a menos de 4 da borda da vista some (`nomesDeLugar`, `mapa/rotulos.js:38-71`).
- Os obstáculos são os que a tela passa (`obstaculos`, caixas `[x, y, w, h]` na base) e toda peça marcada com `data-obstaculo`, medida na hora (no HTML e no SVG: o `NoPonto` marca o marcador). O traço da rota entra como obstáculo por `obstaculosDaLinha(pontos, { passo = 12, meia = 4 })` (`mapa/Mapa.jsx:318-327`): caixas de `2 × meia` a cada `passo` ao longo da linha. As telas passam `meia` 8 (o Replay) ou 6 e 10 (a Gestão de viagens).
- O desenho do nome (`mapa/Mapa.jsx:279-302`; o tamanho e o peso em `mapa/rotulos.js:43-44` e `:12-17`), sempre Inter com o halo de 3,5 na cor de baixo (`--map-land`, `--map-park` ou `--map-water`, `paint-order: stroke`, junta redonda):

| Nome | Tamanho e peso | Forma | Cor |
|---|---|---|---|
| Via | 12, peso 500 | ao longo da via | `--map-label`; a serra em `--map-label-park` sobre `--map-park` |
| Bairro | 11, peso 600 | em versal, `letter-spacing: 0.06em` | `--map-label` |
| Cidade (`Contagem`, `Nova Lima`) | 15, peso 600 | `letter-spacing: 0.02em` | `--map-label-city` |
| `Lagoa da Pampulha` | 12, peso 500 | duas linhas, itálico | `--map-label-water`, halo `--map-water` |
| `Parque das Mangabeiras` | 12, peso 500 | duas linhas | `--map-label-park`, halo `--map-park` |
| `Aeroporto da Pampulha` | 12, peso 500 | uma linha, com o avião antes (traço de 2,2, escala 0,62) | `--map-label` |

- Arrastar o mapa não seleciona os nomes: `user-select: none` no SVG e na atribuição (`ds/pecas.css:396`). Os cartões por cima seguem selecionáveis.
- Os nomes são refeitos quando a vista assenta, quando os obstáculos mudam e quando a caixa muda de largura; nunca durante o gesto (`movendo`).
- `semNomes` tira os nomes (o Replay põe os dele, `telas/T06-replay/pecas/Nomes.jsx`); `pularNomes` tira nomes pelo texto (as Áreas tiram `Gutierrez` com área desenhada; a consulta por ponto tira `Prado` com o ponto marcado).

## A câmera

A câmera é o centro (`cx`, `cy`, na base) e o zoom (`z = 1` é a base em tamanho natural). A vista (o `viewBox`) é o tamanho da caixa dividido pelo zoom, em volta do centro (`mapa/Mapa.jsx:126-131`). Redimensionar a caixa mantém o centro e o zoom (`ResizeObserver`, `mapa/Mapa.jsx:82-88`).

### Os degraus de zoom

```js
// mapa/Mapa.jsx:21
export const DEGRAUS = [0.5, 0.75, 1, 1.5, 2, 3, 4];
```

O zoom vai de 0,5 (a UC inteira) a 4 (o nível de rua da base). A roda e a pinça andam contínuo entre esses limites; os botões e o teclado andam de degrau em degrau (o próximo maior ou menor que o atual, `mapa/Mapa.jsx:141-145`). O zoom anda em escala logarítmica na animação, pra não acelerar no fim (`mapa/Mapa.jsx:108-109`).

### O recorte

A câmera que a tela pede (a referência, o enquadre, o Centralizar) fica presa ao recorte da base, com 20 de folga em volta (`LIM`, `mapa/Mapa.jsx:25`). No arrasto, no zoom e no ajuste do cartão, a vista pode passar da borda até 40% dela (`ALEM = 0.4`, `mapa/Mapa.jsx:40-53`), como um mapa sem borda: o que passa mostra o fundo do mapa (`--map-land`).

### O enquadre

`enquadre(caixa, tam, { margem = 48, topo = 0, direita = 0, baixo = 0, esquerda = 0, zMax = 1, zMin = 0.5 })` (`mapa/Mapa.jsx:56-65`) devolve o centro e o zoom que põem a caixa `[x0, y0, x1, y1]` inteira na área útil: a caixa do mapa menos os painéis e os controles de cada lado, menos 48 de margem. O zoom do enquadre não passa de 1 por padrão. Use pra marcar uma UO, uma rota, uma área ou uma passagem: a câmera vai até lá em `--dur-slow` (220 ms).

### As durações da câmera

Uma curva só, `--ease` (`cubic-bezier(0.16, 1, 0.3, 1)`), lida do token na hora (`mapa/Mapa.jsx:27-38`).

| Movimento | Duração | Fonte |
|---|---|---|
| A câmera que a tela pede (enquadrar, Centralizar, a referência nova) | `--dur-slow` (220 ms) | `mapa/Mapa.jsx:97` |
| Um degrau de zoom (botões, `+` e `-`), o duplo clique | `--dur-base` (180 ms) | `mapa/Mapa.jsx:139`, `:223` |
| O ajuste da câmera pro cartão caber | `--dur-base` | `mapa/CartaoNoMapa.jsx:31` |
| As setas do teclado | `--dur-fast` (120 ms) | `mapa/Mapa.jsx:229` |
| Arrastar, a roda, a pinça | 0: seguem o gesto, sem atraso e sem inércia | `mapa/Mapa.jsx:183-186`, `:209-214` |
| A primeira câmera de cada mapa | 0 | `mapa/Mapa.jsx:122` |

Com reduzir movimento, as durações viram 0 (`tokens.css:271`) e a câmera vai direto. Uma câmera nova no meio da animação cancela a anterior e sai de onde a câmera está (lei M8). A roda marca o fim do gesto 160 ms depois do último giro (`mapa/Mapa.jsx:214`): é um `setTimeout` com o número escrito, fora dos tokens (a varredura não pega), e só decide quando os nomes são postos de novo.

`vaiPara(alvo, { anima = true, duracao = '--dur-slow', alem = false })` (`mapa/Mapa.jsx:97-114`) é o movimento da câmera: a duração é o nome do token, lida na hora; o zoom do alvo fica preso entre 0,5 e 4; `alem` deixa a vista passar do recorte (o `ALEM`).

## Os gestos

| Gesto | O que faz | Fonte |
|---|---|---|
| Arrastar (mouse, um dedo, caneta) | move o mapa junto com o ponteiro, sem atraso e sem inércia; o ponteiro fica capturado pelo mapa. O cursor é `grab` parado e `grabbing` enquanto a câmera anda (o arrasto, a roda, a animação) | `mapa/Mapa.jsx:179-186`, `:258` |
| Clicar | é apertar e soltar sem andar mais de 4 px. Um arrasto nunca vira clique: o clique que vem depois do arrasto é engolido na captura | `mapa/Mapa.jsx:179`, `:201-203` |
| Roda do mouse | aproxima e afasta em volta do ponteiro, contínuo (fator `exp(−deltaY × 0,0018)` em pixels, `× 0,05` em linhas). A página não rola com o ponteiro em cima do mapa (`passive: false`) | `mapa/Mapa.jsx:205-218` |
| Pinça (dois dedos) | aproxima e afasta em volta do meio dos dois dedos no começo da pinça. Tirando um dedo, o que fica segue arrastando | `mapa/Mapa.jsx:162-177`, `:196-199` |
| Duplo clique | aproxima 1,5 vez em volta do ponteiro, em `--dur-base`. Desliga com `zoomNoDuploClique={false}` | `mapa/Mapa.jsx:220-224` |
| Setas, com o foco na caixa do mapa | movem 64 px da tela, em `--dur-fast`. Com o foco num marcador ou num controle, as setas não movem o mapa | `mapa/Mapa.jsx:225-229` |
| `+` ou `=`, `-` ou `_`, com o foco na caixa do mapa | um degrau de zoom, em volta do meio | `mapa/Mapa.jsx:230-231` |

O que está por cima do mapa não começa gesto: elementos com `data-controle-do-mapa`, `button`, `a`, `input`, `select`, `textarea` e `[role="dialog"]` (fora o diálogo que contém o próprio mapa, como o mapa dentro do modal). Um alvo do mapa (`data-alvo-do-mapa`) pode ser arrastado por cima, mas o clique nele é dele, não do mapa vazio (`mapa/Mapa.jsx:151-156`, `:193`).

`interativo={false}` desliga tudo: sem gesto, sem foco, cursor `default`, `touch-action: auto` (a página rola por cima). É o mapa pequeno do painel da área (`telas/T01-areas/pecas/PainelDaArea.jsx:45`).

## A peça `Mapa`

```jsx
<Mapa camera={{ cx, cy, z, chave, anima }} aoMudarCamera={fn} obstaculos={[[x, y, w, h]]} pularNomes={[]} semNomes={false}
  interativo zoomNoDuploClique classe="" estilo={{}} rotulo="Mapa" camadas={<>...SVG...</>} aoClicarMapa={fn}
  aoMoverPonteiro={fn} cursor={undefined} controles="zoom" aoCentralizar={fn} borda={false} refImperativo={ref}>
  ...HTML por cima...
</Mapa>
```

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `camera` | `{ cx, cy, z, chave?, anima? }` | o meio da base, `z` 1 | a câmera que a tela pede. Mudou, a câmera anda até ela em `--dur-slow`; a primeira vem sem animação; `anima: false` vai direto; `chave` força o movimento com o mesmo valor |
| `aoMudarCamera` | `(cam) => void` | | avisa cada câmera nova (o arrasto, o zoom, a animação) |
| `obstaculos` | `[[x, y, w, h]]` | `[]` | as caixas na base que os nomes evitam, além das peças com `data-obstaculo` |
| `pularNomes`, `semNomes` | `string[]`, `boolean` | `[]`, `false` | tiram nomes pelo texto, ou todos |
| `interativo` | `boolean` | `true` | liga os gestos, o foco e o teclado |
| `zoomNoDuploClique` | `boolean` | `true` | o duplo clique aproxima |
| `classe`, `estilo` | `string`, objeto | | a classe a mais na caixa `.map` e o estilo dela |
| `rotulo` | `string` | `'Mapa'` | o nome acessível da caixa (`aria-label`): `Mapa do Ao vivo`, `Mapa do replay`, `Mapa das áreas`, `Mapa da rota`, `Mapa da R-014` (a Gestão de viagens), `Mapa da consulta por ponto`, `Mapa de desenho de <área>`, `Mapa: <alerta>` (Violações), `Mapa: <área> · <ativo>` (Registros de áreas) |
| `camadas` | SVG | | o que vai por cima da base, dentro do mesmo SVG, depois dos nomes |
| `children` | HTML | | o que flutua por cima (vidro, cartão, aviso) |
| `aoClicarMapa` | `([x, y], e) => void` | | o clique no mapa vazio, com o ponto na base (fechar o cartão, soltar o foco, marcar o ponto da consulta) |
| `aoMoverPonteiro` | `([x, y], [sx, sy], e) => void` | | o ponteiro passando sem botão apertado (a ferramenta de desenho) |
| `cursor` | CSS | `grab` | o cursor parado (`crosshair` no Incluir local da Rota) |
| `controles` | `'zoom'`, nó ou `null` | `'zoom'` | `'zoom'` põe a `ControlesDeZoom` (o `ZoomDoMapa` a 16 do canto); um nó põe o dele; `null`, nenhum |
| `aoCentralizar` | `() => void` | | o que o Centralizar da coluna padrão faz |
| `borda` | `boolean` | `false` | a borda de 1 em `--border` por cima dos pinos (`.mapa-borda`, z 50), pro mapa dentro de um cartão (C-217) |
| `refImperativo` | ref | | recebe `{ vaiPara, degrau, zoomEm, enquadra, tam, camera }` pra tela mover a câmera: `vaiPara(alvo, opções)`, `degrau(1 ou −1)`, `zoomEm(z, sx, sy, anima)` (em volta de um ponto da tela), `enquadra(caixa, opções do enquadre)` (em `--dur-slow`), `tam()` e `camera()` |

A caixa é `.map` (`ds/pecas.css:394`, `:790`): `position: relative`, `border-radius: var(--radius-md)`, `overflow: hidden`, `background: var(--map-land)`, `isolation: isolate`. No acessível, `role="application"`, `aria-roledescription="mapa"`, `tabIndex` 0 (ou −1 sem interação), `touch-action: none`. O foco do teclado é o anel de `--focus-ring` pra dentro (`outline-offset: -2px`, `ds/extras.css:209`).

Dentro do mapa, `useMapa()` dá `{ z, vista, tam, cam, paraTela, daTela, P, vaiPara, degrau, movendo, folga }` (`mapa/Mapa.jsx:253`). `paraTela` e `daTela` convertem entre a base e a tela; `movendo` é verdadeiro durante o gesto ou a animação; `folga` diz quanto a câmera ainda anda até o recorte (o cartão usa pra escolher o lado).

### O tamanho que não muda com o zoom

- **O marcador** vai dentro de `NoPonto` (`mapa/Mapa.jsx:312-316`): `translate(x, y) scale(1 / z)`. Desenhe o marcador em px de tela, centrado em 0,0. `NoPonto` é obstáculo dos nomes por padrão (`obstaculo={false}` tira).
- **O traço** passa por `usePx()` (`mapa/Mapa.jsx:329`): `px(3)` é 3 px na tela em qualquer zoom. Largura, tracejado e espaço do tracejado, todos.
- O zoom separa os marcadores, não os aumenta.

## Os controles

Todo controle sobre o mapa é vidro e tem 38 de altura quando é de uma linha (C-21: tudo do mesmo tamanho): o player, o cartão Camadas recolhido, a Legenda, o Mapa e Satélite, os botões soltos de 38 × 38 (o `BotaoDoMapa`: Tela cheia, Camadas no celular, o Painel do CD; o Centralizar é a mira do zoom). Cada controle é uma peça só, a mesma em todo mapa (C-228): o zoom (`ZoomDoMapa`), o botão (`BotaoDoMapa`) e o player (`BarraDoPlayer`); a tela diz onde cada um fica, nunca o desenho. Fica a 16 (`--space-4`) da borda no computador e no tablet, a 12 (`--space-3`) no celular. Os de baixo ficam a 40 (`--space-10`) do pé, livres da atribuição (36 no celular da Gestão de viagens).

Duas peças de tela fogem dos 38 no código: o botão `Incluir local no mapa` das Rotas (`.gl.t02-incluir`, 36 de altura, em cima à esquerda, com `aria-pressed`; ligado, o texto e a borda em `--primary` e o cursor do mapa em `crosshair`; `telas/T02-rotas/T02.css:86-88`) e a dica do que fazer no alto do mapa da consulta por ponto (`.mh2.t07-dica-mapa`, a pílula de 32 em `--foreground` com o texto em `--background` e o `MapPin`, `role="status"`, sem clique; `telas/T07-controle-de-passagem/T07.css:41-44`).

### O vidro, `.gl`

```css
/* ds/pecas.css:397 */
.gl { background: var(--glass-bg); backdrop-filter: blur(18px); border: 1px solid var(--glass-brd);
      border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); }
/* ds/extras.css:224: o desfoque lê o token */
.gl { backdrop-filter: blur(var(--glass-blur)); }
```

| Token | Escuro | Claro |
|---|---|---|
| `--glass-bg` | `var(--surface)` (`#26192e`) | `var(--surface)` (`#ffffff`) |
| `--glass-brd` | `rgba(255, 255, 255, 0.08)` | `rgba(37, 26, 43, 0.08)` |
| `--glass-divider` | `rgba(255, 255, 255, 0.12)` | `rgba(37, 26, 43, 0.12)` |
| `--glass-blur` | `0px` | `0px` |
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.3), 0 1px 3px 1px rgba(0,0,0,0.15)` | `0 1px 2px rgba(37,26,43,0.26), 0 1px 3px 1px rgba(37,26,43,0.13)` |

O vidro é só do que flutua sobre o mapa (lei V7), e é sólido (C-228): um vidro a 78% se mistura com o branco do mapa. O fundo é o `--surface`, sem desfoque, e o que separa o controle do mapa é a sombra `--shadow-sm`, a elevação 1 dos controles do Google Maps: a camada de 1 × 2 que desenha a borda e a de 1 × 3, com 1 de espalhamento, que levanta, na tinta do texto e com a mesma luz da do Google (`tokens.css:94`, `:153`, `:248` e `:261`). Como o mapa é claro nos dois temas, o vidro dele é o branco do claro. Ele se chama vidro mesmo sólido, pra não quebrar as peças; sem transparência, quem pede transparência reduzida no aparelho já vê o controle sólido. O divisor dentro do vidro é `--glass-divider` (o separador do player); a linha entre os botões da coluna de zoom é `--glass-brd`.

### O zoom

O zoom é uma peça só, `ZoomDoMapa({ classe, aoCentralizar, estilo, comControle = true, obstaculo = true, children })` (`mapa/ControlesDoMapa.jsx:54-76`), em todo mapa navegável, sem cópia em nenhuma tela (C-228). O `Plus` e o `Minus` numa caixa e, com `aoCentralizar`, o `Crosshair` embaixo, na mesma caixa: os três botões da câmera juntos, como o Mapbox põe a bússola na caixa do zoom. É assim em toda tela que centraliza, também no Ao vivo e no Replay no computador: o mesmo zoom em toda tela. Sem `aoCentralizar`, a mira não aparece (nenhum botão sem efeito, P7).

| Tela | Onde | Mira na caixa | Fonte |
|---|---|---|---|
| Áreas, Rotas | em cima à direita, a 16 | sim | `telas/T01-areas/pecas/ColunaDeZoom.jsx:8`; `mapa/Mapa.jsx:271`, `:307` (a `ControlesDeZoom`, que o `Mapa` põe com `controles="zoom"`) |
| Controle de passagem | em cima à direita, a 16, abaixo do corte de cima | sim | `telas/T07-controle-de-passagem/pecas/MapaDaConsulta.jsx:181` |
| Gestão de viagens | embaixo à direita, a 40 do pé (36 no celular), mais o que sobra da moldura | sim (o enquadre da viagem) | `telas/T08-gestao-de-viagens/pecas/MapaDaViagem.jsx:224` |
| Ao vivo e Replay, computador | embaixo à direita, a 40 do pé | sim | `telas/T05-ao-vivo/T05.jsx:528`, `telas/T06-replay/pecas/MapaReplay.jsx:131` |
| Ao vivo e Replay, celular e tablet estreito | a coluna de cima à direita, a 12 | sim | `telas/T05-ao-vivo/T05.jsx:503`, `telas/T06-replay/pecas/MapaReplay.jsx:119` |

O mapa das Violações e dos Registros de áreas (`MapaDoEpisodio`) não tem zoom (`controles={null}`). `obstaculo={false}` tira o `data-obstaculo` do vidro quando a tela calibrou outra caixa pros nomes nos quadros (as Áreas põem a delas nos `children`; o Controle de passagem usa a do gerador), e `comControle={false}` tira o `data-controle-do-mapa` quando quem embrulha já marca.

- A coluna `.gz` (`ds/pecas.css:398-400`), dentro do `.gl`: 36 de largura; o primeiro botão com 36 de altura, os seguintes com 37 e a linha de cima em `--glass-brd`; o ícone em `--foreground`, cursor `pointer`.
- Com mouse, o botão fica com o fundo `--surface-muted` no hover, o cinza-claro dos outros botões do mapa (`ds/extras.css:218`; o `--glass-divider` daria um quadrado cinza pesado no mapa claro); no toque, o alvo cresce 4 pra cada lado (`ds/extras.css:252`).
- O foco do teclado vai por dentro do botão (`outline-offset: -3px`, raio `--radius-md`; `ds/extras.css:221`): a coluna corta o que passa dela, e o anel de fora perderia os lados.
- Cada botão anda um degrau a partir do meio da vista (`--dur-base`). No zoom máximo, `Aproximar` apaga (`aria-disabled="true"`, o ícone em `--subtle-foreground`, cursor `default`, o clique não faz nada; `ds/extras.css:215`) e a dica diz `Este é o zoom máximo`; no mínimo, `Afastar` apaga com `Este é o zoom mínimo`. Os nomes acessíveis e as dicas: `Aproximar`, `Afastar`, `Centralizar`.
- O Centralizar volta a câmera pro enquadre da tela (o que está marcado, a UC, a viagem), em `--dur-slow`; quem diz o enquadre é a tela (`aoCentralizar`).

### O botão do mapa

`BotaoDoMapa({ icone, rotulo, aoClicar, aceso, expandido, popup, classe, estilo, comControle })` (`mapa/ControlesDoMapa.jsx:78-89`): o vidro de 38 × 38 com o ícone de 16 no meio e a dica com o nome (`.bt-mapa`, `ds/extras.css:228`). É a Tela cheia (`Maximize2`, `Minimize2`), o Camadas do celular (`Layers`) e o Painel do CD (`Warehouse`); o Centralizar (`Crosshair`) é a mira do `ZoomDoMapa`, em toda tela. Enquanto o que ele abre está aberto (`aceso`), o ícone e a borda ficam em `--primary` (`:229`); fechado, com mouse, o fundo vai pra `--surface-muted` no hover (`:230`); no toque, o alvo cresce 4 pra cada lado (`:231`). É uma peça só no Ao vivo e no Replay (C-228), com o hover e o alvo de toque nos dois.

### Mapa e Satélite

`TipoDeMapa({ classe })` (`mapa/ControlesDoMapa.jsx:46-52`): o `Alternador` (`rotulo="Tipo de mapa"`, `role="radiogroup"`, `colunas={false}`) com `Mapa` e `Satélite`, num vidro próprio (`.tipo-mapa`, `padding: 2px`, o `.sg` sem borda e sem fundo, as opções de 32 com o raio `--radius-sm`, a 3 da borda de fora, como os botões do player; `ds/extras.css:395-397`), ao lado do zoom, embaixo à direita, a 62 da borda. O `Mapa` está sempre escolhido. O `Satélite` é a opção bloqueada:

```js
// mapa/ControlesDoMapa.jsx:13-15
export const DEPOIS = 'Disponível na próxima versão';
export const OPCOES_DO_TIPO = [{ valor: 'mapa', rotulo: 'Mapa' }, { valor: 'satelite', rotulo: 'Satélite', bloqueado: DEPOIS }];
```

Apagado (`aria-disabled="true"`, `.ds`, `role="radio"`), não muda nada no clique e mostra a dica `Disponível na próxima versão` (lei P7: o bloqueado explica; `ds/Campos.jsx:283-291`). No celular e no tablet estreito, o tipo de mapa sobe pra folha de Camadas, em cima das chaves, com o título `Mapa` (`.fh`) e o `Alternador` na largura inteira (`mapa/ControlesDoMapa.jsx:92-108`).

### Camadas

`PainelDeCamadas({ itens, camadas, aoMudar, aberto, aoAlternar, classe, estilo })` (`mapa/ControlesDoMapa.jsx:29-43`): o cartão de vidro `.camadas-mapa` (`role="group"`, `aria-label="Camadas"`) com `padding: 8px 12px` e 10 entre as linhas, o título `Camadas` em versal (um botão `.camadas-mapa-tit` de 20 de altura: 11 px, peso 600, `--eyebrow-tracking`, `--muted-foreground`) com a seta de 14 que recolhe e abre (`ChevronUp` aberto, `ChevronDown` recolhido; `aria-expanded`). Recolhido, o cartão tem 38 de altura, como os botões ao lado, e a largura do título, uns 111, como a `Legenda`; aberto, 224, e as chaves terminam a 12 da borda (`ds/extras.css:387-392`). `camadas` é o objeto `{ id: ligada }`; `aoMudar(id, ligada)` avisa cada chave.

- Cada item é `{ id, rotulo, sep, bloqueada }`. A linha `.camadas-mapa-linha` tem 20 de altura, o nome em 13 px à esquerda e o `Interruptor` (com o nome da camada como nome acessível) à direita, 16 entre eles; a linha inteira é clicável (`<label>`). `sep` põe a linha (`.msep`, que vai de borda a borda do cartão) antes do item.
- A camada que fica pra depois tem a chave apagada com a dica `Disponível na próxima versão` (`bloqueada`).
- Ligar uma camada faz o que ela desenha aparecer com opacidade em `--dur-base`; desligar some em `--dur-fast` (`.cam-mapa`, `ds/app.css:124-127`; `telas/T05-ao-vivo/pecas/CamadasDoAoVivo.jsx:13-17`). Na legenda do Ao vivo, só os grupos Parada e Área seguem as camadas (veja A legenda).
- No celular e no tablet estreito, Camadas é um `BotaoDoMapa` com o ícone `Layers` (dica `Camadas`) que abre a folha de baixo `Camadas` com `CamadasNaFolha({ itens, camadas, aoMudar, children })` (`mapa/ControlesDoMapa.jsx:92-108`): o tipo de mapa em cima, as mesmas chaves com a linha de no mínimo 44 de altura e o texto em 14 px, 12 entre as partes (`ds/extras.css:398-401`); `children` vem no fim (o Replay põe ali a legenda do tempo parado). No Ao vivo, o botão aceso fica em `--primary` com a folha aberta.

As camadas do sistema (o mesmo objeto tem o mesmo nome nas duas telas):

| Tela | Camadas, na ordem | Ligadas ao abrir |
|---|---|---|
| Ao vivo (`04-dados/mock/aovivo.json`, `camadas`; `telas/T05-ao-vivo/T05.jsx:35`) | `Áreas de alerta`, `Cercas das UOs`, `Paradas da rota`, `Nomes dos veículos`, a linha, `Trânsito` (bloqueada) | `Cercas das UOs`, `Paradas da rota` e `Nomes dos veículos` |
| Replay (`telas/T06-replay/pecas/MapaReplay.jsx:33`, `:91`) | `Rota prevista`, `Paradas da rota`, a linha, `Posicionamento`, `Pontos do ativo parado` | nenhuma sem rota; com rota, `Rota prevista` e `Paradas da rota` (`telas/T06-replay/T06.jsx:117-121`) |

O que cada uma faz: no Ao vivo, `Cercas das UOs` liga só a cerca (o marcador da UO fica sempre), `Paradas da rota` só aparece com a rota marcada desenhada, e `Nomes dos veículos` desligada leva o código do veículo pra dica dele. No Replay, desligar `Paradas da rota` fecha o cartão da parada da rota aberto (`telas/T06-replay/T06.jsx:390`).

### O arranjo dos controles

O arranjo é o do Replay (C-226), o mesmo no Ao vivo (`telas/T05-ao-vivo/T05.css:68-82`, `telas/T06-replay/T06.css:57-71`):

| Lugar | Computador e tablet largo | Celular e tablet estreito (abaixo de 1024 no Replay) |
|---|---|---|
| Em cima à esquerda | o player (Replay, Gestão de viagens); a contagem (Ao vivo) | o player; a contagem |
| Em cima à direita, na borda | Tela cheia (Replay, `Maximize2`, dica `Tela cheia` ou `Sair da tela cheia`) ou o Painel do CD (Ao vivo, `Warehouse`, dica `Painel do CD`), a 16 | a coluna, a 12: o zoom com o Centralizar e, embaixo, Camadas e Tela cheia (Replay) ou Camadas e o Painel do CD (Ao vivo), 8 entre eles |
| Em cima à direita, ao lado | o cartão Camadas, a 62 da borda | na folha de Camadas |
| Embaixo à direita, na borda | o zoom com a mira, a 40 do pé | na coluna de cima |
| Embaixo à direita, ao lado | `Mapa` e `Satélite`, a 62 da borda; a Legenda à esquerda dele (Ao vivo) | `Mapa` e `Satélite` na folha de Camadas; o botão Legenda do Ao vivo fica embaixo à direita, acima da folha, e abre a folha `Legenda` |
| Embaixo à esquerda | a legenda do tempo parado (Replay), o cartão do ativo (Ao vivo) | a legenda do tempo parado na folha de Camadas; o cartão do ativo vira folha |

Num botão de 38 que abre um painel, o ícone e a borda ficam em `--primary` enquanto o painel está aberto (`.bt-mapa.on`, `ds/extras.css:229`); fechado, com mouse, o fundo vai pra `--surface-muted` no hover (`:230`). No toque, o botão ganha 4 de alvo pra cada lado (`:231`). O lugar é da tela: o `BotaoDoMapa` leva a classe dela (`t05-bt`, `t06-bt`), que só diz a posição.

## O que vai por cima, e em que ordem

A ordem de pintura é a do SVG: o que vem depois fica por cima. A regra (`05-recursos/mapa/mapa.md`, O que vai por cima): áreas, rota, paradas, veículos e alertas. No código:

| Ordem | Ao vivo (`telas/T05-ao-vivo/pecas/CamadasDoAoVivo.jsx:74-109`) | Replay (`telas/T06-replay/pecas/MapaReplay.jsx:309-338`) |
|---|---|---|
| 0 | a base e os nomes | a base e os nomes |
| 1 | o véu do mapa sem dado (`--background` a 45%) | as UOs com a cerca |
| 2 | as áreas de alerta | o previsto de cada rota |
| 3 | as UOs: a cerca e o marcador | o trajeto: o que falta (apagado), depois o percorrido |
| 4 | a rota: o previsto e, por cima, o realizado | as rodelas do posicionamento |
| 5 | as paradas da rota | os pontos do ativo parado |
| 6 | os veículos soltos | as paradas da rota |
| 7 | os agrupamentos | a rodela aberta |
| 8 | os veículos em foco, por último | os veículos (o primeiro da lista por cima) e os rótulos das rotas |

Por cima do SVG, em HTML: o vidro e os cartões. O cartão do mapa fica com `z-index: 3` no Ao vivo (`telas/T05-ao-vivo/T05.css:123`); a borda do mapa no cartão (`.mapa-borda`) com 50, por cima dos pinos.

## Os marcadores

Todos estão em `mapa/marcadores.jsx`, desenhados em px de tela (dentro de `NoPonto`), com a cor pelo papel. A cor do estado (`COR_STATUS`, `mapa/marcadores.jsx:7-10`): `ok` em `--success`, `erro` em `--destructive`, `alerta` em `--warning`, `info` em `--info`, `neutro` em `--neutral-dot`, `primary` e `accent`.

### O veículo

`DesenhoDoVeiculo({ cor, corDaSeta, rumo, foco = false })` (`mapa/marcadores.jsx:61-78`): o mesmo desenho em todas as telas.

| Parte | Medida | Cor |
|---|---|---|
| O disco | r 14,8, aro de 3 | fundo `--surface`, aro na cor do estado (no Replay, a `--series-N` do ativo) |
| O contorno fino | r 16,5, traço de 1 | `--border-strong` |
| A seta da direção | `M0 -9 L5.9 6.4 L0 2.8 L-5.9 6.4 Z`, girada pro rumo (graus, 0 pra cima) | na cor do estado, ou `corDaSeta` |
| O anel duplo do foco | r 17,6 em `--surface` e r 19,6 em `--primary`, traço de 2 | entra em `--dur-base`, sai em `--dur-fast` (`.vei-anel`, `ds/extras.css:328-329`) |

- Sem rumo (`direcao` vazia, o sem comunicação), só o disco, sem seta (`mapa/marcadores.jsx:65-77`). O rumo vem em graus, arredondado.
- Os estados no Ao vivo (`telas/T05-ao-vivo/dados.js:47-48`): ignição ligada em `--success`, ignição desligada em `--warning`, sem comunicação em `--neutral-dot`. Na Gestão de viagens, o veículo é sempre `--success` com o anel do foco; nas Violações e nos Registros de áreas, o estado do episódio.
- O selo de alerta (`SeloDoVeiculo`, `mapa/marcadores.jsx:80-87`): o círculo de r 7 em `--destructive` com o contorno de 2 em `--surface`, no canto de cima à direita (12, −12), com o ponto de exclamação (traço de 2, ponta redonda) em `--primary-foreground`. No Ao vivo, a dica do selo junta os alertas do ativo com ` · ` (`<tipo> às <hh:mm>`), e o clique no selo marca o ativo e abre o cartão com o alerta em cima (`telas/T05-ao-vivo/pecas/marcadores.jsx:53-58`, `CamadasDoAoVivo.jsx:71`).
- O código do veículo vai em cima (12 px, peso 600, `--foreground` com o halo da terra), a 21 do centro, ou a 27 com o anel do foco (`telas/T05-ao-vivo/pecas/marcadores.jsx:59`; o Replay faz igual, `telas/T06-replay/pecas/marcas.jsx:24`). No Ao vivo, ele aparece com a camada `Nomes dos veículos`; desligada, o código vai pra dica.
- O veículo desliza até a posição nova em `--dur-marker` (600 ms, linear): no Ao vivo, o `transform: translate` do grupo `.t05-vei` anda (`telas/T05-ao-vivo/T05.css:128`); com reduzir movimento, pula. A seta vira pro rumo novo na hora: ela gira pelo atributo `transform` do SVG, que o CSS não anima (a regra `.t05-seta-vei` da mesma linha não tem elemento). É a única peça do mapa que desliza (lei M7).
- No Ao vivo, o mouse em cima mostra o véu claro (r 21, `--foreground` a 10%, só com `hover: hover`; `telas/T05-ao-vivo/pecas/marcadores.jsx:51`).

`Veiculo({ x, y, estado = 'ok', direcao, preso = false, alerta = false, cor, aoClicar, rotulo, foco })` (`mapa/marcadores.jsx:89-99`) é a peça pronta: `estado` é a chave de `COR_STATUS` (ou uma cor), `cor` passa por cima dela, `direcao` é o rumo, `preso` liga o anel duplo do foco, `alerta` põe o selo, e `foco` só marca `data-foco` no grupo. Com `aoClicar`, vira alvo (`role="button"`, `tabIndex` 0, `aria-label={rotulo}`, `data-alvo-do-mapa`, cursor `pointer`, `Enter` e espaço clicam).

### A parada numerada

`DesenhoDaParada({ n, estado })` (`mapa/marcadores.jsx:101-132`): o disco de r 12 com o número em 12 px, peso 700, Inter.

| Estado | Desenho | Rótulo (`mapa/ParadaNoCartao.jsx:6`) |
|---|---|---|
| `pendente` | fundo `--surface`, anel de 2 em `--muted-foreground`, número em `--foreground` | `Pendente` |
| `proxima` | o halo de r 17 em `--primary` a 18%, fundo `--surface`, anel de 2 em `--primary`, número em `--foreground` | `Próxima` |
| `janela` (fora da janela) | fundo `--surface`, anel de 2 em `--destructive`, número em `--destructive-fg` | `Fora da janela` |
| `entregue` | cheia em `--success`, contorno de 2 em `--surface`, número em `--primary-foreground` | `Entregue` |
| `nao_entregue` | cheia em `--destructive`, contorno de 2 em `--surface`, número em `--primary-foreground` | `Não entregue` |
| `destacado` | cheia em `--primary` (a parada que se arrasta na edição da rota) | |

`Parada({ x, y, n, estado = 'ok', proxima = false, pendente = false, aoClicar, rotulo })` (`mapa/marcadores.jsx:134-138`) traduz: `proxima` ganha; `pendente` com `estado: 'erro'` é fora da janela, e o resto pendente; sem `pendente`, `erro` é não entregue e o resto é entregue. Com `aoClicar`, vira alvo (`role="button"`, `tabIndex` 0, `aria-label`, `data-alvo-do-mapa`), mas não tem `onKeyDown`: com o foco nela, `Enter` não abre. A parada da rota no Replay usa esta peça (`telas/T06-replay/pecas/MapaReplay.jsx:354-363`); o Ao vivo (`MarcadorDaParada`) e a Gestão de viagens (`telas/T08-gestao-de-viagens/pecas/marcas.jsx`) embrulham o `DesenhoDaParada` com o teclado. A parada tem a dica com o número e o nome (`1 · Supermercado Boa Vista`, da R-014) e abre o cartão da parada.

### A rodela do posicionamento

`DesenhoDaRodela({ rumo, marcada })` (`mapa/marcadores.jsx:48-59`): o ponto de cada posicionamento no Replay e no Controle de passagem. O círculo de r 7,25 com contorno de 1,5 e a seta pequena da direção (`M0 -4.4 L3.1 2.9 L0 1.1 L-3.1 2.9 Z`). As cores são três tokens locais (`ds/extras.css:324-325`):

| Token local | Escuro | Claro |
|---|---|---|
| `--rodela-fundo` | `--neutral-dot` | `--surface` |
| `--rodela-borda` | `--surface` | `--neutral-dot` |
| `--rodela-seta` | `--foreground` | `--neutral-dot` |

Marcada (o popup aberto), ela fica clara: o halo de r 12,5 em `--foreground` a 22%, o disco em `--foreground` com o contorno em `--primary-foreground` e a seta em `--primary-foreground`. No mouse em cima, a rodela cresce 1,25 vez em `--dur-fast` (`telas/T06-replay/T06.css:95-96`). A rodela tirada do traçado só entra a 16 px da anterior na tela, pra não virar um cordão (`telas/T06-replay/pecas/MapaReplay.jsx:291-301`).

### A UO e a cerca

- `DesenhoDaUo({ nome, nomeCor })` (`mapa/marcadores.jsx:25-36`): o quadrado de 28 com raio 8 em `--muted-foreground`, contorno de 2 em `--surface`, e o ícone do armazém (`Warehouse`, traço 2,4) em `--surface`, como o marcador de lugar do Google; o nome embaixo, a 32, em 12 px, peso 600, `--foreground`, com o halo da terra (`HALO_DO_NOME`: traço de 3,5 em `--map-land`).
- `CercaDaUo({ x, y, raio = 42 })` (`mapa/marcadores.jsx:21-24`): o círculo de r 42 na base (cresce com o zoom, é uma distância), preenchido a 8%, com o contorno de 1,5 tracejado 5/4, tudo em `--muted-foreground`. A cerca é neutra: não é ação nem plano, então não usa o lima nem o roxo do previsto.
- `Uo({ x, y, nome, cerca = true, raio = 42, aoClicar, rotulo, nomeCor = 'var(--foreground)' })` junta as duas. Com `aoClicar`, vira alvo (`role="button"`, `tabIndex` 0, o nome acessível é o `rotulo` ou o nome), sem `onKeyDown`. No Ao vivo, a UO é o `MarcadorDaUo` (`telas/T05-ao-vivo/pecas/marcadores.jsx:21-36`): sempre à vista (a camada liga só a cerca), com a dica do nome, o nome acessível `<UO>: mostrar no mapa`, `Enter` e espaço, e o anel do foco em quadrado de 36 com raio 11. O clique soma os ativos da UO à marcação; com todos já marcados, enquadra eles (`telas/T05-ao-vivo/T05.jsx:383-389`).
- A cerca conta junto com a UO quando a câmera enquadra (C-35, o ponto fica inteiro ou fora): o Ao vivo só deixa a abertura como está se cada UO cabe com a cerca de 42 inteira e o nome embaixo (`telas/T05-ao-vivo/T05.jsx:239-246`), e a viagem soma o quadrado da cerca à caixa que enquadra (`caixaDaViagem`, `telas/T08-gestao-de-viagens/dados.js:291-294`). A cerca não é obstáculo dos nomes; o marcador é.

### O agrupamento

`Agrupamento({ x, y, n, aoClicar, rotulo })` (`mapa/marcadores.jsx:140-149`): o halo de r 22 em `--primary` a 25%, o disco de r 16 em `--primary` com o contorno de 3 em `--surface` e a conta em 12 px, peso 700, `--primary-foreground`. Com `aoClicar`, vira alvo sem `onKeyDown` (o Ao vivo usa o `MarcadorDoAgrupamento`, com o teclado e o anel de r 25).

No Ao vivo (`telas/T05-ao-vivo/pecas/CamadasDoAoVivo.jsx:19-50`): os veículos a menos de 26 px um do outro na tela viram um agrupamento, no meio deles; o ativo em foco fica de fora, por cima. Os veículos no mesmo ponto (os parados no pátio) não se agrupam: ficam em fileira ao lado do ponto, pro lado de fora da UO mais perto, de 4 em 4, a 44 px um do outro. A dica junta os códigos, com vírgula e o último com `e` (`V-014, V-017 e V-019`); o nome acessível é `<n> ativos juntos: <códigos>. Aproximar`. O clique aproxima um degrau em volta do agrupamento, animado; no último degrau, abre o Painel do CD da UO do primeiro ativo (`telas/T05-ao-vivo/T05.jsx:391-397`).

### A área de operação e a proibida

`Area({ uso = 'proibida', pontos, centro, raio, marcada = false, rascunho = false, apagada = false, aoClicar, rotulo, d, obstaculo = true })` (`mapa/marcadores.jsx:151-163`): o polígono (`pontos` ou `d`) ou o círculo (`centro` e `raio`, na base: cresce com o zoom). O traço passa por `usePx`, a junta é redonda, e a forma é obstáculo dos nomes (`obstaculo={false}` tira). Com `aoClicar`, vira alvo sem `onKeyDown`; as Áreas desenham a forma com a peça delas (`FormaDaArea`, `telas/T01-areas/pecas/AreasNoMapa.jsx:12-35`), com `Enter` e espaço e `aria-pressed`.

| Uso e estado | Preenchimento | Contorno |
|---|---|---|
| Operação | `--area-operacao` (o azul da informação) a 14% | 2, tracejado 8/5, em `--area-operacao` (alerta ao sair) |
| Proibida | `--destructive` a 16% | 2, contínuo, em `--destructive` (alerta ao entrar) |
| Marcada | 24% | 3 |
| Rascunho (desenhando) | 6% | 1,75, pontilhado 1,5/5, ponta redonda |
| Apagada | a forma inteira a 35% | |

A etiqueta da área (`EtiquetaDeArea`, `mapa/marcadores.jsx:193-202`): a pílula de 22 com raio 11 em `--surface`, contorno `--border`, o texto em 12 px, peso 600, número tabular, na cor do uso: `--area-operacao`, `--destructive-fg`, ou `--muted-foreground` no rascunho. Nas Áreas, o mouse em cima sobe o preenchimento pra 24% em `--dur-fast` (`telas/T01-areas/T01.css:39-41`); o clique marca a área na lista e abre o painel lateral; a vencida e a inativa ficam neutras, em `--neutral-dot` a 14% e tracejadas 8/5, com a etiqueta em `--muted-foreground` (`telas/T01-areas/pecas/AreasNoMapa.jsx:12-48`).

### A rota: o previsto e o realizado (lei P2)

- `Previsto({ d, pontos })` (`mapa/marcadores.jsx:168-171`): duas linhas contínuas no mesmo caminho, com a ponta e a junta redondas: a de 6 em `--accent` (no mapa, que é claro nos dois temas, o `#A35FD6`) e, por cima, o miolo de 4 em `--accent-miolo` (`#CFB0E7`). Sobra 1 de borda de cada lado. Não há tracejado: é o jeito das rotas alternativas do Google (C-231). É a rota inteira do cadastro, da UO por todas as paradas e de volta, por baixo.
- `Realizado({ d, pontos, cor = 'var(--realizado)', largura = 4, contorno = null, apagado = false, base = null })` (`mapa/marcadores.jsx:175-191`): contínuo, largura 4, ponta e junta redondas, na cor do ativo, sobre o contorno em `--background` a 55% (claro, porque o mapa é claro nos dois temas) com o dobro da largura (8; `contorno` troca essa largura). Por cima do previsto, leva a `base` de 6: uma linha opaca em `--map-land` por baixo do contorno, que não deixa a borda do previsto aparecer dos dois lados do verde. Vai por cima do previsto, da saída da UO até o instante, numa linha só: o trecho até a 1ª entrega (km ocioso) é realizado como o resto, sólido (`juntaTrechos`, `mapa/geometria.js:87-92`).
- `apagado` é o trecho que o veículo ainda vai fazer no período (o Replay, C-223): a linha a 40% (`.realizado-apagado`, `ds/extras.css:369`) por cima de uma base opaca em `--map-land`, então o previsto não aparece através dele.
- A cor do ativo: `--realizado` (o verde; no mapa, que é claro nos dois temas, o `#158448`) nas telas de uma viagem; no Replay e no Controle de passagem, a série do ativo, `--series-1` a `--series-5`. No Replay, o ativo que entra leva a primeira série que nenhum outro usa e, com as cinco em uso, repete pela ordem de entrada (`proximaSerie`, `telas/T06-replay/dados.js:303-308`, C-225); no Controle de passagem, a série vem do mock (`passagem.json`). O lima nunca é rota.
- O rótulo da rota no Replay (`RotuloDaRota`, `telas/T06-replay/pecas/marcas.jsx:71-81`): a pílula de 22 com raio 11 em `--surface`, com o contorno `--accent-brd` e o texto em `--accent-fg` (12 px, peso 600, tabular), 48 px à direita do primeiro ponto da rota em que ela cabe inteira na vista, com 8 de folga da borda (sem ponto assim, não entra; arrastando, fica onde estava; `telas/T06-replay/pecas/MapaReplay.jsx:260-277`), com o código e o nome (`R-014 · BH Sul · carteira A`). Só aparece com `Rota prevista` ligada.
- O trecho do rastro e do previsto não é clicável.

### O ponto do ativo parado (Replay)

`PontoParado` (`telas/T06-replay/pecas/marcas.jsx:44-59`): a bola de r 12 na cor da faixa de tempo, a 50%, com o contorno de 2 na mesma cor e o anel de r 13,75 (traço de 1,5) em `--surface`. Com a camada `Posicionamento` ligada, cresce 20% (r 14,4) e leva a rodela com a seta por cima; as rodelas que caem dentro da bola somem. A dica diz o tempo, no formato de duração do sistema seguido de `parado`; o nome acessível é `Parada do <ativo>: <duração>`, e o clique abre o card Parada (`telas/T06-replay/pecas/MapaReplay.jsx:343-352`). As faixas vêm do mock (`04-dados/mock/replay.json`, `tempo_parado.faixas`):

| Token | Faixa | Escuro | Claro |
|---|---|---|---|
| `--parado-1` | `1 a 3 min` | `#8c9eff` | `#3949ab` |
| `--parado-2` | `3 a 5 min` | `#2fcf74` | `#2E7D32` |
| `--parado-3` | `5 a 10 min` | `#efae43` | `#B26A00` |
| `--parado-4` | `10 a 20 min` | `#f08a3c` | `#C2410C` |
| `--parado-5` | `20 min ou mais` | `#f0605c` | `#C62828` |

No mapa vale a coluna do claro, nos dois temas (o mapa é claro). O 1 a 3 min é o anil, outro tom que o azul da área de operação (C-225).

### O alvo de cada marcador

- Todo marcador clicável é `role="button"`, `tabIndex` 0, com `aria-label`, marca `data-alvo-do-mapa` (o clique é dele, não do mapa vazio) e deve clicar com `Enter` e espaço. Os nomes acessíveis do código: `V-014: abrir o cartão do ativo` (Ao vivo), `V-014: abrir o ponto em que ele está` (Replay), `Posicionamento <n> de <total> do V-014` (com `aria-pressed` quando aberto), `Parada do V-014: <duração>`, `Parada 1: Supermercado Boa Vista, entregue` (Replay), `Parada 1 · Supermercado Boa Vista, Entregue` (Ao vivo), `<UO>: mostrar no mapa`, `<n> ativos juntos: <códigos>. Aproximar`. O veículo da Gestão de viagens, que só tem a dica, é `role="img"` com `tabIndex` 0.
- O teclado está nas peças das telas (`tecla`, `telas/T05-ao-vivo/pecas/marcadores.jsx:16`; `teclaDeClique`, `telas/T06-replay/pecas/marcas.jsx:9`) e no `Veiculo`. A `Parada`, a `Uo`, o `Agrupamento` e a `Area` comuns não têm `onKeyDown`: ao usar uma delas clicável, acrescente o `Enter` e o espaço.
- O alvo tem pelo menos 24 no mouse e 44 no toque, sem mudar o desenho. No Ao vivo, um círculo transparente de r 22 que só aparece com `pointer: coarse` (`.t05-toque`, `telas/T05-ao-vivo/T05.css:134`, `:147`). No Replay, o círculo transparente `.t06-alvo` existe sempre, do tamanho do desenho (r 12 na rodela, 16,5 no veículo, 13,75 no ponto parado) e vai a r 22 com `pointer: coarse` (`telas/T06-replay/T06.css:97`). Na Gestão de viagens, o círculo de r 22 entra com o toque (`telas/T08-gestao-de-viagens/pecas/marcas.jsx:43`).
- O foco do teclado: o anel em `--primary`, traço de 2, só com `:focus-visible` (`.t05-anel`: r 22 no veículo, 25 no agrupamento, 16 na parada, o quadrado de 36 na UO; `telas/T05-ao-vivo/T05.css:132-133`; no Replay, o traço vai no próprio `.t06-alvo`, `telas/T06-replay/T06.css:94`). O contorno do navegador sai (`outline: none`).

## O cartão no mapa e a folha

### `CartaoNoMapa`

`CartaoNoMapa({ aberto, ponto, lado = 'cima', distancia = 27, largura = 264, rotulo, cabecalho, children, aoFechar, aoAjustar, topo = 72 })` (`mapa/CartaoNoMapa.jsx:27-100`): a casca de todo cartão preso num ponto do mapa (o posicionamento, o veículo e a parada do Replay; a parada da Gestão de viagens e do Ao vivo).

- **A caixa** `.cartao-mapa` (`ds/extras.css:367-381`): `--surface`, borda `--border`, raio `--radius-lg`, sombra `--shadow-md`, cursor `default`, centrada no ponto na horizontal. Largura 264 por padrão; o sistema usa 288 em todos os cartões de parada e de posicionamento. Ela marca `data-controle-do-mapa` (nada nela começa arrasto) e `data-lado`.
- **A distância** do ponto até a caixa (`distancia`): 27 no posicionamento, 30 no veículo e no ponto parado do Replay, 26 na parada da rota (Replay, Ao vivo e Gestão de viagens). O `topo` livre é 72 (a faixa do player); o Ao vivo passa 16.
- **O cabeçalho** `.cartao-mapa-cab`: 40 de altura, 13 px, `padding: 0 6px 0 12px`, 8 entre as partes, sem quebra, a linha de baixo em `--border`, e o X (`bt g io sm`, `aria-label="Fechar"`) à direita.
- **O corpo** `.cartao-mapa-corpo`: coluna com 4 entre as linhas, `padding: 10px 12px 12px`. Cada linha é `Linha({ rotulo })`: `.cm-linha` em 13 px e 20 de altura de linha, o rótulo `.cm-rot` em `--muted-foreground` à esquerda, o valor `.cm-val` à direita; sem dado, a meia-risca `–` em `--muted-foreground` (`.cm-meia`).
- **A seta** pro ponto: o quadrado de 10 girado 45°, em `--surface` com a borda dos dois lados de fora.
- **O lado:** `lado` é o pedido (`cima` põe o cartão em cima do ponto, a seta embaixo). Se não couber nele, contando o que a câmera ainda anda até o recorte, ele abre do outro lado, como o flip dos popovers; sem lugar nos dois, no de mais espaço (`mapa/CartaoNoMapa.jsx:35-59`). O lado é decidido antes de pintar.
- **A câmera se ajeita** o mínimo pro cartão caber inteiro (C-22, C-35): a 16 das bordas de lado, abaixo de `topo` (72, a faixa do player) e a 40 do pé; e nunca embaixo de um controle (`data-obstaculo`), andando pro lado que livra com 8 de folga (`mapa/CartaoNoMapa.jsx:61-82`). O ajuste anda em `--dur-base`.
- **Um por vez.** Abrir outro troca. `aoAjustar(dx, dy)` troca o ajuste padrão da câmera pelo da tela.
- **Fechar:** o X, o `Esc` (com o foco dentro do cartão; o Ao vivo e a Gestão de viagens escutam o `Esc` na página inteira enquanto o cartão da parada está aberto) e o clique no mapa vazio (o `aoClicarMapa` da tela). O cartão fica montado enquanto sai, com o último conteúdo.
- **O movimento** é o do popover (`.cam-pop`): entra em `--dur-base` andando 4 na direção em que abre, sai em `--dur-fast` só apagando.
- **Acessível:** `role="dialog"` com `aria-label` (`Parada 1`, `Posicionamento <n> de <total> do V-014`, `O ponto do V-014`, `Parada do V-014`).

### O conteúdo da parada

`CabecalhoDaParada({ n, nome, estado })` e `LinhasDaParada({ endereco, janela, previsto, chegada, estimativa })` (`mapa/ParadaNoCartao.jsx`): o mesmo cartão no Replay, na Gestão de viagens e no Ao vivo.

- O cabeçalho: o número `.parada-num` (o disco de 20 com o anel de 2, 11 px, peso 700, na cor do estado), o nome `.parada-tit` (peso 600, cortado com reticências; sem nome, `Parada 1`) e a etiqueta `.parada-etq` à direita (`Entregue`, `Não entregue`, `Próxima`, `Fora da janela`, `Pendente`; `ds/extras.css:356-365`).
- As linhas: `Endereço`, `Janela` (`06:30–10:00`, com a meia-risca, a 1ª parada da R-014), `Previsto` (`06:20`) e, feita, `Chegada`; ainda não feita, `Estimativa` quando há. Número tabular em todo horário.

### A folha no celular

`FolhaNoMapa({ aberto, rotulo, cabecalho, children, aoFechar, ponto, semCabecalhoNaFolha, classeDoCorpo = '' })` (`mapa/CartaoNoMapa.jsx:102-140`): o mesmo conteúdo na folha de baixo (`FolhaDeBaixo`, C-132, classe `folha-mapa`), com o `rotulo` como título da folha e o cabeçalho do cartão (`.cab-na-folha`) em cima do corpo (`semCabecalhoNaFolha` tira); o corpo ganha 12 em cima e 16 dos lados e embaixo (`ds/extras.css:374-376`). Ao abrir, a câmera põe o ponto à vista em cima da folha, em `--dur-base`: no mapa coberto pela folha (o pé do mapa abaixo de 55% da janela), a 28% da altura, quando ele está abaixo de 40% ou acima de 72; no mapa que fica em cima da folha, no meio dele, abaixo do player (no mínimo 72); e no meio na horizontal, quando ele está a menos de 32 da borda.

`CartaoOuFolha({ compacto, ...props })` (`mapa/CartaoNoMapa.jsx:142-150`) escolhe: a folha quando o mapa é baixo (menos que `topo + distancia + 240`) ou estreito (menos que `largura + 32`), ou quando a tela passa `compacto`. O Ao vivo e a Gestão de viagens usam o `CartaoOuFolha`; o Replay escolhe sozinho (a folha abaixo de 1024, `telas/T06-replay/pecas/MapaReplay.jsx:402`).

## A legenda

A legenda do Ao vivo (`telas/T05-ao-vivo/pecas/Legenda.jsx`): fechada, o botão de vidro `Legenda` com a seta pra cima de 14 em `--muted-foreground` (`.t05-legenda-bt`: 38 de altura, `padding: 0 12px`, 13 px, peso 500, `aria-expanded="false"`), embaixo à direita, a 40 do pé, à esquerda do `Mapa` e `Satélite`; aberta, o cartão de vidro de 392 (`.t05-legenda`, `padding: 6px 14px 12px`, `role="region"`, `aria-label="Legenda"`) em cima do próprio botão, com o cabeçalho `Legenda` (um botão de 32 de altura, peso 600, a seta pra baixo, `aria-expanded="true"`) que fecha. Abre e sai como o popover (`.cam-pop.para-cima`). Aberta, ela rola por dentro e nunca passa do topo livre do mapa (`telas/T05-ao-vivo/T05.css:162`). Ela lembra se ficou aberta enquanto se navega e volta fechada ao recarregar (nada no navegador; `telas/T05-ao-vivo/T05.jsx:78-79`). No celular, o botão `Legenda` fica embaixo à direita, acima da folha do painel, e abre a folha `Legenda` por cima, com o mesmo conteúdo (`ConteudoDaLegenda`, `telas/T05-ao-vivo/T05.jsx:587-589`).

Os grupos, em duas colunas (`.lg`, o título do grupo em `.gh`, cada item `.it` com a amostra `.lgs`), na ordem em que se lê o mapa (`telas/T05-ao-vivo/pecas/Legenda.jsx:31-70`). Os grupos Veículo, Funcionário e Rota aparecem sempre; Parada e Área seguem as Camadas:

| Grupo | Aparece | Itens e amostra |
|---|---|---|
| `Veículo` | sempre | `Ignição ligada` (`--success`), `Ignição desligada` (`--warning`), `Sem comunicação` (`--neutral-dot`): a miniatura do veículo de 18, o disco em `--surface` com o aro de 1,6 e a seta na cor |
| `Funcionário` | sempre | `Logado no app` (`UserCheck` de 14 em `--success`), `Sem login` (`UserX` de 14 em `--muted-foreground`) |
| `Rota` | sempre | `Previsto` (a linha de 6 em `--accent` com o miolo de 4 em `--accent-miolo`, como no mapa), `Realizado` (traço de 4 contínuo em `--realizado`) |
| `Parada` | com `Paradas da rota` | `Entregue`, `Não entregue`, `Próxima` (com o halo), `Pendente`, `Fora da janela`: o disco de r 6,5 nas cores da parada |
| `Área` | com `Áreas de alerta` (os dois primeiros) ou `Cercas das UOs` (o último) | `De operação` (`--area-operacao` a 14%, tracejado 4/3), `Proibida` (`--destructive` a 16%), `Cerca da UO` (a sigla `UO` com o nome inteiro na dica) |

A amostra `Cerca da UO` pinta o preenchimento (a 12%) e o tracejado 3/2 em `--primary`, enquanto a cerca no mapa é neutra, em `--muted-foreground` (veja as divergências): num sistema novo, a amostra segue a cerca do mapa.

A cor nunca vem sem a legenda. A legenda do Replay é a do tempo parado (`LegendaTempoParado({ estilo, classe })`, `telas/T06-replay/pecas/MapaReplay.jsx:96-105`): o vidro `.t06-legenda` numa linha de 38, a altura do `TipoDeMapa` ao lado, embaixo à esquerda, a 16 da borda e a 40 do pé (`padding: 7px 14px`, 12 px, até 226 a menos que a largura do mapa, o que deixa 20 até o Mapa | Satélite), com o título `Tempo parado` em versal na frente das cinco faixas, 14 entre eles, cada faixa com a bola de 12 (contorno de 2 na cor, o meio a 50%, `.t06-bola`) e 6 até o texto. Só com a camada `Pontos do ativo parado` ligada. Sem largura pra linha (o mapa com menos de 825), o título sobe e as faixas ficam embaixo dele; com menos de 712, as faixas também quebram. Ela cresce pra cima, presa no pé, sem classe nem conta no código: é o `flex-wrap` (`telas/T06-replay/T06.css:67-71`). É a legenda do trânsito do Google Maps, uma linha baixa no pé do mapa. Abaixo de 1024, ela vai pro fim da folha de Camadas, em coluna.

## O player

`BarraDoPlayer({ estado, apagado, velocidade, setVelocidade, tocar, pausar, parar, anterior, proximo, classe, estilo, dicaApagado = 'Adicione um ativo pra tocar', rotulo = 'Replay', extra })` (`mapa/BarraDoPlayer.jsx:26`): a mesma barra no Replay e na Gestão de viagens, sem régua e sem relógio. No desenho dos players grandes (YouTube, Spotify, Google Earth; C-228): um botão só de tocar e pausar, que mostra o que ele faz, em vez de três botões com o do estado aceso.

- **A barra** `.player-mapa` (`ds/extras.css:331-353`): uma pílula de vidro (`--radius-full`), 38 de altura, 3 de respiro dos lados (os botões de 32 ficam concêntricos com a borda), 4 entre os grupos, `role="toolbar"` com `aria-label` (`Replay`, `Player da viagem`), `data-controle-do-mapa` e `data-obstaculo`, em cima à esquerda, a 16 da borda (12 no celular). O lugar é da tela (`classe`, `estilo`). Mede 219 de largura (227 em `10×`) e cabe inteira em toda largura, sem modo compacto.
- **Os botões**, redondos de 32 (`bt io`, `--radius-full`), com os sinais cheios (`fill: currentColor`), em dois grupos de 2 com 2 entre eles, separados pela linha `.player-sep` (1 × 16 em `--glass-divider`):

| Botão | Ícone | Dica | Desenho |
|---|---|---|---|
| `Reproduzir` ou `Pausar` (o mesmo botão) | `Play` parado e pausado, `Pause` tocando | o nome; o triângulo vai 1 pra direita, pro olho ver no meio | `bt p`, cheio em `--primary`: o único cheio da barra |
| `Parar` | `Square`, a 3/4 (do tamanho das barras e das setas) | `Parar e voltar ao início`; parado, apagado, `Já está no início` | `bt g` |
| `Posicionamento anterior` | `SkipBack` | `Posicionamento anterior`; no primeiro, apagado, `Primeiro posicionamento do período` (Replay) ou `Primeiro posicionamento da viagem` (Gestão de viagens) | `bt g` |
| `Próximo posicionamento` | `SkipForward` | `Próximo posicionamento`; no último, apagado, `Último posicionamento do período` ou `Último posicionamento da viagem` | `bt g` |

O nome acessível de cada botão é o da primeira coluna; o botão cheio troca de nome com o estado, sem `aria-pressed`. O botão apagado leva `.ds` e `aria-disabled="true"`, não faz nada no clique, não muda no hover (`ds/extras.css:412-415`) e diz por quê na dica (lei P7). O anterior e o próximo chegam prontos da tela: `anterior` e `proximo` são `{ desligado, dica, aoClicar }` (`telas/T06-replay/T06.jsx:408-425`).

- **A velocidade:** o chip `bt g` com o valor (`1×`, tabular) e a seta `ChevronDown` de 14 em `--muted-foreground` (`aria-haspopup="listbox"`, `aria-expanded`, `aria-label="Velocidade: 1×"`, a dica `Velocidade`), que abre a lista `Ancorado` de 120 (`.lb.player-vel`, `role="listbox"`, `rotulo="Velocidade"`) com `1×`, `2×`, `5×` e `10×` (`role="option"`, `aria-selected`), o escolhido com `.sel.on` e o `Check`; o foco abre no escolhido. Escolher fecha a lista. Não há o rótulo `Velocidade` ao lado: o nome mora na dica, como no Google Earth e no YouTube.
- **Apagado** (`apagado`, sem ativo): os quatro botões apagam com a dica `dicaApagado` (`Adicione um ativo pra tocar`). Com o ativo escolhido sem posicionamento no período, só o anterior e o próximo apagam, com `Sem posicionamento no período`.
- **O lugar a mais** (`extra`), no fim, depois de uma linha: a etiqueta `ao vivo` (`.tgx.suc`, com a bolinha) da viagem em andamento, na Gestão de viagens, quando o player chega ao agora (`telas/T08-gestao-de-viagens/pecas/MapaDaViagem.jsx:230`). Com ela, a pílula fecha a 12 dela e mede 310.
- **No toque**, os botões ganham 7 de alvo em cima e embaixo (46 de altura) e 1 de cada lado, até o vizinho: crescendo mais pros lados, o alvo do Parar cobriria a borda do tocar (`ds/extras.css:353`).

O relógio do player (`usePlayer({ duracao, inicial })`, `simulacao/player.js`): `VELOCIDADES = [1, 2, 5, 10]`; em 1× anda 2 minutos do período por segundo, e as outras multiplicam. Os estados são `parado`, `tocando` e `pausado`; `Pausar` só pausa o que está tocando. Tocar no fim recomeça; no fim do período mais longo, pausa; `Parar` volta ao início e fica parado; o anterior e o próximo levam na hora, sem deslizar, e o estado do player continua. Com reduzir movimento (`--dur-marker` em 0), o veículo vai de ponto em ponto: o relógio anda em degraus de 1 minuto. O veículo corre contínuo e o percorrido, cheio, cresce com ele; o resto do trajeto fica apagado. No Replay, tocar parado no começo, ou no fim, pula pro primeiro movimento do período (`telas/T06-replay/T06.jsx:429`).

## A atribuição

```jsx
// mapa/Mapa.jsx:273
<span className="mapa-atribuicao" data-obstaculo>Dados do mapa ©2026 Google</span>
```

Todo `Mapa` põe a atribuição embaixo à direita, a 8 da borda e a 6 do pé: 11 px, altura de linha 14, `--map-label`, com a sombra de texto de 3 em `--map-water`, sem clique, sem quebra (`ds/extras.css:208`). É obstáculo dos nomes. No celular do Ao vivo, sobe com a folha (`T05.css:94`); com a folha alta, vai pro lado da coluna de controles, a 62 da borda (`T05.css:177`). Nenhum controle cobre a atribuição: o Ao vivo reserva o lugar dela com uma caixa de 163 × 4 marcada como obstáculo (`.t05-atrib-reserva`). As exceções do código: o mapa pequeno do painel da área e o mapa da ferramenta de desenho escondem a atribuição (`telas/T01-areas/T01.css:70`, `:127`), e a consulta por ponto esconde a do `Mapa` e põe a dela no pé visível da caixa recortada (`.t07-atribuicao`, `telas/T07-controle-de-passagem/T07.css:36-40`).

## No produto, sobre o Google Maps

O mapa dos sistemas da Mobs2 é o Google Maps, pela API de JavaScript. A peça `Mapa` deste design system desenha a base em SVG, sem chave e sem cobrança, e tudo que vai por cima dela é código próprio, em latitude e longitude: trocar a base pelo Google não muda nenhum controle, marcador ou cartão. Muda só quem move a câmera.

Os controles do Google saem (`disableDefaultUI: true`), e os do M2 vão por cima do mapa, no arranjo desta seção: com posição absoluta sobre a caixa do mapa, ou em `map.controls[...]` (no React, o `<MapControl>` do `@vis.gl/react-google-maps`, a biblioteca oficial). Cada controle é uma chamada:

| Peça do M2 | No Google Maps |
|---|---|
| `ZoomDoMapa`: o mais e o menos | `map.setZoom()` com o zoom de `map.getZoom()` mais ou menos um; o evento `zoom_changed` diz quando apagar o botão no zoom máximo e no mínimo (P7) |
| `ZoomDoMapa`: a mira | `map.fitBounds(limites, respiro)`, com o enquadre do dado da tela (veja O enquadre) |
| `TipoDeMapa` | `map.setMapTypeId('roadmap')` e `map.setMapTypeId('hybrid')`, o satélite com o nome das ruas; o Satélite deixa de ser bloqueado |
| A camada Trânsito | `new google.maps.TrafficLayer()`, ligada com `setMap(map)` e desligada com `setMap(null)`; deixa de ser bloqueada |
| `PainelDeCamadas` | cada chave liga e desliga o que a tela desenha (as linhas, os marcadores e as cercas) com `setMap(map)` e `setMap(null)`. A rota é a `google.maps.Polyline`. O previsto são duas no mesmo caminho: a de 6 em `#A35FD6` e, acima (o `zIndex` maior), a de 4 em `#CFB0E7`. O realizado vai acima delas, em três: a base de 6 em `#F3F3F5`, o contorno de 8 em `#F7F5F8` a 55% e a linha de 4 na cor do ativo |
| `Veiculo`, `Parada`, `Uo` e os outros marcadores | `google.maps.marker.AdvancedMarkerElement`, com o HTML da peça no `content`: o marcador fica igual ao do M2 |
| `CartaoNoMapa` e o popup do ponto | o HTML do M2 preso numa coordenada (um `AdvancedMarkerElement` ou um `google.maps.OverlayView`), no lugar do `InfoWindow` do Google |
| `BarraDoPlayer` | código próprio: o player anda pelos posicionamentos e muda a posição do marcador do veículo a cada quadro; o Google não tem player |
| `BotaoDoMapa` da Tela cheia | código próprio, na caixa da tela (o mapa e os cartões), no lugar do `fullscreenControl` do Google, que leva só o mapa |
| As cores da base (`--map-*`) | um estilo na nuvem do Google, num Map ID (que os marcadores avançados também pedem), com as cores dos tokens `--map-*`; um estilo só, porque o mapa é claro nos dois temas |

- **O que não muda:** o logo do Google e a linha de créditos ficam à vista, porque os termos de uso do Google pedem. O arranjo do M2 já deixa o pé livre: os controles ficam a 40 do pé, e a atribuição do protótipo marca o lugar da do Google.
- **Muitos pontos numa camada:** o posicionamento do Replay tem uma rodela por ponto de GPS, e são muitos por ativo e por dia. Um marcador HTML por ponto pesa; essa camada vai numa camada de desenho só, por cima do Google (o `GoogleMapsOverlay` do deck.gl), com o mesmo desenho da rodela.
- **Os gestos:** o Google já arrasta, aproxima pela roda, pela pinça e pelo duplo clique, e anda pelas setas, como os gestos desta seção. No celular, com o mapa ocupando a tela, `gestureHandling: 'greedy'`: um dedo arrasta o mapa.

## Estados do mapa

O mapa nunca fica em branco (lei P6): mesmo lugar, mesmo tamanho.

- **Sem dado, no Ao vivo** (`telas/T05-ao-vivo/T05.jsx:476`, `:549-556`): sem UC ou carregando, a base fica apagada pelo véu (`--background` a 45%, por cima dos nomes, sem clique). Sem UC, ou com nada marcado, o aviso `.t05-nada` vai no meio: o cartão de 320 em `--surface`, com a borda, `--radius-lg`, `--shadow-md` e `padding: 20px`, o título `Nada no mapa ainda` (14 px, peso 600) e o texto em 13 px `--muted-foreground`: `Escolha a unidade de controle no painel.` sem UC, ou `Escolha uma unidade organizacional ou um ativo no painel.` com UC, seguido do botão principal `Mostrar <UO sugerida>` (`Mostrar CD Barreiro`, `bt p sm`; no celular, `bt p mbt`).
- **Sem dado, no Replay** (`telas/T06-replay/pecas/MapaReplay.jsx:240-245`): sem véu; com a UC, as UOs ficam à vista. O aviso `.t06-aviso` de 340 (`role="status"`, sem clique) diz `Nada pra reproduzir ainda` e `Adicione ativos no painel pra ver o trajeto no período. As rotas são opcionais e desenham o previsto por cima.`, ou, sem UC, `Escolha a unidade de controle no painel pra adicionar os ativos dela.` (`telas/T06-replay/T06.jsx:445`). O player apaga.
- **Carregando** (Ao vivo): a pílula de vidro de 36 (`.t05-carregando`, `role="status"`), centrada, com o `RefreshCw` girando em `--primary` (`.spinner`, `--dur-spin`) e o texto `Carregando posições`.
- **Sem atualização** (Ao vivo): o aviso `.bn.wrn` embaixo da contagem, `Sem atualização há <n> min` com `Tentando de novo. As posições podem estar velhas.` (`telas/T05-ao-vivo/pecas/Contagem.jsx:68-75`).
- **Ao vivo:** a cada 30 s (`atualizacao.intervalo_s` do mock), quem tem trecho no mock anda (P-09). O dado troca no lugar.

## O que o mapa nunca faz

- Não calcula distância, tempo, atraso nem km: esses números vêm do mock. A exceção é a ferramenta de desenho, que mede a própria forma (`09-interacao/desenho-de-areas.md`).
- Não chama serviço de fora: sem tiles, sem chave, sem busca de endereço na rede.
- Não anima nada além do veículo, do anel do foco, das camadas, do cartão, da legenda, da câmera e do que responde ao mouse (a rodela que cresce, o preenchimento da área, o fundo do botão), todos nos tokens. Marcador não pulsa.
- Não usa o lima no traço de rota nem na cerca.

## O que fazer e o que não fazer

| Faça | Não faça |
|---|---|
| Use `Mapa`, `NoPonto` e `usePx` em todo mapa | Desenhar o marcador em coordenadas da base, ou o traço sem `usePx` (cresce com o zoom) |
| Previsto contínuo e claro (`--accent` e `--accent-miolo`), realizado contínuo e forte em `--realizado` ou na série, por cima, com a base de 6 | O lima, o azul ou o roxo na rota realizada |
| A cerca da UO em `--muted-foreground` | A cerca em `--primary` |
| Os controles no vidro, com 38, `data-controle-do-mapa` e `data-obstaculo` | Botão sem `data-controle-do-mapa` (o clique vira arrasto) ou sem `data-obstaculo` (o nome passa por baixo) |
| O bloqueado apagado com `Disponível na próxima versão` | Esconder o Satélite, ou deixar ele clicável sem efeito |
| Um cartão por vez, inteiro à vista | Cartão cortado na borda ou embaixo de um controle |
| A câmera nas durações dos tokens (`vaiPara` com o nome do token) | `transition` ou `setTimeout` com duração escrita (o 160 da roda é o único no código, e é dívida) |
| O alvo de 44 no toque com o círculo transparente | Aumentar o desenho pra caber o dedo |
| Todo marcador clicável com `Enter` e espaço, e o anel em `--primary` no `:focus-visible` | Marcador com `tabIndex` 0 que não responde ao teclado |
| `Dados do mapa ©2026 Google` sempre à vista | Cobrir a atribuição com a legenda ou com a folha |
| Toda cor do mapa pelo token `--map-*` | Hex no arquivo da base fora da tabela `TOKEN_DA_COR` |

## As leis que regem o mapa

P2 (previsto e realizado), P6 (o estado no mesmo lugar), P7 (o bloqueado explica), V1 (token do próprio papel), V3 (contraste), V7 (vidro só sobre o mapa), M5 (só opacidade e posição), M7 (só o veículo desliza), M8 (o gesto interrompe), M9 (reduzir movimento), e as decisões C-20 (os nomes por vista), C-21 (os controles de 38), C-22 e C-35 (o cartão inteiro à vista), C-132 (a folha no celular), C-223 e C-226 (o Replay e os controles do modelo do M2).
