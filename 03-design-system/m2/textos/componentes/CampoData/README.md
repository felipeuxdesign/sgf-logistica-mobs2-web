O campo de uma data só: mostra `dd/mm/aaaa` e abre o calendário de um mês (`CalendarioDia`), que fecha no primeiro clique, com `Hoje · Ontem` e `Limpar` no rodapé.

## Quando usar

- Uma data num formulário: `Data inicial` e `Data final` do exportar (Log de alterações, Indicadores operacionais), da Consulta por ponto; o início e o fim da vigência; a data da escala.
- Duas datas que formam um período **dentro de um formulário**, cada uma no seu campo, com a comparação feita pela tela (`A data final vem depois da inicial`).

## Quando não usar

| Em vez de | Use |
|---|---|
| o período de uma tela, na barra de filtros | o chip de período com o `CalendarioPeriodo` (um mês, os atalhos do lado, fecha no segundo clique) |
| a data de uma tela, na barra de filtros | o chip de data (o mesmo `CalendarioDia`, aberto pelo chip) |
| data que a pessoa precisa digitar rápido, de outro sistema | o `CampoData` digitável dos Relatórios (`src/telas/T12-relatorios/pecas/Campos.jsx:62`): aceita `17/09/2026`, `17-09-2026` e `17092026`, e a seta pra baixo abre o calendário |
| hora | `CampoHora` |

## Anatomia

```
.f
├── label.fh                      o rótulo (sem htmlFor nesta peça)
├── button.in.in-bt               o campo: aria-haspopup="dialog", aria-expanded
│   ├── span > span.tab-num       a data em dd/mm/aaaa, algarismo tabular
│   │   ou span > span.pl         o vazio: "dd/mm/aaaa" em muted-foreground
│   └── svg.i16 (Calendar)        o ícone à direita, em muted-foreground
├── span.hl / span.hl.er          a ajuda ou o erro
└── (portal) div.pop.cam-pop      a camada ancorada, role="dialog", aria-label={rotulo}
    ├── div (12 16 14)            o mês
    │   ├── .mh                   ‹  Setembro 2026  ›
    │   └── .cal role="grid"      D S T Q Q S S e os dias (button.d)
    └── .pf                       Hoje · Ontem            Limpar
```

### O campo

| Parte | Medida e token | Fonte |
|---|---|---|
| Caixa | a `.in` (32, contorno `--input`, raio `--radius-sm`, fundo `--surface`, 13/20), como botão: largura 100% da coluna, texto à esquerda, cursor de mão | `src/ds/pecas.css:154`, `src/ds/extras.css:147` |
| Texto | `fData(valor)`: `2026-09-16` vira `16/09/2026` (`src/dados/formatos.js:47`), em `.tab-num` | `src/ds/Campos.jsx:79` |
| Vazio | `dd/mm/aaaa` em `.pl` (`--muted-foreground`) | `src/ds/pecas.css:156` |
| Ícone | `Calendar` de 16, `--muted-foreground` | `src/ds/pecas.css:157` |
| Aberto | a caixa ganha `.fc` (contorno `--primary` e o halo de 3 `--focus-glow`) enquanto o calendário está aberto | `src/ds/Campos.jsx:78` |

### O calendário (`CalendarioDia`, `src/ds/Calendario.jsx:52`)

