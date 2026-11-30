O cartão de gráfico do M2: o título e o subtítulo em cima e, dentro, uma das três formas que o sistema usa pra mostrar número de operação. A barra horizontal (`.br`) compara quantidades por categoria; a régua de eficiência (`.efl`) põe cada rota contra as marcas dos níveis; o gráfico por hora, em SVG próprio, conta os alertas de cada hora do dia, com o número na dica `.htip`. Não há biblioteca de gráfico: o gráfico desenha pronto, a cor de nível vem sempre com a legenda, e todo número sai do mock.

O cartão e as peças de dentro são de CSS: não existe componente React `Grafico`. A tela monta o `div.chart` com o `div.chart-h` e o corpo (`src/ds/pecas.css:507-522`, `src/ds/pecas.css:372-380`). O gráfico por hora é um componente das Violações, `PorHora({ porHora, carregando })` (`src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:13`), que o pacote não exporta: a prévia repete o HTML e as classes dele. As regras de todo gráfico estão na seção 18, Gráficos e indicadores.

## Quando usar

- **Comparar quantidades por categoria**: a barra `.br`, da maior pra menor ou na ordem do mock. As `Não-entregas por motivo` dos Indicadores operacionais (`src/telas/T11-indicadores-operacionais/Operacao.jsx:241-262`), o `Por alerta` das Violações e ocorrências (`src/telas/T09-violacoes-e-ocorrencias/T09.jsx:221-255`) e, com a barra na cor de infração, o `Por área` dos Registros de áreas (`src/telas/T10-registros-de-areas/T10.jsx:238-254`).
- **Pôr uma medida contra os níveis**: a régua `.efl`, uma linha por rota, com as marcas nas fronteiras dos níveis do mock (`src/telas/T11-indicadores-operacionais/Operacao.jsx:92-115`, `src/telas/T11-indicadores-operacionais/Operacao.jsx:229-240`).
- **Mostrar o ritmo do dia**: o gráfico por hora, uma barra por hora de `00h` a `23h` (`src/telas/T09-violacoes-e-ocorrencias/T09.jsx:256-264`).
- **Filtrar a tela pelo que o gráfico mostra**: a barra do `Por alerta` e a área do `Por área` são botões; o clique filtra a fila ou a lista e marca a barra (`09-interacao/telas/T09.md:20`, `09-interacao/telas/T10.md:17`).

## Quando não usar

- **Pra um número só**: é o cartão de indicador, `.kp` (o Indicador).
- **Com mais de uma série**: nenhum gráfico usa série. Gráfico com mais de uma série usa `--series-1` a `--series-5`, nessa ordem, sempre com a legenda (a seção 18, As cores dos gráficos).
- **Com a barra crescendo do zero ou a linha se desenhando**: o gráfico desenha pronto, ao abrir e ao trocar o recorte (`03-design-system/movimento.md:86`).
- **Com a cor de nível sozinha**: a régua leva a legenda embaixo, e a etiqueta `.tgx` leva o nome.
- **Com o número só no mouse em cima num aparelho de toque**: no gráfico por hora, a dica abre num toque (`09-interacao/telas/T09.md:21`).
- **Pra ordenar ou abrir detalhe**: a barra de motivo não é controle (`09-interacao/telas/T11.md:23`); quem abre a viagem é a rota da régua.

## Anatomia

```
div.chart                          o cartão
  div.chart-h                      o cabeçalho, na base
    span.chart-t                   Alertas por hora
    span.chart-s                   17/09 · 10 alertas até 11:20
  o corpo                          a lista de .br, a régua .efl ou o gráfico por hora
  span.hl                          a nota do pé, encostada embaixo (quando tem)

div (margin: 0 -10px)              a lista de barras, com o texto alinhado ao título
  div.br | button.br.t09-br        Cliente ausente   [trilho .bk > i]   1

div.efl                            a régua de eficiência
  button.efr                       R-014   [trilho .eft > i, marcas .efk]   80,0%
div.eflg                           Crítica · abaixo de 60%   Atenção · de 60% a 85%   Adequada · 85% ou mais

div (position: relative)           o gráfico por hora
  svg role="img"                   as linhas, os números da escala, as barras, as horas e os alvos
  span.htip.cam-dica               10h · 3 alertas
```

