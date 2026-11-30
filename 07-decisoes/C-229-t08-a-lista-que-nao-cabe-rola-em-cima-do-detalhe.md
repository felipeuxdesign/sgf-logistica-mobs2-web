# C-229 · A Gestão de viagens cabe na janela: o detalhe encolhe, e a lista que não cabe rola em cima dele

Seção: Tabelas (folha 10) e altura da tela · T08

## Contexto

O quadro do computador (1440 × 1024) é o tamanho da janela, não o da tela. Num monitor Full HD, a janela do navegador mostra uns 947 de página (915 com a barra de favoritos), e a Gestão de viagens já abria rolada: o detalhe da viagem tinha 584 fixos embaixo da lista. Num dia com 20 viagens era pior: a lista inteira empurrava o detalhe pra fora da janela, e a pessoa rolava a página toda pra ver a viagem que tinha escolhido, perdendo a lista de vista.

O Felipe, em 03/12: "numa tela 2K a Gestão de viagens não rola tão fácil; numa Full HD ela rola bem fácil, já abre rolada. Por quê?". Depois, à pergunta "Faço a lista com rolagem própria em cima, pra caber com 20 viagens?": "Sim", e "faz logo no código e deixa a regra escrita".

## Decisão

No computador, a página e o detalhe dividem a janela numa conta só (`DetalheDaViagem`, em `06-prototipo/app/src/telas/T08-gestao-de-viagens/pecas/Detalhe.jsx`), refeita quando a janela, a lista ou a página mudam:

- **Cabe tudo**: a lista fica inteira, e o detalhe leva o que sobra até o pé da página, com 470 no mínimo. No quadro, 584; em janela mais alta, ele cresce.
- **A lista não cabe com o detalhe em 470**: a lista rola dentro do cartão dela, em cima, com a altura que sobra, e o detalhe fica com 470, embaixo; a página não rola. O cabeçalho da tabela e a linha do grupo ficam presos, o grupo seguinte empurra o anterior (C-214), a barra começa abaixo do cabeçalho (C-211) e a tabela fica a 4 dela (C-216). A viagem escolhida e o foco do teclado ficam à vista, abaixo do cabeçalho e do grupo; clicar numa viagem não pula a lista; trocar de página volta a lista pro topo.
- **Nem isso cabe**: a lista guarda pelo menos o cabeçalho, o primeiro grupo e três viagens. Sem esse lugar (1366 × 768), ou com a tabela sem largura pra barra ao lado (de 1200 a 1210 de janela), a lista fica inteira, o detalhe volta aos 584 do desenho, com o histórico inteiro, e a página rola.

Fora do arranjo em que ela rola, a lista só recorta, como todo cartão de tabela, e a roda do mouse em cima dela rola a página. No tablet e no celular nada muda: o tablet tem o detalhe de 584 e a página rolando; o celular, os cartões com o Mostrar mais.

## Por quê

- **O detalhe é a viagem que a pessoa escolheu.** Com a lista rolando em cima e a viagem embaixo, as duas ficam à vista, como a caixa de entrada com a leitura embaixo (o Gmail e o Outlook com o painel de leitura embaixo). Rolar a página inteira pra chegar no detalhe tira a lista de vista e a pessoa perde o lugar.
- **Uma rolagem por área (P11).** Em cada arranjo só uma coisa rola na mesma direção: a lista, ou a página, nunca uma dentro da outra. Por isso o detalhe só encolhe quando a página passa a caber, e a lista só rola quando a página não precisa rolar.
- **Três viagens, e não as cinco linhas das Áreas.** Com cinco, a janela do Full HD (947 e 915) não teria lugar pra lista rolar, e a tela voltaria a abrir rolada; com três, cabe de 882 de janela pra cima. Abaixo disso, três viagens numa janela de rolar já não servem pra escolher, e a página rolando é melhor.
- **Com 470 de detalhe**, o mapa (416 de altura) ainda enquadra a viagem inteira, com o player e o zoom livres; o Previsto × realizado fica inteiro; e o histórico mostra o cabeçalho, a linha dobrada e as primeiras paradas, rolando por dentro.

## Medido

Com o dia de 22 viagens (o T08-13, sem quadro, `?estado=T08-13`): 336 de lista no quadro; 259 no Full HD (1920 × 947) e 227 com a barra de favoritos (915); 619 no 2K (2560 × 1307) e 332 em 125% (2048 × 1020); a lista inteira e a página rolando em 1366 × 768 e 1280 × 800. Com o dia do mock (4 viagens), nada muda de 910 de janela pra cima; de 870 a 909, a lista rola por dentro até 40.

## Onde aparece

T08 Gestão de viagens, no computador (de 1200 de janela pra cima). As regras: `02-telas/T08-gestao-de-viagens/tela.md` (a rolagem), `10-responsividade/telas/T08.md` (a altura) e `10-responsividade/regras.md` (o que acontece quando não cabe); o estado, `02-telas/T08-gestao-de-viagens/estados.md` (T08-13).
