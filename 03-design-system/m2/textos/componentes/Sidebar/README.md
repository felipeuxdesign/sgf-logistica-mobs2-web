A coluna de navegação do computador: a logo, a empresa, as 13 telas em quatro seções e a conta no rodapé, em 232 de largura.

`Sidebar` é um export de `src/casca/Casca.jsx` (linha 109). É a mesma peça na coluna fixa do computador e dentro da `Gaveta` do tablet e do celular (com `naGaveta`).

## Quando usar

- Como a navegação principal do sistema, à esquerda de toda tela, na faixa `desk` (a partir de 1200): `App.jsx:69` desenha `<Sidebar usuarioId={usuarioId} />` antes da área da tela.
- Abaixo de 1200, dentro da `Gaveta` (o guia `Gaveta`), nunca fixa.

## Quando não usar

- Pra navegar dentro de uma tela: são as `Abas`.
- Pra filtrar: a empresa da sidebar troca o contexto da conta, não é filtro de lista (e a UC mora na barra de cada tela).
- Pra ações da tela: elas moram na `Toolbar`.

## Anatomia

```
nav.sb-raiz  aria-label="Menu principal"
  div.sb-logo        ← a logo (no M2, a marca mobs2), 56 de altura
  div.sb-emp         ← Empresa: o rótulo e o seletor
  div.sb-itens       ← as seções e os itens; rola por dentro
    div[role=group]  ← uma por seção: .grp e os button.it
  div.sb-conta       ← a conta: avatar, nome, papel e o menu
```

| Parte | Valor | Onde |
|---|---|---|
| Coluna | `--sidebar-w` (232) de largura, `flex: 0 0 232px`, fundo `surface`, linha da direita de 1 em `border`, coluna flex | `casca.css:4-8` |
| Logo | `--bar-h` (56) de altura, centrada, linha de baixo em `border`, respiro `1px 0 0 1px`; a imagem (`img.sb-logo-img`, com o nome da marca no `alt`) com 88 por 34, `object-fit: contain` | `casca.css:9-13`, `:85`, `pecas.css:689` |
| Empresa | respiro `14px 12px 6px`; o rótulo `Empresa` em 11/16, peso 600, caixa alta, `--eyebrow-tracking` (0,08em), `muted-foreground`, 10 de recuo e 6 até o campo | `casca.css:14-19` |
| Seletor da empresa | `--nav-item-h` (36) de altura, respiro `0 7px 0 9px`, borda `border`, raio `--radius-md`, fundo `surface`; o nome em 13 peso 500 com reticências; `ChevronsUpDown` de 14 em `muted-foreground` | `casca.css:20-27` |
| Título da seção | `.grp`: respiro `14px 22px 6px`, 11/16, peso 600, 0,08em, caixa alta, `muted-foreground` | `pecas.css:661-662` |
| Item | `.it`: 36 de altura, largura `100% - 24`, margem `0 12px`, respiro `0 8px 0 10px`, raio `--radius-sm`, vão 10, letra 13 `foreground`; 2 entre os itens; ícone de 16 em `muted-foreground` | `pecas.css:663-668` |
| Item da tela aberta | `.it.on`: fundo `primary-soft`, texto e ícone `primary`, peso 500, e o traço de 2 em `primary` na beira da coluna (12 pra fora do item, 8 de folga em cima e embaixo) | `pecas.css:669-674` |
| Lista dos itens | `flex: 1`, rola na vertical por dentro (`.rola.so-y`) | `casca.css:28` |
| Conta | 68 de altura, respiro `9px 12px 0`, linha de cima em `border` | `casca.css:29-32` |
| Botão da conta | 48 de altura, vão 10, respiro `0 8px 0 10px`, raio `--radius-sm`, transparente; aberto ou com o mouse, `surface-muted` | `casca.css:33-38` |
| Avatar | `.av`: 32, redondo, fundo `primary-soft`, letra `primary-soft-fg` 12 peso 600 (as iniciais) | `pecas.css:675-676` |
| Nome e papel | o nome em 13/18 peso 500, uma linha com reticências; o papel em 12/16 `muted-foreground`, até duas linhas; `ChevronUp` de 16 em `muted-foreground` | `casca.css:39-45` |

O CSS dos títulos, dos itens e do avatar vale só dentro de `nav` (`pecas.css:661-676`: cada regra vem com `nav` na linha de cima, o que faz o seletor `nav .grp`, `nav .it`, `nav .av`).

