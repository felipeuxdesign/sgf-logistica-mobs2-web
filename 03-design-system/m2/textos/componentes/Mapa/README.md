O mapa do sistema: a base de BH em SVG com uma câmera (centro e zoom), os nomes de via e de bairro postos a cada vista, as camadas da tela por cima e os controles no vidro, em código próprio, sem biblioteca de mapa.

`Mapa` é o export padrão de `src/mapa/Mapa.jsx` (linha 69). A base vem de `BaseDoMapa` (`src/mapa/BaseDoMapa.jsx`), desenhada uma vez por página num `<defs>` e usada por todo mapa com `<use href="#rb"/>`. A projeção e as contas de linha moram em `src/mapa/geometria.js`; os nomes, em `src/mapa/rotulos.js`; os marcadores, em `src/mapa/marcadores.jsx`. Os caminhos partem de `06-prototipo/app/src/`.

## Quando usar

- Em toda tela que mostra lugar: Áreas (T01), Rotas (T02), Ao vivo (T05), Replay (T06), Controle de passagem (T07), Gestão de viagens (T08), o detalhe de Violações (T09) e o de Registros de áreas (T10). Todas usam esta peça.
- Para o mapa pequeno, só de ver, dentro de um painel ou modal: o mesmo `Mapa` com `interativo={false}` (o `PainelDaArea` da T01, `src/telas/T01-areas/pecas/PainelDaArea.jsx:45`).
- Para a ferramenta de desenho de área: o mesmo `Mapa` com `refImperativo`, `aoClicarMapa` e `aoMoverPonteiro` (T01, `pecas/Passo1.jsx:163`).

## Quando não usar

- Nunca desenhe outro mapa nem use outra biblioteca: a peça é uma só (P-08).
- Não ponha no mapa nada que não tenha coordenada: o que é da tela (a contagem, os cartões do painel) fica fora ou por cima, como controle (`data-controle-do-mapa`).
- Não use o mapa pra calcular distância, tempo ou km: o número vem do mock (`09-interacao/mapa.md`, O que o mapa nunca faz). A exceção é a ferramenta de desenho, que mede a própria forma.

## Anatomia

```
div.map  [role="application"] [aria-roledescription="mapa"] [aria-label=rotulo] [tabIndex=0]
  div.mapa-borda                  ← só com borda: a linha de 1 em --border por cima de tudo (z-index 50)
  svg [viewBox = a vista]         ← aria-hidden; ocupa a caixa inteira
    <use href="#rb"/>             ← a base (BaseDoMapa)
    text / g                      ← os nomes da vista (via, bairro, cidade, lugar, ícone do aeroporto)
    {camadas}                     ← o que a tela desenha: área, previsto, realizado, UO, parada, veículo
  {controles}                     ← 'zoom' põe o ZoomDoMapa (a ControlesDeZoom); ou o nó da tela; ou nada (null)
  {children}                      ← o que flutua: Camadas, player, cartão no mapa, avisos
  span.mapa-atribuicao            ← "Dados do mapa ©2026 Google", sempre
```

| Parte | Valor | Onde |
|---|---|---|
| Caixa `.map` | `position: relative`, raio `--radius-md` (8), `overflow: hidden`, fundo `--map-land`, `isolation: isolate` | `ds/pecas.css:394`, `:790` |
| Seleção | o SVG, os nomes e a atribuição não se selecionam ao arrastar | `ds/pecas.css:396` |
| Foco | `.map:focus-visible` com `--focus-ring` (2 em `--primary`) por dentro, `outline-offset: -2px` | `ds/extras.css:209` |
| Borda | `.mapa-borda`: `inset: 0`, 1 em `--border`, o raio herdado, `pointer-events: none`, `z-index: 50` (por cima dos pinos, C-217) | `ds/extras.css:207` |
| Atribuição | `.mapa-atribuicao`: a 8 da direita (`--space-2`) e 6 do pé, 11/14, cor `--map-label`, sombra de texto `0 0 3px var(--map-water)`, `pointer-events: none`, `white-space: nowrap` | `ds/extras.css:208` |
| Cursor | `grab` parado, `grabbing` enquanto move, `default` sem interação; a tela pode trocar (`cursor`) | `Mapa.jsx:258` |
| Toque | `touch-action: none` quando interativo (o gesto é do mapa, não da página) | `Mapa.jsx:258` |

### A base e as cores

