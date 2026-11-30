O chip de filtro: um recorte da barra, que abre a lista ou o calendário no rótulo e se esvazia no X quando tem valor.

`Chip` é um export de `src/ds/Filtros.jsx` (linha 62). Ele é só o chip: o popover que ele abre é composto pela barra (`ChipComPop`, `:129-140`, o chip, o `Ancorado` e o `ConteudoDoFiltro`). Na tela, use sempre a `Toolbar`, que monta o chip, o popover, o nome inteiro e a sigla; use o `Chip` solto só onde a barra não cabe, e com o mesmo trio.

## Quando usar

- Pra cada recorte de uma lista: a UC, a UO, a data, o período e os recortes da tela (Rota, Status, Funcionário, Uso, Grupo).
- Na barra (`Toolbar`) e na linha do celular dela (a UC curta).
- Solto, sempre com o `Ancorado` e o `ConteudoDoFiltro` junto: no painel do Ao vivo (o chip da UC, `ChipDaUc`, `T05-ao-vivo/Painel.jsx:17-27`), na barra da Consulta por ponto do Controle de passagem (a UC com a conta própria do nome inteiro e da sigla, `T07.jsx:120-157`) e no passo 2 da Nova área, onde `Modelo do ativo` filtra a lista de ativos do passo (`T01-areas/pecas/Passo2.jsx:48-60`).

## Quando não usar

- Pra escolher dentro de um formulário: lá é `CampoEscolha`.
- Pra escolher entre poucas opções que não abrem nada: é o alternador (`Alternador`, `.sg`). O CSS tem o `.tch` (o chip de escolha da folha 08, `pecas.css:243-245`), mas nenhuma tela usa.
- Pra uma ação: botão (`.bt`, `.btn`).

## Anatomia

O chip é um grupo (`div.chip`, `role="group"`, `aria-label` com o nome inteiro, `data-tipo` com o tipo) com até dois botões (`Filtros.jsx:76-93`):

1. **O rótulo** (`button.chip-rot`), que abre e fecha o popover. Dentro: o ícone `Calendar` (14) só na data e no período; o texto; e, vazio, a seta `ChevronDown` (14).
2. **O X** (`button.chip-x`, `X` de 14), só com valor (C-155). Com valor não há seta.

O texto preenchido é `Rótulo:` e o valor em `<b>` (peso 500, reticências quando não cabe).

### As medidas

| Parte | Valor | Onde |
|---|---|---|
| Altura | 32 (40 na linha do celular: `.mtb .chip-uc`, `.mfl`) | `pecas.css:17`, `extras.css:20` |
| Respiro | `0 10px 0 12px` (12 até o texto ou o ícone da frente, 10 até a seta ou o X) | `pecas.css:17` |
| Borda e raio | 1 em `border`, `--radius-sm` (6) | `pecas.css:17` |
| Fundo e letra | `surface`, 13 em `foreground` | `pecas.css:17` |
| Vão | 6 entre o ícone e o texto | `pecas.css:17`, `extras.css:6` |
| Ícone | 14, `muted-foreground` | `pecas.css:18` |
| O valor | `<b>` peso 500, `margin-left: -2px` | `pecas.css:19`, `extras.css:8` |
| UC | `.chip-uc`: `flex: 0 1 auto`, até 280, ou até a largura de onde ele mora, se for menor (`max-width: min(280px, 100%)`); com o nome inteiro (`.inteiro`), sem o teto de 280, até a largura de onde ele mora (`max-width: 100%`); com valor na barra, nunca menos de 144 | `extras.css:14-21` |

O rótulo vai até a borda do chip (`margin` negativa com o mesmo `padding`), e a área do clique é o chip inteiro (`extras.css:6-7`).

## Props

