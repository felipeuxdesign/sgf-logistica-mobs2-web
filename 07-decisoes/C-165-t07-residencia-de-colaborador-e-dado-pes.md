# C-165 · Residência de colaborador é dado pessoal: aviso de finalidade e endereço mascarado

Seção: Controle de passagem e Relatórios (folha 13, Local salvo e dado pessoal; quadros T07-07, T07-08, T07-13 e T12-11)

## Contexto

A spec não fala de residência como local de consulta; só cita a residência do condutor na roteirização (sugestão de motorista). Rodada de 20/11/2026 (canvas v472).

## Decisão

A residência de colaborador é um tipo de local salvo, ligado à matrícula. Onde ela aparece, o aviso diz a finalidade (controle de jornada e de desvio de rota). O endereço só aparece pra quem tem a permissão de tripulações, uma permissão nova, de leitura; pros outros perfis fica mascarado, com o cadeado e o porquê, e a consulta entra no Log (R12). O relatório de tripulações sai mascarado do mesmo jeito (C-175).

## Por quê

É dado pessoal: precisa de finalidade dita e de acesso restrito, e quem consulta deixa rastro. A permissão de ler tripulações não dá nenhum poder de escrita, por isso fica separada das três de escrita da torre.

## Onde aparece

T07-07, T07-08, T07-13 · T12-11
