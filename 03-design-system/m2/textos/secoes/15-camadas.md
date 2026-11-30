# Camadas

Tudo o que aparece por cima da tela: o popover ancorado (lista, menu, calendário, Mais filtros), o modal, o painel lateral, a folha de baixo do celular, o `SairSemSalvar`, a dica, o toast e a gaveta. Cada camada entra e sai pelo mesmo mecanismo, tem um lugar na ordem em z e uma regra de foco, de Esc e de clique fora. O código: `src/ds/Ancorado.jsx`, `src/ds/Camadas.jsx`, `src/ds/Dica.jsx`, `src/ds/Toast.jsx`, `src/ds/presenca.js`, `src/casca/Casca.jsx` e o CSS em `src/ds/app.css` e `src/ds/extras.css`.

## O mecanismo único: a presença

Toda camada usa `usePresenca(aberto)` (`src/ds/presenca.js:26-66`), que devolve `{ montado, estado, ref }`. A camada põe `ref` e `data-estado={estado}` na caixa e uma classe `cam-*`; o CSS faz o resto.

| `data-estado` | Quando |
|---|---|
| `fechado` | montou agora, ainda no estilo de fora; logo em seguida (antes de pintar, depois de ler a caixa) vira `aberto`, então a entrada sempre anima |
| `aberto` | parada, à vista |
| `saindo` | pediu pra fechar; a camada só desmonta quando a transição de saída acaba (`transitionend` na própria caixa, ou a maior duração declarada nela mais 60 ms de reserva) |

A camada que já nasce aberta (montada com `aberto` verdadeiro) começa em `aberto`, sem animar. Reabrir no meio da saída volta pra `aberto` sem desmontar: o movimento vira dali mesmo (lei M8). O estado final é sempre um ponto de descanso. Com `prefers-reduced-motion`, os tokens `--dur-fast`, `--dur-base`, `--dur-slow` e `--dur-marker` vão a 0 (`03-design-system/tokens.css:270-272`) e a camada troca no lugar; a presença desmonta na hora quando a duração é 0. O `--dur-spin` não zera: o spinner continua.

Para montar uma camada nova, use `usePresenca`, ou o componente `<Presenca aberto={x}>{(p) => <div ref={p.ref} data-estado={p.estado} className="cam-pop" />}</Presenca>` (`src/ds/presenca.js:68-73`). A duração de um token se lê com `tempoDoToken('--dur-base')` (`:11-15`), que segue o reduzir movimento e a chave de movimento do palco. Nunca anime uma camada com `display` ou com duração escrita à mão.

## O movimento de cada camada

Uma curva só (`--ease`, `cubic-bezier(0.16, 1, 0.3, 1)`), três durações (`--dur-fast` 120 ms, `--dur-base` 180 ms, `--dur-slow` 220 ms), e a saída na duração de baixo (lei M3). As classes estão em `src/ds/app.css:63-140`. Saindo, a caixa não recebe clique (`pointer-events: none`) no popover, no toast, no véu e no modal.

| Camada | Classe | Entrada | Saída |
|---|---|---|---|
| Popover, menu, lista, calendário, Mais filtros, cartão no mapa | `.cam-pop` | aparece e anda 4 (`--space-1`) na direção em que abre: abrindo pra baixo vem de 4 acima; com `.para-cima`, de 4 abaixo; com `.para-esquerda`, de 4 à direita; com `.para-direita`, de 4 à esquerda; `--dur-base` | só apaga, `--dur-fast` |
| Dica | `.cam-dica` | só opacidade, `--dur-fast` (com o mouse, depois da espera de `--delay-tip`) | só opacidade, `--dur-fast` |
| Toast | `.cam-toast` | sobe 8 (`--space-2`) e aparece, `--dur-base` | só apaga, `--dur-fast` |
| Véu | `.cam-veu` | opacidade, `--dur-slow` | opacidade, `--dur-base` |
| Modal | `.cam-modal` | sobe 8 e aparece, junto com o véu, `--dur-slow` | só apaga, `--dur-base` |
| Painel lateral | `.cam-lado` | vem inteiro da borda da direita (`translateX(100%)` a 0), `--dur-slow` | volta pra borda, `--dur-base` |
| Gaveta | `.cam-gaveta` | vem da borda da esquerda (`translateX(-100%)`), `--dur-slow` | volta pra borda, `--dur-base` |
| Folha de baixo | `.cam-folha` | sobe da borda de baixo (`translateY(100%)`), `--dur-slow` | desce pra borda, `--dur-base` |
| Painel que empurra a lista (Áreas) | `.cam-empurra` | aparece e anda 16 (`--space-4`) da direita, `--dur-slow` | só apaga, `--dur-base` |
| O que liga no mapa (camadas, halo) | `.cam-mapa` | opacidade, `--dur-base` | opacidade, `--dur-fast` |
| Barra de lote (no lugar da barra) | `.cam-lote` | opacidade, `--dur-base` | opacidade, `--dur-fast` |
| Conteúdo que troca no lugar (passo, aba, o dado que chega no lugar do esqueleto) | `.cam-troca` | opacidade, `--dur-fast` | na hora (0) |

