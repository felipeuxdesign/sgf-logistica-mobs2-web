# Parâmetros e Áreas · notas do mock

O que está em `parametros.json`, `areas.json` e `_casos/parametros-areas.json`, como ler, de onde saiu cada coisa que não é texto direto de quadro, e o que não deu pra pôr (achados).

## O que foi escrito

- `parametros.json`: 5 abas com o dono (a 6ª, Envio de relatórios, entrou em 23/11; ver `parametros.json`, envio_de_relatorios); 6 linhas de modelo de ativo, a aberta no T04-01 e a nova do T04-02; 18 motivos em 3 grupos (12, 5 e 1) e o novo do T04-04; 4 janelas de atividade e a nova do T04-06; notificações com os 2 canais (WhatsApp nos estados conectado e não ativado, e-mail), 5 contatos, 4 listas, o histórico de 17/09 nos dois estados (9 e 7 envios) e a nova lista do T04-10; identidade e acesso com o que o T04-11 deixa editar.
- `areas.json`: as 6 áreas, os 3 atalhos de regra do lote, as opções de agrupar, os momentos T01-01 e T01-06 e a Nova área com o passo a passo do T01-02 ao T01-05.
- `_casos/parametros-areas.json`: 3 casos (T01-07, T04-09 e T04-18, que era o T04-12 até 23/11).

## Como ler

**Formato.** Duração em segundos, com o sufixo `_s` (formatos.md): parada não prevista, atendimento, pausa mínima, jornada, tolerância de janela e de lote, reenvio, escalonar e agrupar. A sessão no aparelho fica em dias (`sessao_no_aparelho_dias`), porque o campo da tela é em dias. Dias da semana: `seg, ter, qua, qui, sex, sab, dom` (a tela escreve `seg a sex`, `sáb`, `seg a sáb`). Enum em slug com sublinhado (`nao_entrega`, `retorno_uo`, `vigencia_vencida`, `sem_optin`, `em_analise`, `operacao`); id de entidade em slug com hífen (motivo, lista, janela, linha de modelo).

**Modelos de ativo.** A linha é modelo · ano · operação (C-39). `ativos` são os códigos da base com o mesmo modelo e ano (3, 1, 2, 2, 1 e 1, os 10 da frota). Capacidade em toneladas (`capacidade_t`): a tabela mostra `3 t` e o modal do T04-01 mostra a mesma coisa como Peso máximo `3.000 kg`. `usa_limite_da_via` vale nas 6 (todas dizem "ou limite da via"). Operação vem com o nome em `operacoes`.

**Motivos.** Na ordem da tela (grupo na ordem do app, o mais usado primeiro). O id é o nome em slug; as outras telas usam `cliente-ausente`, `estabelecimento-fechado` e `recusa-divergencia-de-pedido`. Grupo vem com o nome em `grupos`.

**Notificações.**
- Templates do WhatsApp com status `aprovado` ou `em_analise` (a tela junta por status: "alerta_area_v2 e alerta_area_fim_v1 aprovados · alerta_area_esc_v1 em análise"). Modelos do e-mail em slug: `abertura` (a tela escreve "abertura de infração"), `encerramento` e `escalonamento`.
- `canais.whatsapp.estado` é a chave do T04-18 (era o T04-12 até 23/11). Tudo que muda com ele está chaveado: `whatsapp.estados.conectado` e `nao_ativado`, `email.hoje.whatsapp_conectado` e `whatsapp_nao_ativado`, `historico.whatsapp_conectado` e `whatsapp_nao_ativado`.
- O Hoje dos cartões fecha com o histórico (é a regra do gerador): WhatsApp enviados = linhas de WhatsApp com status diferente de `sem_optin` (4), lidos = linhas `lido` (2), bloqueados = linhas `sem_optin` (1); e-mail enviados = linhas de e-mail `entregue` (3, e 6 sem WhatsApp), falhas recuperadas = linhas `falhou` (1). "N envios hoje" é o tamanho do histórico (9, e 7).
- Destinatário do histórico: pessoa com a lista por onde chegou (`20461 - Josué Martins · Torre Oeste`); listas com `contatos`, que a tela escreve de três jeitos: uma lista inteira `Torre Oeste · 3 contatos`, uma lista em parte (com `de`) `Torre BH · 3 de 4`, mais de uma lista `Torre BH e Gestores de frota · 6`; ou só um e-mail. Status: `lido` (com `leram`: "2 de 3 leram"), `entregue` (com `tentativa` 2: "na 2ª tentativa"), `falhou` (com `motivo_da_falha`), `sem_optin` (sempre "foi por e-mail").
- Contato é pessoa (C-72): aponta pra base pela matrícula (`pessoa`) ou pelo slug (`usuario`) e o id é o mesmo; quem não está na base (Renata Alves) mora aqui com nome, telefone e e-mail. `optin_whatsapp`: `aceito`, `pendente` ou null (sem telefone, a tela diz "só e-mail").
- Listas: `contagem` traz os números da tabela (sem opt-in = pessoas menos WhatsApp com opt-in) e `usada_em_areas` o "Usada em" (Excluir só libera com 0). `pessoas_identificadas` são só as que aparecem em quadro (achado 6).

