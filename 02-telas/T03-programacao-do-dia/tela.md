# T03 · Programação do dia

Quem sai com qual rota, em qual veículo e em que horário. A escala nasce da rota fixa, na véspera às 18:00, da rota de dia único, ao salvar, da escala avulsa ou da importação; aqui se ajusta a equipe, se resolve o que falta e se publica o dia. Depois de publicado, mudança em escala que não começou vai direto pro aparelho; a que já saiu é só leitura, e a troca de equipe é pelo app (D-20).

Menu: Planejamento · Quadros: 13 no computador, 11 no tablet e 11 no celular · Tipo: caminho (caminho é a ordem do fluxo; consulta fica fora da sequência)

## Elemento-assinatura

A barra do dia (folha 14): o dia, o que falta ou que está pronto, e a ação na ponta direita, numa linha só, entre a barra de filtros e a tabela. Três estados: com pendência, em âmbar, com o Ver pendências e o Publicar o dia bloqueado (T03-01); pronto, com o Publicar o dia liberado (T03-02); e publicado, com quem publicou, quando, quantas escalas foram pros aparelhos e o Ver no Log (T03-00). Sem escala no dia, a barra some (T03-10).

## Chrome

- Casca das folhas 04 (computador) e 05 (tablet e celular).
- Barra de filtros da folha 16: a busca (`Buscar rota, ativo ou motorista`, que aceita rota, código, placa, modelo, funcionário e matrícula, C-06), a UC na barra, primeira peça depois da busca (C-144), a UO e a Data, de um dia, que aceita futuro; à direita, Importar e Escala avulsa, os dois secundários. Os filtros cabem em toda largura do computador; em 1366, Importar e Escala avulsa vão juntos pro ⋯ da barra (folha 16). Todo chip preenchido termina no X, que esvazia só ele, a UC e a Data inclusive (C-155); sem UC ou sem data, a tela pede o que falta (C-156, T03-11 e T03-12).
- A barra do dia da folha 14, entre a barra de filtros e a tabela, na largura do conteúdo.
- A tabela da folha 10, de duas linhas: toda linha com 52, e o cabeçalho e a linha do grupo com 36 (C-212). Com a UO vazia, agrupa por UO, com a contagem na linha do grupo. A caixa na 1ª coluna, com a do cabeçalho marcando a página, e a barra de lote no topo da tabela (folha 10: `1 selecionada`, Desmarcar, Trocar veículo e Trocar funcionário); a seta de ordenar só na Rota, que abre de A a Z; o i do Km previsto, com a dica (folha 09); o ⋯ de cada linha, com o menu de ações (folha 07). A falta fica na célula, em vermelho (`sem veículo`), e o conflito pinta a pessoa nas duas escalas, com `conflito com R-031` e `conflito com R-014` embaixo do status (folha 14). Em 1366 a tabela não rola de lado (C-23, P8).
- A paginação de 20 em 20, com o rodapé embaixo do cartão, fora dele, a 16 (C-154, com a seta da C-213). Com o mock toda lista cabe numa página, então embaixo do cartão fica só o total (`4 escalas`); com mais de 20, a faixa e o total à esquerda (`21–40 de 45 escalas`) e os números das páginas, com uma seta de cada lado, à direita (folhas 08 e 10).
- Os modais da folha 09: a confirmação sm do Publicar o dia (T03-02); o md da escala, editável (T03-03 e T03-08) e só de leitura (T03-04), o da Nova escala avulsa (T03-05) e o do Importar programação (T03-06); e o lg da validação, com 1040 (T03-07, folha 14). O rodapé de cada um segue a C-142: pra fazer algo, Cancelar e a ação; pra ver, Fechar e a ação; confirmação sem X. A lista de escolha da folha 08 no veículo, só com o tipo previsto e quem está livre (T03-05), e o envio de arquivo da folha 08 (T03-06).
- A rolagem (C-211 e C-216): com o mock do dia nada rola. Com a página cheia (20 linhas de 52), a página rola com a topbar, a barra de filtros e o cabeçalho da tabela presos, e a barra de rolagem fica na borda da janela, começando embaixo do que é preso. A tabela da validação rola com o corpo do modal, sem rodapé (folha 10).

## Semente

Com que dado a tela abre no protótipo:

Quinta, 17/09/2026, 11:20, na UC do usuário (Operação Belo Horizonte), com a UO vazia (o Thacyo Lima vê as duas UOs da UC, então a tabela agrupa por UO) e a data de hoje. O 17/09 está publicado desde 16/09 às 18:36, por Thacyo Lima, com 4 escalas: a R-014 do V-014, com 20418 - Anderson Ribeiro, em andamento; a R-031 não iniciada, que sai às 12:00; a R-008, que estourou o horário; e a R-022, concluída. O 18/09 já vem gerado, com as duas pendências (a véspera gera às 18:00 de 17/09 e o T03-01 é das 18:10; o protótipo entrega o dia como o desenho, aviso 17 de `04-dados/divergencias.md`), e o 21/09 ainda não tem escala.

## Regras

As regras de comportamento do card da tela, na ordem do canvas, com o título e o texto do card.

