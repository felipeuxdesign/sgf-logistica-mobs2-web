# Os filtros, um por um

A barra de filtros é uma peça só (folhas 07 e 16): a tela declara a lista dela e a toolbar monta. Este arquivo é a lista de cada tela, com o que o canvas não desenha aberto: as opções de cada recorte e de onde elas vêm.

## O que vale pra todo filtro

- **O chip abre um popover com a largura do que ele mostra** (03/12, C-230; era sempre 340): a lista vai de 224, a largura do menu, até 340; com a busca, começa em 280 e cresce o que a frase da busca pedir, pra ela caber inteira; nunca fica mais estreita que o chip, e no Mais filtros tem a largura do campo. A largura sai ao abrir e fica enquanto a lista está aberta: a busca não estreita a lista, e o vazio da busca quebra a linha em vez de cortar; se a lista rola, a barra (12) entra na largura. O calendário da Data tem 340, e o do Período, o dele. O popover fica ancorado no chip, 4 abaixo, nunca cortado pela janela (se não cabe embaixo, abre em cima; se passa da direita, alinha pela direita). Esc, clique fora e o próprio chip fecham, e o foco volta pro chip.
- **Três tipos de lista** (folha 07, "O que o chip abre"):
  - *o chip aberto*: a borda e a seta na cor de ação, com a seta virada pra cima, como o campo em foco e o chip do M2 (02/12; era a borda branca do foreground);
  - *única*: o escolhido com o fundo da seleção, o texto e o tique na cor de ação; escolher filtra e fecha; ao abrir, o teclado começa no escolhido, que fica à vista, e o anel do teclado só aparece quando se usa o teclado, seguindo as setas; sem busca, uma letra pula pro item que começa com ela; o rodapé só aparece com valor, com o Limpar e sem texto (02/12, P16);
  - *múltipla*: caixa no fim de cada nome; cada caixa filtra na hora e o popover fica aberto; o rodapé só aparece com algum marcado, com quantos são e o Limpar (03/12, C-230; antes, ficava vazio, com o Limpar escondido); aberta pra cima, a lista guarda o lugar dele, pra nada subir quando a primeira caixa marca;
  - *múltipla com limite*: como a múltipla, com o contador `n de 20`; no limite, o resto bloqueia e o rodapé explica.
- **Data** abre o calendário de dia único (fecha no primeiro clique, com Hoje e Ontem no rodapé). **Período** abre o de um mês só (01/12, pedido do PO; a folha 07 ainda mostra dois), com as duas setas no cabeçalho e os atalhos à esquerda (Hoje, Ontem, Últimos 7 dias, Últimos 30 dias, Este mês, Mês passado); abre no mês do fim do período, que costuma ter o hoje; fecha no segundo clique, e o rodapé confirma o intervalo e a duração. Onde os atalhos não cabem do lado do mês (a folha do celular, abaixo de 480), eles sobem numa linha e o mês fica embaixo, no meio. O limite de dias de cada tela bloqueia os dias além dele, com a dica do porquê (lei P7), e o atalho que nunca cabe nele não aparece na tela (01/12): no Replay, de 7 dias, ficam Hoje, Ontem e Últimos 7 dias; nas telas de 31 e de 90 dias, os seis. O período não passa de hoje: os dias depois de hoje ficam riscados e a seta pra frente para no mês de hoje. O porquê aparece na dica do mouse e, no clique ou no toque no que está bloqueado, no rodapé (`O período vai até 7 dias`, `Esta tela não mostra dia que ainda não chegou`); depois do primeiro clique, o rodapé diz `Escolha o último dia · até 7 dias` (01/12).
- **Aplica na hora** no computador e no tablet. No celular, tudo vai pra folha de Filtros, com Aplicar (folha 07).
- **Busca dentro da lista** aparece quando ela passa de 7 opções, e sempre na UC, na UO e nos filtros de cadastro (Rota, Ativo, Funcionário, Usuário, Área, Veículo, Regional, Local, Modelo), e procura por código, placa, matrícula e nome. **Ao abrir, o foco vai pra lista** (a opção marcada, ou a primeira), nunca pro campo de busca: a busca não abre selecionada; digitar uma letra na lista leva pra ela, com a letra (direção do Felipe, 30/11).
- **O Selecionar todos** abre no alto de toda lista múltipla com mais de uma opção (30/11; antes, só com 5 ou mais), em três estados (nenhum, parte, todos); com texto na busca, vira `Selecionar os N encontrados` e vale só pro que ela achou. A múltipla com limite não tem.
- **Os marcados vêm primeiro** ao abrir uma lista com busca; com ela aberta, nada muda de lugar. Numa lista com altura limitada, as linhas não encolhem: a lista rola.
- **A UC e a UO de exemplo** (`base.json`, `ucs_a_mais` e `uos_a_mais`; direção do Felipe, 30/11): entram no fim das listas, só pra mostrar a lista com mais opções. Escolher uma troca só o nome no chip e o tique da lista; o filtro de verdade não muda e o dado segue o recorte de antes (sem UC escolhida, a primeira de verdade entra, porque sem UC a tela pede a UC). Limpar o chip, escolher uma de verdade ou trocar de tela volta ao nome de verdade. O campo UO da consulta do Controle de passagem fica só com as de verdade.
- **Todo chip preenchido tem o X** (C-155): o X esvazia só aquele chip. Chip vazio mostra só o rótulo e a seta.
- **O que o chip mostra preenchido**: `Rótulo: valor` na única; `Rótulo: valor` com um marcado e `Rótulo: n selecionados` com mais de um, na múltipla; a data como `17/09/2026` e o período como `16/09 a 17/09/2026`.
- **Sem o filtro que precisa, a tela pede** (C-156): sem UC, sem data ou sem período, o pedido entra no lugar do conteúdo. Os estados estão desenhados em cada tela.
- **Filtrar volta pra página 1** e mantém a ordem. **O recorte vai pro endereço** (P-03): recarregar e o voltar do navegador devolvem a tela filtrada.
- **O Mais filtros** recebe os recortes que não cabem na largura (folha 16, "Como funciona"); a conta é da toolbar, nunca da tela. Dentro dele, e na folha de Filtros do celular, o recorte com valor fica como o chip com valor da barra (o fundo primary-soft, a borda e o texto em primary, e só o X, sem a seta, como o chip preenchido; o vazio fica com a seta): é o mesmo filtro nos dois lugares (01/12). Na folha do celular, o valor fica alinhado à esquerda, como no resto dos campos.
- **A Empresa da sidebar** (fora da barra, na casca) abre a mesma lista: a Log Minas e as 10 de exemplo (`base.json`, `empresas_a_mais`), com a busca e a rolagem por dentro depois da 7ª linha. Escolher outra troca só o nome na sidebar; o dado das telas continua o da Log Minas. Na sidebar, a lista tem 280 e passa por cima do conteúdo; na gaveta, tem a largura do campo e não passa da beira dela (01/12).

