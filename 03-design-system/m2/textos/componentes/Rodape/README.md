O rodapé da paginação: embaixo do cartão da tabela, a faixa e o total à esquerda (`1–20 de 193 registros`) e, à direita, a seta de antes, os sete lugares dos números e a seta de depois, de 20 em 20, sem seletor.

`Rodape` mora em `06-prototipo/app/src/ds/Tabela.jsx` (linhas 49 a 68), com a `Seta` (linhas 38 a 47), os `lugares` (linhas 30 a 36), o `paginar` (linhas 19 a 28) e `POR_PAGINA = 20` (linha 17). O CSS: `src/ds/pecas.css` (linhas 257 e 258, 780 a 794, 840) e `src/ds/extras.css` (linhas 214, 264 e 265). No pacote: `M2.Rodape` e `M2.paginar`.

## Quando usar

- **Em toda tabela de tela de lista, no computador e no tablet** (P10, C-154): Rotas, Programação do dia, Parâmetros (Modelos de ativo, Motivos, Janelas de atividade, Envio de relatórios), Tripulações, Gestão de viagens, Violações e ocorrências, Registros de áreas e Log.
- Também na grade de cartões fora do celular, quando a tela troca a tabela por cartões numa janela estreita (o Log com menos de 900 de largura útil, fora do celular, `T13-log/T13.jsx:184-188`, `241-249`).

## Quando não usar

- **No celular** (abaixo de 768): a paginação é o `MostrarMais`.
- **Na lista que mostra tudo e rola** (P10): a lista presa no mapa das Áreas, as tabelas dos Indicadores, as abas de ajuste dos Parâmetros (Listas de destinatários, Histórico de envios, Envios, Identidade e acesso), os Locais salvos, os painéis do Ao vivo e do Replay, a tabela de modal. Essas tabelas recebem `paginar={false}` e não têm rodapé.
- **Sem dado**: o `Rodape` some sozinho com `total` 0; o estado ocupa o lugar.
- **A Gestão de viagens** só mostra o rodapé com mais de uma página (`pag.paginas > 1 ? <Rodape … /> : null`, `T08-gestao-de-viagens/T08.jsx:330`): logo embaixo vem o detalhe da viagem, e o total já está no resumo do dia e nos grupos.

## Anatomia

```html
<div class="tpg" role="navigation" aria-label="Paginação">
  <span class="pg" aria-live="polite"><b>1–20</b> de 193 registros</span>
  <span class="pga pgc">
    <button class="bt g sm io pgv ds" aria-label="Página anterior" aria-disabled="true">‹</button>
    <span class="pgs">
      <button class="bt g sm pgn on" aria-current="page" aria-label="Página 1, a atual">1</button>
      <button class="bt g sm pgn" aria-label="Página 2">2</button>
      …
      <span class="pgr" aria-hidden="true">…</span>
      <button class="bt g sm pgn" aria-label="Página 10">10</button>
    </span>
    <button class="bt g sm io pgv" aria-label="Próxima página">›</button>
  </span>
</div>
```

| Parte | Valor | De onde |
|---|---|---|
| Rodapé `.tpg` | flex, `justify-content: space-between`, vão `var(--space-3)` (12), **32 de altura**, sem fundo e sem borda; contêiner de largura (`container-type: inline-size`) | `pecas.css:781`, `extras.css:294` |
| Lugar | embaixo do cartão da tabela, **fora dele**, a 16: o vão da área de conteúdo (`.tcont`, `gap: var(--space-4)`) | C-154; `T13.jsx:254-256` |
| Texto `.pg` | 13 px, `--muted-foreground`, algarismo tabular, sem quebra; a faixa `b` em `--foreground` peso 500 | `pecas.css:258-259`, `782` |
| Navegação `.pga.pgc` | flex, vão `var(--space-1)` (4) entre as setas e os números | `pecas.css:782`, `794` |
| Números `.pgs` | flex, vão 4 | `pecas.css:786` |
| Número `.bt.g.sm.pgn` | 28 de altura, no mínimo 28 de largura, respiro `0 var(--space-2)`, no meio, tabular, `--muted-foreground` | `pecas.css:787-788` |
| Número atual `.pgn.on` | fundo `--primary-soft`, texto `--primary`, peso 600 | `pecas.css:789` |
| Reticências `.pgr` | 20 de largura no mínimo, no meio, `--muted-foreground`, fora do leitor de tela | `pecas.css:790` |
| Seta `.bt.g.sm.io.pgv` | 28 × 28, fantasma, `ChevronLeft` e `ChevronRight` de 16, `--muted-foreground` | `pecas.css:130`, `791`; `Tabela.jsx:44` |
| Seta apagada `.pgv.ds` | `--subtle-foreground`, fundo transparente, `aria-disabled="true"` | `pecas.css:120`, `793` |

