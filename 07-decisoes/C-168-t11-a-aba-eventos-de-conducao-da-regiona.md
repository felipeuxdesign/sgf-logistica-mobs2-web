# C-168 · A aba Eventos de condução, da regional ao motorista, num período comparado com o anterior

Seção: Indicadores operacionais (folha 13; quadros T11-05 a T11-08)

## Contexto

A spec descreve os Indicadores só com o conteúdo da Operação, num dia. Não tem eventos de condução, regional nem EPK. Rodada de 20/11/2026 (canvas v472).

## Decisão

Os Indicadores ganham a aba Eventos de condução: num período (até 31 dias), o total de eventos e o EPK geral, um indicador por tipo (velocidade, aceleração brusca, frenagem brusca e o que mais o mock tem), a tabela por regional, os rankings de UOs e de motoristas e a tabela de veículos, cuja linha abre os eventos dele, um a um, com o atalho pro Replay naquele instante (R8, R11). Cada número se compara com o período anterior do mesmo tamanho, e a variação tem sentido, não sinal: em evento de condução, cair é bom, então a seta diz se subiu ou desceu e a cor diz se isso é bom ou ruim (R9). As tabelas não paginam: mostram o recorte inteiro, e a página rola (R12). A regional e a base do EPK estão em aberto, com o marcador âmbar no canvas; até fechar, a regional agrupa UOs e o EPK conta os eventos a cada 100 km rodados (R10).

## Por quê

O gestor compara UOs de tamanhos diferentes, e o número cru favorece a UO pequena: o EPK por 100 km normaliza. Comparar com o período anterior diz se a frota está melhorando, que é a pergunta da gestão.

## Onde aparece

T11-05 a T11-08 · T12-10 · T04-12
