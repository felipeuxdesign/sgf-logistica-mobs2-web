# T09 · Violações e ocorrências

Os alertas do dia e a tratativa de cada um. A fila abre no que ainda precisa de alguém; o detalhe mostra o trecho no mapa, o que aconteceu, a regra e onde ela se configura, e guarda quem tratou. Trata-se um alerta por vez, no detalhe, ou vários de uma vez, pela barra de lote.

Menu: Monitoramento · Quadros: 12 no computador, 10 no tablet e 10 no celular · Tipo: caminho (caminho é a ordem do fluxo; consulta fica fora da sequência)

## Elemento-assinatura

A fila da tratativa: não tratado e em aberto primeiro, com a severidade de cada alerta, e o trecho do alerta no mapa do detalhe, em 6 px na cor da severidade por cima do realizado, com o previsto embaixo pra comparar (folha 12, Trecho do alerta e episódio de área).

## Chrome

Casca da 04 · barra da 16, abrindo com a busca e a UC (C-144): `Buscar rota ou motorista`, UC, UO e Data; em 1440, Rota, Alerta, Tratativa, Severidade e Ativo vão pro Mais filtros, que já abre contando 1 pela Tratativa; à direita, `Atualiza a cada 30 s`, que vira ⟳ 30 s quando falta lugar. Todo chip preenchido tem o X, inclusive a UC e a data (C-155); sem UC ou sem data, a tela pede o que falta no lugar do conteúdo, e a barra fica (C-156).

Os quatro números da 10 (Total, Não tratados, Em aberto e Tratados) · Por alerta, a lista de barras da 10 que filtra a fila (`clique filtra a fila`) · Alertas por hora, o gráfico por hora da 13 · a fila na tabela da 10: a caixa na 1ª coluna, Início ordenado do mais recente pro mais antigo, o Abrir no Replay no fim de cada linha e a barra de lote no topo; toda linha tem a segunda linha, então a tabela é de 52 (C-212) · o detalhe do alerta e o Tratar em lote abrem em modal da 09: o detalhe, lg de 1040, com o mapa do trecho (12) e a tratativa; o lote, md de 720.

A fila pagina de 20 em 20, com o rodapé embaixo do cartão, fora dele (C-154, com a seta da C-213): com os 8 do dia, numa página só, fica só o total, `8 alertas`, sem botão; sem dado, sem rodapé (P6). Quando a fila passa da altura, a página rola, com a barra de rolagem na borda da janela, a topbar, a barra e o cabeçalho da tabela presos, e o conteúdo a pelo menos 4 do trilho (folha 04, Onde rola; C-211 e C-216). O corpo do modal rola por dentro, e com o modal aberto a página de trás não rola.

## Semente

Com que dado a tela abre no protótipo:

Quinta 17/09 às 11:20, a UC Operação Belo Horizonte, a UO vazia e a Tratativa em não tratado e em aberto. 10 alertas no dia; a fila abre com os 8 que ainda pedem alguém, do início mais recente pro mais antigo, numa página só (`alertas.json`, `dias` e `paginacao`). O V-008 está parado há 15 min dentro da A-02, na R-008.

## Regras

As regras do card da tela, na ordem do canvas. Elas são a norma do comportamento; `estados.md` diz como cada uma aparece nos quadros.

**R1 · A fila abre no que ainda precisa de alguém.** A Tratativa já vem com não tratado e em aberto, e o Mais filtros mostra esse 1 aplicado. A tabela pagina de 20 em 20, com o total embaixo, e a busca de ativo aceita código, placa, modelo, funcionário e matrícula.

**R2 · Contagens e gráficos contam o dia inteiro da UC.** Os indicadores e as barras por alerta e por hora contam o dia da UC; os outros filtros só recortam a fila.

**R3 · O detalhe mostra o trecho no mapa e a tratativa.** Clicar num alerta abre o trecho no mapa, o que aconteceu e a tratativa. Num alerta tratado, a linha do tempo mostra quem tratou e quando.

