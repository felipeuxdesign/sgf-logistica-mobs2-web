# Filtros

A barra de filtros é uma peça só: `Toolbar`, em `src/ds/Filtros.jsx`. A tela declara a lista dos recortes e as ações; a barra mede a própria largura e decide o que cabe. Nenhuma tela monta barra à mão, e nenhuma tela decide o que vai pro Mais filtros (`02-telas/responsivo.md`, A toolbar decide sozinha).

Esta seção é a barra inteira, regra por regra, como o código faz. O que o chip abre (a lista de escolha e o calendário) está em `12-listas-de-escolha.md`; o que acontece com a lista filtrada (a página 1, a paginação) está em `13-tabelas-e-paginacao.md`.

## As peças e os nomes

| Export | Arquivo e linha | O que é |
|---|---|---|
| `Toolbar` (default) | `Filtros.jsx:231` | a barra inteira: busca, chips, Mais filtros, folga, lado direito, ações |
| `Chip` | `Filtros.jsx:62` | o chip de um recorte, sem o popover |
| `ConteudoDoFiltro` | `Filtros.jsx:98` | o que o chip abre, conforme o tipo |
| `BotaoBarra` | `Filtros.jsx:220` | o botão de ação da barra (primário, secundário ou apagado) |
| `Atualiza` | `Filtros.jsx:362` | o indicador `Atualiza a cada 30 s` e a forma curta |
| `textoDoValor` | `Filtros.jsx:42` | o texto que o chip mostra preenchido |
| `temValor` | `Filtros.jsx:57` | o chip tem valor (o texto não é nulo) |
| `saiuDoPadrao` | `Filtros.jsx:60` | o recorte saiu do jeito que a tela abre |
| `nomeDoFiltro` | `Filtros.jsx:26` | o nome inteiro do recorte (UC e UO por extenso) |
| `NOME_INTEIRO` | `Filtros.jsx:23` | `{ uc: 'Unidade de controle', uo: 'Unidade organizacional' }` |
| `limpaExemplos` | `Filtros.jsx:35` | volta a UC e a UO de exemplo ao nome de verdade |
| `useFiltroQueFalta` | `Filtros.jsx:410` | diz qual recorte obrigatório está vazio (`'uc'`, `'data'`, `'periodo'` ou `null`) |

Peças internas (não exportadas): `ChipComPop` (o chip com o popover, `:129`), `MaisFiltros` (`:144`), `MaisAcoes` (o ⋯, `:191`), `ItemDoMenu` (`:209`) e `FolhaFiltros` (a folha do celular, `:370`).

## A assinatura da barra

```jsx
<Toolbar
  rotulo="Gestão de viagens: filtros e ações"   // aria-label do role="toolbar"
  busca={{ placeholder, valor, aoMudar }}       // opcional: sem ela, a barra não tem busca
  filtros={[...]}                               // os recortes, na ordem da barra
  aoMudar={(id, valor) => {}}                   // um recorte mudou
  aoLimparTudo={(ids) => {}}                    // o Limpar tudo do Mais filtros, com os ids de dentro
  acoes={[...]}                                 // os botões da direita
  direita={{ longo, curto }}                    // o que fica entre a folga e as ações (o Atualiza, um resumo)
  larguraFixa={undefined}                       // largura em px, quando a barra não ocupa a linha
  classe="ytb tb"                               // a classe da raiz (padrão 'ytb tb')
/>
```

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `rotulo` | texto | nenhum | o nome da barra pro leitor de tela. O padrão das telas é `Nome da tela: filtros e ações` no computador (`Gestão de viagens: filtros e ações`, `Log: filtros e ações`) e `Filtros e ações` no celular. Com aba, o nome da aba entra: `Parâmetros · Motivos: filtros e ações`, `Parâmetros, Modelos de ativo: ações` (aba sem filtro), `Parâmetros, Notificações`, `Indicadores operacionais, Eventos de condução: filtros e ações`, `Controle de passagem, Tripulações: filtros e ações`. O Replay usa `Replay: UC` |
| `busca` | `{ placeholder, valor, aoMudar }` | nenhum | liga a busca da barra |
| `filtros` | lista de recortes | `[]` | os chips, na ordem em que aparecem |
| `aoMudar` | `(id, valor)` | nenhum | chamado pelo chip, pelo X, pela lista e pelo Aplicar do celular |
| `aoLimparTudo` | `(ids)` | nenhum | chamado pelo Limpar tudo do Mais filtros (só no computador e no tablet) |
| `acoes` | lista de ações | `[]` | os botões da direita |
| `direita` | `{ longo, curto }` | nenhum | o lado direito, nas duas formas: a barra troca pra `curto` quando falta lugar; no celular, só `curto` |
| `larguraFixa` | número | nenhum | põe `width` na raiz |
| `classe` | texto | `'ytb tb'` | a classe da raiz no computador e no tablet |

### O recorte (cada item de `filtros`)

| Campo | Tipo | O que faz |
|---|---|---|
| `id` | texto | a chave do recorte; volta no `aoMudar(id, valor)` |
| `rotulo` | texto | o rótulo do chip, com a sigla quando for UC ou UO (`UC`, `UO`, `UO de saída`) |
| `tipo` | `'uc'`, `'uo'`, `'data'`, `'periodo'`, `'unica'`, `'multipla'`, `'limite'` | o que o chip abre e como o valor vira texto |
| `valor` | valor, lista, data `AAAA-MM-DD` ou `{ ini, fim }` | o valor atual. Vazio é `null` (única, UC, UO, data, período) ou `[]` (múltipla e limite) |
| `opcoes` | lista de opções | as opções da lista (veja `12-listas-de-escolha.md`, A opção) |
| `padrao` | valor | o valor com que a tela abre. Sem ele, a tela abre com o recorte vazio |
| `bloqueado` | texto | apaga o chip e diz o porquê na dica (`Escolha a unidade de controle primeiro`) |
| `todos` | texto | o texto do campo vazio no Mais filtros e na folha do celular (padrão `Todos`, `f.todos \|\| 'Todos'`, `:167` e `:397`). As telas declaram `todos: 'Todas'` nos recortes femininos: Rota e Severidade (Violações), Área e Situação (Registros de áreas), Ação (Log), Regional e as duas UOs (Indicadores). A Tratativa das Violações declara `todas: 'Todas'` (`T09.jsx:128`), que a barra não lê: o campo vazio dela mostra `Todos` |
| `busca` | booleano | força a busca da lista ligada ou desligada |
| `buscaPlaceholder` | texto | o placeholder da busca da lista |
| `limite` | número | o teto da múltipla com limite (as telas usam 20) |
| `limiteDias` | número | o teto do período em dias |
| `aceitaFuturo` | booleano | só na data: `false` bloqueia os dias depois de hoje. Sem o campo, aceita (`f.aceitaFuturo !== false`, `:99`) |
| `obrigatorio` | booleano | só na data e no período: `false` tira o recorte do `useFiltroQueFalta` |
| `abreComValor` | booleano | o recorte que a tela abre preenchido; vai por último pro Mais filtros e é medido com o valor |
| `selecionarTodos` | booleano | força o Selecionar todos da lista ligado ou desligado |

