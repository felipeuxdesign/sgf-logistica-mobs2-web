# Movimento · T03 Programação do dia

Valem as regras de `03-design-system/movimento.md` e da folha 21: uma curva só (`--ease`), 120 pro que responde ao gesto, 180 pro que abre perto, 220 pro que cobre a tela, e a saída mais rápida que a entrada. Não anima: entrada de tela, número contando e nada em fila ou em laço. Com reduzir movimento, tudo troca no lugar. Nenhuma duração abaixo é nova: cada peça aponta a linha da tabela de onde vem.

## Nesta tela

- **Botão e chip** (Importar, Escala avulsa, os chips, Publicar o dia, os botões dos modais): `movimento.md · Controles · Botão e chip`. Mouse em cima, a cor em 120, e volta em 120; pressionado, a escala vai a `--press-scale` (0,97) em 120.
- **Botão carregando** (Publicar o dia na confirmação, Salvar escala, Criar escala, Importar 2 escalas): `movimento.md · Controles · Botão carregando`. O spinner gira no lugar do ícone, 800 por volta, linear; a largura do botão não muda e sai na hora.
- **Chip preenchido e esvaziado** (o X da UC, da UO e da Data): `movimento.md · Controles · Chip de filtro`. A cor troca em 120; o texto novo entra pronto e os vizinhos se ajeitam no mesmo quadro.
- **A lista da UC e da UO, o calendário da Data, o menu do ⋯ da linha e do ⋯ da barra (1366 e tablet), a lista de escolha do Rota, Veículo, Funcionário e Auxiliar no modal e a do veículo na validação**: `movimento.md · Camadas · Popover de filtro, menu, lista de escolha, calendário`. Entra em 180, aparecendo e andando 4 na direção em que abre; sai em 120, só apagando.
- **Dica** (o i do Km previsto, o Publicar o dia bloqueado, a UO e as ações apagadas sem UC ou sem data, o item apagado do menu): `movimento.md · Camadas · Dica`. Espera 300 com o mouse parado ou o foco e aparece em 120; some em 120. No toque não há mouse em cima: o toque no i ou no que está apagado abre o mesmo texto como popover (`controles.md`), que entra e sai como a linha do popover.
- **Modal** (a confirmação do Publicar o dia, a escala, a Nova escala avulsa e o Importar programação): `movimento.md · Camadas · Modal`. O véu aparece e a caixa sobe 8, juntos, em 220; os dois somem juntos em 180, sem deslocar. O envio vira a validação no mesmo modal, que troca de largura no lugar (de md pra lg), sem animar a largura (`movimento.md · No código`, item 5).
- **Sair sem salvar** (fechar a escala ou a avulsa com alteração): `movimento.md · Camadas · Modal sobre modal`. Entra como o modal; o de trás não se move.
- **Toast** (`Dia publicado`): `movimento.md · Camadas · Toast`. Sobe 8 e aparece em 180, fica 4 s (`--dur-toast`, o tempo para com o mouse em cima) e some em 120.
- **A barra do dia mudando de estado** (com pendência, pronto, publicado) e a contagem dela: `movimento.md · Camadas · Aviso no lugar` e `Listas e dados · Número ao vivo, contagem e status`. Troca no lugar, sem movimento e sem contar.
- **Campo** (o foco nos campos do modal; o erro do conflito no Funcionário): `movimento.md · Controles · Campo`. O foco aparece na hora; o erro troca a borda e a mensagem aparece embaixo em 120, só com opacidade, sem o campo tremer.
- **Caixa da linha e do cabeçalho**: `movimento.md · Controles · Caixa de seleção e opção única`. O fundo e o tique aparecem em 120.
- **Barra de lote** (a primeira linha marcada): `movimento.md · Listas e dados · Barra de lote`. Aparece no lugar dela em 180, com opacidade; sai em 120.
- **Linha da tabela** (mouse em cima e marcada): `movimento.md · Listas e dados · Linha de tabela e de lista`. O fundo em 120.
- **Ordenar, buscar, filtrar, trocar de dia e Ver pendências**: `movimento.md · Listas e dados · Ordenar, filtrar e paginar`. As linhas trocam no lugar; se demorar, o esqueleto entra nas linhas e o rodapé fica. O custo novo na linha (T03-09) também entra no lugar.
- **Esqueleto** (se o dia demorar a chegar): `movimento.md · Listas e dados · Esqueleto`. Parado, sem brilho; o conteúdo entra no mesmo lugar em 120, com opacidade. No protótipo o mock responde na hora, e o esqueleto não aparece (P-20).
- **Envio do arquivo** (a planilha na importação): `movimento.md · Listas e dados · Envio de arquivo`. A barra anda com o progresso de verdade, linear, e sai na hora.
- **Barra de rolagem** (quando a página rola): `movimento.md · Controles · Barra de rolagem`. A cor do polegar em 120 com o mouse em cima e no arrasto.
- **No celular**, a folha dos Filtros e a dos filtros abertos dentro dela: `movimento.md · Camadas · Folha de baixo, no celular`. Sobe da borda em 220, com o véu; volta em 180. A escala em tela cheia é o modal do celular e entra como a linha Modal.
- **Ver no Log e Ver viagem** levam pra outra tela: `movimento.md · Tela · Trocar de tela`. A tela nova entra no lugar, sem transição.

## Em toda tela

- Na casca: o item do menu reage em 120 e a tela troca no lugar (`movimento.md · Tela · Trocar de tela`); abaixo de 1200 a sidebar vira gaveta, entra em 220 e sai em 180 (`Camadas · Sidebar por cima, no tablet e no celular`); o menu da conta abre pra cima em 180 e some em 120 (`Camadas · Popover de filtro, menu`); o foco do teclado aparece na hora (`Tela · Foco pelo teclado`).
