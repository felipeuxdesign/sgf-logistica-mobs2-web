# Movimento · T07 Controle de passagem

Valem as regras de `03-design-system/movimento.md` e da folha 21: hover e pressão em `--dur-fast` (120 ms, pressão é escala 0,97), popover, menu e toast em `--dur-base` (180 ms), modal e gaveta em `--dur-slow` (220 ms), dica depois de 300 ms e só com mouse, uma curva só (`--ease`), e a saída mais rápida que a entrada. Não anima: entrada de tela, número contando e nada em loop. Com reduzir movimento, tudo troca no lugar.

## Nesta tela

**Consulta por ponto**

- Trocar de aba: o traço desliza até a aba nova em 180 e o conteúdo troca no lugar, com opacidade, em 120. `movimento.md · Controles · Abas`
- A lista da UO, a do local salvo, o calendário da data e a lista da hora abrem 4 abaixo do campo e aparecem em 180; somem em 120. `movimento.md · Camadas · Popover de filtro, menu, lista de escolha, calendário`
- Marcar o local põe o ponto e o raio na hora; arrastar o ponto ou a borda segue o gesto, sem atraso, e o número do raio troca no lugar. `movimento.md · Mapa · Alça, ponto e raio`
- O mais e o menos do raio, as etiquetas dos favoritos, Limpar e Aplicar: mouse em cima e pressão em 120. `movimento.md · Controles · Botão e chip`
- Aplicar fica carregando por um instante curto, com o spinner no lugar do ícone. `movimento.md · Controles · Botão carregando`
- Aplicar fecha a consulta num resumo e mostra as passagens embaixo, no lugar, sem deslizar; editar reabre a consulta no lugar e a lista fica apagada até aplicar. `movimento.md · Listas e dados · Ordenar, filtrar e paginar`
- Com o resultado, a câmera vai até o enquadre do ponto e dos trajetos em 220; escolher uma passagem enquadra o trecho. `movimento.md · Mapa · Enquadrar`
- A passagem escolhida: a linha marca em 120 e o card abre no mapa, aparecendo e andando 4, em 180; sai em 120. O trecho de 5 min antes a 5 min depois fica parado, e os outros trajetos apagam em 120. Não tem player (C-224). `movimento.md · Listas e dados · Linha de tabela e de lista`, `Camadas · cartão do ativo` e `Mapa · Camadas`
- O popup do posicionamento do trecho (T07-17) abre junto da rodela em 180 e some em 120. `movimento.md · Camadas · popup do posicionamento`
- O painel rola por dentro; o polegar da barra troca de cor em 120. `movimento.md · Controles · Barra de rolagem`
- Salvar o favorito: a etiqueta entra no fim, no lugar, e o toast sobe 8 e aparece em 180, fica 4 s e some em 120. `movimento.md · Camadas · Toast`

**Locais salvos**

- Gerenciar locais salvos e Importar locais abrem o modal: o véu aparece e a caixa sobe 8, juntos, em 220; fecham em 180. Importar troca um modal pelo outro, sem empilhar. `movimento.md · Camadas · Modal`
- O ⋯ de cada local abre o menu em 180. `movimento.md · Camadas · menu`
- A planilha escolhida: a barra anda com o progresso de verdade enquanto lê. `movimento.md · Listas e dados · Envio de arquivo`

**Tripulações**

- A página rola, com a topbar, a barra e as abas presas. `movimento.md · Controles · Barra de rolagem`
- Os chips trocam a cor em 120 ao preencher e esvaziar; o Mais filtros abre como popover, em 180. `movimento.md · Controles · Chip de filtro` e `Camadas · Mais filtros`
- Filtrar e paginar trocam as linhas e os números no lugar, sem contar. `movimento.md · Listas e dados · Ordenar, filtrar e paginar` e `Número ao vivo, contagem e status`
- A linha: o fundo em 120 com o mouse em cima; o clique abre a linha do tempo no modal, em 220. Enviar por e-mail e Exportar também abrem modal. `movimento.md · Listas e dados · Linha de tabela e de lista` e `Camadas · Modal`

**Os estados**

- Sem resultado, sem ocorrência e o pedido do filtro que falta entram no lugar do conteúdo, sem movimento. `movimento.md · Camadas · Aviso no lugar`

**No celular**

- O painel, a passagem aberta e a lista do local salvo sobem da borda de baixo em 220 e voltam em 180; a linha do tempo abre em tela cheia. `movimento.md · Camadas · Folha de baixo, no celular`

## Em toda tela

- Na casca: o item do menu reage em 120; abaixo de 1200 a sidebar vira gaveta e entra em 220; o menu da conta abre pra cima em 180.
