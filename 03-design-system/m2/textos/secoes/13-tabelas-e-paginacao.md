# Tabelas e paginação

A tabela é uma peça só, que aguenta qualquer quantidade: `Tabela`, em `src/ds/Tabela.jsx`. No mesmo arquivo moram a paginação (`POR_PAGINA`, `paginar`, `lugares`, `Rodape`), o fim da lista do celular (`MostrarMais`), a ordenação (`ordenar`), a caixa da linha (`CaixaLinha`) e o topo ao paginar (`useTopoAoPaginar`).

## As peças e os nomes

| Export | Linha | O que é |
|---|---|---|
| `Tabela` (default) | `Tabela.jsx:142` | a tabela inteira: cartão, cabeçalho, grupos, seleção, linhas |
| `POR_PAGINA` | `:17` | `20` |
| `paginar` | `:20` | corta as linhas na página e conta |
| `lugares` | `:31` | os sete lugares dos números das páginas |
| `Rodape` | `:50` | o rodapé da paginação, embaixo do cartão |
| `MostrarMais` | `:71` | o fim da lista no celular |
| `CaixaLinha` | `:91` | a caixa de marcar a linha |
| `ordenar` | `:203` | ordena as linhas por uma coluna |
| `useTopoAoPaginar` | `:218` | leva a área que rola pro topo quando a página troca |

Internas: `Seta` (`:38`), `CaixaCab` (`:82`), `Cabecalho` (`:100`), `useCabecalhoQueAcompanha` (`:122`).

## A assinatura

```jsx
<Tabela
  colunas={colunas}
  linhas={filtradas}                 // todas as linhas do recorte, já ordenadas
  pagina={pag.pagina}                // a página atual (a tabela corta sozinha)
  grupoDe={(v) => v.uo}              // opcional: agrupa
  rotuloGrupo={(g, n) => `${nomeDaUo(g)} · ${n} ${n === 1 ? 'viagem' : 'viagens'}`}
  ordem={{ col: 'rota', dir }}       // a coluna ordenada e o sentido
  aoOrdenar={(col) => {}}
  aoAbrir={(linha) => {}}            // opcional: a linha vira clicável
  rotulo="Viagens do dia"            // aria-label da tabela
/>
```

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `colunas` | lista de colunas | nenhum | as colunas, na ordem |
| `linhas` | lista | nenhum | todas as linhas do recorte, não só as da página |
| `grupoDe` | `(linha) => grupo` | nenhum | agrupa: uma linha de grupo sempre que o grupo muda |
| `rotuloGrupo` | `(grupo, n) => texto` | o próprio grupo | o texto da linha do grupo, com `n` = o tamanho do grupo inteiro |
| `ordem` | `{ col, dir }` | nenhum | a coluna ordenada e o sentido (`'asc'` ou `'desc'`) |
| `aoOrdenar` | `(idDaColuna)` | nenhum | o clique no cabeçalho que ordena |
| `selecao` | `Set` de ids | nenhum | liga a coluna das caixas |
| `aoSelecionar` | `(id)` ou `('__pagina', idsDaPagina, tudo)` | nenhum | a caixa da linha ou a do cabeçalho |
| `aoAbrir` | `(linha)` | nenhum | a linha clicável: clique e Enter |
| `linhaClasse` | `(linha) => classe` | nenhum | uma classe a mais na linha (a Gestão de viagens marca a aberta com `sel`) |
| `alta` | booleano | `false` | a linha de 52 (`.l52`), na tabela inteira |
| `pagina` | número | `1` | a página |
| `paginar` | booleano | `true` | `false`: a tabela mostra todas as linhas, sem cortar |
| `largura` | CSS | nenhum | a largura do cartão |
| `classeWrap` | texto | `''` | classe a mais no cartão |
| `rotulo` | texto | nenhum | o `aria-label` da tabela |
| `idDaLinha` | `(linha) => id` | `(l) => l.id` | a chave da linha e da seleção |
| `refWrap` | ref | nenhum | a ref do cartão, quando a tela precisa medir |
| `cabecalhoPreso` | booleano | `false` | o cabeçalho preso no topo da área que rola |
| `fixo` | booleano | `true` | `table-layout: fixed`; `false` deixa a coluna crescer com o conteúdo |
| `rolaDeLado` | booleano | `false` | a tabela rola de lado dentro do cartão, com a primeira coluna presa |
| `larguraMinima` | CSS | nenhum | a largura mínima da tabela que rola de lado |
| `rotuloDaCaixa` | `(linha) => texto` | `Marcar ${id}` | o nome da caixa da linha |

