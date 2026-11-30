# Catálogo de componentes

Todo desenho que se repete nas telas está numa folha do design system. Cada linha é uma seção de folha: o espécime está desenhado lá, com os estados e os tamanhos. As 22 folhas (00 a 21) estão em `folhas/` (HTML e PNG), com o mesmo número do canvas. A folha 00 explica como ler as outras: em cima o sistema, que vale pra qualquer tela; embaixo o produto, em quatro famílias.

A régua: o componente é construído uma vez (`06-prototipo/app/src/ds`), comparado com a folha, e as telas só usam. Peça que aparece numa tela e não está aqui é achado: escreva no registro de mudanças antes de inventar.

## As peças novas desta versão (canvas v472 e v493)

| Peça | Onde está desenhada | Decisão |
|---|---|---|
| O chip com o X: todo chip preenchido termina no X, que esvazia só ele, inclusive a UC, a data e o período; a seta fica só no chip vazio | 07, Chip · estados; 16 | C-155 |
| O pedido do filtro que falta: sem UC, sem data ou sem período, `Escolha a UC` (ou a data, ou o período), a linha do que a tela mostra e o botão de escolher, no lugar do conteúdo | 16, Como funciona; 17, seção 5 (o celular); os estados de cada tela | C-156 |
| O botão da barra apagado: sem UC, a ação que depende dela apaga e a dica diz o que falta | 07, Botão (desabilitado) e Chip · estados (bloqueado) | C-156, lei P7 |
| A folga no fim dos chips: o lugar do Limpar que saiu, onde o valor escolhido cresce antes de a UC encurtar | 16, A toolbar quando não cabe | C-143 revista |
| O rodapé da lista, com a faixa e o total à esquerda e os números com uma seta de cada lado à direita, em botão fantasma de 28 | 08, Abas, paginação e etapas (os sete estados); 10, A tabela na tela de lista | C-154, C-213 |
| O fim da lista no celular: o que já veio e o `Mostrar mais`, de 40 com 44 de toque | 08 (os dois estados do celular); 10; 17, seção 5 | C-154 |
| A barra de lote com o `Marcar os 45` e a contagem de todas as páginas | 10, A tabela na tela de lista | C-154 |
| A barra de rolagem: a do navegador, pintada; trilho de 12, polegar de 8 a 2 da borda, mínimo de 32; fica no que anda | 08, Barra de rolagem; 04, Onde rola | C-211, C-216 |
| As duas alturas de linha: 40 com uma linha de texto e 52 com duas, uma por tabela | 10, Altura das linhas; 06 (V11) | C-212 |
| A lista que rola dentro do cartão, com o cabeçalho e a linha do grupo presos (Áreas), e a árvore do painel com a linha da UO presa (Ao vivo) | 10, A tabela na tela de lista; 04, Onde rola | C-214, C-215 |
| O local salvo e o dado pessoal: a lista da UO, o aviso de finalidade e o endereço mascarado com o cadeado | 13, Local salvo e dado pessoal | C-160 em diante |
| A assinatura de relatório: uma linha por assinatura, com a situação na etiqueta da 09 e o histórico de envio no modal da 09 | os quadros T04-12 a T04-16 (sem seção própria de folha; peças da 09 e da 10) | C-160 em diante |
| A linha do tempo do veículo: a linha do tempo das listas de leitura, num modal, com os eventos do dia | 10, Listas de leitura; o quadro T07-11 | C-160 em diante |
| O Replay no modelo do M2: o painel com três seções (o do Ao vivo, sem cartão solto, 03/12), a barra do player sem linha do tempo, as quatro camadas (o Raio entrou nas paradas em 01/12 e saiu em 02/12, e a chave das paradas se chama Paradas da rota, como no Ao vivo), a rodela do posicionamento com o popup e o ponto do ativo parado na cor da faixa | os quadros da T06 (as folhas 12, 19 e 20 ainda mostram o Replay de antes: vale o quadro; a 11 mostra os controles novos no Ao vivo) | C-223, C-226 |
| As cores de série e as do tempo parado | 01, Séries e mapa (os tokens `--series-*` e `--parado-*`) | C-225 |
| O movimento: as nove leis, os tokens, as doze amostras e a tabela peça por peça | 21 | C-219 |

