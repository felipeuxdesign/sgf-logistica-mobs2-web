Os 89 ícones Lucide que o código importa, do `lucide-react@0.460.0`, cada um com o que ele quer dizer no produto. Todos são de uma tinta só, em `currentColor`, com traço 1,75: a cor vem do papel de quem usa o ícone.

## Como usar

- **Use a peça `Icone`, não o SVG.** No código é `<Icone de={NomeDoLucide} />` (`src/ds/Icone.jsx`); no artefato, `React.createElement(M2.Icone, { de: M2.Icones.Search })`. Os arquivos deste grupo são a referência visual e o material pra quem não usa React; quem usa React usa o pacote `lucide-react@0.460.0`, exatamente essa versão.
- **A peça já faz o certo:** traço `strokeWidth={1.75}`, `aria-hidden="true"` e `focusable="false"` (`Icone.jsx`, linha 10). O ícone nunca é o nome de nada: quem dá o nome é o texto do botão, ou o `aria-label` do botão só com ícone.
- **Dois tamanhos, pela classe.** `t={16}` (o padrão) dá a classe `.i16`, de 16 px: botão, campo, sidebar, tabela, controle do mapa, aviso, estado. `t={14}` dá `.i14`, de 14 px: chip, etiqueta, item de lista, seta de ordenar, ícone de ajuda no cabeçalho, mensagem de erro do campo. As duas classes estão em `src/ds/pecas.css` (linhas 15 e 16): `fill: none`, `stroke: currentColor`, `stroke-width: 1.75`, ponta e junção redondas.
- **Outro tamanho, só com `tamanho`.** A peça é `Icone({ de, t = 16, tamanho, className, style, ...resto })`: `t={14}` dá a classe `.i14`, qualquer outro `t` dá `.i16`, e `tamanho` (ou um `t` que não seja 14 nem 16) põe a largura, a altura e a base do `flex` em px por `style`. O código pede 20 no celular: o menu e o voltar da topbar (`Casca.jsx` linha 149, `T08.jsx` linha 91, `PainelDaArea.jsx` linha 142), o `⋯` da barra e do cartão (`Filtros.jsx` linha 197, `T08.jsx` linha 417), o X da folha (`T05-ao-vivo/pecas/Folha.jsx` linha 70) e os itens do menu em folha de baixo (`T08-gestao-de-viagens/pecas/Menu.jsx` linha 126, `T11-indicadores-operacionais/pecas.jsx` linha 76). Pede 24 no aviso grande de "fica no computador" (`T01-areas/pecas/Celular.jsx`, `T02.jsx`, `T03.jsx`, `T07.jsx`). O chip Filtros do celular leva o 14 com `tamanho={16}` (`src/ds/Filtros.jsx`, linha 320). Nenhum outro tamanho na interface.
- **Exceções que o CSS já faz, não repita à mão:** dentro da etiqueta (`.tgx`) o `.i14` desenha com 12 px (`pecas.css`, linha 274); o tique da caixa de seleção (`.ck`), do passo feito do assistente (`.stx.dn i`) e da linha da revisão (`.zrh i`) tem 12 px e traço 2,5 (`pecas.css`, linhas 202, 267 e 632); o ícone da área de soltar arquivo (`.dz`) tem 20 px (`pecas.css`, linha 190). A caixa da lista presa nos campos Ativo e Rota do Replay (`ListaPresa`) passa `strokeWidth: 3` no tique, por `style` (`T06-replay/pecas/Campos.jsx`, linha 111). No mapa das Violações, o pino do alerta desenha o ícone do tipo de alerta com 13 px, traço 2,4, em `--primary-foreground` dentro da gota (`T09-violacoes-e-ocorrencias/pecas/MapaDoEpisodio.jsx`, linhas 95 a 102).
- **A cor é a do papel, nunca a do ícone.** `--muted-foreground` no repouso (botão secundário, chip, item de menu, campo); `--foreground` com o mouse em cima e na ação; `--primary` no ativo e no escolhido (`.lb .li.sel .i16`, o chip com valor); `--subtle-foreground` no desligado (`.bt.ds .i16`, `.mi.ds .i16`, `.in.ds .i16`); a cor do status só no sinal do próprio status (o `.bn.inf > .i16` em `--info`, o `.bn.dst > .i16` em `--destructive`); `--area-operacao` e `--destructive` no ícone do uso da área.
- **O spinner é o `LoaderCircle`** com a classe `spin` (que só gira dentro do `.bt`, `pecas.css` linha 123) ou `spinner` (que gira em qualquer lugar, `src/ds/app.css` linha 151; o código usa as duas dentro do botão): gira em `--dur-spin` (800 ms), linear, e é o único que gira (lei M6), inclusive com reduzir movimento (M9). No Ao vivo, o `Carregando posições` gira o `RefreshCw` com a classe `spinner`, em `--primary` (`T05-ao-vivo/T05.jsx` linha 561). Na etiqueta `Reenviando` o `LoaderCircle` fica parado.
- **Nunca:** emoji; ícone preenchido; ícone de outra biblioteca; botão só com ícone sem `aria-label` e sem dica (`useDica`); o mesmo ícone pra dois conceitos (lei V9).