Só opacidade e posição (lei M5). Nada pula, nada gira, fora o spinner. Quando entra um toast novo, os de cima sobem em `--dur-base` (`.toast-pilha > *`, `src/ds/app.css:87`).

## A ordem em z

De baixo pra cima. As camadas que cobrem vão por portal pro `#tela` (a raiz da tela, `src/App.jsx:68`), ou pro `#app` quando não há `#tela`. A gaveta e o véu dela não vão por portal: moram no `#tela`, com `position: fixed`.

| z | O quê | Fonte |
|---|---|---|
| 1 | o cabeçalho preso da tabela; a linha do cabeçalho que acompanha a tabela que rola de lado; o botão do alternador sobre o fundo que desliza | `src/ds/extras.css:142`, `:156`, `:171` |
| 2 | a 1ª coluna presa da tabela que rola de lado | `src/ds/extras.css:272` |
| 50 | a borda do cartão do mapa, por cima dos pinos | `src/ds/extras.css:207` |
| 60 | o véu da gaveta | `src/casca/casca.css:53` |
| 61 | a gaveta (a sidebar por cima, no tablet e no celular) | `src/casca/casca.css:54` |
| 100 | a raiz do modal, do painel lateral e da folha de baixo (`.modal-raiz`, `.painel-raiz`, `.folha-raiz`), cada uma com o seu véu | `src/ds/extras.css:99` |
| 150 | a camada ancorada: popover, lista, menu, calendário | `src/ds/Ancorado.jsx:90` |
| 200 | a dica | `src/ds/Dica.jsx:61` |
| 300 | a pilha de toasts | `src/ds/extras.css:118` |

Por isso a lista que abre de um campo dentro do modal fica por cima dele (150 sobre 100), e a dica fica por cima de tudo menos do toast. Duas camadas de 100 (o modal e o `SairSemSalvar` por cima dele) se empilham pela ordem do DOM: a que abriu depois fica em cima, com o véu dela escurecendo a de trás.

O palco do protótipo (`src/palco/palco.css`) mora acima de 2147483000 e não é do sistema.

## O popover ancorado

`Ancorado` (`src/ds/Ancorado.jsx:15`) é a camada que nasce de um gatilho: a lista de escolha, o calendário, o menu, o Mais filtros, a lista da Empresa e o menu da conta. A lista do filtro tem a largura do que ela mostra (`ajusta`).

### Props

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `alvo` | ref | | o gatilho; a posição sai do retângulo dele |
| `aberto` | booleano | | abre e fecha |
| `aoFechar(motivo)` | função | | chamada com `'esc'` ou `'fora'` |
| `alinha` | `'inicio'` ou `'fim'` | `'inicio'` | alinha pela esquerda ou pela direita do gatilho (o ⋯ usa `'fim'`) |
| `largura` | número | | a largura; sem ela, vale a da classe (`.pop` tem 340, `.mn` tem 224); com `ajusta`, não vale |
| `ajusta` | booleano | `false` | a lista do filtro na largura do que ela mostra (`.pop.ajusta`: de 224 a 340, e 280 com a busca); medida na primeira conta, nunca mais estreita que o gatilho, e travada até fechar; se a lista passa a rolar, a barra entra uma vez na largura (`:18-22`, `:30`, `:50-56`) |
| `className` | texto | `'pop'` | a cara: `pop` (popover e lista), `mn` (menu) |
| `role` | texto | `'dialog'` | `menu` no menu |
| `rotulo` | texto | | o `aria-label` |
| `focoInicial` | booleano | `true` | põe o foco dentro ao abrir |
| `preferir` | `'baixo'` ou `'cima'` | `'baixo'` | o lado preferido (o menu da conta prefere cima) |
| `children` | nó | | o conteúdo |

