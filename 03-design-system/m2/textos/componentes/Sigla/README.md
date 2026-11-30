A sigla da UC e da UO onde o rótulo é curto por natureza: mostra `UC`, `UO`, `UCs` ou `UOs`, dá o nome inteiro na dica do mouse e entrega o nome inteiro ao leitor de tela.

A peça é `Sigla` (`06-prototipo/app/src/ds/Sigla.jsx`, linhas 13 a 21); no artefato, `M2.Sigla`. O mesmo arquivo tem três ajudas de texto que as peças usam por dentro: `comSiglas`, `porExtenso` e `nomeInteiro` (linhas 24 a 46). Elas não estão no pacote `window.M2`; num sistema novo, copie o arquivo inteiro.

## Quando usar (lei P14)

O nome inteiro, `Unidade de controle` e `Unidade organizacional` (só a primeira palavra em maiúscula), é o padrão. A sigla só entra onde o rótulo é curto por natureza:

- **o cabeçalho de tabela**: a coluna `UO` (`T11-indicadores-operacionais/Eventos.jsx`, linha 131; `T07-controle-de-passagem/LocaisSalvos.jsx`, linha 51), `UO · regional` (`T07-controle-de-passagem/Tripulacoes.jsx`, linha 62), `UO · modelo` (`T04-parametros/abas.jsx`, linha 260). A `Tabela` troca a sigla pela peça sozinha (`ds/Tabela.jsx`, linhas 106 e 115);
- **a aba**: `Por UO` e `Por rota`, no painel do Ao vivo (`T05-ao-vivo/Painel.jsx`, linhas 43 e 58). A `Abas` troca sozinha (`ds/Abas.jsx`, linha 58);
- **a legenda do mapa**: `Cerca da UO` (`T05-ao-vivo/pecas/Legenda.jsx`, linha 65);
- **a coluna estreita de rótulos de um cartão ou detalhe**: o `<dt>` da `UO` no modal do dia da tripulação (`T07-controle-de-passagem/Tripulacoes.jsx`, linha 118);
- **a opção curta de uma lista**: `UO de saída` e `Volta à UO`, na Roteirização (`T02-rotas/Roteirizacao.jsx`, linhas 17, 21 e 44).

## Quando não usar

- **No rótulo de campo.** O rótulo fica em cima do campo, com a largura dele, e leva o nome inteiro em qualquer largura: `nomeInteiro('UO')` dá `Unidade organizacional`, e `nomeInteiro('UO de saída')`, `Unidade organizacional de saída`. A peça `Campo` já faz (`ds/Campos.jsx`, linha 20), e as telas que montam o rótulo à mão também (`T03-programacao-do-dia/pecas/Campos.jsx`, linha 21; `T04-parametros/pecas.jsx`, linha 34; `T12-relatorios/pecas/Campos.jsx`, linhas 85, 119, 133, 150 e 253).
- **Nas frases que explicam**: o pedido do filtro que falta, a dica, a ajuda, o aviso, a mensagem e o porquê do apagado vão sempre com o nome inteiro: `Escolha a unidade de controle primeiro`, `Escolha a unidade organizacional e o modelo`, `Marque ao menos uma unidade organizacional`.
- **No chip da barra de filtros.** O chip da UC e da UO tem a regra dele, na peça `Chip` (`ds/Filtros.jsx`, linhas 20 a 26 e 62 a 94): na barra, o nome inteiro quando cabe (`Unidade de controle: Operação Belo Horizonte`), e a sigla é o primeiro degrau de quando falta lugar, antes de qualquer recorte ir pro Mais filtros. Ele não usa a `Sigla`: monta a dica e o `aria-label` por conta própria.
- **Fora de UC e UO.** A peça só conhece as quatro formas do mapa `NOMES` (linhas 6 a 9). Nenhuma outra sigla do produto tem peça.

## Anatomia

```
<abbr class="sigla" onMouseEnter… onFocus…>     a dica: "Unidade organizacional"
  <span aria-hidden="true">UO</span>            o que se vê
  <span class="ocultar-leitor">unidade organizacional</span>   o que se ouve
</abbr>
```

