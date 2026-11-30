# Conteúdo e formatos

Como o sistema fala e como o dado vira texto. A voz vale pra toda frase de tela (rótulo, botão, placeholder, ajuda, erro, vazio, confirmação, toast, dica, aviso). Os formatos valem pra todo número, data, pessoa e ativo, em qualquer peça (lista, tabela, cartão, modal, filtro, Log, busca, documento): uma função por tipo, em `src/dados/formatos.js`, e nenhuma tela formata por conta própria.

## A voz

- **Frase curta, direta, no presente.** Diga o que acontece e o que fazer: `Mude a data ou limpe os filtros.`, `Os filtros continuam aqui. Tente de novo em alguns segundos.`
- **Português do Brasil falado na torre.** O sistema usa `pra` e não `para` em frase de tela: `Limpe pra ver todas.`, `Não deu pra carregar os alertas`, `Resolva as 2 pendências pra publicar`.
- **A pessoa é tratada pelo imperativo, sem "você" quando dá pra evitar.** `Escolha a unidade de controle`, `Desenhe a primeira no mapa.`, `Peça acesso a um administrador da Log Minas.` O "você" aparece só onde a frase precisa de sujeito: `O que você mudou ainda não foi salvo.` (`src/ds/Camadas.jsx:166`).
- **O dado, não o sistema.** A frase fala do assunto da torre (a rota, a viagem, o ativo, a entrega), nunca de como o sistema funciona por dentro. Nada de provedor, API, serviço, servidor, telemetria crua ou nome de tecnologia (lei da raiz, `CLAUDE.md`, O que nunca fazer).
- **O vocabulário do domínio, sempre o mesmo:**

| Use | Nunca | Regra |
|---|---|---|
| `Funcionário` | motorista | P13: quem está com o ativo na viagem é o funcionário, em rótulo, filtro, coluna, busca, dica e mensagem (`Buscar rota, ativo ou funcionário`) |
| `Ativo` | carro, frota (pro objeto rastreado) | o objeto rastreado é o ativo, em lista, filtro, busca e cartão; `Veículo` só aparece onde a tela agrupa por ele, nos Indicadores (`Escolha o veículo`) |
| `Parada` e `Entrega` | uma pela outra | uma parada carrega várias entregas, e todo percentual conta entregas (`03-design-system/leis.md`) |
| `Área` (de operação ou proibida) e `Cerca` | uma pela outra | área é de operação ou proibida; cerca marca saída, chegada e retorno da UO |
| `Unidade de controle`, `Unidade organizacional` | UC e UO em frase | P14: a sigla só no rótulo curto, com o nome inteiro na dica (ver Siglas, abaixo) |

## A caixa

- **Só a primeira palavra em maiúscula**, em tudo: título de tela, item de menu, aba, botão, rótulo, cabeçalho de coluna, toast, título de estado. `Gestão de viagens`, `Violações e ocorrências`, `Nova área`, `Sair sem salvar`, `Nenhuma rota neste filtro`, `Unidade organizacional`.
- **Nome próprio e sigla mantêm a caixa deles:** `Log Minas`, `Replay`, `Ao vivo` (nome de tela), `Excel`, `PDF`, `KML`, `CSV`, `XLSX`, `EPK`, a placa `MOB-4C21`.
- **Nome de tela dentro de frase mantém a caixa do menu:** `Abrir a Programação do dia`, `Abrir no Replay`, `Ver no Ao vivo`, `de Parâmetros → Motivos`.
- **Linha secundária e etiqueta de estado em minúscula quando completam outra linha:** `não alerta`, `sem ativos`, `desde 31/08/2026`, `1 entrada hoje`, `atualiza em 30 s` (`02-telas/T01-areas/textos.md`, T01-00; `src/telas/T05-ao-vivo/pecas/Contagem.jsx:42`).

## O botão: verbo no infinitivo, e o objeto quando ajuda

