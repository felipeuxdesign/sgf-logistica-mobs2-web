# Responsivo · T13 Log

No código a tela é uma só, com breakpoints. Os quadros de tablet e de celular são a referência de aceite de cada faixa; a passada responsiva vem depois da tela pronta no computador. As regras gerais (gaveta, folha de baixo, tabela em cartão, toque de 44) estão em `../responsivo.md` e nas folhas 05 e 17 do design system.

## Tablet · 1024 × 768, deitado

- **A casca**: a sidebar vai pra gaveta, pelo menu antes do nome da tela (folha 05).
- **A barra de filtros** cabe numa linha, com o Exportar na ponta (T13-00). Com Módulo e Ação preenchidos, a UC encurta com reticências e o nome inteiro na dica (T13-02, C-144). Todo alvo de toque com 44, os números das páginas inclusive (folha 17, seção 2).
- **A página rola** com a barra e o cabeçalho da tabela presos (R7), e no toque não se desenha barra de rolagem: o sistema mostra a dele no gesto (C-211).
- **A tabela**: a coluna de texto mantém a largura do computador, a linha tem 52, com o detalhe em até duas linhas, e a tabela rola de lado dentro do cartão quando não cabe (C-212, folha 10, P8). A Data e hora segue com a seta da ordem. Os quadros do tablet foram desenhados antes da C-212 e mostram o detalhe em três linhas, com a linha crescendo, e o cabeçalho sem a seta; vale a regra.
- **O rodapé** é o do computador, embaixo do cartão, fora da rolagem lateral (C-154): a faixa, os números e a seta de cada lado (T13-05, T13-06).
- **O modal de exportação** fica centrado, com 720, como no computador (T13-01).

| Referência | Como fica |
|---|---|
| T13-00 | ontem e hoje · a barra numa linha, com o Exportar |
| T13-01 | exportar · o modal md centrado |
| T13-02 | recorte sem alteração · a UC encurtada, o vazio até o pé do conteúdo |
| T13-05 | a semana · a 1ª página, rolada até o fim, com o rodapé |
| T13-06 | a semana · a 2ª página |

## Celular · 390 × 844

- **A barra**: o Log não tem busca. A UC curta (`UC: BH`), com o X (C-155), o Filtros, que abre a folha com o Período, o Módulo, a Ação e o Usuário e tem Aplicar (folha 07), e o ⋯, com o Exportar numa folha de baixo. O Filtros conta os recortes que saíram do jeito que a tela abre: `Filtros 1` com outro período, `Filtros 2` com Módulo e Ação (T13-05, T13-02). A topbar e a barra ficam presas enquanto a lista rola.
- **A lista**: cada alteração vira um cartão (folha 10, Tabela no celular): o registro e o módulo em cima, a ação na etiqueta à direita, e a data e a hora, o usuário (o e-mail, que quebra depois da @ quando não cabe; do app, a matrícula e o nome) e o detalhe em chave e valor. O cartão não abre nada: o log só se lê.
- **Exportar** abre em tela cheia, com os campos um embaixo do outro e o rodapé preso, com Cancelar e Exportar (T13-01).
- **O recorte sem alteração** fica numa caixa no lugar dos cartões, com o Limpar filtros (T13-02).
- **O fim da lista**: de 20 em 20. Depois do 20º cartão, `20 de 27 registros` e o Mostrar mais (T13-05); depois dele, os 27 e só o total, `27 registros` (T13-06). O que já veio vai pro endereço, e o voltar do navegador devolve a lista com ele (P-20).

| Referência | Como fica |
|---|---|
| T13-00 | ontem e hoje · cartões |
| T13-01 | exportar no ⋯ · tela cheia |
| T13-02 | recorte sem alteração · Filtros com 2 |
| T13-05 | a semana · os 20 primeiros, rolada até o fim, com o Mostrar mais |
| T13-06 | a semana · depois do Mostrar mais, rolada até o fim, com o total |

## Os quadros que só existem no computador

- **T13-03 (sem UC) e T13-04 (sem período)** valem pela regra e pelo exemplo da folha 17, seção 5 (C-156): no tablet, igual ao computador, com o pedido no lugar da tabela; no celular, o pedido numa caixa no lugar dos cartões, com o botão de escolher, a barra no lugar e o Filtros abrindo a folha.
- **T13-07 e T13-08 (os 90 dias)** são do caso de volume (`volume.json`, `log-de-90-dias`) e valem pela mesma peça: no tablet, o rodapé do computador, com `1 2 3 4 5 … 10`; no celular, `20 de 193 registros` e o Mostrar mais, de 20 em 20.

## Entre os quadros

O que vale entre uma largura e outra (a toolbar que cede pro Mais filtros em 1200, a tabela que rola de lado abaixo de 1200, o respiro de 8 abaixo de 1440, os cartões em duas colunas de 480 a 767) está em `../../10-responsividade/regras.md`; o que a construção desta tela decidir a mais vai pra `10-responsividade/telas/T13.md`.