**R4 · Marcar alertas abre a barra de lote.** A barra aparece no topo da tabela, e Tratar em lote aplica um motivo e uma descrição a todos os marcados. A marcação segue de uma página pra outra; com a página inteira marcada, a barra oferece marcar todos os do filtro e conta o que está marcado em todas as páginas (10).

**R5 · Parada não prevista explica a regra e onde se configura.** O detalhe diz o que conta como parada e mostra o limite do modelo do ativo, que se configura em Parâmetros.

**R6 · Dia sem alerta zera as contagens.** As contagens ficam em zero, as barras vazias e a fila mostra o vazio.

**R7 · O filtro que zera a fila não zera o dia.** As contagens e os gráficos seguem com o dia; a fila diz que é o filtro, com o botão Limpar filtros, e a linha de cima diz o recorte.

**R8 · Carregando, só o dado vira esqueleto.** Os rótulos e os nomes ficam; os números, as barras e as linhas viram esqueleto no formato deles. A tabela entra com o cabeçalho.

**R9 · Erro ao carregar ocupa o conteúdo inteiro.** Se o dia não carrega, um estado só fica no lugar do conteúdo, sem número pela metade, e a barra fica. Se cai depois de carregar, os dados ficam e o aviso entra em cima da fila.

**R10 · Sem UC ou sem data, a tela pede o que falta.** O X esvazia o chip, e o conteúdo dá lugar ao pedido, com o botão de escolher. Sem UC, a UO bloqueia e as ações que dependem dela apagam, dizendo o que falta; sem data, a UC e os outros recortes ficam. A barra fica no lugar (16).

## Quadros

A referência oficial de cada tela, momento e estado, no tamanho do aparelho. O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador. No celular, o T09-02 e o T09-03 são quadros que guardam o lugar: lote é tarefa de mesa (folha 10). Os estados do filtro que falta só têm quadro no computador e valem pela regra nos outros aparelhos.

