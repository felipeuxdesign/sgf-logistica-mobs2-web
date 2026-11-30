# As histórias por tela

O que cada tela precisa permitir. O aceite é o quadro da referência (em `02-telas/`) mais a regra da linha dele em `estados.md`: o protótipo passa quando a tela, montada com o caso do mock, fica igual ao quadro.

## T01 · Áreas

- **Ver as áreas da UC.** Como planejador, quero ver todas as áreas no mapa e na lista, agrupadas por UO, pra saber o que já existe. Aceite: T01-00.
- **Abrir uma área.** Quero clicar na área (na lista ou no mapa) e ver o detalhe no painel, com Editar e Ver registros. Aceite: T01-01; Ver registros abre a T10 com a área no filtro.
- **Criar uma área.** Quero desenhar (raio ou polígono) ou importar um KML, escolher os ativos e a regra de cada lote, quem recebe o alerta e revisar antes de salvar. Aceite: T01-02 a T01-05; KML sem polígono, ou com mais de um, é recusado e diz o que falta.
- **Mudar a forma.** Quero ajustar a forma direto no mapa, com Desfazer, sabendo que só a forma cria versão nova. Aceite: T01-06.
- **Começar do zero.** Numa UC sem área, quero ver o que fazer. Aceite: T01-07.

## T02 · Rotas

- **Ver as rotas.** Quero as rotas da UC agrupadas pela UO de saída, com o ⋯ de cada uma (Editar, Duplicar, Exportar sequência, Abrir no Replay, Inativar). Aceite: T02-00.
- **Criar pela planilha.** Quero subir a planilha de locais e ter a sequência pronta, com o aviso do que conferir; endereço não achado fica sem ponto até eu marcar no mapa. Aceite: T02-01, T02-02, T02-09.
- **Roteirizar.** Quero escolher partida, fim, modelo do ativo (com o porte e as áreas que ele evita) e objetivo, e refazer a sequência. Aceite: T02-03.
- **Ajustar à mão.** Quero arrastar um local na lista ou no mapa e incluir outro, e ver km e horários refeitos antes de salvar, com o de antes. Aceite: T02-04, T02-05.
- **Fechar a rota.** Quero escolher fixa ou dia único, os dias, e ver km, custo e o motorista sugerido. Aceite: T02-06, T02-07.
- **Começar do zero.** Aceite: T02-08.

## T03 · Programação do dia

- **Ver o dia.** Quero as escalas de hoje, com a origem de cada uma, veículo, equipe, km, custo e status. Aceite: T03-00.
- **Preparar amanhã.** Quero ver o que falta pra publicar (veículo, motorista, conflito), resolver no campo e publicar com confirmação. Aceite: T03-01 a T03-03.
- **Não mexer no que saiu.** Escala em execução abre só pra leitura: a troca é pelo app. Aceite: T03-04.
- **Escala fora do plano.** Quero criar uma escala avulsa, com o select só do tipo previsto e quem está livre. Aceite: T03-05.
- **Importar.** Quero subir a planilha do dia e ver o que entra, o que não entra e por quê. Aceite: T03-06, T03-07.
- **Trocar o veículo.** Quero trocar e ver o custo recalculado pela linha do ativo novo, com o original guardado e a troca no Log. Aceite: T03-08, T03-09.
- **Dia vazio.** Aceite: T03-10.

## T04 · Parâmetros

- **Modelos de ativo.** Como planejador, quero a tabela por modelo, ano e operação, abrir uma linha e criar outra copiando. Aceite: T04-00 a T04-02.
- **Motivos.** Quero os desfechos que o motorista escolhe, por grupo, e criar um novo com a regra da foto e quem escolhe. Aceite: T04-03, T04-04.
- **Janelas de atividade.** Aceite: T04-05, T04-06.
- **Notificações.** Como administrador, quero os canais, as listas e o que saiu hoje, criar uma lista pessoa a pessoa e exportar o dia. Aceite: T04-07, T04-10; sem o WhatsApp ativado na conta, o estado T04-18 (sem quadro, na regra; era o T04-12 até 23/11).
- **Envio de relatórios.** Como administrador, quero assinar um relatório pra ele chegar sozinho por e-mail, com o escopo, a frequência e quem recebe, ver o que falhou e reenviar. Aceite: T04-12 a T04-15; sem assinatura, T04-16.
- **Identidade e acesso.** Aceite: T04-08, T04-11.
- **Sem permissão.** Quem não é administrador vê o sem acesso na aba dele. Aceite: T04-09.

## T05 · Ao vivo

- **Escolher o que ver.** Como gestor, quero marcar a UO (ou a rota) e ver os ativos dela no mapa e na contagem. Aceite: T05-00, T05-01, T05-03.
- **Olhar um ativo.** Quero clicar no ativo e ver o cartão com motorista, etapa, progresso, próxima parada, pontualidade, e ir pro Replay ou pra viagem. Aceite: T05-02.
- **O pátio.** Quero saber quem sai do CD hoje e quem está atrasado no pátio. Aceite: T05-04.
- **Camadas.** Quero ligar e desligar o que o mapa desenha. Aceite: T05-05.
- **Confiar no dado.** Quero saber quando as posições pararam de chegar. Aceite: T05-06, T05-07.