| Parte | Valor | De onde |
|---|---|---|
| Cartão `.chart` | coluna com 12 entre as partes, respiro 16 20 14, `--surface`, contorno 1 em `--border`, `--radius-md`, `min-width: 0`, sem sombra | `src/ds/pecas.css:507` |
| Cabeçalho `.chart-h` | linha na base, o título à esquerda e o subtítulo à direita, 12 entre eles; na régua, centrado na vertical, com o botão de ordem no lugar do subtítulo | `src/ds/pecas.css:508`, `src/telas/T11-indicadores-operacionais/Operacao.jsx:230-232` |
| Título `.chart-t` | 13 px, altura 18, peso 600, `--foreground` | `src/ds/pecas.css:509` |
| Subtítulo `.chart-s` | 12 px, altura 16, `--muted-foreground`, tabular | `src/ds/pecas.css:510` |
| Nota do pé | `.hl` com `margin-top: auto`, 10 de respiro em cima e a linha de 1 em `--border` | `src/telas/T11-indicadores-operacionais/Operacao.jsx:259` |
| Barra `.br` | grade `minmax(0, 1fr) 120px 40px`, 12 entre as colunas, 36 de altura, respiro 0 10, `--radius-sm`, 13 px | `src/ds/pecas.css:372` |
| Trilho `.bk` e barra `.bk i` | 6 de altura, `--radius-full`; o trilho em `--surface-muted`, a barra em `--primary`, na largura da parte do maior | `src/ds/pecas.css:373-374` |
| Número `.bn2` | à direita, tabular, `--muted-foreground` | `src/ds/pecas.css:375` |
| Linha da régua `.efr` | um botão; grade `56px minmax(0, 1fr) 44px`, 14 entre as colunas, 36 de altura (na tela, no mínimo 36, crescendo com a frase), respiro 0 10, `--radius-sm`, 13 px; a rota em peso 600; 2 entre as linhas | `src/ds/pecas.css:512-515`, `src/telas/T11-indicadores-operacionais/T11.css:161` |
| Trilho `.eft` e barra `.eft i` | 8 de altura, `--radius-full`, `--surface-muted`; a barra na largura da eficiência e na cor do nível | `src/ds/pecas.css:516-517`, `src/telas/T11-indicadores-operacionais/Operacao.jsx:107` |
| Marca `.efk` | 2 × 16, 4 acima do trilho, `--neutral-dot`, em 60 e 85, as fronteiras dos níveis do mock | `src/ds/pecas.css:518`, `src/telas/T11-indicadores-operacionais/dados.js:17` |
| Valor `.efv` | à direita, tabular | `src/ds/pecas.css:519` |
| Legenda `.eflg` | 10 abaixo da linha `--border`, 12 px, altura 16, `--muted-foreground`, 6 por 16 entre os itens, a bolinha de 10 na cor | `src/ds/pecas.css:520-522` |
| Gráfico por hora | 150 de altura; a linha do zero em y 126, contínua; a do topo em y 8 e a do meio, tracejadas 3 3, todas em `--border`; o eixo de x 24 até 2 antes da borda | `src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:8-11`, `src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:49-54` |
| Escala | o topo é o maior número arredondado pra cima até par, no mínimo 4; `0`, a metade e o topo em 12 px, `--muted-foreground`, tabular, alinhados à direita em x 16 | `src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:27-30`, `src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:50-54` |
| Barras da hora | uma por hora com alerta, com 2 de folga de cada lado, raio 2, `--primary`; a apontada, `--primary-hover` | `src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:55-58` |
| Horas | `00h`, `06h`, `12h` e `18h` no meio da coluna, e `23h` encostado no fim, 12 px, `--muted-foreground` | `src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:59-62` |
| Alvo da hora | a coluna inteira da hora com alerta, de 0 até a linha do zero, transparente, `tabIndex` 0 | `src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:64-71` |
| Dica `.htip` | 12 px, altura 16, respiro 6 10, `--radius-sm`, fundo `--border` com a borda `--border-strong`, `--shadow-md`, tabular; presa 8 acima do topo da barra, no meio da coluna; a hora em peso 600 | `src/ds/pecas.css:511`, `src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:74-79` |

