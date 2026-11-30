A lista de valores do M2: os pares de rótulo e valor de um registro, um par por linha, com o rótulo apagado numa coluna fixa à esquerda, o valor ao lado, um fio de `--border` entre as linhas e nenhum embaixo da última.

É peça só de CSS: não existe componente React `ListaDeValores`. Quem usa escreve o `<dl className="kvl">` com os `<dt>` e os `<dd>` direto dentro dele e escolhe a largura da coluna do rótulo. O CSS mora em `06-prototipo/app/src/ds/pecas.css`, linhas 368 a 371; o cartão do celular troca a coluna e a letra (`src/ds/pecas.css:738-739`), e o cartão de revisão do assistente da área troca o respiro da linha (`src/ds/pecas.css:634-635`). São 39 listas em 22 arquivos, em 12 das 13 telas: só o Replay não tem.

## Quando usar

- **No detalhe de um registro**, aberto num modal: o alerta e a tratativa dele (`src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:152` e `src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:177`), o registro de área (`src/telas/T10-registros-de-areas/Detalhe.jsx:68`), a não-entrega a justificar e a viagem a cancelar (`src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx:151`, `src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx:209`), a foto da entrega (`src/telas/T08-gestao-de-viagens/pecas/Fotos.jsx:106`) e o dia do veículo (`src/telas/T07-controle-de-passagem/Tripulacoes.jsx:117`).
- **No painel lateral**: a ficha da área, com o gatilho, a forma, a UO, a vigência, os lotes, os canais e os destinatários (`src/telas/T01-areas/pecas/PainelDaArea.jsx:56-64`).
- **Num cartão**: os canais de envio das Notificações (`src/telas/T04-parametros/abas.jsx:283-295`), os eventos que o app devolve (`src/telas/T04-parametros/abas.jsx:451-454`), o que muda na Programação do dia, no assistente da rota (`src/telas/T02-rotas/Passos.jsx:86-92`), e os três cartões da revisão do assistente da área (`src/telas/T01-areas/pecas/Passo4.jsx:76-102`).
- **No cartão sobre o mapa**: o do ativo, no Ao vivo (`src/telas/T05-ao-vivo/pecas/Cartao.jsx:61-65`), e o da passagem, no Controle de passagem (`src/telas/T07-controle-de-passagem/pecas/Passagem.jsx:69-71`; no celular, a folha de baixo, `src/telas/T07-controle-de-passagem/pecas/Passagem.jsx:90-92`).
- **No cartão do celular** (`.mcd`): as linhas embaixo do cabeçalho, em toda lista que vira cartão (21 listas em 11 telas), como o alerta (`src/telas/T09-violacoes-e-ocorrencias/Fila.jsx:208-213`), a viagem (`src/telas/T08-gestao-de-viagens/T08.jsx:421`), o Log (`src/telas/T13-log/T13.jsx:209-213`) e a prévia do relatório (`src/telas/T12-relatorios/pecas/Previa.jsx:42-47`).
- **Na conta de um indicador**: o `Como é calculado` dos Indicadores operacionais, o nome do número e a conta ao lado (`src/telas/T11-indicadores-operacionais/pecas.jsx:100-108`).

## Quando não usar

- **Pra comparar registros**: é a `Tabela`, uma coluna por campo. A lista de valores mostra um registro só.
- **Pra o que aconteceu em ordem**: é a `LinhaDoTempo`, com a hora na frente.
- **Pra editar**: é o formulário, com o rótulo em cima do campo (`CampoTexto`, `CampoEscolha`). A lista só mostra; na revisão do assistente, quem leva de volta pro passo é o `Editar` do cartão (`src/telas/T01-areas/pecas/Passo4.jsx:44`).
- **No cartão da parada no mapa**: é a `Linha` do `CartaoNoMapa`, com o rótulo à esquerda e o valor encostado à direita, sem coluna fixa (`src/mapa/CartaoNoMapa.jsx:15-23`).
- **Pra o número que é o assunto da tela**: é o `Indicador`.

## Anatomia

```
dl.kvl                          a grade: a coluna do rótulo e a do valor, 16 entre elas
  dt  Gatilho                   o rótulo, apagado
  dd  Alerta ao entrar          o valor, em número tabular
  dt  Vigência
  dd  –                         o valor que falta: a meia-risca, apagada
  …
  dt  Destinatários             o último par, sem o fio embaixo
  dd  Torre Oeste

no cartão do celular (.mcd):
  dt  Fim
  dd  parado                    o valor
    small  parado há 15 min     a segunda linha do valor, apagada
```

