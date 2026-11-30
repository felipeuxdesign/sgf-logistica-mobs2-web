# Quem usa

## A torre

| Quem | Papel | O que faz no sistema | No mock |
|---|---|---|---|
| Gestor de operação | dono do dia | abre no Ao vivo, acompanha as viagens, trata alerta, confere a execução, responde ao cliente, imprime relatório | Thacyo Lima: vê as duas UOs da UC, por isso as telas abrem com a UO vazia e as tabelas agrupam por UO |
| Planejador | dono do plano | desenha áreas e rotas, monta e publica a programação do dia, cuida de modelos, motivos e janelas | Bruno Oliveira: abre a aba do administrador e vê o sem acesso (T04-09) |
| Administrador | dono da conta | canais e listas de notificação, identidade e acesso do app | as abas Notificações e Identidade e acesso dizem que o dono é ele |

As três ações de escrita da torre têm permissão própria, separada do cadastro: tratar violação, justificar não-entrega e corrigir viagem (que também cancela). Sem a permissão, o botão explica o que falta.

## Onde e como

- **Sala de controle**, em monitor de 1920 e horas seguidas: o contraste vale nos dois temas e o número é tabular, pra coluna alinhar e o dado ao vivo não dançar (leis V3 e V6).
- **Notebook no plantão**, em 1366 × 768: nenhuma tabela rola pro lado (P8) e a altura curta pede painel que rola por dentro.
- **Celular, fora da mesa**: o celular é consulta pro planejamento e ação pra torre: tratar violação, justificar não-entrega e conferir uma viagem cabem no polegar; criar e editar ficam no computador (C-27, C-28).
- **Papel**: a turma usa e imprime documento. Os relatórios em PDF são documento de verdade, texto e tabela, o mínimo de cor, sem gráfico (folha 18).

## O que atrapalha

- muitas viagens ao mesmo tempo, em duas UOs;
- o dia é parcial até fechar: o número das 11:20 não é o do dia (T11);
- o cliente cobra a entrega e pede prova (canhoto, foto, horário contra a janela);
- dado que muda de tela pra tela gera desconfiança: por isso um dado só.

## O app do motorista

Motorista e auxiliar usam o app (outro repositório): ele produz o realizado e a evidência que a web mostra. No mock, `20418 - Anderson Ribeiro` e `30112 - Tiago Silva` na R-014. As trocas feitas no app chegam no Log da web.
