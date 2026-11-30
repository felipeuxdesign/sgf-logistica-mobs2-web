# Para o Claude Design · o que mudou na construção e precisa virar desenho

> **30/11/2026, as pilotos 23 a 31 aprovadas pelo Felipe e promovidas (canvas v498 a v503).** Os quadros novos entraram nas linhas da T04, T05, T06, T07, T08, T09, T10 e T13 (o protótipo fotografado no tamanho do quadro), com os momentos novos T05-12, T06-12, T07-18, T07-19, T08-11 e T08-12; os cards de regras, o `tela.md` e o `estados.md` mudaram junto; as folhas 04, 07, 11, 12 e 19 ganharam o que não tinha quadro; as pilotos foram pro Descarte. Embaixo de cada item, o que virou desenho e o que segue aberto. Quando um item fica todo desenhado, ele sai daqui na próxima limpeza; o registro está no `CHANGELOG.md`.

> **01/12/2026, a piloto 33 aprovada pelo Felipe e promovida (canvas v515 a v517):** os controles do Ao vivo no modelo do Replay. Os 29 quadros do Ao vivo, nos três aparelhos, os 13 do Replay e os 18 da Gestão de viagens com o player de 38 são o protótipo fotografado; as regras 4 e 5 do Ao vivo, a folha 11 (o Ao vivo, Camadas e legenda, o Painel do CD e dois estados do mapa) e a linha do Ao vivo na folha 16 mudaram junto; a piloto foi pro Descarte. O player do Mapa em painel, na folha 12, passou a 38. Segue aberto: as folhas 12, 19 e 20 ainda mostram o Replay de antes nos exemplos (vale o quadro).

> **01/12/2026, as pilotos 39 a 41 promovidas no pedido (canvas v528):** o recorte com valor no Mais filtros, a busca em foco, o domingo primeiro e a gaveta (39); o antes e o depois no Log e a UC inteira na Consulta por ponto (40); e o Replay com o ativo no padrão, as listas com busca, as rotas lado a lado e a tela cheia (41). Os 56 quadros que diferiam do protótipo viraram ele fotografado; as folhas 04, 05, 06, 07, 08, 10, 11, 15 e 16 e as regras da T06 e da T13 mudaram junto. Os itens 6i a 6r ficaram todos desenhados.

> **02/12/2026, a piloto 42 promovida no pedido (canvas v530):** a lista de escolha sem a dica do teclado (a lei nova P15, a tela não ensina tecla). O T02-07 no computador e no tablet virou o protótipo fotografado; as folhas 05, 08 e 15 perderam a dica, e a 06 ganhou a P15. O item 6s está desenhado.

> **02/12/2026, a piloto 43 promovida no pedido (canvas v531):** o card Parada do Replay com o ativo no cabeçalho, como o popup do ponto (P3), e a cor da faixa ao lado do tempo parado. O T06-04 virou o protótipo fotografado, e a R8 da T06-R mudou. O item 6t está desenhado.

> **02/12/2026, a piloto 44 promovida no pedido (canvas v533):** a rota inteira no mapa da Gestão de viagens e do Ao vivo, a mesma do Replay, com o percorrido sólido por cima; no Replay, a chave Paradas da rota, sem o raio; e a dica em todo botão do player. Os 29 quadros que diferiam viraram o protótipo fotografado; a folha 11, a P2 na 06 e as regras da T05, da T06 e da T08 mudaram junto. O item 6u está desenhado.

> **04/12/2026, o canvas refeito do código no pedido (canvas v551):** os 399 quadros e as fotos do palco viraram o protótipo fotografado nas cores do M2, na organização do M2 (o web em quatro páginas, uma por grupo do menu, com o tablet e o celular na linha da tela); as 22 folhas foram pro Descarte, e o design system do web passou a ser o M2, instalado no canvas. Com isso, o que os itens abaixo pedem num quadro que já existe está no quadro, que é o protótipo fotografado; o que pedem numa folha passa pro M2, que sai do código. Seguem abertos os itens que pedem um quadro novo (um popover, uma lista ou um momento que nenhum quadro mostra aberto) ou uma decisão do Felipe.

O que o protótipo faz hoje e o canvas ainda não desenha. Cada item diz o que mudou, onde, o porquê e o que desenhar. Quando virar quadro, sai daqui e entra no `CHANGELOG.md` como desenho novo. As decisões completas estão em `09-interacao/decisoes.md` e em `10-responsividade/decisoes.md`.

Montado com as peças do design system que já existem (folhas 07 a 10), como o arquiteto do sistema desenharia: nenhuma peça nova de raiz, só combinações e estados que faltavam.

## 1. Filtros

### 1.1 A busca na UC, na UO e nas listas de cadastro (30/11)

> Segue aberto: o popover da UC e da UO com a busca está na piloto 23 (Descarte), sem quadro nem folha.

- **O que mudou:** a lista que o chip abre tem o campo de busca no alto **sempre** na UC, na UO e nos filtros de cadastro (Rota, Ativo, Motorista, Usuário, Área, Veículo, Regional, Local, Modelo), mesmo com poucas opções. Antes a busca só aparecia com mais de 7 opções (folha 07). Placeholder `Buscar UC`, `Buscar UO`, ou `Buscar <nome do filtro>`. Ao abrir, o cursor já está no campo.
- **Onde:** todas as telas, no chip, no Mais filtros e na folha Filtros do celular (é a mesma peça).
- **O porquê:** a operação real tem muitas UCs e UOs; a pessoa digita pra achar.
- **Desenhar:** o popover da UC e da UO com a busca (280 desde 03/12, C-230), no computador e na folha do celular; o vazio da busca (`Nenhum resultado com "…"`).

### 1.2 O Selecionar todos nas listas múltiplas (30/11)

> Desenhado em 30/11: a folha 07 (o Status aberto, com a caixa em parte) e a piloto 23. Segue aberto: a linha na folha do celular.

- **O que mudou:** a lista múltipla com 5 opções ou mais abre com a linha `Selecionar todos` no alto, antes das opções, com peso 500, a caixa no fim (como as outras linhas) e um traço embaixo separando do resto. A caixa tem três estados: vazia (nenhum), cheia com o traço do meio (parte) e cheia com o tique (todos). Com texto na busca, a linha vira `Selecionar os N encontrados` e vale só pro que a busca achou. Clicar com todos marcados desmarca todos.
- **Onde:** Módulo, Ação e Usuário do Log; Alerta, Tratativa e Severidade das Violações; Status da Gestão de viagens; e toda múltipla com 5 ou mais.
- **Desenhar:** a linha nos três estados, no popover e na folha do celular; a caixa em parte (nova na folha 08: hoje só a da tabela tem o estado em parte).
- **Atualização de 30/11 à noite:** o Selecionar todos vale pra toda múltipla com mais de uma opção (o Status e o Modelo do ativo também); ao abrir, o foco vai pra lista e a busca não abre selecionada (o 1.1 dizia que o cursor já estava no campo).

### 1.3 Trocar de tela volta ao estado inicial (30/11)

> Segue aberto.

- **O que mudou:** sair de uma tela e voltar abre a tela como ela abre, com os filtros do começo, a UC junto. A UC esvaziada pelo X vale só enquanto se está na tela. Revê a R12 ("esvaziada aqui, as outras telas também pedem a UC").
- **Desenhar:** nada de quadro novo; revisar o texto da R12 nas fichas.

### 1.4 A ordem do que sai da barra quando não cabe

> Segue aberto.

- **O que mudou:** a barra segue a ordem da folha 16 à risca: os recortes vão pro Mais filtros primeiro (do último pro primeiro, o que abre com valor por último), depois o estado à direita encurta, as ações vão pro ⋯, a UC encurta e só então a busca vai de 260 a 200.
- **Divergência a resolver no desenho:** o quadro do tablet da T09 encurta a UC mantendo a busca em 260, e o da T10 manda Uso, Situação e Ativo pro Mais filtros mesmo cabendo. Uma regra só não acerta os dois: decidir no canvas.

## 2. Tabelas

### 2.1 A tabela cabe no cartão, em qualquer largura (29/11)

> Desenhado em 30/11: os quadros do tablet da T04 (00 a 02) e da T13 (00, 01, 02, 05 e 06). Segue aberto: os cartões em duas colunas entre 768 e 939.

