# O contrato do mock

O mock não é enchimento: é a obra canônica de onde toda tela tira o que mostra. Se a tela precisa de um valor que o mock não tem, é achado (escreva no `CHANGELOG.md` e no `notas.md` daqui), nunca um número digitado no componente.

## As regras

- **Mesma entrada, mesma saída.** O dia e a hora são fixos: `dia_nominal` 2026-09-17 (quinta) e `hora_nominal` 11:20, no fuso de Belo Horizonte. Nada de "agora" do relógio, nada de aleatório.
- **Nenhuma cor no dado.** Cor é do design system: o dado diz o status (`"em_andamento"`), a tela pinta.
- **Nenhuma formatação no dado.** Número é número (`128.4`, `411.80`, `77.1`); data é ISO (`"2026-09-17"`); hora é `"HH:MM"`; data e hora juntas `"2026-09-17T11:20"`. A vírgula, o `R$`, o `km`, o `matrícula - nome` e o `código - placa - modelo - ano` são da tela (`formatos.md`).
- **Texto livre é o da tela.** Nome de cliente, endereço, motivo, justificativa, descrição de alerta: exatamente como no quadro (`02-telas/TNN/textos.md`).
- **Referência por id.** Uma entidade mora num arquivo só; os outros apontam pelo id. Os ids são os códigos do produto: pessoa pela matrícula (`"20418"`), usuário da web pelo nome em slug (`"thacyo-lima"`), ativo pelo código (`"V-014"`), rota (`"R-014"`), área (`"A-01"`), UO (`"cd-barreiro"`), escala e viagem por dia e rota (`"2026-09-17/R-014"`).
- **Coordenada é `[lat, lng]`.** A base do mapa e a projeção estão em `05-recursos/mapa/`.
- **Cada estado nasce de um caso.** Os casos estão em `casos.json`: o nome, a referência que ele produz e o que muda no mock. O protótipo abre um caso pelo endereço (`?ref=T04-18`; `?estado=` é sinônimo). Os casos de volume (`volume.json`) somam itens ao mesmo dia e abrem igual.
- **O gate confere** (`gate/gate.mjs`, roda com `node 04-dados/gate/gate.mjs`): os 17 arquivos abrem, os ids batem (com as áreas e os ativos que os casos de volume somam, e o Log citando o que o mock não monta), cada estado do inventário tem caso, os quatro casos de volume têm caso, os números-âncora fecham e as telas de histórico têm mais de um dia.

## Os arquivos (`mock/`)

| Arquivo | O que tem | Telas |
|---|---|---|
| `base.json` | o dia e a hora, a empresa, a UC, as UOs, os usuários da web, as pessoas (motoristas e auxiliares) e os ativos | todas |
| `parametros.json` | modelos de ativo, motivos, janelas de atividade, notificações (canais, listas, histórico), envio de relatórios (as assinaturas, o histórico de envio e o reenvio) e identidade e acesso | T04, T01 |
| `areas.json` | as áreas, com forma, versão, lotes, envio e status | T01, T05, T10 |
| `rotas.json` | as rotas, com os locais em sequência, a programação, o km e o custo; a planilha de exemplo da Nova rota | T02, T03 |
| `programacao.json` | as escalas por dia (17/09 publicado, 18/09 com pendências, 21/09 vazio), a importação e a escala avulsa | T03 |
| `viagens.json` | as viagens por dia, com paradas, entregas, previsto e realizado, eventos do app, fotos e o km | T08, T05, T11, T12 |
| `aovivo.json` | a posição de cada ativo às 11:20, a contagem, o pátio (Painel do CD) e as camadas | T05 |
| `replay.json` | os rastros com os posicionamentos e os itens do replay | T06 |
| `passagem.json` | a consulta, o local, o raio, as passagens, a passagem aberta com os posicionamentos, os favoritos, os locais salvos da UO (com a importação em lote e o endereço mascarado) e as tripulações (a tabela por UO, ativo e tripulação, e a linha do tempo do veículo) | T07, T12 |
| `alertas.json` | as violações e ocorrências, a fila, as contagens, por tipo, por hora e as tratativas | T09, T05 |
| `registros.json` | os registros de áreas (ontem e hoje), as contagens e os envios | T10 |
| `indicadores.json` | os indicadores do dia (parcial até 11:20), os turnos, a eficiência por rota, os motivos e os eventos de condução (o período, o EPK, a tabela por regional, os rankings, os veículos e os eventos de um veículo) | T11, T12 |
| `relatorios.json` | os 13 relatórios (o que entregam, os formatos, o limite, os filtros do modal e a prévia do histórico de rastreio) e os arquivos de amostra que o Exportar baixa | T12, T07, T11, T13, T04 |
| `log.json` | as alterações da semana de 10/09 a 17/09 (27); o período padrão é ontem e hoje (12) | T13 |
| `documentos.json` | os dados dos dois PDFs de amostra (Quilometragem e Boletim de viagem) | folha 18 |
| `casos.json` | os casos que produzem cada estado | todas |
| `volume.json` | os casos de volume: 18 áreas, 26 motivos, 24 ativos e o Log de 90 dias (C-218) | T01, T04, T05, T13 |

Cada arquivo começa com `"_sobre"` (o que é e quais quadros ele alimenta) e, quando precisar, `"_notas"`.

## Os números-âncora

Os que as telas cruzam entre si. O gate recalcula e confere.

- **R-014 · BH Sul · carteira A** (CD Barreiro, `V-014`, `20418` e `30112`): às 11:20, 14 de 18 entregas, 1 não entregue (parada 3), 3 a fazer, 78%, próxima 9 · Drogaria Centro Sul, 6 min atrasado. Plano publicado (C-42): saída 06:00; 1 às 06:20 (abre às 06:30, espera 10 min), 2 às 07:02, 3 às 07:35, 4 às 08:08, 5 às 08:40, 6 às 09:15, 7 às 09:50, 8 às 10:25, pausa de 10:45 a 11:15, 9 às 11:25 e 10 às 11:55. Atendimento de 8 min (VUC 3/4). 142,0 km previstos; custo R$ 411,80.
- **R-022 · Eixo Contagem** (CD Contagem): 11 de 12, 1 não entregue (parada 7), concluída.
- **R-008 · Betim industrial** (CD Contagem): 7 de 9, 2 a fazer, 1 em atraso; estourou o horário. A rota foi inativada depois da escala de hoje: a importação de 18/09 recusa a R-008 por rota inativa.
- **R-031 · Grande BH · norte** (CD Barreiro): da tarde, sai às 12:00, 0 de 24; no pátio às 11:20.
- **A frota**: 10 ativos, 6 no CD Barreiro e 4 no CD Contagem. Às 11:20, com ignição ligada: V-014 e V-017 (fora de escala) no CD Barreiro e V-008 no CD Contagem; sem comunicação: V-019 (sem sinal há 3 h); o resto na UO, com ignição desligada. Marcando só o CD Barreiro: 6 ativos · 2 ignição ligada · 3 ignição desligada · 1 sem comunicação.
- **As áreas**: A-01 · Hipercentro BH e A-02 · Anel Rodoviário, proibidas; o V-008 está dentro da A-02 desde 11:02. A-03 · Polo Contagem, de operação.
- **Programação de 17/09**: publicada em 16/09 às 18:36 por Thacyo Lima, 4 escalas.

## Quem escreve o quê

O mock é escrito na pasta e lido pelo protótipo (`06-prototipo/app/` importa os JSON). Nenhuma tela guarda dado próprio. Mudou o mock, roda o gate.
