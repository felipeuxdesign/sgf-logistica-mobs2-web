# T13 · Log

Quem alterou cadastro, programação ou viagem, o quê e quando, inclusive as trocas feitas no app do funcionário. Só leitura: o log não se edita nem se apaga. A lista vem da alteração mais nova pra mais antiga, recortada pelo período (até 90 dias), pelo módulo, pela ação e pelo usuário, e pagina de 20 em 20: a semana de 10/09 a 17/09 tem 27 alterações, em duas páginas, e os 90 dias até 17/09 têm 193, em dez.

Menu: Configurações · Quadros: 9 no computador, 5 no tablet e 5 no celular · Tipo: consulta (caminho é a ordem do fluxo; consulta fica fora da sequência)

## Elemento-assinatura

A linha do log: a data e a hora, quem (o usuário da web pelo e-mail, que não se repete, porque o nome pode repetir; quando veio do app, a matrícula junto do nome, C-15; sem a rodela das iniciais, desde 02/12), o módulo, o registro, a ação na etiqueta e o detalhe com o antes → depois. Linha de 52, com o detalhe em até duas linhas (C-212). Na alteração com mudança, o detalhe fica em duas partes (01/12): em cima, o campo, o antes apagado e riscado, a seta e o depois em destaque, inteiros; embaixo, a nota, apagada. Sem mudança (tratativa, justificativa, publicação), a frase segue corrida.

## Chrome

- Casca das folhas 04 (computador) e 05 (tablet e celular).
- Barra de filtros da folha 16, sem busca: a UC na barra, primeira peça (C-144), o Período (até 90 dias, abre em ontem e hoje) e Módulo, Ação e Usuário, os três de escolha múltipla; à direita, Exportar, secundário. Em 1200, Ação e Usuário vão pro Mais filtros (folha 16). Todo chip preenchido termina no X, que esvazia só ele, a UC e o Período inclusive (C-155); sem UC ou sem período, a tela pede o que falta (C-156, T13-03 e T13-04).
- A tabela da folha 10, de duas linhas: toda linha com 52, e o cabeçalho com 36 (C-212). Abre ordenada por Data e hora, da mais nova pra mais antiga, com a seta no cabeçalho (C-66). Sem caixa, sem ⋯ e sem detalhe: o log só se lê. O detalhe que passa de duas linhas corta com reticências, e o texto inteiro vem na dica (folha 10); na alteração com mudança, o que corta é a nota, e o antes e o depois ficam sempre à vista.
- A paginação de 20 em 20, com o rodapé embaixo do cartão, fora dele, a 16 (C-154, com a seta da C-213): à esquerda, a faixa e o total (`1–20 de 27 registros`); à direita, os números das páginas, com a atual marcada, e uma seta de cada lado, que apaga do lado que acabou e diz por quê na dica. Numa página só, só o total (`12 registros`); com mais de 7 páginas, sete lugares, com reticências (`1 2 3 4 5 … 10`, folha 08).
- A rolagem (C-211 e C-216, R7): a página de 20 não cabe na janela; ela rola com a topbar, a barra de filtros e o cabeçalho da tabela presos, e o rodapé vem no fim. A barra de rolagem fica na borda da janela, com o trilho começando embaixo do cabeçalho preso (T13-05, T13-07 e T13-08).
- O modal md de exportação da folha 09, o mesmo do Log de alterações nos Relatórios (folha 13), com o recorte da tela (T13-01). O recorte sem alteração da folha 09: o cabeçalho da tabela fica, e o vazio vai até o pé do conteúdo (C-77, T13-02).

## Semente

Com que dado a tela abre no protótipo:

Ontem e hoje (16/09 e 17/09 até 11:20), na UC do usuário: 12 alterações, numa página só (`12 registros`). Uma veio do app: a funcionário da R-022 trocou o auxiliar no pátio do CD Contagem, antes da saída. Trocando o período pra 10/09 a 17/09, a semana: 27 alterações, em duas páginas (T13-05 e T13-06, `log.json`, `semana`). Pra 20/06 a 17/09, o limite de 90 dias: 193, em dez páginas (T13-07 e T13-08, `volume.json`, caso `log-de-90-dias`).

## Regras

As regras de comportamento do card da tela, na ordem do canvas, com o título e o texto do card.

**R1 · O log só se lê.** Nenhuma linha se edita nem se apaga. O log mostra quem alterou cadastro, programação ou viagem, o quê e quando, inclusive as trocas feitas no app do funcionário.

**R2 · A tela abre em ontem e hoje, a mais recente em cima.** A lista vem por data e hora, da alteração mais nova para a mais antiga. Período, Módulo, Ação e Usuário recortam a lista, e o período vai até 90 dias.

**R3 · Cada linha diz quem, onde e o antes e o depois.** A linha traz data e hora, usuário, módulo, registro, ação e o detalhe. Na alteração com mudança, o detalhe mostra o campo, o antes riscado e o depois em destaque, e a nota embaixo (01/12; o mock escreve `Campo: antes → depois · nota`); sem mudança, a frase segue corrida. O usuário da web aparece pelo e-mail, que não se repete (02/12; o nome pode repetir), e a alteração feita no app mostra a matrícula junto do nome.

**R4 · Exportar leva o recorte da tela.** O modal já abre com o período, o módulo, a ação e o usuário aplicados na tela. Datas e horas são obrigatórias, o formato é PDF ou Excel e o limite continua 90 dias.

**R5 · Recorte sem alteração mantém a tabela.** Quando nada mudou no período e nos filtros, o cabeçalho da tabela fica, e a mensagem no meio pede para ampliar o período ou limpar os filtros, com o botão Limpar filtros.

