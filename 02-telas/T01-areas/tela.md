# T01 · Áreas

Onde o ativo precisa ficar e onde ele não pode entrar. Cada área vale pros lotes de ativos associados a ela, com a regra de horário, a tolerância e o envio de alertas do lote. A tela é o mapa com todas as áreas da UC em cima da lista; criar e editar acontecem no assistente de quatro passos e no próprio mapa, que vira ferramenta de desenho, como as de cerca dos sistemas de frota (C-221).

Menu: Planejamento · Quadros: 11 no computador, 8 no tablet e 8 no celular · Tipo: caminho (caminho é a ordem do fluxo; consulta fica fora da sequência)

## Elemento-assinatura

O mapa com todas as áreas da UC em cima da lista: a mesma área marcada nos dois, e o painel lateral com o detalhe. Cada área leva o rótulo com código e nome na cor do uso: a de operação tracejada, a proibida contínua, o rascunho pontilhado e a vencida neutra e tracejada (folha 12, Áreas no mapa).

## Chrome

Casca da folha 04 (no tablet e no celular, da 05) · a barra da folha 16: `Buscar área` (código, nome e complemento), a UC como primeiro chip, preenchida e com o X (C-144, C-155), UO, Uso e Status, e Nova área à direita; em 1200, Uso e Status vão pro Mais filtros · o mapa da folha 11, nas regras da folha 12 (Áreas no mapa), num cartão de 1168 × 434, com Aproximar, Afastar e Centralizar em cima à direita; o cartão tem contexto próprio de empilhamento, então a borda dele fica por baixo do véu do modal e do painel (C-217) · a tabela da folha 10, agrupada por UO enquanto a UO está vazia, com a caixa na primeira coluna, o cabeçalho Área ordenado e a coluna da ação com 56, o ⋯ a 16 da borda, com ou sem barra (C-214) · o painel lateral de 400 da folha 09, que empurra a lista · o modal grande (lg, 1040) do assistente, com as etapas da folha 08 e as peças da Nova área da folha 15 · a ferramenta de desenho da área, inteira em `../../09-interacao/desenho-de-areas.md` (C-221, P-19).

A lista não pagina: é lista presa no mapa (C-154, regra 8). Com mais áreas do que cabem, o mapa fica e só as linhas rolam, dentro do cartão: o cabeçalho e a linha do grupo ficam presos e a barra de rolagem da folha 08 entra embaixo do cabeçalho, com o conteúdo a pelo menos 4 do trilho (C-211, C-214, C-216). No tablet e no celular, a barra é a do sistema.

## Semente

Com que dado a tela abre no protótipo:

UC preenchida e UO vazia: as 6 áreas da UC no mapa e na lista, agrupadas por UO (CD Barreiro com 2, CD Contagem com 4). A-01 · Hipercentro BH é a do herói, proibida, com a R-014 passando por perto. Os casos de volume T01-09 e T01-10 somam as 12 áreas do caso `uc-com-18-areas` de `04-dados/mock/volume.json`.

## Regras

As regras do card da tela, na ordem do canvas, com o título e o texto do card.

**R1 · A área tem só dois usos.** Operação alerta quando o ativo sai, e proibida, quando ele entra. A área vale para os lotes associados, cada um com horário, tolerância e envio. Não há área operacional: a rota parte da UO de saída.

**R2 · A área se marca no mapa e na lista ao mesmo tempo.** Clicar numa área, na lista ou no mapa, marca ela nos dois e abre o painel lateral, que empurra a lista. A tabela agrupa por UO enquanto a UO está vazia.

**R3 · Ver registros abre Registros de áreas já filtrado.** A área vem no filtro, com o X, e o período de ontem e hoje.

**R4 · Nova área é um assistente de quatro passos.** Desenho no mapa, ativos e regra por lote, envio de alertas e revisão, com Editar em cada cartão. No passo 1, Continuar só libera com a forma fechada.

**R5 · Importar KML troca o desenho por um polígono.** O arquivo precisa ter um polígono só: ele entra no lugar do desenho, com as alças para ajustar antes de continuar. Arquivo sem polígono, ou com mais de um, é recusado e diz o que falta.

