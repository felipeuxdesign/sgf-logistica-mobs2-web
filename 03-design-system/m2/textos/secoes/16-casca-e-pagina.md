# Casca e página

A casca é o que fica igual em todas as telas: a sidebar (ou a gaveta), a topbar e as camadas globais. A página é o que cada tela põe dentro dela: o Topo, a barra de filtros, as abas e o conteúdo que rola. Esta seção diz como montar as duas e qual modelo de tela usar. O código: `src/App.jsx`, `src/casca/Casca.jsx`, `src/casca/casca.css`, `src/casca/Logo.jsx`, `src/telas/registro.js`, `src/estado/global.jsx`, `src/estado/tema.js` e o CSS da tela em `src/ds/pecas.css` e `src/ds/app.css`.

## A moldura

`Moldura` (`src/App.jsx:51-88`) monta a tela inteira:

```
#tela.tela[.dtab | .dmob]          flex em linha, 100% × 100%, fundo background, sem rolagem
├─ Sidebar                         só no computador (faixa desk)
├─ .tmain                          coluna, ocupa o resto
│  └─ a tela da rota               Topo, barra, abas, .tcont
└─ Gaveta                          no tablet e no celular
```

O `.tela` é `position: relative`, `display: flex`, `overflow: hidden`; o `.tmain` é coluna, `flex: 1`, `min-width: 0` (`src/ds/pecas.css:677-678`). O `html`, o `body` e o `#app` têm 100% de altura, e o `body` não rola (`src/ds/app.css:4-7`).

Em volta: `EstadoGlobal` (a empresa, a UC, a gaveta, os toasts, a largura, a faixa, o toque e o usuário), `DicaHost`, a base do mapa e o `ToastHost` (`src/App.jsx:90-103`).

### As faixas

A faixa sai da largura da janela (`faixaDe`, `src/estado/global.jsx:9`), relida a cada mudança de tamanho, num quadro de pintura (`useLargura`, `:10-19`):

| Faixa | Largura | Classe no `#tela` | A casca |
|---|---|---|---|
| `desk` | 1200 ou mais | `.tela` | a sidebar fixa de 232 |
| `tab` | 768 a 1199 | `.tela.dtab` | a gaveta de 264, aberta pelo menu da topbar |
| `mob` | abaixo de 768 | `.tela.dmob` | a mesma gaveta; a topbar mais apertada |

O toque é outra coisa: `pointer: coarse`, em qualquer largura (`toque`, `src/estado/global.jsx:29`). Ele aumenta o alvo pra 44 e esconde a barra de rolagem desenhada; não muda a faixa.

### As rotas

- Cada tela tem um endereço (`src/telas/registro.js:7-21`); a `/` e qualquer endereço que não existe levam ao Ao vivo (`/ao-vivo`), guardando a busca do endereço (`src/App.jsx:74`, `:80`). A vitrine das peças mora em `/_vitrine` (`:79`).
- Cada tela carrega quando é aberta (`lazy`, `src/App.jsx:14-28`); enquanto carrega, o lugar fica vazio (`Suspense fallback={null}`).
- Trocar de tela volta a tela nova ao jeito que ela abre, com a UC de volta à primeira do mock (`src/App.jsx:56-62`).
- Uma tela que quebra não derruba a casca: a `Barreira` deixa o lugar dela vazio até trocar de endereço (`src/App.jsx:32-38`).
- O tema mora no endereço (`?tema=claro`; o escuro é o padrão, sem parâmetro). O `Ambiente` (`src/App.jsx:41-49`) aplica o tema a cada mudança do endereço: `data-tema="claro"` na raiz (`<html>`), ou sem o atributo no escuro (`aplicaTema`, `src/estado/tema.js:7-16`; os tokens do claro em `[data-tema="claro"]`, `03-design-system/tokens.css:174`). Trocar de tema desliga as transições por dois quadros de pintura (`.sem-transicao`, `src/ds/app.css:18`): a cor troca de uma vez.
- O dado não fica guardado no navegador: recarregar volta ao mock.

## A sidebar

