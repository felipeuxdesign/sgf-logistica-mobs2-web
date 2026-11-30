A camada que nasce de um gatilho (o popover de filtro, a lista de escolha, o menu de ações, o calendário, o Mais filtros, a lista da Empresa e o menu da conta): 4 px abaixo dele, nunca cortada pela janela, abrindo em cima ou alinhando pela direita quando falta espaço; o Esc e o clique fora fecham. A lista do filtro tem a largura do que ela mostra.

`Ancorado` mora em `06-prototipo/app/src/ds/Ancorado.jsx`, linha 15 (export padrão). É a posição, a presença, a largura da lista do filtro (`ajusta`), o Esc, o clique fora e o foco de entrada; a cara vem da classe (`pop`, `mn`, `lb`) e o conteúdo vem de quem chama (`Opcoes`, `ConteudoDoFiltro`, os itens `.mi`, `CalendarioPeriodo`).

## Quando usar

- **Escolher o valor de um filtro ou de um campo**: o chip da barra (`ChipComPop`, `src/ds/Filtros.jsx:129-140`), o `CampoEscolha` e o `CampoData` (`src/ds/Campos.jsx:82`, `:236`), com `className="pop"`. A lista do filtro passa `ajusta` (o chip, o campo do Mais filtros e o chip fora da barra: `ajustaDe`, `src/ds/Filtros.jsx:128`; `src/telas/T05-ao-vivo/Painel.jsx:23`, `src/telas/T07-controle-de-passagem/T07.jsx:147`, `src/telas/T01-areas/pecas/Passo2.jsx:55`); o calendário da Data e o do Período ficam no tamanho deles.
- **O menu de ações de uma linha ou da barra**: o ⋯ da área (`src/telas/T01-areas/pecas/MenuDaArea.jsx:27`), o ⋯ da barra (`MaisAcoes`, `src/ds/Filtros.jsx:201`), com `className="mn"`, `role="menu"` e `alinha="fim"`.
- **O Mais filtros**: os recortes que não couberam na barra (`src/ds/Filtros.jsx:157`, `className="pop mf"`), cada um com o seu `Ancorado` dentro (`:174`).
- **A lista que acompanha um campo de texto** (sugestões, endereços): `className="lb"`, `focoInicial={false}`, pra o foco ficar no campo (`src/telas/T07-controle-de-passagem/Consulta.jsx:61`, `src/telas/T03-programacao-do-dia/pecas/Campos.jsx:130`, `src/telas/T03-programacao-do-dia/ModalImportar.jsx:105`). A lista de Ativo e de Rota do Replay também abre sem tirar o foco do campo (`pop t06-pop-lista`, `focoInicial={false}`, `role="presentation"`, `src/telas/T06-replay/pecas/Campos.jsx:198`, `:274`).
- **A velocidade do player**: `lb player-vel`, `role="listbox"`, 120 de largura (`src/mapa/BarraDoPlayer.jsx:51`).
- **A Empresa e a conta, na sidebar**: `src/casca/Casca.jsx:59` (`pop sb-emp-pop`) e `:86` (`mn menu-conta`, `preferir="cima"`).

## Quando não usar

- **Um formulário com Salvar e Cancelar**: é o `Modal`.
- **O detalhe de um objeto**: é o `PainelLateral` ou a tela de detalhe.
- **Explicar um ícone ou um controle apagado**: é a dica (`useDica`), que não recebe foco nem clique.
- **Os filtros no celular**: a barra do celular manda os recortes pra `FolhaDeBaixo` `Filtros`. O `Ancorado` continua valendo no celular pra UC da barra e pro ⋯ de 40 (`src/ds/Filtros.jsx:317`, `:197-201`).

## Anatomia

```
(portal no #tela, ou no #app)
div.{className}[.ajusta].cam-pop[.para-cima]     role={role}, aria-label={rotulo}
  style: position: fixed; top; left; z-index: 150; max-height; width (a travada, com ajusta; senão, largura)
  (o conteúdo)
```

