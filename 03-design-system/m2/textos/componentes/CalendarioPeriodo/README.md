O calendário do período: um mês só com os atalhos do lado, que escolhe o intervalo em dois cliques, respeita o limite de dias da tela e não passa de hoje.

## Quando usar

- **O recorte de um intervalo de dias**, no chip `Período` da barra (`Filtros.jsx:100`, aberto em `134`), no campo do Mais filtros (`Filtros.jsx:174`, com a mesma largura) e no campo Período do painel do Replay (`T06-replay/pecas/Campos.jsx:24`). Os limites de cada tela:

| Tela | Limite (`limiteDias`) | De onde |
|---|---|---|
| T06 Replay | 7 | `replay.json`, `limites.dias` (`T06-replay/dados.js:9`) |
| T07 Controle de passagem · Tripulações | 31 | `relatorios.json`, o `limite.dias` do relatório Controle de tripulações (`T07-controle-de-passagem/dados.js:309`) |
| T10 Registros de áreas | 31 | `registros.json`, `periodo_padrao.limite_dias` |
| T11 Indicadores · Eventos de condução | 31 | `indicadores.json`, `eventos_de_conducao.limite_dias` |
| T13 Log | 90 | `log.json`, `periodo_padrao.limite_dias` |

- **Não use pra um dia só:** é o `CalendarioDia` (no `CampoData` e no chip `Data`), que fecha no primeiro clique e tem Hoje e Ontem no rodapé (`Calendario.jsx:52`).
- **Não use dois `CampoData`** pra fazer um período num filtro. Os modais de exportação, que pedem data e hora de início e de fim, usam dois `CampoData` e dois `CampoHora`, com o erro do limite no campo (`T13-log/ExportarLog.jsx:52` a `57`).

## Anatomia

```
┌ .pop (482) ──────────────────────────────────────────────────┐
│ .cal-atalhos (160) │ .cal-meses                              │
│ Hoje               │  ‹      Setembro 2026      ›            │ <- .mh: 32, 13 px 600; .nav 28 × 28
│ Ontem              │  D  S  T  Q  Q  S  S                    │ <- .wd: 28, 12 px 600, muted
│ Últimos 7 dias     │ 30 31  1  2  3  4  5                    │ <- .d: 32, 13 px tabular; .cal: 7 colunas de 40
│ Últimos 30 dias    │  …    [16][17] 1̶8̶ 1̶9̶                  │
│ Este mês           │                                         │
│ Mês passado        │                                         │
├──────────────────────────────────────────────────────────────┤
│ 16/09/2026 a 17/09/2026 · 2 dias                    Limpar   │ <- .pf
└──────────────────────────────────────────────────────────────┘
```

| Parte | Classe | Medida (do CSS) |
|---|---|---|
| A largura aberta | `LARGURA_DO_PERIODO` | 482: os atalhos (160) e o mês (280, com 20 de cada lado), mais a borda da camada (`Calendario.jsx:89` e `90`); o gatilho passa ela pro `Ancorado` (`Filtros.jsx:131` e `135`; no Replay, com `alinha="fim"`) |
| A peça | `.cal-periodo` | `container-type: inline-size`: ela mede a própria largura (`extras.css:64`) |
| O corpo | `.cal-corpo` | flex em linha (`extras.css:65`) |
| Os atalhos | `.cal-atalhos` | 160 de largura, respiro 14 10, borda direita `border`, coluna com vão de 2 (`extras.css:58`) |
| O atalho | `button.at` | 32 de altura, 0 10, `radius-sm`, 13 px, numa linha; texto `foreground`, à esquerda (`pecas.css:70`, `extras.css:59`) |
| O mês | `.cal-meses` | respiro 12 20 14, grade de uma coluna de 280, no meio (`extras.css:61`) |
| O cabeçalho do mês | `.mh` | 32 de altura, 13 px 600; o nome do mês com a primeira letra em maiúscula e o ano (`Setembro 2026`); as setas `.nav` de 28 (`pecas.css:68` e `69`) |
| Os dias da semana | `.wd` | `D S T Q Q S S`, o domingo primeiro; 28 de altura, 12 px 600, `muted-foreground`; `aria-hidden` (`Calendario.jsx:12` e `36`) |
| A grade | `.cal`, `role="grid"` | 7 colunas de 40, 2 entre as linhas (`pecas.css:59`); 5 semanas, ou 6 quando a 6ª tem dia do mês (`Calendario.jsx:16` a `20`) |
| O dia | `button.d` | 32 de altura, 13 px tabular, `radius-sm` (`pecas.css:61`) |
| O rodapé | `.pf` | o texto (`aria-live="polite"`) e o Limpar, `button.btn.gh` de 28 de altura (`Calendario.jsx:156` a `161`) |