(`Tabela.jsx:142-146`)

### A coluna

| Campo | O que faz |
|---|---|
| `id` | a chave da coluna; volta no `aoOrdenar` |
| `rotulo` | o texto do cabeçalho; UC e UO viram sigla com o nome inteiro na dica (`comSiglas`) |
| `celula` | `(linha) => conteúdo` |
| `alinha` | `'r'`: à direita, com número tabular, no cabeçalho e na célula |
| `ordena` | o cabeçalho ordena |
| `largura` | a largura da coluna (`th` com `width`) |
| `dica` e `iconeDica` | o ícone de ajuda no cabeçalho (14), focável, com a dica |
| `hc` | põe o cabeçalho num `span.hc` (o rótulo e um ícone lado a lado) |
| `thClasse`, `tdClasse` | classes a mais; `tdClasse` pode ser `(linha) => classe` |

## A anatomia

- **O cartão** (`div.tw`): fundo `surface`, borda 1 `border`, raio `--radius-md`, `overflow: hidden` (`pecas.css:332`). O cartão abraça as linhas: na última página ele encurta e o rodapé sobe junto.
- **A tabela** (`table.tbl`): largura 100%, letra 13 com 20 de entrelinha (`pecas.css:333`).
- **O cabeçalho** (`th`): 36 de altura, respiro `0 12px 1px`, letra 12 peso 600 `muted-foreground`, fundo `background`, linha de baixo `border`, sem quebra (`pecas.css:334`).
- **A célula** (`td`): 40 de altura, respiro `0 12px 1px`, linha de baixo `border`, sem quebra. A última linha não tem a linha de baixo (`pecas.css:338-339`).
- **O negrito** (`<b>`) da célula: peso 600 (`pecas.css:351`). A primeira coluna costuma ser o código em negrito (`<b>R-014</b>`).
- **A coluna das caixas** (`.cc`): 44, respiro esquerdo 16 (`pecas.css:342`).
- **A coluna do ⋯** (`.ca`): 48, à direita (`pecas.css:343-344`).
- De 1200 a 1439 de janela, o respiro de lado da célula cai de 12 pra 8; a caixa e o ⋯ mantêm o deles (`extras.css:267-271`; P8).

### As duas alturas (V11, C-212)

- A linha tem **40** com uma linha de texto e **52** com duas, e cada tabela usa uma só: `alta` põe `.l52` na tabela (`pecas.css:797`).
- Duas linhas por hierarquia: a célula `.two` com a segunda linha em `<small>` (12/16, `muted-foreground`) (`pecas.css:349-350`). O ativo em tabela vai assim: `V-014 | MOB-4C21` em cima e `VUC 3/4 - 2022` embaixo (`ativoDuasLinhas`, `formatos.js:40-44`; P3).
- O texto que quebra vai até duas linhas dentro dos 52 (`td.wrap`: `white-space: normal`, `pecas.css:581`, com a altura de 52, o respiro `0 0 1px` e a entrelinha de 18 que a regra de baixo põe, `pecas.css:796`); passou disso, reticências, com o texto inteiro na dica (`TextoCortado`, `src/ds/TextoCortado.jsx`, padrão de 2 linhas; a dica só existe quando cortou de verdade, e o texto cortado ganha o foco do teclado pra mostrar a dica, `extras.css:303-304`).
- Sem `.wrap`, a célula não quebra (`white-space: nowrap`).
- Usam `alta` as tabelas dos Parâmetros: Modelos de ativo, Janelas de atividade, Envio de relatórios (Assinaturas), o Histórico de envios da aba Notificações e a tabela Envios do modal Histórico de envio (Envio de relatórios, `modais.jsx:676`).

### O número e a célula sem valor

- O número fica **à direita e tabular**: `alinha: 'r'` põe `.r` no `th` e no `td` (`text-align: right; font-variant-numeric: tabular-nums`, `pecas.css:340`). `.tn` dá o tabular sem alinhar.
- Os números saem dos formatos (`src/dados/formatos.js`): `numero(42.5, 1)` vira `42,5`; `km(12.4)`, `12,4 km`; `pct(92)`, `92,0%`; `dinheiro(1234)`, `R$ 1.234,00`; o espaço entre o número e a unidade não quebra.
- **A célula sem valor leva a meia-risca** `–` (U+2013, `MEIA`), nunca travessão (C-19). Todo formato devolve a meia-risca pro valor nulo (`numero(null)` é `–`).
- O cinza da meia-risca é da célula: as telas que pintam envolvem em `muted-foreground` (`<span style={{ color: 'var(--muted-foreground)' }}>{MEIA}</span>`, `src/telas/T04-parametros/abas.jsx:230`). O formato sozinho sai na cor do texto.

