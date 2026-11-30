A lista de escolha do M2: a única com o fundo da seleção e o tique, a múltipla com a caixa no fim e a múltipla com limite, com a busca, o Selecionar todos e o rodapé que conta.

## Quando usar

Toda escolha de uma lista é esta peça (`Lista.jsx:17`). Ela não abre sozinha: mora dentro de uma camada `.pop` (o `Ancorado`) e quem abre é o gatilho. Os lugares:

| Gatilho | Onde | Tipo |
|---|---|---|
| O `Chip` da `Toolbar`, o Mais filtros e a folha de Filtros do celular | `Filtros.jsx:122` (`ConteudoDoFiltro`; aberto em `136`, `175` e `386`) | única (UC, UO e as de lista única), múltipla e múltipla com limite |
| O `ConteudoDoFiltro` fora da barra | `T05-ao-vivo/Painel.jsx:24`, `T07-controle-de-passagem/T07.jsx:148`, `T01-areas/pecas/Passo2.jsx:56` | a do filtro |
| O `CampoEscolha` dos formulários | `Campos.jsx:239` | única, múltipla e múltipla com limite, sem título |
| A Empresa da sidebar | `Casca.jsx:61` | única, com busca, sem rodapé |
| A UO do painel do CD (Ao vivo) | `T05-ao-vivo/pecas/PainelDoCd.jsx:29` | única, sem rodapé |
| A Severidade da Nova área | `T01-areas/pecas/Campos.jsx:52` | única, sem rodapé |
| Os campos dos passos das Rotas | `T02-rotas/Passos.jsx:29` | única, sem rodapé |
| As `UOs no app` dos Parâmetros | `T04-parametros/modais.jsx:424` | múltipla |

- **Use a única** quando um valor só vale (a UO, o motivo, a severidade). Escolher filtra e fecha.
- **Use a múltipla** quando a linha entra se o valor dela está entre os marcados (o status, a tratativa, o módulo). Cada caixa vale na hora e a lista fica aberta.
- **Use a múltipla com limite** quando a tela tem teto (o Ativo da T07, T09 e T10: `limite: 20`).
- **Não use** pra data e período (`CalendarioPeriodo` e o calendário do dia), pra ações (o menu `.mn`) nem pra duas ou três vistas (`Alternador`).
- **Não use a lista presa no campo do Replay** como modelo: os campos Ativo e Rota da T06 têm a lista deles (`ListaPresa`, `T06-replay/pecas/Campos.jsx:69`), no desenho dos quadros da T06.

## Anatomia

```
┌ .pop.ajusta (224 a 340, surface, radius-md, shadow-md) ───────┐
│ Ativo                                         2 de 20         │ <- .ph: o título e, com limite, o contador
│ ┌ .search ─────────────────────────────────────────────┐      │
│ │ ⌕ Buscar código, placa ou funcionário                │      │ <- a busca (mais de 7 opções, ou comBusca)
│ └──────────────────────────────────────────────────────┘      │
│ Selecionar todos                                      [-]     │ <- .opt.opt-todos (só na múltipla), com o traço embaixo
│ V-014 | MOB-4C21 | VUC 3/4 - 2022                     [✓]     │ <- .opt (36): o texto e, no fim, a caixa .cb (P5)
│ V-031 | MOB-2E55 | Toco - 2021                        [✓]     │
│ V-008 | MOB-9B13 | VUC 3/4 - 2022                     [ ]     │ <- .pb: rola por dentro (.rola.so-y)
├───────────────────────────────────────────────────────────────┤
│ 2 selecionados                                     Limpar     │ <- .pf: a conta e o Limpar, só com o que contar
└───────────────────────────────────────────────────────────────┘
```

