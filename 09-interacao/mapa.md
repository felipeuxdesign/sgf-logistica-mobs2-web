# O mapa em uso

O mapa do protótipo é código próprio sobre a base de `05-recursos/mapa/` (P-08). Os quadros mostram o mapa parado; aqui está como ele responde. A aparência de cada peça está nas folhas 11 e 12.

## Em todo mapa

| Gesto | O que faz |
|---|---|
| Arrastar com o mouse ou com um dedo | move o mapa, seguindo o gesto, sem atraso e sem inércia. O cursor vira a mão fechada enquanto arrasta |
| Roda do mouse, pinça e duplo clique | aproximam e afastam em volta do ponteiro (ou do meio da pinça). A página não rola com o ponteiro em cima do mapa |
| Botões de mais e de menos | um degrau de zoom, em 180. No fim da escala, o botão apaga, com a dica |
| Botão de enquadrar, onde o quadro tem | volta a câmera pro enquadre da tela (o que está marcado, ou a UC) em 220 |
| Camadas | abre o painel de camadas; cada chave liga e desliga o que o mapa desenha, e a legenda acompanha. Satélite e Trânsito ficam desligados, com a dica (P-08) |
| Legenda | abre e fecha no clique; mostra só o que está no mapa naquele momento |
| Teclado, com o foco no mapa | setas movem, mais e menos aproximam e afastam; cada marcador é alcançável por Tab. O foco do teclado é o anel de 2 com folga de 2 por cima do marcador; no veículo, por fora do anel duplo da seleção (r 23,6), no mesmo lugar com o veículo em foco ou não, pra o foco nunca parecer seleção, e o código sobe pra dar lugar (Ao vivo e Replay, 04/12) |

- Os limites: a câmera que a tela põe (a referência, o enquadre, o Centralizar) não sai do recorte da base; arrastando, no zoom e no ajuste de um cartão, a vista pode passar da borda desenhada até 40% dela, como um mapa sem borda, e o que passa mostra o fundo do mapa (01/12, direção do Felipe: arrastar pra ver o cartão de um veículo na borda não andava). O zoom vai de ver a UC inteira até o nível de rua da base. Os nomes de via e de bairro são postos a cada vista (C-20).
- Dois cartões nunca se sobrepõem, e nada fica cortado pela borda ou embaixo de um controle (C-22, C-35): ao abrir um cartão, a câmera se ajeita o mínimo pra ele caber. Se nem assim ele cabe no lado em que abre (o ponto perto da borda do recorte), ele abre do outro lado do ponto, como o flip dos popovers (01/12).
- Redimensionar a janela mantém o centro e o zoom.
- No celular, o mapa segue as decisões C-31 e C-34 (enquadre e altura).

## O que se clica no mapa

| Alvo | Mouse em cima | Clique |
|---|---|---|
| Veículo (Ao vivo) | o nome dele, se a camada de nomes está desligada | prende o cartão do ativo, com o halo no marcador e a linha marcada no painel. Clicar no mapa vazio ou no X solta |
| Veículo com selo de alerta | a dica do alerta | o cartão abre com o alerta em cima |
| UO | a dica com o nome | no Ao vivo sem nada marcado, marca a UO, como o botão do cartão vazio |
| Área (Áreas, e a camada de áreas) | o contorno engrossa e o nome aparece | marca a área na lista e abre o painel lateral; a lista rola até a linha dela. Clicar em outra troca; clicar no mapa vazio ou no X desmarca |
| Parada e local da rota | a dica com o número e o nome | abre o cartão da parada, com o estado e o horário do mock |
| Pino de passagem (Controle de passagem) | a dica com o ativo e a hora | marca a passagem na lista, abre o cartão e mostra o trecho parado, com os posicionamentos |
| Posicionamento no trajeto (Replay e passagem aberta) | o ponto cresce | abre o popup daquele instante, em cima do ponto |
| Ponto do ativo parado (Replay) | a dica com o tempo parado | abre o card Parada, em cima do ponto |
| Trecho do rastro e do previsto | nada | nada: não são clicáveis |

Todo alvo do mapa tem área de clique de pelo menos 24 no mouse e 44 no toque, mesmo que o desenho seja menor.

## Tela por tela

| Tela | O que o mapa faz de próprio |
|---|---|
| T01 Áreas | mostra todas as áreas da UC; a lista e o mapa marcam juntos. Na Nova área e no Editar forma, vira a ferramenta de desenho (`desenho-de-areas.md`) |
| T02 Rotas | no assistente, mostra a sequência com o previsto. Clicar no mapa com o Incluir local ligado põe um local novo no ponto, que entra no fim da lista e pede o nome; arrastar um pino muda o ponto e refaz o km e os horários como a regra 7 diz, com os valores do mock pro caso desenhado. O pino sem ponto (endereço não encontrado) se resolve com o Marcar no mapa |
| T05 Ao vivo | só o que está marcado no painel aparece. Marcar enquadra o conjunto. A cada 30 s, quem tem trecho no mock anda (P-09) |
| T06 Replay | cada ativo com a cor dele; o player move todos; as cinco camadas ligam e desligam o que o mapa desenha; os controles do mapa são os do modelo do M2 (C-226) |
| T07 Controle de passagem | clicar no mapa marca o ponto da consulta; o ponto e a borda do raio arrastam, e o campo do raio acompanha, de 50 a 5.000 m. Mexer no ponto com consulta aplicada reabre a consulta (regra 6) |
| T08 Gestão de viagens | o mapa da viagem aberta, com o realizado e o previsto; as paradas abrem o cartão |
| T09 e T10 | o trecho do alerta e o episódio de área, parados: só arrastar e zoom |

## O que o mapa nunca faz

- Não calcula distância, tempo, atraso nem km: esses números vêm do mock (P-08). A exceção é a ferramenta de desenho, que mede a própria forma.
- Não chama serviço de fora (P-13): sem busca de endereço na rede. A busca de endereço do protótipo procura nos endereços que o mock conhece.
- Não anima nada além do veículo, do halo, das camadas e da câmera (`03-design-system/movimento.md`).
