# T06 · Replay

O que os ativos fizeram num período. É consulta: escolhem-se as rotas, que são opcionais, e os ativos com o período, e o trajeto de cada um entra no mapa na cor dele. A tela segue o modelo do Replay do M2, pedido de cliente (C-223): o painel à direita, com três seções, a barra do player em cima do mapa, sem linha do tempo, e as camadas ligando o que o mapa desenha.

Menu: Monitoramento · Quadros: 12 no computador; no tablet e no celular, sem quadro (ver `responsivo.md`) · Tipo: consulta (caminho é a ordem do fluxo; consulta fica fora da sequência)

## Elemento-assinatura

O trajeto de cada ativo na cor de série dele, com as camadas por cima: Posicionamento, que põe uma rodela com a direção em cada ponto de GPS, e Pontos do ativo parado, que põe uma bola na cor da faixa de tempo. O ativo que o player toca leva um anel em volta do marcador. As peças do mapa são as do Replay do SGF Waste, nas cores do Logística.

## Chrome

Casca da 04 · a UC na barra de cima, primeira peça (C-144) · mapa de 872 × 912, sangrando · coluna de 336 à direita (01/12: com 16 a mais, todo ativo cabe numa linha na lista; o quadro mostra 888 e 320) com três seções: Adicionar rota, Adicionar ativo e Ativos selecionados. O painel é o do Ao vivo e o do Controle de passagem: um fundo só, colado no mapa, com as seções separadas pela linha e sem cartão solto (03/12, pedido do Felipe; o quadro mostra três cartões).

Por cima do mapa: a barra do player em cima à esquerda (o tocar e pausar num botão só, o parar, o posicionamento anterior e o próximo, e o chip da velocidade; C-228); Camadas em cima à direita, sempre aberto, com quatro chaves; Tela cheia no canto (cobre a sidebar, a topbar e a barra da UC e fica com o mapa e os três cartões, 01/12, pedido do PO); o zoom, com a mira do Centralizar na mesma caixa (C-228; o quadro mostra o Centralizar solto, em cima do zoom), e Mapa | Satélite embaixo à direita; e a legenda do tempo parado no pé, quando a camada está ligada, numa linha de 38 como o Mapa | Satélite, com o título na frente das faixas (03/12; o quadro mostra 48, com o título em cima). O Rotas no mapa, que ficava embaixo à esquerda com a lista das rotas, saiu em 01/12, a pedido do PM e do PO.

Os controles do mapa desta tela são os do modelo do M2, e não os da folha 11: é exceção nomeada (C-226). As folhas 11, 12, 19 e 20 ainda mostram o Replay de antes; pro Replay vale o quadro.

## Semente

Com que dado a tela abre no protótipo:

A UC do usuário e as rotas de hoje (29/11): o V-014 na R-014 e o V-022 na R-022, de olho fechado, de 06:00 até agora, com Rota prevista e Posicionamento ligados e o player parado. Sem ativo, como no `?ref=T06-00`, a tela fica no período de hoje, com o player apagado. O caminho feliz põe o V-014, o V-022 e o V-017 de 16/09, de 08:00 a 11:00, com o V-017 de olho fechado.

## Regras

As regras do card de comportamento da tela, na ordem do canvas. O que cada controle faz quando o quadro não mostra está em `09-interacao/telas/T06.md`.

**R1 · A tela abre com as rotas de hoje.** O V-014 e o V-022 entram nas rotas de hoje, o V-022 com o olho fechado, com Rota prevista e Posicionamento ligados e o player parado. O período vai até 7 dias; a busca do Ativo aceita código, placa, modelo, funcionário e matrícula.

**R2 · Cada ativo roda com o período com que entrou.** Ativos de períodos diferentes rodam lado a lado, cada um na sua cor de série, que nunca repete uma cor do tempo parado nem a do previsto. O lápis troca a seção Adicionar ativo pelo Editar período daquele ativo, e os outros seguem com o deles.

**R3 · Cada lista vai até 20 itens.** O contador soma o que já está no replay com o marcado; no 20, o resto bloqueia e o rodapé explica. O mesmo ativo com o mesmo período é avisado na hora e não conta no botão.