| Parte | Valor | De onde |
|---|---|---|
| Grade `.kvl` | `display: grid`; colunas `128px minmax(0, 1fr)`; 16 entre elas (`--space-4`); letra 13/20 | `src/ds/pecas.css:368` |
| Rótulo `dt` | `--muted-foreground`; respiro de 8 em cima e embaixo (`--space-2`); fio de 1 em `--border` embaixo | `src/ds/pecas.css:369` |
| Valor `dd` | sem margem; o mesmo respiro e o mesmo fio; número tabular | `src/ds/pecas.css:370` |
| Última linha | o último `dt` (o penúltimo filho) e o último `dd` sem o fio (lei V8) | `src/ds/pecas.css:371` |
| O fio | é de cada célula: entre o rótulo e o valor, ele para no vão de 16 | `src/ds/pecas.css:368-370` |
| A margem do `dl` | o CSS da peça não zera a margem do navegador (1em em cima e embaixo): quem usa zera, no `style` (`margin: 0`) ou pela regra do cartão | `src/ds/pecas.css:368`, `src/ds/pecas.css:738` |
| No cartão do celular | `.mcd .kvl`: coluna de 96, 8 de margem à direita, letra 13/18 | `src/ds/pecas.css:738` |
| Segunda linha do valor | `.mcd .kvl dd small`: em bloco, 12/16, `--muted-foreground`; só no cartão do celular | `src/ds/pecas.css:739` |
| No cartão de revisão | `.zrb .kvl`: ocupa o que sobra ao lado da miniatura; respiro da linha de 6 | `src/ds/pecas.css:634-635` |
| No modal cheio do celular | as grades com a coluna escrita no `style` viram uma coluna só; a `.kvl` fica de fora e segue com as duas | `src/ds/pecas.css:761` |

## A coluna do rótulo

A largura da coluna é da tela. O CSS dá 128 (`src/ds/pecas.css:368`) e, no cartão do celular, 96 (`src/ds/pecas.css:738`). Fora do cartão do celular, só a revisão do assistente da área fica com os 128: as outras listas escrevem a sua, em 11 `style` (três deles dentro do cartão do celular) e em 5 regras do CSS das telas. A regra que o código segue: **fora do cartão do celular, o rótulo mais longo da lista cabe numa linha, e a coluna anda de 8 em 8**. Nenhum rótulo quebra fora do cartão do celular. A folha 10 (Listas de leitura) desenha a lista com os 128 do CSS.

Toda largura em uso, com o rótulo mais longo de cada lista, medido na fonte do M2 (Inter 13; 12 nos dois cartões do mapa):

| Lista | Coluna | O rótulo mais longo | De onde |
|---|---|---|---|
| A foto da entrega (Gestão de viagens) | 88 | `Funcionário`, 72 (sobram 16) | `src/telas/T08-gestao-de-viagens/T08.css:163` |
| O cartão do ativo no mapa (Ao vivo), em 12 px | 96 | `Próxima parada`, 89 (sobram 8) | `src/telas/T05-ao-vivo/T05.css:101` |
| O cartão da passagem no mapa (Controle de passagem), em 12 px | 96 | `Velocidade`, 63 (sobram 33) | `src/telas/T07-controle-de-passagem/T07.css:64` |
| O `Como é calculado` (Indicadores operacionais) | 96 | `Saída pontual`, 84 (sobram 13) | `src/telas/T11-indicadores-operacionais/pecas.jsx:102` |
| O detalhe do registro de área | 104 | `Regra do lote`, 82 (sobram 22) | `src/telas/T10-registros-de-areas/Detalhe.jsx:68` |
| Os canais de envio (Parâmetros) | 112 | `Nome exibido`, 85 (sobram 27) | `src/telas/T04-parametros/abas.jsx:290` |
| O dia do veículo (Controle de passagem) | 112 | `Tripulação`, 65 (sobram 47) | `src/telas/T07-controle-de-passagem/Tripulacoes.jsx:117` |
| A ficha da área (Áreas) | 120 | `Destinatários`, 81 (sobram 39) | `src/telas/T01-areas/pecas/PainelDaArea.jsx:56` |
| O detalhe do alerta (Violações e ocorrências) | 124 | `Onde se configura`, 114 (sobram 10) | `src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:152` |
| A tratativa do alerta | 124 | `Descrição`, 62 (sobram 62) | `src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:177` |
| A revisão do assistente da área (três listas) | 128, a do CSS | `Destinatários`, 81 (sobram 47) | `src/telas/T01-areas/pecas/Passo4.jsx:96` |
| O `Justificar não-entrega` (Gestão de viagens) | 136 | `Motivo do funcionário`, 134 (sobram 2) | `src/telas/T08-gestao-de-viagens/T08.css:143`, na lista de `src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx:151` |
| O `Cancelar viagem` (Gestão de viagens) | 136 | `Saída prevista`, 87 (sobram 49) | `src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx:209` |
| O que muda na Programação do dia (Rotas) | 160 | `Escalas por semana`, 123 (sobram 37) | `src/telas/T02-rotas/T02.css:127` |
| Os eventos que o app devolve (Parâmetros) | 200 | `Retorno à UO no meio do dia`, 177 (sobram 23) | `src/telas/T04-parametros/abas.jsx:453` |
| A identidade e o acesso, no cartão do celular (Parâmetros) | 112 | `Sessão no aparelho`, 121, e `Código da empresa`, 120: quebram | `src/telas/T04-parametros/abas.jsx:421` |
| Os eventos de condução, no cartão do celular (Indicadores operacionais) | 136 | `Aceleração brusca`, 116 (sobram 20) | `src/telas/T11-indicadores-operacionais/Eventos.jsx:79` |
| As outras 18 listas do cartão do celular | 96, a do `.mcd` | `Retorno à UO no meio do dia`, 177: 11 rótulos quebram | `src/ds/pecas.css:738` |

