A caixa de seleção de 16: vazia, marcada ou em parte, antes do texto na tabela e no formulário.

## Quando usar

- **Marcar uma linha, uma página ou um grupo** pra agir em lote, e **marcar uma opção de formulário** que não vale sozinha na hora (a que vale na hora é o `Interruptor`).
- **Onde a caixa fica** (P5): na tabela e no formulário, antes do texto; na lista de escolha múltipla, no fim do nome (essa é a `.cb` da `Opcoes`, não esta peça).
- **Quem desenha a caixa.** A peça `Caixa` do `ds` (`Campos.jsx:301`) só aparece na vitrine (`Vitrine.jsx:83`); as telas usam o mesmo desenho (`.ck`) em caixas próprias:

| Caixa | Onde | O que tem a mais |
|---|---|---|
| `CaixaLinha` e a do cabeçalho | `Tabela.jsx:82` a `98` | o cabeçalho com três estados (`tudo`, `parcial`, nada) e o nome `Marcar a página`; o clique da linha não abre a linha (`stopPropagation`) |
| `Caixa` da fila | `T09-violacoes-e-ocorrencias/Fila.jsx:17` | o estado em três (`tudo` ou `true`, `parcial`, nada); o porquê do bloqueio na dica (`Este alerta já foi tratado`, `Fila.jsx:96`); o Enter na caixa não abre a linha (`stopPropagation`, `Fila.jsx:24`), e o Espaço na linha marca a caixa dela (`Fila.jsx:94`) |
| `CaixaCab` | `T01-areas/pecas/ListaDasAreas.jsx:35` | o cabeçalho da lista das áreas, `Marcar todas as áreas da lista`; desligada, vira um `span.ck` vazio com `aria-hidden` |
| `CaixaDoGrupo` | `T05-ao-vivo/Painel.jsx:76` | marca o grupo inteiro; fica em parte com alguns marcados (`todos`, `alguns`) |
| a caixa do ativo | `T05-ao-vivo/Painel.jsx:99` | `Mostrar V-008 no mapa`: o ativo no mapa |

  Num sistema novo, use a `Caixa`: ela tem o desenho e o comportamento das caixas das telas (o em parte `.ck.pt`, o porquê da desligada na dica e a linha `.ln` com o texto).
- **Não use** pra ligar e desligar com efeito na hora (`Interruptor`) nem pra uma escolha entre opções excludentes (`Alternador` ou a lista única).

## Anatomia

```
[✓] Marcar      <- label.ckl.ln > button.ck (16) + o texto (children)
```

- **A raiz** é `label.ckl`, com o botão e o texto dentro: o clique no texto marca também (`Campos.jsx:306`). Com o texto (`children`), ela ganha a `.ln` das telas: vão de 10, 13/20, a caixa com 2 de folga em cima (`pecas.css:214` e `214`); desligada, `.ds`, e o texto apaga (`.ln.ds`, `pecas.css:217`).
- **A caixa** é `button.ck` com `role="checkbox"`, sem o fundo e o respiro do botão do navegador (`extras.css:298`): 16 × 16, borda 1,5 `input`, `radius-xs`, o conteúdo no meio, cor `primary-foreground` (`pecas.css:201`).
- **O tique** é o `Check` de 14 desenhado em 12, com traço 2,5 (`pecas.css:202`).
- **Em parte** (`.ck.pt`), o traço é um `::after` de 8 × 2, raio 1, em `primary-foreground` (`pecas.css:204`).

## Props

Da assinatura em `Campos.jsx:301`.

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `marcada` | booleano | nenhum | a caixa cheia, com o tique |
| `parcial` | booleano | nenhum | o estado em parte (`aria-checked="mixed"`, `.ck.pt`, sem o tique), pro "marcar tudo" com parte marcada; vence o `marcada` |
| `aoMudar` | `(nova)` | nenhum | recebe o contrário de `marcada`, no clique |
| `rotulo` | texto | nenhum | o nome pro leitor de tela, quando não há texto ao lado |
| `desligada` | booleano ou texto | nenhum | apaga a caixa; o clique não muda nada. Com texto, o texto é o porquê, na dica (P7): `Este alerta já foi tratado` |
| `children` | conteúdo | nenhum | o texto ao lado da caixa, dentro do `label` |

## Estados

