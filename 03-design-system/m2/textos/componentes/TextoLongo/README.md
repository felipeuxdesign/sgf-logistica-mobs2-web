O campo de várias linhas, com o contador `n de 500` embaixo, pra justificativa, descrição e todo texto que não cabe numa linha.

## Quando usar

- Texto livre de mais de uma frase, que vai pro histórico ou pro Log: a justificativa de uma exceção da viagem, a descrição do que foi apurado num alerta.
- Quando o limite de caracteres importa e a pessoa precisa ver quanto falta (o contador).

## Quando não usar

| Em vez de | Use |
|---|---|
| nome, código, observação de uma linha | `CampoTexto` (`Observação`, com o placeholder `Motivo da escala extra`, é de uma linha: `src/telas/T03-programacao-do-dia/ModalAvulsa.jsx:97`) |
| escolher um motivo de uma lista conhecida | `CampoEscolha`, e o texto longo só pro que a lista não diz |

## O que o código tem

Há dois jeitos no código, e quem constrói precisa saber dos dois:

1. **A peça `TextoLongo`** (`src/ds/Campos.jsx:47-56`): o `Campo` com o `textarea.in.ta`, o `maxLength` e o contador. **Nenhuma tela usa a peça** (só ela mesma a define).
2. **O `textarea.in.ta` montado pela tela**, sem contador. Cada tela completa a caixa no CSS dela:
   - a `Justificativa` das ações de exceção da Gestão de viagens (`CampoJustificativa`, `src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx:35-43`): o rótulo com o asterisco ligado pelo `htmlFor`, `aria-required` e `aria-invalid`, o erro ou a ajuda embaixo; sem placeholder e sem `maxLength`. Serve ao Corrigir km realizado, ao Justificar não-entrega e ao Cancelar viagem (`:103`, `:164`, `:214`).
   - a `Descrição` da tratativa das Violações (`CampoDescricao`, `src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:44-54`): o placeholder, `maxLength={500}` sem contador, a altura pela prop `altura`, o foco ao abrir pela `focoInicial` (`data-foco-inicial`) e o que vem embaixo pela `fimDoCampo`; sem erro no campo (o porquê fica no rodapé).

A peça traz a letra, a cor e o placeholder do campo e não tem a alça de redimensionar, como as telas fazem (sem essas regras, o `textarea` do navegador vem com a letra de largura fixa, a alça e o placeholder mais claro):

```css
/* src/ds/extras.css:405-407 */
textarea { font: inherit; color: inherit; }
textarea::placeholder { color: var(--muted-foreground); opacity: 1; }
.in.ta { resize: none; }
```

As telas que montam o `textarea.in.ta` à mão têm as regras delas também, com a altura e o foco de cada uma:

```css
/* src/telas/T09-violacoes-e-ocorrencias/T09.css:105-106 e :109 */
.t09-ta { display: block; width: 100%; resize: none; font-family: inherit; font-size: 13px; line-height: 20px; color: var(--foreground); overflow-y: auto; }
.t09-ta::placeholder { color: var(--muted-foreground); opacity: 1; }
.t09-ta:focus-visible { outline: none; border-color: var(--primary); box-shadow: 0 0 0 3px var(--focus-glow); }

/* src/telas/T08-gestao-de-viagens/T08.css:142 */
.t08-modal .t08-ta { display: block; width: 100%; height: 72px; resize: none; font-family: inherit; overflow: auto; }
```

A prévia mostra a peça e, ao lado, a Justificativa como a Gestão de viagens monta: a mesma letra e o mesmo contorno; muda a altura (72) e o contador, que a tela não tem. Num sistema novo, use a peça; a tela só escolhe a altura, se não quiser a de 88.

## Anatomia

```
.f
├── label.fh                 o rótulo, com o asterisco .rq no obrigatório
├── textarea.in.ta           a caixa: 88 de altura, respiro 6 10, o texto quebra
├── span.hl.ta-conta         o contador: "{n} de {max}", aria-live="polite"
└── span.hl                  a ajuda
    ou span.hl.er            o erro (ícone CircleX de 14), role="alert"
```

