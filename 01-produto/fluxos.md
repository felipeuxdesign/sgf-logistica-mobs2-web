# Os fluxos

O menu tem 13 telas em quatro seções (Planejamento, Monitoramento, Análise, Configurações). O trabalho da torre atravessa as telas nesta ordem.

## 1. Planejar

1. **Áreas (T01)**: desenhar a área (raio ou polígono, ou importar um KML), escolher os ativos e a regra de cada lote, os canais e as pessoas que recebem o alerta, revisar e salvar.
2. **Rotas (T02)**: Nova rota com a planilha de locais (CSV ou XLSX, com ponto ou endereço), conferir a sequência, roteirizar (partida, fim, modelo, objetivo), escolher fixa ou dia único, ver km, custo e o motorista sugerido.
3. **Programação do dia (T03)**: as escalas nascem das rotas fixas na véspera (às 18:00), das rotas de dia único ao salvar, da escala avulsa ou da importação. Resolver o que falta (veículo, motorista, conflito) e Publicar o dia.
4. **Parâmetros (T04)**: o que governa o resto: modelos de ativo (velocidade, paradas, custo), motivos do app, janelas de atividade, notificações, o envio de relatórios por assinatura (C-160) e identidade e acesso.

## 2. Acompanhar

1. **Ao vivo (T05)**: marcar a UO ou a rota, ver os ativos no mapa, abrir o cartão do ativo. Do cartão: **Replay** (T06, montado de 06:00 até agora) e **Ver viagem** (T08, no dia, com a viagem escolhida).
2. **Gestão de viagens (T08)**: a viagem com previsto contra realizado por parada, os eventos do app e as fotos das entregas. Exceções no ⋯ da viagem: corrigir km, justificar não-entrega, cancelar.
3. **Replay (T06)**: até 20 ativos e 20 rotas, cada ativo com o seu período, no modelo do M2: a barra do player sem linha do tempo, e as camadas de posicionamento e de ponto parado (C-223).

## 3. Tratar

1. **Violações e ocorrências (T09)**: a fila do que precisa de alguém (não tratado e em aberto primeiro), o detalhe com o trecho no mapa e onde se configura a regra, a tratativa individual ou em lote.
2. **Registros de áreas (T10)**: cada entrada e saída nas áreas, o que virou infração e o que ficou abaixo da tolerância.
3. **Controle de passagem (T07)**: quem passou num local, num raio e num período, com o local marcado no mapa, buscado ou escolhido entre os locais salvos da UO (C-164); a passagem abre no mapa com o trecho de 5 min antes a 5 min depois, parado, e leva pro Replay (C-224). A aba Tripulações junta, por UO, ativo e tripulação, as paradas em residência, os desvios, as devoluções e o motor ocioso, e a linha abre a linha do tempo do veículo (C-166).

## 4. Fechar e prestar contas

1. **Indicadores operacionais (T11)**: a eficiência do dia (parcial até a hora), por turno e por rota; a linha da rota abre a viagem. A aba Eventos de condução mostra, num período, os eventos da regional ao motorista, com o EPK, e a linha do veículo abre os eventos dele (C-168).
2. **Relatórios (T12)**: 13 cartões, cada um abre a exportação com os filtros e o limite de período dele; PDF de documento (folha 18) e Excel. O que precisa chegar toda semana vira assinatura, em Parâmetros → Envio de relatórios (C-161).
3. **Log (T13)**: quem mudou o quê, quando e onde, com o antes e o depois, inclusive o que veio do app.

## Os caminhos entre as telas

Navegação entre telas leva o recorte junto; dado editado numa tela não vai pra outra no protótipo (ver `../06-prototipo/prototipo.md`).

| De | Ação | Vai pra | Com o quê |
|---|---|---|---|
| Ao vivo, cartão do ativo | Replay | Replay (T06-09) | o ativo, a rota da viagem, de 06:00 até agora, parado no agora (C-60) |
| Ao vivo, cartão do ativo | Ver viagem | Gestão de viagens | o dia da viagem, com ela escolhida (C-61) |
| Controle de passagem, passagem | Ver viagem | Gestão de viagens | idem (C-61) |
| Violações, alerta | Abrir no Replay | Replay | de 5 min antes do início a 5 min depois do fim, parado no início (C-60) |
| Registros de áreas, registro | Abrir no Replay | Replay | de 5 min antes da entrada a 5 min depois da saída, na entrada; em curso, o fim é agora (C-60) |
| Registros de áreas, registro | Ver alerta | Violações e ocorrências | o alerta que o registro gerou |
| Áreas, painel da área | Ver registros | Registros de áreas | a área no filtro (C-76) |
| Rotas, ⋯ da rota | Abrir no Replay | Replay | a rota e o ativo da escala de hoje (C-76) |
| Indicadores, linha da rota | (clique) | Gestão de viagens | a viagem daquela rota no dia |
| Gestão de viagens, dia sem viagem | Abrir a Programação do dia | Programação do dia | o mesmo dia (C-62) |
| Controle de passagem | Exportar | o modal da Passagem no local (o mesmo do Relatórios), na própria tela | o recorte da consulta: local, raio e período (C-76) |
| Log | Exportar | o modal do Log de alterações, na própria tela | o recorte da tela (T13-01) |
| Controle de passagem, local | Ou usar local salvo, Gerenciar locais salvos | a lista da UO e o modal dos locais | a UO da consulta (T07-07, T07-08) |
| Tripulações e Eventos de condução | Enviar por e-mail | Parâmetros → Envio de relatórios, a Nova assinatura | o relatório e o escopo da aba (C-170) |
| Tripulações e Eventos de condução | Exportar | o modal do relatório da aba, na própria tela | o recorte da aba (C-170) |
| Tripulações, linha | (clique) | a linha do tempo do veículo, e dela o Replay | o veículo e o dia (T07-11) |
| Eventos de condução, evento | Replay | Replay | de 5 min antes a 5 min depois do evento |

O voltar do navegador volta pra origem como estava (C-60).
