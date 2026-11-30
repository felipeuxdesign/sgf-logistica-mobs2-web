# C-166 · A aba Tripulações junta o que já existe, por UO, ativo e tripulação

Seção: Controle de passagem e Tripulações (folha 13; quadros T07-10, T07-11, T07-14 e T07-16)

## Contexto

Nem a spec nem o protótipo do PM têm a aba. A rodada de 20/11 pediu ver as tripulações que param em casa, desviam e devolvem entrega por falta de tempo. Rodada de 20/11/2026 (canvas v472).

## Decisão

O Controle de passagem ganha a aba Tripulações: por UO, ativo e tripulação, as paradas em residência, os desvios de rota, as devoluções por falta de tempo e o motor ocioso, em litros e reais, num período de até 31 dias, paginado de 20 em 20 (R13, R15). A linha abre a linha do tempo do veículo no dia (T07-11), com os eventos que explicam a devolução, na mesma linha do tempo da Gestão de viagens, e leva ao Replay. O Enviar por e-mail cria a assinatura em Parâmetros (C-160) e o Exportar abre o relatório de tripulações. Três pontos dependem de cadastro novo e estão em aberto, com o marcador âmbar no canvas: a regional, o desvio de rota e o motor ocioso. Até fechar, a regional agrupa UOs, o desvio é a distância do traçado acima do limite por mais que a tolerância, e o motor ocioso usa 2,4 L por hora e R$ 6,19 o litro.

## Por quê

Nada disso é coleta nova no app: é o que a telemetria, as paradas e os motivos de não-entrega já produzem, consolidado onde a torre olha o local (R13). A linha do tempo é a mesma peça da T08, então a explicação da devolução lê igual nas duas telas.

## Onde aparece

T07-10, T07-11, T07-14, T07-16 · T12-11