## Props

Assinatura: `export function Rodape({ total, ini, fim, pagina, paginas, nome, aoPagina })` (`Tabela.jsx:50`). Todos vêm do `paginar`, menos o `nome` e o `aoPagina`.

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `total` | número | nenhum | quantas linhas tem o recorte inteiro; 0 não desenha nada |
| `ini` | número | nenhum | a primeira linha da página, contando de 1 |
| `fim` | número | nenhum | a última linha da página |
| `pagina` | número | nenhum | a página atual |
| `paginas` | número | nenhum | quantas páginas; 1 mostra só o total |
| `nome` | texto | nenhum | o nome do que se conta, já no número certo (`registros`; `tripulação` ou `tripulações`) |
| `aoPagina` | `(n) => void` | nenhum | chamada com a página pedida, pelo número ou pela seta |

### `paginar(linhas, grupoDe, pagina, porPagina = 20)`

```js
const pag = paginar(linhas, null, pagina);
// 193 linhas na página 10: { total: 193, paginas: 10, pagina: 10, fatia: [13 linhas], contagem: {}, ini: 181, fim: 193 }
<Rodape total={pag.total} ini={pag.ini} fim={pag.fim} pagina={pag.pagina} paginas={pag.paginas} nome="registros"
  aoPagina={(n) => muda({ pagina: n > 1 ? n : null }, { empilha: true })} />
```

- `paginas` é `ceil(total / 20)`, no mínimo 1; a `pagina` pedida fica presa entre 1 e `paginas` (a 99 de 10 vira a 10).
- `ini` e `fim` contam de 1; sem linha, os dois são 0.
- Com `grupoDe`, `contagem` traz o tamanho de cada grupo inteiro (a `Tabela` usa no rótulo do grupo).
- Passe a mesma `pagina` pra `Tabela`: ela corta a fatia sozinha.

### `lugares(atual, total)`: os sete lugares

Até 7 páginas, todas. Com mais, sempre 7 lugares, pra o rodapé não mudar de largura: a primeira, a última e as vizinhas da atual, com reticências (`Tabela.jsx:31-36`).

| Atual | Total | Lugares |
|---|---|---|
| 1 | 3 | `1 2 3` |
| 4 | 7 | `1 2 3 4 5 6 7` |
| 1 a 4 | 10 | `1 2 3 4 5 … 10` |
| 5 | 10 | `1 … 4 5 6 … 10` |
| 6 | 10 | `1 … 5 6 7 … 10` |
| 7 a 10 | 10 | `1 … 6 7 8 9 10` |

`lugares` é export do `Tabela.jsx`, mas não está no pacote: o `Rodape` chama sozinho.

## Os três jeitos

| Caso | O que mostra | Exemplo real |
|---|---|---|
| `total` 0 | nada (`return null`) | o estado ocupa o lugar |
| uma página | `div.tpg` só com o total, sem botão e sem `role` | `4 escalas` (a Programação do dia em 17/09) |
| mais de uma | a faixa, o total, as setas e os números | `1–20 de 193 registros` (o Log de 90 dias) |

