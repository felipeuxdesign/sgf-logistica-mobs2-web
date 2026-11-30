# Responsivo · T05 Ao vivo

No código a tela é uma só, com as faixas. Os quadros de tablet e de celular são a referência de aceite de cada faixa; a passada responsiva vem depois da tela pronta no computador. As regras gerais (gaveta, folha de baixo, toque de 44) estão em `../responsivo.md` e na folha 17; a casca no tablet e no celular, na folha 05.

## Tablet · 1024 × 768, deitado

- A sidebar vai pra gaveta, pelo menu antes do nome (folha 05, C-25).
- Cabe o painel de 320 ao lado do mapa de 704 (folha 17). O painel é o do computador: a UC, a busca, as abas, a lista em árvore e o rodapé da contagem.
- O mapa parte do centro do computador e anda o mínimo pra nenhum veículo, parada ou UO ficar cortado na borda ou meio embaixo de um controle (C-35).
- A contagem fica só com os números, com a cor da Legenda (o nome na dica e no leitor de tela), numa linha, ao lado de Camadas e do Painel do CD, como no computador (piloto 33). O `atualiza em 30 s` é o último a encurtar.
- Sem atualização (T05-07), a contagem perde a hora da última posição, e o aviso diz há quanto tempo (folha 17, O que cada peça vira).
- O cartão do ativo, Camadas e o Painel do CD em cima, a Legenda e o Mapa | Satélite no pé, e o zoom na borda ficam onde ficam no computador.
- Em pé, em 768, o painel vira gaveta e a regra já cobre, sem quadro (folha 17).

## Celular · 390 × 844

- O mapa inteiro, embaixo da topbar com o menu (C-31). A contagem fica em cima, da borda esquerda até a coluna de controles: o total com o `atualiza em 30 s` numa linha, e os três estados embaixo, com o rótulo inteiro, quebrando onde não cabem (no quadro, em duas linhas). À direita, a coluna do Replay em vidro: o Mais, o Menos e a Mira na mesma caixa, e embaixo Camadas e o Painel do CD (piloto 33).
- O painel vai pra uma folha de baixo com alça, de 360 no quadro, em três alturas (folha 17). Dentro dela, a UC inteira com o X (o Ao vivo não tem barra, então a UC não encurta pra `UC: BH`), a busca, as abas, a lista e o rodapé.
- O cartão do ativo, o Painel do CD e as Camadas sobem como folha, por cima do painel (a de Camadas é a do Replay: Mapa | Satélite em cima e as mesmas chaves, de 44), cobrindo ele inteiro, com a alça e o X: uma folha por vez, e só uma alça à vista (C-132). A marca do Google fica acima da folha (C-31).
- O mapa enquadra o grupo que importa, não o centro do computador (C-34): os veículos em movimento; no Painel do CD, o pátio.
- A Legenda fica no mapa, embaixo à direita, acima da folha.
- Todo alvo tem 44 de toque, mesmo onde o desenho é menor (C-29); a linha da lista vai pra 48 no toque (folha 17, Toque).

| Referência | Como fica |
|---|---|
| T05-00 | nada marcado · o painel na folha de baixo |
| T05-01 | CD Barreiro marcada · a contagem quebrada, o total em cima e os estados embaixo |
| T05-02 | V-014 em foco · o cartão sobe como folha, por cima do painel |
| T05-03 | Por rota · R-014 marcada, com a legenda fechada |
| T05-04 | Painel do CD · folha de baixo, com o seletor da UO |
| T05-05 | Camadas · folha de baixo |
| T05-06 | abrindo · posições carregando, o painel em esqueleto |
| T05-07 | sem atualização há 2 min · o aviso embaixo da contagem, da largura dela |

## Só no computador, e valem pela regra

- **T05-08, sem UC**: no tablet, igual ao computador, com o pedido no painel. No celular, o pedido entra na folha do painel, no lugar da lista, com o `Escolher a UC`; o mapa fica sem UO e sem ativo (folha 17, seção 5; C-156).
- **T05-09 a T05-11, a frota de 24 ativos**: no tablet, a lista rola dentro do painel, com a linha da UO presa; no celular, dentro da folha, do mesmo jeito. No toque não se desenha a barra: o sistema mostra a dele no gesto, e a linha cortada no fim avisa que tem mais (C-211).