## As peças de 30/11 (canvas v499 a v503)

| Peça | Onde está desenhada | Decisão |
|---|---|---|
| O Selecionar todos: a primeira linha de toda lista múltipla com duas opções ou mais, com a caixa cheia, vazia ou pela metade; a busca da lista não abre selecionada, e digitar leva pra ela | 07, O que o chip abre (o Status aberto) | `09-interacao/filtros.md`, 30/11 |
| A Empresa aberta: a lista dos filtros, com o título, a busca, o tique e a linha de 36, que rola por dentro depois da 7ª; escolher outra troca só o nome | 04, A Empresa aberta | `09-interacao/decisoes.md`, 30/11 |
| O veículo: o disco com o aro de 3 na cor do estado e a seta na mesma cor, o contorno fino em volta; em foco, o anel duplo; o selo de alerta no canto; os parados no mesmo ponto lado a lado, de 4 em 4 | 11, Marcadores; 12, Mapa em painel; 19, o mapa nos dois temas | piloto 25, 30/11 |
| O cartão da parada: o mesmo no Ao vivo, no Replay e na Gestão de viagens, em cima do ponto, com a seta; sem espaço no mapa, sobe como folha de baixo | os quadros T05-12, T06-12, T08-12 e T08-12 no celular; 12, Mapa em painel (as notas) | pilotos 25 a 27, 30/11 |
| O player da Gestão de viagens: o do Replay, sem régua, aberto no fim e pausado, com o `ao vivo` no fim da viagem em andamento | 12, Mapa em painel; os quadros T08-00 e T08-11 | piloto 27, 30/11 |
| A hora digitada: o mesmo campo, sem a lista de 15 em 15 e sem a seta; a hora em duas partes, a hora e os minutos, que se trocam digitando; vazia, mostra --:-- (`EntradaDeHora`) | 08, Hora; os quadros do Replay | piloto 32, promovida em 30/11 |

## As peças de 01/12 (canvas v515 a v528)