| Parte | O que é | De onde |
|---|---|---|
| `abbr.sigla` | a caixa, sem o sublinhado pontilhado do navegador (`text-decoration: none`). Herda a fonte, o tamanho e a cor de onde está | `ds/extras.css`, linhas 17 e 18 |
| a sigla visível | `UC`, `UO`, `UCs` ou `UOs`, escondida do leitor de tela (`aria-hidden="true"`) | `Sigla.jsx`, linha 17 |
| o nome pro leitor | o nome inteiro em minúscula, numa caixa de 1 × 1 px fora da vista (`.ocultar-leitor`, `ds/app.css`, linha 11) | `Sigla.jsx`, linha 18 |
| a dica | o nome inteiro com a primeira letra maiúscula, pela `useDica` | `Sigla.jsx`, linha 14 |

## Props

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `s` | `'UC'` \| `'UCs'` \| `'UO'` \| `'UOs'` | (obrigatória) | a sigla. O nome sai do mapa `NOMES`: `UC` é `unidade de controle`, `UCs` é `unidades de controle`, `UO` é `unidade organizacional`, `UOs` é `unidades organizacionais` |

A peça precisa do `DicaHost` acima dela (no artefato, o `M2.Provedor`); sem ele, a `useDica` devolve `{}` e a sigla fica sem dica, mas com o nome pro leitor de tela.

## As ajudas de texto (mesmo arquivo)

| Função | Assinatura | O que faz | Quem usa |
|---|---|---|---|
| `comSiglas` | `(texto) => texto \| Array` | troca cada `UC`, `UO`, `UCs` e `UOs` do texto pela peça `Sigla`; o que não é texto, ou texto sem sigla, passa como veio | `Tabela` (cabeçalho), `Abas`, o painel do Ao vivo, a Legenda, a Roteirização |
| `porExtenso` | `(texto) => string` | o mesmo texto com cada sigla trocada pelo nome inteiro em minúscula, pra nome acessível | o `aria-label` do cabeçalho que ordena (`Ordenar por ${porExtenso(c.rotulo)}`, `ds/Tabela.jsx`, linha 114) e do campo de busca do Ao vivo (`T05-ao-vivo/Painel.jsx`, linha 34) |
| `nomeInteiro` | `(texto) => string` | `porExtenso` com a primeira letra maiúscula: o rótulo de campo | `Campo` e todo rótulo `.fh` das telas |

A sigla só é reconhecida como palavra inteira: a expressão `/(?<![A-Za-zÀ-ú-])(UCs|UOs|UC|UO)(?![A-Za-zÀ-ú-])/g` (linha 10) não pega `UO` dentro de outra palavra nem colada num hífen. `UO · regional` vira a peça mais ` · regional`; `Saída da UO` vira `Saída da ` mais a peça.

## Estados

| Estado | O que acontece |
|---|---|
| Repouso | só a sigla, no estilo do texto em volta |
| Mouse em cima | depois de `--delay-tip` (300 ms) parado, a dica abre em cima, com o nome inteiro (`Unidade organizacional`), em `--dur-fast` (`ds/Dica.jsx`, linhas 15 a 20 e 75). A seguinte, menos de 300 ms depois de fechar uma, entra sem espera |
| Saiu | a dica some em `--dur-fast` |
| Clique | com o mouse, o clique fecha a dica (`Dica.jsx`, linha 83) |

A sigla não tem hover visual, foco, apagado nem carregando: ela é texto.

## Teclado e leitor de tela

- O leitor de tela ouve só o nome inteiro (`unidade organizacional`), nunca a sigla: o `UO` é `aria-hidden`.
- A `abbr` não recebe foco (não tem `tabIndex`): no teclado, a dica não abre, e quem lê com os olhos vê a sigla. Onde a sigla está num controle (o cabeçalho que ordena, a aba), o controle leva o nome inteiro no `aria-label` com `porExtenso`.
- Nenhuma tecla é ensinada na tela (lei P15).

## Toque e celular

- No toque a dica da sigla não abre: ela não tem `data-dica-no-toque` nem é apagada (`Dica.jsx`, linhas 85 a 89). O nome inteiro aparece em outro lugar: no título da lista do chip e nas frases que explicam (o comentário do arquivo, linhas 1 a 3).
- No celular o chip da UC é curto (`UC: BH`, com a sigla da UC do mock, `base.json`, `ucs[].sigla`), e a regra é do `Chip`, não desta peça.

## Movimento