### Onde está cada um

| Gráfico | O que muda | De onde |
|---|---|---|
| `Eficiência por rota` (Indicadores operacionais) | a régua, da pior pra melhor, com a rota sem número no fim; o botão de ordem `bt g sm lead` com o ícone `ArrowUpDown` no cabeçalho; a legenda embaixo | `src/telas/T11-indicadores-operacionais/Operacao.jsx:229-240`, `src/telas/T11-indicadores-operacionais/dados.js:77-84` |
| `Não-entregas por motivo` (Indicadores operacionais) | a barra em `div`, na grade `minmax(0, 1fr) 120px 24px` (abaixo de 360, 64 no meio); o subtítulo `2 até 11:20`; a nota do pé | `src/telas/T11-indicadores-operacionais/Operacao.jsx:241-262`, `src/telas/T11-indicadores-operacionais/T11.css:66-69` |
| `Por alerta` (Violações e ocorrências) | a barra em `button.br.t09-br` de 28, na grade `minmax(0, 1fr) 80px 24px`, com o ícone do tipo de 14 em `--muted-foreground`; os sete tipos do mock, na ordem dele; o respiro de baixo de 10 | `src/telas/T09-violacoes-e-ocorrencias/T09.jsx:221-255`, `src/telas/T09-violacoes-e-ocorrencias/T09.css:28`, `src/telas/T09-violacoes-e-ocorrencias/T09.css:34-42` |
| `Alertas por hora` (Violações e ocorrências) | o gráfico por hora na largura do cartão; o subtítulo com o dia e a conta | `src/telas/T09-violacoes-e-ocorrencias/T09.jsx:256-264` |
| `Por área` (Registros de áreas) | três colunas separadas pela linha `--border`, cada uma um botão com o nome (peso 600, cortado com reticências), o número à direita, o uso embaixo e a barra de 6 em `--destructive`; o cartão com o respiro 14 4 16 | `src/telas/T10-registros-de-areas/T10.jsx:238-254`, `src/telas/T10-registros-de-areas/T10.css:25-42` |

Lado a lado: os dois gráficos da Operação dividem a linha em 696 e 456 no computador e em 584 e 384 no tablet deitado; sem caber, e no celular, um embaixo do outro (`src/telas/T11-indicadores-operacionais/T11.css:81-89`, `src/telas/T11-indicadores-operacionais/T11.jsx:115-118`). Os dois das Violações ficam numa faixa de 252, meio a meio; no celular, um embaixo do outro (`src/telas/T09-violacoes-e-ocorrencias/T09.css:26-31`). A prévia, em 960, mostra o arranjo do tablet: a régua e os motivos um embaixo do outro.

## As cores

| Papel | Token | Onde |
|---|---|---|
| A barra de quantidade | `--primary` (o lima no escuro, o roxo no claro); a apontada no gráfico por hora, `--primary-hover` | `.br`, o gráfico por hora |
| O nível crítico, de atenção e adequado | `--destructive`, `--warning`, `--success`, sempre com a legenda | a régua (`src/telas/T11-indicadores-operacionais/dados.js:14`) |
| A infração | `--destructive` | `Por área` (`src/telas/T10-registros-de-areas/T10.css:37`) |
| O trilho, a grade e o eixo | `--surface-muted` e `--border` | `.bk`, `.eft`, as linhas do gráfico por hora |
| As marcas dos níveis | `--neutral-dot` | `.efk` |
| O texto do eixo, da legenda e do subtítulo | `--muted-foreground` | |
| A barra marcada | o fundo `--primary-soft`, o texto e o número em `--primary`, peso 500 | `src/ds/pecas.css:377-378`, `src/telas/T09-violacoes-e-ocorrencias/T09.css:38-39`, `src/telas/T10-registros-de-areas/T10.css:39-40` |

## Estados

