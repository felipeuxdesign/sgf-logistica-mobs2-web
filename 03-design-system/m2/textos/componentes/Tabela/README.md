A tabela das telas de lista: o cartão com o cabeçalho que ordena, as linhas de 40 ou de 52, o grupo por UO, a caixa de marcar e a linha que abre, cortando sozinha a página de 20.

`Tabela` é o export padrão de `06-prototipo/app/src/ds/Tabela.jsx` (linhas 142 a 200). No mesmo arquivo moram o `paginar` (linha 20), o `ordenar` (linha 203), a `CaixaLinha` (linha 91), o `Rodape` e o `MostrarMais` (guias próprios). O CSS: `src/ds/pecas.css` (linhas 200 a 207, 331 a 350, 580, 709 a 711, 796, 830), `src/ds/extras.css` (linhas 121 a 142, 204 a 245, 249 a 252, 259 a 262, 268, 277 a 279) e `src/ds/app.css` (linhas 54 a 58). No pacote: `M2.Tabela`, `M2.ordenar`, `M2.paginar`, `M2.CaixaLinha`.

## Quando usar

- **Toda lista de registros com colunas**, no computador e no tablet: Rotas, Programação do dia, Parâmetros, Tripulações, Gestão de viagens, Log, as tabelas dos Indicadores, os Locais salvos, as abas de ajuste das Notificações e a tabela de modal (Envios).
- **Paginada de 20 em 20** (o padrão, `paginar` ligado) na tela de lista (P10), com o `Rodape` embaixo do cartão.
- **Inteira, sem cortar** (`paginar={false}`) na tabela de indicador, na aba de ajuste, nos Locais salvos e na tabela de modal (P10): `T11-indicadores-operacionais/Operacao.jsx:290`, `T11-indicadores-operacionais/Eventos.jsx:199`, `T04-parametros/abas.jsx:384`, `391`, `448`, `T07-controle-de-passagem/LocaisSalvos.jsx:260`, `T04-parametros/modais.jsx:676`.

## Quando não usar

- **No celular** (abaixo de 768): a tabela vira cartão (`.mcd`), com os mesmos dados e a mesma ordem, e a paginação vira o `MostrarMais` (P8). O cartão é da tela.
- **A lista presa no mapa das Áreas** (C-214) rola dentro do cartão com o cabeçalho e a linha do grupo presos, em duas tabelas com as mesmas larguras: a tela monta o `table.tbl` à mão e usa só a `CaixaLinha` (`T01-areas/pecas/ListaDasAreas.jsx:100-166`).
- **A fila das Violações e os Registros de áreas** têm tabela própria (`TabelaDaFila`, a tabela do T10), com as mesmas classes `.tbl`, e recebem a `fatia` do `paginar`.
- **Um par de valores** (rótulo e valor): é a lista de definição `.kvl` do cartão, não tabela.

## Anatomia

```html
<div class="tw">                                        o cartão
  <table class="tbl" style="table-layout: fixed" aria-label="Escalas do dia">
    <thead><tr>
      <th class="cc"><button class="ck pt" role="checkbox" aria-checked="mixed" aria-label="Marcar a página"></button></th>
      <th class="so" aria-sort="ascending">
        <button class="hc cab-ordena" aria-label="Ordenar por Rota">Rota <svg class="i14">↑</svg></button>
      </th>
      <th class="r"><span class="hc">Km previsto <span class="cab-i" tabindex="0" aria-label="…"><svg class="i14">i</svg></span></span></th>
      <th class="ca"></th>
    </tr></thead>
    <tbody>
      <tr class="grp"><td colspan="…" style="padding-left: 16px">CD Barreiro · 2 escalas</td></tr>
      <tr class="sel clicavel" tabindex="0">
        <td class="cc"><button class="ck on" role="checkbox" aria-checked="true" aria-label="Marcar 2026-09-17/R-031">✓</button></td>
        <td class="two"><b>R-031</b><small>Grande BH · norte</small></td>
        <td class="r">187,0</td>
        <td class="ca"><button class="bt g io sm" aria-label="Mais ações">⋯</button></td>
      </tr>
    </tbody>
  </table>
</div>
```

