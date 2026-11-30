# C-217 · A borda do cartão do mapa fica por baixo do véu

Seção: Mapa (folha 11)

## Contexto

O cartão do mapa desenha a borda por cima dos pinos, num elemento com ordem de empilhamento alta. Sem contexto próprio, essa ordem disputava com o véu e o modal, e a borda do mapa riscava o modal da Nova área e a tela cheia do celular.

## Decisão

O cartão do mapa cria o próprio contexto de empilhamento (`isolation: isolate`): o que está dentro dele se ordena entre si e nunca passa por cima do que está fora.

## Por quê

É defeito, não escolha: um fio de 1 atravessando o modal. O conserto não muda nenhum outro quadro.

## Onde aparece

Computador: T01-02 a T01-05 · tablet: T01-01 a T01-05 · celular: T08-02 a T08-04
