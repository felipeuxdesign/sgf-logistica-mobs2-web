# Formulários

Como se pede dado à pessoa: o campo, a validação, o assistente de passos, o salvar e o sair sem salvar. Tudo aqui é o que o código faz, em `06-prototipo/app/src/ds/Campos.jsx` e nas telas que usam os campos (Áreas, Rotas, Programação do dia, Parâmetros, Controle de passagem, Violações, Relatórios). Onde uma tela resolve do jeito dela, a seção diz qual e onde.

## As peças

| Peça | Para quê | Onde no código |
|---|---|---|
| `Campo` | a moldura de todo campo: o rótulo em cima, o campo, a ajuda ou o erro embaixo | `src/ds/Campos.jsx:14` |
| `CampoTexto` | texto de uma linha, número com unidade, telefone, e-mail | `src/ds/Campos.jsx:31` |
| `TextoLongo` | texto de várias linhas, com o contador | `src/ds/Campos.jsx:47` |
| `Stepper` | número com passo fixo, com o menos e o mais | `src/ds/Campos.jsx:59` |
| `CampoData` | a data, escolhida no calendário | `src/ds/Campos.jsx:73` |
| `EntradaDeHora` | a hora digitada nas duas partes, sem a moldura | `src/ds/Campos.jsx:115` |
| `CampoHora` | a `EntradaDeHora` dentro do `Campo` | `src/ds/Campos.jsx:208` |
| `CampoEscolha` | a lista de escolha, única ou múltipla | `src/ds/Campos.jsx:220` |
| `Alternador` | duas ou três vistas da mesma coisa (Polígono e Raio) | `src/ds/Campos.jsx:249` |
| `Interruptor` | liga e desliga | `src/ds/Campos.jsx:293` |
| `Caixa` | a caixa de seleção, com o estado em parte | `src/ds/Campos.jsx:301` |

## A anatomia do campo

O `Campo` monta a caixa `.f` (coluna, vão de 6 px) com a largura da prop `largura` (padrão `100%`). Sem a prop, o CSS daria 280 (`.f`, `src/ds/pecas.css:150`); o `Campo` sempre escreve a largura no `style`.

1. **O rótulo**: `label.fh`, 12/16, peso 600, `muted-foreground`, em linha (flex) com vão de 4 (`--space-1`) entre as partes (`src/ds/pecas.css:151`). O texto passa por `nomeInteiro` (`src/ds/Sigla.jsx:42`): a sigla UC e UO vira o nome inteiro no rótulo de campo, em qualquer largura (lei P14: `Unidade organizacional`, nunca `UO`, em cima do campo).
2. **O obrigatório**: o asterisco `span.rq` logo depois do rótulo, na cor `destructive-fg` (`src/ds/pecas.css:152`). Não há espaço no texto (`Nome da área*`): o que separa os dois é o vão de 4 do `.fh`.
3. **A ajuda do rótulo** (prop `dica`): o ícone de informação de 14 (`span.cab-i`, cor `muted-foreground` pelo `.fh .i14`), focável (`tabIndex 0`), com o texto no `aria-label` e na dica. O `.cab-i` não tem CSS na peça comum: as telas que o põem no toque aumentam o alvo no CSS delas (`T04.css:100-101`, `T07.css:229-230`, `T08.css:180-181`).
4. **O campo**: a caixa `.in`.
5. **Embaixo, a ajuda ou o erro, no mesmo lugar**: a ajuda é `span.hl` (12/16, `muted-foreground`); o erro é `span.hl.er` com o ícone `CircleX` de 14 (com 1 de folga em cima), em linha com vão de 6, na cor `destructive-fg`, com `role="alert"` (`src/ds/pecas.css:168-170`). Com erro, a ajuda some: os dois nunca aparecem juntos (`src/ds/Campos.jsx:25`).

O `label` só se liga ao campo quando a peça passa o `id`: o `CampoTexto`, o `TextoLongo` e o `CampoHora` passam (`useId`); o `CampoEscolha` passa o `idRotulo`, que vira o `id` do `label`, e o botão se chama pelo rótulo e pelo próprio texto (`aria-labelledby`, `src/ds/Campos.jsx:229` e `231`); o `CampoData` não passa, e o rótulo dele fica sem `htmlFor`.

### A caixa `.in`

| Medida | Valor | Fonte |
|---|---|---|
| Altura | 32 px (o valor de `--control-h`) | `src/ds/pecas.css:154` |
| Respiro | 0 10 px | idem |
| Contorno | 1 px de `--input` | idem |
| Raio | `--radius-sm` (6 px) | idem |
| Fundo | `--surface` | idem |
| Texto | 13/20, `foreground`, numa linha só; o `span` de dentro corta com reticências | `src/ds/pecas.css:154-155` |
| Vão entre o texto e o ícone | `--space-2` (8 px) | `src/ds/pecas.css:154` |
| Ícone | 16, `muted-foreground` | `src/ds/pecas.css:157` |
| Placeholder | `.pl` e `::placeholder` em `muted-foreground` (lei V4: nunca `subtle-foreground`) | `src/ds/pecas.css:156`, `src/ds/extras.css:150` |

O campo de digitar mora dentro da caixa, sem a cara do navegador: `input.in-campo-texto` (sem borda, sem fundo, sem contorno de foco próprio, herda a letra; `src/ds/extras.css:149`). O campo que abre alguma coisa (data, lista) é um botão com a cara da caixa: `.in.in-bt` (largura inteira, texto à esquerda; `src/ds/extras.css:147`). A lista de escolha é a caixa `.in.in-campo` com o botão `.in-rot` dentro, que vai até a borda da caixa (`src/ds/extras.css:39`, `:48-49`).

### Os estados da caixa

