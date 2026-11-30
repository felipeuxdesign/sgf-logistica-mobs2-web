# Gráficos e indicadores

O M2 mostra número de operação de um jeito só: o cartão de indicador com o número grande e tabular, o cartão de gráfico com o título e o subtítulo, a barra horizontal que compara, a régua de eficiência com as marcas dos níveis e o gráfico por hora em SVG próprio. Não há biblioteca de gráfico. O gráfico desenha pronto (nada cresce do zero), a cor de nível nunca vem sem a legenda, e todo número sai do mock.

O código: as classes em `src/ds/pecas.css:272-282` (`.tgx`), `:321` (`.sk`), `:353-379` (`.kp`, `.twn`, `.kvl`, `.br`), `:506-528` (`.chart`, `.htip`, `.efl` e a régua, `.trn`) e `:831-834` (o hover). O uso: `src/telas/T11-indicadores-operacionais/Operacao.jsx`, `Eventos.jsx`, `EventosDoVeiculo.jsx`, `pecas.jsx`, `dados.js` e `T11.css`; o gráfico por hora em `src/telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx`; os números das Violações e dos Registros de áreas em `T09.jsx:205-262` e `T10.jsx:208-250`; o `.kp` também nas Tripulações do Controle de passagem (`telas/T07-controle-de-passagem/Tripulacoes.jsx:51`). Os caminhos partem de `06-prototipo/app/src/`. Os Relatórios (T12) não têm gráfico: a prévia deles é tabela (`telas/T12-relatorios/pecas/Previa.jsx`).

Cada peça tem a página dela, desenhada nos dois temas: a `Indicador` (o cartão de indicador e o de turno) e a `Grafico` (o cartão de gráfico, a barra, a régua e o gráfico por hora). O dado de um registro que não é número de destaque fica na `ListaDeValores` (o rótulo e o valor) e na `LinhaDoTempo` (o que aconteceu, em ordem).

## As regras em uma página

- O número de destaque é tabular sempre (lei V6): `font-variant-numeric: tabular-nums` em todo `.kv`, `.tv`, `.trn-v b`, `.bn2`, `.efv`, `.chart-s` e no eixo.
- O cartão de indicador é `.kp`; o de gráfico é `.chart`; o de turno é `.trn`; o número pequeno de painel é `.twn`. Todos são cartões planos: `--surface`, borda `--border`, raio `--radius-md`, sem sombra (lei V7).
- A cor de nível é a do sinal: `--destructive` crítica, `--warning` atenção, `--success` adequada. Sempre com a legenda ou a etiqueta escrita ao lado.
- A barra de comparação é `--primary` (o lima no escuro, o roxo no claro). A barra que mede infração é `--destructive`.
- Sem dado, a meia-risca `–` em `--muted-foreground`. Nunca 0 no lugar de sem dado (o 0 só quando o dado é zero: `Alertas não tratados` antes da primeira entrega mostra `0` e `nenhum no dia`).
- Carregando, o esqueleto `.sk` no lugar e no tamanho do número, nunca o spinner no cartão.
- O gráfico não anima ao abrir nem ao trocar o recorte (movimento: 0).
- Toda variação diz contra o quê: a seta diz se subiu ou desceu, a cor diz se foi bom.

## O cartão de indicador, `.kp`

```html
<div class="kp">
  <span class="kl">Eficiência geral <button class="t11-ajuda" aria-label="Entregas no prazo sobre as previstas até agora. ...">(Info)</button></span>
  <span class="kv">77,1% <span class="tgx wrn"><i></i>Atenção</span></span>
  <span class="kd"><span class="dn">↓ −6,2 pontos</span><span>vs. quinta passada</span></span>
  <span class="kd">27 de 35 no prazo</span>
</div>
```

