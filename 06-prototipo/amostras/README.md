# Arquivos de amostra

O que o protótipo baixa e o que dá pra importar nele. Tudo sai do mock (`04-dados/mock/`).

## O que o protótipo baixa

O Exportar baixa sempre o mesmo arquivo, qualquer filtro: o protótipo não gera arquivo na hora (ver `../prototipo.md`).

| Arquivo | Quando baixa | O que é |
|---|---|---|
| `quilometragem_cd-barreiro_2026-08-17_a_2026-09-16.pdf` | Exportar em PDF de relatório em forma de tabela (Quilometragem, Resultado das entregas, Saída e retorno à UO, Alertas e tratativas, Registros de áreas, Tempo em parada, Passagem no local, Histórico de rastreio, Eventos de condução, Controle de tripulações, Log de alterações) | o documento da folha 18 em A4 deitado, 3 páginas |
| `boletim-de-viagem_2026-09-16.pdf` | Exportar do Boletim de viagem | o boletim da R-014 de 16/09 em A4 em pé, 2 páginas |
| `exportacao-de-viagens_2026-09-17.xlsx` | Exportar em Excel (a Exportação de viagens, os relatórios em Excel e o histórico de envios da T04) | as 4 viagens de 17/09, uma por linha, com a aba Sobre |

## O que dá pra importar

| Arquivo | Onde | O que acontece |
|---|---|---|
| `locais_carteira_b.xlsx` e `locais_carteira_b.csv` | Rotas → Nova rota (T02-01) | os 10 locais da carteira B: 5 com latitude e longitude e 5 só com endereço, que entram pelo endereço (em âmbar), como no T02-02 |
| `area_entorno-da-savassi.kml` | Áreas → Nova área → Importar KML (T01-02) | o polígono do Entorno da Savassi entra no lugar do desenho, com as alças pra ajustar |
| `programacao-18-09.xlsx` | Programação do dia → Importar, com a data 18/09 (T03-06) | as 6 linhas do T03-07: 2 válidas e 4 com erro (veículo de outro tipo, rota inativa, rota que não existe, motorista repetido) |
| `locais-salvos_modelo.xlsx` | Controle de passagem → Locais salvos → Importar locais → Baixar modelo (T07-09) | o modelo, só com o cabeçalho das colunas aceitas (nome, UO, tipo, raio, endereço e matrícula) e a aba Sobre; preenchido, é o que se importa |

Qualquer outro arquivo no formato também funciona: o protótipo lê o KML e a planilha de verdade. Endereço sem coordenada só se localiza se estiver na tabela de endereços do mock; o resto entra sem ponto, como no T02-09.

As colunas da planilha de locais são as do T02-01 (cliente, pedido, volumes, endereço ou latitude e longitude), mais `bairro`, `janela_inicio` e `janela_fim`, que a sequência mostra. Pedido e volumes vêm em branco porque nenhum quadro mostra os da carteira B; o protótipo aceita em branco.
