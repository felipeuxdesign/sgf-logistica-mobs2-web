# Ícones

Lucide 0.460.0 (o pacote `lucide-react@0.460.0` ou `lucide-static@0.460.0`), traço 1,75, tamanho 16 (14 em chip, etiqueta e item de lista; no celular um degrau acima). Um ícone por conceito (lei V9): o dicionário abaixo é a folha 03 do canvas.

Na pasta `lucide/` estão os SVG de cada ícone que aparece nas telas, iguais aos do pacote; no código, use o pacote, não os arquivos.

## Regras

- **Tamanho:** 14 dentro de chip, etiqueta e item de lista; 16 no padrão (botão, campo, sidebar, tabela, controle de mapa, estado vazio); no celular sobe um degrau: 16 no chip, 20 no botão só com ícone e na folha de baixo.
- **Traço:** 1,75 em todo lugar, que casa com o peso 500 da Inter em 13 px. O 2 do Lucide pesa demais no escuro.
- **Cor pelo papel:** muted-foreground no padrão; foreground no hover e na ação; primary no ativo e selecionado; a cor de status só no sinal do próprio status.
- **Não fazer:** o mesmo ícone pra dois conceitos; ícone preenchido ou emoji; botão só com ícone sem nome acessível e dica; ícone de outra biblioteca misturado.

## Navegação

os 13 itens da sidebar

| Conceito | Ícone |
|---|---|
| Áreas | `map` |
| Rotas | `route` |
| Programação do dia | `calendar-clock` |
| Parâmetros | `sliders-horizontal` |
| Ao vivo | `radio` |
| Replay | `history` |
| Controle de passagem | `milestone` |
| Gestão de viagens | `truck` |
| Violações e ocorrências | `triangle-alert` |
| Registros de áreas | `map-pinned` |
| Indicadores operacionais | `layout-dashboard` |
| Relatórios | `file-chart-column` |
| Log | `scroll-text` |

## Ações

botões, menus e toolbar

| Conceito | Ícone |
|---|---|
| Buscar | `search` |
| Filtrar | `list-filter` |
| Adicionar | `plus` |
| Editar | `pencil` |
| Excluir | `trash-2` |
| Cancelar viagem | `ticket-x` |
| Exportar | `download` |
| Importar | `upload` |
| Duplicar | `copy` |
| Exibir e ocultar | `eye · eye-off` |
| Atualizar | `refresh-cw` |
| Fechar, limpar | `x` |
| Mais ações | `ellipsis` |
| Sair da conta | `log-out` |
| Tema claro e escuro | `sun · moon` |
| Abrir menu | `menu` |

## Interface

abrir, navegar, escolher data

| Conceito | Ícone |
|---|---|
| Abrir lista | `chevron-down` |
| Avançar, entrar | `chevron-right` |
| Voltar | `chevron-left` |
| Trocar contexto | `chevrons-up-down` |
| Abrir pra cima | `chevron-up` |
| Selecionado | `check` |
| Favorito | `star` |
| Diminuir | `minus · só no stepper` |
| Ordenar | `arrow-up · arrow-down · arrow-up-down` |
| Arrastar, reordenar | `grip-vertical` |
| Bloqueado | `lock · sem permissão ou não se edita` |
| Arquivo | `file` |
| Boletim de viagem | `file-text` |
| Planilha, exportação | `file-spreadsheet` |
| Dia único | `calendar` |
| Período | `calendar-range` |
| Horário | `clock` |
| No computador | `monitor · fica no computador` |

## Domínio

as coisas da operação

| Conceito | Ícone |
|---|---|
| Empresa | `building-2` |
| UO, saída e retorno | `warehouse` |
| Casa do motorista | `house` |
| Parada | `map-pin` |
| Entrega | `package` |
| Motorista | `user` |
| Motorista no app | `user-check · user-x` |
| Equipe, auxiliar | `users` |
| Área proibida | `ban` |
| Área de operação | `target` |
| Velocidade | `gauge` |
| Quilometragem | `ruler` |
| Ignição | `key-round` |
| Posição do veículo | `navigation` |
| Foto, evidência | `camera` |
| Assinatura | `signature` |
| Ligar | `phone` |
| Alerta | `bell` |
| Parada não prevista | `octagon-pause` |
| Desvio de rota | `route-off` |
| Fora do horário previsto | `clock-alert` |
| Entrega fora da janela | `calendar-x` |
| Ocorrência do motorista | `smartphone` |

## Mapa e replay

controles sobre o mapa

| Conceito | Ícone |
|---|---|
| Reproduzir | `play` |
| Pausar | `pause` |
| Parar e voltar ao início | `square` |
| Posicionamento anterior | `skip-back` |
| Próximo posicionamento | `skip-forward` |
| Camadas | `layers` |
| Centralizar | `crosshair` |
| Aproximar | `plus` |
| Afastar | `minus` |

