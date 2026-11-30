# C-211 · A barra de rolagem própria, e uma rolagem por área

Seção: Campos, seleção e navegação (folhas 04, 06 e 08)

## Contexto

O canvas tinha 19 quadros do computador em que algo não cabia e nenhum sinal de que rolava: a lista cortava na borda e pronto. Não havia lei de onde rola, nem peça de barra. Em 26/11 o diretor pediu a lei no Logística, pra depois levar pra família.

## Decisão

Cada tela tem uma área que rola por direção, nunca uma dentro da outra (P11), e onde rola a barra aparece (P12). A barra é a do navegador, pintada: trilho de 12 no respiro da direita da área que rola, polegar de 8 a 2 da borda, redondo, nunca menor que 32, em input no repouso e em muted-foreground com o mouse em cima e no arrasto; sem setas e sem trilho pintado. Ela fica no que anda: na borda da janela quando a página inteira rola (Log, Indicadores, Parâmetros), dentro da peça quando só ela rola (o cartão da lista das Áreas, o painel ao lado do mapa, a coluna da sequência, a lista de escolha, o corpo do modal). O trilho tem a altura do que rola: começa embaixo do que fica preso em cima. Com modal aberto, a página de trás não rola e a barra dela fica por baixo do véu. No tablet e no celular de toque não se desenha barra: o sistema mostra a dele no gesto, e o corte avisa.

## Por quê

A torre usa mouse e monitor grande, e no Windows a barra padrão é larga e clara, estranha num sistema escuro. SAP, Elastic, Radix e Grafana pintam a do navegador em vez de trocar por uma peça de script: a roda, o teclado e o toque continuam os do navegador. Escolhida a barra A (fina, sem trilho) no Piloto 18; a B (com trilho pintado) ficou no descarte. Felipe, 26/11: "acha bom o sistema ter uma barra prorpia? eu acho elgal". E, em 27/11, sobre a lista das Áreas: "jurei q era dentro da tabela": a barra na borda da janela com só a tabela andando lia errado, e virou a regra de ficar no que anda.

## Onde aparece

Computador: T01-03, T01-09, T01-10, T02-02 a T02-05, T02-09, T04-07, T04-10, T04-19, T05-09 a T05-11, T06-07, T07-04, T11-00 a T11-07, T13-05, T13-07 e T13-08 · folhas 04 (Onde rola), 06 (P11 e P12) e 08 (Barra de rolagem)