| Estado | Como fica |
|---|---|
| Com dado | o gráfico pronto, com o subtítulo da conta |
| Mouse em cima | a barra, a rota e a área ganham o fundo `--surface-muted`, só com `hover: hover` (`src/ds/pecas.css:832`, `src/ds/pecas.css:835`, `src/telas/T09-violacoes-e-ocorrencias/T09.css:36`, `src/telas/T10-registros-de-areas/T10.css:38`); `.br.hv` e `.efr.hv` são o mesmo realce ligado pelo código (`src/ds/pecas.css:376`, `src/ds/pecas.css:514`). No gráfico por hora, a barra apontada clareia e a dica abre |
| Marcada | `.br.on` e `.t10-area.on`: o fundo `--primary-soft` e o texto em `--primary`, com `aria-pressed`; o clique de novo desmarca |
| Zerada | `.br.zr`: o nome e o número em `--subtle-foreground`, o trilho vazio, e a barra segue clicável (`src/telas/T09-violacoes-e-ocorrencias/T09.jsx:241`); a área sem infração diz `nenhuma infração` (`src/telas/T10-registros-de-areas/dados.js:110`) |
| Sem número | a rota fica com o código em `--muted-foreground`, a frase do porquê no lugar da barra (`não iniciada · sai às 12:00 e entra quando tiver entrega prevista`) e a meia-risca no valor (`src/telas/T11-indicadores-operacionais/Operacao.jsx:97-102`, `src/telas/T11-indicadores-operacionais/dados.js:164-165`) |
| Vazio do gráfico | sem não-entrega, a frase centrada `Nenhuma não-entrega ainda.` e o subtítulo `nenhuma até` a hora do corte; a nota do pé fica (`src/telas/T11-indicadores-operacionais/Operacao.jsx:256-259`, `src/telas/T11-indicadores-operacionais/dados.js:180`). Dia sem alerta: o gráfico por hora fica com a escala de 4 e nenhuma barra, e o subtítulo diz `13/09 · nenhum alerta` (o caso T09-06; `src/telas/T09-violacoes-e-ocorrencias/dados.js:184-185`) |
| Carregando | o título fica. Na Operação, no lugar do corpo de cada cartão fica o bloco `.sk`, a linha dos gráficos fica com 261, o subtítulo dos motivos é um esqueleto de 72 × 10 e o botão de ordem apaga, com a dica `Nenhuma rota tem número ainda` (`src/telas/T11-indicadores-operacionais/T11.css:96-100`, `src/telas/T11-indicadores-operacionais/Operacao.jsx:83`, `src/telas/T11-indicadores-operacionais/Operacao.jsx:232-246`). No `Por alerta`, cada linha mostra o nome apagado, o trilho vazio e o esqueleto de 12 × 10 no número, sem ser botão (`src/telas/T09-violacoes-e-ocorrencias/T09.jsx:228-238`). No gráfico por hora, o esqueleto de 150 na largura do cartão, com `--radius-sm`, e o subtítulo de 132 × 10 (`src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:47`, `src/telas/T09-violacoes-e-ocorrencias/T09.jsx:260`) |
| Dica aberta | a `.htip` presa em cima da barra, com `data-estado="aberto"`, e a barra em `--primary-hover` |

## O comportamento

