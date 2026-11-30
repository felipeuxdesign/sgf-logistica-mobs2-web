O caminho que o ativo fez no mapa: a linha contínua na cor do ativo, sobre um contorno claro, na cor do fundo, por cima do previsto, da saída da UO até o instante.

`Realizado` é um export de `src/mapa/marcadores.jsx` (linhas 172-191). É a mesma linha no Ao vivo, na Gestão de viagens, no episódio de Violações e ocorrências, no Replay (na cor da série do ativo, com o que falta apagado) e no Controle de passagem (o trajeto do ativo perto do ponto, mais fino).

## Quando usar

- Pra o percorrido de uma viagem: da saída da UO até o instante, numa linha só. O trecho até a 1ª entrega (km ocioso) é realizado como o resto, sólido: pontilhado, parece que o veículo não andou ali (`juntaTrechos`, `src/mapa/geometria.js:86-92`).
- Pra o trajeto de cada ativo no Replay e no Controle de passagem, na cor da série.
- Sempre por cima do `Previsto`, e dentro de um `Mapa`.

## Quando não usar

- Pra o plano: é o `Previsto`, contínuo e claro, em accent.
- Pra o rastro de posições soltas: são as rodelas do posicionamento (`DesenhoDaRodela`).
- Nunca em `--primary`: o lima é ação; o caminho executado vai na cor do ativo (lei V12).

## Anatomia

Duas linhas no mesmo caminho, sem preenchimento, ponta e junta redondas (`src/mapa/marcadores.jsx:178-183`):

| Parte | Largura (px de tela) | Cor |
|---|---|---|
| O contorno | `contorno`, ou o dobro da `largura` (8) | `--background`, opacidade 0,55 |
| A linha | `largura` (4) | `cor`, padrão `--realizado` |

Com `base` ou `apagado` (`src/mapa/marcadores.jsx:185-190`), três camadas: a base opaca em `--map-land` (o chão do mapa), e por cima o contorno e a linha. A base tem a largura de `base`; sem ela, o apagado leva a base na largura da linha. Por cima do previsto, a base vai com 6, a largura do previsto: o contorno a 55% é translúcido, e sem a base a borda roxa do previsto aparece dos dois lados do verde, como um fio lilás. O realizado sempre cobre o previsto. No apagado, o contorno e a linha ficam dentro do `g.realizado-apagado`, a 40% (`src/ds/extras.css:369`).

As larguras não crescem com o zoom (`usePx`).

### A cor do ativo

| Onde | Cor | Valor escuro | Valor claro |
|---|---|---|---|
| Ao vivo, Gestão de viagens, episódio | `--realizado` (o verde, o mesmo da `--series-1` e do veículo com a ignição ligada) | `#2fcf74` | `#158448` |
| Replay e Controle de passagem | a série do ativo (`--series-1` a `--series-5`): no Replay, o ativo novo leva a primeira série que ninguém usa e, com as cinco em uso, repete pela ordem de entrada (`proximaSerie`, `telas/T06-replay/dados.js:304-308`); no Controle de passagem, a série vem do mock (`passagem.json`) | `#2fcf74`, `#f472b6`, `#d6b38a`, `#e4dbec`, `#2dd4bf` | `#158448`, `#be185d`, `#92400e`, `#6f5f78`, `#0f766e` |
| O contorno | `--background` a 55% | `#1a0f20` | `#f7f5f8` |

O mapa é claro nos dois temas (o `.map` leva `data-tema="claro"`), então no mapa valem os valores do claro: o realizado em `#158448` sobre o contorno `#f7f5f8`.

O teal fica por último nas séries, longe do verde do primeiro (`tokens.css:61`). A série nunca repete a cor do tempo parado nem a do previsto (C-225).

## Props