- O rótulo do botão é o que acontece ao clicar, começando pelo verbo: `Exportar`, `Salvar`, `Cancelar`, `Publicar o dia`, `Inativar área`, `Cancelar viagem`, `Salvar forma`, `Desfazer ponto`, `Importar KML`, `Baixar modelo`, `Trocar arquivo`, `Tratar em lote`, `Marcar no mapa`, `Ver no mapa`, `Abrir no Replay`, `Ver o histórico`, `Tentar de novo`, `Limpar filtros`, `Limpar busca`, `Mostrar mais`, `Continuar editando`, `Sair sem salvar`.
- O botão de criar é `Nova` ou `Novo` com o objeto: `Nova área`, `Nova rota`, `Nova lista`, `Nova assinatura`.
- O botão de escolher o filtro que falta é `Escolher` com o objeto por extenso: `Escolher a unidade de controle`, `Escolher a data`, `Escolher o período` (`src/ds/Estados.jsx:30`).
- O destrutivo repete o verbo do título da confirmação: título `Inativar a área A-01?`, botão `Inativar área` (`src/telas/T01-areas/pecas/MenuDaArea.jsx:44-49`); título `Publicar a programação de 18/09?`, botão `Publicar o dia` (`src/telas/T03-programacao-do-dia/T03.jsx:518-523`).
- O botão de fechar sem efeito é `Cancelar`; dentro de um fluxo que já se chama Cancelar (o modal `Cancelar viagem`), o de voltar é `Voltar` (`src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx:202`).
- O que só confirma leitura é `Fechar`.
- O botão só de ícone tem o nome acessível no `aria-label`, também no infinitivo ou com o objeto: `Fechar`, `Fechar o aviso`, `Voltar`, `Limpar` com o nome do filtro.

## O rótulo do campo

- Substantivo, no singular, com a caixa da frase: `Nome da rota`, `UO de saída` (na tela, `Unidade organizacional de saída`), `Início`, `Data inicial`, `Hora final`, `Raio`, `Motivo`.
- Fica em cima do campo, 12 px, peso 600, em `--muted-foreground` (`.fh`, `src/ds/pecas.css:151`).
- O obrigatório leva o asterisco depois do rótulo, em `--destructive-fg` (`.fh .rq`); o rodapé do modal com obrigatório diz `* obrigatório` (`src/telas/T12-relatorios/Exportar.jsx:245`).
- O rótulo de campo sempre mostra o nome inteiro da sigla: o `Campo` passa todo rótulo por `nomeInteiro()` (`src/ds/Campos.jsx:20`, `src/ds/Sigla.jsx:42-46`). Quem escreve `UO` recebe `Unidade organizacional`; `UO de saída` vira `Unidade organizacional de saída`.

## O placeholder

- **A busca diz onde procura:** `Buscar` mais os campos, na ordem em que a pessoa pensa. Os do código:
  - na barra: `Buscar área` (Áreas no computador e no tablet; no celular, `Buscar código ou nome`, `src/telas/T01-areas/T01.jsx:255`), `Buscar rota, ativo ou funcionário` (Programação do dia, `src/telas/T03-programacao-do-dia/T03.jsx:289`), `Buscar motivo` (Parâmetros, `src/telas/T04-parametros/T04.jsx:296`), `Buscar rota ou funcionário` (Violações e ocorrências, `src/telas/T09-violacoes-e-ocorrencias/T09.jsx:158`);
  - no painel do Ao vivo: `Buscar UO, ativo ou funcionário` na aba das UOs e `Buscar rota, código ou ativo` na das rotas (`src/telas/T05-ao-vivo/Painel.jsx:221`);
  - na lista do chip: `Buscar unidade de controle` e `Buscar unidade organizacional` (`src/ds/Filtros.jsx:104`); sem placeholder próprio, a lista diz `Buscar` e o título dela em minúscula (`src/ds/Lista.jsx:99`);
  - nos campos: `Buscar código, placa ou modelo` (os ativos do passo 2 da Nova área, `src/telas/T01-areas/pecas/Passo2.jsx:111`), `Buscar ativo, placa ou funcionário` (Replay, `src/telas/T06-replay/pecas/Campos.jsx:174`), `Buscar código ou nome`, `Buscar código ou placa`, `Buscar nome ou matrícula`, `Buscar nome ou e-mail`, `Buscar endereço` (o local da consulta de passagem), `Buscar relatório`, `Buscar empresa`.
- **O campo de texto dá um exemplo real com `Ex.:`:** `Ex.: BH Sul · carteira B` (`src/telas/T02-rotas/Assistente.jsx:395`).
- **O campo de escolha vazio diz o que escolher:** `Escolha o ativo`, `Escolha o funcionário`, `Escolha o auxiliar`, `Escolha o motivo`, `Escolha o veículo`, `Escolha a rota`, `Escolha o relatório`, `Escolha a pessoa`, `Escolha a unidade organizacional`, `Escolha ou busque o funcionário`, `Escolha a rota · opcional` (Replay, `src/telas/T06-replay/pecas/Campos.jsx:261`); os do Exportar vêm do mock (`vazio` de cada campo em `04-dados/mock/relatorios.json`: `Escolha o local`, `Escolha o ativo`). `Escolha a planilha` não é placeholder: é o porquê do `Validar` bloqueado nos modais de importar (`.blk`, `src/telas/T03-programacao-do-dia/ModalImportar.jsx:267`).
- **O vazio que é uma escolha diz qual:** `Sem auxiliar`, `Sem data de fim` (Programação do dia).
- **A data vazia mostra `dd/mm/aaaa`** (`src/ds/Campos.jsx:79`); o campo de texto com formato mostra o formato: `(31) 90000-0000`, `nome@empresa.com.br`.
- **A hora vazia mostra `--:--`**, sem lista (`src/ds/Campos.jsx:186`).
- O placeholder é ajuda, não rótulo: o rótulo continua em cima. Ele usa `--muted-foreground` (`.in .pl`), nunca `--subtle-foreground` (V4).

