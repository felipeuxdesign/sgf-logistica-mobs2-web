# C-174 · A Passagem no local escolhe o local salvo da UO pelo nome

Seção: Relatórios (quadro T12-09)

## Contexto

A spec não diz de quem é o local. O protótipo do PM listava os favoritos do usuário, com a UO opcional. Rodada de 20/11/2026 (canvas v472).

## Decisão

No modal da Passagem no local, a UO é obrigatória e o local é escolhido pelo nome, numa lista com os locais salvos daquela UO (os mesmos do Controle de passagem, C-164), com o tipo e o raio; o raio vem com o local. Sem local, o Exportar fica bloqueado e diz o que falta (R12). Trocar a UO esvazia o local. Aberto pela consulta do Controle de passagem, o modal vem com o local, o raio e o período aplicados nela (R8 da T07).

## Por quê

O relatório usa o mesmo cadastro da consulta: o local que a torre salvou serve pro relatório sem digitar coordenada. O local é da UO, então a UO vem antes.

## Onde aparece

T12-09 · T07-03 (Exportar)
