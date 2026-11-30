# Tipografia

Uma família, quatro pesos e sete degraus (lei V5). Todo número em algarismo tabular (lei V6). O texto que não cabe corta com reticências e mostra o inteiro na dica.

## A fonte

- **Inter 4.0, dos arquivos.** Quatro `@font-face` com `font-display: swap`, um por peso: `inter-400.woff2`, `inter-500.woff2`, `inter-600.woff2` e `inter-700.woff2` (`05-recursos/fontes/inter-arquivos.css`, linhas 2 a 5), importados uma vez na entrada do app (`06-prototipo/app/src/main.jsx:6`). Nada de Google Fonts nem de fonte carregada da rede.
- **A pilha:** `--font: Inter, system-ui, sans-serif` (`tokens.css:115`). O `body` lê `var(--font)` (`src/ds/pecas.css:5`), e o botão e o campo herdam a fonte inteira (`button,input{font:inherit;color:inherit}`, `:8`).
- **Texto suavizado:** o `body` leva `-webkit-font-smoothing: antialiased` e `-moz-osx-font-smoothing: grayscale` (`:5`). No Mac, sem isso, o texto claro no fundo escuro engrossa e parece de outro peso; não muda tamanho nem medida.
- **No SVG do mapa**, o texto declara a família (`fontFamily="Inter, sans-serif"`) porque o SVG não herda do CSS da página em todo lugar (`src/mapa/marcadores.jsx:33`, `:105`).

## Os pesos

| Peso | Onde |
|---|---|
| 400 | texto corrido, célula de tabela, campo, linha secundária, ajuda |
| 500 | botão (`.bt`, `.btn`), aba (`.tab`), o valor do chip (`.chip b`), o item ativo da sidebar (`.it.on`), o escolhido da lista (`.opt.sel`, `.lb .li.sel`), o link (`.lk`), a dica (`.dica`), a etiqueta (`.tgx`) |
| 600 | título de página, de seção e de modal; rótulo de campo (`.fl`, `.fh`); cabeçalho de tabela (`.tbl th`); linha de grupo; o número de indicador; o eyebrow; a contagem (`.badge`, `.cnt`, `.tab .n`); o negrito do texto (`.tbl b`, `.rc b`) |
| 700 | só o número dentro de marcador pequeno: o número da parada no mapa e na sequência (12 px, `src/mapa/marcadores.jsx:105`, `.sq .n`, `src/ds/pecas.css:427`), o agrupamento (`src/mapa/marcadores.jsx:146`), o número da parada no cartão (`.parada-num`, 11 px, `src/ds/extras.css:356`), no detalhe da viagem (`.t08-par-n`, 11 px, `src/telas/T08-gestao-de-viagens/T08.css:109`) e no cartão do mapa da rota (`.t02-cartao-n`, 12 px, `src/telas/T02-rotas/T02.css:102`) |

## Os sete degraus

Cada degrau é um token de atalho (`font: peso tamanho/linha família`) em `tokens.css:116` a `122`. O tamanho, a linha e o peso andam juntos: não troque um sem os outros.

