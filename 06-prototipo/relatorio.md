# Relatório da construção · protótipo web

O que foi construído na Fase 2 do `PROMPT-PRO-CODE.md`, de 28 a 30/11/2026, e o que a conferência mediu. Os resultados brutos ficam em `06-prototipo/app/testes/resultados/` (fora do git); como rodar cada conferência está no README.

## O que foi feito

- **Fase 1 · a documentação** (28/11): a pasta posta em dia com o canvas v493 (o `CHANGELOG.md` tem a lista inteira).
- **Fase 2 · o protótipo** (28 a 30/11): Vite, React 18 e React Router, sem biblioteca de componentes de fora. A fundação (o CSS dos quadros portado, os tokens, as peças comuns, a casca, o motor do mapa de Belo Horizonte e o palco), as 13 telas nos três aparelhos, o responsivo de 320 a 2560, e a conferência. Um commit por ciclo e por tela.

## A fidelidade

Cada referência fotografada no Chromium e comparada com o HTML do quadro no mesmo navegador (`testes/fidelidade.mjs`). Passa com até 8 pixels acima de 48 de diferença e nenhum acima de 96; a faixa da barra de rolagem conta à parte.

| Tela | Computador | Tablet | Celular |
|---|---|---|---|
| T01 Áreas | 11 de 11 | 8 de 8 | 8 de 8 |
| T02 Rotas | 11 de 11 | 10 de 10 | 10 de 10 |
| T03 Programação do dia | 13 de 13 | 11 de 11 | 11 de 11 |
| T04 Parâmetros | 20 de 20 | 17 de 17 | 17 de 17 |
| T05 Ao vivo | 12 de 13 | 7 de 8 | 7 de 8 |
| T06 Replay | 13 de 13 | sem quadro (C-227) | sem quadro (C-227) |
| T07 Controle de passagem | 19 de 19 | 14 de 14 | 14 de 14 |
| T08 Gestão de viagens | 13 de 13 | 9 de 9 | 10 de 10 |
| T09 Violações e ocorrências | 12 de 12 | 10 de 10 | 10 de 10 |
| T10 Registros de áreas | 5 de 5 | 3 de 3 | 3 de 3 |
| T11 Indicadores operacionais | 11 de 11 | 9 de 9 | 9 de 9 |
| T12 Relatórios | 13 de 14 | 12 de 13 | 12 de 13 |
| T13 Log | 9 de 9 | 5 de 5 | 5 de 5 |
| **Total** | **162 de 164** | **115 de 117** | **116 de 118** |

Medido de novo em 30/11/2026, à tarde, depois da promoção das pilotos 23 a 31 (canvas v498 a v503): os 76 quadros que mudaram com as direções do Felipe de 30/11 viraram o protótipo fotografado, e entraram 7 momentos novos (T05-12, T06-12, T07-18, T07-19, T08-11, T08-12 e o T08-12 no celular). O que segue sem passar é o que já estava nomeado antes das direções de 30/11. Medido de novo em 01/12/2026, à noite, depois da promoção das pilotos 39 a 41 (canvas v528): os 56 quadros do domingo primeiro, da Consulta por ponto com a UC por extenso, do Log com o antes e o depois e do Replay com o ativo no padrão viraram o protótipo fotografado; ficam só os seis do ícone que gira. Medido de novo em 01/12/2026, depois da promoção das pilotos 34 a 38 (canvas v524): os 332 quadros que diferiam do protótipo viraram ele fotografado, inclusive os que tinham a diferença nomeada das causas abaixo, todas do protótipo certo; ficam só os dois do ícone que gira. Antes, medido de novo em 01/12/2026, depois da promoção da piloto 33 (canvas v515 a v519): os 60 quadros do Ao vivo, do Replay e da Gestão de viagens com os controles no modelo do Replay viraram o protótipo fotografado; o Ao vivo passa em 26 de 29, o Replay em 13 de 13 e a Gestão em 32 de 32. Em 04/12/2026, os 399 quadros e as fotos do palco viraram o protótipo fotografado nas cores do M2 (canvas v551), com tudo o que o código mudou desde 02/12 (as cores do M2, as decisões C-229 a C-231 e a roda do pátio no Ao vivo): a comparação volta a valer pra cor, e não foi medida de novo depois dessa promoção.

