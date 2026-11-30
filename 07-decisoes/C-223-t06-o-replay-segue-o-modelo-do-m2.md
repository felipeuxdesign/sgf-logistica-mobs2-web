# C-223 · O Replay segue o modelo do M2, sem linha do tempo

Seção: T06 · Replay

## Contexto

O Replay tinha o painel à esquerda e o player com a régua no pé do mapa. Um cliente pediu a tela como a do Replay do M2, que ele já usa, e o PM e o PO fecharam em 27/11.

## Decisão

A tela replica a organização do M2, com as peças e as cores do Logística: três cartões à direita (Adicionar rota, Adicionar ativo, Ativos selecionados); a barra do player em cima do mapa, com tocar, pausar, parar, posicionamento anterior e próximo, e a velocidade; e as camadas (Rota prevista, Pontos de parada, Raio, Posicionamento e Pontos do ativo parado), que nascem desligadas. As peças do mapa (a rodela do posicionamento, o ponto do ativo parado, o marcador do veículo, os popups e a legenda do tempo parado) são as do Replay do SGF Waste, medidas. Saem: a linha do tempo (régua, relógio e marcas de alerta), o −5 min e o +5 min, o Pular paradas, o Acompanhar, o card do pino e o Ir para este instante. Ficam as regras de produto: até 20 rotas e 20 ativos, cada ativo com o seu período, o mesmo ativo com o mesmo período não entra duas vezes, o lápis, o olho, o ativo sem posição e o chegar de outra tela. O trajeto do período fica inteiro no mapa: o que o veículo já percorreu, cheio; o que falta, apagado, como no Waste. Revê a C-02, a C-22 (não há mais player no pé), a C-32, a C-40 e a C-60 no que falam de régua, de card do pino e de infobox.

## Por quê

Felipe, 27/11: "querem praticamente replicar a tela". E em 28/11: fica porque replicou o M2. O usuário que pediu já sabe usar a tela do M2.

## Onde aparece

`02-telas/T06-replay/` · T06-00 a T06-10 · `04-dados/mock/replay.json`

## Revista em 01/12/2026 (no código)

- **O Raio entrou nos Pontos de parada (direção do Felipe):** o raio é a cerca de cada parada da rota, o círculo que diz se o veículo chegou nela, e não existe sem a parada. Ligar os Pontos de parada desenha as paradas com a cerca; ficam quatro camadas (Rota prevista, Pontos de parada, Posicionamento e Pontos do ativo parado), uma chave a menos pra marcar. Nesse ponto o Replay deixa de replicar o M2, de propósito. Os quadros ainda mostram as cinco chaves, até o canvas (handoff, item 6h).

## Revista em 02/12/2026 (piloto 44)

- **A chave das paradas se chama Paradas da rota (direção do Felipe):** o mesmo nome do Ao vivo, porque é o mesmo objeto, e `Pontos de parada`, logo acima de `Pontos do ativo parado`, confundia as entregas da rota com onde o veículo ficou parado. O M2 dizia Pontos de parada; o Replay deixa de replicar o nome, de propósito.
- **O raio saiu das paradas:** o mock não tem raio de parada (o círculo era o do quadro, uns 250 m, só desenho), e a chegada na parada vem do evento do app (regra 3 do domínio), não de uma cerca. O Ao vivo e a Gestão também não desenham. Se o produto passar a marcar a chegada pela cerca do local, como o M2, o raio volta com o valor de cada local.
- **Todo botão do player tem a dica:** Reproduzir, Pausar e `Parar e voltar ao início`, como o anterior e o próximo já tinham; no player compacto, a velocidade também.

## Revista em 02/12/2026 (C-228)

O player segue sem régua e sem relógio, com as mesmas ações, no desenho dos players grandes: o Reproduzir e o Pausar viraram um botão só, redondo e cheio na cor de ação, que mostra o que ele faz (o triângulo ou as duas barras), no lugar dos três botões de estado com o aceso; o Parar apaga com o player no início (`Já está no início`); a velocidade é um chip `1×`, com o nome na dica, sem o rótulo ao lado; e a barra é uma pílula de vidro de 38.

## Revista em 03/12/2026 (pedido do Felipe)

- **Os três cartões viraram três seções de um painel só:** "essa parte da direita da tela tem essas box flutuantes, mas fica divergindo um pouco do sistema e de algumas partes, tipo no Ao vivo e Controle de passagem, dá pra arrumar?". O Adicionar rota, o Adicionar ativo (ou o Editar período) e os Ativos selecionados deixam de ser cartões soltos no fundo da página (`--surface` com borda e raio, 8 entre eles e 12 por dentro) e ficam no fundo do painel, como no Ao vivo e no Controle de passagem: o `--surface` colado no mapa, a linha (`--border`) entre o painel e o mapa e embaixo de cada seção, 16 por dentro, e a lista dos ativos de borda a borda. Abaixo de 1024, a folha de baixo leva as mesmas seções, e a alça diz `Subir o painel` e `Baixar o painel`.
- **Fica à direita:** é o lado do M2, que o cliente pediu pra replicar (o Ao vivo e o Controle de passagem têm o painel à esquerda). Muda só o jeito do painel, e a tela não perde nada do que o cliente usa.
- **Os quadros ainda mostram os três cartões:** o canvas está congelado desde 02/12; vale o código (handoff, item 6w).