| Parte | Medida e token | Fonte |
|---|---|---|
| Camada `.pop` | 340 de largura, fundo `--surface`, borda 1 px `--border`, raio `--radius-md` (8), sombra `--shadow-md` | `src/ds/pecas.css:44` |
| Respiro do mês | `12px 16px 14px`, vão de 6 entre o cabeçalho e a grade | `src/ds/Calendario.jsx:60` |
| Cabeçalho `.mh` | 32 de altura, 13 px peso 600; o nome do mês com a primeira letra maiúscula e o ano (`Setembro 2026`) | `src/ds/pecas.css:68`, `Calendario.jsx:28` |
| Setas `.nav` | 28 × 28, raio `--radius-sm`, fundo transparente; `Mês anterior` e `Próximo mês` | `src/ds/pecas.css:69`, `Calendario.jsx:27-31` |
| Grade `.cal` | 7 colunas de 40, 2 px entre as linhas, centrada | `src/ds/pecas.css:59` |
| Semana `.wd` | `D S T Q Q S S`, o domingo primeiro; 28 de altura, 12 px peso 600, `--muted-foreground` | `src/ds/pecas.css:60`, `Calendario.jsx:12` |
| Dia `.d` | 32 de altura, 13 px tabular, `--foreground`, raio `--radius-sm` | `src/ds/pecas.css:61` |
| Rodapé `.pf` | linha de cima 1 px `--border`, respiro `8px 14px`, 12/16 `--muted-foreground`; à esquerda `Hoje · Ontem` (`.lk-at`, sublinhado em `--border-strong` a 3 px), à direita `Limpar` (`btn gh`, 28 de altura, respiro `0 --space-2`) | `src/ds/pecas.css:48`, `src/ds/extras.css:71`, `Calendario.jsx:65-72` |

A grade mostra 5 semanas, ou 6 quando a 6ª tem dia do mês (`diasDoMes`, `Calendario.jsx:16-20`). Os dias de fora do mês aparecem apagados e também se escolhem.

## Props

### `CampoData` (`src/ds/Campos.jsx:73`)

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `rotulo` | texto | | o rótulo e o nome da camada (`aria-label` do `role="dialog"`) |
| `obrigatorio` | booleano | | o asterisco |
| `ajuda` | texto | | a linha de ajuda |
| `erro` | texto | | o erro: `.er` na caixa e a mensagem embaixo |
| `valor` | texto ISO `aaaa-mm-dd` ou `null` | | a data |
| `aoMudar(iso)` | função | | recebe a data escolhida, ou `null` no Limpar |
| `aceitaFuturo` | booleano | `true` | com `false`, os dias depois de hoje ficam bloqueados |
| `largura` | CSS | `'100%'` | a largura da coluna |

Não há `desligado`, `aoSair`, `placeholder` nem `id`. O vazio é sempre `dd/mm/aaaa`; quem precisa de outro vazio monta como os Parâmetros (`CampoDataComVazio`, com `vazio = 'Sem data de fim'` no Até da vigência, `src/telas/T04-parametros/pecas.jsx:52`) ou as Rotas (`CampoDiaT02`, `src/telas/T02-rotas/campos.jsx:30`).

### `CalendarioDia` (`src/ds/Calendario.jsx:52`)

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `valor` | ISO ou `null` | | o dia escolhido (cheio) |
| `aoMudar(iso)` | função | | recebe o dia, `HOJE`, `ONTEM` ou `null` |
| `aoFechar` | função | | chamada depois de escolher, de Hoje, de Ontem e de Limpar |
| `aceitaFuturo` | booleano | `true` | bloqueia os dias depois de `HOJE` |

O calendário abre no mês do `valor` ou, sem valor, no mês de hoje (`Calendario.jsx:53-54`). `HOJE` é o dia fixo do mock, `2026-09-17` (`src/simulacao/relogio.js:5`), e `ONTEM` é `2026-09-16`.

## Comportamento