(`Tabela.jsx:51-53`)

## Os estados

| Estado | Número | Seta |
|---|---|---|
| Repouso | `--muted-foreground`, sem fundo | `--muted-foreground`, sem fundo |
| Mouse em cima (só com `hover: hover`) | fundo `--surface-muted`, texto `--foreground` | `--foreground` e fundo `--surface-muted` (`pecas.css:811`, `840`) |
| Pressionado | fundo `--surface-muted` e a escala `--press-scale` | igual, só na seta viva (`:not([aria-disabled="true"])`, `pecas.css:812`) |
| Foco do teclado | o anel `--focus-ring` (2 em `--primary`), 2 de folga | igual |
| Atual | fundo `--primary-soft`, texto `--primary`, peso 600, `aria-current="page"` | não tem |
| Apagada (o lado que acabou) | não tem | `--subtle-foreground`, `aria-disabled="true"`, a dica do porquê; o clique não faz nada |

- **Na primeira página, a seta de antes apaga**, com a dica `Esta é a primeira página`; **na última, a de depois**, com `Esta é a última página` (P7). A seta viva tem a dica do próprio nome: `Página anterior`, `Próxima página` (`Tabela.jsx:39-40`).
- **O clique do mouse na seta apagada abre a dica na hora e ela fica**: o clique é a pergunta "por quê?" (`Dica.jsx:80-83`). No toque, um toque na apagada abre a dica, e o toque seguinte fecha (`Dica.jsx:85-89`).
- **Com o mouse em cima, a seta apagada também acende**: o `:hover` do fantasma vem depois do `.ds` no CSS e ganha (`pecas.css:811` e `840` contra `120` e `793`). É o que o código faz (medido: texto `--foreground` e fundo `--surface-muted`); a folha desenha a apagada sempre em `--subtle-foreground`.
- Não existe carregando no rodapé: as linhas trocam no lugar.

## Comportamento

- **De 20 em 20, sem seletor** de linhas por página, em todo tamanho (P10, C-154).
- **A página vai pro endereço** (`?pagina=3`); a página 1 não aparece no endereço (`n > 1 ? n : null`). Trocar de página **empilha** no histórico (`{ empilha: true }`): o voltar do navegador volta pra página de antes (`T13.jsx:256`, `T03.jsx:272-273`).
- **Filtrar, buscar e ordenar voltam pra página 1** (`pagina: null`). Filtrar e buscar voltam também o `mostrar` do celular pra 20 (`T13.jsx:161-162`); o clique no cabeçalho que ordena só tira a página (`T13.jsx:255`, `T03.jsx:265`, `T02.jsx:384`), menos nos Motivos, que tiram os dois (`T04.jsx:183`).
- **Trocar de página não desmarca**: a página muda pelo `muda` do endereço, e não pelo `mudaRecorte` que desmarca (`T03.jsx:108`, `273`).
- **Trocar de página mantém filtro, ordem e marcação** e leva a área que rola pro topo, com o cabeçalho à vista; a primeira montagem não rola. As telas fazem com `rolagem.current.scrollTop = 0` quando a `pagina` muda (`T13.jsx:178-182`, `T03.jsx:195-197`); o `Tabela.jsx` exporta `useTopoAoPaginar(pagina, refRolagem)`, que faz o mesmo (linhas 217 a 225).
- **O rodapé apertado**: com 400 ou menos de largura no lugar dele, os números somem e ficam as setas e o texto (`@container (max-width: 400px) { .tpg .pgs { display: none; } }`, `extras.css:295`). A conta é pela largura do rodapé, não da janela.
- **No tablet**, o rodapé fica fora da rolagem de lado da tabela.

## Teclado e leitor de tela

