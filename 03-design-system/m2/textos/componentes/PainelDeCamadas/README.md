O cartão Camadas sobre o mapa: o título em versal com a seta que recolhe e abre, e uma chave por camada, que liga e desliga o que o mapa desenha; no celular, a mesma lista vira a folha de Camadas.

`PainelDeCamadas` é um export de `src/mapa/ControlesDoMapa.jsx` (linha 28). A versão do celular é `CamadasNaFolha` (`:92`), com as mesmas linhas (`LinhaDaCamada`, `:18`) e o `TipoDeMapa` em cima. É uma peça só pro Replay e pro Ao vivo, pra as camadas não divergirem de uma tela pra outra (C-226). Cada tela diz as camadas dela e onde o cartão fica; o desenho, as chaves e o comportamento são os mesmos.

## Quando usar

- Em todo mapa em que a pessoa escolhe o que ver por cima da base: o Ao vivo (`src/telas/T05-ao-vivo/T05.jsx:522`) e o Replay (`src/telas/T06-replay/pecas/MapaReplay.jsx:93`).
- No celular e no tablet estreito: `CamadasNaFolha` dentro de uma folha de título `Camadas`, aberta pelo `BotaoDoMapa` com o ícone `Layers` e o nome `Camadas` no `aria-label` e na dica. No Ao vivo a folha é a `FolhaPorCima` da tela (`src/telas/T05-ao-vivo/pecas/Folha.jsx:56`; `T05.jsx:584-586`), e o botão (`T05.jsx:517`) leva `aria-expanded` e fica aceso (ícone e borda em `--primary`) com a folha aberta. No Replay abaixo de 1024 a folha é a `FolhaDeBaixo` (`src/telas/T06-replay/T06.jsx:488-493`), com a `LegendaTempoParado` no fim quando `Pontos do ativo parado` está ligada, e o botão (`MapaReplay.jsx:121`) leva `aria-haspopup="dialog"`.

## Quando não usar

- Pra filtrar dado (UO, rota, status): isso é filtro da tela, no painel ou na barra.
- Pra trocar a base (Mapa ou Satélite): é o `TipoDeMapa`.
- Pra legenda: a legenda é outra peça de cada tela (a `Legenda` do Ao vivo, a `LegendaTempoParado` do Replay) e acompanha as camadas ligadas.
- No mapa só de ver (painel, modal de detalhe): sem camadas.

## Anatomia

```
div.gl.camadas-mapa [role="group"] [aria-label="Camadas"] [data-controle-do-mapa] [data-obstaculo]
  button.camadas-mapa-tit [aria-expanded]      Camadas  ChevronUp 14 (aberto) | ChevronDown 14 (recolhido)
  (aberto) para cada item:
    div.msep                                    ← só antes do item com sep: true
    label.camadas-mapa-linha
      span                                      o nome da camada
      button.sw [role="switch"] [aria-checked]  a chave
```

| Parte | Valor | Onde |
|---|---|---|
| Vidro | `.gl`, sólido: fundo `--glass-bg` (o `--surface`, o branco no mapa), sem desfoque (`--glass-blur` em 0), borda 1 em `--glass-brd`, raio `--radius-lg` (10), sombra `--shadow-sm` (a elevação 1 do Google) | `ds/pecas.css:397`, `ds/extras.css:224` |
| Cartão | `position: absolute`, coluna com 10 entre as linhas, respiro 8 em cima e embaixo e 12 dos lados (`--space-2` `--space-3`); a largura vem do estado: a do título recolhido, 224 aberto | `ds/extras.css:387-389` |
| Aberto | 224 de largura, e o respiro de baixo vira 12 (`--space-3`): as chaves terminam a 12 da borda | `ds/extras.css:389` |
| Recolhido | só o título, na largura dele: 12 + `CAMADAS` (63) + 8 + a seta (14) + 12 + 2 de borda, uns 111, como a `Legenda` do Ao vivo, que fechada também fica do tamanho do nome. De altura, 20 + 8 + 8 + 2 = 38, a dos botões ao lado (C-21). Preso pela direita, o cartão cresce pra esquerda ao abrir, e a seta fica no lugar | `ds/extras.css:387-390` |
| Título | botão sem borda nem fundo, 20 de altura, 11/16, peso 600, `letter-spacing: var(--eyebrow-tracking)` (0,08em), em caixa alta, `--muted-foreground`; a seta à direita, 14, a 8 do nome (`--space-2`) | `ds/extras.css:390` |
| Linha | `label` de 20 de altura, 13/20, o nome à esquerda e a chave à direita, 16 entre eles (`--space-4`), `cursor: pointer` | `ds/extras.css:392` |
| Chave | `.sw` de 32 por 18; desligada, o botão de 14 em `--muted-foreground`, porque o cartão mora no mapa, que é claro (`ds/extras.css:179`); ligada, trilho `--primary` e botão `--primary-foreground`; apagada, trilho `--surface-muted` e botão `--neutral-dot`. Dentro do cartão, sem borda nem respiro | `ds/pecas.css:218-223`, `ds/extras.css:179`, `:391` |
| Separador | `.msep`, 1 em `--border`, de borda a borda do cartão (`margin: 0 -12px`) | `ControlesDoMapa.jsx:37`, `ds/pecas.css:149` |

