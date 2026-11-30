# Mapa da spec · telas web T01 a T13

Cada requisito da spec (a skill de produto do PM, que ficou fora do repositório; está no histórico do git, em `_fontes-v1/`) ligado ao quadro que o mostra ou à regra escrita na ficha. A meta era zero falta, e fechou com zero. As referências usam o código do quadro (T01-02); as decisões, o número delas em `07-decisoes/`.

Fonte: `web-telas.md` (até 02/10), `SKILL.md` (regras 1 a 14) e `decisoes.md`. Desenho: os módulos `t01.py` a `t13.py` gerados em memória em 16/10 (quadros, REFS, FICHA e INTRO). As divergências C-01 a C-22 de `decisoes_como.md` contam como ok.

Legenda: **ok** = um quadro mostra ou a REFS/FICHA da tela escreve a regra · **falta** = não aparece nem está escrito na tela (ou só existe numa folha do DS) · **contradiz** = a tela diz outra coisa.

Posto em dia em 28/11/2026 com o canvas v493: as telas que cresceram na rodada de 20/11 entram como divergência nomeada (C-160 a C-175), e o Replay no modelo do M2 (C-223). Atualizado na rodada de 16/10 (v132) nas linhas que ela resolveu (C-36 a C-44). Depois, as 12 linhas que seguiam abertas foram reconferidas contra a v132 e fecharam no lote seguinte (T05-05, T06-07; a busca já estava nas fichas). As linhas ok da auditoria das 05:06 não foram repassadas.

## T01 · Áreas

| Requisito da spec | Onde está | Situação |
|---|---|---|
| Lista agrupada por UO, com filtros de uso, UO e status | T01-00 (busca, UO, Uso, Status; grupos CD Barreiro e CD Contagem) | ok |
| Só dois usos: operação (alerta ao sair) e proibida (alerta ao entrar); códigos A-01 em diante | T01-02 ("Alerta quando sai / quando entra"), T01-01 (Gatilho), A-01 a A-06 | ok |
| Forma por raio ou polígono; o polígono fecha no primeiro vértice | T01-02 ("Clique no primeiro ponto pra fechar a forma") | ok |
| Editar a forma cria versão nova; lote e envio não | T01-06 e REFS T01-06; tabela com "versão N" | ok |
| Lote com dias, horários (atalhos), tolerância e severidade; lote editável depois | T01-03 (Atalhos, Dias, Das, Até, Tolerância, Severidade; Editar lote no cartão) | ok |
| Seleção de ativos em `código - placa - modelo - ano`, motorista e UO abaixo, checkbox no fim | T01-03 | ok |
| Um ativo entra em um lote só por área | T01-03 (os do lote 1 apagados, com a etiqueta) | ok |
| Destinatário é pessoa (nome, telefone, e-mail), um a um, opt-in automático; sem opt-in cai pra e-mail; bloqueio no histórico | T01-04, T01-05 e REFS T01-04; histórico na T04-07 | ok |
| Sem o WhatsApp ativado na conta, o alerta da área sai por e-mail (era a D-16) | ficha da T01-04 e o estado T04-18 (C-82; era o T04-12 até 23/11) | ok |
| Antiga área operacional saiu; "efeito colateral a confirmar com clientes" | nenhuma área operacional; o efeito com os clientes é conversa comercial, não muda a tela (C-37) | ok |

## T02 · Rotas