A sobra vai de 2 a 62: a largura não sai de uma conta sobre o rótulo, cada lista escolhe a sua. As larguras andam de 8 em 8, menos o 124 do alerta.

**No cartão do celular, a regra é outra**: a coluna fica nos 96 do `.mcd`, e o rótulo longo quebra em duas linhas, com o valor alinhado em cima. São 11 rótulos que quebram, como `Ativo · funcionário` (112, `src/telas/T09-violacoes-e-ocorrencias/Fila.jsx:212`), `Funcionário · auxiliar` (127, `src/telas/T03-programacao-do-dia/T03.jsx:472`) e os eventos do app no celular (`src/telas/T04-parametros/abas.jsx:427`).

## Estados

| Estado | Como fica |
|---|---|
| Com valor | o valor em `--foreground`, em número tabular |
| Sem valor, numa linha que todo registro tem | a meia-risca sozinha, `–` (`MEIA`, `src/dados/formatos.js:6`), em `--muted-foreground` (`src/telas/T01-areas/pecas/PainelDaArea.jsx:19`) |
| Sem valor, numa linha que só alguns registros têm | a linha não aparece: o `Relato do app`, a `Regra` e o `Onde se configura` do alerta (`src/telas/T09-violacoes-e-ocorrencias/dados.js:123-127`), a `Regra do lote` do registro de área (`src/telas/T10-registros-de-areas/Detalhe.jsx:72`), o `Quando` do envio na revisão da área (`src/telas/T01-areas/pecas/Passo4.jsx:100`) |
| Valor em duas linhas | o principal em cima e o `small` embaixo, apagado, só no cartão do celular (`src/ds/pecas.css:739`) |
| Valor que pede atenção | o texto do valor na cor do papel: o atraso em `--warning-fg` (`src/telas/T05-ao-vivo/pecas/Cartao.jsx:63`), a velocidade acima da via em `--destructive-fg` (`src/telas/T12-relatorios/pecas/Previa.jsx:43`) |
| Valor que é uma peça | a etiqueta, o link e o ativo e a pessoa em blocos entram no `dd` como são: o `Onde se configura` é um link `.lk` que leva pra tela da regra (`src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:69-80`) |

## O comportamento

- **O rótulo e o valor começam na mesma altura.** Cada par ocupa uma linha da grade, e a linha tem a altura do mais alto dos dois (`src/ds/pecas.css:368`).
- **O valor quebra dentro da coluna dele** (`minmax(0, 1fr)`, `src/ds/pecas.css:368`). O ativo e a pessoa quebram só entre os blocos (lei P4): o ativo antes do modelo, a pessoa depois da matrícula (`src/telas/T09-violacoes-e-ocorrencias/pecas/blocos.jsx:7-17`).
- **A última linha perde o fio pela contagem dos filhos** (`src/ds/pecas.css:371`), por isso o par fica direto no `dl`. O `Fragment` do React não conta como filho (`Linha`, `src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:193-195`); um `div` em volta do par vira a célula da grade e tira o fio de toda linha.
- **O que falta segue a regra 7 do mock** (`04-dados/divergencias.md:13`): a linha que todo registro tem fica, com a meia-risca; a que só alguns têm não aparece.
- **No cartão sobre o mapa, quem rola é a lista**: o cabeçalho e o pé ficam, e a lista rola por dentro (`src/telas/T05-ao-vivo/T05.css:160-161`; `src/telas/T07-controle-de-passagem/T07.css:58-60`).
- **O valor ao vivo troca no lugar**: no cartão do ativo, ele muda sem contar e sem piscar (lei M7, `03-design-system/movimento.md:85`).
- **No modal cheio do celular, as duas colunas ficam** (`src/ds/pecas.css:761`).

