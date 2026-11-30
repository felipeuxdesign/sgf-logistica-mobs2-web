# T10 · Registros de áreas

Cada entrada e saída nas áreas de alerta e o que virou infração. Registro não é infração: só vira quando passa da tolerância do lote, e o que fica abaixo não alerta, mas fica consultável. Entrada e saída do mesmo ativo na mesma área formam um episódio, e o detalhe vai do sensor ao lido.

Menu: Monitoramento · Quadros: 5 no computador, 3 no tablet e 3 no celular · Tipo: consulta (caminho é a ordem do fluxo; consulta fica fora da sequência)

## Elemento-assinatura

O episódio de área: entrada e saída do mesmo ativo na mesma área, com o tempo dentro (ou fora, na área de operação, desde a saída até a volta) e se virou infração (folha 12, Trecho do alerta e episódio de área).

## Chrome

Casca da 04 · barra da 16, abrindo com a UC (C-144), sem busca: UC, UO, Período (até 31 dias), Área, Uso, Situação e Ativo. Em 1440 cabe tudo; em 1280 Uso, Situação e Ativo vão pro Mais filtros, e em 1200 a Área também. Todo chip preenchido tem o X, inclusive a UC e o período (C-155); sem UC ou sem período, a tela pede o que falta no lugar do conteúdo, e a barra fica (C-156).

Os cinco números da 10 (Registros, Viraram infração, Em curso agora, Tempo em infração e Envios com falha) · Por área, as três áreas com a barra das infrações, que filtra a lista (`clique filtra · registro só vira infração depois da tolerância do lote`) · a lista na tabela da 10, com Entrada ordenada da mais recente pra mais antiga; toda linha tem a segunda linha, então a tabela é de 52 (C-212) · o detalhe em modal lg de 1040, da 09, com o mapa do episódio (12) e a linha do tempo, e Abrir no Replay e Ver alerta no rodapé.

A lista pagina de 20 em 20, com o rodapé embaixo do cartão, fora dele (C-154, com a seta da C-213): com os 6 registros, numa página só, fica só o total, `6 registros`, sem botão; sem dado, sem rodapé (P6). Quando a lista passa da altura, a página rola, com a barra de rolagem na borda da janela, a topbar, a barra e o cabeçalho da tabela presos, e o conteúdo a pelo menos 4 do trilho (folha 04, Onde rola; C-211 e C-216). O corpo do modal rola por dentro, e com o modal aberto a página de trás não rola.

## Semente

Com que dado a tela abre no protótipo:

16 e 17/09 (ontem e hoje), a UC Operação Belo Horizonte e a UO vazia: 6 registros, todos de 17/09, porque nenhum quadro tem registro de 16/09 (`04-dados/divergencias.md`, aviso 13). A A-02 · Anel Rodoviário é a mais visitada; o V-008 está dentro dela agora, em curso. A lista cabe numa página (`6 registros`).

## Regras

As regras do card da tela, na ordem do canvas. Elas são a norma do comportamento; `estados.md` diz como cada uma aparece nos quadros.

**R1 · Registro não é infração.** Cada entrada e saída numa área de alerta vira registro, e só vira infração quando passa da tolerância do lote. Entrada e saída do mesmo ativo na mesma área formam um episódio.

**R2 · A tela abre em ontem e hoje.** O registro de ativo ainda dentro da área aparece em curso, junto dos fechados, e o envio do alerta mostra quando precisou de nova tentativa.

**R3 · O detalhe vai do sensor ao lido.** Clicar no registro abre o episódio no mapa e a linha do tempo: a entrada, a hora em que virou infração e o envio do alerta até a leitura.

**R4 · Vindo de Áreas, a tela abre filtrada.** Ver registros, no painel da área, traz a área no filtro, com o X, e o período de ontem e hoje.

**R5 · O Replay do registro cobre o episódio inteiro.** Abre de 5 minutos antes da entrada a 5 depois da saída, parado na entrada; episódio em curso termina em agora.

**R6 · Período sem registro mantém a tabela.** As contagens ficam em zero, as áreas sem nada e a tabela fica com o cabeçalho e o vazio.

**R7 · A lista abre paginada, de 20 em 20.** O total fica embaixo da lista; com mais de uma página, a faixa, os números das páginas e uma seta de cada lado. Filtrar e ordenar voltam pra página 1. No celular, o Mostrar mais traz mais 20 no fim (10, 17).

**R8 · Sem UC ou sem período, a tela pede o que falta.** O X esvazia o chip, e o conteúdo dá lugar ao pedido, com o botão de escolher. Sem UC, a UO bloqueia e as ações que dependem dela apagam, dizendo o que falta; sem período, a UC e os outros recortes ficam. A barra fica no lugar (16).

## Quadros

A referência oficial de cada tela, momento e estado, no tamanho do aparelho. O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador. Os estados do filtro que falta só têm quadro no computador e valem pela regra nos outros aparelhos.

| Referência | Tipo | O quê | Desktop | Tablet | Celular |
|---|---|---|---|---|---|
| T10-00 | tela | ontem e hoje | [png](quadros/desktop/png/00-tela-ontem-e-hoje.png) · [html](quadros/desktop/html/00-tela-ontem-e-hoje.html) | [png](quadros/tablet/png/00-tela-ontem-e-hoje.png) · [html](quadros/tablet/html/00-tela-ontem-e-hoje.html) | [png](quadros/celular/png/00-tela-ontem-e-hoje.png) · [html](quadros/celular/html/00-tela-ontem-e-hoje.html) |
| T10-01 | momento | detalhe do registro em curso | [png](quadros/desktop/png/01-momento-detalhe-do-registro-em-curso.png) · [html](quadros/desktop/html/01-momento-detalhe-do-registro-em-curso.html) | [png](quadros/tablet/png/01-momento-detalhe-do-registro-em-curso.png) · [html](quadros/tablet/html/01-momento-detalhe-do-registro-em-curso.html) | [png](quadros/celular/png/01-momento-detalhe-do-registro-em-curso.png) · [html](quadros/celular/html/01-momento-detalhe-do-registro-em-curso.html) |
| T10-02 | estado | período sem registro | [png](quadros/desktop/png/02-estado-periodo-sem-registro.png) · [html](quadros/desktop/html/02-estado-periodo-sem-registro.html) | [png](quadros/tablet/png/02-estado-periodo-sem-registro.png) · [html](quadros/tablet/html/02-estado-periodo-sem-registro.html) | [png](quadros/celular/png/02-estado-periodo-sem-registro.png) · [html](quadros/celular/html/02-estado-periodo-sem-registro.html) |
| T10-03 | estado | sem UC · a tela pede a UC | [png](quadros/desktop/png/03-estado-sem-uc-a-tela-pede-a-uc.png) · [html](quadros/desktop/html/03-estado-sem-uc-a-tela-pede-a-uc.html) | só no computador (folha 17, seção 5) | só no computador (folha 17, seção 5) |
| T10-04 | estado | sem período · a tela pede o período | [png](quadros/desktop/png/04-estado-sem-periodo-a-tela-pede-o-periodo.png) · [html](quadros/desktop/html/04-estado-sem-periodo-a-tela-pede-o-periodo.html) | só no computador (folha 17, seção 5) | só no computador (folha 17, seção 5) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o que muda no tablet e no celular, em `responsivo.md`; o movimento, em `animacao.md`; e o que cada controle faz, em `../../09-interacao/telas/T10.md`.
