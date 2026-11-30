# Listas de escolha

Toda escolha de uma lista é a mesma peça: `Opcoes`, em `src/ds/Lista.jsx`. O chip de filtro, o Mais filtros, a folha de Filtros do celular, o campo de escolha dos formulários (`CampoEscolha`) e a Empresa da sidebar abrem a mesma lista. Data e período não são lista: são os dois calendários de `src/ds/Calendario.jsx`, no fim desta seção.

## A assinatura

```jsx
<Opcoes
  titulo="Rota"                 // o título no alto e o nome da lista (null: sem título)
  tipo="multipla"               // 'unica', 'multipla' ou 'limite'
  opcoes={[...]}                // as opções, na ordem do cadastro
  valor={['R-014']}             // única: um valor ou null; múltipla e limite: lista
  aoMudar={(v) => {}}           // o valor novo
  aoFechar={() => {}}           // fecha a camada (a única fecha ao escolher)
/>
```

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `titulo` | texto ou `null` | nenhum | o título `.ph` no alto e o `aria-label` do `listbox`; base do placeholder da busca |
| `tipo` | `'unica'`, `'multipla'`, `'limite'` | `'unica'` | a forma da lista |
| `opcoes` | lista de opções | nenhum | as linhas |
| `valor` | valor, lista ou `null` | nenhum | o que está escolhido |
| `aoMudar` | `(valor)` | nenhum | chamado a cada escolha, caixa, Selecionar todos e Limpar |
| `limite` | número | nenhum | o teto da lista com limite |
| `rotuloLimite` | texto | `limite atingido · tire um pra trocar` | o rodapé quando chega no limite |
| `contadorBase` | número | `0` | soma no contador (`n de 20`) o que já foi escolhido fora da lista |
| `buscaPlaceholder` | texto | `Buscar ` e o título em minúscula; sem título, `Buscar` | o placeholder da busca |
| `comBusca` | booleano | `false` | liga a busca mesmo com 7 opções ou menos |
| `selecionarTodos` | booleano | múltipla com 2 ou mais opções ligadas | força o Selecionar todos |
| `semRodape` | booleano | `false` | tira o rodapé |
| `semResultado` | texto | nenhum | a frase que segue o vazio da busca |
| `aoFechar` | função | nenhum | fecha a camada |

(`Lista.jsx:17`)

### A opção

| Campo | O que faz |
|---|---|
| `valor` | o que vai pro `aoMudar`; a chave da linha |
| `rotulo` | o texto da linha |
| `chip` | o texto mais curto que o chip mostra (não aparece na lista) |
| `curto` | a sigla da UC no chip do celular (não aparece na lista) |
| `busca` | texto a mais que a busca procura, sem aparecer (a matrícula, a placa) |
| `sinal` | uma cor: põe a bolinha de 8 antes do texto, com 8 de vão |
| `tabular` | número tabular no texto (a matrícula) |
| `dica` | o `title` da linha |
| `desligada` | a linha apagada, que não se escolhe |
| `exemplo` | a UC ou a UO de exemplo (veja `11-filtros.md`) |

O texto da opção é o mesmo da célula da coluna que ela filtra: pessoa `20418 - Anderson Ribeiro`, ativo `V-014 | MOB-4C21 | VUC 3/4 - 2022`, rota `R-014 · BH Sul · carteira A` (P3). Na lista, o texto fica numa linha só, com reticências (`pecas.css:50`).

## A anatomia

Dentro do popover (`.pop`; no filtro, `.pop.ajusta`, com a largura do que a lista mostra: de 224 a 340, e de 280 com a busca, `extras.css:85-86`; fundo `surface`, borda `border`, raio `--radius-md`, `--shadow-md`), de cima pra baixo (`Lista.jsx:92-138`):