## Navegação

Os 13 itens da sidebar (`src/telas/registro.js`), na ordem do menu, em quatro grupos: Planejamento (Áreas, Rotas, Programação do dia, Parâmetros), Monitoramento (Ao vivo, Replay, Controle de passagem, Gestão de viagens, Violações e ocorrências, Registros de áreas, Indicadores operacionais), Análise (Relatórios) e Configurações (Log). Cada ícone volta, com o mesmo sentido, onde a tela é chamada de outra.

| Arquivo | No código | O que quer dizer no produto | Onde aparece |
|---|---|---|---|
| `map.svg` | `Map` | Áreas (T01); o vazio Nenhuma área cadastrada (importado como `IconeMapa`) | `telas/registro.js`, `T01-areas/pecas/Estados.jsx` linha 10; o pedido da UC das Áreas usa `ListFilter`, não este |
| `route.svg` | `Route` | Rotas (T02); o vazio Nenhuma rota cadastrada; o botão Roteirizar e o título Roteirização (importado como `IconeRota`); no Replay, o cartão Adicionar rota | `telas/registro.js`, `T02-rotas/T02.jsx`, `T02-rotas/Roteirizacao.jsx`, `T02-rotas/Sequencia.jsx`, `T06-replay/pecas/Painel.jsx` |
| `calendar-clock.svg` | `CalendarClock` | Programação do dia (T03); o estado da Programação; a ação Abrir a Programação do dia, no vazio da Gestão de viagens | `telas/registro.js`, `T03.jsx`, `T08.jsx` |
| `sliders-horizontal.svg` | `SlidersHorizontal` | Parâmetros (T04) | `telas/registro.js` |
| `radio.svg` | `Radio` | Ao vivo (T05) | `telas/registro.js` |
| `history.svg` | `History` | Replay (T06) e Abrir no Replay, de qualquer tela (a passagem, as Violações, os Registros de áreas, as Tripulações, os Indicadores, o menu da rota; no cartão do Ao vivo o botão diz só `Replay`); o título Execução da rota na Gestão de viagens; e o botão Histórico do envio de relatórios, nos Parâmetros | `telas/registro.js`, `T02`, `T04-parametros/abas.jsx`, `T05`, `T07`, `T08`, `T09`, `T10`, `T11` |
| `milestone.svg` | `Milestone` | Controle de passagem (T07); o cabeçalho Ponto de controle da consulta; o relatório Passagem no local | `telas/registro.js`, `T07-controle-de-passagem/Consulta.jsx`, `T12-relatorios/dados.js` |
| `truck.svg` | `Truck` | Gestão de viagens (T08); Ver viagem, no menu da escala; o ativo no painel do Replay (Adicionar ativo, Ativos selecionados, Editar período); o vazio Nenhuma viagem | `telas/registro.js`, `T03.jsx`, `T06-replay/pecas/Painel.jsx`, `T08.jsx` |
| `triangle-alert.svg` | `TriangleAlert` | Violações e ocorrências (T09) | `telas/registro.js` |
| `map-pinned.svg` | `MapPinned` | Registros de áreas (T10); Ver registros, no menu e no painel da área; o vazio dos registros; o relatório Registros de áreas | `telas/registro.js`, `T01-areas/pecas`, `T10.jsx`, `T12-relatorios/dados.js` |
| `layout-dashboard.svg` | `LayoutDashboard` | Indicadores operacionais (T11) | `telas/registro.js` |
| `file-chart-column.svg` | `FileChartColumn` | Relatórios (T12) | `telas/registro.js` |
| `scroll-text.svg` | `ScrollText` | Log (T13); o relatório Log de alterações | `telas/registro.js`, `T12-relatorios/dados.js` |