| Parte | Medida e token | Fonte |
|---|---|---|
| Caixa `.in` | contorno 1 px `--input`, raio `--radius-sm`, fundo `--surface`, 13/20 `--foreground` | `src/ds/pecas.css:154` |
| O `textarea` | a letra e a cor herdadas (a Inter, não a de largura fixa do navegador), o placeholder em `--muted-foreground` sem transparência, sem a alça de redimensionar | `src/ds/extras.css:405-407` |
| `.ta` | altura 88, `align-items: flex-start`, respiro `6px 10px`, `white-space: normal` (o texto quebra) | `src/ds/pecas.css:171` |
| Contador `.hl.ta-conta` | 12/16, `--muted-foreground`, alinhado à esquerda (não há regra própria pra `.ta-conta`) | `src/ds/pecas.css:168` |
| A ordem embaixo | o contador vem logo embaixo da caixa; a ajuda ou o erro, depois dele | `src/ds/Campos.jsx:50-54` |

As telas mudam a altura: 72 na Justificativa (`T08.css:142`), 64 no detalhe e 72 no lote das Violações (`altura`, `src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:171`, `src/telas/T09-violacoes-e-ocorrencias/Lote.jsx:72`).

## Props (`src/ds/Campos.jsx:47`)

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `rotulo` | texto | | o rótulo (passa por `nomeInteiro`) |
| `obrigatorio` | booleano | | o asterisco e `aria-required` |
| `ajuda` | texto | | a linha de ajuda, depois do contador |
| `erro` | texto | | a mensagem de erro, `.er` na caixa e `aria-invalid` |
| `valor` | texto | | o texto; `null` vira vazio |
| `aoMudar(texto)` | função | | a cada tecla |
| `placeholder` | texto | | o exemplo |
| `max` | número | `500` | o `maxLength` e o número do contador |
| `linhas` | número | `3` | o `rows` do `textarea` (a altura vem da `.ta`, 88) |

A peça não tem `largura`, `desligado`, `somenteLeitura`, `aoSair` nem `id` de fora: a coluna é sempre 100% da caixa que a contém.

## Estados

| Estado | Como aparece | Fonte |
|---|---|---|
| Repouso | contorno `--input` | `src/ds/pecas.css:154` |
| Vazio | o placeholder; o contador em `0 de 500` | `src/ds/Campos.jsx:53` |
| Mouse em cima | contorno `--muted-foreground` (só com `hover: hover`); a regra vem depois da de foco e da de erro, com o mesmo peso, e troca o contorno delas também | `src/ds/pecas.css:819` |
| Foco | contorno `--primary` e o halo de 3 px `--focus-glow`, pelo `:focus-visible` (a peça não põe `.fc`); por cima, o anel do sistema (`outline` de 2 px `--primary` a 2 px, `--focus-ring` e `--focus-offset`), porque nada no `.in` o tira: no foco a peça mostra os dois anéis (conferido no navegador). A T08 também; a T09 tira o `outline` (`.t09-ta:focus-visible { outline: none; … }`) | `src/ds/pecas.css:820`, `src/ds/app.css:14` |
| Erro | contorno `--destructive`; com foco, o anel `--destructive-bg`; a mensagem embaixo | `src/ds/pecas.css:160`, `:820` |
| No limite | o navegador para de aceitar tecla em `max`; o contador mostra `500 de 500`; não há mensagem | `src/ds/Campos.jsx:51` |

A peça põe `aria-invalid` quando há erro (`src/ds/Campos.jsx:52`), como as telas (`Excecao.jsx:40`) e o `CampoTexto`.

## A validação

O texto longo obrigatório segue a regra do formulário: o botão de salvar fica apagado com o porquê ao lado (lei P7), e a mensagem no campo aparece ao tentar salvar e some na primeira tecla.