## Os itens

As 13 telas, na ordem e nas seções de `src/telas/registro.js` (C-36), cada uma com o ícone Lucide do dicionário:

| Seção | Itens (ícone) |
|---|---|
| Planejamento | Áreas (`Map`), Rotas (`Route`), Programação do dia (`CalendarClock`), Parâmetros (`SlidersHorizontal`) |
| Monitoramento | Ao vivo (`Radio`), Replay (`History`), Controle de passagem (`Milestone`), Gestão de viagens (`Truck`), Violações e ocorrências (`TriangleAlert`), Registros de áreas (`MapPinned`), Indicadores operacionais (`LayoutDashboard`) |
| Análise | Relatórios (`FileChartColumn`) |
| Configurações | Log (`ScrollText`) |

- O item marca quando o endereço é o caminho dele; no `/`, marca o Ao vivo (`Casca.jsx:28`), que é a tela de abertura.
- O clique leva pro caminho da tela com `useVaiPara` (`endereco.js:29-38`), que leva junto só os parâmetros do protótipo (`tema`, `movimento`, `aviso`, `moldura`, `palco`, `formato`, `l`, `a`), e não o recorte da tela de antes. Trocar de tela volta a UC pra primeira do cadastro e limpa as UCs e UOs de exemplo (`App.jsx:54-62`).

## Props

