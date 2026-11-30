A área no mapa: a de operação em azul com o contorno tracejado, a proibida em vermelho com o contorno contínuo, em polígono ou em raio, mais forte quando marcada e pontilhada enquanto se desenha.

`Area` é um export de `src/mapa/marcadores.jsx` (linhas 151-163). É a forma, só: o rótulo é outra peça (`EtiquetaDeArea`, `:193-202`). O Ao vivo e o episódio de Violações e ocorrências usam a `Area` direto; a tela de Áreas usa a mesma regra numa cópia que acrescenta a vencida, a inativa e o mouse em cima (`FormaDaArea`, `telas/T01-areas/pecas/AreasNoMapa.jsx:12-35`).

## Quando usar

- Pra mostrar uma área cadastrada no mapa: as áreas da UC (Áreas), as áreas de alerta (a camada `Áreas de alerta` do Ao vivo), a área do episódio (Violações e ocorrências).
- Pra a área que está sendo desenhada (a Nova área e o Editar forma), com `rascunho`.
- Sempre dentro de um `Mapa`.

## Quando não usar

- Pra a cerca da UO: é a `CercaDaUo` (a `Uo`), neutra. Área não é cerca (`03-design-system/leis.md`, o vocabulário).
- Pra marcar um trecho de rota: é o `Realizado` ou o `Previsto`.

## Anatomia

Um `path` fechado (o polígono, de `pontos` ou de `d`) ou um `circle` (o raio, de `centro` e `raio`), com o preenchimento e o contorno na mesma cor, junta redonda (`strokeLinejoin: round`). A largura e o tracejado do contorno ficam em px de tela em qualquer zoom (`usePx`); a forma cresce com o zoom (é um lugar no chão).

| Uso e estado | Cor | Preenchimento | Contorno | Linha |
|---|---|---|---|---|
| Operação | `--area-operacao` (o azul da informação) | 14% | 2, tracejado 8/5 | `:155-157` |
| Proibida | `--destructive` | 16% | 2, contínuo | `:155-157` |
| Marcada (operação) | `--area-operacao` | 24% | 3, tracejado 8/5 | `:156-157` |
| Marcada (proibida) | `--destructive` | 24% | 3, contínuo | `:156-157` |
| Rascunho (desenhando) | a do uso | 6% | 1,75, pontilhado 1,5/5, ponta redonda | `:156-157` |
| Apagada | a do uso | o do estado | o do estado; a forma inteira com opacidade 0,35 | `:158` |

O rascunho ganha do marcado (`rascunho ? 0.06 : marcada ? 0.24 : ...`, `:156`).

Os valores (de `03-design-system/tokens.css`):

| Token | Escuro | Claro |
|---|---|---|
| `--area-operacao` | `#4fb0ee` | `#0b6fb0` |
| `--destructive` | `#F0605C` | `#D32F2B` |
| `--destructive-fg` (o nome da proibida) | `#f79d99` | `#7A1A16` |

A operação é o azul da informação (`tokens.css:106` e `:258`; lei V12). Não é teal: o teal se confundiria com o verde do status, do veículo ligado e dos parques. No claro o azul fica um pouco mais fundo que o `--info` (`#0B6FB0` contra `#0E7BC4`), pra o nome passar de 4,5:1 na etiqueta e o contorno passar de 3:1 na água. No mapa vale o claro nos dois temas: o contorno dá 4,8:1 na terra, 4,2:1 no parque e 3,4:1 na água, e o nome na pílula branca, 5,4:1.

## Props