| Parte | Classe | Medida (`ds/pecas.css:354-361`) |
|---|---|---|
| O cartão | `.kp` | coluna, 6 entre as partes, `padding: 16px 20px`, `--surface`, borda `--border`, `--radius-md`, `min-width: 0` |
| O rótulo | `.kl` | 12 px, altura 16, peso 600, `--muted-foreground`; o ícone de 14 |
| O número | `.kv` | 26 px, altura 32, peso 600, tabular, `letter-spacing: -0.01em`; o que vem junto na linha, 8 depois, na base |
| O complemento | `.kv small` | 13 px, peso 500, `--muted-foreground` (o `de 35` de `32 de 35`) |
| A linha de baixo | `.kd` | 12 px, altura 16, `--muted-foreground`, tabular, 6 entre as partes; na tela, com `flex-wrap: wrap` (`Operacao.jsx:26-36`) |
| A variação boa | `.kd .up` | `--success-fg` |
| A variação ruim | `.kd .dn` | `--destructive-fg` |
| O cartão clicável marcado | `.kp.cl.on` | a borda e o anel de dentro de 1 em `--primary` (a regra existe no CSS; nenhuma tela usa) |

O nível vai na etiqueta `.tgx` ao lado do número (`ds/pecas.css:272-282`): a pílula de 22, 12 px, peso 500, com a bolinha de 6 na cor do texto: `.tgx.dst` (`Crítica`), `.tgx.wrn` (`Atenção`), `.tgx.suc` (`Adequada`). O mapa é `CLASSE_NIVEL` e `COR_NIVEL` (`telas/T11-indicadores-operacionais/dados.js:13-14`).

### Os cinco números da Operação

Do mock (`04-dados/mock/indicadores.json`, `indicadores`), montados em `telas/T11-indicadores-operacionais/dados.js:101-142`:

| Rótulo | Número | Linhas de baixo |
|---|---|---|
| `Eficiência geral` | `77,1%` com `Atenção` | `↓ −6,2 pontos` `vs. quinta passada`; `27 de 35 no prazo` |
| `Entregas realizadas` | `32` com `de 35` | `2 não-entregas`; `1 em atraso` |
| `Saída pontual da UO` | `66,7%` | `2 de 3 rotas até 10 min do previsto` |
| `Alertas não tratados` | `5` | `↑ +2` `vs. quinta passada`; `1 deles fora de escala` |
| `Km ocioso` | `7,7%` | `23,5 de 304,0 km rodados` |

Todos têm a Ajuda ao lado do rótulo, menos `Alertas não tratados`. Antes da primeira entrega (o caso T11-03), os números viram a meia-risca, com a linha de baixo dizendo por quê: `nenhuma entrega vencida`, `nenhuma vencida ainda`, `a primeira sai às <hh:mm>`, `nenhum no dia` (com o `0`) e `nada rodado ainda`. Num recorte que o mock não tem (filtrado ou outro dia), o número leva a meia-risca e a linha some (`src/telas/T11-indicadores-operacionais/dados.js:101-142`).

No computador, a grade é `minmax(0, 272fr) repeat(4, minmax(0, 208fr))` com 16 entre os cartões, até 2288 de largura; nos Eventos, cinco iguais; no tablet, três por linha; no celular, dois por linha com 8 entre eles e o primeiro na linha inteira, e o cartão dos Eventos com `padding: 12px 14px` (`telas/T11-indicadores-operacionais/T11.css:56-62`). Carregando ou sem número, fora do celular, a linha da grade fica com 136 de altura, pra não pular (`T11.css:64`). Abaixo de 360 de largura, a comparação quebra por dentro (`T11.css:66-69`).

### A variação

```js
// telas/T11-indicadores-operacionais/dados.js:34-40
function variacao(v, { casas = 0, sufixo = '', bomSubir, menosNaQueda = true }) {
  if (v == null) return null;
  const abs = numero(Math.abs(v), casas);
  const txt = v < 0 ? `↓ ${menosNaQueda ? '−' : ''}${abs}${sufixo}` : `↑ +${abs}${sufixo}`;
  const bom = v < 0 ? !bomSubir : bomSubir;
  return { txt, cls: bom ? 'up' : 'dn' };
}
```

