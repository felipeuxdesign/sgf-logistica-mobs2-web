# T12 · Relatórios

Os relatórios da operação em arquivo. São 13 cartões, na ordem do trabalho; cada um pede só o que usa e tem o próprio limite de período, e o que é de hoje sai parcial até o dia fechar. Na rodada de 20/11 entraram três: o Histórico de rastreio, que mostra a prévia das primeiras linhas no modal e, com o filtro de velocidade, vira o controle de velocidade; os Eventos de condução; e o Controle de tripulações, que saem como estão nas abas de origem. A Passagem no local passou a escolher o local salvo da UO pelo nome.

Menu: Análise · Quadros: 14 no computador, 13 no tablet e 13 no celular · Tipo: consulta (caminho é a ordem do fluxo; consulta fica fora da sequência)

## Elemento-assinatura

O cartão de relatório (folha 13): o ícone do conceito, o nome, o que entrega e os formatos. O cartão inteiro abre a exportação, com o limite de período no subtítulo do modal, não no cartão (C-14), e no erro do campo. O ícone segue o dicionário da folha 03: `file-text` no Boletim de viagem, `package` no Resultado das entregas, `ruler` na Quilometragem, `warehouse` na Saída e retorno à UO, `bell` nos Alertas e tratativas, `map-pinned` nos Registros de áreas, `map-pin` no Tempo em parada, `milestone` na Passagem no local, `navigation` no Histórico de rastreio, `gauge` nos Eventos de condução, `users` no Controle de tripulações, `scroll-text` no Log de alterações e `file-spreadsheet` na Exportação de viagens.

Junto dele, a prévia do Histórico de rastreio (folha 13, Relatório com prévia): as primeiras linhas do período no modal, antes de exportar, com a velocidade acima do limite da via em vermelho. O filtro de velocidade recorta a prévia junto com o arquivo.

## Chrome

Casca da folha 04 (no tablet e no celular, a da 05) · a barra da 16, com a busca (`Buscar relatório`, que olha o nome e o que o relatório entrega) e a UC, o primeiro chip depois da busca, global (C-144), com o X, que esvazia a UC (C-155). A barra não tem outro recorte: cada relatório filtra no próprio modal (folha 16) · o cartão de relatório e o modal de exportação da 13 · o modal md de 720 da 09, com o título, o subtítulo com o limite, o X, o corpo e o rodapé que diz o que ele faz: `* obrigatório`, o porquê do bloqueio, Cancelar e a ação (C-142) · os campos da 08: data, hora, lista de escolha, número com unidade e o alternador do formato · o botão carregando e o bloqueado com o porquê, da 07 (C-52) · o aviso no lugar, o toast, o vazio da busca e o pedido da UC, da 09 e da 16 (C-156) · os PDFs nas duas formas da 18.

A tela não pagina: a grade tem os 13 cartões numa página só (a paginação de 20 em 20, C-154 e C-213, é da tabela de tela de lista), e a prévia do Histórico mostra só as primeiras linhas.

A rolagem (C-211 e C-216): quando a grade não cabe na altura, a página rola por baixo da topbar e da barra, que ficam presas, com a barra de rolagem na borda da janela. Com o modal aberto, a página de trás não rola; o que não cabe no modal rola no corpo dele, com o título e o rodapé presos e a barra dentro do corpo, a 4 do conteúdo. A lista de escolha mostra 8 itens inteiros e rola por dentro (o Ativo tem 10). No tablet e no celular de toque não se desenha barra: o cartão cortado no pé (T12-00 no tablet) e a prévia cortada (T12-07 no tablet) avisam que tem mais.

Desvios nomeados, que valem como o quadro mostra:

- O modal do Histórico de rastreio tem 800 de largura (T12-07, T12-08 e T12-12, no computador e no tablet), fora das três larguras da folha 09 (440, 720 e 1040), pra caber a prévia de seis colunas.
- Debaixo do véu, nos T12-07 a T12-12, o cartão marcado é o do Boletim de viagem, sobra do desenho: no código fica marcado o cartão que abriu o modal (R7), como nos T12-01 a T12-06.
- O marcador âmbar do T12-10 (`A confirmar · regional`) é nota do desenho e não entra no app (lei P9). A Regional lista as regionais da aba Eventos de condução, como a regra 13 manda; o que vale até decidir está em `../../08-handoff/pendencias-do-desenho.md`. Sem a linha do marcador, a linha da Regional tem 54 em vez de 80, e o modal fica 26 mais baixo e 13 mais pra baixo que o quadro, nos três aparelhos; com a linha guardada vazia, a única diferença da foto é o próprio marcador (conferido em 29/11).