## De onde vêm as opções

A regra geral: **as opções de um filtro são os valores que a coluna dele mostra, com o mesmo texto que a célula mostra**. A ordem é a do cadastro no mock quando ele tem uma lista própria; senão, alfabética. Pessoa aparece como `matrícula - nome` e ativo como `código | placa | modelo - ano` (folha 07, regra d; P3, revista em 01/12). O chip da UC e o da UO mostram o nome inteiro quando a barra cabe com ele e viram a sigla no primeiro degrau de quando falta lugar; a lista que eles abrem tem o nome inteiro no título e na busca (`Buscar unidade de controle`) (P14).

| Recorte | Tipo | Opções | Fonte no mock |
|---|---|---|---|
| UC | única | as UCs da empresa | `base.json`, `ucs` (uma só: Operação Belo Horizonte) |
| UO, UO de saída | única | as UOs da UC | `base.json`, `uos` (CD Barreiro, CD Contagem) |
| Uso (Áreas, Registros de áreas) | única | Área de operação, Área proibida | `areas.json`, `areas[].uso` |
| Status (Áreas) | única | os status que a coluna Status mostra: Ativa, Rascunho, Vigência vencida, e Inativa depois de um Inativar | `areas.json`, `areas[].status` |
| Programação (Rotas) | única | Fixa, Dia único | `rotas.json`, `rotas[].programacao` |
| Modelo do ativo (Rotas, Indicadores) | múltipla | VUC 3/4, Van, Toco, Truck, nessa ordem | `parametros.json`, `modelos_de_ativo.ordem_dos_modelos` |
| Status (Rotas) | múltipla | Ativa, Inativa | `rotas.json`, `rotas[].status` |
| Grupo (Motivos) | múltipla | Não-entrega, Retorno à UO, Ocorrência | `parametros.json`, `motivos.grupos` |
| Foto (Motivos) | única | o que a coluna da foto mostra: obrigatória e não pede | `parametros.json`, `motivos.itens[].foto_obrigatoria` |
| Status (Motivos) | única | Ativo, Inativo | `parametros.json`, `motivos.itens[].status` |
| Rota (Gestão de viagens, Violações, Indicadores) | múltipla, com busca se passar de 7 | as rotas com escala no dia do recorte, `código · nome` | `rotas.json`, `rotas`; `programacao.json`, `dias` |
| Status (Gestão de viagens) | múltipla | Não iniciada, Em andamento, Concluída, Não finalizada, Estourou horário e Cancelada (a cancelada aparece na lista; `09-interacao/decisoes.md`, 28/11) | `viagens.json`, `viagens[].status` e `resumo_do_dia` |
| Funcionário (Gestão de viagens) | múltipla, com busca | os funcionários com viagem no dia, `matrícula - nome` | `base.json`, `pessoas`; `viagens.json` |
| Alerta (Violações) | múltipla | os tipos de alerta | `alertas.json`, `tipos` |
| Tratativa (Violações) | múltipla | Não tratado, Em aberto, Tratado. Abre com as duas primeiras marcadas | `alertas.json`, `tratativas` e `tratativa_padrao_da_fila` |
| Severidade (Violações) | múltipla | Alta, Média, Baixa | `alertas.json`, `severidades` |
| Ativo (Violações, Registros de áreas) | múltipla com limite de 20, com busca | os ativos da UC, `código - placa - modelo - ano` | `base.json`, `ativos` |
| Área (Registros de áreas) | múltipla, com busca se passar de 7 | as áreas da UC, `código · nome` | `areas.json`, `areas` |
| Situação (Registros de áreas) | múltipla | as situações do registro | `registros.json`, `situacoes` |
| Módulo (Log) | múltipla | os sete módulos | `log.json`, `modulos` |
| Ação (Log) | múltipla | as nove ações | `log.json`, `acoes` |
| Usuário (Log) | múltipla, com busca | quem aparece na coluna Usuário: os usuários da web pelo e-mail, que não se repete (02/12), e os funcionários como `matrícula - nome`; a busca acha o usuário da web também pelo nome | `base.json`, `usuarios` e `pessoas`; `log.json`, `alteracoes[].usuario` |
| UO (Eventos de condução, Tripulações) | única | as 6 UOs da aba, como o quadro mostra | `indicadores.json`, `eventos_de_conducao.uos`; `passagem.json`, `tripulacoes` |
| Regional (Eventos de condução) | múltipla | as 3 regionais do quadro (decisão em aberto: até fechar, a regional agrupa UOs) | `indicadores.json`, `eventos_de_conducao.regionais` |
| Tipo de evento (Eventos de condução) | múltipla | os tipos de evento | `indicadores.json`, `eventos_de_conducao.tipos` |
| Funcionário (Eventos de condução) | múltipla, com busca | os funcionários do recorte, `matrícula - nome` | `indicadores.json`, `eventos_de_conducao` |
| Ativo (Tripulações) | múltipla com limite de 20, com busca | os ativos das linhas, `código - placa - modelo - ano` | `passagem.json`, `tripulacoes` |
| Com ocorrência (Tripulações) | múltipla | paradas em residência, desvios de rota, devoluções por falta de tempo | `passagem.json`, `tripulacoes` |
| Data | dia único | aceita o que a tela diz (a Programação aceita futuro) | `base.json`, `dia_nominal` é o hoje |
| Período | intervalo | o limite da tela: 31 dias nos Registros de áreas, 90 no Log | `registros.json` e `log.json`, `periodo_padrao.limite_dias` |