1. **o título** (`div.ph`): letra 12, peso 600, `muted-foreground`, respiro `12px 14px 0`. Na lista com limite, o contador à direita: `2 de 20`, tabular, em `foreground` (`:94-96`);
2. **a lista** (`div.pb.rola.so-y`, `role="listbox"`, `aria-multiselectable` na múltipla): respiro `10px 8px 8px`, vão 2 entre as linhas, rola por dentro quando passa da altura (`pecas.css:46`);
3. dentro dela, **a busca** (`label.search`, com 6 de margem nos lados e embaixo), quando a lista tem;
4. **o Selecionar todos**, quando a lista tem;
5. **as opções** (`div.opt`, `role="option"`): 36 de altura, respiro 0 10, raio `--radius-sm`, letra 13, vão 10 entre o texto e o fim (`pecas.css:49`);
6. **o rodapé** (`div.pf`): borda de cima `border`, respiro `8px 14px`, letra 12 tabular `muted-foreground`; o texto à esquerda e o `Limpar` (`.btn.gh`, 28 de altura, respiro 0 8) à direita (`pecas.css:48`); na múltipla, só aparece com o que contar (`.pf.vazio`, `extras.css:89-90`).

As linhas e a busca não encolhem: numa lista mais alta que o espaço, a lista rola (`extras.css:92`). A altura é a do espaço da janela: o popover vai até 24 do fim dela, com 120 no mínimo (`Ancorado.jsx:33-37`). A lista da Empresa, na sidebar, tem 330 de altura máxima (`casca.css:87`).

## A escolha única

- O escolhido tem o **fundo da seleção** (`primary-soft`), o texto em `primary-soft-fg` peso 500 e o **tique** (`Check`, 16) no fim (`.opt.sel`, `pecas.css:53`; P16).
- Escolher filtra e **fecha** (`aoMudar(valor)` e `aoFechar()`, `Lista.jsx:54`).
- Clicar no escolhido de novo escolhe de novo (não desmarca); esvaziar é o Limpar ou o X do chip.
- A ordem é a das opções; o escolhido não sobe.
- **O rodapé só aparece com valor**, sem texto, só pro `Limpar` (`:88-90`, `:128`).
- No `CampoEscolha` de formulário, a única não tem rodapé nenhum (`semRodape`); esvaziar é o X do campo.

## A escolha múltipla

- **A caixa fica no fim do nome** (P5): `span.cb`, 16 por 16, borda 1,5 `input`, raio `--radius-xs`; marcada (`.on`), fundo e borda `primary` com o tique (`Check`, 14) em `primary-foreground` (`pecas.css:56-58`). A múltipla não pinta o fundo da linha marcada; o sinal é a caixa.
- Cada caixa filtra **na hora**, e a lista fica aberta (`:55-57`).
- **Os marcados vêm primeiro ao abrir**, só nas listas com busca; com a lista aberta, nada muda de lugar (a ordem é guardada na abertura, `:24-29`).
- **O rodapé** diz `1 selecionado` ou `3 selecionados`, e tem o `Limpar`. Sem nada marcado, a lista fica sem rodapé (`.pf.vazio`). Aberta pra cima, ela guarda o lugar dele, vazio, com o `Limpar` escondido (`visibility: hidden`, `aria-hidden`, fora do Tab), pra nada subir quando a primeira caixa marca (`:128-135`; `extras.css:89-90`).
- O `Limpar` esvazia (`[]`) e **fecha** a lista.

### O Selecionar todos

- Aparece no alto de toda múltipla com 2 ou mais opções ligadas, e só quando há mais de uma opção ligada à vista (`:21`, `:101`). A lista com limite não tem.
- Três estados, na caixa: nenhum (vazia), **parte** (`.cb.pt`, cheia com o traço do meio, `Minus`, e `aria-checked="mixed"`) e todos (cheia com o tique) (`:105`, `extras.css:319`).
- Vale **pro que está à vista**: com texto na busca, vira `Selecionar os 3 encontrados` e marca ou desmarca só o que a busca achou (`:78-85`).
- Com todos à vista marcados, desmarca os da vista; em parte ou em nenhum, marca os que faltam da vista. Os marcados de fora da vista ficam como estão.
- A linha tem peso 500 e um traço de 1 `border` embaixo, separando do resto (`extras.css:315-318`). É focável (`tabIndex=0`); Enter e Espaço alternam.

### A múltipla com limite

- `tipo: 'limite'` com `limite` (as telas usam 20, no Ativo).
- O título mostra o contador: `2 de 20` (`contadorBase` mais os marcados).
- No limite, as opções não marcadas apagam (`.dis`, `aria-disabled`) e não se marcam; as marcadas continuam desmarcáveis (`:30`, `:56`, `:112`).
- O rodapé, no limite, diz `limite atingido · tire um pra trocar` (ou o `rotuloLimite`) em `warning-fg` (`:90`, `:130`).
- O Replay tem a sua própria lista com limite nos campos Rota e Ativo (`ListaPresa`, `telas/T06-replay/pecas/Campos.jsx:69`), com `selecionado`/`selecionados` e `selecionada`/`selecionadas`.

