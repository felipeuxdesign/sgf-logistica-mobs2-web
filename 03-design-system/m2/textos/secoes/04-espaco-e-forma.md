# Espaço e forma

O espaço anda de 4 em 4. Toda medida é a caixa inteira, com a borda dentro (lei V10). O raio diz o tamanho da peça, a sombra diz o que está por cima (lei V7), e a camada em z diz quem cobre quem. Os valores são os de `03-design-system/tokens.css` e do CSS das peças (`06-prototipo/app/src/ds/pecas.css`, `app.css`, `extras.css` e `src/casca/casca.css`).

## A escala de espaço

Base 4. Nove passos (`tokens.css:125` a `133`):

| Token | Valor | Uso típico no código |
|---|---|---|
| `--space-1` | 4 | o vão entre botões do rodapé da lista (`.pga.pgc`); entre o gatilho e o popover; o caminho do popover que entra (M4); o vão das abas |
| `--space-2` | 8 | o vão da barra de filtros (`.ytb`); o respiro da célula abaixo de 1440; o caminho do toast e do modal que entram; o vão entre os botões do rodapé do modal |
| `--space-3` | 12 | o respiro da célula de tabela (`.tbl td`, `0 12`); o padding do botão (`.bt`); o vão da topbar; o trilho da barra de rolagem; o respiro da sidebar |
| `--space-4` | 16 | o vão entre os blocos da página (`.tcont`); o rodapé da lista a 16 do cartão; o corpo do modal entre campos; o padding do celular; o caminho do painel que empurra a lista |
| `--space-5` | 20 | o respiro da página (`.tcont`), da topbar e da barra de filtros; o padding do cartão de indicador |
| `--space-6` | 24 | o respiro lateral do modal; o toast a 24 do canto |
| `--space-8` | 32 | o polegar mínimo da barra de rolagem |
| `--space-10` | 40 | o respiro do palco de demonstração (`.scr`); o cartão do Ao vivo a 40 do fundo do mapa |
| `--space-14` | 56 | declarado, sem uso pelo nome (56 é a `--bar-h`) |

**Fora da escala, no código.** O CSS das peças, portado dos quadros, também usa 1, 2, 3, 5, 6, 7, 9, 10, 14, 15 e 22 px escritos à mão. Os que se repetem e têm papel: 2 entre os itens da sidebar (`.it + .it`) e entre opções; 6 entre o ícone e o texto do botão e do chip (`gap: 6px`); 10 entre o ícone e o texto do item da sidebar e do menu, e o padding do campo (`.in`, `0 10`); 14 no padding lateral do popover (`.ph`, `.pf`); 1 de compensação da borda (o padding de cima de 1 da topbar e da barra, e o de baixo de 1 da célula).

## A página

| Peça | Medida | Onde |
|---|---|---|
| A área de conteúdo (computador) | padding 20 (`--space-5`), 16 entre os blocos (`--space-4`) | `.tcont` (`src/ds/pecas.css:679`) |
| A área de conteúdo (celular) | padding 16 em cima e embaixo e 12 dos lados, 8 entre os blocos | `.tela.dmob .tcont` (`:712`) |
| A largura útil no computador | a janela menos 232 da sidebar, menos 40 de respiro: 1.168 em 1440 | `notas-de-construcao.md` |
| As faixas | computador a partir de 1200, tablet de 768 a 1199, celular abaixo de 768 | `faixaDe()` (`src/estado/global.jsx:9`) |
| A faixa da conferência | de 320 a 2560, nada corta, nada sobrepõe e a página não rola de lado | `02-telas/responsivo.md` |
| A célula de tabela | 12 dos lados; 8 de 1200 a 1439 e no tablet | `.tbl td` (`:337`), `src/ds/extras.css:267` a `271`, `.tela.dtab` (`:709`) |

## As medidas de caixa inteira

Toda altura e largura é a caixa inteira, com a borda dentro (`*,*::before,*::after{box-sizing:border-box}`, `src/ds/pecas.css:4`). A faixa de 56 tem 56 com a linha de baixo; a linha de tabela tem 40 com a divisória. Onde a borda come 1 do conteúdo, o padding compensa com 1 (a topbar e a barra têm `padding-top: 1px`; a célula, `padding-bottom: 1px`).