### A posição

| Regra | Valor | Linha |
|---|---|---|
| Distância do gatilho | 4 px (`VAO`) | `:13` |
| Distância mínima do fim da janela | 24 px (`MARGEM`) | `:12` |
| Abre em cima quando | prefere baixo: o conteúdo não cabe embaixo e há mais espaço em cima. Prefere cima: há em cima pelo menos o menor entre a altura do conteúdo e 200 | `:33-35` |
| Altura máxima | o espaço do lado escolhido, no mínimo 120; passou disso, rola por dentro | `:36-37` |
| Passa da direita | alinha pela direita do gatilho; nunca a menos de 8 px das bordas da janela | `:39-41` |
| Recalcula | ao mudar o tamanho da janela, ao rolar qualquer coisa e quando o conteúdo muda | `:44-47` |

A caixa é `position: fixed` e ganha `.para-cima` quando abre em cima, pra entrar de 4 abaixo (`:89`). A barra de filtros fecha os popovers dela quando a janela muda de tamanho (`src/ds/Filtros.jsx:300`).

### O foco, o Esc e o clique fora

- **Ao abrir** (com `focoInicial`), o foco vai pra dentro, sempre com `preventScroll` (`:71-84`):
  - numa lista (`role="listbox"` dentro), o foco vai pra uma opção que não está apagada, nunca pra busca (a busca não abre selecionada). O foco vai pro cursor do teclado (`.kb`, que a lista abre na escolhida); sem cursor, pra opção marcada; e sem marcada, pra primeira ligada, uma procura de cada vez (`src/ds/Ancorado.jsx:77-81`). O teclado da lista começa na escolhida (`src/ds/Lista.jsx:33-38`), então a primeira seta anda a partir dela;
  - fora de lista, o primeiro, na ordem da página, que seja um `input`, uma opção, um item de menu ou um botão que não está apagado.
- **Esc** fecha e devolve o foco pro gatilho (`:61`); quando o gatilho é uma caixa que não recebe foco (o chip, o campo de escolha), pro primeiro elemento dentro dela que recebe foco (`:114-119`). O ouvinte é de captura, no `document`, e para a propagação: o Esc fecha só o popover, e o modal de trás continua aberto.
- **Fechar com o foco dentro** (a escolha na lista, o item do menu) também devolve o foco pro gatilho, na hora em que fecha (`:60`).
- **Clique fora** (o `pointerdown` em qualquer lugar fora da caixa e do gatilho) fecha, sem mexer no foco (`:62-65`).
- **O próprio gatilho** abre e fecha: quem chama alterna `aberto` no clique (o `pointerdown` no gatilho não conta como fora).

### As caras

- **O tema**: a caixa tem o tema do gatilho (`src/ds/Ancorado.jsx:42`, `:88`). Aberta de um controle do mapa, a ilha clara, é clara nos dois temas, como o que flutua nele (a lista da velocidade do player, a da UO no Painel do CD); fora do mapa, segue a página.
- **`.pop`** (`src/ds/pecas.css:44-48`): 340 de largura (o valor de `--popover-filter-w`); a lista do filtro, com `.ajusta`, tem a largura do que mostra, de 224 (`--popover-list-min-w`) a 340, e de 280 com a busca (`--popover-list-search-min-w`; `src/ds/extras.css:85-86`); `surface`, contorno `border`, raio `--radius-md`, sombra `--shadow-md`, coluna, `overflow: hidden`. Partes: `.ph` (o título, 12/16, peso 600, `muted-foreground`, respiro 12 14 0), `.pb` (o corpo, respiro 10 8 8, vão de 2; a lista põe `rola so-y` nele), `.pf` (o rodapé, 12/16 tabular, `muted-foreground`, respiro 8 14, com a linha em cima; na múltipla, `.pf.vazio` sai sem o que contar, menos na lista aberta pra cima, `src/ds/extras.css:89-90`).
- **`.mn`**, o menu (`src/ds/pecas.css:140-149`): 224 de largura, respiro 4, as mesmas cores, raio e sombra do `.pop`. O item `.mi` tem 32 de altura, vão de 10, respiro 0 8, raio `--radius-sm`, 13 px, `foreground`, o ícone de 16 em `muted-foreground`; com o mouse, `surface-muted`. `.mi.dng` é o destrutivo (`destructive-fg`, Inativar); o item com `aria-disabled="true"` é o apagado (`.mi.ds`, `subtle-foreground`, sem fundo com o mouse; `src/ds/extras.css:129-130`, `:299-300`), com a dica do porquê. O motivo curto do item que não vale vai à direita, num `kbd` (12 px, `subtle-foreground`): é o porquê (`já saiu`, `ao concluir`), não um atalho, que a tela não ensina (P15). O separador é `.msep` (1 px de `border`, margem 4 em cima e embaixo, de borda a borda; `role="separator"`).

