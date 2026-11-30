# Retorno e estados

Como o sistema responde e o que a tela mostra quando não tem o conteúdo de sempre. Cinco peças fazem isto: o toast (`ToastHost`), o estado do conteúdo (`Estado`), o pedido do filtro que falta (`Pedido`), a dica (`DicaHost` e `useDica`) e o aviso dentro da tela (`.bn`). Mais o esqueleto (`.sk`), o botão carregando (`.bt.ld`) e o indicador da atualização ao vivo (`Atualiza`).

## Qual retorno usar

| Situação | O retorno | Onde |
|---|---|---|
| A ação deu certo | toast de sucesso, 4 s, com o `Desfazer` quando a ação se desfaz (o `Área inativada` sai como informação, também com o `Desfazer`: ver as divergências) | canto de baixo à direita |
| A ação deu certo e mudou algo que a pessoa precisa notar | toast de informação (`info`), 4 s | canto de baixo à direita |
| O navegador não conseguiu (download bloqueado) | toast de erro, fica até fechar (C-54); a peça faz, mas nenhuma tela usa (ver Divergências) | canto de baixo à direita |
| O servidor não conseguiu | aviso no lugar onde a ação aconteceu, nunca toast (C-54) | dentro do modal ou no lugar do conteúdo |
| Sem dado, sem resultado, erro de carga, sem permissão | o estado, no lugar e no tamanho do conteúdo (P6) | no lugar do conteúdo |
| Falta a UC, a data ou o período | o pedido, no lugar do conteúdo (C-156) | no lugar do conteúdo |
| Carregando | o esqueleto no formato do conteúdo (C-56); no botão, o spinner | no lugar do conteúdo; no botão |
| Bloqueado | apagado, com a dica do porquê (P7) | no controle |
| Informação que a tela precisa dar | o aviso `.bn` | dentro da tela, em cima do que ele explica |
| O campo está errado | a mensagem embaixo do campo, ao sair dele | embaixo do campo |

## O toast

`ToastHost` (`src/ds/Toast.jsx`) é montado uma vez na raiz, dentro do estado global, e pinta a pilha num portal em `#tela`. Quem quer um toast chama a função do estado global:

```js
const { toast } = useGlobal();
toast({ titulo: 'Área salva', texto: 'A-01 · Hipercentro BH' });
toast({ titulo: 'Área inativada', texto: 'A-01 · Hipercentro BH', info: true, desfazer: () => voltaStatus() });
```

### A chamada

| Campo | Tipo | Padrão | O que faz |
|---|---|---|---|
| `titulo` | texto | (obrigatório) | a linha de cima, em 600: o objeto e o particípio (`Área salva`) |
| `texto` | texto | vazio | a linha de baixo, em `--muted-foreground`: qual, ou a consequência |
| `info` | booleano | `false` | toast de informação: ícone `Info` em `--info` |
| `erro` | booleano | `false` | toast de erro: ícone `CircleAlert` em `--destructive`, `role="alert"`, fica até fechar |
| `desfazer` | função | nenhuma | mostra o link `Desfazer`; clicar chama a função e fecha o toast |

`toast()` devolve o número do toast (`src/estado/global.jsx:31-36`). `fechaToast(id)` marca a saída, e `removeToast(id)` tira da pilha quando a saída acaba (`src/estado/global.jsx:37-38`). Sem `info` e sem `erro`, é o de sucesso: ícone `CircleCheck` em `--success` (`src/ds/Toast.jsx:31`, `36`).

### A anatomia

- A caixa `.ts`: flex, vão de `--space-3`, respiro de 12 em cima e embaixo, 8 à direita e 16 à esquerda, fundo `--surface-muted`, borda de 1 em `--border-strong`, `--radius-md`, sombra `--shadow-md` (`src/ds/pecas.css:310`).
- O ícone de 16, descido 2 pra alinhar com a primeira linha (`.ts>.i16`).
- O corpo `.bc`: coluna com vão de 2, 13 px sobre 20; o título em 600 e o texto em `--muted-foreground` (`src/ds/pecas.css:312-314`).
- O `Desfazer`: link `.lk`, 4 abaixo do texto, alinhado à esquerda (`src/ds/pecas.css:315`).
- O fechar: o botão fantasma só de ícone pequeno (`.bt.g.io.sm`, 28), com o `X` e o nome acessível `Fechar o aviso` (`src/ds/Toast.jsx:42`).

### Onde e quanto

- **Lugar:** fixo no canto de baixo à direita, a `--space-6` (24) da direita e de baixo, com 360 de largura, acima de tudo (`z-index: 300`) (`src/ds/extras.css:118`).
- **No celular** (abaixo de 768): a 15 dos lados e a `--space-4` (16) de baixo, com a largura da tela (`src/ds/extras.css:121`).
- **A pilha:** o mais novo fica embaixo; os de cima sobem a altura dos de baixo mais 8, em `--dur-base` (`src/ds/Toast.jsx:52-56`, `src/ds/app.css:87`). Não há limite de quantos.
- **O tempo:** `--dur-toast` (4000 ms). Com o mouse em cima, o tempo para e o que faltava continua quando o mouse sai (`src/ds/Toast.jsx:17-28`). O erro não sai sozinho.
- **O leitor de tela:** sucesso e informação são `role="status"` com `aria-live="polite"`; o erro é `role="alert"` com `aria-live="assertive"`. A pilha tem o nome `Avisos` (`src/ds/Toast.jsx:35`, `58`).

### O movimento

