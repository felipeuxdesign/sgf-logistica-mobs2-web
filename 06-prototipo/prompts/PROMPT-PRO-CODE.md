Construa o protótipo da web do SGF Logística a partir desta pasta, que está no canvas v493 (28/11/2026). São duas fases: primeiro a pasta, pondo em dia a documentação que ainda descreve a versão de 29/10; depois o protótipo, inteiro, navegável, nos três aparelhos e em qualquer largura.

A lei da raiz (`CLAUDE.md`) vale inteira. Não me pergunte nada: tudo já é decisão. Onde faltar resposta, o domínio, as leis, o mock e `09-interacao/` decidem; o que nem eles respondem, você decide pela usabilidade e pela opção mais segura, escreve no `CHANGELOG.md` e segue. Trabalhe até o fim, sem parar pra confirmar.

Três coisas pesam mais que todo o resto nesta versão, e é nelas que o protótipo vai ser julgado: **o movimento**, **a interação** (tudo responde) e **a responsividade**. Leia as seções delas com o dobro de atenção.

## Antes de mexer

1. Leia a pasta na ordem do `LEIA-PRIMEIRO.md` da raiz.
2. Leia inteiros, nesta ordem: `_atualizacao-web-v472/LEIA-PRIMEIRO.md`, `01-o-que-mudou-ate-a-v405.md`, `02-paginacao.md`, `03-o-que-mudou-da-v405-a-v472.md`, `04-o-que-mudou-da-v472-a-v493.md` e `de-para.json`. O primeiro diz o que já está aplicado na pasta (os quadros, as folhas, o CSS, as decisões novas) e o que falta.
3. Abra, em `03-design-system/folhas/png/`, as folhas 00 (como ler), 04 (onde rola), 06 (as leis), 07 e 16 (os filtros), 08 e 10 (a paginação, a barra de rolagem e a lista), 17 (o tablet e o celular) e 21 (o movimento). As outras você abre quando for usar.
4. **Estude o movimento antes de escrever a primeira transição.** Abra `03-design-system/folhas/html/21-movimento.html` no navegador e assista às doze amostras da seção Ao vivo até saber, de cada uma, de onde a peça vem, quanto dura a entrada e quanto dura a saída. Leia `03-design-system/movimento.md` inteiro, duas vezes. Escreva em `06-prototipo/estudo-do-movimento.md`, com as suas palavras, uma linha por peça: o que se move, de onde, entrada, saída, e o que acontece se a pessoa interrompe no meio. Só depois comece.
5. Leia `06-prototipo/palco.md`, `09-interacao/` inteiro e `10-responsividade/` inteiro.
6. Abra os quadros novos e os que mudaram de cada tela, no computador (`02-telas/quadros.json` diz, em cada quadro, `mudou_nesta_rodada`, contra a pasta de 29/10, `mudou_desde_v405` e `mudou_desde_v472`). O tablet e o celular você abre quando for construir a tela.
7. A pasta ainda não é um repositório git: rode `git init` e ponha `_atualizacao-web-v472/` e `_to_delete/` em `.git/info/exclude` antes do primeiro commit.

## Fase 1 · A pasta

Os quadros, as folhas, o CSS dos quadros, as decisões novas, o movimento, o palco, `09-interacao/`, `10-responsividade/` e o `volume.json` já estão no lugar. Não copie nada de `_to_delete/` e não refaça o que está feito: confira e siga.