## A ajuda

- A linha embaixo do campo, 12 px, `--muted-foreground` (`.hl`, `src/ds/pecas.css:168`). Diz o que o campo aceita ou o que acontece com o valor, numa frase: `Entre 50 e 5.000 metros. O círculo no mapa acompanha.`, `Aparece no histórico da viagem, no relatório Resultado das entregas e no Log.`
- O erro, quando aparece, toma o lugar da ajuda (ver abaixo); a ajuda volta quando o erro some.

## O erro diz o que fazer

- **Começa pelo que a pessoa faz pra resolver**, não pelo que deu errado: `Escreva a justificativa.`, `Preencha o km realizado.`, `Escolha o motivo.`, `Escolha o ativo`, `Use um arquivo CSV ou XLSX.`
- **Quando o valor existe mas está fora, diz o que é aceito, com exemplo:** `Km com até uma casa decimal, como 98,6.` (`src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx:81`), `Raio entre 50 e 5.000 metros`, `O relatório vai até hoje`.
- **Quando o sistema não conseguiu, começa por `Não deu pra` e diz o próximo passo:** `Não deu pra ler o arquivo. Confira se ele é CSV ou XLSX.`, `Não deu pra carregar os alertas` com `Os filtros continuam aqui. Tente de novo em alguns segundos.`
- **O porquê do botão bloqueado** (lei P7) diz o que falta, no imperativo ou com `Falta`: `Escolha a unidade de controle primeiro`, `Escolha o período primeiro`, `Escolha a rota primeiro`, `Marque ao menos um ativo`, `Marque o ponto no mapa`, `Dê um nome ao local`, `Preencha as datas e as horas`, `Resolva as 2 pendências pra publicar`, `Resolva o conflito de horário`, `Falta o ativo` (`src/telas/T12-relatorios/Exportar.jsx:47`).
- O erro de campo é 12 px em `--destructive-fg`, com o ícone `CircleX` de 14 e `role="alert"` (`.hl.er`, `src/ds/Campos.jsx:25`); a borda do campo vai pra `--destructive` (`.in.er`). Aparece ao sair do campo ou ao salvar, nunca a cada tecla (`src/ds/Campos.jsx:2`).

## O vazio

- **Título: o que não tem, com o recorte.** `Nenhuma rota neste filtro`, `Nenhuma área cadastrada`, `Nenhuma viagem em 17/09`, `Nenhum registro de 12 a 13/09`, `Nada alterado neste recorte`, `Dia sem alerta`, `Ninguém passou no raio`, `Nenhum relatório chega sozinho ainda`.
- **Com busca, o título repete o termo entre aspas curvas:** `Nenhum relatório com “combustível”`, e no painel do Ao vivo `Nenhum ativo com “` mais o termo e `”` (`“` e `”`, nunca aspas retas na tela).
- **Linha de baixo: por que está vazio ou o que fazer, numa frase.** `Mude a busca ou limpe os filtros.`, `Amplie o período ou limpe os filtros.`, `As viagens saem da escala do dia, que as rotas fixas geram na véspera, às 18:00.`, `A busca olha o nome e o que cada relatório entrega. Limpe pra ver os 13.`
- **O botão resolve ali:** `Limpar filtros`, `Limpar busca`, `Nova área`, `Abrir a Programação do dia`, `Tentar de novo`. Todos os textos reais estão em `10-retorno-e-estados.md`.

## A confirmação

- **Título é a pergunta, com o objeto e o código:** `Inativar a área A-01?`, `Publicar a programação de 18/09?`, `Sair sem salvar?`. Quando a ação não volta, o título é o nome da ação e o aviso de perigo vem no corpo: o modal `Cancelar viagem` abre com `Não dá pra desfazer.` (`src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx:208`).
- **Corpo: a consequência, com o dado do caso.** `Os alertas de Hipercentro BH param na hora. O histórico continua no Log e nos relatórios.`; `3 escalas vão pros aparelhos de 3 funcionários e 3 auxiliares. Depois disso, mudança em escala que ainda não começou vai direto pro aparelho e fica no Log.` (o número sai da conta, com `conta()`).
- **Botões: o seguro primeiro, o que age por último, à direita.** `Cancelar` ou `Continuar editando` (secundário) e o destrutivo (`.bt.dg`) ou o principal. Na confirmação de inativar a área e no `Sair sem salvar`, o seguro leva `data-foco-inicial` e recebe o foco ao abrir (`src/telas/T01-areas/pecas/MenuDaArea.jsx:48`, `src/ds/Camadas.jsx:172`); na de publicar o dia, o foco vai pra caixa do modal (`src/telas/T03-programacao-do-dia/pecas/foco.js`).

