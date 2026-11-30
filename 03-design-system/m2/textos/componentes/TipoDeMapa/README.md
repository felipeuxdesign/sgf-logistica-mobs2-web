O Mapa | Satélite num vidro próprio, ao lado do zoom: o alternador com o Mapa marcado e o Satélite apagado, que diz na dica que fica pra próxima versão.

`TipoDeMapa` é um export de `src/mapa/ControlesDoMapa.jsx` (linha 45). É o `Alternador` do design system (`src/ds/Campos.jsx:249`) dentro de um vidro `.gl.tipo-mapa`. As opções são `OPCOES_DO_TIPO` (`ControlesDoMapa.jsx:15`), com o texto `DEPOIS` (`:13`).

## Quando usar

- No computador e no tablet largo, em todo mapa com os controles do modelo do M2: o Replay (`<TipoDeMapa classe="t06-tipo" />`, `src/telas/T06-replay/pecas/MapaReplay.jsx:130`) e o Ao vivo (no pé, ao lado da Legenda, `src/telas/T05-ao-vivo/T05.jsx:526`).
- No celular e no tablet estreito, o mesmo alternador vai em cima da folha de Camadas (`CamadasNaFolha`, `ControlesDoMapa.jsx:95-98`), na largura toda, com o rótulo `Mapa` em cima.

## Quando não usar

- No mapa pequeno, só de ver, dentro de painel ou modal (T01 painel, T09, T10): sem tipo de mapa.
- Não use pra trocar coisa que não é a base do mapa: o que liga e desliga desenho é o `PainelDeCamadas`.

## Anatomia

```
div.gl.tipo-mapa [data-controle-do-mapa] [data-obstaculo]   ← o vidro, 2 de respiro
  div.sg.sg-desliza.com-marca [role="radiogroup"] [aria-label="Tipo de mapa"]
    span.sg-marca.anda                                      ← o fundo da opção marcada, que desliza
    button.on [role="radio"] [aria-checked="true"]   Mapa
    button.ds [role="radio"] [aria-disabled="true"]  Satélite
```

| Parte | Valor | Onde |
|---|---|---|
| Vidro | `.gl`, sólido: fundo `--glass-bg` (o `--surface`, o branco no mapa), sem desfoque (`--glass-blur` em 0), borda 1 em `--glass-brd`, raio `--radius-lg` (10), sombra `--shadow-sm` (a elevação 1 do Google); `.tipo-mapa`: `position: absolute`, `padding: 2px` | `ds/pecas.css:397`, `ds/extras.css:224`, `ds/extras.css:395` |
| Alternador dentro do vidro | sem a borda, sem o fundo e sem o respiro do `.sg` (o vidro faz esse papel) | `ds/extras.css:396` |
| Opção | 32 de altura no vidro (26 no `Alternador` de fora do mapa), 10 de respiro dos lados, 13, cor `--muted-foreground`, raio `--radius-sm` (6: o raio do vidro, 10, menos o vão de 3 dá 7, e o 6 é o token mais perto; fora do mapa, `--radius-xs`) | `ds/pecas.css:239`, `ds/extras.css:397` |
| Opção marcada | fundo `--primary-soft` (a `span.sg-marca`, com a caixa da opção: 32 e `--radius-sm`), texto `--primary`, peso 500 | `ds/pecas.css:240`, `ds/extras.css:170-172`, `ds/extras.css:397` |
| Altura total | 32 + 2 × 2 + 2 de borda = 38, a altura de todo controle por cima do mapa (C-21, C-226). A opção fica a 3 da borda de fora, o mesmo vão dos botões da barra do player e do `Alternador` de fora do mapa | |

O lugar é da tela, pela `classe`:

| Onde | Posição | Fonte |
|---|---|---|
| Replay | a 62 da direita e a 40 do pé (`--space-10`), à esquerda do zoom | `T06.css:65` |
| Ao vivo | dentro do `t05-pe` (a 62 e a 40 do pé), à direita da Legenda, com 8 entre eles | `T05.css:77-79` |

## Props