## O menu

O menu é um `Ancorado` com `className="mn"`, `role="menu"` e, no ⋯, `alinha="fim"` (a página da peça é a `Menu`). Cada item é um `button.mi` com `role="menuitem"`. O botão que abre leva `aria-haspopup="menu"` e `aria-expanded`.

- Escolher um item fecha o menu e faz a ação.
- O item bloqueado fica apagado, com `aria-disabled` e a dica do porquê, e o clique não faz nada (`ItemDoMenu`, `src/telas/T04-parametros/pecas.jsx:106-114`; o menu genérico `MenuDeAcoes`, `:110-124`).
- As setas pra cima e pra baixo andam entre os itens dando a volta, e Home e End vão pras pontas: quem faz é o menu da tela (`MenuDaArea`, `src/telas/T01-areas/pecas/MenuDaArea.jsx:15-22`), não o `Ancorado`.
- O ⋯ da área (`aria-label` `Mais ações de {código}`, o menu com `aria-label` `Ações de {código}`) tem `Editar área` (`Pencil`), `Ver registros` (`MapPinned`), o separador e `Inativar` (`CircleOff`, destrutivo) ou, na inativa, `Ativar` (`Power`).

## O modal

`Modal` (`src/ds/Camadas.jsx:91`).

### Props

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `aberto` | booleano | | abre e fecha |
| `aoFechar(motivo)` | função | | `'esc'`, `'x'` ou `'veu'` |
| `titulo` | texto | | o título (`h3`); sem ele, o cabeçalho não aparece |
| `subtitulo` | texto | | a linha embaixo do título |
| `tamanho` | `'sm'`, `'md'`, `'lg'` | `'md'` | 440, 720 ou 1040 de largura (`src/ds/extras.css:104-106`) |
| `rodape` | nó | | o rodapé preso |
| `children` | nó | | o corpo, que rola |
| `fechaNoVeu` | booleano | `false` | o clique no véu fecha |
| `semX` | booleano | `false` | tira o X do cabeçalho |
| `classe` | texto | `''` | classe a mais na caixa |
| `rotulo` | texto | o título | o `aria-label` do diálogo |
| `largura` | número | | largura fixa no lugar do tamanho (fora do celular) |

A caixa é `role="dialog"` com `aria-modal="true"`.

### A anatomia

| Parte | Classe | Medidas | Fonte |
|---|---|---|---|
| Caixa | `.md.md-{tamanho}.cam-modal` | `surface`, contorno `border`, raio `--radius-xl` (14), sombra `--shadow-lg`, coluna, `overflow: hidden` | `src/ds/pecas.css:324` |
| Cabeçalho | `.mdh` | respiro 20 12 16 24, vão de 12; o título `h3` 16/24 peso 600; o subtítulo `small` 13/20 `muted-foreground`, 2 abaixo; o X `bt g io`, `aria-label` `Fechar` | `src/ds/pecas.css:325-328` |
| Corpo | `.mdb.rola.so-y` | respiro 4 24 24, coluna, vão de 16; rola por dentro | `src/ds/pecas.css:329` |
| Rodapé | `.mdf` | respiro 12 24, vão de 8, a linha em cima, `surface`; `.sp` empurra o que vem depois pra direita | `src/ds/pecas.css:330-331` |

O texto corrido do modal é `p.md-texto`: `--text-corpo-lg` (14/22), `muted-foreground` (`src/ds/extras.css:108`).

### O lugar e a altura

- No meio da janela, no pixel inteiro: o topo em `floor((altura da janela - altura da caixa) / 2)`, a esquerda do mesmo jeito, nunca abaixo de 0 (`src/ds/Camadas.jsx:71-88`). Refaz quando a caixa ou a janela mudam de tamanho.
- A altura vai até `floor(85%)` da janela; passou disso, o corpo rola, com o cabeçalho e o rodapé presos (lei P11).

