# Movimento · T04 Parâmetros

Valem as regras de `03-design-system/movimento.md` e da folha 21: hover e pressão em `--dur-fast` (120 ms, pressão é escala 0,97), popover, menu e toast em `--dur-base` (180 ms), modal e gaveta em `--dur-slow` (220 ms), a saída mais rápida que a entrada, dica depois de 300 ms e só com mouse, uma curva só (`--ease`). Não anima: entrada de tela, número contando e nada em loop. Com reduzir movimento, tudo troca no lugar. Nenhuma duração aqui é nova: cada peça aponta pra linha dela em `movimento.md`.

## Nesta tela

- **Trocar de aba**: o traço desliza até a aba nova e ajusta a largura em 180, e o conteúdo troca no lugar, com opacidade, em 120. A barra e o dono da aba trocam junto, no mesmo quadro (`movimento.md · Controles · Abas`).
- **Os modais** (Configurar, Nova linha, Novo motivo e o editar dele, Nova janela e o editar dela, Nova lista, Editar identidade e acesso, Nova assinatura e o editar dela, e o Histórico de envio): o véu aparece e a caixa sobe 8 e aparece, juntos, em 220; saem em 180, só apagando, sem deslocar (`movimento.md · Camadas · Modal`). Criar e configurar fecha a Nova linha e abre a configuração da linha nova, cada uma com a entrada e a saída do modal.
- **Sair sem salvar**, ao fechar um modal com alteração: entra por cima como o modal, e o de trás não se move (`movimento.md · Camadas · Modal sobre modal`).
- **O toast** (Reenvio na fila, e o do Excluir com o Desfazer): sobe 8 e aparece em 180, fica 4 s (`--dur-toast`), o tempo para com o mouse em cima, e some em 120, sem deslocar (`movimento.md · Camadas · Toast`).
- **O popover dos chips** (UC, Grupo, Foto e Status), a lista de escolha dos campos dos modais (Copiar de outra linha, Modelo, Operação, UO, Relatório, os campos do Escopo, Dia, Horário, UOs no app), a lista do Adicionar destinatário, o calendário da vigência e o menu do ⋯ (listas de destinatários e assinaturas): aparecem e andam 4 na direção em que abrem, em 180, e somem em 120 (`movimento.md · Camadas · Popover de filtro, menu, lista de escolha, calendário`).
- **Preencher e esvaziar um chip** (o X da UC, os filtros de Motivos): a cor troca em 120, o texto novo entra pronto e os vizinhos se ajeitam no mesmo quadro (`movimento.md · Controles · Chip de filtro`).
- **Interruptor** (Usar limite da via, Exigir foto da situação, Motivo do cliente, Ativo no app): o botão desliza e o trilho troca de cor, juntos, em 120 (`movimento.md · Controles · Interruptor`).
- **Opção única e caixa** (Grupo e Quem escolhe no Novo motivo; UOs no app, na lista de escolha múltipla): o ponto ou o tique aparece em 120 (`movimento.md · Controles · Caixa de seleção e opção única`).
- **Alternador** (Frequência e Formato da Nova assinatura): o fundo da opção marcada desliza até a nova em 180 (`movimento.md · Controles · Alternador`). Os dias da Nova janela são chip de escolha: a cor troca em 120 (`movimento.md · Controles · Botão e chip`).
- **Campo**: o foco aparece na hora; o erro troca a borda e mostra a mensagem embaixo, só com opacidade, em 120, sem tremer (`movimento.md · Controles · Campo`).
- **Botão carregando** (Salvar, Criar, Criar assinatura, Reenviar agora, por um instante curto): o spinner gira no lugar do ícone, a largura não muda (`movimento.md · Controles · Botão carregando`).
- **Ordenar, filtrar e paginar** (o cabeçalho de Motivos, a Hora do histórico de envios, a busca, os chips e o rodapé dos 26 motivos): as linhas trocam no lugar, sem animar, e o rodapé fica (`movimento.md · Listas e dados · Ordenar, filtrar e paginar`).
- **Linha de tabela**: o fundo com o mouse em cima, em 120 (`movimento.md · Listas e dados · Linha de tabela e de lista`).
- **A situação da assinatura** (Envio falhou vira Reenviando) e o total trocam no lugar, sem piscar (`movimento.md · Listas e dados · Número ao vivo, contagem e status`). O ícone do Reenviando fica parado: é status, não carregamento (M6, M7). O aviso do topo sai junto com a mudança, sem movimento (`movimento.md · Camadas · Aviso no lugar`).
- **A linha que entra** (a assinatura criada, a lista criada, a pessoa do Adicionar pessoa, o destinatário adicionado) e a que sai (Excluir, Remover): entram e saem no lugar, junto com as outras, sem animar a altura (M5, M6).
- **Dica** (os ⓘ dos cabeçalhos, o dono da aba, o botão apagado e a seta apagada da paginação): espera 300 ms com o mouse parado, ou o foco do teclado, e aparece em 120; some em 120 (`movimento.md · Camadas · Dica`).
- **Barra de rolagem** da página (Notificações, os 26 motivos): o polegar troca de cor em 120 com o mouse em cima e no arrasto (`movimento.md · Controles · Barra de rolagem`).
- **No celular**: o histórico de envio, a folha de Filtros de Motivos e a lista da UC sobem da borda de baixo, com o véu, em 220, e voltam em 180 (`movimento.md · Camadas · Folha de baixo, no celular`).

## Em toda tela

- Na casca: o item do menu marca em 120 e a tela entra no lugar, sem transição (`movimento.md · Tela · Trocar de tela`); abaixo de 1200 a sidebar vira gaveta e entra em 220, com o véu, e volta em 180 (`movimento.md · Camadas · Sidebar por cima`); o menu da conta abre pra cima em 180 (`movimento.md · Camadas · Popover de filtro, menu, lista de escolha, calendário`).
