O campo de formulário que abre a lista de escolha (`Opcoes`) presa nele: um valor ou vários, com o rótulo, a ajuda e o erro do `Campo`.

## Quando usar

- **Escolher de um cadastro dentro de um formulário ou modal.** É o mesmo componente pra motivo, UO, modelo, operação, tipo, pessoa, módulo, ação e usuário (`Campos.jsx:219`, "o mesmo componente pra modelo, motorista, UO, motivo"). Os usos:
  - única: `Motivo` da não-entrega (T08, `Excecao.jsx:160`) e da tratativa (T09, `src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:170` e `src/telas/T09-violacoes-e-ocorrencias/Lote.jsx:71`); `Modelo`, `Operação` e `Copiar valores de` (T04, `modais.jsx:210` a `213`), `UO` e `Modelo` (`modais.jsx:280` e `281`), `Relatório` (`modais.jsx:541`, com `buscaPlaceholder="Buscar relatório"`) e `Dia` (`modais.jsx:558`); o `Copiar de outra linha`, sem rótulo, no cabeçalho do modal da linha de modelo, com 200 de largura (`modais.jsx:139`); os campos do escopo da assinatura: o obrigatório (`modais.jsx:503`) e o opcional, com a opção `Todos` na lista (`modais.jsx:506`); `Tipo`, `UO` e `Matrícula` (T07, `LocaisSalvos.jsx:276`, `277` e `284`), a correção da linha importada, sem rótulo (`LocaisSalvos.jsx:140`), e a `UO` da consulta (`Consulta.jsx:344`); a `UO` dos Eventos, com `todos="Todas"` (T11, `ExportarEventos.jsx:75`);
  - múltipla: `Módulo`, `Ação` e `Usuário` do Exportar Log (T13, `ExportarLog.jsx:61` a `65`); `Regional`, `Tipo de evento` e `Funcionário` (T11, `ExportarEventos.jsx:74`, `78` e `79`); os filtros de cada relatório (T12, `Exportar.jsx:219`) e o `Tipo de evento` do escopo da assinatura (T04, `modais.jsx:500`).
  - Três campos montam a mesma caixa à mão, sem o `CampoEscolha`: as `UOs no app` (T04, `modais.jsx:410` a `428`: `.in.in-campo` com a `Opcoes` múltipla, e o valor escrito com os nomes juntos por vírgula e `e`, `modais.jsx:429`), o `SelectT02` dos passos das Rotas (T02, `Passos.jsx:17` a `33`: `button.in.in-bt`) e a `Severidade` (T01, `src/telas/T01-areas/pecas/Campos.jsx:41` a `57`). Num sistema novo, use o `CampoEscolha`.
- **Não use na barra de filtros.** O recorte de uma tela é o `Chip` da `Toolbar`, que abre a mesma `Opcoes` (`Filtros.jsx:122`).
- **Não use pra duas ou três vistas da mesma coisa**, sem explicação (PDF e Excel, Diário, Semanal e Mensal): é o `Alternador`.
- **Não use pra data, período ou hora:** `CampoData`, `CalendarioPeriodo` e `CampoHora`.
- **Não use pra ligar e desligar:** `Interruptor`.

## Anatomia

```
Operação (i)                      <- label.fh: 12 px, 600, muted-foreground; * em .rq (destructive-fg) se obrigatório
┌──────────────────────────────┐
│ Urbana                 ✕  ⌄ │  <- .in.in-campo: 32 de altura, 0 10 de respiro, borda 1 input, radius-sm, surface, 13/20
└──────────────────────────────┘     button.in-rot (o texto, com reticências) · button.fx (o X, 20 × 20, ícone 14) · ChevronDown 16
Urbana, metropolitana ou rodoviária.   <- .hl: 12/16 muted-foreground; com erro, .hl.er com o CircleX 14, em destructive-fg
```

