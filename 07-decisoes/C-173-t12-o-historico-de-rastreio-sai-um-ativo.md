# C-173 · O Histórico de rastreio sai um ativo por arquivo, com a prévia no modal

Seção: Relatórios (quadros T12-07 e T12-12)

## Contexto

A spec não tem esse relatório nem prévia em relatório. O protótipo do PM usava um botão Visualizar pra consulta pesada não rodar sozinha. Rodada de 20/11/2026 (canvas v472).

## Decisão

O Histórico de rastreio pede um ativo, obrigatório, e sai um ativo por arquivo, até 7 dias (R3, R10). Escolhido o ativo, o modal mostra sozinho a prévia das primeiras linhas, com a velocidade acima do limite da via em destaque; o arquivo traz também o hodômetro, o motorista, a rota e a etapa. Sem o ativo, o Exportar fica bloqueado e diz o que falta (T12-12).

## Por quê

Um ativo por arquivo mantém o tamanho do arquivo sob controle num período de 7 dias de posicionamentos; a prévia sozinha mostra na hora se o recorte é o certo, sem um passo a mais.

## Onde aparece

T12-07, T12-08, T12-12