| Estado | Classe | O que muda | Fonte |
|---|---|---|---|
| Repouso | `.in` | contorno `--input` | `src/ds/pecas.css:154` |
| Mouse em cima | `:hover`, só com `hover: hover` | contorno `muted-foreground` | `src/ds/pecas.css:819` |
| Foco | `.fc` (posto pela peça) ou `:focus-visible` (quando a própria caixa tem o foco, como o `.in-bt`) | contorno `primary` e o halo `0 0 0 3px focus-glow` | `src/ds/pecas.css:159`, `:819` |
| Erro | `.er` | contorno `destructive` | `src/ds/pecas.css:160` |
| Erro com foco | `.er.fc` ou `.er:focus-visible` | o anel vira `destructive-bg` | `src/ds/pecas.css:161`, `:820` |
| Desligado | `.ds` | fundo `surface-muted`, contorno `border`, texto e ícone `subtle-foreground` | `src/ds/pecas.css:162-163` |
| Somente leitura | `.ro` | fundo transparente, contorno `border` | `src/ds/pecas.css:164` |

O foco não espera: a transição da caixa vai a 0 quando ela tem o foco (`.in:focus-within`, `.in:focus`, `src/ds/app.css:61`; movimento.md, Campo · foco). O resto (contorno, fundo, cor, anel) troca em `--dur-fast` (120 ms) com `--ease` (`src/ds/app.css:54-58`).

O somente leitura que só mostra um valor calculado se monta à mão, com o `aria-readonly` e o rótulo em `span.fh`: `<div className="in ro" aria-readonly="true"><span>…</span></div>` (Modelo do ativo e Custo previsto da Nova rota, `src/telas/T02-rotas/Passos.jsx:228-232`, `:238-242`).

### O prefixo, o sufixo e a unidade

`prefixo` e `sufixo` entram na caixa como `span.u` (13 px, `muted-foreground`, sem encolher), antes e depois do texto (`src/ds/Campos.jsx:37`, `:41`; `src/ds/pecas.css:165-166`). A unidade vai sempre como sufixo, à direita do número: `m` no Raio dos Locais salvos (`src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:278`); nos parâmetros da linha, a unidade de cada campo (`unidade`, `CampoNumero`, `src/telas/T04-parametros/modais.jsx:77-92`).

## As props de cada campo

### `Campo`

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `rotulo` | texto | | o rótulo; sem ele, não há `label` |
| `obrigatorio` | booleano | | põe o asterisco |
| `ajuda` | texto | | a linha de ajuda embaixo |
| `erro` | texto | | a mensagem de erro; troca a ajuda |
| `children` | nó | | o campo |
| `largura` | CSS | `'100%'` | a largura da caixa `.f` |
| `id` | texto | | liga o `label` ao campo (`htmlFor`) |
| `idRotulo` | texto | | o `id` do `label`, pro controle se chamar pelo rótulo (`aria-labelledby`), como o grupo do `Stepper` e o botão do `CampoEscolha` |
| `dica` | texto | | o ícone de informação ao lado do rótulo, com a dica |
| `classe` | texto | `''` | classe a mais na `.f` |

### `CampoTexto`

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `rotulo`, `obrigatorio`, `ajuda`, `erro`, `largura`, `dica` | | | os do `Campo` |
| `valor` | texto | | o valor (vazio quando `null`) |
| `aoMudar(texto)` | função | | a cada tecla |
| `aoSair(texto)` | função | | ao perder o foco; é aqui que a tela marca o campo como tocado |
| `placeholder` | texto | | o exemplo, em `muted-foreground` |
| `desligado` | booleano | | `disabled` e a classe `.ds` |
| `somenteLeitura` | booleano | | `readOnly` e a classe `.ro` |
| `prefixo`, `sufixo` | texto | | o `span.u` antes e depois |
| `tipo` | texto | `'text'` | o `type` do campo (`tel`, `email`) |
| `maxLength` | número | | o limite que o navegador impõe |
| `inputMode` | texto | | o teclado do celular (`numeric`, `decimal`, `tel`) |
| `autoFocus` | booleano | | o foco ao montar |

A caixa ganha `.fc` enquanto o `input` tem o foco. O campo põe sozinho `aria-invalid` quando há erro e `aria-required` quando é obrigatório (`src/ds/Campos.jsx:36-40`).

### `TextoLongo`

`rotulo`, `obrigatorio`, `ajuda`, `erro`, `valor`, `aoMudar`, `placeholder`, `max` (padrão 500) e `linhas` (padrão 3). Não tem `largura` nem `dica`; põe `aria-invalid` quando há erro. A caixa é `textarea.in.ta` (88 px de altura, respiro 6 10, o texto quebra; `src/ds/pecas.css:171`), com `.er` quando há erro; o `textarea` herda a letra e a cor, o placeholder é o do campo e não há alça de redimensionar (`src/ds/extras.css:405-407`). Embaixo, o contador `{n} de {max}` (`0 de 500`) em `span.hl.ta-conta` com `aria-live="polite"`; o `maxLength` corta no limite (`src/ds/Campos.jsx:51`, `:53`).

Nenhuma tela usa o `TextoLongo`. A Descrição da tratativa das Violações (`CampoDescricao`, `src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:43-52`) monta o `label.fh` `Descrição*` e o `textarea.in.ta` com `maxLength={500}`, `aria-required`, o placeholder `O que foi apurado e o que foi feito`, a altura da tela e sem o contador.

### `Stepper`

`rotulo`, `obrigatorio`, `ajuda`, `valor` (número), `aoMudar(n)`, `min` (0), `max` (999), `passo` (1), `sufixo`. Não tem `erro`. O rótulo dá o nome ao grupo (`role="group"`, `aria-labelledby`), e o campo tem a largura da coluna (`src/ds/Campos.jsx:58-71`). A caixa `.stp` é inline, 32 de altura, contorno `--input`, raio `--radius-sm`, fundo `surface`, e não recorta o que passa dela: o anel do foco aparece inteiro (`src/ds/pecas.css:172`). O botão `Diminuir`, o número dentro de `span.v` (mínimo de 72, linhas de `border` dos dois lados, algarismo tabular, anunciado com `aria-live`) com o sufixo em `i` (`muted-foreground`), e o botão `Aumentar`; os botões têm 32 de largura, e o ícone vai a `foreground` com o mouse em cima (`src/ds/pecas.css:173-176`). Na ponta, o botão ganha `.ds` (cor `border`) e `aria-disabled`, o clique não chama o `aoMudar`, e a dica diz o limite: `O menor valor é {min}`, `O maior valor é {max}`.