- **A raiz é o `Campo`** (`Campos.jsx:14`): `div.f` em coluna com 6 px de vão (`pecas.css:150`), a largura da prop `largura` (padrão `100%`). O rótulo passa por `nomeInteiro` (`Sigla.jsx:42`): `UO` vira `Unidade organizacional` (P14).
- **A dica do rótulo** (prop `dica`): o ícone de informação de 14 (`span.cab-i`, com `tabIndex 0` e o texto no `aria-label`) logo depois do rótulo.
- **A caixa** é um `div.in.in-campo` (`Campos.jsx:230`; `extras.css:39`, o cursor de mão), não um botão: dentro dela, o `button.in-rot` ocupa o espaço (`extras.css:48`: `margin-left: -10px` e `padding-left: 10px`, pra o clique pegar a beira) e o `button.fx` fica antes da seta (`pecas.css:656`).
- **O texto do valor** (`Campos.jsx:225`):
  - única: o `rotulo` da opção escolhida;
  - múltipla: nada marcado, o vazio; um marcado, o `rotulo` dele; dois ou mais, `N selecionados` (sempre no masculino, também na `Ação`, que é `Todas` vazia).
- **O vazio** é `todos`, senão `placeholder`, senão `Escolha`, em `.pl` (muted-foreground, V4).
- **A lista** abre no `Ancorado` (`Campos.jsx:238`), com `className="pop"`, o `rotulo` como nome da camada (`role="dialog"`) e a largura do campo, nunca menos que 280. Dentro, a `Opcoes` sem título (`titulo={null}`), com `tipo` `unica`, `multipla` ou `limite` (múltipla com `limite`), e sem rodapé na única (`semRodape={!multipla}`).

## Props

Da assinatura em `Campos.jsx:220`.

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `rotulo` | texto | nenhum | o rótulo em cima, o começo do nome do botão e o nome da camada da lista; o X e a busca levam o nome inteiro (`Limpar Operação`; `Buscar motivo`, `Buscar unidade organizacional`). Sem rótulo (`null` ou ausente), não há `label.fh`, o botão se chama pelo texto dele, o X se chama `Limpar` e a busca, `Buscar` |
| `obrigatorio` | booleano | nenhum | o `*` depois do rótulo; o X não aparece (o campo não volta ao vazio) |
| `ajuda` | texto | nenhum | a linha de baixo, quando não há erro |
| `erro` | texto | nenhum | troca a ajuda no mesmo lugar, com o ícone e `role="alert"`; pinta a borda (`.er`) |
| `valor` | valor ou `null`; na múltipla, lista | nenhum | o que está escolhido |
| `aoMudar` | `(valor)` | nenhum | a cada escolha, a cada caixa, no Selecionar todos, no Limpar e no X; o X manda `null` (única) ou `[]` (múltipla) |
| `opcoes` | lista de `{ valor, rotulo, busca, sinal, tabular, dica, desligada }` | nenhum | as linhas da lista (a forma de cada campo está no guia da `Opcoes`) |
| `multipla` | booleano | `false` | caixa no fim de cada nome; a lista fica aberta a cada marca |
| `placeholder` | texto | `Escolha` | o texto do vazio |
| `todos` | texto | nenhum | o texto do vazio na múltipla que vale tudo (`Todos`, `Todas`); vence o `placeholder` |
| `largura` | medida CSS | `100%` | a largura do campo (`240`, `'auto'`) |
| `desligado` | texto ou `null` | nenhum | o porquê; com texto, o campo apaga, não abre e a dica diz o texto (P7) |
| `dica` | texto | nenhum | o ícone de informação ao lado do rótulo, com o texto na dica |
| `buscaPlaceholder` | texto | `Buscar` e o nome inteiro do rótulo em minúscula (`Buscar motivo`); sem rótulo, `Buscar` | o texto da busca da lista e o nome dela (a busca aparece com mais de 7 opções) |
| `limite` | número | nenhum | com `multipla`, a lista vira a múltipla com limite: no teto, o resto bloqueia |

## Estados

| Estado | Como fica | De onde |
|---|---|---|
| Repouso | borda `input`, fundo `surface`, texto `foreground`; vazio em `muted-foreground` | `pecas.css:154`, `155` |
| Hover | a borda vai pra `muted-foreground` (só com mouse, `@media (hover: hover)`); vale também no desligado, que não tem regra que segure a borda (medido) | `pecas.css:819` |
| Aberto | `.fc`: borda `primary` e o halo de 3 em `focus-glow`; o `aria-expanded` fica `true` | `pecas.css:159` |
| Foco do teclado | o anel global no `button.in-rot` (`--focus-ring`, 2 px em `primary`, `--focus-offset` 2 px) | `app.css:14` |
| Erro | `.er`: borda `destructive`; aberto, o anel em `destructive-bg`; a mensagem embaixo em `destructive-fg`, com o `CircleX` | `pecas.css:160`, `160`, `168` |
| Desligado | `.ds`: fundo `surface-muted`, borda `border`, o valor e a seta em `subtle-foreground`; o vazio (`.pl`) continua `muted-foreground`, porque `.in .pl` pinta o próprio texto (medido: o `–` do `Dia` sai em `muted-foreground`); sem X; o clique não abre e mostra a dica na hora (`Dica.jsx:82`) | `pecas.css:156`, `161`, `162`; `Campos.jsx:232` |
| Com valor | o texto do valor; o X aparece se o campo não é obrigatório nem desligado | `Campos.jsx:235` |
| Sem opções | a lista abriria com `Nenhum resultado com “”.`: não deixe abrir; use `desligado` com o porquê (o `Dia` da assinatura diária, `modais.jsx:558`) | `Lista.jsx:109` |

