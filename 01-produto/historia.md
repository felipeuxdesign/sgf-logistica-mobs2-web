# A história do projeto (case bruto)

O material de onde sai o case. Cresce a cada decisão.

## O problema

A transportadora roda dezenas de viagens por dia, em mais de um CD, com pedido de cliente em cada parada. A torre precisa saber, a qualquer hora, o que estava previsto, o que aconteceu e por quê, e provar isso pro cliente. Sem um dado só, cada tela conta uma história e ninguém confia no número.

## Como era antes

O PM deixou o produto mastigado: os fluxos validados num protótipo web navegável (wireframe), uma skill com as regras e um mapa de fluxos com as decisões. O wireframe resolvia o quê, mas não o como: toolbar e filtros desorganizados, onze tamanhos de letra sem ritmo, peça de protótipo vazando pra tela (a bolinha azul da sidebar), tabela rolando pro lado em notebook, status só por cor.

## O que foi feito

1. **O design system primeiro**, no escuro, que é a cara do produto, com o claro saindo dos tokens: 15 folhas em outubro, 22 desde 20/11 (00 a 21), das cores e leis aos documentos impressos, à conferência do claro e ao movimento.
2. **As 13 telas** redesenhadas num canvas visual, uma section por tela, com a ficha e os quadros em ordem: em outubro, 103 quadros em cada aparelho; no canvas v493 (28/11), 392: 158 no computador (1440 × 1024) e 117 no tablet (1024 × 768) e no celular (390 × 844); no v503 (30/11), com o que a construção mudou promovido, 399: 164, 117 e 118.
3. **As decisões escritas**: as decisões de construção da web (C-01 a C-83, a C-132, a C-141 a C-145, a C-154 a C-156, a C-160 a C-175 e a C-211 a C-227), sempre no como, nunca no quê, cada uma com o porquê. O que o PM deixou aberto saiu da skill ou do wireframe dele; sem nada nos dois, decidiu a usabilidade e, na dúvida, a opção mais segura.
4. **A pasta** como fonte da verdade, e o protótipo construído a partir dela.

## Decisões que contam a história

- **Um dado só**: os horários da R-014 eram diferentes na tela de rotas e na de viagens; viraram o mesmo plano publicado (C-42).
- **O estado muda o conteúdo, nunca o desenho**: vazio, carregando, erro e sem acesso ocupam o lugar do que substituem (P6, C-56, C-77).
- **Documento é documento**: os relatórios em PDF foram refeitos do zero duas vezes até virar papel de imprimir, texto e tabela, mínimo de cor, sem nome cortado (C-79 a C-81).
- **Nada depende de fora**: a última decisão aberta, o provedor do WhatsApp, saiu do desenho quando ficou claro que não muda tela nenhuma (C-82).

## A ordem de grandeza

13 telas · 399 quadros nos três aparelhos · 22 folhas de design system · 153 regras de comportamento · 13 relatórios · 2 documentos impressos · 1 mapa de BH desenhado a partir de latitude e longitude. As decisões e os ícones estão contados no `README.md` da raiz.
