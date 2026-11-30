# Responsivo · T08 Gestão de viagens

No código a tela é uma só, com as faixas. Os quadros de tablet e de celular são a referência de aceite de cada faixa; a passada responsiva vem depois da tela pronta no computador. As regras gerais (gaveta, folha de baixo, tabela em cartão, toque de 44) estão em `../responsivo.md` e na folha 17; a casca no tablet e no celular, na folha 05.

## Tablet · 1024 × 768, deitado

- A sidebar vai pra gaveta, pelo menu antes do nome (folha 05, C-25).
- A barra fica numa linha: a UC, a UO, a Data e a Rota à vista, e Status e Motorista no Mais filtros, que só aparece quando o primeiro recorte entra nele (folha 16). O resumo do dia fica na forma curta, à direita.
- A tabela cabe na largura, sem rolar de lado. Embaixo, o detalhe: o mapa em painel de 600, com o previsto × realizado e o histórico ao lado (C-33). O cabeçalho do cartão do mapa vai a 72, com o veículo e o motorista numa linha embaixo do título, e o detalhe continua com 584 (`../responsivo.md`, C-75). O mapa enquadra das paradas 2 a 10 com o V-014; a 1 e o CD Barreiro saem pela esquerda (C-33).
- A página rola: o quadro mostra a primeira dobra.
- Os modais (Fotos, Corrigir km, Justificar não-entrega, Cancelar viagem), o menu do ⋯ e o toast são os do computador.
- Em pé, em 768, a barra vai a duas linhas e a tabela rola dentro do cartão, com a 1ª coluna presa (folha 17, P8), sem quadro.

## Celular · 390 × 844

- A barra é a do celular (folha 05): a UC curta (`UC: BH`), com o X (C-155), e o Filtros, que abre a folha com UO, Data, Rota, Status e Motorista, na ordem da barra, e conta os recortes que saíram do jeito que a tela abre (no T08-08, 1: a data). O resumo do dia vem por extenso, numa linha embaixo.
- As viagens viram cartões, agrupados por UO (`CD Barreiro · 2 viagens`), com a rota, o ⋯, o status e as linhas de Veículo, Motorista, Entregas, Km previsto e Km realizado (folha 10). O cartão da viagem escolhida fica marcado.
- Tocar no cartão abre a viagem em tela cheia, com o voltar no lugar do menu (C-30): o título `R-022 · 17/09`, o status com o veículo e o motorista, o mapa com o player compacto, o previsto × realizado e o histórico, com Paradas, Eventos e o Fotos das entregas.
- O ⋯ do cartão abre a folha de baixo `Mais ações · R-031`, com os mesmos itens e os mesmos motivos (folha 17).
- Fotos das entregas, Corrigir km, Justificar não-entrega e Cancelar viagem cabem no celular, em tela cheia, com o X à direita e o rodapé preso embaixo (folha 17). Nas fotos, desliza-se pra passar, e o Baixar foto fica no rodapé, sem o Fechar (o X fecha).
- O toast tem 360, a 15 dos lados e 16 de baixo (folha 17).
- Numa lista só, sem rodapé: com as 4 viagens do mock, tudo vem de uma vez. Com mais de 20, o Mostrar mais entra depois do último cartão (C-154).
- Todo alvo tem 44 de toque; o ⋯ do cartão tem 40 de desenho e 44 de toque (folha 17, Toque).

| Referência | Como fica |
|---|---|
| T08-00 | as viagens do dia · cartões |
| T08-01 | R-022 aberta · tela cheia com o voltar |
| T08-02 | fotos das entregas · tela cheia |
| T08-03 | corrigir km realizado · tela cheia |
| T08-04 | justificar não-entrega · tela cheia |
| T08-05 | o ⋯ do cartão · folha de baixo |
| T08-06 | cancelar viagem · tela cheia |
| T08-07 | R-031 cancelada · cartões, com o toast |
| T08-08 | dia sem viagem · o vazio numa caixa no lugar dos cartões, e o Filtros contando 1 |

Os quadros T08-02 a T08-04 do celular mudaram na rodada de 26 e 27/11 só pela borda do mapa, que agora fica por baixo da tela cheia e não risca mais o modal (C-217).

## Só no computador, e valem pela regra

- **T08-09, sem UC**, e **T08-10, sem data**: no tablet, iguais ao computador, com o pedido no lugar da lista e do detalhe e a UO apagada no sem UC. No celular, o pedido entra numa caixa no lugar dos cartões, com o botão de escolher; a barra fica, e o Filtros continua abrindo a folha (folha 17, seção 5; C-156).

## Em qualquer largura

O que vale entre os quadros e fora deles (de 320 a 2560, e a altura curta, com a página rolando) está em `10-responsividade/` (`regras.md` e `larguras.md`); o que o código decidir a mais pra esta tela fica em `10-responsividade/telas/T08.md`.
