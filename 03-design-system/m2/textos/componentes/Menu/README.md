O menu de ações do M2: as ações de uma linha, de um painel ou da barra que não ficam à vista, numa lista de 224 que nasce do ⋯, com o destrutivo por último, depois da linha, e o que não vale apagado, dizendo o porquê.

É peça de CSS sobre o `Ancorado`: não existe componente React `Menu`. Quem chama monta o ⋯ (`button.bt.g.io.sm` com `aria-haspopup="menu"`), o `Ancorado` com `className="mn"`, `role="menu"` e `alinha="fim"`, e os itens `button.mi` com `role="menuitem"`. O CSS mora em `06-prototipo/app/src/ds/pecas.css`, linhas 140 a 149, e em `src/ds/extras.css`, linhas 127 a 130 e 299 e 300.

## Quando usar

- **O ⋯ da linha e do painel**: Áreas (`Editar área`, `Ver registros`, `Inativar`; `src/telas/T01-areas/pecas/MenuDaArea.jsx:11-39`), Rotas (`src/telas/T02-rotas/T02.jsx:109`), Programação do dia (`Editar escala`, `Ver viagem`; `src/telas/T03-programacao-do-dia/T03.jsx:331-363`), Parâmetros (`MenuDeAcoes`, `src/telas/T04-parametros/pecas.jsx:91-105`), Locais salvos e Gestão de viagens (`Corrigir km`, `Cancelar viagem`).
- **O ⋯ da barra**: as ações secundárias que não couberam, na ordem da barra (`MaisAcoes`, `src/ds/Filtros.jsx:191-206`). A primária nunca entra.
- **O menu da conta**, no pé da Sidebar, que abre em cima (`preferir="cima"`, `src/casca/Casca.jsx:86`).

## Quando não usar

- **Pra escolher um valor**: é a lista de escolha (`CampoEscolha`, `Opcoes`).
- **Pra a ação principal da área**: ela fica à vista, como botão primário, nunca no ⋯.
- **Pra filtrar**: é o `Chip`, com o popover `.pop`.
- **No celular**: o ⋯ abre a folha de baixo com os mesmos itens e os mesmos motivos (`FolhaDeBaixo`, título `Mais ações · R-031`), com itens de 48, texto 16 e ícone 20 (`src/telas/T08-gestao-de-viagens/pecas/Menu.jsx:113-135`).
- **Pra uma ação que nunca vale naquela tela**: tire o item (lei P7). Fica apagado só o que vale em outra linha ou em outro momento.

## Anatomia

```
button.bt.g.io.sm  ⋯            aria-haspopup="menu", aria-expanded, aria-label que diz de quem
div.mn  role="menu"             224, respiro 4, nasce 4 abaixo do ⋯, alinhado pela direita
  button.mi  role="menuitem"    32 de altura
    svg.i16                     o ícone, 16
    Editar área                 o rótulo, verbo e coisa
    kbd                         o motivo curto, só no item que não vale, à direita
  div.msep  role="separator"    a linha, de borda a borda
  button.mi.dng                 o destrutivo, por último
```

| Parte | Valor | De onde |
|---|---|---|
| Caixa `.mn` | 224 de largura, respiro 4 (`--space-1`), fundo `--surface`, contorno 1 em `--border`, raio `--radius-md`, sombra `--shadow-md`, coluna | `src/ds/pecas.css:140` |
| Item `.mi` | 32 de altura, vão de 10, respiro 0 8 (`--space-2`), raio `--radius-sm`, 13 px, `--foreground`; a largura toda, sem borda, texto à esquerda | `src/ds/pecas.css:141`, `src/ds/extras.css:127` |
| Ícone | `.i16`, 16 × 16, em `--muted-foreground` | `src/ds/pecas.css:142` |
| Item da vez | `.hv` (as setas) e o mouse em cima: fundo `--surface-muted` | `src/ds/pecas.css:143`, `src/ds/extras.css:128-129` |
| Destrutivo `.dng` | texto e ícone em `--destructive-fg` | `src/ds/pecas.css:144-145` |
| Apagado | `aria-disabled="true"` (e `.ds`, onde a tela põe): texto e ícone em `--subtle-foreground`, sem o fundo do mouse, cursor normal | `src/ds/pecas.css:146-147`, `src/ds/extras.css:130`, `:299-300` |
| Motivo `kbd` | à direita (`margin-left: auto`), 12 px, `--subtle-foreground` | `src/ds/pecas.css:148` |
| Separador `.msep` | 1 de `--border`, margem 4 em cima e embaixo e -4 dos lados (de borda a borda) | `src/ds/pecas.css:149` |

## Estados

| Estado | Como fica |
|---|---|
| Fechado | só o ⋯, com `aria-expanded="false"` |
| Aberto | a caixa ancorada no ⋯; o ⋯ com `aria-expanded="true"` |
| Item da vez | fundo `--surface-muted` (o mouse em cima ou as setas) |
| Item que não vale | apagado, com o motivo curto à direita e, onde há, a frase inteira na dica; o clique não faz nada |
| Destrutivo | em vermelho, depois do separador |
| O oposto | na área inativa, `Ativar` (`Power`, sem vermelho) no lugar de `Inativar` |

## O comportamento