Os Parâmetros usam o `Stepper` na `Tolerância` da janela de atividade. A Nova área monta a mesma caixa com o número digitável (`Passo`, `src/telas/T01-areas/pecas/Campos.jsx:11-34`): o número digitado vale ao sair do campo ou no Enter, só com dígitos, e não se prende ao mínimo e ao máximo: quem confere é a tela (o Raio diz `Entre 50 e 5.000 metros.`). Use o `Passo` como modelo quando o número também se digita.

### `CampoData`

`rotulo`, `obrigatorio`, `ajuda`, `erro`, `valor` (ISO `aaaa-mm-dd`), `aoMudar(iso)`, `aceitaFuturo` (padrão `true`), `largura`. O campo é o botão `.in.in-bt` (com `.fc` enquanto aberto e `.er` com erro), com `aria-haspopup="dialog"` e `aria-expanded`; mostra a data em `dd/mm/aaaa` com algarismo tabular, ou o placeholder `dd/mm/aaaa`; o ícone `Calendar` fica à direita. O clique abre o `CalendarioDia` numa camada ancorada (`.pop`, com o `aria-label` do rótulo) e alterna: o segundo clique fecha (`src/ds/Campos.jsx:73-87`).

A data que também se digita existe nos Relatórios (`CampoData`, `src/telas/T12-relatorios/pecas/Campos.jsx:62-109`; `lerData`, `:50-60`):

- aceita dia e mês de 1 ou 2 dígitos e o ano de 4, com qualquer separador (`17/09/2026`, `17-09-2026`, `1/9/2026`), ou os 8 dígitos juntos (`17092026`); confere o mês (1 a 12) e o dia do mês;
- o texto que não é data diz `A data vai no formato dd/mm/aaaa.` ao sair do campo; o campo vazio esvazia o valor;
- o clique na caixa abre o calendário e o foco fica no texto; a seta pra baixo abre o calendário com o foco nele; o Enter fecha o calendário e confirma;
- o ícone do calendário é um botão fora do Tab (`tabIndex -1`), com `aria-label` `Abrir o calendário: {rótulo}`;
- o Esc no calendário devolve o foco ao texto; escolher um dia confirma e devolve o foco ao texto;
- `marcaErro` pinta o contorno de erro sem mensagem (o segundo campo de um erro de dois).

### `CampoHora`

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `rotulo`, `obrigatorio`, `ajuda`, `largura` | | | os do `Campo` |
| `erro` | texto | | o erro de fora (a comparação da tela) |
| `valor` | `HH:MM` | | a hora |
| `aoMudar(hora)` | função | | só quando o valor confirmado muda; `null` no vazio |
| `desligado` | booleano | | desliga a entrada |

(`src/ds/Campos.jsx:208-217`)

### `CampoEscolha`

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `opcoes` | `[{ valor, rotulo, busca?, desligada?, dica?, sinal?, tabular? }]` | | as opções, como a `Opcoes` recebe |
| `valor` | valor, ou lista na múltipla | | o escolhido |
| `aoMudar` | função | | recebe o valor (ou a lista) |
| `multipla` | booleano | `false` | a caixa no fim de cada opção (lei P5) |
| `limite` | número | | a múltipla com teto (`n de 20`) |
| `placeholder`, `todos` | texto | `'Escolha'` | o texto do vazio: `todos`, senão `placeholder`, senão `Escolha` |
| `buscaPlaceholder` | texto | `Buscar` e o nome inteiro do rótulo em minúscula | o placeholder da busca da lista e o nome dela |
| `desligado` | texto | | **o porquê**: liga o desligado (`.ds` e `aria-disabled` no `.in-rot`) e a dica com esse texto (`useDica(desligado)`) |
| `dica` | texto | | o ícone de informação do rótulo |
| `rotulo`, `obrigatorio`, `ajuda`, `erro`, `largura` | | | os do `Campo` |

O texto no campo: o rótulo da escolhida; na múltipla, o rótulo quando é uma, e `{n} selecionados` quando são mais (`3 selecionados`). O botão `.in-rot` leva `aria-haspopup="listbox"`, `aria-expanded` e `aria-labelledby` (o rótulo e o texto dele). O X (`button.fx`, 20 × 20, ícone de 14, `aria-label` `Limpar` e o nome inteiro do rótulo, ou só `Limpar` sem rótulo; `src/ds/pecas.css:656`) aparece só quando há valor, o campo não é obrigatório e não está desligado; ele esvazia (`null`, ou `[]` na múltipla). A lista abre ancorada, com a largura do campo e no mínimo 280 (`src/ds/Campos.jsx:238`). A única fecha ao escolher e não tem rodapé; a múltipla tem o rodapé da lista (`semRodape={!multipla}`). A lista em si (a busca acima de 7 opções, o Selecionar todos, o teclado) é a peça `Opcoes`, descrita na seção das listas.

### `Alternador`, `Interruptor` e `Caixa`

