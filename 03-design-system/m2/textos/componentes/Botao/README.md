O botão do M2: um `<button>` com a classe `.bt` e um tipo (`.p` primário, `.s` secundário, `.g` fantasma, `.dg` destrutivo), em três alturas (28, 32 e 40), com ou sem ícone, que apaga explicando o que falta e carrega no lugar.

É peça só de CSS: não existe componente React `Botao`. Toda tela escreve o `<button type="button">` com as classes exatas abaixo, e o ícone entra pela peça `Icone`. O CSS mora em `06-prototipo/app/src/ds/pecas.css` (linhas 100 a 132, 343, 723 e 724, 754 a 762, 784 a 793, 799, 806 a 816 e 840), em `ds/app.css` (linhas 8, 9, 14, 15 e 54 a 59) e em `ds/extras.css` (linhas 209 a 214).

## Quando usar

- **Pra uma ação que acontece agora**: salvar, criar, publicar, exportar, abrir no Replay, fechar, cancelar, remover. O rótulo é verbo e coisa: `Salvar correção`, `Publicar o dia`, `Importar 2 escalas`, `Abrir no Replay`.
- **`.bt.p` (primário)**: a ação principal da área. Um primário por área (a barra, o rodapé do modal, o cartão); se tem dois, um vira secundário. Fica por último, na ponta direita. No rodapé do modal, a saída (`Cancelar`, `Voltar`) vem logo antes dele (`T04-parametros/modais.jsx`, linhas 62 a 73); no assistente de passos e na importação de planilha, o `Cancelar` vai na ponta esquerda, antes do espaçador `.sp`, e o `Voltar` ou o `Trocar arquivo` fica antes do primário (`T01-areas/pecas/Assistente.jsx`, linhas 210 a 218; `T03-programacao-do-dia/ModalImportar.jsx`, linhas 204 a 212).
- **`.bt.s` (secundário)**: a saída e as ações de apoio: `Cancelar`, `Fechar`, `Voltar`, `Continuar editando`, `Trocar arquivo`, `Baixar modelo`, `Mostrar mais`, e o botão do estado vazio quando a ação não é a principal.
- **`.bt.g` (fantasma)**: a ação de dentro do conteúdo, que não pode competir com o resto: `Editar` na linha, `Limpar`, `Desmarcar`, `Importar KML`, `Marcar as ${total}`, o X de fechar e todo botão só com ícone de linha (`Pencil`, `Trash2`, `History`). O `Desfazer` do toast não é botão `.bt`: é o link `.lk` (`ds/Toast.jsx`, linha 40).
- **`.bt.dg` (destrutivo)**: só na confirmação do que desfaz trabalho: `Inativar área` (`T01-areas/pecas/MenuDaArea.jsx`, linha 49), `Sair sem salvar` (`ds/Camadas.jsx`, linha 173), `Cancelar viagem` (`T08-gestao-de-viagens/pecas/Excecao.jsx`, linhas 49 e 203). O destrutivo cheio nunca aparece na lista nem na barra.

## Quando não usar

- **Na barra de filtros**: o botão da barra é o `.btn` da peça `BotaoBarra` (`ds/Filtros.jsx`), não o `.bt`.
- **Pra navegar pra um registro dentro do texto**: é link (`.lk`, `OC-2216`), não botão.
- **Pra ligar e desligar**: é `Interruptor`; pra escolher entre vistas, `Alternador`; pra filtrar, `Chip`.
- **No item de menu**: o menu de ações usa `.mi`, e o destrutivo do menu é `.mi.dng` (vermelho, depois da linha), não `.bt.dg`.
- **Pra uma ação que nunca libera naquela tela**: não mostre o botão apagado; tire o botão (lei P7: "o que nunca libera naquela tela não aparece nela").

## Anatomia

```
<button type="button" class="bt p lead">
  <svg class="i16">…</svg>   o ícone (opcional), sempre antes do texto, 16 px
  Abrir no Replay              o rótulo, 13 px, peso 500, linha de 20
</button>
```

