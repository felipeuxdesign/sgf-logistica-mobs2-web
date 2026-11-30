# C-172 · O controle de velocidade é um filtro do Histórico de rastreio

Seção: Relatórios (quadros T12-07 e T12-08)

## Contexto

A spec diz que o controle de velocidade pela via saiu da web. O protótipo do PM tinha um relatório à parte, contra o limite do segmento, com a origem e a vigência do limite, e dizia "São dois relatórios, não um só". Rodada de 20/11/2026 (canvas v472).

## Decisão

O controle de velocidade não é um 14º cartão: é o Histórico de rastreio com o Só acima de preenchido (em km/h, valor fixo). A prévia e o arquivo trazem só os posicionamentos acima do valor, e a coluna Limite da via fica em destaque quando a velocidade passa dele (R11). Sem origem e sem vigência do limite na tela.

## Por quê

É o mesmo dado (os posicionamentos do ativo) com um recorte a mais; dois cartões com o mesmo conteúdo fariam a pessoa escolher entre iguais. O valor fixo resolve o pedido mais comum sem depender do serviço de limite, que segue em aberto (C-169).

## Onde aparece

T12-07, T12-08
