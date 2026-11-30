# Responsivo · T06 Replay

O Replay foi pro modelo do M2 em 28/11 (C-223) e só o computador foi redesenhado. **No tablet e no celular não há quadro**: os de antes, com a régua, saíram da pasta. Até o desenho novo, a tela se monta pelas regras gerais (`../responsivo.md`, `10-responsividade/` e a folha 17) e pelo que está aqui (C-227). O que o código decidir a mais fica escrito em `10-responsividade/telas/T06.md`.

## De 1024 pra cima

O arranjo do computador: a barra da UC em cima, o mapa sangrando e o painel de 336 à direita (01/12; o quadro mostra 320), com as três seções separadas pela linha, como no Ao vivo e no Controle de passagem (03/12). Em 1024 o mapa fica com 688. A barra do player e as Camadas ficam por cima do mapa; com menos de 768 de mapa, Camadas nasce recolhido, só com o título, pra não cobrir o trajeto.

## Abaixo de 1024

O mapa em cima, com a barra do player; o painel numa folha de baixo com alça, as três seções uma embaixo da outra, na ordem do computador. Camadas vira botão e abre como folha, com a legenda do tempo parado dentro. O popup do posicionamento, o card Parada, o Editar período e a lista de Ativo sobem como folha, uma por vez (C-132). A marca do Google fica acima da folha.

## Em qualquer largura

- A barra do player não encolhe nem quebra. Desde 02/12 (C-228) ela tem 219 em toda largura (227 em 10×): o rótulo Velocidade virou a dica do chip `1×`.
- Nenhum alvo de toque com menos de 44.
- Nada do mapa fica cortado na borda ou embaixo de um controle (C-22, C-35): ao abrir um cartão, a câmera se ajeita o mínimo.

## O que o código decidiu (29/11/2026)

As larguras exatas de cada troca e o porquê estão em `10-responsividade/telas/T06.md`. Em resumo: a coluna de 336 fica de 1024 pra cima (Camadas nasce recolhido com menos de 768 de mapa: de 1024 a 1103 e de 1200 a 1335); abaixo de 1024, a folha do painel é a folha do celular, com três alturas (baixa, meia e alta), o mapa termina na borda de cima dela, e os controles do mapa viram a coluna do celular e do tablet das outras telas de mapa (o zoom com o Centralizar, Camadas e Tela cheia), com Mapa | Satélite e a legenda dentro da folha de Camadas.