| Parte | Valor | De onde |
|---|---|---|
| Cartão `.tw` | fundo `--surface`, borda 1 `--border`, `--radius-md` (8), `overflow: hidden` | `pecas.css:332` |
| Tabela `.tbl` | largura 100%, `border-collapse: separate`, letra 13 sobre 20; `table-layout: fixed` com `fixo` (o padrão) | `pecas.css:333`; `Tabela.jsx:189` |
| Cabeçalho `th` | **36** de altura, respiro `0 12px 1px`, letra 12/16 peso 600 `--muted-foreground`, fundo `--background`, linha de baixo `--border`, sem quebra | `pecas.css:334` |
| Coluna ordenada `th.so` | texto `--foreground` | `pecas.css:337` |
| Célula `td` | **40** de altura, respiro `0 12px 1px`, linha de baixo `--border`, sem quebra; a última linha sem a linha de baixo (V8) | `pecas.css:338-339` |
| Negrito `b` | peso 600 (o código na primeira coluna: `R-014`) | `pecas.css:351` |
| Número `.r` | à direita, algarismo tabular (V6); `.tn` só o tabular | `pecas.css:340-341` |
| Duas linhas `td.two` | 52, entrelinha 18; o `small` embaixo em 12/16 `--muted-foreground` | `pecas.css:349-350` |
| Texto que quebra `td.wrap` | até duas linhas dentro dos 52, entrelinha 18 | `pecas.css:796` |
| Coluna da caixa `.cc` | 44, respiro esquerdo 16 | `pecas.css:342`, `344` |
| Coluna do ⋯ `.ca` | 48, à direita, respiro `0 8px 1px` | `pecas.css:343-344` |
| Linha do grupo `tr.grp` | 36, fundo `--background`, 12 peso 600 `--muted-foreground`, uma célula com `colSpan` de todas, a 16 da esquerda | `pecas.css:348`; `Tabela.jsx:166-168` |
| Caixa `.ck` | 16 × 16, borda 1,5 `--input`, `--radius-xs`; marcada `.on`, fundo e borda `--primary` com o `Check` de 12 (traço 2,5) em `--primary-foreground`; em parte `.pt`, fundo `--primary` com um traço de 8 × 2 | `pecas.css:201-208` |
| Seta da ordem | `ArrowUp` (crescente) ou `ArrowDown` (decrescente), 14 | `Tabela.jsx:107` |
| Ícone de ajuda `.cab-i` | `Info` de 14, focável, com a dica | `Tabela.jsx:108` |

### As duas alturas (V11, C-212)

- A linha tem 40 com uma linha de texto e 52 com duas, **e cada tabela usa uma só**: a prop `alta` põe `.l52` na tabela e toda célula fica com 52 (`pecas.css:797`). Usam `alta` as tabelas dos Parâmetros (Modelos de ativo, Janelas de atividade, Assinaturas) e, nas Notificações, os Envios e o Histórico de envios.
- A célula de duas linhas (`tdClasse: 'two'`) também dá 52 naquela linha, sem `alta`: é como a Programação do dia e o Log fazem (toda linha delas tem uma célula `two`).
- O texto que pode passar de duas linhas vai com `tdClasse: 'wrap'` e o `TextoCortado` dentro: reticências na segunda linha e o texto inteiro na dica, só quando cortou (`T13-log/T13.jsx:190`).
- O ativo em tabela vai em duas linhas: `V-014 | MOB-4C21` em cima e `VUC 3/4 - 2022` embaixo (`ativoDuasLinhas`, `src/dados/formatos.js:40-44`; P3).

## Props

Assinatura (`Tabela.jsx:142-146`):

