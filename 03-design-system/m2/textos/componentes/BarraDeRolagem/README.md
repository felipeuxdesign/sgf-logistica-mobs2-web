A barra de rolagem do M2: a do navegador, pintada, na área que anda. Toda área que rola leva a classe `.rola`, uma rolagem por área, e com mouse a barra aparece onde a coisa anda: fina, sem setas e sem trilho pintado.

É peça só de CSS: não existe componente React. A área que rola escreve `className="rola so-y"` (ou `so-x`) e o navegador desenha a barra com o CSS de `06-prototipo/app/src/ds/app.css`, linhas 20 a 51. As decisões são a C-211 (a barra própria e uma rolagem por área) e a C-216 (o conteúdo fica a pelo menos 4 do trilho); as leis, a P8 (a página não rola de lado), a P11 (uma rolagem por área) e a P12 (onde rola, a barra aparece).

## Quando usar

- **Em toda área que rola, e só nela**: a área de conteúdo da tela (`.tcont`, embaixo do Topo e da barra de filtros), o painel ao lado do mapa, o corpo do modal, da folha de baixo e do painel lateral, a lista de escolha, a lista dos itens da Sidebar e a lista que rola dentro do cartão (a das Áreas, e a lista com o detalhe embaixo quando não cabe com ele).
- **`.so-y`** quando só a vertical anda (quase sempre); **`.so-x`** quando só a horizontal anda: a tabela larga no tablet, que rola dentro do cartão com a 1ª coluna presa (`.tw.tw-de-lado`).
- **`.com-respiro`** quando o conteúdo não pode mudar de largura no instante em que a barra aparece: a área de conteúdo das telas (`.tcont.rola.so-y.com-respiro`, no Log, na Programação do dia, na Gestão de viagens e nas outras) e a coluna da Consulta por ponto (`src/telas/T07-controle-de-passagem/Consulta.jsx:336`). O corpo do detalhe das Violações e dos Registros de áreas guarda o mesmo lugar com o `scrollbar-gutter: stable` direto no `.mdb` (`src/telas/T09-violacoes-e-ocorrencias/T09.css:100`, `src/telas/T10-registros-de-areas/T10.css:73`).

## Quando não usar

- **Uma área que rola dentro de outra na mesma direção** (P11): a página rola, ou a peça rola; as duas, nunca.
- **No `body` e no `.tela`**: nunca rolam (`body { overflow: hidden; }`, `src/ds/app.css:6`). Quem rola é a área de conteúdo.
- **Uma barra de script**, uma peça que imita a barra: a roda, o arrasto, o teclado, o toque e o leitor de tela ficam os do navegador (C-211: SAP, Elastic, Radix e Grafana pintam a do navegador).
- **Na faixa das abas**: ela rola de lado sem barra desenhada (`.tabs-faixa.rola`, `src/ds/extras.css:163-164`); quem avisa que tem mais é a aba cortada.
- **Pra a página rolar de lado** (P8): o que é largo rola dentro do cartão dele.

## Anatomia

```
┌─ área que rola (.rola.so-y) ─────────────────┬──┐
│ conteúdo, a 4 ou mais do trilho              │▐▌│ ← o polegar: 8 de largura, a 2 da borda, mínimo de 32
│                                              │▐▌│
│                                              │  │ ← o trilho: 12, transparente, sem setas
└──────────────────────────────────────────────┴──┘
```

| Parte | Valor | De onde |
|---|---|---|
| Área | `overflow: auto`; `overscroll-behavior: contain`: no fim da lista, a roda não passa a rolar a área de trás | `src/ds/app.css:22-25` |
| Trilho | 12 (`--space-3`) de largura na vertical e de altura na horizontal, transparente, sem setas | `src/ds/app.css:34-35` |
| Polegar | 8 de largura: a borda transparente de 2 com `background-clip: padding-box`; raio `--radius-full`; mínimo de 32 (`--space-8`) nos dois sentidos | `src/ds/app.css:36-44` |
| Cor | `--input` no repouso; `--muted-foreground` com o mouse em cima e no arrasto, em `--dur-fast` com `--ease` | `src/ds/app.css:42-45` |
| Canto | transparente, onde as duas barras se encontram | `src/ds/app.css:46` |
| Sem o `::-webkit-scrollbar` (o Firefox) | `scrollbar-width: auto` e `scrollbar-color: var(--input) transparent`: a barra do sistema, na cor do M2 | `src/ds/app.css:28-30` |
| Toque (`pointer: coarse`) | nenhuma barra desenhada: `scrollbar-width: none` e o `::-webkit-scrollbar` escondido | `src/ds/app.css:48-51` |

No Chromium e no Safari, a barra é a do `::-webkit-scrollbar`, e o `scrollbar-color` não entra: ele desligaria o pseudo-elemento e voltaria à barra de 15 do sistema (o comentário em `src/ds/app.css:26-27`).

## As classes

| Classe | O que faz | De onde |
|---|---|---|
| `.rola` | rola nos dois sentidos, com a barra do M2 | `src/ds/app.css:22-25` |
| `.rola.so-y` | só na vertical (`overflow-x: hidden`) | `src/ds/app.css:31` |
| `.rola.so-x` | só na horizontal (`overflow-y: hidden`) | `src/ds/app.css:32` |
| `.rola.com-respiro` | `scrollbar-gutter: stable`: o lugar do trilho fica guardado, e o conteúdo não pula quando a barra aparece | `src/ds/app.css:33` |

