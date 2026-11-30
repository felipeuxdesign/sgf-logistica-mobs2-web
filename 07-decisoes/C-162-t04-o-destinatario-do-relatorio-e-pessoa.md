# C-162 · O destinatário do relatório é pessoa do cadastro ou endereço avulso, só por e-mail

Seção: Parâmetros e Envio de relatórios (quadros T04-12 e T04-13)

## Contexto

A spec diz que destinatário é pessoa, com nome, telefone e e-mail, e opt-in no WhatsApp (o envio de alerta da área). A pendência 13 pedia tirar o e-mail solto do histórico de alertas. Rodada de 20/11/2026 (canvas v472).

## Decisão

No envio de relatório, o destinatário é uma pessoa do cadastro (usuário da web ou contato) ou um endereço avulso, fora do cadastro, e o envio é só por e-mail, sem opt-in. A célula mostra o avulso primeiro e as pessoas embaixo. O alerta continua com a regra de antes: pessoa, uma a uma, com opt-in (R6 da T01).

## Por quê

Relatório vai pra caixa de equipe ("endereço avulso, fora do cadastro", T04-13), e um arquivo de período não pede o canal imediato do alerta. O que o avulso recebe sem perfil fica como pendência (`08-handoff/pendencias-do-desenho.md`).

## Onde aparece

T04-12, T04-13