`Sidebar({ usuarioId, aoEscolher, naGaveta = false })` (`src/casca/Casca.jsx:109-118`): `nav.sb-raiz` com `aria-label="Menu principal"`, em coluna, `surface`, a linha à direita, 232 de largura (`--sidebar-w`, `src/casca/casca.css:4-8`). De cima pra baixo: a logo, a empresa, os itens e a conta.

### A logo

- A faixa `.sb-logo`: 56 de altura (`--bar-h`), a linha embaixo, a logo no meio, com 1 de respiro em cima e à esquerda (`src/casca/casca.css:9-13`).
- A logo é o desenho da marca com as cores trocadas pelos tokens do tema: `--logo-mark` (o `mobs2`: `#aaef00` no escuro, `#4f007d` no claro) e, na logo de produto, `--logo-type` (o nome do produto embaixo da marca: `#af9bba` no escuro, `#6f5f78` no claro) (`src/casca/Logo.jsx:7-14`, `03-design-system/tokens.css:70-71`, `:229-230`). A logo relê as cores quando o endereço muda (`:20`).
- `img.sb-logo-img`, com o nome da marca no `alt` (`mobs2` no M2), 88 × 34 (`object-fit: contain`; `src/casca/casca.css:85`, `src/ds/pecas.css:689`).

### A empresa

- A faixa `.sb-emp`: respiro 14 12 6 (`src/casca/casca.css:14`).
- O rótulo `Empresa` (`.sb-rot`: 11/16, peso 600, em versal com `--eyebrow-tracking`, `muted-foreground`, 10 à esquerda, 6 acima do botão; `:15-19`).
- O botão `.sb-emp-bt`: 36 de altura (`--nav-item-h`), largura inteira, respiro 0 7 0 9, vão de 8, contorno `border`, raio `--radius-md`, `surface`; o nome em 13 peso 500 numa linha só com reticências, e o `ChevronsUpDown` de 14 em `muted-foreground` à direita. O mouse em cima pinta `surface-muted` com o contorno `border-strong` (`src/casca/casca.css:20-27`). O nome inteiro vai na dica, só com o mouse e só com a lista fechada (`src/casca/Casca.jsx:51`, `:56`). O botão leva `aria-haspopup="listbox"` e `aria-expanded`.
- O clique abre a lista de escolha única da empresa (`Opcoes`, `src/casca/Casca.jsx:59-63`), com o título `Empresa`, a busca `Buscar empresa` (a busca também acha o código, `LOGMINAS-01`), o tique na escolhida, sem rodapé, e 7 linhas e meia à vista (`max-height: 330px`), rolando por dentro (`src/casca/casca.css:87`). Na sidebar, a lista tem 280 e passa por cima do conteúdo; na gaveta, a largura do botão, alinhada nas duas beiras dele. Escolher fecha a lista.
- As empresas: `Log Minas Transportes` e as dez de exemplo do mock (`base.json`, `empresas_a_mais`). Escolher outra troca só o nome na sidebar; o dado das telas continua o da Log Minas.

### Os itens

`Itens` (`src/casca/Casca.jsx:19-40`): a área `.sb-itens.rola.so-y`, que ocupa o meio e rola por dentro quando não cabe (`src/casca/casca.css:28`). Os grupos e os itens, na ordem, com os ícones Lucide:

| Grupo | Item | Endereço | Ícone |
|---|---|---|---|
| Planejamento | Áreas | `/areas` | `Map` |
| | Rotas | `/rotas` | `Route` |
| | Programação do dia | `/programacao-do-dia` | `CalendarClock` |
| | Parâmetros | `/parametros` | `SlidersHorizontal` |
| Monitoramento | Ao vivo | `/ao-vivo` | `Radio` |
| | Replay | `/replay` | `History` |
| | Controle de passagem | `/controle-de-passagem` | `Milestone` |
| | Gestão de viagens | `/gestao-de-viagens` | `Truck` |
| | Violações e ocorrências | `/violacoes-e-ocorrencias` | `TriangleAlert` |
| | Registros de áreas | `/registros-de-areas` | `MapPinned` |
| | Indicadores operacionais | `/indicadores-operacionais` | `LayoutDashboard` |
| Análise | Relatórios | `/relatorios` | `FileChartColumn` |
| Configurações | Log | `/log` | `ScrollText` |

Fonte: `src/telas/registro.js:5-21`.