| Peça | Onde está desenhada | Decisão |
|---|---|---|
| Os controles do mapa do Replay e do Ao vivo, uma peça só (`ControlesDoMapa`): o cartão Camadas (o título em versal, a seta que recolhe e as chaves), o Mapa \| Satélite (o Satélite apagado, com a dica), o zoom com o Centralizar na borda e, no celular, a coluna com o Mais, o Menos e a Mira e a folha de Camadas com o Mapa \| Satélite em cima | 11, Ao vivo em Belo Horizonte, Camadas, legenda e cartão, Painel do CD e Estados do mapa; os quadros da T05 e da T06 | C-226 revista, piloto 33 |
| Tudo com 38 de altura: a contagem, o cartão Camadas recolhido, o botão do CD, a Legenda, o Mapa \| Satélite, a tela cheia e o player do mapa (era 44), no Replay, no Ao vivo e na Gestão de viagens | 11, Painel do CD (as notas); os quadros da T05, da T06 e da T08 com o player | C-21 revista, piloto 33 |
| A contagem que não quebra: inteira, enxuta (ligados, desligados, sem sinal), só os números com a cor da Legenda e o nome na dica, e por último o `30 s`; o `atualiza em` é o último a encurtar | 11, Ao vivo em Belo Horizonte; 16, a linha do Ao vivo; `02-telas/T05-ao-vivo/textos.md` | piloto 33 |
| O aviso de sem atualização da largura da contagem, embaixo dela, que quebra entre as duas frases | 11, Estados do mapa; o quadro T05-07 | piloto 33 |
| O ativo `código \| placa \| modelo - ano`, numa função só (`ativoPorExtenso`, `src/dados/formatos.js`) | quadros (v524) e folha 06 (P3) | P3, revista em 01/12 |
| O chip da UC e da UO com o nome inteiro quando a barra cabe com ele, e a sigla no primeiro degrau (`src/ds/Filtros.jsx`) | quadros (v524), folhas 07 (a UC vazia) e 16 (o degrau) | P14, 01/12 |
| A sigla com o nome inteiro na dica e pro leitor de tela (`Sigla`, `src/ds/Sigla.jsx`), ligada no cabeçalho de tabela, na aba, na legenda do mapa e na coluna de rótulos de 112 do cartão da tripulação; o rótulo de campo leva o nome inteiro (`nomeInteiro`, no mesmo arquivo), no campo do ds e nos campos da Programação, dos Parâmetros e dos Relatórios | quadros (v524) | P14, 01/12 |
| As camadas do Replay com quatro chaves: Rota prevista, Paradas da rota (sem a cerca de cada parada, desde 02/12), Posicionamento e Pontos do ativo parado (`ITENS_DAS_CAMADAS`, `src/telas/T06-replay/pecas/MapaReplay.jsx`, no cartão e na folha) | quadros da T06 (piloto 44) | C-223 revista, 01/12 e 02/12 |
| O recorte com valor dentro do Mais filtros e da folha de Filtros do celular, com a cara do chip com valor da barra (`.mfb .in.on`, `src/ds/extras.css`) | folhas 07 e 16 (v528, piloto 39) | direção do Felipe, 01/12 |
| Os dias da semana numa peça só, com o domingo primeiro, como o calendário: o seletor de dias da Nova área, das Rotas e da Nova janela, o Dia da assinatura semanal e o texto dos dias (`seg a sex`, `todos os dias`) (`src/dados/dias.js`) | folhas 08 e 15 e os quadros T01-03, T02-06 e T04-06 (v528, piloto 39) | direção do Felipe, 01/12 |
| O calendário do período com um mês só, que abre no mês do fim do período, mostra só os atalhos que cabem no limite da tela e se arruma pela própria largura (`CalendarioPeriodo` e `LARGURA_DO_PERIODO`, `src/ds/Calendario.jsx`; `.cal-periodo`, `src/ds/extras.css`) | folha 07 (v524) | pedido do PO, 01/12 |
| A busca em foco com a cara do campo em foco: a borda em primary e o halo de 3 em focus-glow (o lima a 22% no escuro, desde 02/12), clicada ou pelo Tab (`.search input:focus`, `src/ds/extras.css`) | folhas 07 e 08, nas notas (v528, piloto 39) | direção do Felipe, 01/12 |
| A lista da Empresa com a largura do campo e o menu da conta com a do botão, na gaveta (`Empresa` e `Conta`, `src/casca/Casca.jsx`) | folhas 04 e 05 (v528, piloto 39) | pergunta do Felipe, 01/12 |
| O detalhe do Log em duas partes: o campo, o antes riscado e o depois em destaque, e a nota embaixo (`Detalhe`, `src/telas/T13-log/T13.jsx`) | quadros da T13 e folha 10 (v528, piloto 40) | direção do Felipe, 01/12 |
| No Replay: o popup com o ativo no cabeçalho e a ignição no corpo, a busca no alto das listas de Rota e de Ativo, a etiqueta da rota só com o código e lado a lado, a coluna de 336 e a tela cheia com os três cartões (`src/telas/T06-replay/`) | quadros da T06 e a T06-R (v528, piloto 41) | direção do Felipe e pedido do PO, 01/12 |
| O cartão no mapa que abre do outro lado quando não cabe, e o arrasto que passa da borda até 40% (`CartaoNoMapa`, `src/mapa/CartaoNoMapa.jsx`; `ALEM`, `src/mapa/Mapa.jsx`) | folha 11, nas notas do cartão (v528, piloto 41) | pergunta do Felipe, 01/12 |

## 00 · Como ler o design system

Folha: [`folhas/png/00-como-ler-o-design-system.png`](folhas/png/00-como-ler-o-design-system.png)

| Seção | O que é |
|---|---|
| O que tem nesta página | as quatro famílias: base (01 a 06), componentes (07 a 10), peças do produto (11 a 15) e aplicação (16 a 21) |
| As folhas, na ordem | o número, o nome e o que tem em cada uma |
| Como a página cresce | peça nova entra na folha da família dela; folha que passa de 7.000 de altura vira duas, pelo assunto |

## 01 · Fundamentos e tokens

Folha: [`folhas/png/01-fundamentos-e-tokens.png`](folhas/png/01-fundamentos-e-tokens.png)

