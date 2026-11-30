# Responsivo · T12 Relatórios

No código a tela é uma só, com as faixas de `../responsivo.md`. Os quadros de tablet e de celular são o aceite dessas duas larguras; a passada responsiva vem depois da tela pronta no computador. A casca no tablet e no celular é a da folha 05; o que cada peça vira, a folha 17.

## Tablet · 1024 × 768, deitado

- Sem a sidebar: o menu entra antes do nome, na topbar (folha 05).
- A barra numa linha, com a busca e a UC inteira (`UC: Operação Belo Horizonte`, com o X), como no computador (folha 17, Toolbar).
- A grade cai de quatro pra três colunas, sem esticar nem encolher o cartão. Com 13 cartões a página rola, e o T12-00 mostra o 13º (Exportação de viagens) cortado no pé, que avisa que tem mais: no toque não se desenha barra (C-211).
- O modal fica no meio, na largura do computador: 720, e 800 no Histórico de rastreio. Ele vai até 16 da borda de cima e de baixo; o que não cabe rola no corpo, com o título e o rodapé presos. No T12-07 a prévia fica cortada embaixo e a nota sai de vista até rolar; no T12-08, com duas linhas, o modal cabe inteiro.
- A lista de escolha abre embaixo do campo, como no computador (T12-09).
- O toast fica embaixo à direita, a 24 da borda (T12-06), e o vazio da busca vai até o pé do conteúdo (T12-03, C-77).

| Referência | Como fica |
|---|---|
| T12-00 | os 13 relatórios · três colunas, a página rola |
| T12-01 | exportar boletim · modal de 720, no meio |
| T12-02 | período acima do limite · modal de 720 |
| T12-03 | busca sem resultado · o vazio até o pé do conteúdo |
| T12-04 | exportando · modal de 720 |
| T12-05 | não gerou · modal de 720, o aviso em cima |
| T12-06 | baixou · toast embaixo à direita, por cima da grade |
| T12-07 | histórico de rastreio, com a prévia · modal de 800, o corpo rola e a prévia fica cortada |
| T12-08 | só acima de 60 km/h · modal de 800, inteiro |
| T12-09 | passagem no local · modal de 720, a lista do Local salvo aberta embaixo do campo |
| T12-10 | eventos de condução · modal de 720 |
| T12-11 | controle de tripulações · modal de 720, com o aviso do dado pessoal |
| T12-12 | histórico de rastreio sem o ativo · modal de 800 |

## Celular · 390 × 844

- Na topbar, o menu e o nome em 16 (folha 05).
- A barra em duas linhas: a busca em cima, na largura inteira, com 40 de altura e o texto em 16; embaixo, a UC curta (`UC: BH`), com o X (C-155). Não tem Filtros, porque a T12 não tem outro recorte na barra.
- Uma coluna de cartões, com a página rolando.
- O modal vira tela cheia (folha 17): o título e o subtítulo em cima, com o X à direita; os campos numa coluna só, na ordem em que o computador lê a grade de duas colunas, linha por linha (Data inicial, Hora inicial, Data final, Hora final e assim por diante); o rodapé preso embaixo, com o `* obrigatório` numa linha, o porquê do bloqueio ou o `Gerando o Excel` na de baixo, e o Cancelar e a ação lado a lado, com 44 de toque.
- A prévia do Histórico de rastreio vira cartão: duas linhas (`2 das cerca de 4.200 linhas`; com o filtro, `só acima de 60 km/h`), cada uma com a hora e o endereço em cima e a Velocidade, o Limite da via, a Ignição e a Coordenada embaixo, em chave e valor. A velocidade acima do limite da via continua em vermelho (T12-08).
- A lista do Local salvo abre embaixo do campo, dentro da tela cheia (T12-09), como o quadro mostra.
- O toast tem 360, a 15 dos lados e 16 de baixo (folha 17, Toast). O vazio da busca fica numa caixa no lugar dos cartões, até o pé, com o Limpar busca em botão de toque (C-77).

