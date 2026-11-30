O fim da lista no celular: o quanto já veio (`20 de 193 registros`) e o botão `Mostrar mais`, de largura inteira e 40 de altura, que traz mais 20; com tudo à vista, só o total.

`MostrarMais` mora em `06-prototipo/app/src/ds/Tabela.jsx` (linhas 70 a 80). O CSS: `src/ds/pecas.css`, linhas 258, 259 e 783 a 785. No pacote: `M2.MostrarMais`.

## Quando usar

- **No celular (abaixo de 768), no fim de toda lista que pagina no computador** (P10, C-154): Rotas, Programação do dia, Parâmetros (Modelos de ativo, Motivos, Janelas de atividade, Envio de relatórios), Tripulações, Gestão de viagens, Violações e ocorrências, Registros de áreas e Log. No celular a tabela vira cartão (P8), e a paginação vira o Mostrar mais.

## Quando não usar

- **No computador e no tablet**: é o `Rodape`, com a página no endereço.
- **Na lista que mostra tudo** (a lista presa no mapa, as abas de ajuste, os painéis do mapa): sem fim de lista.
- **Sem dado**: a peça some sozinha com `total` 0.
- **A Gestão de viagens** só põe o Mostrar mais com mais de 20 viagens (`filtradas.length > 20 ? <MostrarMais … /> : null`, `T08-gestao-de-viagens/T08.jsx:317`): com até 20, nem o total aparece, porque o resumo do dia e os grupos já contam.

## Anatomia

```html
<div class="tpgm">
  <span class="pg" aria-live="polite"><b>20</b> de 193 registros</span>
  <button type="button" class="bt s">Mostrar mais</button>
</div>
```

| Parte | Valor | De onde |
|---|---|---|
| Caixa `.tpgm` | coluna, no meio, vão `var(--space-3)` (12), respiro `var(--space-1) 0 var(--space-2)` (4 em cima, 8 embaixo) | `pecas.css:784` |
| Texto `.pg` | 13 px, `--muted-foreground`, tabular, sem quebra; o número `b` em `--foreground` peso 500 | `pecas.css:258-259`, `782` |
| Botão | o secundário (`.bt.s`: fundo `--surface`, borda `--border`, texto `--foreground`), **largura inteira e 40 de altura** | `pecas.css:107`, `784` |

## Props

Assinatura: `export function MostrarMais({ mostrando, total, nome, aoMais })` (`Tabela.jsx:71`).

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `mostrando` | número | nenhum | quantos já estão à vista; passe `Math.min(mostrar, total)` |
| `total` | número | nenhum | quantos tem o recorte; 0 não desenha nada |
| `nome` | texto | nenhum | o nome do que se conta, no número certo |
| `aoMais` | `() => void` | nenhum | o clique do botão: some 20 ao que já veio |

### Como a tela faz

```jsx
const mostrar = Number(pega('mostrar') || 20);       // o quanto já veio mora no endereço
const visiveis = linhas.slice(0, mostrar);
…
<MostrarMais mostrando={Math.min(mostrar, linhas.length)} total={linhas.length} nome="registros"
  aoMais={() => muda({ mostrar: mostrar + 20 })} />
```

(`T13-log/T13.jsx:120`, `171`, `240`)

## Os três jeitos

| Caso | O que mostra | Fonte |
|---|---|---|
| `total` 0 | nada (`return null`) | `Tabela.jsx:72` |
| tudo à vista (`mostrando >= total`) | só o total: `<b>27</b> registros`, sem botão | `Tabela.jsx:73` |
| falta | `<b>20</b> de 193 registros` e o `Mostrar mais` | `Tabela.jsx:74-79` |

## Comportamento