## Onde a barra fica

- **No que anda** (C-211): na borda da janela quando a página inteira rola (o Log, os Indicadores operacionais, os Parâmetros); dentro da peça quando só ela rola (a lista das Áreas, o painel ao lado do mapa, a coluna da sequência das Rotas, a lista de escolha, o corpo do modal).
- **O trilho tem a altura do que rola**: começa embaixo do que fica preso em cima. Na página, o Topo e a barra de filtros ficam fora da área que rola. Na lista das Áreas, o cabeçalho é uma tabela fora da área que rola, e as linhas rolam numa tabela por grupo, com as mesmas larguras (`src/telas/T01-areas/pecas/ListaDasAreas.jsx:144`; C-214). Na lista com o detalhe embaixo, o cabeçalho fica preso dentro da área que rola, e o trilho começa embaixo dele, com a faixa do cabeçalho pintada no fundo da barra (`src/telas/T08-gestao-de-viagens/T08.css:54-55`; C-229).
- **Aparece quando não cabe e some quando tudo está à vista** (P12). A barra é o sinal de que tem mais.
- **O conteúdo fica a pelo menos 4 do trilho** (C-216): a área que rola tem 16 ou mais de respiro à direita, e a barra ocupa os 12 de fora. Na página com mouse, o respiro da direita é 8 e o trilho fica nos 12 de fora (`src/telas/T02-rotas/T02.css:5`); no toque, sem barra, o respiro volta a 20 (12 no celular; `:7`).
- **Com uma camada que cobre aberta** (o modal, o painel lateral, a folha), a página de trás para de rolar, e a barra dela fica como estava, por baixo do véu (`#tela[data-com-modal]`, `src/ds/extras.css:113-115`). A lista que abre por cima do modal rola, com a barra.

## Estados

| Estado | Como fica |
|---|---|
| Tudo à vista | sem barra; com `.com-respiro`, o lugar do trilho fica guardado e vazio |
| Repouso | o polegar em `--input` |
| Mouse em cima ou arrastando | o polegar em `--muted-foreground`, em `--dur-fast` |
| Página de trás com camada aberta | a área não rola; a barra fica parada por baixo do véu |
| Toque | nenhuma barra desenhada; a do sistema aparece no gesto |

## Teclado e leitor de tela

- A rolagem é a do navegador: a roda, o arrasto do polegar, o clique no trilho e, com a área em foco, as setas, o Page Up e o Page Down, o Home e o End e a barra de espaço.
- A área de conteúdo da tela leva `tabIndex={-1}`: recebe o foco quando a tela leva a pessoa pra ela, sem entrar na ordem do Tab. A troca de página da tabela rola a área pro topo (`useTopoAoPaginar`, `src/ds/Tabela.jsx:217-224`).
- A barra não é um controle à parte: o leitor de tela anda pelo conteúdo, e o que entra em foco rola pra vista sozinho.

## Toque e celular

- Com `pointer: coarse` (o tablet e o celular de dedo, em qualquer largura), nenhuma barra desenhada: a do sistema aparece no gesto e some sozinha.
- Quem avisa que tem mais é o corte: a linha do pé fica cortada pela borda da área (P12).

## Movimento

Só a cor do polegar muda, em `--dur-fast` com `--ease` (`src/ds/app.css:43`). A rolagem não ganha animação própria: é a do navegador e a do sistema.

## Faça e não faça

| Faça | Não faça |
|---|---|
| Uma `.rola` por área, na peça que anda | Rolar a página e a peça de dentro na mesma direção |
| O cabeçalho e o que fica preso fora da área que rola, pra o trilho começar embaixo deles | Pôr o trilho ao lado do cabeçalho preso |
| `.com-respiro` onde a largura do conteúdo não pode pular | Deixar a coluna da direita mudar de largura quando a lista passa a rolar |
| 16 ou mais de respiro à direita do conteúdo que rola | Encostar o texto no polegar |
| A tabela larga rolar de lado dentro do cartão, com a 1ª coluna presa | A página rolar de lado |

## De onde vem

- CSS: `06-prototipo/app/src/ds/app.css`, linhas 20 a 51 (a área e a barra); a trava com camada aberta, `src/ds/extras.css:113-115`; a faixa das abas sem barra, `src/ds/extras.css:163-164`; a tabela que rola de lado, `src/ds/extras.css:154-155` e `257-260`.
- Uso real: a área de conteúdo das telas (`.tcont.rola.so-y.com-respiro`, por exemplo `src/telas/T13-log/T13.jsx:264`), a lista das Áreas (`src/telas/T01-areas/pecas/ListaDasAreas.jsx:163`), os itens da Sidebar (`src/casca/Casca.jsx:23`), o corpo do modal (`.mdb.rola.so-y`), da folha (`.shb.rola.so-y`) e da lista de escolha (`.pb.rola.so-y`).
- Decisões e leis: C-211, C-214, C-216, C-229; P8, P11 e P12.
