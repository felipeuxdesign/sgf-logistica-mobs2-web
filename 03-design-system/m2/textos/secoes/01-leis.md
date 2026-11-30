# Leis

As leis valem em toda tela de todo sistema feito com o M2. Quando surgir dúvida no desenho ou no código, a lei decide; quando duas leis brigarem, a decisão é do design, escrita e com o porquê. Cada lei tem um código fixo (V de visual, P de produto, M de movimento), que se cita no código e nas decisões.

Cada lei abaixo traz a regra exata, o porquê e o lugar do código que a cumpre (arquivo e linha, a partir de `06-prototipo/app/src/`, e o `03-design-system/tokens.css`). Onde o código faz diferente da lei, a seção diz o que o código faz, e a lista do fim junta essas diferenças.

| Grupo | Leis |
|---|---|
| Cor, tema e contraste | V1, V2, V3, V4, V12 |
| Tipo e número | V5, V6 |
| Forma, medida e camada | V7, V8, V10, V11 |
| Ícone | V9 |
| Como o dado aparece | P1, P2, P3, P4, P13, P14 |
| Listas, tabelas e rolagem | P5, P8, P10, P11, P12, P16 |
| Estado e bloqueio | P6, P7 |
| Teclado | P15 |
| O produto sem o protótipo | P9 |
| Movimento | M1 a M9 |
| As regras de qualquer sistema | R1 a R14 (a lei da raiz e a do protótipo) |

## Cor, tema e contraste

### V1 · Token do próprio papel

**Regra.** Cada peça usa o token do seu papel. Nenhuma cor, tamanho ou espaço solto, e nunca a cor emprestada de outra peça.

**Por quê.** Trocar tema ou marca muda um token, não cem telas.

**No código.** Todo valor sai de `03-design-system/tokens.css` (o cabeçalho, linhas 1 a 6, diz isso). O CSS das peças lê só `var(--…)`: o botão principal é `background: var(--primary)` (`ds/pecas.css:104`), o contorno do campo é `var(--input)` (`ds/pecas.css:154`). Nenhum hex nem `rgba()` solto aparece no CSS e no JSX do app (fora o palco, que tem tokens próprios, e duas exceções aceitas: o arquivo da logo, `casca/Logo.jsx:12`, e as 12 cores da base do mapa, `mapa/BaseDoMapa.jsx:10`, que viram o token `map-*` do papel na hora de desenhar).

**O que o código faz de diferente.** O tamanho de texto e algumas medidas são escritos em px no CSS das peças (`font-size:13px`, `height:32px`), porque o `pecas.css` é o CSS dos quadros portado; a escala é a mesma dos tokens, mas o número está escrito. Alguns raios também: `16px` na folha de baixo (`ds/pecas.css:746`), `6px` no começo e no fim do período do calendário (`ds/pecas.css:66` e `67`), `14px` no modal que deixa a lista passar (`ds/pecas.css:687` e `687`), `2px 2px 0 0` no traço da aba (`ds/extras.css:166`). O vidro escreve `blur(18px)` em vez de `var(--glass-blur)` (`ds/pecas.css:397`). O botão destrutivo e o número da parada cheio pegam `--primary-foreground` como texto sobre `--destructive` e `--success` (`ds/pecas.css:114`, `ds/extras.css:357` e `358`; o número de parada da lista também, `.nb.suc` e `.nb.dst`, `ds/pecas.css:284` e `284`), uma cor de outro papel. A sombra do pino no mapa da rota pega o `--veil` (`T02-rotas/MapaDaRota.jsx:59`), que é o véu atrás do modal.

### V2 · Desenha no escuro

**Regra.** As telas nascem no escuro. O claro sai dos tokens e é conferido pelo interruptor, nunca desenhado à parte.

**Por quê.** Um desenho só pra manter; o segundo tema não diverge.

**No código.** O escuro é o `:root` (`tokens.css:8`), com `color-scheme: dark`, e abre por padrão. O claro é o bloco `[data-tema="claro"]` (`tokens.css:174`), que só troca valores. O tema vem do endereço (`?tema=claro`) e o `aplicaTema` põe ou tira `data-tema="claro"` no `<html>`, com as transições desligadas por um quadro (a classe `.sem-transicao`, tirada dois quadros depois) pra nada animar a troca de cor (`estado/tema.js:7` a `16`, `ds/app.css:18`); no menu da conta, o alternador Escuro e Claro só muda o endereço (`casca/Casca.jsx:90` e `91`). Nenhuma peça tem regra própria pro claro, fora a rodela do posicionamento, que troca três tokens locais (`ds/extras.css:324` e `325`).

### V3 · Contraste nos dois temas

**Regra.** Texto 4,5:1. Ícone, traço, sinal e contorno de campo 3:1. Medido no escuro e no claro.

**Por quê.** A torre opera horas seguidas, em monitor de sala de controle.

**No código.** Os pares estão medidos em `02-cores.md`: o texto principal dá 14,0:1 no cartão escuro e 16,6:1 no branco; o contorno de campo (`--input`) dá 3,6:1 e 4,0:1. O foco do teclado é o anel de 2 com folga de 2 (`--focus-ring` e `--focus-offset`, `tokens.css:110` e `111`), aplicado em todo `:focus-visible` (`ds/app.css:14`); o destrutivo troca o anel pra `--destructive` (`ds/pecas.css:816`).

**O que o código faz de diferente.** Alguns textos que se leem usam `--subtle-foreground` e ficam abaixo de 4,5:1 (veja V4).

### V4 · Tinta apagada não é texto

**Regra.** `--subtle-foreground` só em ícone apagado e desabilitado. Placeholder e texto secundário usam `--muted-foreground`.

**Por quê.** No claro ele fica em 3,2:1 e some.