```js
export default function Tabela({
  colunas, linhas, grupoDe, rotuloGrupo, ordem, aoOrdenar, selecao, aoSelecionar, aoAbrir, linhaClasse, alta = false,
  pagina = 1, paginar: comPagina = true, largura, classeWrap = '', rotulo, idDaLinha = (l) => l.id, refWrap, cabecalhoPreso = false, fixo = true,
  rolaDeLado = false, larguraMinima, rotuloDaCaixa,
})
```

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `colunas` | lista de colunas | nenhum | as colunas, na ordem (a tabela abaixo) |
| `linhas` | lista | nenhum | **todas** as linhas do recorte, já filtradas e ordenadas; a tabela corta a página |
| `grupoDe` | `(linha) => chave` | nenhum | agrupa: a linha do grupo entra sempre que a chave muda |
| `rotuloGrupo` | `(chave, n) => texto` | a própria chave | o texto da linha do grupo; `n` é o tamanho do grupo inteiro, de todas as páginas |
| `ordem` | `{ col, dir }` | nenhum | a coluna ordenada e o sentido, `'asc'` ou `'desc'` |
| `aoOrdenar` | `(idDaColuna) => void` | nenhum | o clique no cabeçalho que ordena |
| `selecao` | `Set` de ids | nenhum | liga a coluna das caixas, com a caixa do cabeçalho |
| `aoSelecionar` | `(id)` ou `('__pagina', idsDaPagina, estavaTudo)` | nenhum | a caixa da linha, ou a do cabeçalho |
| `aoAbrir` | `(linha) => void` | nenhum | a linha vira clicável: clique e Enter |
| `linhaClasse` | `(linha) => texto` | nenhum | classe a mais na linha (a Gestão de viagens marca a viagem aberta com `sel`, `T08.jsx:324`) |
| `alta` | booleano | `false` | a linha de 52 em toda a tabela (`.l52`) |
| `pagina` | número | `1` | a página que a tabela corta |
| `paginar` | booleano | `true` | `false` mostra todas as linhas |
| `largura` | CSS | nenhum | a largura do cartão |
| `classeWrap` | texto | `''` | classe a mais no cartão |
| `rotulo` | texto | nenhum | o `aria-label` da tabela (`Escalas do dia`, `Alterações`, `Rotas`) |
| `idDaLinha` | `(linha) => id` | `(l) => l.id` | a chave da linha e da seleção (`(r) => r.codigo` nas Rotas) |
| `refWrap` | ref | uma interna | a ref do cartão, pra a tela medir ou estilizar |
| `cabecalhoPreso` | booleano | `false` | o cabeçalho preso no topo da área que rola |
| `fixo` | booleano | `true` | `table-layout: fixed`; `false` deixa a coluna crescer com o conteúdo |
| `rolaDeLado` | booleano | `false` | a tabela rola de lado dentro do cartão, com a primeira coluna presa |
| `larguraMinima` | CSS | nenhum | a largura mínima da tabela que rola de lado (`982` nas Rotas) |
| `rotuloDaCaixa` | `(linha) => texto` | `` `Marcar ${id}` `` | o nome acessível da caixa da linha |

### A coluna

| Campo | Tipo | O que faz |
|---|---|---|
| `id` | texto | a chave da coluna; volta no `aoOrdenar` |
| `rotulo` | texto | o cabeçalho; `UC` e `UO` viram a sigla com o nome inteiro na dica e pro leitor (`comSiglas`, `src/ds/Sigla.jsx:24-33`) |
| `celula` | `(linha) => nó` | o conteúdo da célula |
| `alinha` | `'r'` | à direita e tabular, no `th` e no `td` |
| `ordena` | booleano | o cabeçalho vira o botão que ordena |
| `largura` | número ou CSS | a largura do `th` |
| `dica` e `iconeDica` | texto e ícone Lucide | o ícone de ajuda de 14 depois do rótulo, focável, com a dica |
| `hc` | booleano | põe o rótulo num `span.hc` (rótulo e ícone lado a lado, com 4 de vão) |
| `thClasse` | texto | classe a mais no `th` (`'ca'` na coluna do ⋯) |
| `tdClasse` | texto ou `(linha) => texto` | classe a mais no `td`: `'two'`, `'wrap'`, `'tn'`, `'ca'` |

A coluna do ⋯ não tem rótulo: `{ id: 'acoes', rotulo: '', thClasse: 'ca', tdClasse: 'ca', celula: (r) => <MenuDaRota r={r} … /> }` (`T02-rotas/T02.jsx:289`).

