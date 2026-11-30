# T05 · Ao vivo

Onde está cada ativo agora. O painel à esquerda é uma árvore: a UO é o grupo que abre e fecha, com a caixa que marca todos, e os ativos são os filhos (na aba Por rota, o grupo é a rota). O mapa mostra só o que está marcado no painel, e a contagem segue a mesma seleção. A cada 30 s, quem está em movimento anda um pouco pela rota (P-09). O pátio de cada CD abre sob demanda nos controles do mapa.

Menu: Monitoramento · Quadros: 12 no computador, 8 no tablet e 8 no celular · Tipo: caminho (caminho é a ordem do fluxo; consulta fica fora da sequência)

## Elemento-assinatura

O mapa como palco: o painel de ativos em árvore colado na esquerda, a contagem em cima e o cartão do ativo em foco preso embaixo à esquerda, com a rota dele inteira ao lado (folha 11).

## Chrome

Casca da folha 04 (sidebar de 232 e topbar só com o nome) · sem barra de filtros: o Ao vivo não tem toolbar, e o painel abre com a UC e a busca, como a barra de duas linhas (folha 16).

O painel tem 320 e é uma área só, colada na esquerda:

- em cima, a UC, o primeiro chip (C-144), com o X como todo chip preenchido (C-155), e a busca `Buscar UO, ativo ou motorista` (C-05; aceita UO, código, placa, modelo, funcionário e matrícula). Na aba Por rota, a busca diz `Buscar rota, código ou ativo`;
- as abas Por UO e Por rota (C-03);
- a lista em árvore (folha 10, regra 6): a linha da UO, de 48, com a seta que abre e fecha, o nome, a contagem (`6 ativos · 2 com ignição ligada`), o número e a caixa que marca todos, pela metade quando só alguns estão marcados; os ativos em três linhas (código - placa, modelo - ano em cinza, C-17, e a linha de baixo, com a rota, o progresso e a velocidade, ou o porquê de estar parado), com a bolinha do estado à esquerda, o ícone do funcionário (logado no app ou sem login, com a dica) e a caixa no fim (P5). Na aba Por rota, a linha do grupo é a rota (código e nome, a faixa prevista e o funcionário), e o último grupo é `Fora de escala`;
- no pé, o rodapé da contagem, de 48: `0 de 10 ativos no mapa` e o Limpar, apagado com nada marcado.

A rolagem (C-211, C-215, C-216, regra 7): com mais ativos do que cabem, só a lista rola, entre as abas e o rodapé, com a barra dentro do painel, embaixo das abas. A UC, a busca, as abas e o rodapé ficam presos. A linha da UO fica presa no topo enquanto os ativos dela passam, com um fio embaixo só enquanto presa, e dá lugar à da UO seguinte (T05-09 a T05-11). Não pagina: lista presa no mapa rola inteira (C-154, folha 10).

O mapa tem 888 × 968, sangrando:

- os controles do mapa são os do Replay, a mesma peça (`ControlesDoMapa`, C-226, piloto 33), e tudo tem 38 de altura;
- a contagem em vidro, em cima à esquerda, a 16, só com algo marcado: `6 ativos`, `2 ignição ligada`, `3 ignição desligada`, `1 sem comunicação` e `atualiza em 30 s`, numa linha que nunca quebra. Sem lugar, ela encurta em degraus, como o player do Replay: enxuta (`2 ligados`, `3 desligados`, `1 sem sinal`), só os números com a cor da Legenda (o nome inteiro na dica e no leitor de tela) e, por último, o `atualiza em 30 s` vira `30 s`. Sem atualização, o aviso entra embaixo dela, da mesma largura, e quebra entre as duas frases (folha 11);
- em cima à direita, o cartão Camadas do Replay, a 62 da borda (o título em versal, a seta que recolhe e as chaves; recolhido, do tamanho do título, como a Legenda, e aberto, com 224; o Trânsito apagado, com a dica), e o botão do Painel do CD, a 16, que abre o painel logo abaixo, a 8 dele; o botão fica em accent enquanto aberto (C-04, revista);
- no pé, a 40, a Legenda e o Mapa | Satélite, a 62 da borda (o Satélite apagado, com a dica `Disponível na próxima versão`), e na borda o zoom, com o Aproximar, o Afastar e a mira do Centralizar na mesma caixa (C-228; o quadro mostra o Centralizar solto, em cima do zoom). A Legenda abre em cima do próprio botão;
- só num mapa mais estreito que 595 (o tablet de 768 a 914, com o painel ao lado), onde nem a contagem mínima cabe ao lado de Camadas, o par Camadas + CD desce pra logo abaixo da contagem;
- o cartão do ativo, de 288, preso embaixo à esquerda (folha 11, C-22);
- nada cobre a marca e a atribuição do Google (folha 11). Com transparência reduzida no aparelho, o vidro vira sólido (folha 11).

