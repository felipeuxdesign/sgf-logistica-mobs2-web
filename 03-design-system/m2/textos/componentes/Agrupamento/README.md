Os veículos que caem juntos na tela viram um círculo em primary com a conta. O clique aproxima um degrau pra separar; os que dividem o mesmo ponto, que aproximar não separa, abrem em roda em volta dele.

`Agrupamento` é um export de `src/mapa/marcadores.jsx` (linhas 140-149). A peça é só o desenho e o alvo: quem decide quem se junta é a tela, a cada zoom. Só o Ao vivo agrupa, e ele usa uma cópia com o mesmo desenho e o que a tela tem a mais (a dica, o anel do foco, o alvo de toque, o aberto da roda): `MarcadorDoAgrupamento`, `telas/T05-ao-vivo/pecas/marcadores.jsx:69-88`.

## Quando usar

- No mapa da frota (o Ao vivo), quando dois ou mais veículos ficam a menos de 26 px um do outro na tela (o tamanho do marcador), pra eles não se cobrirem.
- Pros veículos parados no mesmo ponto (o pátio da UO): eles ficam no ponto deles, um em cima do outro, e o agrupamento mostra quantos são. Espalhar o pátio numa fileira ao lado do ponto põe os veículos numa rua que não é a deles.

## Quando não usar

- Pro ativo em foco: ele fica de fora do agrupamento e por cima de todos (`CamadasDoAoVivo.jsx:76-77` e `:149`).
- Pra paradas, áreas ou UOs: não se agrupam.

## Anatomia

Em px de tela, centrado no ponto médio dos veículos do grupo (`CamadasDoAoVivo.jsx:125`):

| Parte | Medida | Cor |
|---|---|---|
| O halo | círculo de r 22, opacidade 0,25 | `--primary` |
| O disco | círculo de r 16, contorno de 3 | fundo `--primary`, contorno `--surface` |
| A conta | o número de veículos, Inter 12 px, peso 700, centrado, `y` 4,5 | `--primary-foreground` |

A roda aberta, em px de tela (`naRoda`, `CamadasDoAoVivo.jsx:45-56`; `Fios`, `:57-62`):

| Parte | Medida | Cor |
|---|---|---|
| O raio da roda | 56 do centro; com mais de 4, a volta inteira e o raio que deixa 48 entre os centros | |
| O passo | 90 graus entre um veículo e o outro, em volta do lado de fora da UO mais perto; com mais de 4, a volta dividida por igual | |
| O fio | do ponto até cada veículo, traço 1,5, ponta redonda | `--muted-foreground` |
| Os veículos | a peça Veículo inteira, com o código em cima e a seta | a cor do estado |

O lado de fora é a direção que vai da UO mais perto até o ponto (`paraFora`, `:41-44`): a roda não cobre o armazém nem o nome dele.

O mapa é claro nos dois temas (`src/mapa/Mapa.jsx:258`): o disco é o roxo (`#4f007d`) com a conta branca (`#ffffff`). Fora dele, só a edição das Rotas enche um marcador de `--primary` (a parada destacada, a levantada e a gota do local novo, `telas/T02-rotas/MapaDaRota.jsx:56-93`).

## Props

