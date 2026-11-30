# Movimento

O que se move no sistema, quanto dura e de onde vem. Este arquivo é a norma em texto; a folha 21 (`folhas/png/21-movimento.png` e `folhas/html/21-movimento.html`) é a norma desenhada, com doze amostras que se mexem no tempo de verdade. Abra o html da folha no navegador antes de escrever a primeira transição: a amostra mostra o que o texto não mostra.

O movimento responde ao gesto e mostra o que entrou por cima. Ele nunca enfeita. Na dúvida entre animar e não animar, não anime.

## As nove leis (M1 a M9)

| # | Lei | O que diz | Por quê |
|---|---|---|---|
| M1 | Responde e situa | Todo movimento responde a um gesto ou mostra de onde uma camada veio. Sem gesto e sem camada nova, nada se move. | Movimento sem motivo vira ruído numa tela que a torre olha o dia inteiro. |
| M2 | Uma curva, três durações | 120 pro que responde ao gesto, 180 pro que abre perto, 220 pro que cobre a tela. Sempre a mesma curva, que sai rápido e assenta devagar, sem mola. | Com um ritmo só, o sistema parece uma coisa só. |
| M3 | Sai mais rápido do que entra | A saída usa a duração de baixo: o que entrou em 180 sai em 120, e o que entrou em 220 sai em 180. O que nasceu perto só apaga; o painel volta pra borda. | Quem fechou já quer o que estava atrás. |
| M4 | Entra de onde abriu | O popover nasce do campo ou do botão, 4 na direção em que abre. O toast e o modal sobem 8. O painel vem da borda. | O olho acha a origem, e a volta fica óbvia. |
| M5 | Só opacidade e posição | As camadas animam opacidade e deslocamento. Altura só no que abre no lugar: o grupo que recolhe e a linha que se abre. Cor troca em 120. | O texto não quebra de novo no meio do caminho, e nada treme. |
| M6 | Nada em fila, nada em laço | Os itens de uma lista entram juntos. Nada pulsa, pisca nem gira, fora o spinner enquanto carrega. | Fila atrasa quem lê; laço chama o olho pra onde não tem novidade. |
| M7 | O dado troca no lugar | Número ao vivo, status e contagem trocam sem contar e sem piscar. No mapa, só o veículo desliza até a posição nova. | A leitura não pode depender de a animação acabar. |
| M8 | O gesto interrompe | Se a pessoa age no meio, o movimento vira dali mesmo, sem terminar o caminho nem voltar ao começo. Nenhum movimento segura o clique nem o teclado. | A interface nunca faz a pessoa esperar por ela. |
| M9 | Reduzir movimento vale sempre | Com a preferência do aparelho ligada, tudo troca no lugar e o veículo pula pra posição nova. Só o spinner continua. | É uma necessidade de quem usa, não um gosto. |

## Os tokens

Todos em `tokens.css`. Nenhum componente escreve tempo, curva ou escala à mão.

| Token | Valor | Pra quê |
|---|---|---|
| `--ease` | `cubic-bezier(0.16, 1, 0.3, 1)` | A curva única de toda transição. Metade do caminho acontece no primeiro décimo do tempo, e ela nunca passa do ponto de chegada. |
| `--dur-fast` | 120 ms | A resposta ao gesto: mouse em cima, pressão, cor, tique, interruptor. E a saída do que abre perto. |
| `--dur-base` | 180 ms | O que abre perto: popover, menu, lista de escolha, calendário, toast, aba, grupo que recolhe. E a saída do que cobre. |
| `--dur-slow` | 220 ms | O que cobre a tela: modal, painel lateral e a folha de baixo do celular. É o teto. |
| `--delay-tip` | 300 ms | A espera da dica, só com mouse. |
| `--dur-toast` | 4000 ms | O tempo que o toast fica antes de sair sozinho. Token novo desta versão. |
| `--dur-marker` | 600 ms, linear | O veículo deslizando até a posição nova. |
| `--dur-spin` | 800 ms, linear | A volta do spinner. |
| `--press-scale` | 0.97 | A escala do botão e do chip enquanto pressionados. Token novo desta versão (o valor já existia, escrito à mão). |
| `--space-1`, `--space-2`, `--space-4` | 4, 8, 16 | O caminho de quem entra: 4 no popover, 8 no toast e no modal, 16 no painel de detalhe que empurra a lista. |

