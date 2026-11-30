# C-226 · Os controles do mapa do Replay são os do M2

Seção: Mapa (folhas 11 e 12) · T06

## Contexto

Em toda tela com mapa o zoom e o Centralizar ficam em cima à direita, com Camadas e Legenda como botões (folha 11). O Replay no modelo do M2 arruma diferente.

## Decisão

Só no Replay: Camadas fica em cima à direita, sempre aberto, com chaves no lugar das caixas; Tela cheia no canto de cima; Centralizar e o zoom embaixo à direita; Mapa | Satélite num botão ao lado do zoom; e a legenda do tempo parado numa barra no pé, quando a camada está ligada. É exceção nomeada: as outras telas seguem a folha 11. As folhas 11, 12, 19 e 20 ainda mostram o Replay de antes nos exemplos; pro Replay e pro Controle de passagem vale o quadro da tela.

## Por quê

Felipe, 28/11: o piloto fica porque replicou o M2, e o que o M2 não tem não entra.

## Onde aparece

T06-00 a T06-10

## Revista em 01/12/2026 (piloto 33)

O Ao vivo passa a usar os mesmos controles do Replay, numa peça só (`06-prototipo/app/src/mapa/ControlesDoMapa.jsx`): o cartão Camadas em cima à direita, a 62 da borda, que no Ao vivo recolhe e abre no lugar; o Mapa | Satélite no pé, a 62 e a 40 do pé; o Centralizar e o zoom na borda; e, no celular, a coluna com o Mais, o Menos e a Mira e a folha de Camadas com o Mapa | Satélite em cima. O botão do Painel do CD fica ao lado de Camadas, a 16 (C-04), e a Legenda ao lado do Mapa | Satélite. Tudo tem 38 de altura, o player do Replay e da Gestão de viagens também (era 44). Direção do Felipe: "a parte de camadas tem que ser igual à do Replay, não pode divergir"; "tem que ser tudo do mesmo tamanho pra ficar bonito e arrumado". A folha 11 mostra o Ao vivo nesse modelo; a 12, a 19 e a 20 seguem com o Replay de antes nos exemplos, e vale o quadro.

Onde aparece agora: T05-00 a T05-12 nos três aparelhos, T06-00 a T06-12, e o player da Gestão de viagens (T08-00, 01, 03 a 07, 11 e 12).

## Revista em 02/12/2026 (C-228)

O arranjo fica. O zoom é o `ZoomDoMapa` em todo mapa (as Áreas, as Rotas, o Controle de passagem e a Gestão de viagens também), com o mais, o menos e a mira, e o botão de 38 (Centralizar, Tela cheia, Camadas, Painel do CD) é uma peça só, o `BotaoDoMapa`, com o hover e o alvo de toque que o do Replay não tinha. A Gestão de viagens ganhou a mira do Centralizar no zoom.

## Revista em 03/12/2026

Recolhido, o cartão Camadas fica do tamanho do título (`CAMADAS` e a seta, uns 111 por 38), como a Legenda do Ao vivo; aberto, segue com 224. Preso pela direita, ele cresce pra esquerda ao abrir, e a seta fica no lugar. A conta de quando a faixa de cima do Ao vivo cabe segue com os 224, então o cartão aberto nunca cobre a contagem. Pergunta do Felipe: "vc acha que o componente camadas reduzido tem que ficar grande assim mesmo? fica estético?". Com os 224 do aberto, sobravam uns 115 de vidro vazio, e a caixa larga com a seta na ponta parecia um campo de escolha; no Google Maps, Camadas fechado é um quadrado de 79, e no Apple Maps, um botão de 36. Os quadros do Ao vivo no computador e no tablet mostram o recolhido com 224: vale o código (`06-prototipo/app/src/ds/extras.css:387-390`).