### As marcas do dia

| Classe | Quando | Como fica |
|---|---|---|
| `.m` | dia de fora do mês (as pontas da grade) | texto `subtle-foreground` (`pecas.css:62`) |
| `.t` | hoje (17/09/2026, o relógio fixo) | anel de 1 em `primary`, por dentro (`pecas.css:63`) |
| `.s` | o dia único escolhido, o primeiro clique, ou o intervalo de um dia só (começo igual ao fim) | fundo `primary`, texto `primary-foreground`, 600 (`pecas.css:64`) |
| `.rs` e `.re` | o começo e o fim do intervalo | fundo `primary`, 600; raio 6 só do lado de fora (`pecas.css:66` e `67`) |
| `.r` | os dias do meio | fundo `primary-soft`, sem raio (`pecas.css:65`) |
| `.ds` | bloqueado (depois de hoje, ou além do limite) | texto `subtle-foreground`, riscado em `border-strong`, cursor normal (`extras.css:54`) |

## Props

Da assinatura em `Calendario.jsx:94`.

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `valor` | `{ ini, fim }` em ISO (`2026-09-16`) ou `null` | nenhum | o intervalo marcado; o mês que abre é o do `fim` (ou do `ini`, ou de hoje) |
| `aoMudar` | `({ ini, fim })` ou `(null)` | nenhum | no segundo clique, no atalho e no Limpar (com `null`) |
| `aoFechar` | função | nenhum | fecha a camada, depois do segundo clique, do atalho e do Limpar |
| `limiteDias` | número | nenhum | o maior intervalo, contando o primeiro e o último dia |
| `aceitaFuturo` | booleano | `false` | com `false`, os dias depois de hoje bloqueiam e a seta pra frente para no mês de hoje |

O módulo também exporta `LARGURA_DO_PERIODO` (482). No pacote do artefato só a peça está no `window.M2`.

## As regras, uma por uma

1. **Abre no mês do fim do período** (`Calendario.jsx:97`), que costuma ter o hoje. O começo que caiu no mês de antes aparece marcado nos dias de fora da primeira linha, e a seta volta um mês.
2. **Dois cliques**: o primeiro marca o começo (`.s`) e o rodapé pede `Escolha o último dia` (com limite, `Escolha o último dia · até 7 dias`); o segundo fecha o intervalo, na ordem certa mesmo clicando antes do primeiro, e a camada fecha (`Calendario.jsx:123` a `130`).
3. **A prévia do intervalo segue o mouse**, depois do primeiro clique, só até onde dá pra escolher e só pra frente; o mouse que sai do mês apaga a prévia (`Calendario.jsx:35` e `111` a `113`). Enquanto a prévia aparece, o rodapé já mostra a conta dela (`05/09/2026 a 09/09/2026 · 5 dias`), no lugar do pedido do último dia (`Calendario.jsx:158`). Antes do primeiro clique o intervalo marcado é o do `valor`; depois, só o novo.
4. **O período não passa de hoje**: com `aceitaFuturo` falso, todo dia depois de hoje é `.ds`, e a seta pra frente fica apagada (`.nav.ds`, `aria-disabled`) no mês de hoje (`Calendario.jsx:103` a `105`; `extras.css:56`).
5. **O limite de dias** vale depois do primeiro clique: o dia que faria o intervalo passar de `limiteDias`, contando as duas pontas, fica `.ds` (`Calendario.jsx:102`). A conta vale pros dois lados (`Math.abs`): com 7 e o primeiro clique em 05/09, dá pra escolher de 30/08 a 11/09; antes de 30/08 e de 12/09 em diante, riscado.
6. **O bloqueado explica** (P7): a dica do mouse é o `title` do dia, e o clique ou o toque no bloqueado põe o porquê no rodapé, no lugar da conta (`Calendario.jsx:101`, `125` e `157`). Passar o mouse num dia livre tira o aviso.
7. **Os atalhos que nunca cabem não aparecem** (P7): cada atalho tem o maior intervalo que pode dar, e só aparece se ele cabe no limite da tela (`Calendario.jsx:80` a `87` e `131`). A conta é pelo maior intervalo, e não pelo de hoje, pra lista não mudar com o dia do mês.