| Seção | O que é |
|---|---|
| Superfícies | onde as coisas ficam |
| Bordas e tintas | contorno e texto |
| Marca | primary é a ação, o realizado e o mobs2 da logo; accent é só o previsto |
| Status | sinal (bolinha, traço, ícone) na cor cheia; texto em -fg sobre -bg |
| Séries e mapa | um tom por ativo no Replay e no Controle de passagem, que nunca repete cor de tempo parado nem a do previsto (C-225); camadas do mapa |
| Escala tipográfica | Inter, sete degraus; o wireframe tinha onze |
| Espaço | base 4 |
| Medidas | chrome |
| Raio | do xs (4) ao xl (14) e o cheio |
| Sombra | só no que flutua |
| Vidro | só na camada que flutua sobre o mapa (V7) |
| Movimento | uma curva, sem mola, teto 220 ms (a norma inteira está na 21) |

## 02 · Tema claro e contraste

Folha: [`folhas/png/02-tema-claro-e-contraste.png`](folhas/png/02-tema-claro-e-contraste.png)

| Seção | O que é |
|---|---|
| Paleta no claro | os mesmos papéis da folha 01 |
| O mesmo trecho nos dois temas | só tokens, nenhum valor solto |
| Tabela de contraste | cada par que aparece em tela, medido nos dois temas |

## 03 · Iconografia

Folha: [`folhas/png/03-iconografia.png`](folhas/png/03-iconografia.png)

| Seção | O que é |
|---|---|
| Regras | Lucide 0.460.0, traço 1,75, um ícone por conceito (V9) |
| Navegação | os 13 itens da sidebar |
| Ações | botões, menus e toolbar |
| Interface | abrir, navegar, escolher data |
| Domínio | as coisas da operação |
| Mapa e replay | controles sobre o mapa |
| Retorno | aviso, toast e estado |

## 04 · Layout · quadros e casca no computador

Folha: [`folhas/png/04-layout-quadros-e-casca-no-computador.png`](folhas/png/04-layout-quadros-e-casca-no-computador.png)

| Seção | O que é |
|---|---|
| Quadros de desenho | desktop primeiro; a altura do quadro é a da dobra, tela que rola cresce pra baixo |
| Entre os quadros | o código é fluido: os quadros são pontos de prova, e entre eles vale a faixa |
| Onde rola | uma rolagem por área (P11): tela de lista, tela com abas, tela de mapa, modal e painel lateral, lista de escolha, tabela larga e celular; o que fica preso e onde a barra aparece (P12) |
| Marcador de decisão | nota do desenho, no lugar da decisão · âmbar tracejado; nunca entra no app (P9) |
| A casca em 1440 × 1024 | quadro de desenho do desktop, tamanho real · tela de Rotas |
| A sidebar em números | a coluna de 232 e a gaveta de 264, na mesma grade · tudo começa na linha de 22, os 12 de respiro e os 10 de recuo do item · o claro sai dos tokens |
| Topbar na tela de detalhe | o título vira voltar + nome do objeto + estado |
| Menu da conta | aberto, ancorado no rodapé |
| A Empresa aberta | a lista dos filtros no seletor da sidebar, de 280: o título, a busca, o tique e a linha de 36; mostra 7 linhas e meia e rola por dentro (30/11). Na gaveta, a largura do campo (240), alinhada nas duas beiras dele, sem passar da beira da gaveta (01/12) |

## 05 · Layout · casca no tablet e no celular, e em uso

Folha: [`folhas/png/05-layout-casca-no-tablet-e-no-celular-e-em-uso.png`](folhas/png/05-layout-casca-no-tablet-e-no-celular-e-em-uso.png)

| Seção | O que é |
|---|---|
| A casca no tablet e no celular | tamanho real · mesma tela de Rotas: a gaveta, a topbar com o menu antes do nome |
| A casca em uso | cada peça da casca nos quatro estados · a gaveta aberta no celular (C-69) |

## 06 · Leis

Folha: [`folhas/png/06-leis.png`](folhas/png/06-leis.png)