### Como a tela faz

```jsx
// T03.jsx:114-117: o recorte, já ordenado pelo grupo e pela Rota
const linhas = useMemo(() => { const f = escalasDoDia.filter(…); return ordena(f, desc); }, […]);
// T03.jsx:184: a mesma conta que a Tabela faz por dentro, pro Rodape
const pag = paginar(linhas, uo ? null : uoDaEscala, pagina);
// T03.jsx:419-425 (o Cartao): a barra de lote em cima, a tabela embaixo
<div className="ttw t03-cartao">
  {lote}
  <Tabela colunas={colunas} linhas={linhas} grupoDe={grupoDe} rotuloGrupo={(g, n) => `${nomeDaUo(g)} · ${conta(n, 'escala', 'escalas')}`}
    ordem={{ col: 'rota', dir: desc ? 'desc' : 'asc' }} aoOrdenar={aoOrdenar} selecao={selecao} aoSelecionar={aoSelecionar}
    aoAbrir={aoAbrir} pagina={pagina} rotulo="Escalas do dia" refWrap={refTw} fixo={false} cabecalhoPreso rolaDeLado={rolaDeLado} />
  {rolaDeLado && !noFim ? <span className="fade" aria-hidden="true" /> : null}
</div>
// T03.jsx:272-273: o rodapé, fora do cartão
<Rodape total={pag.total} ini={pag.ini} fim={pag.fim} pagina={pag.pagina} paginas={pag.paginas} nome="escalas"
  aoPagina={(n) => muda({ pagina: n > 1 ? n : null, ref: null, estado: null }, { empilha: true })} />
```

O `aoOrdenar` da tela é `() => mudaRecorte({ ordem: desc ? null : 'desc', pagina: null }, { desmarca: false })` (`T03.jsx:265`), e o `grupoDe` é `uo ? null : uoDaEscala` (`T03.jsx:264`).

## A página

- A `Tabela` recebe **todas** as linhas e a `pagina`, e corta sozinha a fatia de 20 com o `paginar` (`Tabela.jsx:150`). A tela chama o mesmo `paginar` pra montar o `Rodape` (guia próprio).
- A página pedida fica presa entre 1 e a última (`Tabela.jsx:23`): a página 99 de um recorte de 10 páginas mostra a 10.
- Com `paginar={false}` a tabela mostra todas as linhas, sem cortar e sem rodapé.
- **A página nova leva a área que rola pro topo**, com o cabeçalho à vista; a peça não faz isso sozinha: a tela zera o `scrollTop` quando a `pagina` muda, e não na primeira montagem (`T13.jsx:177-182`, `T03.jsx:195-197`). O `Tabela.jsx` exporta `useTopoAoPaginar(pagina, refRolagem)` (linhas 217 a 225), que faz o mesmo com `scrollTo({ top: 0 })`, mas nenhuma tela usa.

## A ordem

- A coluna com `ordena` vira `button.hc.cab-ordena` com o rótulo e a seta de 14. O nome acessível é `Ordenar por` e o rótulo por extenso: `Ordenar por Rota`, `Ordenar por Data e hora`; com sigla, `Ordenar por unidade organizacional` (`Tabela.jsx:114`, `porExtenso`).
- **A coluna ordenada**: `th.so` (texto `--foreground`), `aria-sort` `ascending` ou `descending`, a seta `ArrowUp` no crescente e `ArrowDown` no decrescente.
- **A coluna que ordena e não está ordenada**: a seta `ArrowUp` fica escondida (`.seta-livre`, opacidade 0) e aparece com o mouse em cima do cabeçalho (só com `hover: hover`) ou com o foco do teclado no botão, em `--dur-fast` (`extras.css:136-138`).
- **O clique chama `aoOrdenar(c.id)` e a tela decide o sentido**: o clique numa coluna nova ordena crescente, e o clique na coluna já ordenada inverte (`T04-parametros/T04.jsx:180-183`, os Motivos, a única tabela com mais de uma coluna que ordena). Nas tabelas com uma coluna só, cada clique inverte. A tela guarda no endereço só o que difere de como ela abre: a Programação do dia, as Rotas e a Gestão de viagens abrem em Rota crescente e guardam `ordem=desc`; o Log abre em Data e hora decrescente e guarda `ordem=asc` (`T13.jsx:118`, `255`); os Motivos abrem em Usos decrescente e guardam a coluna e o sentido (`ordem=nome-asc`).
- **Ordenar volta pra página 1** e mantém o filtro (`mudaRecorte({ ordem: …, pagina: null })`). Na Programação do dia, ordenar não desmarca (`{ desmarca: false }`, `T03.jsx:265`); filtrar desmarca.
- **Com grupo, o grupo fica na ordem do cadastro** e a ordem vale dentro dele (`ordena`, `T03-programacao-do-dia/dados.js:181-189`).

