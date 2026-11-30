A barra de filtros e ações de toda tela de lista: a busca, os chips, o Mais filtros e os botões, numa peça só que mede a própria largura e decide sozinha o que cabe.

`Toolbar` é o export padrão de `src/ds/Filtros.jsx` (linha 229). A tela declara a lista dos recortes e das ações; a barra monta, mede e cede. Nenhuma tela monta barra à mão e nenhuma tela decide o que vai pro Mais filtros (`02-telas/responsivo.md`, A toolbar decide sozinha). O que o chip abre (a lista de escolha e o calendário) tem o guia dele em `Opcoes` e `CalendarioPeriodo`; a regra completa dos filtros, tela por tela, está na seção Filtros do livro.

## Quando usar

- Em toda tela que lista, consulta ou mostra um recorte do dado: Áreas, Rotas, Programação do dia, Parâmetros, Replay (só a UC: `rotulo="Replay: UC"`, `classe="ytb tb t06-barra"`, `T06.jsx:466`), Controle de passagem (a aba Tripulações; a Consulta por ponto só no celular), Gestão de viagens, Violações e ocorrências, Registros de áreas, Indicadores operacionais, Relatórios, Log.
- Logo abaixo do `Topo` (a topbar), ocupando a largura da área de conteúdo, antes das abas da tela quando a tela tem abas (Parâmetros, Controle de passagem, Indicadores operacionais): a barra muda com a aba (C-145).
- Quando a tela tem um botão principal de criar (`Nova área`, `Nova rota`, `Novo motivo`): ele mora na ponta direita da barra.

## Quando não usar

- Painel ao lado do mapa (o Ao vivo): o chip da UC fica no painel e a busca tem X próprio; a tela não tem barra.
- Formulário de modal: os campos de escolha de dentro do modal são `CampoEscolha`, não chips.
- A consulta do Controle de passagem no computador e no tablet usa a barra própria da tela (`BarraDaConsulta`); só no celular ela usa a `Toolbar`.
- Nunca monte um segundo botão de limpar tudo na barra (C-143): cada chip se limpa no X dele.

## Anatomia

No computador e no tablet (a faixa `desk` a partir de 1200 e `tab` de 768 a 1199), a raiz é `div` com `role="toolbar"` e a classe `ytb tb` (`Filtros.jsx:333-358`). Da esquerda pra direita:

1. **A busca** (`label.search`), quando a tela passa `busca`.
2. **Os chips** que cabem, na ordem de `filtros` (o guia `Chip`).
3. **O Mais filtros** (`button.chip.more.lead`), só quando algum recorte não coube.
4. **A folga** (`span.ylugar`, `flex: 0 100000 68.75px`, `min-width: 0`): o lugar do Limpar, que a barra não tem (C-143). O valor escolhido cresce nela, e ela cede primeiro: com o fator de encolher de 100000, a UC e a busca só encolhem depois de a folga chegar a 0 (`extras.css:26-29`).
5. **O espaço** (`span.sp`, `flex: 1 1 0`) que empurra o resto pra direita.
6. **O lado direito**: `direita.longo` ou `direita.curto` (o `Atualiza`, um resumo).
7. **As ações secundárias**, ou o ⋯ com elas.
8. **As ações primárias**.
9. **O medidor** (`div.ytb-medidor`, fora da vista): as peças desenhadas de novo, na forma como a tela abre, só pra conta da largura.

### As medidas (do CSS)