| Token | Peso · tamanho/linha | Papel | Onde aparece no código |
|---|---|---|---|
| `--text-numero-destaque` | 600 · 26/32 | o número de indicador (`1.284,6 km`, `94,2%`), tabular | `.kp .kv` (`src/ds/pecas.css:357`), com `letter-spacing: -0.01em`; a unidade ao lado em 13/500 `--muted-foreground` (`:357`) |
| `--text-titulo-pagina` | 600 · 20/28 | o título da tela na topbar | `.topo h2` (`src/casca/casca.css:68`), com `-0.01em`; o número grande do cartão de totais (`.twn .tv`, `:364`; `.trn-v b`, `:527`) |
| `--text-titulo-secao` | 600 · 16/24 | título de seção, de modal e de folha de baixo; o título da tela no celular | `.gt` (`:12`, com `-0.01em`), `.mdh h3` (`:326`), `.msh .shh h3` (`:749`), `.tela.dmob .topo h2` (`src/casca/casca.css:75`) |
| `--text-corpo-lg` | 400 · 14/22 | o texto do modal e do aviso | `.md-texto` (`src/ds/extras.css:108`); o título do estado em 600 (`.sx b`, `:352`); o botão grande e o campo de formulário em 14 (`.bt.lg`, `:128`; `.fsel`, `:74`) |
| `--text-corpo` | 400 · 13/20 | tabela, controle, menu, lista; em 500 no botão e na aba | `.tbl` (`:332`), `.bt` (`:100`, em 500), `.in` (`:153`), `.chip` (`:17`), `.opt` (`:49`), `.mi` (`:142`), `.it` (`:663`), `.tab` (`:246`, em 500) |
| `--text-meta` | 400 · 12/16 | o secundário, o status, a ajuda, a contagem; em 600 no rótulo de campo e no cabeçalho de tabela | `.lab` (`:14`), `.hl` (`:167`), `.fl` (`:73`, em 600), `.tbl th` (`:333`, em 600), `.tgx` (`:271`, em 500), `.dica` (`src/ds/extras.css:124`, em 500), `.pf` e `.lf` (o rodapé da lista) |
| `--text-eyebrow` | 600 · 11/16, caixa alta, `0,08em` | o rótulo de grupo; o único abaixo de 12 | `.grp` (o grupo da sidebar, `:661`), `.sb-rot` (`Empresa`, `src/casca/casca.css:15` a `19`), `.camadas-mapa-tit` (`Camadas`, `src/ds/extras.css:390`), `.lg .gh` (o grupo da legenda, `:419`) |

**A linha de 18.** Nas linhas de duas linhas com 13 de texto, a primeira linha usa 13 com 18 de altura e a segunda 12/16: a célula de 52 (`.tbl td.two` e `.tbl td.wrap`, `:348` e `:795`), a linha da árvore do Ao vivo (`.trow`, `:402`), a sequência da rota (`.sq`, `:422`), o nome da conta (`src/casca/casca.css:40`). Duas linhas de 18 cabem nos 52 da linha alta (V11).

**O 16 em controle, só no celular.** O campo de busca do celular usa 16 em 400 (`.msr input`, `:719`), com 40 de altura. As ações da folha de baixo do celular usam 16/24 em 400, em linhas de 48: o menu de ações da Gestão de viagens (`.t08-folha-mi`, `src/telas/T08-gestao-de-viagens/T08.css:169`, escrito em px) e as dos Indicadores e do Controle de passagem (`font: var(--text-titulo-secao); font-weight: 400`, `src/telas/T11-indicadores-operacionais/T11.css:134`, `src/telas/T07-controle-de-passagem/T07.css:149`). A linha das camadas na folha de Camadas do celular sobe pra 14 (`.camadas-folha .camadas-mapa-linha`, `src/ds/extras.css:400`).

**O título de cartão e de painel em 14/20.** O título dentro de cartão, de painel e de aviso é 14 em 600 com linha de 20, e não de 22: o cabeçalho do Replay (`.t06-cab-tit`, `src/telas/T06-replay/T06.css:21`), o do painel do Controle de passagem (`.t07-cab-t`, `T07.css:86`), o título do formulário sobre o mapa das Rotas (`.t02-mform-titulo`, `T02.css:91`), o do aviso das Áreas no celular (`T01.css:91`). O 14/22 em 600 fica pro título do estado vazio (`.sx b`, `:319`), o do aviso do Replay (`T06.css:75`) e o do mapa sem nada do Ao vivo (`T05.css:118`).

## O número tabular

Todo número em algarismo tabular: km, horário, percentual, contagem, placa (V6). No código é `font-variant-numeric: tabular-nums`:

- a coluna de número da tabela, alinhada à direita: `.tbl .r` (`:339`); a de texto com número: `.tbl .tn` (`:340`);
- o indicador (`.kp .kv`), a contagem (`.badge`, `.cnt`, `.tab .n`), o rodapé da lista (`.pg`, `:257`), o calendário (`.d`, `:61`), o stepper (`.stp .v`, `:174`);
- a classe utilitária `.tab-num` (`:99`), pra qualquer texto que tenha número;
- no SVG, `style={{ fontVariantNumeric: 'tabular-nums' }}` (o nome da área, `src/mapa/marcadores.jsx:199`).