**R6 · A lista abre paginada, de 20 em 20.** O total fica embaixo da lista; com mais de uma página, a faixa, os números das páginas e uma seta de cada lado. Filtrar e ordenar voltam pra página 1. No celular, o Mostrar mais traz mais 20 no fim (10, 17). A semana de 10/09 a 17/09 tem 27 alterações: duas páginas no computador e no tablet, e o Mostrar mais no celular (T13-05 e T13-06).

**R7 · A página rola, e o cabeçalho da tabela fica preso.** A página de 20 não cabe na janela: ela rola com a topbar, a barra e o cabeçalho da tabela presos, e o rodapé vem no fim. Os 90 dias até 17/09 têm 193 alterações, em dez páginas (T13-07 e T13-08).

**R8 · Sem UC ou sem período, a tela pede o que falta.** O X esvazia o chip, e o conteúdo dá lugar ao pedido, com o botão de escolher. Sem UC, a UO bloqueia e as ações que dependem dela apagam, dizendo o que falta; sem período, a UC e os outros recortes ficam. A barra fica no lugar (16).

## Quadros

A referência oficial de cada tela, momento e estado, no tamanho do aparelho. O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador.

| Referência | Tipo | O quê | Desktop | Tablet | Celular |
|---|---|---|---|---|---|
| T13-00 | tela | ontem e hoje | [png](quadros/desktop/png/00-tela-ontem-e-hoje.png) · [html](quadros/desktop/html/00-tela-ontem-e-hoje.html) | [png](quadros/tablet/png/00-tela-ontem-e-hoje.png) · [html](quadros/tablet/html/00-tela-ontem-e-hoje.html) | [png](quadros/celular/png/00-tela-ontem-e-hoje.png) · [html](quadros/celular/html/00-tela-ontem-e-hoje.html) |
| T13-01 | momento | exportar | [png](quadros/desktop/png/01-momento-exportar.png) · [html](quadros/desktop/html/01-momento-exportar.html) | [png](quadros/tablet/png/01-momento-exportar.png) · [html](quadros/tablet/html/01-momento-exportar.html) | [png](quadros/celular/png/01-momento-exportar.png) · [html](quadros/celular/html/01-momento-exportar.html) |
| T13-02 | estado | recorte sem alteração | [png](quadros/desktop/png/02-estado-recorte-sem-alteracao.png) · [html](quadros/desktop/html/02-estado-recorte-sem-alteracao.html) | [png](quadros/tablet/png/02-estado-recorte-sem-alteracao.png) · [html](quadros/tablet/html/02-estado-recorte-sem-alteracao.html) | [png](quadros/celular/png/02-estado-recorte-sem-alteracao.png) · [html](quadros/celular/html/02-estado-recorte-sem-alteracao.html) |
| T13-03 | estado | sem UC · a tela pede a UC | [png](quadros/desktop/png/03-estado-sem-uc-a-tela-pede-a-uc.png) · [html](quadros/desktop/html/03-estado-sem-uc-a-tela-pede-a-uc.html) | só no computador (folha 17, seção 5) | só no computador (folha 17, seção 5) |
| T13-04 | estado | sem período · a tela pede o período | [png](quadros/desktop/png/04-estado-sem-periodo-a-tela-pede-o-periodo.png) · [html](quadros/desktop/html/04-estado-sem-periodo-a-tela-pede-o-periodo.html) | só no computador (folha 17, seção 5) | só no computador (folha 17, seção 5) |
| T13-05 | momento | a semana · a 1ª página, rolada até o fim | [png](quadros/desktop/png/05-momento-a-semana-a-1a-pagina-rolada-ate-o-fim.png) · [html](quadros/desktop/html/05-momento-a-semana-a-1a-pagina-rolada-ate-o-fim.html) | [png](quadros/tablet/png/05-momento-a-semana-a-1a-pagina-rolada-ate-o-fim.png) · [html](quadros/tablet/html/05-momento-a-semana-a-1a-pagina-rolada-ate-o-fim.html) | [png](quadros/celular/png/05-momento-a-semana-a-1a-pagina-rolada-ate-o-fim.png) · [html](quadros/celular/html/05-momento-a-semana-a-1a-pagina-rolada-ate-o-fim.html) |
| T13-06 | momento | a semana · a 2ª página | [png](quadros/desktop/png/06-momento-a-semana-a-2a-pagina.png) · [html](quadros/desktop/html/06-momento-a-semana-a-2a-pagina.html) | [png](quadros/tablet/png/06-momento-a-semana-a-2a-pagina.png) · [html](quadros/tablet/html/06-momento-a-semana-a-2a-pagina.html) | [png](quadros/celular/png/06-momento-a-semana-a-2a-pagina.png) · [html](quadros/celular/html/06-momento-a-semana-a-2a-pagina.html) |
| T13-07 | momento | os 90 dias · a 1ª página de 10, no topo | [png](quadros/desktop/png/07-momento-os-90-dias-a-1a-pagina-de-10-no-topo.png) · [html](quadros/desktop/html/07-momento-os-90-dias-a-1a-pagina-de-10-no-topo.html) | só no computador (caso de volume) | só no computador (caso de volume) |
| T13-08 | momento | os 90 dias · a 1ª página rolada até o fim, o rodapé com as 10 páginas | [png](quadros/desktop/png/08-momento-os-90-dias-a-1a-pagina-rolada-ate-o-fim-o-rodape-com-as-10-paginas.png) · [html](quadros/desktop/html/08-momento-os-90-dias-a-1a-pagina-rolada-ate-o-fim-o-rodape-com-as-10-paginas.html) | só no computador (caso de volume) | só no computador (caso de volume) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o que muda no tablet e no celular, em `responsivo.md`; o movimento, em `animacao.md`; cada controle, em `../../09-interacao/telas/T13.md`.