| Token | Valor | O que mede | Onde no código |
|---|---|---|---|
| `--sidebar-w` | 232 | a sidebar, com a linha da direita | `.sb-raiz` (`src/casca/casca.css:5`); a gaveta, abaixo de 1200, tem 264 (`:54`) |
| `--bar-h` | 56 | a topbar e a barra de filtros, com a linha; a faixa da logo | `.topo` (`casca.css:64`), `.sb-logo` (`:10`); a barra de filtros escreve `height:56px` (`.ytb`, `src/ds/pecas.css:564`); a folha de baixo para a 56 do topo (`src/ds/extras.css:110`) |
| `--row-h` | 40 | a linha de tabela, com a divisória | `.tbl td{height:40px}` (`:337`); a alta é 52 (`.tbl.l52`, `:796`); o cabeçalho e a linha do grupo, 36 (`:333`, `:347`) |
| `--nav-item-h` | 36 | o item da sidebar e a Empresa | a Empresa lê o token (`.sb-emp-bt`, `casca.css:21`); o item escreve `height:36px` (`.it`, `src/ds/pecas.css:664`) |
| `--control-h` | 32 | botão, campo, chip | `.bt` (`:100`), `.in` (`:153`), `.chip` (`:17`), `.search input` (`:39`) |
| `--popover-filter-w` | 340 | o popover de filtro e o Mais filtros; o teto da lista do filtro | `.pop` (`:44`), `.mf` (`:651`), a lista do campo do Mais filtros (`.lsp`, `:656`); o `max-width` do `.pop.ajusta` lê o token (`src/ds/extras.css:85`) |
| `--popover-list-min-w` | 224 | a lista do filtro, no mínimo: a largura do menu | o `min-width` do `.pop.ajusta` (`src/ds/extras.css:85`) |
| `--popover-list-search-min-w` | 280 | a lista do filtro com a busca, no mínimo, pra frase da busca caber | `.pop.ajusta:has(.pb > .search)` (`src/ds/extras.css:86`) |
| `--icon` | 16 | o ícone; 14 em chip, etiqueta e item de lista; no celular, um degrau acima | `.i16` e `.i14` (`:15` e `16`), `Icone` (`src/ds/Icone.jsx:4` a `9`) |
| `--touch` | 44 | o alvo de toque com `pointer: coarse` | o menu e o X da gaveta (`casca.css:57` e `77`); o X da folha de baixo dos Parâmetros e dos Indicadores, as abas e o cabeçalho que ordena dos Indicadores no toque (`T04.css:82`, `T11.css:27`, `51` e `130`); a regra do toque, abaixo |

Os tokens `--row-h`, `--control-h`, `--popover-filter-w` e `--icon` têm o valor que o CSS das peças usa, mas o CSS escreve o número (`height:32px`, `width:340px`); a lista do filtro lê os tokens da largura (`--popover-filter-w`, `--popover-list-min-w` e `--popover-list-search-min-w`).

### Os tamanhos de controle