| Parte | Valor | De onde |
|---|---|---|
| Caixa | `display: inline-flex`, centrado nos dois eixos, `white-space: nowrap`, borda de 1 px (transparente no fantasma), a medida inclui a borda (lei V10) | `pecas.css`, linha 100 |
| Altura | 32 (padrão), 28 (`.sm`), 40 (`.mbt`) | `pecas.css`, linhas 100, 127 e 724 |
| Respiro lateral | `var(--space-3)` (12 px) no padrão; 10 px no `.sm`; 0 no `.io` | `pecas.css`, linhas 100, 127 e 129 |
| Vão entre ícone e texto | 6 px | `pecas.css`, linhas 100 e 127 |
| Raio | `var(--radius-sm)` (6 px) | `pecas.css`, linha 100 |
| Texto | 13 px, `line-height` 20 px, `font-weight` 500 | `pecas.css`, linha 100 |
| Ícone | `.i16`, 16 × 16, traço 1,75 | `pecas.css`, linhas 15 e 101 |
| Cursor | `pointer` no botão vivo, `default` no apagado e no `.bt` desenhado | `app.css`, linhas 8 e 9; `pecas.css`, linha 100 |

## As classes

### O tipo (uma, sempre)

| Classe | Fundo | Borda | Texto | Ícone |
|---|---|---|---|---|
| `.bt.p` | `--primary` | `--primary` | `--primary-foreground` | herda o texto |
| `.bt.s` | `--surface` | `--border` | `--foreground` | `--muted-foreground` (`pecas.css`, linha 108) |
| `.bt.g` | transparente | transparente | `--foreground` | herda o texto |
| `.bt.dg` | `--destructive` | `--destructive` | `--primary-foreground` | herda o texto |

No escuro o primário é o lima `#AAEF00` com o texto `#1A0F20`; no claro, o roxo `#4F007D` com o texto branco (lei V12, `03-design-system/tokens.css`, linhas 23 a 28 e 186 a 191). O destrutivo usa `--primary-foreground` como texto nos dois temas (`pecas.css`, linha 114).

### O tamanho (no máximo um)

| Classe | Altura | Respiro | Onde o código usa |
|---|---|---|---|
| (nenhuma) | 32 | 12 | o padrão: rodapé de modal, barra do dia, cabeçalho de painel |
| `.sm` | 28 | 10 (8 no `.pgn`) | linha de tabela, cartão, toast, estado vazio a partir de 768, o rodapé da lista (`.pgn`, `.pgv`) |
| `.mbt` | 40 | 12 | o celular: o botão do estado vazio e do pedido (`ds/Estados.jsx`, linha 9), o rodapé da folha, o `Ver registros` do painel da área |
| `.mio` | 40 × 40 | 0 | o `⋯` de 40 da barra do celular, junto com `.io` (`bt s io mio`, `ds/Filtros.jsx`, linha 197; `T07-controle-de-passagem/Tripulacoes.jsx`, linha 150; `T11-indicadores-operacionais/pecas.jsx`, linha 68) |

Três lugares mudam a medida do botão pelo contexto, sem classe de tamanho: no modal de tela cheia do celular, todo `.bt` tem 40 de altura (`.md.fs .bt`, `pecas.css`, linha 763); no fim da lista do celular, o `Mostrar mais` (`bt s`) ocupa a largura toda com 40 de altura (`.tpgm .bt`, linha 784; `ds/Tabela.jsx`, linhas 70 a 79); na coluna de ação da tabela (`.ca`, 48 de largura), o botão encosta na direita (`.tbl .ca .bt { display: flex; margin-left: auto }`, linha 343).

O `.lg` (40 de altura, respiro 16, texto 14 px; `pecas.css`, linha 128) existe no CSS, mas nenhuma tela usa: o 40 do celular é o `.mbt`. Use `.mbt`.

### A forma