### A ação (cada item de `acoes`)

| Campo | Tipo | O que faz |
|---|---|---|
| `id` | texto | a chave |
| `rotulo` | texto | o texto do botão (`Nova área`, `Nova rota`, `Exportar`) |
| `icone` | ícone Lucide | o ícone antes do texto (põe a classe `lead`) |
| `primario` | booleano | o botão principal (`.btn.pri`); nunca vai pro ⋯ |
| `estreito` | booleano | põe a classe `nar` (o ícone chega 2 px pra esquerda) |
| `bloqueado` | texto | apaga (`.btn.ds`, `aria-disabled`) e diz o porquê na dica; o clique não faz nada |
| `dica` | texto | a dica do botão livre |
| `aoClicar` | função | o que o botão faz |

## A anatomia da barra (computador e tablet)

A raiz é `div.ytb.tb` com `role="toolbar"`: 56 de altura, fundo `background`, raio `--radius-md`, contorno de 1 por `box-shadow: inset 0 0 0 1px var(--border)`, respiro `1px 20px 0` (1 em cima, 20 nos lados, `--space-5`) e vão de 8 entre as peças (`--space-2`), com os itens no meio da altura (`pecas.css:564`). As telas podem somar uma classe própria na raiz pelo `classe` (`ytb tb t04-barra`, `ytb tb t06-barra`, `ytb tb t11-barra`), sem mudar a anatomia. Da esquerda pra direita (`Filtros.jsx:333-358`):

1. a **busca** (`label.search`), quando a tela tem;
2. os **chips** que cabem, na ordem de `filtros` (a UC, a UO, a data ou o período e os outros recortes);
3. o **Mais filtros**, quando algum recorte não coube;
4. a **folga** (`span.ylugar`, `flex: 0 100000 68.75px`, `min-width: 0`): a largura de um Limpar, que a barra não tem (C-143). O valor escolhido cresce nela, e ela cede primeiro: a UC e a busca só encolhem depois de a folga chegar a 0 (`extras.css:26-29`);
5. o **espaço** que empurra o resto pra direita (`span.sp`);
6. o **lado direito** (`direita.longo` ou `direita.curto`);
7. as **ações secundárias**, ou o ⋯ com elas;
8. as **ações primárias**.

A barra não tem botão de limpar tudo (C-143): cada chip se limpa no X dele; o Limpar tudo fica no Mais filtros e na folha do celular.

## A busca da barra

- `label.search` com a lupa (`Search`, 16, `muted-foreground`) a 10 da esquerda e 8 do alto, e o `input` de 32, respiro `0 10px 0 34px`, borda 1 `input`, raio `--radius-sm`, fundo `surface`, texto `foreground` 13; o texto e o placeholder longos terminam em reticências (`pecas.css:37-40`).
- Largura: `flex: 0 1 260px`, com mínimo 200 (`.ytb > .search`, `pecas.css:42` e `:564`); quando falta lugar, a barra põe `flex: 0 1 200px` no estilo (`buscaW`, `Filtros.jsx:285` e `:336`). Nas duas linhas, a busca ocupa a linha de cima inteira (`flex: 1 0 100%`, `extras.css:32`).
- O placeholder é também o nome pro leitor de tela (`aria-label={busca.placeholder}`).
- A tela guarda o texto no endereço (`q` ou `busca`, com `null` quando vazio) e manda `pagina: null, mostrar: null` junto (`T02.jsx:406`).
- Filtra a cada tecla, sem Enter: cada letra chama `busca.aoMudar(texto)`.
- **Esc** com o foco nela limpa o texto (`Filtros.jsx:336`). No celular o Esc não limpa (o campo do celular não tem o `onKeyDown`).
- Em foco, a borda vai a `primary` com o halo `0 0 0 3px var(--focus-glow)`, igual ao campo em foco, e não o anel do teclado (`extras.css:96`).
- A busca da barra não tem X: limpa-se apagando o texto ou, no computador e no tablet, com o Esc. (A busca do painel do Ao vivo tem o X próprio, `Limpar a busca`, `telas/T05-ao-vivo/Painel.jsx:36`.)
- A procura ignora maiúscula e acento (`bate` e `normaliza`, `formatos.js:84-86`); os campos procurados são os que o placeholder diz.

Os placeholders das telas, exatos:

| Tela | Placeholder |
|---|---|
| Áreas | `Buscar área` (no celular, `Buscar código ou nome`) |
| Rotas | `Buscar código ou nome` |
| Programação do dia | `Buscar rota, ativo ou funcionário` |
| Parâmetros, aba Motivos | `Buscar motivo` (as outras abas não têm busca) |
| Violações e ocorrências | `Buscar rota ou funcionário` |
| Relatórios | `Buscar relatório` (do mock: `relatorios.json`, `busca.placeholder`) |

## O chip

O chip é um grupo (`div.chip`, `role="group"`, `aria-label` com o nome inteiro) com dois botões: o rótulo (`button.chip-rot`), que abre o popover, e o X (`button.chip-x`), que só existe com valor (`Filtros.jsx:76-93`).

### Medidas

`.chip` (`pecas.css:17`): 32 de altura, respiro `0 10px 0 12px`, borda 1 `border`, raio `--radius-sm`, fundo `surface`, letra 13 `foreground`, vão 6 entre ícone e texto, `white-space: nowrap`, `flex: 0 0 auto`. O ícone é de 14 (`.i14`) em `muted-foreground`. O valor vem em `<b>` de peso 500, 2 mais perto do rótulo (`margin-left: -2px`), com reticências quando não cabe. O chip com ícone na frente (`.lead`: o Mais filtros) tem 12 de respiro dos dois lados (`pecas.css:644`).

A área do clique vai até a borda: o rótulo (`.chip-rot`) come o respiro da esquerda (e, sem valor, o da direita), e o X (`.chip-x`, 14 por 14) come o respiro da direita (`extras.css:5-9`). No toque, o rótulo cresce 7 em cima e embaixo (`extras.css:245`).

### O que o chip mostra

| Situação | Conteúdo | Exemplo real |
|---|---|---|
| vazio | o rótulo e a seta (`ChevronDown`, 14) | `Rota` e a seta |
| vazio, data ou período | o calendário (`Calendar`, 14), o rótulo e a seta | o calendário, `Período` e a seta |
| com valor | `Rótulo:` e o valor em negrito, e o X (`X`, 14) no fim; sem seta | `Status: Concluída` e o X |
| data com valor | o calendário, `Data:` e a data | `Data: 17/09/2026` |
| período com valor | o calendário, `Período:` e o intervalo | `Período: 16/09 a 17/09/2026` |
| múltipla com mais de um | `Rótulo: n selecionados` | `Status: 2 selecionados` |