## A casca

| Arquivo | No código | O que quer dizer no produto | Onde aparece |
|---|---|---|---|
| `menu.svg` | `Menu` | Abrir menu (a gaveta, abaixo de 1200), com 20 px | `casca/Casca.jsx` |
| `chevrons-up-down.svg` | `ChevronsUpDown` | Trocar a empresa (o seletor embaixo da logo), com 14 px | `casca/Casca.jsx` |
| `chevron-up.svg` | `ChevronUp` | O menu da conta, que abre pra cima; a Legenda do Ao vivo, que abre pra cima (a seta fica pra cima sempre); e a seta do que está aberto (Camadas, a lista de um campo de escolha aberta) | `casca/Casca.jsx`, `mapa/ControlesDoMapa.jsx`, `T02`, `T03`, `T05`, `T07`, `T12` |
| `moon.svg` | `Moon` | Tema escuro, no menu da conta | `casca/Casca.jsx` |
| `sun.svg` | `Sun` | Tema claro, no menu da conta | `casca/Casca.jsx` |
| `log-out.svg` | `LogOut` | Sair da conta | `casca/Casca.jsx` |

## Ações

| Arquivo | No código | O que quer dizer no produto | Onde aparece |
|---|---|---|---|
| `search.svg` | `Search` | Buscar: o campo de busca da barra, da lista de escolha e dos painéis; e o botão Aplicar da consulta de passagem | `ds/Filtros.jsx`, `ds/Lista.jsx`, `T01`, `T04`, `T05`, `T06`, `T07` |
| `list-filter.svg` | `ListFilter` | Filtrar: o Mais filtros, o Filtros do celular e o pedido Escolha a unidade de controle | `ds/Filtros.jsx`, `ds/Estados.jsx`, `T01-areas/pecas/Estados.jsx`, `T07` |
| `plus.svg` | `Plus` | Adicionar e criar (Nova área, Nova rota, Escala avulsa, Nova linha, Novo motivo, Nova janela, Nova assinatura, Nova lista, Adicionar destinatário, Adicionar pessoa, Incluir local no mapa, Salvar favorito); o mais do stepper (e o +50 do raio na consulta de passagem); e Aproximar, no zoom do mapa (`ZoomDoMapa`) | `ds/Campos.jsx`, `mapa/ControlesDoMapa.jsx`, `T01`, `T02`, `T03`, `T04`, `T06`, `T07` |
| `minus.svg` | `Minus` | O menos do stepper (e o -50 do raio na consulta de passagem); a caixa marcada pela metade; e Afastar, no zoom do mapa (`ZoomDoMapa`) | `ds/Campos.jsx`, `ds/Lista.jsx`, `mapa/ControlesDoMapa.jsx`, `T01`, `T04`, `T07` |
| `pencil.svg` | `Pencil` | Editar (área, lote, destinatário, escala, linha, janela, lista, assinatura, período no Replay, local); e Corrigir km, no menu da viagem | `T01`, `T02`, `T03`, `T04`, `T06`, `T07`, `T08-gestao-de-viagens/pecas/Menu.jsx` |
| `trash-2.svg` | `Trash2` | Excluir e remover (lote, destinatário, lista, assinatura, pessoa, local salvo); e Inativar, no menu da rota | `T01`, `T02-rotas/T02.jsx`, `T04`, `T07` |
| `circle-off.svg` | `CircleOff` | Inativar, no menu da área | `T01-areas/pecas/MenuDaArea.jsx` |
| `power.svg` | `Power` | Ativar, no menu da área | `T01-areas/pecas/MenuDaArea.jsx` |
| `rotate-ccw.svg` | `RotateCcw` | Ativar, no menu da rota inativa | `T02-rotas/T02.jsx` |
| `ticket-x.svg` | `TicketX` | Cancelar viagem | `T08-gestao-de-viagens/pecas/Menu.jsx` |
| `copy.svg` | `Copy` | Duplicar a rota | `T02-rotas/T02.jsx` |
| `download.svg` | `Download` | Exportar, Baixar modelo, Baixar foto, Exportar sequência | `T02`, `T03`, `T04`, `T07`, `T08`, `T11`, `T12`, `T13` |
| `upload.svg` | `Upload` | Importar (escalas, locais, a sequência da rota) e a área de soltar a planilha | `T02`, `T03`, `T07` |
| `mail.svg` | `Mail` | Enviar por e-mail; o destinatário que é só endereço; o vazio Nenhum relatório chega sozinho ainda | `T04`, `T07`, `T11` |
| `refresh-cw.svg` | `RefreshCw` | Atualizar: o Atualiza a cada 30 s da barra, Tentar de novo, Reenviar agora; e, girando, o Carregando posições do Ao vivo | `ds/Filtros.jsx`, `T04`, `T05`, `T09`, `T11`, `T12` |
| `ellipsis.svg` | `Ellipsis` | Mais ações: o `⋯` da barra, da linha, do cartão e do menu (20 px no celular) | `ds/Filtros.jsx`, `T01`, `T02`, `T03`, `T04`, `T07`, `T08`, `T11` |
| `x.svg` | `X` | Fechar (modal, painel, folha, cartão, aviso, gaveta) e limpar (o X do chip com valor, do campo e da busca); Tirar do Replay; Excluir o favorito | `casca`, `ds/Camadas.jsx`, `ds/Campos.jsx`, `ds/Filtros.jsx`, `ds/Toast.jsx`, `mapa/CartaoNoMapa.jsx`, telas |
| `eye.svg` | `Eye` | Ocultar o ativo do Replay (o ativo à vista) | `T06-replay/pecas/Painel.jsx` |
| `eye-off.svg` | `EyeOff` | Mostrar o ativo oculto do Replay | `T06-replay/pecas/Painel.jsx` |
| `check.svg` | `Check` | Escolhido (o tique da lista de escolha única, a caixa marcada, a velocidade escolhida); Salvar e Importar, no assistente e no modal; Confirmar a pessoa; o passo feito do assistente | `ds/Campos.jsx`, `ds/Lista.jsx`, `ds/Tabela.jsx`, `mapa/BarraDoPlayer.jsx`, telas |