## Em qualquer largura

O que vale entre os quadros e fora deles (de 320 a 2560, e a altura curta, com o painel rolando por dentro) está em `10-responsividade/` (`regras.md` e `larguras.md`); o que o código decidir a mais pra esta tela fica em `10-responsividade/telas/T05.md`.

## Entre os quadros, como o código ficou (29/11)

Medido no protótipo com o conteúdo de verdade. Desde 01/12 (piloto 33) a contagem não quebra mais: escolhe o primeiro degrau que cabe na largura do mapa menos 310 (Camadas e o Painel do CD ao lado). A inteira (`6 ativos · 2 ignição ligada · 3 ignição desligada · 1 sem comunicação · atualiza em 30 s`) tem 697; a enxuta (`2 ligados · 3 desligados · 1 sem sinal`), 561; só os números, 358; a mínima (`30 s`), 285.

| Largura × altura | Arranjo | Por quê |
|---|---|---|
| 1200 ou mais | sidebar fixa, painel de 320 e o mapa com o resto | a faixa do computador (`02-telas/responsivo.md`) |
| 1559 ou mais | a contagem inteira | 697 cabe na largura do mapa (largura − 552) menos 310 (Camadas e o CD ao lado) |
| 1423 a 1558 | a enxuta | 561 cabe |
| 1220 a 1422 | só os números, com a cor | 358 cabe |
| 1200 a 1219 | a mínima, com `30 s` | 285 cabe |
| 768 a 1199 | gaveta, painel de 320 e o mapa com o resto (largura − 320): a enxuta de 1191 a 1199, só os números de 988 a 1190 e a mínima de 915 a 987 | a faixa do tablet; o painel fica até 768 (`10-responsividade/regras.md`, Mapa com painel ao lado) |
| 768 a 914 | o par Camadas + CD desce pra logo abaixo da contagem, que volta a ter o `atualiza em 30 s` | nem a mínima cabe ao lado (mapa abaixo de 595) |
| abaixo de 768 | o mapa inteiro e o painel na folha de baixo, com a alça em três alturas | a faixa do celular |
| 768 a 1199 com até 480 de altura | o arranjo do celular, com a folha à esquerda, de 360 | o celular deitado (`10-responsividade/regras.md`, A altura): a folha de baixo cobriria a coluna de controles |

- **As alturas da folha do painel**: baixa 114 (a alça, a UC e a busca), a do quadro 360 e alta até 300 acima do mapa (a coluna de controles de 208, a 12 da borda, e a Legenda, que fica entre a coluna e a folha); em tela baixa, a do quadro encolhe até a alta. Deitado, a alta vai até 12 da borda de cima.
- **As folhas por cima do painel** (o cartão, o Painel do CD, as Camadas e a Legenda) cobrem o painel inteiro e não passam da alta: o meio rola por dentro.
- **Dois cartões nunca se sobrepõem** (C-22): abrir o cartão do ativo fecha o Painel do CD com o mapa abaixo de 702 de largura (no computador, abaixo de 1254; no tablet, abaixo de 1022), as Camadas abaixo de 606 (no tablet, abaixo de 926) e a legenda aberta abaixo de 728 (computador abaixo de 1280; tablet abaixo de 1048), e o contrário; a legenda aberta e o Painel do CD ou as Camadas não ficam juntos com o mapa abaixo de 770 de altura.
- **Altura curta** (até 720): o cartão do ativo fica entre a contagem e a borda de baixo, com o meio rolando; a legenda aberta, o Painel do CD e as Camadas rolam por dentro; a legenda aberta rola por dentro e nunca passa do mapa.
- **A câmera** parte do centro do quadro do aparelho e anda o mínimo pra nada marcado ficar cortado, embaixo de controle, do cartão ou da folha (C-35); onde não cabe no zoom 1, enquadra. Na janela larga em que a base inteira já está à vista, ela não anda mais (a base acaba), e o Painel do CD pode ficar por cima de um veículo no alto do mapa.