| Parte | Classe | Medida (do CSS) |
|---|---|---|
| A camada | `.pop` (do `Ancorado`); no filtro, `.pop.ajusta` | no filtro, a largura do que a lista mostra: de 224 (`--popover-list-min-w`, a largura do menu) a 340 (`--popover-filter-w`), e de 280 com a busca (`--popover-list-search-min-w`), nunca mais estreita que o chip ou o campo que a abre; medida ao abrir e travada enquanto aberta, com a barra de 12 somada uma vez se a lista rola (`extras.css:85` e `86`, `Ancorado.jsx:18` a `22` e `50` a `56`). Fora do filtro, a largura que quem abre passa (a do campo, com 280 no mínimo, no `CampoEscolha`, `Campos.jsx:238`; 280 na Empresa), e 340 sem nenhuma. `surface`, borda 1 `border`, `radius-md` (8), `shadow-md`, coluna flex, `overflow: hidden` (`pecas.css:44`); a altura máxima vem do `Ancorado` (até 24 do fim da janela) |
| O título | `.ph` | respiro 12 14 0; 12/16, 600, `muted-foreground`; o contador do limite à direita, tabular, em `foreground` (`pecas.css:45`, `Lista.jsx:95`) |
| O corpo | `.pb.rola.so-y`, `role="listbox"` | respiro 10 8 8, vão de 2 entre as linhas (`pecas.css:46`); dentro da `.pop`, `flex: 1 1 auto` e `min-height: 0`, e as linhas não encolhem: a lista rola (`extras.css:82` e `92`) |
| A busca | `label.search` | 6 de recuo dos lados e embaixo (`pecas.css:47`); o campo de 32, ícone `Search` 16 a 10 da esquerda, texto a 34, borda `input`, `radius-sm`, 13 px; em foco, a borda `primary` e o halo de 3 em `focus-glow` (`extras.css:96`) |
| A linha | `.opt`, `role="option"` | 36 de altura, 0 10 de respiro, vão 10, `radius-sm`, 13 px; o texto numa linha só, com reticências (`pecas.css:49` e `50`) |
| O escolhido (única) | `.opt.sel` | fundo `primary-soft`, texto `primary-soft-fg`, 500; o `Check` 16 no fim, na mesma cor (`pecas.css:53`) |
| A caixa (múltipla) | `.cb` | 16, borda 1,5 `input`, `radius-xs`; marcada `.cb.on` em `primary` com o `Check` 14 em `primary-foreground`; em parte `.cb.pt` com o `Minus` 14; apagada `.cb.dis`, borda `border` (`pecas.css:56` a `58`, `extras.css:319`) |
| O sinal | `span` de 8 | a bolinha de 8, `radius-full`, na cor da opção (`sinal`), 8 (`--space-2`) antes do texto (`Lista.jsx:117` e `118`) |
| O Selecionar todos | `.opt.opt-todos` | 500; o traço de 1 em `border` embaixo, de 10 a 10 das beiras, com `bottom` de menos a metade de `--space-1` menos 1 (-3); até a primeira opção, 4 (`margin-bottom: var(--space-1)`) mais o vão de 2 do `.pb` (`extras.css:315` e `316`) |
| A linha apagada | `.opt.dis` | texto `subtle-foreground`, cursor normal e sem o fundo do mouse em cima (`pecas.css:55`, `extras.css:77`) |
| O vazio da busca | `.opt.dis.vazio-busca` | a linha apagada que quebra: altura mínima de 36 e 8 em cima e embaixo, a frase em quantas linhas precisar, na largura da lista (`extras.css:80` e `81`) |
| O rodapé | `.pf` | respiro 8 14, borda de cima `border`, 12/16 `muted-foreground`, tabular (`pecas.css:48`); o Limpar é `button.btn.gh` de 28 de altura e 0 8 de respiro (`Lista.jsx:132`); sem o que contar, `.pf.vazio` sai (`display: none`), menos na lista aberta pra cima (`.para-cima`), que guarda o lugar dele (`extras.css:89` e `90`) |

## Props

Da assinatura em `Lista.jsx:17`.

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `titulo` | texto ou `null` | nenhum | o `.ph` no alto e o `aria-label` do `listbox`; a base do texto da busca. Sem título, sem `.ph` e sem o contador |
| `tipo` | `'unica'`, `'multipla'`, `'limite'` | `'unica'` | a forma da lista |
| `opcoes` | lista de opções | nenhum | as linhas, na ordem do cadastro |
| `valor` | valor ou `null` (única); lista (múltipla e limite) | nenhum | o que está marcado |
| `aoMudar` | `(valor)` | nenhum | a cada escolha, caixa, Selecionar todos e Limpar |
| `aoFechar` | função | nenhum | fecha a camada: a única chama ao escolher; o Limpar chama sempre |
| `limite` | número | nenhum | o teto da múltipla com limite |
| `contadorBase` | número | `0` | soma no contador o que já foi escolhido fora da lista |
| `rotuloLimite` | texto | `limite atingido · tire um pra trocar` | o rodapé no teto |
| `buscaPlaceholder` | texto | `Buscar ` e o título em minúscula; sem título, `Buscar` | o texto da busca e o nome dela; sem ele, o `aria-label` é `Buscar ` e o título como veio (sem minúscula), ou `Buscar` sem título (`Lista.jsx:99`) |
| `comBusca` | booleano | `false` | liga a busca mesmo com 7 opções ou menos |
| `selecionarTodos` | booleano | múltipla com 2 ou mais opções ligadas | força (ou tira) o Selecionar todos; o filtro passa o `selecionarTodos` dele (`Filtros.jsx:123`) |
| `semRodape` | booleano | `false` | tira o rodapé |
| `semResultado` | texto | nenhum | a frase que segue o vazio da busca |