| Seção | O que é |
|---|---|
| Visuais | V1 a V11 (a V11, as duas alturas de linha, é desta versão) |
| Produto | P1 a P12 (a P10, a lista de 20 em 20; a P11, uma rolagem por área; a P12, onde rola a barra aparece) |
| Vocabulário | como o produto fala |

As leis do movimento (M1 a M9) estão na 21.

## 07 · Componentes · filtros, botões e menus

Folha: [`folhas/png/07-componentes-filtros-botoes-e-menus.png`](folhas/png/07-componentes-filtros-botoes-e-menus.png)

| Seção | O que é |
|---|---|
| A toolbar, em ordem | Violações e ocorrências no quadro de 1440 · a ordem não muda de tela pra tela; quando não cabe, vale a regra da 16 |
| Chip · estados | 32 de altura, raio 6 · ícone só no chip de data e período, e no Mais filtros · respiro de 12 até o texto ou o ícone da frente, 10 até a seta ou o X · todo chip preenchido tem o X (C-155); a UC vazia mostra só o rótulo e a seta |
| O que o chip abre | popover ancorado no chip, nunca cortado, com a largura do que mostra: de 224 a 340, e de 280 com a busca, nunca mais estreito que o chip, e travado enquanto aberto (C-230, 03/12; a folha mostra 340); Esc e clique fora fecham · o rodapé da múltipla só aparece com algum marcado (C-230) · única, múltipla e múltipla com limite · a múltipla com duas opções ou mais começa no Selecionar todos, e a busca espera, sem foco (30/11) |
| Data e período | calendários diferentes: dia único fecha no primeiro clique; período fecha no segundo · o período, desde 01/12, com um mês só e os atalhos do lado (482 de largura), e os atalhos em cima onde não cabem do lado; o atalho maior que o limite de dias da tela não aparece; o período não passa de hoje, e o dia bloqueado diz o porquê no rodapé, no clique e no toque (folha 07, v524) |
| Mais filtros e celular | os recortes que não couberam, no desktop; tudo junto numa folha no celular · por dentro e tela por tela, na 16 |
| Botão | quatro tipos, seis estados, três tamanhos · raio 6 · ícone 16 à esquerda · desabilitado diz o que falta (P7) |
| Menus | ações, conta e o ⋯ no celular |
| Menu de ações | o ⋯ da linha, do cabeçalho e da toolbar no tablet · 224 |
| Menu da conta | rodapé da sidebar · abre pra cima · 216; na gaveta, a largura do botão, 240 (01/12) |
| Mais ações no celular | o ⋯ da toolbar abre a folha de baixo |

## 08 · Componentes · campos, seleção e navegação

Folha: [`folhas/png/08-componentes-campos-selecao-e-navegacao.png`](folhas/png/08-componentes-campos-selecao-e-navegacao.png)

| Seção | O que é |
|---|---|
| Campo de texto | anatomia e estados · rótulo, campo, ajuda ou erro · em foco, a borda primary e o halo de 3 em focus-glow, também na busca (01/12: a busca usava o anel do teclado; 02/12: o halo era o primary-soft, que sumia no roxo, e virou o lima a 22% do Configurador) · o hover não tira a borda do campo em foco, com erro ou desligado |
| Texto longo, número, data e hora | mesma anatomia do campo de texto · número sempre tabular, à direita da unidade só o sufixo |
| Hora | digitada nas duas partes, sem lista (30/11, piloto 32): vazia, --:-- em cinza; o clique marca a hora ou os minutos, digitar troca a parte marcada e pula pros minutos; as setas somam e tiram 1, e o Esc volta |
| Lista de escolha | select com busca · o mesmo componente pra modelo, funcionário, UO, motivo · 8 itens inteiros e o 9º cortado · o escolhido com o fundo da seleção e o tique, e o teclado abrindo nele (P16, 02/12) · o rodapé só conta, sem dica de tecla, e a instrução do teclado fica pro leitor de tela (P15, 02/12) |
| Envio de arquivo | importar rotas, locais e programação · sempre com o modelo pra baixar ao lado |
| Caixa, opção, interruptor e alternadores | tudo que marca e desmarca |
| Caixa de seleção | 16 · contorno input, marcada em primary · parcial no "selecionar tudo" |
| Opção única | radio · até 4 opções curtas; mais que isso vira lista de escolha |
| Interruptor | 32 × 18 · liga na hora, sem botão de salvar |
| Cartão de opção | opção única que precisa de explicação · selecionado: borda de 2 em primary e o fundo da seleção (primary-soft), que não muda no hover · hover do não escolhido: só o fundo em surface-muted, a borda não muda (02/12) |
| Alternador | 2 ou 3 vistas da mesma coisa, sem explicação · 32 de altura |
| Chip de escolha | várias escolhas rápidas · diferente do chip de filtro, não abre nada |
| Abas, paginação e etapas | navegar dentro da tela · os sete estados do rodapé da lista (primeira, no meio, última, muitas páginas, cem páginas, uma página só e os dois do celular), com a seta de cada lado (C-154, C-213) |
| Barra de rolagem | onde a área rola (P12) · trilho 12 · polegar 8, a 2 da borda · mínimo 32 · o conteúdo a 4 ou mais do trilho (C-211, C-216) |

