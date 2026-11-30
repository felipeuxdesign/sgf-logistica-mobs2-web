O número com passo fixo entre o menos e o mais, pra tolerância, raio e todo valor que anda de pouco em pouco dentro de uma faixa.

## Quando usar

- Um número inteiro com mínimo e máximo, que a pessoa ajusta perto do valor que já está lá: a `Tolerância` da janela de atividade (em `min`), a tolerância do lote da Nova área (em `min`, de 0 a 240), o `Raio` do círculo da Nova área (em `m`, de 10 em 10, de 50 a 5.000), o `Raio de detecção` da Consulta por ponto (em `m`, de 50 em 50, de 50 a 5.000).
- Quando o passo é fixo (folha 08: o stepper é "quando o passo é fixo", `src/ds/Campos.jsx:58`).

## Quando não usar

| Em vez de | Use |
|---|---|
| número livre, sem passo (velocidade, km, sessão em dias, ano) | `CampoTexto` com `sufixo` e `inputMode="numeric"` |
| número com casa decimal | `CampoTexto` com `inputMode="decimal"` |
| escolher entre poucos valores com nome | `Alternador` ou `CampoEscolha` |

## O que o código tem

A peça é o `Stepper` (`src/ds/Campos.jsx:58-71`), na caixa `.stp` do CSS do ds. Os Parâmetros a usam na `Tolerância` da janela de atividade (`src/telas/T04-parametros/modais.jsx:289`), e a vitrine também (`src/ds/Vitrine.jsx:78`).

Quando o número também se digita, duas telas montam a mesma caixa com um `input` dentro do `span.v`:

| Montagem | Onde | O que muda | Quem usa |
|---|---|---|---|
| `Passo` | `src/telas/T01-areas/pecas/Campos.jsx:11-34` | o número se digita e vale ao sair do campo ou no Enter; o nome fica no `input`, e o rótulo visível e a ajuda ficam com a tela | a `Tolerância` do lote (`Passo2.jsx:196`) e o `Raio` (`Passo1.jsx:242`) da Nova área |
| `CampoRaio` | `src/telas/T07-controle-de-passagem/Consulta.jsx:146-182` | a caixa na largura inteira; o número se digita e cresce com o texto; o menos e o mais andam 50; as setas do teclado andam 10; o erro ao sair do campo; a dica nos dois botões | o `Raio de detecção` da Consulta por ponto (`Consulta.jsx:349`) |

As três usam o mesmo CSS (`src/ds/pecas.css:172-176`) e o mesmo alvo de toque (`src/ds/extras.css:253`). Num sistema novo, use o `Stepper`; se o número precisar ser digitado, monte como o `Passo`, com o `input` no lugar do número.

## Anatomia

```
.f (largura auto)
├── label.fh#id           o rótulo, que dá o nome ao grupo
├── div.stp               role="group", aria-labelledby={id}
│   ├── button            aria-label="Diminuir"; .ds e aria-disabled no mínimo; ícone Minus
│   ├── span.v            aria-live="polite": o número e a unidade em <i>
│   └── button            aria-label="Aumentar"; .ds e aria-disabled no máximo; ícone Plus
└── span.hl               a ajuda
```

| Parte | Medida e token | Fonte |
|---|---|---|
| Caixa `.stp` | `inline-flex`, 32 de altura, contorno 1 px `--input`, raio `--radius-sm`, fundo `--surface`; não recorta o que passa dela (o anel do foco e o alvo de toque) | `src/ds/pecas.css:172` |
| Botões | 32 de largura, a altura de dentro da caixa (30), sem borda, fundo transparente, ícone de 16 em `--muted-foreground`, o cursor de clique | `src/ds/pecas.css:173` |
| Botão na ponta `.ds` | o ícone em `--border` (apagado), o cursor comum | `src/ds/pecas.css:174` |
| Valor `.v` | ocupa o resto (`flex: 1 1 auto`), no mínimo 72; centrado; vão `--space-1` (4 px) entre o número e a unidade; divisórias de 1 px `--border` dos dois lados; 13 px, algarismo tabular | `src/ds/pecas.css:175` |
| Unidade `.v i` | sem itálico, `--muted-foreground` | `src/ds/pecas.css:176` |

A caixa ocupa a largura da coluna em que está: na janela de atividade, a metade do modal `md`; na Consulta por ponto, `width: 100%` no `style`. Fora de uma grade, ela fica do tamanho do conteúdo (os dois botões e o número de no mínimo 72).

## Props