**R1 · A escala nasce da rota ou entra avulsa.** Rota fixa gera a escala na véspera, às 18:00, e rota de dia único, ao salvar. A coluna Origem diz se a escala veio de rota fixa, de dia único ou avulsa.

**R2 · A tela abre no dia de hoje, já publicado.** As escalas de hoje aparecem em execução, e o chip Data troca o dia. A tabela agrupa por UO enquanto a UO está vazia, e a busca aceita rota, código, placa, modelo, funcionário e matrícula.

**R3 · O dia só se publica sem pendência.** A barra do dia diz o que falta, como escala sem veículo ou funcionário em escalas que se cruzam. Resolvido tudo, Publicar o dia abre a confirmação.

**R4 · Conflito de horário fica no campo e bloqueia o Salvar.** Funcionário já escalado num horário que se cruza mostra o erro no próprio campo, com a outra escala e o intervalo em comum. Salvar só libera depois da troca.

**R5 · Publicado o dia, a mudança vai direto para o aparelho.** Em escala que ainda não começou, salvar já atualiza o app do funcionário. Escala que já saiu é só leitura, e a troca de equipe é feita pelo app.

**R6 · O select do veículo traz só o tipo previsto.** Na escala avulsa, a lista mostra os veículos do tipo da rota e diz quem está livre, quem fica livre a partir de que hora e quem está em outra rota.

**R7 · Importar valida a planilha antes de entrar.** A data escolhida vale para a planilha inteira, e Validar só libera com o arquivo. A validação mostra o que entra, o que não entra e o motivo de cada linha recusada.

**R8 · Trocar o veículo recalcula o custo e guarda o original.** O custo previsto refaz pela linha de Parâmetros do ativo novo, com o original ao lado. Salvo, a linha mostra o custo novo com o original embaixo, e a troca entra no Log.

**R9 · Dia que a véspera não gerou fica sem barra do dia.** A lista mostra o vazio com Importar e Escala avulsa. Não há barra do dia, porque não há o que publicar.

**R10 · A lista abre paginada, de 20 em 20.** O total fica embaixo da lista; com mais de uma página, a faixa, os números das páginas e uma seta de cada lado. Filtrar e ordenar voltam pra página 1. No celular, o Mostrar mais traz mais 20 no fim (10, 17).

**R11 · Sem UC ou sem data, a tela pede o que falta.** O X esvazia o chip, e o conteúdo dá lugar ao pedido, com o botão de escolher. Sem UC, a UO bloqueia e as ações que dependem dela apagam, dizendo o que falta; sem data, a UC e os outros recortes ficam. A barra fica no lugar (16).

## Quadros

A referência oficial de cada tela, momento e estado, no tamanho do aparelho. O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador.

