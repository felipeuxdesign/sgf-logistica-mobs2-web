# A ferramenta de desenho da área

A área se desenha no mapa de verdade: clicando ponto a ponto, fechando a forma, arrastando os cantos, mudando o raio. É a parte do protótipo que mais precisa parecer ferramenta, como as de desenho de cerca dos sistemas de frota e dos mapas do Google. Os quadros mostram dois instantes (T01-02, desenhando, e T01-06, editando); este arquivo descreve o caminho inteiro.

Onde aparece: Nova área, passo 1 (T01-02); Editar forma de uma área que existe (T01-06); e, com as mesmas regras de ponto e raio, o local do Controle de passagem (T07-01). Aparência das alças, do contorno e do preenchimento: folhas 12 ("Áreas no mapa") e 15 ("Nova área").

## O que tem na tela (T01-02)

- No painel do assistente: `Nome da área *`, `Uso *` (Área de operação, que alerta quando sai; Área proibida, que alerta quando entra) e `Forma`, com o alternador `Polígono` e `Raio`.
- No mapa: a dica `Clique no primeiro ponto pra fechar a forma` e os botões `Desfazer ponto` e `Importar KML`. Com o mouse, no primeiro ponto e no fechar, a dica vai pra junto da mira (A dica no ponteiro, embaixo).
- No rodapé: `Cancelar`, o bloqueio `Feche a forma no mapa` e `Continuar`, apagado até a forma fechar.

Nenhum botão novo entra. Tudo o que está abaixo acontece com esses controles, o mouse, o toque e o teclado.

## Polígono

| Passo | O que a pessoa faz | O que o mapa mostra |
|---|---|---|
| Começar | escolhe Polígono (já vem marcado) e leva o ponteiro pro mapa | o cursor vira uma mira, e a dica do mapa sai do alto e vai junto dele: `Clique no mapa pra pôr o primeiro ponto`. Posto o primeiro ponto, ela volta pro alto |
| Pôr um ponto | clica no mapa | o ponto aparece na hora, com a alça. Do último ponto até o ponteiro corre uma linha tracejada, que acompanha o ponteiro sem atraso |
| Seguir | clica de novo, quantas vezes quiser | cada trecho fechado vira linha cheia; o tracejado continua do último ponto. A dica, no alto, diz `Clique pra pôr o próximo ponto` e, do terceiro ponto em diante, `Clique no primeiro ponto pra fechar a forma`; o cursor fica limpo pra ver onde vai o próximo ponto |
| Mover o mapa no meio | arrasta (aperta, anda mais de 4 e solta) | o mapa anda e nenhum ponto é criado. Clique é apertar e soltar no mesmo lugar |
| Aproximar no meio | roda do mouse, pinça ou os botões | o zoom funciona normal; os pontos ficam no lugar deles no mapa |
| Desfazer | `Desfazer ponto`, ou Backspace, ou Ctrl + Z (Cmd + Z no Mac) | some o último ponto. Sem ponto nenhum, o botão apaga |
| Fechar | clica no primeiro ponto (ele cresce quando o ponteiro chega perto, a partir de 3 pontos, e a dica vai pra junto da mira com `Clique pra fechar a forma`, como o "Fechar forma" do Google Earth; saindo de perto, ela volta pro alto), ou dá duplo clique no último ponto, ou aperta Enter | o contorno fecha, o preenchimento aparece em 180, as alças ficam nos cantos e a dica do mapa passa a `Arraste os cantos pra ajustar` |
| Depois de fechar | nada mais se clica pra criar ponto | o bloqueio `Feche a forma no mapa` some e o `Continuar` acende. A medida aparece no painel, no formato da lista: `Polígono · 0,8 km²` |

Regras:

- **Menos de 3 pontos não fecha.** O primeiro ponto só vira alvo de fechar a partir do terceiro.
- **A forma não se cruza.** Se o trecho novo cruzaria um trecho já desenhado, o tracejado fica na cor de erro e o clique não cria o ponto; a dica do mapa diz `A forma não pode se cruzar`. Vale também ao arrastar um canto: ele não passa por cima de outro lado.
- **A área de fechar é generosa**: 12 em volta do primeiro ponto no mouse, 22 no toque.
- **O ponteiro perto da borda do mapa**, com o botão apertado num canto, faz o mapa andar sozinho naquela direção.

