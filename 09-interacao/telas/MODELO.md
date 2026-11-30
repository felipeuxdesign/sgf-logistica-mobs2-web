# Modelo da matriz de uma tela

O Code escreve um arquivo destes por tela (`T01.md` a `T13.md`) no estudo (C0), antes de construir, olhando **todos** os quadros da tela nos três aparelhos. É a prova de que nenhum controle ficou sem resposta. Depois de construir, a coluna "Conferido" se preenche na varredura final.

## Como preencher

- Uma linha por controle que aparece em qualquer quadro da tela: botão, chip, campo, cabeçalho com seta, linha, ícone solto, link, alça, aba, item de menu.
- "O que faz" em uma frase, com a consequência visível.
- "De onde sai": a regra do card (`R7`), a ficha (`tela.md`), a folha (`F07`), o mock (`rotas.json, menu_da_rota`), um guia desta pasta (`filtros.md`) ou uma decisão nova (`D` com a data, que também vai pra `decisoes.md`).
- Controle que nenhum quadro mostra em uso leva a marca `não desenhado` na coluna "Quadro", e é ele que mais importa conferir.

## Exemplo: T05 · Ao vivo

| Onde | Controle | O que faz | Quadro | De onde sai | Conferido |
|---|---|---|---|---|---|
| Painel | chip UC | abre a lista de UCs; o X esvazia e a tela pede a UC (T05-08) | T05-08 | `filtros.md`, R10 | |
| Painel | busca `Buscar UO, ativo ou funcionário` | filtra a lista do painel enquanto se digita: UO, código, placa, modelo, funcionário e matrícula; grupo sem resultado some; nada bate, a lista mostra o sem resultado | não desenhado | R2, `controles.md` | |
| Painel | aba Por UO, aba Por rota | troca a lista do painel; a marcação de cada aba se mantém | T05-00, T05-03 | R2 | |
| Painel | seta da linha da UO | recolhe e mostra os ativos da UO; a seta gira e as linhas abrem em 180 | não desenhado | R6, folha 21 | |
| Painel | caixa da UO | marca todos os ativos da UO de uma vez; pela metade com alguns marcados | T05-01 | R1, R6 | |
| Painel | caixa do ativo | põe e tira o ativo do mapa e da contagem; o mapa enquadra o conjunto | T05-01 | R1 | |
| Painel | linha do ativo | prende o cartão do ativo no mapa (o mesmo que clicar no marcador) | T05-02 | R3 | |
| Painel | ícone de funcionário logado | não é controle; a dica diz `Funcionário logado no app` ou `Funcionário sem login no app` | T05-00 | os `title` do quadro | |
| Painel | rodapé `Limpar` | desmarca tudo; apagado com 0 marcados | T05-00 | folha 11 | |
| Painel | a lista | rola por dentro quando não cabe, com a barra, e a linha da UO presa (T05-09 a T05-11) | T05-10 | R7 | |
| Mapa | cartão `Mostrar CD Barreiro` | marca a UO sugerida, como a caixa dela | T05-00 | R1 | |
| Mapa | marcador do veículo | prende o cartão, com o halo | T05-02 | R3, `mapa.md` | |
| Mapa | cartão do ativo: `Replay`, `Ver viagem`, X | Replay abre a T06 montada, de 06:00 até agora; Ver viagem abre a T08 na viagem; o X solta | T05-02 | R3, `fluxos.md` | |
| Mapa | Legenda | abre e fecha a legenda do que está no mapa | T05-03 | `mapa.md` | |
| Mapa | botão do CD | abre o Painel do CD, com o seletor da UO | T05-04 | R4 | |
| Mapa | Camadas | abre as camadas; cada chave liga e desliga; Satélite e Trânsito bloqueados com a dica | T05-05 | R5, P-08 | |
| Mapa | mais, menos, arrastar, roda | `mapa.md` | não desenhado | `mapa.md` | |

As linhas com R6 e R7 são as regras novas do card da T05 (o grupo que abre e fecha, e a lista que rola).
