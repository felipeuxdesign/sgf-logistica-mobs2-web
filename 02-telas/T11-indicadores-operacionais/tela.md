# T11 · Indicadores operacionais

Como o dia está indo e como se dirige, em duas abas. Na Operação, a eficiência do dia por turno e por rota: enquanto o dia corre o número é parcial, entra só o que já deveria ter acontecido, e fecha às 23:59. Nos Eventos de condução, que entraram na rodada de 20/11, a velocidade, a aceleração brusca e a frenagem brusca de um período, da regional ao funcionário, com o EPK, que compara UOs de tamanhos diferentes; a linha do veículo abre os eventos dele, um a um, e o mesmo recorte vira o PDF que chega por e-mail.

Menu: Monitoramento · Quadros: 11 no computador, 9 no tablet e 9 no celular · Tipo: consulta (caminho é a ordem do fluxo; consulta fica fora da sequência)

## Elemento-assinatura

Eficiência: entregas no prazo sobre as que já deveriam ter acontecido, no dia, por turno e por rota, com a mesma régua de 60 e 85 (folha 13). Nos Eventos de condução, o EPK: eventos a cada 100 km rodados, que põe UOs de tamanhos diferentes na mesma régua.

## Chrome

Casca da 04 · barra da 16, abrindo com a UC (C-144), sem busca, e que muda com a aba: na Operação, UC, UO, Data, Rota e Modelo do ativo, e `Atualiza em 30 s` à direita; nos Eventos de condução, UC, UO, Período e Mais filtros, e Enviar por e-mail e Exportar à direita (no tablet e no celular, os dois vão pro ⋯). Todo chip preenchido tem o X, inclusive a UC, a data e o período (C-155); sem UC ou sem data, a aba pede o que falta no lugar do conteúdo, e a barra e as abas ficam (C-156) · as abas Operação e Eventos de condução embaixo da barra, da 08.

Na Operação: o aviso de parcial da 09, com o X e o Como é calculado num popover preso no link · os cinco números da 10, com a variação contra a quinta passada · os quatro cartões de turno e a Eficiência por rota da 13, do pior pro melhor, com o botão que inverte · Não-entregas por motivo, a lista de barras da 10 · a tabela por rota da 10, agrupada por UO, com linha de 52 (C-212) e o cabeçalho Eficiência ordenado.

Nos Eventos de condução: o aviso de informação da 09 (`Da visão geral ao detalhe`), sem X · os cinco números da 10 (Eventos no período, EPK geral e um por tipo), com a variação contra o período anterior e o EPK · a tabela por regional, o ranking de UOs (a lista de barras da 10, com o EPK ao lado), o de funcionários (lista de leitura da 10, com os tipos na linha de baixo) e a tabela de veículos, da 10, com linha de 52 · o modal dos eventos do veículo, da 09, de 880 no quadro, com um número por tipo e a tabela dos eventos, de linha de 40.

As tabelas dos indicadores não paginam: mostram o recorte inteiro, sem rodapé (R12, C-154). A página rola com a topbar, a barra e as abas presas, a barra de rolagem na borda da janela e o conteúdo a pelo menos 4 do trilho; com um modal aberto, a página de trás não rola, e o corpo do modal rola por dentro (R5, C-211 e C-216).

## Semente

Com que dado a tela abre no protótipo:

Quinta 17/09 às 11:20, a UC Operação Belo Horizonte e a UO vazia, na aba Operação: 4 rotas e 63 entregas no dia, 35 já deveriam ter acontecido; a R-031 é da tarde e sai às 12:00. A aba Eventos de condução abre em 17/08 a 16/09/2026, com a UC inteira e os três tipos: 1.080 eventos em 86.705 km, EPK 1,25 (`indicadores.json`, `eventos_de_conducao`).

## Regras

As regras do card da tela, na ordem do canvas. Elas são a norma do comportamento; `estados.md` diz como cada uma aparece nos quadros.

**R1 · Enquanto o dia corre, o número é parcial.** Só entra o que já deveria ter acontecido até a hora, e o dia fecha às 23:59. A tela atualiza a cada 30 segundos.

**R2 · Eficiência é entrega no prazo sobre a que já venceu.** A conta vale no dia, por turno e por rota, sempre com a mesma régua de 60 e 85 por cento.

**R3 · Como é calculado mostra a conta de cada número.** Abre no aviso de parcial com eficiência, realizadas, saída pontual, km ocioso e turno, e a régua embaixo, para ninguém ler parcial como dia fechado.

**R4 · A tabela por rota vai da pior para a melhor.** Dentro de cada UO, a ordem é a do gráfico, e o cabeçalho Eficiência inverte. Rota ainda sem número vai para o fim do grupo, e a linha abre a viagem em Gestão de viagens.