- **O que mudou:** a tabela mede a largura útil dela e troca de arranjo, sem rolar de lado (a tabela das Rotas é a régua). Revê a C-212 no Log e nos Parâmetros, que mandava rolar de lado no tablet.
- **O Log:** seis colunas a partir de 1100 de largura útil; cinco de 900 a 1099 (o Módulo desce pra segunda linha do Registro); abaixo de 900, cartões em duas colunas.
- **Modelos de ativo (Parâmetros):** dez colunas a partir de 994; oito de 878 a 993 (o ano e a operação descem pra segunda linha do modelo); abaixo, cartões em duas colunas.
- **Envio de relatórios (Parâmetros):** a tabela do tablet a partir de 920; abaixo, os cartões do celular.
- **Desenhar:** o arranjo de cinco colunas do Log e o de oito dos Modelos de ativo no tablet; os cartões em duas colunas entre 768 e 939 (Log) e entre 768 e 917 (Modelos). Os quadros do tablet de hoje mostram a tabela espremida ou rolando de lado.

### 2.2 O texto que passa do lugar

> Segue aberto.

- **O que mudou:** o texto cortado ganha reticências e a dica com o texto inteiro só quando cortou de verdade; no toque, a dica abre no toque.
- **Desenhar:** a dica em cima de uma célula de Detalhe cortada (folha 10).

### 2.3 A paginação à vista

> Segue aberto: o T13-00 continua com os dois dias (a piloto 24 mostrou os 90).

- **O que mudou:** o Log abre nos 90 dias (193 alterações, 10 páginas), com a paginação no fim da lista. O quadro de dois dias segue como T13-00.
- **Desenhar:** o T13-00 com os 90 dias, se o Log passar a abrir assim no produto.

## 3. Telas que abrem preenchidas (29/11)

> Virou regra em 30/11: a R1 da T05, da T06 e da T07. Os quadros 00 seguem pelo endereço; a abertura do Ao vivo é o T05-01, e a do Controle de passagem, o T07-02. Segue aberto: a abertura do Replay, sem quadro.

Onde a pessoa teria que adivinhar o que marcar, a tela abre com o caso do mock. Os quadros vazios seguem pelo endereço (`?ref=`).

- **Ao vivo:** abre com a CD Barreiro marcada (os 6 ativos no mapa). Revê a R1 e o T05-00 ("nada marcado").
- **Replay:** abre com o V-014 na R-014 de hoje e o V-022 na R-022 na lista, com o olho fechado; as duas rotas, com Rota prevista e Posicionamento ligados (30/11). O V-014 e o V-022 param em cada entrega e em paradas não previstas espalhadas pelo trajeto, nas cinco faixas do tempo parado, com o tempo de exemplo no mock. Revê a R1 e o T06-00 (vazio).
- **Controle de passagem:** abre com a consulta aplicada (Anel Rodoviário x Av. Amazonas, 900 m, 17/09 de 06:00 a 11:20) e as 4 passagens. Revê o T07-00.
- **Desenhar:** a abertura de cada uma das três, no computador, no tablet e no celular.

## 4. Replay

> Desenhado em 30/11: os quadros T06-01 a T06-09, T06-11 e o T06-12 (a parada no instante do player, o ponto parado, o aviso do ativo sem trajeto e o cartão da parada); as regras 1, 6, 7 e 9. Segue aberto: o popup sem velocidade, o ponto parado na UO e as dicas dos apagados. O painel Rotas no mapa saiu em 01/12 (item 6g).

- **O player:** em 1× anda 2 minutos por segundo (era 1); tocar do começo leva a 1 minuto antes de o primeiro veículo visível sair do lugar.
- **Posicionamento e Pontos do ativo parado** desenham também o que sai do trajeto: cada ponto do traçado vira um posicionamento (a velocidade, a ignição e o endereço com a meia-risca), a espera na UO vira ponto parado, e as entregas com chegada e saída viram ponto parado com o tempo.
- **O ativo sem trajeto no período:** o aviso diz o dia em que ele tem trajeto (`sem posição no período · último sinal às 09:42 de 16/09 · tem trajeto em 16/09`); escolher um ativo assim leva o período pro dia do trajeto.
- **Os apagados explicam:** o player sem ativo diz `Adicione um ativo pra tocar`; o Adicionar diz `Escolha o ativo primeiro`, `Acerte a hora final` ou `Esse ativo já está no replay com esse período`; o Limpar diz `Nenhum ativo no replay`.
- **O ponto do ativo parado com o Posicionamento ligado** (30/11): cresce 20% (raio de 13,75 vira 16,5) e fica por cima das rodelas, pra se destacar e ser fácil de clicar; os marcadores mantêm o tamanho na tela em qualquer zoom.
- **A parada no instante do player** (30/11): com o veículo da rota no Replay, a parada por onde ele já passou mostra o desfecho da viagem (cheia em success, entregue, ou em destructive, não entregue), como no Ao vivo; a que ele ainda não alcançou fica pendente (o anel cinza). O cartão da parada acompanha: o número cheio na cor do desfecho, a etiqueta `Entregue` (success) ou `Não entregue` (destructive) e a linha `Chegada` com a hora; antes, `Pendente`. Desenhar o T06-02 e o T06-09 com as paradas já visitadas no desfecho, e o cartão nos três estados.
- **Um cartão de parada só** (30/11): o Replay e a Gestão de viagens usam o mesmo cartão (a caixa de 288, o cabeçalho de 40): o número de 20 na cor do estado (cheio em success ou destructive, o anel primary com o halo na próxima, o anel destructive fora da janela), o nome em 600 e a etiqueta do estado (Pendente, Próxima, Entregue, Não entregue, Fora da janela); as linhas Endereço, Janela, Previsto e Chegada, ou Estimativa antes de feita. Sai o `Parada 3 · …` e a linha Estado em texto da Gestão. Desenhar o cartão nos cinco estados.
- **O player da Gestão de viagens é o do Replay** (30/11, combinado com o PM): sai a régua (play, régua, hora e `ao vivo`) e entra a barra do Replay no mesmo canto, em cima à esquerda do mapa da execução, a 16 da borda (12 no celular): Reproduzir, Pausar, Parar, Posicionamento anterior, Próximo posicionamento e a Velocidade (sem o rótulo no celular); na viagem em andamento, com o player no agora, a etiqueta `ao vivo` (success, com o ponto) no fim da barra, depois de um separador. Desenhar os quadros T08-00 a T08-07 com a barra nova, no computador, no tablet e no celular.
- **A parada no player da Gestão de viagens** (30/11): a mesma regra, no Replay pequeno da execução: voltando o player, as paradas por onde o veículo ainda não passou voltam a pendente, a primeira delas é a próxima (o anel primary com o halo), e as visitadas mostram o desfecho. No fim do player, fica como os quadros. Desenhar o mapa da execução com o player no meio da manhã.
- **O olho do ativo esconde tudo dele** (30/11): a rota que só tem ativos com o olho fechado some do mapa junto (a Rota prevista, os Pontos de parada e o Raio dela); abrir um olho enquadra o que ficou à vista. (O olho da rota, no painel Rotas no mapa, saiu com ele em 01/12.)
- **Desenhar:** o aviso do ativo sem trajeto com o dia; o popup do posicionamento sem velocidade; o ponto parado na UO; as dicas dos apagados.

## 4b. Ao vivo (30/11)

> Desenhado em 30/11: os quadros T05-01 a T05-07 nos três aparelhos, com a fileira; a regra 11.

- **Os parados no pátio da UO:** os veículos no mesmo ponto não viram mais a bolinha com a conta (que nunca abria, porque estão no mesmo lugar): ficam em fileira ao lado do ponto, pro lado de fora da UO, de 4 em 4, a 44 px um do outro, cada um com o código em cima e a seta. O agrupamento fica pros veículos que se sobrepõem na rua.
- **A seta do parado e do sem comunicação:** o veículo com a ignição desligada e o sem comunicação mostram a última direção, na cor do estado (a folha 11 dizia pro parado; pro sem comunicação, que ficava sem seta, é mudança).
- **Desenhar:** os quadros T05-01 a T05-05 e T05-07, com os três parados da CD Barreiro em fileira no lugar do "3"; os de volume (T05-09 a T05-11), com a fileira de 4 em 4.
- **Os controles no modelo do Replay (piloto 33, 01/12):** desenhado em 01/12 (os quadros da T05, a T06 e a T08 com o player, e a folha 11). As medidas: tudo com 38 de altura; a contagem em cima à esquerda, a 16; o cartão Camadas a 62 da borda e o botão do CD a 16, com o Painel do CD logo abaixo, a 8; a Legenda e o Mapa | Satélite no pé, a 62 e a 40 do pé; o Centralizar e o zoom na borda. A contagem escolhe o primeiro degrau que cabe no mapa menos 310 (inteira 697, enxuta 561, só os números 358, mínima 285), e abaixo de 595 de mapa (o tablet abaixo de 915) o par Camadas + CD desce pra baixo dela.

## 4c. Um veículo e uma parada só, em todas as telas (30/11)