### A opção

| Campo | O que faz |
|---|---|
| `valor` | o que vai pro `aoMudar`; a chave da linha |
| `rotulo` | o texto da linha |
| `busca` | texto a mais que a busca procura, sem aparecer (a matrícula de quem dirige o ativo, o código da empresa) |
| `sinal` | uma cor: a bolinha de 8 antes do texto; com `sinal`, o `tabular` não vale (`Lista.jsx:117`) |
| `tabular` | o número tabular no texto (a matrícula, V6) |
| `dica` | o `title` da linha |
| `desligada` | a linha apagada, que não se escolhe e fica fora do Selecionar todos |

Os campos `chip`, `curto` e `exemplo` são do `Chip` e do filtro (`Filtros.jsx`), não da lista.

## As regras, uma por uma

1. **A busca aparece com mais de 7 opções**, ou com `comBusca` (`Lista.jsx:19`). Os filtros ligam o `comBusca` sempre na UC e na UO (pelo tipo) e nas listas de cadastro, pelo começo do rótulo: `UC`, `UO`, `Rota`, `Rotas`, `Ativo`, `Ativos`, `Funcionário`, `Funcionários`, `Usuário`, `Usuários`, `Área`, `Áreas`, `Veículo`, `Veículos`, `Regional`, `Local`, `Modelo` (`Filtros.jsx:97` e `103`). O filtro que traz `busca` decide sozinho (`f.busca ?? ...`). O texto da busca é o `buscaPlaceholder` do filtro; sem ele, `Buscar unidade de controle` na UC e `Buscar unidade organizacional` na UO (`Filtros.jsx:104`).
2. **A busca procura no `rotulo` e no `busca`** da opção, enquanto se digita, sem diferenciar maiúscula nem acento, por trecho (`bate` e `normaliza`, `formatos.js:85` e `86`). Cada letra digitada leva o cursor do teclado pra primeira linha achada.
3. **Os marcados vêm primeiro ao abrir**, só na múltipla e na múltipla com limite, e só com busca (`Lista.jsx:26`: `temBusca && tipo !== 'unica'`). A ordem é tirada uma vez, quando a lista monta, e fica parada enquanto ela está aberta: marcar e desmarcar não mudam nada de lugar. Na única e na lista sem busca, a ordem é a das `opcoes`.
4. **O Selecionar todos** abre no alto da múltipla com 2 ou mais opções ligadas (`Lista.jsx:21`), e só aparece quando o que está à vista tem 2 ou mais (`Lista.jsx:101`). Tem três estados: nenhum (caixa vazia), parte (`.cb.pt`, com o traço) e todos (`.cb.on`, com o tique). No nenhum e no parte, marca tudo o que está à vista; no todos, desmarca o que está à vista (`Lista.jsx:81` a `84`). Com texto na busca, vira `Selecionar os N encontrados` e vale só pro que ela achou. As opções `desligada` ficam fora da conta e da marca. A múltipla com limite não tem (a menos que a tela passe `selecionarTodos`).
5. **A única escolhe e fecha** (`Lista.jsx:54`). A múltipla marca e desmarca, e a lista fica aberta (`Lista.jsx:55` a `57`). A linha `desligada` não faz nada.
6. **O limite**: a conta é `contadorBase` mais os marcados; no teto (`total >= limite`), as linhas sem marca apagam (`.dis`, `aria-disabled`) e não se marcam; as marcadas continuam desmarcáveis; o rodapé diz `limite atingido · tire um pra trocar` em `warning-fg` (`Lista.jsx:31`, `32`, `112` e `130`). Com título, o `.ph` mostra `2 de 20`.
7. **O rodapé** (`Lista.jsx:86` a `90` e `126` a `135`):
   - na única, não tem texto e só aparece com valor, pro Limpar;
   - na múltipla, conta: `1 selecionado`, `2 selecionados`, e só aparece com o que contar (o que está marcado, ou o limite atingido); sem nada marcado, a lista fica sem ele (`.pf.vazio`);
   - aberta pra cima, a lista guarda o lugar do rodapé, vazio, com o Limpar escondido (`visibility: hidden`, fora do Tab e do leitor de tela), pra nada subir quando a primeira caixa marca: com a lista aberta, nada muda de lugar (`extras.css:89` e `90`);
   - o Limpar esvazia (`null` na única, `[]` na múltipla) **e fecha** a lista;
   - `semRodape` tira tudo (a Empresa, o painel do CD, o `CampoEscolha` único).