Linear só onde o caminho é o dado: o veículo anda em linha reta e em velocidade constante porque aquilo é uma posição, não um gesto; o spinner gira constante pelo mesmo motivo. Todo o resto usa `--ease`.

## Entrar e sair, camada por camada

"Aparece" é opacidade de 0 a 1; "some" é de 1 a 0. O deslocamento é sempre `transform: translate`, nunca `top` ou `left`.

| Camada | Entra | Sai |
|---|---|---|
| Popover de filtro, menu, lista de escolha, calendário, Mais filtros, cartão do ativo, popup do posicionamento e card Parada | aparece e anda 4 (`--space-1`) na direção em que abre: abrindo pra baixo, vem de 4 acima; abrindo pra cima, de 4 abaixo. `--dur-base`, `--ease` | some, sem deslocar. `--dur-fast` |
| Dica | espera `--delay-tip` com o mouse parado (ou o foco do teclado) e aparece em `--dur-fast`. A dica seguinte, se o mouse passa pra outro alvo em menos de 300 ms depois de uma dica aberta, entra sem espera | some em `--dur-fast` |
| Toast | sobe 8 (`--space-2`) e aparece. `--dur-base`. Fica `--dur-toast`; com o mouse em cima, o tempo para. Erro fica até fechar. Quando entra outro, os de cima sobem em `--dur-base` | some, sem deslocar. `--dur-fast` |
| Modal | o véu aparece e a caixa sobe 8 e aparece, juntos. `--dur-slow` | o véu e a caixa somem juntos, sem deslocar. `--dur-base` |
| Modal sobre modal (sair com alteração) | igual ao modal; o de trás não se move | igual |
| Painel lateral | vem inteiro da borda da direita (`translateX(100%)` a 0); com véu, o véu aparece junto. `--dur-slow` | volta pra borda. `--dur-base` |
| Painel de detalhe que empurra a lista (Áreas, T01-01) | a lista toma a largura nova no primeiro quadro, sem animar a largura; o conteúdo do painel aparece e anda 16 (`--space-4`) da direita. `--dur-slow` | o painel some em `--dur-base` e a lista volta à largura inteira no fim |
| Folha de baixo, no celular | sobe da borda de baixo (`translateY(100%)` a 0), com o véu. `--dur-slow` | volta pra borda. `--dur-base` |
| Sidebar por cima, no tablet e no celular | vem da borda da esquerda, com o véu. `--dur-slow` | volta pra borda. `--dur-base` |
| Aviso no lugar | entra junto com o conteúdo, sem movimento | sai junto |

## Peça por peça

### Controles

| Peça | Quando | O que se move | Entra | Sai |
|---|---|---|---|---|
| Botão e chip | mouse em cima | a cor do fundo e da borda | 120 | 120 |
| Botão e chip | pressão | a escala vai a `--press-scale` e a cor escurece; volta ao soltar | 120 | 120 |
| Botão carregando | enquanto espera | o spinner gira no lugar do ícone; a largura do botão não muda, e o texto não troca | 800 por volta, linear | na hora |
| Chip de filtro | preencher e esvaziar | a cor troca; o texto novo entra pronto, e os vizinhos se ajeitam no mesmo quadro, sem deslizar | 120 | 120 |
| Campo | foco | a borda e o anel aparecem na hora: o foco não espera | 0 | 0 |
| Campo | erro | a borda troca de cor e a mensagem aparece embaixo, só com opacidade; o campo não treme | 120 | 120 |
| Caixa de seleção e opção única | marcar | o fundo e o tique, ou o ponto, aparecem | 120 | 120 |
| Interruptor | ligar e desligar | o botão desliza e o trilho troca de cor, juntos | 120 | 120 |
| Alternador | trocar a opção | o fundo da opção marcada desliza até a nova | 180 | |
| Abas | trocar de aba | o traço desliza até a aba nova e ajusta a largura; o conteúdo troca no lugar, com opacidade | 180 o traço, 120 o conteúdo | |
| Etapas do assistente | avançar e voltar | a etapa marca na hora; o conteúdo do passo troca com opacidade, sem deslizar de lado | 120 | |
| Barra de rolagem | mouse em cima e arrasto | a cor do polegar | 120 | 120 |