> Desenhado em 30/11: a folha 11, a 12 (Mapa em painel), a 19 e os quadros do Ao vivo, da Gestão de viagens, das Violações e dos Registros.

- **O veículo:** o desenho do Replay vale em todas as telas com mapa (Ao vivo, Replay, Gestão de viagens, Violações e Registros de áreas): o disco em `--surface` com raio 14,8, o aro de 3 na cor, o contorno de 1 em `--border-strong` com raio 16,5 e a seta da direção (`M0 -9 L5.9 6.4 L0 2.8 L-5.9 6.4 Z`) na cor. A cor é o estado no Ao vivo, na viagem e no episódio (verde ligado, âmbar desligado, cinza sem comunicação) e a série no Replay. A seta é da mesma cor do aro nos três estados, inclusive o sem comunicação, que mostra a última direção conhecida em cinza. O selo de alerta sai pro canto (12, -12).
- **O foco:** o anel duplo do Replay em todas as telas (raio 17,6 em `--surface` e 19,6 em `--primary`, traço de 2), entrando em `--dur-base` e saindo em `--dur-fast`. Sai o halo na cor do estado.
- **A parada:** uma peça só (`DesenhoDaParada`): pendente com o anel de 2 em `--muted-foreground` (a Gestão de viagens usava `--neutral-dot`), próxima com o anel primary e o halo de 34 a 18%, fora da janela em destructive, feita cheia em success ou destructive, destacada (a que se arrasta) cheia em primary.
- **A legenda do Ao vivo:** a miniatura do veículo novo nos três estados, cada um com a seta na cor dele.
- **Desenhar:** a folha 11 (Veículo) com o veículo novo nos três estados, o foco e o alerta; os quadros do Ao vivo, da Gestão de viagens, das Violações e dos Registros com o veículo novo.

## 4d. O cartão da parada e as passagens (30/11)

> Desenhado em 30/11: o T05-12, o T06-12, o T08-12 (e no celular), o T07-18 e o T07-19. Segue aberto: o nome que corta cedo ao lado da etiqueta `Não entregue`.

- **O cartão da parada é um só** (Replay, Gestão de viagens e Ao vivo): 288 de largura, `--surface` com a borda `--border`, `--radius-lg` e `--shadow-md`; o cabeçalho de 40 (respiro 0 6 0 12, a linha de baixo em `--border`) com o número de 20 na cor do estado, o nome em 13 · 600 com reticências, a etiqueta de 20 (Pendente, Próxima, Entregue, Não entregue, Fora da janela) e o X; o corpo com respiro 10 12 12 e as linhas de 13/20 (o rótulo em `--muted-foreground` à esquerda, o valor à direita): Endereço, Janela, Previsto e Chegada, ou Estimativa antes de feita. Abre em cima da parada, a 26 do centro, com a seta de 10 girada 45° apontando pra ela; a câmera anda o mínimo pro cartão caber. Quando o mapa é baixo ou estreito demais pro cartão (o mapa da Gestão de viagens no celular), ele sobe como folha de baixo, com `Parada 4` no título e o mesmo conteúdo, como o Replay abaixo de 1024 (C-132).
- **O que muda no desenho:** o Ao vivo não tinha o cartão aberto em quadro (o protótipo montava outro, com o estado em etiqueta e as linhas em grade); a Gestão de viagens desenhava `Parada 3 · …` com o Estado em texto.
- **Pra decidir no desenho:** com a etiqueta `Não entregue`, o nome do cliente corta cedo (`Hortifruti Gut…`). Sugestão: o nome quebra em duas linhas e o cabeçalho cresce, ou a etiqueta desce pro corpo.
- **Desenhar:** o cartão da parada aberto no Ao vivo (a parada 3 da R-014, não entregue, com a chegada) e o da Gestão de viagens no lugar do atual.
- **O Controle de passagem, toda passagem com posicionamento:** a passagem do V-008 (06:41 → 06:44), a do V-044 (06:58 → 07:02) e a em curso do V-008 (11:02, `agora`) abrem como a do V-022 no T07-03: as rodelas com a hora, a entrada e a saída marcadas, a velocidade média e o endereço no card. A em curso não tem saída: o trecho acaba onde o veículo está parado.
- **A pílula que bateria em outra troca de lado:** a da saída fica embaixo à direita (10, 8 do ponto, como o T07-03); se bater na pílula dos metros do raio, vai pra direita (12, -11) ou pra esquerda; a da entrada fica do lado de fora do raio (12 do ponto) e troca pro outro lado ou pra baixo.
- **Desenhar:** o T07-03 com a passagem das 06:41 aberta (a saída por cima do raio, com a pílula à direita) e a passagem em curso aberta.

## 5. Telas grandes (29/11)

> Aprovado em 30/11 como regra (piloto 30, no Descarte); sem quadro de 1920.

- **O que mudou:** acima de 1440, cada faixa ocupa a largura e a altura da janela (Áreas, Parâmetros, Ao vivo, Controle de passagem, Gestão de viagens, Violações, Registros de áreas, Indicadores). Troca a regra "o cartão não estica" acima de 1440. Em 1440 × 1024, igual ao quadro.
- **Desenhar:** um quadro de 1920 × 1080 da Gestão de viagens, das Violações e dos Indicadores.

## 6. Peças e estados pequenos

> O menu da conta já estava nas folhas 04 e 07; o EN e o ES de fora são regra do protótipo (P-14). Os outros seguem abertos.

- **As etapas da Nova área:** a etapa atual e as de depois ficam bloqueadas e dizem por quê (`Você está neste passo`, `Conclua o passo N antes`).
- **O apagado com mouse:** o clique no apagado também abre a dica (antes só o mouse parado em cima).
- **O menu da conta:** o Tema (Escuro e Claro), o Idioma (PT; EN e ES apagados com `Disponível na próxima versão`) e Sair da conta, abrindo pra cima a partir do rodapé da sidebar (folha 07).
- **O toast:** a 24 da borda de baixo e da direita a partir de 768 (os quadros já mostram; a folha 09 dizia 20).
- **O alvo de toque:** 44 contado da borda pra fora, sem mudar o desenho; o cabeçalho que ordena, preso no topo, tem a área deslocada pra baixo.

## 6b. A hora digitada (30/11)

> Desenhado na piloto 32 e promovido em 30/11 (v509): a folha 08 (Hora) e os quadros do Replay, sem a seta.

- **O que mudou:** o campo de hora não abre mais a lista de 15 em 15 (ela abria em cima do campo ao focar e atrapalhava a digitação). É o mesmo campo: vazio, ele mostra --:--; clicar na primeira parte marca a hora e digitar troca ela, pulando sozinho pros minutos; clicar depois dos dois pontos marca os minutos. As setas somam e tiram 1, e o Esc volta pra hora de antes. No Replay, sai a seta do campo, e o relógio fica antes, como no quadro.
- **Onde:** toda hora do sistema: a Nova escala avulsa e o Editar escala, o Replay, o Controle de passagem, as Áreas (passo 2), as Rotas, os Parâmetros, os Relatórios, o Log e os Indicadores.
- **Desenhar:** a folha 08 (Hora) sem a lista, com a parte marcada (a hora e os minutos) e o vazio em --:--; os quadros do Replay sem a seta na hora.

## 6c. A dica do desenho no ponteiro (01/12, piloto 34)

> Promovido em 01/12 (canvas v524), da piloto 34: a folha 15 ganhou a seção A dica do desenho e a T01-R, a regra; o T01-02 segue com a dica no alto (o quadro abre sem o mouse).

- **O que mudou:** na Nova área, nos dois momentos em que o Google Earth faz isso, a dica do mapa sai do alto e vai junto da mira: antes do primeiro ponto (`Clique no mapa pra pôr o primeiro ponto`; no Raio, antes do centro) e com o mouse em cima do primeiro ponto, a partir do terceiro (`Clique pra fechar a forma`, e o ponto cresce como já crescia). Entre um ponto e outro ela fica no alto, como hoje, com `Clique pra pôr o próximo ponto` (1 ou 2 pontos, texto novo) e `Clique no primeiro ponto pra fechar a forma`. Fora do mapa, no toque, no teclado e com a forma fechada, também no alto.
- **Onde:** T01-02 (Nova área, passo 1) e a folha 15 (Nova área). O Raio segue a mesma regra até fixar o raio.
- **O porquê:** direção do Felipe, com a pesquisa no Google Earth: a pessoa já conhece o jeito (lei de Jakob).
- **As medidas:** a mesma pílula de hoje (`mh2`, 32 de altura, fundo `--foreground`, texto `--background`, o ícone do pino), com o canto de cima à esquerda a 16 da mira pra baixo e pra direita; perto da borda direita ou de baixo, vira pro outro lado, a 16 da mira, e nunca chega a menos de 8 da borda do mapa. Entra com o fade de `--dur-fast` nas duas trocas (pro cursor e de volta pro alto), sem a espera da dica, e apaga em cima dos botões do mapa.
- **Desenhar:** o T01-02 com a dica em cima do primeiro ponto (`Clique pra fechar a forma`, a pílula a 16 da mira), e na folha 15 os passos da dica: o primeiro ponto (no cursor), o próximo e o fechar pelo primeiro (no alto) e o em cima do primeiro (no cursor).