As peças do mapa (veículo, halo, selo de alerta, agrupamento, UO com a cerca, parada, rota prevista, realizada e ociosa) são as da folha 11.

## Semente

Com que dado a tela abre no protótipo:

A UC do usuário (Operação Belo Horizonte), às 11:20, com a CD Barreiro já marcada (29/11): os 6 ativos dela no mapa e na contagem, e as duas UOs abertas no painel. Sem nada marcado, como no `?ref=T05-00`, o mapa fica com as duas UOs e a CD Barreiro sugerida no cartão do meio. O caminho feliz foca o V-014 na R-014; a cada 30 s, o V-014 anda até antes da parada 9 (P-09).

## Regras

**R1 · O mapa mostra só o que está marcado no painel.** A tela abre com a CD Barreiro marcada: os ativos dela no mapa e na contagem, que atualiza a cada 30 segundos. Marcar ou desmarcar UO e rota muda o mapa e a contagem.

**R2 · O painel acha o ativo e desenha a rota inteira.** A busca do painel aceita UO, código, placa, modelo, funcionário e matrícula. Na aba Por rota, a rota marcada mostra a rota prevista inteira, contínua e clara (a borda em accent e o miolo claro), da UO por todas as paradas e de volta, e por cima o percorrido, sólido e forte, da saída da UO até agora (o trecho até a primeira entrega, que é km ocioso, também): onde o veículo seguiu o plano, o percorrido cobre o previsto; onde saiu dele, o previsto fica sozinho (02/12; até ali o previsto era só da próxima parada em diante, e o trecho até a primeira entrega, pontilhado; o previsto era tracejado até 03/12, C-231).

**R3 · Clicar no ativo prende o cartão dele.** O ativo ganha o anel duplo no mapa, a linha marcada no painel e o cartão preso embaixo. Do cartão saem o Replay, de 06:00 até agora, e Ver viagem, em Gestão de viagens.

**R4 · O Painel do CD abre sob demanda.** O botão do CD, ao lado de Camadas, abre o painel logo abaixo: quem sai do pátio hoje, com o seletor da UO. Veículo que passou da saída prevista e segue no pátio vira Atrasado e sobe para o topo.

**R5 · Camadas é o mesmo cartão do Replay.** Em cima à direita, recolhe e abre no lugar, com as chaves; camada desligada sai do mapa e da legenda. O Mapa | Satélite fica no pé, ao lado da Legenda, tudo com 38 de altura. A contagem não quebra: sem lugar, fica só com o valor.

**R6 · A UO é um grupo que abre e fecha.** A seta da linha da UO recolhe e mostra os ativos dela. A caixa marca todos de uma vez e fica pela metade quando só alguns estão marcados. O número ao lado conta os ativos do grupo.

**R7 · A lista do painel rola, e a linha da UO fica presa.** Com mais ativos do que cabem, só a lista rola: a busca, as abas e a contagem ficam presas, e a barra aparece dentro do painel. A linha da UO fica no topo enquanto os ativos dela passam (T05-09 a T05-11).

**R8 · Abrindo, o mapa vem antes dos marcadores.** A base do mapa aparece primeiro e os marcadores depois. O painel vira esqueleto no formato das linhas, e a contagem só entra com os dados.

**R9 · Sem posição nova, o mapa fica na última.** Quando as posições param de chegar, o aviso entra embaixo da contagem e fica até voltar. O mapa segue com a última posição de cada ativo, e a contagem mostra a hora dela.