O erro aparece ao sair do campo ou ao salvar, nunca a cada tecla (`Campos.jsx:2`). No formulário que salva, a tela põe o erro de todos os campos que faltam no clique do botão e tira o do campo quando ele muda (`Excecao.jsx:131` e `161`).

## Teclado e leitor de tela

- **Tab** chega no `button.in-rot` (`aria-haspopup="listbox"`, `aria-expanded`) e, com valor, no X (`aria-label="Limpar <nome inteiro do rótulo>"`, ou `Limpar` sem rótulo). **Enter** e **Espaço** abrem a lista, e o foco entra nela (`Ancorado.jsx:71` a `84`), nunca na busca. O foco cai no cursor do teclado (`.kb`), e os dois abrem na mesma linha (medido): na única, a escolhida (ou a primeira); na múltipla, a primeira marcada (ou a primeira).
- **Aberta**, a lista é a `Opcoes`: as setas, o Home e o End andam; Enter e Espaço escolhem; uma letra vai pra busca (com busca) ou pula pro item que começa com ela (sem busca). A única escolhe e fecha; a múltipla fica aberta. Na múltipla, a primeira seta pra baixo vai pra segunda opção, porque o cursor já estava na primeira (medido: `Áreas` é pulada e o foco vai pra `Rotas`).
- **Esc e clique fora fecham** (`Ancorado.jsx:61` a `64`). O Esc devolve o foco pro `button.in-rot`, o primeiro botão da caixa (`Ancorado.jsx:114` a `119`); a escolha na única, que fecha a lista com o foco dentro, também (`Ancorado.jsx:60`). O clique fora deixa o foco onde a pessoa clicou.
- **Desligado** fica no Tab, com `aria-disabled="true"`; o foco do teclado mostra a dica na hora (`Dica.jsx:77`).
- **O nome do campo:** o botão se chama pelo rótulo e pelo próprio texto, o valor ou o vazio (`aria-labelledby` com o `id` do `label.fh` e o do botão, `Campos.jsx:229` e `231`). Tudo o que mora no `label.fh` entra no nome: o `*` do obrigatório (`Motivo* Cliente ausente`, medido) e, com `dica`, o texto dela, que é o `aria-label` do ícone.

## Toque e celular

- **O alvo cresce sem mudar o desenho** (`extras.css:238`, `239` e `254`): com `pointer: coarse`, o `button.in-rot` ganha 14 em cima e embaixo; cada linha da lista (`.opt`) ganha 6 de cada lado (36 vira 48).
- **No toque a dica não abre com o dedo em cima**: no desligado, o toque abre a dica como popover e o toque seguinte, em qualquer lugar, fecha (`Dica.jsx:86` a `88`).
- **A mesma camada em toda largura.** O campo abre a lista ancorada, também no celular; só os recortes da barra vão pra folha de Filtros. No modal de tela cheia (`.md.fs`), o campo ocupa a largura inteira (`pecas.css:762`).

## Movimento

- **A lista** é a camada perto (`app.css:66` a `71`, `.cam-pop`): entra em `--dur-base` (180) andando 4 (`--space-1`) na direção em que abre (de cima, quando abre pra baixo; de baixo, quando abre pra cima) e sai em `--dur-fast` (120), só apagando (M3, M4, M5).
- **A caixa** troca borda e cor em `--dur-fast`; o foco não espera (`.in:focus-within`, 0 s, `app.css:61`).
- **O erro** aparece em `--dur-fast`, só opacidade (`extras.css:202` e `203`), sem tremer.
- Com o reduzir movimento, as durações vão a 0 (`tokens.css:271`).