- A seta (`↑`, `↓`) diz a direção; o sinal é o menos de verdade (`−`, U+2212) e o mais (`+`). Nos Eventos, a queda vem sem o sinal, só com a seta (`↓ <n>%`, `menosNaQueda: false`, com uma casa e o `%`; `src/telas/T11-indicadores-operacionais/dados.js:340`).
- A cor diz se foi bom: `.up` (`--success-fg`) ou `.dn` (`--destructive-fg`). Eficiência que sobe é boa; alerta e evento que sobem são ruins.
- Depois da variação, sempre `vs. <o dia de comparação>` (`vs. quinta passada`). Variação e resto não quebram por dentro (`white-space: nowrap` em cada um); a linha quebra entre os dois. A única exceção: no celular, os cartões de cada tipo dos Eventos mostram só a variação, sem o `vs.` (`Eventos.jsx:35`).

### Os números dos Eventos

A aba Eventos de condução tem cinco `.kp` (`src/telas/T11-indicadores-operacionais/dados.js:340-345`, `Eventos.jsx:30-40`): `Eventos no período` (a variação e `<n> km rodados`), `EPK geral` (com a Ajuda `Eventos a cada 100 km rodados.` e a linha `eventos a cada 100 km`; o lugar do marcador da base do EPK fica vazio, 20 de altura, lei P9) e um cartão por tipo de evento (a variação e `EPK <n>`). No celular, a Ajuda dos Eventos sai.

### A ajuda do indicador

O ícone `Info` de 14 ao lado do rótulo (`Ajuda({ texto })`, `telas/T11-indicadores-operacionais/pecas.jsx:19-36`): o botão `.t11-ajuda` de 14 × 14, sem borda e sem fundo, na cor do rótulo, cursor `default`, com o texto da conta no `aria-label` e na dica. Com mouse, a dica abre parado (`--delay-tip`, 300 ms) e com o foco; no toque, abre num toque e fecha no toque fora. O alvo de toque cresce pra `--touch` (44) com margem negativa de 15, sem mexer no desenho (`T11.css:46-48`). Os textos são os do mock (`como_e_calculado`): `Entregas no prazo sobre as previstas até agora. No prazo é dentro da janela do cliente.` A mesma Ajuda vai no cabeçalho das colunas `No prazo` e `Km ocioso` da tabela `Por rota` e na coluna `EPK` da tabela `Por regional`.

O aviso de parcial (`.bn.inf`, `Operacao.jsx:204-218`) diz `Parcial até 11:20` e `35 das 63 entregas previstas no dia já deveriam ter acontecido, e só elas contam. Os números fecham às 23:59.`, com o link `Como é calculado` (`.lk`, `aria-haspopup="dialog"`; no computador, na área das ações, ao lado do X; no celular, no fim do texto) e o X `Fechar` (`bt g io sm`). Antes da primeira entrega, o título é `O dia ainda não começou`.

O `Como é calculado` abre o popover (`role="dialog"`, `aria-label="Como é calculado"`, `.pop.cpop.cam-pop`) alinhado pela direita do link, 24 acima do topo dele, a 8 das bordas da janela, com o título `Como é calculado`, a conta de cada número numa lista `.kvl` de duas colunas (96 e o resto; a `.kvl` comum tem 128) que rola por dentro, e o rodapé do mock: `Crítica abaixo de 60%, atenção de 60% a 85%, adequada 85% ou mais.` O `Esc` (que devolve o foco ao link), o clique fora e o próprio link fecham. No celular, vira folha de baixo com o rodapé no pé (`src/telas/T11-indicadores-operacionais/pecas.jsx:99-164`).

### As variantes do cartão

