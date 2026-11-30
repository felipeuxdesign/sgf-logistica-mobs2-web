A rota prevista no mapa: a linha contínua e clara, com a borda em accent e o miolo claro, a rota inteira do cadastro, da UO por todas as paradas e de volta, por baixo do realizado.

`Previsto` é um export de `src/mapa/marcadores.jsx` (linhas 168-171). É a mesma linha no Ao vivo, no Replay, na Gestão de viagens, no episódio de Violações e ocorrências e no assistente das Rotas (lei P2: "é a mesma linha no Replay, na Gestão de viagens e no Ao vivo").

## Quando usar

- Pra o plano de uma rota: o traçado do cadastro (`plano.tracado` da rota em `04-dados/mock/rotas.json`, lido por `tracadoPrevisto`, `src/dados/mock.js`), da UO de saída por todas as paradas e de volta à UO.
- Sempre com o `Realizado` por cima quando a viagem já começou, com a `base` de 6: é a comparação que a torre faz o dia inteiro.
- Sempre dentro de um `Mapa`.

## Quando não usar

- Pra o caminho que o ativo fez: é o `Realizado`, contínuo e forte, na cor do ativo.
- Pra o trecho que o ativo ainda vai fazer no período do Replay: é o `Realizado` com `apagado`.
- Pra a borda de uma área: é a `Area`.
- Nunca em `--primary`: o lima é ação, não rota.

## Anatomia

Duas linhas no mesmo caminho, sem preenchimento, com a ponta e a junta redondas (`src/mapa/marcadores.jsx:170`):

| Parte | Largura (px de tela) | Cor |
|---|---|---|
| A borda, embaixo | 6 | `--accent` (o roxo do M2, `#a35fd6`: o mapa é claro nos dois temas, `src/mapa/Mapa.jsx:258`) |
| O miolo, por cima | 4 | `--accent-miolo` (`#cfb0e7`, o accent a 45% na terra do mapa) |

Sobra 1 px de borda roxa de cada lado do miolo. As larguras não crescem com o zoom (`usePx`). O caminho são os `pontos` em linhas retas (`caminhoReto`), ou o `d` pronto.

Não há tracejado. Rota de carro, pra quem usa mapa, é linha cheia, e o tracejado é trajeto a pé. O previsto é desenhado como as rotas alternativas do Google: contínuo, claro e com a borda mais escura (C-231).

O previsto e o realizado se separam pela claridade e pela largura, e não só pela cor. O miolo do previsto é claro (luminância 0,50); o realizado é escuro (0,17), mais fino e vai por cima. Em preto e branco, e pra quem não distingue as cores, os dois continuam diferentes.

O previsto não tem contorno: é o realizado que ganha o contorno e a base pra ficar por cima.

`--accent` e `--accent-miolo` são só do previsto: "accent é só o previsto" (`CLAUDE.md` da raiz, O que nunca fazer; lei V12).

### Num mapa do Google

Com a `google.maps.Polyline`, o previsto são duas linhas no mesmo caminho: a de baixo com `strokeWeight: 6` em `#A35FD6`, e a de cima com `strokeWeight: 4` em `#CFB0E7`, com o `zIndex` maior. O realizado vai acima das duas, em três linhas: a base de 6 em `#F3F3F5` (a terra do mapa), o contorno de 8 em `#F7F5F8` com `strokeOpacity: 0.55` e a linha de 4 na cor do ativo.

## Props

