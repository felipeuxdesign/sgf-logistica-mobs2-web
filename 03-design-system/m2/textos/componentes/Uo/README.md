A unidade organizacional no mapa: o quadrado de 28 com o armazém, o nome embaixo com o halo da terra e, em volta, a cerca tracejada neutra.

`Uo` é um export de `src/mapa/marcadores.jsx` (linhas 37-46). Ela junta a cerca (`CercaDaUo`, `:21-24`) e o marcador (`DesenhoDaUo`, `:25-36`) no lugar do mapa (`NoPonto`). É o mesmo desenho em todas as telas com UO (Ao vivo, Replay, Controle de passagem, Gestão de viagens e Rotas): o mesmo objeto, o mesmo desenho. As telas montam com as duas peças de baixo, `CercaDaUo` e `DesenhoDaUo`, e embrulham o marcador com o que é delas (o clique, a dica, o alvo de toque); a `Uo` pronta é a mesma montagem.

## Quando usar

- Pra o centro de distribuição de onde a rota sai e pra onde volta: a UO de saída da viagem, as UOs da UC no Ao vivo, a UO perto do ponto da consulta no Controle de passagem.
- A cerca, quando a tela precisa mostrar o raio que marca saída, chegada e retorno.
- Sempre dentro de um `Mapa`.

## Quando não usar

- Pra uma área de operação ou proibida: é a `Area`. Área não é cerca (`03-design-system/leis.md`, o vocabulário): área é de operação ou proibida; cerca marca saída, chegada e retorno.
- Pra um local de entrega: é a `Parada`.
- Fora do mapa: a UO é texto, o nome dela (`CD Barreiro`). Onde o rótulo fala da sigla `UO`, ela vem com `Unidade organizacional` na dica e pro leitor de tela (`Sigla` e `comSiglas`, `src/ds/Sigla.jsx`).

## Anatomia

| Parte | Medida | Cor | Linha |
|---|---|---|---|
| A cerca | círculo de r 42 na base (cresce com o zoom: é uma distância), preenchido a 8%, contorno de 1,5 tracejado 5/4 (em px de tela, `usePx`) | preenchimento e contorno em `--muted-foreground` | `:21-24` |
| O marcador | quadrado de 28 (de −14 a 14), raio 8, contorno de 2 | `--muted-foreground`, contorno em `--surface` | `:28` |
| O armazém | o ícone `Warehouse` do Lucide (`ARMAZEM`, `:18`, e o retângulo de 12), em `translate(-8,-8) scale(0.667)` (16 px), traço 2,4, ponta e junta redondas, sem preenchimento | `--surface` | `:29-32` |
| O nome | 12 px, peso 600, Inter, centrado, a 32 abaixo do centro, com o halo da terra (`HALO_DO_NOME`, `:19`: traço de 3,5 em `--map-land`, junta redonda, `paint-order: stroke`) | `nomeCor`, padrão `--foreground` | `:33` |

O marcador é o marcador de lugar do Google: o quadrado na cor da cerca (`#6f5f78`, o cinza-arroxeado do M2), com o armazém e o contorno brancos, 5,9:1 entre o armazém e o quadrado e 5,3:1 entre o quadrado e a terra. O mapa é claro nos dois temas, então é a mesma cor em qualquer tema. Não vai na cor do texto: no mapa claro, o quadrado viraria um bloco preto.

A cerca é neutra: não é ação nem plano, então não usa o lima nem o roxo do previsto (`src/mapa/marcadores.jsx:20`; lei V12, "a cerca da UO é neutra"). No mapa, que é claro nos dois temas (`src/mapa/Mapa.jsx:258`), o `--muted-foreground` é `#6f5f78`.

O marcador não cresce com o zoom (`NoPonto`, `scale(1 / z)`); a cerca cresce, porque é um raio no chão. Afastando, a cerca encolhe até quase o tamanho do marcador; aproximando, ela passa da caixa.

## Props

