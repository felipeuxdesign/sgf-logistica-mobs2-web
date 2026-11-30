O texto que passa do lugar: mostra até as linhas que a peça permite e, passou disso, corta com reticências e dá o texto inteiro na dica, que só existe quando o texto foi cortado de verdade.

A peça é `TextoCortado` (`06-prototipo/app/src/ds/TextoCortado.jsx`, linhas 7 a 27); no artefato, `M2.TextoCortado`. O CSS mora em `ds/extras.css`, linhas 302 a 304.

## Quando usar

- **Na célula de tabela com texto livre e comprido**, que não cabe na linha de 40 nem nos dois andares da linha de 52 (lei V11): "o texto que quebra vai até duas linhas dentro dos 52; passou disso, reticências, com o texto inteiro na dica". No código, é o `Detalhe` do Log (`T13-log/T13.jsx`, linha 190: `linhas` 2, na célula `td.wrap`) e o `Registro` do Log (linha 196: `linhas={1}`, na célula `td.two`, em cima do módulo em `<small>`), este só no arranjo de 900 a 1099 de largura útil, em que o Módulo desce pra segunda linha do Registro (linhas 185 a 188). Com 1100 ou mais, o Registro é texto comum, sem a peça.
- **Em qualquer caixa de altura fixa** que mostra um texto do dado que pode ser longo (o nome de um registro, um detalhe, um endereço), quando crescer a caixa mudaria o ritmo da lista.

## Quando não usar

- **Pra texto que tem lugar pra crescer**: o corpo de um modal, um aviso, uma ajuda de campo e o painel de detalhe mostram o texto inteiro. Cortar sem precisar esconde dado (P8, "coluna escondida é dado que o gestor não vê").
- **Pra nome e placa que precisam ficar inteiros**: o ativo e a pessoa quebram entre blocos (P4) e, em tabela, vão em dois andares (`código | placa` em cima e `modelo - ano` embaixo, P3), não cortados.
- **Pra uma linha só em campo, chip e lista de escolha**: essas peças cortam com `text-overflow: ellipsis` no próprio CSS (`.chip b`, `.fsel span`) e não têm a dica desta peça.
- **Sem dado da dica**: o `texto` é o que a dica mostra. Se o que aparece (`children`) não tem um texto equivalente, a peça não serve.

## Anatomia

```
<span class="texto-cortado" style="-webkit-line-clamp: 2"
      tabindex="0" aria-label="(o texto inteiro)" data-dica-no-toque   ← só quando cortou
      onMouseEnter… onFocus… onPointerUp…>                             ← a dica, só quando cortou
  (o texto, ou os children)
</span>
```

| Parte | Valor | De onde |
|---|---|---|
| A caixa | `display: -webkit-box`, `-webkit-box-orient: vertical`, `overflow: hidden`, `overflow-wrap: anywhere`; o número de linhas no `style` (`WebkitLineClamp: linhas`) | `ds/extras.css`, linha 303; `TextoCortado.jsx`, linha 22 |
| As reticências | as do próprio `line-clamp`, no fim da última linha à vista | o navegador |
| O foco | `outline: var(--focus-ring)` (2 px em `--primary`), `outline-offset: 2px`, `border-radius: var(--radius-xs)` (4 px), só no teclado | `ds/extras.css`, linha 304 |
| A dica | a bolha `.dica`: fundo `--border`, borda `--border-strong`, texto `--foreground` 12 px peso 500, até 260 de largura | `ds/extras.css`, linha 124; `ds/Dica.jsx` |
| A fonte e a cor | herdadas de onde a peça está | |

## Props

Da assinatura `TextoCortado({ texto, linhas = 2, children, classe = '' })` (linha 7):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `texto` | `string` | (obrigatória) | o texto inteiro: é o que aparece (quando não há `children`), o que a dica mostra e o `aria-label` quando cortou |
| `linhas` | `number` | `2` | até quantas linhas o texto vai antes de cortar. O código usa `2` (o padrão, no `Detalhe`) e `1` (no `Registro`) |
| `children` | nós de React | (nenhum) | o que aparece no lugar do `texto`, quando ele precisa de forma (o `Detalhe` do Log passa o texto montado, com o campo, o antes riscado, a seta e o depois; `T13.jsx`, linhas 65 a 79). A medida e a dica continuam saindo do `texto` |
| `classe` | `string` | `''` | classe a mais na caixa, além de `texto-cortado` |

A peça precisa do `DicaHost` acima dela (no artefato, o `M2.Provedor`).

## Como mede

- Depois de desenhar (`useLayoutEffect`, linhas 10 a 18), a peça compara o tamanho do conteúdo com o da caixa: cortou quando `scrollHeight > clientHeight + 1` ou `scrollWidth > clientWidth + 1` (linha 13). A folga de 1 px evita o falso corte do arredondamento.
- Mede de novo sempre que a caixa muda de tamanho (`ResizeObserver`, linhas 15 a 17) e quando `texto` ou `linhas` mudam. Alargou a janela e o texto coube, a dica e o foco somem; estreitou e cortou, aparecem.

