# C-222 · O responsivo vale de 320 a 2560, não só nos três quadros

Seção: Tablet e celular (folhas 04, 05 e 17)

## Contexto

O canvas desenha três tamanhos. Entre eles e fora deles, a regra existia em `02-telas/responsivo.md`, mas a conferência só olhava os tamanhos de uma lista.

## Decisão

Em qualquer largura de 320 a 2560, e altura a partir de 480, a tela está inteira: nada cortado, nada sobreposto, a página sem rolar de lado. Entre dois quadros vale o arranjo de baixo até caber o de cima. A conferência fotografa 15 tamanhos e varre de 16 em 16 a largura inteira. O que o desenho não mostra (a largura exata em que cada tela troca, o pior caso de texto, girar o aparelho) fica escrito pelo Code em `10-responsividade/`.

## Por quê

A torre usa de notebook de 1366 a monitor de 2560, e o gestor abre no celular. O desenho não consegue mostrar cada largura; o código consegue, e tem de deixar escrito pra o dev. Felipe, 27/11: "peça para o code fazer um responsivo impecavel tambem [...] que seja um responsivo para qualquer tamanho de tela".

## Onde aparece

`10-responsividade/` · todas as telas