- **Abrir e fechar**: o clique no campo abre a camada ancorada; o segundo clique no campo fecha (`setAberto((v) => !v)`, `Campos.jsx:78`). Esc, o clique fora e o próprio campo fecham, e o Esc devolve o foco pro campo (`src/ds/Ancorado.jsx:58-69`).
- **Onde abre**: 4 abaixo do campo, alinhada pela esquerda; sem espaço embaixo, abre em cima; passou da direita da janela, alinha pela direita; vai até 24 do fim da janela e rola por dentro (`Ancorado.jsx:12-43`).
- **Escolher** um dia fecha na hora: `aoMudar(dia)` e `aoFechar()` (`Calendario.jsx:63`). Não há botão de confirmar.
- **Hoje** e **Ontem** escolhem e fecham (`Calendario.jsx:67-69`).
- **Limpar** manda `null` e fecha, também no campo obrigatório: a tela é quem diz que falta (`Calendario.jsx:71`).
- **As setas** trocam o mês, passando de dezembro pra janeiro do ano seguinte e de janeiro pra dezembro do anterior (`Calendario.jsx:55`).
- **Sem futuro** (`aceitaFuturo={false}`): o dia depois de hoje fica riscado e apagado (`.ds`), o clique nele não faz nada, e o porquê vai no `title` do dia: `Esta tela não mostra dia que ainda não chegou` (`Calendario.jsx:56`, `:62-63`). A seta `Próximo mês` continua andando (só o calendário do período a bloqueia).
- **O erro de comparação** é da tela, pela prop `erro`. O exportar do Log marca a data final com `A data final vem depois da inicial` e, acima do limite, as duas datas com `Período máximo de 90 dias` (`src/telas/T13-log/ExportarLog.jsx:53-57`); o exportar dos Indicadores faz igual, com o limite da tela (`Período máximo de ${LIMITE} dias`, `src/telas/T11-indicadores-operacionais/ExportarEventos.jsx:66-70`); a Consulta por ponto marca só a final (`src/telas/T07-controle-de-passagem/Consulta.jsx:352-353`). Os Relatórios, com o campo deles, põem a mensagem na data inicial e só o contorno na final (`src/telas/T12-relatorios/Exportar.jsx:53-54`).

## As montagens das telas

O mesmo desenho (`button.in.in-bt` que abre o `CalendarioDia` numa `Ancorado` de classe `pop`) é montado de cinco jeitos:

| Peça | Onde | O que muda | Quem usa |
|---|---|---|---|
| `CampoData` (a peça do ds) | `src/ds/Campos.jsx:73-87` | | Exportar do Log e dos Indicadores, Consulta por ponto |
| `CampoDiaT02` | `src/telas/T02-rotas/campos.jsx:30-45` | o `placeholder` do vazio (`Sem data de fim` no Até); `aria-label` com o rótulo (`:36`); a data sem `.tab-num` | a vigência das Rotas (`Passos.jsx:72-73`) |
| `CampoDataComVazio` | `src/telas/T04-parametros/pecas.jsx:52-67` | o `vazio` do campo; `aria-label` com o rótulo (`:77`); o `.tab-num` no botão; `largura="auto"`; sem ajuda | a vigência dos Parâmetros (`modais.jsx:299-300`) |
| `CampoDia` | `src/telas/T03-programacao-do-dia/pecas/Campos.jsx:173-191` | o `label` ligado ao botão (`htmlFor` e `id`), `aria-required`; o `Limpar` não esvazia (`aoMudar` só com data); sem erro | `Data` da escala avulsa e `Data das escalas` do importar (`ModalAvulsa.jsx:80`, `ModalImportar.jsx:299`) |
| `CampoData` dos Relatórios | `src/telas/T12-relatorios/pecas/Campos.jsx:62-110` | a data se digita (`lerData`); o calendário é o da tela; o erro `A data vai no formato dd/mm/aaaa.` | o Exportar dos Relatórios |

Na barra de filtros, o chip de data abre o mesmo `CalendarioDia` (`src/ds/Filtros.jsx:99`), com `aceitaFuturo` vindo do filtro.

## Estados

### O campo