- **O título do grupo** (`.grp`, escondido do leitor de tela com `aria-hidden`): 11/16, peso 600, em versal, `letter-spacing: 0.08em`, `muted-foreground`, respiro 14 22 6 (`src/ds/pecas.css:662`). O grupo é `role="group"` com o nome no `aria-label`.
- **O item** (`button.it`): 36 de altura, a largura menos 24 (12 de margem de cada lado), respiro 0 8 0 10, vão de 10, raio `--radius-sm`, 13 px, `foreground`, o ícone de 16 em `muted-foreground`; 2 de vão entre dois itens (`src/ds/pecas.css:664-668`). O item não muda com o mouse em cima: não há estilo de `:hover` pro `.it`; só a transição de fundo em `--dur-fast`. No toque, o alvo cresce 4 em cima e embaixo, pra 44 (`src/ds/extras.css:251`).
- **O item da tela aberta** (`.it.on`, `aria-current="page"`): fundo `primary-soft`, texto e ícone `primary`, peso 500, e o traço de 2 em `primary` na beira esquerda da sidebar (12 à esquerda do item, de 8 a 8 da altura) (`src/ds/pecas.css:670-674`). Na `/`, o marcado é o Ao vivo (`src/casca/Casca.jsx:28`).
- **O clique** leva pra tela pelo endereço (`useVaiPara`) e, na gaveta, fecha a gaveta. A tela nova entra no lugar, sem transição.

### A conta

- A faixa `.sb-conta`: 68 de altura, a linha em cima, respiro 9 12 0 (`src/casca/casca.css:29-32`).
- O botão `.sb-conta-bt` (48 de altura, largura inteira, respiro 0 8 0 10, vão de 10, raio `--radius-sm`, sem fundo; `:33-45`): o avatar `.av` com as iniciais, o nome (13/18, peso 500, uma linha com reticências) e o papel (12/16, `muted-foreground`, até duas linhas), um em cima do outro com 1 entre eles, e o `ChevronUp` em `muted-foreground`. Com o menu aberto ou o mouse em cima, o fundo fica `surface-muted`. `aria-haspopup="menu"`, `aria-expanded` e o `aria-label` `Conta de Thacyo Lima: preferências e sair`.
- O usuário do mock é `Thacyo Lima`, `TL`, `Gestor de operação` (`base.json`, `usuario_logado`).

O menu da conta (`Conta`, `src/casca/Casca.jsx:69-107`) é um `Ancorado` `.mn.menu-conta` com `role="menu"` e `aria-label` `Conta`, que abre pra cima, ancorado no botão (`preferir="cima"`), com 216 de largura (na gaveta, a do botão), respiro 12 e vão de 12 entre os grupos; cada grupo tem o rótulo `.fh` e o controle, com 6 entre eles (`src/casca/casca.css:49-50`). Ao abrir, o foco vai pro primeiro botão (`Escuro`):

1. **Tema**: o rótulo `Tema` e o alternador `.sg` de duas colunas (`role="radiogroup"`, `aria-label` `Tema`) com `Escuro` (`Moon` de 14) e `Claro` (`Sun` de 14). Trocar muda o endereço (`?tema=claro`, ou sem o parâmetro no escuro) e vale na hora; o menu fica aberto.
2. **Idioma**: o alternador de três colunas (`aria-label` `Idioma`): `PT` marcado; `EN` e `ES` apagados (`.ds`, `aria-disabled`), com a dica `Disponível na próxima versão`.
3. O separador (de borda a borda do menu) e `Sair da conta` (`button.mi`, `role="menuitem"`, `LogOut`), que recomeça o protótipo do zero (`window.location.assign('/')`).

O menu da conta não anda com as setas: o Tab passa pelos botões.

## A gaveta

Abaixo de 1200, a sidebar some e vira a gaveta (`Gaveta`, `src/casca/Casca.jsx:120-142`; C-25):