## Teclado e leitor de tela

- O `dl` é lido como lista de definição: o leitor diz o rótulo e o valor de cada par, na ordem.
- A lista não recebe foco. O que é focável mora dentro do `dd`, como o link do `Onde se configura` (`src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:76`).
- No cartão do celular que abre o detalhe, quem é botão é o cartão (`role="button"`, com o `aria-label` que diz o tipo, a rota e a hora), não a lista (`src/telas/T09-violacoes-e-ocorrencias/Fila.jsx:201`).
- A sigla no rótulo vai com a peça `Sigla`, que dá o nome inteiro na dica e pro leitor (lei P14; `src/telas/T07-controle-de-passagem/Tripulacoes.jsx:118`).

## Toque e celular

- No cartão do celular, a coluna é 96, a letra 13/18, e o valor ganha a segunda linha em `small` (`src/ds/pecas.css:738-739`).
- No celular, o ativo e a pessoa do detalhe entram em blocos que não se partem: o do alerta (`src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:155-156`) e o do registro de área (`src/telas/T10-registros-de-areas/Detalhe.jsx:69-70`).
- A lista não tem hover nem toque: nada nela depende do mouse.

## Movimento

Nenhum. A lista entra com o conteúdo em volta, e o valor que muda troca no lugar (M7).

## O texto

- O rótulo é curto, sem dois-pontos, com maiúscula só na primeira palavra: `Gatilho`, `Destinatários`, `Km previsto`, `Onde se configura`. Dois campos num rótulo só vão com o ponto do meio: `Ativo · funcionário` (`src/telas/T09-violacoes-e-ocorrencias/Fila.jsx:212`), `Funcionário · auxiliar` (`src/telas/T03-programacao-do-dia/T03.jsx:472`).
- Quem está com o ativo é o `Funcionário`, nunca o motorista (lei P13).
- O valor sai pelos formatos de sempre: a pessoa `matrícula - nome` e o ativo `código | placa | modelo - ano` (lei P3), a hora `11:05`, e o número e a unidade com o espaço que não quebra (`NB`, `src/dados/formatos.js:5`).
- Sem valor, a meia-risca sozinha. Quando a falta é o assunto, ela vai em palavras e em `--destructive-fg`: `sem veículo`, `sem funcionário` (`.ydf`, `src/telas/T03-programacao-do-dia/T03.jsx:471-474`).

## Faça e não faça

| Faça | Não faça |
|---|---|
| O `dt` e o `dd` direto no `dl`, um par por linha | Um `div` em volta do par |
| A coluna de uma linha pro rótulo mais longo da lista, num múltiplo de 8 | A coluna no olho, ou com o rótulo a 2 de quebrar |
| `margin: 0` no `dl`, ou o cartão que zera | O `dl` com a margem do navegador |
| A meia-risca apagada na linha que todo registro tem | A meia-risca na cor do texto, ou uma linha inventada pro que o registro não tem |
| A segunda linha do valor em `small`, no cartão do celular | O `small` fora do `.mcd`, onde ele não tem estilo |
| A sigla com a peça `Sigla` | `UO` escrito no rótulo |
| O número tabular do `dd` | `fontVariantNumeric: 'normal'` no valor |

## Divergências conhecidas