### O véu, o foco e o Esc (`useCamada`, `src/ds/Camadas.jsx:23-67`)

O `useCamada` é o mesmo no modal, no painel lateral e na folha de baixo.

- **O véu** (`.modal-veu`, `--veil`) cobre a tela. **O clique no véu não fecha** o modal, a não ser com `fechaNoVeu` (só o Histórico de envio, que é de leitura: `src/telas/T04-parametros/modais.jsx:673`).
- **A página de trás não rola**: enquanto há camada aberta, o `#tela` fica com `data-com-modal`, e toda `.rola` fora das camadas fica sem rolagem (`src/ds/extras.css:115`). A lista que abre de um campo do modal continua rolando.
- **O foco inicial**: um elemento com `data-foco-inicial` ganha o foco sempre. Sem ele, se a pessoa chegou pelo teclado (a última entrada foi uma tecla sem Cmd, Ctrl ou Alt), o foco vai pro primeiro `input`, `textarea`, `select` ou botão não apagado do corpo (`.mdb` ou `.shb`); pelo mouse, pelo toque ou pelo endereço, a própria caixa recebe o foco, sem anel (`tabindex="-1"`, `.md:focus { outline: none }`, `src/ds/extras.css:152`), e o primeiro Tab entra no primeiro campo (`:15-21`, `:48-58`).
- **O foco fica preso**: Tab no último volta pro primeiro, Shift + Tab no primeiro vai pro último, contando só o que está à vista (`:35-41`).
- **O foco volta** pra quem abriu, na hora em que a camada fecha, sem esperar a saída, se o elemento ainda existe na página (`:64`).
- **Esc fecha a camada de cima**, uma por vez: as camadas abertas formam uma pilha, e só a do topo ouve o Esc (`:13`, `:33-34`). O Esc chama `aoFechar('esc')`, que é a mesma regra do X (com alteração, pergunta antes).

### O rodapé diz o que o modal faz (C-142)

| Tipo de modal | Cabeçalho | Rodapé | Exemplo |
|---|---|---|---|
| Fazer algo (formulário, assistente, exportar, lote) | título e X (o Configurar a linha não tem o X: `semX`, `src/telas/T04-parametros/modais.jsx:133`) | `Cancelar` (`bt s`) e a ação (`bt p`); no assistente, o Cancelar fica na ponta esquerda; nos Parâmetros, à direita, junto da ação | Nova área, Configurar a linha |
| Ver (alerta, escala, fotos, histórico) | título e X | `Fechar` (`bt s`, sempre secundário), com a ação opcional como `bt p` | o Histórico de envio |
| Confirmar | título, sem X (`semX`) | o espaço, `Cancelar` (`bt s`) e a ação: `bt dg` quando desfaz (`Inativar área`), `bt p` quando não (`Publicar o dia`) | `Inativar a área A-01?`, `Publicar a programação de {data}?` |

A confirmação de verdade, do código (`ConfirmaInativar`, `src/telas/T01-areas/pecas/MenuDaArea.jsx:42-55`): `tamanho="sm"`, `semX`, o título `Inativar a área {código}?`, o texto `Os alertas de {nome} param na hora. O histórico continua no Log e nos relatórios.`, e os botões `Cancelar` (com `data-foco-inicial`) e `Inativar área`. O Esc é o Cancelar. A outra é a de publicar o dia (`src/telas/T03-programacao-do-dia/T03.jsx:518-526`): `sm`, `semX`, `Cancelar` e `Publicar o dia` (`bt p`); no meio da publicação, o Cancelar e o Esc não fazem nada.

### O modal no celular

Abaixo de 768 (`faixa === 'mob'`), o modal é tela cheia: a classe `.fs`, `position: fixed`, `inset: 0`, sem raio, sem contorno, sem sombra, sem o teto de altura e sem a conta do meio da janela (`src/ds/Camadas.jsx:96-97`, `src/ds/extras.css:107`, `src/ds/pecas.css:753-763`). A prop `largura` não vale no celular.

- O cabeçalho: respiro 12 4 12 16, a linha embaixo, o X de 44 × 44 (6 acima).
- O corpo: respiro 16, ocupa o que sobra e rola.
- O rodapé: respiro 12 16 16, quebra em linhas com 8 entre elas; os botões dividem a linha por igual; o `.sp` some; a nota (`.hl`) e o porquê (`.blk`) sobem pra uma linha inteira acima dos botões.
- Todo `.bt` do modal tem 40 de altura.
- A grade de duas colunas vira uma; o campo com largura fixa vai a 100%.