## A busca da lista

- **Quando aparece**: com mais de 7 opções, ou com `comBusca` (`:19`). Os filtros ligam o `comBusca` na UC, na UO e nas listas de cadastro (`11-filtros.md`, A busca dentro da lista).
- **O placeholder**: o `buscaPlaceholder`; sem ele, `Buscar ` e o título em minúscula (`Buscar rota`). O `aria-label` é o placeholder, ou `Buscar ` e o título; sem título, `Buscar` nos dois (`Lista.jsx:99`).
- **Como procura**: o texto da opção e o campo `busca` dela, juntos (`${o.rotulo} ${o.busca}`), contra o que se digitou, com `bate` (`:30`; `formatos.js:84-86`):

```js
const ACENTOS = new RegExp('[\\u0300-\\u036f]', 'g');
export const normaliza = (s) => (s ?? '').toString().normalize('NFD').replace(ACENTOS, '').toLowerCase();
export const bate = (alvo, busca) => { const b = normaliza(busca).trim(); return !b || normaliza(alvo).includes(b); };
```

  Sem diferença de maiúscula nem de acento, em qualquer parte do texto, com os espaços das pontas ignorados. Busca vazia mostra tudo. `funcionario` acha `Funcionário`; `4c21` acha `V-014 | MOB-4C21 | VUC 3/4 - 2022`.
- Filtra a cada tecla, sem Enter; a cada tecla o cursor do teclado volta pra primeira linha (`:99`).
- **Ao abrir, o foco vai pra lista, nunca pra busca**: a busca não abre selecionada. Digitar uma letra na lista leva pra busca, com a letra, e o cursor volta pra primeira linha (`:62-64`). Veja O foco ao abrir, no teclado.
- Em foco, a busca tem a cara do campo em foco: borda `primary` e o halo `0 0 0 3px var(--focus-glow)` (`extras.css:96`).

### O vazio da busca

Uma linha apagada (`.opt.dis`, `role="presentation"`) com `Nenhum resultado com “texto”.`, com as aspas curvas, seguida do `semResultado` quando a lista tem (`:108-109`). A frase quebra a linha em vez de cortar (`.vazio-busca`, `extras.css:80-81`), na largura que a lista tinha ao abrir. Os dos filtros (P16):

| Lista | Texto inteiro |
|---|---|
| Ativo, Ativos, Veículo, Veículos | `Nenhum resultado com “V-099”. Confira o código, a placa ou o modelo.` |
| Funcionário, Funcionários, Motorista, Motoristas | `Nenhum resultado com “Ana”. Confira a matrícula ou o nome.` |
| as outras | `Nenhum resultado com “R-999”.` |

Com o vazio, o Selecionar todos some (não há o que marcar).

## O teclado

O teclado da lista é do `listbox` (`onKeyDown`, `Lista.jsx:60-76`); a busca fica dentro dele, então as setas funcionam com o foco na busca também.

| Tecla | O que faz |
|---|---|
| Seta pra baixo | o cursor desce uma linha; para na última (não dá a volta) |
| Seta pra cima | o cursor sobe uma linha; para na primeira |
| Home | a primeira linha (com o foco na busca, também: a tecla não move o cursor do texto) |
| End | a última linha |
| Enter | escolhe a linha do cursor (na única, escolhe e fecha; na múltipla, marca ou desmarca) |
| Espaço | o mesmo que o Enter, fora da busca; na busca, é espaço no texto |
| uma letra, com busca | vai pra busca com a letra, e o cursor volta pra primeira linha |
| uma letra, sem busca | pula pro próximo item que começa com ela, dando a volta, pulando os desligados (`normaliza`: sem acento); uma letra por vez, sem juntar letras |
| Esc | fecha a camada, e o foco volta pro gatilho (`Ancorado.jsx:61`) |
| Tab | sai da lista; a lista não fecha no Tab (fecha no Esc, no clique fora e no gatilho) |

