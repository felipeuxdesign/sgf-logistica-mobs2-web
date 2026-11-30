# O design system

> **Desde 02/12/2026, um design system só na Mobs2: o M2 Design System.** As cores do Logistics viraram as do M2 (o Configurador e o `m2-redesign`): o roxo da Mobs2 no fundo e o lima de ação no escuro, o branco com o roxo no claro (lei V12, `tokens.css` e `tokens.json`). O canvas ficou congelado com as cores de antes e não é mais atualizado. O próximo passo é o M2 Design System num artefato, tirado inteiro do código do protótipo: os tokens, os componentes de `06-prototipo/app/src/ds/`, as leis deste arquivo e o comportamento de cada peça (direção do Felipe, 02/12).

Desenhado no escuro, que é a cara do produto; o claro sai dos mesmos tokens e foi conferido nas folhas 19 e 20.

| Arquivo | O que é |
|---|---|
| `tokens.css` | as variáveis: o escuro em `:root` e o claro em `[data-tema="claro"]` (conferido nas folhas 19 e 20; no protótipo, liga no menu da conta) |
| `tokens.json` | os mesmos valores em formato neutro, pra qualquer stack |
| `leis.md` | as leis visuais e de produto, com o porquê, e o vocabulário |
| `movimento.md` | as nove leis do movimento, os tokens, como cada camada entra e sai, peça por peça, o que não anima e o que o código precisa. A folha 21 é o mesmo, desenhado, com as amostras se mexendo |
| `componentes.md` | o catálogo: cada peça e a folha onde ela está desenhada |
| `notas-de-construcao.md` | o que o desenho mediu e o código precisa repetir (medidas, o claro, contagem, seta e meia-risca, botão com ícone) |
| `folhas/` | as 22 folhas do canvas (00 a 21) em HTML e PNG: o gabarito de cada peça. A 21 se abre no navegador, pelo HTML, pra ver o movimento |
