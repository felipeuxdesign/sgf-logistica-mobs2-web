# C-156 · Sem UC, sem data ou sem período, a tela pede o que falta

Seção: Filtros e estados (folhas 09, 16 e 17)

## Contexto

Filtros e estados (folhas 09, 16 e 17). Com o X em todo chip (C-155), a UC, a data e o período podem ficar vazios, e a tela que depende deles não tem o que mostrar.

## Decisão

O X esvazia o chip, e o conteúdo dá lugar ao pedido, no lugar e no tamanho dele (P6): o ícone do filtro (do dia, na data; do período, no período), o título (`Escolha a UC`, `Escolha a data`, `Escolha o período`), uma linha do que a tela mostra (`A lista mostra as rotas da UC escolhida.`) e o botão de escolher (`Escolher a UC`, `Escolher a data`, `Escolher o período`), que abre a lista do chip. Sem UC, a UO bloqueia (o chip apagado, com a dica `Escolha a UC primeiro`) e as ações que dependem dela apagam, dizendo o que falta (P7); sem data ou sem período, a UC e os outros recortes ficam. A barra fica no lugar. Nas telas de mapa, o painel pede e o mapa fica sem UO e sem ativo; nas de abas, as abas ficam e o conteúdo da aba pede. São 20 estados, só no computador: T01-08, T02-10, T03-11, T03-12, T04-17, T05-08, T06-10, T07-15, T07-16, T08-09, T08-10, T09-10, T09-11, T10-03, T10-04, T11-09, T11-10, T12-13, T13-03 e T13-04. No tablet e no celular vale a regra e o exemplo da 17, seção 5: o pedido numa caixa no lugar dos cartões, com a barra e o Filtros no lugar

## Por quê

Uma tela sem o recorte de que precisa não tem o que mostrar, e mostrar o último recorte escondido seria mentir sobre o que está na tela. O pedido diz o que falta e resolve ali mesmo, sem a pessoa procurar o chip

## Onde aparece

T01-08 · T02-10 · T03-11 · T03-12 · T04-17 · T05-08 · T06-10 · T07-15 · T07-16 · T08-09 · T08-10 · T09-10 · T09-11 · T10-03 · T10-04 · T11-09 · T11-10 · T12-13 · T13-03 · T13-04
