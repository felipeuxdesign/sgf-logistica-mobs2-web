# O domínio · SGF Logística web

O requisito destilado no que decide tela. Quando o código tiver dúvida de comportamento, um princípio daqui decide; quando dois princípios brigarem, a decisão é do design (o diretor), e fica escrita em `07-decisoes/`.

Cada fato tem uma marca:

- `[CONFIRMADO]` está na skill de produto do PM (fora do repositório; no histórico do git, em `_fontes-v1/skill-sgf-logistica/`) ou no mapa de fluxos dele: o dono do requisito decidiu.
- `[DECIDIDO PROTÓTIPO]` foi decidido no desenho, pela usabilidade e, na dúvida, pela opção mais segura. Está escrito em `07-decisoes/` e se confirma com o produto quando ele voltar.

## A tese

1. O SGF Logística é um sistema de gestão de frota pra quem entrega pedido de cliente por rota, área, praça ou centro de distribuição, sem travar num vertical. `[CONFIRMADO]`
2. A web é a torre: o gestor de operação, o planejador e o administrador da transportadora. O cliente de referência é a Log Minas Transportes, em Belo Horizonte. `[CONFIRMADO]`
3. Um dado só atravessa tudo: a rota prevê, a programação materializa a viagem, o app do motorista produz o realizado e a evidência, o monitoramento concilia e os relatórios agregam. `[CONFIRMADO]`
4. A torre trabalha horas seguidas, em monitor de sala de controle e em notebook no plantão, imprime relatório e responde ao cliente.
5. O que o produto entrega não é um mapa com pontinho: é saber, a qualquer hora, o que estava previsto, o que aconteceu e por quê, entrega por entrega, com prova.

## Os princípios que desempatam

| # | Princípio | O que decide na prática |
|---|---|---|
| 1 | **Um dado só** | Nenhuma tela guarda cópia própria do que outra já tem. A sequência da rota é o plano publicado da viagem (C-42); o horário da R-014 é o mesmo na Rotas, na Gestão de viagens e no documento. No protótipo, todo número vem do mock. `[CONFIRMADO]` |
| 2 | **Parada não é entrega** | Todo percentual conta entregas: parada com 4 entregas e 1 recusa conta 3 de 4. Paradas ficam em linha secundária. `[CONFIRMADO]` |
| 3 | **A etapa vem do app** | A torre vê a etapa que o app registrou (evento com hora e posição); o mapa mostra onde, o evento diz o quê. Saída da UO e início das entregas são dois eventos; o trecho entre eles e os retornos são km ocioso. `[CONFIRMADO]` |
| 4 | **Quem estava com a viagem responde pelo fato** | Tentativa, violação e km vão pra quem estava com a viagem no instante. Troca de motorista, veículo ou auxiliar vale na hora, sem aprovação, fica no Log e não reabre o que já foi apontado (D-20). `[CONFIRMADO]` |
| 5 | **Previsto contra realizado, lado a lado** | Previsto contínuo e claro em accent, por baixo; realizado contínuo e forte na cor do ativo, por cima, no mapa e nos números (lei P2; o previsto deixou de ser tracejado em 03/12/2026, C-231). Corrigido aparece marcado e o original continua consultável. `[CONFIRMADO]` |
| 6 | **O sistema explica** | Botão bloqueado diz o que falta (lei P7); alerta diz onde se configura a regra; estado vazio diz de onde vem o dado e leva pra onde se resolve (C-62). `[DECIDIDO PROTÓTIPO]` |
| 7 | **Motivo é cadastro, não código** | Não-entrega, retorno à UO e ocorrência vêm de Parâmetros → Motivos, com a regra da foto (evidência pra auditoria) e quem escolhe (motorista ou torre). `[CONFIRMADO]` |

## O vocabulário

Como o produto fala (lei de vocabulário, folha 06):

| Usa | Nunca |
|---|---|
| auxiliar | ajudante |
| veículo | carro |
| pontualidade | aderência |
| área (de operação ou proibida) | zona, região |
| cerca (da UO e da parada) | área, pra cerca |
| entrega | parada, quando conta pedido |
| Indicadores operacionais | Dashboard gerencial |
| Log | Registro de auditoria |
| Resultado das entregas | Entregas e não-entregas (C-41) |

Nunca aparece em tela:

- **o fiscal**, que saiu do escopo em 29/09: CT-e, NF-e, SEFAZ, código fiscal, porteira fiscal, evento fiscal, protocolo, ERP `[CONFIRMADO]`;
- **tecnologia com o usuário**: provedor do WhatsApp, API, BSP, telemetria crua, nome de banco ou de serviço (C-82) `[DECIDIDO PROTÓTIPO]`;
- **o travessão**: célula sem valor leva meia-risca cinza (–) (C-19).

Como as coisas aparecem `[CONFIRMADO]`:

- pessoa (funcionário e auxiliar): `matrícula - nome`, ex.: `20418 - Anderson Ribeiro`. Usuário da web não tem matrícula: só o nome (C-15); no Log, o e-mail, que não se repete, porque o nome pode repetir (direção do Felipe, 02/12/2026). Na tela, quem está com o ativo é o **funcionário**, nunca o motorista: o ativo não é de um funcionário só (P13, 01/12/2026). Este arquivo ainda diz motorista ao descrever o papel;
- ativo: `código | placa | modelo - ano`, ex.: `V-014 | MOB-4C21 | VUC 3/4 - 2022`. Em lista e cartão, duas linhas por hierarquia: `código | placa` e `modelo - ano` (C-17; P3, revista em 01/12/2026);
- a busca aceita matrícula, código, placa e modelo;
- seta (U+2192) pro que aconteceu e pra mudança (`06:41 → 06:44`, `Ativa → Inativa`); meia-risca (U+2013) sem espaço pra faixa prevista (`06:00–12:40`); "a" por extenso em frase e rótulo de mapa. Número e unidade nunca quebram separados.

## A hierarquia

`Empresa → UC → UO → Área → Rota → Parada → Entrega` `[CONFIRMADO]`

| Nível | Onde aparece | Regra |
|---|---|---|
| Empresa | seletor embaixo da logo, na sidebar | contexto da plataforma |
| UC (unidade de controle) | o primeiro chip da toolbar, depois da busca, filtro global (C-144: a spec dizia só no topo) | uma UC por tela, a mesma em todas; nunca vai pro Mais filtros |
| UO (unidade organizacional) | toolbar de cada tela, filtro local | a rota se referencia pela UO de saída |
| Área | Planejamento → Áreas | de operação (alerta ao sair) ou proibida (alerta ao entrar), por lote de ativos |
| Rota → Parada → Entrega | Rotas, Programação, Gestão de viagens, app | a parada carrega N entregas; a entrega é o pedido do cliente |

UO, Cliente e as cercas internas da UO moram no Configurador do M2, não aqui. `[CONFIRMADO]`

## As entidades