Desde 02/12/2026 (C-228), o zoom é o mais e o menos, como o Google Maps, o Apple Maps e todo mapa da web (a lupa é de documento e de foto), e o Centralizar é a mira, a do M2 (o alvo com ponto no meio, `locate-fixed`, é o "minha localização" do Google, e o Centralizar volta pro enquadre do dado). Os sinais do player vão cheios (`fill`), como os de todo player. A tabela "Usados nas telas", embaixo, é a dos quadros, que ainda mostram as lupas e o `locate-fixed`.

## Retorno

aviso, toast e estado

| Conceito | Ícone |
|---|---|
| Informação | `info` |
| Sucesso | `circle-check` |
| Atenção | `circle-alert` |
| Erro | `circle-x` |
| Sem resultado | `search-x` |
| Carregando | `loader-circle` |

## Usados nas telas

75 ícones do Lucide aparecem nos quadros:

| Ícone | Telas |
|---|---|
| `arrow-down` | T04, T09, T10, T13 |
| `arrow-up` | T01, T02, T03, T08, T11 |
| `arrow-up-down` | T11 |
| `ban` | T01, T09, T10 |
| `bell` | T10, T12 |
| `building-2` | T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13 |
| `calendar` | T02, T03, T04, T06, T07, T08, T09, T10, T11, T12, T13 |
| `calendar-clock` | T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13 |
| `calendar-x` | T09 |
| `camera` | T08 |
| `check` | T01, T02, T03, T04, T05, T06, T07, T08, T09 |
| `chevron-down` | T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13 |
| `chevron-left` | T01, T06, T08, T09 |
| `chevron-right` | T05, T06, T08, T09, T12 |
| `chevron-up` | T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13 |
| `chevrons-up-down` | T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13 |
| `circle-alert` | T01, T02, T03, T05, T06, T08, T09, T12 |
| `circle-check` | T03, T09, T12 |
| `circle-x` | T02, T03, T08, T09, T12 |
| `clock` | T01, T02, T03, T04, T06, T07, T12, T13 |
| `clock-alert` | T09 |
| `download` | T02, T03, T04, T07, T08, T12, T13 |
| `ellipsis` | T01, T02, T03, T04, T06, T07, T08, T13 |
| `eye` | T06 |
| `file-chart-column` | T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13 |
| `file-spreadsheet` | T12 |
| `file-text` | T12 |
| `gauge` | T11, T12 |
| `grip-vertical` | T02 |
| `history` | T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13 |
| `info` | T01, T02, T03, T04, T08, T09, T11 |
| `layers` | T05 |
| `layout-dashboard` | T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13 |
| `list-filter` | T01, T02, T03, T04, T08, T09, T10, T11, T13 |
| `loader-circle` | T12 |
| `locate-fixed` | T01, T02, T05, T06, T07 |
| `lock` | T04 |
| `map` | T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13 |
| `map-pin` | T01, T02, T06, T07, T12 |
| `map-pinned` | T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13 |
| `menu` | T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13 |
| `milestone` | T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13 |
| `minus` | T01, T04, T07 |
| `monitor` | T01, T02, T03, T04, T09 |
| `navigation` | T12 |
| `octagon-pause` | T09 |
| `package` | T12 |
| `pause` | T06, T07 |
| `pencil` | T01, T04, T06, T07, T08 |
| `play` | T06, T08 |
| `plus` | T01, T02, T03, T04, T06, T07 |
| `radio` | T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13 |
| `refresh-cw` | T05, T09, T11, T12 |
| `route` | T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13 |
| `route-off` | T09 |
| `ruler` | T12 |
| `scroll-text` | T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13 |
| `search` | T01, T02, T03, T04, T05, T06, T07, T09, T12 |
| `search-x` | T07, T09, T12, T13 |
| `sliders-horizontal` | T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13 |
| `smartphone` | T09 |
| `star` | T07 |
| `target` | T01, T09, T10 |
| `ticket-x` | T08 |
| `trash-2` | T01, T04, T07 |
| `triangle-alert` | T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13 |
| `truck` | T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13 |
| `upload` | T02, T03 |
| `user-check` | T05 |
| `user-x` | T05 |
| `users` | T07, T12 |
| `warehouse` | T05, T12 |
| `x` | T01, T02, T03, T04, T05, T06, T07, T08, T09, T10, T11, T12, T13 |
| `zoom-in` | T01, T02, T05, T06, T07, T08 |
| `zoom-out` | T01, T02, T05, T06, T07, T08 |