- **Traz mais 20 no fim da lista**: a lista cresce no lugar, e o que já estava não sai.
- **O quanto já veio vai pro endereço** (`?mostrar=40`), e volta a 20 com qualquer filtro, busca, troca de UC ou `Limpar tudo` (`mostrar: null`, `T13.jsx:158-164`). Assim, voltar do detalhe devolve a lista no mesmo ponto.
- **O Mostrar mais não empilha no histórico**: o `muda({ mostrar: mostrar + 20 })` troca o endereço no lugar (o `muda` é `replace` por padrão, `src/estado/endereco.js:13-21`); o voltar do navegador não desfaz o Mostrar mais. A página do `Rodape`, ao contrário, empilha.
- **A linha do grupo da tabela vira o título do grupo** entre os cartões (`span.mgh`: 12/16, peso 600, `--muted-foreground`, respiro `8px 4px 0`; `pecas.css:740`), com o mesmo texto e a contagem do grupo inteiro (`T08.jsx:311`, `T02.jsx:369`).
- **Quando o último toque traz tudo**, o botão sai e fica só o total.

## Os estados

| Estado | O botão |
|---|---|
| Repouso | `.bt.s`: fundo `--surface`, borda `--border` |
| Mouse em cima (só com `hover: hover`) | fundo `--surface-muted`, borda `--border-strong` (`pecas.css:809`) |
| Pressionado | fundo `--surface-muted`, borda `--border-strong` e a escala `--press-scale` (`pecas.css:810`) |
| Foco do teclado | o anel `--focus-ring`, 2 de folga (`pecas.css:815`) |

Não há desligado nem carregando: o botão só existe enquanto falta algo, e os itens vêm na hora.

## Teclado e leitor de tela

- O texto tem `aria-live="polite"`: depois do toque, o leitor anuncia `40 de 193 registros`.
- O botão é um `<button type="button">` com o rótulo `Mostrar mais`: Tab, Enter e Espaço.
- Quando o último toque traz tudo, o botão sai da página, e o foco que estava nele se perde: a peça não leva o foco pra outro lugar.

## Toque e celular

- O botão tem 40 de altura e a largura da coluna; com `pointer: coarse`, o alvo cresce 7 em cima e 7 embaixo sem mudar o desenho (`.bt::before`, `extras.css:240`), e chega a 54.
- A lista e o Mostrar mais rolam com a página (P11): uma rolagem só.

## Movimento

- O botão troca de cor em `--dur-fast` (120) e encolhe com `--press-scale` no pressionado (`app.css:54-58`).
- Os cartões novos entram juntos e no lugar, sem fila e sem animar (M6, M7).

## O texto

- Falta: o número que já veio em negrito, `de`, o total e o nome: `20 de 193 registros`, `40 de 193 registros`.
- Tudo à vista: o total e o nome: `27 registros`, `4 escalas`.
- O botão é sempre `Mostrar mais`.
- O nome concorda com o número, e a tela escolhe: `nome={linhas.length === 1 ? 'registro' : 'registros'}` (`T10-registros-de-areas/T10.jsx:259`). A Tripulações no celular usa sempre `tripulações` (`Tripulacoes.jsx:250`).
- Os números passam por `numero()`: `1.201 de 1.500`.

## Faça e não faça

**Faça**

- Use a mesma lista e a mesma ordem do computador, em cartões.
- Guarde o `mostrar` no endereço e volte a 20 a cada filtro.
- Ponha o título do grupo entre os cartões quando a tabela agrupa.

**Não faça**

- Não carregue mais sozinho no fim da rolagem: o Mostrar mais é o gesto.
- Não use o `Rodape` no celular.
- Não mostre o Mostrar mais sem dado.

## De onde vem

- Código: `06-prototipo/app/src/ds/Tabela.jsx`, linhas 70 a 80.
- CSS: `src/ds/pecas.css:107`, `257-258`, `739`, `782-784`, `808-809`; `src/ds/extras.css:240`.
- Uso: `T13-log/T13.jsx:240`, `T03-programacao-do-dia/T03.jsx:258`, `T02-rotas/T02.jsx:376`, `T04-parametros/abas.jsx:42`, `T07-controle-de-passagem/Tripulacoes.jsx:250`, `T08-gestao-de-viagens/T08.jsx:317`, `T09-violacoes-e-ocorrencias/T09.jsx:324`, `T10-registros-de-areas/T10.jsx:259`.
- Leis e decisões: P8 (abaixo de 768 a tabela vira cartão), P10 (a lista pagina de 20 em 20), P11; C-154 (o fim da lista no celular).