Desvios achados na construção (29/11), que valem como o protótipo faz:

- **O topo dos modais do T12-07, do T12-08 e do T12-11** (no computador; o T12-08 e o T12-11 também no tablet): o quadro põe o modal meio pixel abaixo do meio da janela, com o topo calculado de uma caixa 1 menor que a que ele mesmo desenha (841 em 92, 681 em 172, 537 em 244); a peça comum centra no pixel inteiro, arredondando pra baixo, como os outros quadros (o T12-09, de 619, fica em 202), e põe esses três 1 mais acima. Com o modal 1 abaixo, os três passam sem nenhum pixel acima de 48: a diferença é só o meio pixel do centro.
- **O spinner do T12-04** gira (800 por volta, e continua com reduzir movimento, M9): a foto pega o arco num ângulo e o quadro em outro; fora dos 16 do ícone, nenhum pixel difere.
- **O X da busca** não aparece: o T12-03 desenha o campo com texto sem ele, e vale o quadro; o Esc e o Limpar busca limpam (`09-interacao/telas/T12.md`).

## Semente

Com que dado a tela abre no protótipo:

Quinta 17/09 às 11:20. Os 13 relatórios da UC Operação Belo Horizonte (`relatorios.json`), na ordem do trabalho. Cada modal abre no recorte que o quadro dele mostra: o Boletim de viagem em 16/09, ontem, que já fechou; a Passagem no local de 10/09 a 16/09, no CD Barreiro, sem local; o Histórico de rastreio em 16/09, sem ativo; os de 31 dias de 17/08 00:00 a 16/09 23:59. O Exportar baixa sempre a amostra do formato (P-07).

## Regras

As regras de comportamento do card da tela no canvas, como estão nele e na ordem dele. O que o quadro não mostra vale pela regra.

**R1 · Os relatórios seguem a ordem do trabalho.** Viagem, entrega, km, UO, alertas, áreas, paradas, passagem, rastreio, condução, tripulações, log e exportação. O cartão inteiro abre a exportação, e o que é de hoje sai parcial até o dia fechar.

**R2 · Cada relatório pede só o que usa.** O modal mostra só os filtros do relatório, com o limite de período no subtítulo, não no cartão. O Boletim de viagem pede um dia, obrigatório.

**R3 · Cada relatório tem o próprio limite de período.** Boletim de viagem vai até um dia, Passagem no local e Histórico de rastreio até 7, Log de alterações até 90 e os outros até 31. Exportação de viagens sai só em Excel; os outros, em PDF ou Excel.

**R4 · O PDF sai em duas formas.** Tabela em A4 deitado e boletim em A4 em pé. No Boletim de viagem, cada viagem começa numa página.

**R5 · Período acima do limite bloqueia o Exportar.** As duas datas marcam o erro, e o Exportar diz o que falta.

**R6 · Exportar espera com o modal aberto.** O botão carrega no lugar do ícone, o rodapé diz o que está gerando e o Cancelar continua valendo.

**R7 · Gerou, o modal fecha e o download começa.** O toast confirma no canto de baixo e some em 4 segundos. O cartão fica no hover de quem acabou de usar.

**R8 · Não gerou, o modal fica aberto.** O aviso entra em cima, os filtros ficam como estavam e Tentar de novo ocupa o lugar do Exportar. Erro de rede é aviso no lugar, não toast.

**R9 · Busca sem resultado ocupa a grade.** O vazio vai até o pé do conteúdo, com a mensagem no meio, como em toda tela, e o botão Limpar busca.

**R10 · O Histórico de rastreio sai um ativo por arquivo.** O ativo é obrigatório. O modal mostra a prévia das primeiras linhas, com a velocidade acima do limite da via em destaque, e o arquivo traz também hodômetro, funcionário, rota e etapa.

**R11 · O filtro de velocidade faz o controle de velocidade.** Com o Só acima de preenchido, a prévia e o arquivo trazem só os posicionamentos acima do valor. É o mesmo relatório, não um cartão a mais.

**R12 · A Passagem no local escolhe o local pelo nome.** O filtro lista os locais salvos da UO, os mesmos do Controle de passagem, com o tipo e o raio. Sem local, o Exportar fica bloqueado e diz o que falta.

