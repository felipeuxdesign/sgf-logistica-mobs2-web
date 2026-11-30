# Decisões de construção

Toda vez que o desenho diverge da spec ou do protótipo do PM, é no **como** (construção, usabilidade), nunca no **o quê** (dado, ação, regra). Cada divergência está escrita aqui, uma por arquivo, com o contexto, a decisão e o porquê.

A tabela inteira, com as regras de escrita (seta, meia-risca, intervalos), os marcadores e a contagem dos dados, está em `decisoes_como.md`. As do protótipo (como ele simula o sistema) estão em `../06-prototipo/prototipo.md`.

Revogar uma decisão não é trocar uma linha: é caçar todas as menções na pasta.

## A numeração, com o app

A web e o app (`mobs2-logistica-app-prototipo`) numeram as decisões na mesma sequência, pra nenhum C repetir no produto: a web tem C-01 a C-83, a C-132 e a C-141 a C-145; o app, de C-84 em diante. A pasta do app numerou as da versão 1.6 de C-141 a C-153 sem ver que a web já tinha C-141 a C-145: as duas pastas têm C-141 a C-145 com significados diferentes, e isso fica escrito aqui e no README do app. Depois disso, a web seguiu da C-154 à C-156 (23/11); a C-157 à C-159 são do app; a rodada de 20/11 da web, escrita em 28/11, usa da C-160 à C-175; a C-200 à C-210 são do app (25/11); e a web segue da C-211 à C-228 (26/11 a 02/12). A próxima decisão da web é a C-229, depois de conferir o último número em uso nas duas pastas.