## 09 · Componentes · status, retorno e sobreposições

Folha: [`folhas/png/09-componentes-status-retorno-e-sobreposicoes.png`](folhas/png/09-componentes-status-retorno-e-sobreposicoes.png)

| Seção | O que é |
|---|---|
| Status e marcação | o que diz em que pé a coisa está |
| Status | bolinha de 8 na cor cheia e rótulo em foreground (P1) · 10 na legenda de gráfico |
| Etiqueta | 22 · pílula · fundo -bg e texto -fg do status |
| Número, contador e prontidão | ordem da parada · quantidade · se dá pra publicar |
| Retorno | aviso, toast, dica e bloqueio |
| Aviso | na página, em cima do conteúdo que ele explica · largura do conteúdo |
| Toast | 360 · canto de baixo à direita · some em 4 s, erro fica até fechar |
| Dica e bloqueio | surface elevado com borda · até 260 de largura |
| Estados do conteúdo | ocupam o lugar e o tamanho do conteúdo (P6) · o cabeçalho da tabela fica |
| Modal | formulário, confirmação, sair com alteração e o rodapé de cada um (C-142) |
| Painel lateral | detalhe sem sair da lista · 400 · Áreas com A-01 aberta |
| Modal grande | lg · 1040 · o assistente de Nova área na etapa de desenhar |

## 10 · Componentes · tabelas e dados

Folha: [`folhas/png/10-componentes-tabelas-e-dados.png`](folhas/png/10-componentes-tabelas-e-dados.png)

| Seção | O que é |
|---|---|
| Tabela | Programação do dia no quadro de 1440 · seleção, grupo, hover, ordenação, falta e barra de lote |
| Altura das linhas | 40 com uma linha, 52 com duas · uma altura por tabela (V11, C-212) |
| A tabela na tela de lista | toda lista abre paginada, de 20 em 20 · o rodapé embaixo do cartão · a marcação entre páginas · a lista que rola dentro do cartão prende o cabeçalho e o grupo (C-154, C-213, C-214, C-215) |
| Tabela no celular | abaixo de 768 cada linha vira cartão (P8) · mesmos dados, mesma ordem |
| Indicadores | número que a torre lê de longe |
| Listas de leitura | detalhe, ranking, histórico (a linha do tempo) e identidade |

## 11 · Mapa

Folha: [`folhas/png/11-mapa.png`](folhas/png/11-mapa.png)

| Seção | O que é |
|---|---|
| Ao vivo em Belo Horizonte | quadro de 1440 · R-014 do V-014 inteira, Hipercentro como área proibida, Polo Contagem como área de operação |
| Marcadores | tudo que pousa no mapa, nos estados que mudam e na edição · a spec de cada marca mora aqui, em tamanho real · o veículo redesenhado em 30/11: o disco com o aro e a seta na cor do estado, e o anel duplo em foco |
| Camadas, legenda e cartão | a ordem de pintura e o que abre em cima do mapa |
| Painel do CD | Ao vivo · quem sai do pátio hoje, sob demanda pelo botão do CD |
| Estados do mapa | o mapa nunca fica em branco · mesmo lugar, mesmo tamanho (P6) |
| Estilo no Google Maps | os tokens do mapa viram o estilo que o código aplica |