**R6 · Destinatário é pessoa, uma a uma, com opt-in automático.** Ao ser incluída, a pessoa recebe o pedido de opt-in no WhatsApp e, até aceitar, o alerta vai por e-mail. Conta sem WhatsApp ativado mostra o canal apagado, com o porquê, e envia por e-mail.

**R7 · Só a forma da área cria versão nova.** Editar área abre o assistente já na revisão; lote e envio salvam sem versão nova. A forma se edita no mapa, com Desfazer e Salvar forma, e cria a versão seguinte; os registros antigos ficam na anterior.

**R8 · A lista rola dentro do cartão, e o mapa fica.** Com mais áreas do que cabem, só as linhas rolam: o cabeçalho e a linha do grupo ficam presos, e a barra aparece dentro do cartão. Marcar no mapa uma área fora da vista rola a lista até ela. A lista não pagina (10).

**R9 · UC sem área mostra o vazio com Nova área.** O mapa fica sem desenho e a lista mostra o vazio com o botão Nova área. A barra fica igual e não aparece Limpar filtros, porque não há filtro a limpar.

**R10 · Sem UC, o mapa fica sem desenho e a lista pede a UC.** O X da UC esvazia o chip. A UO bloqueia, o Nova área apaga dizendo o que falta, e a lista mostra o pedido, com o Escolher a UC (16).

## Quadros

A referência oficial de cada tela, momento e estado, no tamanho do aparelho. O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador. No celular, os momentos de criar e editar são o quadro do aviso, que guarda o lugar na ordem (folha 17, seção 4).