| Parte | Valor | Onde |
|---|---|---|
| Altura da barra | 56 (`--bar-h`), `flex: 0 0 56px` | `pecas.css:564`, `:680` |
| Respiro | `1px var(--space-5) 0` (20 dos lados, 1 em cima) | `pecas.css:564` |
| Vão entre as peças | `--space-2` (8) | `pecas.css:564` |
| Fundo e linha | `background`, linha de baixo de 1 em `border`, sem raio e sem sombra na `.tb` | `pecas.css:681` |
| Busca | `flex: 0 1 260px`, mínimo 200; o campo de 32, borda `input`, raio `--radius-sm`, fundo `surface`, letra 13, a lupa de 16 a 10 da esquerda, o texto a 34 | `pecas.css:37-42`, `:564` |
| Chip, Mais filtros, botão | 32 de altura | `pecas.css:17`, `:34` |
| O ⋯ das ações | `button.btn` de 32 por 32, `Ellipsis` de 16 | `Filtros.jsx:199` |
| Menu do ⋯ | `.mn`, 224 de largura, alinhado pelo fim do botão | `pecas.css:140`, `Filtros.jsx:201` |
| Duas linhas | `.ytb.duas`: quebra, altura automática, 8 entre as linhas, 12 em cima e embaixo, a busca com a linha inteira | `extras.css:31-32` |

A classe base `.ytb` sozinha (sem `.tb`) tem raio `--radius-md` e o contorno por `box-shadow: inset 0 0 0 1px var(--border)` (`pecas.css:564`): é a barra solta, num cartão. As telas usam sempre `ytb tb`, o padrão da prop `classe`.

## Props