**No código.** O placeholder é `--muted-foreground` (`ds/pecas.css:9`, `ds/extras.css:150`). O desabilitado é `--subtle-foreground`: o botão (`.bt.ds`, `ds/pecas.css:119`), o item de menu (`.mi.ds`, `ds/pecas.css:146`), a opção (`.opt.dis`, `ds/pecas.css:55`).

**O que o código faz de diferente.** O `--subtle-foreground` aparece como texto que se lê em cinco lugares: o motivo do item de menu bloqueado (`<kbd>`, em `.mi kbd`, `ds/pecas.css:148`, e nos menus das telas, `T11.css:138` e `T07.css:152`), os dias de fora do mês no calendário (`.d.m`, `ds/pecas.css:62`), a linha de baixo do alternador das Rotas (`T02.css:112`), o vazio da busca da lista (`Nenhum resultado com “…”.`, que mora numa `.opt.dis`, `ds/Lista.jsx:109` e `ds/pecas.css:55`) e a meia-risca da célula sem valor nas Tripulações e nos eventos do veículo (`T07-controle-de-passagem/Tripulacoes.jsx:36`, `T11-indicadores-operacionais/EventosDoVeiculo.jsx:103` e `104`). No claro esses textos ficam em 3,2:1 no cartão.

### V12 · Lima de ação, roxo de marca

**Regra.** As cores são as do M2. A ação, o item ativo, a seleção, o foco e a logo usam o `--primary`: o lima `#AAEF00` no escuro e o roxo `#4F007D` no claro (o lima no branco dá 1,4:1). O roxo é o fundo de tudo (`#1A0F20`, `#26192E` no escuro; o branco e `#F7F5F8` no claro) e o previsto (`--accent`, `#CE8BF5` e `#A35FD6`; no mapa, a borda em `#A35FD6` e o miolo claro em `--accent-miolo`, `#CFB0E7`). O caminho executado pelo ativo não é o lima: vai na cor do ativo, o verde (`--realizado`, `#2FCF74` e `#158448`, a mesma da série 1 e do veículo com a ignição ligada). O mapa tem as cores do Google Maps da web, as mesmas nos dois temas: o mapa não escurece no tema escuro, a base lê os tokens `map-*`, e o mapa inteiro, com o que vai desenhado e o que flutua nele, usa os tokens do claro (`data-tema="claro"` na caixa `.map`). O status não usa a cor de ação: verde, âmbar, vermelho e o azul no papel de informação. Fora da informação, o mesmo azul é só da área de operação, tracejada; a proibida é vermelha, contínua, e a cerca da UO é neutra. O tempo parado de 1 a 3 min, o começo da escala do frio ao quente, é o anil, outro tom de azul.

**Por quê.** Com a cor de ação rara e sempre no mesmo papel, o olho acha o que fazer; e o mesmo produto se reconhece em qualquer tela da Mobs2.

**No código.** `tokens.css:23` (primary), `:29` (accent), `:62` (realizado), `:76` a `:91` (mapa). O `Realizado` usa `var(--realizado)` por padrão (`mapa/marcadores.jsx:175`); o `Previsto` usa `var(--accent)` (`mapa/marcadores.jsx:170`); a cerca da UO é `--muted-foreground` (`mapa/marcadores.jsx:23`); a área de operação é `--area-operacao` e a proibida `--destructive` (`mapa/marcadores.jsx:155`). A logo troca o lima e o lilás do arquivo pelos tokens `--logo-mark` e `--logo-type` do tema da vez (`casca/Logo.jsx:7` a `14`).

## Tipo e número

### V5 · Sete degraus de tipo

**Regra.** Só os tamanhos da escala. Abaixo de 12 px, só o eyebrow.

**Por quê.** Tamanho solto se multiplica, e a tela perde o ritmo.

**No código.** Os sete degraus são os tokens `--text-*` (`tokens.css:116` a `122`): 26, 20, 16, 14, 13, 12 e 11. A seção `03-tipografia.md` diz onde cada um aparece.

**O que o código faz de diferente.** O número dos cartões de resumo das Violações e dos Registros de áreas é de 24 px com 32 de linha (`T09.jsx:209`, `T10.jsx:211`), fora da escala. O 11 aparece fora do eyebrow: o número da parada no cartão (`.parada-num`, `ds/extras.css:356`, 11 em 700) e no detalhe da viagem (`.t08-par-n`, `T08.css:109`, 11/16 em 700), a atribuição do mapa (`Dados do mapa ©2026 Google`, 11 com linha de 14, `ds/extras.css:208`, e a do mapa da consulta, `T07.css:40`) e a linha de baixo do alternador das Rotas (11 com linha de 14, `T02.css:112`). O `pecas.css` declara outras classes de 11 que nenhuma tela usa (`.mk`, `.pp`, `.wf`, `ds/pecas.css:86`, `89`, `96`). A linha de 18 com o texto de 13 é usada como um degrau a mais nas linhas de duas linhas (`.tbl td.two`, `.trow`, `.sq`, `ds/pecas.css:349`, `402`, `422`).

### V6 · Número tabular

**Regra.** Todo número em algarismo tabular: km, horário, percentual, contagem, placa.

**Por quê.** Colunas alinham e o dado ao vivo não dança quando muda.

**No código.** `font-variant-numeric: tabular-nums` na coluna de número (`.tbl .r` e `.tbl .tn`, `ds/pecas.css:340` e `340`), no indicador (`.kp .kv`, `:356`), na contagem (`.badge`, `.cnt`, `.tab .n`), no rodapé da lista (`.pg`, `:257`) e na classe utilitária `.tab-num` (`:99`). No SVG do mapa, o nome da área leva `fontVariantNumeric: 'tabular-nums'` (`mapa/marcadores.jsx:199`).

## Forma, medida e camada

### V7 · Sombra só no que flutua

**Regra.** Sombra em popover, menu, modal, drawer e controle sobre o mapa. Vidro só sobre o mapa. Cartão e tabela são planos.

**Por quê.** A sombra diz o que está por cima; usada em tudo, não diz nada.

