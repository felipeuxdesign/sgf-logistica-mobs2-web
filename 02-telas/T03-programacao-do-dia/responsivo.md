# Responsivo · T03 Programação do dia

No código a tela é uma só, com breakpoints. Os quadros de tablet e de celular são a referência de aceite de cada faixa; a passada responsiva vem depois da tela pronta no computador. As regras gerais (gaveta, folha de baixo, tabela em cartão, toque de 44) estão em `../responsivo.md` e nas folhas 05 e 17 do design system.

## Tablet · 1024 × 768, deitado

- **A casca**: a sidebar vai pra gaveta, pelo menu antes do nome da tela (folha 05).
- **A barra de filtros**, numa linha: a busca, a UC, a UO e a Data; Importar e Escala avulsa vão juntos pro ⋯ da barra, que abre o menu de ações (folha 07), na ordem da barra (folha 16). Todo alvo de toque com 44 (folha 17, seção 2).
- **A barra do dia** fica entre a barra e a tabela, com o texto quebrando em duas linhas quando não cabe (T03-01); o link e o Publicar o dia ficam na ponta direita.
- **A tabela** rola de lado dentro do cartão, com a 1ª coluna presa (P8, folhas 04 e 10). A coluna de texto mantém a largura do computador, e a linha tem 52, como no computador (C-212). Os quadros do tablet foram desenhados antes da C-212 e mostram a linha de 62; vale a regra.
- **O rodapé** fica embaixo do cartão, fora dele, e não rola de lado com a tabela (C-154). Com o mock, só o total (`4 escalas`).
- **Os modais**: a confirmação sm (440) e o md (720) ficam centrados, como no computador; o lg da validação vira 992, a largura menos 32 (T03-07, folha 17, seção 3).

| Referência | Como fica |
|---|---|
| T03-00 | hoje publicado, em execução · a tabela rola de lado; Importar e Escala avulsa no ⋯ |
| T03-01 | 18/09 com pendências · a barra do dia em duas linhas, com o Publicar o dia bloqueado na ponta |
| T03-02 | publicar 18/09 · a confirmação sm centrada |
| T03-03 | escala R-031 · o modal md, com o conflito no campo |
| T03-04 | escala em execução · o modal md só de leitura |
| T03-05 | nova escala avulsa · o modal md, com a lista do veículo aberta |
| T03-06 | importar · envio do arquivo · o modal md |
| T03-07 | importar · validação · o lg vira 992 |
| T03-08 | trocar o veículo · o modal md, com o custo original e o ajustado |
| T03-09 | custo ajustado na linha |
| T03-10 | dia sem escala ainda · o vazio com Importar e Escala avulsa; sem linha, a tabela cabe |

## Celular · 390 × 844

No celular a Programação é consulta (C-27, folha 17, seção 4): criar, editar, importar e publicar ficam no computador.

- **A barra**: a busca em cima, inteira; embaixo, a UC curta (`UC: BH`), com o X (C-155), e o Filtros, que abre a folha de baixo com a UO e a Data e tem Aplicar (folha 07). O Filtros conta os recortes que saíram do jeito que a tela abre: com outro dia, `Filtros 1` (T03-01). Sem ⋯ e sem primária: no lugar das ações, a linha `Publicar, importar e editar escala ficam no computador`, com o ícone do monitor.
- **A barra do dia** vira um bloco em cima da lista, com o link à direita (Ver no Log, Ver pendências). Pronto pra publicar, ela diz que o Publicar o dia fica no computador (T03-02, T03-09).
- **A lista**: cada escala vira um cartão (folha 10, Tabela no celular): o código e o nome em cima, a origem à direita, o status sozinho na segunda linha (com o conflito embaixo), e o resto em chave e valor, na ordem da tabela. O grupo por UO vira título simples. Sem caixa e sem lote: lote é tarefa de mesa (folha 10). O cartão da Programação não tem ⋯.
- **Tocar no cartão** abre a escala em tela cheia, só de leitura: a que não começou mostra o conflito, se tiver, e a linha `Trocar o veículo ou a equipe fica no computador.`, com Fechar (T03-03); a que já saiu mostra o aviso de execução, com Fechar e Ver viagem (T03-04). O Fechar é secundário, mesmo sozinho (C-142).
- **O que é edição** guarda o lugar na ordem com o quadro tracejado e a frase do que fica no computador (T03-05 a T03-08).
- **O vazio** fica numa caixa no lugar dos cartões, sem Importar e sem Escala avulsa (T03-10, folha 17, seção 3).
- **O fim da lista**: depois do último cartão, o total; com mais de 20, o que já veio e o Mostrar mais, que traz mais 20 (folha 17, seção 5). Com o mock, só `4 escalas`. Os quadros do celular mostram o topo da lista; vale a regra.