Da assinatura (`Filtros.jsx:231`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `rotulo` | texto | nenhum | o `aria-label` da barra. No computador e no tablet as telas usam `Nome da tela: filtros e ações` (`Áreas: filtros e ações`); com aba, o nome da aba junto (`Parâmetros · Motivos: filtros e ações`, `Parâmetros, Modelos de ativo: ações`, `Controle de passagem, Tripulações: filtros e ações`); só com a UC, `Replay: UC`; no celular, `Filtros e ações` |
| `busca` | `{ placeholder, valor, aoMudar }` | nenhum | liga a busca. O `placeholder` é também o `aria-label` do campo |
| `filtros` | lista de recortes | `[]` | os chips, na ordem em que aparecem |
| `aoMudar` | `(id, valor)` | nenhum | um recorte mudou (o chip, o X, a lista, o calendário, o campo do Mais filtros, o Aplicar do celular) |
| `aoLimparTudo` | `(ids)` | nenhum | o `Limpar tudo` do Mais filtros, com os ids dos recortes de dentro |
| `acoes` | lista de ações | `[]` | os botões da direita |
| `direita` | `{ longo, curto }` | nenhum | o que fica entre o espaço e as ações; a barra troca pra `curto` quando falta lugar, e o celular só mostra `curto`. As telas põem aqui: o `Atualiza` (Violações e ocorrências), o indicador próprio `Atualiza em 30 s` (Indicadores operacionais, guia `Atualiza`), o resumo do dia (Gestão de viagens, `T08.jsx:216-223`), o aviso `Publicar, importar e editar escala ficam no computador` (Programação do dia no celular, `T03.jsx:290`) e o ⋯ próprio que abre a folha (Indicadores no celular, `T11.jsx:177`) |
| `larguraFixa` | número | nenhum | põe `width` em px na raiz |
| `classe` | texto | `'ytb tb'` | a classe da raiz no computador e no tablet (as telas somam a delas: `ytb tb t11-barra`) |

### O recorte (cada item de `filtros`)

| Campo | Tipo | O que faz |
|---|---|---|
| `id` | texto | a chave; volta no `aoMudar(id, valor)` |
| `rotulo` | texto | o rótulo do chip, com a sigla na UC e na UO (`UC`, `UO`, `UO de saída`) |
| `tipo` | `'uc'`, `'uo'`, `'data'`, `'periodo'`, `'unica'`, `'multipla'`, `'limite'` | o que o chip abre e como o valor vira texto |
| `valor` | valor, lista, `AAAA-MM-DD` ou `{ ini, fim }` | o valor atual. Vazio é `null` (única, UC, UO, data, período) ou `[]` (múltipla, limite) (`vazioDe`, `:58`) |
| `opcoes` | `[{ valor, rotulo, chip?, curto?, exemplo?, busca?, desligada?, tabular?, sinal?, dica? }]` | as opções da lista. `chip` é o texto curto no chip (`R-014`); `curto` é a sigla da UC no celular (`BH`); `exemplo` marca a UC e a UO de exemplo; `busca` é o texto a mais que a busca da lista procura (o código da empresa); `desligada` apaga a opção; `tabular` põe número tabular no rótulo; `sinal` é a cor (um token) da bolinha de 8 antes do rótulo; `dica` vai no `title` da opção (`Lista.jsx:30`, `:110-118`) |
| `padrao` | valor | o valor com que a tela abre; sem ele, a tela abre com o recorte vazio |
| `bloqueado` | texto | apaga o chip e diz o porquê na dica |
| `todos` | texto | o texto do campo vazio no Mais filtros e na folha do celular (padrão `Todos`; as telas usam `Todas` em Rota, Severidade, Área, Ação, Situação, Regional e na UO dos Indicadores). O campo se chama `todos`: a Tratativa das Violações escreve `todas` (`T09.jsx:128`), que a barra não lê, e mostra `Todos` |
| `busca` | booleano | força a busca da lista ligada ou desligada |
| `buscaPlaceholder` | texto | o placeholder da busca da lista |
| `limite` | número | o teto do tipo `limite` (as telas usam 20) |
| `limiteDias` | número | o teto do período, em dias |
| `aceitaFuturo` | booleano | só na data: `false` bloqueia os dias depois de hoje |
| `obrigatorio` | booleano | só na data e no período: `false` tira o recorte do `useFiltroQueFalta` |
| `abreComValor` | booleano | o recorte que a tela abre preenchido: é medido com o valor e vai por último pro Mais filtros |
| `selecionarTodos` | booleano | força o Selecionar todos da lista múltipla |

### A ação (cada item de `acoes`, desenhada por `BotaoBarra`, `:220-228`)

| Campo | Tipo | O que faz |
|---|---|---|
| `id` | texto | a chave |
| `rotulo` | texto | o texto do botão (`Nova área`, `Exportar`) |
| `icone` | ícone Lucide | o ícone de 16 antes do texto; põe a classe `lead` |
| `primario` | booleano | `.btn.pri`; a primária nunca vai pro ⋯ |
| `estreito` | booleano | põe `nar`: o ícone chega 2 pra esquerda (`pecas.css:103`) |
| `bloqueado` | texto | `.btn.ds` e `aria-disabled="true"`; o clique não faz nada e a dica diz o porquê (P7) |
| `dica` | texto | a dica do botão livre |
| `aoClicar` | função | o que o botão faz |

### Os outros exports do mesmo arquivo

| Export | Linha | O que é |
|---|---|---|
| `Chip` | `:62` | o chip de um recorte (guia `Chip`) |
| `ConteudoDoFiltro` | `:98` | o que o chip abre, conforme o tipo |
| `BotaoBarra` | `:220` | o botão de ação da barra |
| `Atualiza` | `:362` | o indicador `Atualiza a cada 30 s` (guia `Atualiza`) |
| `textoDoValor`, `temValor`, `saiuDoPadrao` | `:42`, `:57`, `:60` | o texto do chip preenchido; tem valor; saiu do jeito que a tela abre |
| `NOME_INTEIRO`, `nomeDoFiltro` | `:23`, `:26` | `{ uc: 'Unidade de controle', uo: 'Unidade organizacional' }` e o nome inteiro do recorte |
| `limpaExemplos` | `:35` | volta a UC e a UO de exemplo ao nome de verdade (o `App.jsx` chama ao trocar de tela) |
| `useFiltroQueFalta` | `:410` | `'uc'`, `'data'`, `'periodo'` ou `null`: o recorte obrigatório vazio |

## Como usar

```jsx
import Toolbar from '../../ds/Filtros.jsx';

const filtros = [
  { id: 'uc', rotulo: 'UC', tipo: 'uc', valor: uc, opcoes: opcoesDeUc() },
  { id: 'uo', rotulo: 'UO', tipo: 'uo', valor: uo, opcoes: opcoesDeUo(uc || UCS[0].id), bloqueado: uc ? null : 'Escolha a unidade de controle primeiro' },
  { id: 'uso', rotulo: 'Uso', tipo: 'unica', valor: uso, opcoes: [{ valor: 'operacao', rotulo: 'Área de operação' }, { valor: 'proibida', rotulo: 'Área proibida' }] },
  { id: 'status', rotulo: 'Status', tipo: 'unica', valor: status, opcoes: statusNoDado.map((s) => ({ valor: s, rotulo: STATUS[s] })) },
];
<Toolbar rotulo="Áreas: filtros e ações"
  busca={{ placeholder: 'Buscar área', valor: busca, aoMudar: (v) => mudaRecorte({ busca: v || null }) }}
  filtros={filtros} aoMudar={aoMudarFiltro} aoLimparTudo={limpaTudo}
  acoes={[{ id: 'nova', rotulo: 'Nova área', icone: Plus, primario: true, estreito: true,
    bloqueado: uc ? null : 'Escolha a unidade de controle primeiro', aoClicar: abrirNova }]} />
```

É a barra das Áreas como `T01.jsx:249-256` e `:321` declaram. A ordem dos recortes é sempre: a UC, a UO, a data ou o período, e os outros recortes da tela.

## Quando não cabe: a conta da largura

Na faixa `desk` e `tab`, a barra mede a própria largura com um `ResizeObserver` e refaz a conta a cada mudança (`Filtros.jsx:241-298`). Na faixa `mob` (abaixo de 768) ela não mede: vira a barra do celular.

- A largura útil é a da raiz menos 40 (os 20 de cada lado). O vão é 8.
- O medidor desenha cada peça na forma como a tela abre: a UC, a UO, a data, o período e os `abreComValor` com o valor atual; os outros recortes vazios; a UC e a UO também na forma da sigla; o Mais filtros sem e com número, com as classes do botão (`chip more lead`, como na `:153`); o lado direito longo e curto; cada ação (`:348-356`).
- **A conta é da largura, não do valor**: escolher um valor nunca tira chip da barra. A conta só refaz quando muda a lista de recortes, a UO escolhida, o número de ações ou a faixa (`chave`, `:240`).
- Os fixos (UC, UO, data, período) nunca vão pro Mais filtros. Os outros são os recortes.
- A folga conta 68,75 mais o vão (`:255`).

Os degraus, do mais leve ao mais pesado (`:280-286`), cada um só se o anterior não bastou:

1. A UC e a UO trocam o nome inteiro pela sigla (P14): `Unidade de controle: Operação Belo Horizonte` vira `UC: Operação Belo Horizonte`.
2. Os recortes vão pro Mais filtros, um por vez, do último pro primeiro da barra; os `abreComValor` vão por último.
3. O lado direito troca pra `curto` (`Atualiza a cada 30 s` vira o ícone e `30 s`).
4. As ações secundárias vão pro ⋯ (a primária nunca vai).
5. A UC com valor encolhe com reticências até 144 (`.ytb .chip-uc.on { min-width: 144px }`, `extras.css:19`; é o CSS que encolhe, o plano só conta o que ela devolve).
6. A busca vai de 260 a 200.
7. Se nem assim couber, duas linhas (`.ytb.duas`): a busca inteira em cima, o resto embaixo.

A ordem acima é a do código (`Filtros.jsx:277-286`). `10-responsividade/componentes.md` e as notas da folha 16 põem a busca a 200 e o lado direito curto antes do Mais filtros; o código só encurta a busca no 6º degrau.

Dentro do Mais filtros, os recortes ficam na ordem da barra (`:287`). A barra não tem prop pra mandar um recorte sempre pro Mais filtros: as telas que precisam fazem o medidor achar o chip enorme pelo CSS da tela (`.t11-barra-ev .ytb-medidor > [data-m="regional"] { flex: 0 0 2600px; }`, `T11.css:32-34`; o mesmo nas Tripulações, `T07.css:16-17`).

## O Mais filtros

`MaisFiltros` (`Filtros.jsx:144-188`), interno da barra.

- **O botão**: `button.chip.more.lead` com `ListFilter` (14) e `Mais filtros`. Borda tracejada `border-strong`, fundo transparente, texto `muted-foreground` peso 500 (`pecas.css:31`). Com algum recorte de dentro com valor, `.on`: borda cheia e texto `primary`, fundo `primary-soft`, e o número (`span.badge`: 18 de altura, mínimo 18 de largura, fundo `primary`, letra 12 peso 600, `pecas.css:33`). Aberto, `.op`: borda `primary`, fundo `surface-muted` (`pecas.css:648-651`).
- O número conta os recortes de dentro **com valor** (`temValor`).
- `aria-label`: `Mais filtros` ou `Mais filtros, 2 com valor`; `aria-haspopup="dialog"` e `aria-expanded`.
- **O painel**: `Ancorado` com `pop mf` (340), o título `.ph` `Mais filtros`, o corpo `.mfb` (respiro `12px 14px 14px`, vão 12) com um campo por recorte.
- **Cada campo**: o rótulo `span.fh` (o nome inteiro) e o campo de 32 `div.in.in-campo`. Vazio: `Todos` (ou o `todos` do recorte) em `.pl` e a seta. Com valor: o texto do valor e só o X (`button.fx`, `aria-label="Limpar <rótulo>"`), com a cara do chip com valor (fundo `primary-soft`, borda e texto `primary`, `extras.css:42-46`). Aberto: `.fc`.
- O botão do campo (`button.in-rot`) diz `aria-haspopup="listbox"` em todo tipo e `aria-expanded`; o campo inteiro é a área do clique (`extras.css:39`, `:48`).
- Cada campo abre a lista ou o calendário num segundo `Ancorado`: a lista com a largura do que mostra, nunca mais estreita que o campo (310), e o calendário da data com 340 (o do período, 482), com o nome inteiro do recorte como nome (`nomeDoFiltro`), e **aplica na hora**, como o chip. Escolher na única, no dia ou no fim do período fecha só o campo (a múltipla fica aberta, como no chip): o painel fica aberto, com o valor no campo e o número no botão.
- O campo do Mais filtros não lê o `bloqueado` do recorte (só o chip e a folha do celular leem): nenhuma tela bloqueia um recorte que possa ir pro Mais filtros.
- Com um campo aberto, o clique fora fecha só o campo; o Mais filtros fica (`:157`). O Esc também fecha só o campo.
- Ao abrir o painel, o foco vai pro primeiro campo (`Ancorado.jsx:81`).
- **O rodapé** (`.pf`, 45 de altura mínima): `2 com valor` à esquerda (vazio sem valor) e `Limpar tudo` (`.btn.gh`, 28 de altura) à direita, só com algum valor. O Limpar tudo chama `aoLimparTudo(ids)` e fecha o painel.

## O celular

Na faixa `mob` a barra é outra (`Filtros.jsx:307-331`): `div.mtb` com `role="toolbar"`, coluna com respiro 12, vão 8, fundo `background` e a linha de baixo (`pecas.css:715`).

1. **A busca em cima** (`label.msr`): 40 de altura, letra 16 (o navegador do celular não amplia), lupa a 12 (`pecas.css:718-721`). Sem Esc e sem X.
2. **A linha de baixo** (`.row`, vão 8): o chip da UC curto (`UC: BH`, 40 de altura, `extras.css:20`), o botão **Filtros**, o espaço, `direita.curto`, o ⋯ das secundárias (`button.bt.s.io.mio`, 40 por 40, `Ellipsis` de 20, que abre o mesmo menu ancorado `.mn` do computador, não uma folha) e as primárias.

No celular a barra não mede nada: todo recorte que não é a UC vai pra folha, e toda ação secundária vai pro ⋯. As telas que querem as ações numa folha de baixo no celular (`Mais ações`, como a folha 07 pede) montam o ⋯ delas e passam em `direita.curto`, com `acoes` vazio (Indicadores operacionais, `src/telas/T11-indicadores-operacionais/pecas.jsx:61-80`; Controle de passagem, `Tripulacoes.jsx:146-160`).

O botão Filtros (`button.chip.mfl.lead`, 40 de altura, respiro 14, `ListFilter` com a classe de 14 desenhado em 16) só aparece com outros recortes além da UC. O número dele conta os recortes **fora do jeito que a tela abre** (`saiuDoPadrao`), não os com valor; `aria-label`: `Filtros` ou `Filtros, 2 mudados`.

**A folha de Filtros** (`FolhaFiltros`, `:370-407`) abre a `FolhaDeBaixo` com o título `Filtros` e cada recorte (menos a UC) como campo de 40 (`button.in.in-bt`): o rótulo em cima, o calendário na data e no período, o valor ou `Todos`, e a seta. O bloqueado fica apagado (`.ds`) e escreve o porquê embaixo (`span.hl`), porque no toque não há dica. Tocar num campo troca o conteúdo pela lista daquele recorte, com o título do `rotulo` dele (a sigla: `UO`, enquanto a lista de campos mostra o nome inteiro) e o botão `Voltar` (`ChevronLeft`) no cabeçalho. Escolher na lista única (ou no dia, ou o fim do período) volta sozinho pra lista de campos; a múltipla fica até o `Voltar`. **Nada filtra até o Aplicar**: a folha guarda um rascunho, refeito a cada vez que abre; fechar sem Aplicar descarta. O rodapé: `Limpar tudo` (`.bt.g`, volta o rascunho de todos pro `padrao`) e `Aplicar` (`.bt.p`); dentro de um campo, `Limpar` (esvazia só ele) e `Aplicar`. O Aplicar manda `aoMudar` só dos que mudaram e fecha. O `Limpar tudo` e o `Limpar` não fecham. A folha fecha sem aplicar no X (`Fechar`), no véu e no Esc (`FolhaDeBaixo`, `Camadas.jsx:139-162`).

## Estados

| Estado | Como fica |
|---|---|
| Repouso | a barra com os chips vazios ou com o valor de abertura (a UC, a data de hoje) |
| Recorte com valor | o chip fica `.on` e ganha o X; o Mais filtros com recorte de dentro preenchido fica `.on` com o número |
| Popover aberto | o chip `.op`; só um aberto por vez (`aberto` guarda um id) |
| Sem UC | a UO fica `.off` com `Escolha a unidade de controle primeiro`; as ações que dependem da UC apagam com o mesmo texto; o conteúdo da tela dá lugar ao `Pedido` (C-156). A barra fica |
| Ação bloqueada | `.btn.ds`: fundo `surface-muted`, texto e ícone `subtle-foreground`, cursor padrão (`pecas.css:779-780`) |
| Duas linhas | `.ytb.duas`, quando nem o degrau 6 basta |
| Celular | a `.mtb`, com a folha de Filtros |

A barra não tem estado de carregando nem de erro: ela fica, e o conteúdo abaixo dela muda (P6).

## Teclado e leitor de tela

- A raiz é `role="toolbar"` com o `aria-label` da tela.
- Tab passa pela busca, por cada chip (o rótulo e o X são duas paradas), pelo Mais filtros e pelas ações. As setas não andam entre as peças da barra.
- **Esc na busca limpa o texto** (`:336`), só no computador e no tablet.
- Enter e Espaço no rótulo do chip abrem e fecham; Esc, clique fora e o próprio chip fecham o popover (`Ancorado.jsx:59-69`).
- O popover recebe o foco ao abrir: na lista, a opção marcada ou a primeira, nunca a busca (`Ancorado.jsx:71-84`).
- **Para onde o foco vai ao fechar**: o Esc devolve o foco ao gatilho, e a escolha que fecha a lista também (`Ancorado.jsx:60` e `:61`). No chip e no campo do Mais filtros o gatilho é o `div` do grupo (`div.chip`, `div.in-campo`), e o foco vai pro primeiro botão dele, o `chip-rot` ou o `in-rot` (`Ancorado.jsx:114-119`); o Mais filtros e o ⋯ são botões e recebem o foco direto. O clique fora fecha sem mexer no foco.
- O menu do ⋯ é `role="menu"` com `role="menuitem"`, mas as setas não andam entre os itens: o Tab anda (`Filtros.jsx:191-217`).
- O ⋯ é `aria-label="Mais ações"`, `aria-haspopup="menu"`, `aria-expanded`; o item bloqueado é `aria-disabled="true"`, não fecha o menu e diz o porquê na dica; o item livre fecha o menu e faz a ação (`:209-217`).
- A janela que muda de tamanho fecha o popover do chip (`:300`).
- A tela não escreve tecla em lugar nenhum (P15).

## Toque

- Com `pointer: coarse`, o rótulo do chip, o X e os botões crescem pro alvo de 44 por um pseudo-elemento, sem mudar o desenho (`extras.css:238-251`, `:24`).
- O hover só existe com `hover: hover` (`pecas.css:802-804`): no toque, nada depende do mouse em cima. A dica do bloqueado aparece no toque (`Dica.jsx:85-89`), e na folha do celular o porquê vem escrito.

## Movimento

- Chip e botão: fundo, borda e cor em `--dur-fast` (120) com `--ease` (`app.css:54-58`). Preencher e esvaziar troca a cor; o texto novo entra pronto e os vizinhos se ajeitam no mesmo quadro, sem deslizar.
- Popover, Mais filtros e menu: entram em `--dur-base` (180) andando `--space-1` (4) na direção em que abrem; saem em `--dur-fast`, só apagando (`.cam-pop`, `app.css:67-73`).
- A folha do celular sobe da borda em `--dur-slow` (220) e volta em `--dur-base` (`.cam-folha`, `app.css:112-115`).
- Trocar de degrau não anima: a barra se rearruma no quadro seguinte.

## Texto

- O `rotulo` da barra: `Áreas: filtros e ações`, `Violações e ocorrências: filtros e ações`, `Indicadores operacionais, Eventos de condução: filtros e ações`; no celular, `Filtros e ações`.
- O placeholder da busca diz o que ela procura, com verbo no começo: `Buscar área`, `Buscar código ou nome`, `Buscar rota, ativo ou funcionário`, `Buscar motivo`, `Buscar rota ou funcionário`, `Buscar relatório`.
- O botão de criar: `Novo` ou `Nova` e o objeto, com `Plus` (`Nova área`, `Nova rota`, `Nova linha`, `Novo motivo`, `Nova janela`, `Nova assinatura`).
- O porquê do bloqueado é uma ordem curta com o que falta: `Escolha a unidade de controle primeiro`, `Escolha o período primeiro`, `Escolha a data primeiro`.
- O Mais filtros: `Mais filtros`, `2 com valor`, `Limpar tudo`. O celular: `Filtros`, `Limpar tudo`, `Limpar`, `Aplicar`.

## Faça e não faça

- Faça: declare os recortes na ordem UC, UO, data ou período, os outros. A barra cede do fim pro começo.
- Faça: volte pra página 1 a cada filtro e a cada letra da busca (`pagina: null` junto com o recorte).
- Faça: ponha o recorte no endereço (P-03), pra recarregar e voltar devolverem a tela filtrada.
- Faça: ao trocar a UC, volte os outros recortes pro jeito que a tela abre (C-71).
- Não faça: botão de limpar tudo na barra; decidir na tela o que vai pro Mais filtros; esconder a ação bloqueada (ela apaga e explica, P7).
- Não faça: mais de uma ação primária na barra.

## De onde vem

- `src/ds/Filtros.jsx`: `Toolbar` (231-359), `MaisFiltros` (144-188), `MaisAcoes` (191-206), `ItemDoMenu` (209-217), `BotaoBarra` (220-228), `FolhaFiltros` (370-407).
- CSS: `pecas.css:37-42` (busca), `:563-567` e `:680` (barra), `:643-656` (Mais filtros), `:714-722` (celular); `extras.css:14-46`.
- Leis e decisões: P6, P7, P14, P15 (`03-design-system/leis.md`); C-143 (sem Limpar na barra), C-155 (o X do chip), C-156 (o filtro que falta), C-71 (trocar a UC); folhas 07 e 16; `09-interacao/filtros.md`.