### `ordenar(linhas, ordem, valorDe)`

```js
const linhas = ordenar(filtradas, { col: 'quando', dir: asc ? 'asc' : 'desc' }, (l) => l.data_hora);
```

- `valorDe(linha, col)` recebe a linha e o `id` da coluna e devolve o valor que ordena (`T13.jsx:135`). A função ordena uma cópia: a lista que entra não muda.
- Sem `ordem.col`, devolve as linhas como vieram.
- Quando os dois valores são número, do menor pro maior; em qualquer outro caso, os dois viram texto e vão de A a Z, com `localeCompare('pt-BR', { numeric: true })` (`R-8` antes de `R-14`); a data `AAAA-MM-DD` cai no texto e fica da mais antiga pra mais nova.
- O valor nulo vai pro fim no crescente; o decrescente inverte a lista inteira, e o nulo vai pro começo (`Tabela.jsx:203-215`).

## A linha

| Estado | O que muda | De onde |
|---|---|---|
| Repouso | fundo `--surface` do cartão | `pecas.css:332` |
| Mouse em cima (só com `hover: hover`) | fundo `--surface-muted` em todas as células, menos na marcada e na do grupo; a etiqueta neutra da linha sobe pro `--border`, porque no `--surface-muted` dela sumiria | `pecas.css:831`, `extras.css:289-292` |
| Marcada (`tr.sel`) | fundo `--primary-soft`, que fica com o mouse em cima, como o cartão de opção escolhido (o `:hover` de `pecas.css:831` vem depois, com o mesmo peso, e sem a regra da marcada trocaria pelo `--surface-muted`) | `pecas.css:347`, `extras.css:280` |
| Clicável (`aoAbrir`) | `tr.clicavel`, `tabIndex=0`; o clique abre; Enter com o foco na própria linha abre | `Tabela.jsx:174-176` |
| Foco do teclado | o anel global `--focus-ring` com `--focus-offset` (`app.css:14`) | |

- **A peça não muda o cursor nem ajusta o anel da linha clicável** (`tr.clicavel` não tem estilo no ds; medido: `cursor: auto`). As telas que fazem põem no CSS delas: `cursor: pointer` (`T04.css:43`, `T07.css:175`, `T11.css:117`) e o anel pra dentro, `outline-offset: -2px` (`T04.css:44`, `T07.css:176`). A Programação do dia e a Gestão de viagens usam `aoAbrir` e não põem nenhum dos dois: lá a linha abre com o cursor de seta. (O T01, o T09 e o T10 fazem o mesmo nas tabelas próprias: `T01.css:30-32`, `T09.css:76-77`, `T10.css:53-54`.) Ao usar `aoAbrir`, ponha `cursor: pointer` e `outline-offset: -2px` na linha.
- A marcada guarda o fundo com o mouse em cima em toda tabela, também na primeira coluna presa da que rola de lado (`extras.css:280`). O T01 pede o mesmo no CSS dele (`:not(.sel)`, `T01.css:35`).
- **Enter num botão de dentro não abre a linha** (`e.target === e.currentTarget`), e o clique na caixa não abre (`stopPropagation`, `Tabela.jsx:94`). O ⋯ e o link da célula param o clique na tela deles.
- Onde a tela tem detalhe, a linha abre o detalhe (painel, tela ou modal); onde não tem, a tabela não recebe `aoAbrir` e a linha só ganha o fundo do mouse.