| Requisito da spec | Onde está | Situação |
|---|---|---|
| Importa CSV com latitude e longitude ou endereço (geocodificado e marcado); importação é ação | T02-01, T02-02 ("pelo endereço" em cada local, aviso dos 5 geocodificados) | ok |
| Sequência pela UO de saída com otimização, no modal | T02-02 ("Otimizar de novo"), INTRO | ok |
| Pinos arrastáveis | T02-04 arrasta a linha e o pino sobe espelhado; T02-05 mostra o local solto, renumerado no mapa e na lista (C-43); "arrastar o pino no mapa muda o lugar" segue escrito na folha 12 | ok |
| Reordenar recalcula km e ETA antes de salvar | T02-05: 144,8 km, antes 142,0, quatro horários refeitos com o de antes embaixo, nada salvo ainda (C-43) | ok |
| Incluir local no mapa com nome, pedido, volumes e janela | T02-04 | ok |
| Início e fim com horário previsto por local e alerta de janela | T02-02 (hora e janela por local, "1 espera"), T02-04 ("espera 1h16"), T02-05 (Início, Fim) | ok |
| Programação fixa ou de dia único (padrão) | T02-06: Dia único vem primeiro, "Padrão de rota nova. Vira escala da data ao salvar." | ok |
| Roteirização: partida, fim, modelo com porte e áreas evitadas, objetivo | T02-03 (popover, C-09) | ok |
| Sugestão de condutor por distância, CNH e disponibilidade, em `matrícula - nome` | T02-06 | ok |
| Km previsto em cascata, origem como tag | T02-00 (informado), T02-06 (calculado e a ajuda) (C-10) | ok |
| Motor por porte: decisão aberta | T02-03 "Motor por porte · a confirmar" como etiqueta `wrn`, não o âmbar tracejado, e sem a sugestão e o motivo na dica | ok (fora do padrão) |

Nota: T02-06 diz "Km previsto vezes o custo/km do tipo"; pela D-18 é o custo/km da linha base do modelo (o campo de cima já diz "linha base").

## T03 · Programação do dia

| Requisito da spec | Onde está | Situação |
|---|---|---|
| A escala nasce da rota fixa, da rota de dia único ou avulsa | coluna Origem; a REFS da T03-00 escreve as três (rota fixa na véspera, dia único ao salvar, avulsa); no mock toda escala vem de rota fixa | ok |
| Colunas Rota, Origem, Início-fim, Locais, Veículo, Motorista · auxiliar, Km previsto, Custo previsto, Status | T03-00 | ok |
| Busca por rota, ativo, motorista ou matrícula | FICHA (C-06) | ok |
| Edição de veículo, motorista, auxiliar e horário, com bloqueio de conflito | T03-03 | ok |
| Custo original × ajustado; trocar veículo recalcula e preserva o original | T03-08, T03-09 | ok |
| A escala só lista ativos do tipo previsto | T03-03, T03-05 | ok |
| Importação CSV/XLSX com validação por linha (rota inexistente ou inativa, motorista repetido, veículo de outro tipo corrigível) | T03-06, T03-07 | ok |
| Prontidão ao lado de Publicar o dia, sem porteira fiscal | T03-01, T03-02 | ok |
| Escala em execução: troca pelo app, sem aprovação, no Log (D-20) | T03-04 | ok |
| Data de dia único | chip Data | ok |

## T04 · Parâmetros

| Requisito da spec | Onde está | Situação |
|---|---|---|
| Abas Modelos de ativo, Motivos, Janelas de atividade, Notificações, Identidade e acesso | T04-00 | ok |
| Cada aba mostra o dono | "Dono da aba" na linha das abas: planejador (T04-00), administrador (T04-07) (C-12) | ok |
| Nova linha, novo/editar motivo, nova/editar janela | T04-02, T04-04, T04-06; editar pelo lápis ou ⋯ da linha | ok |
| Ajuda por ícone no lugar de texto longo | ícone de info nos cabeçalhos (T04-00, T04-03); nos modais, ajuda curta embaixo do campo | ok |
| Tabela por modelo · ano · operação com velocidade (ou limite da via + tolerância), parada não prevista, atendimento, capacidade, jornada, custo por km | T04-00 | ok |
| Clicar na linha abre o modal; copiar de outra linha | T04-01, T04-02 | ok |
| A linha base calcula o custo previsto | etiqueta "base" (T04-00), T04-01 | ok |
| "Operação" lida como tipo de operação, marcador âmbar | T04-00 (operação e também modelo) | ok |
| Custo na onda 1 = km × custo/km | T04-01, T03-08 | ok |
| Motivos: não-entrega, retorno, ocorrência; foto sim/não; quem escolhe; usos em 30 dias | T04-03, T04-04 | ok |
| Notificações: canais, templates `alerta_area_*`, listas com opt-in, histórico com falha e bloqueio | T04-07 | ok |
| Provedor do WhatsApp (era a D-16) | não muda tela: Conectado na T04-07; Não ativado é a T04-18 (era a T04-12 até 23/11), estado sem quadro escrito na ficha da T04 (C-82, C-83) | ok |
| Envio de relatório (rodada de 20/11; a spec não tem) | a aba Envio de relatórios, do administrador (T04-12 a T04-16): assinatura por relatório, com escopo, frequência, horário, formato e destinatários; três tentativas de 15 em 15 min, o aviso e o dono avisado; o histórico e o Reenviar agora (C-160 a C-163) | divergência nomeada |
| Sem o WhatsApp ativado (o estado sem quadro) | o T04-18, que era o T04-12 até 23/11 (C-83) | ok |