| Peça | Altura | Largura | Onde |
|---|---|---|---|
| Botão | 32; pequeno 28 (`.sm`, padding 0 10); grande 40 (`.lg`, padding 0 16, texto 14) | só ícone: 32 (`.io`), 28 (`.sm.io`) | `src/ds/pecas.css:100`, `127` a `130` |
| Botão do rodapé da lista | 28, no mínimo 28 de largura, padding 0 8 | | `.bt.sm.pgn` (`:786`) |
| Campo, busca, chip, stepper | 32 | a do layout, nunca a padrão do navegador | `.in`, `.search input`, `.chip`, `.stp` |
| Campo de formulário grande | 40 | | `.fsel` (`:74`) |
| Campo de várias linhas | 88 | | `.ta` (`:170`) |
| Controles no celular | 40 (busca, Filtros, botão, só ícone de 40) | | `.msr input`, `.mfl`, `.mbt`, `.mio` (`:719` a `724`); a UC curta 40 (`src/ds/extras.css:20`) |
| Opção da lista do filtro | 36 | | `.opt` (`:49`) |
| Item de menu e item da lista de campo | 32; o de duas linhas, no mínimo 48 | menu 224; lista de campo 280 | `.mi` (`:140`), `.mn` (`:139`), `.lb` (`:176`), `.lb .li.two` (`:640`) |
| Caixa de seleção e rádio | 16 | 16 | `.ck`, `.rd` (`:200`, `:208`); o tique dentro é 12 |
| Interruptor | 18 | 32; o botão de 14 a 2 da borda | `.sw` (`:217`) |
| Alternador | 26 por opção, dentro de 2 de respiro | | `.sg` (`:237` e `238`) |
| Abas | 48 a faixa; 40 no painel | | `.tabs` (`:245`), `.ptabs` (`:255`) |
| Barra de lote | 48 | | `.bb` (`:351`) |
| Rodapé da lista | 32 | | `.tpg` (`:780`); no celular, o Mostrar mais de 40 na largura da lista (`.tpgm .bt`, `:784`) |
| Etiqueta | 22 | | `.tgx` (`:271`); a do cartão da parada, 20 (`src/ds/extras.css:362`) |
| Contagem | 18, no mínimo 18 de largura | | `.badge`, `.cnt`, `.tab .n` |
| Avatar | 32 em todo lugar (a conta da sidebar, os Parâmetros; o Log não tem avatar): a regra de 32 (`:675`) vem depois da de 28 (`:388`) e ganha; o `.av.lg` de 36 (`:389`) está declarado e nenhuma tela usa | | `.av` (`src/ds/pecas.css:676`) |
| Controles sobre o mapa | 38 (o player, o cartão Camadas recolhido); a coluna de zoom com botões de 36 (o segundo com 37, pela linha de cima) | 36 a coluna; Camadas uns 111 recolhido e 224 aberto | `.player-mapa` (`src/ds/extras.css:335`), `.camadas-mapa` (`:387`), `.gz` (`src/ds/pecas.css:398` a `399`) |

### As camadas por largura

| Peça | Largura | Onde |
|---|---|---|
| Popover de filtro e Mais filtros | 340 | `.pop` (`src/ds/pecas.css:44`) |
| Lista do filtro | a do que ela mostra: de 224 a 340, e de 280 com a busca; nunca mais estreita que o chip ou o campo que a abre, e travada enquanto aberta | `.pop.ajusta` (`src/ds/extras.css:85` e `86`), `Ancorado` (`src/ds/Ancorado.jsx:30`) |
| Menu | 224; o da conta, 216 | `.mn` (`:139`), `.menu-conta` (`src/casca/casca.css:49`) |
| Lista de escolha de campo | 280; a da Empresa mostra 7 linhas e meia (até 330) e rola | `.lb` (`:176`), `.sb-emp-pop .pb` (`casca.css:87`) |
| Calendário | colunas de 40, dia de 32; os atalhos numa coluna de 160; o mês em 280 | `.cal` (`:59`), `.d` (`:61`), `.cal-atalhos` e `.cal-meses` (`src/ds/extras.css:58` e `61`) |
| Dica | até 260 | `.dica` (`extras.css:124`) |
| Toast | 360; no celular, a 15 dos lados | `.toast-pilha` (`extras.css:118` e `121`) |
| Modal | 440 (`sm`), 720 (`md`), 1040 (`lg`); no celular, a tela cheia | `.md-sm`, `.md-md`, `.md-lg`, `.md.fs` (`extras.css:104` a `107`) |
| Painel lateral | 400, no máximo 100% | `.painel-lado` (`extras.css:109`) |
| Folha de baixo | a largura da tela; no máximo a altura menos 56 | `.folha-raiz .msh` (`extras.css:110`) |
| Gaveta | 264 | `.gaveta` (`src/casca/casca.css:54`) |

### A camada ancorada

O popover, o menu, a lista e o calendário nascem do gatilho, 4 abaixo (`VAO = 4`), e vão até 24 do fim da janela (`MARGEM = 24`); passou disso, rolam por dentro, com no mínimo 120 de altura. Abrem em cima quando não cabem embaixo e o espaço de cima é maior; a camada que prefere abrir em cima (`preferir="cima"`, o menu da conta) abre em cima quando cabem lá a altura dela ou 200. Começam na borda esquerda do gatilho, ou na direita com `alinha="fim"`; passando da direita da janela, alinham pela direita do gatilho, sempre a no mínimo 8 das bordas (`src/ds/Ancorado.jsx:12` a `44`). A posição se refaz quando a janela muda de tamanho ou qualquer área rola (`:37` e `38`). A dica fica 6 acima do alvo, centrada nele, ou 6 abaixo se não couber em cima, a no mínimo 8 da borda da janela (`src/ds/Dica.jsx:50` a `55`).

