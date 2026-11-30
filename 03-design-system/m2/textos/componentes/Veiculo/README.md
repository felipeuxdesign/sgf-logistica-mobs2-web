O veículo no mapa: o disco claro com o aro e a seta na cor do estado, o anel duplo quando está em foco e o selo vermelho quando tem alerta não tratado.

`Veiculo` é um export de `src/mapa/marcadores.jsx` (linhas 89-99). Ele junta o desenho comum (`DesenhoDoVeiculo`, `:66-78`), o selo (`SeloDoVeiculo`, `:80-87`) e o lugar no mapa (`NoPonto`, `src/mapa/Mapa.jsx:312-316`). É o mesmo desenho em todas as telas com veículo (Ao vivo, Replay, Gestão de viagens e Violações e ocorrências): o mesmo objeto, a mesma peça. Cada tela embrulha o desenho com o que é dela (o clique, a dica, o código em cima, o alvo de toque); o desenho não muda.

## Quando usar

- Pra mostrar onde um ativo está, pra onde aponta e em que estado: no Ao vivo, a frota da UC; na Gestão de viagens, o veículo da viagem aberta; no Replay, o ativo que toca; no episódio de uma violação, o veículo parado no trecho.
- Sempre dentro de um `Mapa` (a peça usa `useMapa` pra não crescer com o zoom).

## Quando não usar

- Pra o ponto de um posicionamento do rastro: é a rodela (`DesenhoDaRodela`, `src/mapa/marcadores.jsx:51-59`), menor e neutra.
- Pra o ativo parado no Replay: é o ponto do ativo parado na cor da faixa de tempo (`PontoParado`, `telas/T06-replay/pecas/marcas.jsx:47-59`).
- Pra vários veículos que caem juntos na tela: é o `Agrupamento`.
- Fora do mapa (lista, cartão, legenda): a legenda do Ao vivo usa uma miniatura própria de 18, com a mesma seta (`telas/T05-ao-vivo/pecas/Legenda.jsx:11-16`).

## Anatomia

Tudo em px de tela, centrado no ponto (o `NoPonto` aplica `scale(1 / z)`). De baixo pra cima (`src/mapa/marcadores.jsx:66-78`):

| Parte | Medida | Cor |
|---|---|---|
| O anel duplo do foco (`g.vei-anel`) | dois círculos de traço 2, sem preenchimento: r 17,6 e r 19,6 | o de dentro em `--surface`, o de fora em `--primary` |
| O contorno fino | r 16,5, traço 1, sem preenchimento | `--border-strong` |
| O disco | r 14,8, aro de 3 | fundo `--surface`, aro na cor do estado |
| A seta da direção | `M0 -9 L5.9 6.4 L0 2.8 L-5.9 6.4 Z` (`SETA_DO_VEICULO`, `:65`), girada pro rumo, arredondado pro grau (`Math.round`) | na cor do estado (ou `corDaSeta`, só no `DesenhoDoVeiculo`) |
| O selo de alerta | o círculo de r 7 com traço 2, em (12, −12), com o ponto de exclamação (`M0 -3 V0.5 M0 3 V3.2`, traço 2, ponta redonda) | fundo `--destructive`, contorno `--surface`, exclamação `--primary-foreground` |

O rumo é em graus, 0 pra cima (norte), no sentido do relógio. Sem `direcao` (`null` ou ausente), a seta não é desenhada e fica só o disco com o aro (`:75`).

O anel do foco está sempre no SVG; quem mostra é a classe `.on` (opacidade 0 ou 1), pra ele poder entrar e sair com transição (`src/ds/extras.css:328-329`).

### A cor do estado

`estado` passa por `COR_STATUS` (`src/mapa/marcadores.jsx:7-10`); um valor fora da tabela vai direto como cor (`COR_STATUS[estado] || estado`, `:90`). `cor` ganha de `estado`.

| `estado` | Token | Uso no sistema (`telas/T05-ao-vivo/dados.js:47-48`) | Texto da legenda (`Legenda.jsx:39-41`) |
|---|---|---|---|
| `ok` | `--success` | ignição ligada | `Ignição ligada` |
| `alerta` | `--warning` | ignição desligada | `Ignição desligada` |
| `neutro` | `--neutral-dot` | sem comunicação | `Sem comunicação` |
| `erro` | `--destructive` | (existe na tabela; nenhuma tela usa no veículo) | |
| `info` | `--info` | (nenhuma tela usa no veículo) | |
| `primary`, `accent` | `--primary`, `--accent` | (nunca no veículo: o lima é ação e o roxo é o previsto, lei P2) | |