## O painel lateral

`PainelLateral({ aberto, aoFechar, comVeu = true, children, rotulo, classe })` (`src/ds/Camadas.jsx:124`).

- `aside.painel-lado.cam-lado`, `role="dialog"`, `aria-modal`, com o `rotulo` no `aria-label`: 400 de largura (`max-width: 100%`), preso na borda da direita, de cima a baixo, `surface`, contorno à esquerda, sombra `--shadow-side`, em coluna (`src/ds/extras.css:109`).
- O conteúdo é todo da tela (o painel não tem cabeçalho próprio): o detalhe da área traz o código, o ⋯, o X `Fechar` e o rodapé `Ver registros` (`bt s lead`) e `Editar área` (`bt p lead`) (`Conteudo`, `src/telas/T01-areas/pecas/PainelDaArea.jsx:82-103`).
- **O clique no véu fecha** (`aoFechar('veu')`), diferente do modal. Esc, foco preso, foco que volta e a página de trás parada seguem o `useCamada`.
- Onde usar: o detalhe sem sair da lista, no tablet (`PainelPorCima`, `PainelDaArea.jsx:129-135`). No computador, as Áreas não cobrem: o painel de 400 fica ao lado e empurra a lista (`PainelAoLado`, `aside.t01-painel-lado.cam-empurra`, `PainelDaArea.jsx:106-126`), sem véu e sem foco preso; o Esc fecha quando nenhuma camada está por cima e o foco não está num `input`, num `textarea` ou num popover. No celular, o detalhe é a tela cheia, com o voltar no lugar do menu (`DetalheNoCelular`, `PainelDaArea.jsx:138-143`; C-30). O `PainelLateral` sozinho não vira tela cheia: quem decide é a tela.

## A folha de baixo

`FolhaDeBaixo({ aberta, aoFechar, titulo, voltar, rodape, children, comVeu = true, classe })` (`src/ds/Camadas.jsx:139`). É a camada do celular: no lugar do popover, do menu de ações (`Mais ações`) e do modal curto. É `role="dialog"`, `aria-modal`, com o título no `aria-label`.

| Parte | Classe | Medidas | Fonte |
|---|---|---|---|
| Caixa | `.msh.cam-folha` | presa embaixo, de borda a borda; `surface`, a linha em cima, raio de 16 nos cantos de cima, sombra `--shadow-sheet`; altura até a janela menos a topbar (`calc(100% - var(--bar-h))`) | `src/ds/pecas.css:746`, `src/ds/extras.css:110` |
| Alça | `.hdl` | o traço de 36 × 4, `border-strong`, raio cheio; respiro 8 0 4. É desenho: não arrasta | `src/ds/pecas.css:747-748` |
| Cabeçalho | `.shh` | respiro 4 8 8 16, vão de 8; com `voltar` (uma função), o `ChevronLeft` (`Voltar`, `bt g io`) antes; o título `h3` 16/24 peso 600, ocupando o resto; o X `Fechar` (`bt g io`) | `src/ds/pecas.css:749-750` |
| Corpo | `.shb.rola.so-y` | respiro 4 16 16, coluna, vão de 12; rola por dentro | `src/ds/pecas.css:751`, `src/ds/extras.css:111` |
| Rodapé | `.shf` | respiro 12 16 16, vão de 8, a linha em cima | `src/ds/pecas.css:752` |

O clique no véu fecha (`aoFechar('veu')`). Sem véu (`comVeu={false}`), a folha fica por cima do mapa sem escurecer (o instante da Consulta por ponto, `src/telas/T07-controle-de-passagem/pecas/Passagem.jsx:169`). Os títulos de verdade: `Mais ações`, `Mais ações · {rota}`, `Camadas`, `Como é calculado`, `Histórico de envio`, `Locais salvos do {nome da UO}`, `Editar período · {ativo}`, `Filtros` e o nome do filtro aberto.

A folha que arrasta em três alturas (o painel do Ao vivo no celular) não é esta peça: é da tela (`FolhaDoPainel`, `src/telas/T05-ao-vivo/pecas/Folha.jsx`).

## O sair sem salvar

`SairSemSalvar({ aberto, aoContinuar, aoSair, texto })` (`src/ds/Camadas.jsx:166-179`).