## O cabeçalho que ordena

- A coluna com `ordena` vira um botão (`button.hc.cab-ordena`) com o rótulo e a seta (14). `aria-label`: `Ordenar por ` e o rótulo por extenso (`Ordenar por Rota`; com sigla, `Ordenar por unidade organizacional`) (`:113-114`).
- **A coluna ordenada**: o `th` ganha `.so` (texto `foreground`) e `aria-sort` `ascending` ou `descending`; a seta é `ArrowUp` no crescente e `ArrowDown` no decrescente.
- **A coluna que ordena e não está ordenada**: a seta `ArrowUp` fica escondida (`.seta-livre`, opacidade 0) e aparece com o mouse em cima do cabeçalho (só com `hover: hover`) ou com o foco do teclado no botão, em `--dur-fast` (`extras.css:136-138`).
- A coluna sem `ordena` não ordena: o rótulo é só texto.
- No toque, o alvo do cabeçalho cresce pra 44 sem mudar o desenho (`extras.css:246-248`).
- O clique chama `aoOrdenar(c.id)`; **a tela decide** o sentido e guarda no endereço. O primeiro clique ordena crescente e o segundo inverte (`09-interacao/controles.md`). As telas guardam só o que difere de como abrem: a Gestão de viagens abre em Rota crescente e guarda `ordem=desc`; o Log abre em Quando decrescente e guarda `ordem=asc`.
- **Ordenar volta pra página 1** e mantém o filtro (`aoOrdenar={() => mudaRecorte({ ordem: ..., pagina: null })}`).

### `ordenar(linhas, ordem, valorDe)`

```js
ordenar(linhas, { col: 'rota', dir: 'asc' }, (linha, col) => linha.codigo)
```

- Sem `ordem.col`, devolve as linhas como vieram.
- Texto de A a Z com `localeCompare('pt-BR', { numeric: true })` (`R-8` antes de `R-14`); número do menor pro maior; data `AAAA-MM-DD` cai no texto e fica da mais antiga pra mais nova.
- O valor nulo vai pro fim no crescente. O decrescente inverte a lista inteira, então o nulo vai pro começo (`:203-215`).

## A linha

- **Mouse em cima**: fundo `surface-muted` em todas as células, só com `hover: hover`, em `--dur-fast` (`pecas.css:831`, `app.css:54-58`). Vale pra toda linha de toda `Tabela`, clicável ou não, menos duas: a marcada guarda o `primary-soft`, como o cartão de opção escolhido, e a do grupo, que não é controle, fica no `background` (`extras.css:279-282`). Sem essa regra, o mouse ganharia das duas, porque o hover das linhas vem depois no `pecas.css` com o mesmo peso.
- **Marcada** (`tr.sel`): fundo `primary-soft` (`pecas.css:347`), que fica com o mouse em cima (`extras.css:280`).
- **Clicável** (com `aoAbrir`): `tr.clicavel`, `tabIndex=0`; o clique abre; **Enter** com o foco na própria linha abre (Enter num botão de dentro não abre a linha) (`:174-176`). Onde a tela tem detalhe, a linha abre o detalhe; onde não tem, a tabela não recebe `aoAbrir` e a linha só ganha o fundo do mouse.
- O que é clicável dentro da célula (a caixa, o ⋯, o link) não abre a linha.
- O `.clicavel` não tem CSS no design system: o cursor de mão e o anel do foco na linha (`outline: var(--focus-ring); outline-offset: -2px`) estão no CSS de cada tela (`T04.css:43-44`, `T10.css:53-54`; Tripulações e Indicadores só o cursor, `T07.css:175`, `T11.css:117`; a Gestão de viagens, nenhum dos dois).

### O grupo