- `Alternador({ opcoes, valor, aoMudar, rotulo, largura, colunas = true })` (`src/ds/Campos.jsx:249-291`): `role="radiogroup"` com o `aria-label` do `rotulo`, e um botão `role="radio"` com `aria-checked` por opção; com `colunas`, as opções dividem a largura por igual (`grid`, `repeat(n, minmax(0, 1fr))`). Cada opção é `{ valor, rotulo, icone?, bloqueado? }`: o `icone` entra antes do texto, com 14; a opção bloqueada leva `bloqueado: 'o porquê'`, fica `.ds`, `aria-disabled`, não muda o valor, e a dica diz o porquê. A cara: `.sg` com respiro 2, contorno `border`, raio `--radius-sm`, fundo `background`; a opção tem 26 de altura, respiro 0 10, vão de 6, 13 px, `muted-foreground`; a marcada é `primary-soft` com o texto `primary`, peso 500; o mouse em cima, `surface-muted` e `foreground` (`src/ds/pecas.css:238-242`, `:827`). O fundo da marcada (`.sg-marca`, `primary-soft`, raio `--radius-xs`) é uma peça só que desliza até a nova em `--dur-base`; na primeira pintura ele já nasce no lugar, sem andar (`src/ds/extras.css:169-173`).
- `Interruptor({ ligado, aoMudar, rotulo, desligado, dica })` (`src/ds/Campos.jsx:293-299`): `button.sw` com `role="switch"`, `aria-checked` e o `rotulo` no `aria-label` (o texto ao lado é da tela). O trilho tem 32 × 18, raio cheio, `border-strong`; o botão de 14 é `foreground` no escuro e `muted-foreground` no claro (`src/ds/extras.css:179`), a 2 da borda. Ligado: trilho `primary`, botão `primary-foreground`, que anda 14 (`translateX`) em `--dur-fast`, junto com a cor. Desligado: trilho `surface-muted`, botão `neutral-dot`; desligado e ligado: trilho `border` (`src/ds/pecas.css:218-225`, `src/ds/extras.css:175-176`). Com `dica`, o controle ganha a dica.
- `Caixa({ marcada, parcial, aoMudar, rotulo, desligada, children })` (`src/ds/Campos.jsx:301-314`): `button.ck` com `role="checkbox"`, `aria-checked` `true`, `false` ou `mixed`, dentro do `label.ckl`; sem `children`, o `rotulo` vai no `aria-label`. Com `desligada` em texto, o texto é o porquê, na dica (P7). A caixa tem 16 × 16, contorno de 1,5 em `--input`, raio `--radius-xs`; marcada, fundo e contorno `primary` com o tique de 12 (traço 2,5) em `primary-foreground`; desligada, contorno `border` (marcada e desligada, fundo `border` e o tique em `subtle-foreground`) (`src/ds/pecas.css:201-208`, `src/ds/extras.css:307-309`). Com `children`, a caixa vem antes do texto (lei P5: no formulário, a caixa vem antes).
  - **O em parte**: `.ck.pt`, o fundo `primary` e o traço de 8 × 2 no meio, sem o tique (`src/ds/pecas.css:203-204`), como a caixa do cabeçalho da tabela (`CaixaCab`, `src/ds/Tabela.jsx:82-89`); o `parcial` vence o `marcada`.
  - Com o texto (`children`), a raiz ganha a `.ln`, a linha de caixa com texto das telas: vão de 10, 13/20, a caixa com 2 de folga em cima (`src/ds/pecas.css:214-217`).
  - O em parte nunca leva a `.mx` (a grade da matriz, `src/ds/pecas.css:95`): o traço some. E o `.ckl` não tem CSS: sem a `.ln`, o texto encosta na caixa.

O cartão de opção escolhido tem a borda de 2 em `--primary` e o fundo da seleção (`--primary-soft`: o lima a 10% sobre o roxo no escuro, `#332E29`, como a `.escolha.on` do Configurador; o roxo-claro `#F3E9F8` no claro), que não muda no hover; o não escolhido, com o mouse em cima, acende só o fundo, em `--surface-muted`, com a borda parada, em `--dur-fast` (`ds/extras.css`, `ds/app.css`). O rádio de linha (`.ln` com `.rd`) e o cartão de opção (`.oc`) não têm peça no ds: as telas montam com as classes (`Radios`, `src/telas/T01-areas/pecas/Campos.jsx:59-80`; o Uso da Nova área, `src/telas/T01-areas/pecas/Passo1.jsx:216`; a Programação da Nova rota, `CartaoDeOpcao`, `src/telas/T02-rotas/Passos.jsx:36`, `:54`). O `.rd` tem 16 × 16, contorno de 1,5 em `--input`, redondo; marcado, contorno `primary` e o ponto de 8 em `primary` (`src/ds/pecas.css:209-213`). O `.oc` tem respiro 14, vão de 12, contorno `border`, raio `--radius-md`; marcado, `primary-soft` com o contorno `primary` por dentro (`src/ds/pecas.css:235-237`). Os dois são `role="radio"` dentro de um `role="radiogroup"`; no `Radios` e no Uso da Nova área (`andaUso`, `Passo1.jsx:204`), as setas andam e marcam juntas, dando a volta, com o `tabIndex` só na marcada. Na Programação da Nova rota, os cartões não andam com as setas: cada um é um botão no Tab, e o clique marca.

## A hora digitada

A hora não abre lista: é o mesmo campo em todas as telas, a `EntradaDeHora` (`src/ds/Campos.jsx:115`), dentro do `CampoHora` ou da moldura da tela.

| Regra | O que o código faz | Linha |
|---|---|---|
| O vazio | fora do foco, o placeholder `--:--` em `muted-foreground` (o `00:00` pareceria meia-noite); com o foco, o texto `--:--` | `:123`, `:184` |
| As duas partes | a hora (`h`) e os minutos (`m`); a parte da vez fica selecionada | `:125-130` |
| O clique | antes dos dois pontos marca a hora; depois, os minutos; no campo vazio, começa pela hora. O clique na caixa, fora do texto, leva o foco ao texto | `:181`, `:186-188` |
| O foco pelo Tab | marca a hora | `:187` |
| Digitar na hora | o 1º dígito (0, 1 ou 2) espera o 2º; dígito de 3 a 9 vira `0N` e pula pros minutos; o 2º dígito fecha a hora e pula, se a hora der até 23; se não der (`2` e depois `5`), o dígito recomeça a hora (`05`) e pula | `:139-143` |
| Digitar nos minutos | o 1º dígito (0 a 5) espera o 2º; dígito de 6 a 9 vira `0N` | `:145-147` |
| Os dois pontos | digitados na hora, pulam pros minutos | `:164` |
| Colar | `8:30`, `0830` e `830` valem (`normalizaHora`), e a parte da vez vira os minutos; o que não é hora não entra | `:166-168` |
| Setas pra cima e pra baixo | somam e tiram 1 na parte da vez, dando a volta (23 vira 00, 59 vira 00); a parte vazia conta como 0 | `:149-153`, `:195-196` |
| Setas do lado, Home, End | andam entre as partes | `:193-198` |
| Tab | da hora vai pros minutos; dos minutos sai do campo; Shift + Tab dos minutos volta pra hora | `:193-194` |
| Backspace e Delete | apagam a parte da vez; o Backspace nos minutos vazios volta pra hora e apaga ela | `:169-171` |
| Enter | confirma e fica no campo; não envia nada | `:199` |
| Esc | se mudou, volta pra hora de antes e não deixa o Esc chegar no modal; se não mudou, o Esc segue e fecha a camada | `:200` |
| Sair do campo | confirma; parte vazia vira `00` (`9:` vira `09:00`) | `:131-136`, `:190` |