**No código.** `--shadow-md` no popover, no menu, na lista de escolha, na dica, no toast e no cartão preso no mapa (`.pop`, `.mn`, `.lb`, `.dica`, `.ts`, `.cartao-mapa`); `--shadow-lg` no modal e na gaveta (`.md`, `ds/pecas.css:324`; `.gaveta`, `casca/casca.css:54`); `--shadow-sm` no vidro (`.gl`, `ds/pecas.css:397`). O cartão (`.tw`, `.kp`) e a tabela não têm sombra. O halo de 3 em `--focus-glow` do campo em foco e o `inset` de 1 em `--primary` do item escolhido são contorno, não elevação.

**O que o código faz de diferente.** As setas de passar foto do modal de Fotos da Gestão de viagens usam o vidro em cima da foto, não do mapa (`T08-gestao-de-viagens/pecas/Fotos.jsx:90` e `91`).

### V8 · Última linha sem divisória

**Regra.** Em lista e tabela, a última linha não tem borda embaixo.

**Por quê.** A borda do contêiner já fecha; duas linhas juntas engrossam.

**No código.** `.tbl tr:last-child td{border-bottom:0}` (`ds/pecas.css:339`), e igual na lista de regras, nas camadas e na lista de chave e valor (`.rl:last-child`, `.lyr:last-child`, `.kvl dt:nth-last-child(2),.kvl dd:last-child`, `ds/pecas.css:82`, `415` e `370`). Nas listas que somam a linha de cima, a primeira não tem a de cima (`.ydr:first-child`, `.ysr:first-child`).

### V10 · A medida inclui a borda

**Regra.** Toda altura e largura do DS é a caixa inteira, com a borda dentro (border-box). A faixa de 56 tem 56 com a linha; a linha de tabela tem 40 com a divisória.

**Por quê.** Com a borda por fora, a topbar e a sidebar desalinhariam 1 px e cada linha de tabela cresceria 1 px.

**No código.** `*,*::before,*::after{box-sizing:border-box}` (`ds/pecas.css:4`). A topbar tem `height: var(--bar-h)` (`casca/casca.css:64`) e a barra de filtros escreve `height:56px` (`.ytb`, `ds/pecas.css:564`), as duas com a linha de baixo dentro e o respiro de cima de 1 pra o texto ficar no meio (`padding: 1px …`, `casca/casca.css:65`, `ds/pecas.css:564`). A célula da tabela tem 40 de altura com `padding: 0 12px 1px` (`ds/pecas.css:338`): o 1 de baixo é a divisória.

### V11 · Duas alturas de linha

**Regra.** A linha de tabela tem 40 com uma linha e 52 com duas, e cada tabela usa uma só. O texto que quebra vai até duas linhas dentro dos 52; passou disso, reticências, com o texto inteiro na dica.

**Por quê.** Linha que cresce com o texto quebra o ritmo da leitura e muda a altura da página.

**No código.** `.tbl td{height:40px}` (`ds/pecas.css:338`) e a variante da tabela inteira `.tbl.l52 td{height:52px}` (`:796`), ligada pela prop `alta` da `Tabela` (`ds/Tabela.jsx:188`). A célula que quebra é `.tbl td.wrap` com linha de 18 (`:795`). O corte com a dica é a `TextoCortado` (`ds/TextoCortado.jsx:7`, `linhas = 2`). O cabeçalho tem 36 (`:333`) e a linha do grupo também (`:347`).

## Ícone

### V9 · Um ícone por conceito

**Regra.** Lucide, traço 1,75. Um ícone nunca serve dois conceitos.

**Por quê.** Ícone repetido faz o olho errar o caminho.

**No código.** `lucide-react` na versão exata `0.460.0` (`package.json:16`). A peça `Icone` põe `strokeWidth={1.75}`, `aria-hidden` e a classe `i16` (padrão) ou `i14` (chip, etiqueta e item de lista) (`ds/Icone.jsx:4` a `10`); as classes `.i16` e `.i14` repetem o traço de 1,75 (`ds/pecas.css:15` e `16`). Exemplos fixos: Filtrar e Mais filtros são `list-filter`; Parâmetros, `sliders-horizontal`; Voltar, `chevron-left`; erro de campo, `circle-x`. O CSS ganha do atributo: a classe que muda o `stroke-width` muda o traço do ícone.

**O que o código faz de diferente.** O tique de 12 dentro da caixa marcada, do passo feito do assistente e do título de cada bloco da revisão da Nova área leva traço de 2,5 (`.ck .i14`, `.stx.dn i .i14`, `.zrh i .i14`, `ds/pecas.css:202`, `266` e `631`), e o ícone dentro do pino do episódio, nas Violações, leva 2,4 (`T09-violacoes-e-ocorrencias/pecas/MapaDoEpisodio.jsx:99`).

## Como o dado aparece

### P1 · Status é bolinha e rótulo

**Regra.** O status aparece como sinal na cor cheia mais o rótulo. Texto nunca na cor cheia de sucesso ou atenção.

**Por quê.** A cor sozinha não basta; o rótulo garante a leitura.

**No código.** `.sts` é a bolinha de 8 mais o texto em `--foreground` (`ds/pecas.css:270` e `270`); a etiqueta `.tgx` é o texto em `-fg` sobre o `-bg` (`:271` a `281`); o aviso `.bn` tem o ícone na cor cheia e o texto em `--foreground` (`:290` a `303`). A cor cheia de status só vai em sinal, ícone, borda e fundo de número.

### P2 · Previsto e realizado