### A sidebar em números

Tudo na linha de 22: os 12 de respiro e os 10 de recuo do item (`src/ds/pecas.css:662` a `673`, `src/casca/casca.css`).

| Peça | Medida |
|---|---|
| A coluna | 232, com a linha da direita (`--sidebar-w`); abaixo de 1200, a gaveta de 264 por cima, com o véu |
| A faixa da logo | 56 (`--bar-h`), com padding 1 em cima e 1 à esquerda pra a logo de 88 ficar no pixel inteiro |
| O rótulo do grupo | eyebrow, padding 14 22 6 |
| O item | 36 de altura, `calc(100% - 24px)` de largura, margem 0 12, padding 0 8 0 10, 10 entre o ícone e o texto, raio `--radius-sm`; 2 entre os itens do mesmo grupo |
| O item escolhido | o fundo `--primary-soft`, o texto e o ícone em `--primary`, peso 500, e a barrinha de 2 × 20 em `--primary` na beira da coluna (`::before` com left −12, top e bottom 8) |
| A Empresa | 36, padding 0 7 0 9, borda `--border`, raio `--radius-md` |
| A conta | a faixa de 68 com a linha de cima; o botão de 48; o avatar de 32 |

## O alvo de toque

Com `pointer: coarse`, todo tocável chega a 44 sem mudar o desenho (`src/ds/extras.css:233` a `263`). A área passa da caixa por um pseudo-elemento livre da peça e cresce só pro lado livre; encostar no vizinho é o limite. As medidas saem da altura da peça e contam da borda pra dentro, então a peça com borda cresce a mais o que a borda come.

| Peça | Como cresce |
|---|---|
| Botão (32), botão da barra, campo que abre | 7 em cima e embaixo (`::before`) |
| Botão pequeno (28) | 9 em cima e embaixo; só ícone pequeno e número da página, 9 dos lados |
| Botão só ícone (32) | 7 dos lados |
| Item de menu, item da lista, opção, Filtros do celular | 6 em cima e embaixo |
| Opção do alternador (26) | 9 em cima e embaixo |
| Rótulo do chip | 7 em cima e embaixo (`::after`) |
| X do chip | 15 em cima e embaixo e 10 dos lados |
| Cabeçalho que ordena | 14 em cima e embaixo e 6 dos lados; preso no topo, 9 em cima e 19 embaixo |
| Caixa de seleção e rádio (16) | 15,5 pra todo lado |
| Interruptor (32 × 18) | 12 em cima e embaixo e 4 dos lados |
| Item da sidebar (36) | 4 em cima e embaixo |
| Botão de zoom (36) | 4 pra todo lado |
| Link e campo do Mais filtros | 14 em cima e embaixo |
| Menu e X da gaveta | já têm 44 (`--touch`) |

Pra o alvo da borda da tabela não ser cortado, o cartão recorta com folga de 8 no toque (`overflow: clip; overflow-clip-margin: var(--space-2)`), e as células do canto acompanham o raio de dentro (`calc(var(--radius-md) - 1px)`) (`extras.css:256` a `262`).

## Os raios

Seis raios (`tokens.css:146` a `151`). Peça maior, raio maior; o que está dentro de outra peça usa um raio menor que a de fora.

| Token | Valor | Onde vai |
|---|---|---|
| `--radius-xs` | 4 | caixa de seleção (`.ck`, `.cb`), a opção do alternador e a marca que desliza (`.sg button`, `.sg-marca`), esqueleto (`.sk`), o X dentro do campo (`.in .fx`), o anel do texto cortado em foco |
| `--radius-sm` | 6 | botão (`.bt`, `.btn`), campo (`.in`, `.search input`), chip (`.chip`), opção e item de menu (`.opt`, `.mi`, `.lb .li`), item da sidebar (`.it`), dica (`.dica`), o fundo da aba com o mouse, o stepper, o alternador por fora |
| `--radius-md` | 8 | cartão (`.tw`, `.kp`, `.rc`), popover (`.pop`), menu (`.mn`), lista de campo (`.lb`), toast (`.ts`), aviso (`.bn`), barra de filtros solta (`.ytb`), o mapa dentro da página (`.map`), a Empresa da sidebar |
| `--radius-lg` | 10 | vidro sobre o mapa (`.gl`), cartão preso no mapa (`.cartao-mapa`), formulário sobre o mapa (`.mform`) |
| `--radius-xl` | 14 | modal (`.md`) |
| `--radius-full` | 9999 | avatar, contagem e badge, etiqueta (`.tgx`), rádio, interruptor e o botão dele, bolinha de status, polegar da barra de rolagem, trilho de progresso, a pílula sobre o mapa (`.mh2`) |