| Referência | Tipo | O quê | Desktop | Tablet | Celular |
|---|---|---|---|---|---|
| T01-00 | tela | todas as áreas da UC, no mapa e na lista | [png](quadros/desktop/png/00-tela-todas-as-areas-da-uc-no-mapa-e-na-lista.png) · [html](quadros/desktop/html/00-tela-todas-as-areas-da-uc-no-mapa-e-na-lista.html) | [png](quadros/tablet/png/00-tela-todas-as-areas-da-uc-no-mapa-e-na-lista.png) · [html](quadros/tablet/html/00-tela-todas-as-areas-da-uc-no-mapa-e-na-lista.html) | [png](quadros/celular/png/00-tela-todas-as-areas-da-uc-no-mapa-e-na-lista.png) · [html](quadros/celular/html/00-tela-todas-as-areas-da-uc-no-mapa-e-na-lista.html) |
| T01-01 | momento | A-01 no painel lateral | [png](quadros/desktop/png/01-momento-a-01-no-painel-lateral.png) · [html](quadros/desktop/html/01-momento-a-01-no-painel-lateral.html) | [png](quadros/tablet/png/01-momento-a-01-no-painel-lateral.png) · [html](quadros/tablet/html/01-momento-a-01-no-painel-lateral.html) | [png](quadros/celular/png/01-momento-a-01-no-painel-lateral.png) · [html](quadros/celular/html/01-momento-a-01-no-painel-lateral.html) |
| T01-02 | momento | Nova área · passo 1, desenhando | [png](quadros/desktop/png/02-momento-nova-area-passo-1-desenhando.png) · [html](quadros/desktop/html/02-momento-nova-area-passo-1-desenhando.html) | [png](quadros/tablet/png/02-momento-nova-area-passo-1-desenhando.png) · [html](quadros/tablet/html/02-momento-nova-area-passo-1-desenhando.html) | [png](quadros/celular/png/02-momento-nova-area-passo-1-desenhando.png) · [html](quadros/celular/html/02-momento-nova-area-passo-1-desenhando.html) |
| T01-03 | momento | Nova área · passo 2, ativos e regras | [png](quadros/desktop/png/03-momento-nova-area-passo-2-ativos-e-regras.png) · [html](quadros/desktop/html/03-momento-nova-area-passo-2-ativos-e-regras.html) | [png](quadros/tablet/png/03-momento-nova-area-passo-2-ativos-e-regras.png) · [html](quadros/tablet/html/03-momento-nova-area-passo-2-ativos-e-regras.html) | [png](quadros/celular/png/03-momento-nova-area-passo-2-ativos-e-regras.png) · [html](quadros/celular/html/03-momento-nova-area-passo-2-ativos-e-regras.html) |
| T01-04 | momento | Nova área · passo 3, envio de alertas | [png](quadros/desktop/png/04-momento-nova-area-passo-3-envio-de-alertas.png) · [html](quadros/desktop/html/04-momento-nova-area-passo-3-envio-de-alertas.html) | [png](quadros/tablet/png/04-momento-nova-area-passo-3-envio-de-alertas.png) · [html](quadros/tablet/html/04-momento-nova-area-passo-3-envio-de-alertas.html) | [png](quadros/celular/png/04-momento-nova-area-passo-3-envio-de-alertas.png) · [html](quadros/celular/html/04-momento-nova-area-passo-3-envio-de-alertas.html) |
| T01-05 | momento | Nova área · passo 4, revisão | [png](quadros/desktop/png/05-momento-nova-area-passo-4-revisao.png) · [html](quadros/desktop/html/05-momento-nova-area-passo-4-revisao.html) | [png](quadros/tablet/png/05-momento-nova-area-passo-4-revisao.png) · [html](quadros/tablet/html/05-momento-nova-area-passo-4-revisao.html) | [png](quadros/celular/png/05-momento-nova-area-passo-4-revisao.png) · [html](quadros/celular/html/05-momento-nova-area-passo-4-revisao.html) |
| T01-06 | momento | A-01 · editando a forma no mapa | [png](quadros/desktop/png/06-momento-a-01-editando-a-forma-no-mapa.png) · [html](quadros/desktop/html/06-momento-a-01-editando-a-forma-no-mapa.html) | [png](quadros/tablet/png/06-momento-a-01-editando-a-forma-no-mapa.png) · [html](quadros/tablet/html/06-momento-a-01-editando-a-forma-no-mapa.html) | [png](quadros/celular/png/06-momento-a-01-editando-a-forma-no-mapa.png) · [html](quadros/celular/html/06-momento-a-01-editando-a-forma-no-mapa.html) |
| T01-07 | estado | nenhuma área na UC | [png](quadros/desktop/png/07-estado-nenhuma-area-na-uc.png) · [html](quadros/desktop/html/07-estado-nenhuma-area-na-uc.html) | [png](quadros/tablet/png/07-estado-nenhuma-area-na-uc.png) · [html](quadros/tablet/html/07-estado-nenhuma-area-na-uc.html) | [png](quadros/celular/png/07-estado-nenhuma-area-na-uc.png) · [html](quadros/celular/html/07-estado-nenhuma-area-na-uc.html) |
| T01-08 | estado | sem UC · o mapa sem desenho e a lista pede a UC | [png](quadros/desktop/png/08-estado-sem-uc-o-mapa-sem-desenho-e-a-lista-pede-a-uc.png) · [html](quadros/desktop/html/08-estado-sem-uc-o-mapa-sem-desenho-e-a-lista-pede-a-uc.html) | só no computador (folha 17, seção 5) | só no computador (folha 17, seção 5) |
| T01-09 | estado | 18 áreas na UC · a lista rola dentro do cartão dela, e o mapa fica | [png](quadros/desktop/png/09-estado-18-areas-na-uc-a-lista-rola-dentro-do-cartao-dela-e-o-mapa-fica.png) · [html](quadros/desktop/html/09-estado-18-areas-na-uc-a-lista-rola-dentro-do-cartao-dela-e-o-mapa-fica.html) | só no computador (caso de volume) | só no computador (caso de volume) |
| T01-10 | estado | 18 áreas na UC · a lista rolada até o fim, o cabeçalho e a linha do grupo presos | [png](quadros/desktop/png/10-estado-18-areas-na-uc-a-lista-rolada-ate-o-fim-o-cabecalho-e-a-linha-do-grupo-presos.png) · [html](quadros/desktop/html/10-estado-18-areas-na-uc-a-lista-rolada-ate-o-fim-o-cabecalho-e-a-linha-do-grupo-presos.html) | só no computador (caso de volume) | só no computador (caso de volume) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o que muda no tablet e no celular, em `responsivo.md`; o movimento, em `animacao.md`; cada controle e o que ele faz, em `../../09-interacao/telas/T01.md`.