- **O cursor começa no escolhido** na única, como no select do navegador; na múltipla e sem escolhido, na primeira linha (`:34-38`). O cursor conta só as opções: o Selecionar todos fica fora dele (as setas não chegam nele; ele se alcança com o Tab ou o mouse).

### O foco ao abrir

O cursor do teclado e o foco do documento abrem na mesma linha (C-228):

- **O cursor do teclado** (`.opt.kb`, o `foco` da `Opcoes`) começa no escolhido, na única, e na primeira marcada, na múltipla (sem nada marcado, na primeira), e rola até ficar à vista (`Lista.jsx:33-50`). É o padrão de lista do WAI-ARIA e o do select do navegador.
- **O foco do documento** é posto pelo `Ancorado` ao abrir, no cursor (`[role="option"].kb`); numa lista sem cursor, como a da velocidade do player, na marcada, e sem marcada, na primeira ligada, uma procura de cada vez (`Ancorado.jsx:77-81`). Com a marcada e a primeira num seletor só, separadas por vírgula, o `querySelector` devolveria a primeira da lista: o foco ficaria numa linha e o cursor em outra.

O efeito: ao abrir uma única com o terceiro escolhido, o foco e o anel (`--focus-ring`, que o design system desenha na linha `.kb`, `extras.css:78`) estão no escolhido. A primeira seta anda a partir dele e leva o foco junto; o Enter, ouvido no `listbox`, escolhe a linha do cursor. O Selecionar todos fica fora das setas: tem `tabIndex 0` sempre, e se chega nele com Shift+Tab; lá, o Enter e o Espaço são dele (`stopPropagation`, `Lista.jsx:103`) e alternam todos.
- O cursor (`.opt.kb`) **fica à vista**: ao abrir e a cada tecla, a lista rola o mínimo, só dentro dela (`:43-50`).
- Quando quem andou foi o teclado, o foco do documento vai junto pro item, e o **anel do teclado** (`--focus-ring`, para dentro, `outline-offset: -2px`) segue as setas (`extras.css:78`). Com o mouse, o cursor segue o mouse sem mover o foco, e o anel não aparece (P16).
- Só a linha do cursor entra no Tab (`tabIndex` 0; as outras, -1).

## O mouse e o toque

- Mouse em cima (só com `hover: hover`): fundo `surface-muted`; no escolhido da única, o fundo fica `primary-soft` (`pecas.css:806`). O mouse também leva o cursor do teclado pra linha (`onMouseEnter`, `:116`), sem mover o foco do documento. A linha desligada não acende (`extras.css:77`), mas o cursor do teclado vai pra ela do mesmo jeito.
- A linha desligada (`.dis`): texto `subtle-foreground`, cursor padrão, o clique não faz nada; a caixa da desligada tem a borda `border` (`pecas.css:55`, `:58`).
- No toque (`pointer: coarse`), cada linha de 36 cresce pra 48 de alvo sem mudar o desenho (6 de cada lado, `extras.css:239`).
- No celular, a lista abre dentro da folha de baixo, com o rodapé da folha (`11-filtros.md`, O celular).

## O leitor de tela

- `role="listbox"` com o título como `aria-label`; `aria-multiselectable` na múltipla.
- Cada linha: `role="option"`, `aria-selected`, `aria-disabled` na desligada.
- O Selecionar todos: `role="option"` com `aria-checked` `true`, `false` ou `mixed`.
- O Limpar escondido (múltipla sem marcado) sai do leitor (`aria-hidden`) e do Tab.
- O teclado não aparece escrito na tela (P15); o rodapé só conta.

## O movimento

A lista entra com o popover que a contém: aparece e anda 4 (`--space-1`) na direção em que abre, em `--dur-base` (180) com `--ease`, e sai em `--dur-fast` (120), só apagando (`app.css:67-73`). As linhas trocam de fundo e de cor em `--dur-fast` (`app.css:54-58`). As opções entram juntas, sem fila (M6).

## O campo de escolha (`CampoEscolha`)

O campo dos formulários e dos modais abre a mesma lista (`src/ds/Campos.jsx:220-244`).