**R4 · A lista aberta rola por dentro.** O campo de Rota e o de Ativo só abrem a lista, e a busca fica no alto dela, como nas listas da folha 07 (01/12; a lista de rotas tem 22, as 4 do mock e 18 de exemplo). Aberta, a lista mostra oito itens e o começo do nono, e rola com a barra dentro dela. O título com o contador, a busca e o rodapé com os selecionados ficam presos. A caixa de marcar fica no fim de cada linha.

**R5 · O player não tem linha do tempo.** A barra toca e pausa num botão só, redondo e cheio na cor de ação, que mostra o que ele faz (o triângulo com o player parado ou pausado, as duas barras tocando, como todo player); para e volta ao início (com o player já no início, o Parar apaga); pula pro posicionamento anterior e pro próximo; e troca a velocidade no chip `1×` (C-228, 02/12: antes eram três botões de estado, com o do estado aceso, e o rótulo Velocidade ao lado). Todo botão tem a dica com o nome (`Reproduzir`, `Pausar`, `Parar e voltar ao início`, `Posicionamento anterior`, `Próximo posicionamento`, `Velocidade`; 02/12), e, apagado, a dica diz o que falta (`Já está no início`, no Parar). O ativo que toca fica com um anel em volta do marcador e com a linha marcada na lista; clicar em outro marcador ou em outra linha troca o ativo do player. Não tem régua, relógio, Pular paradas nem Acompanhar: é o modelo do M2.

**R6 · As camadas ligam e desligam o que o mapa desenha.** Rota prevista e Paradas da rota são da rota marcada (02/12: a chave se chamava Pontos de parada, como no M2, e virou Paradas da rota, o nome do Ao vivo; a cerca de cada parada, o raio, que tinha entrado nela em 01/12, saiu, porque o mock não tem raio de parada e a chegada vem do app; C-223 revista); Posicionamento e Pontos do ativo parado são do trajeto. Com o Posicionamento ligado, o ponto parado cresce e fica por cima das rodelas.

**R7 · A parada segue o instante do player.** A rota entra no campo como etiqueta, só com o código (o nome fica na dica), e sai pelo X; as etiquetas ficam lado a lado, três por linha no computador e no tablet, quatro no celular, e o campo cresce de linha em linha, sem rolagem por dentro (01/12; com as 20 do limite, sete linhas, T06-13). A parada por onde o veículo já passou mostra o desfecho, e as outras ficam pendentes; o cartão da parada acompanha, com a chegada (T06-12). Com a Rota prevista ligada, o rótulo da rota (código e nome, em accent) fica no primeiro ponto do previsto onde ele cabe inteiro na vista. A rota sai do mapa pelo X da etiqueta, ou some com o olho fechado de todos os ativos dela (01/12: o painel Rotas no mapa, com o olho de cada rota, saiu).

**R8 · Veículo, posicionamento e ponto parado abrem no clique.** Clicar no veículo abre, embaixo dele, o popup do ponto em que ele está, com o ativo no cabeçalho (`código | placa | modelo - ano`) e a ignição numa linha do corpo (01/12); o popup que não cabe abre do outro lado do ponto, e o arrasto passa da borda do mapa até 40%. Cada ponto de GPS vira uma rodela com a direção, e clicar nela abre o popup daquele instante. O ponto do ativo parado leva a cor da faixa de tempo, com a legenda no pé do mapa, e abre o card Parada, com o ativo no cabeçalho, como o popup do ponto, e a cor da faixa ao lado do tempo parado (02/12; abaixo de 1024, a folha se chama `Parada do V-014`).

**R9 · O olho tira o ativo do mapa, e a rota dele junto.** Com o olho fechado o ativo segue na lista, apagado, e a rota que só tem ativos escondidos sai do mapa. O X tira o ativo do replay. Ativo sem posição no período entra com o aviso, que diz o dia em que ele tem trajeto.

**R10 · Chegar de outra tela abre o Replay montado.** Vem com o ativo, o período e a rota marcada, a Rota prevista e as Paradas da rota ligadas, e o player parado. Alerta, registro de área e passagem abrem de 5 minutos antes a 5 depois; Ao vivo e Rotas, de 06:00 até agora. O voltar do navegador devolve a origem como estava.

**R11 · Sem UC, o painel pede a UC.** O X da UC esvazia o chip da barra. As três seções dão lugar ao pedido, com o Escolher a UC; o mapa fica sem UO e o player, apagado (16).