O número e a unidade nunca quebram separados: o espaço entre eles é o que não quebra, `NB` (U+00A0), e as funções de formato já o põem (`1.284,6 km`, `96,4 km`, `6 min`, `R$ 2,85`; `src/dados/formatos.js:5` a `15`). O percentual vai colado (`94,2%`, `pct()`, `:13`). O número usa o formato do Brasil, com ponto no milhar e vírgula no decimal (`Intl.NumberFormat('pt-BR')`, `:9`).

## O eyebrow

O rótulo de grupo em caixa alta: 600, 11/16, `letter-spacing: var(--eyebrow-tracking)` (`0.08em`, `tokens.css:123`), `text-transform: uppercase`, em `--muted-foreground`. O texto se escreve normal no código (`Planejamento`, `Monitoramento`, `Análise`, `Configurações`, `src/telas/registro.js:5`; `Empresa`) e o CSS põe em caixa alta: o leitor de tela lê a palavra, não as letras. O grupo da sidebar é `aria-hidden` e o nome vai no `role="group"` (`src/casca/Casca.jsx:25` e `26`).

## O texto que não cabe

- **Uma linha:** `white-space: nowrap; overflow: hidden; text-overflow: ellipsis`. É assim no valor do campo (`.in>span`, `:154`), na opção (`.opt > span:first-child`, `:50`), no valor do chip (`.chip b`, `:19`), no título da topbar (`src/casca/casca.css:68`), na empresa da sidebar (`:26`). O placeholder da busca também corta (`.search input::placeholder`, `:40`).
- **Até N linhas:** a peça `TextoCortado` (`src/ds/TextoCortado.jsx:7`), com `linhas = 2` por padrão, corta com `-webkit-line-clamp` (`.texto-cortado`, `src/ds/extras.css:303`) e quebra em qualquer ponto só quando a palavra não cabe (`overflow-wrap: anywhere`).
- **A dica com o texto inteiro só aparece quando cortou de verdade.** A peça mede a caixa (`scrollHeight` e `scrollWidth` contra o tamanho visível) e mede de novo quando a caixa muda (`ResizeObserver`, `:10` a `18`). Cortado, o texto ganha `tabIndex={0}` (a dica abre no foco do teclado), `aria-label` com o texto inteiro e `data-dica-no-toque` (no toque, a dica abre no toque) (`:22` e `23`); o foco tem o anel com `radius-xs` (`extras.css:304`).
- **A segunda linha da conta** da sidebar (o perfil) corta em duas linhas (`-webkit-line-clamp: 2`, `src/casca/casca.css:41` a `44`).
- **Quebra entre blocos** (P4): o bloco que não pode partir vai em `.seg` (`white-space: nowrap`, `:391`); a última palavra não fica sozinha (`semViuva()`, `src/dados/formatos.js:75`).

## A caixa das palavras

- **Só a primeira palavra em maiúscula**, em todo rótulo, título, botão, aba, item de menu e coluna: `Programação do dia`, `Gestão de viagens`, `Violações e ocorrências`, `Indicadores operacionais` (`src/telas/registro.js:8` a `20`); `Unidade de controle`, `Unidade organizacional` (P14); `Mostrar mais`, `Página anterior`, `Próxima página` (`src/ds/Tabela.jsx:39` e `77`). Nome próprio e sigla mantêm a deles (`UC`, `UO`, `KML`, `Belo Horizonte`).
- **O eyebrow** é a única caixa alta, e vem do CSS.
- **Pessoa e ativo** têm o formato fixo da P3: `30125 - Bruno Costa`; `V-014 | MOB-4C21 | VUC 3/4 - 2022`.
- **A frase termina em ponto** quando é frase (`Nenhum resultado com “zzz”.`); rótulo, botão e título não têm ponto.
- **Aspas tipográficas** “ ” em texto de interface (`src/ds/Lista.jsx:109`).
- **A seta, a meia-risca e o "a"**: `06:41 → 06:44` (seta U+2192 com espaço, o que aconteceu e a mudança); `06:00–12:40` (meia-risca U+2013 sem espaço, a faixa prevista e a célula sem valor); `de 08:00 a 11:00` (quando a faixa é frase). Nunca o travessão (U+2014). As funções `mudanca()` e `faixa()` montam os dois (`src/dados/formatos.js:52` e `54`), e o texto vai pra tela como está. Só o Log esconde a seta do leitor de tela (`aria-hidden`) e lê a mudança com o texto escondido `de … para …` (`src/telas/T13-log/T13.jsx:72` e `73`); a `notas-de-construcao.md` pede o texto escondido `a` (`06:41 a 06:44`) em todo lugar, e o código não faz.