**Identidade e acesso.** O código da empresa é `base.empresa.codigo` (LOGMINAS-01), não repete aqui. O primeiro acesso está como na tabela (`senha padrão e código por SMS`); o campo do modal do T04-11 mostra com a inicial maiúscula.

**Áreas.**
- `nome` é o que vai no chip do mapa, na T09, na T10 e no contrato (`A-02 · Anel Rodoviário`); a lista da T01 mostra `nome · complemento` (`Anel Rodoviário · trecho Amazonas`).
- Forma em `[lat, lng]`: A-01 é o `HIPERCENTRO` do bh.py (8 pontos), A-03 o `POLO_LL` do mapa2.py (5 pontos), A-02 e A-05 os centros do t01.py (900 m e 350 m), a Nova área os 5 pontos do `novos.wizard`. Conferido com `P` e `LL` do bh.py nos dois sentidos.
- Lotes da A-01: Entregas do centro e Sábado, os mesmos da Nova área. A fonte é a proposta de componentes (`proposta_comp.lots`, legenda "Áreas · A-01 com dois lotes") e o Log da T13 (16/09 15:30, "Lote 2 · Sábado: tolerância 15 → 10 min"); fecha com o V-014 entrando às 10:16 com 5 min de tolerância (alerta às 10:21, alta na T09).
- Lote da A-02: "Frota pesada · 24h · tolerância 2 min" (T10-01), severidade alta (T09) e os ativos V-008, V-022 e V-044, que são os três que entraram na A-02 hoje (T10) e fecham os "3 ativos em 1 lote" (o V-022 ficou 1 min 50 s, abaixo dos 2 min, como diz o t07.py).
- Lote da A-03: o V-022 (o único registro, "1 ativo em 1 lote"), 5 min de tolerância (saiu às 07:12, e-mail às 07:17) e severidade média (T09).
- Ativos e lotes na lista: lotes é o tamanho de `lotes`, ativos é a soma de cada lote (`ativos_qtd` quando os ativos não aparecem em quadro).
- Envio: a A-01 como no painel (pessoas). A A-02 e a A-03 não têm painel em quadro: o envio sai do histórico da T04-07 e da T10 (listas). A-04, A-05 e A-06: null.
- `hoje`: entradas na proibida e saídas na de operação, iguais aos registros de 17/09 da T10 (A-01 1; A-02 4, às 06:41, 06:58, 08:03 e 11:02; A-03 1; A-04 0). Null em rascunho (a tela diz "não alerta") e em vigência vencida (a tela diz "desde" e a `vigencia.fim`). `alertas_abertos` só na A-01, que é o painel em quadro; pras outras sai de alertas.json.
- Nova área: os valores finais (o que a revisão mostra) e `passo_a_passo` com o que cada quadro tem de próprio. T01-02: forma ainda aberta. T01-03: os 7 ativos do filtro com o motorista de cada um, o lote 1 adicionado, o lote 2 em edição e os 2 marcados. T01-04: os dados de exemplo da prévia, que são o mesmo episódio da A-01 às 10:16 (a rota e a violação vêm da prévia de e-mail da proposta do passo 3, a outra aba do alternador). A edição da forma (T01-06) só diz a área e a versão que o Salvar forma cria.