Da assinatura (`Filtros.jsx:62`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `f` | recorte | nenhum | o recorte: `id`, `rotulo`, `tipo`, `valor`, `opcoes`, `bloqueado` (a tabela completa está no guia `Toolbar`) |
| `aoMudar` | `(id, valor)` | nenhum | chamado pelo X, com o vazio do tipo (`null`, ou `[]` na múltipla e no limite) |
| `aberto` | booleano | nenhum | o popover está aberto: põe `.op` e `aria-expanded` |
| `setAberto` | `(booleano)` | nenhum | o clique no rótulo chama `setAberto(!aberto)`; bloqueado, não chama |
| `refChip` | ref | nenhum | a ref do `div.chip`, onde o `Ancorado` se prende |
| `curta` | booleano | nenhum | na UC, mostra o `curto` da opção (a sigla `BH`) no lugar do nome |
| `sigla` | booleano | `true` | na UC e na UO, `true` mostra a sigla (`UC`, `UO`) e `false` o nome inteiro (`Unidade de controle`) |

## O que o chip mostra

O texto do valor sai de `textoDoValor` (`Filtros.jsx:42-56`):

| Tipo | Vazio | Com valor (exemplo real) |
|---|---|---|
| `unica` | `Uso` e a seta | `Uso: Área proibida` (o `chip` da opção, senão o `rotulo`, senão o valor) |
| `multipla`, `limite` | `Rota` e a seta | um marcado: `Rota: R-014` (o `chip` da opção); mais de um: `Status: 2 selecionados` |
| `data` | o calendário, `Data` e a seta | `Data: 17/09/2026` (`data`, `formatos.js`) |
| `periodo` | o calendário, `Período` e a seta | `Período: 16/09 a 17/09/2026`; com o começo igual ao fim, só `17/09/2026` |
| `uc` | `UC` e a seta | `UC: Operação Belo Horizonte`; curta, no celular, `UC: BH`; com o nome inteiro, `Unidade de controle: Operação Belo Horizonte` |
| `uo` | `UO` e a seta | `UO: CD Barreiro`; com o nome inteiro, `Unidade organizacional: CD Barreiro` |

O nome inteiro sai do próprio rótulo, trocando só a sigla (`NOME_INTEIRO` e `inteiroDe`, `:23-25`): `UO de saída` vira `Unidade organizacional de saída`.

**O chip ligado quer dizer com valor**, não fora do padrão: a data de hoje e o período de abertura abrem ligados.

## Estados

| Estado | Classe | Como fica | CSS |
|---|---|---|---|
| Repouso, vazio | `.chip` | fundo `surface`, borda `border`, texto `foreground`, ícone `muted-foreground` | `pecas.css:17-18` |
| Mouse em cima | `:hover` (só com `hover: hover`) | fundo `surface-muted`, borda `border-strong` | `pecas.css:802` |
| Com valor | `.chip.on` | fundo `primary-soft`, borda `primary`, texto e ícones `primary` | `pecas.css:25-26` |
| Com valor e mouse em cima | `.chip.on:hover` | borda e texto `primary-hover`, o fundo fica | `pecas.css:803-804` |
| Aberto | `.chip.op` | fundo `surface-muted`, borda `primary`; no vazio, a seta vai a `primary` e gira 180 graus | `pecas.css:22-24` |
| Bloqueado | `.chip.off` | opacidade 0,5, cursor padrão, `aria-disabled="true"` no rótulo; o clique não abre; a dica diz o porquê | `pecas.css:29`, `extras.css:13` |
| Foco do teclado | `.chip:has(.chip-rot:focus-visible)` e o mesmo no X | o anel `--focus-ring` com `--focus-offset` no chip inteiro; o botão de dentro fica sem anel | `extras.css:11-12` |
| UC com o nome inteiro | `.chip-uc.inteiro` | sem o teto de 280, até a largura de onde ele mora | `extras.css:16` |

O chip não tem estado de carregando nem de erro.

## O X

- Só no chip com valor, em todo tipo, até na UC, na data e no período (C-155).
- `aria-label` `Limpar <nome inteiro>`: `Limpar Unidade de controle`, `Limpar Período`, `Limpar Status`.
- Esvazia só aquele recorte: `aoMudar(id, vazio)` (`vazioDe`, `:58`), e tira a UC ou a UO de exemplo.
- Esvaziar a UC, a data ou o período que a tela precisa troca o conteúdo pelo `Pedido` (C-156). A barra fica.

## A UC e a UO

- **O nome inteiro quando cabe** (P14): na barra, `Unidade de controle` e `Unidade organizacional`; virar a sigla é o primeiro degrau de quando falta lugar (guia `Toolbar`). No painel do Ao vivo e no celular, a sigla; na barra da Consulta por ponto, a mesma conta, com a nota do lado. O nome inteiro fica sempre no título e na busca da lista que o chip abre, no rótulo do campo do Mais filtros e da folha do celular, e nas frases.
- **A dica e o leitor de tela** (`:69-74`, `:81`): com a sigla, a dica diz o nome inteiro (`Unidade de controle`) e, com valor, `Unidade de controle: Operação Belo Horizonte`, com o nome inteiro da UC mesmo no chip curto; o `aria-label` do rótulo diz o nome inteiro e o valor do chip. Com o nome inteiro à vista, só a UC com valor tem dica (ela pode estar cortada). O `aria-label` do grupo é sempre o nome inteiro.
- **A UO depende da UC**: sem UC, a tela passa `bloqueado: 'Escolha a unidade de controle primeiro'`.
- **As de exemplo** (`opcoes.js`, `base.json`, `ucs_a_mais` e `uos_a_mais`: `Operação Betim`, `Operação Sete Lagoas`, `Operação Juiz de Fora`, `Operação Uberlândia`; `CD Venda Nova`, `CD Pampulha`, `CD Santa Luzia`, `CD Nova Lima`): vêm no fim da lista com `exemplo: true`. Escolher uma troca só o nome no chip e o tique; o filtro de verdade não muda. Sem UC, escolher uma de exemplo também põe a primeira de verdade. O exemplo some no X, ao escolher uma de verdade e ao trocar de tela (`limpaExemplos`). É um armazém fora do React (`useSyncExternalStore`, `:31-39`), que todo chip lê.

## O que o chip abre

`ConteudoDoFiltro` (`:98-125`) dentro de um `Ancorado` com a classe `pop` e o nome inteiro como `aria-label`. A lista tem a largura do que mostra (`ajusta`, ligado por `ajustaDe`, `:127-128`): de 224 a 340, e de 280 com a busca, nunca mais estreita que o chip, e travada enquanto aberta (guia `Ancorado`). O calendário da data tem 340, e o do período, 482 (`LARGURA_DO_PERIODO`):

| Tipo | Abre | Escolher |
|---|---|---|
| `uc`, `uo`, `unica` | a lista de escolha única (`Opcoes`); com valor, o rodapé tem o `Limpar` | filtra e fecha |
| `multipla` | a lista múltipla, com o Selecionar todos quando tem 2 ou mais opções ligadas (`Lista.jsx:21`); o rodapé, com quantos estão marcados e o `Limpar`, só aparece com algum marcado | cada caixa filtra na hora, e a lista fica aberta |
| `limite` | a múltipla com o contador `n de 20` | no limite, o resto bloqueia |
| `data` | `CalendarioDia` | o primeiro clique escolhe e fecha |
| `periodo` | `CalendarioPeriodo`, com o `limiteDias` | o segundo clique fecha |

A busca da lista liga sempre na UC (`Buscar unidade de controle`), na UO (`Buscar unidade organizacional`) e nos rótulos que começam com `UC`, `UO`, `Rota`, `Rotas`, `Ativo`, `Ativos`, `Funcionário`, `Funcionários`, `Usuário`, `Usuários`, `Área`, `Áreas`, `Veículo`, `Veículos`, `Regional`, `Local` ou `Modelo` (`LISTAS_DE_CADASTRO`, `:97`); nas outras, com mais de 7 opções. O vazio da busca acrescenta `Confira o código, a placa ou o modelo.` nos ativos e veículos e `Confira a matrícula ou o nome.` nos funcionários e motoristas (`:118-120`); o vazio quebra a linha, na largura da lista.

## Teclado e leitor de tela

- Tab para no rótulo e, com valor, no X (duas paradas).
- Enter e Espaço no rótulo abrem e fecham. O rótulo diz `aria-haspopup="listbox"` (ou `"dialog"` na data e no período) e `aria-expanded`.
- Com o popover aberto, o foco vai pra opção marcada, ou a primeira (`Ancorado.jsx:71-84`). Esc, clique fora e o próprio chip fecham.
- Ao fechar, o foco volta pro chip: o Esc e a escolha que fecha a lista levam o foco ao `chip-rot`, o primeiro botão do `div.chip` (`Ancorado.jsx:60`, `:61` e `:114-119`). O clique fora fecha sem mexer no foco.
- A dica do nome (UC e UO) aparece com o mouse parado (300, `--delay-tip`) e no foco do teclado; o clique no rótulo livre esconde a dica (`Dica.jsx:68-84`).
- Bloqueado: `aria-disabled="true"`; a dica aparece no foco do teclado e no clique (P7).

## Toque e celular

- Com `pointer: coarse`, o rótulo cresce 7 em cima e embaixo (`extras.css:245`) e o X ganha a área de 44 (`extras.css:24`), sem mudar o desenho.
- O hover só existe com `hover: hover`.
- No celular, a UC fica na linha da barra, curta e com 40 de altura (`UC: BH`), e os outros recortes vão pra folha de Filtros.

## Movimento

- Fundo, borda e cor trocam em `--dur-fast` (120) com `--ease` (`app.css:54-58`). O texto novo entra pronto; os vizinhos se ajeitam no mesmo quadro, sem deslizar.
- A seta do aberto gira com a mesma transição (`transform`).
- O popover entra em `--dur-base` (180) andando 4 e sai em `--dur-fast`, só apagando (`.cam-pop`).

## Texto

- O rótulo é um substantivo curto, com maiúscula só na primeira letra: `Rota`, `Status`, `Funcionário`, `Uso`, `Grupo`, `Foto`, `Modelo do ativo`, `Com ocorrência`.
- Pessoa e ativo nunca são `Motorista`: são `Funcionário` (P13).
- A UC e a UO vão com a sigla no `rotulo` (`UC`, `UO`, `UO de saída`); o chip troca pelo nome inteiro quando cabe, e o nome inteiro da dica, do leitor de tela e da lista sai sozinho.
- O valor no chip é o curto: o código da rota (`R-014`), não a linha inteira da lista (`R-014 · BH Sul · carteira A`).

## Faça e não faça

- Faça: dê `chip` às opções de nome longo, pra o chip caber.
- Faça: bloqueie o recorte que depende de outro e diga o que falta (`Escolha a unidade de controle primeiro`).
- Não faça: chip sem X quando tem valor; chip vazio com X.
- Não faça: chip sem popover (o chip de filtro sempre abre alguma coisa).
- Não faça: estilo de valor pra dizer "fora do padrão"; `.on` é "com valor".

## De onde vem

- `src/ds/Filtros.jsx`: `Chip` (62-94), `textoDoValor` (42-56), `NOME_INTEIRO`, `inteiroDe` e `nomeDoFiltro` (23-26), os exemplos (28-39), `ConteudoDoFiltro` (98-125), `ajustaDe` (128), `ChipComPop` (129-140).
- CSS: `pecas.css:17-33`, `:801-804`; `extras.css:4-24`.
- Leis e decisões: P7, P13, P14, P15, P16; C-155 (o X), C-156 (o filtro que falta); folha 07 (Chip, estados); `09-interacao/filtros.md`.