No Replay, o aro e a seta vão na cor da série do ativo (`--series-1` a `--series-5`, na ordem em que os ativos entram), pelo `cor` (`telas/T06-replay/pecas/marcas.jsx:18-28`). Na Gestão de viagens, sempre `--success` (`telas/T08-gestao-de-viagens/pecas/marcas.jsx:56`).

Os valores (de `03-design-system/tokens.css`). O mapa é claro nos dois temas (o `.map` leva `data-tema="claro"`, `src/mapa/Mapa.jsx:258`), então o veículo usa os valores do claro em qualquer tema:

| Token | Valor |
|---|---|
| `--success` | `#158448` |
| `--warning` | `#A36605` |
| `--neutral-dot` | `#8a7a93` |
| `--destructive` | `#D32F2B` |
| `--primary` (o anel) | `#4f007d` |
| `--surface` (o disco) | `#ffffff` |
| `--border-strong` (o contorno) | `#cec5d3` |

## Props

Da assinatura (`src/mapa/marcadores.jsx:89`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `x`, `y` | número | nenhum | o ponto na base do mapa (`M2.geometria.P(lat, lng)`, 64 px por km) |
| `estado` | `'ok'` \| `'alerta'` \| `'neutro'` \| `'erro'` \| `'info'` \| cor | `'ok'` | a cor do aro e da seta, pela tabela acima |
| `direcao` | número (graus) | nenhum | o rumo da seta; sem ele, só o disco |
| `preso` | booleano | `false` | liga o anel duplo do foco (`DesenhoDoVeiculo foco={preso}`, `:95`) |
| `alerta` | booleano | `false` | põe o selo de alerta no canto de cima à direita |
| `cor` | cor CSS | nenhum | troca a cor do estado (a série no Replay) |
| `aoClicar` | função | nenhum | com ela, o veículo vira alvo: `role="button"`, `tabIndex` 0, `cursor: pointer`, `data-alvo-do-mapa`, e `Enter` ou espaço chamam o clique (`:92-94`) |
| `rotulo` | texto | nenhum | o `aria-label`, só com `aoClicar` |
| `foco` | booleano | nenhum | só põe o atributo `data-foco` no grupo; não desenha nada (o anel é o `preso`) |

As peças de baixo, pra quem embrulha o desenho:

- `DesenhoDoVeiculo({ cor, corDaSeta, rumo, foco = false })` (`:66`): só o desenho, sem lugar; `foco` liga o anel; `corDaSeta` troca a cor da seta.
- `SeloDoVeiculo()` (`:80`): só o selo, já no canto.
- `SETA_DO_VEICULO` (`:65`): o caminho da seta, que a legenda reusa em `scale(0.5)`.

## Estados

| Estado | Como fica | Onde |
|---|---|---|
| Ignição ligada | aro e seta em `--success` | Ao vivo, Gestão de viagens, episódio |
| Ignição desligada | aro e seta em `--warning` | Ao vivo; o episódio de parada não prevista em curso (`telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:119`) |
| Sem comunicação | aro e seta em `--neutral-dot` | Ao vivo (o V-019 do mock chega com rumo 135 e mostra a seta) |
| Sem direção | só o disco com o aro | qualquer estado sem `direcao` |
| Em foco (preso) | o anel duplo `--surface` e `--primary` em volta | Ao vivo (o ativo clicado), Gestão de viagens (sempre), Replay (o ativo que toca), episódio (o alerta não tratado) |
| Com alerta | o selo `--destructive` no canto | Ao vivo (`selo_alerta` do mock), Gestão de viagens (o alerta não tratado da viagem) |
| Mouse em cima (Ao vivo) | o véu claro: círculo de r 21 em `--foreground` a 10%, só com `hover: hover` | `telas/T05-ao-vivo/pecas/marcadores.jsx:51`, `T05.css:130-131` |
| Foco do teclado | o anel de r 23,6 em `--primary`, traço 2, só com `:focus-visible`, por cima do desenho: 2 de folga por fora do anel duplo, no mesmo lugar com o veículo em foco ou não, pro foco nunca parecer o anel duplo; o código sobe 8 pra dar lugar | Ao vivo: `.t05-anel`, `telas/T05-ao-vivo/pecas/marcadores.jsx:63`, `T05.css:132-135`; Replay: `.t06-foco`, `telas/T06-replay/pecas/marcas.jsx:28`, `T06.css:96-98` |

Sem estado de desligado, carregando ou erro: o veículo que não chega não é desenhado (o Ao vivo mostra o véu do mapa sem dado, `CamadasDoAoVivo.jsx:53-57`).

### O texto em cima

O código do veículo (`V-014`) não faz parte da peça: cada tela escreve em cima, em 12 px, peso 600, Inter, `--foreground`, com o halo da terra (`HALO_DO_NOME`, `src/mapa/marcadores.jsx:19`: traço de 3,5 em `--map-land`, `paint-order: stroke`). Fica a 21 acima do centro, ou a 27 com o anel do foco, e sobe mais 8 com o foco do teclado no Ao vivo e no Replay (`telas/T05-ao-vivo/pecas/marcadores.jsx:59`; `telas/T06-replay/pecas/marcas.jsx:24`; `telas/T09-violacoes-e-ocorrencias/pecas/MapaDoEpisodio.jsx:120`; na Gestão de viagens, sempre 27, `telas/T08-gestao-de-viagens/pecas/marcas.jsx:58`). No mapa o ativo é só o código, nunca a placa ou o modelo (lei P3). No Ao vivo, o código aparece com a camada `Nomes dos veículos`; com ela desligada, vai pra dica.

## Teclado e leitor de tela

- Com `aoClicar`, o veículo entra no Tab, é `role="button"` com o `aria-label` do `rotulo`, e `Enter` e espaço clicam (`src/mapa/marcadores.jsx:92-94`). É o único marcador da peça comum que trata o teclado.
- Os rótulos das telas: `V-014: abrir o cartão do ativo` (Ao vivo, `CamadasDoAoVivo.jsx:70`); `V-014: abrir o ponto em que ele está` (Replay, `MapaReplay.jsx:335`); na Gestão de viagens o veículo não abre nada: é `role="img"` com `tabIndex` 0, e o rótulo é o código, ou o código com o alerta (`V-014 · Desvio de rota às 08:55, não tratado`, `MapaDaViagem.jsx:94`), que também é a dica (`telas/T08-gestao-de-viagens/pecas/marcas.jsx:51-54`). No episódio de Violações e ocorrências o `Veiculo` vai sem `aoClicar` (`MapaDoEpisodio.jsx:172-176`): não entra no Tab.
- Sem `aoClicar`, o grupo não tem papel, rótulo nem `tabIndex`.
- O SVG do mapa inteiro é `aria-hidden="true"` (`src/mapa/Mapa.jsx:264-265`): o `role` e o `aria-label` dos marcadores ficam dentro dele, então o Tab chega no marcador, mas o leitor de tela não recebe o papel nem o rótulo. O que importa vem em texto fora do mapa (o cartão, o painel, a lista). Ao construir de novo, ponha os alvos fora de um SVG escondido, ou não esconda o SVG.
- O selo do Ao vivo tem a dica com o alerta (`Desvio de rota às 08:55`; mais de um, juntos por ` · `) e o clique dele abre o cartão com o alerta em cima (`CamadasDoAoVivo.jsx:71`, `T05.jsx:490`). O selo não entra no Tab (é um `g` com `onClick`, sem `tabIndex`, `telas/T05-ao-vivo/pecas/marcadores.jsx:54`): pelo teclado, `Enter` no veículo abre o cartão sem o alerta em cima.

## Toque e celular

- O desenho tem 33 de diâmetro (r 16,5); o alvo de toque é de 44, sem mudar o desenho: no Ao vivo, um círculo transparente de r 22 que só aparece com `pointer: coarse` (`.t05-toque`, `T05.css:134` e `:146-147`); no Replay, o alvo transparente de r 16,5 (`Alvo`, `telas/T06-replay/pecas/marcas.jsx:12-14` e `:22`) vira r 22 com `pointer: coarse` (`T06.css:97`).
- Na Gestão de viagens o veículo não tem o alvo de 44: a UO e a parada ganham o círculo de r 22 com o `toque` do estado global (`src/telas/T08-gestao-de-viagens/pecas/marcas.jsx:22` e `:43`), o `MarcaVeiculo` não (`src/telas/T08-gestao-de-viagens/pecas/marcas.jsx:51-62`). Ele só mostra a dica.
- O alvo de toque fica fora do grupo `data-obstaculo`, pra o toque não mudar onde os nomes do mapa caem.
- Nada depende do mouse em cima: o véu é só um reforço.

## Movimento

| O quê | Como | Token |
|---|---|---|
| O anel do foco entra | opacidade 0 a 1 | `--dur-base` (180 ms), `--ease` (`extras.css:329`) |
| O anel do foco sai | opacidade 1 a 0 | `--dur-fast` (120 ms), `--ease` (`extras.css:328`) |
| O veículo anda (Ao vivo) | desliza em linha reta até a posição nova e gira pro rumo novo: o grupo de fora (`.t05-vei`) leva o `translate` em px no `style.transform`, e a transição é do `transform` | `--dur-marker` (600 ms), linear (`T05.css:128`; `telas/T05-ao-vivo/pecas/marcadores.jsx:46`) |
| O veículo no Replay | corre contínuo com o player; pular leva na hora | o tempo do replay |

- O veículo é a única peça do mapa que desliza (lei M7). Não pulsa nunca (movimento.md, Ativo em foco: "o halo aparece e fica; não pulsa").
- No Ao vivo, o rumo é contínuo (`rumoContinuo`, `T05.jsx:175`): de 350 pra 10 ele gira 20 graus, não 340.
- Com reduzir movimento, `tokens.css` zera as durações e o veículo pula pra posição nova (lei M9).

## O texto

- A legenda dos estados, exata: `Ignição ligada`, `Ignição desligada`, `Sem comunicação` (`Legenda.jsx:39-41`), no grupo `Veículo`.
- O rótulo acessível: o código, dois-pontos e o que o clique faz, em minúscula (`V-014: abrir o cartão do ativo`).
- A dica do selo: o nome curto do tipo de alerta e a hora (`Desvio de rota às 08:55`).

## O que fazer e o que não fazer

- Faça o veículo com `Veiculo` ou, quando a tela precisa de mais coisa em volta, com `DesenhoDoVeiculo` e `SeloDoVeiculo` dentro do seu `NoPonto`. Nunca redesenhe o disco.
- Ligue o anel (`preso`) no ativo que a pessoa escolheu ou que a tela está mostrando; no Ao vivo, o ativo em foco vai por cima de todos e fica de fora do agrupamento (`CamadasDoAoVivo.jsx:76-77` e `:149`).
- Use a cor pelo papel: verde ligado, âmbar desligado, neutro sem comunicação. Nunca o `--primary` no aro: ele é ação, e no veículo é só o anel do foco.
- Ponha o código em cima com o halo, nunca a placa.
- Não anime nada além da posição, do rumo e do anel.
- Não use `foco` esperando o anel: ele só marca `data-foco`.

## De onde vem no código

- `src/mapa/marcadores.jsx:7-10` (`COR_STATUS`), `:19` (`HALO_DO_NOME`), `:61-99` (o desenho, o selo e a peça).
- `src/ds/extras.css:327-329` (`.vei-anel`).
- `src/mapa/Mapa.jsx:312-316` (`NoPonto`: o marcador que não cresce com o zoom, obstáculo dos nomes).
- As telas: `telas/T05-ao-vivo/pecas/marcadores.jsx:39-65` e `T05.css:126-147`; `telas/T06-replay/pecas/marcas.jsx:16-28`; `telas/T08-gestao-de-viagens/pecas/marcas.jsx:49-62`; `telas/T09-violacoes-e-ocorrencias/pecas/MapaDoEpisodio.jsx:172-176`.
- As leis: V12 e P2 (a cor pelo papel), P3 (no mapa, só o código), M7 (só o veículo desliza), M9 (reduzir movimento); `09-interacao/mapa.md` (o que se clica no mapa, o alvo de 24 e 44).