```jsx
<CampoEscolha rotulo="UO" obrigatorio valor={uo} aoMudar={setUo} opcoes={opcoesDeUo()} />
```

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `rotulo` | texto | nenhum | o rótulo em cima (`.fh`, 12 peso 600), com UC e UO por extenso (P14: o rótulo de campo leva o nome inteiro) |
| `obrigatorio` | booleano | nenhum | o asterisco (`.rq`); o campo obrigatório não tem o X |
| `ajuda` | texto | nenhum | a linha embaixo (`.hl`) |
| `erro` | texto | nenhum | a borda de erro (`.er`) e a mensagem embaixo, com `CircleX` e `role="alert"`, no lugar da ajuda |
| `valor`, `aoMudar` | | | o valor e a mudança |
| `opcoes` | lista | nenhum | as opções |
| `multipla` | booleano | `false` | a múltipla (com `limite`, a com limite) |
| `placeholder` | texto | `Escolha` | o texto do vazio, em `.pl` |
| `todos` | texto | nenhum | o texto do vazio, antes do `placeholder` |
| `largura` | CSS | `100%` | a largura do campo |
| `desligado` | texto | nenhum | apaga (`.ds`, `aria-disabled`) e diz o porquê na dica |
| `dica` | texto | nenhum | o ícone de informação ao lado do rótulo, com a dica |
| `buscaPlaceholder` | texto | `Buscar` e o nome inteiro do rótulo em minúscula | o placeholder da busca da lista |
| `limite` | número | nenhum | o teto da múltipla |

- O campo: 32 de altura, contorno `input` (`div.in.in-campo`); o rótulo da escolha é um botão (`in-rot`, `aria-haspopup="listbox"`) com o texto escolhido, que se chama pelo rótulo do campo e pelo próprio texto (`aria-labelledby`); no fim, o X (`.fx`, só com valor, fora do obrigatório e do desligado, com o nome `Limpar` e o nome inteiro do rótulo, ou só `Limpar` sem rótulo) e a seta, sempre.
- O texto: na única, o `rotulo` da opção; na múltipla, o `rotulo` com um marcado e `n selecionados` com mais.
- Aberto, o campo fica em foco (`.fc`).
- A lista abre num `Ancorado` com a largura do campo, nunca menos de 280. Ela **não tem título**, então a lista com limite não mostra o contador no alto. A única não tem rodapé; a múltipla tem.
- A busca segue a regra das 7 opções (o campo não liga o `comBusca`). A múltipla do campo tem o Selecionar todos pela regra comum (2 ou mais opções ligadas).
- **Sem título, a lista do campo fica sem nome** (`titulo={null}`, `Campos.jsx:239`): o `listbox` sai sem `aria-label`. A busca (com mais de 7 opções) diz o nome do campo: sem `buscaPlaceholder`, o campo passa `Buscar` e o nome inteiro do rótulo em minúscula (`Buscar motivo`, `Buscar unidade organizacional`), que também é o nome da busca (`Lista.jsx:99`). Passe o `buscaPlaceholder` quando a busca procura mais que o nome (`Buscar nome ou matrícula` na Matrícula dos Locais salvos).
- O erro aparece ao sair do campo ou ao salvar, nunca a cada tecla, e troca a ajuda no mesmo lugar (`Campos.jsx:1-3`).

## O calendário de um dia (`CalendarioDia`)

`src/ds/Calendario.jsx:52-75`. Abre no chip `Data` e no `CampoData`.

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `valor` | `AAAA-MM-DD` ou `null` | nenhum | o dia escolhido |
| `aoMudar` | `(dia ou null)` | nenhum | o dia novo |
| `aoFechar` | função | nenhum | fecha a camada |
| `aceitaFuturo` | booleano | `true` | `false` bloqueia os dias depois de hoje |

- **O mês** abre no do valor, ou no de hoje. O cabeçalho (`.mh`, 32, letra 13 peso 600) tem a seta de antes (`Mês anterior`), o nome (`Setembro 2026`: o mês com maiúscula e o ano) e a seta de depois (`Próximo mês`), botões `.nav` de 28 (`:22-33`).
- **A grade** (`.cal`, `role="grid"`): 7 colunas de 40, a linha dos dias da semana `D S T Q Q S S` (12 peso 600, `muted-foreground`), e 5 semanas, ou 6 quando a sexta tem dia do mês (`diasDoMes`, `:16-20`). A semana começa no domingo.
- **Cada dia** é um botão `.d` de 32, letra 13 tabular, raio `--radius-sm`, com a data inteira como nome (`aria-label="17/09/2026"`):