- **Violações e Registros de áreas** (`telas/T09-violacoes-e-ocorrencias/T09.jsx:206-212`, `telas/T10-registros-de-areas/T10.jsx:208-214`): o `.kp` mais justo, com `style` inline (não há classe no `ds/`): `padding: 12px 16px`, o número em 24 px com altura 32, e a bolinha `.dot` de 8 na cor do sinal antes do rótulo. As Violações têm quatro, numa grade de quatro com 12 entre eles (dois por linha no celular, e dois por linha acima de 1440, ao lado dos gráficos; `T09.css:22-29`): `Total` (sem bolinha, `em <data>`), `Não tratados` (`--destructive`, `aguardam tratativa`), `Em aberto` (`--warning`, `com alguém cuidando`), `Tratados` (`--success`, `<n>% do dia`, ou `nenhum no dia`). Os Registros de áreas têm cinco: `Registros` (sem bolinha; no celular, na linha inteira), `Viraram infração` e `Em curso agora` (`--destructive`), `Tempo em infração` (sem bolinha, `soma das infrações`) e `Envios com falha` (`--warning`); as linhas de baixo dizem o que o número conta (`entradas e saídas em <período>`, `<n> abaixo da tolerância`, `nenhum ativo dentro agora`, `o período já fechou`, `nenhuma falha`; `telas/T10-registros-de-areas/dados.js:86-95`). Carregando, nas Violações, o número vira o esqueleto de 40 × 24 e a linha, 96 × 10.
- **O número de painel, `.twn`** (`ds/pecas.css:363-367`): coluna com 4 entre as partes, `padding: 14px 16px`, `--surface` com a borda e `--radius-md`, o rótulo `.kl` (12 px, altura 16, peso 600, `--muted-foreground`), o número `.tv` em 20 px, altura 28, peso 600, tabular, e a linha `.tp` em 12 px `--muted-foreground`, tabular (com `em` em peso 600). É o número pequeno dentro de painel e modal: o painel da área (com `padding: 10px 12px` e o número em 16 px, altura 24; `telas/T01-areas/pecas/PainelDaArea.jsx:68-75`), os eventos do veículo (`padding: 10px 12px`, `EPK <n>` na linha; `telas/T11-indicadores-operacionais/EventosDoVeiculo.jsx:65-73`) e a viagem (`telas/T08-gestao-de-viagens/pecas/Detalhe.jsx:30-33`).

## O cartão de turno, `.trn`

`telas/T11-indicadores-operacionais/Operacao.jsx:58-80`, `ds/pecas.css:523-529`. Quatro turnos de 6 h numa linha, com 16 entre eles (no celular, dois a dois, com 8; no tablet e no celular, o cabeçalho e o número quebram de linha sem vazar; `T11.css:74-79`), parcial durante o dia. Carregando, o turno mostra o nome e a faixa, e embaixo os esqueletos de 72 × 22 e 160 × 10.

| Parte | Classe | Medida |
|---|---|---|
| O cartão | `.trn` | coluna, 8 entre as partes, altura mínima 116, `padding: 14px 16px` |
| O cabeçalho | `.trn-h` | 13 px, altura 20, 8 entre as partes: o nome em peso 600 (`Manhã`), a faixa em 12 px `--muted-foreground`, tabular (`06h–12h`, com a meia-risca) e, no turno que contém a hora do corte, a etiqueta `Em andamento` (`.tgx.inf`) |
| O número | `.trn-v b` | 20 px, altura 28, peso 600, tabular, com a etiqueta do nível 10 depois |
| A linha | `.trn-s` | 12 px, altura 16, `--muted-foreground`, tabular: `Realizadas 91,4% · 32 de 35 entregas` |

Sem número, a linha diz por quê, encostada embaixo: `Sem operação prevista` (a `Madrugada`), `Não iniciado` (`Tarde`, `Noite`), ou a meia-risca fora do dia do mock.

## O cartão de gráfico, `.chart`