**Regra.** Previsto contínuo e claro em accent, realizado contínuo e forte na cor do ativo (`--realizado`, o verde; no Replay, a série de cada ativo), no mapa e nos números. No mapa, o previsto é uma linha de 6 em `--accent` com o miolo de 4 em `--accent-miolo` por cima, sem tracejado, e é a rota inteira, da UO por todas as paradas e de volta, por baixo; o realizado vai por cima, da saída da UO até o instante, numa base opaca de 6 na cor da terra do mapa, e cobre o previsto onde o veículo seguiu o plano. Onde ele saiu do plano, o previsto fica sozinho. O trecho até a 1ª entrega, que é km ocioso, é realizado como o resto, sólido. É a mesma linha no Replay, na Gestão de viagens e no Ao vivo.

**Por quê.** É a comparação que a torre faz o dia inteiro. Com só o que falta desenhado, o desvio que já aconteceu some do mapa. Rota de carro, pra quem usa mapa, é linha cheia, e o tracejado é trajeto a pé: o previsto é desenhado como as rotas alternativas do Google, claro por baixo (C-231). A claridade e a largura separam os dois, e não só a cor.

**No código.** `Previsto`: a linha de 6 em `--accent` e o miolo de 4 em `--accent-miolo`, ponta e junta redondas (`mapa/marcadores.jsx:168` a `171`). `Realizado`: traço de 4 na cor (padrão `--realizado`) sobre um contorno de 8 em `--background` a 55% (`:175` a `183`), com a `base` de 6 em `--map-land` por baixo onde passa por cima do previsto. O trecho que o veículo ainda vai fazer no Replay é o realizado com `apagado`, a 40% (`.realizado-apagado`, `ds/extras.css:369`), na mesma base, pra o previsto não aparecer através.

### P3 · Como pessoa e ativo aparecem

**Regra.** Pessoa: `matrícula - nome`. Ativo: `código | placa | modelo - ano` (`V-014 | MOB-4C21 | VUC 3/4 - 2022`): a barra separa os três campos, e o hífen fica só entre o modelo e o ano. Em tabela e cartão, duas linhas: `código | placa` em cima e `modelo - ano` embaixo; na lista de escolha e na busca, uma linha só, que quebra só antes do modelo onde não cabe; no popup do mapa, o ativo é o cabeçalho, e o corpo não repete. No mapa, o marcador fica só com o código.

**Por quê.** É o padrão da casa pra descrever o ativo, e o que os clientes pedem: onde o ativo aparece pra ser lido (tabela, cartão, lista, busca, título), ele vai com as três partes; só o marcador do mapa e o nome acessível de um controle que já está junto do ativo (`Parada do V-014`) ficam com o código. A torre fala por matrícula e código; o nome confirma. Com tudo em hífen, não se veria onde acaba a placa e começa o modelo.

**No código.** `pessoa()` devolve `${matricula} - ${nome}` (`dados/formatos.js:18` a `25`); o usuário da web aparece só com o nome. `ativoPorExtenso()` monta com `SEP_ATIVO = ' | '` e `${modelo} - ${ano}` (`dados/formatos.js:33` e `34`); `ativoDuasLinhas()` devolve as duas linhas (`:40` a `44`).

### P4 · Quebra entre blocos

**Regra.** Texto longo quebra só entre blocos; nunca no meio de um nome ou de VUC 3/4.

**Por quê.** Pedaço solto de placa ou modelo vira outro dado.

**No código.** Cada bloco vai num `<span className="seg">` com `white-space:nowrap` (`ds/pecas.css:392`; exemplo na coluna Funcionário dos Eventos, `T11-indicadores-operacionais/Eventos.jsx:132`). Número e unidade levam o espaço que não quebra, `NB` (`dados/formatos.js:5`; `km()`, `metros()`, `duracao()`). `semViuva()` prende a última palavra à de antes e, com o ponto do meio, prende o ponto à palavra de antes (`dados/formatos.js:75` a `81`).

### P13 · Funcionário, nunca motorista

**Regra.** Quem está com o ativo na viagem é o funcionário, em todo texto do sistema: rótulo, filtro, coluna, busca, dica e mensagem (`Funcionário`, `Buscar UO, ativo ou funcionário`). A lista do ativo não leva o nome de quem dirige.

**Por quê.** O ativo não é de um funcionário só: quem está com ele hoje muda amanhã.

**No código.** O filtro e a coluna da Gestão de viagens são `rotulo: 'Funcionário'` (`T08-gestao-de-viagens/T08.jsx:197` e `263`); a coluna dos Eventos também (`T11-indicadores-operacionais/Eventos.jsx:132`). O nome interno do campo é `motorista` no código e no mock, mas nunca aparece na tela.

### P14 · UC e UO: o nome inteiro quando cabe

**Regra.** `Unidade de controle` e `Unidade organizacional` (só a primeira palavra em maiúscula). Na barra, o chip mostra o nome inteiro quando a barra cabe com ele (`Unidade de controle: Operação Belo Horizonte`), e virar a sigla é o primeiro degrau de quando falta lugar, antes de qualquer recorte ir pro Mais filtros. Com a sigla, o nome inteiro fica na dica, no mouse e no foco, e pro leitor de tela; ao abrir, o título e a busca da lista dizem sempre o nome inteiro (`Unidade organizacional`, `Buscar unidade organizacional`). Nas frases que explicam (o pedido do filtro que falta, as dicas, as ajudas, os avisos e as mensagens), sempre o nome inteiro (`Escolha a unidade de controle`). O rótulo de campo leva o nome inteiro em qualquer largura, no Mais filtros e na folha de Filtros do celular também. No rótulo curto por natureza (cabeçalho de tabela, aba, legenda do mapa, linha de status, coluna estreita de rótulos, o chip do painel ao lado do mapa e o do celular), a sigla, com o nome inteiro na dica do mouse e pro leitor de tela.

**Por quê.** Quem não conhece a sigla aprende onde ela aparece com espaço; a tela densa continua limpa.