| Estado | Como aparece | Fonte |
|---|---|---|
| Vazio | `dd/mm/aaaa` em `--muted-foreground` | `Campos.jsx:79` |
| Preenchido | a data tabular em `--foreground` | `Campos.jsx:79` |
| Mouse em cima | contorno `--muted-foreground`; a regra vem depois da do aberto e da do erro, com o mesmo peso, e troca o contorno delas também | `src/ds/pecas.css:819` |
| Foco do teclado | contorno `--primary` e o halo de 3 px `--focus-glow` (`.in:focus-visible`) e, por cima, o anel do sistema (`outline` de 2 px `--primary` a 2 px), que nada no `.in-bt` tira | `pecas.css:820`, `src/ds/app.css:14` |
| Aberto | `.fc`: o mesmo contorno e anel, enquanto a camada está aberta | `Campos.jsx:78` |
| Erro | contorno `--destructive` e a mensagem embaixo; aberto com erro, o anel `--destructive-bg` | `pecas.css:160-161` |
| Toque (`pointer: coarse`) | o alvo cresce 7 px em cima e embaixo, sem mudar o desenho | `src/ds/extras.css:238-240` |

### O dia no calendário

| Estado | Classe | Como aparece | Fonte |
|---|---|---|---|
| Do mês | `.d` | `--foreground`, fundo transparente | `src/ds/pecas.css:61`, `src/ds/extras.css:53` |
| De fora do mês | `.d.m` | `--subtle-foreground` | `pecas.css:62` |
| Hoje | `.d.t` | o anel de 1 px `--primary` por dentro | `pecas.css:63` |
| Escolhido | `.d.s` | fundo `--primary`, `--primary-foreground`, peso 600 | `pecas.css:64` |
| Mouse em cima | `:hover` (não no escolhido nem no bloqueado) | fundo `--surface-muted` | `extras.css:57` |
| Bloqueado | `.d.ds`, `aria-disabled` | `--subtle-foreground`, riscado em `--border-strong`, cursor normal | `extras.css:54` |

Hoje escolhido leva `.t` e `.s` juntos: o anel some no fundo da mesma cor.

As setas `.nav` não mudam com o mouse em cima (não há regra de hover pra elas no CSS); o cursor é a mão de todo `button` (`src/ds/app.css:8`). `Hoje` e `Ontem` vão de `--muted-foreground` a `--foreground` com o mouse (`src/ds/extras.css:72`).

## Teclado e leitor de tela

- O campo é um `button`: o Tab para nele, e Enter ou Espaço abrem.
- Ao abrir pelo teclado ou pelo mouse, o foco vai pro primeiro botão da camada, o `Mês anterior` (`Ancorado.jsx:71-84`).
- Dentro da camada, o Tab anda pelos botões na ordem: as duas setas, os dias (cada um com o nome `dd/mm/aaaa`, como `17/09/2026`), `Hoje`, `Ontem` e `Limpar`. As setas do teclado não andam entre os dias.
- Esc fecha e devolve o foco pro campo. O clique fora fecha sem mexer no foco.
- A camada é `role="dialog"` com o nome do rótulo (`Data inicial`). A grade é `role="grid"`; os nomes da semana são `aria-hidden`.
- O dia bloqueado tem `aria-disabled="true"` e continua no Tab.
- O `label` do `CampoData` não aponta pro botão (a peça não passa `id` ao `Campo`), então o nome do botão é só o texto dele (`16/09/2026` ou `dd/mm/aaaa`). As montagens das telas põem o rótulo no nome: `aria-label={`${rotulo}: ${valor ? fData(valor) : placeholder}`}` (`src/telas/T02-rotas/campos.jsx:36`, `src/telas/T04-parametros/pecas.jsx:58`). Faça assim.
- A tela não escreve tecla nenhuma (lei P15).

## Toque e celular

- O campo cresce até 44 no toque (`.in-bt::before`, `src/ds/extras.css:240`). `Hoje` e `Ontem` também (`.lk-at::after`, `extras.css:254`), e o `Limpar` (`.btn::before`).
- Os dias (40 × 32) e as setas (28 × 28) não têm alvo maior.
- O `CampoData` abre a mesma camada ancorada em qualquer largura; no celular, a Consulta por ponto usa o mesmo campo (`Consulta.jsx:351`).
- O dia bloqueado não abre dica no toque: o `title` só aparece com o mouse.

## Movimento