8. **O vazio da busca** é uma linha apagada, `role="presentation"`: `Nenhum resultado com “MOB-0000”.`, seguido do `semResultado` quando a tela passa (`Lista.jsx:109`). Os filtros passam `Confira o código, a placa ou o modelo.` nas listas de ativo e veículo e `Confira a matrícula ou o nome.` nas de funcionário e motorista (`Filtros.jsx:120`); nas outras, só a primeira frase. A frase quebra a linha em vez de cortar (`.vazio-busca`), na largura que a lista tinha ao abrir: a lista não estreita nem alarga enquanto se digita.
9. **A rolagem é por dentro**: o `.pb` rola, o título e o rodapé ficam (P11), com a barra à vista no computador (P12, `app.css:22`). A altura vem da camada: o `Ancorado` vai até 24 do fim da janela; a lista da Empresa para em 330 (`casca.css:87`).

## Estados

| Estado | Como fica |
|---|---|
| Repouso | a linha sem fundo, texto `foreground` |
| Hover | fundo `surface-muted`; no escolhido, o fundo continua `primary-soft` (`pecas.css:806`, só com `hover: hover`); o mouse em cima também leva o cursor do teclado pra linha (`Lista.jsx:116`). A linha apagada não acende (`extras.css:77`), mas o cursor do teclado vai pra ela do mesmo jeito |
| Escolhido (única) | `.opt.sel`: fundo `primary-soft`, texto e tique em `primary-soft-fg`, 500 |
| Marcado (múltipla) | a caixa cheia em `primary`, com o tique |
| Em parte (Selecionar todos) | a caixa cheia em `primary`, com o traço |
| Foco do teclado | `.opt.kb` é a linha do cursor; com foco vindo do teclado, o anel `--focus-ring` 2 px para dentro (`outline-offset: -2px`, `extras.css:78`); aberta com o mouse, nada aparece (P16) |
| Apagado | `.opt.dis`: texto `subtle-foreground`; a caixa com a borda `border` |
| Vazio da busca | a linha apagada com `Nenhum resultado com “…”.`, que quebra a linha |
| No limite | as livres apagadas e o rodapé em `warning-fg` |

## Teclado e leitor de tela

O teclado vive no `listbox` (`Lista.jsx:60` a `76`).

| Tecla | O que faz |
|---|---|
| Seta pra baixo e pra cima | anda uma linha, sem dar a volta, e leva o foco junto; a lista rola o mínimo, só por dentro (`Lista.jsx:43` a `50`) |
| Home e End | a primeira e a última linha (também com o foco na busca: não movem o cursor do texto) |
| Enter | escolhe a linha do cursor (também com o foco na busca) |
| Espaço | escolhe a linha do cursor (na busca, é espaço) |
| Uma letra, com busca | vai pra busca, com a letra, e o cursor volta pra primeira linha |
| Uma letra, sem busca | pula pra próxima linha que começa com ela, dá a volta e pula as apagadas, como o select do navegador |
| Enter e Espaço no Selecionar todos | alternam os três estados |
| Esc | fecha a camada (o `Ancorado`) |

- **Ao abrir, o cursor começa no escolhido** da única (`Lista.jsx:34` a `38`), à vista; na múltipla, na primeira linha.
- **O foco não vai pra busca** ao abrir: a busca não abre selecionada (`Ancorado.jsx:71` a `84`). O foco do documento vai pro cursor do teclado (`.kb`), e os dois abrem na mesma linha (medido): na única, a escolhida (ou a primeira); na múltipla, a primeira marcada (ou a primeira), como no padrão de lista do WAI-ARIA (`Lista.jsx:33-38`). O `Selecionar todos` fica fora das setas: tem `tabIndex 0` sempre, e se chega nele com Shift+Tab.
- **As setas não chegam no Selecionar todos**: o cursor vai de 0 ao fim das opções; ele se alcança pelo Tab e pelo mouse. Na múltipla, a primeira seta pra baixo depois de abrir vai pra segunda opção (medido).
- **O leitor de tela**: `role="listbox"` com o nome do título e `aria-multiselectable` na múltipla; cada linha `role="option"` com `aria-selected` e `aria-disabled`; o Selecionar todos com `aria-checked` (`mixed` na parte). A linha do cursor tem `tabIndex 0`; as outras, `-1`.
- **A tela não ensina tecla** (P15): o rodapé só conta.

