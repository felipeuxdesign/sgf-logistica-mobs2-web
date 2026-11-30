# Responsivo · T02 Rotas

No código a tela é uma só, com as faixas de `../responsivo.md`. Os quadros de tablet e de celular são o aceite de duas larguras; a passada responsiva vem depois da tela pronta no computador. A casca no tablet e no celular está na folha 05; o toque, o que cada peça vira e o que fica no computador, na folha 17; a tabela no celular, na folha 10.

## Tablet · 1024 × 768, deitado

A sidebar vira gaveta, pelo menu antes do nome (folha 05). A barra numa linha: a UC encurta com reticências, com o nome inteiro na dica, e a Programação entra no Mais filtros junto com o Modelo do ativo e o Status (folha 16; o Mais filtros das Rotas aberto está na folha 07). A tabela cabe inteira em 984, sem rolar de lado, e o rodapé fica embaixo do cartão, fora dele, como no computador (folha 17, seção 5): com as 4 do mock, só o total. O assistente abre no modal de 992, a largura menos 32, até 720 de altura: a sequência de 380 e o mapa no resto (562, com até 440 de altura, que encurta quando o aviso entra em cima). A sequência rola por dentro, com a barra do sistema; arrastar é com o dedo, pela alça, e a linha de 48 é o alvo do toque (folha 17). A lista do motorista abre embaixo do campo e passa da borda do modal, como no computador.

| Referência | Como fica |
|---|---|
| T02-00 | as rotas da UC, como no computador; a UC encurtada e a Programação no Mais filtros |
| T02-01 | o passo 1 vazio no modal de 992, com a sequência e o mapa lado a lado |
| T02-02 | a planilha importada, com o aviso em cima; a sequência mostra 3 locais inteiros e o 4º cortado, que avisa que rola |
| T02-03 | o popover da Roteirização preso no botão, por cima da sequência |
| T02-04 | o arraste da Loja Savassi e o Novo local preso no pino, no modal de 992 |
| T02-05 | solto, com o km e os horários refeitos e o Desfazer no resumo |
| T02-06 | o passo 2, com os campos em duas colunas à esquerda e o quadro da Programação à direita |
| T02-07 | o passo 3, com a lista do motorista aberta, saindo da borda do modal |
| T02-08 | nenhuma rota na UC · o vazio do tamanho do conteúdo, com o Nova rota |
| T02-09 | o endereço não encontrado, com o aviso em vermelho em cima |

## Celular · 390 × 844

Rotas é planejamento: no celular é consulta (folha 17, seção 4; C-27). A barra do celular (folha 05): `Buscar código ou nome` em cima; embaixo, a UC curta (`UC: BH`), também com o X, e o Filtros, que abre a folha com UO de saída, Programação, Modelo do ativo e Status, com Limpar tudo e Aplicar (folha 07); e, no lugar do Nova rota, a linha `Criar, importar e editar rotas ficam no computador`, com o ícone de monitor. Cada rota vira cartão (folha 10), agrupado pela UO de saída: código e nome em cima, o status embaixo, o resto em chave e valor, na ordem das colunas. O cartão não tem ⋯, como o quadro: as ações da linha ficam no computador. A lista vem de 20 em 20, com o Mostrar mais depois do último cartão; com as 4 do mock, tudo vem de uma vez e fica só o total, `4 rotas`, como o exemplo da folha 17, seção 5. Os momentos de criar, importar e editar guardam o lugar na ordem com o quadro do aviso.

| Referência | Como fica |
|---|---|
| T02-00 | as rotas da UC em cartões, agrupados pela UO de saída |
| T02-01 | só no computador: `Nova rota` · `Criar rota fica no computador. No celular, Rotas é consulta.` |
| T02-02 | só no computador: `Planilha importada` · `Importar locais fica no computador.` |
| T02-03 | só no computador: `Roteirização` · `Roteirizar fica no computador.` |
| T02-04 | só no computador: `Arrastar e incluir local` · `Editar a sequência fica no computador.` |
| T02-05 | só no computador: `Soltar e recalcular` · `Editar a sequência fica no computador.` |
| T02-06 | só no computador: `Recorrência` · `Editar rota fica no computador.` |
| T02-07 | só no computador: `Previsão e motorista` · `Editar rota fica no computador.` |
| T02-08 | nenhuma rota na UC · o vazio numa caixa no lugar dos cartões, sem o Nova rota: `Quando tiver rota na UC, ela aparece aqui pra consulta.` |
| T02-09 | só no computador: `Endereço não encontrado` · `Criar e editar rota ficam no computador, com o Marcar no mapa.` |

## Os estados que só têm quadro no computador

- **T02-10 · sem UC**: vale a regra e o exemplo da folha 17, seção 5, que é a própria T02 no celular sem UC: a barra com a UC vazia e o Filtros, a linha do computador e, na caixa dos cartões, `Escolha a UC`, `A lista mostra as rotas da UC escolhida.` e o Escolher a UC. No tablet, o pedido do computador no lugar da lista, com a barra no lugar e a UO de saída bloqueada.

## Entre os quadros

O que vale nas larguras que nenhum quadro desenha (a barra que cede pro Mais filtros em 1440 e em 1366, a tabela que rola de lado com a 1ª coluna presa de 768 a 1199, o assistente abaixo de 1200) está em `../../10-responsividade/regras.md`, e o que a construção decidir pra esta tela vai pra `../../10-responsividade/telas/T02.md`.

## O que a construção decidiu (29/11/2026)

O assistente fica lado a lado de 1024 pra cima (o quadro do tablet deitado) e põe o mapa em cima da sequência abaixo de 1024; em janela mais alta que 1080, a caixa e o mapa crescem até o fim do modal. A barra segura a busca em 260 e manda os recortes pro Mais filtros primeiro (folha 16). No celular, de 480 a 767, os cartões vão em duas colunas quando cabem dois de 320. As larguras exatas, faixa por faixa, estão em `../../09-interacao/telas/T02.md` (O arranjo por largura). No tablet, a linha da sequência segue a C-216 (16 à direita), e não o quadro de antes dela (14).