`Previsto({ d, pontos })` (`src/mapa/marcadores.jsx:168`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `pontos` | `[[x, y], ...]` | nenhum | a linha, em pontos da base (`M2.geometria.P(lat, lng)` em cada ponto do traçado) |
| `d` | texto | nenhum | o caminho SVG pronto, no lugar de `pontos` (a Gestão de viagens e o Replay passam o `d`) |

A peça não tem clique, rótulo nem estado. A largura e a cor não são props: o previsto é um só em toda tela.

## Estados

| Estado | Como fica | Onde |
|---|---|---|
| Sozinho | a rota inteira, contínua e clara | a viagem não iniciada; o assistente das Rotas (`telas/T02-rotas/MapaDaRota.jsx:213`), com o traçado do resultado da sequência (`r014-plano`, `r014-edicao-t02-05` ou `carteira-b-t02-09`, `telas/T02-rotas/dados.js:114-118`; sem traçado, nenhuma linha, `MapaDaRota.jsx:203`) |
| Com o realizado por cima | o realizado cobre o previsto onde o ativo seguiu o plano, sobre uma base opaca de 6 na cor da terra do mapa, que não deixa a borda do previsto aparecer dos dois lados do verde; onde ele saiu do plano, o previsto fica sozinho | Ao vivo (`CamadasDoAoVivo.jsx:90-92`), Gestão de viagens (`MapaDaViagem.jsx:98-101`), episódio (`MapaDoEpisodio.jsx:165-166`), Replay (`MapaReplay.jsx:311-315`) |
| Por baixo do que falta (Replay) | o trecho que o ativo ainda vai fazer, apagado, tem a mesma base: o previsto não aparece através dele | `Realizado` com `apagado`, `src/mapa/marcadores.jsx:172-191` |
| Camada desligada (Replay) | some | a camada `Rota prevista` (`MapaReplay.jsx:311`) |

## Teclado e leitor de tela

- O previsto não é clicável nem focável: "Trecho do rastro e do previsto: nada" (`09-interacao/mapa.md`, O que se clica no mapa). O SVG do mapa é `aria-hidden="true"` (`src/mapa/Mapa.jsx:264-265`).
- O que o previsto diz vem em texto fora do mapa: o km previsto, os horários previstos, o cartão da parada.
- Na legenda do Ao vivo: `Previsto`, com a miniatura da linha (22 × 8, a borda de 6 em `--accent` e o miolo de 4 em `--accent-miolo`), no grupo `Rota` (`telas/T05-ao-vivo/pecas/Legenda.jsx:46`). No Replay, o rótulo da rota (`R-014 · BH Sul · carteira A`) vai na pílula em `--accent-fg` no começo do previsto (`RotuloDaRota`, `telas/T06-replay/pecas/marcas.jsx`).

## Toque e celular

- Nada a tocar. A linha fica com 6 px, e o miolo com 4, em qualquer zoom e em qualquer aparelho.

## Movimento

- O previsto não anima. Com a camada, aparece em `--dur-base` (180 ms) e some em `--dur-fast` (120 ms) (`.cam-mapa`, `src/ds/app.css:124-127`; Ao vivo, `CamadasDoAoVivo.jsx:89`).
- Nada corre na linha.

## O texto

- O nome da linha é `Previsto`, sempre em par com `Realizado` (o km previsto e o realizado, o horário previsto e a chegada).

## O que fazer e o que não fazer

- Desenhe a rota inteira, da UO às paradas e de volta, mesmo com a viagem no meio.
- Ponha o previsto por baixo e o realizado por cima, sempre nessa ordem, com a `base` de 6 no realizado.
- Use o traçado do cadastro, o mesmo em todas as telas.
- Não tracejar nem pontilhar o previsto.
- Não desenhe só o que falta: o desvio que já aconteceu some do mapa (lei P2, o porquê).
- Não use `--accent` nem `--accent-miolo` em outra coisa, nem outra cor no previsto.
- Não faça o previsto clicável.

## De onde vem no código

- `src/mapa/marcadores.jsx:165-171`; o miolo, no token `--accent-miolo` (`03-design-system/tokens.css`).
- O traçado: `src/dados/mock.js:40-43` (`tracadoPrevisto`: o `plano.tracado` da rota, lido em `rotas.json`, `tracados`). O Ao vivo usa o traçado do plano e, sem ele, o `previsto` com o `previsto_retorno` da `rota_marcada` (`telas/T05-ao-vivo/dados.js:143`).
- Os nomes do mapa evitam o previsto nas telas que passam a linha como obstáculo (`obstaculosDaLinha`, `src/mapa/Mapa.jsx:318`): nas Rotas, com a folga de 6 de cada lado (`MapaDaRota.jsx:208-209`); no episódio, de 1 (`MapaDoEpisodio.jsx:146`).
- As telas: `telas/T05-ao-vivo/pecas/CamadasDoAoVivo.jsx:89-93` e `dados.js:139-143`; `telas/T06-replay/pecas/MapaReplay.jsx:311`; `telas/T08-gestao-de-viagens/pecas/MapaDaViagem.jsx:98`; `telas/T09-violacoes-e-ocorrencias/pecas/MapaDoEpisodio.jsx:165`; `telas/T02-rotas/MapaDaRota.jsx:213`.
- As leis: P2 (previsto e realizado), V12 (accent é só o previsto); C-231 (o previsto contínuo e claro); `09-interacao/mapa.md` (o previsto não é clicável).