## A dica no ponteiro (piloto 34, 01/12)

O jeito do Google Earth, que a pessoa já conhece (lei de Jakob): lá, a dica `Adicione o primeiro ponto` anda com o cursor, e em cima do primeiro ponto aparece `Fechar forma`.

- **Nos dois momentos do Google Earth**, com o mouse em cima do mapa, a dica sai do alto e vai junto da mira, sem atraso: antes do primeiro ponto (`Clique no mapa pra pôr o primeiro ponto`; no Raio, antes do centro, `Clique no centro da área`) e em cima do primeiro ponto, a partir do terceiro (`Clique pra fechar a forma`). Fica embaixo e à direita da mira, a 16 (`--space-4`); perto da borda, vira pro outro lado, e nunca chega a menos de 8 (`--space-2`) da borda do mapa.
- **Entre um ponto e outro, ela fica no alto**, como antes, e o cursor fica limpo. É o jeito do Google Earth, e não o do Leaflet.draw, que segue o cursor o tempo todo: a nossa pílula tem 32 de altura e chega a 323 de largura, e num mapa de 640 × 452 taparia o lugar do próximo ponto.
- **Entra com o fade da dica** nas duas trocas, pro cursor e de volta pro alto, em `--dur-fast` (`03-design-system/movimento.md`, Dica), sem a espera do mouse parado: é o próximo passo, não uma ajuda.
- **Em cima de um botão do mapa** (o zoom, `Desfazer ponto`, `Importar KML`), ela apaga, como no Google Earth, e volta no cursor quando ele volta pro mapa.
- **Fora do mapa, no toque e no teclado**, ela fica no alto, como sempre esteve: no toque não existe mouse em cima, e nada depende dele (lei P7). Fechada a forma, `Arraste os cantos pra ajustar` também fica no alto.
- Ela não pega o clique, e no cursor não afasta os nomes do mapa (deixa de ser obstáculo enquanto anda).

## Ajustar a forma (depois de fechar, e no Editar forma)

| Gesto | O que faz |
|---|---|
| Arrastar um canto | muda aquele ponto; o contorno e o preenchimento acompanham sem atraso, e a medida troca no lugar |
| Arrastar a alça do meio de um lado | cria um ponto novo ali e já o arrasta. A alça do meio é a do canto em tamanho menor e mais apagada, e só aparece com o ponteiro perto do lado (no toque, sempre) |
| Tirar um ponto | clica no canto pra marcar (a alça fica cheia) e aperta Delete ou Backspace; ou duplo clique no canto. Com 3 pontos, não tira: a dica diz `A forma precisa de 3 pontos` |
| Arrastar a forma inteira | não existe: mover a área é mover os cantos. Arrastar por dentro da forma move o mapa |
| Desfazer | `Desfazer` (no Editar forma) e `Desfazer ponto` (na Nova área), Backspace sem canto marcado, ou Ctrl + Z: volta um passo de cada vez, do mais novo pro mais velho (mover, criar e tirar ponto, fechar). Desfazer o fechamento reabre a forma no último ponto |
| Trocar pra Raio com forma desenhada | pede confirmação no próprio alternador: a dica `Trocar apaga o desenho` e o segundo clique troca. Sem desenho, troca direto |

## Raio

| Passo | O que a pessoa faz | O que o mapa mostra |
|---|---|---|
| Começar | escolhe Raio | a dica do mapa passa a `Clique no centro da área` |
| Centro | clica no mapa | o ponto do centro aparece, e um círculo cresce do centro até o ponteiro, com o raio em metros ao lado do ponteiro |
| Tamanho | clica de novo (ou aperta, arrasta e solta num gesto só) | o círculo fixa, com a alça na borda, à direita do centro. A forma está fechada: o `Continuar` acende |
| Ajustar | arrasta a alça da borda, ou o centro, ou digita no campo `Raio`, em metros | o círculo acompanha; o campo e o mapa andam juntos, como no Controle de passagem (`O círculo no mapa acompanha`) |