Da assinatura (`ControlesDoMapa.jsx:46`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `classe` | texto | `''` | classe a mais no vidro; é por ela que a tela posiciona |

Não há `valor` nem `aoMudar`: o tipo é sempre `mapa` (`valor="mapa"`, `aoMudar={() => {}}`, `ControlesDoMapa.jsx:49`) e o alternador vai com `colunas={false}` (cada opção na largura do texto). Na folha do celular, o mesmo alternador vai com `largura="100%"` e as colunas iguais.

## Estados

| Estado | Como fica |
|---|---|
| Mapa marcado | o fundo `--primary-soft` atrás do `Mapa`, o texto em `--primary` |
| Satélite apagado | `aria-disabled="true"` e a classe `ds`; o clique não troca; a dica `Disponível na próxima versão` |
| Hover numa opção | `.sg button:hover`, só com `hover: hover`: fundo `--surface-muted`, texto `--foreground` (`ds/pecas.css:827`); o Satélite bloqueado não acende (`.sg button[aria-disabled="true"]`, `ds/extras.css`) |
| Foco | o anel global (`:focus-visible`, `--focus-ring` a `--focus-offset`, `ds/app.css:14`); no Satélite, a dica aparece no foco visível, sem a espera |

O Satélite apagado não tem um desenho próprio no CSS: fica com a cor de opção não marcada (`--muted-foreground`). O que diz que está apagado é a dica e o `aria-disabled`.

## Teclado e leitor de tela

- O grupo é `role="radiogroup"` com `aria-label="Tipo de mapa"`; cada opção é `role="radio"` com `aria-checked`.
- O Satélite se alcança pelas setas, com `aria-disabled="true"`: o leitor diz que está indisponível, e a dica diz por quê (o foco do teclado mostra a dica, `ds/Dica.jsx:77`).
- O Tab entra no grupo pela opção marcada, o Mapa, e sai dele; as setas andam entre as opções, com a volta na ponta, e Home e End vão pras pontas (`ds/Campos.jsx:262-273`). Chegar no Satélite não marca: ele recebe o foco e mostra a dica. Enter e Espaço escolhem.
- Com o mouse, apertar o Satélite mostra a dica na hora e ela fica (`ds/Dica.jsx:80-83`, P7).

## Toque e celular

- Com `pointer: coarse`, cada opção ganha 9 de alvo em cima e embaixo (`.sg button::before`, `ds/extras.css:244`): 26 vira 44, e no vidro do mapa, 32 vira 50.
- No celular, o alternador não fica sobre o mapa: vai na folha de Camadas, na largura toda, com o rótulo `Mapa` (`span.fh`) em cima, a 6 (`.camadas-folha-tipo`, `ds/extras.css:399`).
- O toque no Satélite apagado mostra a dica (`mostraNoToque`).

## Movimento

- A marca da opção desliza em `--dur-base` com `--ease` quando a escolha muda (`.sg-marca.anda`, `ds/extras.css:173`). Como o Satélite está apagado, ela não anda.
- O fundo e a cor da opção (o hover) trocam em `--dur-fast` com `--ease` (`.sg button`, `ds/app.css:54-58`).
- A dica entra depois de `--delay-tip` (300) com o mouse parado e aparece em `--dur-fast`.

## Texto

- `Mapa` e `Satélite`, com acento e a primeira em maiúscula.
- O que fica pra depois diz `Disponível na próxima versão` (a constante `DEPOIS`, a mesma do Trânsito no `PainelDeCamadas`).
- O grupo se chama `Tipo de mapa` pro leitor de tela.

## Faça e não faça

| Faça | Não faça |
|---|---|
| Deixe a opção que ainda não existe à vista, apagada, com `Disponível na próxima versão` | Esconder o Satélite ou pôr um aviso na tela |
| Mantenha o vidro com 38 de altura, igual aos outros controles do mapa | Pôr o alternador fora do vidro em cima do mapa |
| No celular, leve o tipo pra folha de Camadas | Deixar o alternador flutuando no mapa do celular |

## De onde vem no código

- `src/mapa/ControlesDoMapa.jsx:13-15` (`DEPOIS`, `OPCOES_DO_TIPO`), `:45-52` (a peça), `:95-98` (o tipo na folha do celular).
- `src/ds/Campos.jsx:249-291` (`Alternador` e `BotaoAlternador`).
- CSS: `src/ds/pecas.css:238-241`, `:396`; `src/ds/extras.css:169-173`, `:244`, `:393-397`.
- No pacote: `M2.TipoDeMapa` (dentro do `M2.Provedor`, por causa da dica).

Leis e decisões: V7 (vidro só sobre o mapa), P7 (o apagado diz por quê), P-14 (o Satélite fica pra próxima versão), C-21 e C-226 (38 de altura, no pé ao lado do zoom).
