# T08 · Gestão de viagens

Conferir a execução de cada viagem do dia: o previsto contra o realizado, o histórico por parada, os eventos do app, as fotos das entregas, a correção do realizado quando a telemetria erra, a justificativa da não-entrega e o cancelamento da viagem que não vai mais rodar. A lista e o detalhe da viagem escolhida moram na mesma página: a lista em cima, o detalhe embaixo, e trocar de viagem troca o detalhe no lugar.

Menu: Monitoramento · Quadros: 11 no computador, 9 no tablet e 9 no celular · Tipo: caminho (caminho é a ordem do fluxo; consulta fica fora da sequência)

## Elemento-assinatura

A viagem num cartão, embaixo da lista: o mapa em painel com o player do Replay (o tocar e pausar num botão só, o parar, o posicionamento anterior e o próximo, e o chip da velocidade; 30/11, no lugar da régua; C-228), ao lado do previsto × realizado e do histórico por parada, com o previsto e o realizado lado a lado (folha 12, Mapa em painel).

## Chrome

Casca da folha 04 · a barra de filtros da folha 16, numa linha e sem busca: a UC, o primeiro chip (C-144), a UO, a Data (dia único), a Rota, o Status e o Funcionário. Todo chip preenchido termina no X, que esvazia só ele (C-155); a barra não tem Limpar (C-143). À direita, o resumo do dia, na forma curta: a bolinha de cada status com o número, e o texto inteiro na dica (folha 16, C-144). Em 1280, Status e Funcionário vão pro Mais filtros; em 1200, também a Rota (folha 16).

A lista é a tabela da folha 10, com a linha de 40 (C-212):

- agrupada por UO enquanto a UO está vazia (`CD Barreiro · 2 viagens`, R1), com a linha do grupo de 36;
- ordenada por Rota, com a seta no cabeçalho; as colunas são Rota, Veículo, Funcionário, Entregas, Km previsto, Km realizado (com a ajuda por ícone) e Status (bolinha e rótulo, P1; Cancelada é o anel cinza);
- o ⋯ no fim de cada linha abre as ações da viagem, no menu da folha 07 (C-45);
- a viagem escolhida fica com a linha marcada.

A paginação (C-154, C-213, R11): a lista abre paginada, de 20 em 20. Numa página só, a Gestão de viagens fica sem rodapé: os grupos e o resumo do dia já contam as viagens, e o detalhe fica com a altura toda. Com mais de uma página, o rodapé fica entre a lista e o detalhe, com a faixa, os números das páginas e uma seta de cada lado. Com o mock, é sempre uma página; o dia com 22 viagens (T08-13, sem quadro) tem duas.

O detalhe da viagem, embaixo da lista, tem 584 no quadro (no computador, em janela mais baixa, encolhe até 470 quando isso faz a página caber; com a lista comprida, é ela que rola, em cima dele; 03/12):

- à esquerda, o cartão do mapa, de 800: o título `Execução da R-014`, a etiqueta do veículo e do funcionário (o funcionário só quando cabe inteiro; sem lugar, fica o veículo, e o funcionário segue na linha marcada da lista; 03/12) e o status; o mapa da viagem, com a rota prevista inteira, contínua e clara (C-231, 03/12), a mesma do Replay, o percorrido por cima, sólido, da saída da UO (o trecho até a 1ª entrega também; 02/12), e as paradas no estado delas (folha 11); por cima do mapa, o player do Replay no alto à esquerda (o tocar e pausar num botão só, o Parar, o posicionamento anterior e o próximo, o chip da velocidade e, na viagem em andamento, `ao vivo` no fim; 30/11, no lugar da régua; cada botão com a dica do nome, 02/12; C-228) e o zoom com a mira do Centralizar embaixo à direita, a 40 (folha 12; a mira desde 02/12, C-228). O cartão do mapa tem contexto próprio de empilhamento, e a borda dele nunca risca o modal (C-217);
- à direita, o Previsto × realizado, com seis números (saída da UO, km, entregas, pontualidade ou chegada na UO, custo e km ocioso), e embaixo o histórico, com as abas Paradas e Eventos e o `Fotos das entregas`. Em Paradas, as fechadas antes das últimas cinco dobram numa linha, com o Ver (C-11), e parada fechada tem a câmera antes do realizado (C-44).