| Dia | Classe | Como fica |
|---|---|---|
| de outro mês | `.m` | `subtle-foreground` |
| hoje | `.t` | o anel de 1 `primary` por dentro |
| escolhido | `.s` | fundo `primary`, texto `primary-foreground`, peso 600 |
| bloqueado | `.ds` | `subtle-foreground`, riscado (`line-through` em `border-strong`), cursor padrão, `aria-disabled` |
| mouse em cima | `:hover` | fundo `surface-muted` (não no escolhido nem no bloqueado) |

- O clique no dia escolhe e **fecha** (`:63`). O bloqueado não faz nada; a dica nativa (`title`) diz `Esta tela não mostra dia que ainda não chegou`.
- As setas do mês não param: dá pra navegar pros meses futuros mesmo com `aceitaFuturo: false` (os dias ficam bloqueados).
- **O rodapé** (`.pf`): `Hoje · Ontem` à esquerda, links (`.lk-at`, sublinhados em `border-strong`), que escolhem e fecham; `Limpar` à direita (`.btn.gh`, 28), que esvazia e fecha (`:65-72`). Hoje é 17/09/2026 e ontem 16/09/2026 (o relógio fixo).
- O respiro do mês: `12px 16px 14px`.

### O campo de data (`CampoData`)

`Campos.jsx:73-87`: o campo de 32 (`.in.in-bt`, `aria-haspopup="dialog"`) com a data `17/09/2026` tabular, ou `dd/mm/aaaa` em `.pl` quando vazio, e o ícone `Calendar` no fim. Abre o `CalendarioDia` num `Ancorado`.

## O calendário do período (`CalendarioPeriodo`)

`src/ds/Calendario.jsx:94-165`. Abre no chip `Período`, no Mais filtros e no campo Período do Replay.

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `valor` | `{ ini, fim }` ou `null` | nenhum | o intervalo |
| `aoMudar` | `({ ini, fim } ou null)` | nenhum | o intervalo novo |
| `aoFechar` | função | nenhum | fecha a camada |
| `limiteDias` | número | nenhum | o teto do intervalo, contando os dois dias das pontas |
| `aceitaFuturo` | booleano | `false` | `true` libera os dias depois de hoje |

### A anatomia

- **Um mês só**, com as duas setas no cabeçalho, e **os atalhos à esquerda**: coluna de 160 com borda à direita, respiro `14px 10px`, vão 2; cada atalho é um botão `.at` de 32, letra 13 (`extras.css:58-59`, `pecas.css:70`). O mês fica numa coluna de 280, com 20 de respiro nos lados (`.cal-meses`, `extras.css:61`).
- A largura do popover é `LARGURA_DO_PERIODO = 482` (160 dos atalhos, 280 do mês, 20 de cada lado, e a borda).
- **Onde os atalhos não cabem do lado do mês** (a peça com menos de 480: a folha do celular), eles sobem numa linha que quebra, com a borda embaixo, e o mês fica embaixo, no meio. A conta é da largura da própria peça (`@container (max-width: 479px)`, `extras.css:64-70`).
- Abre no mês do fim do período (o fim costuma ser hoje); o começo que caiu no mês de antes aparece marcado nos dias de fora da primeira linha.

### Os atalhos

| Atalho | O maior intervalo | O que dá, com hoje em 17/09/2026 |
|---|---|---|
| `Hoje` | 1 dia | 17/09 a 17/09 |
| `Ontem` | 1 dia | 16/09 a 16/09 |
| `Últimos 7 dias` | 7 dias | 11/09 a 17/09 |
| `Últimos 30 dias` | 30 dias | 19/08 a 17/09 |
| `Este mês` | 31 dias | 01/09 a 17/09 |
| `Mês passado` | 31 dias | 01/08 a 31/08 |

(`ATALHOS`, `:80-87`)

- **O atalho que nunca cabe no limite da tela não aparece** (P7): só entram os de intervalo maior menor ou igual ao `limiteDias`. A conta é pelo maior intervalo, não pelo de hoje, pra lista não mudar com o dia do mês. No Replay, de 7 dias: `Hoje`, `Ontem`, `Últimos 7 dias`. Nas telas de 31 e de 90 dias: os seis.
- O atalho igual ao valor fica marcado (`.at.on`: fundo `primary-soft`, texto `primary`, peso 500).
- Clicar no atalho escolhe e **fecha**.