- **Entra** subindo 8 (`--space-2`) e aparecendo, em `--dur-base` (180 ms) com `--ease` (`src/ds/app.css:81-84`).
- **Sai** só apagando, sem deslocar, em `--dur-fast` (120 ms), já sem pegar clique (`pointer-events: none`) (`src/ds/app.css:85`).
- **Com reduzir movimento**, entra e sai no lugar, mas os 4 s continuam: são tempo de leitura (`03-design-system/movimento.md`, Reduzir movimento).

### Os toasts do sistema

| Título | Texto | Tipo | Desfazer | Fonte |
|---|---|---|---|---|
| `Área salva` | `A-01 · Hipercentro BH` (editada) ou só o nome (nova) | sucesso | não | `src/telas/T01-areas/T01.jsx:339-340` |
| `Forma salva` | `A-01 · Hipercentro BH · versão` e o número novo | sucesso | não | `src/telas/T01-areas/T01.jsx:201` |
| `Área inativada` | o código e o nome | info | sim | `src/telas/T01-areas/T01.jsx:160` |
| `Área ativada` | o código e o nome | sucesso | sim | `src/telas/T01-areas/T01.jsx:165` |
| `Lote adicionado` | os códigos, separados por vírgula | sucesso | não | `src/telas/T01-areas/T01.jsx:348` |
| `Rota salva` | `R-014 · BH Sul · carteira A` (editada) ou só o nome (nova) | sucesso | não | `src/telas/T02-rotas/T02.jsx:245-247` |
| `Rota inativada`, `Rota ativada` | o código e o nome | sucesso | sim | `src/telas/T02-rotas/T02.jsx:232-235` |
| `Dia publicado` | `A grade foi pros aparelhos dos funcionários.` | sucesso | não | `src/telas/T03-programacao-do-dia/T03.jsx:180` |
| `Lista excluída`, `Assinatura excluída` | o nome da lista, o nome do relatório | sucesso | sim | `src/telas/T04-parametros/T04.jsx:245-250` |
| `Reenvio na fila` | `Histórico de rastreio sai de novo em alguns minutos, com o escopo da assinatura.` (no celular, `Histórico de rastreio sai de novo em alguns minutos.`) | sucesso | não | `src/telas/T04-parametros/T04.jsx:331-334` |
| `Local excluído` | o nome do local | sucesso | sim | `src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:190` |
| `Favorito salvo` | `Anel x Amazonas, com raio de 900 m. Fica no fim do painel.` (no celular, sem a última frase) | sucesso | não | `src/telas/T07-controle-de-passagem/T07.jsx:357-358` |
| `Favorito excluído` | o nome e o raio | sucesso | sim | `src/telas/T07-controle-de-passagem/T07.jsx:219` |
| `R-031 cancelada` | `24 entregas fecharam como não entregue. Ficou no Log.` (o título e o texto vêm do caso no mock, `viagens.json`; sem caso, a rota mais `cancelada` e a conta, `1 entrega fechou` ou `N entregas fecharam`) | info | não | `src/telas/T08-gestao-de-viagens/T08.jsx:251-258` |
| o relatório e `baixado` (`Quilometragem baixada`) | o período (ou o dia, no Boletim), a UO, o ativo e o local quando preenchidos, e o formato, separados por ` · `: `17/08 a 16/09/2026 · CD Barreiro · Excel` | sucesso | não | `src/telas/T12-relatorios/Exportar.jsx:63-70`, `166` |
| `Eventos de condução baixados` | o período, a UO quando tem, o formato | sucesso | não | `src/telas/T11-indicadores-operacionais/ExportarEventos.jsx:52` |
| `Log de alterações baixado` | `16/09 a 17/09/2026 · Excel` | sucesso | não | `src/telas/T13-log/ExportarLog.jsx:40` |

Editar um local salvo volta pra lista sem toast (`09-interacao/decisoes.md:132`). Cancelar a geração de um relatório não dá toast.

### Faça e não faça

- Faça o título curto, sem ponto final; o texto diz qual, pra conferir sem abrir nada.
- Dê o `Desfazer` a toda ação reversível, também à que pediu confirmação (o `Inativar área` pergunta antes e ainda deixa voltar).
- Não use toast pra erro do servidor: o aviso fica no lugar da ação (C-54).
- Não use toast pra confirmar filtro, busca, ordenação ou troca de aba: a tela já mostra a mudança.
- Não ponha mais de uma ação no toast: o único link é o `Desfazer`.

## O estado do conteúdo

`Estado` (`src/ds/Estados.jsx:7-26`) toma o lugar do conteúdo quando ele não pode aparecer: vazio, sem resultado, erro, sem acesso. Lei P6: o estado ocupa o mesmo lugar e o mesmo tamanho do conteúdo que substitui, e a tela não pula quando o dado chega.

### As props

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `icone` | componente Lucide | `SearchX` | o ícone no círculo |
| `titulo` | texto | (obrigatório) | a linha em 600 |
| `texto` | texto | vazio | a linha de baixo, em `--muted-foreground`, até 300 de largura |
| `acoes` | lista de `{ rotulo, aoClicar, primario, icone }` | vazia | os botões, no meio; `primario` usa `.bt.p`, senão `.bt.s`; com `icone`, o botão leva `.lead` e o ícone antes do texto |
| `classe` | texto | vazio | classe a mais no `.sx` (pra medida da tela) |
| `estilo` | objeto | nenhum | estilo a mais; o `flex: 1` já vem |

### A anatomia