## O toast

- **Título: o objeto e o particípio, sem ponto final.** `Área salva`, `Rota salva`, `Forma salva`, `Área inativada`, `Área ativada`, `Rota inativada`, `Dia publicado`, `Lista excluída`, `Assinatura excluída`, `Local excluído`, `Favorito salvo`, `Favorito excluído`, `Lote adicionado`, `Reenvio na fila`, `Log de alterações baixado`, `Eventos de condução baixados`.
- **O particípio concorda com o objeto:** o título do download é o nome do relatório mais `baixado`, `baixada`, `baixados` ou `baixadas`, pelo gênero da primeira palavra (`src/telas/T12-relatorios/dados.js:31-39`): `Quilometragem baixada`, `Alertas e tratativas baixados`, `Boletim de viagem baixado`.
- **Linha de baixo: qual, pra conferir sem abrir nada.** O código e o nome (`A-01 · Hipercentro BH`), o código, o nome e a versão nova (`A-01 · Hipercentro BH · versão` mais o número, `src/telas/T01-areas/T01.jsx:201`), o período e o formato (`16/09 a 17/09/2026 · Excel`), ou a consequência (`A grade foi pros aparelhos dos funcionários.`).
- **Desfazer** é o único link de ação do toast, quando a ação se desfaz fácil. Mais em `10-retorno-e-estados.md`.

## A dica

- Uma frase curta, sem ponto final quando é rótulo, com ponto quando é frase inteira. Diz o nome inteiro (`Unidade de controle`), o texto cortado inteiro, ou o porquê do bloqueado (`Disponível na próxima versão`, `Usada em 4 áreas`, `Sem escala hoje`).
- Nunca ensina tecla (P15). A instrução de teclado fica no nome acessível do campo, pro leitor de tela.

## A pontuação

- **Sem travessão (U+2014), em lugar nenhum:** nem na tela, nem em documento, nem no dado vazio (C-19). Pra separar, use dois-pontos, vírgula, parênteses ou o ponto do meio.
- **O ponto do meio ` · ` separa partes de um mesmo item**, com espaço dos dois lados: `CD Barreiro · 2 áreas`, `Polígono · 2,0 km² · versão 2`, `R-014 · BH Sul · carteira A`, `16/09 a 17/09/2026 · Excel`.
- **A meia-risca `–` (U+2013) só tem dois usos:** a faixa prevista, sem espaço (`06:00–12:40`), e a célula sem valor, sozinha, em `--muted-foreground` (`–`). Constante `MEIA`, `src/dados/formatos.js:6`.
- **A seta `→` (U+2192) é a mudança**, com espaço dos dois lados (`06:41 → 06:44`). Constante `SETA`, `src/dados/formatos.js:7`. Também aponta o caminho no menu: `Parâmetros → Motivos`.
- **O hífen com espaço ` - ` é da pessoa e do ano do modelo** (`20418 - Anderson Ribeiro`, `VUC 3/4 - 2022`); **a barra com espaço ` | ` separa os campos do ativo** (`V-014 | MOB-4C21 | VUC 3/4 - 2022`).
- **O número e a unidade nunca se separam:** entre eles vai o espaço que não quebra (U+00A0), constante `NB` (`src/dados/formatos.js:5`). Todo formato de unidade já põe o `NB`; ao escrever uma frase à mão com número e unidade, use `${NB}` (`Sem atualização há ${minutos}${NB}min`, `às${NB}18:00`).
- **Faixa em frase usa `a` por extenso:** `de 08:00 a 11:00`, `10:42 a 10:58 · 16 min fora`, `16/09 a 17/09/2026` (`04-dados/formatos.md`).

## Os formatos

Uma função por tipo, em `src/dados/formatos.js`. A saída abaixo é a do código, rodado com o `M2.mock` (o `⍽` marca onde está o `NB`, o espaço que não quebra; na tela ele é um espaço).

### Número, dinheiro e unidade