| # | Onde | Decisão | Arquivo |
|---|---|---|---|
| C-01 | T07 Controle de passagem | Um painel só | [C-01-t07-controle-de-passagem-um-painel-so.md](C-01-t07-controle-de-passagem-um-painel-so.md) |
| C-02 | T07 | O rastro vai só até o instante do player (revista pela C-223: no Replay o trajeto fica inteiro; a passagem não tem player) | [C-02-t07-o-rastro-vai-so-ate-o-instante-do-pl.md](C-02-t07-o-rastro-vai-so-ate-o-instante-do-pl.md) |
| C-03 | T05 Ao vivo | Abas "Por UO" e "Por rota" | [C-03-t05-ao-vivo-abas-por-uo-e-por-rota.md](C-03-t05-ao-vivo-abas-por-uo-e-por-rota.md) |
| C-04 | T05 | Botão do CD na coluna de controles do mapa, embaixo de Camadas | [C-04-t05-botao-do-cd-na-coluna-de-controles-d.md](C-04-t05-botao-do-cd-na-coluna-de-controles-d.md) |
| C-05 | T05 | Placeholder "Buscar UO, ativo ou motorista" | [C-05-t05-placeholder-buscar-uo-ativo-ou-motor.md](C-05-t05-placeholder-buscar-uo-ativo-ou-motor.md) |
| C-06 | T03 Programação | Placeholder "Buscar rota, ativo ou motorista" | [C-06-t03-programacao-placeholder-buscar-rota.md](C-06-t03-programacao-placeholder-buscar-rota.md) |
| C-07 | T06 Replay | "Ativos no replay", e o bloco só aparece com o primeiro ativo | [C-07-t06-replay-ativos-no-replay-e-o-bloco-so.md](C-07-t06-replay-ativos-no-replay-e-o-bloco-so.md) |
| C-08 | T06 | O aviso aparece na hora da escolha e o botão "Adicionar N ativos" conta só os que entram | [C-08-t06-o-aviso-aparece-na-hora-da-escolha-e.md](C-08-t06-o-aviso-aparece-na-hora-da-escolha-e.md) |
| C-09 | T02 Rotas | Popover ancorado no botão Roteirização, em cima da sequência | [C-09-t02-rotas-popover-ancorado-no-botao-rote.md](C-09-t02-rotas-popover-ancorado-no-botao-rote.md) |
| C-10 | T02 | A tag aparece só quando é exceção (informado) | [C-10-t02-a-tag-aparece-so-quando-e-excecao-in.md](C-10-t02-a-tag-aparece-so-quando-e-excecao-in.md) |
| C-11 | T08 Gestão de viagens | As paradas fechadas antes das últimas cinco dobram numa linha ("Paradas 1 a 5 · 1 não… | [C-11-t08-gestao-de-viagens-as-paradas-fechada.md](C-11-t08-gestao-de-viagens-as-paradas-fechada.md) |
| C-12 | T04 Parâmetros | O dono fica no fim da linha das abas ("Dono da aba: planejador"), um por vez, na aba… | [C-12-t04-parametros-o-dono-fica-no-fim-da-lin.md](C-12-t04-parametros-o-dono-fica-no-fim-da-lin.md) |
| C-13 | T11 Indicadores | Agrupada por UO, como as outras tabelas com UO vazia | [C-13-t11-indicadores-agrupada-por-uo-como-as.md](C-13-t11-indicadores-agrupada-por-uo-como-as.md) |
| C-14 | T12 Relatórios | O limite fica no subtítulo do modal e no erro do campo, não no cartão | [C-14-t12-relatorios-o-limite-fica-no-subtitul.md](C-14-t12-relatorios-o-limite-fica-no-subtitul.md) |
| C-15 | T13 Log | Usuário da web sem matrícula (só motorista e auxiliar têm) | [C-15-t13-log-usuario-da-web-sem-matricula-so.md](C-15-t13-log-usuario-da-web-sem-matricula-so.md) |
| C-16 | T01, T04, T09, T10 | O desenho mostra o comportamento com o provedor (WhatsApp enviado e lido) e marca a regra… (substituída pela C-82) | [C-16-t01-t04-t09-t10-o-desenho-mostra-o-compo.md](C-16-t01-t04-t09-t10-o-desenho-mostra-o-compo.md) |
| C-17 | T05, T06, T07 (listas, cartão, Painel do CD) | Em lista e cartão o ativo vem em duas linhas por hierarquia | [C-17-t05-t06-t07-listas-cartao-painel-do-cd-e.md](C-17-t05-t06-t07-listas-cartao-painel-do-cd-e.md) |
| C-18 | T05 Camadas | "Cercas das UOs" no lugar de "raio das UOs" (painel da folha 09) | [C-18-t05-camadas-cercas-das-uos-no-lugar-de-r.md](C-18-t05-camadas-cercas-das-uos-no-lugar-de-r.md) |
| C-19 | T08, T11 | Célula sem valor leva meia-risca cinza (–), não travessão | [C-19-t08-t11-celula-sem-valor-leva-meia-risca.md](C-19-t08-t11-celula-sem-valor-leva-meia-risca.md) |
| C-20 | Mapa | Nome de via é posto por vista | [C-20-mapa-nome-de-via-e-posto-por-vista.md](C-20-mapa-nome-de-via-e-posto-por-vista.md) |
| C-21 | Mapa | Coluna de controles com 38 de largura | [C-21-mapa-coluna-de-controles-com-38-de-largu.md](C-21-mapa-coluna-de-controles-com-38-de-largu.md) |
| C-22 | Mapa | Dois cards nunca se sobrepõem (revista pela C-223: sem card do pino nem player no pé) | [C-22-mapa-dois-cards-nunca-se-sobrepoem.md](C-22-mapa-dois-cards-nunca-se-sobrepoem.md) |
| C-23 | Mapa | Tabela em 1366 | [C-23-mapa-tabela-em-1366.md](C-23-mapa-tabela-em-1366.md) |
| C-24 | Mapa | Selo de alerta no veículo | [C-24-mapa-selo-de-alerta-no-veiculo.md](C-24-mapa-selo-de-alerta-no-veiculo.md) |
| C-25 | Tablet e celular | Tablet com a sidebar na gaveta, pelo menu antes do nome | [C-25-tablet-e-celular-tablet-com-a-sidebar-na.md](C-25-tablet-e-celular-tablet-com-a-sidebar-na.md) |
| C-26 | Tablet e celular | Quadro de tablet deitado, 1024 × 768 | [C-26-tablet-e-celular-quadro-de-tablet-deitad.md](C-26-tablet-e-celular-quadro-de-tablet-deitad.md) |
| C-27 | Tablet e celular | No celular, Planejamento (Áreas, Rotas, Programação, Parâmetros) é consulta | [C-27-tablet-e-celular-no-celular-planejamento.md](C-27-tablet-e-celular-no-celular-planejamento.md) |
| C-28 | Tablet e celular | No celular ficam as ações da torre | [C-28-tablet-e-celular-no-celular-ficam-as-aco.md](C-28-tablet-e-celular-no-celular-ficam-as-aco.md) |
| C-29 | Tablet e celular | Toque | [C-29-tablet-e-celular-toque.md](C-29-tablet-e-celular-toque.md) |
| C-30 | Tablet e celular | No celular, tela de detalhe (viagem, área) troca o menu pelo voltar | [C-30-tablet-e-celular-no-celular-tela-de-deta.md](C-30-tablet-e-celular-no-celular-tela-de-deta.md) |
| C-31 | Tablet e celular | Mapa no celular | [C-31-tablet-e-celular-mapa-no-celular.md](C-31-tablet-e-celular-mapa-no-celular.md) |
| C-32 | Tablet e celular | Player no celular (revista pela C-223 e pela C-227) | [C-32-tablet-e-celular-player-no-celular.md](C-32-tablet-e-celular-player-no-celular.md) |
| C-33 | Tablet e celular | Tablet da T08 | [C-33-tablet-e-celular-tablet-da-t08.md](C-33-tablet-e-celular-tablet-da-t08.md) |
| C-34 | Tablet e celular | Mapa no celular enquadra o grupo que importa no quadro (os dois veículos em movimento | [C-34-tablet-e-celular-mapa-no-celular-enquadr.md](C-34-tablet-e-celular-mapa-no-celular-enquadr.md) |
| C-35 | Mapa | Ponto no mapa fica inteiro ou fora | [C-35-mapa-ponto-no-mapa-fica-inteiro-ou-fora.md](C-35-mapa-ponto-no-mapa-fica-inteiro-ou-fora.md) |
| C-36 | T00 · menu | Fica o menu de 13 itens em quatro seções | [C-36-t00-menu-fica-o-menu-de-13-itens-em-quat.md](C-36-t00-menu-fica-o-menu-de-13-itens-em-quat.md) |
| C-37 | T01 · área operacional | Saiu | [C-37-t01-area-operacional-saiu.md](C-37-t01-area-operacional-saiu.md) |
| C-38 | T02 · motor por porte | A roteirização mostra o modelo com o porte e as áreas que ele evita | [C-38-t02-motor-por-porte-a-roteirizacao-mostr.md](C-38-t02-motor-por-porte-a-roteirizacao-mostr.md) |
| C-39 | T04 · modelo e operação | Modelo é o tipo do ativo (VUC 3/4, Van, Toco, Truck) | [C-39-t04-modelo-e-operacao-modelo-e-o-tipo-do.md](C-39-t04-modelo-e-operacao-modelo-e-o-tipo-do.md) |
| C-40 | T06 · leva C do Replay | Voltam (T06-05 e T06-06) (revista pela C-223: a infobox virou o popup do posicionamento) | [C-40-t06-leva-c-do-replay-voltam-t06-05-e-t06.md](C-40-t06-leva-c-do-replay-voltam-t06-05-e-t06.md) |
| C-41 | T12 · nome do relatório | Fica Resultado das entregas | [C-41-t12-nome-do-relatorio-fica-resultado-das.md](C-41-t12-nome-do-relatorio-fica-resultado-das.md) |
| C-42 | T02, T08, folhas 10 e 12 · horários da R-014 | A sequência da T02 e da folha 12 é o plano publicado da T08 | [C-42-t02-t08-folhas-07-e-09-horarios-da-r-014.md](C-42-t02-t08-folhas-07-e-09-horarios-da-r-014.md) |
| C-43 | T02 · pino arrastado | Quadro novo T02-05 | [C-43-t02-pino-arrastado-quadro-novo-t02-05.md](C-43-t02-pino-arrastado-quadro-novo-t02-05.md) |
| C-44 | T08 · fotos por parada | Parada fechada tem a câmera antes do realizado, no histórico | [C-44-t08-fotos-por-parada-parada-fechada-tem.md](C-44-t08-fotos-por-parada-parada-fechada-tem.md) |
| C-45 | T08 · cancelar viagem | No ⋯ da viagem, na Gestão de viagens, em viagem não iniciada ou em andamento, com a… | [C-45-t08-cancelar-viagem-no-da-viagem-na-gest.md](C-45-t08-cancelar-viagem-no-da-viagem-na-gest.md) |
| C-46 | T01, T04 | Rascunho com o anel cinza e Vigência vencida em âmbar, como a 07 | [C-46-t01-t04-rascunho-com-o-anel-cinza-e-vige.md](C-46-t01-t04-rascunho-com-o-anel-cinza-e-vige.md) |
| C-47 | Tablet e celular | Entre os quadros (03) | [C-47-tablet-e-celular-entre-os-quadros-03.md](C-47-tablet-e-celular-entre-os-quadros-03.md) |
| C-48 | Filtros | Mais filtros com um filtro aberto dentro | [C-48-filtros-mais-filtros-com-um-filtro-abert.md](C-48-filtros-mais-filtros-com-um-filtro-abert.md) |
| C-49 | Filtros | Lista que rola mostra até 8 itens inteiros e o 9º cortado | [C-49-filtros-lista-que-rola-mostra-ate-8-iten.md](C-49-filtros-lista-que-rola-mostra-ate-8-iten.md) |
| C-50 | Filtros | Limpar em dois níveis, os dois voltam pro jeito que a tela abre (vazio, ou o padrão da… | [C-50-filtros-limpar-em-dois-niveis-os-dois-vo.md](C-50-filtros-limpar-em-dois-niveis-os-dois-vo.md) |
| C-51 | Filtros | Filtro de múltipla com vários marcados | [C-51-filtros-filtro-de-multipla-com-varios-ma.md](C-51-filtros-filtro-de-multipla-com-varios-ma.md) |
| C-52 | Estados, retorno e chegada | Botão carregando (06) | [C-52-estados-retorno-e-chegada-botao-carregan.md](C-52-estados-retorno-e-chegada-botao-carregan.md) |
| C-53 | Estados, retorno e chegada | Sair sem salvar (07) | [C-53-estados-retorno-e-chegada-sair-sem-salva.md](C-53-estados-retorno-e-chegada-sair-sem-salva.md) |
| C-54 | Estados, retorno e chegada | Toast de erro é só do que o navegador faz (download bloqueado, com Baixar de novo) | [C-54-estados-retorno-e-chegada-toast-de-erro.md](C-54-estados-retorno-e-chegada-toast-de-erro.md) |
| C-55 | Estados, retorno e chegada | Exportar espera no modal (10, T12-04 a 06) | [C-55-estados-retorno-e-chegada-exportar-esper.md](C-55-estados-retorno-e-chegada-exportar-esper.md) |
| C-56 | Estados, retorno e chegada | Estados do conteúdo (07) nas telas | [C-56-estados-retorno-e-chegada-estados-do-con.md](C-56-estados-retorno-e-chegada-estados-do-con.md) |
| C-57 | Estados, retorno e chegada | Sem permissão numa aba (T04-09) | [C-57-estados-retorno-e-chegada-sem-permissao.md](C-57-estados-retorno-e-chegada-sem-permissao.md) |
| C-58 | Estados, retorno e chegada | Ao vivo abrindo (T05-06) | [C-58-estados-retorno-e-chegada-ao-vivo-abrind.md](C-58-estados-retorno-e-chegada-ao-vivo-abrind.md) |
| C-59 | Estados, retorno e chegada | Replay (revista pela C-223) | [C-59-estados-retorno-e-chegada-replay.md](C-59-estados-retorno-e-chegada-replay.md) |
| C-60 | Estados, retorno e chegada | Chegar pelo Replay de outra tela (T06-09) (revista pela C-223 e pela C-224) | [C-60-estados-retorno-e-chegada-chegar-pelo-re.md](C-60-estados-retorno-e-chegada-chegar-pelo-re.md) |
| C-61 | Estados, retorno e chegada | Ver viagem (cartão do Ao vivo, passagem) | [C-61-estados-retorno-e-chegada-ver-viagem-car.md](C-61-estados-retorno-e-chegada-ver-viagem-car.md) |
| C-62 | Estados, retorno e chegada | Dia sem escala (T03-10, 21/09) e dia sem viagem (T08-08) | [C-62-estados-retorno-e-chegada-dia-sem-escala.md](C-62-estados-retorno-e-chegada-dia-sem-escala.md) |
| C-63 | Estados, retorno e chegada | Controle de passagem sem ninguém no raio (T07-06) | [C-63-estados-retorno-e-chegada-controle-de-pa.md](C-63-estados-retorno-e-chegada-controle-de-pa.md) |
| C-64 | Estados, retorno e chegada | Indicadores antes da primeira entrega vencer (T11-03, 05:50) | [C-64-estados-retorno-e-chegada-indicadores-an.md](C-64-estados-retorno-e-chegada-indicadores-an.md) |
| C-65 | Estados, retorno e chegada | C-50 vale pra data (substituída pela C-143) | [C-65-estados-retorno-e-chegada-c-50-vale-pra.md](C-65-estados-retorno-e-chegada-c-50-vale-pra.md) |
| C-66 | Estados, retorno e chegada | Ordem de abertura das tabelas | [C-66-estados-retorno-e-chegada-ordem-de-abert.md](C-66-estados-retorno-e-chegada-ordem-de-abert.md) |
| C-67 | Estados, retorno e chegada | No celular | [C-67-estados-retorno-e-chegada-no-celular.md](C-67-estados-retorno-e-chegada-no-celular.md) |
| C-68 | Estados, retorno e chegada | Endereço não encontrado na importação (T02-09) | [C-68-estados-retorno-e-chegada-endereco-nao-e.md](C-68-estados-retorno-e-chegada-endereco-nao-e.md) |
| C-69 | Fechamento do canvas | A casca em uso (03) | [C-69-fechamento-do-canvas-a-casca-em-uso-03.md](C-69-fechamento-do-canvas-a-casca-em-uso-03.md) |
| C-70 | Fechamento do canvas | Item sem permissão some do menu, e a seção que fica vazia some junto | [C-70-fechamento-do-canvas-item-sem-permissao.md](C-70-fechamento-do-canvas-item-sem-permissao.md) |
| C-71 | Fechamento do canvas | Trocar a empresa ou a UC: a tela fica e os filtros voltam pro jeito que ela abre (UO,… | [C-71-fechamento-do-canvas-trocar-a-empresa-ou.md](C-71-fechamento-do-canvas-trocar-a-empresa-ou.md) |
| C-72 | Fechamento do canvas | Nova lista de destinatários (T04-10) | [C-72-fechamento-do-canvas-nova-lista-de-desti.md](C-72-fechamento-do-canvas-nova-lista-de-desti.md) |
| C-73 | Fechamento do canvas | Editar identidade e acesso (T04-11) | [C-73-fechamento-do-canvas-editar-identidade-e.md](C-73-fechamento-do-canvas-editar-identidade-e.md) |
| C-74 | Fechamento do canvas | Documentos (folha 18) | [C-74-fechamento-do-canvas-documentos-folha-14.md](C-74-fechamento-do-canvas-documentos-folha-14.md) |
| C-75 | Fechamento do canvas | Tablet | [C-75-fechamento-do-canvas-tablet.md](C-75-fechamento-do-canvas-tablet.md) |
| C-76 | Fechamento do canvas | Ações sem quadro, escritas nas fichas | [C-76-fechamento-do-canvas-acoes-sem-quadro-es.md](C-76-fechamento-do-canvas-acoes-sem-quadro-es.md) |
| C-77 | Fechamento do canvas | Estado que substitui a lista, a tabela ou a grade que é a tela vai até o pé do conteúdo… | [C-77-fechamento-do-canvas-estado-que-substitu.md](C-77-fechamento-do-canvas-estado-que-substitu.md) |
| C-78 | Fechamento do canvas | Documentos, última passada (folha 18) | [C-78-fechamento-do-canvas-documentos-ultima-p.md](C-78-fechamento-do-canvas-documentos-ultima-p.md) |
| C-79 | Fechamento do canvas | Documentos refeitos do zero (folha 18), na linguagem das telas no tema claro (substituída pela C-80) | [C-79-fechamento-do-canvas-documentos-refeitos.md](C-79-fechamento-do-canvas-documentos-refeitos.md) |
| C-80 | Fechamento do canvas | A folha 18 volta pra estrutura da v142, feita direito e pra imprimir (substitui a C-79) | [C-80-fechamento-do-canvas-a-folha-14-volta-pr.md](C-80-fechamento-do-canvas-a-folha-14-volta-pr.md) |
| C-81 | Fechamento do canvas | Cabeçalho de página igual em toda página dos documentos (folha 18) | [C-81-fechamento-do-canvas-cabecalho-de-pagina.md](C-81-fechamento-do-canvas-cabecalho-de-pagina.md) |
| C-82 | Fechamento do canvas | Sai a D-16 do desenho | [C-82-fechamento-do-canvas-sai-a-d-16-do-desen.md](C-82-fechamento-do-canvas-sai-a-d-16-do-desen.md) |
| C-83 | Fechamento do canvas | A T04-18 (conta sem o WhatsApp ativado; era a T04-12 até 23/11) fica sem quadro, nos três aparelhos | [C-83-fechamento-do-canvas-a-t04-12-conta-sem.md](C-83-fechamento-do-canvas-a-t04-12-conta-sem.md) |
| C-132 | Responsivo, depois da pasta | No celular, uma folha por vez (revista pela C-223, C-224 e C-227) | [C-132-responsivo-depois-da-pasta-no-celular-um.md](C-132-responsivo-depois-da-pasta-no-celular-um.md) |
| C-141 | Filtros | A busca conta pro Limpar da barra (substituída pela C-143) | [C-141-filtros-a-busca-conta-pro-limpar-da-barr.md](C-141-filtros-a-busca-conta-pro-limpar-da-barr.md) |
| C-142 | Modal | O rodapé do modal diz o que ele faz | [C-142-modal-o-rodape-do-modal-diz-o-que-ele-fa.md](C-142-modal-o-rodape-do-modal-diz-o-que-ele-fa.md) |
| C-143 | Filtros | Sai o Limpar da barra, e o lugar dele vira folga (revista em 23/11) | [C-143-filtros-sai-o-limpar-da-barra.md](C-143-filtros-sai-o-limpar-da-barra.md) |
| C-144 | Filtros | A UC sai da topbar e abre a barra, com o X como todo chip (revista em 23/11) | [C-144-filtros-a-uc-sai-da-topbar-e-abre-a-barr.md](C-144-filtros-a-uc-sai-da-topbar-e-abre-a-barr.md) |
| C-145 | Filtros | A barra vem antes das abas | [C-145-filtros-a-barra-vem-antes-das-abas.md](C-145-filtros-a-barra-vem-antes-das-abas.md) |
| C-154 | Tabelas | A paginação de 20 em 20, com o rodapé embaixo do cartão (revista pela C-213: a seta no lugar de Anterior e Próxima) | [C-154-tabelas-a-paginacao-de-20-com-o-rodape-emb.md](C-154-tabelas-a-paginacao-de-20-com-o-rodape-emb.md) |
| C-155 | Filtros | Todo chip preenchido tem o X, que esvazia só ele | [C-155-filtros-todo-chip-preenchido-tem-o-x.md](C-155-filtros-todo-chip-preenchido-tem-o-x.md) |
| C-156 | Filtros | Sem UC, sem data ou sem período, a tela pede o que falta | [C-156-filtros-sem-uc-sem-data-ou-sem-periodo-a.md](C-156-filtros-sem-uc-sem-data-ou-sem-periodo-a.md) |
| C-160 | T04 Parâmetros | O envio de relatório é uma aba de Parâmetros, do administrador | [C-160-t04-o-envio-de-relatorio-e-uma-aba-de-pa.md](C-160-t04-o-envio-de-relatorio-e-uma-aba-de-pa.md) |
| C-161 | T04 Parâmetros | O relatório chega por assinatura agendada, com escopo, frequência e dono | [C-161-t04-o-relatorio-chega-por-assinatura-age.md](C-161-t04-o-relatorio-chega-por-assinatura-age.md) |
| C-162 | T04 Parâmetros | O destinatário do relatório é pessoa do cadastro ou endereço avulso, só por e-mail | [C-162-t04-o-destinatario-do-relatorio-e-pessoa.md](C-162-t04-o-destinatario-do-relatorio-e-pessoa.md) |
| C-163 | T04 Parâmetros | O envio que falha tenta três vezes, de 15 em 15 min, avisa o dono e pode ser reenviado | [C-163-t04-o-envio-que-falha-tenta-tres-vezes-d.md](C-163-t04-o-envio-que-falha-tenta-tres-vezes-d.md) |
| C-164 | T07 Controle de passagem | Os locais salvos são da UO, com raio e tipo, e se importam em lote | [C-164-t07-os-locais-salvos-sao-da-uo-com-raio.md](C-164-t07-os-locais-salvos-sao-da-uo-com-raio.md) |
| C-165 | T07 Controle de passagem | Residência de colaborador é dado pessoal: aviso de finalidade e endereço mascarado | [C-165-t07-residencia-de-colaborador-e-dado-pes.md](C-165-t07-residencia-de-colaborador-e-dado-pes.md) |
| C-166 | T07 Controle de passagem | A aba Tripulações junta o que já existe, por UO, ativo e tripulação | [C-166-t07-a-aba-tripulacoes-junta-o-que-ja-exi.md](C-166-t07-a-aba-tripulacoes-junta-o-que-ja-exi.md) |
| C-167 | T07 Controle de passagem | Os favoritos ficam no fim do painel, como etiquetas | [C-167-t07-os-favoritos-ficam-no-fim-do-painel.md](C-167-t07-os-favoritos-ficam-no-fim-do-painel.md) |
| C-168 | T11 Indicadores | A aba Eventos de condução, da regional ao motorista, num período comparado com o anterior | [C-168-t11-a-aba-eventos-de-conducao-da-regiona.md](C-168-t11-a-aba-eventos-de-conducao-da-regiona.md) |
| C-169 | T11 e T12 | A velocidade volta à web nos eventos de condução e no histórico de rastreio | [C-169-t11-a-velocidade-volta-a-web-nos-eventos.md](C-169-t11-a-velocidade-volta-a-web-nos-eventos.md) |
| C-170 | T11 e T07 | Enviar por e-mail e Exportar ficam nas abas de análise | [C-170-t11-enviar-por-e-mail-e-exportar-ficam-n.md](C-170-t11-enviar-por-e-mail-e-exportar-ficam-n.md) |
| C-171 | T12 Relatórios | Os relatórios passam de 10 a 13 | [C-171-t12-os-relatorios-passam-de-10-a-13.md](C-171-t12-os-relatorios-passam-de-10-a-13.md) |
| C-172 | T12 Relatórios | O controle de velocidade é um filtro do Histórico de rastreio | [C-172-t12-o-controle-de-velocidade-e-um-filtro.md](C-172-t12-o-controle-de-velocidade-e-um-filtro.md) |
| C-173 | T12 Relatórios | O Histórico de rastreio sai um ativo por arquivo, com a prévia no modal | [C-173-t12-o-historico-de-rastreio-sai-um-ativo.md](C-173-t12-o-historico-de-rastreio-sai-um-ativo.md) |
| C-174 | T12 Relatórios | A Passagem no local escolhe o local salvo da UO pelo nome | [C-174-t12-a-passagem-no-local-escolhe-o-local.md](C-174-t12-a-passagem-no-local-escolhe-o-local.md) |
| C-175 | T12 Relatórios | O controle de tripulações sai mascarado pra quem não tem a permissão | [C-175-t12-o-controle-de-tripulacoes-sai-mascar.md](C-175-t12-o-controle-de-tripulacoes-sai-mascar.md) |
| C-211 | Rolagem | A barra de rolagem própria, e uma rolagem por área | [C-211-rolagem-a-barra-de-rolagem-propria-e-u.md](C-211-rolagem-a-barra-de-rolagem-propria-e-u.md) |
| C-212 | Tabelas | Duas alturas de linha: 40 e 52 | [C-212-tabelas-duas-alturas-de-linha-40-e-52.md](C-212-tabelas-duas-alturas-de-linha-40-e-52.md) |
| C-213 | Tabelas | A paginação só com a seta | [C-213-tabelas-a-paginacao-so-com-a-seta.md](C-213-tabelas-a-paginacao-so-com-a-seta.md) |
| C-214 | T01 Áreas | A lista que rola dentro do cartão prende o cabeçalho e o grupo | [C-214-t01-areas-a-lista-que-rola-dentro-do-c.md](C-214-t01-areas-a-lista-que-rola-dentro-do-c.md) |
| C-215 | T05 Ao vivo | No painel, a linha da UO fica presa enquanto os ativos dela passam | [C-215-t05-ao-vivo-no-painel-a-linha-da-uo-fi.md](C-215-t05-ao-vivo-no-painel-a-linha-da-uo-fi.md) |
| C-216 | Rolagem | O conteúdo fica a pelo menos 4 do trilho | [C-216-rolagem-o-conteudo-fica-a-pelo-menos-4.md](C-216-rolagem-o-conteudo-fica-a-pelo-menos-4.md) |
| C-217 | Mapa | A borda do cartão do mapa fica por baixo do véu | [C-217-mapa-a-borda-do-cartao-do-mapa-fica-po.md](C-217-mapa-a-borda-do-cartao-do-mapa-fica-po.md) |
| C-218 | Dados | Os casos de volume do mock | [C-218-dados-os-casos-de-volume-do-mock.md](C-218-dados-os-casos-de-volume-do-mock.md) |
| C-219 | Movimento | O movimento em nove leis, com a saída mais rápida que a entrada | [C-219-movimento-o-movimento-em-nove-leis-com.md](C-219-movimento-o-movimento-em-nove-leis-com.md) |
| C-220 | Construção | Tudo o que aparece num quadro responde | [C-220-construcao-tudo-o-que-aparece-num-quad.md](C-220-construcao-tudo-o-que-aparece-num-quad.md) |
| C-221 | T01 Áreas | A área se desenha como numa ferramenta de mapa | [C-221-t01-areas-a-area-se-desenha-como-numa.md](C-221-t01-areas-a-area-se-desenha-como-numa.md) |
| C-222 | Responsivo | O responsivo vale de 320 a 2560, não só nos três quadros | [C-222-responsivo-o-responsivo-vale-de-320-a.md](C-222-responsivo-o-responsivo-vale-de-320-a.md) |
| C-223 | T06 Replay | O Replay segue o modelo do M2, sem linha do tempo | [C-223-t06-o-replay-segue-o-modelo-do-m2.md](C-223-t06-o-replay-segue-o-modelo-do-m2.md) |
| C-224 | T07 Controle de passagem | O Controle de passagem não tem player | [C-224-t07-o-controle-de-passagem-nao-tem-player.md](C-224-t07-o-controle-de-passagem-nao-tem-player.md) |
| C-225 | Séries | As cores de série não repetem cor de tempo parado nem a do previsto | [C-225-series-as-cores-de-ativo-nao-repetem-tempo-parado.md](C-225-series-as-cores-de-ativo-nao-repetem-tempo-parado.md) |
| C-226 | T06 Replay | Os controles do mapa do Replay são os do M2 | [C-226-t06-os-controles-do-mapa-do-replay-sao-os-do-m2.md](C-226-t06-os-controles-do-mapa-do-replay-sao-os-do-m2.md) |
| C-227 | T06 Replay | O tablet e o celular do Replay ficam por regra, sem quadro | [C-227-t06-o-tablet-e-o-celular-do-replay-ficam-por-regra.md](C-227-t06-o-tablet-e-o-celular-do-replay-ficam-por-regra.md) |
| C-228 | Mapa | O mapa tem uma peça por controle, e o player é o dos players grandes | [C-228-mapa-uma-peca-por-controle-e-o-player-dos-grandes.md](C-228-mapa-uma-peca-por-controle-e-o-player-dos-grandes.md) |
| C-229 | T08 Gestão de viagens | A tela cabe na janela: o detalhe encolhe, e a lista que não cabe rola em cima dele | [C-229-t08-a-lista-que-nao-cabe-rola-em-cima-do-detalhe.md](C-229-t08-a-lista-que-nao-cabe-rola-em-cima-do-detalhe.md) |
| C-230 | Filtros | A UC e a UO ficam na sigla no chip, e a lista tem a largura do que mostra (revista em 04/12: o chip volta ao nome inteiro quando cabe) | [C-230-filtros-a-uc-e-a-uo-na-sigla-e-a-lista-do-tamanho-do-conteudo.md](C-230-filtros-a-uc-e-a-uo-na-sigla-e-a-lista-do-tamanho-do-conteudo.md) |
| C-231 | Mapa | A rota prevista é contínua e clara, como as rotas alternativas do Google | [C-231-mapa-a-rota-prevista-continua-e-clara.md](C-231-mapa-a-rota-prevista-continua-e-clara.md) |