- É um `Modal` `sm` (440) com o título `Sair sem salvar?`, sem X, `role="dialog"`.
- O rodapé: o espaço, `Continuar editando` (`bt s`, com `data-foco-inicial`: o foco abre nele, então um Enter não perde nada) e `Sair sem salvar` (`bt dg`).
- O Esc é o `Continuar editando` (`aoFechar = aoContinuar`). O clique no véu não faz nada.
- Abre por cima do modal da edição; o de trás não se move.
- O texto padrão: `O que você mudou ainda não foi salvo. Se sair agora, a mudança se perde.`

Os textos das telas seguem o molde "o quê ainda não foi salvo. Se sair agora, o que se perde.":

| Onde | Texto |
|---|---|
| Nova área com nome | `A área Entorno da Savassi ainda não foi salva. Se sair agora, o desenho e as regras se perdem.` (o nome é o digitado) |
| Nova área sem nome | `A área ainda não foi salva. Se sair agora, o desenho e as regras se perdem.` |
| Importar locais salvos | `A planilha escolhida ainda não foi importada. Se sair agora, ela se perde.` |
| Editar área, Editar a forma, Nova rota, os cadastros dos Parâmetros, a escala e a escala avulsa e o Importar da Programação do dia, as exceções da Gestão de viagens, a tratativa e o lote das Violações | o texto padrão |

Fontes: `src/telas/T01-areas/pecas/Assistente.jsx:222`, `src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:381`; os outros usos não passam `texto` (`T01.jsx:331`, `src/telas/T02-rotas/Assistente.jsx:463`, `T04 modais.jsx:58`, `T03 ModalEscala.jsx:117`, `ModalAvulsa.jsx:99`, `ModalImportar.jsx:192`, `T08 Excecao.jsx:107`, `:169`, `:218`, `src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:188`, `src/telas/T09-violacoes-e-ocorrencias/Lote.jsx:75`).

Quando perguntar está na seção de formulários: com alteração, ao sair pelo Cancelar, pelo X, pelo Esc, ou ao trocar de área com a forma em edição (`terminarEdicao`, `src/telas/T01-areas/T01.jsx:188-191`).

## A dica

A dica é o texto curto que explica um ícone, um nome cortado ou um controle apagado. `DicaHost` envolve o app uma vez (`src/App.jsx:94`); cada gatilho espalha as props de `useDica(texto)` (`src/ds/Dica.jsx:69-91`). Com o texto vazio, a dica não abre.

### A cara e o lugar

- `.dica.cam-dica`, `role="tooltip"`: até 260 de largura, respiro 6 10, raio `--radius-sm`, fundo `--border`, contorno `--border-strong`, texto `foreground` 12/16 peso 500, sombra `--shadow-md`, sem clique (`src/ds/extras.css:124`).
- Em cima do gatilho, centrada, a 6 px; sem lugar em cima (a menos de 8 da borda), vai pra baixo. Na horizontal, nunca a menos de 8 das bordas da janela (`src/ds/Dica.jsx:47-56`).
- Uma dica por vez: a nova troca a anterior.

### Quando aparece

| Entrada | Comportamento | Linha |
|---|---|---|
| Mouse (só com `hover: hover`) | espera `--delay-tip` (300 ms) com o mouse em cima e aparece; sai ao tirar o mouse | `:18`, `:75-76` |
| A seguinte | se a anterior fechou há menos de `--delay-tip`, entra sem espera | `:18` |
| Foco do teclado | aparece na hora, só com `:focus-visible`; some no `blur` | `:77-78` |
| Clique com o mouse | esconde a dica; no controle apagado (`aria-disabled="true"`), o clique mostra a dica na hora (é a pergunta "por quê?") | `:80-84` |
| Toque | abre na hora no controle apagado, no ícone de informação (`.cab-i`) e no que tem `data-dica-no-toque`; fecha no toque seguinte, em qualquer lugar. No resto, o toque não abre dica | `:25-32`, `:85-89` |

A dica nunca é o único lugar de uma informação que a pessoa precisa pra agir: no toque ela não abre no controle comum (lei P7 e `movimento.md`).

### O texto

Curto, sem ponto final quando é rótulo ou porquê: `Disponível na próxima versão`, `Escolha a unidade de controle primeiro`, `Você está neste passo`, `Conclua o passo 2 antes`, `Preencha o nome e ao menos um contato`. O nome inteiro da sigla (`Unidade organizacional`) e o texto inteiro do que foi cortado também vão na dica.