- O rodapé é `role="navigation"` com o nome `Paginação`.
- A faixa (`.pg`) tem `aria-live="polite"`: o leitor anuncia `21–40 de 193 registros` quando a página troca. Com uma página só, o total não tem `aria-live` nem `role` (`Tabela.jsx:52`).
- Cada número é um botão com o nome `Página 3`; o atual, `Página 3, a atual`, com `aria-current="page"`. As reticências ficam fora do leitor (`aria-hidden`).
- As setas: `Página anterior` e `Próxima página`; a apagada continua focável e anuncia `aria-disabled`.
- Tab passa por cada seta e cada número; Enter e Espaço acionam. No foco do teclado, a dica abre na hora (`Dica.jsx:77`).

## Toque e celular

- Com `pointer: coarse`, o número e a seta crescem pra 46 × 46 de alvo sem mudar o desenho (`.bt.sm::before` 9 em cima e embaixo, `.bt.sm.io::before, .bt.sm.pgn::before` 9 dos lados; `extras.css:241-243`).
- Abaixo de 768 o rodapé dá lugar ao `MostrarMais`.

## Movimento

- O número e a seta trocam de cor e fundo em `--dur-fast` (120) com `--ease` (`app.css:54-58`, `.pgn`, `.pgv`).
- Paginar troca as linhas no lugar, sem animar (`movimento.md`, Ordenar, filtrar e paginar: 0).
- A dica entra depois de `--delay-tip` (300) e aparece em `--dur-fast`.

## O texto

- **A faixa**: o primeiro e o último da página com a meia-risca sem espaço (`1–20`), em negrito; depois `de`, o total e o nome. `1–20 de 193 registros`, `181–193 de 193 registros`, `21–27 de 27 registros`.
- **O milhar com ponto**: os números passam por `numero()` (`src/dados/formatos.js:10`): `1.201–1.220 de 1.500 registros`.
- **Uma página**: só o total e o nome: `4 escalas`, `8 alertas`, `1 tripulação`.
- **O nome concorda com o número**: a tela escolhe (`pag.total === 1 ? 'tripulação' : 'tripulações'`, `Tripulacoes.jsx:257`; `nomeTotal`, `T02.jsx:302`). Os nomes: `rota`/`rotas`, `escalas`, `linhas`, `motivos`, `janelas`, `assinaturas`, `tripulação`/`tripulações`, `viagens`, `alerta`/`alertas`, `registro`/`registros`.
- As dicas: `Página anterior`, `Próxima página`, `Esta é a primeira página`, `Esta é a última página`.

## Faça e não faça

**Faça**

- Ponha o rodapé fora do cartão, a 16 dele.
- Tire os números do `paginar` e passe a mesma página pra `Tabela`.
- Guarde a página no endereço e empilhe a troca no histórico.
- Volte pra página 1 a cada filtro, busca e ordem; leve a lista pro topo a cada troca de página.

**Não faça**

- Não ponha seletor de linhas por página.
- Não mostre o rodapé sem dado nem com o pedido do filtro que falta.
- Não esconda a seta do lado que acabou: ela apaga e explica.
- Não ponha o rodapé dentro do cartão nem dentro da rolagem de lado.

## De onde vem

- Código: `06-prototipo/app/src/ds/Tabela.jsx`, linhas 17 a 68 e 217 a 225.
- CSS: `src/ds/pecas.css:120`, `130`, `257-258`, `780-794`, `810-811`, `840`; `src/ds/app.css:54-58`; `src/ds/extras.css:241-243`, `279-280`.
- Uso: `T13-log/T13.jsx:245-256`, `T03-programacao-do-dia/T03.jsx:272`, `T02-rotas/T02.jsx:386`, `T04-parametros/abas.jsx:42-43`, `T07-controle-de-passagem/Tripulacoes.jsx:257`, `T08-gestao-de-viagens/T08.jsx:330`, `T09-violacoes-e-ocorrencias/T09.jsx:335`, `T10-registros-de-areas/T10.jsx:266`.
- Leis e decisões: P7 (o bloqueado explica), P10 (a lista pagina de 20 em 20); C-154 (o rodapé fora do cartão, de 20 em 20, a marcação entre páginas), C-213 (a seta de cada lado).