Da assinatura (`Casca.jsx:109`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `usuarioId` | texto | o `usuario_logado` do mock (`thacyo-lima`) | quem aparece na conta. O `App` passa `bruno-oliveira` no caso do planejador na aba do administrador (T04-09) |
| `aoEscolher` | função | nenhum | chamada depois do clique num item; a `Gaveta` passa o fechar |
| `naGaveta` | booleano | `false` | a lista da Empresa e o menu da conta ficam com a largura do botão, em vez de 280 e 216 |

A peça lê o endereço (`useLocation`) e o estado global (`useGlobal`: a `empresa`): fica dentro do roteador e do `EstadoGlobal` (no pacote, `M2.Provedor`).

## A Empresa

- O rótulo `Empresa` e o botão com o nome da empresa (`aria-haspopup="listbox"`, `aria-expanded`).
- Abre a lista de escolha única (`Opcoes`) num `Ancorado` `pop sb-emp-pop`: 280 na sidebar, por cima do conteúdo; na gaveta, a largura do campo, alinhada nas duas beiras dele (`Casca.jsx:59`).
- A lista tem o título `Empresa`, a busca `Buscar empresa` (que também procura pelo código, `LOGMINAS-01`), o tique na escolhida e nenhum rodapé (`semRodape`); mostra 7 linhas e meia e rola por dentro (`.sb-emp-pop .pb { max-height: 330px }`, `casca.css:87`).
- As opções: a `Log Minas Transportes` e as 10 de exemplo (`base.json`, `empresas_a_mais`: `Transvale Cargas`, `Rota Sul Distribuição`, `Expresso Serra Azul`, `Minas Frio Logística`, `Cerrado Log`, `Vale do Aço Entregas`, `Tropeiro Transportes`, `Uai Cargo`, `Mantiqueira Distribuidora`, `Horizonte Frota e Serviços`).
- **Escolher outra troca só o nome na sidebar**; o dado das telas continua o da Log Minas (`EstadoGlobal`, `empresa`).
- A dica do botão é o nome inteiro, só com o mouse em cima e só com a lista fechada (`Casca.jsx:51`), pra o nome cortado com reticências se ler.

## A conta e o menu da conta

- O botão: o avatar com as iniciais (`TL`), o nome (`Thacyo Lima`), o papel (`Gestor de operação`) e a seta pra cima. `aria-label`: `Conta de Thacyo Lima: preferências e sair`; `aria-haspopup="menu"`.
- O menu (`Ancorado` `mn menu-conta`, `role="menu"`, `rotulo="Conta"`) **abre pra cima** (`preferir="cima"`), com 216 de largura na sidebar e a do botão na gaveta; respiro e vão de 12 (`casca.css:49-50`).
- Dentro, de cima pra baixo (`Casca.jsx:87-103`):
  1. `Tema`: o alternador `.sg` em duas colunas iguais, `Escuro` (`Moon`) e `Claro` (`Sun`), `role="radiogroup"`. Troca o parâmetro `tema` do endereço (sem ele, escuro).
  2. `Idioma`: `PT` marcado; `EN` e `ES` apagados (`aria-disabled`), com a dica `Disponível na próxima versão` (P7).
  3. A linha `.msep` e o item `Sair da conta` (`LogOut`), que recomeça o protótipo do zero (`window.location.assign('/')`).

## Estados

| Parte | Estado | Como fica |
|---|---|---|
| Item | repouso | transparente, texto `foreground`, ícone `muted-foreground` |
| Item | tela aberta | `.on` e `aria-current="page"` (tabela de Anatomia) |
| Item | foco do teclado | o anel global `--focus-ring` (2 em `primary`) com `--focus-offset` (2) (`app.css:14`) |
| Item | mouse em cima | o código não tem hover no item: ele não muda com o mouse |
| Seletor da empresa | mouse em cima | `surface-muted` e borda `border-strong` (`casca.css:25`) |
| Seletor da empresa | aberto | `aria-expanded="true"`; a lista por cima |
| Botão da conta | mouse em cima ou aberto | `surface-muted` (`casca.css:37-38`) |

A sidebar não tem estado de carregando, vazio nem erro: os itens são fixos e vêm do registro das telas.

## Teclado e leitor de tela

- `nav` com `aria-label="Menu principal"`. Cada seção é um `role="group"` com o nome da seção; o título visível (`.grp`) fica `aria-hidden`, pra não ler duas vezes.
- Tab passa pela Empresa, por cada item, pela conta. Os itens são botões: Enter e Espaço abrem a tela.
- O item da tela aberta tem `aria-current="page"`.
- A lista da Empresa e o menu da conta fecham no Esc, no clique fora e no próprio botão, e o foco volta pro botão (`Ancorado.jsx:59-69`).

## Toque

- Com `pointer: coarse`, o item cresce 4 em cima e embaixo pro alvo de 44 (`extras.css:251`), sem mudar o desenho.
- No toque, a sidebar fica na gaveta (o tablet e o celular estão abaixo de 1200).

## Movimento

- O item marca em `--dur-fast` (120): fundo e cor (`app.css:54-58`, e a transição do próprio `.it`, `pecas.css:664`). A tela nova entra no lugar, sem transição (`movimento.md`, Trocar de tela).
- A lista da Empresa e o menu da conta entram em `--dur-base` (180) andando 4 na direção em que abrem (o menu, de baixo pra cima) e saem em `--dur-fast`, só apagando (`.cam-pop`).

## Texto

- Os nomes das telas, com maiúscula só na primeira letra: `Programação do dia`, `Violações e ocorrências`, `Indicadores operacionais`.
- As seções em caixa alta pelo CSS; no código, `Planejamento`, `Monitoramento`, `Análise`, `Configurações`.
- A conta: o nome e o papel do mock (`base.json`, `usuarios`: `Thacyo Lima`, `Gestor de operação`; `Bruno Oliveira`, `Planejador`).
- O menu: `Tema`, `Escuro`, `Claro`, `Idioma`, `PT`, `EN`, `ES`, `Sair da conta`.

## Faça e não faça

- Faça: tire a ordem e as seções do registro das telas, nunca da sidebar.
- Faça: marque a tela aberta com `.on` e `aria-current="page"`.
- Não faça: um 14º item sem seção; ícone fora do dicionário (Lucide, traço 1,75).
- Não faça: nota de protótipo, marcador ou bolinha de "tela pronta" na sidebar (P9).
- Não faça: a sidebar fixa abaixo de 1200: lá ela é gaveta.

## De onde vem

- `src/casca/Casca.jsx`: `Itens` (19-40), `Empresa` (46-66), `Conta` (69-107), `Sidebar` (109-118); `src/casca/Logo.jsx` (a logo: o SVG da marca vem com as cores do escuro, `#AAEF00` e `#AF9BBA`, e o código troca as duas pelos tokens `--logo-mark` e `--logo-type` do tema da vez, relidos quando o endereço muda; no pacote, `M2.Logo`).
- `src/telas/registro.js` (as telas e as seções), `src/estado/endereco.js` (`useVaiPara`), `src/dados/opcoes.js` (`EMPRESAS`).
- CSS: `src/casca/casca.css:1-50` e `:85-87`; `pecas.css:661-676`.
- Leis e decisões: P7, P9, C-36 (as seções), C-69 (a casca); folhas 04 e 05; `09-interacao/filtros.md` (A Empresa da sidebar).