- **O gráfico conta o recorte do mock como está.** O `Por alerta` e o gráfico por hora contam o dia inteiro da UC, qualquer que seja o filtro da fila (`src/telas/T09-violacoes-e-ocorrencias/dados.js:33-46`); o `Por área` conta as infrações das áreas no período (`src/telas/T10-registros-de-areas/dados.js:100-114`); as não-entregas, as viagens do recorte (`src/telas/T11-indicadores-operacionais/dados.js:170-181`).
- **A barra é a parte do maior**: o maior é 100% (`src/telas/T09-violacoes-e-ocorrencias/T09.jsx:248`, `src/telas/T10-registros-de-areas/dados.js:109`); na régua, a largura é a própria eficiência (`src/telas/T11-indicadores-operacionais/Operacao.jsx:107`).
- **A barra do `Por alerta` filtra a fila** só por aquele tipo e fica marcada; o clique no tipo que já é o único filtro tira o filtro; a barra zerada também filtra (`src/telas/T09-violacoes-e-ocorrencias/T09.jsx:243`, `09-interacao/telas/T09.md:20`). **A área do `Por área`** faz o mesmo com a lista (`src/telas/T10-registros-de-areas/T10.jsx:246`, `09-interacao/telas/T10.md:17`).
- **A rota da régua abre a viagem dela no dia, na Gestão de viagens**, a rota sem número também; a dica diz `Abrir a R-014 na Gestão de viagens` (`src/telas/T11-indicadores-operacionais/Operacao.jsx:92-96`, `09-interacao/telas/T11.md:22`). O botão de ordem diz a ordem em que a régua está, `Pior → melhor` ou `Melhor → pior`, e o clique inverte; a rota sem número fica no fim (`src/telas/T11-indicadores-operacionais/Operacao.jsx:82-90`, `09-interacao/telas/T11.md:21`). Na prévia, o clique na rota escreve embaixo do gráfico o que a tela faria.
- **A barra de motivo não é controle**: só o fundo no mouse em cima (`09-interacao/telas/T11.md:23`, `09-interacao/controles.md:35`).
- **O gráfico por hora não filtra.** O número de cada hora aparece na dica: com mouse, parado na coluna, depois de `--delay-tip`, e some ao sair; com o foco do teclado, na hora; no toque, num toque (`src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:35-40`, `src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:64-71`). A barra daquela hora clareia pra `--primary-hover` enquanto a dica está aberta. A hora sem alerta não tem barra nem alvo.
- **A largura é medida na hora** (`ResizeObserver`): o SVG redesenha na largura nova do cartão (`src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:18-24`).
- **O desenho não pula** (lei P6): carregando, no computador e no tablet deitado, a linha dos gráficos da Operação fica com 261, a altura dela com o dado (`src/telas/T11-indicadores-operacionais/T11.css:96`; medido na tela, em 1100 e em 1440); o gráfico por hora carregando tem a altura dele com o dado (212 nos dois cartões da prévia). No tablet em pé e no celular, não: ver as divergências.

## Teclado e leitor de tela

- A rota da régua, a barra do `Por alerta` e a área do `Por área` são `button`: Tab, Enter e espaço. A rota tem o anel de foco comum (`src/ds/app.css:14`); a barra e a área, o anel pra dentro (`outline-offset: -2px`; `src/telas/T09-violacoes-e-ocorrencias/T09.css:40`, `src/telas/T10-registros-de-areas/T10.css:41`).
- No gráfico por hora, cada hora com alerta é uma parada do Tab (`tabIndex` 0), na ordem das horas, com o anel de 2 em volta da coluna, sem folga; com o foco, a dica abre na hora, e o Tab seguinte leva à próxima hora com alerta (medido na prévia: `06h · 2 alertas`, depois `07h · 1 alerta`).
- O SVG é `role="img"` com `aria-label="Alertas por hora"`, e cada coluna com alerta é `role="img"` com o texto da dica: `10h · 3 alertas` (`src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:48`, `src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:65-66`). A dica é `role="tooltip"`.
- O nome acessível diz o número e o que o clique faz: `Entrada em área proibida: 4 alertas. Tirar o filtro` (marcada) ou `... Filtrar a fila`; `A-02 · Anel Rodoviário: 3 infrações. Filtrar a lista`; `R-014: 80,0%. Abrir a R-014 na Gestão de viagens`, e a rota sem número, com a frase do porquê (`src/telas/T09-violacoes-e-ocorrencias/T09.jsx:242`, `src/telas/T10-registros-de-areas/T10.jsx:245`, `src/telas/T11-indicadores-operacionais/Operacao.jsx:95`). A marcada tem `aria-pressed`.
- A barra de motivo é texto: o leitor lê o nome e o número. A legenda é texto: a cor do nível nunca vem sozinha.

## Toque e celular