| Função | Linha | Entrada | Saída | Regra |
|---|---|---|---|---|
| `numero(v, casas = 0)` | 10 | `1284.6, 1` | `1.284,6` | vírgula decimal, ponto no milhar, casas fixas (mínimo e máximo iguais) |
| | | `1284` | `1.284` | sem casa por padrão |
| | | `null` | `–` | sem valor vira a meia-risca |
| `dinheiro(v)` | 11 | `411.8` | `R$⍽411,80` | sempre duas casas |
| | | `1284.5` | `R$⍽1.284,50` | |
| `km(v, casas = 1)` | 12 | `142` | `142,0⍽km` | uma casa por padrão, mesmo inteiro |
| | | `98.64, 2` | `98,64⍽km` | |
| `pct(v, casas = 1)` | 13 | `77.1` | `77,1%` | o `%` cola no número, sem espaço |
| | | `100, 0` | `100%` | |
| `metros(v)` | 14 | `350` | `350⍽m` | sem casa |
| | | `5000` | `5.000⍽m` | |
| `kmh(v)` | 15 | `38` | `38⍽km/h` | sem casa |

Todos devolvem `–` quando o valor é `null` ou `undefined`. Todo número na tela vai em algarismo tabular (V6, `font-variant-numeric: tabular-nums`).

Os formatos que moram na tela que os usa, com a mesma regra:

| Formato | Onde | Saída | Observação |
|---|---|---|---|
| Litros | `src/telas/T07-controle-de-passagem/dados.js:349` | `4,8⍽L` | `numero(v, 1)` e `NB` |
| Coordenada | `src/telas/T07-controle-de-passagem/dados.js:81` | `-19.9731, -44.0192` | quatro casas com ponto (o `toFixed`), vírgula e espaço entre latitude e longitude |
| Área do polígono | `src/telas/T01-areas/dados.js:31` | `2,0 km²` | uma casa; o espaço é comum, não o `NB` (ver Divergências no fim) |
| Raio da área | `src/telas/T01-areas/dados.js:32` | `350 m` | sem casa; o espaço é comum, não o `NB` (ver Divergências no fim) |
| Minutos | `src/telas/T07-controle-de-passagem/dados.js:350` | `16⍽min` | `numero(v)` e `NB` |
| Há quanto tempo | `src/telas/T05-ao-vivo/dados.js:62-69` (`haQuanto`) | `40⍽s`, `12⍽min`, `1⍽h 05⍽min`, `2⍽h` | o tempo desde (`parado há`, `sem sinal há`): acima de um minuto, sem segundos; a hora cheia fica sem os minutos, diferente do `duracao` |
| Dentro há | `src/telas/T07-controle-de-passagem/dados.js:114` | `dentro⍽há⍽16⍽min` | o `duracao` com todo espaço trocado pelo `NB` |
| Período em frase | `src/telas/T10-registros-de-areas/dados.js:65-71` (`periodoDeA`) | `de 12 a 13/09`, `de 31/08 a 02/09`, `em 17/09` | o mês só uma vez quando é o mesmo; um dia só vira `em` e a data curta |
| Variação | `src/telas/T11-indicadores-operacionais/dados.js:34-39` | `↓ −2,5%`, `↑ +3,4%` | a seta diz se subiu ou desceu; o sinal de menos é o U+2212; a cor (`up` ou `dn`) diz se foi bom |
| Dia da semana com data | `src/telas/T02-rotas/dados.js:186` | `quinta, 17/09 · gerada ao salvar` | o nome do dia em minúscula (`NOMES_DIA`, `src/simulacao/relogio.js:25`) |

### Data, hora, período e duração

| Função | Linha | Entrada | Saída | Regra |
|---|---|---|---|---|
| `data(iso)` | 47 | `2026-09-17` | `17/09/2026` | dia, mês e ano com quatro dígitos |
| `dataCurta(iso)` | 48 | `2026-09-17` | `17/09` | só dia e mês: em período, chip curto e título de estado |
| `hora(v)` | 49 | `2026-09-16T08:25:36` | `08:25` | sempre `HH:MM`; a hora com segundos (`08:25:36`) só onde a peça pede: o card da passagem no Controle de passagem (`src/telas/T07-controle-de-passagem/pecas/Passagem.jsx:105`) e a prévia do Histórico de rastreio (`src/telas/T12-relatorios/pecas/Previa.jsx:10`) |
| | | `11:20` | `11:20` | |
| `periodo(ini, fim)` | 56 | `2026-09-16`, `2026-09-17` | `16/09 a 17/09/2026` | o primeiro dia curto, o último com o ano, `a` por extenso |
| | | `2026-09-17`, `2026-09-17` | `17/09/2026` | um dia só mostra a data |
| | | `null`, `2026-09-17` | `–` | falta uma ponta |
| `duracao(seg)` | 62 | `40` | `40⍽s` | abaixo de um minuto, só segundos |
| | | `110` | `1⍽min 50⍽s` | com segundos quando não fecha o minuto |
| | | `60` | `1⍽min` | minuto fechado, sem segundos |
| | | `960` | `16⍽min` | |
| | | `3900` | `1⍽h 05⍽min` | com hora, os minutos com dois dígitos e sem segundos |
| | | `7200` | `2⍽h 00⍽min` | |
| `duracaoMin(min)` | 72 | `16` | `16⍽min` | a mesma regra, partindo de minutos (arredonda pra segundo) |
| | | `1.5` | `1⍽min 30⍽s` | |