## Interface

| Arquivo | No código | O que quer dizer no produto | Onde aparece |
|---|---|---|---|
| `chevron-down.svg` | `ChevronDown` | Abrir a lista (o chip vazio, o campo de escolha, a velocidade do player, Camadas fechado); no chip aberto o CSS gira a seta 180 graus e pinta em `--primary` (`.chip.op`, `pecas.css` linha 24); a seta do grupo que recolhe, que gira 90 graus (`.seta-recolhe`) | `ds/Campos.jsx`, `ds/Filtros.jsx`, `mapa`, telas |
| `chevron-left.svg` | `ChevronLeft` | Voltar (o topo do painel da área e da viagem, com 20 px; a folha); Página anterior; Mês anterior; Foto anterior | `ds/Calendario.jsx`, `ds/Camadas.jsx`, `ds/Tabela.jsx`, `T01`, `T08`, `T12` |
| `chevron-right.svg` | `ChevronRight` | Próxima página; Próximo mês; Próxima foto; entrar no relatório, no cartão dos Relatórios | `ds/Calendario.jsx`, `ds/Tabela.jsx`, `T08`, `T12` |
| `arrow-up.svg` | `ArrowUp` | Ordenar: a coluna em ordem crescente (e a seta livre, que aparece com o mouse no cabeçalho que ordena) | `ds/Tabela.jsx`, `T01`, `T03`, `T09`, `T10` |
| `arrow-down.svg` | `ArrowDown` | Ordenar: a coluna em ordem decrescente | `ds/Tabela.jsx`, `T01`, `T03`, `T09`, `T10` |
| `arrow-up-down.svg` | `ArrowUpDown` | Inverter a ordem do ranking (Pior → melhor, Melhor → pior) | `T11-indicadores-operacionais/Operacao.jsx` |
| `grip-vertical.svg` | `GripVertical` | Arrastar pra reordenar a sequência da rota | `T02-rotas/Sequencia.jsx` |
| `calendar.svg` | `Calendar` | Data: o campo de data e o chip de data e de período; o pedido Escolha a data | `ds/Campos.jsx`, `ds/Filtros.jsx`, `ds/Estados.jsx`, `T02`, `T03`, `T04`, `T06`, `T12` |
| `calendar-range.svg` | `CalendarRange` | O pedido Escolha o período | `ds/Estados.jsx` |
| `clock.svg` | `Clock` | Horário: o campo de hora | `ds/Campos.jsx` |
| `lock.svg` | `Lock` | Bloqueado: sem permissão (Sem acesso a esta aba), o dono da aba, o endereço mascarado, a regra que pede administrador | `ds/Estados.jsx`, `T04`, `T07`, `T12` |
| `monitor.svg` | `Monitor` | Fica no computador: o aviso do tablet e do celular de que criar e editar é no computador (24 px no aviso grande do celular) | `T01`, `T02`, `T03`, `T04`, `T07` |
| `star.svg` | `Star` | Favorito, na consulta de passagem | `T07-controle-de-passagem/Consulta.jsx` |
| `file-spreadsheet.svg` | `FileSpreadsheet` | A planilha escolhida no Importar; o relatório Exportação de viagens | `T03`, `T07`, `T12-relatorios/dados.js` |
| `file-text.svg` | `FileText` | O relatório Boletim de viagem | `T12-relatorios/dados.js` |
| `image-off.svg` | `ImageOff` | Nenhuma foto da viagem | `T08-gestao-de-viagens/pecas/Fotos.jsx` |
| `info.svg` | `Info` | Informação: o toast informativo, o aviso de informação (`.bn.inf`) e a ajuda do cabeçalho de coluna, com a explicação na dica | `ds/Toast.jsx`, `T01` a `T12` |
| `building-2.svg` | `Building2` | Empresa. Só está no catálogo `ICONES_DE_ESTADO` (`ds/Estados.jsx` linha 34), que nenhuma tela usa: nada na interface mostra este ícone | `ds/Estados.jsx` |