A base é um arquivo só (`05-recursos/mapa/bh-base-escuro.svg`). Cada uma das 12 cores dele vira o token do papel (`BaseDoMapa.jsx:10-14`): o tema troca os tokens, não o arquivo.

| Cor no arquivo | Token |
|---|---|
| `#212540` | `--map-land` |
| `#171b30` | `--map-water` |
| `#333a5c` | `--map-road` |
| `#1d2c37` | `--map-park` |
| `#262a46` | `--map-airport` |
| `#292d4c` | `--map-road-local` |
| `#3b4370` | `--map-road-arterial` |
| `#474f7c` | `--map-road-highway` |
| `#1a1d36` | `--map-road-casing` |
| `#343a62` | `--map-runway` |
| `#4a5178` | `--map-runway-line` |
| `#30365a` | `--map-landmark` |

Os nomes usam `--map-label` (via e bairro), `--map-label-park`, `--map-label-city` e `--map-label-water`, com o halo de 3,5 na cor de baixo (`--map-land`, `--map-park` ou `--map-water`), em Inter (`Mapa.jsx:280-302`). Nome de via: 12, peso 500, ao longo da via (`textPath`).

### A projeção

Plana, norte pra cima, 64 px por km (`geometria.js:5-16`). `P(lat, lng)` devolve o ponto na base; `LL(x, y)` volta. A base tem 1340 por 1240 (`W`, `H`). Todo dado do mock entra em latitude e longitude e passa por `P` (no pacote, `M2.geometria.P`).

## Props