## 6d. Funcionário no lugar de motorista, e o ativo no padrão (01/12)

> Promovido em 01/12 (canvas v524), da piloto 35: os quadros viraram o protótipo fotografado, a folha 06 tem a P3 e a P13, e o texto das folhas e das regras diz funcionário e mostra o ativo com a barra.

- **O que mudou:** (1) em todo texto do sistema, quem está com o ativo é o **funcionário**, nunca o motorista: rótulos, filtros, colunas, buscas, dicas e mensagens (`Funcionário`, `Funcionário · auxiliar`, `Ativo · funcionário`, `Buscar UO, ativo ou funcionário`, `Funcionário logado no app`, `App do funcionário` no Log). O auxiliar continua auxiliar. (2) Nos Ativos e regras da Nova área (T01-03), a linha do ativo não leva mais o funcionário: embaixo fica só a UO, e a busca é `Buscar código, placa ou modelo`. (3) O ativo, em qualquer lugar, é `código | placa | modelo - ano` (`V-014 | MOB-4C21 | VUC 3/4 - 2022`); em lista e cartão, `V-014 | MOB-4C21` em cima e `VUC 3/4 - 2022` embaixo.
- **Onde:** praticamente toda tela com ativo ou com quem dirige: T01 (Ativos e regras), T02 (Funcionário previsto), T03 (escalas e importação), T04 (motivos e identidade e acesso), T05, T06, T07, T08, T09, T10, T11, T12 e T13 (o módulo do Log). Nas folhas: 07 (os filtros com ativo e funcionário), 10 (tabelas), 11 (o cartão e a legenda), 12, 15 (Ativos e regras) e 16.
- **O porquê:** direção do Felipe: o ativo não é de um funcionário só (quem está com ele hoje muda amanhã), e com tudo em hífen não se via onde acabava a placa e começava o modelo. As leis P3 (revista) e P13 (nova) em `03-design-system/leis.md`.
- **As medidas:** o popup do posicionamento e o do veículo no mapa do Replay passam de 264 pra 288, a caixa do cartão da parada: com 264, `Funcionário` empurrava o nome pra segunda linha.
- **Desenhar:** os quadros que mostram ativo ou funcionário, de novo pelo protótipo fotografado; nas folhas, o padrão do ativo e o funcionário onde aparecem. No design system em artefato, as leis P3 e P13 vão como regra.

## 6e. A UC e a UO com o nome inteiro quando cabe (01/12)

> Promovido em 01/12 (canvas v524), da piloto 36: os quadros, a folha 06 (P14), a 07 (a UC vazia) e a 16 (o degrau da sigla).

- **O que mudou:** UC é `Unidade de controle` e UO, `Unidade organizacional`. Na barra, o chip mostra o nome inteiro quando cabe, e vira a sigla no primeiro degrau de quando falta lugar (antes de qualquer recorte ir pro Mais filtros). Nas frases (pedido do filtro que falta, dicas, ajudas, avisos), sempre o nome inteiro. O rótulo de campo, com a largura do campo, leva o nome inteiro (o Exportar dos Relatórios, a janela de atividade dos Parâmetros, a consulta e os locais salvos do Controle de passagem). No rótulo curto (tabela, aba, legenda, status, a coluna de rótulos de um cartão) e no chip do celular, a sigla, com o nome na dica e pro leitor de tela.
- **Onde:** todas as telas com barra (o chip e o pedido do filtro que falta), o título e a busca da lista da UC e da UO, a aba Por UO e a legenda do Ao vivo. Nas folhas: 07 (o chip e a lista), 09 (o pedido do filtro que falta), 16 (a ordem da barra, com o degrau novo na frente) e 17 (o celular).
- **As medidas:** o chip é o mesmo, com o rótulo maior; o chip da UC com o nome inteiro não tem o teto de 280 (só aparece quando cabe). A sigla não tem sublinhado.
- **Desenhar:** as barras em 1920 (nome inteiro) e em 1440 (as leves com o nome, as cheias com a sigla), o pedido do filtro que falta com o nome inteiro, e a lista da UC aberta com o título `Unidade de controle`.
- **Depois da promoção (01/12, no código):** a barra da Consulta por ponto do Controle de passagem, que é montada à parte, também passou a fazer a conta: o chip com o nome inteiro de 820 pra cima e a sigla em 768. Promovido em 01/12 (canvas v528), da piloto 40: os quadros da consulta (T07-00 a T07-09 e os outros da consulta, no computador e no tablet) mostram o nome inteiro, e o `textos.md` da T07 também.

## 6f. O calendário do período com um mês só (01/12)

> Promovido em 01/12 (canvas v524), da piloto 37: a folha 07 com o período de um mês, os dias depois de hoje riscados e a seta pra frente apagada.

- **O que mudou:** o calendário do período mostra um mês só, com as duas setas no cabeçalho, no lugar de dois lado a lado. Os atalhos à esquerda (Hoje, Ontem, Últimos 7 dias, Últimos 30 dias, Este mês, Mês passado), o fechar no segundo clique, o limite de dias com a dica e o rodapé com o intervalo e a duração ficam como eram. Abre no mês do fim do período (antes, no do começo). O atalho maior que o limite de dias da tela não aparece (antes ficava apagado, com a dica): no Replay, de 7 dias, ficam Hoje, Ontem e Últimos 7 dias; nas telas de 31 e 90 dias, os seis. A conta é pelo maior intervalo do atalho (Este mês e Mês passado, 31), pra lista não mudar com o dia do mês. Onde os atalhos não cabem do lado do mês (a folha do celular, abaixo de 480), eles sobem numa linha que quebra e o mês fica embaixo, no meio; no tablet, na folha larga, os atalhos ficam do lado e o mês no meio do que sobra.
- **Onde:** o chip Período do Controle de passagem, dos Registros de áreas, dos Indicadores e do Log, o campo Período do Replay, o Período dentro do Mais filtros e na folha de Filtros do celular. Nas folhas: 07 (Data e período). Nenhum quadro de tela mostra o calendário do período aberto.
- **O porquê:** pedido do PO, pra camada não ser tão grande, com a direção do Felipe (é o arranjo mais comum: com os atalhos, quase todo período sai num clique).
- **As medidas:** a camada tem 482 de largura (era 820): os atalhos com 160 e a linha à direita, e o mês com 280 e 20 de cada lado. Na folha estreita, os atalhos em linha com a linha embaixo e o mês com até 280, no meio.
- **O que não dá e o porquê (01/12):** o período não passa de hoje: os dias depois de hoje ficam riscados como os além do limite, e a seta pra frente fica apagada no mês de hoje. O porquê, que só existia na dica do mouse, aparece também no rodapé quando se clica ou toca no que está bloqueado (`O período vai até 7 dias`, `Esta tela não mostra dia que ainda não chegou`), e depois do primeiro clique o rodapé diz `Escolha o último dia · até 7 dias`.
- **Desenhar:** na folha 07, o período com um mês; o do Replay com os três atalhos; o rodapé com o porquê e com o primeiro clique; e a folha do celular com o período aberto.

## 6g. O Rotas no mapa sai do Replay (01/12)

> Promovido em 01/12 (canvas v524), da piloto 38: os quadros do Replay sem o botão e o painel, e a R7 da T06-R.

- **O que mudou:** sai o botão redondo embaixo à esquerda do mapa e o painel dele, com a lista das rotas marcadas e o olho de cada uma. A rota sai pelo X da etiqueta no campo Rota e some do mapa com o olho fechado de todos os ativos dela; as camadas Rota prevista, Pontos de parada e Raio ligam e desligam todas as rotas juntas. O rótulo da rota (o chip em accent com o código e o nome) aparece sempre que a Rota prevista está ligada, no primeiro ponto do previsto onde ele cabe inteiro na vista; antes, só com o painel fechado, preso no começo do previsto e cortado quando o começo ficava perto da borda.
- **Onde:** os quadros do Replay com rota marcada: o T06-02 (o painel aberto, e agora com o rótulo da rota) e os que mostram o botão fechado (o T06-09, entre outros). Nas folhas, onde o Replay aparece com rota (11, 12, 19 e 20 ainda mostram o Replay de antes).
- **O porquê:** pedido do PM e do PO.
- **Desenhar:** o T06-02 sem o painel e com o rótulo, e os outros sem o botão, de novo pelo protótipo fotografado.