- O raio vai de 50 a 5.000 metros, o mesmo limite do Controle de passagem. Fora disso, o círculo para no limite e o campo mostra `Entre 50 e 5.000 metros.`
- O raio arredonda de 10 em 10 metros ao arrastar; no campo, vale o número digitado.
- A medida no painel segue a lista: `Raio · 350 m`.

## Importar KML

O botão abre o seletor de arquivo; arrastar o arquivo pro mapa também vale. O arquivo é lido de verdade (P-06):

- um polígono só: ele entra no lugar do desenho, já fechado, com as alças, e a câmera enquadra a forma. O alternador vai pra Polígono;
- sem polígono, ou com mais de um: recusa, e o aviso diz o que falta, com o texto de `02-telas/T01-areas/textos.md`;
- com desenho em curso, importar pede a mesma confirmação de trocar a forma.

## Editar a forma de uma área que existe (T01-06)

- O `Editar área` do painel lateral abre o assistente na revisão; o Editar do cartão da forma leva pro mapa em modo de edição.
- A faixa do mapa diz `Editando A-01 · arraste os cantos`, com `Desfazer` e `Salvar forma`. As outras áreas ficam apagadas e não se clicam.
- `Salvar forma` só acende com mudança. Salvar cria a versão seguinte (a regra 7 da tela), o toast confirma e a lista mostra a versão nova e a medida nova.
- Sair com mudança sem salvar abre o Sair sem salvar (C-53).

## A medida

A área do polígono e o raio saem do próprio desenho: é a única conta de geometria que o protótipo faz (P-19). O polígono em quilômetros quadrados, com uma casa (`0,8 km²`), calculado pelos pontos em latitude e longitude; o raio em metros, sem casa. Abrindo o caso desenhado (T01-02, Entorno da Savassi), a forma do mock dá o `0,8 km²` do quadro.

## No toque

- Toque cria ponto; arrastar move o mapa; pinça aproxima.
- Toda alça tem 44 de área de toque, com o desenho do tamanho de sempre.
- Sem tracejado até o ponteiro (não há ponteiro): a linha aparece entre os pontos já postos.
- Fechar: tocar no primeiro ponto, que fica maior a partir do terceiro.
- No celular, o desenho segue o que a folha 17 diz sobre o que fica no computador: se a Nova área do celular não tem o passo de desenho, o passo mostra o aviso da folha e o Importar KML continua valendo.

## Teclado e leitor de tela

- Com o foco no mapa em modo de desenho: setas movem a mira de 8 em 8 (com Shift, de 1 em 1), Enter põe um ponto, Enter em cima do primeiro ponto fecha, Backspace desfaz.
- Cada canto é alcançável por Tab; com um canto em foco, as setas movem o canto e Delete tira.
- A cada ponto, o leitor ouve `Ponto 4 de 4` e, ao fechar, `Forma fechada, 0,8 quilômetro quadrado`.

## Movimento

O ponto aparece na hora; a linha segue o ponteiro sem atraso; o preenchimento aparece em 180 ao fechar; a câmera enquadra em 220 ao importar. Nada pulsa, e nenhuma alça tem mola (`03-design-system/movimento.md`).

## Como conferir

1. Nova área: desenhar um polígono de 6 pontos, movendo e aproximando o mapa no meio, desfazer dois pontos, fechar pelo primeiro ponto. `Continuar` acende e a medida aparece.
2. Arrastar um canto, criar um ponto pelo meio de um lado, tirar um ponto, desfazer tudo até reabrir a forma.
3. Tentar cruzar a forma: o ponto não entra e a dica explica.
4. Trocar pra Raio com a confirmação, marcar centro e tamanho, digitar 5200 no campo e ver o limite.
5. Importar a amostra de KML de `06-prototipo/amostras/`; importar um arquivo sem polígono e ver a recusa.
6. Editar forma da A-01: mover um canto, Salvar forma, ver a versão 3 na lista.
7. Tudo de novo no tablet (toque) e com o teclado.