- A caixa `.sx`: coluna, tudo no meio, vão de `--space-2`, texto no meio, respiro de `--space-6`, `role="status"`, `flex: 1` pra ocupar o lugar (`src/ds/pecas.css:318`).
- O ícone `.si`: círculo de 40 em `--surface-muted`, ícone em `--muted-foreground`, 4 a mais embaixo (`src/ds/pecas.css:319`).
- O título `b`: 14 px sobre 22, peso 600 (`src/ds/pecas.css:320`).
- O texto `span`: 13 px sobre 20, `--muted-foreground`, até 300 de largura (`src/ds/pecas.css:321`).
- Os botões: numa linha, 8 abaixo do texto e 8 entre eles; pequenos (`.sm`, 28) no computador e no tablet, de 40 (`.mbt`) no celular (`src/ds/Estados.jsx:9`, `16-21`).

### O tamanho e o lugar

- **O estado que substitui a lista, a tabela ou a grade que é a tela vai até o pé do conteúdo** (20 do fim no computador e no tablet, 16 no celular), com a mensagem no meio (C-77).
- **O cabeçalho da tabela fica**, e o que não depende do dado também (rótulo, nome de gráfico, aba, dono da aba) (C-56). No celular, onde a tabela vira cartão, o estado vem sozinho.
- **Numa peça dentro da tela** (gráfico, cartão, bloco do painel, modal), o estado fica do tamanho dela.
- **O ícone do vazio é o do item no menu** (o caminhão na Gestão de viagens, a rota nas Rotas); o dia sem alerta usa o check, porque o triângulo leria como aviso (C-56).

### Os ícones

| Caso | Ícone |
|---|---|
| Sem resultado do filtro ou da busca | `SearchX` (o padrão) |
| Sem acesso | `Lock` |
| Erro de carga | `CircleX` |
| Dia sem alerta | `CircleCheck` |
| Vazio de verdade | o ícone do item no menu: `Map` (Áreas), `Route` (Rotas), `CalendarClock` (Programação do dia), `Truck` (Gestão de viagens), `MapPinned` (Registros de áreas), `Gauge` (eventos de condução), `Mail` (assinaturas), `Users` (tripulações), `ImageOff` (fotos) |
| Pedido do filtro que falta | `ListFilter` (UC), `Calendar` (data), `CalendarRange` (período) |

O módulo exporta `ICONES_DE_ESTADO` com `SearchX`, `Lock`, `CircleAlert`, `ListFilter`, `Calendar` e `Building2` (`src/ds/Estados.jsx:34`).

### Os estados do sistema