## 6h. O Raio dentro dos Pontos de parada (01/12)

> Promovido em 01/12 (canvas v524), da piloto 38 (C-223 revista): os quadros do Replay com quatro chaves e a R6 da T06-R.

- **O que mudou:** a chave Raio sai do cartão Camadas do Replay e da folha do celular. A cerca de cada parada (o círculo accent a 10% com o contorno tracejado) vem com os Pontos de parada: ligou, aparecem as paradas numeradas com a cerca delas. Ficam quatro chaves: Rota prevista e Pontos de parada, a linha, e Posicionamento e Pontos do ativo parado.
- **Onde:** todos os quadros do Replay (o cartão Camadas fica sempre aberto no computador, com uma linha a menos); o T06-09 e o T06-12, que têm os Pontos de parada ligados com o Raio desligado, passam a mostrar a cerca. Nas folhas: 11 e 12 (os controles do mapa no Replay).
- **O porquê:** direção do Felipe: o raio é da parada e não existe sem ela; uma chave a menos pra marcar. Nesse ponto o Replay deixa de replicar o M2.
- **Desenhar:** os quadros do Replay com o cartão Camadas de quatro chaves, de novo pelo protótipo fotografado.

## 6i. O domingo primeiro nos dias da semana (01/12)

> Promovido em 01/12 (canvas v528), da piloto 39: os quadros T01-03, T02-06 e T04-06, no computador e no tablet, e os dias na folha 08 (Chip de escolha) e na 15 (a regra do lote).

- **O que mudou:** todo seletor de dias da semana começa no domingo, como o calendário (D S T Q Q S S): `Dom Seg Ter Qua Qui Sex Sáb`. Vale pra regra do lote da Nova área (passo 2), pra recorrência das Rotas (passo 2), pra Nova janela de atividade dos Parâmetros e pro Dia da assinatura semanal (domingo a sábado). O texto dos dias segue igual pro que o mock tem (`seg a sex`, `seg a sáb`, `sáb`), e os sete dias viram `todos os dias` em toda tela.
- **Onde:** os quadros T01-03, T02-06 e T04-06, no computador e nos aparelhos onde aparecem; nas folhas, 08 (o chip de escolha dos dias) e 15 (a regra do lote).
- **O porquê:** direção do Felipe: o domingo vem primeiro, como no calendário.
- **Desenhar:** os quadros, de novo pelo protótipo fotografado, e os dias na folha 08 e na 15.

## 6j. O recorte com valor no Mais filtros com a cara do chip (01/12)

> Promovido em 01/12 (canvas v528), da piloto 39: o Mais filtros com o Status com valor na folha 07 e os 17 recortes com valor da 16, com a cara do chip e só o X; a folha de Filtros do celular na 07, com a cara do chip e a seta.

- **O que mudou:** dentro do Mais filtros, o campo do recorte que tem valor fica como o chip com valor da barra: o fundo primary-soft, a borda e o texto em primary, e só o X, em primary, sem a seta, como o chip preenchido (no hover, primary-hover). O campo vazio segue como era, com a seta. Vale também pra folha de Filtros do celular, onde o valor passou a ficar alinhado à esquerda (estava no meio do campo).
- **Onde:** nenhum quadro de tela mostra o Mais filtros aberto. Nas folhas: 07 (Mais filtros e celular) e 16 (o Mais filtros por dentro, com a Tratativa em 2 selecionados).
- **O porquê:** direção do Felipe: é o mesmo filtro, na barra e no Mais filtros, e com valor tem de parecer igual.
- **Desenhar:** o Mais filtros aberto com um recorte com valor nas folhas 07 e 16, e a folha do celular com o valor à esquerda.

## 6k. A lista da Empresa e o menu da conta alinhados na gaveta (01/12)

> Promovido em 01/12 (canvas v528), da piloto 39: a folha 05 com a seção A gaveta com a Empresa e a conta abertas (o protótipo fotografado, no tablet e no celular) e o texto da gaveta; a 04 com a largura de cada lugar.

- **O que mudou:** na gaveta (abaixo de 1200), a lista da Empresa tem a largura do campo (240) e fica alinhada nas duas beiras dele, de 12 a 252, sem passar da beira da gaveta pro véu (antes tinha 280 e passava 28). O menu da conta, também na gaveta, tem a largura do botão (240; antes, 216, terminava antes da seta). Na sidebar do computador nada muda: a lista de 280 por cima do conteúdo e o menu de 216, como a folha 04.
- **Onde:** nenhum quadro de tela mostra a gaveta com a Empresa ou a conta aberta, e a folha 05 também não. A folha 04 diz, em A sidebar em números, que a lista abre `com a largura do campo`, e mostra, em A Empresa aberta, a lista de 280: a primeira frase vale na gaveta e a segunda na sidebar.
- **O porquê:** pergunta do Felipe: a lista abria meio pra fora da gaveta. Na gaveta, os 11 nomes cabem inteiros na largura do campo (medido em 390 e 1024, com toque, e em 1100, com mouse); na sidebar, no campo de 207, o nome escolhido cortaria (`Log Minas Transportes` pede 143, e a linha com o tique e o trilho da rolagem deixa 131).
- **Desenhar:** na folha 05, a gaveta com a lista da Empresa aberta e o menu da conta; na folha 04, a frase de A sidebar em números com a largura de cada lugar (280 na sidebar; a do campo, na gaveta).

## 6l. O antes e o depois em destaque no Log (01/12)

> Promovido em 01/12 (canvas v528), da piloto 40: os 13 quadros do Log, a tabela do Log na folha 10, a regra 3 da T13-R e o `textos.md` da T13.

- **O que mudou:** no Detalhe do Log, a alteração com mudança fica em duas partes: em cima, o campo, o antes em muted-foreground e riscado, a seta em muted-foreground e o depois em foreground, 500, os dois inteiros; embaixo, a nota, em muted-foreground, no `--text-meta`. Sem mudança (tratativa, justificativa, publicação), a frase segue corrida, como era. O mock passou a escrever toda mudança como `Campo: antes → depois · nota`, com a unidade dos dois lados (`Km realizado: 71,0 km → 66,4 km`, `Tolerância: 15 min → 10 min · lote 2 · Sábado`).
- **Onde:** os quadros do Log com linha de alteração: T13-00, T13-01 (atrás do modal) e T13-05 a T13-08 no computador; T13-00, T13-01, T13-05 e T13-06 no tablet; T13-00, T13-05 e T13-06 no celular. Na folha 10, a tabela de exemplo do Log.
- **O porquê:** direção do Felipe: falaram com ele que o Log não deixava claro o que estava e o que mudou; o antes → depois estava lá, mas no meio da frase, e passava batido.
- **Desenhar:** os quadros, de novo pelo protótipo fotografado; a tabela do Log na folha 10 com o detalhe novo; e, na promoção, o `textos.md` da T13 com as frases novas.

## 6m. O ativo no padrão no Replay: no cabeçalho do popup e na busca (01/12)

> Promovido em 01/12 (canvas v528), da piloto 41: os 13 quadros do Replay, a P3 da folha 06 como a da pasta, a R8 da T06-R e o `textos.md` da T06. As folhas 12, 19 e 20 seguem com o Replay de antes (vale o quadro).

- **O que mudou:** no popup do ponto e no do veículo, o cabeçalho é o ativo inteiro, `V-014 | MOB-4C21 | VUC 3/4 - 2022`: o código em 600 e o resto em `--text-meta`, muted-foreground, nos 288 de sempre. A linha Ativo saiu do corpo, e a ignição desceu do cabeçalho pra uma linha Ignição, depois da Data e hora, com o selo (sem dado, a meia-risca). O popup da Parada segue com a linha Ativo, agora no padrão. Na busca do Ativo, a opção é uma linha só, no padrão, que quebra só antes do modelo onde não cabe. A coluna do Replay passou de 320 pra 336: com ela, todo ativo cabe numa linha na lista (o mapa fica com 872 em 1440 e 688 em 1024; com 352, em 1024 o player perderia o rótulo).
- **Onde:** os 13 quadros do Replay (a coluna), e o T06-04, T06-05, T06-07 e T06-11 (o popup e a lista). Nas folhas: a 06 (a P3 revista) e as que mostram o popup do posicionamento ou a lista de Ativo do Replay (11, 12, 19 e 20 mostram o Replay de antes; vale o quadro).
- **O porquê:** direção do Felipe: o ativo no padrão também ali e na busca, sem repetir o ativo no corpo; o traço sozinho no cabeçalho, sem rótulo, não dizia nada. O popup de 320 ele achou grande demais; a coluna mais larga ele propôs, pra lista não quebrar.
- **Desenhar:** os 13 quadros, de novo pelo protótipo fotografado; a P3 na folha 06; e, na promoção, o `textos.md` da T06.