| Referência | Como fica |
|---|---|
| T12-00 | os 13 relatórios · uma coluna |
| T12-01 | exportar boletim · tela cheia |
| T12-02 | período acima do limite · tela cheia |
| T12-03 | busca sem resultado · o vazio na caixa dos cartões |
| T12-04 | exportando · tela cheia |
| T12-05 | não gerou · tela cheia, o aviso em cima |
| T12-06 | baixou · toast embaixo, na largura da tela |
| T12-07 | histórico de rastreio, com a prévia · tela cheia, a prévia em dois cartões |
| T12-08 | só acima de 60 km/h · tela cheia, os dois cartões acima de 60 |
| T12-09 | passagem no local · tela cheia, a lista do Local salvo aberta embaixo do campo |
| T12-10 | eventos de condução · tela cheia |
| T12-11 | controle de tripulações · tela cheia, com o aviso do dado pessoal |
| T12-12 | histórico de rastreio sem o ativo · tela cheia |

## O estado só do computador

O T12-13 (sem UC) só tem quadro no computador. No tablet e no celular vale a regra e o exemplo da folha 17, seção 5: o pedido no lugar da grade (no celular, numa caixa no lugar dos cartões), com a barra no lugar; no celular, a UC curta vazia mostra só `UC` e a seta.

## Entre os quadros

No protótipo (conferido em 29/11, de 320 a 2560, de 16 em 16, sem reprovação): a grade tem cartões de pelo menos 280 (320 abaixo de 768) e a sobra vira mais um cartão na linha, nunca cartão esticado além do que a próxima coluna ainda não cabe. As trocas, largura a largura:

| Largura | Arranjo | Por quê |
|---|---|---|
| 320 a 675 | celular: a busca em cima e a UC curta embaixo; uma coluna de cartões; o modal em tela cheia, com os campos numa coluna e a prévia em dois cartões | abaixo de 768 é o celular (folha 17); dois cartões de 320 com o vão de 12 e o respiro de 12 dos lados só cabem em 676 |
| 676 a 767 | o mesmo, com duas colunas de cartões | 2 × 320 + 12 + 24 = 676 (`10-responsividade/regras.md`) |
| 768 a 903 | tablet: sem a sidebar, a barra numa linha, o modal no meio (720, e o do Histórico encolhe até 32 a menos que a janela até 831), duas colunas | a partir de 768 é o tablet; três cartões de 280 pedem 864 de conteúdo, mais os 40 do respiro |
| 904 a 1195 | três colunas | 3 × 280 + 24 + 40 = 904 |
| 1196 a 1199 | quatro colunas | 4 × 280 + 36 + 40 = 1196 |
| 1200 a 1427 | computador: a sidebar de 232 volta, três colunas | a partir de 1200 a sidebar é fixa; o conteúdo perde 232 |
| 1428 a 1719 | quatro colunas (o quadro de 1440) | 4 × 280 + 36 + 232 + 40 = 1428 |
| 1720 a 2011 | cinco colunas | 5 × 280 + 48 + 272 = 1720 |
| 2012 a 2303 | seis colunas | 6 × 280 + 60 + 272 = 2012 |
| 2304 a 2560 | sete colunas | 7 × 280 + 72 + 272 = 2304 |

Na altura, os modais novos (Histórico de rastreio, Passagem no local, Eventos de condução e Controle de tripulações) vão até 32 da borda de cima e de baixo no computador e até 16 no tablet (os 960 e 736 dos quadros); os outros, até os 85% da folha 09; o que não cabe rola no corpo, com o título e o rodapé presos (no celular deitado, 844 × 390, o corpo rola). A prévia rola de lado dentro do cartão quando a tabela não cabe (D 29/11, 25). As listas de escolha abrem embaixo do campo, dentro do modal, em toda largura, também no celular, como o T12-09 desenha (não viram folha de baixo).

O que vale entre 320 e 2560 está em `../../10-responsividade/`: a regra e as faixas em `regras.md` (nos Relatórios, a sobra de largura vira mais um cartão na linha, nunca cartão esticado; de 480 a 767, os cartões em duas colunas quando cabem dois de 320; abaixo de 768, o modal em tela cheia), as larguras da conferência em `larguras.md`, e o que o código decidir desta tela em `telas/T12.md`.