```html
<div class="chart">
  <div class="chart-h"><span class="chart-t">Não-entregas por motivo</span><span class="chart-s">2 até 11:20</span></div>
  ...o gráfico...
  <span class="hl" style="margin-top:auto;padding-top:10px;border-top:1px solid var(--border)">a nota do gráfico</span>
</div>
```

| Parte | Classe | Medida (`ds/pecas.css:507-510`) |
|---|---|---|
| O cartão | `.chart` | coluna, 12 entre as partes, `padding: 16px 20px 14px`, `--surface`, borda `--border`, `--radius-md`, `min-width: 0` |
| O cabeçalho | `.chart-h` | linha na base, título à esquerda, subtítulo à direita, 12 entre eles |
| O título | `.chart-t` | 13 px, altura 18, peso 600, `--foreground` |
| O subtítulo | `.chart-s` | 12 px, altura 16, `--muted-foreground`, tabular: a conta do recorte ou o que o gráfico faz (`clique filtra a fila`, no celular `toque filtra a fila`) |
| A nota | `.hl` no pé | encostada embaixo, 10 acima da linha `--border` |

As notas e os subtítulos reais: `Motivos do grupo Não-entrega, de Parâmetros · Motivos. Só entram os usados no dia.`; `Pelo total dos tipos marcados no filtro. O EPK ao lado mostra quem tem mais evento pra cada km que roda.`; `os tipos na linha de baixo`; `clique filtra · registro só vira infração depois da tolerância do lote`.

O `Eficiência por rota` põe o botão de ordem no lugar do subtítulo, com o cabeçalho centrado na vertical. O `Funcionários com mais eventos` (`Eventos.jsx:106-125`) é um `.chart` com uma tabela `.tbl` dentro (a posição em `--muted-foreground` em 36, a matrícula e o nome com os tipos na linha de baixo, o total em peso 600), `padding-bottom: 6px`.

No computador, os dois gráficos da Operação dividem a linha em `minmax(0, 696fr) minmax(0, 456fr)`; os dos Eventos, meio a meio; no tablet deitado, `584fr` e `384fr` (os Eventos, meio a meio); sem caber, e no celular, um embaixo do outro, com 16 entre eles (8 no celular); até 2288 de largura (`T11.css:84-89`).

## A barra horizontal, `.br`

A comparação de quantidades por categoria (`ds/pecas.css:372-380`, `:831`):

| Parte | Medida |
|---|---|
| A linha `.br` | grade `minmax(0, 1fr) 120px 40px`, 12 entre as colunas, 36 de altura, `padding: 0 10px`, `--radius-sm`, 13 px |
| O trilho `.bk` | 6 de altura, `--radius-full`, `--surface-muted` |
| A barra `.bk i` | a altura toda, `--radius-full`, `--primary`; a largura é a parte do maior (o maior é 100%) |
| O número `.bn2` | à direita, tabular, `--muted-foreground` |
| No mouse em cima (`hover: hover`), e `.br.hv` | o fundo `--surface-muted` |
| Marcada, `.br.on` | o fundo `--primary-soft`, o texto e o número em `--primary`, peso 500 |
| Zerada, `.br.zr` | o texto e o número em `--subtle-foreground` |

A lista de barras fica num bloco com `margin: 0 -10px`, pra o texto alinhar com o título do cartão. Onde está:

