O indicador de atualização da barra: diz de quanto em quanto tempo a lista se atualiza sozinha, longo (`Atualiza a cada 30 s`) ou curto (`30 s`).

`Atualiza` é um export de `src/ds/Filtros.jsx` (linhas 360-366). Não é controle: não clica, não abre nada, não conta. É texto de apoio que mora no lado direito da `Toolbar`.

## Quando usar

- Na barra de uma tela cujo dado chega sozinho, de tempos em tempos, sem a pessoa pedir. A função `Atualiza` só é usada em Violações e ocorrências (`T09.jsx:346`), com `segundos: 30`. Os Indicadores operacionais montam o mesmo indicador à mão, com outro texto (a seção A variante dos Indicadores, abaixo).

## Quando não usar

- No celular: a T09 não passa o `direita` na faixa `mob` (`direita={celular ? undefined : Atualiza({ segundos: 30 })}`).
- Como botão de atualizar: ele não atualiza nada.
- Pra dizer a hora da última atualização ou uma contagem regressiva: o texto é fixo, o número não muda sozinho.

## Anatomia

`span.ytx` (`pecas.css:646-647`) com o ícone `RefreshCw` de 14 (`.i14`) e o texto:

| Parte | Valor |
|---|---|
| Arranjo | `inline-flex`, centrado, vão 6 |
| Letra | 12, altura de linha 16, `muted-foreground`, número tabular (`font-variant-numeric: tabular-nums`) |
| Ícone | 14, `muted-foreground`, `aria-hidden="true"` (o `Icone` sempre esconde do leitor de tela) |
| Quebra | `white-space: nowrap`; o espaço entre o número e o `s` é `&nbsp;` e não quebra |

## A assinatura: uma função, não um componente

```js
export function Atualiza({ segundos = 30 }) {
  return { longo: <span className="ytx">…Atualiza a cada {segundos}&nbsp;s</span>,
           curto: <span className="ytx" title={`Atualiza a cada ${segundos} s`}>…{segundos}&nbsp;s</span> };
}
```

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `segundos` | número | `30` | o intervalo, escrito nas duas formas |

Ela devolve o par `{ longo, curto }` que a prop `direita` da `Toolbar` espera. **Chame como função** e passe o resultado; não escreva `<Atualiza />`, que devolveria um objeto ao React no lugar de um elemento.

```jsx
<Toolbar rotulo="Violações e ocorrências: filtros e ações" busca={busca} filtros={filtros}
  aoMudar={aoMudar} aoLimparTudo={limpaTudo} direita={celular ? undefined : Atualiza({ segundos: 30 })} />
```

## Estados

| Forma | Quando | Texto |
|---|---|---|
| Longo | a barra cabe com ele | o ícone e `Atualiza a cada 30 s` |
| Curto | o 3º degrau da barra: a UC e a UO já viraram a sigla e os recortes já foram pro Mais filtros, e ainda não coube (`Filtros.jsx:282`) | o ícone e `30 s`, com o texto inteiro no `title` |

Quem troca uma forma pela outra é a barra (o guia `Toolbar`, Quando não cabe): ela mede as duas no medidor e escolhe. Não tem hover, foco, desligado, carregando nem erro.

## A variante dos Indicadores operacionais

A aba Operação dos Indicadores não chama `Atualiza`: monta o indicador com a mesma `span.ytx` e o mesmo `RefreshCw` de 14 (`T11.jsx:58-63`, `:172-175`).

| | Violações e ocorrências (`Atualiza`) | Indicadores operacionais (à mão) |
|---|---|---|
| Longo | `Atualiza a cada 30 s` | `Atualiza em 30 s` |
| Curto | `30 s`, com o texto inteiro no `title` | `30 s` com `role="img"`, `aria-label="Atualiza em 30 s"` e a dica `Atualiza em 30 s` com o mouse parado (a `Dica`, `useDica`; sem foco, porque não está na ordem do Tab); o número fica `aria-hidden` |
| Computador | o longo, e o curto quando falta lugar | o longo, e o curto quando falta lugar |
| Tablet | o longo, e o curto quando falta lugar | sempre o curto |
| Celular | nada (a tela não passa `direita`) | nada na Operação |

Cada tela segue o texto dela (`02-telas/T09-violacoes-e-ocorrencias/textos.md` e `02-telas/T11-indicadores-operacionais/textos.md`). Os dois textos e as duas formas curtas convivem no código: é uma divergência anotada, não uma regra.

## Teclado e leitor de tela

- Não recebe foco e não está na ordem do Tab.
- O leitor de tela lê o texto: `Atualiza a cada 30 s` no longo; no curto, só `30 s` (o `title` não é garantido pro leitor de tela). O ícone fica escondido.

## Toque

- Não é tocável. O `title` do curto só aparece com mouse: no toque, a forma curta fica só com o ícone e o número.

## Movimento

- Nenhum. Trocar de longo pra curto acontece no quadro seguinte da conta da barra, sem transição. Se o número mudasse, trocaria no lugar, sem contar (M7).

## Texto

- `Atualiza a cada 30 s`: o verbo no presente, o número com o `s` de segundos separado por espaço que não quebra.
- Curto: `30 s`.

## Faça e não faça

- Faça: ponha no `direita` da barra, nunca no meio dos chips.
- Faça: use só em tela cujo dado de fato chega sozinho.
- Não faça: botão ou link com este texto; contagem que anda; cor de destaque (é `muted-foreground`, informação de apoio).

## De onde vem

- `src/ds/Filtros.jsx:361-367` (a função), `:282` (o degrau que encurta), `:353-354` (a medição das duas formas).
- CSS: `pecas.css:646-647` (`.ytx`).
- Uso: `src/telas/T09-violacoes-e-ocorrencias/T09.jsx:346`; o texto em `02-telas/T09-violacoes-e-ocorrencias/textos.md`.
- Lei: M7 (o dado troca no lugar).