| Tela | Título | Texto | Ação | Fonte |
|---|---|---|---|---|
| Áreas | `Nenhuma área cadastrada` | `Desenhe a primeira no mapa. Área de operação avisa quando o ativo sai; proibida, quando entra.` (no celular, sem a primeira frase) | `Nova área` (principal, com `Plus`; no celular, sem botão) | `src/telas/T01-areas/pecas/Estados.jsx:9-13` |
| Áreas | `Nenhuma área neste filtro` | `Limpe os filtros pra ver todas.` | `Limpar filtros` | `src/telas/T01-areas/pecas/Estados.jsx:14` |
| Rotas | `Nenhuma rota cadastrada` | `Crie a primeira rota; os locais entram nela, um a um ou por planilha.` | `Nova rota` (principal) | `src/telas/T02-rotas/T02.jsx:322-330` |
| Rotas, no celular | `Nenhuma rota cadastrada` | `Quando tiver rota na unidade de controle, ela aparece aqui pra consulta.` | nenhuma | `src/telas/T02-rotas/T02.jsx:316` |
| Rotas | `Nenhuma rota neste filtro` | `Mude a busca ou limpe os filtros.` | `Limpar filtros` | `src/telas/T02-rotas/T02.jsx:339` |
| Programação do dia | `Nenhuma escala em 21/09` (dia futuro, ícone `CalendarClock`) | `As rotas fixas geram a escala na véspera, às 18:00. Pra adiantar, importe a planilha ou crie uma escala avulsa.` (no celular, só a primeira frase) | `Importar` (com `Upload`) e `Escala avulsa` (com `Plus`, `.nar`), secundários pequenos; no celular, nenhum | `src/telas/T03-programacao-do-dia/T03.jsx:226-246` |
| Programação do dia | `Nenhuma escala em` e a data (dia passado) | nenhum | nenhuma | idem |
| Programação do dia | `Nenhuma escala neste filtro` | `Mude a data ou limpe os filtros.` | `Limpar filtros` | `src/telas/T03-programacao-do-dia/T03.jsx:251` |
| Parâmetros | `Nenhum motivo neste filtro` | `Mude a busca ou limpe os filtros.` | `Limpar filtros` | `src/telas/T04-parametros/abas.jsx:172`, `212` |
| Parâmetros | `Nenhum relatório chega sozinho ainda` | `Assine um relatório e escolha a frequência, o formato e quem recebe por e-mail.` (no celular: `A assinatura se cria no computador: o relatório, a frequência e quem recebe.`) | `Nova assinatura` (principal, com `Plus`; no celular, nenhuma) | `src/telas/T04-parametros/abas.jsx:526-528` |
| Parâmetros | `Sem acesso a esta aba` (`Lock`) | o nome da aba e `é do administrador. Peça acesso a um administrador da Log Minas.` (`Identidade e acesso é do administrador. …`) | nenhuma | `src/telas/T04-parametros/abas.jsx:636-641` |
| Ao vivo | `Nenhum ativo com “` e o termo `”` | `A busca olha a unidade organizacional, o código, a placa, o modelo, o funcionário e a matrícula. Limpe pra ver os` e o total de ativos `.` | `Limpar busca` | `src/telas/T05-ao-vivo/Painel.jsx:234-236` |
| Ao vivo | `Nenhuma rota com “` e o termo `”` | `A busca olha o código e o nome da rota e os ativos dela. Limpe pra ver todas.` | `Limpar busca` | idem |
| Controle de passagem | `Escolha a unidade de controle` (`ListFilter`, montado com o `Estado`) | `A consulta usa as unidades organizacionais e os locais salvos da unidade de controle escolhida.` | `Escolher a unidade de controle` | `src/telas/T07-controle-de-passagem/Consulta.jsx:339-340` |
| Controle de passagem | `Ninguém passou no raio` (`SearchX`) | `Nenhum ativo da` e a UO `passou no período. Em Editar, mude o período, o raio ou o local.` | nenhuma | `src/telas/T07-controle-de-passagem/Consulta.jsx:372-373` |
| Controle de passagem, Tripulações | `Sem acesso a esta aba` | `Tripulações pede a permissão de tripulações. Peça acesso a um administrador da Log Minas.` | nenhuma | `src/telas/T07-controle-de-passagem/Tripulacoes.jsx:213` |
| Controle de passagem, Tripulações | `Sem ocorrência no recorte` | `Nenhuma tripulação` (`do` e a UO, quando filtrada) `teve parada em residência, desvio ou devolução no período.` | `Limpar filtros` | `src/telas/T07-controle-de-passagem/Tripulacoes.jsx:234-236` |
| Gestão de viagens | `Nenhuma viagem em` e a data curta | `As viagens saem da escala do dia, que as rotas fixas geram na véspera, às 18:00.` | `Abrir a Programação do dia` (com `CalendarClock`) | `src/telas/T08-gestao-de-viagens/T08.jsx:295-296` |
| Gestão de viagens | `Nenhuma viagem neste filtro` | `Mude a data ou limpe os filtros.` | `Limpar filtros` | `src/telas/T08-gestao-de-viagens/T08.jsx:297` |
| Gestão de viagens, Fotos | `Nenhuma foto da` e a rota | `As fotos chegam com a sincronização do app.` | nenhuma | `src/telas/T08-gestao-de-viagens/pecas/Fotos.jsx:118` |
| Violações e ocorrências | `Dia sem alerta` (`CircleCheck`) | `Nenhuma violação nem ocorrência na unidade de controle Operação BH em 13/09.` | nenhuma | `src/telas/T09-violacoes-e-ocorrencias/T09.jsx:281` |
| Violações e ocorrências | `Nenhum alerta neste filtro` | `Mude os filtros ou limpe pra ver a fila do dia.` | `Limpar filtros` | `src/telas/T09-violacoes-e-ocorrencias/T09.jsx:283` |
| Violações e ocorrências | `Não deu pra carregar os alertas` (`CircleX`) | `Os filtros continuam aqui. Tente de novo em alguns segundos.` | `Tentar de novo` (com `RefreshCw`) | `src/telas/T09-violacoes-e-ocorrencias/T09.jsx:297-298` |
| Registros de áreas | `Nenhum registro de 12 a 13/09` (um dia: `em` e a data) | `Nenhum ativo entrou nem saiu das áreas no período.` | nenhuma | `src/telas/T10-registros-de-areas/T10.jsx:216-217` |
| Indicadores, eventos | `Nenhum evento de condução no recorte` (`Gauge`) | a frase do caso no mock (`m.frase`; no celular, `m.fraseCurta`), como `O CD Linhares não teve aceleração brusca na semana de 10/09 a 16/09. Mude o período ou o tipo de evento.` | `Limpar filtros` | `src/telas/T11-indicadores-operacionais/Eventos.jsx:168-169` |
| Relatórios | `Nenhum relatório com “combustível”` | `A busca olha o nome e o que cada relatório entrega. Limpe pra ver os 13.` | `Limpar busca` | `src/telas/T12-relatorios/T12.jsx:128-130` |
| Relatórios, prévia | `Nenhuma linha acima de` e a velocidade | nenhum | nenhuma | `src/telas/T12-relatorios/pecas/Previa.jsx:26-33` |
| Log | `Nada alterado neste recorte` | `Amplie o período ou limpe os filtros.` | `Limpar filtros` | `src/telas/T13-log/T13.jsx:232-233` |
| Áreas, Nova área, passo 2 | `Nenhum ativo com “` e o termo `”`, ou `Nenhum ativo neste filtro` | `Confira o código ou a placa.` | nenhuma; sem ícone, `.sx` com respiro de `--space-6` por `--space-4` | `src/telas/T01-areas/pecas/Passo2.jsx:143-146` |
| Lista de escolha do chip, busca sem resultado | (a lista) | `Confira o código, a placa ou o modelo.` nos ativos e veículos; `Confira a matrícula ou o nome.` nos funcionários | nenhuma | `src/ds/Filtros.jsx:118-120` |

Onde o estado precisa de um botão que a peça não monta (o primário estreito `.nar`, dois botões com ícone), a tela escreve o mesmo markup do `.sx` à mão, com as mesmas classes (`src/telas/T01-areas/pecas/Estados.jsx:24-31`, `src/telas/T02-rotas/T02.jsx:322-330`).

### O texto do estado

- O título diz o que não tem, com o recorte: `neste filtro`, `no recorte`, `em 17/09`, `com “termo”`.
- O texto diz por que, ou o que fazer, numa frase; passa por `semViuva()` quando pode quebrar.
- O botão resolve ali: `Limpar filtros` volta os filtros e a busca pro jeito que a tela abre (C-143); `Limpar busca` só esvazia a busca.

