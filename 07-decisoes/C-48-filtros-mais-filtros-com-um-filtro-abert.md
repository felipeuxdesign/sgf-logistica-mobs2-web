# C-48 · Mais filtros com um filtro aberto dentro

Seção: Filtros (folhas 07 e 16)

## Contexto

Filtros (folhas 07 e 16).

## Decisão

Mais filtros com um filtro aberto dentro: a lista abre por cima do painel, presa no campo, 4 abaixo, com os 340 do painel e nas bordas dele. Sem espaço embaixo e com mais em cima, abre em cima, 4 acima do rótulo do campo, e para no topo do painel: nunca cobre a toolbar nem a UC. No código é o flip e o size de qualquer biblioteca de posicionamento, com o limite indo do topo do painel até 24 do fim da janela (12, Sem espaço embaixo)

## Por quê

Foram comparados por cima, no lugar e popover do lado. O do lado não cabe no tablet em pé (sobram no máximo 355 e ele precisa de 356) e é popover dentro de popover, que o Carbon (IBM) pede pra evitar. No lugar, com 5 filtros em 1280 × 720 o painel já usa 419 dos 471 de altura e a lista teria que rolar dentro de um painel que também rola. Por cima é o select comum, o que Airtable e Asana fazem, e funciona em toda largura