| Classe | O que faz | Regra |
|---|---|---|
| `.io` | só ícone: 32 × 32 (28 × 28 com `.sm`), sem respiro (`pecas.css`, linhas 129 e 130) | sempre com `aria-label` (`Fechar`, `Remover lote`, `Mais ações`) e, fora do X de fechar, com a dica |
| `.lead` | o ícone vem antes do texto: puxa 1 px pra borda (`.bt.lead > .i16:first-child { margin-left: -1px }`, linha 102) | o glifo de 16 tem folga própria no quadro de 24; com o `.lead`, a tinta fica com o mesmo respiro dos dois lados (`notas-de-construcao.md`, Botão com ícone na frente) |
| `.lead.nar` | o ícone estreito (`Plus`, `X`) puxa 2 px (linha 103) | `Nova rota` é `bt p sm lead nar` |

Botão só com ícone (`.io`) e ícone no fim do texto não levam `.lead`.

### O estado

| Estado | Como o código faz | O que muda |
|---|---|---|
| Repouso | as classes do tipo | o da tabela acima |
| Mouse em cima | `:hover`, só dentro de `@media (hover: hover)` (`pecas.css`, linhas 807 a 813) | `.p`: `--primary-hover`; `.s`: fundo `--surface-muted` e borda `--border-strong`; `.g`: fundo `--surface-muted`; `.dg`: `--destructive-hover` |
| Pressionado | `:active:not([aria-disabled="true"])` (linhas 807 a 813) | `.p`: `--primary-active`; `.s` e `.g`: como o hover; `.dg`: `--destructive-active`; todos encolhem pra `scale(var(--press-scale))` (0,97) |
| Foco do teclado | `:focus-visible` (linha 814; `app.css`, linha 14) | anel de 2 px em `--primary` com folga de 2 px; no `.dg`, o anel é `--destructive` (linha 815). Com o mouse, nenhum anel (`app.css`, linha 15) |
| Apagado | `.ds` mais `aria-disabled="true"`, os dois juntos | fundo e borda `--surface-muted`, texto e ícone `--subtle-foreground` (linhas 119 e 121); o fantasma apagado fica sem fundo (linha 120). O mouse em cima não muda nada: os hovers do `pecas.css` não olham o apagado, e o `extras.css` devolve o apagado ao repouso (`ds/extras.css`, linhas 412 a 415; C-228). Não usa opacidade. Não encolhe ao pressionar |
| Carregando com ícone | `.ld`, `aria-busy="true"`, `aria-disabled="true"`, e o ícone troca por `LoaderCircle` com a classe `spin` | o spinner gira no lugar do ícone (`--dur-spin`, 800 ms por volta, linear; linha 123), o texto fica, a cor do tipo fica, o cursor vira `progress` (linha 122) |
| Carregando sem ícone | `.ld.ctr`, o texto dentro de `<span class="lbl">` e o `LoaderCircle` com `spin` depois dele | o texto fica transparente e guarda a largura; o spinner fica no meio (linhas 124 a 126) |
| Aberto | `.hv` enquanto o que ele abre está aberto | segura a cor do hover: `bt g sm lead hv` no `Roteirização` da sequência da rota (`T02-rotas/Sequencia.jsx`, linha 51), com `aria-expanded` |

As classes `.hv`, `.pr` e `.fc` (linhas 105 a 118) são as do desenho, que pintam o hover, o pressionado e o foco sem o gesto. No código, só o `.hv` aparece, pra segurar o hover de quem abriu uma camada. Os estados de verdade vêm das pseudo-classes.

### O rodapé da lista (a peça `Rodape` usa)

| Classe | O que é |
|---|---|
| `bt g sm pgn` | o número da página: mínimo 28 de largura, respiro 8, algarismo tabular, cor `--muted-foreground`; a página da vez leva `.on`, com fundo `--primary-soft`, texto `--primary` e peso 600 (`pecas.css`, linhas 787 a 789) |
| `bt g sm io pgv` | a seta de anterior e próxima, em `--muted-foreground`; `--foreground` com o mouse; `--subtle-foreground` apagada (linhas 791 a 793 e 840). O `aria-label` é `Página anterior` ou `Próxima página`, e a seta sempre tem a dica: viva, o próprio nome; apagada, `Esta é a primeira página` ou `Esta é a última página` (`ds/Tabela.jsx`, linhas 38 a 47) |