## 6n. A tela cheia do Replay com os três cartões (01/12)

> Promovido em 01/12 (canvas v528), da piloto 41: a R12 da T06-R e o Replay em tela cheia fotografado na piloto; sem quadro novo.

- **O que mudou:** a tela cheia cobre a sidebar, a topbar e a barra da UC e fica com o mapa e os três cartões (Adicionar rota, Adicionar ativo e Ativos selecionados): a coluna de 336 à direita no computador e no tablet deitado, a folha de baixo com a alça abaixo de 1024. Antes, só o mapa ocupava a janela. O mapa ganha a largura da sidebar.
- **Onde:** nenhum quadro nem folha mostra a tela cheia (o botão está nos quadros do Replay, no canto de cima do mapa).
- **O porquê:** pedido do PO: na tela cheia, a pessoa continua adicionando rota e ativo e vendo os selecionados.
- **Desenhar:** um momento novo do Replay em tela cheia, no computador (1440 × 1024, o mapa de 1104 e a coluna de 336), se o desenho quiser mostrar.

## 6o. As rotas lado a lado no Adicionar rota (01/12)

> Promovido em 01/12 (canvas v528), da piloto 41: a etiqueta com o código no T06-02 e no T06-09, a R7 da T06-R e o T06-13 fotografado na piloto (o estado segue sem quadro).

- **O que mudou:** a etiqueta da rota no campo (primary-soft, 22 de altura, 12 em 500, 8 à esquerda, 4 entre o código e o X, 4 à direita) leva só o código e o X, e as rotas ficam lado a lado, todas à vista; o campo ganha outra linha só quando a de cima enche (no campo de 293, três por linha; no celular, quatro). O nome da rota fica na dica da etiqueta, na lista e no rótulo do mapa. Antes, a etiqueta tinha o código e o nome, e cada rota ocupava uma linha inteira.
- **Onde:** os quadros T06-02 e T06-09 (a etiqueta da R-014). O T06-13, sem quadro, mostra as 20 (sete linhas no computador): é o estado pra desenhar, se o desenho quiser o campo cheio.
- **O porquê:** direção do Felipe: cada rota adicionada ocupava uma linha do campo, e o cartão crescia. Quatro por linha no campo de 293 só cabiam apertando a etiqueta, e ele achou pior.
- **Desenhar:** a etiqueta com o código nos dois quadros e, se quiser, o momento das 20 rotas (T06-13). O campo cresce de linha em linha, sem rolagem por dentro (01/12: a rolagem dentro do campo saiu no mesmo dia).

## 6p. A busca dentro das listas de Rota e Ativo do Replay, e as 22 rotas (01/12)

> Promovido em 01/12 (canvas v528), da piloto 41: o T06-07 com a busca no alto da lista, a R4 da T06-R, a nota da lista na folha 07 e a lista de Rota aberta fotografada na piloto.

- **O que mudou:** o campo de Rota e o de Ativo só abrem a lista; a busca fica no alto dela, como nas listas da folha 07 (o título com o contador, a busca de 32 com a lupa, as opções e o rodapé): `Buscar rota` e `Buscar ativo, placa ou funcionário`. O campo fechado diz `Escolha a rota · opcional` e `Escolha o ativo`. A lista de rotas tem 22 (as 4 do mock e 18 de exemplo), e rola.
- **Onde:** o T06-07 (a lista de Ativo aberta, com o campo como busca); a lista de Rota aberta não tem quadro.
- **O porquê:** pedido do Felipe: não se via que o campo buscava; e com só 4 rotas não dava pra ver a lista rolar nem chegar ao limite de 20.
- **Desenhar:** o T06-07 com a busca na lista e o campo `Escolha o ativo`; se quiser, a lista de Rota aberta, com as 22.

## 6q. O cartão no mapa troca de lado quando não cabe, e o mapa passa da borda no arrasto (01/12)

> Promovido em 01/12 (canvas v528), da piloto 41: as notas do cartão na folha 11 e a R8 da T06-R; o popup na borda fotografado na piloto, sem quadro novo.

- **O que mudou:** o cartão no mapa (o popup do veículo, do posicionamento e da parada, e o cartão da parada no Ao vivo e na Gestão) abre do outro lado do ponto quando não cabe no lado pedido, nem com a câmera andando até a borda do recorte; e, arrastando, a vista pode passar da borda desenhada até 40% dela, mostrando o fundo do mapa.
- **Onde:** nenhum quadro mostra um cartão perto da borda do recorte, nem o mapa arrastado além dela; os quadros não mudam.
- **O porquê:** pergunta do Felipe: o popup do V-014 no CD Barreiro ficava cortado embaixo, e o mapa não andava pra mostrar.
- **Desenhar:** nada a desenhar; se quiser, um momento do Replay com o veículo perto da borda de baixo e o popup em cima dele.

## 6r. A busca em foco com a cara do campo (01/12)

> Promovido em 01/12 (canvas v528), da piloto 39: a nota da busca em foco nas folhas 07 e 08; a busca em foco fotografada na piloto.

- **O que mudou:** a busca em foco (clicada ou pelo Tab) tem a borda em primary e o anel primary-soft de 3, como o campo de texto em foco; antes mostrava o anel do teclado (2 de primary, afastado 2), igual ao de um botão.
- **Onde:** nenhum quadro mostra uma busca em foco. Nas folhas 07 e 08, se a busca aparecer em foco, com o anel do teclado.
- **O porquê:** direção do Felipe: o foco da busca parecia o do teclado; eram iguais.
- **Desenhar:** o estado em foco da busca, onde a folha mostrar os estados do campo.

## 6s. A lista de escolha sem a dica do teclado (02/12)

> Promovido em 02/12 (canvas v530), da piloto 42: o T02-07 no computador e no tablet, o rodapé da lista nas folhas 05, 08 e 15, a nota da folha 08 e a P15 na folha 06; a lista do Ativo dos Relatórios fotografada na piloto.

- **O que mudou:** o rodapé da lista de escolha deixou de escrever `↑↓ navega · Enter escolhe`: só conta (`10 opções`; filtrando, `2 de 10 ativos`; `4 sugeridos de 9 funcionários`) ou diz de onde vêm os itens. O teclado continua igual, e a instrução fica na descrição do campo, pro leitor de tela.
- **Onde:** o T02-07 (o Funcionário previsto), no computador e no tablet; as listas dos Relatórios (sem quadro aberto); e os exemplos das folhas 05 (a lista da UC), 08 (o campo de escolha aberto) e 15 (a sugestão no Funcionário previsto).
- **O porquê:** direção do Felipe: "é bom tirar essas dicas de teclado, já que os grandes não usam". Google, GitHub, Jira e Linear não mostram dica de tecla num campo de formulário, e a dica aparecia também no tablet e no celular, onde não tem seta nem Enter. Virou a lei P15.
- **Desenhar:** nada a desenhar além do que foi promovido; no design system novo, o rodapé da lista nasce só com a contagem.

## 6t. O card Parada com o ativo no cabeçalho (02/12)

> Promovido em 02/12 (canvas v531), da piloto 43: o T06-04 e a R8 da T06-R; a parada do V-014 fotografada na piloto, no computador e no celular.

- **O que mudou:** o card Parada (o ponto do ativo parado, no Replay) tinha `Parada` no cabeçalho e o ativo numa linha do corpo; agora o cabeçalho é o ativo, `código | placa | modelo - ano`, com a bolinha na cor do veículo, como o popup do ponto, e o corpo começa no Início. A cor da faixa vai pro lado dos minutos do Tempo parado. Abaixo de 1024, a folha se chama `Parada do V-014`.
- **Onde:** o T06-04 (o card Parada do V-022) e toda parada do ativo no Replay.
- **O porquê:** pergunta do Felipe: o ativo dos VUC 3/4 quebrava em duas linhas no card. Pra caber no corpo, o card iria de 288 pra 296 e ficaria diferente dos outros popups; a P3 já mandava o ativo pro cabeçalho do popup do mapa.
- **Desenhar:** nada além do que foi promovido.

## 6u. A rota inteira no mapa, as Paradas da rota e as dicas do player (02/12)

> Promovido em 02/12 (canvas v533), da piloto 44: os 29 quadros (T05-02, T05-03, T05-12, T06-00 a T06-12 e os da Gestão com o mapa), a folha 11, a P2 na folha 06 e as regras da T05, da T06 e da T08; a Gestão no começo da viagem e as dicas fotografadas na piloto.