| Estado | Como fica | De onde |
|---|---|---|
| Vazia | borda `input`, sem fundo | `pecas.css:201` |
| Hover | borda `muted-foreground`, fundo `surface-muted` (só com mouse) | `pecas.css:823` |
| Marcada | fundo e borda `primary`, tique em `primary-foreground`; com o mouse em cima, não muda | `pecas.css:203`, `extras.css:307` |
| Em parte | fundo e borda `primary`, o traço de 8 × 2 | `pecas.css:203` e `203`, `Campos.jsx:308` |
| Foco do teclado | contorno de 2 em `primary`, a 2 da caixa | `pecas.css:824` |
| Desligada | borda `border`, sem fundo; o hover não muda; com o porquê, a dica mostra no mouse, no foco e no toque | `pecas.css:207`, `extras.css:308`, `Campos.jsx:304` e `291` |
| Desligada e marcada | fundo e borda `border`, tique em `subtle-foreground` | `pecas.css:208`, `extras.css:309` |

## Teclado e leitor de tela

- **Tab chega na caixa; Espaço e Enter marcam** (é um botão).
- **O leitor de tela** ouve uma caixa de seleção com `aria-checked` (`true`, `false` ou `mixed`) e `aria-disabled` na desligada. Sem texto ao lado, o nome vem do `rotulo`; com texto, do próprio `label`.
- **Na tabela**, a caixa do cabeçalho se chama `Marcar a página`, e a da linha diz o que marca (`Marcar Parada não prevista das 11:05`, o primeiro alerta do mock, `Fila.jsx:96`).

## Toque e celular

- **O alvo chega a 47 no toque**: com `pointer: coarse`, 15,5 de cada lado, sem mudar o desenho (`extras.css:249`).
- **O cartão da tabela recorta com folga de 8** pra o alvo da caixa da borda passar dele (`extras.css:256`).

## Movimento

- **Marcar** faz o fundo e o tique aparecerem em `--dur-fast` (120), e desmarcar também (`app.css:54`; `movimento.md`, Caixa de seleção e opção única).
- Só cor, fundo e borda: a caixa não cresce nem pula.

## Texto

- **O texto ao lado** diz o que se marca, curto, com a primeira em maiúscula.
- **O nome pro leitor de tela** começa com o verbo: `Marcar a página`, `Marcar todas as áreas da lista`, `Marcar <o que é a linha>`, `Mostrar V-008 no mapa`.
- **O porquê da desligada** é uma frase, passada em `desligada`, que vai na dica (`Este alerta já foi tratado`, o texto da caixa da fila da T09).

## Fazer e não fazer

- **Faça** a caixa antes do texto na tabela e no formulário, e no fim do nome na lista de escolha (P5).
- **Faça** o "marcar tudo" com três estados: nada, em parte e tudo.
- **Diga o porquê de toda caixa desligada** (P7): passe o texto em `desligada`, não `true`.
- **Não** use a caixa pra um efeito imediato que o usuário espera ver ligado na hora: é o `Interruptor`.
- **Não** monte a caixa com `<input type="checkbox">` do navegador: é `button.ck` com `role="checkbox"`.

## De onde vem no código

- A peça: `06-prototipo/app/src/ds/Campos.jsx:301` a `297`.
- As caixas das telas: `src/ds/Tabela.jsx:82` a `98`; `src/telas/T09-violacoes-e-ocorrencias/Fila.jsx:17`; `src/telas/T01-areas/pecas/ListaDasAreas.jsx:35`; `src/telas/T05-ao-vivo/Painel.jsx:76`.
- O CSS: `src/ds/pecas.css:201` a `207`, `213` a `216`, `822` e `823`; `src/ds/extras.css:249`, `298` e `306` a `309`; `src/ds/app.css:54`.
- As leis: P5, P7, M2; `09-interacao/controles.md` (A tabela e a lista: caixa da linha e do cabeçalho).

## Divergências conhecidas (o código vence)

- **Nenhuma tela usa a `Caixa` do `ds`**: há seis caixas próprias com o mesmo desenho (as duas da tabela das ações em lote, a da fila da T09, a do cabeçalho das áreas e as duas do painel do Ao vivo).
- **O texto da linha desligada** (`.ln.ds`) vai em `subtle-foreground`, que a lei V4 reserva pro que não é texto; é o mesmo do rádio desligado das telas (`pecas.css:217`).