O número da página tem `aria-label` `Página ${n}`, e a da vez, `Página ${n}, a atual` com `aria-current="page"` (`ds/Tabela.jsx`, linhas 61 e 62).

O guia da paginação está no cartão `Rodape`.

## A regra do apagado (lei P7)

Todo botão apagado diz o que falta pra liberar. O código faz de dois jeitos, e nos dois o botão continua focável (é `aria-disabled`, não `disabled`):

1. **A dica.** O botão recebe as props de `useDica(motivo)` (`ds/Dica.jsx`, linhas 69 a 91) só quando está apagado. Com o mouse, a dica abre depois de `--delay-tip` (300 ms) parado em cima (a seguinte, menos de 300 ms depois de fechar uma, entra sem espera; linhas 15 a 20); com o teclado, no foco, na hora; o clique com o mouse no apagado é a pergunta "por quê?" e abre a dica na hora (linha 82), enquanto no botão vivo o clique fecha a dica (linha 83); no toque, o toque abre a dica e o toque seguinte, em qualquer lugar, fecha (linhas 26 a 32 e 85 a 89). Ex.: `Publicar o dia` apagado com `Resolva as 2 pendências pra publicar` (`T03-programacao-do-dia/BarraDoDia.jsx`, linhas 15 a 21; o texto vem de `dicaDoPublicar`, `T03-programacao-do-dia/dados.js`, linha 101: `Resolva a pendência pra publicar` com uma só). Onde não há rodapé de formulário (a barra, a seta da paginação, o `Exportar` do Log, o `Aplicar` da consulta), a dica é o único porquê.
2. **O porquê à vista.** No rodapé do formulário, o motivo fica escrito ao lado, logo depois do espaçador `.sp` e antes dos botões da direita, na peça `.blk` (`<span class="blk">` com `CircleAlert` de 14 e o texto; 12 px em `--warning-fg`, ícone em `--warning`, vão de 6; `pecas.css`, linhas 316 e 317). Na maioria das telas o botão leva também a dica com o mesmo texto (o `Continuar` dos assistentes, `T02-rotas/Assistente.jsx`, linhas 469 a 473; o `Salvar tratativa`, `T09-violacoes-e-ocorrencias/Detalhe.jsx`, linhas 56 a 66; o `Exportar` dos Relatórios, que liga o botão ao porquê com `aria-describedby`, `T12-relatorios/Exportar.jsx`, linha 252). Nos Parâmetros o botão não leva a dica (`bloqueioSemDica`, `T04-parametros/pecas.jsx`, linhas 75 a 88; `T04-parametros/modais.jsx`, linhas 62 a 73), e só ali o `.blk` tem `role="status"` (a peça `Bloqueio`, `T04-parametros/pecas.jsx`, linhas 69 a 73). Ex.: `Salvar motivo` apagado com `Dê um nome ao motivo` (ou `Dê um nome e escolha o grupo`, ou `Escolha o grupo`; `T04-parametros/modais.jsx`, linha 229). No modal de tela cheia do celular, o `.blk` vai pra uma linha própria em cima dos botões (`pecas.css`, linha 759).

O clique no apagado nunca faz a ação: o `onClick` confere o motivo antes (`if (!bloqueio && !carregando) aoClicar()`).

Os textos do porquê são verbo no imperativo e a coisa que falta, sem ponto final: `Preencha o km realizado`, `Escreva a justificativa`, `Escolha o motivo e escreva a justificativa`, `Escolha a unidade de controle primeiro`, `Marque ao menos um dia`, `Adicione ao menos uma pessoa`.

## O carregando