- **O que mudou:** o previsto da Gestão de viagens e do Ao vivo é a rota inteira do cadastro, a mesma do Replay, por baixo; o percorrido vai por cima, sólido, numa linha só, da saída da UO, e o trecho até a 1ª entrega não é mais pontilhado (saiu da legenda do Ao vivo). No Replay, a chave Pontos de parada virou Paradas da rota e o raio de cada parada saiu. Todo botão do player tem a dica.
- **Onde:** o mapa da Gestão de viagens e o da rota marcada no Ao vivo; as camadas do Replay; o player do Replay e da Gestão.
- **O porquê:** perguntas do Felipe: o tracejado da Gestão não passava pela parada 1 (era só o que faltava às 11:20), o pontilhado parecia que o veículo não tinha andado, o raio não tinha dado, o mesmo objeto tinha dois nomes, e o play, o pausa e o parar não tinham dica.
- **Desenhar:** nada além do que foi promovido; no design system novo, o trecho ocioso não tem peça própria.

## 6v. O mapa com uma peça por controle e o player dos players grandes (02/12)

> Ainda não promovido: o canvas está congelado desde 02/12 (as cores do M2). Vale o código, e o M2 Design System já mostra as peças (`ZoomDoMapa`, `BotaoDoMapa`, `BarraDoPlayer`).

- **O que mudou:** o zoom é um só em todo mapa, o mais e o menos e, onde a tela volta pro enquadre, a mira, na mesma caixa de vidro (saíram as lupas e o alvo com ponto das Áreas, das Rotas, do Controle de passagem e da Gestão de viagens, e a Gestão de viagens ganhou a mira); o botão do mapa é um só (Centralizar, Tela cheia, Camadas, Painel do CD), com o hover e o alvo de toque em todos; o player é uma pílula de vidro de 38 com um botão só de tocar e pausar, redondo e cheio na cor de ação, o Parar (apagado no início, com a dica `Já está no início`), o anterior e o próximo, e a velocidade num chip `1×`, sem o rótulo `Velocidade` e sem o modo compacto; o foco do teclado no zoom vai por dentro do botão; a lista abre com o foco no escolhido; e o botão apagado não acende com o mouse em cima.
- **Onde:** os quadros com mapa da T01, da T02, da T05, da T06, da T07 e da T08, nos três aparelhos; as folhas 11, 12 e 17 (o zoom, o botão do mapa e o player); a folha 07 (o apagado); a folha 08 (o foco ao abrir a lista).
- **O porquê:** pedido do Felipe ("revisa todos os componentes de mapa e, se tiver oportunidade de melhorar, melhora, inclusive a aparência do player; veja como os melhores fazem"). O mesmo objeto, a mesma peça (30/11), e o modelo do Google Maps, do Apple Maps, do Material 3, do YouTube e do Spotify (C-228).
- **Desenhar:** quando o canvas voltar a andar, trocar as colunas de zoom pelo `ZoomDoMapa` (36 de largura, os botões de 36, a mira embaixo, também no Ao vivo e no Replay do computador, sem o Centralizar solto), os botões do mapa pelo `BotaoDoMapa` de 38, e o player pela pílula nova, nos quadros e nas folhas.
- **O vidro sólido (02/12):** tudo que flutua no mapa passa do vidro translúcido pro branco sólido com a sombra de elevação 1 do Google (`--shadow-sm`, duas camadas: 1 × 2 e 1 × 3 com 1 de espalhamento), sem desfoque. A lista que abre de um controle do mapa (a velocidade do player) é clara nos dois temas.
- **O pé do mapa numa altura só (03/12):** a legenda do tempo parado do Replay numa linha de 38, com o título `Tempo parado` na frente das faixas (sem largura, o título sobe e as faixas ficam embaixo; abaixo de 1024, ela segue na folha de Camadas, em coluna), e o Mapa | Satélite com as opções de 32 a 3 da borda do vidro (2 de respiro e 1 de borda) e o raio `--radius-sm`, no Replay e no Ao vivo. Desenhar no T06-04 e nos quadros com a camada ligada, e no pé do Ao vivo e do Replay.
- **O Camadas recolhido do tamanho do título (03/12):** recolhido, o cartão tem a largura do título (`CAMADAS` e a seta, uns 111 por 38), como a Legenda; aberto, segue com 224, preso pela direita, e a seta não sai do lugar (C-226 revista). Desenhar nos quadros do Ao vivo no computador e no tablet (todos menos o T05-05, que o mostra aberto) e na imagem do Ao vivo da folha 11.

## 6w. O painel do Replay sem cartões soltos (03/12)

> Ainda não promovido: o canvas está congelado desde 02/12 (as cores do M2). Vale o código, e o M2 Design System já descreve o painel (a seção Casca e página).

- **O que mudou:** os três cartões da coluna da direita (Adicionar rota, Adicionar ativo ou Editar período, e Ativos selecionados) viraram três seções de um painel só, como o do Ao vivo e o do Controle de passagem: o fundo `surface` colado no mapa, a linha entre o painel e o mapa e embaixo de cada seção, 16 por dentro, e a lista dos ativos de borda a borda. Segue à direita, com 336. Abaixo de 1024, a folha de baixo leva as mesmas seções, e a alça diz `Subir o painel` e `Baixar o painel`.
- **Onde:** os 13 quadros da T06 no computador (T06-00 a T06-12) e a T06-R (a R11 e a R12 falam do painel, e não dos cartões).
- **O porquê:** pedido do Felipe: os cartões soltos divergiam do Ao vivo e do Controle de passagem. O lado segue o do M2 (C-223, revista em 03/12).
- **Desenhar:** quando o canvas voltar a andar, trocar a coluna de cartões pelo painel nos 13 quadros, e a R11 e a R12 na T06-R.

## 6x. A Gestão de viagens em janela mais baixa, e o funcionário só quando cabe (03/12)

> Nenhum quadro muda: o do computador tem 1024 de janela, e o detalhe fica com os 584. Fica aqui pra quando o canvas desenhar a T08 noutra altura ou noutra largura.

- **O detalhe:** no computador, ele fica com o que sobra até o pé da página e encolhe até 470 quando isso faz a página caber (a janela do navegador num monitor Full HD tem uns 947, ou 915 com a barra de favoritos). O mapa encolhe e enquadra a viagem inteira; o histórico rola por dentro. Quando a página rola de qualquer jeito (1366 × 768), o detalhe fica com os 584 e o histórico inteiro (P11). O cabeçalho do cartão do mapa fica sempre com 52 (72 no tablet).
- **A etiqueta do cabeçalho:** o funcionário só entra quando cabe inteiro; sem lugar, fica o ativo (`V-014 | MOB-4C21 | VUC 3/4 - 2022`). Quando nem o ativo cabe, reticências, com a etiqueta inteira na dica.
- **O porquê:** pedido do Felipe: no Full HD a tela já abria rolada, e o nome do funcionário cortava no meio (`20418 - And…`).
- **Desenhar:** se o canvas ganhar um quadro da T08 em 1920 × 947 ou em 1280, seguir `10-responsividade/telas/T08.md` (A altura e O mapa).

## 6y. A lista da Gestão de viagens que não cabe rola em cima do detalhe (03/12, C-229)

> Nenhum quadro muda: no do computador, as 4 viagens cabem inteiras. O estado novo, o T08-13 (um dia com 22 viagens), não tem quadro e abre pelo endereço (`?estado=T08-13`).

- **A lista:** no computador, quando ela não cabe inteira com o detalhe em 470, rola dentro do cartão dela, em cima, e o detalhe fica com 470, embaixo, sem a página rolar. O cabeçalho da tabela e a linha do grupo ficam presos, o grupo seguinte empurra o anterior (C-214), e a barra começa abaixo do cabeçalho (C-211). A lista guarda pelo menos o cabeçalho, o primeiro grupo e três viagens; menos que isso, a lista fica inteira, o detalhe com 584 e a página rola.
- **O porquê:** pedido do Felipe ("faz logo no código e deixa a regra escrita"): num dia com 20 viagens, o detalhe ficava fora da janela, e a pessoa rolava a página toda pra ver a viagem que escolheu.
- **Desenhar:** se quiser o estado desenhado, o T08-13 no computador, em 1440 × 1024 (336 de lista rolando, com o rodapé da paginação `1–20 de 22 viagens` entre a lista e o detalhe) e, se o canvas ganhar a janela do Full HD, em 1920 × 947 (259 de lista).


## 6z. A lista do tamanho do que mostra (03/12, C-230; a sigla no chip, desfeita em 04/12)