Os controles do mapa do Replay são os do modelo do M2, não os desta folha (C-226).

## 12 · Mapa nas telas

Folha: [`folhas/png/12-mapa-nas-telas.png`](folhas/png/12-mapa-nas-telas.png)

| Seção | O que é |
|---|---|
| Replay | três ativos no mesmo intervalo (ainda o Replay de antes; vale o quadro da T06, C-226) |
| Replay com rotas | R-014 e R-022 marcadas (ainda o Replay de antes; vale o quadro da T06) |
| Controle de passagem | local de consulta e quem passou por ele no período |
| Mapa em painel | Gestão de viagens · a viagem num cartão, sem a casca do Ao vivo · desde 30/11, com o player do Replay sem régua e o cartão da parada do Ao vivo e do Replay |
| Trecho do alerta e episódio de área | Violações e Registros de áreas · o mapa do modal de detalhe |
| Sequência da rota | editor da rota no modal grande · lista arrastável com espelho no mapa |
| Áreas no mapa | todas as áreas da UC juntas, com seleção e edição da forma |

## 13 · Peças · indicadores, relatórios e fotos

Folha: [`folhas/png/13-pecas-indicadores-relatorios-e-fotos.png`](folhas/png/13-pecas-indicadores-relatorios-e-fotos.png)

| Seção | O que é |
|---|---|
| Gráfico por hora e eficiência por rota | Violações e Indicadores operacionais · o número aparece no hover; a cor nunca vem sem a legenda |
| Cartão de turno | Indicadores operacionais · quatro turnos de 6 h, parcial durante o dia e fechado depois das 18h |
| Cartão de relatório e exportação | Relatórios · o cartão inteiro abre o modal md · 720 com os filtros e o limite de período |
| Fotos da entrega | Gestão de viagens · modal lg · 1040 com a foto grande e a fila por parada |
| Favoritos e cartão de lote | Controle de passagem guarda o ponto e o raio pra repetir a consulta; cada área junta ativos em lotes com regra |
| Local salvo e dado pessoal | Controle de passagem e Relatórios · a lista da UO, o aviso de finalidade e o endereço mascarado |

## 14 · Peças · Programação e importação

Folha: [`folhas/png/14-pecas-programacao-e-importacao.png`](folhas/png/14-pecas-programacao-e-importacao.png)

| Seção | O que é |
|---|---|
| Barra do dia | Programação do dia · prontidão e Publicar o dia numa barra própria, com os três estados do dia |
| Conflito na escala | Programação do dia · mesma pessoa ou mesmo veículo em duas escalas no mesmo horário; a falta está na 09 |
| Validação da importação | Programação e Rotas · depois do envio do arquivo: o que entra, o que não entra e por quê |

## 15 · Peças · Nova área e marcas de campo

Folha: [`folhas/png/15-pecas-nova-area-e-marcas-de-campo.png`](folhas/png/15-pecas-nova-area-e-marcas-de-campo.png)

| Seção | O que é |
|---|---|
| Ativos do lote | Áreas · passo 2 da Nova área: escolher os ativos e dar a regra de cada lote |
| Envio de alertas | Áreas · passo 3 da Nova área: canais, destinatários, quando enviar e a prévia da mensagem |
| Passo de revisão | último passo de todo assistente, aqui na Nova área · o que vai ser salvo, por passo, com o caminho de volta |
| Informado e corrigido | Rotas e Gestão de viagens · de onde veio o km: calculado ou informado no previsto, corrigido à mão no realizado |
| Sugestão de condutor | Rotas · o select de motorista sugere pela distância da partida, pela CNH e pela disponibilidade |

## 16 · Filtros nas telas

Folha: [`folhas/png/16-filtros-nas-telas.png`](folhas/png/16-filtros-nas-telas.png)