- **A dica do gráfico por hora no toque**: um toque na coluna da hora abre a dica na hora, sem a espera, e clareia a barra; o segundo toque na mesma hora fecha (`src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:69`). O toque fora do gráfico também fecha: o toque tira o foco da coluna, e a saída do foco fecha a dica (`src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:70`). Medido com toque emulado, na prévia e na tela: abre em 40 ms, o segundo toque fecha e o toque fora fecha. O alvo é a coluna inteira da hora, de 0 até a linha do zero. É a exceção da dica: a dica comum não abre no toque (`03-design-system/movimento.md:131`), e aqui o número só existe na dica (`09-interacao/telas/T09.md:21`).
- **O toque filtra como o clique**: o subtítulo diz `toque filtra a fila` no `Por alerta` e `toque filtra` no `Por área` (`src/telas/T09-violacoes-e-ocorrencias/T09.jsx:223`, `src/telas/T10-registros-de-areas/T10.jsx:239`, `09-interacao/telas/T09.md:50`).
- **O alvo de toque sem mudar o desenho**: a barra do `Por alerta` estende 8 em cima e embaixo (`src/telas/T09-violacoes-e-ocorrencias/T09.css:42`); a rota da régua, até o meio do vão de 2 (`src/telas/T11-indicadores-operacionais/T11.css:154-158`); a área do `Por área` tem 54 de altura (medido na prévia).
- **A rota no toque abre direto**: a dica dela não abre no toque, porque a dica comum só abre no toque no apagado e no ícone de informação (`src/ds/Dica.jsx:85-89`); o que ela diz está no nome acessível e na ação.
- **Nada depende do mouse em cima**: o fundo do mouse em cima fica atrás de `@media (hover: hover)` e não gruda depois do toque.
- **No celular**, os gráficos ficam um embaixo do outro, com 8 entre eles, e as áreas do `Por área`, uma embaixo da outra, com 12 entre elas (`src/telas/T11-indicadores-operacionais/T11.css:89`, `src/telas/T09-violacoes-e-ocorrencias/T09.css:30-31`, `src/telas/T10-registros-de-areas/T10.css:29`); abaixo de 360, a barra de motivo encolhe pra 64 (`src/telas/T11-indicadores-operacionais/T11.css:66-69`).

## Movimento

O gráfico desenha pronto: nada cresce do zero, ao abrir e ao trocar o recorte, e inverter a ordem troca as linhas no lugar (`03-design-system/movimento.md:86`, lei M7). A dica do gráfico por hora entra e sai só com opacidade, em `--dur-fast`, pela mesma presença da dica comum (`src/ds/app.css:76-79`, `src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:31`); com mouse, depois da espera de `--delay-tip`. A barra apontada troca de cor em `--dur-fast` (`src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:57`), e o fundo da área do `Por área`, também (`src/telas/T10-registros-de-areas/T10.css:42`). O esqueleto fica parado, sem brilho (`03-design-system/movimento.md:84`).

## O texto

- O título diz o que se conta, sem dois-pontos: `Eficiência por rota`, `Não-entregas por motivo`, `Por alerta`, `Alertas por hora`, `Por área`.
- O subtítulo diz a conta do recorte (`2 até 11:20`, `17/09 · 10 alertas até 11:20`; num dia fechado, sem o `até`; `src/telas/T09-violacoes-e-ocorrencias/dados.js:184-188`) ou o que o gráfico faz (`clique filtra a fila`, `clique filtra · registro só vira infração depois da tolerância do lote`).
- A dica: a hora, o ponto do meio e a conta, `10h · 3 alertas`, com `1 alerta` no singular (`src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:41-42`).
- A legenda sai dos níveis do mock: `Crítica · abaixo de 60%`, `Atenção · de 60% a 85%`, `Adequada · 85% ou mais` (`src/telas/T11-indicadores-operacionais/dados.js:18-21`).
- A nota do pé é uma frase com ponto: `Motivos do grupo Não-entrega, de Parâmetros · Motivos. Só entram os usados no dia.` (`src/telas/T11-indicadores-operacionais/Operacao.jsx:13`).
- O número da barra é o número cru, tabular: `4`, `0`; o da área leva a unidade: `3 infrações`, `1 infração`, `nenhuma infração`.

## Faça e não faça

