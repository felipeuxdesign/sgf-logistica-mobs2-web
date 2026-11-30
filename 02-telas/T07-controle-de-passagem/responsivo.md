# Responsivo · T07 Controle de passagem

No código a tela é uma só, com breakpoints. Os quadros de tablet e de celular são a referência de aceite de cada faixa; a passada responsiva vem depois da tela pronta no desktop. As regras gerais (gaveta, folha de baixo, tabela em cartão, toque de 44) estão em `../responsivo.md` e na folha 17 do design system.

## Tablet · 1024 × 768, deitado

A sidebar vai pra gaveta, aberta pelo botão do menu (05). As abas são as do computador, e a barra da Consulta por ponto também.

**Consulta por ponto**: cabe o painel de 320, com a consulta em cima e as passagens embaixo, ao lado do mapa de 704 × 608, com o ponto da consulta e o CD Contagem, a UO dela, inteiros (C-35). Na passagem aberta, o card fica sobre o mapa e o raio com o trecho do V-022 fica ao lado dele (17). O painel rola por dentro (regra 7): no T07-04 a consulta reaberta empurra a lista pra baixo, e no T07-05 o painel está rolado até os favoritos, com o toast embaixo à direita. A lista do local salvo abre presa no campo, como no computador.

**Locais salvos**: o modal da lista ocupa quase a largura da janela, e o endereço quebra em duas linhas, sem cortar (P4); a importação fica no tamanho do computador.

**Tripulações**: a barra cabe UC, UO, Período, Ativo e Com ocorrência; Enviar por e-mail e Exportar vão pro ⋯ (`Mais ações`). Os quatro números ficam numa linha. A tabela tem a largura do computador e rola de lado dentro do cartão, com a 1ª coluna presa e o rodapé fora da rolagem (P8, 10). A linha do tempo abre no modal, como no computador.

## Celular · 390 × 844

A topbar com o menu; a barra com a UC curta (`UC: BH`, com o X, C-155) e as abas embaixo.

**Consulta por ponto**: o mapa em cima, de 390 × 324, com o zoom e o Centralizar à direita e a dica no alto (`Toque no mapa pra marcar o local`); o painel numa folha de baixo, com a alça (17): a consulta, depois o resumo e as passagens, com o rodapé de Limpar e Aplicar preso embaixo. A passagem escolhida sobe como folha, com o Abrir no Replay e o Ver viagem; o trecho fica no mapa, acima dela. Os favoritos ficam no fim da consulta, como no computador, e o toast encurta (`Anel x Amazonas, com raio de 900 m.`). No toque, o mapa pede toque, não clique.

**Locais salvos**: escolher um local salvo abre uma folha de baixo com a lista da UO (`Locais salvos do CD Barreiro`), separada por tipo, e o pé diz que gerenciar e importar fica no computador (17, seção 4). Não tem o link Gerenciar locais salvos na consulta. O T07-08, o T07-09 e o T07-13 do celular são o quadro que guarda o lugar na ordem: o ícone do computador e a frase de que aquilo fica no computador.

**Tripulações**: a barra fica com a UC, o Filtros (com a contagem do que mudou: `Filtros 1` com a UO escolhida) e o ⋯, com Enviar por e-mail e Exportar. Os avisos e os números encurtam o texto; os números ficam dois por linha. Cada tripulação vira um cartão (10): a UO com a regional no título, o ativo numa linha, e Tripulação, Rota, Residências, Desvios, Devoluções e Motor ocioso em linhas de rótulo e valor, com o diesel embaixo. O cartão abre a linha do tempo em tela cheia, com Fechar e Abrir no Replay no pé. A lista vem de 20 em 20, com o Mostrar mais depois do último cartão (17, seção 5); com as 6 do mock, só o total. Criar a assinatura fica no computador (como na T04): no ⋯ do celular, Enviar por e-mail mostra a linha da folha 17.

| Referência | Como fica |
|---|---|
| T07-00 | sem consulta · a consulta na folha |
| T07-03 | passagem aberta · o card sobe como folha |
| T07-05 | favorito salvo · no fim da consulta |
| T07-07 | local salvo · folha de baixo |
| T07-08, T07-09, T07-13 | só no computador · o quadro guarda o lugar |
| T07-10 | Tripulações · cada tripulação vira cartão |
| T07-11 | a linha do tempo do veículo · tela cheia |
| T07-14 | sem ocorrência · o estado numa caixa no lugar dos cartões, com Limpar filtros |

## Só no computador

- **T07-15** (sem UC) e **T07-16** (Tripulações sem período): estados do filtro que falta, com quadro só no computador; valem pela regra (folha 17, seção 5). No tablet, o pedido é o do computador; no celular, entra numa caixa no lugar da folha da consulta (T07-15) ou dos cartões (T07-16), e o botão abre a lista da UC ou o calendário do período.
- **T07-17** (o popup do posicionamento do trecho): no tablet é igual ao computador; no celular o popup sobe como folha, uma por vez (C-132).

O que vale entre os quadros, em qualquer largura de 320 a 2560, está em `10-responsividade/` (C-222).

## Onde a tela troca de arranjo (construído em 29/11)

| Largura | Arranjo | Por quê |
|---|---|---|
| 1200 ou mais | sidebar fixa; na consulta, o painel de 320 ao lado do mapa, que ocupa o resto da janela; em Tripulações, avisos, números e tabela na largura toda, sem teto, e a tabela cabe sem rolar de lado | 1200 é onde a sidebar fixa cabe com o painel e um mapa útil (`10-responsividade/larguras.md`); acima de 1440 só cresce o mapa e a lista, e nada para numa largura fixa com vazio à direita (regra do Felipe, 29/11) |
| 768 a 1199 | sidebar na gaveta; o mesmo painel de 320 ao lado do mapa; em Tripulações, Ativo e Com ocorrência na barra, Enviar e Exportar no ⋯, números com 12 de vão; a tabela cabe no cartão quando a janela dá 1.124 de largura útil (1.164 ou mais) e, abaixo disso, rola de lado com a 1ª coluna presa e o esmaecido só enquanto há tabela à direita; no modal de locais salvos, o endereço quebra e não fica com menos de 160 | 768 é onde 320 de painel ainda deixam 448 de mapa; 1.124 é o mínimo das colunas (924 das fixas e a tripulação com o nome mais comprido do mock), e no tablet do quadro (1024) não cabe, como no quadro |
| abaixo de 768 | o mapa em cima (324 de alto, de borda a borda) e o painel na folha de baixo, com as alturas 112, 400 e 520; a passagem e o instante sobem como folha; Tripulações em cartões, com o Filtros e o ⋯; Locais salvos, importar e o sem permissão guardam o lugar dizendo que ficam no computador | o painel de 320 ao lado deixaria menos de 448 de mapa |

Entre os quadros, o mapa se ajeita sozinho: no tamanho exato do quadro a referência abre na câmera dele; em qualquer outro, a câmera anda o mínimo pra caber o que importa (a UC sem ponto, o ponto com o raio e os pinos, ou, com a passagem aberta, o trecho perto do raio e o popup do instante). Com o card aberto, o trecho fica ao lado dele; no mapa estreito (o tablet em pé), em cima dele, o que der mais zoom. O popup do instante não cobre o card: vai pra cima da rodela, ou encosta à direita do card. No mapa baixo (o tablet deitado de 390 de alto), o card não passa do topo do mapa e a lista de rótulo e valor rola dentro dele. A dica do mapa encosta à esquerda antes de passar por baixo do zoom e quebra em duas linhas quando nem assim cabe (360 pra baixo).