### O texto do valor: `textoDoValor` (`Filtros.jsx:42-56`)

- **data**: `data(v)`, `DD/MM/AAAA` (`17/09/2026`); vazio é `null`.
- **período**: `periodo(ini, fim)`: `16/09 a 17/09/2026`; com o começo igual ao fim, só a data (`17/09/2026`) (`formatos.js:56-60`).
- **única, UC e UO**: o `chip` da opção, ou o `rotulo` dela, ou o próprio valor como texto. Na UC curta (celular), o `curto` da opção (a sigla: `BH`), ou o rótulo.
- **múltipla e limite**: com um marcado, o `chip` ou o `rotulo` dessa opção; com mais de um, `${n} selecionados`.
- O campo `chip` da opção existe pra o chip ser mais curto que a lista. Rota na Gestão de viagens: a lista mostra `R-014 · BH Sul · carteira A` e o chip, `Rota: R-014`. Funcionário: `20418 - Anderson Ribeiro` nos dois.

### Os estados

| Estado | Classe | Como fica |
|---|---|---|
| repouso, vazio | `.chip` | fundo `surface`, borda `border`, texto `foreground`, ícone `muted-foreground` |
| mouse em cima | `:hover` (só com `hover: hover`) | fundo `surface-muted`, borda `border-strong` (`pecas.css:802`) |
| com valor | `.chip.on` | fundo `primary-soft`, borda `primary`, texto e ícones `primary` (`pecas.css:25-26`) |
| com valor e mouse em cima | `.chip.on:hover` | fundo `primary-soft`, borda, texto e ícones `primary-hover` (`pecas.css:803-804`) |
| aberto | `.chip.op` | fundo `surface-muted`, borda `primary` (com o mouse em cima, a borda fica `primary`); no vazio, a seta vai a `primary` e gira 180 graus (`pecas.css:22-24`, `:801`) |
| pressionado | nenhum | o chip não tem `:active`: não encolhe nem troca de cor ao pressionar (só o `.bt` tem a `--press-scale`, `pecas.css:808-814`) |
| bloqueado | `.chip.off` | opacidade 0,5, cursor padrão, `aria-disabled="true"` no rótulo; o clique não abre; a dica diz o porquê (`pecas.css:29`, `extras.css:13`) |
| foco do teclado | `:has(.chip-rot:focus-visible)` e `:has(.chip-x:focus-visible)` | o anel `--focus-ring` com `--focus-offset` no chip inteiro, com o foco no rótulo ou no X; os dois botões de dentro não desenham anel (`extras.css:11-12`) |

O chip ligado (`.on`) quer dizer **com valor**, não **fora do padrão**: a data de hoje, o período de abertura e a Tratativa que abre com dois marcados abrem ligados. A conta de "fora do padrão" (`saiuDoPadrao`) só serve pro número do botão Filtros do celular (veja O celular).

### O X

- Só no chip com valor (C-155), em todo tipo, até na UC, na data e no período.
- `button.chip-x` com `aria-label="Limpar ${nome}"` (o nome inteiro: `Limpar Unidade de controle`, `Limpar Período`).
- Esvazia só aquele recorte: `aoMudar(id, vazio)`, com `null` ou `[]` conforme o tipo (`vazioDe`, `:58`), e tira o exemplo da UC ou da UO.
- No toque, a área do X cresce pra 44 sem mudar o desenho (`extras.css:24-25`).
- Esvaziar a UC, a data ou o período que a tela precisa troca o conteúdo pelo pedido (veja O filtro que falta).

### A dica e o leitor de tela

- O rótulo abre um `listbox` (`aria-haspopup="listbox"`) ou, na data e no período, um `dialog`; `aria-expanded` diz se está aberto.
- Bloqueado: a dica é o porquê (`bloqueado`).
- UC e UO com a sigla: a dica é o nome inteiro (`Unidade de controle`), e com valor, `Unidade de controle: Operação Belo Horizonte`, com o nome inteiro da UC mesmo no chip curto; o `aria-label` do rótulo diz o nome inteiro e o valor do chip.
- UC e UO com o nome inteiro à vista: sem dica, a não ser a UC com valor, que pode estar curta com reticências (`Unidade de controle: Operação Belo Horizonte`).
- O leitor de tela ouve sempre o nome inteiro (`nome = longo || f.rotulo`, `:74`).

## O que cada tipo abre

O popover é `Ancorado` com a classe `pop` e o nome inteiro do recorte como `aria-label` (`ChipComPop`, `:129-140`). A lista tem a largura do que mostra (`ajusta`, ligado por `ajustaDe`, `:127-128`): de 224 (`--popover-list-min-w`, a largura do menu) a 340 (`--popover-filter-w`), e de 280 com a busca (`--popover-list-search-min-w`), pra frase da busca caber, ou mais, se a frase pedir; nunca mais estreita que o chip; travada ao abrir, pra não mudar enquanto se digita; e, se rola, com a barra na conta. O calendário da data tem 340, e o do período, 482. O conteúdo sai de `ConteudoDoFiltro` (`:98-125`):

| Tipo | Abre | Escolher |
|---|---|---|
| `uc`, `uo` | a lista de escolha única, com busca sempre | filtra e fecha |
| `unica` | a lista de escolha única | filtra e fecha |
| `multipla` | a lista de escolha múltipla, com o Selecionar todos | cada caixa filtra na hora, e a lista fica aberta |
| `limite` | a múltipla com o contador `n de 20` | igual à múltipla; no limite, o resto bloqueia |
| `data` | o calendário de um dia (`CalendarioDia`) | o primeiro clique escolhe e fecha |
| `periodo` | o calendário do período (`CalendarioPeriodo`), com o `limiteDias` | o segundo clique fecha |

Tudo aplica na hora no computador e no tablet. A lista e o calendário, regra por regra, estão em `12-listas-de-escolha.md`.

### A busca dentro da lista

- Liga sempre na UC, na UO e nas listas de cadastro, mesmo curtas: o rótulo que começa com `UC`, `UO`, `Rota`, `Rotas`, `Ativo`, `Ativos`, `Funcionário`, `Funcionários`, `Usuário`, `Usuários`, `Área`, `Áreas`, `Veículo`, `Veículos`, `Regional`, `Local` ou `Modelo` (`LISTAS_DE_CADASTRO`, `:97`). `Modelo do ativo` entra pela regra do `Modelo`.
- Nas outras, liga com mais de 7 opções (`Opcoes`, `Lista.jsx:19`): a Ação do Log, com 9, tem busca; o Módulo, com 7, e o Alerta, com 7, não.
- `f.busca` força ligada ou desligada.
- O placeholder: o `buscaPlaceholder` do recorte; na UC, `Buscar unidade de controle`; na UO, `Buscar unidade organizacional`; nos outros sem placeholder, `Buscar ` e o título em minúscula (`Buscar rota`, `Buscar modelo do ativo`, `Buscar ação`).
- O vazio da busca acrescenta a conferência só onde faz sentido (`:118-120`): nos rótulos que começam com `Ativo`, `Ativos`, `Veículo` ou `Veículos`, `Confira o código, a placa ou o modelo.`; com `Funcionário`, `Funcionários`, `Motorista` ou `Motoristas`, `Confira a matrícula ou o nome.`. O texto inteiro fica `Nenhum resultado com “V-099”. Confira o código, a placa ou o modelo.`