| Faça | Não faça |
|---|---|
| O gráfico pronto ao abrir | A barra crescendo do zero, a linha se desenhando |
| A cor do nível com a legenda | A cor sozinha dizendo o que é bom ou ruim |
| A barra de quantidade em `--primary`; a de infração em `--destructive` | Uma cor por categoria sem série e sem legenda |
| A dica com a hora e a conta, `10h · 3 alertas` | O número só no mouse em cima num aparelho de toque |
| O subtítulo com a conta do recorte | Um título que repete o subtítulo |
| A barra que filtra com `aria-pressed` e o nome que diz o que o clique faz | Filtrar pela barra sem marcar o que está filtrado |
| O esqueleto no tamanho do gráfico | O spinner no cartão, ou o cartão sumindo |
| O cartão plano, `--surface` com a borda | Sombra ou vidro no cartão de gráfico |

## Divergências conhecidas

- **No toque, a dica não passa de uma hora pra outra.** Com a dica de uma hora aberta, o toque noutra hora fecha a dica em vez de mostrar a nova: o toque abre a nova hora e, logo depois, a saída do foco da coluna anterior fecha tudo (`src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:69-70`). Só o segundo toque abre a nova hora (medido na tela, em 960 com toque emulado, e na prévia: com a `10h` aberta, o toque na `11h` fecha, e o seguinte abre `11h · 2 alertas`). `09-interacao/telas/T09.md:21` pede o número num toque.
- **Com mouse, a dica espera de novo a cada hora.** O gráfico por hora espera `--delay-tip` toda vez (`src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:35-40`): passando de uma barra pra vizinha, a dica fecha e só volta 300 depois (medido na tela, em 1440: da `10h` pra `11h`, a dica sai na hora e a `11h` aparece entre 200 e 450). `03-design-system/movimento.md:47` e a dica comum (`src/ds/Dica.jsx:18`) fazem a dica seguinte entrar sem espera.
- **A dica do gráfico não é a dica comum.** A `.htip` tem o peso 400 (`src/ds/pecas.css:511` não define o peso), e a `.dica`, 500 (`src/ds/extras.css:124`; medido: 400 e 500); a `.htip` fica presa no meio da coluna, sem a troca pra baixo e sem o limite da janela da dica comum (`src/ds/Dica.jsx:50-55`).
- **No toque, o alvo da barra do `Por alerta` sobe 8.** Cada barra estende o alvo 8 em cima e embaixo (`src/telas/T09-violacoes-e-ocorrencias/T09.css:42`), mas as barras são vizinhas, e a de baixo, que vem depois, cobre os 8 de baixo da de cima. Medido na tela, em 960 com toque emulado, e na prévia, que copia a regra: cada barra pega 28 de altura, a última pega 44, e o toque nos 8 de baixo de `Entrada em área proibida` marca `Saída de área de operação`. O C-29 pede 44 sem errar o vizinho (`07-decisoes/C-29-tablet-e-celular-toque.md`).
- **O alvo de toque da régua e da hora fica abaixo de 44.** A rota da régua chega a 38 (36 e o meio do vão; `src/telas/T11-indicadores-operacionais/T11.css:154-158`), e a coluna de cada hora tem a largura da hora: 16 no tablet de 960, com o cartão de 452 (medido na tela). O C-29 pede 44 × 44 (`07-decisoes/C-29-tablet-e-celular-toque.md`).
- **A zerada é texto em `--subtle-foreground`.** O nome e o número da barra zerada usam o tom do apagado (`src/ds/pecas.css:379-380`, `src/telas/T09-violacoes-e-ocorrencias/T09.css:37`), e a barra segue clicável. Medido na prévia: 3,58:1 no escuro e 3,18:1 no claro, sobre o `--surface`. A lei V4 deixa esse tom só no ícone apagado e desabilitado, e a V3 pede 4,5:1 pra texto (`03-design-system/leis.md:12-13`); a seção 18 descreve a zerada assim.
- **A barra e a rota trocam o fundo sem os 120.** `.br`, `.t09-br` e `.efr` não estão na lista das transições das peças (`src/ds/app.css:54-59`): o fundo do mouse em cima e o da marcada trocam na hora (medido: transição de 0 s). `03-design-system/movimento.md:80` pede 120 pra linha de lista, e a área do `Por área` tem os 120 (`src/telas/T10-registros-de-areas/T10.css:42`).
- **O `Por alerta` não cabe na faixa de 252.** Sete barras de 28, o cabeçalho, o vão e os respiros somam 254 na faixa de 252 (`src/telas/T09-violacoes-e-ocorrencias/T09.css:26`, `src/telas/T09-violacoes-e-ocorrencias/T09.css:28`): a última barra entra 2 no respiro de baixo, que fica com 8 em vez de 10 (medido na tela, em 1440, e na prévia).
- **A linha dos gráficos da Operação pula no tablet em pé e no celular.** Carregando, a linha fica com 261 em toda largura fora do celular, e no celular a régua fica com 283 (`src/telas/T11-indicadores-operacionais/T11.css:96-99`). No tablet em pé, os dois gráficos ficam um embaixo do outro e somam 450 com o dado: a tela desce 189 quando o dado chega; no celular, a régua com o dado tem 317, e a tela desce 34 (medido na tela, no caso T11-04 e com o dado, em 900 e em 375). A lei P6 pede o estado no mesmo lugar e no mesmo tamanho.
- **O dado entra sem a opacidade.** A tabela de movimento pede o conteúdo entrando no lugar do esqueleto com 120 de opacidade (`03-design-system/movimento.md:84`); nos Indicadores, o gráfico troca o esqueleto direto, sem o `.cam-troca` (`src/ds/app.css:135-140`, `src/telas/T11-indicadores-operacionais/Operacao.jsx:234`, `src/telas/T11-indicadores-operacionais/Operacao.jsx:246`).
- **O exemplo da dica não é o dado.** `09-interacao/telas/T09.md:21` dá `08h · 5 alertas` como exemplo; no mock, as `08h` de 17/09 têm 1 alerta, e nenhuma hora tem 5 (`04-dados/mock/alertas.json`).