## T06 · Replay

- **Montar o replay.** Quero escolher até 20 ativos (cada um com o seu período) e até 20 rotas, e ver o rastro com o previsto por cima. Aceite: T06-00 a T06-02, T06-07.
- **Não repetir.** O mesmo ativo com o mesmo período não entra duas vezes. Aceite: T06-03.
- **Investigar um instante.** Quero os posicionamentos com a hora e a velocidade de cada um, e os pontos em que o ativo ficou parado, com o tempo. Aceite: T06-04, T06-05.
- **Mudar o período de um.** Aceite: T06-06.
- **Chegar montado.** Vindo de outra tela, o replay abre pronto, no instante que interessa. Aceite: T06-09.
- **Ativo sem posição.** Aceite: T06-08.

## T07 · Controle de passagem

- **Consultar um local.** Quero marcar um ponto (clique ou busca), o raio e o período, e ver quem passou. Aceite: T07-00 a T07-02.
- **Ver uma passagem.** Quero o card com data, velocidade, endereço e rota, e o trecho de 5 min antes a 5 min depois no mapa, com o caminho pro Replay. Aceite: T07-03.
- **Refazer.** Aceite: T07-04, T07-05 (o favorito salvo no fim do painel), T07-06 (ninguém no raio).
- **Usar um local salvo.** Quero escolher o lugar entre os locais salvos da UO, gerenciar a lista e importar em lote, sem ver o endereço de residência se não tenho a permissão. Aceite: T07-07, T07-08, T07-09, T07-13.
- **As tripulações.** Como gestor, quero ver, por UO, ativo e tripulação, quem parou em casa, desviou, devolveu por falta de tempo e quanto o motor ficou ligado parado, e abrir o dia do veículo. Aceite: T07-10, T07-11; sem ocorrência, T07-14.

## T08 · Gestão de viagens

- **Conferir a execução.** Quero a viagem com previsto contra realizado por parada, os eventos do app e as fotos. Aceite: T08-00 a T08-02.
- **Corrigir.** Com a permissão, quero corrigir o km (com justificativa, o original fica) e justificar uma não-entrega. Aceite: T08-03, T08-04.
- **Cancelar.** Com a permissão, quero cancelar uma viagem não iniciada ou em andamento, sabendo o que fecha. Aceite: T08-05 a T08-07.
- **Dia sem viagem.** Aceite: T08-08.

## T09 · Violações e ocorrências

- **A fila.** Como gestor, quero o que precisa de alguém primeiro, com as contagens do dia. Aceite: T09-00.
- **Tratar.** Quero abrir o alerta com o trecho no mapa, o que aconteceu, a regra e onde se configura, e tratar um ou vários. Aceite: T09-01 a T09-05.
- **Estados.** Aceite: T09-06 a T09-09.

## T10 · Registros de áreas

- **O que aconteceu nas áreas.** Quero cada entrada e saída, o que virou infração e o que ficou abaixo da tolerância, e abrir o episódio. Aceite: T10-00, T10-01, T10-02.

## T11 · Indicadores operacionais

- **Como está o dia.** Quero a eficiência, as entregas, a saída pontual, os alertas, o km ocioso, os turnos e as rotas, sabendo que é parcial até a hora do mock. Aceite: T11-00, T11-01; a linha da rota abre a viagem.
- **Entender a conta.** Aceite: T11-02.
- **Estados.** Aceite: T11-03, T11-04.
- **Os eventos de condução.** Como gestor, quero os eventos de condução do período, da regional ao motorista, com o EPK e a variação contra o período anterior, e abrir os eventos de um veículo. Aceite: T11-05 a T11-07; sem evento, T11-08.

## T12 · Relatórios

- **Exportar.** Quero escolher um dos 13 relatórios, os filtros dentro do limite de período e baixar o PDF ou o Excel. Aceite: T12-00 a T12-06. No protótipo, o download é sempre o arquivo de amostra (ver `06-prototipo/prototipo.md`).
- **O rastreio de um ativo.** Quero o histórico de posicionamentos de um ativo, com a prévia antes de baixar, e só o que passou de uma velocidade. Aceite: T12-07, T12-08; sem o ativo, T12-12.
- **Os relatórios das abas.** Quero a passagem num local salvo, os eventos de condução e o controle de tripulações com os filtros de onde vêm. Aceite: T12-09, T12-10, T12-11.

## T13 · Log

- **Quem fez o quê.** Quero o que mudou cadastro, programação ou viagem, inclusive pelo app, com o antes e o depois, e exportar o recorte. Aceite: T13-00 a T13-02.
- **Voltar no tempo.** Quero a semana ou os 90 dias, página por página. Aceite: T13-05 e T13-06 (a semana), T13-07 e T13-08 (os 90 dias).

## Em toda tela

- **O filtro que falta.** Sem UC, sem data ou sem período, quero que a tela me peça o que falta, em vez de mostrar uma lista vazia. Aceite: os estados de sem UC, sem data e sem período de cada tela (C-156).
- **A lista cheia.** Quero a lista de 20 em 20, com a página no endereço, e no celular o Mostrar mais. Aceite: T13-05 a T13-08, T04-19, T04-20 e as folhas 08 e 10 (C-154, C-213).