**R5 · A página rola com a topbar e a barra fixas.** A topbar, a barra e as abas ficam no lugar enquanto a página rola até a tabela por rota, e a barra de rolagem aparece na borda da janela. Com um modal aberto, a página de trás não rola.

**R6 · Antes da primeira entrega vencer, o número vira traço.** O desenho fica, a rota lê como não iniciada e o gráfico de motivos diz que não tem nenhum. O aviso diz por quê.

**R7 · Carregando, só o dado vira esqueleto.** Os rótulos, os turnos e os títulos ficam; os números, as barras e as linhas viram esqueleto no formato deles. O aviso e cada gráfico carregam como um bloco do tamanho deles.

**R8 · Eventos de condução vai da regional ao funcionário.** A aba traz o total de eventos e o EPK geral, um indicador por tipo, a tabela por regional, os rankings de UOs e de funcionários e a tabela de veículos. A linha do veículo abre os eventos dele.

**R9 · A variação tem sentido, não sinal.** Em evento de condução, cair é bom. A seta diz se o número subiu ou desceu, e a cor diz se isso é bom ou ruim, sempre contra o período anterior do mesmo tamanho.

**R10 · O EPK compara UOs de tamanhos diferentes.** EPK é a quantidade de eventos a cada 100 km rodados. A regional como agrupamento de UOs e a base por 100 km aparecem marcadas a confirmar na própria tela.

**R11 · O detalhe do veículo leva ao Replay.** Cada evento traz a hora, o tipo, o local, a velocidade e o limite da via, com o atalho para o Replay naquele instante. Enviar por e-mail cria a assinatura em Parâmetros.

**R12 · Sem UC ou sem data, a aba pede o que falta.** O X esvazia o chip. As abas ficam e o conteúdo da aba dá lugar ao pedido, com o botão de escolher; sem UC, a UO bloqueia. As tabelas dos indicadores não paginam: mostram o recorte inteiro, e a página rola (10).

**O que está em aberto (R10).** A regional e a base do EPK ainda não fecharam. No canvas, as duas têm o marcador âmbar: a pílula `A confirmar · regional` ao lado do Por regional, `A confirmar · base do EPK` embaixo do EPK geral, e o bloco `Decisão a confirmar` no fim da aba. O marcador é nota do desenho e não entra no app (lei P9): a tela mostra o que vale até decidir, sem marcador. Até fechar, a regional é um agrupamento de UOs, e o EPK conta os eventos a cada 100 km rodados. A dica das pílulas, no canvas, diz o resto da conversa: a regional é o agrupamento de UOs acima da UO, que vira campo no cadastro de UO (e, até lá, a UC faria as vezes dela), e a base de 100 km normaliza UOs de tamanhos diferentes, mas alguns contratos usam o EPK por km. Vale o que o bloco diz, e o que o quadro mostra: três regionais agrupando as UOs. A pendência mora em `08-handoff/pendencias-do-desenho.md`.

## Quadros

A referência oficial de cada tela, momento e estado, no tamanho do aparelho. O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador. Os estados do filtro que falta só têm quadro no computador e valem pela regra nos outros aparelhos.

