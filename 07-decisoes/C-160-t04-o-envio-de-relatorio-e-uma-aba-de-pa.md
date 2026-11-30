# C-160 · O envio de relatório é uma aba de Parâmetros, do administrador

Seção: Parâmetros e Envio de relatórios (folhas 09, 10 e 13; quadros T04-12 a T04-16)

## Contexto

A spec do PM (D-18 e `web-telas.md`) dá cinco abas a Parâmetros, e os Relatórios só exportam na hora: o cartão abre o modal e o arquivo baixa. Na rodada de 20/11 o canvas desenhou o relatório que chega sozinho por e-mail, e ele precisava de um lugar. Rodada de 20/11/2026 (canvas v472).

## Decisão

O envio de relatório mora numa sexta aba de Parâmetros, Envio de relatórios, entre Notificações e Identidade e acesso, com o dono administrador na linha das abas (C-12). A aba lista as assinaturas, uma por linha, e é ali que se cria, edita, exclui e reenvia. Os Relatórios continuam sendo a exportação na hora; o Enviar por e-mail da T07 e da T11 leva pra Nova assinatura (T04-13), já com o relatório e o escopo da aba.

## Por quê

É configuração da conta, como as Notificações: canal, quem recebe, permissão e horário. Pôr a assinatura dentro do cartão do relatório misturaria a exportação de agora com uma regra que vale todo dia, e a torre que exporta não é quem cuida do que chega por e-mail.

## Onde aparece

T04-12 a T04-16 · T07-10, T07-11 · T11-05 a T11-08 (o Enviar por e-mail)