Só o da dica: entra em `--dur-fast` (120 ms) depois de `--delay-tip` (300 ms) e sai em `--dur-fast`, só com opacidade (`.cam-dica`, `ds/app.css`, linhas 76 a 79). Com reduzir movimento, troca no lugar.

## O texto

- O nome inteiro tem só a primeira palavra em maiúscula: `Unidade de controle`, `Unidade organizacional`, `Unidade organizacional de saída`. Nunca `Unidade de Controle`.
- A dica é o nome sozinho, sem ponto: `Unidade de controle`.
- Na frase, o nome vai em minúscula: `Escolha a unidade de controle primeiro`.

## Faça e não faça

| Faça | Não faça |
|---|---|
| `comSiglas(rotulo)` no rótulo curto de cabeçalho, aba e legenda | Escrever `UO` cru, sem a peça: o leitor de tela soletra "u ó" |
| `nomeInteiro(rotulo)` no rótulo de campo | A sigla em rótulo de campo |
| `porExtenso` no `aria-label` de controle com sigla | `aria-label` com a sigla |
| O nome inteiro em toda frase que explica | `Escolha a UC primeiro` numa dica ou num porquê |
| A peça dentro do `DicaHost` | Um `title` do navegador no lugar da dica |

## Divergências conhecidas

- **A dica do pedido no Ao vivo.** `09-interacao/decisoes.md:76` registra o seletor da UO apagado com a dica `Escolha a UC primeiro`; o código diz `Escolha a unidade de controle primeiro` (`T05-ao-vivo/pecas/PainelDoCd.jsx`, linha 38), como manda a P14. Vale o código.
- **A sigla e o teclado.** A P14 diz "com o nome inteiro na dica do mouse e pro leitor de tela": o código cumpre, e a dica não abre no foco porque a `abbr` não é focável. Quem navega só pelo teclado, sem leitor de tela, não tem como abrir o nome inteiro de uma sigla solta (no `<dt>` da tripulação, por exemplo).
- **O espaço some dentro de caixa flex.** O `comSiglas('Por UO')` devolve o texto `Por ` (com o espaço) e a peça em seguida. Dentro de uma caixa flex, cada pedaço vira um item separado: o espaço do fim do texto some (mede 0) e o vão da caixa entra no lugar. Na `.tab` (`gap: var(--space-2)`, `ds/pecas.css`, linha 247), a aba mostra 8 px entre `Por` e `UO`, contra os 3,3 px do espaço em `Por rota` (medido no Chromium, Inter 13 px peso 500); no `.hc` do cabeçalho que ordena (`gap: var(--space-1)`, linha 334), 4 px. A prévia mostra o código como ele é. Num sistema novo, envolva o resultado do `comSiglas` num `<span>` antes de pôr na caixa flex.
- **Rótulos curtos com a sigla crua.** Quatro rótulos curtos mostram `UO` como texto, sem a peça (sem a dica e com o leitor de tela soletrando a sigla), contra a P14: o `Saída da UO` e o `Chegada na UO` do resumo da viagem (`T08-gestao-de-viagens/dados.js`, linhas 132 e 143, escritos em `pecas/Detalhe.jsx`, linha 31), o `Saída pontual da UO` dos indicadores (`T11-indicadores-operacionais/dados.js`, linha 119, escrito em `Operacao.jsx`, linha 41) e a coluna `Saída da UO` da tabela por rota (`Operacao.jsx`, linhas 128 e 141, que monta o cabeçalho à mão, fora da `Tabela`). Num sistema novo, passe todo rótulo curto por `comSiglas`.

## De onde vem

- A peça e as ajudas: `06-prototipo/app/src/ds/Sigla.jsx`, linhas 1 a 46. O CSS: `ds/extras.css`, linhas 17 e 18 (`abbr.sigla`); `ds/app.css`, linha 11 (`.ocultar-leitor`). A dica: `ds/Dica.jsx`.
- Uso real: `ds/Tabela.jsx`, `ds/Abas.jsx`, `ds/Campos.jsx`, `T05-ao-vivo/Painel.jsx`, `T05-ao-vivo/pecas/Legenda.jsx`, `T07-controle-de-passagem/Tripulacoes.jsx`, `T02-rotas/Roteirizacao.jsx`, e os rótulos de campo de `T03`, `T04` e `T12`.
- Leis: P14 (UC e UO, o nome inteiro quando cabe), P15 (a tela não ensina tecla), V1 (o token do papel).
