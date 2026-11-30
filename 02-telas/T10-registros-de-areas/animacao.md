# Movimento · T10 Registros de áreas

Valem as regras de `03-design-system/movimento.md` e da folha 21: hover e pressão em `--dur-fast` (120 ms, pressão é escala 0,97), popover, menu e toast em `--dur-base` (180 ms), modal e folha de baixo em `--dur-slow` (220 ms), a saída mais rápida que a entrada e só apagando (M3), dica depois de 300 ms e só com mouse, uma curva só (`--ease`). Não anima: entrada de tela, número contando, barra crescendo e nada em loop. Com reduzir movimento, tudo troca no lugar. Nenhuma duração aqui é nova: cada peça aponta pra linha dela.

## Nesta tela

- **O detalhe do registro** (modal lg): `movimento.md · Entrar e sair · Modal`. O véu e a caixa sobem 8 e aparecem juntos em 220; saem juntos, sem deslocar, em 180.
- **O registro em curso**: `movimento.md · Listas e dados · Número ao vivo, contagem e status`. A duração e as contagens trocam no lugar, sem contar e sem piscar (M7); nada pulsa.
- **A linha da lista e a área do Por área**: `movimento.md · Listas e dados · Linha de tabela e de lista`. O fundo do mouse em cima e o da marcada entram e saem em 120.
- **A barra de infrações de cada área**: `movimento.md · Listas e dados · Gráfico`. Desenha pronta; não cresce do zero.
- **Filtrar, ordenar e trocar de página**: `movimento.md · Listas e dados · Ordenar, filtrar e paginar`. As linhas trocam no lugar; se demorar, o esqueleto entra nas linhas e o rodapé fica.
- **Os chips, o Mais filtros e o calendário do período**: `movimento.md · Controles · Chip de filtro` (a cor troca em 120 ao preencher e ao esvaziar no X) e `Entrar e sair · Popover de filtro, menu, lista de escolha, calendário, Mais filtros…` (aparece e anda 4 na direção em que abre, em 180; some em 120).
- **A dica** (a UO apagada sem UC, a seta apagada do rodapé, o dia além dos 31 no calendário): `movimento.md · Entrar e sair · Dica`. Espera 300 com o mouse parado e aparece em 120; no toque, abre num toque.
- **O mapa do episódio, no detalhe**: `movimento.md · Mapa · Arrastar o mapa e a roda do mouse`. Segue o gesto, sem atraso e sem inércia; o veículo fica parado onde está.
- **A página que rola e o corpo do modal**: `movimento.md · Controles · Barra de rolagem`. A cor do polegar troca em 120 com o mouse em cima e no arrasto.
- **O período sem registro e o pedido do filtro que falta** (T10-02 a T10-04) ocupam o lugar do conteúdo sem animar.
- **No celular**, a folha de Filtros: `movimento.md · Entrar e sair · Folha de baixo, no celular` (sobe da borda em 220, volta em 180). O detalhe em tela cheia é o modal da linha `Entrar e sair · Modal`.

## Em toda tela

- Na casca: o item do menu marca em 120 e a tela entra no lugar, sem transição (`movimento.md · Tela · Trocar de tela`); abaixo de 1200 a sidebar vira gaveta e entra da esquerda em 220, voltando em 180 (`Entrar e sair · Sidebar por cima, no tablet e no celular`); o menu da conta abre pra cima em 180 (`Entrar e sair · Popover de filtro, menu…`).