Os placeholders das listas, exatos (das telas): `Buscar nome ou matrícula` (Funcionário), `Buscar e-mail, nome ou matrícula` (Usuário, no Log e no relatório do Log), `Buscar código ou nome` (Rota nos Indicadores e nas Violações, Área), `Buscar código, placa ou funcionário` (Ativo nas Violações e nos Registros de áreas; a busca também acha pelo modelo e pela matrícula), `Buscar código ou placa` (Ativo nas Tripulações).

## A UC e a UO

### O nome inteiro e a sigla (P14)

- Na barra, o chip mostra o nome inteiro quando cabe: `Unidade de controle: Operação Belo Horizonte`, `Unidade organizacional`, `Unidade organizacional de saída`. O nome inteiro sai do próprio rótulo, trocando só a sigla (`NOME_INTEIRO` e `inteiroDe`, `:23-25`).
- Virar a sigla (`UC: Operação Belo Horizonte`, `UO`) é o **primeiro degrau** de quando falta lugar, antes de qualquer recorte ir pro Mais filtros (`:280`).
- No painel do Ao vivo, o chip da UC fica com a sigla. No celular, o chip da UC fica sempre com a sigla e o valor curto: `UC: BH`.
- O título e a busca da lista que o chip abre e o nome do popover são sempre o nome inteiro (`nomeDoFiltro`), como o rótulo do campo do Mais filtros e da folha do celular, e as frases.
- `.chip-uc`: `flex: 0 1 auto`, até 280 de largura, ou até a largura de onde ele mora, se for menor (`max-width: min(280px, 100%)`); com o nome inteiro (`.inteiro`), sem o teto de 280 (`max-width: 100%`); com valor, nunca menos de 144 (`extras.css:14-21`). Quando falta lugar, ela encolhe com reticências até os 144.

### A UO depende da UC

Sem UC, a UO fica bloqueada, com `bloqueado: 'Escolha a unidade de controle primeiro'` (Áreas, Rotas, Programação do dia, Gestão de viagens, Violações, Registros de áreas, Indicadores nas duas abas). A UO das Tripulações não declara `bloqueado` (`T07.jsx:247`): sem UC, a tela toda já dá lugar ao pedido. As ações que dependem da UC apagam com o mesmo texto (`Nova área`, `Nova rota`, `Importar`, `Escala avulsa`, as ações dos Parâmetros, `Enviar por e-mail`, `Exportar`).

### Trocar a UC

Trocar a UC volta os outros recortes da tela pro jeito que ela abre (C-71). Cada tela faz isso no `aoMudar` do `id === 'uc'`, mandando `null` pros parâmetros dos recortes, da página, do Mostrar mais e da ordem (exemplo: `T13.jsx:158`, que zera período, módulo, ação, usuário, página, mostrar e ordem). As exceções do código:

- **Violações e Registros de áreas**: escolher a UC que faltava (a UC vinha vazia) guarda o que já estava escolhido; só a troca de uma UC por outra zera (`T09.jsx:140-146`, `T10.jsx:173-178`; `09-interacao/decisoes.md:231`).
- **Gestão de viagens**: zera só quando a UC nova existe e é diferente da UC global (`T08.jsx:204`).

Trocar de tela volta a UC pra primeira do cadastro (`Operação Belo Horizonte`) e limpa os exemplos (`App.jsx:56-62`).

### A UC e a UO de exemplo

As opções saem de `opcoesDeUc()` e `opcoesDeUo(uc)` (`src/dados/opcoes.js`): primeiro as do cadastro (`base.json`, `ucs` e `uos`), depois as de exemplo, marcadas com `exemplo: true` (`ucs_a_mais` e `uos_a_mais`: `Operação Betim`, `Operação Sete Lagoas`, `Operação Juiz de Fora`, `Operação Uberlândia`; `CD Venda Nova`, `CD Pampulha`, `CD Santa Luzia`, `CD Nova Lima`). Elas existem pra mostrar a lista com mais opções (`Filtros.jsx:28-39`, `:106-117`):

- Escolher uma de exemplo troca só o nome no chip e o tique da lista; o filtro de verdade não muda, e o dado segue o recorte de antes.
- Sem UC escolhida, escolher uma de exemplo também põe a primeira de verdade no filtro, porque sem UC a tela pede a UC.
- O exemplo some ao limpar o chip (o X), ao escolher uma opção de verdade e ao trocar de tela (`limpaExemplos()`, chamado em `App.jsx:61`).
- O estado dos exemplos é um armazém fora do React (`useSyncExternalStore`), compartilhado por todo chip.

## A data e o período

- **Data** (`tipo: 'data'`): abre `CalendarioDia`; o chip mostra `Data: 17/09/2026`. `aceitaFuturo: false` bloqueia os dias depois de hoje (Violações); sem o campo, aceita (Programação do dia declara `true`; Gestão de viagens e Indicadores não declaram e aceitam).
- **Período** (`tipo: 'periodo'`): abre `CalendarioPeriodo` com o `limiteDias` da tela e nunca aceita dia depois de hoje; o chip mostra `Período: 16/09 a 17/09/2026`. O popover tem 482 (`LARGURA_DO_PERIODO`).
- O limite e o padrão saem do mock: Registros de áreas 31 dias, de 16/09 a 17/09 (`registros.json`, `periodo_padrao`); Log 90 dias, de 16/09 a 17/09 (`log.json`, `periodo_padrao`); Eventos de condução 31 dias (`indicadores.json`, `eventos_de_conducao.limite_dias`); Tripulações, o limite do relatório `controle-de-tripulacoes` (`relatorios.json`), 31 se faltar.
- O relógio é fixo: hoje é 17/09/2026 (`base.json`, `dia_nominal`), ontem 16/09/2026.

## Quando não cabe: a conta da largura

No computador e no tablet (faixa `desk` ou `tab`), a barra mede a própria largura com um `ResizeObserver` e refaz a conta a cada mudança (`Filtros.jsx:241-298`). No celular (`mob`, abaixo de 768) ela não mede: vira a barra do celular.

### O que entra na conta

- A largura útil é a da raiz menos 40 (o respiro de 20 de cada lado). O vão é 8.
- Um **medidor** fora da vista (`div.ytb-medidor`, `left: -9999px`, `visibility: hidden`) desenha cada peça na forma em que a tela abre: UC, UO, data, período e os recortes `abreComValor` com o valor atual; os outros recortes vazios; a UC e a UO também na forma da sigla; o Mais filtros sem número e com número; o lado direito longo e curto; cada ação (`:348-356`).
- **A conta é da largura, não do valor**: escolher um valor num recorte nunca tira um chip da barra. A conta só refaz quando muda a lista de recortes, a UO escolhida, o número de ações ou a faixa (`chave`, `:240`).
- Fixos: UC, UO, data e período nunca vão pro Mais filtros. Os outros são os recortes.
- A folga conta 68,75 mais o vão.