- Salvar, Criar, Publicar, Aplicar, Exportar e Cancelar viagem passam pelo carregando: o botão fica carregando por um instante curto, o modal fecha, o toast confirma, e a tela de trás já mostra o que mudou (`09-interacao/controles.md`, Formulário).
- O instante é uma volta do spinner, lido do token, com piso de 400 ms: `Math.max(tempoDoToken('--dur-spin'), 400)` (`simulacao/baixar.js`, linha 21; `T04-parametros/modais.jsx`, linha 26).
- Com ícone, o `LoaderCircle` entra no lugar dele e o texto fica (`BotaoExportar`, `T12-relatorios/pecas/Campos.jsx`, linha 308: `bt p ld`). Sem ícone, `.ld.ctr` com o texto em `.lbl` (`BotaoPrincipal`, `T08-gestao-de-viagens/pecas/Excecao.jsx`, linhas 46 a 55).
- Carregando, o botão mantém a cor do tipo, não aceita outro clique (`aria-disabled="true"`) e anuncia a espera (`aria-busy="true"`). Nada em volta muda de lugar.
- No `Exportar` dos Relatórios, enquanto gera, o lugar do porquê diz o que está acontecendo: `<span class="hl" role="status">Gerando o PDF</span>` (o formato da vez; `T12-relatorios/Exportar.jsx`, linha 251). Se falhar, o botão vira `Tentar de novo` com `RefreshCw` (linha 255).
- O spinner é o único que gira (lei M6) e continua girando com reduzir movimento (M9).

## Props

Não há props: é markup. Os atributos que o código sempre põe:

| Atributo | Valor | Quando |
|---|---|---|
| `type` | `"button"` | sempre (nenhum formulário do código envia por `submit`) |
| `className` | `bt` + tipo + tamanho + forma + estado | sempre; monte por concatenação, como `` `bt p${bloqueio ? ' ds' : ''}${salvando ? ' ld ctr' : ''}` `` |
| `aria-disabled` | `"true"` | apagado ou carregando; junto com `.ds` no apagado |
| `aria-busy` | `"true"` | carregando |
| `aria-label` | o nome da ação | botão `.io`: `Fechar`, `Remover lote`, `Editar lote`, `Remover ${nome}`, `Editar ${nome}`, `Mais ações`, `Abrir no Replay`. Também o botão com texto que precisa de nome mais longo: `Editar ${titulo}` (`T01-areas/pecas/Passo4.jsx`, linha 44), `Abrir no Replay o evento de ${quando}` (`T11-indicadores-operacionais/EventosDoVeiculo.jsx`, linha 106) |
| `aria-haspopup`, `aria-expanded` | `"menu"` ou `"dialog"`, e o aberto | botão que abre menu ou popover (`⋯`, Roteirização) |
| `aria-describedby` | o id do porquê | quando o motivo está escrito na tela (`BotaoExportar`, `T12-relatorios/pecas/Campos.jsx`) |
| `data-foco-inicial` | presente | o botão que recebe o foco quando o modal abre (`Continuar editando`, no Sair sem salvar) |

## Teclado e leitor de tela

- Tab chega em todo botão, apagado inclusive (o `aria-disabled` não tira o foco, e o foco mostra o porquê na dica). Enter e Espaço acionam (`09-interacao/controles.md`, Teclado).
- O anel de foco é `outline: 2px solid var(--primary)` com `outline-offset: 2px`, só no teclado; no destrutivo, em `--destructive`.
- O leitor de tela ouve o rótulo, ou o `aria-label` no `.io`. O ícone é sempre `aria-hidden` (a peça `Icone` já faz).
- O apagado é anunciado como indisponível (`aria-disabled`), e o carregando como ocupado (`aria-busy`). Nos Parâmetros o `.blk` do porquê tem `role="status"`, e a mudança do motivo é lida; nas outras telas o porquê chega ao leitor pela dica no foco ou, nos Relatórios, pelo `aria-describedby`.

## Toque e celular