- `Não-entregas por motivo` (Indicadores): grade `minmax(0, 1fr) 120px 24px` (abaixo de 360 de largura, 64 no meio; `T11.css:66-69`); o subtítulo `2 até 11:20` (sem nenhuma, `nenhuma até 11:20`); sem nenhuma, a frase centrada `Nenhuma não-entrega ainda.`; a nota do pé `Motivos do grupo Não-entrega, de Parâmetros · Motivos. Só entram os usados no dia.`; a linha não é clicável (`Operacao.jsx:241-262`).
- `UOs com mais eventos` (Indicadores, Eventos): o subtítulo `<n> UOs` e a coluna a mais com o EPK (`EPK <n>`, ou `EPK –` sem número, alinhado à esquerda), na grade `minmax(0, 1fr) 72px 200px 40px` no computador, `minmax(0, 1fr) 68px 120px 36px` no tablet e `minmax(0, 1fr) 64px 48px 28px` no celular (`Eventos.jsx:18`, `:87-104`); a linha não é clicável.
- `Por alerta` (Violações): o subtítulo `clique filtra a fila` (no celular, `toque filtra a fila`); cada linha é um botão `.br.t09-br` de 28 de altura, grade `minmax(0, 1fr) 80px 24px` (o nome com o ícone do tipo de 14 em `--muted-foreground`, a barra de 80 e o número de 24); o clique filtra a fila só por aquele tipo (`aria-pressed`), e o clique no tipo que já é o único filtro tira o filtro; o tipo sem alerta fica `.zr` e segue clicável. O nome acessível diz o número e o que o clique faz: `Entrada em área proibida: 1 alerta. Filtrar a fila` (marcado, `Tirar o filtro`) (`T09.jsx:221-252`; `telas/T09-violacoes-e-ocorrencias/T09.css:34-42`). O foco é o anel `--focus-ring` pra dentro. No toque, o alvo cresce 8 em cima e embaixo. Carregando, cada linha mostra o nome apagado, o trilho vazio e o esqueleto de 12 × 10 no número.
- `Por área` (Registros de áreas): o subtítulo `clique filtra · registro só vira infração depois da tolerância do lote` (no celular, `toque filtra`); em colunas, três por linha separadas pela borda (no celular, uma embaixo da outra, com 12 entre elas), cada uma um botão com o nome (peso 600, cortado com reticências), o número à direita (`.hl`, tabular), o uso embaixo e a barra de 6 em `--destructive`; no hover, `--surface-muted`; marcada (`aria-pressed`), o fundo `--primary-soft` e o nome em `--primary`; o nome acessível termina em `Filtrar a lista` ou `Tirar o filtro` (`T10.jsx:238-250`, `telas/T10-registros-de-areas/T10.css:26-42`).

## A régua de eficiência, `.efl`

O gráfico `Eficiência por rota` (`Operacao.jsx:92-115`, `:228-240`; `ds/pecas.css:512-522`, `:834`): uma linha por rota, da pior pra melhor, e a sem número no fim.

| Parte | Medida |
|---|---|
| A lista `.efl` | coluna, 2 entre as linhas |
| A linha `.efr` (um botão) | grade `56px minmax(0, 1fr) 44px`, 14 entre as colunas, 36 de altura, `padding: 0 10px`, `--radius-sm`, 13 px; o hover em `--surface-muted` |
| A rota `b` | peso 600 (`R-014`) |
| O trilho `.eft` | 8 de altura, `--radius-full`, `--surface-muted` |
| A barra `.eft i` | a largura é a eficiência em %, a cor é a do nível (`COR_NIVEL`) |
| As marcas `.efk` | 2 × 16, `--neutral-dot`, 4 acima do trilho, nas fronteiras dos níveis do mock (60 e 85) |
| O valor `.efv` | à direita, tabular (`80,0%`, a R-014) |
| A legenda `.eflg` | embaixo, 10 abaixo da linha `--border`: a bolinha de 10 na cor e o texto, 12 px `--muted-foreground`, com 6 por 16 entre os itens |