### Os degraus, do mais leve ao mais pesado (`:280-286`)

1. A UC e a UO viram a sigla.
2. Os recortes vão pro Mais filtros, um por vez, **do último pro primeiro**, com os `abreComValor` por último.
3. O lado direito troca pra forma curta (`Atualiza a cada 30 s` vira o ícone e `30 s`).
4. As ações secundárias vão pro ⋯ (a primária nunca vai).
5. A UC encurta com reticências até 144.
6. A busca vai de 260 a 200.
7. Se nem assim couber, a barra vira **duas linhas** (`.ytb.duas`): a busca inteira em cima, o resto embaixo, com 8 entre as linhas e 12 de respiro em cima e embaixo (`extras.css:31-32`).

Dentro do Mais filtros, os recortes ficam na ordem da barra (`:287`).

Com o popover de um chip aberto, a janela que muda de tamanho fecha o popover (`:300`). O Mais filtros e o ⋯ guardam o próprio estado e não fecham com isso: só o `Ancorado` refaz a posição.

### Mandar um recorte sempre pro Mais filtros

A barra não tem prop pra isso. As telas que precisam fazem o medidor achar o chip enorme, pelo CSS da tela: `.t11-barra-ev .ytb-medidor > [data-m="regional"] { flex: 0 0 2600px; }` (Eventos de condução: Regional, Tipo de evento, Funcionário; `T11.css:32-34`) e o mesmo pras Tripulações no computador (Ativo, Com ocorrência; `T07.css:16-17`).

## O Mais filtros

`MaisFiltros` (`Filtros.jsx:144-188`) só aparece quando algum recorte não coube.

- **O botão**: `button.chip.more.lead`, com `ListFilter` (14) e o texto `Mais filtros`. Borda tracejada `border-strong`, fundo transparente, texto `muted-foreground` peso 500 (`pecas.css:31`). Com algum recorte de dentro com valor, fica `.on` (borda cheia `primary`, fundo `primary-soft`, texto `primary`) e ganha o número (`span.badge`, 18 de altura, fundo `primary`, letra 12 peso 600). Aberto, `.op`.
- O número conta os recortes de dentro **com valor** (`temValor`): a Tratativa das Violações, que abre com dois marcados, conta.
- `aria-label`: `Mais filtros` ou `Mais filtros, 2 com valor`; `aria-haspopup="dialog"`.
- **O painel**: `Ancorado` com `pop mf` (340), título `.ph` `Mais filtros`, e o corpo `.mfb` (respiro 12/14/14, vão 12) com um campo por recorte, na ordem da barra.
- **Cada campo**: o rótulo em cima (`span.fh`, o nome inteiro) e o campo de 32 (`div.in.in-campo`). Vazio, mostra `Todos` (ou o `todos` do recorte: `Todas`) em `.pl` e a seta. Com valor, mostra o texto do valor e só o X (`button.fx`, `aria-label="Limpar ${rotulo}"`), sem a seta, e fica com a cara do chip com valor: fundo `primary-soft`, borda e texto `primary` (`extras.css:42-46`). Aberto, `.fc`.
- Cada campo abre a sua lista ou o seu calendário num segundo `Ancorado`, ancorado no campo: a lista com a largura do que mostra, nunca mais estreita que o campo (310), e o calendário da data com 340 (o do período, 482). **Aplica na hora**, como o chip.
- Com um campo aberto, o clique fora fecha só o campo; o Mais filtros fica (`aoFechar` ignora o `fora` com um campo aberto, `:157`).
- **O rodapé** (`.pf`, 45 de altura mínima): à esquerda, `2 com valor` (vazio quando não tem); à direita, `Limpar tudo` (`.btn.gh`, 28 de altura), só com algum valor. O Limpar tudo chama `aoLimparTudo(ids)` com todos os ids de dentro e fecha o painel. A tela volta esses recortes pro jeito que abre (tira os parâmetros do endereço).

## As ações à direita

- **`direita`**: `{ longo, curto }`. Fica depois do espaço e antes das ações. O que as telas põem nele:

| Tela | `longo` | `curto` |
|---|---|---|
| Violações e ocorrências (computador e tablet) | `Atualiza({ segundos: 30 })`: `Atualiza a cada 30 s` | o ícone e `30 s` |
| Indicadores, Operação | `Atualiza em 30 s` no computador; no tablet, já o curto | o ícone e `30 s`, com a dica e o `aria-label` `Atualiza em 30 s` (peça da tela, `T11.jsx:59-63`) |
| Indicadores, Eventos de condução | os botões `Enviar por e-mail` e `Exportar` (`BotaoBarra`) | o ⋯ da tela com os dois; no celular, o ⋯ com o `Enviar por e-mail` indisponível (`fica no computador`) |
| Gestão de viagens | o resumo do dia (`ResumoCurto`), que sai sem UC, sem data ou sem viagem, mas guarda o lugar | o mesmo; no celular, o resumo em texto (`textoDoResumo`) |
| Rotas | uma reserva vazia do tamanho do chip da UC cheio, pra a barra não mudar quando a UC volta (`ReservaDaBarra`) | a mesma; no celular, `Criar, importar e editar rotas ficam no computador` |
| Programação do dia | nenhum | no celular, `Publicar, importar e editar escala ficam no computador` |
| Parâmetros, Notificações | o cadeado e `Configurar o canal é permissão de administrador` | o mesmo |
| Parâmetros, Envio de relatórios | `Cada assinatura gera o relatório no horário e manda por e-mail, sem ninguém entrar na plataforma` | `O relatório chega por e-mail, no horário, sem ninguém entrar na plataforma` |
| Tripulações (tablet e celular) | o ⋯ da tela com `Enviar por e-mail` e `Exportar` | o mesmo |