- **O Replay e o Controle de passagem (v493)**: os quadros, as fichas (`tela.md`, `estados.md`, `textos.md`, `animacao.md`, `responsivo.md`), as regras, os textos, o mock e os tokens das duas telas já estão em dia. Não refaça a T06 nem a T07 pela versão de antes nem de memória: confira contra os quadros e faça só o que a seção "O que falta" de `04-o-que-mudou-da-v472-a-v493.md` lista.
- **A documentação que segue**: tudo o que a seção de mesmo nome do `_atualizacao-web-v472/LEIA-PRIMEIRO.md` lista, pasta por pasta. O comportamento de cada tela sai das regras de `fontes/regras/regras.json` (com o PNG do card), a aparência dos quadros e das folhas, e os textos exatos de `fontes/textos.json`, conferidos no png. Nada de texto de memória.
- **A renumeração**: toda referência a folha pelo número novo (item 7 de `01-o-que-mudou-ate-a-v405.md`), e o T04-12 de antes pelo T04-18 (item 6), em todo arquivo que citar.
- **As decisões**: revise a C-143, a C-144, a C-82 e a C-83; revise a C-154 com a seta da C-213; escreva as da rodada de 20/11 de C-160 em diante; ponha todas nas duas tabelas (`README.md` e `decisoes_como.md`), inclusive C-154 a C-156 e C-211 a C-227, com a nota da numeração com o app. Antes de numerar, confira o último número em uso nas duas pastas.
- **O mock**: todo valor dos quadros novos no mock; as 15 alterações da semana do Log em `log.json`; os casos dos estados novos em `casos.json` (os 20 do filtro que falta, o T04-18 e os quatro de volume, que apontam pro `volume.json`); o contrato e os formatos com o que os quadros novos pedem; e o portão (`04-dados/gate`) passando com os números novos.
- **A matriz de cada tela**: escreva `09-interacao/telas/T01.md` a `T13.md`, pelo `telas/MODELO.md`, olhando todos os quadros da tela nos três aparelhos. Cada controle que aparece em algum quadro ganha uma linha, com o que faz e de onde saiu a resposta. É o estudo da interação: faça antes de construir a tela.
- **O `animacao.md` de cada tela**: a lista das peças da tela que se movem, cada uma apontando pra linha de `movimento.md`. Nenhuma tela cria duração.
- **A abertura** (`06-prototipo/prompts/abertura.md`): os números novos (392 referências), as folhas pelo número novo, e quatro ciclos a mais, depois dos que já existem: o do movimento, o da interação, o do responsivo e o do palco, cada um com o que este prompt pede e com a conferência dele.
- **Os números da versão**: 13 telas; 392 quadros (158 no computador, 117 no tablet e 117 no celular; o Replay não tem quadro no tablet nem no celular); 22 folhas; 13 relatórios; 151 regras. Em todo lugar que lista. O resto, contado no fim, nunca estimado.
- Confira: nenhum travessão, nenhum link quebrado, nenhuma folha pelo número de antes, nenhum T04-12 com o sentido de antes.
- Commit da fase.

## Fase 2 · O protótipo

Construa o protótipo inteiro com o `06-prototipo/prompts/abertura.md`, do começo ao fim. Na hora de cada tela, abra os quadros dela nos três aparelhos e a matriz dela em `09-interacao/telas/`.

### O que esta versão pede no produto

- **A paginação (C-154, com a seta da C-213)**, como peça e não como ajuste por tela: 20 por página, sem seletor, a página no endereço; o rodapé embaixo do cartão, fora dele, a 16, com 32 de altura; a faixa e o total à esquerda; os números das páginas e uma seta de cada lado à direita, em botão fantasma do tamanho do número; com mais de 7 páginas, a primeira, a última e as vizinhas da atual, com reticências; numa página só, só o total; a seta do lado que acabou apagada, com a dica; filtrar e ordenar voltam pra página 1; trocar de página mantém filtro, ordem e marcação e leva pro topo; o grupo que passa de página repete a linha dele; no celular, o Mostrar mais de 20 em 20. Lista presa no mapa, Indicadores, Notificações, Identidade e acesso e tabela de modal não paginam.
- **O X em todo chip (C-155)**, **o filtro que falta (C-156)** e **a folga no fim dos chips** no lugar do Limpar (C-143 revista).
- **O Replay no modelo do M2 (C-223 e C-226)**: três cartões à direita; a barra do player com tocar, pausar, parar, posicionamento anterior e próximo, e a velocidade, sem régua, relógio, Pular paradas nem Acompanhar; as cinco camadas, que nascem desligadas; a rodela do posicionamento com o popup; o clique no veículo, que abre o popup do ponto embaixo dele; o anel no ativo que toca; o ponto do ativo parado na cor da faixa, com a legenda e o card Parada; o olho, o lápis, o limite de 20 e o chegar de outra tela. Tudo funcionando de verdade, com os 12 quadros do computador. No tablet e no celular não há quadro: monte por `02-telas/T06-replay/responsivo.md` (C-227).
- **O Controle de passagem sem player (C-224)**: a passagem aberta mostra o trecho parado, com os posicionamentos (cada rodela abre o popup do instante, como no Replay), a entrada e a saída, e o Abrir no Replay leva pro Replay com o ativo e o trecho.
- **As séries (C-225)**: a cor do ativo segue a ordem da lista e nunca repete cor de tempo parado.
- **As quatro telas que cresceram**: Envio de relatórios, locais salvos e Tripulações, Eventos de condução e os 13 relatórios. O marcador âmbar não entra no app (lei P9).
- **A rolagem (C-211 e C-216)**: uma área que rola por tela e por direção. A barra é a do navegador, pintada com os tokens (trilho de 12, polegar de 8 a 2 da borda, mínimo de 32), numa classe só. Ela fica no que anda: na borda da janela quando a página rola; dentro da peça quando só ela rola. O que fica preso fica fora do trilho. O conteúdo fica a pelo menos 4 do trilho. A roda rola a área embaixo do ponteiro e para no fim dela; com modal aberto, a página de trás não rola. No toque, nenhuma barra desenhada.
- **A altura da linha (C-212)**: 40 ou 52, uma por tabela, como variante da tabela.
- **A lista que rola dentro do cartão (C-214 e C-215)**: nas Áreas, cabeçalho e linha da UO presos, a barra dentro do cartão, a coluna da ação com 56; no painel do Ao vivo, a árvore com a linha da UO presa, a seta que recolhe e a caixa pela metade.
- **Os casos de volume (C-218)**: os quatro de `04-dados/mock/volume.json`, pelo `?ref=` e pelo palco. A tabela e a lista são uma peça só e aguentam qualquer quantidade: teste cada lista do sistema com o dobro e com dez vezes o que o mock tem, mesmo onde não há quadro de volume.