Da assinatura (`Mapa.jsx:67-71`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `camera` | `{ cx, cy, z, chave?, anima? }` | o meio da base, z 1 | a câmera que a tela pede. A primeira entra sem animação; cada mudança anda até ela em `--dur-slow`. `chave` força andar de novo pra mesma câmera (o Centralizar); `anima: false` pula a animação |
| `aoMudarCamera` | função `(cam)` | nenhum | avisa a câmera nova a cada passo do gesto e no fim da animação |
| `obstaculos` | lista de `[x, y, w, h]` na base | `[]` | caixas que os nomes evitam (o rastro, a rota, os marcadores) |
| `pularNomes` | lista de texto | `[]` | nomes de lugar que não entram |
| `semNomes` | booleano | `false` | sem os nomes de via e de bairro. O Replay usa e põe os dele (`NomesDoReplay`, `src/telas/T06-replay/pecas/Nomes.jsx`), no tamanho da tela em qualquer zoom |
| `interativo` | booleano | `true` | `false` desliga arrasto, roda, pinça, duplo clique, teclado, o foco (`tabIndex -1`) e o cursor de mão |
| `zoomNoDuploClique` | booleano | `true` | `false` deixa o duplo clique pra tela (o desenho de área fecha a forma no duplo clique) |
| `classe` | texto | `''` | classe a mais na caixa `.map` |
| `estilo` | objeto | nenhum | estilo da caixa (largura, altura, raio, posição). O `cursor` e o `touch-action` da peça vêm por cima dele |
| `rotulo` | texto | `'Mapa'` | o `aria-label` do mapa: diga de quê (`Mapa do Ao vivo`, `Mapa do replay`, `Mapa da R-014`) |
| `camadas` | nó SVG | nenhum | o que vai dentro do SVG, por cima da base e dos nomes |
| `children` | nó | nenhum | o que flutua em HTML por cima do mapa |
| `aoClicarMapa` | função `([x, y], evento)` | nenhum | o clique no mapa vazio, já em coordenadas da base (não dispara num alvo `data-alvo-do-mapa`) |
| `aoMoverPonteiro` | função `([x, y], [sx, sy], evento)` | nenhum | o ponteiro passando sem botão apertado (o desenho de área) |
| `cursor` | texto | nenhum | o cursor parado no lugar do `grab` |
| `controles` | `'zoom'`, nó ou `null` | `'zoom'` | `'zoom'` põe a `ControlesDeZoom`, o `ZoomDoMapa` a 16 do alto e da direita (Aproximar, Afastar e, com `aoCentralizar`, a mira); um nó põe o nó; `null`, nada. Só as Rotas (T02, `src/telas/T02-rotas/MapaDaRota.jsx:234`) usam o padrão; as outras telas passam `null` ou a coluna delas |
| `aoCentralizar` | função | nenhum | o que a mira do zoom faz; sem ela, o zoom vem só com o Mais e o Menos |
| `borda` | booleano | `false` | a linha de 1 em `--border` por cima dos pinos (mapa dentro de cartão ou modal) |
| `refImperativo` | ref | nenhum | recebe `{ vaiPara, degrau, zoomEm, enquadra, tam, camera }` pra a tela mover a câmera |

### O contexto (`useMapa`)

Tudo que fica dentro do `Mapa` lê `useMapa()` (`Mapa.jsx:19`, `:253`): `z` (o zoom), `vista` (`{ x, y, w, h }` na base), `tam` (a caixa em px), `cam`, `paraTela(x, y)` e `daTela(sx, sy)`, `P`, `vaiPara(alvo, opções)`, `degrau(±1)`, `movendo` e `folga` (`{ abaixo, acima }`: quanto a câmera ainda anda até o recorte, em px; o `CartaoNoMapa` usa pra escolher o lado).

### O que vai por cima mantém o tamanho

- Marcador: dentro de `NoPonto` (`Mapa.jsx:312`), que faz `translate(x, y) scale(1 / z)`. `NoPonto` também é obstáculo dos nomes (`obstaculo={false}` tira).
- Traço: a largura passa por `usePx()` (`Mapa.jsx:329`), que divide por `z`.
- Peça em HTML que os nomes devem evitar: marque `data-obstaculo`. O mapa mede a caixa dela quando a vista assenta.
- Peça que não deve começar arrasto: marque `data-controle-do-mapa` (ou seja `button`, `a`, `input`, `select`, `textarea`, `[role="dialog"]`).
- Alvo clicável dentro do SVG: marque `data-alvo-do-mapa`. O clique nele não vira `aoClicarMapa`.

## A câmera

| Regra | Valor | Onde |
|---|---|---|
| Degraus de zoom | `0.5, 0.75, 1, 1.5, 2, 3, 4` (`DEGRAUS`) | `Mapa.jsx:21` |
| Zoom mínimo e máximo | 0,5 e 4; nada passa disso, nem a roda nem a pinça | `:24-25`, `:138` |
| Recorte | a base mais 20 de cada lado (`-20` a `W + 20`, `-20` a `H + 20`) | `:27` |
| Além do recorte | arrastando, no zoom e no ajuste do cartão, a vista passa da borda até 40% dela (`ALEM = 0.4`) e mostra o fundo `--map-land`. Vale pro arrasto, a roda, a pinça, o duplo clique, o `+` e o `-`, os botões de zoom e o ajuste do cartão. A câmera que a tela pede (referência, enquadre, Centralizar) e as setas do teclado ficam presas ao recorte | `:46-55`, `:141`, `:187`, `:231` |
| Vista maior que o recorte | centra no recorte | `:52-53` |
| Enquadrar | `enquadre(caixa, tam, { margem = 48, topo, direita, baixo, esquerda, zMax = 1, zMin = 0.5 })`: o centro e o zoom que põem a caixa na área útil, a caixa menos os painéis e 48 de margem | `:58-67` |
| Curva | a `--ease` lida do CSS (`cubic-bezier(0.16, 1, 0.3, 1)`), resolvida em JS | `:29-40` |
| Zoom animado | anda em escala logarítmica, pra não acelerar no fim | `:111` |
| Redimensionar | mantém o centro e o zoom (a caixa é medida por `ResizeObserver`) | `:84-90` |

## Os gestos

| Gesto | O que faz | Duração | Onde |
|---|---|---|---|
| Arrastar (mouse, um dedo, caneta) | move, seguindo o gesto, sem atraso e sem inércia; o cursor vira `grabbing` | 0 | `Mapa.jsx:179-186` |
| Clique | apertar e soltar sem andar mais de 4 px; o arrasto que passou disso não vira clique em nada | | `:181`, `:195`, `:204` |
| Roda | aproxima e afasta em volta do ponteiro, `exp(-deltaY × 0.0018)` por evento (`0.05` em linhas); a página não rola com o ponteiro em cima | 0 | `:208-220` |
| Pinça | dois dedos: o zoom segue a distância entre eles, em volta do meio de onde começaram; soltar um dos dois segue como arrasto com o outro | 0 | `:164-179`, `:198-200` |
| Duplo clique | aproxima 1,5 vez em volta do ponteiro | `--dur-base` | `:222-226` |
| Setas (com o foco no mapa) | movem 64 px de tela | `--dur-fast` | `:227-231` |
| `+` ou `=`, `-` ou `_` | um degrau de zoom, em volta do meio | `--dur-base` | `:232-233` |
| Aproximar e Afastar | um degrau, em volta do meio | `--dur-base` | `:152-156` |
| Câmera da tela (referência, enquadre, Centralizar) | anda até ela | `--dur-slow` | `:99-116` |

Com reduzir movimento, os `--dur-*` valem 0 (`tokens.css:271`) e a câmera vai na hora.

Onde o gesto começa (`Mapa.jsx:151-166`): apertar num alvo `data-alvo-do-mapa` (um marcador clicável) começa o gesto normal, então dá pra arrastar o mapa a partir de um marcador; soltar sem andar não chama `aoClicarMapa`, e o clique vai pro marcador. Apertar em `data-controle-do-mapa`, `button`, `a`, `input`, `select`, `textarea` ou `[role="dialog"]` não começa gesto (o diálogo que contém o próprio mapa, o mapa dentro de um modal, não conta).

## Os nomes (C-20)

Postos quando a vista assenta: o arrasto solto, a animação no fim, a roda parada (160 ms depois do último evento, `Mapa.jsx:214`). Enquanto move, ficam onde estavam. O nome de via fica no ponto mais perto do preferido em que cabe inteiro, num trecho quase reto, longe dos obstáculos e dos outros nomes; sem lugar, some. Bairro, cidade e lugar que batem num obstáculo somem (`rotulos.js:1-5`, `:107-110`). Os obstáculos são os da prop `obstaculos` mais toda peça HTML com `data-obstaculo` (`Mapa.jsx:237-246`). Os nomes estão no SVG, em unidades da base: crescem e diminuem com o zoom, como a base (o Replay, que quer o nome no tamanho da tela, passa `semNomes` e desenha os dele).

## Estados

| Estado | Como fica |
|---|---|
| Repouso | a base, os nomes da vista, as camadas, os controles e a atribuição; cursor `grab` |
| Movendo | cursor `grabbing`; os nomes ficam parados até assentar; o clique nos alvos não passa |
| Foco | o anel `--focus-ring` por dentro da caixa (só no teclado) |
| Não interativo | sem gestos, sem foco, cursor `default`, `touch-action: auto` (a página rola por cima dele) |
| Sem medida | até medir a caixa, o SVG não desenha (`tam.w` 0); os controles, os `children` e a atribuição já montam, com a vista de tamanho 0 (o `CartaoNoMapa` aberto nessa montagem mede errado: ver o guia dele) |
| Vazio | o mapa nunca fica em branco: a base e os nomes aparecem sempre; o vazio da tela é um aviso por cima (o `Nada no mapa ainda` do Ao vivo, o `Nada pra reproduzir ainda` do Replay) |

## Teclado e leitor de tela

- O mapa é `role="application"` com `aria-roledescription="mapa"` e o `aria-label` da prop `rotulo`. Entra no Tab quando é interativo.
- Com o foco nele (no próprio `.map`, não num filho): as setas movem 64 px de tela; `+` ou `=` aproxima e `-` ou `_` afasta um degrau (`Mapa.jsx:225-232`). Com o foco num marcador ou num controle, as teclas não mexem na câmera.
- O SVG inteiro é `aria-hidden="true"` (`Mapa.jsx:264-265`). Os marcadores com `aoClicar` ganham `role="button"`, `aria-label` e `tabIndex=0` (`marcadores.jsx`), entram no Tab, mas o leitor de tela não os anuncia, porque estão dentro do SVG escondido. O que o leitor precisa ouvir vai no painel ao lado (a lista, o cartão).
- Dos marcadores do pacote, só o `Veiculo` responde a Enter e Espaço (`src/mapa/marcadores.jsx:93`). `Uo`, `Parada`, `Agrupamento` e `Area` recebem o foco e não tratam tecla (`:41`, `:135`, `:143`, `:159`): no SVG, Enter não vira clique. Os marcadores próprios do Ao vivo tratam (`src/telas/T05-ao-vivo/pecas/marcadores.jsx:26`). Num sistema novo, dê ao alvo o `onKeyDown` com Enter e Espaço, como o `Veiculo`.
- A base (`BaseDoMapa`) é `aria-hidden` e `focusable="false"`.

## Toque e celular

- Um dedo arrasta; dois dedos fazem pinça; o toque curto é clique. `touch-action: none` segura o gesto no mapa.
- Os botões de zoom ganham alvo de 44 com `pointer: coarse` (`ds/extras.css:252`: 4 a mais de cada lado do botão de 36).
- Em toda largura, cada tela põe o zoom com o Centralizar na mesma caixa (`ZoomDoMapa` com `aoCentralizar`); no celular, o cartão vira folha de baixo quando o mapa não cabe (`CartaoOuFolha`, C-132).
- Nada depende de hover: a dica do marcador também aparece no foco e no toque.

## Movimento

| O quê | Como | Token |
|---|---|---|
| Câmera pedida pela tela | anda na curva | `--dur-slow` (220), `--ease` |
| Degrau de zoom e duplo clique | anda na curva, zoom em escala logarítmica | `--dur-base` (180) |
| Setas | anda na curva | `--dur-fast` (120) |
| Arrasto, roda, pinça | seguem o gesto | 0 |
| Ajuste do cartão | o mínimo pro cartão caber | `--dur-base` |

O mapa não anima nada além da câmera, do veículo (`--dur-marker`, 600, linear), do anel do veículo e das camadas (`03-design-system/movimento.md`, Mapa).

## Texto

- O `rotulo` diz de que é o mapa, com o objeto: `Mapa do Ao vivo` (T05), `Mapa do replay` (T06), `Mapa da rota` (T02), `Mapa das áreas` (T01), `Mapa de desenho de ${rotuloArea}` (T01), `Mapa da consulta por ponto` (T07), `Mapa da R-014` (`Mapa da ${v.rota}`, T08), `Mapa: ${nomeDaArea(area)} · ${r.ativo}` (T10). Sem `rotulo`, fica `Mapa`.
- A atribuição é sempre `Dados do mapa ©2026 Google`, no canto de baixo à direita.
- Os nomes saem da base (`bh.json`), nunca do código da tela.

## Faça e não faça

| Faça | Não faça |
|---|---|
| Passe tudo que tem lugar por `P(lat, lng)` | Posicionar marcador em pixel de tela |
| Ponha marcador em `NoPonto` e traço com `usePx` | Deixar marcador crescer com o zoom |
| Marque o que flutua com `data-controle-do-mapa` e `data-obstaculo` | Pôr controle sem a marca: ele começa arrasto e fica embaixo de nome |
| Marque o alvo clicável com `data-alvo-do-mapa`, `role="button"` e `aria-label` | Usar `aoClicarMapa` pra descobrir em que se clicou |
| Use a câmera da tela pra referência, enquadre e Centralizar | Prender a vista fora do recorte |
| Use `--map-*` só no que é do mapa: a base, os nomes e o halo deles, a atribuição e o contorno de terra (`--map-land`) atrás do nome do marcador e do realizado (`HALO_DO_NOME`, `src/mapa/marcadores.jsx:19`, `:187`) | Usar `--map-*` como cor de marcador, rota ou controle |
| Previsto contínuo e claro em `--accent` e `--accent-miolo`, realizado contínuo e forte em `--realizado`, por cima (P2) | Rota em `--primary`: o lima é ação |

## De onde vem no código

- `src/mapa/Mapa.jsx`: a peça (67-277), os nomes (279-302), `ControlesDeZoom` (304-308, o `ZoomDoMapa` no canto), `NoPonto` (312-316), `obstaculosDaLinha` (318-327), `usePx` (329), `DEGRAUS` (21), `enquadre` (56-65).
- `src/mapa/BaseDoMapa.jsx`: a base e os tokens (1-37).
- `src/mapa/geometria.js`: `P`, `LL`, `PP`, `caminhoSuave`, `caminhoReto`, `juntaTrechos`.
- `src/mapa/rotulos.js`: `nomesDaVista`.
- CSS: `src/ds/pecas.css:394-400`, `:790`; `src/ds/extras.css:206-211` (a borda, a marca e o foco do mapa), `:214-231` (o zoom, o vidro e o botão do mapa), `:252`.
- No pacote: `M2.Mapa`, `M2.BaseDoMapa` (já dentro do `M2.Provedor`), `M2.NoPonto`, `M2.useMapa`, `M2.ControlesDeZoom`, `M2.geometria`.

Leis e decisões: P2 (previsto e realizado), V7 (vidro só sobre o mapa), M5 e M7 (no mapa, só o veículo desliza), P-08 (código próprio, sem chamar serviço), C-20 (nome por vista), C-21 e C-226 (controles de 38), C-22 e C-35 (cartão inteiro, um por vez), C-217 (a borda por cima dos pinos). Regras de uso em `09-interacao/mapa.md`.