## O toast

O retorno do que deu certo ou falhou. `ToastHost` (`src/ds/Toast.jsx:48`) mora uma vez no app; a tela chama `toast({ titulo, texto, erro, info, desfazer })` do estado global (`src/estado/global.jsx:31-36`), que devolve o `id`.

- `.ts.cam-toast`, 360 de largura, no canto de baixo à direita, a 24 (`--space-6`) das bordas; no celular (abaixo de 768), a 15 dos lados e 16 (`--space-4`) de baixo (`src/ds/extras.css:118-121`). A pilha tem `aria-label` `Avisos`.
- A caixa (`src/ds/pecas.css:310-315`): respiro 12 8 12 16, vão de 12, fundo `surface-muted`, contorno `border-strong`, raio `--radius-md`, sombra `--shadow-md`. O ícone: `CircleCheck` em `success`, `Info` em `info` ou `CircleAlert` em `destructive`; o título (`b`) em peso 600 e o texto em `muted-foreground`, 13/20; o `Desfazer` como link (`.lk`), que desfaz e fecha o toast; o X `Fechar o aviso` (`bt g io sm`).
- Fica `--dur-toast` (4000 ms); com o mouse em cima, o tempo para e continua de onde estava. O de erro fica até fechar, com `role="alert"` e `aria-live="assertive"`; os outros, `role="status"` e `polite` (`src/ds/Toast.jsx:17-35`).
- O mais novo fica embaixo; os de cima sobem a altura dele e o vão de 8, em `--dur-base` (`:52-56`).

## A gaveta

A sidebar por cima, abaixo de 1200 (`Gaveta`, `src/casca/Casca.jsx:120-142`). A regra inteira está na seção da casca. Como camada:

- 264 de largura, presa à esquerda, de cima a baixo, sombra `--shadow-lg`, z 61, com o véu (`--veil`, z 60) (`src/casca/casca.css:53-55`).
- Vem da borda da esquerda em `--dur-slow` e volta em `--dur-base` (`.cam-gaveta`); o véu é `.cam-veu`.
- Fecham: o X `Fechar o menu` (44 × 44, no canto de cima à direita, a 6 px), o clique no véu, o Esc e escolher um item.
- `role="dialog"`, `aria-modal`, `aria-label` `Menu principal`. A gaveta não usa o `useCamada`: ao abrir, o foco não muda de lugar; ela não prende o foco e não devolve o foco ao botão do menu ao fechar.

## Quando usar cada camada

| Preciso de | Use | Não use |
|---|---|---|
| Escolher um valor de um campo ou de um filtro | `Ancorado` com a `Opcoes` | Modal com a lista |
| Ações de uma linha ou de um objeto | o menu (`.mn`) no ⋯; no celular, `FolhaDeBaixo` `Mais ações` | Linha de botões soltos na célula |
| Um formulário curto ou uma exportação | `Modal` `md` (720) | Painel lateral |
| Um assistente com mapa | `Modal` `lg` (1040) | Página nova |
| Confirmar o que desfaz trabalho | `Modal` `sm` (440), `semX`, com o `bt dg` | Toast com Desfazer, quando a ação apaga de verdade |
| O detalhe sem sair da lista | `PainelLateral` (tablet), o painel que empurra (computador), a tela cheia (celular) | Modal que esconde a lista |
| Explicar um ícone ou um apagado | a dica (`useDica`) | Texto fixo de ajuda na tela pra tecla ou gesto (lei P15) |
| Dizer que deu certo | o toast, com o `Desfazer` quando a regra da tela diz | Modal de sucesso |

## O que fazer e o que não fazer

| Faça | Não faça |
|---|---|
| Toda camada com `usePresenca` e a classe `cam-*` da tabela | Duração escrita à mão, ou `display` pra animar |
| A saída mais curta que a entrada | Saída que anda ou balança |
| O foco que volta pra quem abriu | Deixar o foco no `body` ao fechar |
| Um Esc fecha uma camada, a de cima | Um Esc que fecha a lista e o modal juntos |
| O véu que não fecha modal de formulário | Perder o que foi digitado num clique fora |
| A camada inteira dentro da janela, rolando por dentro | Popover cortado pela borda, ou modal maior que a janela |
| No celular, a folha de baixo e o modal em tela cheia | Popover pequeno no toque |