- O texto da legenda sai dos níveis do mock (`src/telas/T11-indicadores-operacionais/dados.js:18-21`): `Crítica · abaixo de 60%`, `Atenção · de 60% a 85%`, `Adequada · 85% ou mais`.
- A rota sem número fica com o código em `--muted-foreground`, a frase do porquê no lugar da barra (`não iniciada · sai às 12:00 e entra quando tiver entrega prevista`, a R-031 do mock) e a meia-risca no valor.
- O clique abre a rota na Gestão de viagens; a dica e o nome acessível dizem isso: `Abrir a R-014 na Gestão de viagens`; o nome acessível começa pela rota e o número (`R-014: 80,0%. Abrir a R-014 na Gestão de viagens`; sem número, a frase do porquê ou `sem número`).
- O botão de ordem no cabeçalho (`bt g sm lead`, o ícone `ArrowUpDown`): o rótulo diz a ordem de agora, `Pior → melhor` (a de abrir) ou `Melhor → pior`, e o clique inverte; a tabela `Por rota` segue a mesma ordem (o cabeçalho `Eficiência` ordena junto). Carregando, ou sem nenhuma rota com número, ele apaga (`.ds`, `aria-disabled`) com a dica `Nenhuma rota tem número ainda` (lei P7).

## O gráfico por hora

`PorHora({ porHora, carregando })` (`telas/T09-violacoes-e-ocorrencias/pecas/PorHora.jsx`): o `Alertas por hora` das Violações, em SVG próprio, na largura do cartão.

| Medida | Valor | Linha |
|---|---|---|
| A altura | 150 | `:8` |
| A linha do zero | y 126, contínua, traço de 1 em `--border` | `:9`, `:49` |
| A linha do topo | y 8, tracejada 3/3 em `--border` | `:10`, `:53` |
| A linha do meio | a metade da escala, tracejada 3/3 em `--border` | `:51` |
| O começo do eixo | x 24; o fim, 2 antes da borda | `:11`, `:29` |
| Os números da escala | `0`, a metade e o topo, em 12 px, `--muted-foreground`, tabular, alinhados à direita em x 16 | `:50-54` |
| A escala | o topo é o maior número arredondado pra cima até par, no mínimo 4 | `:28` |
| As barras | uma por hora, de `00h` a `23h`, com 4 de folga (2 de cada lado), raio 2, em `--primary` | `:55-58` |
| As horas | `00h`, `06h`, `12h` e `18h` no meio da coluna, e `23h` encostado no fim, em 12 px `--muted-foreground` | `:59-62` |

- A hora sem alerta fica vazia (sem barra, sem alvo).
- O número aparece na dica do gráfico, `.htip` (`ds/pecas.css:511`): a caixa em `--border` com a borda `--border-strong`, 12 px, altura 16, `padding: 6px 10px`, `--radius-sm`, sombra `--shadow-md`, presa em cima da barra (8 acima do topo dela), com a hora em peso 600, o ponto do meio e a conta (`<hh>h · <n> alertas`; `1 alerta` no singular; `PorHora.jsx:41-42`, `:77`). Entra e sai como a dica (`.cam-dica`, `--dur-fast`).
- Com mouse, a dica abre depois de `--delay-tip`; no toque, abre na hora e o segundo toque fecha; no teclado, cada hora com alerta é alcançável por Tab (`tabIndex` 0) e a dica abre com o foco visível. A barra apontada clareia pra `--primary-hover` em `--dur-fast`.
- O gráfico não filtra. O acessível: o SVG é `role="img"` com `aria-label="Alertas por hora"`, e cada coluna com alerta, `role="img"` com o mesmo texto da dica.
- O subtítulo do cartão diz o dia e a conta (`textoDoDia`, `telas/T09-violacoes-e-ocorrencias/dados.js:184-188`): `<data curta> · <n> alertas até 11:20` no dia de hoje, `<data curta> · <n> alertas` num dia fechado (`1 alerta` no singular), ou `<data curta> · nenhum alerta`.
- Carregando, o gráfico inteiro vira um esqueleto de 150 de altura na largura do cartão, com `--radius-sm`, e o subtítulo, um de 132 × 10 (`PorHora.jsx:47`, `T09.jsx:257-262`). Os dois gráficos das Violações ficam numa faixa de 252 de altura (`T09.css:26`).
- A largura é medida na hora (`ResizeObserver`): o SVG redesenha no tamanho novo do cartão.