### Na folha (celular)

```
div.camadas-folha
  div.camadas-folha-tipo
    span.fh   Mapa
    Alternador [Tipo de mapa] largura 100%   Mapa | Satélite (apagado)
  para cada item:
    div > div.msep (com sep) + label.camadas-mapa-linha
  {children}                                 ← o que a tela põe no fim (o Replay põe a legenda do tempo parado)
```

| Parte | Valor | Onde |
|---|---|---|
| Lista | coluna com 12 entre os blocos, 8 de respiro no pé | `ds/extras.css:398` |
| Tipo | o rótulo `Mapa` e o alternador, 6 entre eles | `ds/extras.css:399` |
| Linha | pelo menos 44 de altura (o alvo de toque), 14 | `ds/extras.css:400` |
| Separador | de borda a borda da folha (`margin: 0 -16px`) | `ds/extras.css:401` |

### Onde fica

| Tela | Posição | Fonte |
|---|---|---|
| Replay | a 62 da direita e a 16 do alto (à esquerda da Tela cheia) | `T06.css:59` |
| Ao vivo | a 62 da direita e a 16 do alto, ou logo abaixo da contagem quando a faixa de cima não cabe (`--t05-par`); o Painel do CD fica ao lado, a 16 da borda. A conta de quando a faixa cabe usa os 224 do cartão aberto, então ele nunca cobre a contagem ao abrir | `T05.css:75`, `T05.jsx:463`, `T05.jsx:496-499` |

## Props