**393 das 399 referências passam** (243 de 392 no fim da Fase 2, em 29/11; 214 depois das direções de 30/11, antes da promoção; 293 depois dela, e de novo 293 com a hora digitada promovida na piloto 32; 294 com a piloto 33 promovida, em 01/12; 67 com o código de 01/12 antes das pilotos 34 a 38, e 393 com elas promovidas; 387 com o domingo primeiro, 363 com a UC por extenso na Consulta por ponto, 350 com o antes e o depois em destaque no Log e 337 com o ativo no padrão no Replay e a coluna dele de 336, as quatro no código e ainda sem desenho; e 393 de novo com elas promovidas nas pilotos 39 a 41, no canvas v528; e 393 com a piloto 42 promovida, em 02/12, no canvas v530, o rodapé da lista sem a dica do teclado, com o T02-07 do computador e do tablet sem diferença nenhuma; e, com a piloto 43, no canvas v531, o Replay em 13 de 13, com o T06-04 do card Parada sem diferença nenhuma; e 393 com a piloto 44 promovida, no canvas v533, depois de 364 com os 29 quadros da rota inteira, das Paradas da rota e da legenda ainda sem desenho). As 6 que não passam são o ícone de carregando que gira (o último item abaixo). As causas das que não passavam antes da promoção de 01/12, todas do protótipo certo, e que a promoção levou pros quadros:

- **Regra posterior ao quadro**: os quadros do tablet da T03 e da T04 (Motivos de histórico) são de antes da C-212 (a linha de 52 e o texto em até duas linhas); os do Log e dos Modelos de ativo no tablet, promovidos em 30/11, já cabem no cartão; a C-214 (o ⋯ a 16 da borda) na T01; a C-216 (o respiro de 16) na T02.
- **O mock ganha do quadro**: horas, coordenadas, anos e contagens que o quadro escreve diferente do mock (T02-07, T07, T09-05, T11-06).
- **Lei P9**: o marcador âmbar de decisão a confirmar não entra na tela (T07-08, T07-10, T07-11, T11-05 a 07, T12-10), e os quadros do celular que só guardam o lugar com uma nota de design (T04, T09-02 e 03) abrem a tela em consulta.
- **O gerador dos quadros**: os nomes do mapa postos por obstáculos que o mock não tem (T01-02 e T07; os do Ao vivo, do Replay e da Gestão de viagens foram promovidos em 30/11), o cursor de texto desenhado no campo (T04-04, T04-10 e T09-03), o meio pixel do centro do modal (T12-07, 08 e 11), o modal do T04-14 sem centrar.
- **Movimento que a foto pega no meio**: o ícone de carregando que gira mesmo com reduzir movimento (M9) (T05-06, T12-04); o T05-00 do tablet, que ainda assentava aos 250 ms, passa desde a foto de 700 ms da piloto 33.
- **A barra de filtros do tablet** (T09, T10): o quadro encurta a UC mantendo a busca em 260, ou manda recortes pro Mais filtros cabendo; a barra comum segue a conta da folha 16.

## A paginação e a rolagem

Medido no Log de 90 dias (T13-08), em 1440 × 1024 (`testes/medir.mjs`):

- o rodapé fica embaixo do cartão, fora dele, **16** abaixo (o cartão termina em 956 e o rodapé começa em 972), com **32** de altura (C-154);
- os botões da página e as setas têm **28** × 28; com o dedo, a área de toque chega a 44 sem mudar o desenho;
- a linha tem **52** com duas linhas de texto, e **40** com uma; a linha do grupo tem **36** (C-212);
- a página rola inteira, com o cabeçalho da tabela preso no topo; o trilho da barra de rolagem tem **12**, e o respiro da direita vira 8 + 12 (no toque, sem trilho, o respiro volta a 20, P12);
- no celular, o fim da lista é o Mostrar mais, de 20 em 20, com o botão de 40.

## O movimento

`testes/movimento.mjs`: cada camada aberta e fechada, lendo as transições que rodam de verdade. **53 de 53 linhas conferem.**

| Peça | Entra | Sai | Lento (× 10) | Reduzir movimento | Três vezes rápido |
|---|---|---|---|---|---|
| Popover de filtro | opacidade e posição, 180 | opacidade, 120 | 1800 e 1200 | nada anima | fechou limpo |
| Calendário | opacidade e posição, 180 | opacidade, 120 | 1800 e 1200 | nada anima | fechou limpo |
| Modal | opacidade e posição, 220 | opacidade, 180 | 2200 e 1800 | nada anima | fechou limpo |
| Menu da conta | opacidade e posição, 180 | opacidade, 120 | 1800 e 1200 | nada anima | fechou limpo |
| Gaveta (tablet) | opacidade e posição, 220 | opacidade e posição, 180 | 2200 e 1800 | nada anima | fechou limpo |
| Folha de baixo (celular) | opacidade e posição, 220 | opacidade e posição, 180 | 2200 e 1800 | nada anima | fechou limpo |
| Modal pequeno | opacidade e posição, 220 | opacidade, 180 | 2200 e 1800 | nada anima | fechou limpo |
| O traço das abas | posição, 180 | | | | |
| O fundo do alternador | posição, 180 | | | | |
| O interruptor | posição, 120 | | | | |
| Trocar de tema | nenhuma transição | | | | |