## O pedido do filtro que falta

`Pedido` (`src/ds/Estados.jsx:29-32`) é o `Estado` pronto pra quando falta a UC, a data ou o período (C-156). Cada chip com valor tem o X (C-155), então a UC, a data e o período podem ficar vazios; a tela que depende deles pede no lugar do conteúdo.

| Prop | Tipo | O que faz |
|---|---|---|
| `falta` | `'uc'`, `'data'` ou `'periodo'` | escolhe o ícone, o título e o botão |
| `texto` | texto | a linha do que a tela mostra |
| `aoEscolher` | função | o botão; abre a lista do chip vazio |

| `falta` | Ícone | Título | Botão |
|---|---|---|---|
| `uc` | `ListFilter` | `Escolha a unidade de controle` | `Escolher a unidade de controle` |
| `data` | `Calendar` | `Escolha a data` | `Escolher a data` |
| `periodo` | `CalendarRange` | `Escolha o período` | `Escolher o período` |

A linha de cada tela:

| Tela | Sem UC | Sem data ou período | Fonte |
|---|---|---|---|
| Áreas | `As áreas da unidade de controle aparecem no mapa e na lista.` | | `src/telas/T01-areas/pecas/Estados.jsx:8` |
| Rotas | `A lista mostra as rotas da unidade de controle escolhida.` | | `src/telas/T02-rotas/T02.jsx:309` |
| Programação do dia | `A programação mostra as escalas da unidade de controle no dia.` | `A programação mostra as escalas do dia escolhido.` | `src/telas/T03-programacao-do-dia/T03.jsx:222` |
| Parâmetros | `Os parâmetros valem pra unidade de controle escolhida.` | | `src/telas/T04-parametros/abas.jsx:652` |
| Ao vivo | `O painel mostra as unidades organizacionais e os ativos da unidade de controle escolhida.` | | `src/telas/T05-ao-vivo/Painel.jsx:226` |
| Replay | `Os ativos e as rotas do replay vêm da unidade de controle escolhida.` | | `src/telas/T06-replay/pecas/Painel.jsx:121` |
| Controle de passagem | `A consulta usa as unidades organizacionais e os locais salvos da unidade de controle escolhida.` (o `Estado` com o mesmo ícone, título e botão do `Pedido`) | | `src/telas/T07-controle-de-passagem/Consulta.jsx:339-340` |
| Tripulações | `A lista mostra as tripulações da unidade de controle escolhida.` | `A lista mostra as tripulações do período escolhido.` | `src/telas/T07-controle-de-passagem/Tripulacoes.jsx:207` |
| Gestão de viagens | `A lista mostra as viagens da unidade de controle no dia.` | `A lista mostra as viagens do dia escolhido.` | `src/telas/T08-gestao-de-viagens/T08.jsx:288` |
| Violações e ocorrências | `A fila mostra os alertas da unidade de controle no dia.` | `A fila mostra os alertas do dia escolhido.` | `src/telas/T09-violacoes-e-ocorrencias/T09.jsx:290` |
| Registros de áreas | `A lista mostra os registros das áreas da unidade de controle.` | `A lista mostra os registros do período escolhido.` | `src/telas/T10-registros-de-areas/T10.jsx:224` |
| Indicadores | `Os indicadores contam a unidade de controle escolhida.` | `Os indicadores contam o dia escolhido.`, `Os indicadores contam o período escolhido.` | `src/telas/T11-indicadores-operacionais/T11.jsx:230`, `236` |
| Relatórios | `Os relatórios saem com os dados da unidade de controle escolhida.` | | `src/telas/T12-relatorios/T12.jsx:122` |
| Log | `O log mostra as alterações feitas na unidade de controle.` | `O log mostra as alterações do período, até 90 dias.` | `src/telas/T13-log/T13.jsx:221` |

Com o pedido na tela:

- A barra fica no lugar; sem data ou sem período, a UC e os outros recortes ficam.
- Sem UC, o chip da UO fica bloqueado com a dica `Escolha a unidade de controle primeiro`, e as ações que dependem dela apagam com o mesmo porquê (`src/telas/T08-gestao-de-viagens/T08.jsx:193`, `src/telas/T13-log/T13.jsx:167`). Sem período, `Escolha o período primeiro` (`src/telas/T11-indicadores-operacionais/T11.jsx:167`).
- Nas telas de mapa, o painel pede e o mapa fica sem UO e sem ativo.
- O botão abre a lista do chip que falta, ancorada nele: a tela clica no `.chip-rot` do chip (`[data-tipo="uc"]`, ou o de nome `Data` ou `Período`) (`src/telas/T02-rotas/T02.jsx:306`, `src/telas/T09-violacoes-e-ocorrencias/T09.jsx:291`).

## O carregando

### O esqueleto