Quando o texto exato de uma opção não aparece em nenhum quadro, ele sai do nome que o mock dá (o campo `nome` ou `rotulo` da lista) e é conferido contra `02-telas/TNN/textos.md`. Se os dois divergirem, vale o `textos.md`, e a divergência vai pro `CHANGELOG.md`.

## Tela por tela

A lista de cada tela, na ordem da barra (folha 16, "O filtro de cada tela"). "Abre em" é o valor com que a tela abre.

| Tela | Busca | Na barra, na ordem | Abre em | O que vai pro Mais filtros |
|---|---|---|---|---|
| T01 Áreas | Buscar área: código, nome e complemento | UC, UO, Uso, Status | UC preenchida; os outros vazios. Com a UO vazia, a tabela agrupa por UO | em 1200: Uso e Status |
| T02 Rotas | Buscar código ou nome | UC, UO de saída, Programação, Modelo do ativo, Status | UC preenchida | em 1440: Modelo do ativo e Status; em 1366: e Programação |
| T03 Programação do dia | Buscar rota, ativo ou funcionário | UC, UO, Data | UC e a data de hoje; a UO vazia (o Thacyo vê as duas), e a tabela agrupa por UO (T03-00) | cabe em todas |
| T04 Parâmetros · Motivos | Buscar motivo | UC, Grupo, Foto, Status | UC preenchida | cabe em todas |
| T04 Parâmetros · as outras abas | sem busca | UC | UC preenchida | não filtram |
| T05 Ao vivo | no painel: Buscar UO, ativo ou funcionário | sem toolbar: a UC no topo do painel, as abas Por UO e Por rota e as caixas | UC preenchida, nada marcado | não tem |
| T06 Replay | no campo Ativo: Buscar ativo, placa ou funcionário | sem toolbar: a UC na barra e, nos cartões, os campos Rota (até 20, opcional), Ativo (até 20), Período (até 7 dias), Hora inicial e Hora final; cada ativo entra com o período que estava nos campos e guarda o seu (`telas/T06.md`) | UC preenchida, de 06:00 até agora | não tem |
| T07 Controle de passagem · Consulta por ponto | no local: endereço ou local salvo | é consulta, não filtro: UO, local (ou um local salvo da UO), raio, início e fim, e Aplicar; os favoritos ficam no fim do painel (C-167) | a UO do usuário e hoje | não tem |
| T07 Controle de passagem · Tripulações | sem busca | UC, UO (as 6 UOs da coluna), Período (até 31 dias), Ativo (múltipla com limite de 20), Com ocorrência (múltipla: paradas em residência, desvios, devoluções) | UC, a UO vazia e 17/08 a 16/09 | no computador: Ativo e Com ocorrência; no tablet, cabem na barra (o quadro) |
| T08 Gestão de viagens | sem busca | UC, UO, Data, Rota, Status, Funcionário | UC e hoje; a UO vazia, e a tabela agrupa por UO (T08-00) | em 1280: Status e Funcionário; em 1200: e Rota |
| T09 Violações e ocorrências | Buscar rota ou funcionário | UC, UO, Data, Rota, Alerta, Tratativa, Severidade, Ativo | UC, UO, hoje e a Tratativa em Não tratado e Em aberto | em 1440: Rota, Alerta, Tratativa, Severidade e Ativo |
| T10 Registros de áreas | sem busca | UC, UO, Período, Área, Uso, Situação, Ativo | UC, UO e ontem e hoje | em 1280: Uso, Situação e Ativo; em 1200: e Área |
| T11 Indicadores operacionais · Operação | sem busca | UC, UO, Data, Rota, Modelo do ativo | UC, UO e hoje | cabe em todas |
| T11 Indicadores operacionais · Eventos de condução | sem busca | UC, UO (as 6 UOs da aba), Período (até 31 dias), Regional, Tipo de evento, Funcionário (múltiplas) | UC e 17/08 a 16/09 | Regional, Tipo de evento e Funcionário no Mais filtros |
| T12 Relatórios | Buscar relatório: nome e descrição | UC | UC preenchida | cada relatório filtra no modal de exportação dele |
| T13 Log | sem busca | UC, Período, Módulo, Ação, Usuário | UC e ontem e hoje | em 1200: Ação e Usuário |