- Com `grupoDe`, a tabela põe uma **linha de grupo** (`tr.grp`) sempre que o grupo muda dentro da página: 36 de altura, fundo `background`, letra 12 peso 600 `muted-foreground`, uma célula só com `colSpan` de todas, a 16 da esquerda (`:163-170`, `pecas.css:348`).
- O texto é `rotuloGrupo(grupo, n)`, com `n` = o tamanho do grupo **inteiro**, de todas as páginas (`:151-154`). Os das telas, do mock: `CD Barreiro · 2 viagens` e `CD Contagem · 2 viagens` (Gestão de viagens, `rotuloDoGrupo`, `telas/T08-gestao-de-viagens/dados.js:99`), `CD Contagem · 1 escala` e `CD Contagem · 2 escalas` (Programação do dia, com `conta`), `CD Barreiro · 2 rotas` (Rotas), `CD Contagem · 4 áreas` (Áreas). O nome é o da UO, o separador é ` · `, e o nome do que se conta concorda com o número.
- **A linha do grupo não conta nos 20** da página.
- **O grupo que passa de página repete a linha dele no topo da seguinte**, com a contagem do grupo inteiro (a página começa com uma linha daquele grupo, e o grupo é novo pra página).
- A tabela só abre um grupo novo quando o grupo muda: **ordene as linhas pelo grupo antes** de passar pra tabela.
- A lista das Áreas não é `Tabela` (é a lista presa no mapa, `ListaDasAreas`), mas desenha o mesmo `tr.grp` com `paddingLeft: 16` e `CD Barreiro · 2 áreas` (`telas/T01-areas/pecas/ListaDasAreas.jsx:119`). No computador, a área que rola tem uma tabela por grupo, todas com as larguras do cabeçalho (`:163-170`), e cada uma com o nome do grupo pro leitor de tela: a linha do grupo fica presa no topo enquanto as áreas dela passam, e a do grupo seguinte chega por baixo e a empurra pra fora (C-214; `T01.css:28-29`). Numa tabela só, o Chrome prende a célula na tabela inteira, não no corpo do grupo, e a linha de baixo passaria por cima da presa. A rolagem guarda em cima a altura da linha presa (`scroll-padding-top` de 36), pra a linha que recebe o foco não parar escondida embaixo dela.
- As telas agrupam pela UO quando a UO está vazia (Programação do dia, Gestão de viagens, Rotas, Áreas); com uma UO escolhida, a tabela fica plana.

### A seleção

- Com `selecao` (um `Set`), a primeira coluna é a das caixas, com a caixa do cabeçalho (P5: na tabela, a caixa vem antes do texto).
- **A caixa** (`button.ck`, `role="checkbox"`): 16 por 16, borda 1,5 `input`, raio `--radius-xs`; marcada (`.on`), fundo e borda `primary` com o tique (`Check`, 12 de desenho, traço 2,5) em `primary-foreground`; em parte (`.pt`), fundo `primary` com um traço de 8 por 2 no meio (`pecas.css:201-208`). O mouse em cima não tira a cor da marcada (`extras.css:307`). No toque, o alvo cresce pra 47 (`extras.css:249`).
- **A caixa da linha** (`CaixaLinha`): `aria-checked`, `aria-label` do `rotuloDaCaixa` ou `Marcar ${id}`; o clique marca ou desmarca e não abre a linha (`stopPropagation`). Chama `aoSelecionar(id)`.
- **A caixa do cabeçalho** (`CaixaCab`): marca **a página**. Três estados: nada, parcial (`aria-checked="mixed"`) e tudo. `aria-label="Marcar a página"`. Chama `aoSelecionar('__pagina', idsDaPagina, estado === 'tudo')`: a tela tira os da página quando estava tudo marcado, e põe os que faltam nos outros casos (`T03.jsx:185-190`).
- **A barra de lote é da tela**, não da tabela: a primeira marcada abre a barra, com a contagem e as ações do lote. Com a página inteira marcada e mais páginas, a barra oferece marcar todos os do filtro. Na Programação do dia: `3 selecionadas`, `a página inteira` e `Marcar as 45`, `Desmarcar`, `Trocar veículo`, `Trocar funcionário` (`T03.jsx:375-391`).
- A marcação segue de página em página; mudar o filtro desmarca (C-154): nas Violações, todo `aoMudar` e a busca chamam `limpaSelecao()`; na Programação do dia, todo `mudaRecorte` esvazia a marcação, menos quando a tela pede `desmarca: false` (`T03.jsx:108`).

### O menu de ações da linha

