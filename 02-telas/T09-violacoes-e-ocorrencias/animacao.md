# Movimento · T09 Violações e ocorrências

Valem as regras de `03-design-system/movimento.md` e da folha 21: hover e pressão em `--dur-fast` (120 ms, pressão é escala 0,97), popover, menu e toast em `--dur-base` (180 ms), modal e folha de baixo em `--dur-slow` (220 ms), a saída mais rápida que a entrada e só apagando (M3), dica depois de 300 ms e só com mouse, uma curva só (`--ease`). Não anima: entrada de tela, número contando, gráfico crescendo e nada em loop. Com reduzir movimento, tudo troca no lugar. Nenhuma duração aqui é nova: cada peça aponta pra linha dela.

## Nesta tela

- **O detalhe do alerta e o Tratar em lote** (modal lg e md): `movimento.md · Entrar e sair · Modal`. O véu e a caixa sobem 8 e aparecem juntos em 220; saem juntos, sem deslocar, em 180. O Sair sem salvar por cima: `Entrar e sair · Modal sobre modal`, e o de trás não se move.
- **A barra de lote**: `movimento.md · Listas e dados · Barra de lote`. Aparece no lugar, com opacidade, em 180 ao marcar a primeira caixa; sai em 120 ao desmarcar a última.
- **A caixa da linha e a do cabeçalho**: `movimento.md · Controles · Caixa de seleção e opção única`. O fundo e o tique aparecem em 120.
- **A linha da fila e a barra do Por alerta**: `movimento.md · Listas e dados · Linha de tabela e de lista`. O fundo do mouse em cima e o da marcada entram e saem em 120.
- **Filtrar, ordenar e trocar de página**: `movimento.md · Listas e dados · Ordenar, filtrar e paginar`. As linhas trocam no lugar, sem animar; se demorar, o esqueleto entra nas linhas e o rodapé fica.
- **Os quatro números e a contagem a cada 30 s**: `movimento.md · Listas e dados · Número ao vivo, contagem e status`. Trocam no lugar, sem contar e sem piscar (M7). Tratar um alerta troca as contagens e a linha de cima do mesmo jeito.
- **Por alerta e Alertas por hora**: `movimento.md · Listas e dados · Gráfico`. Desenham prontos; a barra não cresce do zero.
- **Carregando (T09-08)**: `movimento.md · Listas e dados · Esqueleto`. Parado, sem brilho; o conteúdo entra no mesmo lugar e tamanho, com opacidade, em 120. O erro (T09-09) e o pedido do filtro que falta (T09-10, T09-11) ocupam o lugar sem animar.
- **Salvar tratativa e Tratar 2 alertas**: `movimento.md · Controles · Botão carregando`. O spinner gira no lugar do ícone, 800 por volta, enquanto espera; a largura não muda.
- **Os chips, o Mais filtros, o calendário e a lista do Motivo**: `movimento.md · Controles · Chip de filtro` (a cor troca em 120 ao preencher e ao esvaziar no X) e `Entrar e sair · Popover de filtro, menu, lista de escolha, calendário, Mais filtros…` (aparece e anda 4 na direção em que abre, em 180; some em 120).
- **Os campos Motivo e Descrição**: `movimento.md · Controles · Campo`. O foco aparece na hora; o erro troca a borda e mostra a mensagem só com opacidade, em 120.
- **A dica** (a UO apagada sem UC, a seta apagada do rodapé, o número da barra do gráfico): `movimento.md · Entrar e sair · Dica`. Espera 300 com o mouse parado e aparece em 120; no toque, abre num toque.
- **O mapa do trecho, no detalhe**: `movimento.md · Mapa · Arrastar o mapa e a roda do mouse`. Segue o gesto, sem atraso e sem inércia; não tem player nem veículo andando.
- **A página que rola e o corpo do modal**: `movimento.md · Controles · Barra de rolagem`. A cor do polegar troca em 120 com o mouse em cima e no arrasto.
- **No celular**, a folha de Filtros: `movimento.md · Entrar e sair · Folha de baixo, no celular` (sobe da borda em 220, volta em 180). O detalhe em tela cheia é o modal da linha `Entrar e sair · Modal`.

## Em toda tela

- Na casca: o item do menu marca em 120 e a tela entra no lugar, sem transição (`movimento.md · Tela · Trocar de tela`); abaixo de 1200 a sidebar vira gaveta e entra da esquerda em 220, voltando em 180 (`Entrar e sair · Sidebar por cima, no tablet e no celular`); o menu da conta abre pra cima em 180 (`Entrar e sair · Popover de filtro, menu…`).