Os modais são os da folha 09, com o rodapé que diz o que fazem (C-142): Fotos das entregas (as fotos da folha 13), Corrigir km realizado (o corrigido da folha 15), Justificar não-entrega e Cancelar viagem, os três de exceção com o aviso em cima. O toast é o da folha 09.

A rolagem (C-211, C-214, C-216, C-229, P11): no computador cabe tudo, e em janela mais baixa que o quadro o detalhe encolhe até 470 quando isso faz a página caber: cabe a janela do navegador num monitor Full HD (1920 × 947, ou 1920 × 915 com a barra de favoritos; 03/12). Quando a lista não cabe inteira com o detalhe em 470 (um dia com 20 viagens), ela rola dentro do cartão dela, em cima, e o detalhe fica embaixo, com 470, à vista sem rolar a página (03/12, como a caixa de entrada com a leitura embaixo): o cabeçalho da tabela e a linha do grupo ficam presos, o grupo seguinte empurra o anterior, e a barra começa abaixo do cabeçalho. A lista guarda pelo menos o cabeçalho, o primeiro grupo e três viagens. Quando nem isso cabe (1366 × 768, 1280 × 720), a lista fica inteira, o detalhe fica com os 584 do quadro e o histórico inteiro, pra não ficar uma rolagem dentro da outra, e a página rola, com a topbar e a barra presas e a barra de rolagem na borda da janela. O histórico rola dentro do cartão dele quando não cabe (as cinco paradas abertas pelo Ver, uma lista de eventos longa, o detalhe encolhido), com a barra dentro do cartão.

## Semente

Com que dado a tela abre no protótipo:

Quinta, 17/09, com a UC preenchida, a UO vazia e a data de hoje: as 4 viagens agrupadas por UO, e a R-014 do V-014 escolhida, em andamento às 11:20.

## Regras

**R1 · A tela abre no dia, com uma viagem escolhida.** A viagem mostra o mapa em painel, previsto contra realizado e o histórico por parada; a tabela agrupa por UO enquanto a UO está vazia. Pelo Ver viagem, abre no dia dela, já escolhida.

**R2 · O histórico dobra as paradas antigas.** As paradas fechadas antes das últimas cinco dobram numa linha, para a próxima aparecer sem rolar. Parada fechada tem a câmera antes do realizado, que abre as fotos dela.

**R3 · Eventos mostra o que o app mandou.** Entra tudo o que o app do funcionário enviou, inclusive a troca de equipe feita no pátio, antes da saída.

**R4 · As fotos abrem na foto da parada.** Abrem pelo botão do histórico ou pela câmera de uma parada, e aí já na foto dela. A foto vem grande, com a fila das fotos organizada por parada.

**R5 · Corrigir km é exceção, com justificativa.** Salvo, o km aparece com a etiqueta corrigido na tabela e no previsto contra realizado. O valor da telemetria continua consultável no histórico e no Log.

**R6 · Justificar não-entrega pede permissão própria.** Abre pela parada não entregue, no mapa ou em Paradas. É ação de exceção, como corrigir viagem e tratar violação, e o motivo do funcionário continua consultável.

**R7 · O ⋯ da linha diz por que a ação não vale.** Corrigir km espera a viagem concluir, e Cancelar viagem fica indisponível na concluída. Cada ação indisponível mostra o motivo no próprio item.

**R8 · Cancelar viagem não tem desfazer.** Só vale em viagem não iniciada ou em andamento, com a permissão de corrigir viagem. O modal diz o que acontece e pede justificativa; o botão de sair é Voltar, para não ter dois Cancelar.

**R9 · Viagem cancelada fecha as entregas e avisa o app.** As entregas fecham com o motivo Rota cancelada pela torre, o resumo do dia conta a cancelada e o toast confirma, sem Desfazer. O app recebe o estado, sem o motivo, e o Log registra Cancelamento.

