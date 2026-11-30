O cartão preso num ponto do mapa: a caixa de 264 ou 288 em cima ou embaixo do ponto, com o cabeçalho de 40 e o X, o corpo em linhas de rótulo e valor e a seta pro ponto; um por vez, nunca cortado, e no mapa pequeno vira folha de baixo.

`CartaoNoMapa` é um export de `src/mapa/CartaoNoMapa.jsx` (linha 27). No mesmo arquivo: `FolhaNoMapa` (`:104`), o mesmo cartão como folha de baixo; `CartaoOuFolha` (`:145`), que escolhe entre os dois pelo tamanho do mapa; e `Linha` (`:16`), a linha de rótulo e valor. O conteúdo da parada mora em `src/mapa/ParadaNoCartao.jsx`: `CabecalhoDaParada` (`:9`) e `LinhasDaParada` (`:29`). O dos outros cartões do Replay (o cabeçalho do ativo e as linhas do ponto e da parada do ativo) mora na tela, em `src/telas/T06-replay/pecas/MapaReplay.jsx`, e está descrito abaixo. É a casca de todo cartão de ponto do sistema (o mesmo objeto, a mesma peça): a parada é a mesma no Ao vivo, no Replay e na Gestão de viagens, com os mesmos dados.

## Quando usar

- Pra mostrar o detalhe de um ponto clicado no mapa: a parada da rota (Ao vivo, `src/telas/T05-ao-vivo/pecas/CartaoDaParada.jsx:25`; Gestão de viagens, `src/telas/T08-gestao-de-viagens/pecas/MapaDaViagem.jsx:52`; Replay, `src/telas/T06-replay/pecas/MapaReplay.jsx:422`), o posicionamento, o veículo clicado e a parada do ativo no Replay (`MapaReplay.jsx:405-421`).
- Use `CartaoOuFolha` quando a tela não sabe o tamanho do mapa: ele põe o cartão quando cabe e a folha quando não cabe (o Ao vivo e a Gestão de viagens). Quem já sabe o arranjo escolhe direto: o Replay usa `CartaoNoMapa` de 1024 pra cima e `FolhaNoMapa` abaixo (`MapaReplay.jsx:402`).
- Na Gestão de viagens, a parada não entregue não abre o cartão: o clique nela abre a justificativa (`MapaDaViagem.jsx:204-207`); clicar de novo na parada aberta fecha o cartão.

## Quando não usar

- Pra lista ou formulário: o cartão é leitura curta de um ponto. O que pede mais vai pro `PainelLateral` ou pro painel da tela.
- Pra dica de passar o mouse: é a `Dica` (`useDica`).
- Dois ao mesmo tempo: abrir um fecha o outro (C-22).
- Fora de um `Mapa`: a peça lê a câmera (`useMapa`).

## Anatomia

```
div.cartao-mapa.cam-pop[.para-cima] [role="dialog"] [aria-label=rotulo] [data-controle-do-mapa] [data-lado]
  div.cartao-mapa-cab                     ← 40 de altura
    {cabecalho}                           ← ex.: CabecalhoDaParada
    button.bt.g.io.sm [aria-label="Fechar"]  X
  div.cartao-mapa-corpo
    {children}                            ← ex.: LinhasDaParada, feita de div.cm-linha
  span.cartao-mapa-seta.embaixo | .em-cima   ← aria-hidden, aponta pro ponto
```

