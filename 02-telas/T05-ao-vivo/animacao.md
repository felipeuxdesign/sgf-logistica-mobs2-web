# Movimento · T05 Ao vivo

Valem as regras de `03-design-system/movimento.md` e da folha 21: uma curva só (`--ease`), três durações (120 pro que responde ao gesto, 180 pro que abre perto, 220 pro que cobre a tela), a saída mais rápida que a entrada (M3), a dica depois de 300 e só com mouse, e nada em fila nem em laço. Não anima: entrada de tela, número contando, marcador pulsando. Com reduzir movimento, tudo troca no lugar e o veículo pula pra posição nova (M9). Nenhuma duração abaixo é nova: cada peça aponta pra linha da tabela.

## Nesta tela

**No mapa**

- O veículo, a cada 30 s: `movimento.md · Mapa · Veículo`. Quem está em movimento e tem trecho no mock desliza em linha reta até a posição nova e gira pro rumo novo, em 600, linear, e para antes da próxima parada (P-09). No mock, só o V-014 anda.
- O halo do ativo em foco: `movimento.md · Mapa · Ativo em foco`. Aparece em 180 e fica, sem pulsar; sai em 120. O selo de alerta também não pulsa (M6).
- Marcar a UO ou a rota, e o Centralizar: `movimento.md · Mapa · Enquadrar`. A câmera vai até o enquadre em 220.
- Aproximar e Afastar: `movimento.md · Mapa · Zoom pelos botões`, um degrau em 180. Arrastar e a roda: `movimento.md · Mapa · Arrastar o mapa e a roda do mouse`, sem atraso e sem inércia.
- Cada caixa de Camadas: `movimento.md · Mapa · Camadas`. O que liga aparece com opacidade em 180; o que desliga some em 120. A legenda acompanha no mesmo quadro.
- A roda do agrupamento (R11): `movimento.md · Mapa · Camadas`, como uma camada que liga. Os veículos e os fios aparecem em volta do ponto com opacidade em 180 e somem em 120; nada voa do centro.

**O que abre por cima do mapa**

- O cartão do ativo: `movimento.md · Entrar e sair · Popover de filtro, menu, lista de escolha, calendário, Mais filtros, cartão do ativo…`. Preso embaixo à esquerda, abre pra cima: aparece e anda 4 de baixo, em 180; some sem deslocar, em 120. O mapa enquadra a rota ao lado dele no mesmo gesto (Enquadrar, 220).
- Camadas e o Painel do CD: a mesma linha do popover. Abrem ao lado do botão, pra esquerda: aparecem e andam 4 da direita, em 180; somem em 120. Nenhuma linha nomeia o Painel do CD; ele abre perto, colado no botão, então segue a do popover (M2), e não os 220 de antes.
- A Legenda: a mesma linha. Abre em cima do próprio botão: aparece e anda 4 de baixo, em 180; some em 120.
- A lista de UCs do chip e o seletor da UO do Painel do CD: a mesma linha, abrindo pra baixo (vêm de 4 acima).
- As dicas (o funcionário logado ou sem login, os bloqueados): `movimento.md · Entrar e sair · Dica`. Esperam 300 com o mouse parado e aparecem em 120; no toque não abrem.

**No painel**

- A seta da linha da UO (e da rota, na aba Por rota): `movimento.md · Listas e dados · Grupo que recolhe`. A seta gira 90 graus e as linhas abrem em altura e opacidade, em 180; recolher leva 120.
- A caixa da UO e a do ativo: `movimento.md · Controles · Caixa de seleção e opção única`, 120. A caixa pela metade troca no mesmo quadro.
- A linha do ativo, com o mouse em cima e marcada: `movimento.md · Listas e dados · Linha de tabela e de lista`, o fundo em 120.
- As abas Por UO e Por rota: `movimento.md · Controles · Abas`. O traço desliza em 180, e a lista troca no lugar, com opacidade, em 120.
- O chip da UC, ao esvaziar no X e ao preencher: `movimento.md · Controles · Chip de filtro`, 120; o pedido do T05-08 entra no lugar da lista, sem movimento (`movimento.md · Entrar e sair · Aviso no lugar`).
- A lista que rola: segue o gesto, sem animação. A linha da UO presa e o fio de baixo aparecem e somem na hora: nenhuma linha da tabela anima a linha presa (M1). A barra: `movimento.md · Controles · Barra de rolagem`, a cor do polegar em 120.

**Os números e os estados**

- A contagem do mapa, o rodapé da contagem e a linha de baixo de cada ativo: `movimento.md · Listas e dados · Número ao vivo, contagem e status`. Trocam no lugar, sem contar e sem piscar (M7). No Painel do CD, o Atrasado que sobe pro topo troca de lugar sem deslizar (`movimento.md · Listas e dados · Ordenar, filtrar e paginar`).
- Abrindo (T05-06): `movimento.md · Listas e dados · Esqueleto`. O esqueleto fica parado, sem brilho; o conteúdo entra no mesmo lugar, com opacidade, em 120. O spinner do `Carregando posições` gira em 800 por volta, linear (`movimento.md · Os tokens · --dur-spin`), e continua com reduzir movimento.
- Sem atualização (T05-07): `movimento.md · Entrar e sair · Aviso no lugar`. O aviso aparece sem movimento e fica até voltar.

**No celular**

- O painel, o cartão do ativo, o Painel do CD e as Camadas: `movimento.md · Entrar e sair · Folha de baixo, no celular`. A folha sobe da borda em 220 e volta em 180.

**Pra outra tela**

- Replay e Ver viagem: `movimento.md · Tela · Trocar de tela`. A tela nova entra no lugar, sem transição.

## Em toda tela

- O item do menu reage em 120 (`movimento.md · Tela · Trocar de tela`).
- Abaixo de 1200, a sidebar vira gaveta: entra da esquerda em 220, com o véu, e volta em 180 (`movimento.md · Entrar e sair · Sidebar por cima, no tablet e no celular`).
- O menu da conta abre pra cima em 180 e some em 120 (`movimento.md · Entrar e sair · Popover…, menu…`).
- Botão e chip: a cor em 120 com o mouse em cima, e a escala a `--press-scale` na pressão (`movimento.md · Controles · Botão e chip`). O foco do teclado aparece na hora (`movimento.md · Tela · Foco pelo teclado`).
