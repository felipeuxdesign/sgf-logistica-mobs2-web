# C-175 · O controle de tripulações sai mascarado pra quem não tem a permissão

Seção: Relatórios (quadro T12-11)

## Contexto

A spec não tem o relatório e só tem as três permissões de escrita da torre. Rodada de 20/11/2026 (canvas v472).

## Decisão

O Controle de tripulações usa os filtros da aba de origem (C-166), e o endereço de residência só sai no arquivo pra quem tem a permissão de tripulações; pros outros perfis, sai mascarado, como na tela (R13, C-165). O aviso de dado pessoal fica no modal.

## Por quê

O arquivo sai do sistema e circula: a regra do dado pessoal precisa valer nele também, não só na tela.

## Onde aparece

T12-11