| O quê | Entrada | Saída | Fonte |
|---|---|---|---|
| A camada do calendário | aparece e anda 4 (`--space-1`) na direção em que abre: abrindo pra baixo, vem de 4 acima; pra cima, de 4 abaixo. `--dur-base` (180 ms), `--ease` | some, sem deslocar, em `--dur-fast` (120 ms) | `src/ds/app.css:67-73`; movimento.md, Popover; leis M3, M4, M5 |
| Foco e aberto do campo | na hora | | `src/ds/app.css:61` |
| Mouse em cima de dia, campo e erro | troca de cor em `--dur-fast` | | `app.css:54-58`, `extras.css:202-203` |
| Trocar de mês | na hora, sem deslizar | | `Calendario.jsx:55` |

## Texto

- **Rótulo**: `Data inicial`, `Data final`, `Data`, `Data das escalas`; na vigência, `Vigência a partir de` e `Até` (Parâmetros, `src/telas/T04-parametros/modais.jsx:299-300`) ou `Vigente a partir de` e `Até` (Rotas, `src/telas/T02-rotas/Passos.jsx:72-73`).
- **Vazio**: `dd/mm/aaaa`; o Até da vigência diz `Sem data de fim`.
- **Data**: sempre `dd/mm/aaaa`, com zero à esquerda (`07/09/2026`).
- **Mês**: o nome por extenso com a primeira maiúscula e o ano (`Setembro 2026`).
- **Rodapé**: `Hoje`, `Ontem`, `Limpar`, com ` · ` entre Hoje e Ontem.
- **O porquê do bloqueado**: `Esta tela não mostra dia que ainda não chegou`.
- **Erros das telas**: `A data final vem depois da inicial`, `Período máximo de 90 dias` (sem ponto final); na vigência dos Parâmetros, `O fim da vigência vem depois do início.` (com ponto, `modais.jsx:300`).

## Faça e não faça

| Faça | Não faça |
|---|---|
| Um `CampoData` por data, e a comparação na tela | Comparar as datas dentro da peça |
| `aceitaFuturo={false}` onde a tela só mostra o que já aconteceu (o exportar dos Indicadores, `src/telas/T11-indicadores-operacionais/ExportarEventos.jsx:66`) | Deixar escolher um dia que a tela não tem |
| O rótulo no nome acessível do botão | Confiar no `label` sem `htmlFor` |
| Fechar no primeiro clique | Um botão de confirmar a data |

## De onde vem

| O quê | Arquivo e linha |
|---|---|
| `CampoData` | `06-prototipo/app/src/ds/Campos.jsx:73-87` |
| `CalendarioDia` e o `Mes` | `06-prototipo/app/src/ds/Calendario.jsx:12-75` |
| A camada ancorada | `06-prototipo/app/src/ds/Ancorado.jsx` |
| `.pop`, `.pf`, `.cal`, `.wd`, `.d`, `.mh`, `.nav` | `06-prototipo/app/src/ds/pecas.css:44`, `:48`, `:59-69` |
| `.in-bt`, os dias, `.lk-at`, o toque | `06-prototipo/app/src/ds/extras.css:52-57`, `:71-72`, `:147`, `:233-263` |
| A entrada e a saída da camada | `06-prototipo/app/src/ds/app.css:67-73` |
| `fData`, `HOJE`, `ONTEM`, `NOMES_MES` | `src/dados/formatos.js:47`, `src/simulacao/relogio.js:5`, `:13`, `:26` |
| Uso real | `src/telas/T13-log/ExportarLog.jsx:53-57`; `src/telas/T11-indicadores-operacionais/ExportarEventos.jsx:66-70`; `src/telas/T07-controle-de-passagem/Consulta.jsx:351-353` |

As leis que regem: V4 (o vazio em muted), V6 (a data tabular), V7 (a sombra só no que flutua), P7 (o dia bloqueado diz o porquê), P15, M3, M4, M5; a folha 07 (Data e período: o dia único fecha no primeiro clique) e, em `09-interacao/controles.md`, Campo de número, hora e data.