## O grupo

- Com `grupoDe`, a tabela abre uma linha de grupo sempre que a chave muda **dentro da página** (`Tabela.jsx:161-170`). **Ordene as linhas pelo grupo antes**: a tabela não reagrupa.
- O texto é `rotuloGrupo(chave, n)`, com `n` = o tamanho do grupo **inteiro** (`Tabela.jsx:151-154`): `CD Barreiro · 2 escalas`, `CD Contagem · 1 viagem`, `CD Barreiro · 2 rotas`. O nome da UO, ` · `, e a contagem que concorda com o número (`conta`, `src/dados/formatos.js:89`).
- **A linha do grupo não conta nos 20** da página.
- **O grupo que passa de página repete a linha dele no topo da seguinte**, com a contagem do grupo inteiro.
- A linha do grupo não é controle: não recolhe, não marca, não abre, e não muda com o mouse em cima (`extras.css:281`): acesa no `--surface-muted`, pareceria que dá pra clicar.
- As telas agrupam pela UO quando a UO está vazia (Programação do dia, Gestão de viagens, Rotas); com uma UO escolhida, a tabela fica plana (`grupoDe={uo ? undefined : …}`).

## A seleção

- Com `selecao`, a primeira coluna é a das caixas (P5: na tabela, a caixa vem antes do texto).
- **A caixa da linha** (`CaixaLinha`, `Tabela.jsx:91-98`): `button.ck`, `role="checkbox"`, `aria-checked`, o nome do `rotuloDaCaixa`; chama `aoSelecionar(id)`.
- **A caixa do cabeçalho marca a página**, não o recorte: nada (vazia), parcial (`.pt`, `aria-checked="mixed"`) ou tudo (`.on`), contando só as linhas da página. O nome é `Marcar a página`. Chama `aoSelecionar('__pagina', idsDaPagina, estado === 'tudo')` (`Tabela.jsx:192`).
- A tela responde assim (`T03.jsx:185-190`):

```js
const aoSelecionar = (id, idsPagina, tudo) => setSelecao((s) => {
  const n = new Set(s);
  if (id === '__pagina') { idsPagina.forEach((x) => (tudo ? n.delete(x) : n.add(x))); return n; }
  if (n.has(id)) n.delete(id); else n.add(id);
  return n;
});
```

- **A barra de lote é da tela**: a primeira marcada abre a barra no topo do cartão (`.bb`: 48, fundo `--primary-soft`, `pecas.css:352`), que entra em `--dur-base` e sai em `--dur-fast` (`.cam-lote`, `app.css:130-133`), com a contagem de todas as páginas (`1 selecionada`, `2 selecionadas`) e as ações do lote (`Desmarcar`, `Trocar veículo`, `Trocar funcionário`). Com a página inteira marcada e mais páginas, a barra diz `a página inteira` e oferece `Marcar as` e o total do recorte (`` `Marcar as ${total}` ``) (`T03.jsx:375-391`).
- **A marcação segue de página em página**; mudar o filtro desmarca (C-154).
- A caixa: com o mouse, borda `--muted-foreground` e fundo `--surface-muted`; a marcada não perde a cor (`extras.css:307`); foco, anel de 2 em `--primary` com 2 de folga (`pecas.css:824`); apagada `.ds`, borda `--border`.

## O cabeçalho preso e a rolagem de lado