- **A coluna não tem peça.** A largura sai de 11 `style` e de 5 regras do CSS das telas (`src/telas/T02-rotas/T02.css:127`, `src/telas/T05-ao-vivo/T05.css:101`, `src/telas/T07-controle-de-passagem/T07.css:64`, `src/telas/T08-gestao-de-viagens/T08.css:143`, `src/telas/T08-gestao-de-viagens/T08.css:163`). Os 128 do CSS, que a folha 10 desenha, só valem na revisão do assistente da área.
- **O 124 sai do passo de 8.** O detalhe do alerta e a tratativa dele usam 124 (`src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:152`, `src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:177`); todas as outras larguras são múltiplos de 8. O mesmo tipo de lista, o detalhe de um registro num modal, tem cinco larguras: 124 (o alerta), 104 (o registro de área), 136 (a não-entrega e o cancelamento), 88 (a foto) e 112 (o dia do veículo).
- **Um rótulo a 2 de quebrar.** `Motivo do funcionário` mede 134 na coluna de 136 (`src/telas/T08-gestao-de-viagens/T08.css:143`): qualquer mudança na letra leva ele pra duas linhas.
- **Dois cartões do celular saem do 96.** A identidade e o acesso usam 112 (`src/telas/T04-parametros/abas.jsx:421`), e `Código da empresa` e `Sessão no aparelho` quebram mesmo assim; os eventos de condução usam 136 (`src/telas/T11-indicadores-operacionais/Eventos.jsx:79`, `src/telas/T11-indicadores-operacionais/Eventos.jsx:153`).
- **A segunda linha do valor tem duas formas.** O `small` só tem estilo no cartão do celular (`src/ds/pecas.css:739`); fora dele, a revisão da área usa o `.zlt` (`src/ds/pecas.css:636-637`; `src/telas/T01-areas/pecas/Passo4.jsx:90`, `src/telas/T01-areas/pecas/Passo4.jsx:99`), com 2 entre as linhas.
- **A segunda linha em destaque perde a cor no cartão do celular.** A saída atrasada dos Indicadores operacionais leva `small.ycf` (`src/telas/T11-indicadores-operacionais/Operacao.jsx:170`; a regra, `src/ds/pecas.css:731`), e o auxiliar em conflito da Programação do dia, `small.ydf` (`src/telas/T03-programacao-do-dia/T03.jsx:475`; a regra, `src/ds/pecas.css:580`). As duas saem em `--muted-foreground`, não em `--destructive-fg`, porque a regra da segunda linha (`src/ds/pecas.css:739`) é mais específica (medido no Chromium). O mock tem uma saída atrasada nos Indicadores (`pontual: false`); na tabela, a mesma linha sai em vermelho (`src/ds/pecas.css:582`).
- **O respiro da linha é 6 na revisão da área** (`src/ds/pecas.css:635`), fora dos tokens de espaço; no resto, 8.
- **No mapa, duas peças de rótulo e valor.** O cartão do ativo e o da passagem usam a `.kvl` em 12/16, com a coluna de 96 (`src/telas/T05-ao-vivo/T05.css:101`, `src/telas/T07-controle-de-passagem/T07.css:64`); o cartão da parada usa a `Linha` do `CartaoNoMapa`, em 13/20, com o valor à direita (`src/ds/extras.css:378-380`, `src/mapa/CartaoNoMapa.jsx:15-23`). Fora do mapa, a lista é 13/20, e 13/18 no cartão do celular.
- **A rolagem do cartão da passagem.** O cartão do ativo rola com a barra do M2 (`rola so-y`, `src/telas/T05-ao-vivo/pecas/Cartao.jsx:61`); o da passagem rola com `overflow-y: auto`, sem a `.rola` (`src/telas/T07-controle-de-passagem/T07.css:60`, `src/telas/T07-controle-de-passagem/pecas/Passagem.jsx:69`), e mostra a barra do sistema.
- **A meia-risca sai em duas cores.** A regra é a meia-risca cinza (`04-dados/divergencias.md:13`; `03-design-system/m2/textos/secoes/08-conteudo-e-formatos.md:101`). Apagada: a ficha da área (`src/telas/T01-areas/pecas/PainelDaArea.jsx:19`) e os Indicadores operacionais (`src/telas/T11-indicadores-operacionais/pecas.jsx:17`). Na cor do texto: os Parâmetros (`src/telas/T04-parametros/abas.jsx:340`), o cartão do celular da viagem (`src/telas/T08-gestao-de-viagens/T08.jsx:423`), o cartão do ativo (`src/telas/T05-ao-vivo/dados.js:112-118`), o detalhe do alerta (`src/telas/T09-violacoes-e-ocorrencias/dados.js:117`), as Rotas (`src/telas/T02-rotas/Passos.jsx:89-91`) e a revisão da área, que escreve o `–` à mão no lugar da `MEIA` (`src/telas/T01-areas/pecas/Passo4.jsx:97`). No mesmo cartão do celular do Controle de passagem, as duas: `Rota` e `Devoluções` na cor do texto (`src/telas/T07-controle-de-passagem/Tripulacoes.jsx:84`, `src/telas/T07-controle-de-passagem/Tripulacoes.jsx:87`), `Residências` e `Desvios` apagadas (`src/telas/T07-controle-de-passagem/Tripulacoes.jsx:85-86`). A prévia usa a apagada.
- **A sigla sai crua no rótulo.** A lei P14 pede a peça `Sigla` na coluna estreita de rótulos, e só o dia do veículo usa (`src/telas/T07-controle-de-passagem/Tripulacoes.jsx:118`). Escrevem `UO` como texto: a ficha da área (`src/telas/T01-areas/pecas/PainelDaArea.jsx:59`), a revisão da área (`src/telas/T01-areas/pecas/Passo4.jsx:82`), o cartão da rota nos Indicadores operacionais (`src/telas/T11-indicadores-operacionais/Operacao.jsx:170`), a identidade e os eventos do app nos Parâmetros (`src/telas/T04-parametros/dados.js:256`, `src/telas/T04-parametros/dados.js:261-268`). A prévia usa a peça na ficha da área.
- **O destaque do valor tem cinco jeitos.** `--warning-fg` no `style` do `dd` (`src/telas/T05-ao-vivo/pecas/Cartao.jsx:63`); `--warning-fg` num `span` dentro do `dd` (`src/telas/T09-violacoes-e-ocorrencias/Fila.jsx:71`); `--destructive-fg` com peso 600, na constante `VERMELHO` (`src/telas/T12-relatorios/pecas/Previa.jsx:14`); a classe `.ydf` (`src/ds/pecas.css:580`; `src/telas/T03-programacao-do-dia/T03.jsx:471-474`); e a `.ycf` na segunda linha (`src/ds/pecas.css:731`). Não há peça pro valor que pede atenção.
- **Os Indicadores operacionais desligam o número tabular** na conta do `Como é calculado` (`fontVariantNumeric: 'normal'`, `src/telas/T11-indicadores-operacionais/pecas.jsx:105`), contra a lei V6.
- **A peça não zera a margem do `dl`.** As 39 listas zeram uma a uma (o `style`, as regras do CSS das telas, `src/ds/pecas.css:634`, `src/ds/pecas.css:738`).