- **A peça é `.sk`:** um bloco de 12 de altura, `--radius-xs`, em `--surface-muted` (`src/ds/pecas.css:322`). A largura e a altura de cada barra vêm do formato do que ele guarda (o ícone de 16, a linha de 12, a segunda linha de 10).
- **Parado, sem brilho:** nada pulsa nem corre (M6; `03-design-system/movimento.md`, a tabela do que não se faz).
- **No formato do conteúdo:** a tabela carregando tem o cabeçalho de verdade e 10 linhas de barras com larguras num ritmo fixo (`src/telas/T09-violacoes-e-ocorrencias/Fila.jsx:218-232`); o painel do Ao vivo, os grupos e as linhas dos ativos (`src/telas/T05-ao-vivo/Painel.jsx:126-152`); o número grande do indicador, um bloco da altura do número (`src/telas/T11-indicadores-operacionais/Operacao.jsx:44-46`); o gráfico, um bloco do tamanho dele (`.t11-sk-grafico`); o aviso, um bloco de 68 (`.t11-sk-aviso`, `src/telas/T11-indicadores-operacionais/T11.css:93-95`).
- **O que não depende do dado fica:** o rótulo, o nome do gráfico, a aba (C-56).
- **A área marca `aria-busy="true"`** enquanto carrega (`src/telas/T05-ao-vivo/Painel.jsx:247`, `src/telas/T09-violacoes-e-ocorrencias/Fila.jsx:222`).
- **O dado chega no mesmo lugar e tamanho**, aparecendo em `--dur-fast` (120 ms), só opacidade (`.cam-troca`, `src/ds/app.css:135-140`).
- As telas abrem prontas; o esqueleto existe nos estados de carregando de cada tela (Ao vivo T05-06, Violações T09-08, Indicadores T11-04).

### O botão carregando e o spinner

- O spinner é o único que gira (M6) e continua com reduzir movimento (M9; o `--dur-spin` não zera, `03-design-system/tokens.css:271`): no botão, `.bt .spin`, uma volta em `--dur-spin` (800 ms), linear (`src/ds/pecas.css:123`); fora do botão, `.spinner`, igual (`src/ds/app.css:150-151`).
- No botão, o `LoaderCircle` com `.spin` e o cursor `progress`. Sem ícone, `.ld.ctr`: o rótulo (`.lbl`) fica transparente e o spinner vai no meio, e a largura não muda (`src/ds/pecas.css:122-126`). Com ícone (`.lead`), o spinner toma o lugar do ícone e o rótulo fica (`src/telas/T12-relatorios/pecas/Campos.jsx:307-309`). O botão fica `aria-busy` e `aria-disabled`, e clicar de novo não faz nada.
- A espera de salvar, publicar e gerar é `esperaDeGerar`: 800 ms (`src/simulacao/baixar.js:21`).
- No Exportar, o rodapé diz `Gerando o Excel` ou `Gerando o PDF`, com `role="status"` (`src/telas/T12-relatorios/Exportar.jsx:247`).

## A atualização ao vivo de 30 s

O que se atualiza sozinho diz de quanto em quanto tempo, à direita da barra ou na contagem do mapa. Não é controle: não tem hover nem clique, e o número troca no lugar (M7).

- **A peça `Atualiza({ segundos = 30 })`** (`src/ds/Filtros.jsx:361-367`) é uma função (não um componente) que devolve um objeto com duas formas: `longo`, o ícone `RefreshCw` de 14 e `Atualiza a cada 30 s`; e `curto`, o ícone e `30 s`, com o texto inteiro no `title`. Entre o número e o `s` vai o espaço que não quebra. O texto é `.ytx`: 12 px sobre 16, `--muted-foreground`, sem quebra, algarismo tabular (`src/ds/pecas.css:646-647`). A barra põe a forma que cabe (o estado à direita encurta antes de os recortes irem pro Mais filtros).
- **Onde aparece:** em Violações e ocorrências, à direita da barra, fora do celular (`src/telas/T09-violacoes-e-ocorrencias/T09.jsx:346`).
- **Nos Indicadores**, a tela tem a sua: `Atualiza em 30 s` e, curta, `30 s` com a dica `Atualiza em 30 s` e o nome acessível igual (`src/telas/T11-indicadores-operacionais/T11.jsx:58-63`).
- **No Ao vivo**, o tempo vai no fim da contagem do mapa: `atualiza em 30 s`, ou `30 s` no degrau curto; sem atualização, `última às 11:18` em qualquer degrau (`src/telas/T05-ao-vivo/pecas/Contagem.jsx:40-43`). O intervalo vem do mock (`aovivo.json`, `atualizacao.intervalo_s`: 30). A cada 30 s, quem tem trecho no mock anda um passo, até 4 passos, parando antes da parada (`src/telas/T05-ao-vivo/T05.jsx:178-182`, `src/telas/T05-ao-vivo/simulacao.js:5`); o veículo desliza até a posição nova em `--dur-marker` (600 ms), linear.
- **Sem atualização**, o aviso entra embaixo da contagem, com a largura dela: `.bn.wrn`, `Sem atualização há 2 min` e `Tentando de novo. As posições podem estar velhas.` (`src/telas/T05-ao-vivo/pecas/Contagem.jsx:66-73`). O relógio para (o passo não anda).

## A dica

`DicaHost` (`src/ds/Dica.jsx:12-39`) fica na raiz e pinta uma dica por vez, num portal em `#tela`. Quem tem dica usa o gancho `useDica(texto)` e espalha as props que ele devolve no gatilho:

```jsx
const dica = useDica('Disponível na próxima versão');
<button type="button" className="bt g io ds" aria-disabled="true" aria-label="Satélite" {...dica}>…</button>
```

`useDica` devolve `onMouseEnter`, `onMouseLeave`, `onFocus`, `onBlur`, `onPointerDown` e `onPointerUp` (`src/ds/Dica.jsx:69-91`), sem `ref`: a dica acha o gatilho pelo `currentTarget`, e o gatilho que tem `ref` fica com a dele. Uma `ref` devolvida pelo gancho, espalhada depois da do gatilho, trocaria a dele (o chip da velocidade do player abriria a lista fora da tela). Com texto vazio, nada abre. Fora de um `DicaHost`, devolve vazio.

### Quando aparece

