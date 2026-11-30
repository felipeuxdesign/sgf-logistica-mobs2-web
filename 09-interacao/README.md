# O que o desenho não mostra

Esta pasta existe porque o protótipo tem de responder a cada clique, e o canvas não desenha cada clique. O quadro mostra o chip fechado; aqui está o que ele abre, com que opções e de onde elas vêm. O quadro mostra o mapa com o desenho pronto; aqui está como se desenha.

Pedido do diretor em 27/11/2026: o Code só constrói o que está desenhado, então nem todo filtro abriria. A regra passa a ser a contrária: **tudo o que aparece num quadro responde**. O que não foi desenhado aberto se monta com a peça do design system que já existe e com o dado do mock.

## A regra, em quatro passos

Diante de um controle que nenhum quadro mostra aberto:

1. **Ache a peça.** Todo controle do sistema é uma peça de `03-design-system/` (`componentes.md` diz a folha). Chip abre o popover da folha 07; campo de escolha abre a lista da folha 08; ⋯ abre o menu de ações da 07; data abre o calendário da 07. A peça já tem tamanho, estados e movimento.
2. **Ache o dado.** As opções são sempre os valores que a coluna, o campo ou o cadastro daquele assunto já mostram no mock (`04-dados/mock/`), com o mesmo texto. `filtros.md` diz o arquivo e o campo de cada filtro.
3. **Ache a consequência.** O que muda na tela quando se escolhe está nas regras da tela (`02-telas/TNN/tela.md` e o card de regras), nas leis (`03-design-system/leis.md`) e no domínio (`01-produto/dominio.md`).
4. **Sem resposta em nenhum dos três, decida** pela usabilidade e pela opção mais segura, escreva em `decisoes.md` desta pasta e no `CHANGELOG.md`, e siga. Nunca deixe o controle morto e nunca invente uma peça nova: se a peça não existe no design system, o controle usa a mais próxima e a decisão diz qual.

O que **não** se faz: desenhar uma tela nova, criar texto que contradiz `textos.md`, inventar número (todo valor vem do mock) ou deixar um botão sem efeito "porque não estava no quadro".

## O que tem aqui

| Arquivo | O que resolve |
|---|---|
| `filtros.md` | cada filtro de cada tela: o tipo, as opções e de onde vêm, como abre, o que filtra e o que o chip mostra |
| `controles.md` | cada tipo de controle e o que ele faz em toda tela: busca, cabeçalho que ordena, linha, caixa, ⋯, botão da barra, exportar, abas, paginação, formulário, modal, toast, teclado |
| `mapa.md` | o mapa em uso: arrastar, zoom, controles, camadas, clicar em área, veículo, parada e pino, e o que cada tela faz no mapa |
| `desenho-de-areas.md` | a ferramenta de desenho da área: polígono ponto a ponto, raio, alças, desfazer, fechar, editar a forma e importar KML |
| `telas/TNN.md` | a matriz de cada tela: todo controle que aparece em algum quadro, o que ele faz e de onde saiu a resposta. O Code escreve as 13 no estudo (C0), antes de construir, com o modelo de `telas/MODELO.md` |
| `decisoes.md` | o que foi decidido na construção por falta de desenho, uma linha por decisão |

## A conferência

No fim, uma varredura passa por todas as telas, nos três aparelhos, e clica em **todo** elemento com cara de controle (botão, chip, campo, cabeçalho com seta, linha, ícone solto, link). Cada um tem de mudar alguma coisa visível, abrir alguma coisa ou explicar por que está bloqueado (lei P7). O resultado vai pro relatório (`06-prototipo/relatorio.md`): quantos controles, quantos respondem, e a lista dos bloqueados com a dica de cada um. O número de controles mortos tem de ser zero.
