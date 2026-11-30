# Movimento · T12 Relatórios

Valem as regras de `03-design-system/movimento.md` e da folha 21: hover e pressão em `--dur-fast` (120 ms, pressão é escala 0,97), popover, lista e toast em `--dur-base` (180 ms), modal e folha de baixo em `--dur-slow` (220 ms), a saída um degrau mais rápida que a entrada, dica depois de 300 ms e só com mouse, uma curva só (`--ease`). Não anima: entrada de tela, número contando e nada em loop. Com reduzir movimento, tudo troca no lugar. Nenhuma duração aqui é nova: cada peça aponta a linha do `movimento.md`.

## Nesta tela

- **Cartão de relatório**, mouse em cima: o fundo e a borda acendem; entra em 120 e sai em 120 (`movimento.md · Controles · Botão e chip`, mouse em cima). Não levanta nem cresce (`movimento.md · O que não anima`).
- **O modal de exportação** abre: o véu aparece e a caixa sobe 8 e aparece, juntos, em 220; fecha somindo, sem deslocar, em 180 (`movimento.md · Camadas · Modal`). No celular a tela cheia sobe da borda de baixo em 220 e volta em 180 (`movimento.md · Camadas · Folha de baixo, no celular`, e `Reduzir movimento e toque`).
- **Lista de escolha** (UO, Rota, Ativo, Funcionário, Local salvo, Regional, Tipo de evento), **calendário** das datas e **lista das horas**: aparece e anda 4 na direção em que abre, em 180; some sem deslocar, em 120 (`movimento.md · Camadas · Popover de filtro, menu, lista de escolha, calendário`).
- **Linha da lista de escolha e da prévia**, mouse em cima: o fundo, em 120 e 120 (`movimento.md · Listas e dados · Linha de tabela e de lista`).
- **Formato**: o fundo da opção marcada desliza até a nova, em 180 (`movimento.md · Controles · Alternador`).
- **Campo com erro** (T12-02 e T12-12): a borda troca de cor e a mensagem aparece embaixo, só com opacidade, em 120; sai em 120; o campo não treme (`movimento.md · Controles · Campo`, erro). O foco aparece na hora (`Campo`, foco, 0).
- **Exportar bloqueado e liberado** (T12-02, T12-09, T12-12): a cor troca em 120, e o porquê ao lado entra e sai junto, no lugar (`movimento.md · Controles · Botão e chip`).
- **Exportando** (T12-04): o spinner gira no lugar do ícone do Exportar, 800 por volta, linear; a largura do botão e o texto não mudam, e o spinner sai na hora (`movimento.md · Controles · Botão carregando`). O `Gerando o Excel` do rodapé troca no lugar, sem movimento.
- **Não gerou** (T12-05): o aviso entra em cima dos campos junto com o resto, sem movimento, e Tentar de novo toma o lugar do Exportar no mesmo quadro (`movimento.md · Camadas · Aviso no lugar`).
- **Gerou** (T12-06): o modal fecha em 180 e o toast sobe 8 e aparece em 180; fica 4 s (`--dur-toast`), o tempo para com o mouse em cima, e ele some sem deslocar, em 120 (`movimento.md · Camadas · Toast`). O cartão que abriu fica marcado, sem animar.
- **A prévia** (T12-07 e T12-08): aparece quando o ativo é escolhido e troca as linhas no lugar quando o Só acima de muda, sem animar (`movimento.md · Listas e dados · Ordenar, filtrar e paginar`, 0).
- **A busca** (T12-03): a grade troca no lugar enquanto se digita, e o vazio entra no lugar da grade, sem movimento (`movimento.md · Listas e dados · Ordenar, filtrar e paginar`, 0).
- **O chip da UC** (T12-13): esvaziar e preencher trocam a cor em 120, os vizinhos se ajeitam no mesmo quadro, e o pedido entra no lugar da grade, sem transição (`movimento.md · Controles · Chip de filtro`).
- **Dica** (o `i` do Só acima de, o Exportar bloqueado, a UC encurtada): espera 300 com o mouse parado e aparece em 120; some em 120; no toque, não abre (`movimento.md · Camadas · Dica`).
- **Pressão** no botão e no chip: a escala vai a 0,97 e volta ao soltar, em 120 (`movimento.md · Controles · Botão e chip`, pressão).
- **Barra de rolagem** (a página, o corpo do modal, a lista de escolha): a cor do polegar no mouse em cima e no arrasto, em 120 (`movimento.md · Controles · Barra de rolagem`).

## Em toda tela

- Na casca: o item do menu marca em 120 e a tela nova entra no lugar, sem transição (`movimento.md · Tela · Trocar de tela`); abaixo de 1200 a sidebar vira gaveta, vem da borda da esquerda com o véu em 220 e volta em 180 (`movimento.md · Camadas · Sidebar por cima`); o menu da conta abre pra cima em 180 (`movimento.md · Camadas · Popover de filtro, menu`); o tema troca no mesmo quadro (`movimento.md · Tela · Trocar de tema`).