- **`Atualiza({ segundos = 30 })`** devolve `{ longo, curto }`: `span.ytx` com `RefreshCw` (14) e `Atualiza a cada 30 s`; curto, `30 s`, com o texto inteiro no `title`. O espaço entre o número e o `s` não quebra. Letra 12, `muted-foreground`, número tabular, vão 6 (`pecas.css:646-647`). Não é controle; o número troca no lugar (M7). Só as Violações usam a peça; os Indicadores escrevem o seu, com outro texto (`Atualiza em 30 s`).
- **`BotaoBarra`**: `button.btn` de 32 (respiro 0 12, letra 13 peso 500, borda `border`, fundo `surface`, `pecas.css:34`); `.pri` no primário (fundo e borda `primary`, texto `primary-foreground`); `.lead` com ícone; `.nar` no estreito; `.ds` e `aria-disabled="true"` no bloqueado (fundo e borda `surface-muted`, texto e ícone `subtle-foreground`, `pecas.css:779-780`), que não faz nada e diz o porquê na dica (P7). O ícone do secundário é `muted-foreground`; o do primário, `primary-foreground` (`pecas.css:567-568`). O botão da barra não encolhe ao pressionar (o `.btn` não tem `:active`).
- As ações das telas: `Nova área`, `Nova rota`, e nos Parâmetros `Nova linha`, `Novo motivo`, `Nova janela` e `Nova assinatura` (primário, `Plus`, estreito); `Editar` (`Pencil`, na Identidade e acesso), secundário; na Programação do dia, `Importar` (`Upload`) e `Escala avulsa` (`Plus`, estreito), os dois secundários; nas Tripulações do computador, `Enviar por e-mail` (`Mail`) e `Exportar` (`Download`); no Log, `Exportar` (`Download`). No celular as telas passam `acoes={[]}`: criar e editar ficam no computador.
- O porquê do bloqueado: `Escolha a unidade de controle primeiro` sem UC; `Escolha a data primeiro` sem data (Programação do dia); `Escolha o período primeiro` sem período (Tripulações, Log, Exportar dos Eventos de condução).
- **O ⋯** (`MaisAcoes`): quando as secundárias não cabem, um `button.btn` de 32 por 32 com `Ellipsis` (16), `aria-label="Mais ações"`, `aria-haspopup="menu"` e `aria-expanded`, que abre o menu `.mn` (224 de largura, respiro 4, `role="menu"`, `aria-label="Mais ações"`, alinhado pelo fim do botão) com as secundárias, na ordem da barra (`pecas.css:140`). Cada item é `button.mi` com `role="menuitem"`, o ícone e o texto. O item bloqueado fica `subtle-foreground`, com `aria-disabled`, a dica do porquê e nenhum efeito (`extras.css:299-300`). Escolher um item fecha o menu e faz a ação. Ao abrir, o foco vai pro primeiro item (`Ancorado.jsx:81`); o menu da barra não anda com as setas (só Tab), e o Esc fecha.

## O celular

Abaixo de 768 a barra é outra (`Filtros.jsx:307-331`), `div.mtb` com `role="toolbar"`: coluna com respiro 12, vão 8, fundo `background` e a linha de baixo `border` (`pecas.css:715-723`).

1. **A busca em cima** (`label.msr`), quando a tela tem: 40 de altura, letra 16, lupa a 12. Filtra a cada tecla. Sem X e sem Esc.
2. **A linha de baixo**: o chip da UC (curto: `UC: BH`, 40 de altura, com o X), o botão **Filtros**, o espaço, o `direita.curto`, o ⋯ das secundárias (`.bt.s.io.mio`, `Ellipsis` de 20) e as primárias.

O botão Filtros (`button.chip.mfl.lead`, 40 de altura, `ListFilter`) só aparece quando a tela tem outros recortes além da UC. O número dele conta os recortes **fora do jeito que a tela abre** (`saiuDoPadrao`), e não os com valor: na tela que abre com a data de hoje, o Filtros abre sem número. `aria-label`: `Filtros` ou `Filtros, 2 mudados`.

### A folha de Filtros (`FolhaFiltros`, `:370-407`)

- Abre a `FolhaDeBaixo` com o título `Filtros` e os recortes (todos menos a UC) como campos: o rótulo em cima (`.fh`, o nome inteiro) e o campo de 40 (`button.in.in-bt`), com o calendário na data e no período, o valor ou `Todos` (ou o `todos` do recorte), e a seta. Com valor, a cara do chip com valor. Bloqueado, apagado (`.ds`), sem abrir, com o porquê escrito embaixo (`span.hl`): na folha, ele fica à vista, sem depender de dica.
- Tocar num campo troca o conteúdo da folha pela lista ou pelo calendário daquele recorte; o título vira o rótulo do recorte e aparece o Voltar (`ChevronLeft`, `aria-label="Voltar"`).
- **Nada filtra até o Aplicar**: a folha guarda um rascunho, refeito a cada vez que ela abre. Fechar sem Aplicar descarta.
- O rodapé: `Limpar tudo` (`.bt.g`) e `Aplicar` (`.bt.p`) na lista dos campos; dentro de um campo, `Limpar` e `Aplicar`. O Limpar tudo volta o rascunho de todos pro padrão da tela (`f.padrao`, ou vazio); o Limpar esvazia o rascunho daquele campo. O Aplicar manda `aoMudar` só dos que mudaram e fecha.
- Onde os atalhos do período não cabem do lado do mês (a folha, abaixo de 480), eles sobem numa linha e o mês fica embaixo, no meio (veja `12-listas-de-escolha.md`).

## Limpar: quem limpa o quê

| Controle | Onde | O que limpa |
|---|---|---|
| X do chip | todo chip com valor | só aquele recorte, pro vazio |
| `Limpar` da lista | rodapé da lista de escolha e do calendário | só aquele recorte, pro vazio, e fecha |
| X do campo | no Mais filtros | só aquele recorte, pro vazio |
| `Limpar tudo` | Mais filtros | os recortes de dentro, pro jeito que a tela abre, e fecha |
| `Limpar tudo` | folha de Filtros do celular | o rascunho de todos, pro padrão; só vale no Aplicar |
| `Limpar filtros` | o estado sem resultado da tela | os filtros e a busca da tela, pro jeito que ela abre (o botão é do `Estado`, não da barra) |
| Esc na busca | busca da barra no computador e no tablet | o texto da busca |

Os estados sem resultado, exatos (o botão é sempre `Limpar filtros`, secundário, menos na lista que só a busca recorta: nos Relatórios e no painel do Ao vivo, é `Limpar busca`, `src/telas/T12-relatorios/T12.jsx:130` e `src/telas/T05-ao-vivo/Painel.jsx:236`):

| Tela | Título | Linha |
|---|---|---|
| Áreas | `Nenhuma área neste filtro` | `Limpe os filtros pra ver todas.` |
| Rotas | `Nenhuma rota neste filtro` | `Mude a busca ou limpe os filtros.` |
| Programação do dia | `Nenhuma escala neste filtro` | `Mude a data ou limpe os filtros.` |
| Parâmetros, Motivos | `Nenhum motivo neste filtro` | `Mude a busca ou limpe os filtros.` |
| Gestão de viagens | `Nenhuma viagem neste filtro` | `Mude a data ou limpe os filtros.` |
| Violações e ocorrências | `Nenhum alerta neste filtro` | `Mude os filtros ou limpe pra ver a fila do dia.` |
| Log | `Nada alterado neste recorte` | `Amplie o período ou limpe os filtros.` |
| Relatórios | `Nenhum relatório com “texto”` | `A busca olha o nome e o que cada relatório entrega. Limpe pra ver os 13.`, com o botão `Limpar busca` |

## O filtro que falta e o Pedido

Sem a UC, sem a data ou sem o período de que a tela precisa, o conteúdo dá lugar ao pedido, no mesmo lugar e no mesmo tamanho (C-156, P6). A barra fica.