- a mesma `Sidebar`, com `naGaveta`, em 264 de largura, por cima do conteúdo, presa à esquerda, de cima a baixo, com a sombra `--shadow-lg`, sem a linha da direita (`src/casca/casca.css:52-55`);
- o véu (`--veil`) atrás; o X `Fechar o menu` (`.gaveta-x`: 44 × 44, `--touch`, no canto de cima à direita, a 6 px, raio `--radius-sm`, sem fundo, `foreground`; com o mouse, `surface-muted`; `:56-60`, `:80`);
- abre pelo menu da topbar; fecham o X, o véu, o Esc e o clique num item;
- entra da borda da esquerda em `--dur-slow` (220 ms) e volta em `--dur-base` (180 ms);
- é `role="dialog"`, `aria-modal`, `aria-label` `Menu principal`; não prende o foco nem o devolve ao fechar (seção das camadas).

## A topbar

`Topo({ titulo, children })` (`src/casca/Casca.jsx:144-156`): `header.topo`, 56 de altura (`--bar-h`) com a linha embaixo, `surface`, vão de 12, respiro 1 20 0 (`src/casca/casca.css:63-79`).

| Faixa | O que tem |
|---|---|
| Computador | o nome da tela, `h2`, em `--text-titulo-pagina` (20/28, peso 600, `letter-spacing: -0.01em`), numa linha, com reticências |
| Tablet | antes do nome, o botão do menu (`.topo-menu`: `Menu` de 20, 44 × 44, raio `--radius-sm`, `aria-label` `Abrir menu`; com o mouse, `surface-muted`); o respiro da esquerda cai pra 8 e o vão pra 8 |
| Celular | o menu a 4 da borda, o nome em `--text-titulo-secao` (16/24, peso 600) ocupando o resto, 12 à direita |

- O título é o nome do item da sidebar, sem mais nada (`Áreas`, `Programação do dia`, `Indicadores operacionais`). A UC não fica na topbar: ela abre a barra de filtros (C-144). O título não é controle.
- `children` entra à direita, depois do espaçador `.topo-esp` (que no celular não cresce, pra o título levar a sobra). Nenhuma tela usa `children`.
- **A tela de detalhe no celular** troca o menu pelo voltar (C-30): a tela monta o próprio `header.topo`, com o `ChevronLeft` de 20 no botão `.topo-menu` e o nome do objeto no título, sem estado: `{rota} · {data curta}` na Gestão de viagens (`aria-label` `Voltar para Gestão de viagens`, `TopoDaViagem`, `src/telas/T08-gestao-de-viagens/T08.jsx:88-94`, `:350`) e `{código} · {nome}` nas Áreas (`A-01 · {nome}`, `aria-label` `Voltar para Áreas`, `src/telas/T01-areas/pecas/PainelDaArea.jsx:138-143`). O voltar leva de volta à lista.

## A página

Toda tela monta, dentro do `.tmain`, de cima pra baixo:

1. **`Topo`**, 56.
2. **A barra de filtros**, `Toolbar` (`src/ds/Filtros.jsx:231`), 56, classe padrão `ytb tb` (`.ytb`: respiro 1 20 0, vão de 8, `background`, o contorno de dentro em `border`; `src/ds/pecas.css:564`): a busca, a UC e os recortes à esquerda, as ações à direita. A barra mede a própria largura e decide sozinha o que vai pro Mais filtros; nenhuma tela monta a barra de filtros à mão. No celular, vira a barra `.mtb`. A regra inteira está na seção dos filtros.
3. **As abas**, quando a tela tem (`Abas`, `.tabs`: 48 de altura, a linha embaixo, respiro 0 4, vão de 4; `src/ds/pecas.css:246`): a barra vem antes das abas e muda com elas (C-145).
4. **O conteúdo**, `.tcont`: a única área que rola.

```jsx
<>
  <Topo titulo="Log" />
  <Toolbar rotulo="Log: filtros e ações" filtros={filtros} aoMudar={aoMudar} aoLimparTudo={limpaTudo} acoes={acoes} />
  <div ref={rolagem} className="tcont rola so-y com-respiro t13-pagina" tabIndex={-1}>
    {conteudo}
  </div>
</>
```

(o Log, `src/telas/T13-log/T13.jsx:261-267`)

### O conteúdo `.tcont`