**R12 · A tela cheia fica com o mapa e o painel.** Cobre a sidebar, a topbar e a barra da UC; o painel fica na coluna de 336 à direita no computador e no tablet deitado, e abaixo de 1024 na folha de baixo, com a alça. Sai pelo mesmo botão ou pelo Esc; sem UC, o Escolher a UC sai dela e abre a lista (pedido do PO, 01/12).

## Quadros

A referência oficial de cada tela, momento e estado, no tamanho do computador. O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador.

| Referência | Tipo | O quê | Desktop |
|---|---|---|---|
| T06-00 | tela | vazio, período de hoje | [png](quadros/desktop/png/00-tela-vazio-periodo-de-hoje.png) · [html](quadros/desktop/html/00-tela-vazio-periodo-de-hoje.html) |
| T06-01 | momento | dois ativos no mapa, o terceiro oculto | [png](quadros/desktop/png/01-momento-dois-ativos-no-mapa-o-terceiro-oculto.png) · [html](quadros/desktop/html/01-momento-dois-ativos-no-mapa-o-terceiro-oculto.html) |
| T06-02 | momento | com a R-014: rota prevista, pontos de parada e raio | [png](quadros/desktop/png/02-momento-com-a-r-014-rota-prevista-pontos-de-parada-e-raio.png) · [html](quadros/desktop/html/02-momento-com-a-r-014-rota-prevista-pontos-de-parada-e-raio.html) |
| T06-03 | momento | ativo repetido · aviso | [png](quadros/desktop/png/03-momento-ativo-repetido-aviso.png) · [html](quadros/desktop/html/03-momento-ativo-repetido-aviso.html) |
| T06-04 | momento | ponto do ativo parado · card Parada | [png](quadros/desktop/png/04-momento-ponto-do-ativo-parado-card-parada.png) · [html](quadros/desktop/html/04-momento-ponto-do-ativo-parado-card-parada.html) |
| T06-05 | momento | posicionamento do V-014 · popup | [png](quadros/desktop/png/05-momento-posicionamento-do-v-014-popup.png) · [html](quadros/desktop/html/05-momento-posicionamento-do-v-014-popup.html) |
| T06-06 | momento | editar o período do V-014 | [png](quadros/desktop/png/06-momento-editar-o-periodo-do-v-014.png) · [html](quadros/desktop/html/06-momento-editar-o-periodo-do-v-014.html) |
| T06-07 | momento | Ativo aberto · caixa no fim e contador | [png](quadros/desktop/png/07-momento-ativo-aberto-caixa-no-fim-e-contador.png) · [html](quadros/desktop/html/07-momento-ativo-aberto-caixa-no-fim-e-contador.html) |
| T06-08 | estado | ativo sem posição no período | [png](quadros/desktop/png/08-estado-ativo-sem-posicao-no-periodo.png) · [html](quadros/desktop/html/08-estado-ativo-sem-posicao-no-periodo.html) |
| T06-09 | momento | aberto pelo cartão do Ao vivo | [png](quadros/desktop/png/09-momento-aberto-pelo-cartao-do-ao-vivo.png) · [html](quadros/desktop/html/09-momento-aberto-pelo-cartao-do-ao-vivo.html) |
| T06-10 | estado | sem UC · os cartões pedem a UC | [png](quadros/desktop/png/10-estado-sem-uc-os-cartoes-pedem-a-uc.png) · [html](quadros/desktop/html/10-estado-sem-uc-os-cartoes-pedem-a-uc.html) |
| T06-11 | momento | veículo clicado · o popup do ponto, embaixo dele | [png](quadros/desktop/png/11-momento-veiculo-clicado-o-popup-do-ponto-embaixo-dele.png) · [html](quadros/desktop/html/11-momento-veiculo-clicado-o-popup-do-ponto-embaixo-dele.html) |
| T06-12 | momento | aberto pelo Ao vivo · o cartão da parada 4, entregue, com a chegada | [png](quadros/desktop/png/12-momento-aberto-pelo-ao-vivo-o-cartao-da-parada-4-entregue-com-a-chegada.png) · [html](quadros/desktop/html/12-momento-aberto-pelo-ao-vivo-o-cartao-da-parada-4-entregue-com-a-chegada.html) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o tablet e o celular, em `responsivo.md`; o movimento, em `animacao.md`.
