# C-164 · Os locais salvos são da UO, com raio e tipo, e se importam em lote

Seção: Controle de passagem (folha 13, Local salvo e dado pessoal; quadros T07-07 a T07-09)

## Contexto

A spec diz só "local cadastrado". O protótipo do PM tinha um select com as cercas da UO e as áreas, sem gestão. Rodada de 20/11/2026 (canvas v472).

## Decisão

O local que a operação consulta sempre vira local salvo da UO: nome, tipo (ponto de operação, apoio e abastecimento, cliente, residência de colaborador), endereço, raio próprio e situação. A consulta usa o local salvo pelo Ou usar local salvo (T07-07); o Gerenciar locais salvos abre todos num modal, com editar e excluir (T07-08), e o Importar locais traz em lote por planilha, com a validação da folha 14 (T07-09). A Passagem no local dos Relatórios lista os mesmos locais (C-174). Se os locais são da UO ou de cada usuário é decisão em aberto, com o marcador âmbar no canvas (que não entra no app, lei P9); até fechar, valem pra UO inteira (R11).

## Por quê

O lugar que se consulta sempre precisa de dono e de raio, e uma lista da UO serve pra torre toda e pro relatório. Cerca e área já têm o lugar delas; misturar as três num select confundia o que é alerta com o que é consulta.

## Onde aparece

T07-07, T07-08, T07-09, T07-13 · T12-09