A `normalizaHora(t)` (`src/ds/Campos.jsx:96-112`) é a regra do texto: vazio dá vazio; com dois pontos, hora de 1 ou 2 dígitos e minutos de 0 a 2 dígitos; sem dois pontos, até 4 dígitos (1 ou 2 são a hora: `8` vira `08:00`; 3 ou 4 são hora e minutos: `830` vira `08:30`); hora acima de 23 ou minuto acima de 59 dá `null`.

Como a entrada só aceita dígito e respeita os limites, a hora que não existe não chega a ser digitada. A mensagem `Hora vai de 00:00 a 23:59.` existe no código (`HORA_INVALIDA`, `src/ds/Campos.jsx:95`), mas nenhuma peça a mostra: a `EntradaDeHora` só chama `aoInvalido(null)` ao confirmar.

O que a tela recebe: o `CampoHora` só chama `aoMudar` quando o valor confirmado muda, com `null` no vazio (`src/ds/Campos.jsx:214`). O erro de comparação (fim antes do início) é da tela, pela prop `erro`.

Props da `EntradaDeHora`: `id`, `valor` (`HH:MM`), `aoConfirmar(hora)`, `aoInvalido`, `aoSair`, `rotuloAcessivel` (o `aria-label` quando não há `label`), `obrigatorio`, `invalido` (pinta `.er` e põe `aria-invalid`), `descritoPor` (`aria-describedby`), `desligado`, `tabular` (padrão `true`: algarismo tabular), `focoInicial` (padrão `false`: o foco ao montar), `relogioAntes` (padrão `false`: o relógio antes do texto, como no Replay) e `classe`. O campo é `type="text"` com `inputMode="numeric"`, `autoComplete="off"` e `spellCheck={false}`; todo dígito passa pelo `beforeinput`, então o teclado do celular segue as mesmas regras (`src/ds/Campos.jsx:157-178`, `:183`).

## A validação

O código valida de dois jeitos, e cada formulário usa os dois.

### 1. O botão bloqueado diz o que falta (lei P7)

Enquanto falta o obrigatório, o botão de avançar ou de salvar fica apagado e explica:

- o botão leva `.ds` e `aria-disabled="true"` (nunca o `disabled` do HTML: ele continua focável e recebe o mouse);
- o clique não faz nada; com mouse, o clique no apagado abre a dica na hora (a pergunta "por quê?", `src/ds/Dica.jsx:80-84`); no toque, o toque abre a dica e o toque seguinte fecha (`:85-89`). O rodapé dos Parâmetros é a exceção: o botão não tem dica (`bloqueioSemDica`, `src/telas/T04-parametros/pecas.jsx:77-80`), e só a linha `.blk` ao lado diz o porquê;
- ao lado, à esquerda do botão, a linha `.blk`: o ícone `CircleAlert` de 14 em `warning` e o texto em `warning-fg`, 12/16, vão de 6 (`src/ds/pecas.css:316-317`). Nos Parâmetros, ela leva `role="status"` (`Bloqueio`, `src/telas/T04-parametros/pecas.jsx:70-73`).

O texto diz o que falta, no imperativo, sem ponto final, na ordem dos campos, e junta as duas faltas quando são duas:

| Onde | Os textos | Fonte |
|---|---|---|
| Nova área, Local | `Dê um nome e feche a forma no mapa` · `Dê um nome à área` · `Feche a forma no mapa` | `src/telas/T01-areas/pecas/Passo1.jsx:259-265` |
| Nova área, Ativos e regras | `Adicione ao menos um lote`; no lote: `Marque ao menos um ativo` · `Marque ao menos um dia` · `Preencha o horário` · `Escolha a severidade` | `src/telas/T01-areas/pecas/Assistente.jsx:207`, `Passo2.jsx:91` |
| Nova área, Envio de alertas | `Ligue ao menos um canal` · `Adicione ao menos um destinatário` | `src/telas/T01-areas/pecas/Passo3.jsx:193-194` |
| Novo destinatário | `Preencha o nome e ao menos um contato` | `src/telas/T01-areas/pecas/Passo3.jsx:37` |
| Nova rota, Locais e sequência | `Dê um nome e inclua ao menos um local` · `Dê um nome à rota` · `Inclua ao menos um local` · `Marque o {cliente} no mapa` · `Marque os {n} locais sem ponto no mapa` | `src/telas/T02-rotas/Assistente.jsx:302-310` |
| Nova rota, Recorrência | `Marque ao menos um dia` · `Escolha o início da vigência` · `A data final vem depois da inicial` · `Escolha a data da escala` · `Preencha o início` · `Preencha o fim` · `O fim vem depois do início` | `src/telas/T02-rotas/Assistente.jsx:311-321` |
| Configurar a linha | `Preencha os valores` | `src/telas/T04-parametros/modais.jsx:134` |
| Tratar o alerta | `Escolha o motivo e descreva` · `Escolha o motivo` · `Descreva o que foi apurado` | `src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:34-40` |
| Exportar relatório | `Falta a data` · `Falta a data inicial` · `Falta a hora inicial` · `Falta a data final` · `Falta a hora final` · `Falta o ativo` · `Falta a UO` · `Falta o local` (outro campo: `Falta o campo {rótulo}`) · `O relatório vai até hoje` · `A data final vem depois da inicial` · `Período acima de {n} dias` · `A hora final vem depois da inicial` | `src/telas/T12-relatorios/Exportar.jsx:28`, `:39-59` |

Na Nova rota, a linha `.blk` só aparece nos dois primeiros passos; no passo Previsão, o `Salvar rota` fica aceso (`src/telas/T02-rotas/Assistente.jsx:359`).

