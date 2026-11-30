# C-212 · Duas alturas de linha: 40 e 52

Seção: Tabelas e dados (folhas 01, 06 e 10)

## Contexto

Medidas as 87 tabelas dos 147 quadros do computador, a linha de dado tinha quatro alturas: 52, 40, 62 e 42. As duas últimas vinham do texto que quebra (a célula crescia com ele), e quatro tabelas misturavam alturas (Programação do dia, Log, o histórico de envios e o da assinatura). Na última linha, o texto que quebrava encostava na borda de baixo.

## Decisão

A linha de tabela tem 40 com uma linha de texto e 52 com duas, e cada tabela usa uma altura só (V11). O texto que quebra ocupa até duas linhas dentro dos 52, centrado; passou disso, reticências, com o texto inteiro na dica. A tabela em que só algumas linhas têm segunda linha é toda de 52. O cabeçalho e a linha de grupo têm 36. A página cheia tem sempre a mesma altura, então o rodapé da paginação não se move.

## Por quê

Com a linha igual, a página de 20 tem altura conhecida, o polegar da barra não muda de tamanho ao rolar e o olho anda em passo certo. No Log, a página de 20 cai de 1.170 pra 1.040 e cabem 16 linhas inteiras na tela em vez de 14. Carbon, MUI e AG Grid também fixam a altura; o tamanho nosso (40 e 52, com letra de 13) fica no meio dos deles. No tablet a coluna de texto mantém a largura do computador e a tabela rola de lado, que já é a regra (P8).

## Onde aparece

Computador: T03-00 a T03-09, T04-07, T04-10, T04-14, T13-00, T13-01, T13-05 a T13-08 · folhas 01 (Medidas), 06 (V11) e 10 (Altura das linhas). No tablet vale por regra, sem quadro novo