| Referência | Tipo | O quê | Desktop | Tablet | Celular |
|---|---|---|---|---|---|
| T03-00 | tela | hoje publicado, em execução | [png](quadros/desktop/png/00-tela-hoje-publicado-em-execucao.png) · [html](quadros/desktop/html/00-tela-hoje-publicado-em-execucao.html) | [png](quadros/tablet/png/00-tela-hoje-publicado-em-execucao.png) · [html](quadros/tablet/html/00-tela-hoje-publicado-em-execucao.html) | [png](quadros/celular/png/00-tela-hoje-publicado-em-execucao.png) · [html](quadros/celular/html/00-tela-hoje-publicado-em-execucao.html) |
| T03-01 | momento | 18/09 com pendências: falta e conflito | [png](quadros/desktop/png/01-momento-18-09-com-pendencias-falta-e-conflito.png) · [html](quadros/desktop/html/01-momento-18-09-com-pendencias-falta-e-conflito.html) | [png](quadros/tablet/png/01-momento-18-09-com-pendencias-falta-e-conflito.png) · [html](quadros/tablet/html/01-momento-18-09-com-pendencias-falta-e-conflito.html) | [png](quadros/celular/png/01-momento-18-09-com-pendencias-falta-e-conflito.png) · [html](quadros/celular/html/01-momento-18-09-com-pendencias-falta-e-conflito.html) |
| T03-02 | momento | publicar 18/09 · confirmação sm | [png](quadros/desktop/png/02-momento-publicar-18-09-confirmacao-sm.png) · [html](quadros/desktop/html/02-momento-publicar-18-09-confirmacao-sm.html) | [png](quadros/tablet/png/02-momento-publicar-18-09-confirmacao-sm.png) · [html](quadros/tablet/html/02-momento-publicar-18-09-confirmacao-sm.html) | [png](quadros/celular/png/02-momento-publicar-18-09-confirmacao-sm.png) · [html](quadros/celular/html/02-momento-publicar-18-09-confirmacao-sm.html) |
| T03-03 | momento | escala R-031 · conflito no campo | [png](quadros/desktop/png/03-momento-escala-r-031-conflito-no-campo.png) · [html](quadros/desktop/html/03-momento-escala-r-031-conflito-no-campo.html) | [png](quadros/tablet/png/03-momento-escala-r-031-conflito-no-campo.png) · [html](quadros/tablet/html/03-momento-escala-r-031-conflito-no-campo.html) | [png](quadros/celular/png/03-momento-escala-r-031-conflito-no-campo.png) · [html](quadros/celular/html/03-momento-escala-r-031-conflito-no-campo.html) |
| T03-04 | momento | escala em execução · só leitura | [png](quadros/desktop/png/04-momento-escala-em-execucao-so-leitura.png) · [html](quadros/desktop/html/04-momento-escala-em-execucao-so-leitura.html) | [png](quadros/tablet/png/04-momento-escala-em-execucao-so-leitura.png) · [html](quadros/tablet/html/04-momento-escala-em-execucao-so-leitura.html) | [png](quadros/celular/png/04-momento-escala-em-execucao-so-leitura.png) · [html](quadros/celular/html/04-momento-escala-em-execucao-so-leitura.html) |
| T03-05 | momento | nova escala avulsa · veículo aberto | [png](quadros/desktop/png/05-momento-nova-escala-avulsa-veiculo-aberto.png) · [html](quadros/desktop/html/05-momento-nova-escala-avulsa-veiculo-aberto.html) | [png](quadros/tablet/png/05-momento-nova-escala-avulsa-veiculo-aberto.png) · [html](quadros/tablet/html/05-momento-nova-escala-avulsa-veiculo-aberto.html) | [png](quadros/celular/png/05-momento-nova-escala-avulsa-veiculo-aberto.png) · [html](quadros/celular/html/05-momento-nova-escala-avulsa-veiculo-aberto.html) |
| T03-06 | momento | importar · envio do arquivo | [png](quadros/desktop/png/06-momento-importar-envio-do-arquivo.png) · [html](quadros/desktop/html/06-momento-importar-envio-do-arquivo.html) | [png](quadros/tablet/png/06-momento-importar-envio-do-arquivo.png) · [html](quadros/tablet/html/06-momento-importar-envio-do-arquivo.html) | [png](quadros/celular/png/06-momento-importar-envio-do-arquivo.png) · [html](quadros/celular/html/06-momento-importar-envio-do-arquivo.html) |
| T03-07 | momento | importar · validação | [png](quadros/desktop/png/07-momento-importar-validacao.png) · [html](quadros/desktop/html/07-momento-importar-validacao.html) | [png](quadros/tablet/png/07-momento-importar-validacao.png) · [html](quadros/tablet/html/07-momento-importar-validacao.html) | [png](quadros/celular/png/07-momento-importar-validacao.png) · [html](quadros/celular/html/07-momento-importar-validacao.html) |
| T03-08 | momento | trocar o veículo · custo original × ajustado | [png](quadros/desktop/png/08-momento-trocar-o-veiculo-custo-original-ajustado.png) · [html](quadros/desktop/html/08-momento-trocar-o-veiculo-custo-original-ajustado.html) | [png](quadros/tablet/png/08-momento-trocar-o-veiculo-custo-original-ajustado.png) · [html](quadros/tablet/html/08-momento-trocar-o-veiculo-custo-original-ajustado.html) | [png](quadros/celular/png/08-momento-trocar-o-veiculo-custo-original-ajustado.png) · [html](quadros/celular/html/08-momento-trocar-o-veiculo-custo-original-ajustado.html) |
| T03-09 | momento | custo ajustado na linha | [png](quadros/desktop/png/09-momento-custo-ajustado-na-linha.png) · [html](quadros/desktop/html/09-momento-custo-ajustado-na-linha.html) | [png](quadros/tablet/png/09-momento-custo-ajustado-na-linha.png) · [html](quadros/tablet/html/09-momento-custo-ajustado-na-linha.html) | [png](quadros/celular/png/09-momento-custo-ajustado-na-linha.png) · [html](quadros/celular/html/09-momento-custo-ajustado-na-linha.html) |
| T03-10 | estado | dia sem escala ainda | [png](quadros/desktop/png/10-estado-dia-sem-escala-ainda.png) · [html](quadros/desktop/html/10-estado-dia-sem-escala-ainda.html) | [png](quadros/tablet/png/10-estado-dia-sem-escala-ainda.png) · [html](quadros/tablet/html/10-estado-dia-sem-escala-ainda.html) | [png](quadros/celular/png/10-estado-dia-sem-escala-ainda.png) · [html](quadros/celular/html/10-estado-dia-sem-escala-ainda.html) |
| T03-11 | estado | sem UC · a tela pede a UC | [png](quadros/desktop/png/11-estado-sem-uc-a-tela-pede-a-uc.png) · [html](quadros/desktop/html/11-estado-sem-uc-a-tela-pede-a-uc.html) | só no computador (folha 17, seção 5) | só no computador (folha 17, seção 5) |
| T03-12 | estado | sem data · a tela pede o dia | [png](quadros/desktop/png/12-estado-sem-data-a-tela-pede-o-dia.png) · [html](quadros/desktop/html/12-estado-sem-data-a-tela-pede-o-dia.html) | só no computador (folha 17, seção 5) | só no computador (folha 17, seção 5) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o que muda no tablet e no celular, em `responsivo.md`; o movimento, em `animacao.md`; cada controle, em `../../09-interacao/telas/T03.md`.
