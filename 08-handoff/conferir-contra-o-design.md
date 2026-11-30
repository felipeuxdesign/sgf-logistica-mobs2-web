# Conferir contra o design

Como provar que a tela construída é a do desenho. É a mesma régua que exportou os quadros do canvas pra esta pasta.

## O gabarito

- Os PNG de `02-telas/TNN/quadros/desktop/png/`, `tablet/png/` e `celular/png/`: 399 quadros, 164 no computador (1440 × 1024), 117 no tablet (1024 × 768 deitado) e 118 no celular (390 × 844), com o mesmo nome nos aparelhos em que existem. Os 20 estados do filtro que falta e os 9 quadros de volume só existem no computador (no tablet e no celular valem pela regra, folha 17, seção 5), e o Replay só tem quadro no computador (C-227). Os 83 quadros promovidos em 30/11 são o protótipo fotografado no tamanho do quadro (campo `mudou_em_30_11`). A lista inteira, com a conferência de cada um contra o canvas, está em `02-telas/quadros.json`.
- O que muda em cada tamanho está no `responsivo.md` de cada tela; as regras gerais, em `02-telas/responsivo.md`, em `10-responsividade/` e na folha 17.
- Os documentos impressos seguem a folha 18; as amostras de download e de importação estão em `06-prototipo/amostras/`.
- O claro não tem quadro próprio: sai dos tokens. No protótipo ele liga no menu da conta ou com `?tema=claro`. Com ele ligado, o mapa da folha 19 e as telas da folha 20 têm de sair iguais aos da folha (o Replay da 20 é o de antes: vale o quadro da T06), e o resto se confere no olho, tela por tela. Ao trocar a cor do quadro pelo token, o papel decide (`03-design-system/notas-de-construcao.md`, O claro).

## Como montar a referência

- No protótipo, `?ref=` abre a tela montada no ponto da referência, com o dado do caso, nos três aparelhos: `/ao-vivo?ref=T05-07` (`06-prototipo/prototipo.md`, P-04); com o mapa no enquadre do quadro (P-23). Sem `?ref=`, a tela abre na semente dela. Pra fotografar, use sempre `?aviso=0` e o palco fechado: o aviso e o palco não são do sistema (`06-prototipo/palco.md`).
- No produto, monte a tela com o dado do caso (`04-dados/mock/`) e a hora do mock (17/09/2026, 11:20).

## A régua

Compare o print da tela com o PNG, pixel a pixel, no tamanho do aparelho:

- diferença de até 48 em 255 é antisserrilhado de fonte e de curva, e passa;
- mais de 8 pixels acima disso, ou qualquer pixel acima de 96, é diferença de verdade: conserte, ou nomeie o desvio no `CHANGELOG.md`, com o porquê.

## Os tamanhos

- Entre os quadros vale a faixa de largura de `02-telas/responsivo.md`; a prova no código é o print de cada tela, nos estados dos quadros, nos 15 tamanhos de `10-responsividade/larguras.md` (de 320 × 568 a 2560 × 1440), e a varredura de 320 a 2560, de 16 em 16, sem foto.
- Em 1366 nenhuma tabela rola pro lado (P8), e nenhuma página rola pro lado em 1366, 1024, 768 e 390.
- Toque de 44 por `pointer: coarse`, em qualquer largura, sem mudar o desenho (C-29).

## O que o desenho já passou, e o código tem de manter

As conferências do canvas rodam em todo quadro e hoje dão zero:

- nenhum texto cortado na borda do quadro ou de uma caixa, fora das tabelas que rolam de propósito;
- nenhum nome de mapa cortado pela borda;
- nenhum veículo, parada, UO (com a cerca) ou chip cortado na borda do mapa ou meio embaixo de um controle (zoom, camadas, contagem, legenda, player); o que não cabe sai inteiro;
- no celular, uma folha por vez: a que sobe por cima do painel cobre ele inteiro, e a que pede escolha vem com véu (C-132);
- a sidebar na linha de 22: os rótulos, o nome da empresa, os ícones dos itens e o avatar começam em 22, e o conteúdo dos itens e as duas setas terminam em 211 (243 na gaveta); a barrinha só no escolhido; a logo no pixel inteiro (72, e 88 na gaveta) e com o centro na altura do título (folha 04, A sidebar em números);
- o mapa com canto, dentro da página, com a borda dos cartões, que não passa por cima do véu (C-217); o sangrado, sem canto e sem borda (folha 12);
- o rodapé da lista embaixo do cartão, a 16, com 32 de altura, e a página de 20 igual em todo tamanho e zoom (C-154, C-213);
- a barra de rolagem no que anda, com o trilho de 12, o polegar de 8 a 2 da borda e o conteúdo a 4 ou mais do trilho (C-211, C-216);
- o marcador âmbar das decisões em aberto, que está em oito quadros, não entra no app (lei P9): é diferença aceita contra o png;
- nos documentos, o texto dentro da célula e da página, sem reticência;
- nenhum travessão (U+2014), em tela ou documento.

No código, varra também: cor, tamanho, espaço, duração ou sombra fora dos tokens; texto cortado onde o quadro não corta; tocável sem nome acessível; controle que aparece e não faz nada (C-220); movimento fora da tabela de `03-design-system/movimento.md`.

## O gate do mock

Da raiz, `node 04-dados/gate/gate.mjs`. Confere que os 17 arquivos abrem, as referências contra o cadastro (com as áreas e os ativos que os casos de volume somam), cada estado do inventário com caso (e o T04-18, que não tem quadro), os quatro casos de volume, os números-âncora, o tempo (a programação, as viagens e o Log em mais de um dia) e as amostras de download. Reprovou, sai com código 1.