## De onde vem

- CSS: `06-prototipo/app/src/ds/pecas.css`, linhas 372 a 380 (o `.br`), 506 a 509 (o `.chart`), 510 (a `.htip`), 511 a 521 (a régua e a legenda), 831 e 834 (o mouse em cima); a dica entra e sai por `src/ds/app.css:76-79`.
- O gráfico por hora: `src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:1-82`, com a presença de `src/ds/presenca.js:26-66` e o token lido por `src/ds/presenca.js:11-15`.
- Uso real: `src/telas/T11-indicadores-operacionais/Operacao.jsx:82-115` e `src/telas/T11-indicadores-operacionais/Operacao.jsx:228-263`, com o dado de `src/telas/T11-indicadores-operacionais/dados.js:13-21` e `src/telas/T11-indicadores-operacionais/dados.js:159-181`, e o arranjo de `src/telas/T11-indicadores-operacionais/T11.css:81-100`; `src/telas/T09-violacoes-e-ocorrencias/T09.jsx:204-264` e `src/telas/T09-violacoes-e-ocorrencias/T09.css:17-42`; `src/telas/T10-registros-de-areas/T10.jsx:238-254` e `src/telas/T10-registros-de-areas/T10.css:25-42`, com o dado de `src/telas/T10-registros-de-areas/dados.js:100-114`.
- O dado: `04-dados/mock/indicadores.json` (as rotas, os níveis e as não-entregas), `04-dados/mock/parametros.json` (o nome dos motivos), `04-dados/mock/alertas.json` (os alertas do dia e os tipos), `04-dados/mock/registros.json` e `04-dados/mock/areas.json` (as infrações e as áreas).
- A seção 18, Gráficos e indicadores; a interação, `09-interacao/telas/T09.md:20-21`, `09-interacao/telas/T10.md:17` e `09-interacao/telas/T11.md:21-23`; o movimento, `03-design-system/movimento.md:80-86`.
- Leis: V3 (contraste), V4 (tinta apagada não é texto), V6 (número tabular), V7 (sombra só no que flutua: o cartão é plano), P6 (o estado muda o conteúdo, no mesmo lugar), P7 (botão bloqueado explica) e M7 (o dado troca no lugar); a decisão C-29 (o alvo de toque).