| Entrada | Quando abre | Quando fecha |
|---|---|---|
| Mouse (só com `hover: hover`) | depois de `--delay-tip` (300 ms) com o mouse em cima; se outra dica fechou há menos de 300 ms, entra sem espera | quando o mouse sai, ou no clique |
| Clique do mouse no bloqueado (`aria-disabled="true"`) | na hora, e fica: o clique é a pergunta "por quê?" (P7) | quando o mouse sai ou no `blur` |
| Foco do teclado | na hora, só com `:focus-visible` | no `blur` |
| Toque | só no bloqueado, no ícone de informação (`.cab-i`) e no que marca `data-dica-no-toque` (o texto cortado): abre na hora | no toque seguinte, em qualquer lugar |

No toque, a dica comum (de um botão que funciona) não abre: o que ela diz está em outro lugar (P7; `src/ds/Dica.jsx:3-4`). Só há uma dica por vez: abrir outra troca a de antes.

### Onde

- Em cima do alvo, 6 acima, centrada nele; sem lugar em cima (menos de 8 da borda), vai pra baixo, 6 abaixo. Nos lados, nunca a menos de 8 da borda da janela (`src/ds/Dica.jsx:46-57`).
- Fixa na janela, acima das camadas ancoradas (`z-index: 200`), sem pegar clique (`pointer-events: none`), `role="tooltip"`.

### A aparência

`.dica` (`src/ds/extras.css:124`): até 260 de largura, respiro de 6 por 10, `--radius-sm`, fundo `--border`, borda de 1 em `--border-strong`, texto `--foreground` em 12 px sobre 16, peso 500, sombra `--shadow-md`.

### O movimento

Entra e sai só com opacidade, em `--dur-fast` (120 ms) (`.cam-dica`, `src/ds/app.css:76-79`). Com reduzir movimento, a espera de 300 ms continua: é tempo de leitura.

### O que diz

- O porquê do bloqueado: `Escolha a unidade de controle primeiro`, `Disponível na próxima versão`, `Usada em 4 áreas`, `Sem escala hoje`.
- O nome inteiro da sigla: `Unidade de controle`, `Unidade organizacional` (`src/ds/Sigla.jsx:13-21`).
- O texto inteiro do que foi cortado (`src/ds/TextoCortado.jsx`).
- O nome inteiro do chip, com o valor, quando ele mostra a sigla ou está encurtado: `Unidade de controle: Operação Belo Horizonte` (`src/ds/Filtros.jsx:69-70`).
- O valor que a forma curta esconde: no resumo da Gestão de viagens, a bolinha com o número e o texto inteiro na dica.
- Nunca uma tecla (P15), nunca a única forma de chegar a uma informação no toque.

## O aviso dentro da tela

`.bn` (`src/ds/pecas.css:291-308`, `461-465`) é a faixa que explica algo no lugar: em cima da lista, dentro do modal, no cartão do mapa. Não é camada: entra no fluxo da tela e não some sozinho.

### A anatomia

- A faixa: flex, vão de `--space-3`, respiro de 12 por 16, `--radius-md`, borda de 1, 13 px sobre 20.
- O ícone de 16, descido 2, na cor do papel.
- O corpo `.bc`: coluna com vão de 2; o título `b` em 600 e o texto `span`, os dois em `--foreground`.
- As ações `.ba`: links (`.lk`) e o fechar (`.bt.g.io.sm`), alinhados à direita.

### As cores e a forma

| Classe | Papel | Fundo e borda | Ícone |
|---|---|---|---|
| `.bn.inf` | informação | `--info-bg`, `--info-brd` | `Info`, em `--info` |
| `.bn.suc` | deu certo | `--success-bg`, `--success-brd` | em `--success` |
| `.bn.wrn` | atenção | `--warning-bg`, `--warning-brd` | `CircleAlert` ou `Lock`, em `--warning` |
| `.bn.dst` | erro ou perigo | `--destructive-bg`, `--destructive-brd` | `CircleX` ou `CircleAlert`, em `--destructive` |
| `.bn.sb` com o papel | a forma calma: o que fica na tela | `--surface`, borda `--border`, a borda da esquerda de 3 na cor do papel | igual |

Use a forma cheia (`.bn.wrn`, `.bn.dst`) pro que pede ação agora, e a calma (`.bn.sb`) pro que explica e fica.

### Os avisos do sistema