- `useFiltroQueFalta(filtros)` (`:410-418`) devolve `'uc'` se tem UC sem valor; senão o tipo do primeiro `data` ou `periodo` obrigatório sem valor; senão `null`. As telas fazem a mesma conta à mão (`const falta = !uc ? 'uc' : !data ? 'data' : null`, `T08.jsx:214`).
- `Pedido({ falta, texto, aoEscolher })` (`Estados.jsx:29-32`) é um `Estado` (`div.sx`, `role="status"`, ocupa o lugar com `flex: 1`) com o ícone, o título, a linha e um botão secundário (`.bt.s`):

| `falta` | Ícone | Título | Botão |
|---|---|---|---|
| `uc` | `ListFilter` | `Escolha a unidade de controle` | `Escolher a unidade de controle` |
| `data` | `Calendar` | `Escolha a data` | `Escolher a data` |
| `periodo` | `CalendarRange` | `Escolha o período` | `Escolher o período` |

- O botão abre o chip que falta: as telas clicam no `.chip-rot` do chip (`[data-tipo="uc"] .chip-rot` ou `[aria-label="Data"] .chip-rot`).
- As linhas de cada tela, exatas:

| Tela | Sem UC | Sem data ou período |
|---|---|---|
| Áreas | `As áreas da unidade de controle aparecem no mapa e na lista.` | não tem |
| Rotas | `A lista mostra as rotas da unidade de controle escolhida.` | não tem |
| Programação do dia | `A programação mostra as escalas da unidade de controle no dia.` | `A programação mostra as escalas do dia escolhido.` |
| Parâmetros | `Os parâmetros valem pra unidade de controle escolhida.` | não tem |
| Ao vivo | `O painel mostra as unidades organizacionais e os ativos da unidade de controle escolhida.` | não tem |
| Replay | `Os ativos e as rotas do replay vêm da unidade de controle escolhida.` | não tem |
| Tripulações | `A lista mostra as tripulações da unidade de controle escolhida.` | `A lista mostra as tripulações do período escolhido.` |
| Gestão de viagens | `A lista mostra as viagens da unidade de controle no dia.` | `A lista mostra as viagens do dia escolhido.` |
| Violações e ocorrências | `A fila mostra os alertas da unidade de controle no dia.` | `A fila mostra os alertas do dia escolhido.` |
| Registros de áreas | `A lista mostra os registros das áreas da unidade de controle.` | `A lista mostra os registros do período escolhido.` |
| Indicadores operacionais | `Os indicadores contam a unidade de controle escolhida.` | `Os indicadores contam o dia escolhido.` e `Os indicadores contam o período escolhido.` |
| Relatórios | `Os relatórios saem com os dados da unidade de controle escolhida.` | não tem |
| Log | `O log mostra as alterações feitas na unidade de controle.` | `O log mostra as alterações do período, até 90 dias.` |

- No celular, o botão do estado é o de 40 (`mbt`); no computador e no tablet, o `sm` (`Estados.jsx:9`).
- As Áreas não chamam o `Pedido`: montam o mesmo estado com a peça da tela (`EstadoDaLista`, `telas/T01-areas/pecas/Estados.jsx:8`), com os mesmos textos.
- Sem UC, as ações que dependem dela apagam com `Escolha a unidade de controle primeiro`; sem período no Log, `Escolha o período primeiro`; sem data na Programação do dia, `Escolha a data primeiro` (P7).

## O endereço e a página 1

O recorte mora no endereço (P-03, `src/estado/endereco.js`): recarregar e o voltar do navegador devolvem a tela filtrada.

- `muda(mudancas, { empilha })`: `null`, `''` e lista vazia tiram o parâmetro; lista vira `a,b,c`. Por padrão troca o endereço sem encher o histórico (`replace`); `empilha: true` cria uma entrada nova (as telas usam na troca de página).
- Lista vai separada por vírgula (`rota=R-014,R-021`); o período, `ini~fim` (`2026-09-16~2026-09-17`, `paraPeriodo`, `T13.jsx:99`).
- O vazio que não é o padrão ganha um valor que diz vazio, pra o recarregar não voltar ao padrão: a data esvaziada pelo X vira `nenhum` (Gestão de viagens, Violações) ou `nenhuma` (Programação do dia, Indicadores); o período esvaziado vira `nenhum` (Registros de áreas, Indicadores, Log); a Tratativa sem nada marcado vira `nenhuma` (`T09.jsx:133`).
- A data de hoje: a Gestão de viagens e os Indicadores tiram o parâmetro (`valor === HOJE ? null : valor`, `T08.jsx:207`, `T11.jsx:154`); a Programação do dia e as Violações escrevem a data.
- **Todo filtro e toda busca voltam pra página 1** e zeram o Mostrar mais do celular: as telas mandam `pagina: null, mostrar: null` junto com o recorte (`T08.jsx:207`). Os Indicadores, que não paginam, mandam `veiculo: null` (fecham o veículo aberto).
- A ordem continua.

## O movimento

- Chip e botão da barra: fundo, borda e cor em `--dur-fast` (120) com `--ease` (`app.css:54-58`). Preencher e esvaziar troca a cor; o texto novo entra pronto, e os vizinhos se ajeitam no mesmo quadro, sem deslizar.
- O popover, o Mais filtros, o menu e o calendário entram em `--dur-base` (180) andando 4 (`--space-1`) na direção em que abrem (de cima, abrindo pra baixo; de baixo, abrindo pra cima) e saem em `--dur-fast`, só apagando (`app.css:67-73`).
- A folha do celular sobe da borda em `--dur-slow` (220) e volta em `--dur-base` (180), só com `transform` (`app.css:112-115`).
- Com reduzir movimento, as durações vão a 0 (`tokens.css:271`).

## O teclado

- Tab passa pela busca, por cada chip (o rótulo e o X são duas paradas), pelo Mais filtros e pelas ações.
- Ao abrir, o foco vai pra dentro da camada (`Ancorado.jsx:71-84`): na lista, pra escolhida (na múltipla, a primeira marcada) ou a primeira (veja `12-listas-de-escolha.md`, O foco ao abrir); no calendário, no Mais filtros e no menu, pro primeiro campo, opção, item de menu ou botão ligado, na ordem do documento.
- Enter e Espaço no rótulo do chip abrem e fecham.
- Com a lista aberta: setas, Home, End, Enter, Espaço e a letra (veja `12-listas-de-escolha.md`).
- **Esc**, clique fora e o próprio chip fecham o popover (`Ancorado.jsx:59-69`). O Esc e a escolha que fecha a lista devolvem o foco pro chip, no botão do rótulo (`chip-rot`, o primeiro botão do `div.chip`, `Ancorado.jsx:114-119`); o clique fora deixa o foco onde a pessoa clicou.
- A tela não escreve tecla em lugar nenhum (P15).

## A posição do popover