- A última coluna, sem rótulo: `{ id: 'acoes', rotulo: '', thClasse: 'ca', tdClasse: 'ca', celula: ... }`.
- O botão é fantasma, pequeno, só ícone (`.bt.g.io.sm`, `Ellipsis`), com `aria-label="Mais ações"`, `aria-haspopup="menu"` e `aria-expanded`; abre o menu `.mn` (224, `role="menu"`) ancorado nele (`T02.jsx:81-106`).
- Os itens são os das regras da tela e do mock (`rotas.json`, `menu_da_rota`; `viagens.json`, `menu_de_acoes`): ícone de 16 e texto, 32 de altura; o perigoso em `destructive-fg` (`.mi.dng`); o bloqueado apagado, com a dica do porquê.
- No menu das Rotas, as setas andam dando a volta, Home e End vão pras pontas, Esc fecha (`T02.jsx:94-103`). O ⋯ da barra (`MaisAcoes`, `Filtros.jsx:191`) não trata as setas: lá só o Tab anda.

## O cabeçalho preso e a rolagem de lado

- `cabecalhoPreso` sem `rolaDeLado`: `.cab-preso`, o `th` fica `sticky` no topo da área que rola (`extras.css:142`), compensando o respiro da área (`top: -20px`; no celular, `-16px`, `extras.css:143-144`).
- `rolaDeLado` (P8, de 768 a 1199): o cartão vira área que rola de lado (`.rola.so-x.tw-de-lado`), a tabela ganha a `larguraMinima`, e a **primeira coluna fica presa** (`sticky`, `left: 0`), com o fundo `surface` (a marcada, `primary-soft`, também com o mouse em cima; as outras, `surface-muted` com o mouse) (`extras.css:155`, `:272-282`).
- Com os dois, o cabeçalho acompanha a rolagem da página por translação e continua preso no topo (`.cab-acompanha`, `useCabecalhoQueAcompanha`, `:122-140`).
- As telas medem se a tabela cabe e só ligam o `rolaDeLado` quando não cabe (exemplo: `T08.jsx:151-162`). A página nunca rola de lado (P8). Abaixo de 768, a tabela vira cartão.

## A paginação

### As regras (C-154, C-213)

- Toda tabela de tela de lista abre **paginada, de 20 em 20** (`POR_PAGINA = 20`), em todo tamanho, **sem seletor** de linhas por página.
- **A página vai pro endereço** (`pagina`); a página 1 não aparece no endereço (`pagina: n > 1 ? n : null`). Trocar de página **empilha** no histórico (`{ empilha: true }`): o voltar do navegador volta pra página de antes.
- **Filtrar e ordenar voltam pra página 1** (`pagina: null`).
- **Trocar de página mantém filtro, ordem e marcação e leva a lista pro topo**, com o cabeçalho à vista.

### `paginar(linhas, grupoDe, pagina, porPagina = 20)`

```js
paginar(linhas, null, 10)
// { total: 193, paginas: 10, pagina: 10, fatia: [20 linhas... 13 linhas], contagem: {}, ini: 181, fim: 193 }
```

| Campo | Conta |
|---|---|
| `total` | o número de linhas |
| `paginas` | `ceil(total / porPagina)`, no mínimo 1 |
| `pagina` | a pedida, presa entre 1 e `paginas` (pedir a 99 de 10 dá a 10) |
| `fatia` | as linhas da página |
| `contagem` | com `grupoDe`, o tamanho de cada grupo inteiro |
| `ini`, `fim` | a primeira e a última linha da página, contando de 1; `0` e `0` sem linha |

(`Tabela.jsx:20-28`)

A tela chama `paginar` pra ter os números do rodapé e passa a mesma `pagina` pra `Tabela`, que corta sozinha. As Violações e os Registros de áreas, que têm tabela própria, passam a `fatia` (o `por_pagina` vem do mock: `alertas.json`, `paginacao.por_pagina`, 20).

### `lugares(atual, total)`: os números das páginas

Sempre **7 lugares** com mais de 7 páginas, pra o rodapé não mudar de largura: a primeira, a última e as vizinhas da atual, com reticências (`:31-36`).

```js
function lugares(atual, total) {
  if (total <= 7) return [1, ..., total];
  if (atual <= 4) return [1, 2, 3, 4, 5, '…', total];
  if (atual >= total - 3) return [1, '…', total - 4, total - 3, total - 2, total - 1, total];
  return [1, '…', atual - 1, atual, atual + 1, '…', total];
}
```