| | Computador e tablet | Celular | Fonte |
|---|---|---|---|
| Respiro | 20 (`--space-5`) | 16 em cima e embaixo, 12 dos lados | `src/ds/pecas.css:679`, `:712` |
| Vão entre blocos | 16 (`--space-4`) | 8 (`--space-2`) | idem |
| Arranjo | coluna, `flex: 1`, `min-height: 0`; os filhos não encolhem | idem | `:678-679`, `:713` |

O `tabIndex={-1}` deixa a área receber o foco quando a tela leva a pessoa pra ela. O `ref` serve pra voltar ao topo ao paginar (`useTopoAoPaginar`, `src/ds/Tabela.jsx:218-225`: a troca de página rola a área pro topo, menos na primeira pintura).

### A classe `.rola`: uma rolagem por área

Toda área que rola leva `.rola` (`src/ds/app.css:20-51`; C-211), e nenhuma outra rola (a página da peça, com a barra desenhada, é a `BarraDeRolagem`):

| Classe | O que faz |
|---|---|
| `.rola` | `overflow: auto` e `overscroll-behavior: contain` (a rolagem não passa pra área de trás) |
| `.rola.so-y` | só na vertical |
| `.rola.so-x` | só na horizontal |
| `.rola.com-respiro` | `scrollbar-gutter: stable`: o lugar da barra fica reservado, e o conteúdo não pula quando ela aparece |

A barra, com mouse: trilho de 12 (`--space-3`), transparente; o polegar de 8, a 2 da borda (a borda transparente de 2), raio cheio, mínimo de 32 (`--space-8`), na cor `--input`, e `muted-foreground` com o mouse em cima ou arrastando, em `--dur-fast`. Onde o navegador não tem a barra desenhável, vale a do sistema com a cor `--input` (`:28-30`). A barra aparece sempre que a área não cabe e some quando tudo está à vista (lei P12). No toque (`pointer: coarse`), nenhuma barra desenhada: a do sistema aparece no gesto (`:48-51`).

As regras:

- A página rola com o Topo, a barra, as abas e o cabeçalho da tabela presos (lei P11). O `.tela` e o `body` nunca rolam.
- Painel ao lado do mapa, modal, painel lateral, folha e lista de escolha rolam por dentro, com o título e o rodapé presos.
- Nunca uma rolagem dentro da outra na mesma direção.
- A página não rola pro lado (lei P8). No tablet, a tabela larga rola de lado dentro do cartão, com a 1ª coluna presa.
- Com uma camada que cobre aberta, a página de trás para de rolar (`#tela[data-com-modal]`).

## Os modelos de tela

As 13 telas usam seis modelos de página, e a criação em passos usa o assistente, que é um modal. Escolha pelo trabalho que a tela faz.

### 1. Lista com filtros (a tela de lista)

Pra achar um registro, comparar e voltar pra ele. É o modelo mais comum.

