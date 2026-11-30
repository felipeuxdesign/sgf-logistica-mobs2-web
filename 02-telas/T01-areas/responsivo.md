# Responsivo · T01 Áreas

No código a tela é uma só, com as faixas de `../responsivo.md`. Os quadros de tablet e de celular são o aceite de duas larguras; a passada responsiva vem depois da tela pronta no computador. A casca no tablet e no celular está na folha 05; o toque, o que cada peça vira e o que fica no computador, na folha 17; a tabela no celular, na folha 10.

## Tablet · 1024 × 768, deitado

A sidebar vira gaveta, pelo menu antes do nome (folha 05), e a barra cabe numa linha, com a UC inteira. O mapa (984 × 436) e a lista embaixo dele, na largura do conteúdo. A página rola, com a topbar e a barra presas (o T01-07 mostra a página rolada até a lista), e a lista vem inteira embaixo do mapa: uma rolagem só (P11), sem a lista rolar dentro do cartão. O painel lateral entra por cima, pela direita, com o véu (folha 09, folha 17), e a lista atrás fica inteira, com a coluna Ativos e lotes. O assistente abre no modal de 992, a largura menos 32, com as mesmas duas colunas do computador e o mapa de 640 × 452 no passo 1; o corpo rola por dentro, e a barra é a do sistema. A forma se desenha e se edita com o dedo, com alça de 44 de toque e sem a linha até o ponteiro (`../../09-interacao/desenho-de-areas.md`, No toque). O contato do destinatário quebra só entre o telefone e o e-mail, cada parte inteira (C-75).

| Referência | Como fica |
|---|---|
| T01-00 | o mapa e a lista, como no computador, com a página rolando por baixo da barra |
| T01-01 | A-01 no painel lateral, por cima, com o véu; a lista atrás fica com a coluna Ativos e lotes |
| T01-02 | o assistente no modal de 992, passo 1, com o formulário e o mapa lado a lado |
| T01-03 | passo 2 no modal de 992; a lista dos ativos mostra 3 inteiros e o 4º cortado, que avisa que rola |
| T01-04 | passo 3 no modal de 992; o corpo cortado no Quando enviar avisa que rola |
| T01-05 | passo 4 no modal de 992; o corpo cortado no Envio de alertas avisa que rola |
| T01-06 | a forma da A-01 em edição no mapa, com a faixa de Desfazer e Salvar forma embaixo à esquerda |
| T01-07 | nenhuma área na UC · a página rolada até a lista, com o vazio inteiro e o Nova área |

## Celular · 390 × 844

Áreas é planejamento: no celular é consulta (folha 17, seção 4; C-27). A barra do celular (folha 05): `Buscar código ou nome` em cima; embaixo, a UC curta (`UC: BH`), também com o X, e o Filtros, que abre a folha com UO, Uso e Status, com Limpar tudo e Aplicar (folha 07); e, no lugar do Nova área, a linha `Criar e editar áreas ficam no computador`, com o ícone de monitor. O mapa fica em cima (366 × 280), no enquadre do celular (C-31, C-34), e cada área vira cartão (folha 10), agrupado por UO; tocar no cartão abre o detalhe em tela cheia, com o voltar no lugar do menu (C-30). Não tem barra de lote nem ⋯ no cartão (folha 17: o lote não existe no celular). Os momentos de criar e editar guardam o lugar na ordem com o quadro do aviso.

| Referência | Como fica |
|---|---|
| T01-00 | as áreas no mapa e em cartões, agrupados por UO |
| T01-01 | A-01 aberta · tela cheia com o voltar; embaixo, a linha `Editar a área fica no computador` e o Ver registros |
| T01-02 | só no computador: `Nova área · desenhar` · `Criar área fica no computador. No celular, Áreas é consulta.` |
| T01-03 | só no computador: `Nova área · ativos e regras` · `Criar área fica no computador.` |
| T01-04 | só no computador: `Nova área · envio de alertas` · `Criar área fica no computador.` |
| T01-05 | só no computador: `Nova área · revisão` · `Criar área fica no computador.` |
| T01-06 | só no computador: `Editar a forma` · `Arrastar os cantos da área fica no computador.` |
| T01-07 | nenhuma área na UC · o vazio numa caixa no lugar dos cartões, sem o Nova área |

## Os estados que só têm quadro no computador

- **T01-08 · sem UC**: vale a regra e o exemplo da folha 17, seção 5. No tablet, o pedido do computador no lugar da lista, com a barra no lugar e a UO bloqueada. No celular, o pedido (`Escolha a UC`, a linha do que a tela mostra e o Escolher a UC) numa caixa no lugar dos cartões, com a barra e o Filtros no lugar; o mapa fica sem desenho.
- **T01-09 e T01-10 · 18 áreas**: vale a regra da lista, que não pagina (R8). No tablet, a página rola com o mapa em cima e as 18 linhas embaixo, e o cabeçalho da tabela fica preso embaixo da barra (P11). No celular, os 18 cartões vêm de uma vez, agrupados por UO, sem Mostrar mais, e a página rola com a barra do sistema.

## Entre os quadros

O que vale nas larguras que nenhum quadro desenha (o painel que empurra ou flutua, o mapa que encolhe em janela baixa, o assistente abaixo de 1200) está em `../../10-responsividade/regras.md`, e o que a construção decidir pra esta tela vai pra `../../10-responsividade/telas/T01.md`.

## Na construção (28/11/2026): onde a tela troca de arranjo

- **Abaixo de 768** (a faixa do celular): consulta. A barra do celular com a linha `Criar e editar áreas ficam no computador`, o mapa de 280 em cima e os cartões agrupados por UO; tocar abre o detalhe em tela cheia. O assistente e o Editar forma dão lugar ao quadro do aviso. De 480 a 767 os cartões ficam em uma coluna: dois de 320 não cabem antes de 768.
- **De 768 a 1199** (o tablet): gaveta, a página rola, o mapa fica com 436 e a lista vem inteira embaixo (tabela única, ação de 48, cabeçalho preso embaixo da barra). O painel entra por cima, com o véu, embaixo da topbar. O assistente tem a largura menos 32 e vai até 24 da borda de cima e de baixo.
- **Abaixo de 1024**, o assistente empilha: o mapa em cima e o formulário embaixo, e a regra do lote e a prévia descem pra baixo da lista. Em 1024 as duas colunas ainda cabem (o quadro do tablet), com o formulário e o mapa cedendo juntos.
- **De 1200 em diante** (o computador): sidebar fixa; o mapa (434 no quadro, até 280) e a lista (422 no quadro, até as 5 linhas, 298) dividem a altura da janela e crescem juntos até a borda de baixo; a lista rola dentro do cartão. O painel de 400 empurra a lista. O assistente é o lg de 1040, com até 85% da altura. De 1200 a 1439 a célula fica com o respiro de 8.
- **Mais largo que o quadro** (1920, 2560): o mapa e a lista ocupam a largura inteira da página; as colunas de texto da tabela crescem na proporção do quadro, e a ação e a caixa ficam no tamanho delas.