- Com `pointer: coarse`, todo botão chega a 44 de alvo sem mudar o desenho, por um `::before` com `position: absolute` (o `.bt` ganha `position: relative`) que passa da caixa (`ds/extras.css`, linhas 238 a 243). O pseudo-elemento conta da borda pra dentro: `top: -7px; bottom: -7px` no de 32 (30 por dentro da borda, mais 14, dá 44), `-9px` no `.sm` de 28; dos lados, `-7px` no `.io` de 32 e `-9px` no `.sm.io` e no `.sm.pgn` de 28. O botão com texto não cresce pros lados (o lado não é livre). Encostar no vizinho é o limite.
- No celular o botão do estado e do rodapé da folha é o `.mbt` (40), e o `⋯` da barra é o `.io.mio` (40 × 40). O botão só com ícone do topo e da folha leva o ícone de 20 (`Icone` com `tamanho={20}`).
- No modal de tela cheia do celular, os botões do rodapé dividem a largura (`flex: 1 1 0`) e têm 40 de altura (`pecas.css`, linhas 760 e 763); o X do cabeçalho tem 44 × 44 (linha 754).
- Nada depende do mouse em cima: no toque, a pressão responde igual (escala e cor), e o apagado explica no toque.

## Movimento

- Fundo, borda, cor e escala trocam em `--dur-fast` (120 ms) com `--ease`, entrando e saindo (`app.css`, linhas 54 a 59; `movimento.md`, Botão e chip).
- O pressionado encolhe pra `--press-scale` (0,97) e volta ao soltar, em 120 ms.
- O spinner gira em `--dur-spin` (800 ms), linear, infinito (`@keyframes btspin`, `pecas.css`, linhas 123 e 800).
- Com reduzir movimento, o `--dur-fast` vira 0 (`03-design-system/tokens.css`, linha 271): a cor e a escala trocam no lugar. O `--dur-spin` não muda, e o spinner continua (M9).
- Trocar de tema desliga as transições por um quadro (`app.css`, linha 18).

## O texto

- Verbo e coisa, com só a primeira letra maiúscula: `Salvar correção`, `Salvar tratativa`, `Criar e configurar`, `Publicar o dia`, `Abrir no Replay`, `Ver alerta`, `Ver viagem`, `Importar locais`, `Validar planilha`.
- A contagem entra no rótulo: `Importar 2 escalas` (`` `Importar ${conta(validas, 'escala', 'escalas')}` ``, `T03-programacao-do-dia/ModalImportar.jsx`, linha 210; o texto da tela em `02-telas/T03-programacao-do-dia/textos.md`), `Importar ${conta(n, 'local', 'locais')}` (`T07-controle-de-passagem/LocaisSalvos.jsx`, linha 346), `Marcar as ${total}` (`T03-programacao-do-dia/T03.jsx`, linha 384).
- Nunca `OK` nem `Sim`.
- A saída do formulário é `Cancelar`; a do que só mostra é `Fechar`, sempre secundário. Quando a ação já tem `Cancelar` no nome (`Cancelar viagem`), a saída vira `Voltar`, pra não ter dois `Cancelar` (`Excecao.jsx`, linha 174). A confirmação de sair pergunta e responde: `Continuar editando` (secundário) e `Sair sem salvar` (destrutivo).
- Fora do texto do botão, nada ensina tecla (lei P15).

## Faça e não faça

| Faça | Não faça |
|---|---|
| Um `.bt.p` por área, na ponta direita, depois do `Cancelar` | Dois primários lado a lado |
| `.ds` com `aria-disabled="true"` e o porquê (dica ou `.blk`) | `disabled` no botão (tira o foco e cala o porquê), opacidade no apagado, ou apagado sem motivo |
| `.ld` (ou `.ld.ctr`) com `aria-busy` enquanto espera | Trocar o texto por `Salvando...` ou mudar a largura |
| `.io` com `aria-label` | Ícone sem nome |
| `.lead` no botão que começa com ícone, `.nar` com `Plus` e `X` | Ajustar a margem do ícone à mão |
| `.dg` só no modal que confirma | Destrutivo cheio na linha, na barra ou no menu |
| `.mbt` no celular | `.lg`, ou altura escrita à mão |

## Divergências conhecidas

