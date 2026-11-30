# C-169 · A velocidade volta à web nos eventos de condução e no histórico de rastreio

Seção: Indicadores operacionais e Relatórios (quadros T11-07, T12-07 e T12-08)

## Contexto

A spec diz que a velocidade saiu das Violações (foi pro Analytics do M2) e que o controle de velocidade pela via saiu da web. O serviço de limite da via estava aberto na spec e era só do app. Rodada de 20/11/2026 (canvas v472).

## Decisão

O evento de velocidade e o limite da via aparecem nos Eventos de condução (T11-07, cada evento com a velocidade e o limite) e no Histórico de rastreio (T12-07 e T12-08, com o limite da via em destaque quando a velocidade passa dele). Não volta como violação nem como alerta: é dado de análise, sem tratativa. A origem e a vigência do limite seguem a regra da spec e ficam em aberto, como antes.

## Por quê

Os relatórios de condução e de rastreio que a operação pede pra prestar contas trazem a velocidade; tirar dela deixaria os eventos de condução sem o principal deles. Mantê-la fora das Violações preserva o que a spec decidiu: a torre não trata excesso de velocidade um a um.

## Onde aparece

T11-05 a T11-07 · T12-07, T12-08