> Muda a folha 07 (O que o chip abre). A barra dos quadros com o nome inteiro da UC e da UO (v524) e o degrau da sigla na folha 16 estão certos de novo: a sigla sempre no chip, que esta seção pediu em 03/12, foi desfeita em 04/12 (C-230 revista; a P14 de 01/12). O chip com valor não muda: segue aceso, no primary-soft.

- **A lista do tamanho do que mostra:** de 224 (a largura do menu) a 340; com a busca, de 280; nunca mais estreita que o chip, e no Mais filtros com a largura do campo (310). Se rola, a barra entra na largura. O rodapé da múltipla só aparece com algum marcado; o vazio da busca quebra a linha.
- **A UC e a UO, o nome inteiro quando cabe:** na barra, `Unidade de controle: Operação Belo Horizonte` e `Unidade organizacional` quando a barra cabe com eles, e virar a sigla é o primeiro degrau de quando falta lugar (P14). Em 03/12 o chip foi pra sigla sempre, por uma leitura errada do pedido, que falava do tamanho das listas; em 04/12 voltou. Nada a desenhar aqui: os quadros e a folha 16 já mostram isso.
- **O porquê:** pedido do Felipe ("tem alguns filtros muito grandes, não? Tipo o de status, o de uso; a UO também está muito grande, e a UC também tem coisa muito extravagante"): a lista do Uso abria com 340 pra duas opções. O chip com valor neutro foi tentado no mesmo dia e voltou ("a cor dos chips sumiu quando está com conteúdo").
- **Desenhar:** na folha 07, a lista do Uso (224 × 122), a do Status da Gestão de viagens (224 × 316, sem rodapé) e a da UC (280, com a busca).

## 6aa. A rota prevista contínua e clara (03/12, C-231)

> Muda a folha 11 (a rota e a miniatura da legenda do Ao vivo) e todo quadro que desenha a rota prevista: o Ao vivo, o Replay, a Gestão de viagens, o episódio das Violações e ocorrências e o assistente das Rotas.

- **O previsto:** a linha contínua de 6 em `--accent` e, por cima, o miolo de 4 em `--accent-miolo` (`#CFB0E7`). Sobra 1 de borda roxa de cada lado, a ponta e a junta são redondas, e não há tracejado. A rota inteira, da UO por todas as paradas e de volta, vai por baixo.
- **O realizado:** igual, por cima (4 na cor do ativo, sobre o contorno de 8), com uma base opaca de 6 na cor da terra do mapa embaixo. Sem a base, a borda do previsto aparecia dos dois lados do verde.
- **A legenda do Ao vivo:** a miniatura do Previsto tem a mesma borda e o mesmo miolo (22 × 8, a linha de 6 com o miolo de 4).
- **O porquê:** o pedido dos clientes, trazido pelo Felipe ("eles querem uma forma de exibir a informação da rota prevista sem ser pontilhado"), aprovado na piloto 45 do Replay. Rota de carro é linha cheia no Google Maps, no Waze e no Apple Maps; tracejado é trajeto a pé.
- **Desenhar:** na folha 11, a rota e a miniatura da legenda; nos quadros com a rota, a linha clara no lugar do tracejado.

## 7. O que os quadros mostram e o protótipo não segue (pra corrigir no canvas)

- O marcador âmbar de decisão a confirmar (T07-08, T07-10, T07-11, T11-05 a 07, T12-10): a decisão precisa ser tomada e o marcador sai.
- Os quadros do celular que só guardam o lugar com uma nota (T04-01, 02, 04, 06, 10, 11 e 13; T09-02 e 03): desenhar a consulta.
- O cursor de texto desenhado no campo sem foco (T04-04, T04-10, T06-07, T08-03, 04 e 06, T09-03).
- Os quadros do tablet de antes da C-212 (T03, T13 e T04-14): a linha de 52 e o texto em até duas linhas.
- O T02-07 diz "de 10 motoristas" e a base tem 9.

## 8. As medidas pro desenho

Tiradas do código, em px e pelo nome do token. Tudo o que não está aqui segue a folha da peça.

### A lista do filtro (de 224 a 340, folha 07)

| Peça | Medida |
|---|---|
| o popover | a largura do que mostra, de 224 a 340, e de 280 com a busca (`--popover-list-min-w`, `--popover-list-search-min-w` e `--popover-filter-w`; C-230), nunca mais estreito que o chip e travado enquanto aberto; `--surface`, borda 1 `--border`, raio `--radius-md`, sombra `--shadow-md` |
| o título (`UC`, `Módulo`) | 12/16, peso 600, `--muted-foreground`; respiro `--space-3` em cima e 14 dos lados |
| o corpo | respiro 10 em cima, `--space-2` dos lados e embaixo; 2 entre as linhas |
| a busca no alto | o campo de busca da folha 08, com 6 de margem dos lados e embaixo; ícone de lupa à esquerda; placeholder `Buscar UC`, `Buscar UO` ou `Buscar <filtro>` |
| a linha de opção | 36 de altura, respiro 0 10, raio `--radius-sm`, 13/20; com o mouse, fundo `--surface-muted` |
| **Selecionar todos** | a mesma linha de 36, peso 500; a caixa no fim, como nas outras linhas; embaixo, um traço de 1 em `--border`, recuado 10 dos lados, com 4 (`--space-1`) até a primeira opção |
| a caixa (16) | borda 1,5 `--input`, raio `--radius-xs`; marcada: fundo e borda `--primary`, tique de 14 em `--primary-foreground`; **em parte (nova)**: o mesmo fundo, com o traço do meio (`minus`) de 14 no lugar do tique |
| o rodapé | só com algum marcado ou o limite atingido (C-230); 12/16 `--muted-foreground`, respiro `--space-2` 14, traço de 1 em cima; à esquerda `N selecionados`, à direita o Limpar (botão fantasma de 28) |

### A tabela que troca de arranjo

| Peça | Medida |
|---|---|
| o Log, seis colunas (largura útil a partir de 1100) | Data e hora 112 (96 no tablet), Usuário 208, Módulo 176, Registro 188 (164 no tablet), Ação 112 (100 no tablet), Detalhe com a sobra |
| o Log, cinco colunas (900 a 1099) | Data e hora, Usuário 208 (192 no tablet), Registro 200 com o Módulo na segunda linha em `small`, Ação, Detalhe |
| os cartões (abaixo de 900) | a grade de cartões do celular (folha 17) em colunas de no mínimo 320, com 12 (`--space-3`) entre elas; no celular, uma coluna com 8 (`--space-2`); o cartão com respiro `--space-3` `--space-2` 14 `--space-4`, raio `--radius-md` |
| a linha | 52 com duas linhas de texto, 40 com uma, 36 a do grupo (C-212) |
| o rodapé da paginação | 16 embaixo do cartão, 32 de altura; os botões da página e as setas de 28 |
| Modelos de ativo (Parâmetros) | dez colunas a partir de 994 de largura útil; oito de 878 a 993, com o ano e a operação na segunda linha do modelo; abaixo, cartões |

### O Replay

| Peça | Medida |
|---|---|
| o ponto do ativo parado | anel de fora com raio 13,75 e traço de 1,5 em `--surface`; disco de raio 12 na cor da faixa (`--parado-1` a `--parado-5`) a 50%, traço de 2 na mesma cor |
| o ponto com o Posicionamento ligado | 20% maior: raio 16,5 e 14,4; fica por cima das rodelas |
| a rodela do posicionamento | raio 7,25, traço de 1,5; no escuro, fundo `--neutral-dot`, traço `--surface` e seta `--foreground`; **no claro (30/11), fundo `--surface`, traço e seta `--neutral-dot`** (a folha 19 desenhava o disco escuro com a seta escura, sem contraste) |
| o zoom | todo marcador mantém o tamanho na tela em qualquer zoom |
| o player | 1×, 2×, 5× e 10×; 1× anda 2 minutos do trajeto por segundo |

### Os pequenos

| Peça | Medida |
|---|---|
| a dica | até 260 de largura, respiro 6 10, raio `--radius-sm`, fundo `--border`, borda `--border-strong`, 12/16 peso 500, sombra `--shadow-md`; abre parada em cima do mouse depois do `--delay-tip`, no foco do teclado, no toque e no clique do apagado |
| o toast | 24 da borda de baixo e da direita a partir de 768; no celular, 15 dos lados e 16 embaixo |
| o alvo de toque | 44 contado da borda pra fora, sem mudar o desenho: o botão de 32 cresce 7 de cada lado, o de 28 cresce 9, a caixa de 16 cresce 15,5, o link cresce 14 em cima e embaixo; o cabeçalho que ordena preso no topo tem a área deslocada pra baixo (9 em cima, 19 embaixo) |
| o canto do cartão da tabela no toque | as células dos cantos acompanham o raio de dentro do cartão (`--radius-md` menos 1) |