O relógio do sistema é fixo: `HOJE` é `2026-09-17` e `AGORA` é `11:20` (`src/simulacao/relogio.js:5-6`). Nada lê o relógio do computador pra decidir o que a tela mostra.

A unidade está no nome do campo do mock: `_s` segundos, `_min` minutos, `_km` quilômetros, `_kmh` km/h, `_pct` percentual (`04-dados/formatos.md`).

### A mudança e a faixa

| Função | Linha | Entrada | Saída | Regra |
|---|---|---|---|---|
| `mudanca(a, b)` | 52 | `06:41`, `06:44` | `06:41 → 06:44` | o que aconteceu e a mudança (Log, linha do tempo): seta com espaço dos dois lados; o leitor de tela lê "a" |
| | | `null`, `Ativa` | `– → Ativa` | o lado vazio vira a meia-risca |
| `faixa(a, b)` | 54 | `06:00`, `12:40` | `06:00–12:40` | a faixa prevista: meia-risca sem espaço |

Mudança é o que aconteceu (de, pra); faixa é o que estava previsto (de, até). Não troque uma pela outra.

### Pessoa, ativo e UO

| Função | Linha | Entrada | Saída | Regra |
|---|---|---|---|---|
| `pessoa(mat)` | 18 | `20418` | `20418 - Anderson Ribeiro` | funcionário e auxiliar: matrícula, hífen com espaço, nome (P3) |
| | | `thacyo-lima` (usuário da web) | `Thacyo Lima` | usuário da web: só o nome (C-15) |
| | | `99999` (não está no mock) | `99999` | o que não acha passa como veio |
| `nomeDaPessoa(mat)` | 26 | `20418` | `Anderson Ribeiro` | só o nome, pra frase e avatar |
| `ativo(cod)` | 35 | `V-014` | `V-014 \| MOB-4C21 \| VUC 3/4 - 2022` | o ativo por extenso: código, placa e modelo separados por ` \| `; o hífen só entre o modelo e o ano (P3) |
| | | `X-999` (não está no mock) | `X-999` | |
| `ativoPorExtenso(a)` | 34 | o objeto do ativo | igual ao `ativo()` | pra quem já tem o objeto |
| `ativoDuasLinhas(cod)` | 40 | `V-014` | `V-014 \| MOB-4C21` e `VUC 3/4 - 2022` | em tabela e cartão: código e placa em cima, modelo e ano embaixo, em `--muted-foreground` (C-17) |
| `uo(id)` | 45 | `cd-barreiro` | `CD Barreiro` | o nome da UO do mock |

Onde cada forma do ativo vai (P3 e P4, `src/dados/formatos.js:28-32`):

- **Tabela e cartão:** duas linhas, com `ativoDuasLinhas`. O painel e o cartão do Ao vivo e os cartões do Controle de passagem montam as mesmas duas linhas na tela: o código e a placa em 600 em cima, o modelo e o ano embaixo (`src/telas/T05-ao-vivo/Painel.jsx:94-95`, `src/telas/T07-controle-de-passagem/pecas/Passagem.jsx:48-49`).
- **Lista de escolha e busca:** uma linha, com `ativo`, que quebra só antes do modelo onde não cabe (`VUC 3/4` nunca se parte).
- **Cartão no mapa (o popup):** o ativo é o cabeçalho, numa linha: a bola na cor do ativo, o código em 600 e ` | placa | modelo - ano` em `--text-meta` e `--muted-foreground`, cortado com reticências se não couber. O corpo não repete o ativo (`CabecalhoDoPonto`, `src/telas/T06-replay/pecas/MapaReplay.jsx:173-183`; as medidas estão no `CartaoNoMapa`).
- **Marcador no mapa:** só o código (`V-014`).
- **Nome acessível de um controle que já está junto do ativo:** o código basta (`Parada do V-014: 14 min`, `src/telas/T06-replay/pecas/MapaReplay.jsx:348`; `Passagem do V-022`, `src/telas/T07-controle-de-passagem/pecas/Passagem.jsx:66`).
- Constante do separador: `SEP_ATIVO = ' | '` (`src/dados/formatos.js:33`).