Raios escritos à mão no código: a folha de baixo do celular, `16px 16px 0 0` (`.msh`, `src/ds/pecas.css:746`; e as folhas do Ao vivo e do Controle de passagem, `T05.css:104`, `T07.css:67`); o traço da aba aberta, `2px 2px 0 0` (`.tab.on::after`, `src/ds/pecas.css:252`, e `.tabs-traco`, `src/ds/extras.css:166`); o começo e o fim do período no calendário, `6px 0 0 6px` e `0 6px 6px 0` (`src/ds/pecas.css:66` e `67`); a barrinha da linha escolhida na árvore, `0 3px 3px 0` (`.trow.on::before`, `.trow2.on::before`, `:408` e `489`); o cabeçalho e o rodapé do modal que deixa a lista passar, `14px 14px 0 0` e `0 0 14px 14px` (`.md.ov`, `:686` e `687`); o balão da prévia da mensagem, `2px 10px 10px 10px` (`.ywb`, `:610`); o realce do valor que entra na prévia da mensagem, `3px` (`.yv`, `:617`); o traço do meio da caixa em parte e a marca sobre a barra da Operação dos Indicadores, `1px` (`.ck.pt::after`, `.efk`, `:203` e `517`). O mapa sangrado (borda a borda, ou a tela cheia do celular) fica sem raio e sem borda.

**O que o código faz diferente.** A nota do `--radius-full` diz "chip, avatar"; o chip de filtro usa `--radius-sm` (6) (`.chip`, `src/ds/pecas.css:17`).

## A borda

| Borda | Onde |
|---|---|
| 1 sólida em `--border` | o contorno de cartão, popover, menu, modal, toast; a divisória de linha, de cabeçalho e de seção; a linha de baixo da topbar e da barra; a linha da direita da sidebar |
| 1 sólida em `--input` | o contorno de campo, busca e stepper |
| 1,5 sólida em `--input` | a caixa de seleção e o rádio (`.ck`, `.rd`, `.cb`) |
| 1,5 sólida | o círculo da etapa (`.stx i`, em `--border-strong`), o número de parada da lista (`.nb`, em `--input`) |
| 2 sólida | o anel do número da parada (`.sq .n`, `.parada-num`) |
| tracejada | o chip Mais filtros vazio (`.chip.more`, 1 em `--border-strong`); a área de soltar arquivo (`.dz`, 1,5 em `--border-strong`); o lugar de soltar da lista arrastável (`.sqh`, 1,5 em `--primary`) |
| 3 à esquerda | o aviso de barra lateral (`.bn.sb`), na cor do status |
| 1 por cima do mapa | o mapa com canto leva a borda do cartão desenhada por cima dos pinos, sem mexer no tamanho (`.mapa-borda`, `inset: 0`, `border-radius: inherit`, `src/ds/extras.css:207`), e o mapa ganha `isolation: isolate` pra essa borda não passar por cima do véu nem do modal (`src/ds/pecas.css:791`) |

O foco do teclado não é borda: é o contorno de 2 com folga de 2 (`--focus-ring` e `--focus-offset`). O campo em foco troca a borda pra `--primary` e ganha o halo de 3 em `--focus-glow` (`box-shadow: 0 0 0 3px`, `:819`). O escolhido de cartão e de opção ganha um contorno de dentro de 1 em `--primary` (`box-shadow: inset 0 0 0 1px`, `.rc.on`, `.oc.on`, `.kp.cl.on`).

## A sombra só no que flutua

Seis sombras (`tokens.css:153` a `158`). Cartão e tabela são planos (lei V7). No claro, a cor da sombra é o `--foreground` com 28% da opacidade do escuro.