**No código.** A peça `Sigla` é um `<abbr class="sigla">` com a sigla escondida do leitor e o nome inteiro em `.ocultar-leitor`, mais a dica com o nome (`ds/Sigla.jsx:13` a `21`); `comSiglas()` troca cada sigla de um texto pela peça (`:24`), `porExtenso()` dá o nome acessível (`:37`) e `nomeInteiro()` o rótulo de campo (`:42`). O cabeçalho de tabela passa pelo `comSiglas` (`ds/Tabela.jsx:106`). O chip monta a dica e o `aria-label` com o nome inteiro (`NOME_INTEIRO`, `ds/Filtros.jsx:23`; o `Chip`, `:69-81`), e a lista que ele abre leva o nome inteiro no título (`nomeDoFiltro`, `:26`); a barra troca o nome inteiro pela sigla no primeiro degrau (`:280`). O chip da UC com o nome inteiro é `.chip-uc.inteiro`, sem o teto de 280 (`ds/extras.css:16`); com a sigla, o teto é 280 (`:14`). O pedido diz `Escolha a unidade de controle` (`ds/Estados.jsx:30`).

## Listas, tabelas e rolagem

### P5 · Checkbox no fim

**Regra.** Na lista de seleção múltipla, a caixa fica no fim do nome. Na tabela e no formulário, vem antes do texto. Seleção única mantém o tique.

**Por quê.** Na lista, o nome alinha à esquerda e é o que se lê primeiro; na tabela, a caixa é a primeira coluna, com o selecionar tudo no cabeçalho.

**No código.** Na opção, o texto é o primeiro filho, com `flex:1`, e a caixa `.cb` vem depois (`.opt > span:first-child`, `ds/pecas.css:50`). Na tabela, a coluna da caixa é a primeira, `.cc` de 44 (`ds/pecas.css:342`), com a caixa do cabeçalho `Marcar a página` em três estados (`ds/Tabela.jsx:82` a `89`). Na lista de campo (`.lb .li`), o tique do escolhido fica no fim, na cor de ação (`ds/pecas.css:184`).

### P8 · A página não rola pro lado

**Regra.** Em 1366 nenhuma tabela rola: abaixo de 1440, o respiro lateral da célula cai de 12 pra 8. De 768 a 1199, a tabela larga rola dentro do cartão, com a primeira coluna presa; a página não. Abaixo de 768, vira cartão.

**Por quê.** Coluna escondida é dado que o gestor não vê. Rolando só a tabela, a primeira coluna continua dizendo de quem é a linha.

**No código.** De 1200 a 1439,98 a célula tem 8 dos lados (`ds/extras.css:267` a `271`); no tablet, `.tela.dtab .tbl` faz igual (`ds/pecas.css:710`). A tabela que rola de lado é a `Tabela` com `rolaDeLado` (`.tw.tw-de-lado`, `ds/Tabela.jsx:187`), com a primeira coluna `position: sticky; left: 0` (`ds/extras.css:272`). As faixas de largura vêm do `faixaDe()`: computador a partir de 1200, tablet de 768 a 1199, celular abaixo de 768 (`estado/global.jsx:9`).

### P10 · A lista pagina de 20 em 20

**Regra.** Toda tabela de tela de lista abre paginada, de 20 em 20, com a faixa, o total e os números das páginas embaixo. Lista presa no mapa, tabela de indicador, aba de ajuste e tabela de modal mostram tudo e rolam.

**Por quê.** A torre acha um registro, compara e volta pra ele. A página tem endereço; a lista sem fim, não.

**No código.** `POR_PAGINA = 20` (`ds/Tabela.jsx:17`), sem seletor de quantidade; `paginar()` corta a página e conta os grupos (`:20` a `28`): a linha do grupo não conta nos 20, e o grupo que passa de página repete a linha dele no topo da seguinte, com a contagem do grupo inteiro (`:3` e `4`, `:67` a `76`); `lugares()` dá os sete lugares do rodapé: até 7 páginas, todas; no começo `1 2 3 4 5 … N`; no fim `1 … N-4 N-3 N-2 N-1 N`; no meio `1 … a-1 a a+1 … N` (`:31` a `36`). O `Rodape` é um `role="navigation"` com o nome `Paginação`; mostra a faixa e o total (`21–40 de 45 escalas`, a faixa em negrito) com `aria-live="polite"`, as setas `Página anterior` e `Próxima página` e os números, com o da atual em `aria-current="page"` e o nome `Página N, a atual` (os outros, `Página N`); numa página só, só o total (`45 escalas`); sem dado, nada (`:50` a `68`). A seta do lado que acabou fica apagada (`aria-disabled`, continua focável) com a dica `Esta é a primeira página` ou `Esta é a última página` (`:38` a `47`). Onde o rodapé tem até 400 de largura, os números saem e ficam as setas (`ds/extras.css:294` e `295`). No celular, `MostrarMais` mostra `20 de 45 escalas` e o botão `Mostrar mais`, que traz mais 20; com tudo à vista, só o total (`:71` a `80`). Ordenar e filtrar voltam pra página 1, e trocar de página mantém filtro, ordem e marcação (`:5` a `7`; a página vai no endereço, e quem guarda é a tela); trocar de página leva a lista pro topo, com o cabeçalho à vista (`useTopoAoPaginar`, `:233`). A paginação se desliga com a prop `paginar={false}` (`:50`).

### P11 · Uma rolagem por área

**Regra.** A página rola com a topbar, a barra, as abas e o cabeçalho da tabela presos. Painel ao lado do mapa, modal, painel lateral e lista de escolha rolam por dentro, com o título e o rodapé presos. Nunca uma rolagem dentro da outra na mesma direção.

**Por quê.** Com duas rolagens juntas, a roda do mouse anda a área errada e a pessoa perde o lugar.

**No código.** A área que rola é uma classe só, `.rola`, com `overscroll-behavior: contain` (`ds/app.css:22` a `25`), e as variantes `.so-y`, `.so-x` e `.com-respiro` (`:31` a `33`). O cabeçalho preso é `.tbl.cab-preso thead th { position: sticky; top: 0 }` (`ds/extras.css:142`). Com modal aberto, a página de trás para de rolar: o `Modal` marca `data-com-modal` na tela (`ds/Camadas.jsx:46`) e o CSS tira a rolagem de toda `.rola` de fora das camadas (`ds/extras.css:115`).

