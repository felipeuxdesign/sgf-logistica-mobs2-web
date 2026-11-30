# Responsivo · T09 Violações e ocorrências

No código a tela é uma só, com breakpoints. Os quadros de tablet e de celular são a referência de aceite de cada faixa; a passada responsiva vem depois da tela pronta no computador. As regras gerais (gaveta, folha de baixo, tabela em cartão, toque de 44) estão em `../responsivo.md` e na folha 17; a casca no tablet e no celular, na folha 05.

## Tablet · 1024 × 768, deitado

- **Casca**: a sidebar vai pra gaveta, aberta pelo menu antes do nome da tela (folha 05).
- **Barra**: uma linha, com a busca, a UC encurtada com reticências e o nome inteiro na dica (`UC: Operação B…`), a UO, a Data e o Mais filtros com o 1 da Tratativa; o `Atualiza a cada 30 s` vira ⟳ 30 s, com o texto inteiro na dica (folha 16).
- **Números e gráficos**: os quatro números numa linha; o Por alerta e o Alertas por hora lado a lado embaixo.
- **Fila**: a tabela rola de lado dentro do cartão, com a 1ª coluna presa (P8): a Severidade e o Abrir no Replay ficam pra direita. O rodapé (`8 alertas`) fica embaixo do cartão e não rola de lado com a tabela.
- **Detalhe**: o modal lg vira 992, a largura menos 32; o Tratar em lote fica no md de 720, centrado.
- **Estados**: com a lista curta, a página rola e o quadro mostra o fim, com o estado inteiro (T09-06 e T09-07). O carregando e o erro são os do computador.

## Celular · 390 × 844

Tratar violação cabe no celular (folha 17, seção 4): a fila vira cartão e o detalhe abre em tela cheia. Lote não existe no celular (folha 10): os quadros do lote guardam o lugar na ordem.

- **Barra**: a busca em cima; embaixo, `UC: BH` com o X e o Filtros, que abre a folha de baixo com UO, Data, Rota, Alerta, Tratativa, Severidade e Ativo, na ordem da barra, com Limpar tudo e Aplicar (folha 07).
- **O contador do Filtros**: nos quadros, conta o que saiu do jeito que a tela abre: nada no T09-00, 1 no T09-06 (a data) e 1 no T09-07 (a severidade). A folha 07 diz outra coisa: o contador conta o que tem valor, e a tela que abre filtrada já nasce contando (a Data e a Tratativa). A divergência está anotada; até decidir, vale o quadro da tela.
- **Números e gráficos**: dois números por linha; o Por alerta (`toque filtra a fila`) e o Alertas por hora um embaixo do outro. O número de cada barra do gráfico aparece num toque, não no mouse em cima.
- **Fila**: cada alerta vira cartão (folha 10): a rota e a severidade em cima, a tratativa embaixo, e Alerta, Início, Fim e Ativo · motorista, com o ativo e a pessoa quebrando só entre blocos (P4). O cartão inteiro abre o detalhe; o Abrir no Replay fica no detalhe.
- **Fim da lista**: de 20 em 20, com o Mostrar mais depois do último cartão; com tudo à vista, só o total, `8 alertas` (C-154, folha 17, seção 5). O quadro do celular não desenha o fim da lista; vale a regra.
- **Detalhe**: tela cheia, com o X à direita do título e o rodapé preso embaixo. O mapa vem primeiro, depois a linha do tempo (quando tem), as etiquetas, os dados e a tratativa. No rodapé, Abrir no Replay e Salvar tratativa, com o porquê em cima quando apagado (T09-01, T09-05); no tratado, Abrir no Replay e Fechar (T09-04). O X volta pra lista no mesmo ponto.

| Referência | Como fica |
|---|---|
| T09-00 | a fila do dia · cartões |
| T09-01 | detalhe · não tratado · tela cheia |
| T09-02 | só no computador: o quadro guarda o lugar (`Seleção em lote`) |
| T09-03 | só no computador: o quadro guarda o lugar (`Tratar em lote`) |
| T09-04 | detalhe · tratado · tela cheia |
| T09-05 | detalhe · parada não prevista · tela cheia |
| T09-06 | dia sem alerta · rolado até a fila |
| T09-07 | o filtro zerou a fila · rolado até ela |
| T09-08 | carregando · esqueleto no formato do cartão |
| T09-09 | erro ao carregar · o estado numa caixa no lugar do conteúdo |

## Só no computador

O T09-10 (sem UC) e o T09-11 (sem data) não têm quadro de tablet e de celular. Valem pela regra e pelo exemplo da folha 17, seção 5: no tablet, o pedido é o do computador, no lugar do conteúdo, com a UO apagada sem UC; no celular, o pedido entra numa caixa no lugar dos números e dos cartões, com o botão de escolher, e a barra e o Filtros ficam no lugar.

## Entre os quadros

O que vale entre 1024 e 1440 e abaixo de 768 (a toolbar cedendo pro Mais filtros, a tabela que rola de lado, os cartões em duas colunas de 480 a 767) está em `../../10-responsividade/`.