- **Carregandos fora do padrão.** Seis botões carregam sem a classe `.ld` (o cursor não vira `progress`): o `Exportar` do Log (`T13-log/ExportarLog.jsx`, linhas 78 a 80), o `Aplicar` da consulta de passagem (`T07-controle-de-passagem/Consulta.jsx`, linhas 257 a 259), o `Salvar rota` (`T02-rotas/Assistente.jsx`, linhas 476 a 481) e o `Salvar área` (`T01-areas/pecas/Assistente.jsx`, linhas 215 a 217), estes quatro com o spinner na classe `spinner` em vez de `spin` (gira igual); e o `Importar 2 escalas` (`T03-programacao-do-dia/ModalImportar.jsx`, linhas 208 a 211) e o `Importar locais` (`T07-controle-de-passagem/LocaisSalvos.jsx`, linhas 344 a 347), com `spin`. O `Salvar área` também não põe `aria-disabled` enquanto salva (o `salvar` ignora o segundo clique, linha 165). Num sistema novo, use `.ld`, `spin`, `aria-busy` e `aria-disabled` juntos, como o `BotaoDoRodape` (`T04-parametros/pecas.jsx`, linhas 75 a 88).
- **A dica do navegador no lugar da peça.** O `Importar` apagado das duas importações diz o porquê com o `title` do navegador (`Nenhuma linha válida`; `T03-programacao-do-dia/ModalImportar.jsx`, linha 209; `T07-controle-de-passagem/LocaisSalvos.jsx`, linha 345), que não abre no foco nem no toque. O `BotaoAcao` do T03 (`Criar escala`, `Salvar escala`, `Publicar o dia` da confirmação; `T03-programacao-do-dia/ModalEscala.jsx`, linhas 45 a 55) não usa a `useDica`: o porquê fica só no `.blk` ao lado. Num sistema novo, use a `useDica` (ou o `.blk`), nunca o `title`.
- **O texto do apagado é `--subtle-foreground`.** A lei V4 e a nota do token dizem que o `subtle-foreground` é "nunca texto"; o botão apagado usa ele no rótulo (`pecas.css`, linha 119).
- **A lixeira da linha.** A folha 07 diz que o excluir da linha é fantasma com lixeira que fica vermelho no hover (`.bt.g.dng`, `pecas.css`, linhas 131 e 817); o código usa `bt g io sm` sem o `.dng` em todos os `Remover` (`T01-areas/pecas/Passo2.jsx`, linha 157; `Passo3.jsx`, linha 135; `T04-parametros/modais.jsx`, linha 396).
- **A contagem no botão.** O `.bt .ct` (a pílula do número dentro do botão, `pecas.css`, linha 132) existe no CSS e nenhuma tela usa; a contagem vai no texto do rótulo.

## De onde vem

- CSS: `06-prototipo/app/src/ds/pecas.css`, linhas 100 a 132 (a peça e os estados de desenho), 723 e 724 (`.mbt`, `.mio`), 754 a 762 (o modal de tela cheia), 786 a 793 (o rodapé da lista), 799 (o giro), 806 a 816 e 840 (os estados de verdade); `ds/app.css`, linhas 8 e 9 (cursor), 14 e 15 (foco), 54 a 59 (transições); `ds/extras.css`, linhas 238 a 243 (alvo de toque).
- Vitrine: `ds/Vitrine.jsx`, linhas 59 a 66.
- Uso real: `T04-parametros/pecas.jsx` (`BotaoDoRodape`, `Bloqueio`), `T08-gestao-de-viagens/pecas/Excecao.jsx` (`BotaoPrincipal`), `T12-relatorios/pecas/Campos.jsx` (`BotaoExportar`), `T03-programacao-do-dia/BarraDoDia.jsx` (`PublicarBloqueado`), `ds/Camadas.jsx` (`SairSemSalvar`), `ds/Estados.jsx` (o botão do estado).
- Leis: V1 (token do papel), V3 (contraste), V4 (tinta apagada), V10 (a medida inclui a borda), V12 (lima de ação, roxo de marca), P7 (bloqueado explica), P15 (a tela não ensina tecla), M2 (uma curva, três durações), M6 (só o spinner gira), M9 (reduzir movimento). Decisões: C-53 (sair sem salvar), C-142 (o rodapé do modal no celular), C-154 e C-213 (o rodapé da lista).
