A linha de abas de 48 que troca o conteúdo da tela no lugar: a aba aberta em foreground, com o traço de 2 em primary que desliza até a aba nova.

`Abas` é o export padrão de `src/ds/Abas.jsx`. Ela desenha a linha, o traço e o teclado; quem troca o conteúdo é a tela.

## Quando usar

- Pra dividir uma tela em partes do mesmo assunto, uma de cada vez, logo abaixo da barra de filtros: Parâmetros (seis abas), Controle de passagem (`Consulta por ponto` e `Tripulações`), Indicadores operacionais (`Operação` e `Eventos de condução`).
- Quando trocar de parte não perde nada: a aba abre na hora, sem confirmar, e o recorte dela vai pro endereço.

## Quando não usar

- Pra duas ou três vistas da mesma coisa, dentro de um cartão ou painel: é o alternador (`Alternador`, `.sg`), como o `Paradas` e `Eventos` do histórico da viagem.
- Pra abas que dividem a largura de um painel em partes iguais (o `Por UO` e `Por rota` do Ao vivo): é a linha `.ptabs`, montada pela tela (`T05-ao-vivo/Painel.jsx:42-62`), não esta peça.
- Pra navegar entre telas: é a `Sidebar`.
- Pra passos de um assistente: são as etapas, que marcam o progresso.

## Anatomia

```
div.tabs.tabs-com-traco            ← a linha, com a borda de baixo (recebe estilo e classe)
  div.tabs-faixa.rola.so-x         ← role="tablist", a faixa que rola de lado
    button.tab(.on)                ← role="tab", uma por aba: ícone, rótulo, número
  span.tabs-traco(.anda)           ← o traço da aberta, uma peça só
  {children}                       ← o que vem depois das abas, na mesma linha
```

| Parte | Valor | Onde |
|---|---|---|
| Linha | 48 de altura, vão `--space-1` (4), respiro `0 4px`, linha de baixo de 1 em `border` | `pecas.css:246` |
| Linha nas telas | as telas passam `estilo={{ flex: '0 0 48px', padding: '1px var(--space-2) 0', background: 'var(--background)' }}` | `src/telas/T04-parametros/pecas.jsx:266`, `T07.jsx:29`, `T11.jsx:258` |
| Aba | altura da linha, respiro `0 12px`, vão 8, letra 13 peso 500, `muted-foreground`, sem quebra | `pecas.css:247`, `extras.css:162` |
| Ícone | 16, `muted-foreground`; na aberta, `primary` | `pecas.css:248`, `:250` |
| Número | `span.n`: mínimo 20 de largura, 18 de altura, respiro `0 6px`, raio `--radius-full`, fundo `surface-muted`, letra 12 peso 600 `muted-foreground`, tabular | `pecas.css:249` |
| Aba aberta | texto `foreground` | `pecas.css:250` |
| Traço | 2 de altura, `primary`, raio `2px 2px 0 0`, 1 abaixo da linha (cobre a borda), 8 pra dentro de cada lado da aba | `extras.css:166`, `Abas.jsx:19-20` |
| Faixa | `flex: 0 1 auto`, rola de lado sem barra desenhada | `extras.css:161-164`, `app.css:32` |

## Props