| Entidade | O que tem | Telas |
|---|---|---|
| Área (A-01…) | código, nome, UO, uso (operação ou proibida), forma (raio ou polígono, com versão), lotes (ativos, dias, horários, tolerância, severidade), envio (canais, destinatários pessoa a pessoa, quando), status | T01, T05, T09, T10 |
| Rota (R-014…) | código, nome, UO de saída, locais em sequência (cliente, pedido, volumes, janela, ponto ou endereço), programação (dia único ou fixa, dias, horário), modelo previsto, km previsto (calculado ou informado), custo previsto, motorista sugerido, status | T02, T03, T06, T08 |
| Escala | a rota num dia: origem (rota fixa, dia único, avulsa), início–fim, locais, veículo, motorista e auxiliar, km e custo previstos (original e ajustado), status | T03 |
| Viagem | a escala publicada em execução: etapas, entregas X de Y, paradas com previsto e realizado, km previsto e realizado (com o corrigido), eventos do app, fotos, trilho de motoristas, status | T05, T06, T08, T11, T12 |
| Parada e entrega | a parada da viagem com as entregas; cada entrega com desfecho (entregue, não entregue com motivo), evidência (canhoto, assinatura, foto da situação, fachada, com hora e coordenada) e horário contra a janela do cliente | T08, T12 |
| Ativo (V-014…) | código, placa, modelo (o tipo: VUC 3/4, Van, Toco, Truck), ano, UO; na telemetria: ignição, comunicação, velocidade, hodômetro, posição | T03, T05 a T08 |
| Pessoa | motorista e auxiliar com matrícula, CNH e onde mora (pra sugestão de condutor); usuário da web com nome e papel (gestor de operação, planejador, administrador) | todas |
| Parâmetros | linha por modelo · ano · operação (velocidade ou limite da via com tolerância, parada não prevista, atendimento, capacidade, jornada, custo por km, linha base); motivo (grupo, foto obrigatória, quem escolhe, usos em 30 dias); janela de atividade (UO, modelo, horário, dias, tolerância, vigência); canais e listas de notificação; identidade e acesso do app | T04 |
| Alerta | violação ou ocorrência: tipo, severidade, ativo, motorista, rota, trecho no mapa, tratativa (não tratado, em aberto, tratado), onde se configura | T09, T05, T11 |
| Registro de área | episódio de entrada e saída numa área, com a duração, a situação (infração em curso, encerrada, abaixo da tolerância) e os envios | T10 |
| Passagem | quem cruzou um raio num período: entrada, saída e tempo no raio | T07 |
| Log | data e hora, usuário, módulo, registro, ação (alteração, publicação, troca, correção, justificativa, tratativa, inativação, cancelamento) e o antes → depois | T13 |
| Relatório | 13 cartões, cada um com o que entrega, o formato (PDF, Excel) e o limite de período (C-171) | T12 |
| Assinatura de relatório | o relatório (um dos 13), o escopo (os filtros dele), a frequência (diária, semanal ou mensal), o dia, o horário, o formato, os destinatários (pessoa do cadastro ou endereço avulso, só por e-mail), o dono, o último envio, a situação e o histórico de envio (entregue, falhou, bloqueado) | T04, T07, T11 |
| Local salvo | o lugar que a operação consulta sempre: nome, tipo (ponto de operação, apoio e abastecimento, cliente, residência de colaborador), UO, endereço, raio e situação; a residência é ligada à matrícula e é dado pessoal | T07, T12 |
| Tripulação | por UO, ativo e tripulação, num período: paradas em residência, desvios de rota, devoluções por falta de tempo e motor ocioso, em litros e reais; a linha do tempo do veículo no dia | T07, T12 |
| Evento de condução | velocidade, aceleração brusca, frenagem brusca e o que mais a telemetria marcar, com a hora, o local, a velocidade e o limite da via; contado por regional, UO, motorista e veículo, e o EPK (eventos a cada 100 km) | T11, T12 |

## O que trava o quê

- A rota precisa da UO de saída e de todo local com ponto: endereço não encontrado entra sem ponto e o Continuar espera até marcar no mapa (T02-09).
- A escala só lista ativos do tipo previsto na rota; o motorista não entra em duas escalas que se sobrepõem no dia (conflito no campo, T03-03).
- Publicar o dia só com todas as escalas prontas; a barra do dia diz o que falta (T03-01).
- Escala que já saiu é só leitura na Programação; a exceção mora na Gestão de viagens (C-45).
- Um motorista ativo por viagem: viagem já assumida bloqueia; a transferência é a troca, pelo app, sem aprovação (D-20).
- O início das entregas vem depois da saída da UO; encerrar só com toda parada com desfecho.
- Corrigir km espera a viagem concluir; cancelar não vale numa concluída; os dois pedem a permissão de corrigir viagem.
- Tratar violação, justificar não-entrega e corrigir viagem têm permissão própria, separada do cadastro. `[CONFIRMADO]`
- Ver o endereço de residência de colaborador pede a permissão de tripulações, de leitura; sem ela, o endereço fica mascarado e a consulta entra no Log (C-165). `[DECIDIDO PROTÓTIPO]`
- A assinatura de relatório entrega a cada pessoa só o que o perfil dela vê; o envio que falha tenta três vezes, de 15 em 15 min, e avisa o dono (C-161, C-163). `[DECIDIDO PROTÓTIPO]`
- Um ativo entra em um lote só por área.
- No Replay, até 20 rotas e 20 ativos; o mesmo ativo com o mesmo período não entra duas vezes.
- Item sem permissão some do menu; quem chega por link vê o sem acesso no lugar do conteúdo (C-70).

## As máquinas de estado

