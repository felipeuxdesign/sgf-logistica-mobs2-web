# Movimento · T13 Log

Valem as regras de `03-design-system/movimento.md` e da folha 21: uma curva só (`--ease`), 120 pro que responde ao gesto, 180 pro que abre perto, 220 pro que cobre a tela, e a saída mais rápida que a entrada. Não anima: entrada de tela, número contando e nada em fila ou em laço. Com reduzir movimento, tudo troca no lugar. Nenhuma duração abaixo é nova: cada peça aponta a linha da tabela de onde vem.

## Nesta tela

- **Botão e chip** (Exportar, os chips, as setas e os números da paginação, os botões do modal): `movimento.md · Controles · Botão e chip`. Mouse em cima, a cor em 120, e volta em 120; pressionado, a escala vai a `--press-scale` (0,97) em 120.
- **Botão carregando** (o Exportar do modal): `movimento.md · Controles · Botão carregando`. O spinner gira no lugar do ícone, 800 por volta, linear; a largura não muda e sai na hora.
- **Chip preenchido e esvaziado** (o X da UC, do Período, do Módulo, da Ação e do Usuário): `movimento.md · Controles · Chip de filtro`. A cor troca em 120; o texto novo entra pronto e os vizinhos se ajeitam no mesmo quadro.
- **A lista da UC, do Módulo, da Ação e do Usuário, o calendário do Período, o Mais filtros (em 1200) e as listas de escolha e os calendários do modal**: `movimento.md · Camadas · Popover de filtro, menu, lista de escolha, calendário`. Entra em 180, aparecendo e andando 4 na direção em que abre; sai em 120, só apagando.
- **Caixa de seleção** (os nomes das listas múltiplas): `movimento.md · Controles · Caixa de seleção e opção única`. O fundo e o tique aparecem em 120.
- **Dica** (a seta apagada da paginação, o Exportar apagado sem UC ou sem período, o dia apagado no calendário, o detalhe cortado, a UC encurtada): `movimento.md · Camadas · Dica`. Espera 300 com o mouse parado ou o foco e aparece em 120; some em 120. No toque não há mouse em cima: o toque no que está apagado ou cortado abre o mesmo texto como popover (`controles.md`), que entra e sai como a linha do popover.
- **Modal** (Exportar Log de alterações): `movimento.md · Camadas · Modal`. O véu aparece e a caixa sobe 8, juntos, em 220; os dois somem juntos em 180, sem deslocar.
- **Alternador** (PDF e Excel, no modal): `movimento.md · Controles · Alternador`. O fundo da opção marcada desliza até a nova em 180.
- **Campo** (o foco nas datas e horas do modal; o erro do período acima de 90 dias): `movimento.md · Controles · Campo`. O foco aparece na hora; o erro troca a borda e a mensagem aparece embaixo em 120, só com opacidade.
- **Toast** (o arquivo baixou): `movimento.md · Camadas · Toast`. Sobe 8 e aparece em 180, fica 4 s (`--dur-toast`, o tempo para com o mouse em cima) e some em 120.
- **Linha da tabela** (mouse em cima): `movimento.md · Listas e dados · Linha de tabela e de lista`. O fundo em 120.
- **Ordenar, filtrar e paginar** (a seta da Data e hora, os chips, o Limpar filtros, os números e as setas do rodapé, o Mostrar mais no celular): `movimento.md · Listas e dados · Ordenar, filtrar e paginar`. As linhas trocam no lugar e entram juntas, sem fila (M6); trocar de página leva a lista pro topo, sem deslizar; se demorar, o esqueleto entra nas linhas e o rodapé fica. A faixa e o total do rodapé trocam no lugar (`Listas e dados · Número ao vivo, contagem e status`).
- **Esqueleto** (se a página demorar a chegar): `movimento.md · Listas e dados · Esqueleto`. Parado, sem brilho; o conteúdo entra no mesmo lugar em 120, com opacidade. No protótipo o mock responde na hora, e o esqueleto não aparece (P-20).
- **Barra de rolagem** (a página que rola, T13-05, T13-07 e T13-08): `movimento.md · Controles · Barra de rolagem`. A cor do polegar em 120 com o mouse em cima e no arrasto. O cabeçalho preso não se move: fica parado enquanto as linhas passam.
- **No celular**, a folha dos Filtros, a dos filtros abertos dentro dela e a do ⋯: `movimento.md · Camadas · Folha de baixo, no celular`. Sobe da borda em 220, com o véu; volta em 180. A exportação em tela cheia é o modal do celular e entra como a linha Modal.

## Em toda tela

- Na casca: o item do menu reage em 120 e a tela troca no lugar (`movimento.md · Tela · Trocar de tela`); abaixo de 1200 a sidebar vira gaveta, entra em 220 e sai em 180 (`Camadas · Sidebar por cima, no tablet e no celular`); o menu da conta abre pra cima em 180 e some em 120 (`Camadas · Popover de filtro, menu`); o foco do teclado aparece na hora (`Tela · Foco pelo teclado`).