## O que cada recorte filtra

- **UC**: tudo. Trocar a UC volta os filtros da tela pro jeito que ela abre (C-71).
- **UO**: as linhas daquela UO; na tela agrupada por UO, o grupo some e a tabela fica plana.
- **Data e Período**: o dia ou o intervalo do dado. Com o mock, os dias que têm dado estão nos casos (`casos.json`): o dia sem escala, o dia sem alerta, o período sem registro.
- **Os de lista**: a linha entra se o valor da coluna está entre os marcados (ou na múltipla, a união). Recortes diferentes se somam com E.
- **A busca**: filtra enquanto se digita, sem Enter, sem diferenciar maiúscula nem acento, nos campos que o placeholder diz. O X do campo limpa.
- **Nada bate**: a tela mostra o estado dela pra isso (a busca sem resultado, o filtro que zerou a fila, o recorte sem alteração), com o Limpar filtros quando o quadro tem.

## Os campos de escolha de dentro dos modais

Não são filtro, mas abrem a mesma lista de escolha (folha 08). As opções seguem a mesma regra: os valores do cadastro no mock, com o texto do cadastro.

| Campo | Onde | Opções |
|---|---|---|
| UO | Nova área, Nova rota, Nova janela, Controle de passagem | `base.json`, `uos` |
| Modelo, Ano, Operação | Parâmetros, nova linha de modelo | `parametros.json`, `modelos_de_ativo` |
| Grupo, Quem escolhe | Parâmetros, Novo motivo | `parametros.json`, `motivos.grupos`, e torre ou funcionário |
| Funcionário, Auxiliar, Veículo | Programação do dia: escala avulsa e trocar o veículo | `base.json`, `pessoas` e `ativos`, com a sugestão que a regra da tela diz |
| Local salvo | Controle de passagem, Passagem no local (Relatórios) | `passagem.json`, `locais_salvos` (os da UO), e os `favoritos` no fim do painel |
| Destinatários, Lista | Nova área (passo 3), Parâmetros · Notificações | `parametros.json`, `notificacoes` |
| Motivo da tratativa | Violações: tratar e tratar em lote | `alertas.json`, `motivos_de_tratativa` |
| Motivo da não-entrega | Gestão de viagens: justificar | `parametros.json`, `motivos.itens` do grupo Não-entrega |
| Formato, Período, e os filtros do relatório | o modal de exportação de cada relatório | `relatorios.json`, `relatorios[]` |