| Atual | Total | Saída |
|---|---|---|
| 1 | 3 | `1 2 3` |
| 3 | 7 | `1 2 3 4 5 6 7` |
| 1 | 10 | `1 2 3 4 5 … 10` |
| 4 | 10 | `1 2 3 4 5 … 10` |
| 5 | 10 | `1 … 4 5 6 … 10` |
| 6 | 10 | `1 … 5 6 7 … 10` |
| 7 | 10 | `1 … 6 7 8 9 10` |
| 10 | 10 | `1 … 6 7 8 9 10` |
| 4 | 8 | `1 2 3 4 5 … 8` |
| 5 | 8 | `1 … 4 5 6 7 8` |

As reticências sempre escondem duas páginas ou mais.

### O rodapé (`Rodape`)

```jsx
<Rodape total={193} ini={1} fim={20} pagina={1} paginas={10} nome="registros" aoPagina={(n) => {}} />
```

| Prop | O que é |
|---|---|
| `total`, `ini`, `fim`, `pagina`, `paginas` | os números de `paginar` |
| `nome` | o nome do que a lista conta, no plural ou no singular, que a tela escolhe |
| `aoPagina` | `(n)`: a página pedida |

**Lugar e medidas**: embaixo do cartão, **fora dele**, a 16 (o vão da área de conteúdo, `.tcont`, `gap: var(--space-4)`), com **32 de altura** e sem fundo (`div.tpg`: flex, `space-between`, vão 12; `pecas.css:781`). No tablet, fora da rolagem de lado da tabela.

**Os três jeitos** (`:50-68`):

| Caso | O que mostra |
|---|---|
| `total` 0 | nada (sem dado, sem rodapé; o estado vazio ocupa o lugar, P6) |
| uma página | só o total: `<b>8</b> alertas`, sem botão |
| mais de uma | a faixa e o total à esquerda; as setas e os números à direita |

**O texto exato**, com os números em pt-BR e a meia-risca sem espaço entre a faixa:

- `1–20 de 193 registros` (a faixa `1–20` em negrito, `foreground` peso 500; o resto em `muted-foreground`, 13, tabular; `pecas.css:258-259`)
- `181–193 de 193 registros` (a última página)
- `21–40 de 45 escalas`
- os números passam pelo `numero` (pt-BR): passando de mil, o milhar leva ponto
- uma página: `8 alertas`, `1 tripulação`

O texto da faixa tem `aria-live="polite"`: o leitor de tela ouve a página nova.

**A navegação** (`role="navigation"`, `aria-label="Paginação"`): a seta de antes, os números e a seta de depois, a 4 um do outro (`.pga.pgc`, `pecas.css:795`).

- **O número** (`button.bt.g.sm.pgn`): 28 de altura e no mínimo 28 de largura, respiro 0 8, tabular, `muted-foreground`. A atual (`.on`) tem o fundo `primary-soft`, o texto `primary` peso 600, `aria-current="page"` e o nome `Página 3, a atual`; as outras, `Página 3` (`pecas.css:787-789`). O clique chama `aoPagina(n)`.
- **As reticências** (`span.pgr`): 20 de largura, no meio, `muted-foreground`, fora do leitor de tela.
- **As setas** (`button.bt.g.sm.io.pgv`, `ChevronLeft` e `ChevronRight`): do tamanho do número, fantasmas, `muted-foreground`; com o mouse, fundo `surface-muted` e texto `foreground` (`pecas.css:811`, `:840`). Nome: `Página anterior` e `Próxima página`, com a mesma dica (`:38-47`, `pecas.css:792-794`).
- **Pressionar** o número ou a seta encolhe o botão pra `--press-scale` com o fundo `surface-muted` (`.bt.g:active`, `pecas.css:812`); a seta apagada não encolhe (`:not([aria-disabled="true"])`). O `Mostrar mais` (`.bt.s`) encolhe do mesmo jeito (`pecas.css:810`).
- **A seta do lado que acabou apaga** (`.ds`, `subtle-foreground`, fundo transparente, `aria-disabled`): na primeira página, a de antes, com a dica `Esta é a primeira página`; na última, a de depois, com `Esta é a última página` (P7). O clique nela não faz nada. Com o mouse em cima, ela acende como a ligada (fundo `surface-muted`, texto `foreground`): as regras de hover (`pecas.css:811`, `:840`) vêm depois das do apagado (`:120`, `:793`), com o mesmo peso, e não excluem o `.ds`.
- **Sem largura**: com o rodapé de 400 ou menos, os números somem e ficam as setas (`@container (max-width: 400px) { .tpg .pgs { display: none; } }`, `extras.css:294-295`).
- No toque, o número e a seta crescem pra 46 de alvo sem mudar o desenho (`extras.css:241-243`).