| Parte | Valor | Onde |
|---|---|---|
| Caixa | `position: absolute`, fundo `--surface`, borda 1 em `--border`, raio `--radius-lg` (10), sombra `--shadow-md`, `cursor: default`; largura da prop (264 ou 288) | `ds/extras.css:367` |
| Posição | centrada no ponto (`left = x − largura / 2`); em cima, o pé a `distancia` do ponto; embaixo, o topo a `distancia` do ponto | `CartaoNoMapa.jsx:85-87` |
| Cabeçalho | `flex`, 8 entre as partes (`--space-2`), 40 de altura, 12 de respiro à esquerda e 6 à direita, a linha de baixo em `--border`, 13, sem quebra | `ds/extras.css:370` |
| X | botão fantasma só ícone, 28 (`.bt.g.io.sm`), ícone `X` de 16 | `CartaoNoMapa.jsx:94`, `ds/pecas.css:127-130` |
| Corpo | coluna com 4 entre as linhas (`--space-1`), respiro 10 em cima, 12 dos lados e embaixo | `ds/extras.css:371` |
| Linha | `.cm-linha`: o rótulo à esquerda e o valor à direita, 12 entre eles, 13/20 | `ds/extras.css:378` |
| Rótulo | `.cm-rot`: `--muted-foreground`, sem quebra | `ds/extras.css:379` |
| Valor | `.cm-val`: alinhado à direita, quebra se precisar | `ds/extras.css:380` |
| Sem valor | `.cm-meia`: a meia-risca `–` em `--muted-foreground` | `ds/extras.css:381`, `ParadaNoCartao.jsx:7` |
| Seta | quadrado de 10 girado 45°, fundo `--surface`, com as duas bordas de fora em `--border`, a 6 pra fora da caixa, no meio | `ds/extras.css:372-374` |

### O cabeçalho da parada

```
span.parada-num.{estado}   o número
b.parada-tit               o nome (ou "Parada N")
span (flex: 1)
span.parada-etq.{estado}   a etiqueta do estado
```

| Parte | Valor | Onde |
|---|---|---|
| Número | disco de 20, anel de 2 em `--muted-foreground`, 11, peso 700, números tabulares | `ds/extras.css:356` |
| Nome | peso 600, corta com reticências | `ds/extras.css:361` |
| Etiqueta | pílula de 20, respiro 8, fundo `--surface-muted`, borda `--border`, texto `--muted-foreground`, 12, peso 500 | `ds/extras.css:362` |

| `estado` | Número | Etiqueta |
|---|---|---|
| `ok` | cheio em `--success`, texto `--primary-foreground` | `Entregue`: `--success-bg`, `--success-brd`, `--success-fg` |
| `erro` | cheio em `--destructive`, texto `--primary-foreground` | `Não entregue`: `--destructive-bg`, `--destructive-brd`, `--destructive-fg` |
| `proxima` | anel `--primary` com o halo de 3 em `--primary-soft` | `Próxima`: `--primary-soft`, texto `--primary-soft-fg` |
| `janela` | anel `--destructive`, texto `--destructive-fg` | `Fora da janela`: como o `erro` |
| `pendente` (padrão) | o anel neutro | `Pendente`: a pílula neutra |

O status do mock vira o `estado` assim (`CartaoDaParada.jsx:11`, `MapaDaViagem.jsx:49`): `entregue` é `ok`, `nao_entregue` é `erro`, `proxima` é `proxima`, `fora_da_janela` é `janela`, e o resto é `pendente`.

### As linhas da parada

Na ordem (`ParadaNoCartao.jsx:29-38`): `Endereço`, `Janela`, `Previsto` e, por último, `Chegada` (a parada feita, `ok` ou `erro`) ou `Estimativa` (a não feita, quando o mock tem). Endereço, Janela e Previsto sem valor mostram a meia-risca. A Janela é a faixa com a meia-risca (`faixa(a, b)`, `dados/formatos.js:54`: `08:00–12:00`). Horários em números tabulares (`tab-num`).

### O cabeçalho do ativo (Replay)

O posicionamento, o veículo clicado e a parada do ativo têm o mesmo cabeçalho: o ativo por extenso, no padrão `código | placa | modelo - ano` (P3), numa linha só (`CabecalhoDoPonto`, `src/telas/T06-replay/pecas/MapaReplay.jsx:173-183`). O ativo fica só ali: o corpo não repete.

```
span.dot                 a bola de 8 na cor do ativo
span.t06-cab-ativo
  b                      o código                  V-014
  small                  a placa, o modelo e o ano  " | MOB-4C21 | VUC 3/4 - 2022"
```