**R10 · Sem UC, o painel pede a UC.** O X da UC esvazia o chip. O painel dá lugar ao pedido, com o Escolher a UC, e o mapa fica sem UO e sem ativo (16).

**R11 · Os parados no mesmo ponto ficam juntos, e o clique abre em roda.** Os veículos no mesmo lugar, como os parados no pátio da UO, ficam no ponto deles, um em cima do outro: o agrupamento com a conta, o mesmo da rua (folha 11). Aproximar não separa quem divide o ponto, então o clique no agrupamento abre a roda: os veículos em volta do ponto, pro lado de fora da UO, cada um com o código, a seta e um fio até o ponto, como o Google Earth abre os marcadores sobrepostos. Escolher um veículo, clicar fora, o Esc, mudar o zoom ou o próprio agrupamento fecham a roda. O ativo em foco que divide o ponto fica por cima, no lugar dele, e o agrupamento dos outros sai de trás dele, embaixo e pro lado de fora, com a conta à vista. No último degrau de zoom, o agrupamento da rua também abre em roda. (Revista em 04/12: de 30/11 a 04/12 os do pátio ficavam em fileira, lado a lado, e pareciam estar em outra rua.) Clicar numa parada da rota abre o cartão dela, o mesmo do Replay (T05-12).

## Quadros

A referência oficial de cada tela, momento e estado, no tamanho do aparelho. O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador. O sem UC e a frota de 24 ativos só têm quadro no computador: no tablet e no celular valem pela regra (`responsivo.md`).