A curva é a única do token em todas, a saída é sempre mais rápida que a entrada (M3), e só opacidade e posição animam nas camadas (M5). O player do Replay toca o trajeto de verdade: em 1× anda 2 minutos por segundo, e 2×, 5× e 10× multiplicam; com reduzir movimento, o veículo vai de ponto em ponto.

## As varreduras

- **Tokens** (`varredura-tokens.mjs`): nenhum valor fora dos tokens em 157 arquivos.
- **Regras** (`varreduras.mjs`): **632 vistas** (cada referência nos tamanhos do tablet e do celular, com toque, e no computador): **0** rolagem de lado, **0** travessão, **0** texto cortado sem reticências, **0** tocável sem nome acessível, **0** erro de página. **15** alvos de toque menores que 44, todos nomeados: a caixa do ativo cortada na borda de baixo da lista que rola do Ao vivo (11, some ao rolar), o alternador do Formato meio coberto pelo rodapé preso do modal do T12-10 (2, como o quadro), o Objetivo embaixo do rodapé da Roteirização do T02-03 (1) e o local salvo embaixo do título preso do T07-05 (1), as três pela posição de rolagem em que o quadro abre.
- **Responsivo** (`responsivo.mjs`): cada tela de 320 a 2560, de 16 em 16: **nenhuma largura reprova** nas 13 telas (sem rolagem de lado, sem texto cortado sem reticências, sem peça da barra por cima de outra). O arranjo de cada tela por faixa, e a largura exata em que troca, estão em `10-responsividade/telas/`.

## A interação

`testes/interacao.mjs`: cada controle de cada referência clicado, conferindo que responde, ou que o bloqueado explica. Cada tela foi varrida pelo agente que a construiu (os números estão nos relatórios de cada tela). Na conferência final, a varredura rodou em 27 referências do computador (as dez primeiras das Áreas e a abertura e o assistente de cada tela): **869 controles clicados**. Ela achou controles apagados sem dica nas etapas da Nova área, no player, no Adicionar e no Limpar do Replay vazio e no Salvar tratativa; os cinco ganharam a dica, e a varredura repetida deu **todos respondendo** (o T01-02 com 21 de 21, o T06-00 com 40 de 40, o T06-01 com 54 de 54). O percurso entre as telas foi aberto sem erro de página, no computador e no celular.

## O palco

`testes/palco.mjs`, item por item de `palco.md`, Como conferir: **22 de 22 itens conferem** (o aviso a cada carga com o texto exato e o foco no OK; Espaço + Enter abre e fecha sem chegar no sistema; Esc e o X fecham e o foco volta; com o foco num campo, o comando não abre; a lista de cada tela com exatamente as referências do `quadros.json`; o tema e o movimento no endereço; a moldura do tablet e do celular; as fotos sem nada do palco).

## O que mudou pela direção do Felipe, durante a construção

- As tabelas cabem no cartão em cada largura, trocando de arranjo (colunas que se juntam, depois cartões), com a tabela das Rotas como régua (o Log e os Parâmetros).
- Em tela maior que o quadro, cada faixa ocupa a largura e a altura da janela (T01, T04, T05, T07, T08, T09, T10, T11).
- Onde a pessoa teria que adivinhar, a tela já abre preenchida: o Ao vivo com a CD Barreiro marcada, o Replay com o V-014 na R-014 e o V-022 na R-022 (este com o olho fechado), com as duas rotas, Rota prevista e Posicionamento ligados, o Log nos 90 dias, com a paginação à vista, o Controle de passagem com a consulta aplicada. Os quadros vazios seguem pelo `?ref=`.
- O Replay toca de saída (começa 1 minuto antes de o primeiro veículo sair do lugar), em 2 minutos por segundo a 1×, mostra os posicionamentos e o tempo parado tirados do próprio trajeto e das viagens, e diz o dia em que o ativo tem trajeto.

## Onde está cada coisa

- as decisões tomadas por falta de desenho: `09-interacao/decisoes.md`;
- o responsivo de cada tela: `10-responsividade/telas/T01.md` a `T13.md`, e as regras em `10-responsividade/decisoes.md`;
- os desvios nomeados: `CHANGELOG.md`, Fase 2;
- as decisões do protótipo: `06-prototipo/prototipo.md` (P-01 a P-24).