## Ids que outros arquivos precisam ter

- `registros.json`: ZR-3093 (A-02, V-044, entrada 06:58), ZR-3096 (A-03, V-022, saída 07:12), ZR-3104 (A-01, V-014, entrada 10:16) e ZR-3112 (A-02, V-008, entrada 11:02). O mapa é do comentário do t04.py (linhas 208 e 209) e fecha com a hora de cada envio (entrada mais a tolerância do lote).
- `alertas.json`: OC-2216 (a violação do V-014 na A-01, tratada às 10:40 no Log).
- `rotas.json`: R-014.
- Quem aponta pra cá: motivo, lista, contato, linha de modelo, janela e área pelo id deste arquivo.

## Achados

1. **O envio da A-01 diverge entre telas.** O painel (T01-01) diz Thacyo Lima, Bruno Oliveira e Renata Alves. O histórico da T04-07 e a T10 mandam o alerta da A-01 (ZR-3104, 10:21) pra Torre BH por WhatsApp (3 de 4, e o 20486 sem opt-in) e pra Torre BH e Gestores de frota por e-mail, e nenhum dos três recebe. O mock segue o painel na área e deixa o histórico como está. Junto: a T04-10 diz que a lista entra nas áreas pelo escalonamento, mas no histórico as listas recebem a abertura (entrada mais a tolerância), não depois de 30 min. Precisa decidir qual vale.
2. **Quando enviar** das 6 áreas não aparece em quadro (só o da Nova área): `quando` é null. E o histórico do dia só tem abertura: nenhum encerramento, embora a Nova área venha com Encerramento ligado e o `alerta_area_fim_v1` esteja aprovado.
3. **Falta um envio no histórico.** A T10 mostra o episódio das 06:41 (A-02, V-008) com envio entregue por WhatsApp pra Torre Oeste, e a T09 tem o alerta; o histórico da T04-07 não tem a linha nem o código ZR.
4. **A A-02 com canais diferentes no mesmo dia:** ZR-3093 (06:58) sai por WhatsApp e e-mail, ZR-3112 (11:02) só por WhatsApp. O mock põe WhatsApp e e-mail.
5. **E-mail sem dono.** O e-mail do ZR-3093 vai pra `torre.oeste@logminas.com.br`, que não é pessoa nem lista (lista não tem e-mail próprio, e a Torre Oeste tem 3 pessoas com e-mail). Ficou na linha como destinatário só com e-mail.
6. **Os 14 contatos.** Só 5 aparecem com nome em quadro (Thacyo Lima, Bruno Oliveira, Renata Alves, 20486 - Marcos Leal e 20461 - Josué Martins). Quem está em cada lista não aparece, só a contagem; dá pra amarrar o 20486 na Torre BH e o 20461 na Torre Oeste, pelo histórico. Por isso a lista traz `contagem` e `pessoas_identificadas`, e o opt-in da conta (10 de 14) fica no cartão. O "Usada em" também não diz quais áreas.
7. **Faltam na base:** o telefone e o e-mail do Bruno Oliveira (T01-04), que ficaram no contato; a razão social Log Minas Transportes Ltda. (T04-08), que ficou em identidade e acesso; e o telefone e o e-mail do 20461 - Josué Martins, que não aparecem em lugar nenhum, embora o T04-18 (era o T04-12) diga que os 14 têm e-mail. Sugestão: o dono da base levar os três pra lá.
8. **A-04 e A-06 sem desenho.** O gerador não desenha as duas (Betim fica a oeste da borda da base, lng -44,085): `centro` e `pontos` null. Os lotes das duas só têm a contagem (1 lote, 2 ativos): ativos, nome e regra null, com `ativos_qtd` 2.
9. **Regra de lote incompleta.** Na A-02 os dias do Frota pesada não aparecem (a T10 diz só "24h"): `dias` null e `dia_inteiro` true. Na A-03, nome, dias e horário não aparecem. Vigência só aparece na A-01 (desde 01/02/2026) e na A-06 (vencida desde 31/08/2026): nas outras é null.
10. **Pausa mínima** só aparece no modal do VUC 3/4 · 2022 (60 min): nas outras 5 linhas é null, e o modal delas fica sem esse valor.
11. **T04-04:** estados.md não cita o Motivo do cliente, mas o quadro tem o interruptor ligado. O mock segue o quadro.
12. **T04-18 (era o T04-12) sem textos em textos.md.** Os textos do cartão do WhatsApp não ativado só existem no gerador (`t04.notificacoes`); estão escritos no caso. Não diz também o que acontece com a etiqueta "opt-in pendente" das pessoas (T04-10, T01-04) enquanto o WhatsApp não está ativado.
13. **Passo 2 da Nova área.** "7 ativos no filtro" sem filtro aplicado no quadro (ficam de fora V-019, V-055 e V-059). E nenhum ativo mostra "já em A-0X", embora os 5 dos lotes já estejam nos lotes da A-01 e V-008, V-022 e V-044 no da A-02 (a regra da folha 15 avisa quem já está em outra área). O mock guarda a lista como no quadro.
14. **Nova área sem origem da UO e sem fim.** A UO vem como "UO CD Barreiro" no subtítulo, sem campo no passo 1 e com a toolbar na UO vazia. O toast do Salvar área e o código que a área nova ganha não estão em quadro.
15. **Depois de criar.** A Supervisão Contagem, com a Renata Alves sem telefone, pode mostrar 1 ou 2 sem opt-in na tabela (a etiqueta não diz como conta quem é só e-mail). A nova janela começa em 18/09: o status dela no dia 17 não aparece (só existem Ativa e Vigência vencida).
16. **Atalho Noturno, 20–06h:** os dias não aparecem (`dias` null).
17. **Exportar do histórico** (T04-07) baixa o dia em Excel, mas relatorios.json cobre os arquivos de amostra da T12, da T07 e da T13, não este.
18. **Pra Rotas (T02).** O porte do VUC 3/4 (T02-03) não aparece na T04, então não entrou aqui: ficou no `porte_por_modelo` de rotas.json. A T02-03 diz que a A-01 é proibida "pro lote dos VUC", mas o lote 1 da A-01 tem a Van V-022 e o V-019 (VUC 3/4 · 2018) não está em lote nenhum. E rotas.json guarda o atendimento em minutos (`atendimento_min` 8); aqui ele está em segundos, como pede formatos.md (`atendimento_s` 480 no VUC 3/4 · 2022): é o mesmo valor.