### A contagem com singular e plural

`conta(n, um, varios)` (`src/dados/formatos.js:89`) escolhe a palavra pelo número: `conta(1, 'área', 'áreas')` dá `1 área`; `4` dá `4 áreas`; `0` dá `0 áreas` (zero é plural). Exemplos reais: `5 ativos em 2 lotes`, `1 entrada hoje`, `3 escalas vão pros aparelhos de 3 funcionários e 3 auxiliares`.

- O zero que a tela escreve por extenso, ela escreve antes de chamar: `nenhuma área` (`src/telas/T04-parametros/dados.js:88`), `nenhuma saída hoje`, `sem ativos`.
- Quando o verbo concorda, a forma inteira entra nos dois lados: `conta(n, 'escala vai', 'escalas vão')`.
- O `conta` comum não põe o ponto do milhar. Onde o número pode passar de mil, a tela usa a sua, com `numero(n)` (`src/telas/T11-indicadores-operacionais/dados.js:31`).

### A última palavra não fica sozinha

`semViuva(txt)` (`src/dados/formatos.js:75-81`) troca o último espaço do texto pelo `NB`, e a última palavra desce junto com a de antes: `Mude a data ou limpe os⍽filtros.` Com o ponto do meio, a regra é outra: todo ` · ` vira `⍽· `, o ponto fica preso à palavra de antes e a linha quebra depois dele (`Av. Amazonas⍽· Barro Preto`), e o último espaço não é tocado. Texto vazio passa como veio. Use em toda frase de estado, aviso e linha de rua que pode quebrar; onde a frase é montada à mão, ponha o `NB` antes da última palavra (`Peça${NB}acesso`, `no${NB}período.`, `às${NB}18:00`).

### A busca

`normaliza(s)` e `bate(alvo, busca)` (`src/dados/formatos.js:84-86`): toda busca ignora maiúscula e acento (`Ônibus ÁREA` vira `onibus area`) e procura o termo dentro do texto, sem Enter. O termo perde os espaços das pontas (`trim`); busca vazia bate com tudo. Nas listas de escolha, o alvo é o rótulo da opção mais o campo `busca` dela (`src/ds/Lista.jsx:30`).

## As siglas UC e UO

A peça `Sigla` (`src/ds/Sigla.jsx`) cuida das duas siglas do sistema (lei P14).

| Sigla | Nome inteiro |
|---|---|
| `UC` | unidade de controle |
| `UCs` | unidades de controle |
| `UO` | unidade organizacional |
| `UOs` | unidades organizacionais |

- **Na frase que explica, sempre o nome inteiro:** o pedido (`Escolha a unidade de controle`), a dica (`Escolha a unidade de controle primeiro`), a ajuda, o aviso, o vazio (`Quando tiver rota na unidade de controle, ela aparece aqui pra consulta.`).
- **No rótulo de campo, sempre o nome inteiro**, com a primeira letra maiúscula, por `nomeInteiro()` (`src/ds/Sigla.jsx:42`): `Unidade organizacional`, `Unidade organizacional de saída`.
- **No chip da barra, o nome inteiro quando cabe** (`Unidade de controle: Operação Belo Horizonte`); virar a sigla é o primeiro degrau quando falta lugar (`src/ds/Filtros.jsx:20-26` e `:280`). Com a sigla, o nome inteiro fica na dica e pro leitor de tela; o título e a busca da lista que o chip abre dizem sempre o nome inteiro. No celular, a forma curta `UC: BH`.
- **No rótulo curto por natureza, a sigla:** cabeçalho de tabela (`src/ds/Tabela.jsx:106`), aba (`Por UO`, `src/ds/Abas.jsx:58`), legenda do mapa (`Cerca da UO`), linha de status, a coluna estreita de rótulos de um cartão. Aí o texto passa por `comSiglas()` (`src/ds/Sigla.jsx:24`), que troca cada sigla por um `<abbr class="sigla">` com a sigla visível (`aria-hidden`) e o nome inteiro escondido pro leitor de tela (`.ocultar-leitor`), e com a dica do mouse com o nome inteiro com a primeira maiúscula (`Unidade de controle`).
- **No toque nada depende da dica:** o nome inteiro aparece no título da lista do chip e nas frases que explicam.
- **Nome acessível de botão com sigla** passa por `porExtenso()` (`src/ds/Sigla.jsx:37`): o cabeçalho que ordena diz `Ordenar por unidade organizacional` (`src/ds/Tabela.jsx:114`).
- A sigla só é reconhecida como palavra inteira: `UC` dentro de outra palavra não vira sigla (`src/ds/Sigla.jsx:10`).

