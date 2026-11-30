# C-218 · Os casos de volume do mock

Seção: Dados (04-dados)

## Contexto

O mock do dia cabe quase todo numa tela: 6 áreas, 18 motivos, 10 ativos, o Log de ontem e hoje. Não dava pra ver onde a lista rola nem onde pagina, e o protótipo nunca passaria de uma página.

## Decisão

Quatro casos somam itens ao mesmo dia, em `04-dados/mock/volume.json`: a UC com 18 áreas (T01-09 e T01-10), os Motivos com 26 (T04-19 e T04-20), a frota de 24 ativos (T05-09 a T05-11) e o Log de 90 dias, com 193 alterações em dez páginas (T13-07 e T13-08). Cada caso diz o que soma e o que não muda. Abrem pelo `?ref=` e pelo palco; sem o caso ligado, a tela mostra o mock do dia. As outras telas de lista (Rotas, Programação, Gestão de viagens, Violações, Registros) não ganham quadro de volume: o componente da tabela é o mesmo, e a regra e a peça já cobrem.

## Por quê

O número de exemplo tem de morar no mock, com nome, pra não virar número inventado na tela. Os itens novos são neutros (áreas sem evento hoje, ativos parados no pátio, alterações de antes da semana), então nenhuma outra tela muda. Felipe, 27/11: "e interessante ver telas com menos itens tbm mas e bmo ver com varios pra deixar tudo coberto ja".

## Onde aparece

`04-dados/mock/volume.json` · os 9 quadros novos do computador
