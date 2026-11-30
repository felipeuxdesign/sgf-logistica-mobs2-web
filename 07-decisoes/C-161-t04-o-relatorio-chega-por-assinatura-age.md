# C-161 · O relatório chega por assinatura agendada, com escopo, frequência e dono

Seção: Parâmetros e Envio de relatórios (quadros T04-12 e T04-13)

## Contexto

A spec não fala de assinatura nem de envio agendado de relatório: só do envio de alerta por WhatsApp e e-mail. Rodada de 20/11/2026 (canvas v472).

## Decisão

Cada assinatura é um relatório (qualquer um dos 13) com o escopo, a frequência (diária, semanal ou mensal), o dia, o horário, o formato e os destinatários; o período de cada envio sai da frequência. O escopo usa os filtros do próprio relatório (os do modal de exportar, sem data, hora e formato), e cada pessoa só recebe o que o perfil dela vê (R11). Quem cria é o dono da assinatura e é quem é avisado quando o envio falha. A linha mostra o último envio e a situação.

## Por quê

O relatório que a gestão lê toda semana chega sem ninguém entrar na plataforma (T04-12; o T11-05 diz o mesmo). Usar os filtros do relatório evita uma segunda forma de recortar o mesmo dado, e o dono responde pela assinatura que criou.

## Onde aparece

T04-12, T04-13, T04-16