`Uo({ x, y, nome, cerca = true, raio = 42, aoClicar, rotulo, nomeCor = 'var(--foreground)' })` (`src/mapa/marcadores.jsx:37`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `x`, `y` | número | nenhum | o ponto na base (`M2.geometria.P(lat, lng)`; o `ponto` da UO em `04-dados/mock/base.json`, `uos`) |
| `nome` | texto | nenhum | o nome embaixo (`CD Barreiro`); sem ele, só o quadrado |
| `cerca` | booleano | `true` | desenha a cerca |
| `raio` | número (base) | `42` | o raio da cerca, em px da base (64 por km: 42 é 656 m) |
| `aoClicar` | função | nenhum | com ela, o marcador vira alvo: `data-alvo-do-mapa`, `role="button"`, `tabIndex` 0, `cursor: pointer` |
| `rotulo` | texto | `nome` | o `aria-label`, só com `aoClicar` |
| `nomeCor` | cor CSS | `var(--foreground)` | a cor do nome (nenhuma tela troca) |

As peças de baixo:

- `CercaDaUo({ x, y, raio = 42 })` (`:21`): só a cerca, no ponto da base. Não é obstáculo dos nomes do mapa (o nome de rua pode passar por cima dela).
- `DesenhoDaUo({ nome, nomeCor })` (`:25`): só o marcador e o nome, sem lugar; vai dentro do seu `NoPonto`.
- `ARMAZEM` e `HALO_DO_NOME` (`:18-19`): o caminho do ícone e o halo do nome, que o código do veículo também usa.

## Estados

| Estado | Como fica | Onde |
|---|---|---|
| Repouso, com a cerca | o marcador, o nome e a cerca | Replay, Controle de passagem, Gestão de viagens, Rotas |
| Sem a cerca | só o marcador e o nome | Ao vivo com a camada `Cercas das UOs` desligada (`CamadasDoAoVivo.jsx:84`) |
| Mouse em cima | a dica com o nome (`CD Barreiro`) | Ao vivo (`pecas/marcadores.jsx:23`), Gestão de viagens (`src/telas/T08-gestao-de-viagens/pecas/marcas.jsx:19`), Controle de passagem (`Marcas.jsx:16`) |
| Foco do teclado (Ao vivo) | o anel quadrado de 36, raio 11, em `--primary`, traço 2, só com `:focus-visible` | `.t05-anel`, `pecas/marcadores.jsx:32`, `T05.css:132-133` |
| Foco do teclado (Controle de passagem) | nenhum anel: o `.t07-alvo` tira o contorno do navegador (`outline: none`), e o anel do T07 mora no `.t07-area-de-toque`, que a `UoMarca` não tem | `telas/T07-controle-de-passagem/T07.css:48-50`, `Marcas.jsx:25` |
| Clicada (Ao vivo) | soma todos os ativos da UO à marcação; se já estavam todos marcados, enquadra eles. Só com a UC escolhida | `T05.jsx:383-390` |
| Clicada (Controle de passagem) | põe o ponto da consulta na UO | `telas/T07-controle-de-passagem/pecas/MapaDaConsulta.jsx:82` |

A UO não tem estado de desligada, carregando nem erro.

## Teclado e leitor de tela

- Com `aoClicar`, a `Uo` entra no Tab como `role="button"`, com o `rotulo` (ou o nome) como `aria-label`. O Ao vivo usa `CD Barreiro: mostrar no mapa` (`CamadasDoAoVivo.jsx:85`); o Controle de passagem, `CD Barreiro: marcar o ponto aqui` (`MapaDaConsulta.jsx:82`).
- O SVG do mapa é `aria-hidden="true"` (`src/mapa/Mapa.jsx:264-265`): o Tab chega na UO, mas o papel e o rótulo ficam escondidos do leitor de tela.
- A `Uo` da peça comum não trata o teclado: `Enter` e espaço não clicam (conferido na prévia). As telas que clicam tratam no próprio embrulho (Ao vivo, `tecla`, `pecas/marcadores.jsx:16` e `:26`; Controle de passagem, `Marcas.jsx:19`). Quem construir de novo deve pôr o `onKeyDown`.
- Sem clique, a Gestão de viagens dá à UO `role="img"` com o nome e `tabIndex` 0, pra a dica chegar pelo teclado (`src/telas/T08-gestao-de-viagens/pecas/marcas.jsx:21`). No Replay e nas Rotas a UO não clica nem entra no Tab (`telas/T06-replay/pecas/marcas.jsx:62-69`, `telas/T02-rotas/MapaDaRota.jsx:21`).

## Toque e celular

- O marcador tem 28; o alvo de toque é de 44, sem mudar o desenho: o círculo transparente de r 22 com `pointer: coarse` (`.t05-toque`, `pecas/marcadores.jsx:28`) ou com o `toque` do estado global (`src/telas/T08-gestao-de-viagens/pecas/marcas.jsx:22`), fora do grupo que os nomes medem.
- O Controle de passagem, que clica na UO, não põe o alvo de 44: a `UoMarca` é só o desenho de 28 (`Marcas.jsx:25`).
- O nome não entra no alvo.

## Movimento

- A UO não se move nem pulsa.
- A camada da cerca, no Ao vivo, aparece com opacidade em `--dur-base` (180 ms) e some em `--dur-fast` (120 ms) (`.cam-mapa`, `src/ds/app.css:124-127`).
- O clique que enquadra leva a câmera em `--dur-slow` (220 ms) (`src/mapa/Mapa.jsx:97`).

## O texto

- O nome é o da UO no cadastro, inteiro (`CD Barreiro`, `CD Contagem`), sem a sigla `UO`.
- O rótulo do alvo: o nome, dois-pontos e o que o clique faz, em minúscula (`CD Barreiro: mostrar no mapa`).
- Na legenda do Ao vivo, a cerca é `Cerca da UO`, com a sigla `UO` e `Unidade organizacional` na dica (`comSiglas`, `Legenda.jsx:65`), no grupo `Área`. A miniatura dessa linha é pintada em `--primary` (preenchimento a 12%, contorno de 1,5 tracejado 3/2), enquanto a cerca no mapa é `--muted-foreground`: a legenda não segue a cerca neutra.

## O que fazer e o que não fazer

- Monte a UO sempre com `DesenhoDaUo` (e a `CercaDaUo` quando a tela mostra a cerca). Não troque o ícone nem a cor do quadrado.
- Ponha o nome com o halo da terra: ele precisa ler em cima de rua e de parque.
- Use a cerca neutra. Não pinte a cerca de `--primary` (é ação) nem de `--accent` (é o previsto).
- Desenhe a cerca por baixo da rota. O marcador muda de tela pra tela: no Ao vivo e no Replay, a UO inteira vai antes da rota, então o marcador fica por baixo dela (`CamadasDoAoVivo.jsx:80-93`, `MapaReplay.jsx:310-311`); na Gestão de viagens, a cerca vai primeiro e o marcador depois das paradas, por cima de tudo menos o veículo (`MapaDaViagem.jsx:97` e `:110`).
- Dê teclado e alvo de 44 quando a UO for clicável.

## De onde vem no código

- `src/mapa/marcadores.jsx:13-46`.
- As telas: `telas/T05-ao-vivo/pecas/marcadores.jsx:18-36` e `CamadasDoAoVivo.jsx:80-88`; `telas/T06-replay/pecas/marcas.jsx:61-69`; `telas/T07-controle-de-passagem/pecas/Marcas.jsx:14-28`; `telas/T08-gestao-de-viagens/pecas/marcas.jsx:13-28`; `telas/T02-rotas/MapaDaRota.jsx:19-21`.
- As leis: V12 (a cerca da UO é neutra; o lima é ação, o roxo é o previsto), o vocabulário de `leis.md` (área não é cerca); `09-interacao/mapa.md` (UO: a dica com o nome; no Ao vivo sem nada marcado, marca a UO).