| Referência | Tipo | O quê | Desktop | Tablet | Celular |
|---|---|---|---|---|---|
| T11-00 | tela | o dia em parcial | [png](quadros/desktop/png/00-tela-o-dia-em-parcial.png) · [html](quadros/desktop/html/00-tela-o-dia-em-parcial.html) | [png](quadros/tablet/png/00-tela-o-dia-em-parcial.png) · [html](quadros/tablet/html/00-tela-o-dia-em-parcial.html) | [png](quadros/celular/png/00-tela-o-dia-em-parcial.png) · [html](quadros/celular/html/00-tela-o-dia-em-parcial.html) |
| T11-01 | momento | rolado até a tabela por rota | [png](quadros/desktop/png/01-momento-rolado-ate-a-tabela-por-rota.png) · [html](quadros/desktop/html/01-momento-rolado-ate-a-tabela-por-rota.html) | [png](quadros/tablet/png/01-momento-rolado-ate-a-tabela-por-rota.png) · [html](quadros/tablet/html/01-momento-rolado-ate-a-tabela-por-rota.html) | [png](quadros/celular/png/01-momento-rolado-ate-a-tabela-por-rota.png) · [html](quadros/celular/html/01-momento-rolado-ate-a-tabela-por-rota.html) |
| T11-02 | momento | como é calculado | [png](quadros/desktop/png/02-momento-como-e-calculado.png) · [html](quadros/desktop/html/02-momento-como-e-calculado.html) | [png](quadros/tablet/png/02-momento-como-e-calculado.png) · [html](quadros/tablet/html/02-momento-como-e-calculado.html) | [png](quadros/celular/png/02-momento-como-e-calculado.png) · [html](quadros/celular/html/02-momento-como-e-calculado.html) |
| T11-03 | estado | o dia antes da primeira entrega | [png](quadros/desktop/png/03-estado-o-dia-antes-da-primeira-entrega.png) · [html](quadros/desktop/html/03-estado-o-dia-antes-da-primeira-entrega.html) | [png](quadros/tablet/png/03-estado-o-dia-antes-da-primeira-entrega.png) · [html](quadros/tablet/html/03-estado-o-dia-antes-da-primeira-entrega.html) | [png](quadros/celular/png/03-estado-o-dia-antes-da-primeira-entrega.png) · [html](quadros/celular/html/03-estado-o-dia-antes-da-primeira-entrega.html) |
| T11-04 | estado | carregando | [png](quadros/desktop/png/04-estado-carregando.png) · [html](quadros/desktop/html/04-estado-carregando.html) | [png](quadros/tablet/png/04-estado-carregando.png) · [html](quadros/tablet/html/04-estado-carregando.html) | [png](quadros/celular/png/04-estado-carregando.png) · [html](quadros/celular/html/04-estado-carregando.html) |
| T11-05 | tela | Eventos de condução: da regional à UO | [png](quadros/desktop/png/05-tela-eventos-de-conducao-da-regional-a-uo.png) · [html](quadros/desktop/html/05-tela-eventos-de-conducao-da-regional-a-uo.html) | [png](quadros/tablet/png/05-tela-eventos-de-conducao-da-regional-a-uo.png) · [html](quadros/tablet/html/05-tela-eventos-de-conducao-da-regional-a-uo.html) | [png](quadros/celular/png/05-tela-eventos-de-conducao-da-regional-a-uo.png) · [html](quadros/celular/html/05-tela-eventos-de-conducao-da-regional-a-uo.html) |
| T11-06 | momento | rolado até os funcionários e os veículos | [png](quadros/desktop/png/06-momento-rolado-ate-os-funcionários-e-os-veiculos.png) · [html](quadros/desktop/html/06-momento-rolado-ate-os-funcionários-e-os-veiculos.html) | [png](quadros/tablet/png/06-momento-rolado-ate-os-funcionários-e-os-veiculos.png) · [html](quadros/tablet/html/06-momento-rolado-ate-os-funcionários-e-os-veiculos.html) | [png](quadros/celular/png/06-momento-rolado-ate-os-funcionários-e-os-veiculos.png) · [html](quadros/celular/html/06-momento-rolado-ate-os-funcionários-e-os-veiculos.html) |
| T11-07 | momento | os eventos do veículo, um a um | [png](quadros/desktop/png/07-momento-os-eventos-do-veiculo-um-a-um.png) · [html](quadros/desktop/html/07-momento-os-eventos-do-veiculo-um-a-um.html) | [png](quadros/tablet/png/07-momento-os-eventos-do-veiculo-um-a-um.png) · [html](quadros/tablet/html/07-momento-os-eventos-do-veiculo-um-a-um.html) | [png](quadros/celular/png/07-momento-os-eventos-do-veiculo-um-a-um.png) · [html](quadros/celular/html/07-momento-os-eventos-do-veiculo-um-a-um.html) |
| T11-08 | estado | Eventos de condução sem evento no recorte | [png](quadros/desktop/png/08-estado-eventos-de-conducao-sem-evento-no-recorte.png) · [html](quadros/desktop/html/08-estado-eventos-de-conducao-sem-evento-no-recorte.html) | [png](quadros/tablet/png/08-estado-eventos-de-conducao-sem-evento-no-recorte.png) · [html](quadros/tablet/html/08-estado-eventos-de-conducao-sem-evento-no-recorte.html) | [png](quadros/celular/png/08-estado-eventos-de-conducao-sem-evento-no-recorte.png) · [html](quadros/celular/html/08-estado-eventos-de-conducao-sem-evento-no-recorte.html) |
| T11-09 | estado | sem UC · a aba pede a UC | [png](quadros/desktop/png/09-estado-sem-uc-a-aba-pede-a-uc.png) · [html](quadros/desktop/html/09-estado-sem-uc-a-aba-pede-a-uc.html) | só no computador (folha 17, seção 5) | só no computador (folha 17, seção 5) |
| T11-10 | estado | sem data · a aba pede o dia | [png](quadros/desktop/png/10-estado-sem-data-a-aba-pede-o-dia.png) · [html](quadros/desktop/html/10-estado-sem-data-a-aba-pede-o-dia.html) | só no computador (folha 17, seção 5) | só no computador (folha 17, seção 5) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o que muda no tablet e no celular, em `responsivo.md`; o movimento, em `animacao.md`; e o que cada controle faz, em `../../09-interacao/telas/T11.md`.