### P12 · Onde rola, a barra aparece

**Regra.** No computador, a área que não cabe mostra a barra de rolagem o tempo todo; com tudo à vista, a barra some. No toque, a barra é a do sistema e só aparece no gesto: quem avisa é o conteúdo cortado.

**Por quê.** Barra escondida faz a lista parecer que acabou.

**No código.** A barra pintada: trilho de 12 (`var(--space-3)`), polegar de 8 a 2 da borda (borda transparente de 2 com `background-clip: padding-box`), mínimo de 32 (`var(--space-8)`), raio cheio, `--input` no repouso e `--muted-foreground` com o mouse e no arrasto, trocando em `--dur-fast` (`ds/app.css:34` a `46`). Sem o pseudo-elemento, `scrollbar-color` com os mesmos tokens (`:28` a `30`). Com `pointer: coarse`, nenhuma barra desenhada (`:48` a `51`).

### P16 · A lista mostra o escolhido e anda junto

**Regra.** Na escolha única, o escolhido tem o fundo da seleção (`--primary-soft`), o texto e o tique no fim na cor de ação. Aberta com o mouse, a lista mostra só o escolhido e o hover de verdade; o cursor do teclado só aparece quando a entrada é o teclado. Ao abrir, o teclado começa no escolhido, e ele fica à vista; as setas, o Home e o End levam a lista e o foco junto, rolando só dentro dela. Na lista sem busca, uma letra pula pro próximo item que começa com ela. O rodapé da única não tem texto e só aparece com valor, pro Limpar; o Limpar da múltipla some sem nada marcado, sem mexer no rodapé. O vazio da busca diz o que não achou e só pede pra conferir o que a lista tem.

**Por quê.** Só o tique fino não se acha de longe, ainda mais com a lista rolada; e o teclado que abre no primeiro item, longe do escolhido, faz a pessoa procurar de novo.

**No código.** `.opt.sel` e `.lb .li.sel` com `--primary-soft` e `--primary-soft-fg`, peso 500 (`ds/pecas.css:53` e `181`). A entrada da vez fica no `<html>` como `data-entrada="teclado"` ou `"ponteiro"` (`ds/entrada.js:5` a `12`), e o cursor do teclado (`.hv`) só pinta com `[data-entrada="teclado"]` (`ds/pecas.css:181` e `182`). O rodapé da única não tem texto e só aparece com valor, pro `Limpar`; o da múltipla conta (`1 selecionado`, `2 selecionados`) e só aparece com algum marcado (`ds/Lista.jsx:86` a `90` e `128` a `129`). O vazio da busca é `Nenhum resultado com “…”.` mais a frase da lista (`ds/Lista.jsx:109`).

## Estado e bloqueio

### P6 · O estado muda o conteúdo

**Regra.** Vazio, carregando, erro e sem permissão ocupam o mesmo lugar e o mesmo tamanho do conteúdo.

**Por quê.** A tela não pula quando o dado chega.

**No código.** A peça `Estado` é um `.sx` com `flex: 1` e `role="status"`, com o ícone num disco de 40, o título e a linha (`ds/Estados.jsx:7` a `26`). O `Pedido` é o estado do filtro que falta: `Escolha a unidade de controle`, `Escolha a data` ou `Escolha o período`, com o botão de escolher (`:29` a `32`). Sem dado, o rodapé da lista não aparece (`ds/Tabela.jsx:51`).

### P7 · Botão bloqueado explica

**Regra.** Todo botão desabilitado diz o que falta pra liberar. O que nunca libera naquela tela não aparece nela.

**Por quê.** Botão cinza sem motivo gera chamado no suporte; e apagado pra sempre não tem o que explicar, só ocupa lugar.

**No código.** O botão bloqueado é `aria-disabled="true"` (não `disabled`, pra continuar focável) com a dica do motivo (exemplo: a seta da paginação, `ds/Tabela.jsx:40` a `43`). A dica espera `--delay-tip` com o mouse (a seguinte, menos de 300 depois de outra fechar, entra sem espera), abre no foco do teclado e, no toque, abre na hora no bloqueado e fecha no toque seguinte, em qualquer lugar (`ds/Dica.jsx:15` a `32`).

## Teclado

### P15 · A tela não ensina tecla

**Regra.** O teclado funciona em tudo (as setas andam, o Enter escolhe, o Esc fecha, o Tab passa), mas nenhum rodapé, rótulo ou dica escreve isso na tela: o rodapé da lista de escolha só conta (`10 opções`, `2 de 10 ativos`, `4 sugeridos de 9 funcionários`) ou diz de onde vêm os itens. A instrução do teclado fica na descrição do campo, pro leitor de tela.

**Por quê.** Setas e Enter são o jeito de todo campo de escolha, até o do navegador: a dica ocupa lugar, e no toque fala de tecla que não existe.

**No código.** O `10 opções` e o `2 de 10 ativos` são dos campos dos Relatórios, que contam o que mostram (`src/telas/T12-relatorios/pecas/Campos.jsx:242-244`); a `Opcoes` não tem texto no rodapé da única e conta os marcados na múltipla (`1 selecionado`, `ds/Lista.jsx:86-90`). O campo de funcionário da Nova rota conta `4 sugeridos de 9 funcionários` (`T02-rotas/Passos.jsx:183`) e guarda a instrução num `.ocultar-leitor` ligado ao campo (`:155`). A `Ancorado` fecha no Esc e devolve o foco ao gatilho (`ds/Ancorado.jsx:60` a `64`).