| Seção | O que é |
|---|---|
| A toolbar quando não cabe | Violações e ocorrências, a toolbar com mais recortes do produto, nas quatro larguras de desktop com sidebar (1440, 1366, 1280 e 1200) · tamanho real · a folga no fim dos chips no lugar do Limpar (C-143 revista); em 1280 a UC encurta até 168 |
| O Mais filtros aberto | no lugar e em tamanho real: aberto, com um filtro aberto dentro dele, sem espaço embaixo e com vários marcados |
| Como funciona | o que a toolbar faz com o Mais filtros; o X de cada chip (C-155); sem o filtro que precisa, a tela pede (C-156) |
| O filtro de cada tela | as 13 telas do menu · a lista que cada tela passa pra toolbar |

## 17 · Tablet e celular

Folha: [`folhas/png/17-tablet-e-celular.png`](folhas/png/17-tablet-e-celular.png)

| Seção | O que é |
|---|---|
| 1 · Quadros | 1024 × 768 e 390 × 844, numa página de responsivo |
| 2 · Toque | alvo de 44 em todo toque, sem mudar o desenho |
| 3 · Peças | o que cada peça vira no tablet e no celular, peça por peça (inclui a paginação e o filtro que falta) |
| 4 · Celular | consulta; a edição fica no computador (C-27) |
| 5 · A lista e o filtro | o rodapé no fim da lista e o pedido no lugar dos cartões: a regra e o exemplo pros estados que só têm quadro no computador |
| 6 · O que fica | o que não muda nos três aparelhos |

## 18 · Documentos

Folha: [`folhas/png/18-documentos.png`](folhas/png/18-documentos.png)

| Seção | O que é |
|---|---|
| Relatório em tabela | A4 deitado · Quilometragem de 17/08 a 16/09/2026, CD Barreiro, a mesma da T12-04 em PDF |
| Boletim de viagem | A4 em pé · R-014 de quarta, 16/09/2026, a 1ª viagem do arquivo da T12-01 · página 1 e continuação |
| Regras do papel | valem pros doze relatórios em PDF |
| Os relatórios no papel | cada relatório em PDF numa das duas formas · as colunas são as do Excel, na mesma ordem |

## 19 · Claro e escuro · o mapa e as peças

Folha: [`folhas/png/19-claro-e-escuro-o-mapa-e-as-pecas.png`](folhas/png/19-claro-e-escuro-o-mapa-e-as-pecas.png)

| Seção | O que é |
|---|---|
| O mapa nos dois temas | o mesmo trecho do T05-02, em 100% · as cores do mapa são as da 11 (Implementação) |
| O que vai por cima | cada traço, sinal e nome medido na terra do mapa · 3:1 pra traço e marcador, 4,5:1 pra nome |
| O que a conferência mudou no claro | só no claro e só onde o contraste não passava |
| Sombra, vidro e véu | no claro a sombra e o véu usam o foreground (#1A1C2B), com menos opacidade |

## 20 · Claro e escuro · as telas inteiras

Folha: [`folhas/png/20-claro-e-escuro-as-telas-inteiras.png`](folhas/png/20-claro-e-escuro-as-telas-inteiras.png)

| Seção | O que é |
|---|---|
| Telas inteiras, lado a lado | Ao vivo, Replay (o de antes; vale o quadro da T06), Áreas, Indicadores operacionais e Relatórios, em 60% · à esquerda o escuro aprovado, à direita o claro que sai dele |
| No código | o que o dev precisa pra ligar o claro sem desenhar nada |

## 21 · Movimento

Folha: [`folhas/png/21-movimento.png`](folhas/png/21-movimento.png) · pra ver o movimento, abra [`folhas/html/21-movimento.html`](folhas/html/21-movimento.html) no navegador

| Seção | O que é |
|---|---|
| As leis do movimento | M1 a M9 · valem em toda tela, nos três aparelhos |
| Os tokens | uma curva, três durações e o que anda em linha reta · os valores moram na 01 |
| Ao vivo | doze movimentos, no tempo de verdade · cada amostra repete a cada 4,8 s |
| Peça por peça | o que se move, de onde vem e quanto dura · em milissegundos, com a curva única quando não diz linear |
| O que não anima | o que nunca se move, e o que fica no lugar dele |
| Reduzir movimento e toque | as durações zeram; ficam a espera da dica, os 4 s do toast e o spinner |
| No código | o que o código precisa: tokens, propriedades listadas, transição que interrompe, a saída montada até acabar |

A norma em texto é `movimento.md`.