A caixa vai por portal pro `#tela` (a raiz da tela) ou, sem ele, pro `#app` (linha 93), com `position: fixed` e `z-index: 150` (linha 90): fica por cima do modal (100), então a lista de um campo de modal aparece inteira por cima dele.

A caixa tem o tema do gatilho (`data-tema`, linhas 42 e 88): aberta de um controle do mapa, que é a ilha clara (o `.map` leva `data-tema="claro"`), ela é clara nos dois temas, com a letra do claro (`src/ds/extras.css:213`), como tudo que flutua no mapa; fora do mapa, segue a página. É a lista da velocidade do player e a da UO no Painel do CD.

As caras que o código usa:

| Classe | Medidas | Partes | Fonte |
|---|---|---|---|
| `.pop` | 340 px de largura (o valor de `--popover-filter-w`); com `.ajusta` (a lista do filtro), a largura do que ela mostra, `max-content` de 224 (`--popover-list-min-w`) a 340, e de 280 com a busca (`--popover-list-search-min-w`); `box-sizing: border-box`, fundo `--surface`, contorno 1 px `--border`, raio `--radius-md` (8), sombra `--shadow-md`, coluna, `overflow: hidden` | `.ph` o título (12/16, peso 600, `--muted-foreground`, respiro 12 14 0); `.pb` o corpo (respiro 10 8 8, vão de 2; encolhe e rola com `.rola.so-y`); `.pf` o rodapé (12/16 tabular, `--muted-foreground`, respiro 8 14, linha em cima; na múltipla, `.pf.vazio` sai sem o que contar, menos aberta pra cima) | `src/ds/pecas.css:44-48`; `src/ds/extras.css:82-92` |
| `.pop.mf` | o Mais filtros: `overflow: visible`, pra a lista de cada campo poder sair | `.ph` `Mais filtros`, `.mfb` com os campos | `src/ds/pecas.css:653` |
| `.mn` | 224 px, respiro 4 (`--space-1`), as cores, o raio e a sombra do `.pop` | `.mi` o item (`button`, `role="menuitem"`, 32 de altura, vão de 10, respiro 0 8, raio `--radius-sm`, 13 px, `--foreground`, ícone de 16 em `--muted-foreground`, sem fundo); com o mouse em cima, `--surface-muted` (só com `hover: hover`); `.mi.hv` o cursor do teclado, com o mesmo fundo; `.mi.dng` o destrutivo (`--destructive-fg`, o ícone também); `.mi.ds` ou `.mi` com `aria-disabled` o apagado (`--subtle-foreground`, cursor normal); `.mi kbd` o porquê à direita do item apagado (12 px, `--subtle-foreground`); `.msep` o separador (1 px `--border`, margem 4 -4) | `src/ds/pecas.css:140-149`; `src/ds/extras.css:127-130`, `:299-300` |
| `.lb` | 280 px (ou a largura do campo), as mesmas cores, raio e sombra | `.li` a linha (32 de altura, 13 px); `.li.on` a marcada (`--primary-soft` e `--primary-soft-fg`, peso 500) | `src/ds/pecas.css:177-179`; `src/ds/extras.css:131-132` |

## Props