- **`cabecalhoPreso`** (sem `rolaDeLado`): `.cab-preso`, o `th` fica `sticky` no topo da área que rola (`extras.css:142`). Quando o cartão é filho direto da área de conteúdo (`.tcont > .tw`), o cabeçalho sobe o respiro dela pra colar na borda: `top: -20px` (`calc(-1 * var(--space-5))`), e no celular `-16px` (`extras.css:143-144`). Com o cartão dentro de outra caixa, a tela põe o mesmo `top` no CSS dela (`T03.css:14`).
- **O cartão precisa de `overflow: clip`** pra o cabeçalho grudar: o `.tw` da peça é `overflow: hidden`, que faz dele a área que rola e prende o `sticky` dentro dele. As telas trocam no CSS delas (`.t13-pagina > .tw { overflow: clip; }`, `T13.css:9`; `T02.css:8`, `T03.css:12-13`, `T04.css:18`, `T07.css:162`, `T09.css:13`, `T10.css:11`). Com `pointer: coarse` a peça já faz isso (`extras.css:256`).
- **`rolaDeLado`** (P8, de 768 a 1199, quando a tabela não cabe): o cartão vira `.rola.so-x.tw-de-lado` e rola de lado; a tabela ganha a `larguraMinima`; **a primeira coluna fica presa** (`sticky`, `left: 0`), com o fundo `--surface` (a marcada, `--primary-soft`; com o mouse, `--surface-muted`) (`extras.css:155`, `257-260`).
- **Com os dois**, o cabeçalho acompanha a rolagem da página por translação e continua preso no topo (`.cab-acompanha`, `useCabecalhoQueAcompanha`, `Tabela.jsx:122-140`).
- A tela mede se a tabela cabe e só liga o `rolaDeLado` quando não cabe (`T03.jsx:399-418`). A página nunca rola de lado (P8).
- **Em cima de um detalhe, rolando dentro do cartão** (C-229): a tela passa `classeWrap` com a área que rola (`rola so-y`) e dá a altura do cartão pela conta da página (`DetalheDaViagem`, `src/telas/T08-gestao-de-viagens/pecas/Detalhe.jsx:218-319`). Rolando, o `th` fica `sticky` no topo do cartão, a linha do grupo é empurrada pela do grupo seguinte por translação (C-214), e o `scroll-padding-top` deixa a linha do foco inteira embaixo dos dois (`src/telas/T08-gestao-de-viagens/T08.css:48-53`). Sem rolar, o cartão só recorta (`overflow: clip`), e a roda do mouse em cima dele rola a página (`src/telas/T08-gestao-de-viagens/T08.css:50`).
- **Abaixo de 1440 de janela**, o respiro de lado da célula cai de 12 pra 8; a caixa e o ⋯ mantêm o deles (`extras.css:267-271`; no tablet, `pecas.css:710-712`).

## O vazio

- Sem linha, a tela não monta a `Tabela`: desenha **só o cabeçalho** (a mesma `table.tbl` com o `thead`) e o `Estado` embaixo, dentro do mesmo cartão (P6, C-56; `T08.jsx:276-281`, `296-300`; `T03.jsx` `CabecalhoVazio`; `T13.jsx:228-235`).
- Sem UC, sem data ou sem período, o `Pedido` no lugar, sem cabeçalho.
- Sem dado, sem rodapé.

## Teclado e leitor de tela

- A tabela tem o `aria-label` do `rotulo`. O cabeçalho ordenado anuncia `aria-sort`.
- Tab passa pela caixa do cabeçalho, pelos cabeçalhos que ordenam, pelo ícone de ajuda (`tabIndex=0`, com o nome da própria dica), e em cada linha pela caixa, pela linha clicável e pelos botões da célula.
- Enter ou Espaço no cabeçalho ordena (é botão); **só Enter** abre a linha clicável, e só com o foco na própria linha (`Tabela.jsx:176`): Espaço na linha não faz nada; Enter ou Espaço na caixa marca (é botão).
- A caixa é `role="checkbox"` com `aria-checked` `true`, `false` ou `mixed`.
- A sigla do cabeçalho é lida por extenso (`span.ocultar-leitor`).

## Toque e celular

- Com `pointer: coarse`, o alvo cresce sem mudar o desenho: o cabeçalho que ordena, 6 dos lados e 14 em cima e embaixo (preso, 9 em cima e 19 embaixo); a caixa, 15,5 de cada lado (47 × 47) (`extras.css:246-249`). O cartão recorta com 8 de folga (`overflow: clip; overflow-clip-margin: var(--space-2)`) pra o alvo da borda passar dele, e as células dos cantos acompanham o raio (`extras.css:256-262`).
- No toque, a dica do ícone de ajuda do cabeçalho abre com um toque e fecha no toque seguinte (`Dica.jsx:88`).
- No toque, o mouse em cima não existe: nada depende dele (a seta livre aparece no foco).
- Abaixo de 768, a tela troca a tabela por cartões.