## Onde cada degrau aparece, numa tela

| Lugar | Degrau |
|---|---|
| O nome da tela na topbar | `--text-titulo-pagina` (20/28 600); no celular, `--text-titulo-secao` (16/24 600) |
| O título de modal, de folha de baixo e de seção | `--text-titulo-secao` (16/24 600) |
| O número de indicador | `--text-numero-destaque` (26/32 600, tabular) |
| O texto do modal de confirmação e do aviso | `--text-corpo-lg` (14/22 400) |
| O título do estado vazio | 14/22 600; a linha embaixo, 13/20 em `--muted-foreground` |
| A célula, o botão, o campo, o chip, a opção, o item de menu, o item da sidebar | `--text-corpo` (13/20; 500 no botão e na aba) |
| O cabeçalho de tabela, a linha do grupo, o rótulo de campo | `--text-meta` em 600 (12/16) |
| A ajuda do campo, a mensagem de erro, a linha secundária, a dica, a etiqueta, o rodapé da lista | `--text-meta` (12/16; 500 na dica e na etiqueta) |
| O grupo da sidebar, o rótulo Empresa, o título do cartão Camadas, o grupo da legenda | `--text-eyebrow` (11/16 600, caixa alta) |
| O nome no mapa (via, UO, área, código do veículo) | 12, em 500 ou 600, com o halo da cor de baixo |

## O que fazer e o que não fazer

| Faça | Não faça |
|---|---|
| Use um dos sete degraus, com a linha e o peso dele | Criar um tamanho novo (15, 18, 24) ou trocar a linha |
| Deixe o 11 só pro eyebrow, em caixa alta pelo CSS | Usar 11 em texto corrido ou em nota |
| Ponha `tabular-nums` em todo número | Deixar coluna de número em algarismo proporcional |
| Junte número e unidade com o espaço que não quebra | Separar `96,4` de `km` na quebra de linha |
| Corte com reticências e mostre o inteiro na dica, só quando cortou | Deixar a linha crescer, ou pôr dica em texto que cabe |
| Escreva com só a primeira palavra em maiúscula | Title Case em rótulo, botão ou aba |
| Use `--muted-foreground` no secundário | Diminuir o tamanho pra fazer hierarquia abaixo de 12 |

## O que o código faz diferente

- O número dos cartões de resumo das Violações e dos Registros de áreas é 24/32 (`src/telas/T09-violacoes-e-ocorrencias/T09.jsx:209`, `src/telas/T10-registros-de-areas/T10.jsx:211`), fora dos sete degraus; o painel da área usa 16/24 no número (`src/telas/T01-areas/pecas/PainelDaArea.jsx:70` e `74`).
- O 11 aparece fora do eyebrow: o número da parada no cartão (`.parada-num`, 11/700) e no detalhe da viagem (`.t08-par-n`, 11/16 em 700), a atribuição do mapa (`Dados do mapa ©2026 Google`, 11 com linha de 14, `src/ds/extras.css:208` e `src/telas/T07-controle-de-passagem/T07.css:40`) e a linha de baixo do alternador das Rotas (11/14 em `--subtle-foreground`, `src/telas/T02-rotas/T02.css:112`). O `pecas.css` declara mais classes de 11 que nenhuma tela usa (`.mk`, `.pp`, `.wf`).
- O 14 aparece com linha de 20 em 600 (o título de cartão e de painel, acima), um par que não é degrau: o `--text-corpo-lg` é 14/22.
- Os degraus quase nunca são lidos pelo token: o CSS das peças escreve `font-size` e `line-height` em px (o `pecas.css` é o CSS dos quadros portado). Só o título da topbar, o texto do modal, a nota do Log e algumas linhas secundárias usam `font: var(--text-*)`; `--text-numero-destaque` e `--text-eyebrow` não são lidos em lugar nenhum. O `letter-spacing` do eyebrow é `0.08em` escrito à mão no `pecas.css` e `var(--eyebrow-tracking)` na casca e no cartão Camadas.
