# A prova do responsivo

As fotos de cada tela nos 15 tamanhos de `../larguras.md`, tiradas pelo `app/testes/responsivo.mjs` em 30/11/2026, na semente de cada tela (como ela abre sem referência), com toque abaixo de 1200 e mouse a partir de 1200. Uma pasta por tela (`T01/` a `T13/`), uma foto por tamanho, com o nome do tamanho (`1440x1024.jpg`).

## O resultado

| Tela | 15 tamanhos | Varredura de 320 a 2560, de 16 em 16 |
|---|---|---|
| T01 Áreas | fotografada | nenhuma reprovação |
| T02 Rotas | fotografada | nenhuma reprovação |
| T03 Programação do dia | fotografada | nenhuma reprovação |
| T04 Parâmetros | fotografada | nenhuma reprovação |
| T05 Ao vivo | fotografada | nenhuma reprovação |
| T06 Replay | fotografada | nenhuma reprovação |
| T07 Controle de passagem | fotografada | nenhuma reprovação |
| T08 Gestão de viagens | fotografada | nenhuma reprovação |
| T09 Violações e ocorrências | fotografada | nenhuma reprovação |
| T10 Registros de áreas | fotografada | nenhuma reprovação |
| T11 Indicadores operacionais | fotografada | nenhuma reprovação |
| T12 Relatórios | fotografada | nenhuma reprovação |
| T13 Log | fotografada | nenhuma reprovação |

A varredura reprova a página que rola de lado, o texto cortado sem reticências e a peça da barra por cima de outra. Os momentos e os estados com quadro (modal, painel aberto, folha, lista cheia) passam pela varredura de regras (`app/testes/varreduras.mjs`), nos tamanhos do tablet e do celular, com toque: 632 vistas, nenhuma rolagem de lado, nenhum texto cortado.

## O que a revisão das fotos olhou

As folhas de contato de 2560 × 1440, 1024 × 768 e 390 × 844 foram revistas de olho: nada cortado, nada por cima, nenhuma faixa parada numa largura fixa com vazio ao lado em tela grande. O vazio que sobra embaixo das listas em 2560 é o dado do dia (4 rotas, 4 escalas, 8 alertas), não o arranjo. O arranjo de cada tela por faixa, e a largura exata em que troca, estão em `../telas/`.