| Máquina | Valores | Desenho |
|---|---|---|
| Viagem e escala | Não iniciada → Em andamento → Concluída, Não finalizada ou Estourou horário; Cancelada | bolinha e rótulo (P1): neutro, info, success, warning, destructive; Cancelada é o anel cinza |
| Etapa da viagem (vem do app) | saída da UO → início das entregas → entregas → retorno → encerrada; pausa suspende sem parar o rastreamento; retorno à UO no meio do dia sai e volta sem encerrar, com motivo | linha do tempo da viagem (T08) |
| Entrega | a fazer → entregue ou não entregue (com motivo); em atraso quando passou da janela sem desfecho | a fazer = previstas − feitas − não-entregas |
| Área | Rascunho → Ativa; Vigência vencida; Inativa | Rascunho é o anel; Vigência vencida em warning (C-46) |
| Rota | Ativa, Inativa | |
| Ativo no Ao vivo | ignição ligada, ignição desligada, sem comunicação; fora de escala; no pátio (Atrasado quando passou da saída prevista) | cor do marcador e contagem |
| Alerta | Não tratado → Em aberto → Tratado | etiquetas destructive, warning, success |
| Registro de área | Infração em curso → Infração encerrada; Abaixo da tolerância (não alerta, fica consultável) | |
| Canal de notificação | Conectado, Não ativado | etiqueta success ou neutra |
| Envio | Entregue, Lido, Falhou (recuperado na 2ª tentativa), Sem opt-in (foi por e-mail) | |
| Importação | linha válida ou com erro, corrigível na tela | |
| Exportação | pedindo → exportando → baixou ou não gerou | botão carregando, toast, aviso no modal |
| Assinatura de relatório | chegou, falhou (depois de três tentativas), reenviando | etiqueta success, destructive e neutra; a que falhou fica marcada na lista e no aviso do topo |
| Local salvo | Ativo, Rascunho | etiqueta e bolinha (P1) |
| Indicador | Adequada (85% ou mais), Atenção (60% a 85%), Crítica (abaixo de 60%); parcial até a hora do mock | |

## Os números do dia (o mock)

Quinta, 17/09/2026, 11:20. Log Minas, UC Operação Belo Horizonte, UOs CD Barreiro e CD Contagem. O herói é a R-014 · BH Sul · carteira A, com o `V-014 - MOB-4C21 - VUC 3/4 - 2022`, `20418 - Anderson Ribeiro` e `30112 - Tiago Silva`: às 11:20, 14 de 18 entregas, 1 não entregue (parada 3), próxima 9 · Drogaria Centro Sul, 6 min atrasado. O resto está em `../04-dados/`.

## Fora de escopo, com nome

| O quê | Por quê | Onde fica |
|---|---|---|
| Fiscal (CT-e, NF-e, eventos, porteira) | o produto é gestão de frota desde 29/09 | a skill do PM, `references/evolucao-fiscal.md` `[CONFIRMADO]` |
| Controle de velocidade pela via | saiu da web | Analytics do M2 `[CONFIRMADO]` |
| Cadastro de UO, Cliente e cercas da UO | é da plataforma | Configurador do M2 `[CONFIRMADO]` |
| Login e conta | é da plataforma M2 | o protótipo abre logado `[DECIDIDO PROTÓTIPO]` |
| Provedor do WhatsApp | integração da Mobs2, não muda tela | C-82 `[DECIDIDO PROTÓTIPO]` |
| Motor de roteirização | escolha técnica (HERE ou Google Routes), a tela é a mesma | C-38 `[DECIDIDO PROTÓTIPO]` |
| Composição do custo | onda 3 | `[CONFIRMADO]` |
| Tema claro no protótipo | os valores estão nos tokens e foram conferidos nas folhas 19 e 20; no protótipo liga no menu da conta e vai no endereço (P-11), e cada tela se confere contra elas | `03-design-system/tokens.css` `[DECIDIDO PROTÓTIPO]` |
| Idioma EN e ES | sem tradução nesta versão | `[DECIDIDO PROTÓTIPO]` |
| App do motorista | outro repositório | `mobs2-logistica-app-prototipo` |

## As ondas

- **Onda 1**: roteirização, programação, fluxo do app, comprovante de entrega, ao vivo, gestão de viagens, relatórios.
- **Onda 2**: indicadores operacionais, violações.
- **Onda 3**: áreas, alertas, notificação por WhatsApp, custo composto.

O protótipo mostra as três juntas: é o desenho do produto inteiro, não a ordem de entrega. `[CONFIRMADO]`
