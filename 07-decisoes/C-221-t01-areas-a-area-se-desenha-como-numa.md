# C-221 · A área se desenha como numa ferramenta de mapa

Seção: Peças · Nova área (folhas 12 e 15)

## Contexto

Os quadros mostram o desenho em dois instantes (T01-02 e T01-06) e dizem clicar no primeiro ponto pra fechar e arrastar os cantos. Faltava o caminho inteiro: mover o mapa no meio do desenho, corrigir um ponto, pôr um ponto no meio de um lado, o raio.

## Decisão

Sem controle novo na tela: o polígono fecha no primeiro ponto, com duplo clique no último ou com Enter; arrastar move o mapa e clicar põe ponto; a linha até o ponteiro acompanha sem atraso; cada lado tem uma alça de meio, menor e mais apagada, que cria um ponto; marcar um canto e Delete tira o ponto, até o mínimo de 3; a forma não se cruza; o raio se marca com centro e tamanho, de 50 a 5.000 m, e o campo acompanha; o desfazer volta um passo de cada vez; e a medida sai do próprio desenho. O texto inteiro está em `09-interacao/desenho-de-areas.md`.

## Por quê

É o que quem já usou um sistema de frota espera de uma cerca. Sem a alça de meio e o tirar ponto, corrigir uma área pede redesenhar tudo. Felipe, 27/11: "precisa ser utilizavel isso e desenhavel ok? como se fosse uma ferramenta do google sabe de desenho de cerca".

## Onde aparece

T01-02 a T01-06 · T07-01 (o ponto e o raio)
