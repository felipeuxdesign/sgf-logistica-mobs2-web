O botão de vidro por cima do mapa: um quadrado de 38 com o ícone de 16 no meio e a dica com o nome. É a Tela cheia, o Camadas e o Painel do CD, em todo mapa que tem esses botões.

`BotaoDoMapa` é um export de `src/mapa/ControlesDoMapa.jsx` (linha 81). É uma peça só pro Ao vivo e pro Replay, com o mesmo hover e o mesmo alvo de toque (C-228). O desenho é o dos botões do Google Maps e do Apple Maps: um ícone só, sem texto, no mesmo vidro do zoom.

## Quando usar

- Pra uma ação do mapa que não é da câmera: crescer o mapa (`Tela cheia`), abrir as camadas no celular (`Camadas`), abrir o painel da UO (`Painel do CD`).
- Com `aceso`, quando o botão abre uma coisa que fica aberta ao lado dele (o cartão Camadas, o Painel do CD): o ícone e a borda ficam na cor de ação enquanto ela está aberta.

| Tela | Botão | Fonte |
|---|---|---|
| Ao vivo | `Camadas` no celular, `Painel do CD` no canto de cima | `T05.jsx:517`, `:538` |
| Replay | `Tela cheia` (e `Sair da tela cheia`) no canto de cima; `Camadas` na coluna do compacto | `MapaReplay.jsx:112`, `:121` |

## Quando não usar

- Pro zoom e pro Centralizar: o Mais, o Menos e a mira são o `ZoomDoMapa`, numa caixa só.
- Pra trocar Mapa e Satélite: é o `TipoDeMapa`.
- Pra uma ação da tela (filtrar, exportar, abrir um modal): o mapa só leva o que é do mapa (V7).
- Pra um botão com texto: no mapa, o nome mora na dica.

## Anatomia

```
button.gl.bt-mapa[.on] [aria-label=rotulo] [aria-expanded] [aria-haspopup] [data-controle-do-mapa] [data-obstaculo]
  Icone 16
```

| Parte | Valor | Onde |
|---|---|---|
| Vidro `.gl` | sólido: fundo `--glass-bg` (o `--surface`, o branco no mapa), sem desfoque (`--glass-blur` em 0), borda 1 em `--glass-brd`, raio `--radius-lg` (10), sombra `--shadow-sm` (a elevação 1 do Google) | `ds/pecas.css:397`, `ds/extras.css:224` |
| Botão `.bt-mapa` | 38 por 38, como todo controle por cima do mapa (C-21); ícone de 16 no meio, cor `--foreground`; `cursor: pointer` | `ds/extras.css:228` |
| Aceso `.on` | o ícone e a borda em `--primary` | `ds/extras.css:229` |
| Hover | fundo `--surface-muted`, o mesmo do zoom, só com `hover: hover` e fora do aceso | `ds/extras.css:230` |
| Toque | com `pointer: coarse`, 4 de alvo a mais de cada lado: 38 vira 46 | `ds/extras.css:231` |

O mapa é uma ilha clara nos dois temas: o botão usa os tokens do claro, e o aceso é o roxo `--primary` do claro também no tema escuro.

O lugar não é da peça: cada tela posiciona pela `classe` (ou pelo `estilo`). A peça é `position: relative`; a tela troca pra `absolute` (`T05.css:73`, `T06.css:63`), ou deixa no fluxo dentro de uma coluna (`T06.css:128`).

## Props

Da assinatura (`ControlesDoMapa.jsx:81`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `icone` | componente do Lucide | obrigatório | o ícone de 16 |
| `rotulo` | texto | obrigatório | o `aria-label` e a dica |
| `aoClicar` | função | obrigatório | a ação |
| `aceso` | booleano | `false` | o que o botão abre está aberto: o ícone e a borda na cor de ação |
| `expandido` | booleano | nenhum | o `aria-expanded`, pro botão que abre um painel ao lado |
| `popup` | texto | nenhum | o `aria-haspopup` (`dialog` no Camadas do Replay compacto, que abre a folha) |
| `classe` | texto | `''` | classe a mais (a tela posiciona por ela) |
| `estilo` | objeto | nenhum | estilo do botão (posição) |
| `comControle` | booleano | `true` | põe `data-controle-do-mapa`; `false` quando um pai já marca (a coluna do Replay compacto) |

## Estados

| Estado | Como fica | A dica |
|---|---|---|
| Repouso | ícone em `--foreground` no vidro | o nome: `Tela cheia`, `Sair da tela cheia`, `Camadas`, `Painel do CD` |
| Hover (mouse) | fundo `--surface-muted` | aparece depois de `--delay-tip` |
| Foco (teclado) | o anel global (`--focus-ring`), a 2 do botão | a dica no foco visível, sem a espera |
| Aceso | ícone e borda em `--primary`; o hover não pinta | o nome |

O botão do mapa não apaga: o que não dá pra fazer no mapa não ganha botão.

## Teclado e leitor de tela

- É `button` com `aria-label` (o `rotulo`), `aria-expanded` quando abre um painel ao lado e `aria-haspopup` quando abre uma folha.
- Enter e Espaço fazem o clique; a dica aparece no foco visível.

## Toque e celular

- Com `pointer: coarse`, o alvo cresce 4 de cada lado (46 por 46).
- A dica não abre no toque: o ícone e o lugar dizem o que o botão faz, e o nome está no `aria-label`.

## Movimento

| O quê | Duração | Token |
|---|---|---|
| Hover | troca de fundo sem transição própria | |
| O que o botão abre | a entrada e a saída são da peça aberta (o cartão Camadas, o Painel do CD, a folha) | |

## Texto

- O nome é o objeto ou a ação, curto: `Tela cheia`, `Sair da tela cheia`, `Camadas`, `Painel do CD`.

## Faça e não faça

| Faça | Não faça |
|---|---|
| Use o `BotaoDoMapa` pra todo botão de ícone por cima do mapa | Copiar o botão pra tela, com outro tamanho ou sem o hover |
| Acenda (`aceso`) enquanto o que ele abre está aberto | Acender pra dizer um estado que não é um painel aberto |
| Posicione pela `classe`, com os tokens de espaço | Pôr texto no botão ou mudar o 38 |

## De onde vem no código

- `src/mapa/ControlesDoMapa.jsx:78-89` (a peça).
- CSS: `src/ds/pecas.css:397` (o vidro); `src/ds/extras.css:224`, `:225-231`.
- No pacote: `M2.BotaoDoMapa` (dentro do `M2.Provedor`, por causa da dica).

Leis e decisões: V7 (vidro só sobre o mapa), C-21 (38 de altura), C-226 (os controles do mapa no modelo do M2), C-228 (uma peça por controle).
