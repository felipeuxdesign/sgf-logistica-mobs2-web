# As larguras da conferência

Toda tela é fotografada e medida em cada tamanho abaixo: na semente, e em cada momento e estado com quadro que muda o arranjo (modal, painel aberto, folha, lista cheia). As fotos vão pra `prova/`.

## Os tamanhos

| Largura × altura | O que é | Tem quadro |
|---|---|---|
| 320 × 568 | o menor celular | não |
| 360 × 800 | o celular Android mais comum | não |
| 390 × 844 | o celular do canvas | sim |
| 430 × 932 | celular grande | não |
| 844 × 390 | celular deitado | não |
| 600 × 960 | tablet pequeno em pé | não |
| 768 × 1024 | tablet em pé | não |
| 1024 × 768 | o tablet do canvas, deitado | sim |
| 1180 × 820 | tablet grande deitado | não |
| 1280 × 720 | notebook pequeno, e o 1920 em 150% | não |
| 1366 × 768 | o notebook mais comum | não |
| 1440 × 1024 | o computador do canvas | sim |
| 1536 × 864 | o 1920 em 125% | não |
| 1920 × 1080 | o monitor da torre | não |
| 2560 × 1440 | monitor grande, o teto | não |

## A varredura contínua

Além dos tamanhos fixos, cada tela é medida de 320 a 2560 de largura, de 16 em 16, na altura de 900, só com as contas (sem foto): a página não rola de lado, nenhum texto cortado sem reticências, nenhuma peça por cima de outra. É ela que acha a largura esquisita em que duas peças se encostam.

## O que reprova

- página rolando de lado;
- texto cortado no meio de um bloco, ou por cima de outro;
- ponto do mapa cortado na borda ou meio embaixo de um controle;
- popover, lista, modal ou folha passando da janela;
- alvo de toque menor que 44 com `pointer: coarse`;
- controle que existe no computador e some nos outros sem a folha 17 dizer;
- foto de um dos três tamanhos do canvas diferente do quadro, além do antisserrilhado.

## Como abrir

No protótipo, o Formato do palco (`06-prototipo/palco.md`) mostra qualquer largura: Tablet, Celular, e Livre, com a alça e os atalhos. Nos testes, o Playwright abre cada tamanho com `?aviso=0`.