Notas: no histórico da T04-07, "Josué Martins" e "Marcos Leal" aparecem sem matrícula, mas são os motoristas 20461 e 20486 do mock (na T10-01 o mesmo Josué sai como `20461 - Josué Martins`). Os códigos "ZR-3112" da coluna Registro parecem herança de "zona" (conferir com a D-17). A ajuda da Tolerância diz "antes de virar violação", e a velocidade saiu de Violações.

## T05 · Ao vivo

| Requisito da spec | Onde está | Situação |
|---|---|---|
| Abas UO e Rota (rotas do dia + ativos fora de escala) | T05-00, T05-03 (C-03) | ok |
| Busca por UO, ativo, motorista ou matrícula | FICHA (C-05) | ok |
| Checkbox no fim de cada UO e de cada ativo | T05-00 a T05-04 | ok |
| Ativo como `V-014 - MOB-4C21 - VUC 3/4 - 2022`, com rota, progresso e velocidade abaixo | código - placa em cima, modelo - ano embaixo em cinza: é layout por hierarquia, não quebra (C-17); igual no cartão e no Painel do CD | ok |
| O mapa só mostra o que está marcado | T05-00, T05-01, INTRO | ok |
| Contador com label (ligados, desligados, off) | T05-01 (ignição ligada, ignição desligada, sem comunicação) | ok |
| Camadas (paradas da rota, raio das UOs, áreas de alerta, trânsito) | T05-05: o painel aberto no Ao vivo, o mesmo da folha 11 ("Cercas das UOs" pela C-18); no mock as áreas de alerta e o trânsito estão desligados | ok |
| Card: motorista, status, rota, data e hora, velocidade, hodômetro, etapa, progresso, próxima parada, pontualidade, endereço, Replay e Ver viagem | T05-02 (o cartão é sólido pela folha 12; visual, fora do escopo) | ok |
| Painel do CD sob demanda | T05-04 (C-04) | ok |

## T06 · Replay

| Requisito da spec | Onde está | Situação |
|---|---|---|
| Três blocos: Rotas, Ativos com período, Ativos selecionados | T06-00, T06-01 (C-07) | ok |
| Rotas: múltipla com busca, opcional; previsto e paradas por cima; sai pelo X | T06-00, T06-02 | ok |
| Ativos: múltipla com busca, obrigatória; período único de até 7 dias | T06-00 | ok |
| "Adicionar N ativos"; cada ativo guarda o seu período | T06-03, REFS T06-01 | ok |
| Mesmo ativo com o mesmo período não entra (aviso) | T06-03 (C-08) | ok |
| Limite de 20 em cada lista, contador "n de 20"; no limite o campo e o botão desabilitam | contadores em T06-00 a T06-02; o limite atingido só na REFS T06-03 | ok |
| Lista múltipla com checkbox no fim e opções bloqueadas no limite | T06-07: a lista de Ativos aberta, com a caixa no fim e o contador "4 de 20"; o bloqueio no 20 está na REFS da T06-03 e desenhado cheio na folha 07 (o mock tem 10 veículos) | ok |
| Item com exibir/ocultar e remover | T06-01 | ok |
| Player com velocidade, pular paradas, acompanhar e linha do tempo arrastável | desde 28/11, o player do modelo do M2 (C-223): tocar, pausar, parar, posicionamento anterior e próximo, e a velocidade, sem linha do tempo, Pular paradas nem Acompanhar; T06-00 a T06-11 e a regra 5 da T06 | ok (divergência nomeada, C-223) |
| Pino abre card com ativo e motorista | desde 28/11, o clique no veículo abre o popup do ponto embaixo dele, com o ativo, o motorista, a velocidade, a rota e o endereço (T06-11); o ponto do ativo parado abre o card Parada (T06-04) | ok |
| Aberto: leva C (posicionamentos, "Ir para este instante", editar período) | T06-05 (a camada Posicionamento: a rodela abre o popup daquele instante) e T06-06 (Editar período) (C-40, revista pela C-223: o Ir para este instante saiu; posicionamento anterior e próximo ficam na barra do player) | ok |
| Formato do ativo | lista e card em duas linhas por hierarquia (C-17) | ok |