### 2. O erro no campo aparece ao sair dele ou ao salvar

A mensagem embaixo do campo nunca aparece a cada tecla. Ela aparece:

- **ao sair do campo**: a tela guarda que o campo foi tocado no `aoSair` e só então calcula o erro (`CampoNumero` dos Parâmetros, `src/telas/T04-parametros/modais.jsx:77-92`; o Exportar dos Relatórios, que marca o campo tocado ao sair dele ou ao fechar a lista dele sem escolher, e só então diz o vazio, `src/telas/T12-relatorios/Exportar.jsx:45-48`, `:125`, `:171-173`);
- **ao confirmar o valor**, nos campos que só confirmam ao sair (a hora, a data, o número do `Passo`): o erro de comparação aparece quando os dois valores existem (`O fim vem depois do início`, `src/telas/T02-rotas/Passos.jsx:48`);
- **ao tentar salvar**, quando o botão final fica aceso de propósito: o Salvar rota não apaga, e o clique sem o obrigatório marca os campos (`Escolha o funcionário`, `Preencha o km previsto`; `src/telas/T02-rotas/Assistente.jsx:331-333`, `Passos.jsx:234`, `:237`); o Salvar do local salvo também (`Dê um nome ao local`, `Falta o endereço`, `Entre 50 e 5.000 metros.`; `src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:275-281`).

A mensagem diz o que é aceito ou o que falta, com ponto final quando é regra de valor:

| Campo | Mensagem | Fonte |
|---|---|---|
| Número vazio | `Preencha o valor.` | `src/telas/T04-parametros/modais.jsx:85` |
| Número zero | `Precisa ser maior que zero.` | idem |
| Raio da Nova área | `Entre 50 e 5.000 metros.` (a ajuda, sem erro: `Entre 50 e 5.000 metros. O círculo no mapa acompanha.`) | `src/telas/T01-areas/pecas/Passo1.jsx:247-248` |
| Data digitada | `A data vai no formato dd/mm/aaaa.` | `src/telas/T12-relatorios/pecas/Campos.jsx:76` |
| Data depois de hoje | `O relatório vai até hoje` | `src/telas/T12-relatorios/Exportar.jsx:51` |
| Período | `A data final vem depois da inicial` · `Período máximo de {n} dias` | `src/telas/T12-relatorios/Exportar.jsx:53-54` |
| Hora | `A hora final vem depois da inicial` | `Exportar.jsx:56-57` |
| Lista vazia | `Escolha o funcionário`, ou `Escolha {o nome do campo}` (`Escolha a data inicial`, `Escolha o local salvo`) | `Passos.jsx:234`, `Exportar.jsx:29`, `:48` |

Quando o erro é de dois campos (a data final antes da inicial), a mensagem fica no primeiro e o segundo só ganha o contorno de erro, sem texto (`marcaErro`, `src/telas/T12-relatorios/pecas/Campos.jsx:62`, `Exportar.jsx:53-54`). Corrigiu, o erro some na hora.

A mensagem entra só com opacidade, em `--dur-fast` (`@starting-style`, `src/ds/extras.css:202-203`): o campo não treme.

### O que o campo deixa entrar

O campo de número limpa o que não é número a cada tecla, sem erro: só dígitos (`t.replace(/\D/g, '')`), ou dígitos e uma vírgula com até duas casas no decimal (`src/telas/T04-parametros/modais.jsx:79-82`). O Ano guarda só dígitos e corta em 4 (`maxLength={4}`, `modais.jsx:211`); o nome de motivo e de lista, em 60 (`modais.jsx:243`, `:381`); o Raio do local salvo guarda só dígitos e ponto (`LocaisSalvos.jsx:278`). O milhar se mostra com o ponto (`toLocaleString('pt-BR')`) e se guarda sem ele (`modais.jsx:83`).

## O assistente de passos

A Nova área (quatro passos) e a Nova rota (três passos) são o mesmo modelo: um `Modal` grande, as etapas presas em cima, o corpo que troca no lugar e o rodapé com a decisão.

| | Nova área | Nova rota |
|---|---|---|
| Código | `src/telas/T01-areas/pecas/Assistente.jsx` | `src/telas/T02-rotas/Assistente.jsx` |
| Etapas | `Local` · `Ativos e regras` · `Envio de alertas` · `Revisão` | `Locais e sequência` · `Recorrência` · `Previsão` |
| Título | `Nova área`; editando, `Editar {código}` (`Editar A-01`) | `Nova rota` (também ao duplicar); editando, `Editar {código}` |
| Subtítulo | a nova, no passo 1: `UO {nome}`; nos outros passos e no Editar: `{nome} · {uso, em minúscula} · UO {nome}` (`:206`) | `Locais importados, sequência a partir da unidade organizacional de saída`; com planilha, `{arquivo} · {n} locais importados`; editando, `{nome} · {UO} · {programação}, {dias}`; duplicando, `Cópia da {código} · {n} locais` (`:348-351`) |
| Botão final | `Salvar área` | `Salvar rota` |
| Toast | `Área salva`, com o nome (ou `{código} · {nome}` editando; `src/telas/T01-areas/T01.jsx:339-340`) | `Rota salva`, com o nome (ou `{código} · {nome}` editando; `src/telas/T02-rotas/T02.jsx:245-247`) |

### O modal do assistente

- `tamanho="lg"`: 1040 de largura. No tablet, `Math.min(1040, largura - 32)` (`src/telas/T01-areas/pecas/Assistente.jsx:226`, `src/telas/T02-rotas/Assistente.jsx:352`).
- A altura vai até 85% da janela, como todo modal. No computador, quando o corte de 85% cairia no meio de um bloco, a Nova área corta no fim do bloco de antes (`src/telas/T01-areas/pecas/Assistente.jsx:177-202`, `src/telas/T01-areas/T01.css:116`). No tablet, a Nova área vai até a janela menos 48 (`T01.css:118`) e a Nova rota até a camada menos 48 (`2 × --space-6`, `src/telas/T02-rotas/T02.css:36`).
- O corpo do passo rola por dentro (`rola so-y`, com `com-respiro` na Nova área), com as etapas e o rodapé presos (lei P11).
- O mapa da Nova rota tem 520 de altura no computador e 440 no tablet; abaixo de 1024 de largura, o arranjo vira pilha (`arranjoDoAssistente`, `src/telas/T02-rotas/Assistente.jsx:37-38`): o mapa sobe pra cima da sequência e fica com 260.
- A camada fica montada com `aberto={false}`; o formulário nasce de novo a cada abertura (`src/telas/T01-areas/pecas/Assistente.jsx:133-141`).