| Referência | Como fica |
|---|---|
| T03-00 | hoje publicado · consulta |
| T03-01 | 18/09 com pendências · Ver pendências no bloco do dia, `Filtros 1` |
| T03-02 | pronto · Publicar fica no computador |
| T03-03 | escala R-031 · só leitura, com o conflito, em tela cheia |
| T03-04 | escala em execução · tela cheia, com Ver viagem |
| T03-05 | só no computador |
| T03-06 | só no computador |
| T03-07 | só no computador |
| T03-08 | só no computador |
| T03-09 | custo ajustado no cartão, com o original embaixo |
| T03-10 | dia sem escala ainda · o vazio na caixa, sem os botões |

## Os estados que só têm quadro no computador

T03-11 (sem UC) e T03-12 (sem data) valem pela regra e pelo exemplo da folha 17, seção 5 (C-156): no tablet, igual ao computador, com o pedido no lugar da tabela; no celular, o pedido numa caixa no lugar dos cartões, com o botão de escolher. A barra fica, e o Filtros continua abrindo a folha. Sem UC, a UC curta mostra só `UC` com a seta.

## Entre os quadros

O que vale entre uma largura e outra (a toolbar que cede, a tabela que rola de lado abaixo de 1200, o respiro de 8 abaixo de 1440, os cartões em duas colunas de 480 a 767) está em `../../10-responsividade/regras.md`; o que a construção desta tela decidir a mais vai pra `10-responsividade/telas/T03.md`.

## O que a construção decidiu (29/11)

- **O tablet com a linha de 52** (C-212): os nove quadros do tablet que mostram a tabela (T03-00 a T03-06, T03-08 e T03-09) têm a linha de 62 do desenho de antes da regra, e a foto do protótipo difere deles só nisso. A prova: com a linha de 62 do desenho antigo injetada na página, as nove fotos batem com o quadro (0 pixel acima de 48). Vale a regra; o T03-07 e o T03-10, sem a tabela de escalas à vista, passam.
- **A tabela que não cabe rola de lado** dentro do cartão também no computador apertado: de 1200 até perto de 1355 a tabela não cabe nem com o respiro de 8, e rola como no tablet, com a barra no pé, a caixa e a Rota presas e o degradê na borda direita até o fim da rolagem. Em 1366 ela cabe e não rola (P8). A Rota fica presa junto da caixa porque a caixa sozinha não diz qual é a escala.
- **Os cartões do celular** vão em duas colunas de 480 a 767, quando cabem dois de 320 (`../../10-responsividade/regras.md`), com o título do grupo em cima; em 390, um embaixo do outro, como o quadro.
- **O momento de edição no celular** (T03-05 a T03-08) é o lugar com a frase do que fica no computador, como os quadros, também quando um modal de edição está aberto e a janela estreita abaixo de 768. A frase do T03-08 sai sem a referência ao quadro (`, como no T03-09`): é nota de desenho, e a lei P9 não deixa nota de protótipo na tela. É o único desvio de foto do celular.
- **A barra no tablet**: o ⋯ das ações é o botão de 32 com contorno do quadro, e a busca fica com 260 depois que as ações saem pro ⋯ (folha 16, "passo que deixou de ser preciso volta"); os dois são contornos locais enquanto a barra comum não faz isso sozinha.
- **Em 1366 a barra comum ainda mostra Importar e Escala avulsa**: a conta da barra comum fecha com uns 17 de folga, e a folha 16 diz que a Programação chega ao ⋯ em 1366. A conta é da barra (folha 16, "a conta é da toolbar, nunca da tela"), então a tela não força o ⋯; a diferença fica com a peça comum. De 1280 pra baixo, os dois vão pro ⋯.