`Agrupamento({ x, y, n, aoClicar, rotulo })` (`src/mapa/marcadores.jsx:141`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `x`, `y` | número | nenhum | o ponto na base: a média dos pontos do grupo |
| `n` | número | nenhum | a conta, quantos veículos estão juntos |
| `aoClicar` | função | nenhum | com ela, o agrupamento vira alvo: `data-alvo-do-mapa`, `role="button"`, `tabIndex` 0 |
| `rotulo` | texto | nenhum | o `aria-label`, só com `aoClicar` |

A cópia do Ao vivo tem também `dica` (os códigos) e `aberto` (o `aria-expanded`, só no agrupamento que abre em roda).

A peça comum não põe `cursor: pointer` nem trata o teclado; a cópia do Ao vivo põe os dois (`.t05-alvo-mapa`, `T05.css:129`; `tecla`, `pecas/marcadores.jsx:16`).

## A regra de juntar (Ao vivo)

`agrupa(veiculos, z)` (`CamadasDoAoVivo.jsx:22-32`):

1. O limite é 26 px na tela, ou `26 / z` na base.
2. Na ordem da lista, cada veículo ainda solto puxa todos os outros soltos a menos do limite dele.
3. O grupo de um fica como veículo; o de dois ou mais vira o agrupamento, no ponto médio.
4. A conta é refeita a cada zoom: aproximando, o limite na base encolhe e o grupo se desfaz. O grupo do mesmo ponto não se desfaz: é o pátio.

O mesmo ponto é o mesmo lugar na base, a meia unidade (`chaveDoPonto` e `noMesmoPonto`, `:38-39`). Com o mock (`04-dados/mock/aovivo.json`), nenhum par de veículos na rua fica a menos de 26 px em zoom nenhum, e os do pátio dividem o ponto, três em cada UO (V-031, V-055 e V-059 no CD Barreiro; V-022, V-044 e V-057 no CD Contagem): o agrupamento do protótipo é o do pátio (medido nas posições do mock). A peça comum aparece também na Vitrine, com `n={3}` (`src/ds/Vitrine.jsx:112`).

O ativo em foco não entra na conta. Quando ele divide o ponto com um agrupamento, ele fica por cima, no lugar dele, e o agrupamento dos outros sai de trás dele, 21 px pra baixo e 21 px pro lado de fora, com a conta à vista (`CamadasDoAoVivo.jsx:133-138`).

## Estados

| Estado | Como fica | Onde |
|---|---|---|
| Repouso | o halo, o disco e a conta | |
| Mouse em cima | a dica com os códigos juntos, no formato `V-031, V-055 e V-059` | `CamadasDoAoVivo.jsx:142` |
| Foco do teclado | o anel de r 25 em `--primary`, traço 2, só com `:focus-visible` | `.t05-anel`, `pecas/marcadores.jsx:84`, `T05.css:132-133` |
| Clique, na rua | a câmera aproxima um degrau em volta do agrupamento | `T05.jsx:393-396` |
| Clique, no mesmo ponto ou no último degrau | abre a roda: os veículos em volta do ponto, cada um com o fio até ele; o agrupamento fica no centro, com `aria-expanded` | `CamadasDoAoVivo.jsx:144`, `T05.jsx:397` |
| Roda aberta | escolher um veículo, clicar fora, o `Esc`, mudar o zoom ou clicar de novo no agrupamento fecham | `CamadasDoAoVivo.jsx:80-89` |

Os degraus de zoom: 0,5, 0,75, 1, 1,5, 2, 3 e 4 (`DEGRAUS`, `src/mapa/Mapa.jsx:21`).

## Teclado e leitor de tela

- O rótulo diz a conta, os códigos e o que o clique faz. Na rua: `<n> ativos juntos: <códigos>. Aproximar`. No mesmo ponto: `<n> ativos no mesmo ponto: <códigos>`, com o `aria-expanded` dizendo se a roda está aberta (`CamadasDoAoVivo.jsx:143`), como `3 ativos no mesmo ponto: V-031, V-055 e V-059`.
- O SVG do mapa é `aria-hidden="true"` (`src/mapa/Mapa.jsx:264-265`): o Tab chega no agrupamento e nos veículos da roda, mas o papel e o rótulo ficam escondidos do leitor de tela.
- A lista de códigos junta com vírgula e o último com ` e ` (`juntaCodigos`, `:63`).
- No Ao vivo, `Enter` e espaço clicam (o embrulho). A peça comum sozinha não: com `aoClicar`, ela entra no Tab mas o teclado não clica (conferido na prévia). Quem construir de novo deve pôr o `onKeyDown`.

## Toque e celular

- O desenho tem 44 de diâmetro com o halo (r 22) e 32 no disco. No Ao vivo, o círculo transparente de r 22 com `pointer: coarse` garante os 44 (`.t05-toque`, `pecas/marcadores.jsx:78`).
- Na roda, os veículos ficam a mais de 44 um do outro (73 com três), e cada um tem o alvo de 44 dele.

## Movimento

- O agrupamento não se move nem pulsa; aparece e some no lugar quando a conta muda.
- O clique na rua anda a câmera um degrau em `--dur-base` (180 ms), `--ease` (`zoomEm(..., true)`, `Mapa.jsx:139`).
- A roda e os fios entram como uma camada do mapa: aparecem em 180 e somem em 120 (`movimento.md`, Mapa, Camadas; a `Camada` de `CamadasDoAoVivo.jsx:15-19`).

## O texto

- A conta é só o número (`3`).
- A dica: os códigos (`V-031, V-055 e V-059`). O rótulo: `<n> ativos juntos: <códigos>. Aproximar`, ou `<n> ativos no mesmo ponto: <códigos>`.

## O que fazer e o que não fazer

- Junte só o que se cobre na tela, com o limite do tamanho do marcador (26), e refaça a conta a cada zoom.
- Deixe os parados no mesmo ponto no ponto deles, juntos no agrupamento; não espalhe o pátio pra uma rua que não é a dele.
- Faça o clique aproximar em volta do agrupamento da rua; no mesmo ponto, e no último degrau, abra a roda, com o fio de cada veículo até o ponto.
- Deixe o ativo em foco fora do grupo e por cima; se ele divide o ponto, tire o agrupamento de trás dele pra conta aparecer.
- Não ponha número que não seja a conta dos veículos do grupo.

## De onde vem no código

- `src/mapa/marcadores.jsx:140-149`.
- `telas/T05-ao-vivo/pecas/marcadores.jsx:69-88` (a cópia do Ao vivo), `CamadasDoAoVivo.jsx:22-63` (juntar, o mesmo ponto, a roda, os fios) e `:124-149` (desenhar), `T05.jsx:391-398` (o clique).
- As leis: V12 (o lima é ação); `09-interacao/mapa.md` (o alvo de 24 e 44); `03-design-system/movimento.md`, Mapa (zoom pelos botões, 180; camadas, 180 e 120).
