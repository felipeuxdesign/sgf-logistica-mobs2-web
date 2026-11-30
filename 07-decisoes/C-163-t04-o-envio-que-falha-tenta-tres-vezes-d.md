# C-163 · O envio que falha tenta três vezes, de 15 em 15 min, avisa o dono e pode ser reenviado

Seção: Parâmetros e Envio de relatórios (quadros T04-12, T04-14 e T04-15)

## Contexto

A spec só diz que o histórico mostra falha e bloqueio; o e-mail do alerta reenvia em 5 min, até 3 vezes. Rodada de 20/11/2026 (canvas v472).

## Decisão

O envio de relatório que falha tenta três vezes, com 15 minutos entre elas. Depois da terceira, a linha fica marcada em vermelho, o aviso entra no topo da aba e o dono é avisado (R12). O histórico de cada assinatura guarda entregue, falhou e bloqueado; no bloqueado, o arquivo vai pro dono. O Reenviar agora, no histórico, gera o relatório de novo com o mesmo escopo e manda aos mesmos destinatários, e o toast confirma que entrou na fila (R13).

## Por quê

O relatório é um arquivo pesado e de período: 15 minutos dão tempo de a caixa cheia ou o servidor voltar, sem lotar a fila; os 5 minutos do alerta são pra quem precisa agir já. O aviso no topo e o dono avisado fazem a falha não passar calada.

## Onde aparece

T04-12, T04-14, T04-15