### O movimento

Refinado, discreto e igual em toda peça. Quem usa não nota a animação; nota que o sistema responde.

- Siga `03-design-system/movimento.md` linha por linha e a folha 21. Cada peça da tabela "Peça por peça" entra e sai exatamente como ela diz: a propriedade, o caminho (4 no popover, 8 no toast e no modal, a borda no painel), a duração e a curva.
- **A saída é mais rápida que a entrada** e só apaga (M3). Isso pede a peça montada até a saída acabar: faça um mecanismo só de presença (entra, fica, sai, desmonta) e use em todo popover, menu, lista, dica, toast, modal, painel e folha.
- **O gesto interrompe** (M8): use transição, não quadro-chave, em tudo o que a pessoa pode interromper. Abrir e fechar rápido três vezes nunca deixa a peça no meio do caminho, nem piscando.
- **Só `transform` e `opacity` nas camadas** (M5). A lista de propriedades na transição, nunca `all`. Tudo com os tokens: a varredura reprova duração e curva escritas à mão.
- **Nada em fila, nada em laço** (M6), **o dado troca no lugar** (M7): sem brilho no esqueleto, sem número contando, sem barra crescendo, sem marcador pulsando.
- **Reduzir movimento** (M9) e a chave Movimento do palco (Normal, Lento e Desligado) funcionam só trocando o valor dos tokens.
- Trocar de tema desliga as transições por um quadro.
- Não use biblioteca de animação: CSS com os tokens e o mecanismo de presença bastam.

### Tudo responde

- **Todo controle que aparece num quadro faz alguma coisa** (C-220). O que o canvas não desenha aberto se monta pela regra de `09-interacao/README.md`: a peça do design system, o dado do mock, a consequência das regras.
- **Os filtros**: cada um de `09-interacao/filtros.md` abre, lista as opções certas, filtra de verdade a tabela ou o mapa, mostra o valor no chip, tem o X, conta no Mais filtros e vai pro endereço. Inclusive os que nenhum quadro mostra abertos.
- **Os controles**: busca, cabeçalho que ordena, linha, caixa e barra de lote, ⋯ com cada item, botões da barra, exportar, abas, formulários com validação e bloqueio que explica, modais com o sair sem salvar, toasts com o Desfazer, teclado. Tudo em `09-interacao/controles.md`.
- **O mapa**: arrastar, zoom, camadas, legenda, e cada alvo clicável de `09-interacao/mapa.md`.
- **A área se desenha de verdade** (C-221): a ferramenta inteira de `09-interacao/desenho-de-areas.md`. Polígono ponto a ponto com a linha seguindo o ponteiro, fechar no primeiro ponto, com duplo clique ou com Enter, mover o mapa e dar zoom no meio do desenho, desfazer, arrastar canto, pôr ponto pelo meio do lado, tirar ponto, forma que não se cruza, raio com centro e tamanho e o campo acompanhando, importar KML, editar a forma de uma área que existe e salvar a versão. Tem de dar gosto de usar, como a ferramenta de cerca de um sistema de frota. Teste com o mouse, com o toque e com o teclado.
- O que você decidir por falta de desenho vai pra `09-interacao/decisoes.md` e pro `CHANGELOG.md`.

### O responsivo