## Domínio

| Arquivo | No código | O que quer dizer no produto | Onde aparece |
|---|---|---|---|
| `warehouse.svg` | `Warehouse` | UO, saída e retorno: o Painel do CD no mapa do Ao vivo; o relatório Saída e retorno à UO | `T05-ao-vivo/T05.jsx`, `T12-relatorios/dados.js` |
| `map-pin.svg` | `MapPin` | Parada e ponto no mapa: Clique no mapa onde fica o local, a coordenada do local, o relatório Tempo em parada | `T01`, `T02`, `T07`, `T12` |
| `package.svg` | `Package` | Entrega: o relatório Resultado das entregas | `T12-relatorios/dados.js` |
| `users.svg` | `Users` | Tripulação: o vazio Sem ocorrência no recorte das Tripulações; o relatório Controle de tripulações | `T07-controle-de-passagem/Tripulacoes.jsx`, `T12-relatorios/dados.js` |
| `user-check.svg` | `UserCheck` | Funcionário logado no app (em `--success`) | `T05-ao-vivo` |
| `user-x.svg` | `UserX` | Funcionário sem login no app (em `--subtle-foreground`; na legenda, em `--muted-foreground`) | `T05-ao-vivo` |
| `target.svg` | `Target` | Área de operação (em `--area-operacao`); o alerta Saída de área de operação | `T01`, `T09`, `T10` |
| `ban.svg` | `Ban` | Área proibida (em `--destructive`); o alerta Entrada em área proibida; o envio Bloqueado | `T01`, `T04`, `T09`, `T10` |
| `gauge.svg` | `Gauge` | Velocidade e condução: o vazio Nenhum evento de condução no recorte; o relatório Eventos de condução | `T11`, `T12` |
| `ruler.svg` | `Ruler` | Quilometragem: o relatório Quilometragem | `T12-relatorios/dados.js` |
| `navigation.svg` | `Navigation` | Posição do veículo: o relatório Histórico de rastreio | `T12-relatorios/dados.js` |
| `camera.svg` | `Camera` | Foto e evidência: Fotos das entregas, as fotos da parada, Ver foto da fachada | `T08-gestao-de-viagens/pecas` |
| `bell.svg` | `Bell` | Alerta: Ver alerta, no registro de área; o relatório Alertas e tratativas | `T10`, `T12` |
| `octagon-pause.svg` | `OctagonPause` | O alerta Parada não prevista | `T09-violacoes-e-ocorrencias/dados.js` |
| `route-off.svg` | `RouteOff` | O alerta Desvio de rota | `T09-violacoes-e-ocorrencias/dados.js` |
| `clock-alert.svg` | `ClockAlert` | O alerta Operação fora do horário previsto | `T09-violacoes-e-ocorrencias/dados.js` |
| `calendar-x.svg` | `CalendarX` | O alerta Entrega fora da janela | `T09-violacoes-e-ocorrencias/dados.js` |
| `smartphone.svg` | `Smartphone` | O alerta Ocorrência aberta pelo funcionário | `T09-violacoes-e-ocorrencias/dados.js` |

## Mapa e player