| Referência | Tipo | O quê | Desktop | Tablet | Celular |
|---|---|---|---|---|---|
| T05-00 | tela | nada marcado | [png](quadros/desktop/png/00-tela-nada-marcado.png) · [html](quadros/desktop/html/00-tela-nada-marcado.html) | [png](quadros/tablet/png/00-tela-nada-marcado.png) · [html](quadros/tablet/html/00-tela-nada-marcado.html) | [png](quadros/celular/png/00-tela-nada-marcado.png) · [html](quadros/celular/html/00-tela-nada-marcado.html) |
| T05-01 | momento | CD Barreiro marcada | [png](quadros/desktop/png/01-momento-cd-barreiro-marcada.png) · [html](quadros/desktop/html/01-momento-cd-barreiro-marcada.html) | [png](quadros/tablet/png/01-momento-cd-barreiro-marcada.png) · [html](quadros/tablet/html/01-momento-cd-barreiro-marcada.html) | [png](quadros/celular/png/01-momento-cd-barreiro-marcada.png) · [html](quadros/celular/html/01-momento-cd-barreiro-marcada.html) |
| T05-02 | momento | V-014 em foco, com o cartão | [png](quadros/desktop/png/02-momento-v-014-em-foco-com-o-cartao.png) · [html](quadros/desktop/html/02-momento-v-014-em-foco-com-o-cartao.html) | [png](quadros/tablet/png/02-momento-v-014-em-foco-com-o-cartao.png) · [html](quadros/tablet/html/02-momento-v-014-em-foco-com-o-cartao.html) | [png](quadros/celular/png/02-momento-v-014-em-foco-com-o-cartao.png) · [html](quadros/celular/html/02-momento-v-014-em-foco-com-o-cartao.html) |
| T05-03 | momento | Por rota · R-014 marcada, legenda aberta | [png](quadros/desktop/png/03-momento-por-rota-r-014-marcada-legenda-aberta.png) · [html](quadros/desktop/html/03-momento-por-rota-r-014-marcada-legenda-aberta.html) | [png](quadros/tablet/png/03-momento-por-rota-r-014-marcada-legenda-aberta.png) · [html](quadros/tablet/html/03-momento-por-rota-r-014-marcada-legenda-aberta.html) | [png](quadros/celular/png/03-momento-por-rota-r-014-marcada-legenda-aberta.png) · [html](quadros/celular/html/03-momento-por-rota-r-014-marcada-legenda-aberta.html) |
| T05-04 | momento | Painel do CD aberto | [png](quadros/desktop/png/04-momento-painel-do-cd-aberto.png) · [html](quadros/desktop/html/04-momento-painel-do-cd-aberto.html) | [png](quadros/tablet/png/04-momento-painel-do-cd-aberto.png) · [html](quadros/tablet/html/04-momento-painel-do-cd-aberto.html) | [png](quadros/celular/png/04-momento-painel-do-cd-aberto.png) · [html](quadros/celular/html/04-momento-painel-do-cd-aberto.html) |
| T05-05 | momento | Camadas aberto | [png](quadros/desktop/png/05-momento-camadas-aberto.png) · [html](quadros/desktop/html/05-momento-camadas-aberto.html) | [png](quadros/tablet/png/05-momento-camadas-aberto.png) · [html](quadros/tablet/html/05-momento-camadas-aberto.html) | [png](quadros/celular/png/05-momento-camadas-aberto.png) · [html](quadros/celular/html/05-momento-camadas-aberto.html) |
| T05-06 | estado | abrindo, posições carregando | [png](quadros/desktop/png/06-estado-abrindo-posicoes-carregando.png) · [html](quadros/desktop/html/06-estado-abrindo-posicoes-carregando.html) | [png](quadros/tablet/png/06-estado-abrindo-posicoes-carregando.png) · [html](quadros/tablet/html/06-estado-abrindo-posicoes-carregando.html) | [png](quadros/celular/png/06-estado-abrindo-posicoes-carregando.png) · [html](quadros/celular/html/06-estado-abrindo-posicoes-carregando.html) |
| T05-07 | estado | sem atualização há 2 min | [png](quadros/desktop/png/07-estado-sem-atualizacao-ha-2-min.png) · [html](quadros/desktop/html/07-estado-sem-atualizacao-ha-2-min.html) | [png](quadros/tablet/png/07-estado-sem-atualizacao-ha-2-min.png) · [html](quadros/tablet/html/07-estado-sem-atualizacao-ha-2-min.html) | [png](quadros/celular/png/07-estado-sem-atualizacao-ha-2-min.png) · [html](quadros/celular/html/07-estado-sem-atualizacao-ha-2-min.html) |
| T05-08 | estado | sem UC · o painel pede a UC | [png](quadros/desktop/png/08-estado-sem-uc-o-painel-pede-a-uc.png) · [html](quadros/desktop/html/08-estado-sem-uc-o-painel-pede-a-uc.html) | só no computador (folha 17, seção 5) | só no computador (folha 17, seção 5) |
| T05-09 | estado | frota de 24 ativos · a lista do painel no topo | [png](quadros/desktop/png/09-estado-frota-de-24-ativos-a-lista-do-painel-no-topo.png) · [html](quadros/desktop/html/09-estado-frota-de-24-ativos-a-lista-do-painel-no-topo.html) | só no computador (caso de volume) | só no computador (caso de volume) |
| T05-10 | estado | frota de 24 ativos · a lista rolada, a linha do grupo fica presa | [png](quadros/desktop/png/10-estado-frota-de-24-ativos-a-lista-rolada-a-linha-do-grupo-fica-presa.png) · [html](quadros/desktop/html/10-estado-frota-de-24-ativos-a-lista-rolada-a-linha-do-grupo-fica-presa.html) | só no computador (caso de volume) | só no computador (caso de volume) |
| T05-11 | estado | frota de 24 ativos · a lista rolada até o fim | [png](quadros/desktop/png/11-estado-frota-de-24-ativos-a-lista-rolada-ate-o-fim.png) · [html](quadros/desktop/html/11-estado-frota-de-24-ativos-a-lista-rolada-ate-o-fim.html) | só no computador (caso de volume) | só no computador (caso de volume) |
| T05-12 | momento | o cartão da parada 3, não entregue, com a chegada | [png](quadros/desktop/png/12-momento-o-cartao-da-parada-3-nao-entregue-com-a-chegada.png) · [html](quadros/desktop/html/12-momento-o-cartao-da-parada-3-nao-entregue-com-a-chegada.html) | sem quadro: igual ao computador | sem quadro: o cartão sobe como folha |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o que muda no tablet e no celular, em `responsivo.md`; o movimento, em `animacao.md`; o que cada controle faz, inclusive o que nenhum quadro mostra aberto, em `../../09-interacao/telas/T05.md`.