### Escolher o intervalo

1. **O primeiro clique** marca o começo e espera. O rodapé diz `Escolha o último dia`, ou `Escolha o último dia · até 7 dias` com limite (`:158`).
2. **O mouse** mostra a prévia do intervalo, do começo até o dia sob ele, só pra frente e só até onde dá pra escolher. O mouse que sai do mês apaga a prévia (`:34-35`, `:113`).
3. **O segundo clique** fecha o intervalo e **fecha** o calendário. Clicar antes do começo também vale: as pontas trocam de lugar (`:128`).

- As classes: o começo `.rs` (cheio, raio 6 só à esquerda), o fim `.re` (cheio, raio 6 só à direita), o meio `.r` (fundo `primary-soft`, sem raio), um dia só `.s`, hoje `.t` (`pecas.css:63-67`).
- **O limite** bloqueia, depois do primeiro clique, os dias além dele: a conta é `|dias entre| + 1 > limiteDias` (`:102`).
- **O período não passa de hoje**: os dias depois de hoje ficam riscados, e a seta pra frente para no mês de hoje (apaga, com `aria-disabled`) (`:104-110`).
- **O porquê** aparece na dica do mouse (`title` do dia) e, no clique ou no toque no que está bloqueado, no rodapé, porque no toque não há dica: `O período vai até 7 dias` ou `Esta tela não mostra dia que ainda não chegou` (`:103`, `:125`). A seta pra frente bloqueada também põe o porquê no rodapé.
- **O rodapé** (`aria-live="polite"`): com o intervalo, `16/09/2026 a 17/09/2026 · 2 dias` (`1 dia` com um dia só); o `Limpar` à direita, que esvazia e fecha (`:155-161`).

### O teclado no calendário

Os dias, as setas do mês, os atalhos e os links do rodapé são botões: Tab passa por eles, Enter e Espaço acionam. O código não tem setas pra andar entre os dias. Esc fecha a camada (`Ancorado`).

## Faça e não faça

**Faça**

- Use `Opcoes` pra toda escolha de lista; não faça outra.
- Mantenha a caixa no fim do nome na múltipla (P5) e o tique com o fundo na única (P16).
- Dê às opções o mesmo texto da célula que elas filtram (P3).
- Use `chip` na opção quando o chip precisar de um texto mais curto que a lista.
- Use `busca` na opção pra procurar pelo que não aparece (a matrícula, a placa).
- Ponha `limiteDias` no período e deixe o calendário esconder o atalho que não cabe.

**Não faça**

- Não abra a lista com o foco na busca.
- Não reordene a lista enquanto ela está aberta.
- Não escreva no rodapé nem no vazio como usar o teclado (P15).
- Não deixe a lista aberta mudar de lugar quando o rodapé aparece ou o Limpar some: aberta pra cima, ela guarda o lugar do rodapé, e o Limpar some sem mexer nele.
- Não ponha o Selecionar todos na lista com limite.
- Não mostre atalho de período maior que o limite da tela (P7).

## De onde vem

- Código: `06-prototipo/app/src/ds/Lista.jsx` (a lista inteira), `src/ds/Campos.jsx:73-87` (`CampoData`) e `:219-244` (`CampoEscolha`), `src/ds/Calendario.jsx` (os dois calendários), `src/ds/Ancorado.jsx` (a camada), `src/dados/formatos.js:84-86` (`normaliza` e `bate`), `src/simulacao/relogio.js` (`HOJE`, `ONTEM`, `diasEntre`).
- CSS: `src/ds/pecas.css:44-71` (popover, título, rodapé, opção, caixa, calendário, atalho), `:806` (o mouse); `src/ds/extras.css:52-96` (calendário, período, link, opção, o vazio da busca, a largura do `.ajusta`, o rodapé vazio, busca em foco), `:313-319` (Selecionar todos e caixa em parte).
- Leis e decisões: P3, P4, P5, P7, P14, P15, P16, M4, M6; `09-interacao/filtros.md`; `09-interacao/controles.md`; `03-design-system/movimento.md`.