- **Telas**: Rotas, Programação do dia, Parâmetros (por aba), Gestão de viagens, Violações e ocorrências, Registros de áreas, Controle de passagem (aba Tripulações).
- **Montagem**: `Topo`, `Toolbar`, as abas se houver, e o `.tcont.rola.so-y.com-respiro` com, quando a tela tem, os números do dia em cartões e o gráfico, e depois a `Tabela` e o `Rodape` da paginação.
- **Regras**: a tabela abre paginada de 20 em 20 (`POR_PAGINA`, `src/ds/Tabela.jsx:17`; lei P10), com a faixa, o total e as páginas embaixo; trocar de página leva a lista pro topo e mantém filtro, ordem e marcação. Nas Rotas, na Programação do dia e na Gestão de viagens, a tabela agrupa pela UO enquanto a UO do filtro está vazia (`src/telas/T02-rotas/T02.jsx:266`, `src/telas/T03-programacao-do-dia/T03.jsx:184`, `src/telas/T08-gestao-de-viagens/T08.jsx:137`, `:147`). Sem a UC (ou a data, ou o período que a tela pede), o pedido do filtro que falta ocupa o lugar do conteúdo (`Pedido`, `src/ds/Estados.jsx:28-31`: `Escolha a unidade de controle`, `Escolha a data`, `Escolha o período`). No tablet, a tabela larga rola dentro do cartão. No celular, cada linha vira cartão (`.mcd`) e o rodapé vira o `Mostrar mais`, de 20 em 20.
- **O detalhe**: abre no modal da linha (Violações, Registros de áreas, a escala da Programação) ou embaixo da lista, na mesma página (a viagem da Gestão de viagens).
- **A lista com o detalhe embaixo cabe na janela** (C-229): no computador, a lista e o detalhe dividem a altura numa conta só (`DetalheDaViagem`, `src/telas/T08-gestao-de-viagens/pecas/Detalhe.jsx:218-319`). Com lugar, a lista fica inteira e o detalhe leva o resto até o pé da página, com 470 no mínimo. Quando a lista não cabe com o detalhe em 470, ela rola dentro do cartão dela, em cima, com o cabeçalho e a linha do grupo presos e o grupo seguinte empurrando o anterior (`src/telas/T08-gestao-de-viagens/T08.css:44-55`), e o detalhe fica com 470, sem a página rolar. Quando nem o cabeçalho, o primeiro grupo e três linhas cabem, a lista fica inteira, o detalhe volta ao tamanho do desenho e a página rola. A linha escolhida e o foco do teclado ficam à vista abaixo do cabeçalho e do grupo, e trocar de página leva a lista pro topo. Em cada arranjo, só uma coisa rola (P11): a lista ou a página. No tablet e no celular, a lista fica inteira e a página rola.
- **No celular, o Planejamento é consulta** (C-27): Áreas, Rotas e Programação do dia mostram os cartões, sem o botão de criar; a escala abre em tela cheia, só de leitura; e o que fica no computador mostra a linha `.dsk` com o `Monitor` (`Criar, importar e editar rotas ficam no computador`, `src/telas/T02-rotas/T02.jsx:262-265`) ou o quadro do aviso no lugar do momento (`src/telas/T02-rotas/T02.jsx:47-57`).

### 2. Mapa em cima, lista embaixo

Pra ver onde as coisas estão e trabalhar a lista delas.

- **Tela**: Áreas.
- **Montagem**: `Topo`, `Toolbar` e o `.tcont.rola.so-y` com o mapa em cima e a lista embaixo (`src/telas/T01-areas/T01.jsx:320-326`). A lista não pagina: rola dentro do cartão dela, com o cabeçalho e a linha do grupo presos (C-214).
- **O detalhe**: no computador, o painel de 400 ao lado, que empurra a lista (`.cam-empurra`); no tablet, o `PainelLateral` por cima, com o véu; no celular, a tela cheia com o voltar.
- **A mesma coisa marcada nos dois**: a área escolhida na lista fica marcada no mapa, e o contrário.

### 3. Mapa com painel ao lado

Pra acompanhar ou consultar no mapa. O mapa ocupa a altura que sobra, e o painel rola por dentro.

| Tela | O painel | A barra |
|---|---|---|
| Ao vivo | 320, à esquerda (`src/telas/T05-ao-vivo/T05.css:6`), com a UC, a busca e as abas Por UO e Por rota antes da lista (C-145) | sem `Toolbar` |
| Replay | 336, à direita, com a linha à esquerda (`src/telas/T06-replay/T06.css:16`), com três seções (rota, ativo com o período, ativos selecionados) no fundo do painel, separadas pela linha, sem cartão solto (`src/telas/T06-replay/T06.css:19`); a barra do player em cima do mapa | `Toolbar` só com a UC (`rotulo` `Replay: UC`, `src/telas/T06-replay/T06.jsx:466`) |
| Controle de passagem, aba Consulta por ponto | 320, à esquerda (`src/telas/T07-controle-de-passagem/T07.css:31`), com a consulta em cima, as passagens embaixo e o `Limpar` e o `Aplicar` presos no pé | a barra da consulta (`BarraDaConsulta`; no celular, a `Toolbar` com a UC), antes das abas (`src/telas/T07-controle-de-passagem/T07.jsx:327-330`) |

- **Montagem**: `Topo`, a barra (ou não), e o `.tcont` sem respiro, em linha, sem vão, com o painel e o mapa (`src/telas/T05-ao-vivo/T05.jsx:594-601`).
- **No celular**: o mapa em cima e o painel numa folha de baixo, com a alça; o que se escolhe no mapa sobe como folha por cima (C-132: uma folha por vez).
- A consulta é consulta, não filtro: nada roda antes do `Aplicar`.