### As etapas

A linha `.steps` (vão de 12), com `.stx` por etapa (13 px, peso 500, vão de 8) e `.ssep` (1 px de `border`, mínimo de 24) entre elas (`src/ds/pecas.css:260-269`):

| Estado | Classe | Bolinha (24 × 24, borda 1,5, 12 px, peso 600) | Texto |
|---|---|---|---|
| Por fazer | `.stx` | o número, contorno `border-strong`, `muted-foreground` | `muted-foreground` |
| Atual | `.stx.on`, `aria-current="step"` | o número, fundo `primary`, `primary-foreground` | `foreground` |
| Feita | `.stx.dn` | o `Check` de 12 em `primary`, fundo `primary-soft` | `foreground` |

O traço entre duas etapas fica `primary` (`.ssep.dn`): na Nova área, quando a etapa de antes está feita e não é a atual; na Nova rota, até a etapa atual.

- **A etapa feita volta pra ela** com um clique.
  - Na Nova área, a `.steps` é `role="list"` com `aria-label` `Etapas`, e cada etapa é um botão `role="listitem"`. A atual e as não feitas ficam `aria-disabled`, fora do Tab (`tabIndex -1`), e explicam na dica: `Você está neste passo` e `Conclua o passo {n} antes`, com o número do passo atual (`Conclua o passo 2 antes`) (`src/telas/T01-areas/pecas/Assistente.jsx:94-110`, `:242-250`). Editando, os quatro passos já contam como feitos.
  - Na Nova rota, a etapa clicável é um botão com `aria-label` `{etapa}, passo {n}` (`Recorrência, passo 2`); a etapa adiante também é clicável quando os passos de antes estão válidos e ela é a próxima do que já se alcançou. A que não é clicável é texto, sem dica (`src/telas/T02-rotas/Assistente.jsx:367-389`).
- **O conteúdo troca no lugar**, só com opacidade, em `--dur-fast`, sem deslizar (`.cam-troca`, `src/ds/app.css:137-140`; `TrocaNoLugar`, `src/telas/T01-areas/pecas/Assistente.jsx:82-91`); a etapa marca na hora.
- **Da revisão**, o Editar de um passo leva até ele, e o Continuar volta direto pra revisão (`deRevisao`, `src/telas/T01-areas/pecas/Assistente.jsx:144-160`). Editando uma área, o Editar do Local fecha o assistente e abre a edição da forma no mapa, perguntando antes se algo mudou (`editarLocal`, `:148-154`).
- **O Esc da Nova rota** fecha primeiro o que está aberto dentro do passo (o Novo local, o modo de incluir, o cartão), um por vez, antes do modal (`src/telas/T02-rotas/Assistente.jsx:285-299`).

### O rodapé do assistente

Da esquerda pra direita (`src/telas/T01-areas/pecas/Assistente.jsx:208-220`, `src/telas/T02-rotas/Assistente.jsx:355-365`):

1. `Cancelar` (`bt s`), na ponta esquerda;
2. o espaço (`span.sp`);
3. o porquê do bloqueio (`.blk`), quando há;
4. `Voltar` (`bt s`), do passo 2 em diante;
5. `Continuar` (`bt p`, apagado com o porquê na dica) ou, no último passo, o botão final `bt p lead` com o ícone `Check`.

Um botão principal por tela (`bt p`): no assistente, o Continuar ou o Salvar.

## Salvar

- O botão de salvar carrega por um instante: `max(--dur-spin, 400)` ms (`esperaDeGerar`, `src/simulacao/baixar.js:21`; `esperaCurta`, `src/telas/T04-parametros/modais.jsx:26`).
- Com ícone, o spinner `LoaderCircle` toma o lugar do ícone, sem mudar a largura (`src/telas/T01-areas/pecas/Assistente.jsx:215-217`, `src/telas/T02-rotas/Assistente.jsx:476-482`). Sem ícone, o texto fica transparente no lugar e o spinner vai pro meio (`.bt.ld.ctr`, `src/ds/pecas.css:122-126`; `BotaoDoRodape`, `src/telas/T04-parametros/pecas.jsx:77-88`). O spinner gira em `--dur-spin` (800 ms), linear, e continua com o reduzir movimento.
- Carregando, o botão fica `aria-busy`; o `Salvar rota` e o `BotaoDoRodape` também ficam `aria-disabled` (o `Salvar área` não). Um segundo clique não faz nada (`if (salvando) return`).
- Depois, a camada fecha, o toast confirma e a tela de trás já mostra o que mudou (a linha nova, o status novo). O dado vale até sair da tela.

## Cancelar, o X, o Esc e o sair sem salvar

- **Sem alteração**, Cancelar, o X e o Esc fecham na hora.
- **Com alteração**, os três abrem o `SairSemSalvar` por cima (C-53). O clique no véu não fecha modal de formulário (`fechaNoVeu` é `false` por padrão).
- **O que conta como alteração** é da tela: os Parâmetros comparam o formulário de agora com o que abriu (`JSON.stringify`, `useFormulario`, `src/telas/T04-parametros/modais.jsx:30-45`), e a linha nova conta como alterada desde a abertura (`sujo={f.sujo || !!nova}`, `:133`); a Nova área conta nome, desenho, lote ou destinatário, e o Editar conta qualquer mudança (`src/telas/T01-areas/pecas/Assistente.jsx:162`); a Nova rota marca a alteração a cada mudança (`sujo`).
- **No meio do salvar**, o Cancelar, o X e o Esc da Nova área não fazem nada (`src/telas/T01-areas/pecas/Assistente.jsx:163`). A Nova rota não tem essa trava.
- **O modal de exportar não pergunta**: Cancelar, o X e o Esc fecham, e no meio da geração interrompem, sem baixar e sem toast (`src/telas/T12-relatorios/Exportar.jsx:168-169`). Filtro, busca e consulta não perguntam.