Da assinatura (`Abas.jsx:9`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `abas` | `[{ id, rotulo, icone?, n? }]` | obrigatória | as abas, na ordem. `icone` é um ícone Lucide de 16 antes do rótulo; `n` é o número no fim (`span.n`) |
| `valor` | texto | obrigatória | o `id` da aba aberta |
| `aoMudar` | `(id)` | obrigatória | chamado no clique e no teclado, com o `id` da aba nova |
| `rotulo` | texto | nenhum | o `aria-label` do `tablist`; as telas usam o nome da tela (`Parâmetros`, `Controle de passagem`, `Indicadores operacionais`) |
| `estilo` | objeto | nenhum | `style` da linha (`div.tabs`) |
| `classe` | texto | `''` | classes a mais na linha (`t04-abas`, `t07-abas`, `t11-abas`) |
| `idPainel` | texto | nenhum | o `id` do painel que as abas controlam: vai no `aria-controls` de cada aba |
| `children` | nós | nenhum | o que vem depois da faixa, dentro da linha: nos Parâmetros, o `Dono da aba: planejador` com o cadeado (`Lock` de 14), empurrado pro fim (`marginLeft: 'auto'`), com foco do teclado (`tabIndex=0`) e a dica `Quem responde por esta aba`, que no toque abre no toque (`T04-parametros/pecas.jsx:150-158`) |

O `rotulo` de cada aba passa por `comSiglas` (`Sigla.jsx:24`): `UC` e `UO` viram a sigla com o nome inteiro na dica e pro leitor de tela (P14).

## Como usar

```jsx
<Abas abas={ABAS} valor={aba} aoMudar={trocaAba} rotulo="Indicadores operacionais" classe="t11-abas" idPainel="t11-painel"
  estilo={{ flex: '0 0 48px', padding: '1px var(--space-2) 0', background: 'var(--background)' }} />
<div id="t11-painel" role="tabpanel" aria-labelledby={`aba-${aba}`} tabIndex={-1}>…</div>
```

É o arranjo de `T11.jsx:257-260`. O painel leva `role="tabpanel"`, o `id` que as abas citam e `aria-labelledby` com o `id` da aba aberta (`aba-<id>`).

## Estados

| Estado | Como fica | CSS |
|---|---|---|
| Repouso | texto e ícone `muted-foreground` | `pecas.css:247-248` |
| Mouse em cima (só com `hover: hover`) | texto `foreground` e um fundo `surface-muted` por trás, 4 pra dentro dos lados e 8 em cima e embaixo, raio `--radius-sm` | `pecas.css:829-830` |
| Aberta | texto `foreground`, ícone `primary`, o traço embaixo; `aria-selected="true"` e `tabIndex=0` | `pecas.css:250-251` |
| Foco do teclado | o anel `--focus-ring` pra dentro (`outline-offset: -2px`), raio `--radius-sm` | `extras.css:204` |
| Não cabe | a faixa rola de lado; a aberta fica inteira à vista, com 8 de folga (`Abas.jsx:31-37`) | |

A peça não tem aba desligada: o CSS tem `.tab.ds` (`subtle-foreground`, `pecas.css:255`), mas `Abas` não tem prop pra isso. O conteúdo que espera dado é da tela, debaixo das abas.

O traço é medido na aba aberta, já com a rolagem da faixa, e remedido quando a linha muda de tamanho (`ResizeObserver`) e quando a faixa rola (`Abas.jsx:15-29`).

## Teclado e leitor de tela

- A faixa é `role="tablist"` com o `aria-label` do `rotulo`; cada aba é `role="tab"`, `id="aba-<id>"`, `aria-selected`, `aria-controls` do painel.
- **Um Tab entra e sai da linha** (só a aberta tem `tabIndex=0`).
- **Seta pra direita e pra esquerda** andam entre as abas e **abrem a da vez** (o foco anda e a aba abre junto); da última, a seta pra direita volta à primeira, e vice-versa (`Abas.jsx:38-49`).
- **Home** e **End** vão pra primeira e pra última, abrindo.
- Enter e Espaço não fazem nada a mais: a aba com foco já está aberta.
- O `id` de cada aba é `aba-<id>`: duas linhas de abas na mesma página não podem repetir o `id` de aba.

## Toque e celular

- Não há hover no toque; a aba é o próprio alvo (48 de altura).
- A faixa rola com o dedo, sem barra desenhada (P12).
- No celular, as telas mudam só o arranjo em volta: nos Parâmetros a linha tem 45 por dentro da faixa de 48, sem a borda de baixo (`estilo={{ height: 45, padding: '1px 0 0', borderBottom: 0 }}`), com a aberta no meio e o degradê na borda que corta (`src/telas/T04-parametros/pecas.jsx:249-261`). Nos Parâmetros do computador, a borda que corta apaga com uma máscara de 40 (`T04.css:113-115`).

## Movimento

- **O traço desliza** até a aba nova em `--dur-base` (180) com `--ease`, só por `transform` (`.tabs-traco.anda`, `extras.css:167`). A transição só liga depois da primeira medida (`pronto`), pra a tela não abrir com o traço deslizando. A largura do traço troca na hora, sem transição.
- A cor da aba troca em `--dur-fast` (120) (`app.css:54-58`).
- **O conteúdo troca no lugar**, com opacidade, em `--dur-fast` (120): é a tela que faz, com a classe `cam-troca` ou a dela (`t11-troca t11-anima`). Sem deslizar de lado.
- Com reduzir movimento, as durações vão a 0.

## Texto

- O rótulo é um substantivo curto, com maiúscula só na primeira letra: `Modelos de ativo`, `Motivos`, `Janelas de atividade`, `Notificações`, `Envio de relatórios`, `Identidade e acesso`, `Consulta por ponto`, `Tripulações`, `Operação`, `Eventos de condução`.
- Os nomes dos Parâmetros saem do mock (`parametros.json`, `abas`).
- Sem verbo, sem ponto, sem número no rótulo (o número vai em `n`).

## Faça e não faça

- Faça: ponha a linha de abas abaixo da barra de filtros (a barra muda com a aba, C-145).
- Faça: guarde a aba no endereço, pra recarregar e voltar devolverem a mesma aba.
- Faça: ligue o painel pelas `idPainel` e `aria-labelledby`.
- Não faça: aba que só abre com confirmação; aba que leva pra outra tela.
- Não faça: duas linhas de abas uma dentro da outra.

## De onde vem

- `src/ds/Abas.jsx` (1-67): o traço (14-29), a aberta à vista (31-37), o teclado (38-49), o desenho (50-66).
- CSS: `pecas.css:246-257` e `:828-829`; `extras.css:160-167` e `:204`.
- Usos: `src/telas/T04-parametros/pecas.jsx:249-269`, `T07-controle-de-passagem/T07.jsx:320`, `T11-indicadores-operacionais/T11.jsx:257`.
- Leis e decisões: P12 (onde rola, a barra aparece; no toque, a do sistema), P14 (a sigla), C-67 (abas que não cabem rolam), C-145 (a barra muda com a aba); `movimento.md` (Abas); folha 08 (Navegação).