## Toque e celular

- **Cada linha chega a 48 no toque** (36 mais 6 de cada lado, `extras.css:239`), sem mudar o desenho.
- **No celular, os filtros vão pra folha de Filtros**, que abre esta lista dentro dela; o `CampoEscolha` abre a mesma camada ancorada em toda largura.
- **Sem hover no toque**: o fundo do hover só existe com `@media (hover: hover)`; o escolhido já se acha pelo fundo da seleção.

## Movimento

- **A camada**: entra em `--dur-base` andando 4 (`--space-1`) na direção em que abre e sai em `--dur-fast`, só apagando (`app.css:66` a `71`; M3, M4, M5).
- **A linha**: o fundo e a cor trocam em `--dur-fast` (`app.css:54` a `58`).
- **As linhas entram juntas**, nada em fila (M6). Marcar, desmarcar, buscar e o Selecionar todos trocam no lugar.

## Texto

- **O título** é o nome do recorte, por extenso na UC e na UO: `Unidade organizacional`, `Tratativa`, `Ativo`, `Funcionário`, `Empresa`.
- **A opção** tem o texto da célula da coluna que ela filtra (P3): pessoa `20418 - Anderson Ribeiro`, ativo `V-014 | MOB-4C21 | VUC 3/4 - 2022`, UO `CD Barreiro`, tratativa `Não tratado`.
- **A busca** diz onde procura: `Buscar unidade de controle`, `Buscar unidade organizacional`, `Buscar código, placa ou funcionário`, `Buscar código ou placa`, `Buscar nome ou matrícula`, `Buscar empresa`.
- **O rodapé** só conta: `1 selecionado`, `2 selecionados`, `limite atingido · tire um pra trocar`. Nunca uma tecla (P15).
- **O vazio** diz o que não achou, entre aspas curvas, com ponto: `Nenhum resultado com “MOB-0000”. Confira o código, a placa ou o modelo.`

## Fazer e não fazer

- **Faça** a opção com o mesmo texto da célula, e a ordem do cadastro do mock (ou alfabética, sem cadastro).
- **Faça** a busca nas listas de cadastro mesmo curtas (`comBusca`), com o texto que diz o que ela procura.
- **Passe a matrícula, a placa ou o código no `busca`** quando a pessoa procura por eles e eles não estão no texto.
- **Não** reordene a lista enquanto ela está aberta; não ponha o escolhido no topo da única.
- **Não** ponha a caixa antes do nome na lista (P5): na lista ela fica no fim; na tabela e no formulário, antes.
- **Não** escreva dica de tecla no rodapé nem no título (P15).
- **Não** use o Selecionar todos na lista com limite.
- **Não** dê largura fixa à lista do filtro: o `Ancorado` com `ajusta` mede o que ela mostra (de 224 a 340, e 280 com a busca).

## De onde vem no código

- A peça: `06-prototipo/app/src/ds/Lista.jsx:17` a `136`.
- A camada: `src/ds/Ancorado.jsx` (posição, a largura do `ajusta`, Esc, clique fora, o foco ao abrir).
- O CSS: `src/ds/pecas.css:44` a `58` (`.pop`, `.ph`, `.pb`, `.pf`, `.opt`, `.cb`), `37` a `40` (`.search`), `806` (hover); `src/ds/extras.css:75` a `96` (cursor, o apagado, foco, o vazio da busca, rolagem, a largura do `.ajusta`, o rodapé vazio, busca em foco), `238` e `239` (toque), `313` a `319` (Selecionar todos e `.cb.pt`); `src/ds/app.css:22` a `50` (`.rola`), `54` a `71` (transições e camada).
- A busca: `src/dados/formatos.js:85` e `86`.
- As leis: P3, P5, P11, P12, P15, P16, V6, M3, M4, M5, M6. A seção `12-listas-de-escolha` do livro conta o resto.

## Divergências conhecidas (o código vence)

- **Os marcados vêm primeiro só na múltipla** com busca; `09-interacao/filtros.md` diz "ao abrir uma lista com busca", sem separar a única.
- **8 linhas à vista e a 9ª cortada** (`componentes.md`, folha 08, Lista de escolha): o código não fixa essa altura; a lista vai até 24 do fim da janela (`Ancorado.jsx:12`), e só a da Empresa para em 330.