## Movimento

- O fundo da linha troca em `--dur-fast` (120) com `--ease` (`app.css:54-58`); a caixa e a seta livre, também.
- Ordenar, filtrar e paginar trocam as linhas no lugar, sem animar (`movimento.md`, Listas e dados: 0).
- A barra de lote da tela aparece em `--dur-base` (180) e sai em `--dur-fast` (120), só opacidade.

## O texto

- O cabeçalho é substantivo curto, só a primeira palavra em maiúscula: `Rota`, `Origem`, `Início–fim`, `Locais`, `Km previsto`, `Custo previsto`, `Status`, `Data e hora`, `Usuário`, `Registro`, `Ação`, `Detalhe`, `Funcionário · auxiliar`.
- A célula sem valor leva a meia-risca `–` (U+2013), nunca travessão (C-19): todo formato devolve `–` pro nulo (`numero(null)`, `src/dados/formatos.js:10`).
- A faixa prevista leva a meia-risca sem espaço: `06:00–12:40` (`faixa`, `formatos.js:54`).
- Os números saem dos formatos: `142,0`, `R$ 411,80`, `92,0%`, com espaço que não quebra antes da unidade.
- O status é bolinha e rótulo (`.sts`, P1): `Em andamento`, `Não iniciada`, `Estourou horário`, `Concluída`.
- Pessoa: `20427 - Carla Menezes`; usuário da web, só o nome: `Thacyo Lima` (C-15). No Log, o usuário da web vai pelo e-mail, que não se repete: `thacyo.lima@logminas.com.br`, sem a rodela das iniciais (`telas/T13-log/T13.jsx`, `Quem`).

## Faça e não faça

**Faça**

- Passe todas as linhas do recorte e a página; a tabela corta.
- Ordene pelo grupo antes de agrupar.
- Use uma altura de linha só por tabela (V11).
- Ponha o número à direita (`alinha: 'r'`) e a meia-risca na célula sem valor.
- Ponha `overflow: clip` no cartão quando o cabeçalho for preso, e `cursor: pointer` com `outline-offset: -2px` na linha clicável.
- Leve a área que rola pro topo quando a página trocar.
- Deixe o cabeçalho à vista quando a lista ficar vazia.

**Não faça**

- Não deixe a página rolar de lado: a tabela larga rola dentro do cartão, com a primeira coluna presa (P8).
- Não conte a linha do grupo nos 20.
- Não abra a linha pelo clique na caixa, no ⋯ ou no link.
- Não marque "todos do filtro" pela caixa do cabeçalho: ela marca a página; o todos é da barra de lote.
- Não use travessão na célula vazia.
- Não ponha sombra no cartão (V7).

## De onde vem

- Código: `06-prototipo/app/src/ds/Tabela.jsx`, linhas 1 a 225 (a peça, as caixas, o cabeçalho, o grupo, o `ordenar`, o `paginar`, o cabeçalho que acompanha e o `useTopoAoPaginar`).
- CSS: `src/ds/pecas.css:201-208`, `331-350`, `580`, `709-711`, `795-796`, `822-823`, `830`; `src/ds/extras.css:135-156`, `219-260`, `264-267`, `274-277`, `283`, `292-294`; `src/ds/app.css:14`, `54-58`.
- Uso: `T03-programacao-do-dia/T03.jsx` (grupo, seleção, lote, rolagem de lado), `T13-log/T13.jsx` (página, ordem, cabeçalho preso, célula que corta), `T08-gestao-de-viagens/T08.jsx` (grupo, linha que abre e fica marcada, vazio com o cabeçalho), `T02-rotas/T02.jsx` (o ⋯, a coluna com ajuda, `larguraMinima`), `T04-parametros/abas.jsx` (`alta`).
- Leis e decisões: P1, P3, P5, P6, P8, P10, P11, V6, V7, V8, V10, V11; C-15, C-19, C-154, C-211, C-212, C-213, C-214, C-229.