| Parte | Valor | Onde |
|---|---|---|
| Bola | 8, na cor de série do ativo (`--series-1` a `--series-5`), a mesma do trajeto e da lista `Ativos selecionados` | `MapaReplay.jsx:177` |
| Código | peso 600, na cor do texto | `T06.css:105` |
| O resto | ` \| placa \| modelo - ano`, em `--text-meta` (12/16) e `--muted-foreground` | `T06.css:106` |
| A linha | uma só, sem quebra; sem lugar, corta com reticências. Nos 288 do cartão, o texto tem 216, e o `V-014 \| MOB-4C21 \| VUC 3/4 - 2022` cabe inteiro | `T06.css:104` |

### As linhas do ponto (Replay)

O posicionamento e o veículo clicado têm o mesmo corpo (`ConteudoDoPonto`, `MapaReplay.jsx:151-169`), nesta ordem:

| Rótulo | Valor | Exemplo (caso `T06-05`) |
|---|---|---|
| `Data e hora` | a data e a hora com os segundos, em números tabulares (`MapaReplay.jsx:138`) | `16/09/2026 08:25:36` |
| `Ignição` | a etiqueta: `Ligada` em `--success-bg`, `--success-brd` e `--success-fg`; `Desligada` neutra, em `--surface-muted`, `--border` e `--muted-foreground`; pílula de 20, 12 (`T06.css:81-82`) | `Ligada` |
| `Velocidade` | `kmh` (`src/dados/formatos.js:15`), tabular | `31 km/h` |
| `Funcionário` | `matrícula - nome`, que só quebra entre os dois (`PessoaSeg`, `src/dados/blocos.jsx:38-41`) | `20418 - Anderson Ribeiro` |
| `Rota` | o código; entre duas paradas, ` · entre a N e a N`; numa parada, ` · na parada N` (`MapaReplay.jsx:145-150`) | `R-014 · entre a 3 e a 4` |
| `Km no intervalo` | `km` (`src/dados/formatos.js:12`), tabular | `2,7 km` |
| `Endereço` | como o mock escreve | `Av. do Contorno, 8120` |

### As linhas da parada do ativo (Replay)

O card que o ponto parado abre (`ConteudoDaParada`, `MapaReplay.jsx:435-448`), nesta ordem:

| Rótulo | Valor | Exemplo (caso `T06-04`) |
|---|---|---|
| `Início` | a data e a hora com os segundos, tabular | `16/09/2026 09:07:00` |
| `Fim` | como o Início | `16/09/2026 09:21:00` |
| `Tempo parado` | a bola de 12 na cor da faixa, a mesma do ponto no mapa e da legenda (o contorno de 2 na cor e o miolo a 50%; `Bola`, `MapaReplay.jsx:106-108`, `T06.css:73`), 6 de vão e a duração (`duracaoMin`, `src/dados/formatos.js:72`) | `14 min` |
| `Coordenadas` | a latitude e a longitude com 5 casas e vírgula decimal, separadas por `; ` (`MapaReplay.jsx:139`), tabular | `-19,93616; -43,99226` |
| `Endereço` | como o mock escreve | `Via Expressa · Gameleira` |

Sem valor, toda linha dos três cartões mostra a meia-risca em `--muted-foreground` (`.t06-meia`, `T06.css:80`), como a parada da rota.

## Props