`Area({ uso = 'proibida', pontos, centro, raio, marcada = false, rascunho = false, apagada = false, aoClicar, rotulo, d, obstaculo = true })` (`src/mapa/marcadores.jsx:153`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `uso` | `'operacao'` \| `'proibida'` | `'proibida'` | a cor e o contorno; qualquer valor que não seja `operacao` é proibida |
| `pontos` | `[[x, y], ...]` | nenhum | o polígono, em pontos da base, fechado em linhas retas (`caminhoReto(pontos, true)`) |
| `d` | texto | nenhum | o caminho SVG pronto, no lugar de `pontos` |
| `centro`, `raio` | `[x, y]`, número | nenhum | o círculo; o raio em px da base (64 por km: `raio_m / 1000 * 64`, `telas/T05-ao-vivo/dados.js:188`) |
| `marcada` | booleano | `false` | a área escolhida: 24% e contorno 3 |
| `rascunho` | booleano | `false` | a área sendo desenhada: 6% e o pontilhado |
| `apagada` | booleano | `false` | a forma a 35% (nenhuma tela usa) |
| `aoClicar` | função | nenhum | com ela, a forma vira alvo: `data-alvo-do-mapa`, `role="button"`, `tabIndex` 0, `cursor: pointer` |
| `rotulo` | texto | nenhum | o `aria-label`, só com `aoClicar` |
| `obstaculo` | booleano | `true` | marca `data-obstaculo`: os nomes do mapa evitam a forma; o episódio passa `false` |

Com `centro` e `raio`, a peça desenha o círculo; senão, o polígono.

## Estados

| Estado | Quando | Onde |
|---|---|---|
| Repouso | a área ativa no mapa | Ao vivo (as ativas com forma, `AREAS_DE_ALERTA`, `src/telas/T05-ao-vivo/dados.js:185-189`), Áreas, episódio |
| Mouse em cima (Áreas) | o preenchimento sobe a 24%, em `--dur-fast`, só com `hover: hover` e fora da marcada; o contorno não muda | `telas/T01-areas/T01.css:38-41` |
| Marcada | a área escolhida na lista ou no mapa; no episódio, a área do alerta | Áreas, episódio (`areaMarcada`) |
| Foco do teclado (Áreas) | o anel `--focus-ring` com `--focus-offset` | `T01.css:43` |
| Rascunho | a forma sendo desenhada; o rótulo leva ` · rascunho` | Nova área, Editar forma; a área com status `rascunho` (A-05) |
| Vencida e inativa (Áreas) | em `--neutral-dot`, 14%, tracejada como a operação | `AreasNoMapa.jsx:14-18` |
| Apagada | a forma a 35% | prop pronta, sem uso nas telas |

## O rótulo da área (`EtiquetaDeArea`)

`EtiquetaDeArea({ x, y, largura, texto, uso = 'proibida', rascunho = false })` (`src/mapa/marcadores.jsx:194-202`): a pílula de 22 de altura, raio 11 (de `y` −15 a 7 no ponto), em `--surface` com o contorno `--border`, e o texto em 12 px, peso 600, número tabular, na cor do uso: `--area-operacao`, `--destructive-fg`, ou `--muted-foreground` no rascunho. Não cresce com o zoom (`NoPonto`).

Nenhuma tela usa a `EtiquetaDeArea` (só o `marcadores.jsx` a exporta). As Áreas desenham a mesma pílula na peça delas (`RotuloDaArea`, `AreasNoMapa.jsx:39-66`), e o episódio de Violações e ocorrências tem a pílula própria, embaixo da área, na cor do uso (`PilulaEmbaixo`, `MapaDoEpisodio.jsx:81`, `:151-158` e `:182`: 21 abaixo do círculo no raio, 11 abaixo da caixa no polígono). O `RotuloDaArea`:

- o texto é o código e o nome (`A-01 · Hipercentro BH`), com ` · rascunho` no rascunho (`rotuloNoMapa`, `telas/T01-areas/dados.js:28`);
- a cor do texto é `--muted-foreground` na vencida, na inativa e no rascunho; senão, a do uso (`AreasNoMapa.jsx:49-50`);
- não passa da borda da vista: fica a 8 dela (`AreasNoMapa.jsx:43-48`);
- troca de lado quando bate numa peça do mapa (`ladoDoRotulo`, `:69-77`);
- tem uma folga invisível de 1 em volta (4 no lado trocado) que os nomes do mapa respeitam (`:53-58`);
- no zoom 1 vai sem transformação, pra o texto cair no mesmo pixel do quadro (`:63-64`).

## Teclado e leitor de tela

- Nas Áreas, a forma clicável é `role="button"` com `aria-pressed` (a marcada), o rótulo `A-01 · Hipercentro BH` (`AreasNoMapa.jsx:86`), e `Enter` e espaço marcam; o clique para a propagação, pra não chegar no mapa vazio, e `focavel={false}` tira a forma do Tab (`tabIndex` −1) (`AreasNoMapa.jsx:22-26`).
- O SVG do mapa é `aria-hidden="true"` (`src/mapa/Mapa.jsx:264-265`): o Tab chega na forma, mas o papel, o `aria-pressed` e o rótulo ficam escondidos do leitor de tela. A lista ao lado diz o mesmo em texto.
- A `Area` da peça comum não trata o teclado nem diz `aria-pressed`: com `aoClicar`, ela entra no Tab mas `Enter` e espaço não clicam. Nenhuma tela usa a `Area` comum com clique (o Ao vivo e o episódio a desenham sem clique). Quem construir de novo deve pôr o `onKeyDown` e o `aria-pressed`.
- A cor nunca vem sozinha: o rótulo diz o código e o nome, e a legenda do Ao vivo traz `De operação` e `Proibida` no grupo `Área` (`telas/T05-ao-vivo/pecas/Legenda.jsx:61-63`).

## Toque e celular

- A forma inteira é o alvo; não há círculo de toque à parte.
- Nas Áreas, o rótulo também clica e marca a área (`AreasNoMapa.jsx:51`).

## Movimento

- A forma não se move nem pulsa.
- O mouse em cima sobe o preenchimento em `--dur-fast` (120 ms), `--ease` (`T01.css:39`).
- Desenhando, cada ponto aparece na hora; fechada a forma, o preenchimento aparece em 180 (`03-design-system/movimento.md`, Desenho da área).
- A camada `Áreas de alerta` do Ao vivo aparece em `--dur-base` e some em `--dur-fast` (`.cam-mapa`, `src/ds/app.css:124-127`).
- Marcar uma área, no computador, leva a câmera ao enquadre dela em `--dur-slow` (220 ms) (`src/telas/T01-areas/T01.jsx:100-132`).

## O texto

- O uso, por extenso: `Área de operação` e `Área proibida` (`textoUso`, `telas/T01-areas/dados.js:29`); na legenda, `De operação` e `Proibida`.
- O gatilho: `Alerta ao sair` na operação, `Alerta ao entrar` na proibida (`gatilho`, `dados.js:30`).
- O tamanho: `Raio · 900 m` ou `Polígono · 1,6 km²` (`dados.js:36`).

## O que fazer e o que não fazer

- Use a cor do uso e o contorno do uso: tracejado é operação, contínuo é proibida. As duas leem igual em quem não distingue a cor.
- Marque só uma área por vez, com a lista e o mapa juntos.
- Desenhe as áreas por baixo de tudo (a primeira camada, `CamadasDoAoVivo.jsx:77-79`).
- Não use `--info` nem `--primary` na área: o azul é informação e o lima é ação.
- Ao fazer a área clicável, dê o teclado, o `aria-pressed` e o rótulo com o código e o nome.

## De onde vem no código

- `src/mapa/marcadores.jsx:151-163` (a forma) e `:193-202` (a etiqueta).
- As telas: `telas/T01-areas/pecas/AreasNoMapa.jsx` e `T01.css:38-43`; `telas/T05-ao-vivo/pecas/CamadasDoAoVivo.jsx:77-79` e `src/telas/T05-ao-vivo/dados.js:185-189`; `telas/T09-violacoes-e-ocorrencias/pecas/MapaDoEpisodio.jsx:150-164`.
- As leis: V12 (a operação é azul, a proibida é vermelha); o vocabulário de `leis.md`; `09-interacao/mapa.md` (Área: o contorno engrossa e o nome aparece; o clique marca na lista e abre o painel lateral) e `09-interacao/desenho-de-areas.md`.