| Referência | Tipo | O quê | Desktop | Tablet | Celular |
|---|---|---|---|---|---|
| T09-00 | tela | a fila do dia | [png](quadros/desktop/png/00-tela-a-fila-do-dia.png) · [html](quadros/desktop/html/00-tela-a-fila-do-dia.html) | [png](quadros/tablet/png/00-tela-a-fila-do-dia.png) · [html](quadros/tablet/html/00-tela-a-fila-do-dia.html) | [png](quadros/celular/png/00-tela-a-fila-do-dia.png) · [html](quadros/celular/html/00-tela-a-fila-do-dia.html) |
| T09-01 | momento | detalhe · não tratado | [png](quadros/desktop/png/01-momento-detalhe-nao-tratado.png) · [html](quadros/desktop/html/01-momento-detalhe-nao-tratado.html) | [png](quadros/tablet/png/01-momento-detalhe-nao-tratado.png) · [html](quadros/tablet/html/01-momento-detalhe-nao-tratado.html) | [png](quadros/celular/png/01-momento-detalhe-nao-tratado.png) · [html](quadros/celular/html/01-momento-detalhe-nao-tratado.html) |
| T09-02 | momento | dois marcados · barra de lote | [png](quadros/desktop/png/02-momento-dois-marcados-barra-de-lote.png) · [html](quadros/desktop/html/02-momento-dois-marcados-barra-de-lote.html) | [png](quadros/tablet/png/02-momento-dois-marcados-barra-de-lote.png) · [html](quadros/tablet/html/02-momento-dois-marcados-barra-de-lote.html) | [png](quadros/celular/png/02-momento-dois-marcados-barra-de-lote.png) · [html](quadros/celular/html/02-momento-dois-marcados-barra-de-lote.html) |
| T09-03 | momento | tratar em lote | [png](quadros/desktop/png/03-momento-tratar-em-lote.png) · [html](quadros/desktop/html/03-momento-tratar-em-lote.html) | [png](quadros/tablet/png/03-momento-tratar-em-lote.png) · [html](quadros/tablet/html/03-momento-tratar-em-lote.html) | [png](quadros/celular/png/03-momento-tratar-em-lote.png) · [html](quadros/celular/html/03-momento-tratar-em-lote.html) |
| T09-04 | momento | detalhe · tratado | [png](quadros/desktop/png/04-momento-detalhe-tratado.png) · [html](quadros/desktop/html/04-momento-detalhe-tratado.html) | [png](quadros/tablet/png/04-momento-detalhe-tratado.png) · [html](quadros/tablet/html/04-momento-detalhe-tratado.html) | [png](quadros/celular/png/04-momento-detalhe-tratado.png) · [html](quadros/celular/html/04-momento-detalhe-tratado.html) |
| T09-05 | momento | detalhe · parada não prevista | [png](quadros/desktop/png/05-momento-detalhe-parada-nao-prevista.png) · [html](quadros/desktop/html/05-momento-detalhe-parada-nao-prevista.html) | [png](quadros/tablet/png/05-momento-detalhe-parada-nao-prevista.png) · [html](quadros/tablet/html/05-momento-detalhe-parada-nao-prevista.html) | [png](quadros/celular/png/05-momento-detalhe-parada-nao-prevista.png) · [html](quadros/celular/html/05-momento-detalhe-parada-nao-prevista.html) |
| T09-06 | estado | dia sem alerta | [png](quadros/desktop/png/06-estado-dia-sem-alerta.png) · [html](quadros/desktop/html/06-estado-dia-sem-alerta.html) | [png](quadros/tablet/png/06-estado-dia-sem-alerta.png) · [html](quadros/tablet/html/06-estado-dia-sem-alerta.html) | [png](quadros/celular/png/06-estado-dia-sem-alerta.png) · [html](quadros/celular/html/06-estado-dia-sem-alerta.html) |
| T09-07 | estado | o filtro zerou a fila | [png](quadros/desktop/png/07-estado-o-filtro-zerou-a-fila.png) · [html](quadros/desktop/html/07-estado-o-filtro-zerou-a-fila.html) | [png](quadros/tablet/png/07-estado-o-filtro-zerou-a-fila.png) · [html](quadros/tablet/html/07-estado-o-filtro-zerou-a-fila.html) | [png](quadros/celular/png/07-estado-o-filtro-zerou-a-fila.png) · [html](quadros/celular/html/07-estado-o-filtro-zerou-a-fila.html) |
| T09-08 | estado | carregando | [png](quadros/desktop/png/08-estado-carregando.png) · [html](quadros/desktop/html/08-estado-carregando.html) | [png](quadros/tablet/png/08-estado-carregando.png) · [html](quadros/tablet/html/08-estado-carregando.html) | [png](quadros/celular/png/08-estado-carregando.png) · [html](quadros/celular/html/08-estado-carregando.html) |
| T09-09 | estado | erro ao carregar | [png](quadros/desktop/png/09-estado-erro-ao-carregar.png) · [html](quadros/desktop/html/09-estado-erro-ao-carregar.html) | [png](quadros/tablet/png/09-estado-erro-ao-carregar.png) · [html](quadros/tablet/html/09-estado-erro-ao-carregar.html) | [png](quadros/celular/png/09-estado-erro-ao-carregar.png) · [html](quadros/celular/html/09-estado-erro-ao-carregar.html) |
| T09-10 | estado | sem UC · a tela pede a UC | [png](quadros/desktop/png/10-estado-sem-uc-a-tela-pede-a-uc.png) · [html](quadros/desktop/html/10-estado-sem-uc-a-tela-pede-a-uc.html) | só no computador (folha 17, seção 5) | só no computador (folha 17, seção 5) |
| T09-11 | estado | sem data · a tela pede o dia | [png](quadros/desktop/png/11-estado-sem-data-a-tela-pede-o-dia.png) · [html](quadros/desktop/html/11-estado-sem-data-a-tela-pede-o-dia.html) | só no computador (folha 17, seção 5) | só no computador (folha 17, seção 5) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o que muda no tablet e no celular, em `responsivo.md`; o movimento, em `animacao.md`; e o que cada controle faz, em `../../09-interacao/telas/T09.md`.
