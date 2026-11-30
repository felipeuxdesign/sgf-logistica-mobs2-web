# Movimento · T08 Gestão de viagens

Valem as regras de `03-design-system/movimento.md` e da folha 21: uma curva só (`--ease`), três durações (120 pro que responde ao gesto, 180 pro que abre perto, 220 pro que cobre a tela), a saída mais rápida que a entrada (M3), a dica depois de 300 e só com mouse, e nada em fila nem em laço. Não anima: entrada de tela, número contando, gráfico crescendo. Com reduzir movimento, tudo troca no lugar (M9). Nenhuma duração abaixo é nova: cada peça aponta pra linha da tabela.

## Nesta tela

**A lista e a barra**

- O chip, ao preencher e ao esvaziar no X: `movimento.md · Controles · Chip de filtro`, a cor em 120; os vizinhos se ajeitam no mesmo quadro, sem deslizar.
- A lista do chip, o calendário da Data e o Mais filtros: `movimento.md · Entrar e sair · Popover de filtro, menu, lista de escolha, calendário, Mais filtros…`. Abrem pra baixo: aparecem e andam 4 de cima, em 180; somem sem deslocar, em 120.
- Filtrar e ordenar: `movimento.md · Listas e dados · Ordenar, filtrar e paginar`. As linhas trocam no lugar.
- A linha da viagem, com o mouse em cima e escolhida: `movimento.md · Listas e dados · Linha de tabela e de lista`, o fundo em 120.
- O ⋯ da linha: a mesma linha do popover, pro menu. Abre embaixo do botão: aparece e anda 4 de cima, em 180; some em 120.
- O status que vira Cancelada, o 0 de 24, o resumo do dia e a etiqueta corrigido no km: `movimento.md · Listas e dados · Número ao vivo, contagem e status`. Trocam no lugar, sem piscar (M7).
- As dicas (o resumo do dia, a ajuda do Km realizado, a etiqueta corrigido, os itens apagados do menu, a UO apagada sem UC): `movimento.md · Entrar e sair · Dica`. Esperam 300 com o mouse parado e aparecem em 120; no toque não abrem.

**O detalhe da viagem**

- Trocar de viagem troca o detalhe no lugar, sem transição: nenhuma linha da tabela anima a troca do conteúdo (M1). O mapa enquadra a viagem nova: `movimento.md · Mapa · Enquadrar`, 220.
- O player (o mesmo do Replay desde 30/11, sem a régua): `movimento.md · Mapa · Player do Replay`. Reproduzir faz o veículo correr contínuo pelo realizado e o rastro crescer com ele; o posicionamento anterior e o próximo levam na hora, sem deslizar. Com reduzir movimento, ele toca, mas vai de ponto em ponto (`movimento.md`, Reduzir movimento e toque).
- Aproximar e Afastar: `movimento.md · Mapa · Zoom pelos botões`, um degrau em 180. Arrastar e a roda: `movimento.md · Mapa · Arrastar o mapa e a roda do mouse`, sem atraso e sem inércia.
- Paradas e Eventos: `movimento.md · Controles · Alternador`. O fundo da opção marcada desliza em 180, e o histórico troca no lugar, com opacidade, em 120, como nas abas (`movimento.md · Controles · Abas`).
- O Ver da linha dobrada: `movimento.md · Listas e dados · Grupo que recolhe`. As cinco paradas abrem no lugar, em altura e opacidade, em 180.

**Os modais**

- Fotos das entregas, Corrigir km realizado, Justificar não-entrega e Cancelar viagem: `movimento.md · Entrar e sair · Modal`. O véu aparece e a caixa sobe 8 e aparece, juntos, em 220; somem juntos, sem deslocar, em 180.
- A foto da fachada por cima do Justificar, e o Sair sem salvar: `movimento.md · Entrar e sair · Modal sobre modal`. Igual ao modal, e o de trás não se move.
- Nas fotos, a foto grande e a marca da miniatura trocam no lugar, sem deslizar (M1). No celular, o deslizar segue o dedo, sem atraso e sem inércia, como o arrastar do mapa, e a foto troca ao soltar.
- O Motivo do Justificar: a linha do popover, pra lista de escolha.
- Os campos: `movimento.md · Controles · Campo`. O foco aparece na hora; o erro troca a borda e a mensagem aparece embaixo, só com opacidade, em 120.
- Salvar correção, Salvar justificativa e Cancelar viagem, enquanto esperam: `movimento.md · Controles · Botão carregando`. O spinner gira no lugar do ícone, em 800 por volta, e a largura do botão não muda.
- O toast da viagem cancelada: `movimento.md · Entrar e sair · Toast`. Sobe 8 e aparece, em 180; fica 4000 (`--dur-toast`), e o tempo para com o mouse em cima; some sem deslocar, em 120.

**Os estados**

- O vazio do dia sem viagem e o pedido do sem UC e do sem data: `movimento.md · Entrar e sair · Aviso no lugar`. Entram no lugar do conteúdo, sem movimento.

**No celular**

- O ⋯ do cartão e o Filtros: `movimento.md · Entrar e sair · Folha de baixo, no celular`. A folha sobe da borda em 220, com o véu, e volta em 180.
- A viagem aberta em tela cheia: `movimento.md · Tela · Trocar de tela`. Entra no lugar, sem transição, e o voltar devolve a lista no mesmo ponto.
- Os modais em tela cheia: `movimento.md · Entrar e sair · Modal`.

**Pra outra tela**

- O Abrir a Programação do dia: `movimento.md · Tela · Trocar de tela`. A tela nova entra no lugar, sem transição.

## Em toda tela

- O item do menu reage em 120 (`movimento.md · Tela · Trocar de tela`).
- Abaixo de 1200, a sidebar vira gaveta: entra da esquerda em 220, com o véu, e volta em 180 (`movimento.md · Entrar e sair · Sidebar por cima, no tablet e no celular`).
- O menu da conta abre pra cima em 180 e some em 120 (`movimento.md · Entrar e sair · Popover…, menu…`).
- Botão e chip: a cor em 120 com o mouse em cima, e a escala a `--press-scale` na pressão (`movimento.md · Controles · Botão e chip`). O foco do teclado aparece na hora (`movimento.md · Tela · Foco pelo teclado`).