- **Abre** no clique do ⋯ e **fecha** no segundo clique, no Esc (o foco volta pro ⋯) e no clique fora. A posição, o Esc e o clique fora são do `Ancorado`: 4 abaixo do ⋯, alinhado pela direita, e em cima quando não cabe embaixo e há mais espaço em cima.
- **Escolher fecha o menu e faz a ação.** A ação que desfaz trabalho pede a confirmação antes: `Inativar` abre o modal da folha 09 (`ConfirmaInativar`, `src/telas/T01-areas/pecas/MenuDaArea.jsx:42-55`); `Cancelar viagem`, o da exceção.
- **O destrutivo vem por último**, depois do separador, com `.dng`.
- **O que não vale fica no lugar**, apagado, com o motivo curto (`já saiu`, `sem viagem`, `ao concluir`, `concluída`) e, onde há, a frase inteira na dica (`Corrigir km espera a viagem concluir.`; `src/telas/T08-gestao-de-viagens/dados.js:211-214`). O item que nunca vale naquela tela não aparece.
- **Um menu aberto por vez.** Abrir o menu não troca a linha escolhida (o ⋯ da Gestão de viagens).

## Teclado e leitor de tela

- O ⋯ é um `button` com o `aria-label` que diz de quem (`Mais ações de A-01`, `Mais ações · R-014`), `aria-haspopup="menu"` e `aria-expanded`.
- O menu é `role="menu"` com `aria-label` (`Ações de A-01`, `Ações da viagem`); os itens, `role="menuitem"`; a linha, `role="separator"`.
- As setas pra baixo e pra cima andam entre os itens dando a volta, e Home e End vão pras pontas; Enter e espaço escolhem; Esc fecha e devolve o foco pro ⋯. Quem anda com as setas é o menu da tela, não o `Ancorado` (`MenuDaArea`, `src/telas/T01-areas/pecas/MenuDaArea.jsx:15-22`).
- O item que não vale leva `aria-disabled="true"`: continua lido, com o motivo.

## Toque e celular

- Com `pointer: coarse`, o item chega ao alvo de 44 sem mudar o desenho (`.mi::before`, `src/ds/extras.css:237-239`).
- No celular, o ⋯ da barra é o `.bt.s.io.mio` de 40 (`src/ds/Filtros.jsx:197`), e o menu vira a folha de baixo.

## Movimento

A caixa entra e sai como todo `Ancorado` (`.cam-pop`): entra de 4 acima, em `--dur-base`, e sai só apagando, em `--dur-fast` (`src/ds/app.css:68-73`). O fundo do item da vez muda em `--dur-fast` com `--ease` (`src/ds/app.css:54-59`).

## O texto

- O rótulo é verbo e coisa, sem ponto: `Editar área`, `Ver registros`, `Corrigir km`, `Cancelar viagem`. O destrutivo diz o que faz (`Inativar`), nunca um `Excluir` genérico.
- O motivo curto vai em minúsculas, em duas ou três palavras: `já saiu`, `sem viagem`, `ao concluir`. A frase inteira, com ponto, fica na dica.

## Faça e não faça

| Faça | Não faça |
|---|---|
| O destrutivo por último, depois do `.msep`, com `.dng` | `.bt.dg` dentro do menu |
| O item que não vale no lugar, apagado, com o motivo | Sumir com um item que vale em outra linha da mesma lista |
| O ⋯ com o `aria-label` que diz de quem | Um ⋯ mudo, só com o ícone |
| A ação principal à vista, fora do menu | A primária dentro do ⋯ |
| Na barra, as ações que não couberam, na ordem da barra | Reordenar as ações dentro do menu |

## Divergências conhecidas

- **O menu da viagem não usa o `Ancorado`.** O ⋯ da Gestão de viagens posiciona o menu sozinho, 6 abaixo do botão (`VAO = 6`, `src/telas/T08-gestao-de-viagens/pecas/Menu.jsx:16`), com o foco no ⋯ e o item da vez marcado por `aria-activedescendant`; os outros menus usam o `Ancorado`, 4 abaixo, com o foco nos itens. Na tela, a diferença são os 2 de distância.
- **O item do celular não é peça.** A folha de ações monta os itens de 48 com classes da tela (`.t08-folha-mi` na Gestão de viagens, `.t07-acao` no Controle de passagem, `.t11-acao` nos Indicadores operacionais).
- **O apagado tem duas marcas.** A Programação do dia, os Parâmetros e a Gestão de viagens põem `.ds` e `aria-disabled`; o `MaisAcoes` da barra põe só o `aria-disabled` (`src/ds/Filtros.jsx:212`). A cor sai igual pelas duas (`src/ds/pecas.css:146`, `src/ds/extras.css:299`).

## De onde vem

- CSS: `06-prototipo/app/src/ds/pecas.css`, linhas 140 a 149; `src/ds/extras.css`, linhas 127 a 130, 237 a 239 e 299 e 300; o movimento, `src/ds/app.css:54-59` e `:68-73`.
- A camada: `Ancorado` (`src/ds/Ancorado.jsx`).
- Uso real: `src/telas/T01-areas/pecas/MenuDaArea.jsx`, `src/telas/T03-programacao-do-dia/T03.jsx:331-363`, `src/telas/T04-parametros/pecas.jsx:91-114`, `src/telas/T08-gestao-de-viagens/pecas/Menu.jsx`, `src/ds/Filtros.jsx:191-217`, `src/casca/Casca.jsx:86-104`.
- Leis: P7 (todo controle responde ou explica), P15 (a tela não ensina tecla: o `kbd` do menu é o motivo, não um atalho).