`Ancorado` (`src/ds/Ancorado.jsx`): nasce 4 abaixo do gatilho, alinhado pelo começo. Sem espaço embaixo e com mais espaço em cima, abre em cima. Passando da direita, alinha pela direita do gatilho; nunca a menos de 8 da beira da janela. Vai até 24 do fim da janela (no mínimo 120 de altura) e, passado disso, a lista rola por dentro. Acompanha a rolagem e a mudança de tamanho. Vai pro `#tela` por portal, em `position: fixed`, `z-index: 150`.

## Tela por tela

A lista de cada tela, como o código declara, na ordem da barra. "Abre em" é o valor com que a tela abre.

| Tela | Busca | Recortes na ordem (rótulo, tipo) | Abre em |
|---|---|---|---|
| T01 Áreas | `Buscar área` | `UC` uc, `UO` uo, `Uso` única (`Área de operação`, `Área proibida`), `Status` única (os status que o dado tem) | a UC |
| T02 Rotas | `Buscar código ou nome` | `UC` uc, `UO de saída` uo, `Programação` única (`Fixa`, `Dia único`), `Modelo do ativo` múltipla (`VUC 3/4`, `Van`, `Toco`, `Truck`), `Status` múltipla (`Ativa`, `Inativa`) | a UC |
| T03 Programação do dia | `Buscar rota, ativo ou funcionário` | `UC` uc, `UO` uo, `Data` data (aceita futuro) | a UC e hoje |
| T04 Parâmetros, Motivos | `Buscar motivo` | `UC` uc, `Grupo` múltipla (`Não-entrega`, `Retorno à UO`, `Ocorrência`), `Foto` única (`obrigatória`, `não pede`), `Status` única (`Ativo`, `Inativo`) | a UC |
| T04 Parâmetros, as outras abas | sem busca | `UC` uc | a UC |
| T05 Ao vivo | no painel, com X próprio | sem barra: o chip da UC no painel (`ChipDaUc`) | a UC |
| T06 Replay | sem busca | `UC` uc, na barra `t06-barra` | a UC |
| T07 Controle de passagem, Consulta | sem busca | no computador e no tablet, a barra própria da tela (`BarraDaConsulta`) com o chip da UC; no celular, a `Toolbar` com `UC` uc | a UC |
| T07 Controle de passagem, Tripulações | sem busca | `UC` uc, `UO` uo, `Período` período (o limite do relatório), `Ativo` limite de 20 (`Buscar código ou placa`), `Com ocorrência` múltipla | a UC e o período de abertura do mock |
| T08 Gestão de viagens | sem busca | `UC` uc, `UO` uo, `Data` data, `Rota` múltipla, `Status` múltipla (`Não iniciada`, `Em andamento`, `Concluída`, `Não finalizada`, `Estourou horário`, `Cancelada`), `Funcionário` múltipla (`Buscar nome ou matrícula`) | a UC e hoje |
| T09 Violações e ocorrências | `Buscar rota ou funcionário` | `UC` uc, `UO` uo, `Data` data (não aceita futuro), `Rota` múltipla (`Buscar código ou nome`), `Alerta` múltipla, `Tratativa` múltipla (abre com `Não tratado` e `Em aberto`), `Severidade` múltipla (`Alta`, `Média`, `Baixa`), `Ativo` limite de 20 | a UC, hoje e a Tratativa |
| T10 Registros de áreas | sem busca | `UC` uc, `UO` uo, `Período` período (31 dias), `Área` múltipla (`Buscar código ou nome`), `Uso` única, `Situação` múltipla, `Ativo` limite de 20 | a UC e 16/09 a 17/09/2026 |
| T11 Indicadores, Operação | sem busca | `UC` uc, `UO` uo, `Data` data, `Rota` múltipla (`Buscar código ou nome`), `Modelo do ativo` múltipla | a UC e hoje |
| T11 Indicadores, Eventos de condução | sem busca | `UC` uc, `UO` uo (as 6 da aba), `Período` período (31 dias), `Regional` múltipla, `Tipo de evento` múltipla, `Funcionário` múltipla; os três últimos sempre no Mais filtros | a UC e o período de abertura do mock |
| T12 Relatórios | `Buscar relatório` | `UC` uc | a UC |
| T13 Log | sem busca | `UC` uc, `Período` período (90 dias), `Módulo` múltipla, `Ação` múltipla, `Usuário` múltipla (`Buscar e-mail, nome ou matrícula`; o usuário da web pelo e-mail) | a UC e 16/09 a 17/09/2026 |

As opções seguem uma regra só: **as opções de um filtro são os valores que a coluna dele mostra, com o mesmo texto da célula**. Pessoa como `matrícula - nome` (`20418 - Anderson Ribeiro`); ativo como `código | placa | modelo - ano` (`V-014 | MOB-4C21 | VUC 3/4 - 2022`) (P3).

## Faça e não faça

**Faça**

- Declare os recortes na ordem da barra e deixe a `Toolbar` decidir o que cabe.
- Ponha UC primeiro, depois UO, depois a data ou o período, depois os outros.
- Dê `padrao` a todo recorte que a tela abre preenchido, e `abreComValor` quando esse valor não é a data nem o período.
- Bloqueie a UO sem UC com `Escolha a unidade de controle primeiro`.
- Mande `pagina: null` e `mostrar: null` em toda mudança de filtro e de busca.
- Use o `Pedido` no lugar do conteúdo quando faltar UC, data ou período.
- Use o nome inteiro da UC e da UO em toda frase que explica (`Escolha a unidade de controle`).

**Não faça**

- Não ponha botão de limpar tudo na barra (C-143).
- Não monte chip fora da `Toolbar` na barra de uma tela; fora da barra, use `Chip` com `ConteudoDoFiltro` num `Ancorado`, como o `ChipDaUc` do Ao vivo.
- Não escolha à mão o que vai pro Mais filtros pelo valor: a conta é da largura.
- Não filtre no celular antes do Aplicar.
- Não escreva tecla na tela (P15).
- Não deixe o chip bloqueado sem o porquê (P7).

## De onde vem

- Código: `06-prototipo/app/src/ds/Filtros.jsx` (a barra inteira), `src/ds/Ancorado.jsx` (o popover), `src/ds/Estados.jsx:29-32` (o `Pedido`), `src/dados/opcoes.js` (a UC e a UO), `src/dados/formatos.js:47-60` e `:84-86` (data, período, busca), `src/estado/endereco.js` (o endereço), `src/App.jsx:56-62` (trocar de tela).
- CSS: `src/ds/pecas.css:17-40` (chip, badge, busca), `:563-567` (a barra), `:645` (o Atualiza), `:651-654` (o Mais filtros), `:714-722` (o celular), `:801-803` (o mouse em cima); `src/ds/extras.css:5-48` (chip, folga, duas linhas, medidor, campo do Mais filtros), `:96` (a busca em foco).
- Leis e decisões: P3, P7, P14, P15, P16, M7; C-71, C-143, C-144, C-155, C-156; `09-interacao/filtros.md`; `10-responsividade/componentes.md`.