`PainelDeCamadas` (`ControlesDoMapa.jsx:29`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `itens` | lista de `{ id, rotulo, sep?, bloqueada? }` | obrigatório | as camadas, na ordem; `sep` põe a linha antes do item; `bloqueada` apaga a chave com a dica |
| `camadas` | objeto `{ [id]: booleano }` | obrigatório | o que está ligado |
| `aoMudar` | função `(id, ligada)` | obrigatório | a chave mudou |
| `aberto` | booleano | obrigatório | mostra as linhas ou só o título |
| `aoAlternar` | função | obrigatório | o clique no título |
| `classe` | texto | `''` | classe a mais (a tela posiciona por ela) |
| `estilo` | objeto | nenhum | estilo do cartão |

`CamadasNaFolha` (`ControlesDoMapa.jsx:92`): `itens`, `camadas`, `aoMudar` (os mesmos) e `children` (o que vem no fim da folha). Não tem título nem recolher: o título é o da folha (`Camadas`) e o X fecha.

As camadas de cada tela:

| Tela | Itens, na ordem | Ligadas ao abrir | Fonte |
|---|---|---|---|
| Ao vivo | `Áreas de alerta`, `Cercas das UOs`, `Paradas da rota`, `Nomes dos veículos`, a linha, `Trânsito` (apagada) | Cercas das UOs, Paradas da rota, Nomes dos veículos | `aovivo.json`, `camadas.itens`; `T05.jsx:35` |
| Replay | `Rota prevista`, `Paradas da rota`, a linha, `Posicionamento`, `Pontos do ativo parado` | sem `?ref=`, a abertura com as rotas de hoje: Rota prevista e Posicionamento (`T06.jsx:127-135`); chegando de outra tela com a rota: Rota prevista e Paradas da rota (`T06.jsx:111-122`); nas referências, as do caso (`camadas_ligadas` em `replay.json`); o vazio (T06-00) e a troca de UC: todas desligadas (`T06.jsx:26`, `:401`) | `MapaReplay.jsx:33`, `:91` |

## Estados

| Estado | Como fica |
|---|---|
| Recolhido | só `CAMADAS` e a seta pra baixo, na largura do título (uns 111) e com 38 de altura |
| Aberto | 224 de largura, o título com a seta pra cima e as chaves; o fim a 12 da borda |
| Chave ligada | trilho `--primary`, o botão à direita |
| Chave desligada | trilho `--border-strong`, o botão à esquerda em `--muted-foreground` (`ds/extras.css:179`); na folha do celular no tema escuro, em `--foreground` |
| Camada bloqueada | a chave apagada (`aria-disabled="true"`, classe `ds`), o clique não muda; a dica `Disponível na próxima versão` |
| Hover | sem desenho próprio na linha; o cursor é a mão |
| Foco | o anel global `--focus-ring` no título (`ds/app.css:14`) e na chave (`.sw:focus-visible`, 2 em `--primary` a 2, `ds/pecas.css:825`) |

Quando abre:

- Replay: aberto quando o mapa tem 768 ou mais de largura, recolhido abaixo disso (`T06.jsx:184`). Desligar `Posicionamento` fecha o popup do posicionamento; desligar `Pontos do ativo parado` fecha o card Parada; desligar `Paradas da rota` fecha o cartão da parada da rota (`T06.jsx:385-391`).
- Ao vivo: recolhido ao abrir a tela (aberto só no caso que pede, `daRef.aberto`, `T05.jsx:129`). Camadas e o Painel do CD abrem um por vez: abrir um fecha o outro e fecha o cartão da parada (`T05.jsx:398-408`, C-22).

## O que a chave faz no mapa

A chave só muda o estado; quem desenha é a tela. No Ao vivo, cada camada é um `<g class="cam-mapa">` com presença: o que liga aparece com opacidade em `--dur-base` (180) e o que desliga some em `--dur-fast` (120) (`CamadasDoAoVivo.jsx:13-17`, `ds/app.css:124-127`). No Replay, o que liga e desliga entra e sai na hora, sem a transição.

## Teclado e leitor de tela

- O cartão é `role="group"` com `aria-label="Camadas"`.
- O título é um `button` com `aria-expanded`: Enter e Espaço recolhem e abrem.
- Cada chave é `button role="switch"` com `aria-checked` e `aria-label` igual ao nome da camada; Enter e Espaço ligam e desligam. A linha é um `label`, então o clique no nome também muda a chave.
- A chave bloqueada segue no Tab, com `aria-disabled="true"`, e a dica aparece no foco visível.

## Toque e celular

- No celular não há cartão sobre o mapa: um botão de vidro de 38 com `Layers` abre a folha `Camadas`, com `CamadasNaFolha` (uma folha por vez, C-132). A folha não tem recolher: o X, o véu (na `FolhaDeBaixo`) ou a alça arrastada mais de 60 pra baixo (na `FolhaPorCima` do Ao vivo, `Folha.jsx:61`) fecham.
- Na folha, cada linha tem pelo menos 44 de altura e 14 de texto, e a linha inteira (o `label`) muda a chave. Com `pointer: coarse`, a chave ganha 4 de alvo dos lados e 12 em cima e embaixo (`.sw::before`, `ds/extras.css:250`): 32 por 18 vira 40 por 42.
- O toque na chave bloqueada mostra a dica.

## Movimento

| O quê | Duração | Token |
|---|---|---|
| O botão da chave desliza e o trilho troca de cor | 120 | `--dur-fast`, `--ease` (`ds/extras.css:175-176`) |
| O cartão recolhe e abre | na hora: as linhas entram e saem sem animação, e a largura troca junto | |
| A camada no mapa (Ao vivo) | entra em 180, sai em 120, só opacidade | `--dur-base`, `--dur-fast` |
| A folha do celular | a `.cam-folha` (a `FolhaDeBaixo` do Replay e a `FolhaPorCima` do Ao vivo): sobe em 220, desce em 180 | `--dur-slow`, `--dur-base` (`ds/app.css:112-115`) |

## Texto

- O título é `Camadas`; aparece em caixa alta pelo estilo, o texto é com só a primeira maiúscula.
- O nome da camada diz o que aparece no mapa, no plural, só a primeira palavra em maiúscula: `Áreas de alerta`, `Cercas das UOs`, `Paradas da rota`, `Nomes dos veículos`, `Rota prevista`, `Posicionamento`, `Pontos do ativo parado`.
- A mesma coisa tem o mesmo nome em toda tela: a camada das paradas se chama `Paradas da rota` no Ao vivo e no Replay (C-223).
- O que fica pra depois: `Disponível na próxima versão`.

## Faça e não faça

| Faça | Não faça |
|---|---|
| Use a mesma peça em toda tela com camadas | Montar um painel de camadas próprio da tela |
| Separe com `sep` o grupo que é de outra natureza (no Replay, o que é do ativo; no Ao vivo, o que fica pra depois) | Pôr título de grupo dentro do cartão |
| Deixe o cartão recolhido do tamanho do título, como a `Legenda` | Guardar no recolhido a largura do aberto: a caixa larga com a seta na ponta parece um campo de escolha |
| Mostre a camada que ainda não existe apagada, com a dica | Esconder a camada ou tirar ela do Tab |
| No celular, leve as camadas pra folha | Abrir o cartão de 224 sobre o mapa do celular |
| Feche o que depende da camada quando ela desliga (o popup do posicionamento) | Deixar um cartão aberto sobre um desenho que sumiu |

## De onde vem no código

- `src/mapa/ControlesDoMapa.jsx:13` (`DEPOIS`), `:17-25` (`LinhaDaCamada`), `:27-43` (`PainelDeCamadas`), `:91-108` (`CamadasNaFolha`).
- `src/ds/Campos.jsx:293-299` (`Interruptor`).
- CSS: `src/ds/pecas.css:149`, `:218-223`, `:397`; `src/ds/extras.css:175-176`, `:179`, `:250`, `:387-401`; `src/ds/app.css:124-127` (`.cam-mapa`).
- No pacote: `M2.PainelDeCamadas` e `M2.CamadasNaFolha` (dentro do `M2.Provedor`, por causa da dica).

Leis e decisões: V7 (vidro só sobre o mapa), P7 (o apagado diz por quê), P-14 (Trânsito e Satélite pra próxima versão), C-21 e C-226 (38 de altura, a 62 da direita), C-22 (um painel por vez), C-132 (no celular, uma folha por vez), M5 (só opacidade).