### Listas e dados

| Peça | Quando | O que se move | Entra | Sai |
|---|---|---|---|---|
| Linha de tabela e de lista | mouse em cima e marcada | o fundo | 120 | 120 |
| Grupo que recolhe (a UO no painel do Ao vivo, o grupo da tabela) | a seta da linha do grupo | a seta gira 90 graus e as linhas abrem em altura e opacidade | 180 | 120 |
| Barra de lote | primeira linha marcada | aparece no lugar dela, com opacidade | 180 | 120 |
| Ordenar, filtrar e paginar | a lista muda | as linhas trocam no lugar; se demorar, o esqueleto entra nas linhas e o rodapé fica | 0 | 0 |
| Esqueleto | o dado chega | o esqueleto fica parado, sem brilho; o conteúdo entra no mesmo lugar e tamanho, com opacidade | 120 | |
| Número ao vivo, contagem e status | a cada atualização | troca no lugar, sem contar e sem piscar | 0 | 0 |
| Gráfico | abrir e trocar o recorte | desenha pronto; as barras e as linhas não crescem do zero | 0 | 0 |
| Arrastar na sequência (Rotas) | pegar, levar e soltar | a linha levanta com `--shadow-lift` e a borda de seleção; segue o ponteiro sem atraso; as vizinhas abrem espaço; ao soltar, assenta no lugar novo. Esc devolve ao lugar de antes. Perto da borda da lista, a lista rola sozinha | 120 levanta, 180 as vizinhas e assentar | 180 |
| Envio de arquivo | enquanto envia | a barra anda com o progresso de verdade, linear | o progresso | na hora |

### Mapa

| Peça | Quando | O que se move | Duração |
|---|---|---|---|
| Veículo | posição nova | desliza em linha reta até ela e gira pro rumo novo | 600, linear |
| Ativo em foco | clicar no ativo | o halo aparece e fica; não pulsa | 180 entra, 120 sai |
| Camadas | ligar e desligar | o que liga aparece com opacidade; o que desliga some | 180 entra, 120 sai |
| Enquadrar | marcar UO, rota, área ou passagem | a câmera vai até o enquadre | 220 |
| Zoom pelos botões | mais e menos | a câmera aproxima um degrau | 180 |
| Arrastar o mapa e a roda do mouse | o gesto | seguem o gesto, sem atraso e sem inércia | 0 |
| Player do Replay | tocar, pausar e pular | o veículo corre contínuo na velocidade escolhida e o trecho percorrido, cheio, cresce com ele (o resto do trajeto fica apagado, C-223); pular leva na hora, sem deslizar | o tempo do replay |
| Desenho da área | cada clique e o ponteiro | o ponto aparece na hora e a linha até o ponteiro acompanha sem atraso; fechada a forma, o preenchimento aparece | 0, e 180 o preenchimento |
| Alça, ponto e raio | arrastar | seguem o gesto; o número do raio e a área trocam no lugar | 0 |

### Tela

| Peça | Quando | O que se move | Duração |
|---|---|---|---|
| Trocar de tela | o menu e o voltar | a tela nova entra no lugar, sem transição; o item do menu marca | 0 a tela, 120 o item |
| Trocar de tema | a chave do tema | tudo troca no mesmo quadro; nenhuma peça faz transição de cor nessa hora | 0 |
| Foco pelo teclado | Tab e setas | o anel aparece na hora | 0 |

## O que não anima