## O texto que passa do lugar

`TextoCortado` (`src/ds/TextoCortado.jsx`) mostra até as linhas que a peça permite (2 por padrão, `WebkitLineClamp`) e, passou disso, reticências, com o texto inteiro na dica. A dica só existe quando o texto foi cortado de verdade (mede a caixa e mede de novo quando ela muda de tamanho); cortado, o texto ganha `tabIndex=0`, o `aria-label` com o texto inteiro e abre a dica também no toque (`data-dica-no-toque`). Texto longo quebra só entre blocos, nunca no meio de um nome ou de `VUC 3/4` (P4).

## Nada de tecnologia com o usuário

- Não fale de provedor, API, serviço, servidor, sincronização técnica, coordenada crua sem endereço ou telemetria. Fale do que a torre vê: a posição, a rota, a parada, o aparelho do funcionário.
- `Sem atualização há 2 min` e `As posições podem estar velhas.` (não "falha na conexão com o servidor").
- `Disponível na próxima versão` pro que fica pra depois (não "recurso não implementado"), constante `DEPOIS` (`src/mapa/ControlesDoMapa.jsx:13`).
- Nenhuma nota de protótipo, marcador de decisão ou rótulo de rascunho na tela (P9).

## Divergências conhecidas entre código e documentação

Vale o código; a lista fica pra quem for corrigir.

- `km2()` e `m()` (`src/telas/T01-areas/dados.js:31-32`) usam espaço comum entre o número e `km²` ou `m`, não o `NB` que a regra pede.
- O placeholder do painel do Ao vivo é `Buscar UO, ativo ou funcionário` (`src/telas/T05-ao-vivo/Painel.jsx:221`), com a sigla, enquanto a lista do chip diz `Buscar unidade organizacional` (`src/ds/Filtros.jsx:104`).
- O aviso do mock no Exportar que falhou diz `O servidor não respondeu a tempo.` (`04-dados/mock/relatorios.json`, T12-05), e o aviso do Assistente de rotas diz `foi geocodificado` (`src/telas/T02-rotas/Assistente.jsx:418`): os dois falam de tecnologia com o usuário.
- O porquê do Exportar bloqueado e o erro do campo vazio dizem `Falta a UO` e `Escolha a UO` (`src/telas/T12-relatorios/Exportar.jsx:28-29`), sigla numa frase que explica, contra a P14.
- `02-telas/textos-da-casca.md` e `07-decisoes/C-156` escrevem `UC: Operação Belo Horizonte`, `Escolha a UC` e `Escolher a UC`; o código escreve `Unidade de controle: Operação Belo Horizonte` no chip quando a barra cabe com ele (`UC: Operação Belo Horizonte` quando falta lugar) e, pela P14, `Escolha a unidade de controle` na frase. O `02-telas/T09-violacoes-e-ocorrencias/textos.md` diz `na UC Operação BH`, e o código, `na unidade de controle Operação BH`.
- O cartão do posicionamento do Controle de passagem escreve o ativo curto: o cabeçalho tem o código e a placa, sem a barra e sem o modelo (`V-022` e `MOB-7A08`, com a etiqueta `Ligada`), e o corpo repete o ativo numa linha `Ativo` (`Van - 2023`) (`src/telas/T07-controle-de-passagem/pecas/Passagem.jsx:104`, `:112-125`); a folha do celular tem o título `V-022 | MOB-7A08`, também sem o modelo (`Passagem.jsx:167`). A P3 e o mesmo cartão no Replay põem o ativo inteiro no cabeçalho, sem repetir no corpo. O quadro T07-17 mostra como o código faz.
- A lista `Ativos selecionados` do Replay escreve só o código e a placa (`V-014 | MOB-4C21`), com o km na mesma linha e o período embaixo, no lugar do modelo e do ano (`src/telas/T06-replay/pecas/Painel.jsx:72-89`). A P3 pede o `modelo - ano` na segunda linha. Os quadros do Replay mostram como o código faz.
- Em Parâmetros, no Envio de relatórios, a tabela do tablet escreve o escopo com o ativo curto, `V-014 | MOB-4C21` (`ativoCurto`, `src/telas/T04-parametros/dados.js:249`, na coluna `Relatório · escopo`, `src/telas/T04-parametros/abas.jsx:602`), e a folha do Histórico de envio no celular também (`src/telas/T04-parametros/modais.jsx:655`). A P3 pede as três partes. Os quadros do tablet (T04-12 e T04-13) mostram como o código faz.
