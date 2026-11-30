# C-154 · A paginação de 20 em 20, com o rodapé embaixo do cartão

Seção: Tabelas e dados (folhas 08, 10 e 17)

## Contexto

Tabelas e dados (folhas 08, 10 e 17). Revista em 26/11/2026 pela C-213: o `Anterior` e o `Próxima` com palavra viraram uma seta de cada lado dos números. Entre 21 e 23/11 a lista paginava pelo que cabe na tela (19 linhas no 1440 × 1024), com o rodapé dentro do cartão: a página mudava com o monitor e o zoom, o rodapé repetia a informação (1–19 de 57 e Página 1 de 3), mostrava dois botões apagados numa página só e, grudado na última linha, lia como mais uma linha da tabela. E o time acha 50 por página pesado.

## Decisão

Toda tabela de tela de lista abre paginada, de 20 em 20, em todo tamanho, sem seletor de linhas por página; a linha do grupo não conta nos 20, e a página vai pra URL. O rodapé fica embaixo do cartão, fora dele, a 16, com 32 de altura e sem fundo: à esquerda, a faixa e o total com o nome do que a lista conta (`21–40 de 45 escalas`); à direita, uma seta de cada lado dos números das páginas (C-213), em botão fantasma do tamanho do número (28), com o nome acessível (`Página anterior`, `Próxima página`) e a dica, e os números a 4 um do outro, com a atual marcada como a aba do segmento; com mais de 7 páginas, a primeira, a última e as vizinhas da atual, com reticências (sempre 7 lugares, e o rodapé não muda de largura). Numa página só, só o total (`8 alertas`), sem botão; a Gestão de viagens, com o detalhe da viagem logo embaixo da lista, fica sem rodapé numa página só (os grupos e o resumo do dia já contam as viagens, e o detalhe mantém os 584). Na primeira e na última página, a seta do lado que acabou apaga e diz por quê na dica (`Esta é a primeira página`, `Esta é a última página`, P7). O cartão abraça as linhas: na última página ele encurta e o rodapé sobe junto. Filtrar e ordenar voltam pra página 1; trocar de página mantém filtro, ordem e marcação, leva a lista pro topo e mostra o esqueleto no lugar das linhas, com o rodapé parado. O grupo que passa de página repete a linha dele no topo da seguinte, com a contagem do grupo inteiro. A marcação segue de página em página: a caixa do cabeçalho marca a página; com ela inteira marcada e mais páginas, a barra de lote oferece marcar todos os do filtro e conta o que está marcado em todas as páginas; mudar o filtro desmarca. No tablet, igual (o rodapé, fora do cartão, não rola de lado com a tabela larga). No celular, a lista vem de 20 em 20, com o que já veio e o `Mostrar mais` (40, com 44 de toque) depois do último cartão; com tudo à vista, só o total; voltar do detalhe devolve a lista no mesmo ponto. Lista presa no mapa, tabelas dos Indicadores, abas de ajuste dos Parâmetros (Notificações e Identidade e acesso) e tabela de modal rolam inteiras, sem rodapé; sem dado, sem rodapé (P6)

## Por quê

A página tem que ser a mesma em todo monitor, pra o link e o "estava na página 2" valerem, e pra o servidor saber o que mandar. 20 é quase uma tela no 1440 × 1024 e no 1920 × 1080 (19 linhas à vista), menos da metade do peso de 50, e já era o número da T09 e do celular; os design systems de tabela de operação ficam entre 10 e 25 (Elastic, Ant, shadcn, Red Hat, Visa), e os 50 são de listas leves, de uma linha. O rodapé fora do cartão é o do shadcn, do Ant e do Atlassian: separa a navegação dos dados e não vira mais uma linha. Pesquisa inteira e fontes no pacote da v405 (`02-paginacao.md`). Felipe, 23/11: "a galera n gosta mto de 50 [...] esse parece q e colado na tabela"

Revisão de 23/11, à tarde: entram os números das páginas, pedido do Felipe ("a paginação precisa ter numeração pra saber pagina 2, o 3, 4. 5"). A operação fala em página, e com o Log de 90 dias ou as violações de um período a lista passa de 10 páginas; a faixa continua, porque diz quantas linhas, e o número diz qual página. No celular, o Mostrar mais continua.

Revisão de 26/11 (C-213): o `Anterior` e o `Próxima` com palavra ocupavam o lugar de três números e repetiam o que a posição já diz; a seta, do tamanho do número, deixa o rodapé mais curto e com a mesma largura em toda página. O resto desta decisão fica como está.

## Onde aparece

T02 · T03 · T04 · T07-10 · T07-11 · T08 · T09 · T10 · T13, nos três aparelhos