`CartaoNoMapa` (`CartaoNoMapa.jsx:27`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `aberto` | booleano | obrigatório | mostra ou esconde; fechando, fica montado com o último conteúdo até sair |
| `ponto` | `{ x, y }` na base | obrigatório | onde o cartão se prende (passe `P(lat, lng)`) |
| `lado` | `'cima'` ou `'baixo'` | `'cima'` | o lado pedido; o cartão vai pro outro se não couber |
| `distancia` | número (px) | `27` | do ponto até a borda do cartão (o tamanho do marcador mais a seta) |
| `largura` | número (px) | `264` | 264 ou 288 |
| `rotulo` | texto | nenhum | o `aria-label` do diálogo; também é a chave que decide o lado e o ajuste de novo |
| `cabecalho` | nó | nenhum | o que vai no cabeçalho, antes do X |
| `children` | nó | nenhum | o corpo |
| `aoFechar` | função | nenhum | o X e o Esc |
| `aoAjustar` | função `(dx, dy)` | anda a câmera | quem ajeita a câmera pro cartão caber; sem ela, a câmera anda `dx`, `dy` em `--dur-base`, podendo passar do recorte (`alem`). O Replay passa a dele, que faz o mesmo (`MapaReplay.jsx:368`) |
| `topo` | número (px) | `72` | o que fica livre em cima (a barra do player); o Ao vivo usa 16 |

`FolhaNoMapa` (`:104`): `aberto`, `rotulo` (vira o título da folha), `cabecalho`, `children`, `aoFechar`, `ponto`, `semCabecalhoNaFolha` (não repete o cabeçalho dentro da folha) e `classeDoCorpo`.

`CartaoOuFolha` (`:145`): as props do cartão mais `compacto` (força a folha com `true` ou o cartão com `false`).

`CabecalhoDaParada`: `n` (número), `nome` (padrão `Parada N`), `estado` (padrão `pendente`). `LinhasDaParada`: `endereco`, `janela`, `previsto`, `chegada`, `estimativa`. `Linha`: `rotulo` e `children`.

Os valores de cada tela:

| Cartão | `lado` | `distancia` | `largura` | `topo` |
|---|---|---|---|---|
| Parada da rota, Ao vivo | cima | 26 | 288 | 16 |
| Parada da rota, Gestão de viagens | cima | 26 | 288 | 72 (o player em cima) |
| Parada da rota, Replay | cima | 26 | 288 | 72 (o padrão) |
| Posicionamento, Replay | cima | 27 | 288 | 72 |
| Veículo clicado, Replay | baixo | 30 | 288 | 72 |
| Parada do ativo, Replay | cima | 30 | 288 | 72 |

O conteúdo da parada da rota muda de fonte por tela, com a mesma peça: no Ao vivo e na Gestão de viagens vem de `viagens.json` (o nome é o `local`, o endereço já vem com o bairro, a chegada é o `realizado` da feita e a estimativa é a da não feita); no Replay vem de `rotas.json` e do instante do player (o nome é o `cliente`, o endereço é `endereco · bairro`, o estado e a chegada são os do instante, sem estimativa; `MapaReplay.jsx:422-431`).

Todos os cartões usam 288: com 264, o rótulo `Funcionário` empurraria o nome pra segunda linha (`MapaReplay.jsx:400-401`).

## O lado e a câmera

Ao abrir (`CartaoNoMapa.jsx:35-83`):

1. O lado: o pedido, se o cartão couber nele, contando o que a câmera ainda anda até o recorte (`folga`); senão o outro, se couber lá; sem lugar nos dois, o de mais espaço. O espaço embaixo desconta 40 do pé (a atribuição); o de cima desconta o `topo`. O lado é decidido antes de pintar.
2. O ajuste: a câmera anda o mínimo pro cartão ficar inteiro, a 16 das bordas dos lados, abaixo do `topo` e acima dos 40 do pé.
3. Os controles: se o cartão cai em cima de uma peça marcada com `data-obstaculo` (Camadas, os botões, a legenda; a atribuição não conta), a câmera anda de lado o mínimo pra livrar, com 8 de folga.

O lado e o ajuste se decidem de novo quando o `rotulo` muda (outro ponto) ou quando o cartão fecha e abre. Arrastar o mapa com o cartão aberto leva o cartão junto com o ponto, sem novo ajuste: o cartão pode sair pela borda (o `.map` corta).

Aberto na mesma montagem do `Mapa` (a tela que já abre com o cartão, pelo `?ref=`), o cartão decide o lado e o ajuste antes de o mapa medir a caixa: a conta usa a vista de tamanho 0, e a câmera anda o que não precisava. Na prévia isso desloca o cartão; por isso ela abre no quadro seguinte, como faz o clique. No código, o `CartaoOuFolha` escapa disso (antes de medir ele põe a folha), mas o Replay usa o `CartaoNoMapa` direto (`MapaReplay.jsx:402`) e abre o popup na montagem nas referências T06-04, T06-05, T06-11 e T06-12.

`FolhaNoMapa` (`:104-140`) também ajeita a câmera ao abrir: com o mapa coberto pela folha (o Replay de tela inteira), o ponto vai pra 28% da altura; com o mapa em cima da folha (a Gestão de viagens no celular), pro meio dele, abaixo do player. Só anda se o ponto estiver fora (abaixo de 40% ou acima de 72 no primeiro caso; a mais de 25% da altura do alvo no segundo; a menos de 32 das bordas dos lados).

`CartaoOuFolha` (`:145-150`) põe a folha quando o mapa tem menos de `topo + distancia + 240` de altura ou menos de `largura + 32` de largura. Com 288 e 26, o cartão pede 320 de largura e, no Ao vivo (`topo` 16), 282 de altura; na Gestão de viagens (`topo` 72), 338. Antes de o mapa medir a caixa (`tam` 0), a conta dá folha; depois de medir, troca pro cartão se couber.

## Estados

| Estado | Como fica |
|---|---|
| Fechado | nada montado |
| Aberto já na montagem | aparece direto em `aberto`, sem a entrada (`usePresenca`, `ds/presenca.js:26-33`) |
| Entrando | aparece e anda 4 (`--space-1`) na direção em que abre: em cima do ponto, vem de 4 abaixo; embaixo, de 4 acima |
| Aberto | a caixa, o cabeçalho, o corpo e a seta pro ponto |
| Saindo | só apaga, sem andar, com o último conteúdo; `pointer-events: none` |
| Sem valor numa linha | a meia-risca em `--muted-foreground` |
| Sem lugar no mapa | vira folha de baixo (`CartaoOuFolha`) |

## Teclado e leitor de tela

- O cartão é `role="dialog"` com `aria-label` (`Parada 9`; no Replay, `Posicionamento N de T do` e o ativo, `O ponto do` e o ativo, `Parada do` e o ativo; `MapaReplay.jsx:406-423`).
- Esc com o foco dentro do cartão fecha (`CartaoNoMapa.jsx:91`). As telas que abrem o cartão da parada também escutam o Esc no documento enquanto ele está aberto (`CartaoDaParada.jsx:15-20`, `MapaDaViagem.jsx:40-47`).
- O X é um botão com `aria-label="Fechar"`.
- O cartão não rouba o foco ao abrir; o marcador que abriu segue com o foco.
- O cartão é `data-controle-do-mapa`: apertar nele não começa arrasto do mapa.

## Toque e celular

- No celular e no mapa baixo ou estreito, o cartão sobe como folha de baixo (`FolhaNoMapa`, C-132): o título da folha é o `rotulo`, o cabeçalho do cartão vai dentro dela (`.cab-na-folha`, sem a altura fixa, com 16 de respiro e a linha de baixo), e o corpo com 12 em cima e 16 dos lados e embaixo (`ds/extras.css:375-377`).
- Com `pointer: coarse`, o X de 28 ganha 9 de alvo de cada lado (`.bt.sm::before` e `.bt.sm.io::before`, `ds/extras.css:241`, `:243`): 46 por 46.
- Tocar no mapa vazio fecha (a tela passa `aoClicarMapa` que fecha).

## Movimento

| O quê | Duração | Token |
|---|---|---|
| Entrada: opacidade e 4 na direção em que abre | 180 | `--dur-base`, `--ease` (`.cam-pop`, `ds/app.css:67-73`) |
| Saída: só opacidade | 120 | `--dur-fast` |
| O ajuste da câmera | 180 | `--dur-base` |
| A folha (no celular) | sobe em 220, desce em 180 | `--dur-slow`, `--dur-base` |

Com reduzir movimento, tudo vai na hora.

## Texto

- O nome da parada é o `local` do mock (`Drogaria Centro Sul`); sem nome, `Parada 9`.
- As etiquetas: `Entregue`, `Não entregue`, `Próxima`, `Fora da janela`, `Pendente`.
- Os rótulos das linhas: `Endereço`, `Janela`, `Previsto`, `Chegada`, `Estimativa`.
- O endereço vem como o mock escreve: `Av. Afonso Pena, 1500 · Centro` (rua, número, o ponto médio e o bairro).
- A janela é a faixa com a meia-risca: `08:00–12:00`. O horário vai em `HH:MM`.
- Sem valor: a meia-risca, nunca vazio nem "sem dado".
- Nos cartões do Replay, o cabeçalho é o ativo por extenso (`V-014 | MOB-4C21 | VUC 3/4 - 2022`), e os rótulos são `Data e hora`, `Ignição`, `Velocidade`, `Funcionário`, `Rota`, `Km no intervalo` e `Endereço` no ponto, e `Início`, `Fim`, `Tempo parado`, `Coordenadas` e `Endereço` na parada do ativo. A data e hora desses cartões vai com os segundos (`16/09/2026 08:25:36`), e o funcionário, com a matrícula (`20418 - Anderson Ribeiro`).

Exemplos do mock (`viagens.json`, R-014 de 17/09/2026):

| Parada | Cabeçalho | Linhas |
|---|---|---|
| 9 | `Drogaria Centro Sul` · `Próxima` | Endereço `Av. Afonso Pena, 1500 · Centro`; Janela `08:00–12:00`; Previsto `11:25`; Estimativa `11:31` |
| 3 | `Hortifruti Gutierrez` · `Não entregue` | Endereço `R. Mato Grosso, 99 · Gutierrez`; Janela `07:00–12:00`; Previsto `07:35`; Chegada `07:52` |
| 10 | `Conveniência Barro Preto` · `Fora da janela` | Endereço `R. Araguari, 600 · Barro Preto`; Janela `08:00–12:00`; Previsto `11:55` |

## Faça e não faça

| Faça | Não faça |
|---|---|
| Um cartão por vez: abrir outro fecha o aberto | Empilhar cartões |
| Deixe a peça escolher o lado e ajeitar a câmera | Posicionar o cartão à mão ou deixar ele cortado |
| Use 288 quando o rótulo é longo | Deixar o valor quebrar por falta de largura |
| No mapa pequeno, use `CartaoOuFolha` | Espremer o cartão num mapa baixo |
| Use `CabecalhoDaParada` e `LinhasDaParada` pra toda parada | Montar outro cartão de parada com outros rótulos |
| Abra o cartão depois que o mapa mediu a caixa (no clique) | Abrir na mesma montagem do mapa: o ajuste mede a vista de 0 e a câmera anda errado |

## De onde vem no código

- `src/mapa/CartaoNoMapa.jsx:15-23` (`Linha`), `:27-100` (`CartaoNoMapa`), `:104-140` (`FolhaNoMapa`), `:145-150` (`CartaoOuFolha`).
- `src/mapa/ParadaNoCartao.jsx:6` (os rótulos do estado), `:9-18` (`CabecalhoDaParada`), `:29-38` (`LinhasDaParada`).
- CSS: `src/ds/extras.css:356-381`; `src/ds/app.css:67-73` (`.cam-pop`).
- No pacote: `M2.CartaoNoMapa`, `M2.FolhaNoMapa`, `M2.CartaoOuFolha`, `M2.Linha`, `M2.CabecalhoDaParada`, `M2.LinhasDaParada` (dentro de um `M2.Mapa`, dentro do `M2.Provedor`).

Leis e decisões: C-22 (dois cartões nunca se sobrepõem), C-35 (o ponto fica inteiro ou fora; a câmera se ajeita o mínimo), C-132 (no celular, uma folha por vez), M3 e M5 (entra com a duração dela, sai com a de baixo; só opacidade e posição), P3 (o ativo no cabeçalho dos popups do Replay), V7 (sombra só no que flutua). Movimento em `03-design-system/movimento.md` (popup do posicionamento e card Parada).