### `Stepper` (`src/ds/Campos.jsx:59`)

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `rotulo` | texto | | o rótulo do `Campo`, que dá o nome ao grupo (`aria-labelledby`) |
| `obrigatorio` | booleano | | o asterisco |
| `ajuda` | texto | | a linha de ajuda |
| `valor` | número | | o valor |
| `aoMudar(n)` | função | | recebe o novo número, já preso entre `min` e `max`; na ponta, o clique não chama |
| `min` | número | `0` | o menor valor |
| `max` | número | `999` | o maior valor |
| `passo` | número | `1` | quanto o menos e o mais andam |
| `sufixo` | texto | | a unidade, no `i` dentro do `.v`, sem espaço digitado: o vão de 4 px separa (`10 min`) |

Não há `erro`, `desligado` nem `largura`. Pra o erro embaixo, monte como o `CampoRaio`.

O rótulo chega ao grupo pelo `idRotulo` do `Campo` (`src/ds/Campos.jsx:14`, `:19`): o `label` ganha o `id`, e o grupo aponta pra ele. O `label` fica sem `htmlFor`, porque não há campo de texto pra focar.

### `Passo` (`src/telas/T01-areas/pecas/Campos.jsx:11`)

`valor`, `aoMudar`, `min` (0), `max` (999), `passo` (1), `unidade` e `rotulo` (vai pro `aria-label` do `input`: `Raio, em metros`, `Tolerância, em minutos`). O rótulo visível e a ajuda ficam com a tela.

## Comportamento

- **O menos e o mais** somam ou tiram o `passo` e prendem o resultado na faixa: `Math.max(min, valor - passo)` e `Math.min(max, valor + passo)` (`src/ds/Campos.jsx:65`, `:67`).
- **Na ponta**, o botão ganha `.ds` (o ícone apagado) e `aria-disabled`, e o clique não chama o `aoMudar`. A dica explica o limite: `O menor valor é {min}` no Diminuir, `O maior valor é {max}` no Aumentar (lei P7; `src/ds/Campos.jsx:61`). Fora da ponta, o botão não tem dica: o ícone e o nome bastam.
- **O número digitado** (só no `Passo` e no `CampoRaio`): o texto fica guardado enquanto se digita; ao sair do campo ou no Enter, os dígitos viram o número e vão pro `aoMudar`; campo vazio não muda nada (`src/telas/T01-areas/pecas/Campos.jsx:12-19`). A tela decide o que fazer com o número fora da faixa: o Raio aceita e mostra o erro `Entre 50 e 5.000 metros.` (`Passo1.jsx:244-247`); a tolerância do lote prende entre 0 e 240 (`Passo2.jsx:196`).

### O `CampoRaio` da Consulta por ponto

- O rótulo `Raio de detecção` com o asterisco (`span.fh`, sem `htmlFor`); o `input` leva o nome `Raio de detecção, em metros`, `inputMode="numeric"` e `size={1}`, e cresce com o texto: um `span` escondido com o mesmo número dá a largura (`.t07-raio-num`, grade de uma célula, `src/telas/T07-controle-de-passagem/T07.css:121-124`).
- O menos e o mais andam 50 e prendem entre `RAIO.minimo_m` e `RAIO.maximo_m` (50 e 5.000, `04-dados/mock/passagem.json`); a seta pra cima e a pra baixo do teclado, dentro do número, andam 10; o Enter sai do campo (`Consulta.jsx:165`, `:171`, `:176`).
- Digitar só deixa entrar dígito e ponto; o número dentro da faixa já vale enquanto se digita. Ao sair, o vazio ou o fora da faixa liga o erro (o número fora da faixa vai preso à ponta mais perto) e troca a ajuda `Entre 50 e 5.000 metros. O círculo no mapa acompanha.` pelo erro `Entre 50 e 5.000 metros.` (`Consulta.jsx:153-159`, `:178-179`).
- A dica: no botão da ponta, `Entre 50 e 5.000 metros.`; fora da ponta, o nome do botão (`Diminuir`, `Aumentar`) (`Consulta.jsx:150-151`).
- O foco em qualquer parte acende a caixa inteira (`.t07-stp:focus-within`: contorno `--primary` e o halo de 3 px `--focus-glow`); com erro, o contorno `--destructive` (`.t07-er`) (`T07.css:119-120`).

## Estados

