# C-219 · O movimento em nove leis, com a saída mais rápida que a entrada

Seção: Movimento (folhas 01 e 21)

## Contexto

O movimento tinha os tokens e seis linhas de tabela. Não dizia de onde cada camada vem, como sai, o que acontece ao interromper, nem cobria abas, grupo que recolhe, arrastar, mapa e desenho. Cada peça seria decidida na hora de codar.

## Decisão

Nove leis (M1 a M9) e uma tabela peça por peça, na folha 21 e em `03-design-system/movimento.md`. O que muda de fato: a saída usa a duração de baixo (o que entra em 180 sai em 120; o que entra em 220 sai em 180) e só apaga, fora o painel, que volta pra borda; o popover anda 4 na direção em que abre; o toast e o modal sobem 8; o gesto interrompe o movimento do ponto em que ele está; o esqueleto não tem brilho; nada entra em fila. Dois tokens novos, `--dur-toast` (4 s) e `--press-scale` (0,97), que já existiam como valor escrito. A folha tem doze amostras que se mexem no tempo de verdade.

## Por quê

Refinado e discreto é o que a torre aguenta o dia inteiro: resposta em 120, nada que quique, nada em laço. Sair mais rápido do que entrar é o que faz a interface parecer leve. Pedido do Felipe em 27/11: "destalhe muito bem em uma folha todo o comportamento de motion do sistema, algo refinado sutil e muito bom".

## Onde aparece

Folha 21 (nova), folha 01 (Movimento) e folha 06 (o ponteiro) · `03-design-system/movimento.md` e `tokens.css`
