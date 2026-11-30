# Responsivo · T10 Registros de áreas

No código a tela é uma só, com breakpoints. Os quadros de tablet e de celular são a referência de aceite de cada faixa; a passada responsiva vem depois da tela pronta no computador. As regras gerais (gaveta, folha de baixo, tabela em cartão, toque de 44) estão em `../responsivo.md` e na folha 17; a casca no tablet e no celular, na folha 05.

## Tablet · 1024 × 768, deitado

- **Casca**: a sidebar vai pra gaveta, aberta pelo menu antes do nome da tela (folha 05).
- **Barra**: uma linha, com a UC inteira, a UO, o Período e a Área; o Uso, a Situação e o Ativo vão pro Mais filtros, que conta só o que tiver valor dentro (folha 16).
- **Números e Por área**: os cinco números numa linha; as três áreas do Por área em três colunas.
- **Lista**: a tabela rola de lado dentro do cartão quando não cabe, com a 1ª coluna presa (P8); o rodapé (`6 registros`) fica embaixo do cartão e não rola de lado.
- **Detalhe**: o modal lg vira 992, a largura menos 32, com o mapa e os dados lado a lado e a linha do tempo embaixo dos dados.
- **Estados**: o período sem registro é o do computador, com o vazio no lugar das linhas.

## Celular · 390 × 844

- **Barra**: `UC: BH` com o X e o Filtros, que abre a folha de baixo com UO, Período, Área, Uso, Situação e Ativo, na ordem da barra, com Limpar tudo e Aplicar (folha 07). Não tem busca.
- **O contador do Filtros**: nos quadros, conta o que saiu do jeito que a tela abre: nada no T10-00 e 1 no T10-02 (o período). A folha 07 diz que o contador conta o que tem valor (o período sempre tem); a divergência está anotada e, até decidir, vale o quadro da tela.
- **Números e Por área**: Registros na largura inteira, em cima; os outros quatro, dois por linha; o Por área (`toque filtra`) com as três áreas uma embaixo da outra.
- **Lista**: cada registro vira cartão (folha 10): a área com o ícone do uso e o uso embaixo, a situação, e Ativo · motorista, Entrada, Saída, Tempo e Alerta, com o ativo e a pessoa quebrando só entre blocos (P4). O cartão inteiro abre o detalhe.
- **Fim da lista**: de 20 em 20, com o Mostrar mais depois do último cartão; com tudo à vista, só o total, `6 registros` (R7, C-154, folha 17, seção 5). O quadro do celular não desenha o fim da lista; vale a regra.
- **Detalhe**: tela cheia, com o X à direita do título e o rodapé preso embaixo, com Abrir no Replay e Ver alerta. O mapa do episódio vem primeiro, depois as etiquetas, os dados e a linha do tempo. O X volta pra lista no mesmo ponto.

| Referência | Como fica |
|---|---|
| T10-00 | ontem e hoje · cartões |
| T10-01 | detalhe do registro em curso · tela cheia |
| T10-02 | período sem registro · rolado até o fim, com o vazio numa caixa no lugar dos cartões |

## Só no computador

O T10-03 (sem UC) e o T10-04 (sem período) não têm quadro de tablet e de celular. Valem pela regra e pelo exemplo da folha 17, seção 5: no tablet, o pedido é o do computador, no lugar do conteúdo, com a UO apagada sem UC; no celular, o pedido entra numa caixa no lugar dos números e dos cartões, com o botão de escolher, e a barra e o Filtros ficam no lugar.

## Entre os quadros

O que vale entre 1024 e 1440 e abaixo de 768 (os recortes que vão pro Mais filtros em 1280 e em 1200, a tabela que rola de lado, os cartões em duas colunas de 480 a 767) está em `../../10-responsividade/`.