**R10 · Dia sem viagem leva para a Programação do dia.** A tabela fica com o cabeçalho e o vazio no lugar dela e do painel da viagem, e a barra perde o resumo do dia. O botão leva para a Programação do dia, onde a escala nasce.

**R11 · A lista abre paginada, de 20 em 20.** Com mais de uma página, a faixa, os números das páginas e uma seta de cada lado ficam embaixo da lista, antes do detalhe da viagem. Numa página só, sem rodapé: os grupos e o resumo do dia já contam as viagens, e o detalhe fica com a altura toda. Filtrar volta pra página 1 (10).

**R12 · Sem UC ou sem data, a tela pede o que falta.** O X esvazia o chip, e o conteúdo dá lugar ao pedido, com o botão de escolher. Sem UC, a UO bloqueia e as ações que dependem dela apagam, dizendo o que falta; sem data, a UC e os outros recortes ficam. A barra fica no lugar (16).

**R13 · O mapa da viagem toca como o Replay.** O player do Replay fica no canto do mapa: tocar e pausar (um botão só), parar, anterior, próximo e a velocidade; abre no fim, com o ao vivo na viagem em andamento. As paradas seguem o instante, e o cartão da parada é o do Replay (T08-11, T08-12). O mapa mostra a rota prevista inteira, a mesma do Replay, e o percorrido por cima, sólido, da saída da UO (02/12).

## Quadros

A referência oficial de cada tela, momento e estado, no tamanho do aparelho. O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador. O sem UC e o sem data só têm quadro no computador: no tablet e no celular valem pela regra (`responsivo.md`).