## T07 · Controle de passagem

| Requisito da spec | Onde está | Situação |
|---|---|---|
| UO obrigatória, sem escolha de ativo | T07-00 | ok |
| Ponto por endereço, local cadastrado ou clique; arrastável; raio 50 a 5.000 m; favoritos | T07-00, T07-01, T07-04, T07-05 | ok |
| Grade com Ativo, Motorista, Data, Entrada, Saída, No raio, Velocidade, Endereço, Rota | lista na T07-02 e o resto no card da T07-03 (C-01) | ok |
| Clicar na linha destaca o pino e abre o card | T07-03 | ok |
| Replay de 5 min antes a 5 min depois | T07-03: o trecho de 5 min antes a 5 min depois fica parado no mapa, com os posicionamentos (T07-17), e o Abrir no Replay toca esse trecho no Replay (C-02 revista, C-224) | ok |
| Calendário de período | T07-00 (Início e Fim com data e hora) | ok |
| Formato do ativo | T07-02 e T07-03 em duas linhas por hierarquia (C-17) | ok |
| Local cadastrado | os locais salvos da UO, com raio e tipo, gerenciados num modal e importados em lote (T07-07 a T07-09, C-164); se são da UO ou de cada usuário segue em aberto | divergência nomeada |
| Residência de colaborador (a spec só cita a residência do condutor na roteirização) | local salvo ligado à matrícula, aviso de finalidade, endereço mascarado sem a permissão de tripulações, consulta no Log (T07-13, C-165) | divergência nomeada |
| Tripulações (a spec não tem) | a aba Tripulações, por UO, ativo e tripulação, com a linha do tempo do veículo (T07-10, T07-11, T07-14, T07-16, C-166); regional, desvio e motor ocioso em aberto | divergência nomeada |
| Favoritos | no fim do painel, como etiquetas, e não na barra (T07-00, T07-05, C-167) | divergência nomeada |

## T08 · Gestão de viagens

| Requisito da spec | Onde está | Situação |
|---|---|---|
| Lista com Rota, Veículo, Motorista, Entregas ("14 de 18"), Km previsto, Km realizado, Status | T08-00 | ok |
| Replay da execução com previsto × realizado | T08-00, T08-01 | ok |
| Histórico por parada, lado a lado | T08-00 (C-11) | ok |
| Eventos da viagem | T08-01 | ok |
| Fotos: canhoto, assinatura, situação e fachada, com hora e coordenada | T08-02 (as quatro na fila, Registro e Posição) | ok |
| Câmera por parada | a câmera antes do realizado em cada parada fechada, no histórico da T08 (C-44) | ok |
| Corrigir viagem: permissão própria, corrigido marcado, original consultável | T08-03 e REFS T08-03 | ok |
| Justificar não-entrega, ação com permissão própria (SKILL) | T08-04, pela parada não entregue no mapa ou em Paradas | ok |
| Dia único | chip Data | ok |

## T09 · Violações e ocorrências

| Requisito da spec | Onde está | Situação |
|---|---|---|
| KPIs, por tipo, por hora, tabela paginada | T09-00 | ok |
| Tratativa individual e em lote | T09-01, T09-02, T09-03 | ok |
| Abrir no Replay | linha da tabela e rodapé do modal | ok |
| Modal com mapa do trecho, o que aconteceu, regra e onde se configura | T09-01, T09-04, T09-05 | ok |
| Operação fora do horário previsto (Parâmetros → Janelas de atividade) | na fila e no filtro; no gráfico vira "Fora do horário previsto"; o onde se configura dele não tem exemplo (só a T04-05 liga as duas) | ok |
| Parada não prevista explicada (limite do modelo, fora de parada, cerca da UO ou local cadastrado) | T09-05 | ok |
| Velocidade saiu | nenhum tipo de velocidade | ok |
| Entrada e saída da mesma área = um episódio com duração | T09-04 | ok |
| Dia único | chip Data | ok |