## Estados

| Estado | O que acontece |
|---|---|
| Coube | o texto inteiro, sem dica, sem foco, sem `aria-label`: é texto comum |
| Cortou | as reticências no fim da última linha; a caixa ganha `tabIndex={0}`, `aria-label={texto}`, `data-dica-no-toque` e as props da dica (linhas 19 a 23) |
| Mouse em cima (cortou) | a dica abre em cima depois de `--delay-tip` (300 ms) parado, com o texto inteiro; abre embaixo se não couber em cima, e nunca passa a 8 px da beira da janela (`Dica.jsx`, linhas 46 a 57) |
| Foco do teclado (cortou) | a dica abre na hora, e o anel de foco aparece |
| Toque (cortou) | o toque abre a dica na hora; o toque seguinte, em qualquer lugar, fecha (`Dica.jsx`, linhas 26 a 32 e 85 a 89) |

## Teclado e leitor de tela

- Só o texto cortado entra no Tab (`tabIndex={0}`); o que coube não para o foco, porque não tem nada a mostrar.
- No foco, a dica abre com o texto inteiro; Tab sai e a dica fecha.
- O `aria-label` dá o texto inteiro ao leitor de tela quando cortou; quando coube, o leitor lê o próprio texto.

## Toque e celular

- No toque, a dica responde ao toque (`data-dica-no-toque`, lei P7, a dica no toque), porque não há mouse em cima.
- Abaixo de 900 de área útil o Log vira cartões (`T13.jsx`, linhas 185 a 188), e o cartão mostra o detalhe inteiro: a peça é da tabela.

## Movimento

Só o da dica: entra em `--dur-fast` (120 ms) depois da espera de `--delay-tip` (300 ms) com o mouse, ou na hora com o teclado e o toque; sai em `--dur-fast`; só opacidade (`.cam-dica`, `ds/app.css`, linhas 76 a 79). A seguinte, menos de 300 ms depois de fechar uma, entra sem espera.

## O texto

- O texto é o do dado, inteiro, sem reescrever: `Km realizado: 148,3 km → 142,9 km · trecho sem sinal no Anel Rodoviário; a telemetria segue no histórico`.
- A dica é o mesmo texto, sem prefixo.
- Não escreva as reticências à mão: o `line-clamp` põe.

## Faça e não faça

| Faça | Não faça |
|---|---|
| `TextoCortado` com `linhas={2}` na célula `td.wrap` da linha de 52 | Deixar a linha de tabela crescer com o texto |
| `linhas={1}` no andar de cima da célula `td.two` | Cortar com `text-overflow` e um `title` do navegador |
| Passar `texto` igual ao que os `children` dizem | Uma dica com outra coisa que não o texto inteiro |
| Deixar a peça decidir se há dica | Dica fixa em texto que coube |

## Divergências conhecidas

- **O `aria-label` num `<span>` sem papel.** A peça põe `aria-label` numa `span` sem `role` (linha 23). Pela especificação ARIA 1.2, o nome acessível não é permitido no papel genérico, e alguns leitores de tela ignoram o `aria-label` ali; o texto à vista (cortado) ainda é lido.
- **O Registro em uma linha, dentro de célula que não quebra.** A célula `td.two` tem `white-space: nowrap` (`pecas.css`, linhas 338 e 349): com `linhas={1}`, o texto longo passa pro lado e é recortado seco na beira, sem as reticências (o `line-clamp` só põe reticências quando o texto quebra em linhas), e a peça percebe o corte pelo `scrollWidth` e dá a dica. A lei V11 e a C-212 pedem as reticências. Num `td.wrap` (que quebra), o corte é o do `line-clamp`, com as reticências. A coluna não cresce com o texto: fica nos 200 (medido no Chromium, com um registro de 361 px de texto numa caixa de 176). Com o dado do mock, nenhum registro passa dos 200 (o mais longo é `R-014 · BH Sul · carteira A`), então o protótipo nunca mostra esse corte. Num sistema novo, ponha `white-space: normal` na caixa da peça.

## De onde vem

- A peça: `06-prototipo/app/src/ds/TextoCortado.jsx`, linhas 1 a 27. O CSS: `ds/extras.css`, linhas 302 a 304. A dica: `ds/Dica.jsx` (`useDica`, linhas 69 a 92). A célula: `ds/pecas.css`, linhas 349 e 350 (`td.two`) e 795 (`td.wrap`, 52 de altura e linha de 18).
- Uso real: `T13-log/T13.jsx`, linhas 190 e 196.
- Leis e decisões: V11 (duas alturas de linha), P4 (quebra entre blocos), P7 (a dica no toque), P8 (a página não rola pro lado), C-212 (o texto que passa do lugar).