| Atalho | Maior intervalo | Com hoje em 17/09/2026 |
|---|---|---|
| `Hoje` | 1 | 17/09 a 17/09 |
| `Ontem` | 1 | 16/09 a 16/09 |
| `Últimos 7 dias` | 7 | 11/09 a 17/09 |
| `Últimos 30 dias` | 30 | 19/08 a 17/09 |
| `Este mês` | 31 | 01/09 a 17/09 |
| `Mês passado` | 31 | 01/08 a 31/08 |

   Com 7 dias (Replay), ficam `Hoje`, `Ontem` e `Últimos 7 dias`; com 31 ou 90, os seis; sem limite, os seis. O atalho escolhe e fecha. O que bate com o `valor` fica `.on`: fundo `primary-soft`, texto `primary`, 500 (`pecas.css:71`, `extras.css:59`).
8. **O rodapé** diz, nesta ordem: o aviso do bloqueado; ou o intervalo e a duração (`16/09/2026 a 17/09/2026 · 2 dias`, `17/09/2026 a 17/09/2026 · 1 dia`); ou o pedido do último dia; ou nada. O Limpar desfaz o primeiro clique, apaga o aviso, manda `null` e fecha (`Calendario.jsx:161`). No Replay o período é obrigatório: a tela ignora o `null` (`T06-replay/pecas/Campos.jsx:39`), e o Limpar só fecha.
9. **Onde os atalhos não cabem do lado do mês** (a peça com menos de 480, a folha do celular), eles viram uma linha que quebra, em cima, com a borda embaixo, e o mês fica no meio (`extras.css:66` a `69`). A conta é da largura da própria peça, em qualquer lugar onde ela abra.

## Estados

| Estado | Como fica |
|---|---|
| Fechado com valor | o intervalo marcado (`.rs`, `.r`, `.re`) e a conta no rodapé |
| Primeiro clique | o começo em `.s`, os bloqueados do limite riscados e o pedido no rodapé |
| Hover num dia | fundo `surface-muted`, fora dos `.s`, `.rs`, `.re` e `.ds` (`extras.css:57`, só com mouse) |
| Hover num atalho | fundo `surface-muted`, fora do `.on` (`extras.css:60`) |
| Bloqueado | riscado, sem hover; o clique dá o aviso no rodapé |
| Seta pra frente no mês de hoje | `subtle-foreground`, `aria-disabled`; o clique dá o aviso (`Esta tela não mostra dia que ainda não chegou`) |
| Vazio (`valor` nulo) | abre no mês de hoje, sem marca, rodapé sem texto |

## Teclado e leitor de tela

- **Ao abrir, o foco vai pro primeiro botão da camada** (`Ancorado.jsx:81`), o atalho `Hoje` (medido). Esc fecha e devolve o foco pro gatilho (medido com um botão de gatilho).
- **Cada dia, cada atalho e as setas são botões**: o Tab passa por eles, Enter e Espaço clicam. A grade não anda pelas setas do teclado (`Calendario.jsx:35` a `47`).
- **O nome de cada dia é a data inteira** (`aria-label="16/09/2026"`); o bloqueado tem `aria-disabled` e o porquê no `title`. O nome não diz se o dia é hoje, se está escolhido ou no intervalo: isso é só cor.
- **O rodapé é `aria-live="polite"`**: o pedido do último dia, a conta e o porquê do bloqueio são lidos quando mudam.
- **Esc e clique fora fecham** a camada que abriu o calendário (`Ancorado`).