- **De 320 a 2560 de largura, e de 480 pra cima de altura, sem buraco** (C-222): nada cortado, nada sobreposto, nenhuma página rolando de lado, nenhum controle sumido sem a folha 17 dizer. Os quadros de tablet e de celular são o aceite de duas larguras, não o limite.
- Uma tela só no código, com as faixas de `02-telas/responsivo.md` e as regras de `10-responsividade/regras.md`. Onde der, a peça responde à largura do lugar em que está, não à da janela.
- Nada encolhe pra caber: letra, alvo de toque e respiro ficam; o que não cabe quebra, rola dentro da peça ou vai pro Mais filtros.
- Teste cada peça com o texto mais comprido do mock e com um maior ainda.
- **Complete a pasta `10-responsividade/`** com o que só o código mostra, pra ajudar o dev: `componentes.md` (cada peça em cada faixa, com a medida em que troca), `telas/T01.md` a `T13.md` (o que muda em cada faixa, o que vira folha, a largura exata em que a tela troca de arranjo e por quê), `prova/` (a foto de cada tela em cada tamanho de `larguras.md`) e `prova/relatorio.md`.

### O palco e o aviso

- Construa o palco de `06-prototipo/palco.md`, em `app/src/palco/`, numa raiz própria, com os tokens e a fonte dele. Fechado, nada dele aparece. A aparência é a dos seis quadros de `06-prototipo/palco/png/` (o aviso, o painel aberto, os formatos e o celular), com os tokens de `palco/palco-referencia.css`.
- **Espaço + Enter** abre e fecha o painel lateral, por cima do sistema, com o X. Nele: a tela, os momentos e estados da tela (tirados do `quadros.json`), o tema, o formato (janela, tablet, celular e livre) e o movimento.
- **O aviso de abertura** aparece a cada carga, com o texto exato do `palco.md`, e não tem a cara do sistema. `?aviso=0` abre sem ele.
- O formato é uma moldura (`iframe` do próprio protótipo): a tela de dentro não sabe em que moldura está.

## Conferência

- **Fidelidade**: cada uma das 392 referências contra o png, na medida da abertura (até 48 em 255 é antisserrilhado e passa; mais de 8 pixels acima disso, ou qualquer pixel acima de 96, é diferença de verdade e se conserta ou vira desvio nomeado). Sempre com `?aviso=0` e o palco fechado.
- **A paginação**, medida no navegador: o rodapé a 16 do cartão e com 32 de altura, a página de 20 igual em 1280 × 720, 1366 × 768, 1920 × 1080 e com o zoom em 125%, e o Mostrar mais no 390 × 844. O Log de 90 dias com as dez páginas.
- **A rolagem**, medida: em cada área que rola, o trilho de 12, o polegar de 8 a 2 da borda, o conteúdo a 4 ou mais do trilho; a barra no que anda; o cabeçalho e o grupo presos nos casos de volume.
- **O movimento**: com o palco em Lento, cada linha de "Peça por peça" de `movimento.md` conferida contra a amostra da folha 21: de onde vem, pra onde vai, a entrada e a saída com durações diferentes. Depois em Normal: abrir e fechar rápido, três vezes seguidas, cada camada. Depois com reduzir movimento. O resultado, linha por linha, em `06-prototipo/relatorio.md`.
- **A interação**: a varredura que clica em todo controle, em todas as telas, nos três aparelhos. Controles mortos: zero. Cada filtro aberto, com as opções conferidas contra o mock. O roteiro de sete passos do desenho da área, no fim de `desenho-de-areas.md`, no mouse, no toque e no teclado.
- **O Replay no tablet e no celular**: sem png pra comparar; confira pela regra de `02-telas/T06-replay/responsivo.md`, fotografe em `10-responsividade/prova/` e escreva o que decidiu em `10-responsividade/telas/T06.md`.
- **O responsivo**: as fotos dos 15 tamanhos de `10-responsividade/larguras.md` e a varredura de 320 a 2560, de 16 em 16. Reprovações em aberto: zero.
- **O palco**: a lista de conferência do fim de `palco.md`.
- As varreduras da abertura: token, travessão, texto cortado, alvo de toque, nome acessível e página rolando pro lado.

## Fechar

- `CHANGELOG.md` com o que a construção decidiu e cada desvio nomeado.
- Um commit por fase e por ciclo da abertura. Sem push e sem deploy: o Felipe sobe o repositório e liga a Vercel.
- **Por último, o lixo**: mova pro lixo do sistema (`~/.Trash/`) as pastas `_atualizacao-web-v472/` e `_to_delete/`. Nenhuma das duas entra em commit. A `_fontes-v1/` fica; o `PROMPT-PRO-CODE.md` fica.
- Termine me dizendo: o que foi feito em cada fase; o resultado da fidelidade; o que mediu na paginação e na rolagem (em px); o movimento, peça por peça, com o que passou; quantos controles a varredura clicou e quantos respondem; as larguras conferidas e o que reprovou; os desvios nomeados; o que decidiu por falta de desenho; e onde está o relatório (`06-prototipo/relatorio.md`).