## Texto

- **O rótulo** é o nome do dado, no singular, com a primeira letra em maiúscula: `Motivo`, `Operação`, `Modelo`, `Tipo`, `Matrícula`, `Módulo`, `Ação`, `Usuário`, `Dia`, `UO` (que aparece como `Unidade organizacional`).
- **O vazio** diz o que escolher: `Escolha` (o padrão), `Escolha o motivo`, `Escolha o relatório`, `Escolha a pessoa`, `Escolha o tipo`, `Escolha a unidade organizacional`, `Copiar de outra linha`. Na múltipla que vale tudo, `Todos` ou `Todas`. No campo desligado vazio, a meia-risca `–` (`formatos.MEIA`).
- **O erro** diz o que falta: `Escolha o motivo.` (T08, `Excecao.jsx:131`, com ponto); `Residência pede a matrícula` (T07, `LocaisSalvos.jsx:285`, sem ponto).
- **A ajuda** diz de onde vem ou o que muda, com ponto: `Urbana, metropolitana ou rodoviária.`, `Do grupo Não-entrega, em Parâmetros → Motivos. Trocar o motivo também fica no Log.`, `Depois dá pra ajustar cada valor.`, `Qualquer cartão de Relatórios pode ser assinado.`, `Velocidade, aceleração brusca e frenagem brusca.` (o `Tipo de evento` da T11, do `relatorios.json`).
- **O porquê do desligado** é uma frase com ponto: `O envio diário sai todo dia.`
- **A busca** diz onde procura: `Buscar nome ou matrícula`, `Buscar relatório`, `Buscar <rótulo em minúscula>` (o escopo da assinatura, `modais.jsx:503` e `506`). Sem `buscaPlaceholder`, fica `Buscar` e o nome inteiro do rótulo em minúscula (`Buscar motivo`, `Buscar unidade organizacional`; `Campos.jsx:239`); sem rótulo, `Buscar`.
- **A opção** tem o texto da célula: pessoa `20418 - Anderson Ribeiro`, ativo `V-014 | MOB-4C21 | VUC 3/4 - 2022` (P3). Nada de tecla escrita na tela (P15).

## Fazer e não fazer

- **Faça** um `CampoEscolha` por dado de cadastro, com as opções do mock e o texto do cadastro (`09-interacao/filtros.md`, Os campos de escolha de dentro dos modais).
- **Faça** o campo obrigatório sem X: ele só troca de valor.
- **Faça** o desligado com o porquê em texto (`desligado="O envio diário sai todo dia."`), nunca `desligado={true}`.
- **Passe `buscaPlaceholder`** quando a busca procura mais que o nome do campo (`Buscar nome ou matrícula`); sem ele, a busca diz `Buscar` e o nome do campo.
- **Não** escreva o vazio como instrução de tecla nem como pergunta.
- **Não** monte a caixa à mão com `.in` e um `<select>` do navegador: a lista é sempre a `Opcoes`.
- **Não** use `todos` num campo obrigatório: obrigatório não vale tudo.

## De onde vem no código

- A peça: `06-prototipo/app/src/ds/Campos.jsx:219` a `244`; o `Campo`: `Campos.jsx:14` a `28`.
- A lista: `src/ds/Lista.jsx:17` (`Opcoes`); a camada: `src/ds/Ancorado.jsx:15`.
- O CSS: `src/ds/pecas.css:150` a `169` (`.f`, `.fh`, `.in`, `.hl`), `656` (`.fx`), `819` a `821` (hover e foco); `src/ds/extras.css:39` (`.in-campo`), `48` e `49` (`.in-rot`), `202` e `203` (o erro), `233` a `254` (o alvo de toque); `src/ds/app.css:54` a `71` (transições e camada).
- As leis: P3 (como pessoa e ativo aparecem), P5 (a caixa no fim, na múltipla), P7 (o bloqueado explica), P14 (UC e UO por extenso no rótulo), P15 (a tela não ensina tecla), P16 (a lista mostra o escolhido), V4 (o vazio em muted), M3, M4 e M5.

## Divergências conhecidas (o código vence)

- **O desligado reage ao mouse**: a borda vai pra `muted-foreground` no hover (`pecas.css:819` vence `pecas.css:162`). A caixa de seleção desligada tem a regra que segura o hover (`extras.css:308`); o campo não.