**O que o código faz de diferente.** A instrução pro leitor de tela existe só nos campos das telas (Nova rota e Relatórios, `T12-relatorios/pecas/Campos.jsx:272`); as peças `Opcoes` e `CampoEscolha` do `ds/` não descrevem o teclado.

## O produto sem o protótipo

### P9 · Nada de protótipo no produto

**Regra.** Marcação de tela construída, nota de decisão e rótulo de rascunho ficam no palco, nunca na tela.

**Por quê.** O que é do protótipo e mora na tela vaza pro produto.

**No código.** O palco mora noutra raiz (`#palco`), importado à parte (`main.jsx:18`), com tokens próprios (`palco/palco.css`); nenhuma tela importa nada de `palco/`. O marcador âmbar tracejado e o vermelho do canvas não são peça.

## O domínio

- **Parada não é entrega.** Uma parada carrega várias entregas e todo percentual conta entregas (`R-014: 14 de 18 entregas, 78%`).
- **Área não é cerca.** Área é de operação ou proibida; cerca marca saída, chegada e retorno (a cerca da UO, `CercaDaUo`, `mapa/marcadores.jsx:21`).

## Movimento

O movimento inteiro, com a tabela peça por peça, está na seção de movimento; aqui ficam as nove leis e o lugar do código.

| # | Lei | O que diz | Por quê | No código |
|---|---|---|---|---|
| M1 | Responde e situa | Todo movimento responde a um gesto ou mostra de onde uma camada veio. Sem gesto e sem camada nova, nada se move. | Movimento sem motivo vira ruído numa tela que a torre olha o dia inteiro. | as transições das peças só no gesto (`ds/app.css:54` a `61`); as camadas com `data-estado` (`:63` a `140`) |
| M2 | Uma curva, três durações | 120 pro que responde ao gesto, 180 pro que abre perto, 220 pro que cobre a tela. Sempre a mesma curva, que sai rápido e assenta devagar, sem mola. | Com um ritmo só, o sistema parece uma coisa só. | `--ease: cubic-bezier(0.16, 1, 0.3, 1)`, `--dur-fast` 120ms, `--dur-base` 180ms, `--dur-slow` 220ms (`tokens.css:160` a `163`) |
| M3 | Sai mais rápido do que entra | A saída usa a duração de baixo: o que entrou em 180 sai em 120, e o que entrou em 220 sai em 180. O que nasceu perto só apaga; o painel volta pra borda. | Quem fechou já quer o que estava atrás. | `.cam-pop[data-estado="saindo"]` em `--dur-fast`; `.cam-modal` e `.cam-lado` saindo em `--dur-base` (`ds/app.css:73`, `97`, `103`) |
| M4 | Entra de onde abriu | O popover nasce do campo ou do botão, 4 na direção em que abre. O toast e o modal sobem 8. O painel vem da borda. | O olho acha a origem, e a volta fica óbvia. | `translateY(calc(-1 * var(--space-1)))` e as classes `para-cima`, `para-esquerda`, `para-direita` (`ds/app.css:68` a `71`); toast e modal `translateY(var(--space-2))` (`:83`, `:95`); painel `translateX(100%)` (`:101`) |
| M5 | Só opacidade e posição | As camadas animam opacidade e deslocamento. Altura só no que abre no lugar: o grupo que recolhe e a linha que se abre. Cor troca em 120. | O texto não quebra de novo no meio do caminho, e nada treme. | as camadas só têm `opacity` e `transform`; o grupo que recolhe é a grade de `0fr` a `1fr` (`.recolhe`, `ds/app.css:143` a `145`) |
| M6 | Nada em fila, nada em laço | Os itens de uma lista entram juntos. Nada pulsa, pisca nem gira, fora o spinner enquanto carrega. | Fila atrasa quem lê; laço chama o olho pra onde não tem novidade. | o único laço é o spinner (`@keyframes gira`, `ds/app.css:150` e `151`; o do botão, `ds/pecas.css:123` e `799`) |
| M7 | O dado troca no lugar | Número ao vivo, status e contagem trocam sem contar e sem piscar. No mapa, só o veículo desliza até a posição nova. | A leitura não pode depender de a animação acabar. | `--dur-marker` 600ms, linear, só no veículo (`tokens.css:165`) |
| M8 | O gesto interrompe | Se a pessoa age no meio, o movimento vira dali mesmo, sem terminar o caminho nem voltar ao começo. Nenhum movimento segura o clique nem o teclado. | A interface nunca faz a pessoa esperar por ela. | transição, não quadro-chave; o que está saindo tem `pointer-events: none` (`ds/app.css:73`, `85`, `93`, `97`) |
| M9 | Reduzir movimento vale sempre | Com a preferência do aparelho ligada, tudo troca no lugar e o veículo pula pra posição nova. Só o spinner continua. | É uma necessidade de quem usa, não um gosto. | `@media (prefers-reduced-motion: reduce)` zera `--dur-fast`, `--dur-base`, `--dur-slow` e `--dur-marker` (`tokens.css:270` a `272`); `--dur-spin`, `--delay-tip` e `--dur-toast` ficam |

**O que o código faz de diferente.** Duas telas usam quadro-chave pra aparecer, onde a norma pede transição: o conteúdo que troca nos Indicadores (`T11.css:21` e `22`) e a dica do desenho da área (`T01.css:134` a `139`). Os dois só animam a opacidade, em `--dur-fast`.

## As regras de qualquer sistema

As leis da raiz (`CLAUDE.md`) e do protótipo (`06-prototipo/CLAUDE.md`) que valem pra todo sistema feito com o M2.