## Toque e celular

- **No toque não há dica**: o porquê do bloqueado aparece no rodapé, no toque (`Calendario.jsx:1` a `5`, P7).
- **No celular, o período abre numa folha de baixo**: o chip vai pra folha de Filtros, e o campo Período do Replay abre a folha da tela (`emFolha`, `T06-replay/pecas/Campos.jsx:35`). Ali a peça tem menos de 480 e os atalhos sobem.
- **Os dias (40 × 32), os atalhos (32) e as setas (28) não ganham área a mais no toque**: não estão na lista do `pointer: coarse` (`extras.css:238`). A grade de 40 com 2 entre as linhas é o alvo.

## Movimento

- **A camada** entra em `--dur-base` andando 4 na direção em que abre e sai em `--dur-fast` (`app.css:66` a `71`); na folha do celular, a folha sobe em `--dur-slow` e volta em `--dur-base`.
- **Os dias e os atalhos trocam no lugar**, sem transição (`.d` e `.at` não estão na lista de `app.css:54`).

## Texto

- **Os atalhos**: `Hoje`, `Ontem`, `Últimos 7 dias`, `Últimos 30 dias`, `Este mês`, `Mês passado`.
- **O mês**: `Setembro 2026` (o nome de `relogio.NOMES_MES`, com a primeira em maiúscula, e o ano).
- **As setas**: `Mês anterior`, `Próximo mês` (no `aria-label`).
- **O rodapé**: `16/09/2026 a 17/09/2026 · 2 dias`, `17/09/2026 a 17/09/2026 · 1 dia`, `Escolha o último dia`, `Escolha o último dia · até 7 dias`.
- **O porquê**: `O período vai até 7 dias` e `Esta tela não mostra dia que ainda não chegou`, sem ponto.
- **O chip e o campo fechados** mostram o período como `16/09 a 17/09/2026`, e um dia só como `17/09/2026` (`formatos.periodo`, `formatos.js:56`); o campo do Replay escreve as duas datas inteiras, `17/09/2026 a 17/09/2026` (`T06-replay/pecas/Campos.jsx:32`).

## Fazer e não fazer

- **Faça** o limite vir do mock da tela (`limite_dias`), nunca escrito à mão.
- **Faça** a camada com `LARGURA_DO_PERIODO`; no fim da linha, abra alinhado pela direita (`alinha="fim"`).
- **Não** mostre dois meses (a folha 07 desenha dois; o código mostra um só).
- **Não** deixe um atalho apagado pra sempre: ele não aparece (P7).
- **Não** aceite dia futuro numa tela que mostra o que já aconteceu.

## De onde vem no código

- A peça: `06-prototipo/app/src/ds/Calendario.jsx:94` a `164`; o mês: `22` a `50`; os atalhos: `80` a `87`; a largura: `90`.
- O relógio: `src/simulacao/relogio.js` (`HOJE`, `ONTEM`, `somaDias`, `diasEntre`, `diaDaSemana`, `NOMES_MES`).
- O CSS: `src/ds/pecas.css:59` a `71`; `src/ds/extras.css:52` a `70`.
- Os gatilhos: `src/ds/Filtros.jsx:100`, `131`, `135` e `174`; `src/telas/T06-replay/pecas/Campos.jsx:24` a `44`.
- As leis: P7, V6, M3, M4; `09-interacao/filtros.md` (Data e Período).

## Divergências conhecidas (o código vence)

- **As setas do teclado não andam na grade.** `09-interacao/controles.md` diz que as setas andam dentro do calendário; o código não trata tecla nenhuma e a grade tem `role="grid"` sem linhas nem células.
- **A dica do bloqueado é o `title` do navegador**, não a `Dica` do M2 (a espera de 300 e o desenho da folha 09).