| Referência | Tipo | O quê | Desktop | Tablet | Celular |
|---|---|---|---|---|---|
| T08-00 | tela | R-014 em andamento | [png](quadros/desktop/png/00-tela-r-014-em-andamento.png) · [html](quadros/desktop/html/00-tela-r-014-em-andamento.html) | [png](quadros/tablet/png/00-tela-r-014-em-andamento.png) · [html](quadros/tablet/html/00-tela-r-014-em-andamento.html) | [png](quadros/celular/png/00-tela-r-014-em-andamento.png) · [html](quadros/celular/html/00-tela-r-014-em-andamento.html) |
| T08-01 | momento | R-022 concluída | [png](quadros/desktop/png/01-momento-r-022-concluida.png) · [html](quadros/desktop/html/01-momento-r-022-concluida.html) | [png](quadros/tablet/png/01-momento-r-022-concluida.png) · [html](quadros/tablet/html/01-momento-r-022-concluida.html) | [png](quadros/celular/png/01-momento-r-022-concluida.png) · [html](quadros/celular/html/01-momento-r-022-concluida.html) |
| T08-02 | momento | fotos das entregas | [png](quadros/desktop/png/02-momento-fotos-das-entregas.png) · [html](quadros/desktop/html/02-momento-fotos-das-entregas.html) | [png](quadros/tablet/png/02-momento-fotos-das-entregas.png) · [html](quadros/tablet/html/02-momento-fotos-das-entregas.html) | [png](quadros/celular/png/02-momento-fotos-das-entregas.png) · [html](quadros/celular/html/02-momento-fotos-das-entregas.html) |
| T08-03 | momento | corrigir km realizado | [png](quadros/desktop/png/03-momento-corrigir-km-realizado.png) · [html](quadros/desktop/html/03-momento-corrigir-km-realizado.html) | [png](quadros/tablet/png/03-momento-corrigir-km-realizado.png) · [html](quadros/tablet/html/03-momento-corrigir-km-realizado.html) | [png](quadros/celular/png/03-momento-corrigir-km-realizado.png) · [html](quadros/celular/html/03-momento-corrigir-km-realizado.html) |
| T08-04 | momento | justificar não-entrega | [png](quadros/desktop/png/04-momento-justificar-nao-entrega.png) · [html](quadros/desktop/html/04-momento-justificar-nao-entrega.html) | [png](quadros/tablet/png/04-momento-justificar-nao-entrega.png) · [html](quadros/tablet/html/04-momento-justificar-nao-entrega.html) | [png](quadros/celular/png/04-momento-justificar-nao-entrega.png) · [html](quadros/celular/html/04-momento-justificar-nao-entrega.html) |
| T08-05 | momento | ações da viagem não iniciada | [png](quadros/desktop/png/05-momento-acoes-da-viagem-nao-iniciada.png) · [html](quadros/desktop/html/05-momento-acoes-da-viagem-nao-iniciada.html) | [png](quadros/tablet/png/05-momento-acoes-da-viagem-nao-iniciada.png) · [html](quadros/tablet/html/05-momento-acoes-da-viagem-nao-iniciada.html) | [png](quadros/celular/png/05-momento-acoes-da-viagem-nao-iniciada.png) · [html](quadros/celular/html/05-momento-acoes-da-viagem-nao-iniciada.html) |
| T08-06 | momento | cancelar viagem | [png](quadros/desktop/png/06-momento-cancelar-viagem.png) · [html](quadros/desktop/html/06-momento-cancelar-viagem.html) | [png](quadros/tablet/png/06-momento-cancelar-viagem.png) · [html](quadros/tablet/html/06-momento-cancelar-viagem.html) | [png](quadros/celular/png/06-momento-cancelar-viagem.png) · [html](quadros/celular/html/06-momento-cancelar-viagem.html) |
| T08-07 | momento | R-031 cancelada | [png](quadros/desktop/png/07-momento-r-031-cancelada.png) · [html](quadros/desktop/html/07-momento-r-031-cancelada.html) | [png](quadros/tablet/png/07-momento-r-031-cancelada.png) · [html](quadros/tablet/html/07-momento-r-031-cancelada.html) | [png](quadros/celular/png/07-momento-r-031-cancelada.png) · [html](quadros/celular/html/07-momento-r-031-cancelada.html) |
| T08-08 | estado | dia sem viagem | [png](quadros/desktop/png/08-estado-dia-sem-viagem.png) · [html](quadros/desktop/html/08-estado-dia-sem-viagem.html) | [png](quadros/tablet/png/08-estado-dia-sem-viagem.png) · [html](quadros/tablet/html/08-estado-dia-sem-viagem.html) | [png](quadros/celular/png/08-estado-dia-sem-viagem.png) · [html](quadros/celular/html/08-estado-dia-sem-viagem.html) |
| T08-09 | estado | sem UC · a tela pede a UC | [png](quadros/desktop/png/09-estado-sem-uc-a-tela-pede-a-uc.png) · [html](quadros/desktop/html/09-estado-sem-uc-a-tela-pede-a-uc.html) | só no computador (folha 17, seção 5) | só no computador (folha 17, seção 5) |
| T08-10 | estado | sem data · a tela pede o dia | [png](quadros/desktop/png/10-estado-sem-data-a-tela-pede-o-dia.png) · [html](quadros/desktop/html/10-estado-sem-data-a-tela-pede-o-dia.html) | só no computador (folha 17, seção 5) | só no computador (folha 17, seção 5) |
| T08-11 | momento | o player às 09:00 · as paradas seguem o instante | [png](quadros/desktop/png/11-momento-o-player-as-09-00-as-paradas-seguem-o-instante.png) · [html](quadros/desktop/html/11-momento-o-player-as-09-00-as-paradas-seguem-o-instante.html) | sem quadro: igual ao computador | sem quadro: igual ao computador |
| T08-12 | momento | o cartão da parada 4, entregue | [png](quadros/desktop/png/12-momento-o-cartao-da-parada-4-entregue.png) · [html](quadros/desktop/html/12-momento-o-cartao-da-parada-4-entregue.html) | sem quadro: igual ao computador | [png](quadros/celular/png/12-momento-o-cartao-da-parada-4-entregue.png) · [html](quadros/celular/html/12-momento-o-cartao-da-parada-4-entregue.html) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o que muda no tablet e no celular, em `responsivo.md`; o movimento, em `animacao.md`; o que cada controle faz, inclusive o que nenhum quadro mostra aberto, em `../../09-interacao/telas/T08.md`.