| Estado | Como fica |
|---|---|
| Repouso | os ícones em `--muted-foreground`; o número em `--foreground`, a unidade em `--muted-foreground` |
| Mouse em cima do botão | o ícone vai a `--foreground`, só com mouse de verdade (`hover: hover`, `src/ds/pecas.css:174`) |
| Pressionado | sem mudança: o número troca na hora |
| Foco no botão | o anel do sistema, 2 px `--primary` a 2 px (`:focus-visible` com `--focus-ring` e `--focus-offset`, `src/ds/app.css:14`), inteiro, porque a caixa não recorta |
| Na ponta | `.ds`: o ícone em `--border` e o cursor comum; a dica do limite no mouse, no foco e no toque |
| Erro (só nas montagens que digitam) | a tela põe `.hl.er` embaixo; a Consulta por ponto também pinta a caixa (`.t07-er`, contorno `--destructive`) e põe `aria-invalid` no número |

## Teclado e leitor de tela

- O Tab passa pelo Diminuir, pelo número (no `Passo` e no `CampoRaio`) e pelo Aumentar. Enter e Espaço apertam o botão. No número do `CampoRaio`, a seta pra cima e a pra baixo somam e tiram 10.
- Os botões têm nome: `Diminuir` e `Aumentar`.
- O grupo leva o nome do rótulo (`role="group"` com `aria-labelledby`), e o valor tem `aria-live="polite"`: o leitor diz o número novo a cada clique. No `Passo` e no `CampoRaio`, o nome fica no `input` (`Raio, em metros`).
- O botão na ponta continua no Tab (`aria-disabled`, nunca `disabled`), pra a dica dizer o porquê.

## Toque e celular

- Os botões têm 32 de largura e 30 de altura. Com `pointer: coarse`, cada um cresce por um pseudo-elemento até 44 × 44 (6 pra cada lado, 7 em cima e embaixo), sem mudar o desenho, em toda caixa `.stp` (`src/ds/extras.css:253`).
- No toque, a dica do limite aparece ao tocar o botão apagado.
- O número digitado do `Passo` e do `CampoRaio` abre o teclado numérico (`inputMode="numeric"`).
- Na Consulta por ponto, com `pointer: coarse`, o número passa da caixa até 44 de altura (`.t07-painel .t07-raio-num > input { height: 44px; margin: -14px 0; }`, `T07.css:218`).

## Movimento

- O ícone do botão troca de cor em `--dur-fast` (120), como todo botão (`src/ds/app.css:54-58`; `03-design-system/movimento.md`, Controles).
- A caixa `.stp` não anima. O número troca na hora.

## Texto

- **Rótulo**: o nome do valor, sem a unidade: `Tolerância`, `Raio`.
- **Unidade**: abreviada e minúscula, depois do número: `min`, `m`.
- **Ajuda**: o que o valor faz, com ponto final: `Atraso aceito antes de virar alerta.` (`modais.jsx:289`); `Entre 50 e 5.000 metros. O círculo no mapa acompanha.` (`Passo1.jsx:248`).
- **A dica da ponta**: `O menor valor é {min}` e `O maior valor é {max}`.

## Faça e não faça

| Faça | Não faça |
|---|---|
| O `Stepper`, com o valor em `span.v` e a unidade em `i` | O valor solto, sem `.v` |
| `.ds` e `aria-disabled` no botão da ponta, com a dica do limite | O botão que some na ponta |
| `Diminuir` e `Aumentar` no nome dos botões | Botão só com o ícone e sem nome |
| Deixar digitar quando a faixa é grande (o Raio de 50 a 5.000) | Obrigar a clicar centenas de vezes |
| O passo que faz sentido no dado (10 em 10 no raio da Nova área, 50 em 50 no da Consulta por ponto) | O passo de 1 numa faixa de milhares |

## De onde vem

| O quê | Arquivo e linha |
|---|---|
| `Stepper` | `06-prototipo/app/src/ds/Campos.jsx:58-71` |
| O rótulo que dá o nome ao grupo (`idRotulo`) | `06-prototipo/app/src/ds/Campos.jsx:14-19` |
| `.stp`, `.stp button`, `.stp .v` | `06-prototipo/app/src/ds/pecas.css:172-176` |
| O alvo de toque | `06-prototipo/app/src/ds/extras.css:253` |
| `Passo` | `06-prototipo/app/src/telas/T01-areas/pecas/Campos.jsx:10-34`, e o número digitado em `T01.css:158` |
| `CampoRaio` | `06-prototipo/app/src/telas/T07-controle-de-passagem/Consulta.jsx:144-182`, `T07.css:118-124`, `:218-219` |

As leis que regem: V6 (número tabular), P7 (a ponta apagada explica), P15; e, em `09-interacao/controles.md`, Campo de número.
