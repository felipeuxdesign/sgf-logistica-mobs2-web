# C-02 · O rastro vai só até o instante do player

Seção: Telas

## Contexto

T07. A spec dizia: O replay cobre de 5 min antes da entrada a 5 min depois da saída

## Decisão

O rastro vai só até o instante do player.

**Revista em 28/11/2026 (C-223 e C-224):** no Replay (T06), o trajeto do período fica inteiro no mapa: o que o veículo já percorreu, cheio, crescendo com o player; o que falta, apagado, como no Waste (C-223, P-10). Na passagem aberta do Controle de passagem (T07-03) não há mais player: o trecho de 5 min antes da entrada a 5 min depois da saída fica inteiro e parado no mapa, com uma rodela em cada posicionamento e a entrada e a saída na borda do raio, e o Abrir no Replay leva pro Replay com esse trecho, onde ele toca.

## Por quê

Igual à folha 12 de antes: rastro é o que já foi percorrido. Em 28/11 o Replay passou a mostrar o trajeto inteiro, com o percorrido cheio e o resto apagado (C-223), e a passagem, sem player, mostra o trecho parado de uma vez; quem quiser ver andando abre no Replay.