Nota: com o código de hoje a T09-05 não gera (`t09.parada_map` chama `t07.trails`, `t07.C` e `t07.RAD`, que foram pro `t07x.py`). O board publicado é de antes da mudança.

## T10 · Registros de áreas

| Requisito da spec | Onde está | Situação |
|---|---|---|
| KPIs: registros, infrações, em curso, tempo, envios com falha | T10-00 | ok |
| Lista por área clicável | T10-00 ("Por área · clique filtra") | ok |
| Tabela de registros com detalhe em modal | T10-00, T10-01 | ok |
| Registro não é infração; abaixo da tolerância não alerta e fica consultável | T10-00 (linha "Abaixo da tolerância · não alerta"), INTRO | ok |
| Calendário de período | chip Período | ok |

## T11 · Indicadores operacionais

| Requisito da spec | Onde está | Situação |
|---|---|---|
| Eficiência, realizadas, saída pontual, alertas não tratados, km ocioso, turnos, eficiência por rota, não-entregas por motivo | T11-00 | ok |
| "Parcial até 11:20" | T11-00 | ok |
| Tabela por rota ordenável, pior → melhor | T11-01 (C-13) | ok |
| A linha abre a rota | abre a viagem da rota na Gestão de viagens (REFS T11-01) | ok |
| Motorista em `matrícula - nome` | T11-00 | ok |
| Km ocioso: trecho da saída da UO ao início das entregas e os retornos (regra 4) | T11-02: "Km da UO até a 1ª entrega e dos retornos à UO, sobre o km rodado" | ok |
| Eventos de condução (a spec não tem) | a aba Eventos de condução, da regional ao motorista, num período comparado com o anterior, com o EPK (T11-05 a T11-08, C-168); a velocidade e o limite da via voltam nos eventos (C-169); Enviar por e-mail e Exportar na aba (C-170); a regional e a base do EPK em aberto | divergência nomeada |

## T12 · Relatórios

| Requisito da spec | Onde está | Situação |
|---|---|---|
| Tela única de cartões; modal de exportação PDF e/ou XLSX | T12-00, T12-01 | ok |
| Filtros obrigatórios e limite de período | T12-01, T12-02, REFS T12-00 (C-14) | ok |
| 10 cartões com o que cada um entrega | T12-00 | ok |
| Quilometragem "atribuído a quem estava com a viagem" | T12-02: "Km produtivo e ocioso por ativo e motorista, de quem estava com a viagem" | ok |
| Resultado das entregas com nome a confirmar | marcador âmbar no cartão | ok |
| Exportação de viagens só XLSX | só "Excel" | ok |
| 10 relatórios | 13: entram Histórico de rastreio, Eventos de condução e Controle de tripulações (T12-00, C-171) | divergência nomeada |
| Controle de velocidade pela via (saiu da web) | o filtro Só acima de do Histórico de rastreio, com o limite da via em destaque (T12-08, C-172) | divergência nomeada |
| Histórico de rastreio (a spec não tem) | um ativo por arquivo, até 7 dias, com a prévia no modal (T12-07, T12-12, C-173) | divergência nomeada |
| Passagem no local | o local salvo da UO, escolhido pelo nome, com a UO obrigatória (T12-09, C-174) | divergência nomeada |
| Controle de tripulações (a spec não tem) | sai mascarado pra quem não tem a permissão de tripulações (T12-11, C-175) | divergência nomeada |

Nota: os cartões encurtam "contra a janela do cliente" pra "contra a janela" e "nas áreas de alerta" pra "nas áreas".

## T13 · Log

| Requisito da spec | Onde está | Situação |
|---|---|---|
| Filtros: período (ontem e hoje, até 90 dias), módulo, ação, usuário | T13-00, FICHA, T13-01 | ok |
| Colunas: data e hora, usuário, módulo, registro, ação, detalhe | T13-00 | ok |
| Usuário em `matrícula - nome` | motorista com matrícula, usuário da web sem (C-15) | ok |
| Reúne cadastro, programação, troca no app, correção de viagem, tratativa e justificativa | T13-00 tem a linha Correção da R-008 (km realizado 71,0 → 66,4) | ok |
| Não se edita | INTRO | ok |

Nota: a lista do filtro Usuário (`filtros.py`) só tem motoristas; os usuários da web da tabela (Thacyo Lima, Bruno Oliveira) não estão nela.