### O topo ao paginar

- Trocar de página leva a área que rola pro topo, com o cabeçalho à vista; a primeira montagem não rola.
- `useTopoAoPaginar(pagina, refRolagem)` faz isso com `scrollTo({ top: 0 })` (`:218-225`), mas nenhuma tela usa o hook: as telas fazem a mesma coisa à mão, com `rolagem.current.scrollTop = 0` quando a página muda (`T02.jsx:271`, `T03.jsx:197`, `T04.jsx:172-173`, `T09.jsx:199`, `T10.jsx:204`, `T13.jsx:180`; o Log não rola quando a referência abre rolada até o fim).
- A **Gestão de viagens** e as **Tripulações** não levam pro topo: trocar de página troca as linhas e a rolagem fica onde estava.

### O movimento

Ordenar, filtrar e paginar trocam as linhas no lugar, sem animar (`movimento.md`, Listas e dados: 0). A linha troca de fundo em `--dur-fast` (120).

## O celular: o Mostrar mais

Abaixo de 768 a tabela vira cartão (o cartão é da tela), e a paginação vira o `MostrarMais`: a lista vem de 20 em 20 (`:71-80`).

```jsx
<MostrarMais mostrando={20} total={193} nome="registros" aoMais={() => muda({ mostrar: mostrar + 20 })} />
```

| Caso | O que mostra |
|---|---|
| `total` 0 | nada |
| tudo à vista (`mostrando >= total`) | só o total: `193 registros` |
| falta | `20 de 193 registros` (o `20` em negrito, `aria-live="polite"`) e o botão `Mostrar mais` |

- `div.tpgm`: coluna, no meio, vão 12, respiro `4px 0 8px` (`pecas.css:784`). O botão é o secundário (`.bt.s`) de 40 de altura e largura inteira (`pecas.css:785`).
- O `Mostrar mais` traz **mais 20** no fim da lista. O quanto já veio vai pro endereço (`mostrar`) e volta a 20 com qualquer filtro ou busca (`mostrar: null`).
- A linha do grupo vira o título do grupo entre os cartões (`span.mgh`: 12/16 peso 600 `muted-foreground`, respiro `8px 4px 0`; `pecas.css:740`), com o mesmo texto do grupo da tabela.
- Voltar do detalhe devolve a lista no mesmo ponto.

## O vazio da tabela

- **Sem dado, sem rodapé**: `Rodape` e `MostrarMais` não aparecem com `total` 0.
- O estado (`Estado`, `src/ds/Estados.jsx`) ocupa o lugar e o tamanho do conteúdo, e o **cabeçalho da tabela fica** (P6): a Gestão de viagens desenha só o cabeçalho e o estado embaixo, dentro do cartão (`T08.jsx:276-281`, `:290-301`); a Programação do dia, o mesmo (`CabecalhoVazio`).
- Os textos, exatos: `Nenhuma viagem neste filtro` com `Mude a data ou limpe os filtros.` e o botão `Limpar filtros`; `Nenhuma escala neste filtro`, `Mude a data ou limpe os filtros.`; `Nenhuma rota neste filtro`, `Mude a busca ou limpe os filtros.`. O dia sem dado tem o seu: `Nenhuma viagem em 17/09`, com `As viagens saem da escala do dia, que as rotas fixas geram na véspera, às 18:00.` e o botão `Abrir a Programação do dia`.
- Sem UC, sem data ou sem período, o `Pedido` (`11-filtros.md`, O filtro que falta).

## Qual tela pagina e qual não