## Números

**Não fecham:**
- A-03: o polígono desenhado tem 2,85 km²; a lista diz 1,6 km². O mock guarda os pontos desenhados e o 1,6 da tela.
- Nova área: os 5 pontos desenhados fecham 1,95 km²; a revisão diz 0,8 km². Mesmo tratamento.
- Histórico × T10: falta o envio das 06:41 (achado 3); com ele, o WhatsApp teria 5 enviados, não 4.
- Usada em × áreas do mock: a Torre Oeste aparece em 2 áreas (A-02 e A-03) e a tela diz 5; a Gestores de frota em 1 (A-03) e a tela diz 2; a Torre BH em nenhuma e a tela diz 4.

**Fecham com o contrato e com as outras telas:**
- R-014: 142,0 km × R$ 2,90 do VUC 3/4 · 2022 = R$ 411,80; atendimento de 8 min. Também R-008 (64,0 × 2,90 = 185,60), R-031 (187,0 × 3,45 = 645,15) e R-022 (96,0 × 2,35 = 225,60), da T02.
- Frota: as 6 linhas somam os 10 ativos (6 no CD Barreiro e 4 no CD Contagem).
- Áreas: A-01 e A-02 proibidas, A-03 de operação; o V-008 está no lote da A-02, e a entrada das 11:02 é uma das 4 de hoje.
- A-01 tem 2,0 km² desenhados, como na tela. Parada não prevista do VUC 3/4 em 10 min (T09-05). Janela do CD Contagem de 06:00 a 22:00 (T07-06). Custo por km do VUC 3/4 · 2022 de R$ 2,85 → R$ 2,90 no Log.