**R13 · Condução e tripulações saem como estão na tela.** Os dois relatórios usam os filtros das abas de origem. No de tripulações, o endereço de residência só sai para quem tem a permissão; para os outros perfis, sai mascarado.

**R14 · Sem UC, a tela pede a UC.** O X da UC esvazia o chip, e a grade dá lugar ao pedido, com o Escolher a UC: os relatórios saem com os dados de uma UC (16).

## Quadros

A referência oficial de cada tela, momento e estado, no tamanho do aparelho. O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador.

| Referência | Tipo | O quê | Desktop | Tablet | Celular |
|---|---|---|---|---|---|
| T12-00 | tela | os 13 relatórios | [png](quadros/desktop/png/00-tela-os-13-relatorios.png) · [html](quadros/desktop/html/00-tela-os-13-relatorios.html) | [png](quadros/tablet/png/00-tela-os-13-relatorios.png) · [html](quadros/tablet/html/00-tela-os-13-relatorios.html) | [png](quadros/celular/png/00-tela-os-13-relatorios.png) · [html](quadros/celular/html/00-tela-os-13-relatorios.html) |
| T12-01 | momento | exportar boletim de viagem | [png](quadros/desktop/png/01-momento-exportar-boletim-de-viagem.png) · [html](quadros/desktop/html/01-momento-exportar-boletim-de-viagem.html) | [png](quadros/tablet/png/01-momento-exportar-boletim-de-viagem.png) · [html](quadros/tablet/html/01-momento-exportar-boletim-de-viagem.html) | [png](quadros/celular/png/01-momento-exportar-boletim-de-viagem.png) · [html](quadros/celular/html/01-momento-exportar-boletim-de-viagem.html) |
| T12-02 | estado | período acima do limite | [png](quadros/desktop/png/02-estado-periodo-acima-do-limite.png) · [html](quadros/desktop/html/02-estado-periodo-acima-do-limite.html) | [png](quadros/tablet/png/02-estado-periodo-acima-do-limite.png) · [html](quadros/tablet/html/02-estado-periodo-acima-do-limite.html) | [png](quadros/celular/png/02-estado-periodo-acima-do-limite.png) · [html](quadros/celular/html/02-estado-periodo-acima-do-limite.html) |
| T12-03 | estado | busca sem resultado | [png](quadros/desktop/png/03-estado-busca-sem-resultado.png) · [html](quadros/desktop/html/03-estado-busca-sem-resultado.html) | [png](quadros/tablet/png/03-estado-busca-sem-resultado.png) · [html](quadros/tablet/html/03-estado-busca-sem-resultado.html) | [png](quadros/celular/png/03-estado-busca-sem-resultado.png) · [html](quadros/celular/html/03-estado-busca-sem-resultado.html) |
| T12-04 | momento | exportando | [png](quadros/desktop/png/04-momento-exportando.png) · [html](quadros/desktop/html/04-momento-exportando.html) | [png](quadros/tablet/png/04-momento-exportando.png) · [html](quadros/tablet/html/04-momento-exportando.html) | [png](quadros/celular/png/04-momento-exportando.png) · [html](quadros/celular/html/04-momento-exportando.html) |
| T12-05 | estado | não gerou | [png](quadros/desktop/png/05-estado-nao-gerou.png) · [html](quadros/desktop/html/05-estado-nao-gerou.html) | [png](quadros/tablet/png/05-estado-nao-gerou.png) · [html](quadros/tablet/html/05-estado-nao-gerou.html) | [png](quadros/celular/png/05-estado-nao-gerou.png) · [html](quadros/celular/html/05-estado-nao-gerou.html) |
| T12-06 | momento | baixou · toast | [png](quadros/desktop/png/06-momento-baixou-toast.png) · [html](quadros/desktop/html/06-momento-baixou-toast.html) | [png](quadros/tablet/png/06-momento-baixou-toast.png) · [html](quadros/tablet/html/06-momento-baixou-toast.html) | [png](quadros/celular/png/06-momento-baixou-toast.png) · [html](quadros/celular/html/06-momento-baixou-toast.html) |
| T12-07 | momento | histórico de rastreio, com a prévia no modal | [png](quadros/desktop/png/07-momento-historico-de-rastreio-com-a-previa-no-modal.png) · [html](quadros/desktop/html/07-momento-historico-de-rastreio-com-a-previa-no-modal.html) | [png](quadros/tablet/png/07-momento-historico-de-rastreio-com-a-previa-no-modal.png) · [html](quadros/tablet/html/07-momento-historico-de-rastreio-com-a-previa-no-modal.html) | [png](quadros/celular/png/07-momento-historico-de-rastreio-com-a-previa-no-modal.png) · [html](quadros/celular/html/07-momento-historico-de-rastreio-com-a-previa-no-modal.html) |
| T12-08 | momento | só acima de 60 km/h: o mesmo relatório vira o controle de velocidade | [png](quadros/desktop/png/08-momento-so-acima-de-60-km-h-o-mesmo-relatorio-vira-o-controle-de-velocidade.png) · [html](quadros/desktop/html/08-momento-so-acima-de-60-km-h-o-mesmo-relatorio-vira-o-controle-de-velocidade.html) | [png](quadros/tablet/png/08-momento-so-acima-de-60-km-h-o-mesmo-relatorio-vira-o-controle-de-velocidade.png) · [html](quadros/tablet/html/08-momento-so-acima-de-60-km-h-o-mesmo-relatorio-vira-o-controle-de-velocidade.html) | [png](quadros/celular/png/08-momento-so-acima-de-60-km-h-o-mesmo-relatorio-vira-o-controle-de-velocidade.png) · [html](quadros/celular/html/08-momento-so-acima-de-60-km-h-o-mesmo-relatorio-vira-o-controle-de-velocidade.html) |
| T12-09 | momento | passagem no local, com os locais salvos pelo nome | [png](quadros/desktop/png/09-momento-passagem-no-local-com-os-locais-salvos-pelo-nome.png) · [html](quadros/desktop/html/09-momento-passagem-no-local-com-os-locais-salvos-pelo-nome.html) | [png](quadros/tablet/png/09-momento-passagem-no-local-com-os-locais-salvos-pelo-nome.png) · [html](quadros/tablet/html/09-momento-passagem-no-local-com-os-locais-salvos-pelo-nome.html) | [png](quadros/celular/png/09-momento-passagem-no-local-com-os-locais-salvos-pelo-nome.png) · [html](quadros/celular/html/09-momento-passagem-no-local-com-os-locais-salvos-pelo-nome.html) |
| T12-10 | momento | exportar eventos de condução | [png](quadros/desktop/png/10-momento-exportar-eventos-de-conducao.png) · [html](quadros/desktop/html/10-momento-exportar-eventos-de-conducao.html) | [png](quadros/tablet/png/10-momento-exportar-eventos-de-conducao.png) · [html](quadros/tablet/html/10-momento-exportar-eventos-de-conducao.html) | [png](quadros/celular/png/10-momento-exportar-eventos-de-conducao.png) · [html](quadros/celular/html/10-momento-exportar-eventos-de-conducao.html) |
| T12-11 | momento | exportar controle de tripulações | [png](quadros/desktop/png/11-momento-exportar-controle-de-tripulacoes.png) · [html](quadros/desktop/html/11-momento-exportar-controle-de-tripulacoes.html) | [png](quadros/tablet/png/11-momento-exportar-controle-de-tripulacoes.png) · [html](quadros/tablet/html/11-momento-exportar-controle-de-tripulacoes.html) | [png](quadros/celular/png/11-momento-exportar-controle-de-tripulacoes.png) · [html](quadros/celular/html/11-momento-exportar-controle-de-tripulacoes.html) |
| T12-12 | estado | histórico de rastreio sem o ativo | [png](quadros/desktop/png/12-estado-historico-de-rastreio-sem-o-ativo.png) · [html](quadros/desktop/html/12-estado-historico-de-rastreio-sem-o-ativo.html) | [png](quadros/tablet/png/12-estado-historico-de-rastreio-sem-o-ativo.png) · [html](quadros/tablet/html/12-estado-historico-de-rastreio-sem-o-ativo.html) | [png](quadros/celular/png/12-estado-historico-de-rastreio-sem-o-ativo.png) · [html](quadros/celular/html/12-estado-historico-de-rastreio-sem-o-ativo.html) |
| T12-13 | estado | sem UC · a tela pede a UC | [png](quadros/desktop/png/13-estado-sem-uc-a-tela-pede-a-uc.png) · [html](quadros/desktop/html/13-estado-sem-uc-a-tela-pede-a-uc.html) | só no computador (folha 17, seção 5) | só no computador (folha 17, seção 5) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o tablet e o celular, em `responsivo.md`; o movimento, em `animacao.md`; cada controle, em `../../09-interacao/telas/T12.md`.