O `SairSemSalvar` é o modal `sm` (440) `Sair sem salvar?`, sem X, com `Continuar editando` (`bt s`, com o foco) e `Sair sem salvar` (`bt dg`). O Esc é o Continuar editando. O texto e a regra completa estão na seção das camadas.

### O rodapé do modal de formulário (Parâmetros)

Os modais de cadastro dos Parâmetros têm outro arranjo de rodapé (`Rodape`, `src/telas/T04-parametros/modais.jsx:64-74`): à esquerda, a nota da tela ou `* obrigatório` (`span.hl`); o espaço; o porquê do bloqueio (`.blk`, `role="status"`); `Cancelar` (`bt s`); e o botão de salvar (`bt p`). Ou seja, aqui o Cancelar fica à direita, junto do salvar. O Configurar a linha não tem o X (`semX`, `:133`).

## O foco

- O foco entra no formulário pela regra das camadas: pelo teclado, no primeiro campo; pelo mouse ou pelo toque, na caixa, sem anel, e o primeiro Tab leva ao primeiro campo. O `data-foco-inicial` num campo manda o foco pra ele em qualquer caso.
- Os formulários que abrem dentro de outro (o Novo destinatário da Nova área) põem o foco no primeiro campo ao montar (`src/telas/T01-areas/pecas/Passo3.jsx:35`). Os modais dos Parâmetros esperam dois quadros e põem o foco no primeiro `input` (`useFocoAoAbrir`, `src/telas/T04-parametros/pecas.jsx:275-282`).

## O celular e o teclado dele

- **Criar e editar ficam no computador** onde a regra da tela diz (C-27: Áreas e Rotas são consulta no celular). No lugar do assistente, a tela mostra o quadro do aviso, sem controle, `role="status"`: o ícone `Monitor` de 24, o título e o texto (`AvisoDoComputador`, `src/telas/T01-areas/pecas/Celular.jsx:25-45`). Os textos da Nova área: `Nova área · desenhar` com `Criar área fica no computador. No celular, Áreas é consulta.`; `Nova área · ativos e regras`, `Nova área · envio de alertas` e `Nova área · revisão` com `Criar área fica no computador.`; `Editar a forma` com `Arrastar os cantos da área fica no computador.`. Nas Rotas (`src/telas/T02-rotas/T02.jsx:48-57`): `Nova rota` com `Criar rota fica no computador. No celular, Rotas é consulta.`; `Planilha importada` com `Importar locais fica no computador.`; `Roteirização` com `Roteirizar fica no computador.`; `Arrastar e incluir local` e `Soltar e recalcular` com `Editar a sequência fica no computador.`; `Recorrência` e `Previsão e funcionário` com `Editar rota fica no computador.`; `Endereço não encontrado` com `Criar e editar rota ficam no computador, com o Marcar no mapa.`. Na barra, a linha `.dsk` (o `Monitor` e o texto, 12/16, `muted-foreground`, mínimo de 40; `src/ds/pecas.css:726-727`): `Criar e editar áreas ficam no computador` (`src/telas/T01-areas/T01.jsx:298`) e `Criar, importar e editar rotas ficam no computador` (`src/telas/T02-rotas/T02.jsx:264`).
- **O modal vira tela cheia** abaixo de 768 (`.md.fs`): os campos em duas colunas viram uma (`src/ds/pecas.css:761`); o `.f` com largura fixa vai a 100% (`:761`); todo `.bt` do modal tem 40 de altura, e os botões do rodapé dividem a linha (`:759`, `:762`); o porquê do bloqueio e a nota sobem pra uma linha inteira acima dos botões (`:758`).
- **O teclado certo pra cada campo**: `inputMode="numeric"` no número inteiro, na hora, na data digitada e no Ano; `decimal` no número com vírgula; `tipo="tel"` com `inputMode="tel"` no telefone; `tipo="email"` no e-mail (`Passo3.jsx:41-42`, `modais.jsx:88`, `:211`).
- **A busca do celular** (`.msr input`) tem 40 de altura e letra de 16 px (`src/ds/pecas.css:720`), pra o navegador do celular não dar zoom ao focar.
- **O alvo de toque de 44**: com `pointer: coarse`, o campo que abre (`.in-bt`, `.in-rot`) cresce por um pseudo-elemento, sem mudar o desenho (`src/ds/extras.css:237-254`). O campo de digitar não está nessa regra comum: a Nova área e a Consulta por ponto aumentam o `input` dentro da caixa, cada uma no seu CSS (`src/telas/T01-areas/T01.css:177`, `src/telas/T07-controle-de-passagem/T07.css:217`); nos outros formulários, o campo de digitar fica com os 32. A lei do toque (todo tocável chega a 44) vale pra todo formulário que abre no toque: faça como a Nova área.

## O que fazer e o que não fazer

| Faça | Não faça |
|---|---|
| Rótulo em cima, sempre visível, com o nome inteiro (`Unidade organizacional de saída`) | Placeholder no lugar do rótulo |
| O asterisco no obrigatório e, no rodapé dos Parâmetros, `* obrigatório` | Marcar o opcional |
| O botão apagado com o porquê ao lado e na dica | `disabled` sem explicação, ou o botão que some |
| O erro ao sair do campo ou ao salvar, dizendo o que é aceito | Erro a cada tecla, campo que treme |
| A hora digitada nas duas partes (`EntradaDeHora`) | Lista de horários de 15 em 15 |
| A unidade como sufixo (`m`, `km/h`) | A unidade dentro do valor digitado |
| Perguntar antes de perder trabalho (`SairSemSalvar`) | Perguntar ao fechar filtro, busca ou exportação |
| `Funcionário` em todo texto (lei P13: `Escolha o funcionário`) | `Motorista` em rótulo, mensagem ou dica |