## Transversal

| Requisito da spec | Onde está | Situação |
|---|---|---|
| Menu de 13 itens em 4 seções | casca (`telas.py`): Planejamento, Monitoramento, Análise, Configurações | ok |
| Menu de quatro seções marcado "confirmar" | fica como está, pela skill e pelo wireframe do PM (C-36) | ok |
| Só a UC no topo; UO é filtro local | a UC é o primeiro chip da toolbar, uma por tela e global; a UO é chip local (C-144) | ok |
| Chip com popover; checkbox no fim na múltipla, tique na única | folhas 07 e 16; o T06-07 abre a lista de Ativo, e `09-interacao/filtros.md` diz o que cada chip abre, com as opções do mock | ok |
| A busca de cada tela aceita matrícula, código, placa e modelo | as fichas dizem: T01 (passo 2, busca de ativo), T03, T05, T06 e T09; o placeholder curto é a C-05 e a C-06 | ok |
| Terminologia: auxiliar, veículo, pontualidade, área, Indicadores operacionais, Log | nenhuma ocorrência de ajudante, carro, aderência, zona, região, Dashboard ou auditoria | ok |
| Sem fiscal | nenhum CT-e, NF-e, SEFAZ ou porteira | ok |

**Travessão e meia-risca**
- Nenhum travessão (U+2014) como pontuação de frase, nem nos quadros nem nas REFS, FICHA e INTRO.
- Travessão como valor vazio de célula: T08-00 (Km realizado da R-031) e T11-00 (linha da R-031 em No prazo, Saída da UO, Km rodado, Km ocioso e Eficiência, e o valor da barra da R-031 em Eficiência por rota).
- Meia-risca fora de faixa: só o cabeçalho "Início-fim" (escrito com meia-risca) na T02-00 e na T03-00.
- Faixas com meia-risca: 123 ocorrências nos quadros (28 textos distintos) em T01, T02, T03, T04, T05, T09 (paginação 1 a 8), T11 e T13, mais 5 nas REFS. A seta aparece na T07 (entrada → saída) e na T13 (antes → depois). Como `decisoes_como.md` diz "intervalo de hora usa sempre a seta", vale escrever onde vale cada um.

## Faltas reais

Reconferidas em 16/10 contra a v132.

**Abertas**

Nenhuma.

**Fechadas**

- Justificar não-entrega: T08-04.
- Arrastar e recalcular: T02-04 e T02-05 (v132).
- Câmera por parada: T08, nas paradas feitas (v132).
- Formato do ativo em T05, T06 e T07: C-17.
- Quilometragem atribuída a quem estava com a viagem: T12-02.
- Km ocioso com os retornos: T11-02.
- Leva C do Replay (posicionamentos, infobox, Ir para este instante, período): T06-05 e T06-06 (v132); em 28/11, no modelo do M2, a infobox virou o popup do posicionamento e o Ir para este instante saiu (C-223).
- Marcadores da área operacional, do menu e do motor: saíram; o que estava aberto foi resolvido pela skill, pelo wireframe ou pela usabilidade (C-36 a C-41). A D-16 saiu em 17/10 (C-82): hoje não tem nenhum âmbar.
- Correção de viagem no Log: T13-00, linha da R-008.
- Origem da escala: REFS da T03-00.
- Dia único como padrão: T02-06.
- Matrícula no histórico da T04-07: 20461 - Josué Martins e 20486 - Marcos Leal.
- Build da T09-05: gera de novo desde a v131.
- T05 · Camadas: T05-05, no desktop, no tablet e no celular (folha de baixo).
- T06 · lista múltipla aberta: T06-07, no computador (no tablet e no celular, sem quadro desde 28/11: sobe como folha, C-227).
- Busca: já estava nas fichas da T01 (passo 2), T03, T05, T06 e T09, escrita como "a busca de ativo aceita"; a reconferência tinha procurado só "busca aceita".

**Achado na conferência de 16/10, fora da spec**

- Status de cadastro: a 07 e o wireframe do PM têm Rascunho como não iniciado (anel cinza) e Vigência vencida como não finalizado (âmbar); a T01 e a T04 pintavam Rascunho de âmbar e Vigência vencida de vermelho. Corrigido nas telas (C-46).