| Tela | Computador e tablet | Celular | Nome do total |
|---|---|---|---|
| T02 Rotas | `Rodape` | `MostrarMais` | `rota`, `rotas` |
| T03 Programação do dia | `Rodape` (com seleção) | `MostrarMais` | `escalas`, sempre no plural |
| T04 Parâmetros, Modelos de ativo | `Rodape` | `MostrarMais` | `linhas`, sempre no plural |
| T04 Parâmetros, Motivos | `Rodape` | `MostrarMais` (só com motivo) | `motivos`, sempre no plural |
| T04 Parâmetros, Janelas de atividade | `Rodape` | `MostrarMais` | `janelas`, sempre no plural |
| T04 Parâmetros, Envio de relatórios | `Rodape` | `MostrarMais` | `assinaturas`, sempre no plural |
| T07 Controle de passagem, Tripulações | `Rodape` | `MostrarMais` | `tripulação`, `tripulações` (no celular, sempre `tripulações`) |
| T08 Gestão de viagens | `Rodape` **só com mais de uma página** (com o detalhe da viagem logo embaixo, os grupos e o resumo do dia já contam) | `MostrarMais` **só com mais de 20** | `viagens`, sempre no plural |
| T09 Violações e ocorrências | `Rodape` (tabela própria, `TabelaDaFila`) | `MostrarMais` | `alerta`, `alertas` |
| T10 Registros de áreas | `Rodape` (tabela própria) | `MostrarMais` | `registro`, `registros` |
| T13 Log | `Rodape` | `MostrarMais` | `registros`, sempre no plural |

**Rolam inteiras, sem rodapé**: a lista presa no mapa das Áreas (T01; C-214: rola dentro do cartão dela, e o mapa fica), as tabelas dos Indicadores (T11, `paginar={false}`), as abas de ajuste dos Parâmetros (Notificações: Listas de destinatários, Histórico de envios, Envios; Identidade e acesso), os Locais salvos do Controle de passagem, os painéis do Ao vivo e do Replay, e a tabela de modal.

**Rola dentro do cartão, com o rodapé**: a lista com o detalhe embaixo (T08), quando não cabe inteira com ele (C-229; o modelo 1 da casca e da página). O rodapé da paginação fica entre a lista e o detalhe, fora da rolagem, e trocar de página leva a lista pro topo.

## Faça e não faça

**Faça**

- Pagine de 20 em 20 toda tabela de tela de lista, sem seletor.
- Ponha a página no endereço e empilhe a troca de página no histórico.
- Volte pra página 1 a cada filtro, busca e ordem.
- Leve a lista pro topo ao trocar de página.
- Escolha o `nome` do rodapé no número certo (`1 tripulação`, `2 tripulações`): o `Rodape` e o `MostrarMais` não escolhem, escrevem o `nome` que recebem. Rotas, Tripulações (no computador), Violações e Registros de áreas escolhem; as outras telas passam o plural fixo e, com uma linha só, escrevem `1 registros`, contra a regra do número.
- Ordene as linhas pelo grupo antes de agrupar.
- Use uma altura de linha só por tabela (V11).
- Ponha o número à direita (`alinha: 'r'`) e a meia-risca na célula sem valor.

**Não faça**

- Não ponha o rodapé dentro do cartão.
- Não conte a linha do grupo nos 20.
- Não mostre rodapé sem dado.
- Não deixe a página rolar de lado (P8): a tabela larga rola dentro do cartão, com a primeira coluna presa.
- Não abra a linha pelo clique na caixa ou no ⋯.
- Não use travessão na célula vazia (C-19).

## De onde vem

- Código: `06-prototipo/app/src/ds/Tabela.jsx` (tudo desta seção), `src/ds/Estados.jsx` (o vazio), `src/ds/TextoCortado.jsx` (o corte), `src/ds/Sigla.jsx` (a sigla no cabeçalho), `src/dados/formatos.js` (os números e a meia-risca), `src/estado/endereco.js` (a página no endereço); o uso em `telas/T03-programacao-do-dia/T03.jsx` (seleção e lote), `telas/T08-gestao-de-viagens/T08.jsx` (grupo, linha clicável, vazio com cabeçalho), `telas/T13-log/T13.jsx` (cabeçalho preso e ordem).
- CSS: `src/ds/pecas.css:201-208` (a caixa), `:257-258` (o texto do rodapé), `:331-350` (a tabela), `:580` (a célula que quebra), `:739` (o grupo no celular), `:780-796` (o rodapé e a linha de 52), `:830` (o mouse na linha); `src/ds/extras.css:135-156` (o cabeçalho que ordena, preso e que acompanha), `:233-275` (o toque, a tabela entre 1200 e 1439 e a primeira coluna presa), `:279-282` (a linha marcada e a do grupo com o mouse), `:289-292` (a etiqueta neutra na linha com o mouse), `:294-295` (o rodapé estreito), `:307-309` (a caixa marcada com o mouse).
- Leis e decisões: P3, P5, P6, P7, P8, V11; C-19, C-154, C-212, C-213, C-214, C-229; `09-interacao/controles.md` (A tabela e a lista); `10-responsividade/componentes.md`.