| Token | Valor no escuro | Valor no claro | Onde |
|---|---|---|---|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.35)` | `0 1px 2px rgba(37,26,43,0.1)` | o vidro e o controle sobre o mapa (`.gl`) |
| `--shadow-md` | `0 4px 12px rgba(0,0,0,0.45), 0 1px 3px rgba(0,0,0,0.35)` | `0 4px 12px rgba(37,26,43,0.13), 0 1px 3px rgba(37,26,43,0.1)` | popover, menu, lista de campo, dica, toast, cartão preso no mapa, formulário sobre o mapa |
| `--shadow-lg` | `0 12px 32px rgba(0,0,0,0.6), 0 4px 8px rgba(0,0,0,0.4)` | `0 12px 32px rgba(37,26,43,0.17), 0 4px 8px rgba(37,26,43,0.11)` | modal (`.md`) e gaveta (`.gaveta`) |
| `--shadow-lift` | `0 8px 20px rgba(0,0,0,0.5), 0 2px 4px rgba(0,0,0,0.35)` | `0 8px 20px rgba(37,26,43,0.14), 0 2px 4px rgba(37,26,43,0.1)` | a linha arrastada da sequência (`.sq.lift`) |
| `--shadow-sheet` | `0 -8px 24px rgba(0,0,0,0.5)` | `0 -8px 24px rgba(37,26,43,0.14)` | a folha de baixo do celular (`.msh`) |
| `--shadow-side` | `-12px 0 32px rgba(0,0,0,0.5)` | `-12px 0 32px rgba(37,26,43,0.14)` | o painel lateral (`.painel-lado`) |

Nenhuma peça cria sombra de elevação fora desses seis tokens; o cartão não cresce nem levanta com o mouse. O que o código desenha com `box-shadow` fora deles é contorno, não elevação: o halo de 3 do campo em foco (`0 0 0 3px var(--focus-glow)`, `src/ds/extras.css`) e o anel de 3 do número da próxima parada (`0 0 0 3px var(--primary-soft)`, `src/ds/extras.css`), o aro de 3 em `--surface` do ponto da linha do tempo (`.tle .ax i`, `src/ds/pecas.css:385`) e os contornos `inset` de 1. A atribuição do mapa leva um halo de texto, `text-shadow: 0 0 3px var(--map-water)` (`src/ds/extras.css:208`).

## O vidro

Só na camada que flutua sobre o mapa (V7). É a classe `.gl` (`src/ds/pecas.css:397`), sólida (C-228), como os controles do Google Maps: fundo `--glass-bg` (o `--surface`, o branco no mapa), sem desfoque (`--glass-blur` em 0, lido em `src/ds/extras.css:224`), borda de 1 em `--glass-brd`, raio `--radius-lg` (10) e a sombra `--shadow-sm`, a elevação 1 do Google. Dentro do vidro, o divisor é `--glass-divider` (a linha de 1 × 16 entre os botões do player, `.player-sep`).

Usam o vidro: o cartão Camadas, o Mapa | Satélite, o zoom e o botão do mapa (`src/mapa/ControlesDoMapa.jsx:31`, `48`, `67` e `84`), o player (`src/mapa/BarraDoPlayer.jsx:34`), a legenda, a contagem, o painel do CD, o aviso `Carregando posições`, a faixa e os botões do desenho da área (`src/telas/T01-areas/T01.jsx:271`, `pecas/Passo1.jsx:177`), o botão `Incluir local no mapa` das Rotas (`src/telas/T02-rotas/MapaDaRota.jsx:237`). Fora do mapa, só as setas do modal de Fotos (veja abaixo).

## As camadas em z

Os valores do código, de baixo pra cima. O z só vale entre irmãos do mesmo contexto: o mapa com canto isola o dele (`isolation: isolate`), e as camadas que cobrem a tela moram em raízes `position: fixed` no fim do documento.

| z | O que | Onde |
|---|---|---|
| −1 | o fundo da aba com o mouse ou com o cursor do teclado, atrás do texto | `.tab.hv::before` e `.tab:hover::before` (`src/ds/pecas.css:254` e `829`) |
| 1 | o cabeçalho de tabela preso; a linha do grupo presa (Áreas); a opção do alternador por cima da marca que desliza | `.tbl.cab-preso thead th` (`src/ds/extras.css:142`), `.sg-desliza > button` (`:171`) |
| 2 | a primeira coluna presa da tabela que rola de lado; a linha da UO presa na árvore do Ao vivo | `.tw-de-lado … :first-child` (`extras.css:272`) |
| 3 | o degradê da borda da tabela que rola; os botões e avisos sobre o mapa do desenho da área | telas (`T03.css:35`, `T01.css:140`) |
| 4 | a lista do campo dentro do Mais filtros; o painel de detalhe por cima do conteúdo (`.drw`) | `.lsp` (`src/ds/pecas.css:657`), `.drw` (`:689`) |
| 5 | o véu de dentro da tela | `.veil` (`:681`) |
| 6 | o popover posicionado dentro da tela; a folha de baixo de dentro da tela | `.cpop` (`:700`), `.msh` (`:745`) |
| 7 | o cartão e a folha do Ao vivo e do Controle de passagem no celular | telas (`T05.css:104`, `T07.css:67`) |
| 20 | o cartão preso no mapa da Gestão de viagens; a folha do Replay | telas (`T08.css:194`, `T06.css:119`) |
| 50 | a borda do mapa, por cima dos pinos | `.mapa-borda` (`extras.css:207`) |
| 60 · 61 | o véu da gaveta · a gaveta | `src/casca/casca.css:53` e `54` |
| 90 | o Replay em tela cheia | `T06.css:10` e `116` |
| 100 | as raízes do modal, do painel lateral e da folha de baixo | `.modal-raiz`, `.painel-raiz`, `.folha-raiz` (`extras.css:99`) |
| 150 | a camada ancorada: popover, menu, lista, calendário (por cima do modal, quando abre de dentro dele); os menus que as telas posicionam sozinhas usam o mesmo 150 | `Ancorado` (`src/ds/Ancorado.jsx:90`); `T02-rotas/Roteirizacao.jsx:108`, `T08-gestao-de-viagens/pecas/Menu.jsx:101`, `T11-indicadores-operacionais/pecas.jsx:145` |
| 200 | a dica | `Dica` (`src/ds/Dica.jsx:61`) |
| 300 | a pilha de toasts | `.toast-pilha` (`extras.css:118`) |

O palco do protótipo fica acima de tudo (de 2147483000 a 2147483600, `src/palco/palco.css`), fora do produto (lei P9).

## O que fazer e o que não fazer

| Faça | Não faça |
|---|---|
| Use os passos de 4 da escala (`--space-*`) | Inventar 18, 28 ou 36 de respiro |
| Meça a caixa inteira, com a borda dentro | Somar a borda por fora e ver a linha crescer 1 px |
| Use 32 pro controle, 40 pra linha, 56 pra faixa | Misturar alturas de controle numa mesma barra |
| Deixe o alvo de toque crescer por pseudo-elemento, só pro lado livre | Aumentar o desenho da peça no celular pra dar 44 |
| Ponha raio pelo tamanho: 4 dentro, 6 no controle, 8 no cartão, 10 no vidro, 14 no modal | Pôr o raio do cartão num botão |
| Ponha sombra só no que flutua, com um dos seis tokens | Dar sombra a cartão ou tabela |
| Use o vidro só sobre o mapa | Usar vidro em cartão de página |
| Ponha camada que cobre a tela na raiz fixa dela (100, 150, 200, 300) | Subir o z de uma peça da tela pra passar por cima do modal |

## O que o código faz diferente da documentação

- Os tokens de medida `--row-h`, `--control-h`, `--popover-filter-w`, `--icon` e `--space-14` não são lidos pelo nome: o CSS das peças escreve o valor. O `--bar-h` e o `--nav-item-h` são lidos na casca, mas a barra de filtros escreve `56px` (`.ytb`) e o item da sidebar escreve `36px` (`.it`).
- O `.av` tem duas regras de mesmo peso (28 em `src/ds/pecas.css:389` e 32 em `:675`): vale a de 32, e o `.av.lg` de 36 não tem uso.
- O chip usa `--radius-sm` (6), e a nota do `--radius-full` diz "chip, avatar".
- A folha de baixo tem raio de 16 escrito à mão, fora da escala de raios.
- O vidro aparece em cima de foto, nas setas do modal de Fotos da Gestão de viagens (`src/telas/T08-gestao-de-viagens/pecas/Fotos.jsx:90` e `91`).