## De onde vem

- CSS: `06-prototipo/app/src/ds/pecas.css`, linhas 368 a 371 (a peça); `src/ds/pecas.css:634-637` (a revisão da área e o `.zlt`); `src/ds/pecas.css:738-739` (o cartão do celular); `src/ds/pecas.css:761` (o modal cheio do celular).
- Uso real: `src/telas/T01-areas/pecas/PainelDaArea.jsx`, `src/telas/T01-areas/pecas/Passo4.jsx`, `src/telas/T02-rotas/Passos.jsx`, `src/telas/T04-parametros/abas.jsx`, `src/telas/T05-ao-vivo/pecas/Cartao.jsx`, `src/telas/T07-controle-de-passagem/Tripulacoes.jsx`, `src/telas/T07-controle-de-passagem/pecas/Passagem.jsx`, `src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx`, `src/telas/T08-gestao-de-viagens/pecas/Fotos.jsx`, `src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx`, `src/telas/T10-registros-de-areas/Detalhe.jsx`, `src/telas/T11-indicadores-operacionais/pecas.jsx`, e os cartões do celular de toda tela, menos o Replay.
- Na prévia: os canais de envio com o mock de `parametros` (`CartaoDoCanal`, `src/telas/T04-parametros/abas.jsx:283-295`, com as linhas de `src/telas/T04-parametros/dados.js:116-151`), a ficha da área A-02 com o mock de `areas` e `base` (`src/telas/T01-areas/pecas/PainelDaArea.jsx:51-64`, com os textos de `src/telas/T01-areas/dados.js:30-85`) e o cartão do celular do alerta das 11:05 do V-008 com o mock de `alertas` (`CartaoDoAlerta`, `src/telas/T09-violacoes-e-ocorrencias/Fila.jsx:199-216`). O cabeçalho do cartão do canal leva 8 entre o título e a etiqueta (`--space-2`), onde a tela escreve 10 (`src/telas/T04-parametros/abas.jsx:286`).
- Leis: P3 (pessoa e ativo), P4 (quebra entre blocos), P13 (funcionário), P14 (a sigla), V4 (o rótulo em `--muted-foreground`), V6 (número tabular), V8 (última linha sem divisória), M7 (o dado troca no lugar).
