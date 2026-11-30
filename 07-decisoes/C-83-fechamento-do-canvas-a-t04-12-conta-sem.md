# C-83 · A T04-18 (conta sem o WhatsApp ativado) fica sem quadro, nos três aparelhos

Seção: Fechamento do canvas (16/10, noite)

## Contexto

Fechamento do canvas (16/10, noite). Revista em 23/11/2026: o estado era o T04-12; com a aba Envio de relatórios (rodada de 20/11), o T04-12 passou a ser a consulta dessa aba, e o estado sem quadro virou T04-18. O nome do arquivo continua o de antes, pra não quebrar os links.

## Decisão

A T04-18 (conta sem o WhatsApp ativado) fica sem quadro, nos três aparelhos: é a aba da T04-07 com outro dado, e só o conteúdo muda (o cartão do canal diz Não ativado, a coluna WhatsApp com opt-in fica com meia-risca, o histórico mostra os mesmos alertas por e-mail). A regra está na ficha da T04, e o protótipo monta o estado pelo caso do mock. O canal apagado da Nova área continua na folha 15 (Envio de alertas). No protótipo, o estado abre por `?ref=T04-18` (o caso `conta-sem-whatsapp-ativado`)

## Por quê

No web, estado só ganha quadro quando muda a tela inteira; e o canvas corta o board em 8000: com o 13º quadro a T04 pedia 8916 e aparecia cortada, com rolagem (17/10)

## Onde aparece

T04-07 · T04-18
