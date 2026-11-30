# C-220 · Tudo o que aparece num quadro responde

Seção: Construção (09-interacao)

## Contexto

O canvas desenha o chip fechado, o ⋯ fechado e o cabeçalho com a seta, mas não cada um aberto em cada tela. Um protótipo que só constrói o que está desenhado teria filtro que não abre.

## Decisão

Todo controle que aparece em algum quadro faz alguma coisa. O que não foi desenhado aberto se monta com a peça do design system (o popover do chip, a lista de escolha, o menu de ações, o calendário) e com o dado do mock, pela regra de `09-interacao/`: as opções de um filtro são os valores que a coluna dele mostra, com o mesmo texto. Sem resposta na ficha, na folha e no mock, a construção decide pela usabilidade, escreve em `09-interacao/decisoes.md` e segue. A conferência clica em todo controle, e o número de controles mortos tem de ser zero.

## Por quê

O PM e o cliente testam clicando em tudo; um chip morto derruba a confiança no resto. As peças abertas já estão desenhadas uma vez no design system, então não falta desenho, falta dizer qual peça e qual dado. Felipe, 27/11: "O sistema precisa responder a cada interação".

## Onde aparece

`09-interacao/` · todas as telas