Da assinatura (`src/ds/Ancorado.jsx:15`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `alvo` | ref | | o gatilho; a posição sai do retângulo dele (`getBoundingClientRect`) |
| `aberto` | booleano | | abre e fecha; quem chama alterna no clique do gatilho |
| `aoFechar(motivo)` | função | | chamada com `'esc'` ou `'fora'` |
| `alinha` | `'inicio'` ou `'fim'` | `'inicio'` | alinha pela esquerda ou pela direita do gatilho; o ⋯ usa `'fim'` |
| `largura` | número | | a largura em px; sem ela, vale a da classe; com `ajusta`, não vale |
| `ajusta` | booleano | `false` | a lista do filtro na largura do que ela mostra: a caixa ganha `.ajusta` (de 224 a 340, e 280 com a busca, no CSS); na primeira conta, a largura fica a maior entre a da caixa e a do gatilho, arredondada pra cima e travada até fechar (a busca e o vazio dela não a mudam); a da caixa soma o que falta pra frase da busca caber, porque o campo da busca não entra na largura do conteúdo (`larguraQueCabe`, linhas 97 a 110); se a lista passa a rolar, a barra entra uma vez na largura (linhas 18 a 22, 30, 50 a 56 e 90) |
| `className` | texto | `'pop'` | a cara: `pop`, `pop mf`, `mn`, `lb`, mais a classe da tela |
| `role` | texto | `'dialog'` | `menu` no menu, `listbox` na lista, `presentation` quando o conteúdo já traz o papel |
| `rotulo` | texto | | o `aria-label` da caixa |
| `children` | nó | | o conteúdo |
| `focoInicial` | booleano | `true` | põe o foco dentro ao abrir; `false` deixa o foco no gatilho (o campo de texto que sugere) |
| `preferir` | `'baixo'` ou `'cima'` | `'baixo'` | o lado preferido; o menu da conta, no pé da sidebar, prefere cima |

## A posição (`src/ds/Ancorado.jsx:24-48`)

| Regra | Valor | Linha |
|---|---|---|
| Distância do gatilho | 4 px (`VAO`) | `:13` |
| Distância mínima do fim da janela | 24 px (`MARGEM`) | `:12` |
| A largura (`ajusta`) | na primeira conta, a maior entre a largura da caixa e a do gatilho; a conta da posição vem depois, já com ela | `:30` |
| Espaço embaixo | `altura da janela - fundo do gatilho - 4 - 24` | `:33` |
| Espaço em cima | `topo do gatilho - 4 - 24` | `:34` |
| Abre em cima (prefere baixo) | quando o conteúdo não cabe embaixo **e** há mais espaço em cima do que embaixo | `:35` |
| Abre em cima (prefere cima) | quando há em cima pelo menos o menor entre a altura do conteúdo e 200 | `:35` |
| Altura máxima | o espaço do lado escolhido, no mínimo 120; passou disso, rola por dentro | `:36` |
| Topo | embaixo: fundo do gatilho + 4; em cima: topo do gatilho - 4 - a altura | `:38` |
| Esquerda | `alinha="inicio"`: a esquerda do gatilho; `"fim"`: a direita do gatilho menos a largura | `:39` |
| Passa da direita | se a caixa passa de 8 px antes da borda direita, alinha pela direita do gatilho | `:40` |
| Nunca fora da esquerda | no mínimo 8 px da borda esquerda | `:41` |
| Recalcula | ao mudar o tamanho da janela, ao rolar qualquer coisa (captura) e quando o conteúdo muda | `:44-47` |

Antes da primeira conta, a caixa fica em `top: -9999; left: -9999` (linha 17), fora da vista. A barra de filtros, além disso, fecha os popovers dela quando a janela muda de tamanho (`src/ds/Filtros.jsx:300`).

## Estados

| Estado | O que acontece |
|---|---|
| Fechado | nada montado (linha 86) |
| Entrando | `data-estado="fechado"`: transparente, 4 px deslocada na direção em que abre; no quadro seguinte vira `aberto` |
| Aberto embaixo | encostada a 4 px do gatilho, por baixo |
| Aberto em cima | `.para-cima`: encostada a 4 px por cima do gatilho; entra vindo de 4 abaixo |
| Conteúdo maior que o espaço | a caixa para no espaço do lado escolhido (no mínimo 120) e o corpo rola |
| Saindo | `data-estado="saindo"`: só apaga, sem andar e sem clique; desmonta no fim |

## O comportamento

- **Esc** fecha e devolve o foco pro gatilho (`focaGatilho`, linha 61). O ouvinte é de **captura** no `document` e chama `stopPropagation()`: o Esc fecha só o `Ancorado`, e o modal de trás continua aberto. Quando o `alvo` recebe foco (um botão: o ⋯, o `CampoData`, o `Mais filtros`), o foco vai pra ele. No chip da barra e no `CampoEscolha`, o `alvo` é a caixa `div` (`.chip`, `.in.in-campo`, `src/ds/Filtros.jsx:77`, `src/ds/Campos.jsx:230`), que não recebe foco: o foco vai pro primeiro elemento dentro dela que recebe foco, o botão do chip ou do campo (linhas 114-119).
- **Fechar com o foco dentro da caixa** (a escolha na lista, o item do menu, o atalho do calendário) também devolve o foco pro gatilho, do mesmo jeito, na hora em que a caixa fecha (linha 60). Com o foco fora da caixa, o foco não muda.
- **Clique fora** (o `pointerdown` em qualquer lugar fora da caixa e do gatilho) chama `aoFechar('fora')` (linhas 62-65), sem mexer no foco: o foco vai pra onde a pessoa clicou.
- **O gatilho** abre e fecha: o `pointerdown` nele não conta como clique fora, e quem chama alterna `aberto` no `onClick`.
- **O foco ao abrir** (`focoInicial`, linhas 71-84), sempre com `preventScroll`:
  - numa lista (a camada é o `[role="listbox"]` ou tem um dentro), vai pra uma opção, **nunca** pro campo de busca, que abre sem foco. Digitar na lista leva pra busca. Procura uma de cada vez (linha 80): o cursor do teclado da lista (`[role="option"].kb`, que a `Opcoes` abre no escolhido ou na primeira marcada), a opção marcada (`[aria-selected="true"]`, sem as apagadas) e a primeira ligada. A lista da velocidade do player não tem cursor e cai na marcada. Uma de cada vez porque, juntas num seletor só, o `querySelector` devolve a primeira da lista, marcada ou não (C-228);
  - fora de lista, vai pro primeiro `input`, `[role="option"]`, `[role="menuitem"]` ou botão ligado (linha 81).
- **Andar com as setas** no menu é de quem chama, não do `Ancorado`: o ⋯ da área anda com seta pra cima e pra baixo dando a volta, e Home e End vão às pontas (`MenuDaArea.jsx:15-22`).
- **O Mais filtros** não fecha no clique fora enquanto um campo dele está aberto (`aoFechar={(como) => { if (campo && como === 'fora') return; … }}`, `src/ds/Filtros.jsx:157`).

## O teclado e o leitor de tela

| Tecla | O que faz |
|---|---|
| Enter, Espaço no gatilho | abre (é o `onClick` do botão) |
| Esc | fecha e devolve o foco pro gatilho; quando o gatilho é uma caixa que não recebe foco, pro primeiro elemento dentro dela que recebe foco |
| Seta pra baixo, seta pra cima | no menu, anda entre os itens dando a volta (de quem chama); na lista, anda entre as opções (`Opcoes`) |
| Home, End | no menu, vai pro primeiro e pro último item |
| Tab | segue a ordem do documento a partir da caixa, que mora no fim do `#tela` (o `Ancorado` não prende o foco nem devolve ao gatilho) |

- A caixa tem o `role` e o `aria-label` passados (linha 88).
- O gatilho do menu leva `aria-haspopup="menu"` e `aria-expanded` (`BotaoMais`, `src/telas/T01-areas/pecas/ListaDasAreas.jsx:82`); o do chip, `aria-expanded`.
- O item apagado do menu fica `aria-disabled="true"` e diz o porquê na dica (`ItemDoMenu`, `src/ds/Filtros.jsx:209-217`).

## O toque e o celular

- O clique fora é `pointerdown`, então o toque fora também fecha.
- No celular, os recortes da barra saem do `Ancorado` e vão pra `FolhaDeBaixo` `Filtros`; a UC curta da barra e o ⋯ de 40 (`bt s io mio`) continuam abrindo um `Ancorado` (`src/ds/Filtros.jsx:197`, `:317`).
- Nada no `Ancorado` depende de passar o mouse: o fundo do item com o mouse em cima vem dentro de `@media (hover: hover)` (`src/ds/extras.css:129`).

## O movimento

| Estado | Regra | Fonte |
|---|---|---|
| Entrada, abrindo embaixo | de `opacity: 0` e `translateY(-4px)` (`calc(-1 * var(--space-1))`) a parado, `--dur-base` (180 ms) | `src/ds/app.css:68`, `:72` |
| Entrada, abrindo em cima | de `translateY(4px)` (`var(--space-1)`), `--dur-base` | `src/ds/app.css:69` |
| Saída | só apaga, sem andar, `--dur-fast` (120 ms), `pointer-events: none` | `src/ds/app.css:73` |

A curva é `--ease`. O `.cam-pop` tem `.para-esquerda` e `.para-direita` (`src/ds/app.css:70-71`), que o `Ancorado` não põe: são de quem posiciona à mão (o cartão no mapa). Com "reduzir movimento", troca no lugar.

## O texto

- O `rotulo` é o nome do que a caixa escolhe ou faz: o nome do filtro (`Período`, `Módulo`, `Severidade`, `Unidade organizacional`), `Mais filtros`, `Mais ações`, `Ações de A-01`, `Empresa`, `Conta`.
- O título `.ph` repete o nome do filtro. Na lista de escolha, o rodapé `.pf` só conta o que está marcado (`1 selecionado`, `3 selecionados`; com limite, o texto do limite) e traz o `Limpar`; na múltipla, só aparece com o que contar, e a lista aberta pra cima guarda o lugar dele, com o `Limpar` escondido, pra nada subir quando a primeira caixa marca (`src/ds/Lista.jsx:86-135`); na escolha única, o rodapé só aparece com valor. Nunca ensina tecla (lei P15).
- Os itens do menu são verbo e objeto: `Editar área`, `Ver registros`, e o destrutivo por último, depois do separador: `Inativar`.

## O que fazer e o que não fazer

| Faça | Não faça |
|---|---|
| Use o `Ancorado` pra toda camada presa a um gatilho | `position: absolute` dentro do gatilho (corta no `overflow` do pai) |
| `alinha="fim"` no ⋯ da ponta direita | Menu que passa da borda e rola a página de lado |
| `focoInicial={false}` na lista que acompanha um campo de texto | Tirar o foco do campo enquanto a pessoa digita |
| Deixe a busca da lista sem foco ao abrir | Abrir a lista com a busca selecionada |
| Feche no Esc e no clique fora | Popover que só fecha num botão |
| Uma caixa aberta por vez na barra | Dois popovers abertos lado a lado |
| O destrutivo do menu por último, depois do `.msep`, com `.dng` | `.bt.dg` dentro do menu |

## De onde vem no código

- A peça: `06-prototipo/app/src/ds/Ancorado.jsx:1-95`.
- A presença: `src/ds/presenca.js:26` (`usePresenca`).
- O CSS: `.pop` em `src/ds/pecas.css:44-48`, `:652`, e o `.ajusta` em `src/ds/extras.css:83-86`; `.mn` e `.mi` em `src/ds/pecas.css:140-149` e `src/ds/extras.css:127-130`, `:299-300`; `.lb` em `src/ds/pecas.css:177-179` e `src/ds/extras.css:131-132`; o movimento em `src/ds/app.css:67-73`.
- Os tokens: `--surface`, `--border`, `--radius-md`, `--radius-sm`, `--shadow-md`, `--muted-foreground`, `--subtle-foreground`, `--destructive-fg`, `--primary-soft`, `--primary-soft-fg`, `--popover-filter-w`, `--popover-list-min-w`, `--popover-list-search-min-w`, `--dur-base`, `--dur-fast`, `--ease`, `--space-1` (`03-design-system/tokens.css`).
- As leis: P11 (a camada rola por dentro), P15 (a tela não ensina tecla), P7 (o item bloqueado diz o porquê), M3 (sai mais rápido do que entra), M4 (entra de onde abriu, 4 na direção em que abre), M5 (só opacidade e posição), V7 (sombra só no que flutua); `09-interacao/filtros.md`; `10-responsividade/componentes.md` e `regras.md`.