| Tela | Aviso | Forma | Fonte |
|---|---|---|---|
| Ao vivo | `Sem atualização há 2 min` · `Tentando de novo. As posições podem estar velhas.` | `.bn.wrn` | `src/telas/T05-ao-vivo/pecas/Contagem.jsx:66-73` |
| Ao vivo, cartão | o alerta do ativo, em cima do cartão | `.bn.dst` | `src/telas/T05-ao-vivo/pecas/Cartao.jsx:39-44` |
| Replay | `O V-014 já está no replay com esse período e não entra de novo. Mude o período pra comparar outro dia.` | `.bn.wrn.sb` | `src/telas/T06-replay/pecas/Painel.jsx:30-45` |
| Tripulações | `Nada aqui é coleta nova no app` e `Residência de colaborador é dado pessoal` | `.bn.inf.sb` e `.bn.wrn.sb` (com `Lock`) | `src/telas/T07-controle-de-passagem/Tripulacoes.jsx:219-226` |
| Gestão de viagens, cancelar | `Não dá pra desfazer.` com a consequência | `.bn.dst` | `src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx:208` |
| Gestão de viagens, ação de exceção | `Ação de exceção: pede permissão própria e guarda quem corrigiu, quando e o valor anterior.` (no corrigir km) e `… guarda quem justificou, quando e o motivo que o funcionário escolheu.` (no justificar) | `.bn.wrn` | `src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx:99`, `150` |
| Indicadores | `Parcial até` e a hora, ou `O dia ainda não começou`, com o link `Como é calculado` e o X | `.bn.inf.sb` | `src/telas/T11-indicadores-operacionais/Operacao.jsx:207-217` |
| Relatórios, Exportar que falhou | `Não deu pra gerar a Quilometragem` · o texto do mock | `.bn.dst`, `role="alert"` | `src/telas/T12-relatorios/Exportar.jsx:255-260` |
| Rotas, assistente | `1 endereço não foi encontrado` com `Marcar no mapa`; `N locais entraram pelo endereço` com `Ver no mapa` | `.bn.dst` e `.bn.wrn`, com a ação em `.ba` | `src/telas/T02-rotas/Assistente.jsx:400-425` |
| Áreas, importar KML | a recusa do arquivo | `.bn.dst`, `role="alert"` | `src/telas/T01-areas/pecas/Passo1.jsx:171` |
| Parâmetros | `Vale no próximo login de cada aparelho`, `É daqui que o app do funcionário se conecta` | `.bn.sb.inf` | `src/telas/T04-parametros/modais.jsx:440`, `src/telas/T04-parametros/abas.jsx:405` |

- O aviso de erro do que acabou de falhar usa `role="alert"`; o que muda com o dado (sem atualização, alerta do cartão), `role="status"`.
- O aviso fechável tem o X com o nome `Fechar`; fechado, não volta na mesma visita (`src/telas/T11-indicadores-operacionais/T11.jsx:241`).
- A ação do aviso é um link (`.lk`) que resolve ali: `Marcar no mapa`, `Ver no mapa`, `Como é calculado`.

## O porquê ao lado do botão

No rodapé de modal e assistente, o porquê do principal bloqueado fica escrito à esquerda dos botões: `.blk`, o `CircleAlert` de 14 em `--warning` e o texto 12 px em `--warning-fg` (`src/ds/pecas.css:316-317`). O botão aponta pra ele com `aria-describedby`. No celular, com o modal em tela cheia, o porquê e o `* obrigatório` sobem pra uma linha só deles, em cima dos botões (`src/ds/pecas.css:759`).

## Divergências entre código e documentação

Vale o código; a lista fica pra quem for corrigir.

- **O toast de erro não é usado.** A peça faz o erro (`erro: true`), mas nenhuma tela chama: a C-54 pede o erro do download bloqueado, com `Baixar de novo`, e o toast não tem ação além do `Desfazer`.
- **A dica:** o comentário de `src/ds/Dica.jsx:1` diz "surface elevado com borda"; o CSS pinta o fundo com `--border` e a borda com `--border-strong` (`src/ds/extras.css:124`), como o `.tt.dk` das folhas (`src/ds/pecas.css:460`).
- **A dica nativa:** em vários lugares o porquê do bloqueado e o texto cortado vão no `title` do navegador, que não abre no toque nem no foco do teclado, e não na peça de dica: os dois calendários (`src/ds/Calendario.jsx:31`, `41`; `src/telas/T12-relatorios/pecas/Calendario.jsx:73`), a opção apagada da lista (`src/ds/Lista.jsx:116`), o `BotaoAcao` da Programação do dia (`src/telas/T03-programacao-do-dia/ModalEscala.jsx:48`), o `Importar` sem linha válida (`ModalImportar.jsx:209`, `LocaisSalvos.jsx:345`), o limite do Replay (`src/telas/T06-replay/pecas/Campos.jsx:104`) e os textos cortados das tabelas de Violações, Registros de áreas e Parâmetros (`Fila.jsx:63`, `102`; `T10.jsx:46`, `82`; `abas.jsx:602`).
- **Três textos pra mesma atualização:** `Atualiza a cada 30 s` (a peça `Atualiza`, Violações), `Atualiza em 30 s` (Indicadores) e `atualiza em 30 s` (Ao vivo). E a forma curta da peça `Atualiza` põe o texto inteiro no `title` (a dica nativa do navegador), enquanto a dos Indicadores usa `useDica`.
- **Inativar não é igual em todo lugar.** A área pergunta antes, num modal, e o toast `Área inativada` sai como informação; a rota não pergunta, e o `Rota inativada` sai como sucesso (`src/telas/T01-areas/T01.jsx:160`, `src/telas/T02-rotas/T02.jsx:232-235`). Os dois dão o `Desfazer`.
- **O lado do toast no celular é 15 px escrito à mão** (`src/ds/extras.css:121`), fora da escala de espaço.
- **A C-156 e o `02-telas/textos-da-casca.md`** escrevem `Escolha a UC` e `Escolher a UC`; o código escreve `Escolha a unidade de controle` e `Escolher a unidade de controle` (P14).
- **O texto do mock no Exportar que falhou** diz `O servidor não respondeu a tempo.` (`04-dados/mock/relatorios.json`), tecnologia na tela.
- **A C-56 diz que o erro que cai depois de carregar deixa os dados e põe o aviso em cima.** O único erro de carga do código (Violações, T09-09) troca o conteúdo pelo estado.
- **O espaço entre os botões do estado é 8 escrito à mão** (`marginTop: 8, gap: 8`, `src/ds/Estados.jsx:16`; o mesmo no markup à mão das Áreas e das Rotas), não `var(--space-2)`, que o vazio da Programação do dia usa (`src/telas/T03-programacao-do-dia/T03.jsx:238`).