`Realizado({ d, pontos, cor = 'var(--realizado)', largura = 4, contorno = null, apagado = false, base = null })` (`src/mapa/marcadores.jsx:175`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `pontos` | `[[x, y], ...]` | nenhum | a linha, em pontos da base, em retas (`caminhoReto`) |
| `d` | texto | nenhum | o caminho SVG pronto, no lugar de `pontos` |
| `cor` | cor CSS | `var(--realizado)` | a cor do ativo; no Replay, a série |
| `largura` | número | `4` | a largura da linha |
| `contorno` | número | `null` (o dobro da `largura`) | a largura do contorno |
| `apagado` | booleano | `false` | o trecho que ainda vai ser feito no período (Replay): a 40%, sobre a base opaca |
| `base` | número | `null` (a largura da linha no apagado; sem base fora dele) | a largura da base opaca em `--map-land` por baixo; `6` sempre que o realizado passa por cima do previsto |

A peça não tem clique, rótulo nem estado de interação.

## Estados

| Estado | Como fica | Onde |
|---|---|---|
| Percorrido | 4 na cor do ativo sobre o contorno de 8 e a base de 6, por cima do previsto | Ao vivo (`CamadasDoAoVivo.jsx:92`), Gestão de viagens (`MapaDaViagem.jsx:101`), episódio (`MapaDoEpisodio.jsx:166`) |
| Na cor da série | o mesmo, em `--series-N` | Replay (`MapaReplay.jsx:315`) |
| O que falta (apagado) | a 40%, com a base em `--map-land` | Replay, o resto do trajeto do período (`MapaReplay.jsx:314`, `g.t06-falta`) |
| Trajeto (Controle de passagem) | 3,5 sobre 7,5, na série | `Trajeto`, `telas/T07-controle-de-passagem/pecas/Marcas.jsx:31-33` |
| Trecho da passagem aberta (Controle de passagem) | 4,5 sobre 8,5, na série do ativo; os outros trajetos ficam num grupo a 30% (`opacity="0.3"`) | `telas/T07-controle-de-passagem/pecas/MapaDaConsulta.jsx:83-86` |
| Crescendo (Replay e Gestão de viagens) | o percorrido cresce com o player, até o instante | `percorrido`, `MapaDaViagem.jsx:101` |

## Teclado e leitor de tela

- O realizado não é clicável nem focável: "Trecho do rastro e do previsto: nada" (`09-interacao/mapa.md`). O SVG do mapa é `aria-hidden="true"` (`src/mapa/Mapa.jsx:264-265`).
- O que ele diz vem em texto fora do mapa: o km realizado, a chegada em cada parada, o cartão.
- Na legenda do Ao vivo: `Realizado`, a linha contínua em `--realizado`, 4, no grupo `Rota` (`telas/T05-ao-vivo/pecas/Legenda.jsx:48`). A legenda não tem linha à parte pro trecho ocioso: ele é realizado, como o resto.

## Toque e celular

- Nada a tocar. A linha fica com 4 px (e o contorno com 8) em qualquer zoom e aparelho.

## Movimento

- No Ao vivo, o realizado não anima: só o veículo desliza (lei M7).
- No Replay e na Gestão de viagens, o percorrido cresce com o player, sem animação própria: é o tempo do replay (`movimento.md`, Player do Replay).
- Com a camada, aparece em `--dur-base` e some em `--dur-fast` (`.cam-mapa`, `src/ds/app.css:124-127`).

## O texto

- O nome da linha é `Realizado`, sempre em par com `Previsto`.

## O que fazer e o que não fazer

- Ponha o realizado sempre por cima do previsto, com a `base` de 6: onde o ativo seguiu o plano, ele cobre o previsto; onde saiu, o previsto fica sozinho e o desvio aparece.
- Junte o trecho até a 1ª entrega e o resto numa linha só (`juntaTrechos`).
- Use a cor do ativo: o verde nas telas de uma viagem, a série no Replay e no Controle de passagem.
- No Replay, desenhe o que falta com `apagado`, antes (por baixo) do percorrido.
- Não use o lima nem o accent no realizado. Não pontilhe o realizado.
- Não faça o realizado clicável.

## De onde vem no código

- `src/mapa/marcadores.jsx:165-191` e `src/ds/extras.css:368-369`.
- `src/mapa/geometria.js:86-92` (`juntaTrechos`).
- As telas: `telas/T05-ao-vivo/pecas/CamadasDoAoVivo.jsx:89-93`; `telas/T06-replay/pecas/MapaReplay.jsx:312-316`; `telas/T07-controle-de-passagem/pecas/Marcas.jsx:30-33`; `telas/T08-gestao-de-viagens/pecas/MapaDaViagem.jsx:99-101`; `telas/T09-violacoes-e-ocorrencias/pecas/MapaDoEpisodio.jsx:166`.
- As leis: P2 (o realizado contínuo na cor do ativo, por cima do previsto), V12 (o caminho executado não é o lima); C-231 (a base sobre o previsto contínuo); C-223 (o Replay: o trecho percorrido cheio cresce, o resto apagado) e C-225 (as séries); `09-interacao/mapa.md`.
