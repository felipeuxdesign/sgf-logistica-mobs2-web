# Movimento · T11 Indicadores operacionais

Valem as regras de `03-design-system/movimento.md` e da folha 21: hover e pressão em `--dur-fast` (120 ms, pressão é escala 0,97), popover, menu e toast em `--dur-base` (180 ms), modal e folha de baixo em `--dur-slow` (220 ms), a saída mais rápida que a entrada e só apagando (M3), dica depois de 300 ms e só com mouse, uma curva só (`--ease`). Não anima: entrada de tela, número contando, barra crescendo e nada em loop. Com reduzir movimento, tudo troca no lugar. Nenhuma duração aqui é nova: cada peça aponta pra linha dela.

## Nesta tela

- **As abas Operação e Eventos de condução**: `movimento.md · Controles · Abas`. O traço desliza até a aba nova e ajusta a largura em 180; o conteúdo e a barra trocam no lugar, com opacidade, em 120.
- **Os números, os turnos e os gráficos**: `movimento.md · Listas e dados · Gráfico` e `Número ao vivo, contagem e status`. Aparecem prontos: o número não conta e a barra não cresce ao abrir; a cada 30 s, na Operação, o número troca no lugar (M7). A variação troca junto, sem piscar.
- **O aviso de parcial e o aviso da aba Eventos**: `movimento.md · Entrar e sair · Aviso no lugar`. Entram junto com o conteúdo, sem movimento; o X do aviso de parcial tira ele no lugar, e o que vem embaixo sobe no mesmo quadro, sem animar a altura (M5).
- **Como é calculado**: `movimento.md · Entrar e sair · Popover de filtro, menu…`. O popover nasce do link e anda 4 na direção em que abre, em 180; some em 120. No celular, é a folha de baixo: `Entrar e sair · Folha de baixo, no celular` (sobe em 220, volta em 180).
- **A dica dos ícones de informação** (os números, No prazo, Km ocioso e o EPK): `movimento.md · Entrar e sair · Dica`. Espera 300 com o mouse parado e aparece em 120; no toque, abre num toque.
- **Pior → melhor e o cabeçalho Eficiência**: `movimento.md · Listas e dados · Ordenar, filtrar e paginar`. A ordem troca no lugar, sem as linhas deslizarem.
- **A rota do gráfico, a linha das tabelas e o cartão no celular**: `movimento.md · Listas e dados · Linha de tabela e de lista`. O fundo do mouse em cima entra e sai em 120 (a R-008 no T11-01, o V-014 no T11-06).
- **Os eventos do veículo** (modal; tela cheia no celular): `movimento.md · Entrar e sair · Modal`. O véu e a caixa sobem 8 e aparecem juntos em 220; saem juntos, sem deslocar, em 180.
- **O ⋯ de Mais ações, no tablet**: `movimento.md · Entrar e sair · Popover de filtro, menu…` (180 entrando, 120 saindo); no celular, a folha de baixo.
- **Enviar por e-mail, Exportar e Abrir no Replay**: `movimento.md · Controles · Botão e chip` (a cor em 120 e a pressão em 0,97). Enviar por e-mail troca de tela sem transição (`Tela · Trocar de tela`); a exportação usa o modal, o `Controles · Botão carregando` e o `Entrar e sair · Toast` do relatório (sobe 8 em 180, fica 4 s, some em 120).
- **Os chips, o Mais filtros e os calendários**: `movimento.md · Controles · Chip de filtro` (a cor troca em 120 ao preencher e ao esvaziar no X) e `Entrar e sair · Popover de filtro, menu, lista de escolha, calendário, Mais filtros…` (aparece e anda 4 na direção em que abre, em 180; some em 120).
- **Carregando (T11-04)**: `movimento.md · Listas e dados · Esqueleto`. Parado, sem brilho; o aviso e cada gráfico são um bloco; o conteúdo entra no mesmo lugar e tamanho, com opacidade, em 120. O sem evento no recorte (T11-08) e o pedido do filtro que falta (T11-09, T11-10) ocupam o lugar sem animar.
- **A página que rola, com a topbar, a barra e as abas presas, e o corpo do modal**: `movimento.md · Controles · Barra de rolagem`. A cor do polegar troca em 120 com o mouse em cima e no arrasto.
- **No celular**, a folha de Filtros: `movimento.md · Entrar e sair · Folha de baixo, no celular` (sobe da borda em 220, volta em 180).

## Em toda tela

- Na casca: o item do menu marca em 120 e a tela entra no lugar, sem transição (`movimento.md · Tela · Trocar de tela`); abaixo de 1200 a sidebar vira gaveta e entra da esquerda em 220, voltando em 180 (`Entrar e sair · Sidebar por cima, no tablet e no celular`); o menu da conta abre pra cima em 180 (`Entrar e sair · Popover de filtro, menu…`).