| # | Regra | O que diz | No código |
|---|---|---|---|
| R1 | Tudo vem do token | Nenhum hex, px de cor, duração ou sombra solta no CSS. Cor, tamanho, espaço, duração e sombra saem de `tokens.css`. A varredura procura e reprova. | V1, acima |
| R2 | Tudo responde | Todo controle que aparece faz alguma coisa, ou explica por que está bloqueado. Controle sem efeito é bug. | P7, acima |
| R3 | O estado é a mesma tela | Um estado (vazio, sem resultado, carregando, erro, sem acesso, o filtro que falta) é a própria tela montada com o dado do caso, nunca uma tela à parte. Um momento é a tela depois da ação da pessoa. | `Estado` e `Pedido` no lugar do conteúdo (`ds/Estados.jsx`) |
| R4 | Nada guardado no navegador | Nem `localStorage`, nem `sessionStorage`, nem IndexedDB. A tela volta ao dado de origem ao recarregar. O estado global (empresa, UC, gaveta, toasts) fica enquanto se navega e só zera no recarregar; o tema vai no endereço. | `estado/global.jsx:1` e `2`; nenhuma chamada a armazenamento no `src/` |
| R5 | O relógio é fixo | Toda data e hora sai de `base.dia_nominal` e `base.hora_nominal` (quinta, 17/09/2026, 11:20). Nenhum `new Date()` decide o que a tela mostra. Mesma entrada, mesma saída; nada é aleatório. | `HOJE` e `AGORA` (`simulacao/relogio.js:5` e `6`); as contas de data usam `Date.UTC` sobre a data ISO (`:8` a `24`) |
| R6 | Número só do dado | Nenhum número inventado: todo valor vem do dado. | `dados/mock.js` e `dados/formatos.js` |
| R7 | Componente primeiro | Cada peça é construída uma vez, com os estados dela (repouso, hover, pressionado, foco, desligado, carregando). A tela só usa. | `src/ds/` |
| R8 | Toque e teclado | Todo tocável tem nome acessível; alvo de 44 com `pointer: coarse`, crescendo só pro lado livre; foco do teclado visível (anel de 2 com folga de 2); o teclado do celular nunca esconde o que importa. | `ds/extras.css:233` a `263`; `ds/app.css:14` |
| R9 | Nada só no hover | Nenhuma interação existe só com o mouse em cima num aparelho de toque. Todo `:hover` fica atrás de `@media (hover: hover)`. | `ds/pecas.css:802` a `840`; fora do bloco, só o `a:hover` (`ds/pecas.css:7`), as regras que seguram a cor da caixa marcada (`ds/extras.css:307` a `309`) e o polegar da barra de rolagem (`ds/app.css:45`) |
| R10 | O destaque no lugar dele | O primary é ação, item ativo, seleção e foco; o realizado é a cor do ativo; o accent é só o previsto. | V12 |
| R11 | Não falar tecnologia | Nenhum texto de tela fala de provedor, API, serviço ou telemetria crua. | os textos das telas |
| R12 | Responsivo é a mesma tela | Cada tela é uma só, em qualquer largura de 320 a 2560: nada corta, nada sobrepõe e a página não rola de lado. As faixas: computador a partir de 1200, tablet de 768 a 1199, celular abaixo de 768. | `faixaDe()`, `estado/global.jsx:9` |
| R13 | O texto exato | O texto é o da ficha da tela, com acento, espaço, seta, meia-risca e maiúscula exatos. Nenhum travessão (U+2014) em texto nenhum. A seta U+2192, com espaço dos dois lados, é o que aconteceu e a mudança (`06:41 → 06:44`, `Ativa → Inativa`); a meia-risca U+2013, sem espaço, é a faixa prevista (`06:00–12:40`) e a célula sem valor; `a` por extenso quando a faixa é frase (`de 08:00 a 11:00`). | `SETA`, `MEIA`, `mudanca()`, `faixa()` (`dados/formatos.js:6`, `7`, `52`, `54`) |
| R14 | O palco fica fora | Nota de protótipo, marcador de decisão e rótulo de rascunho moram numa camada própria, com tokens próprios, fora da tela. | P9 |

## O que o código faz diferente da lei

A lista das diferenças achadas ao conferir cada lei contra o código. Enquanto não forem resolvidas, quem constrói segue a lei, e o código de referência é este.

| Lei | O que o código faz | Onde |
|---|---|---|
| V1 | Tamanho de texto, altura e alguns raios escritos em px (a escala é a dos tokens); raio de 16 fora da escala na folha de baixo; `--primary-foreground` emprestado como texto sobre destrutivo e sucesso; `--veil` emprestado como sombra do pino | `ds/pecas.css:66`, `67`, `114`, `283`, `284`, `686`, `745`; `ds/extras.css:166`, `342`, `343`; `T02-rotas/MapaDaRota.jsx:59` |
| V4 | `--subtle-foreground` em texto lido: o motivo do item de menu bloqueado, os dias de fora do mês, a linha de baixo do alternador das Rotas, o vazio da busca da lista e a meia-risca da célula sem valor | `ds/pecas.css:55`, `62`, `147`; `ds/Lista.jsx:109`; `T11.css:138`; `T07.css:152`; `T02.css:112`; `Tripulacoes.jsx:36`; `EventosDoVeiculo.jsx:103` |
| V5 | Número de 24/32 nos cartões de resumo; 11 fora do eyebrow (número da parada no cartão e no detalhe da viagem, atribuição do mapa, alternador das Rotas) | `T09.jsx:209`; `T10.jsx:211`; `ds/extras.css:208`, `341`; `T08.css:109`; `T07.css:40`; `T02.css:112` |
| V9 | Traço de 2,5 no tique de 12 e de 2,4 no ícone do pino do episódio | `ds/pecas.css:202`, `266`, `631`; `MapaDoEpisodio.jsx:99` |
| V7 | Vidro em cima de foto | `T08-gestao-de-viagens/pecas/Fotos.jsx:90` |
| P15 | A instrução do teclado pro leitor de tela só nos campos das telas, não nas peças do `ds/` | `ds/Lista.jsx`, `ds/Campos.jsx` |
| Movimento (No código, 3) | Quadro-chave de opacidade fora do spinner | `T11.css:21`; `T01.css:134` |