| Usa | Nunca |
|---|---|
| a tela nova no lugar | tela entrando de lado ou em fade |
| o número trocando no lugar | número contando do zero |
| o esqueleto parado | brilho correndo no esqueleto |
| os itens entrando juntos | itens entrando em fila |
| a curva única, que assenta | mola, quique e elástico |
| o veículo deslizando | marcador ou alerta pulsando |
| a mensagem embaixo do campo | campo tremendo no erro |
| a sombra que a peça já tem | cartão crescendo ou levantando no mouse |
| o spinner e o progresso de verdade | barra de progresso de mentira |
| o gráfico pronto | barra crescendo do zero |

## Reduzir movimento e toque

- Com "reduzir movimento" ligado no aparelho, `tokens.css` zera `--dur-fast`, `--dur-base`, `--dur-slow` e `--dur-marker`: camada, cor e veículo trocam no lugar. A espera da dica e os 4 s do toast continuam, porque são tempo de leitura.
- O spinner e o Replay continuam. O spinner é o único sinal de que algo está em curso, e o Replay é o próprio conteúdo: ele toca, mas o veículo vai de ponto em ponto.
- No toque não existe mouse em cima: nada depende dele pra aparecer. A pressão responde igual, com a escala e a cor, e a dica não abre: o que ela diz está em outro lugar (lei P7).
- No celular, a camada vem de baixo: a folha sobe da borda em 220 e volta em 180, no lugar do popover e do modal de formulário curto (folha 17).

## No código

1. **Toda duração e toda curva vêm dos tokens**: `var(--dur-fast)`, `var(--dur-base)`, `var(--dur-slow)` e `var(--ease)`. A varredura de token reprova número de tempo solto.
2. **A transição lista as propriedades**: `opacity`, `transform`, `background-color`, `border-color` e `color`. Nunca `all`: ele anima o que não era pra animar e pesa na troca de tema.
3. **Transição, não quadro-chave, no que a pessoa pode interromper.** A transição vira do ponto em que está (M8). Quadro-chave só no spinner.
4. **A saída precisa da peça montada até acabar.** Fechar marca o estado (`data-estado="saindo"`), espera a transição de saída e só então tira do DOM. O foco volta pra quem abriu na hora, sem esperar.
5. **Camada anima `transform` e `opacity`.** Nada de `top`, `left`, `width` e `height` em camada. A altura só no grupo que recolhe e na linha que se abre, com a grade de `0fr` a `1fr`.
6. **O mouse em cima fica atrás de `@media (hover: hover)`.** No toque, o estado de mouse em cima não gruda depois do toque.
7. **Trocar de tema desliga as transições por um quadro.** Senão cada peça faz a sua transição de cor e a tela pisca em ondas.
8. **Entrada e saída têm durações diferentes** (M3): a regra de saída declara a duração de baixo; não reaproveite a de entrada.
9. **O palco tem a chave do movimento** (`06-prototipo/palco.md`): normal, lento (10 vezes) e desligado, pra conferir cada movimento desta lista no protótipo sem mexer no sistema do aparelho. Lento multiplica os tokens de duração; desligado zera, como o reduzir movimento.

## Como conferir

- Abra `folhas/html/21-movimento.html` ao lado do protótipo e compare cada peça da seção Ao vivo com a peça de verdade, com o palco em lento.
- A conferência do movimento é o `06-prototipo/app/testes/movimento.mjs`, com o resultado em `06-prototipo/relatorio.md`, e repete esta tabela, peça por peça: abre, fecha, interrompe no meio, e com reduzir movimento.
- Cada tela diz o que tem de movimento próprio em `02-telas/TNN/animacao.md`; nenhuma delas cria duração nova.

## No protótipo

- O Ao vivo simula a atualização: quem está em movimento anda um pouco pela rota a cada atualização (o marcador desliza 600 ms) e para antes da próxima parada. Contagem, status e textos ficam como no mock (`../06-prototipo/prototipo.md`, P-09).
- O player do Replay toca de verdade: o veículo corre pelo trajeto na velocidade escolhida; o trajeto do período fica inteiro, com o percorrido cheio crescendo junto e o que falta apagado (C-223).