| Onde | O porquê no botão | O erro no campo | Fonte |
|---|---|---|---|
| Corrigir km realizado | `Preencha o km realizado e a justificativa` · `Preencha o km realizado` · `Corrija o km realizado` · `Escreva a justificativa` (nessa ordem) | `Escreva a justificativa.` | `src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx:76`, `:81` |
| Justificar não-entrega | `Escolha o motivo e escreva a justificativa` · `Escolha o motivo` · `Escreva a justificativa` | `Escreva a justificativa.` (e `Escolha o motivo.` no Motivo) | `Excecao.jsx:125`, `:131` |
| Cancelar viagem | `Escreva a justificativa` | `Escreva a justificativa.` | `Excecao.jsx:182`, `:188` |
| Tratar o alerta | `Escolha o motivo e descreva` · `Descreva o que foi apurado` | (sem erro no campo) | `src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:34-39` |

O texto só de espaços conta como vazio (`f.just.trim() === ''`), e o que se salva vai sem os espaços das pontas (`f.just.trim()`, `Excecao.jsx:84`). Nas exceções, o botão apagado continua clicável (`aria-disabled`): o clique é a tentativa de salvar, que marca os campos (`Excecao.jsx:81`).

## Teclado e leitor de tela

- O `label` liga ao `textarea` pelo `htmlFor` (`useId`, `src/ds/Campos.jsx:48`).
- O Enter quebra a linha (a `white-space: normal` da `.ta` não junta as linhas no `textarea`; conferido no navegador); o Tab sai do campo. O Esc dentro de um modal fecha o modal (ou pergunta se sai sem salvar).
- O contador tem `aria-live="polite"`: o leitor anuncia o `n de 500` quando ele muda, sem interromper a leitura.
- O erro tem `role="alert"`.

## Toque e celular

- O texto quebra dentro da caixa e a caixa rola por dentro quando passa da altura (`overflow: auto` nas telas).
- A caixa não cresce com o texto. No modal de tela cheia (abaixo de 768), ela ocupa a largura inteira.
- Nada depende do mouse em cima.

## Movimento

| O quê | Como | Token |
|---|---|---|
| Foco | na hora | `0s` (`src/ds/app.css:61`) |
| Contorno e cor | troca de cor | `--dur-fast`, `--ease` (`src/ds/app.css:54-58`) |
| A mensagem de erro | só opacidade | `--dur-fast`, `@starting-style` (`src/ds/extras.css:202-203`) |

## Texto

- **Rótulo**: uma palavra que diz o que se escreve: `Justificativa`, `Descrição`.
- **Placeholder**: o que se espera, em minúscula depois da primeira: `O que foi apurado e o que foi feito` (`src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:49`).
- **Ajuda**: onde o texto vai aparecer, com ponto final: `Aparece no histórico da viagem e no Log.` (`Excecao.jsx:103`), `Aparece no histórico da viagem, no relatório Resultado das entregas e no Log.` (`Excecao.jsx:214`).
- **Contador**: `{n} de {max}`, sem a palavra caracteres (`0 de 500`, `103 de 500`).
- **Erro**: `Escreva a justificativa.`

## Faça e não faça

| Faça | Não faça |
|---|---|
| Usar a peça, que já herda a letra do sistema no `textarea` | Montar um `textarea` solto, com a letra de largura fixa do navegador |
| A altura fixa (88 da `.ta`, ou a da tela) | A alça de redimensionar |
| O limite no `maxLength`, com o contador quando o limite importa | Cortar o texto depois de digitado |
| O erro ao tentar salvar, que some na primeira tecla | O erro a cada tecla |
| `aria-invalid` quando há erro | Só a cor da borda |

## De onde vem

| O quê | Arquivo e linha |
|---|---|
| `TextoLongo` | `06-prototipo/app/src/ds/Campos.jsx:47-56` |
| `.ta` | `06-prototipo/app/src/ds/pecas.css:171` |
| A letra, o placeholder e a alça do `textarea` | `06-prototipo/app/src/ds/extras.css:403-407` |
| A Justificativa (T08) | `06-prototipo/app/src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx:35-43`, `T08.css:142` |
| A Descrição (T09) | `06-prototipo/app/src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:44-54`, `T09.css:105-106`, `:109` |

As leis que regem: V1, V4 (placeholder em muted), P7 (o salvar apagado diz o que falta), P15, M5; `09-interacao/controles.md`, Campo obrigatório e Valor inválido. Na folha 08 (`03-design-system/componentes.md`), Texto longo tem a mesma anatomia do campo de texto.