| Arquivo | No código | O que quer dizer no produto | Onde aparece |
|---|---|---|---|
| `crosshair.svg` | `Crosshair` | Centralizar: a mira do zoom (`ZoomDoMapa`), em todo mapa que volta pro enquadre | `mapa/ControlesDoMapa.jsx` |
| `layers.svg` | `Layers` | Camadas | `T05`, `T06` |
| `maximize-2.svg` | `Maximize2` | Tela cheia, no mapa do Replay | `T06-replay/pecas/MapaReplay.jsx` |
| `minimize-2.svg` | `Minimize2` | Sair da tela cheia | `T06-replay/pecas/MapaReplay.jsx` |
| `play.svg` | `Play` | Reproduzir | `mapa/BarraDoPlayer.jsx`, `T06` |
| `pause.svg` | `Pause` | Pausar | `mapa/BarraDoPlayer.jsx`, `T06` |
| `square.svg` | `Square` | Parar e voltar ao início | `mapa/BarraDoPlayer.jsx`, `T06` |
| `skip-back.svg` | `SkipBack` | Posicionamento anterior | `mapa/BarraDoPlayer.jsx`, `T06` |
| `skip-forward.svg` | `SkipForward` | Próximo posicionamento | `mapa/BarraDoPlayer.jsx`, `T06` |

## Retorno

| Arquivo | No código | O que quer dizer no produto | Onde aparece |
|---|---|---|---|
| `circle-check.svg` | `CircleCheck` | Sucesso: o toast de sucesso, o dia publicado e pronto pra publicar, o vazio Dia sem alerta | `ds/Toast.jsx`, `T03-programacao-do-dia/BarraDoDia.jsx`, `T09` |
| `circle-alert.svg` | `CircleAlert` | Atenção: o aviso de atenção (`.bn.wrn`), o motivo do botão bloqueado (`.blk`), o dia que ainda não fecha, Sem atualização há N min; e também o toast de erro (em `--destructive`), o alerta no cartão do Ao vivo e o aviso do Histórico de envio (os dois em `.bn.dst`) e a dica de erro do desenho da área | `ds/Estados.jsx`, `ds/Toast.jsx`, `T01` a `T12` |
| `circle-x.svg` | `CircleX` | Erro: a mensagem de erro do campo (`.hl.er`, com 14), o aviso de erro (`.bn.dst`), o envio que falhou, o estado Não deu pra carregar | `ds/Campos.jsx`, `T01` a `T12` |
| `search-x.svg` | `SearchX` | Sem resultado: o ícone padrão do `Estado` (Nenhuma área neste filtro, Nenhum alerta neste filtro, Ninguém passou no raio) | `ds/Estados.jsx`, `T01`, `T07`, `T09`, `T12` |
| `loader-circle.svg` | `LoaderCircle` | Carregando: o spinner do botão (Salvar área, Salvar rota, Exportar, Importar, Reenviar agora, Aplicar) e, parado, a etiqueta Reenviando | `T01` a `T13` |

## Onde o código usa um ícone pra mais de um conceito

A lei V9 pede um ícone por conceito. O código tem estes casos; num sistema novo, siga o sentido da primeira coluna e escolha um ícone só pra cada conceito.

| Conceito | No código |
|---|---|
| Aproximar e afastar | `Plus` e `Minus` no `ZoomDoMapa`, os mesmos do Adicionar e do stepper (no mapa, o par do Google Maps e do Apple Maps; o zoom é uma peça só, C-228) |
| Inativar | `CircleOff` na área e `Trash2` na rota, o mesmo do Excluir |
| Ativar | `Power` na área e `RotateCcw` na rota |
| Erro | `CircleX` no campo, em parte dos avisos `.bn.dst`, na etiqueta Falhou e no estado Não deu pra carregar; `CircleAlert`, o mesmo da atenção, no toast de erro, no alerta do cartão do Ao vivo (`T05-ao-vivo/pecas/Cartao.jsx` linha 41) e no aviso do Histórico de envio (`T04-parametros/modais.jsx` linha 675) |
| `History` | o Replay e também o Histórico do envio de relatórios |
| `RefreshCw` | Atualizar e também o carregando das posições do Ao vivo, que nos outros lugares é o `LoaderCircle` |
| `Truck` | a Gestão de viagens e também o ativo, no painel do Replay |
| Período | o chip de período leva `Calendar`, o mesmo da data; só o pedido Escolha o período leva `CalendarRange` |