## As cores dos gráficos

| Papel | Token | Onde |
|---|---|---|
| A barra de quantidade | `--primary`; a apontada no gráfico por hora, `--primary-hover` | `.br`, o gráfico por hora |
| O nível crítico, de atenção, adequado | `--destructive`, `--warning`, `--success` | a régua de eficiência, a etiqueta `.tgx` |
| A infração | `--destructive` | `Por área` |
| O trilho, a grade, o eixo | `--surface-muted`, `--border` | `.bk`, `.eft`, as linhas do gráfico por hora |
| As marcas dos níveis | `--neutral-dot` | `.efk` |
| O texto do eixo e da legenda | `--muted-foreground` | |
| A variação boa e a ruim | `--success-fg`, `--destructive-fg` | `.kd .up`, `.kd .dn` |

As séries `--series-1` a `--series-5` (`tokens.css:57-61`) são a cor de cada ativo no mapa do Replay e do Controle de passagem; nenhum gráfico usa série. Gráfico novo com mais de uma série usa `--series-1` a `--series-5`, nessa ordem, sempre com a legenda.

## Os estados

| Estado | O que aparece |
|---|---|
| Carregando | o esqueleto `.sk` (`--surface-muted`, 12 de altura, `--radius-xs`) no lugar de cada parte, no tamanho dela: o número 56 × 26, as linhas 112 × 10 e 80 × 10 (`Operacao.jsx:42-47`); o gráfico, um bloco que ocupa o cartão (`.t11-sk-grafico`), e a linha dos gráficos com 261 de altura (`T11.css:96-100`); o aviso, 68 (128 no celular). O título do cartão fica; o subtítulo vira esqueleto de 72 × 10 |
| Sem dado | a meia-risca `–` em `--muted-foreground` (`Traco`, `src/telas/T11-indicadores-operacionais/pecas.jsx:17`); o turno e a rota dizem por quê (`Não iniciado`, `Sem operação prevista`, `não iniciada · sai às ...`) |
| Vazio do gráfico | a frase centrada no corpo do cartão, `.hl` (`Nenhuma não-entrega ainda.`); a nota do pé fica |
| Vazio do recorte | a tela troca os números pelo `Estado` com o ícone e a ação (`Nenhum evento de condução no recorte`, `Limpar filtros`; `Eventos.jsx:163-173`) |
| Parcial do dia | o aviso `.bn.inf` em cima dos números, com o link `Como é calculado` e o X |

## O que fazer e o que não fazer

| Faça | Não faça |
|---|---|
| O número em `.kv` com `tabular-nums` | Número proporcional, que dança quando troca |
| A cor do nível junto com o nome (`77,1%` `Atenção`) ou com a legenda | Cor sozinha dizendo o que é bom ou ruim |
| `↓ −6,2 pontos` `vs. quinta passada` | Variação sem contra o quê, ou com `-` de hífen |
| `–` sem dado | `0` ou `0%` no lugar de sem dado |
| O esqueleto no tamanho do número | Spinner dentro do cartão, ou o cartão sumindo |
| O gráfico pronto ao abrir | Barra crescendo do zero, linha se desenhando |
| A dica do gráfico com o número exato e a unidade (`1 alerta`, `<n> alertas`) | O número só no hover num aparelho de toque (no toque, ele abre num toque) |
| O cartão plano, `--surface` com a borda | Sombra ou vidro em cartão de indicador |

## As leis que regem

V6 (número tabular), V7 (sombra só no que flutua), P6 (o estado no mesmo lugar), P7 (o bloqueado explica), P9 (nada de nota do protótipo na tela: o marcador âmbar da regional e da base do EPK não entra, e o lugar dele fica vazio; `Eventos.jsx:3`), M1 a M9 (o gráfico desenha pronto: `03-design-system/movimento.md`, a linha Gráfico).
