# As peças em cada faixa

O que cada peça do design system vira em cada faixa de `regras.md`, com a medida em que troca. É o que o código do protótipo faz (`06-prototipo/app/src/ds/`, `06-prototipo/app/src/casca/`, `06-prototipo/app/src/mapa/`); o arranjo de cada tela está em `telas/TNN.md`. As faixas: computador a partir de 1200 (a base desenhada em 1440), tablet de 768 a 1199, celular abaixo de 768. A troca é pela largura da janela, e a da barra de filtros e a do rodapé da lista, pela largura do lugar da peça.

## A casca

| Peça | 1200 ou mais | 768 a 1199 | abaixo de 768 |
|---|---|---|---|
| Sidebar | fixa, 232 (folha 04) | some; o menu vira a gaveta de 264, por cima, com o véu, aberta pelo botão de 44 antes do nome da tela (C-25) | a mesma gaveta |
| Topbar | 56, o nome da tela em 20/28 com 20 de respiro | 56, o menu de 44 a 8 da borda e o nome em 20/28 | 56, o menu a 4 da borda, o nome em 16/24 ocupando o resto, 12 à direita |
| A lista da Empresa | 280, ancorada no seletor, por cima do conteúdo (folha 04) | dentro da gaveta, com a largura do campo (240), alinhada nas duas beiras dele, sem passar pro véu (01/12) | a mesma |
| Menu da conta | abre pra cima, ancorado no rodapé da sidebar, 216 | dentro da gaveta, com a largura do botão (240), alinhado nas duas beiras dele (01/12) | a mesma |

## A barra de filtros (folhas 07 e 16)

- **768 ou mais**: a barra de 56, com a conta da largura da própria barra (não da janela), na ordem da folha 16, com um degrau antes de todos: a UC e a UO, que abrem com o nome inteiro quando a barra cabe com ele (`Unidade de controle: …`, `Unidade organizacional`), viram a sigla (P14, 01/12); depois a busca vai de 260 a 200; o indicador da direita encurta (`Atualiza a cada 30 s` vira `30 s`); os recortes vão pro Mais filtros, do último pro primeiro, com o que abre com valor por último; as ações secundárias vão pro ⋯; a UC encurta com reticências até 144, com o nome inteiro na dica; e, se nem assim couber, a barra vira duas linhas, com a busca inteira em cima. A conta é feita com os chips na forma em que a tela abre: escolher um valor nunca tira chip da barra (a folga de 68,75 no fim dos chips recebe o crescimento, C-143). Popover aberto fecha quando a janela muda de tamanho.
- **abaixo de 768**: a barra do celular (folha 07, Mais filtros e celular): a busca de 40 em cima, quando a tela tem busca; embaixo, a UC curta (`UC: BH`), o botão Filtros com o número do que saiu do jeito que a tela abre, o ⋯ de 40 com as ações secundárias e a ação principal. O Filtros abre a folha de baixo com os recortes, que só filtram no Aplicar.

## A tabela e a lista (folha 10, C-212, C-154, C-213)

| | 1440 ou mais | 1200 a 1439 | 768 a 1199 | abaixo de 768 |
|---|---|---|---|---|
| Respiro da célula | 12 | 8 | 8 (o CSS dos quadros) | não tem tabela |
| Largura | a do conteúdo | a do conteúdo | a coluna de texto mantém a largura do computador; a tabela rola de lado dentro do cartão, com a 1ª coluna presa e a barra no pé; o cabeçalho acompanha a página e fica preso no topo | cada linha vira um cartão (`.mcd`, com os rótulos e os valores) |
| Linha | 40 com uma linha de texto, 52 com duas; o texto passa disso com reticências e a dica | igual | igual | o cartão cresce com o conteúdo |
| Cabeçalho | preso no topo da página que rola (R7 das listas) | igual | acompanha a página, porque o cartão rola de lado | não tem |
| Rodapé | embaixo do cartão, a 16, com 32: o total, a seta de cada lado e os sete lugares | igual | igual, fora da rolagem lateral | o Mostrar mais, de 40, com 44 de toque, de 20 em 20 |
| Rodapé apertado | com menos de 400 de largura no lugar dele, os números das páginas saem antes das setas | | | |

## As camadas (folha 09)

| Peça | 768 ou mais | abaixo de 768 |
|---|---|---|
| Modal | sm 440, md 720, lg 1040 (ou a largura do quadro), no meio da janela, no pixel inteiro; até 85% da altura, com o corpo rolando e o título e o rodapé presos | tela cheia, com o título e o X em cima e o rodapé preso embaixo |
| Painel lateral | 400, da borda da direita, com o véu (no computador, a T01 empurra a lista em vez de cobrir) | tela cheia |
| Folha de baixo | não tem | a alça, o título com o X, o corpo que rola e o rodapé com a ação; sobe da borda em 220 |
| Popover, menu, lista e calendário | nasce do gatilho, 4 abaixo; sem espaço embaixo, abre em cima; passando da direita, alinha pela direita; vai até 24 do fim da janela e rola por dentro | os recortes vão pra folha de Filtros; o resto, igual; o calendário do período, onde tem menos de 480 (a folha do celular), põe os atalhos numa linha em cima do mês (01/12) |
| Toast | 360, no canto de baixo à direita, a 20 | 15 das bordas dos lados e 16 de baixo |
| Dica | só com mouse (`hover: hover`); no toque, a dica do apagado aparece no toque | idem |

## O mapa (folhas 11 e 12)

- Ocupa o que sobra do lugar dele em qualquer largura; a câmera guarda o centro e o zoom quando a caixa muda de tamanho.
- A coluna de zoom (o `ZoomDoMapa`, a mesma em todo mapa, C-228) fica a 16 da borda de cima e da direita em toda largura nas Áreas, nas Rotas e no Controle de passagem; no Ao vivo e no Replay (C-226) e na Gestão de viagens (folha 12) ela fica embaixo à direita, a 40 do pé, e no celular do Ao vivo e do Replay volta pro alto, a 12; os nomes de via e de bairro são postos de novo a cada vista, com a caixa nova (C-20).
- O marcador e o traço mantêm o tamanho na tela em qualquer zoom (o marcador com `scale(1/z)`, o traço dividido pelo zoom).
- Abaixo de 768, o painel ao lado do mapa vira folha de baixo sobre ele; quem decide é a tela (`telas/TNN.md`).

## As abas, os campos e o resto

- **Abas**: todas à vista; quando não cabem, a linha rola de lado, sem barra desenhada, e a aba aberta fica inteira à vista.
- **Campos**: 32 no computador e no tablet; o que a folha 17 pede no celular (40), por tela. Em modal no celular, os campos de duas colunas viram uma coluna.
- **Estado (vazio, sem resultado, pedido do filtro que falta)**: o botão do estado é o pequeno (sm) a partir de 768 e o de 40 (mbt) no celular.
- **Barra de rolagem**: com mouse, a do navegador pintada, trilho de 12 e polegar de 8 a 2 da borda; no toque, nenhuma barra desenhada (P12), e o respiro de 20 volta inteiro.
- **Alvo de toque**: com `pointer: coarse`, em qualquer largura, todo tocável chega a 44 por um pseudo-elemento que passa da caixa, sem mudar o desenho; encostar no vizinho é o limite. O cartão da tabela recorta com folga de 8 pra o alvo do cabeçalho passar dele.
- **Texto maior do sistema**: as alturas que dependem de texto são mínimas, não fixas, a não ser a linha de tabela (40 e 52, V11), que corta com reticências e a dica.