### 4. Painel de indicadores

Pra ler de longe como o dia está indo.

- **Tela**: Indicadores operacionais, com as abas Operação e Eventos de condução.
- **Montagem**: `Topo`, `Toolbar` (muda com a aba), `Abas` (48, respiro 1 8 0, `background`) e o `.tcont.rola.so-y.com-respiro` com `role="tabpanel"`, com os cartões de número numa grade e, embaixo, os gráficos e as tabelas (`src/telas/T11-indicadores-operacionais/T11.jsx:252-266`).
- **Regras**: no computador, os cartões da Operação dividem a largura na proporção `272fr` e quatro de `208fr`, crescendo juntos, até 2288 de largura; os do Eventos de condução, cinco iguais, até 2288; no tablet, três por linha; no celular, dois por linha, com o primeiro na largura inteira e o vão de 8 (`src/telas/T11-indicadores-operacionais/T11.css:56-61`). A tabela de indicador mostra tudo e rola, sem paginar.

### 5. Catálogo de relatórios

Pra escolher o que exportar.

- **Tela**: Relatórios.
- **Montagem**: `Topo`, `Toolbar` e o `.tcont.rola.so-y.com-respiro` com a grade de cartões, `repeat(auto-fill, minmax(min(280px, 100%), 1fr))`; no celular, mínimo de 320 (`src/telas/T12-relatorios/T12.css:19-20`). A sobra de largura vira mais um cartão na linha, nunca cartão esticado.
- **Regras**: os 13 relatórios na ordem do trabalho; a grade não pagina. O cartão inteiro abre o modal `md` de exportar, só com os filtros daquele relatório e o limite de período no subtítulo. A busca olha o nome e o que o relatório entrega.

### 6. Log

Pra saber quem fez o quê, quando e onde.

- **Tela**: Log.
- **Montagem**: a de lista com filtros (modelo 1), só de leitura: sem ação na linha além de abrir o detalhe, que mostra o campo, o antes riscado e o depois em destaque.
- **Regras**: abre em ontem e hoje, a mais recente em cima; pagina de 20; o cabeçalho da tabela fica preso no topo da página que rola (`cabecalhoPreso`, `src/telas/T13-log/T13.jsx:254-255`). O `Exportar` abre o modal de exportação com o recorte da tela.

### 7. O assistente

Pra criar ou editar um objeto com várias partes. Não é uma página: é o `Modal` `lg` (1040) por cima da tela de lista que o abriu (Áreas, Rotas), com as etapas presas em cima, o corpo que troca no lugar e o rodapé com `Cancelar`, `Voltar` e `Continuar` (ou o salvar do fim). Fechar com alteração pergunta antes. A regra inteira está na seção de formulários.

## Qual modelo usar

| A pessoa precisa | Modelo |
|---|---|
| Achar, comparar e tratar registros | 1. Lista com filtros |
| Ver onde as coisas estão e editar a lista delas | 2. Mapa em cima, lista embaixo |
| Acompanhar ao vivo, rever um período ou consultar um ponto | 3. Mapa com painel ao lado |
| Ler o desempenho do dia ou do período | 4. Painel de indicadores |
| Tirar um arquivo | 5. Catálogo de relatórios |
| Auditar alterações | 6. Log |
| Criar ou editar algo em passos | 7. Assistente (modal) |

## O que fazer e o que não fazer

| Faça | Não faça |
|---|---|
| O título da topbar com o nome do item da sidebar | Pôr a UC, filtro ou ação na topbar |
| A barra de filtros pela `Toolbar`, com a lista de filtros da tela | Montar a barra à mão, ou esconder filtro sem o Mais filtros |
| Uma área `.rola` por região, com `so-y` ou `so-x` | `overflow: auto` solto, ou duas rolagens na mesma direção |
| `com-respiro` na página que rola | Conteúdo que pula quando a barra aparece |
| O detalhe no celular como tela cheia com o voltar no lugar do menu | O menu e o voltar juntos na topbar |
| O aviso `.dsk` do que fica no computador | Botão morto, ou o controle que some sem explicar |
| A troca de tela sem transição | Animar a entrada da tela |
