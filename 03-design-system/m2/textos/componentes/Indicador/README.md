O cartão de indicador do M2: o número de operação que se lê de longe, num cartão plano, com o rótulo em cima, o número grande e tabular no meio e, embaixo, as linhas que dizem o que ele conta e contra o quê. O cartão de turno (`.trn`) é o primo dele: o mesmo cartão plano, com a faixa de horas e o número de cada turno do dia.

É peça de CSS: não existe componente React `Indicador`. A tela monta o `div.kp` com o `span.kl` (o rótulo), o `span.kv` (o número) e um ou mais `span.kd` (as linhas de baixo), e o `div.trn` com o `span.trn-h`, o `span.trn-v` e o `span.trn-s` (`src/telas/T11-indicadores-operacionais/Operacao.jsx:38-80`). O CSS mora em `06-prototipo/app/src/ds/pecas.css`, linhas 354 a 362 (o `.kp`) e 522 a 528 (o `.trn`); o nível vai na etiqueta `.tgx` (`src/ds/pecas.css:272-282`). As regras de todo número de operação estão na seção 18, Gráficos e indicadores.

## Quando usar

- **O número que resume a tela, em cima dela**: os cinco da Operação e os cinco dos Eventos de condução, nos Indicadores operacionais (`src/telas/T11-indicadores-operacionais/Operacao.jsx:38-56`, `src/telas/T11-indicadores-operacionais/Eventos.jsx:30-40`); os quatro das Tripulações, no Controle de passagem (`src/telas/T07-controle-de-passagem/Tripulacoes.jsx:41-59`); os quatro das Violações e ocorrências e os cinco dos Registros de áreas, no cartão justo (`src/telas/T09-violacoes-e-ocorrencias/T09.jsx:206-220`, `src/telas/T10-registros-de-areas/T10.jsx:208-237`).
- **O número de cada turno do dia**: o `.trn`, quatro turnos de 6 h numa linha (`src/telas/T11-indicadores-operacionais/Operacao.jsx:224-226`).
- **Quando o número precisa dizer contra o quê**: a variação na linha de baixo, com a seta, o sinal e o `vs.`.

## Quando não usar

- **Dentro de painel, de modal ou do detalhe da viagem**: é o número de painel, `.twn` (`src/ds/pecas.css:363-367`), menor, com o `.tv` de 20 e a linha `.tp`.
- **Pra comparar categorias** (quanto cada motivo, cada alerta, cada área): é a barra horizontal `.br`, do Gráfico.
- **Como filtro**: os números não são controle (`09-interacao/telas/T11.md:20`, `09-interacao/telas/T09.md:19`, `09-interacao/telas/T10.md:16`). O que filtra a tela é a barra do Por alerta e a área do Por área, no Gráfico; o `.kp.cl.on` existe no CSS, sem tela que o use.
- **Com sombra ou vidro**: o cartão é plano (lei V7).
- **Pra um número que o mock não tem**: a tela não recalcula o que o mock guarda; sem dado, a meia-risca (`src/telas/T11-indicadores-operacionais/dados.js:1-4`).

## Anatomia

```
div.kp                       o cartão: coluna, 6 entre as partes
  span.kl                    o rótulo
    Eficiência geral
    button.t11-ajuda         a Ajuda: o ícone Info de 14, com a conta no aria-label e na dica
  span.kv                    o número
    77,1%
    small                    o complemento (de 35) ou a unidade (min)
    span.tgx.wrn > i         o nível, com a bolinha e o nome (Atenção)
  span.kd                    a linha de baixo
    span.dn   ↓ −6,2 pontos  a variação: a seta, o sinal e o número
    span      vs. quinta passada
  span.kd                    27 de 35 no prazo

div.trn                      o cartão de turno
  span.trn-h                 Manhã  06h–12h  [Em andamento]
  span.trn-v                 77,1%  [Atenção]
  span.trn-s                 Realizadas 91,4% · 32 de 35 entregas
```

| Parte | Valor | De onde |
|---|---|---|
| Cartão `.kp` | coluna com 6 entre as partes, respiro 16 20 (`--space-4` e `--space-5`), fundo `--surface`, contorno 1 em `--border`, raio `--radius-md`, `min-width: 0`, sem sombra | `src/ds/pecas.css:354` |
| Rótulo `.kl` | 12 px, altura 16, peso 600, `--muted-foreground`; 6 até o ícone, de 14 | `src/ds/pecas.css:355-356` |
| Número `.kv` | 26 px, altura 32, peso 600, tabular, `letter-spacing: -0.01em`; o que vem junto fica 8 depois (`--space-2`), alinhado na base | `src/ds/pecas.css:357` |
| Complemento `.kv small` | 13 px, peso 500, `--muted-foreground`: o `de 35` de `32 de 35` e a unidade `min` do Motor ocioso | `src/ds/pecas.css:358`, `src/telas/T11-indicadores-operacionais/Operacao.jsx:20`, `src/telas/T07-controle-de-passagem/Tripulacoes.jsx:53` |
| Nível | a etiqueta `.tgx` de 22 com a bolinha de 6 na cor do texto: `.dst` Crítica, `.wrn` Atenção, `.suc` Adequada | `src/ds/pecas.css:272-282`, `src/telas/T11-indicadores-operacionais/dados.js:13` |
| Linha `.kd` | 12 px, altura 16, `--muted-foreground`, tabular, 6 entre as partes; na tela, com `flex-wrap: wrap` | `src/ds/pecas.css:359`, `src/telas/T11-indicadores-operacionais/Operacao.jsx:26-36` |
| Variação | `.up` (boa) em `--success-fg`; `.dn` (ruim) em `--destructive-fg` | `src/ds/pecas.css:360-361` |
| Clicável marcado `.kp.cl.on` | a borda e o anel de dentro de 1 em `--primary` | `src/ds/pecas.css:362` |
| Ajuda `.t11-ajuda` | o botão do tamanho do ícone (14 × 14), sem borda e sem fundo, na cor do rótulo, cursor `default` | `src/telas/T11-indicadores-operacionais/T11.css:46` |
| Turno `.trn` | coluna com 8 entre as partes, altura mínima 116, respiro 14 16, `--surface`, contorno `--border`, `--radius-md` | `src/ds/pecas.css:523` |
| Cabeçalho `.trn-h` | 13 px, altura 20, 8 entre as partes: o nome em peso 600, a faixa em 12 px `--muted-foreground`, tabular, e a etiqueta `Em andamento` (`.tgx.inf`) no turno da hora do corte | `src/ds/pecas.css:524-526`, `src/telas/T11-indicadores-operacionais/Operacao.jsx:61-64` |
| Número `.trn-v b` | 20 px, altura 28, peso 600, tabular, com a etiqueta do nível 10 depois | `src/ds/pecas.css:527-528` |
| Linha `.trn-s` | 12 px, altura 16, `--muted-foreground`, tabular | `src/ds/pecas.css:529` |

Com o `small`, o número ocupa 36 e o cartão fica com 136: o `small` herda a altura de linha de 32 do `.kv` e desce pra alinhar na base (medido na prévia; o `.kv` com a etiqueta fica com 33, e o cartão de duas linhas sem `small`, com 132).

### As variantes

| Onde | O que muda | De onde |
|---|---|---|
| Operação | cinco números, com a Ajuda em quatro (não em `Alertas não tratados`). No computador, `minmax(0, 272fr) repeat(4, minmax(0, 208fr))` com 16 entre eles; no tablet, três por linha; no celular, dois por linha com 8 entre eles e o primeiro na linha inteira | `src/telas/T11-indicadores-operacionais/T11.css:56-61` |
| Eventos de condução | cinco números iguais; a queda sem o sinal (`↓ 1,5%`); o `EPK geral` com a Ajuda e o lugar vazio do marcador da base do EPK, de 20 (lei P9). No celular, sem a Ajuda, o tipo sem o `vs.` e o respiro 12 14 | `src/telas/T11-indicadores-operacionais/Eventos.jsx:30-40`, `src/telas/T11-indicadores-operacionais/T11.css:62`, `src/telas/T11-indicadores-operacionais/T11.css:71` |
| Tripulações | quatro números, a unidade no `small` e a Ajuda num `span.t07-ajuda`; no celular, sem a Ajuda e com o texto curto | `src/telas/T07-controle-de-passagem/Tripulacoes.jsx:31-59`, `src/telas/T07-controle-de-passagem/T07.css:164-170` |
| Violações e ocorrências | o cartão justo, por `style` inline: respiro 12 16, o número em 24 com altura 32 e a bolinha `.dot` de 8 na cor do sinal antes do rótulo. Quatro numa linha, com 12 entre eles; a partir de 1440 no computador, dois a dois, ao lado dos gráficos, numa faixa de 252 (`src/telas/T09-violacoes-e-ocorrencias/T09.jsx:205`); no celular, dois por linha, com 8 entre eles | `src/telas/T09-violacoes-e-ocorrencias/T09.jsx:206-220`, `src/telas/T09-violacoes-e-ocorrencias/T09.css:19-29`, `src/ds/pecas.css:393` |
| Registros de áreas | o mesmo cartão justo, cinco dividindo a linha; de 768 a 999, três por linha; no celular, dois por linha, com `Registros` na linha inteira | `src/telas/T10-registros-de-areas/T10.jsx:208-237`, `src/telas/T10-registros-de-areas/T10.css:15-23` |

## Estados

| Estado | Como fica |
|---|---|
| Com número | o número, o nível (onde tem) e as linhas de baixo |
| Carregando | o rótulo fica, com a Ajuda; no lugar do número e das linhas fica o esqueleto `.sk`, parado: 56 × 26, 112 × 10 e 80 × 10 (`src/telas/T11-indicadores-operacionais/Operacao.jsx:43-47`); nas Violações, 40 × 24 e 96 × 10 (`src/telas/T09-violacoes-e-ocorrencias/T09.jsx:209-210`); no turno, o nome e a faixa ficam e embaixo vão 72 × 22 e 160 × 10 (`src/telas/T11-indicadores-operacionais/Operacao.jsx:65-69`) |
| Sem número | a meia-risca `–` em `--muted-foreground` (`src/telas/T11-indicadores-operacionais/pecas.jsx:17`), com a linha que diz por quê. Antes da primeira entrega (o caso T11-03): `nenhuma entrega vencida`, `nenhuma vencida ainda`, `a primeira sai às 06:00` e `nada rodado ainda`. Num recorte que o mock não tem (filtrado ou outro dia), a meia-risca e nenhuma linha (`src/telas/T11-indicadores-operacionais/dados.js:97-138`) |
| Zero de verdade | o `0` só quando o dado é zero: `Alertas não tratados` antes da primeira entrega mostra `0` e `nenhum no dia` (`src/telas/T11-indicadores-operacionais/dados.js:127-131`) |
| Turno sem número | a linha encostada embaixo: `Sem operação prevista` (a `Madrugada`), `Não iniciado` (`Tarde` e `Noite`), ou a meia-risca fora do dia do mock (`src/telas/T11-indicadores-operacionais/dados.js:146-151`) |
| Turno em andamento | a etiqueta `Em andamento` no turno que contém a hora do corte (`src/telas/T11-indicadores-operacionais/dados.js:147`) |
| Clicável marcado | `.kp.cl.on`: a borda e o anel em `--primary`; o clique de novo desmarca |

## O comportamento

- **O número não é controle.** Os cinco da Operação, os quatro turnos e os números dos Eventos, das Violações e dos Registros de áreas só mostram (`09-interacao/telas/T11.md:20`, `09-interacao/telas/T11.md:36`, `09-interacao/telas/T09.md:19`, `09-interacao/telas/T10.md:16`): sem fundo no mouse em cima e sem cursor de mão.
- **O número é o recorte do mock como está.** Nos Indicadores, os cinco números e os turnos existem só pra UC inteira, no dia do mock; filtrado, ou noutro dia, o número leva a meia-risca (`src/telas/T11-indicadores-operacionais/dados.js:97`). Nas Violações e nos Registros de áreas, os números contam o dia (ou o período) inteiro da UC, qualquer que seja o filtro da lista (`src/telas/T09-violacoes-e-ocorrencias/T09.jsx:111-115`, `src/telas/T10-registros-de-areas/T10.jsx:154-158`).
- **A variação diz contra o quê** (`src/telas/T11-indicadores-operacionais/dados.js:34-40`): a seta diz se subiu (`↑`) ou desceu (`↓`), o sinal é o menos de verdade (`−`, U+2212) ou o mais, e a cor diz se foi bom (`.up`) ou ruim (`.dn`). Eficiência que sobe é boa; alerta e evento que sobem são ruins. Nos Eventos, a queda vem sem o sinal (`menosNaQueda: false`, `src/telas/T11-indicadores-operacionais/dados.js:340`). Depois da variação vem sempre o `vs.`: `vs. quinta passada`, `vs. período anterior`.
- **A variação e o resto não quebram por dentro** (`white-space: nowrap` em cada um): a linha quebra entre os dois (`src/telas/T11-indicadores-operacionais/Operacao.jsx:26-36`). No celular abaixo de 360, a comparação quebra por dentro, sem vazar (`src/telas/T11-indicadores-operacionais/T11.css:66-69`).
- **A Ajuda** (`src/telas/T11-indicadores-operacionais/pecas.jsx:19-36`) mostra a conta do número, com o texto do mock (`como_e_calculado`), no `aria-label` e na dica. Com mouse, a dica abre parada, depois de `--delay-tip`, e fecha ao sair e no clique; com o foco do teclado, abre na hora (`src/ds/Dica.jsx:15-20`, `src/ds/Dica.jsx:69-91`). A mesma Ajuda vai no cabeçalho das colunas `No prazo` e `Km ocioso` da tabela da Operação (`src/telas/T11-indicadores-operacionais/Operacao.jsx:126`, `src/telas/T11-indicadores-operacionais/Operacao.jsx:130`).
- **O turno em andamento** é o que contém a hora do corte, a `parcial_ate` do mock (11:20): a `Manhã` (`src/telas/T11-indicadores-operacionais/dados.js:141-157`).
- **O desenho não pula** (lei P6): carregando ou sem número, fora do celular, a linha dos números da Operação fica com 136 de altura, a do dia (`src/telas/T11-indicadores-operacionais/T11.css:64`, `src/telas/T11-indicadores-operacionais/Operacao.jsx:220`).
- **O clicável** (`.kp.cl`): o clique marca e filtra a tela, e o clique de novo desmarca (a nota da folha 10). Na prévia, o `Alertas não tratados` montado como `button` com `aria-pressed`.

## Teclado e leitor de tela

- O cartão não entra na ordem do Tab: só a Ajuda (`button.t11-ajuda`), com o anel de foco comum (`src/ds/app.css:14`); com o foco do teclado, a dica abre na hora.
- O leitor lê o cartão como texto, na ordem: o rótulo, o nome da Ajuda (a conta inteira), o número, o nível e as linhas de baixo. A variação é texto, com a seta e o sinal, sem nome à parte.
- O lugar do marcador dos Eventos é `aria-hidden` (`src/telas/T11-indicadores-operacionais/Eventos.jsx:37`).
- Nas Tripulações, a Ajuda é um `span` com `tabIndex` 0 e `role="img"`, com a conta no `aria-label` (`src/telas/T07-controle-de-passagem/Tripulacoes.jsx:31-34`).
- O clicável é `button` com `aria-pressed`, e o nome diz o número e o que o clique faz (`Alertas não tratados: 5. Tirar o filtro`), como a barra do Por alerta (`src/telas/T09-violacoes-e-ocorrencias/T09.jsx:241-242`).

## Toque e celular

- **A Ajuda abre num toque e fecha no toque fora** (`src/telas/T11-indicadores-operacionais/pecas.jsx:23-30`, `09-interacao/telas/T11.md:19`). Com `pointer: coarse`, o alvo cresce pra `--touch` (44) com a margem negativa de 15, sem mexer no desenho (`src/telas/T11-indicadores-operacionais/T11.css:48`). Medido com toque emulado, na tela e na prévia: o alvo de 44 × 44, o toque abre a dica e o toque fora fecha; o segundo toque no próprio ícone mantém a dica aberta.
- **No celular**, os números da Operação ficam dois por linha, com 8 entre eles e o primeiro na linha inteira, e os turnos, dois a dois (`src/telas/T11-indicadores-operacionais/T11.css:60-61`, `src/telas/T11-indicadores-operacionais/T11.css:76`); no tablet e no celular, o cabeçalho e o número do turno quebram de linha sem vazar (`src/telas/T11-indicadores-operacionais/T11.css:77-79`).
- **Os Eventos no celular** tiram a Ajuda e o `vs.` do cartão de cada tipo (`src/telas/T11-indicadores-operacionais/Eventos.jsx:33-35`), com o respiro 12 14 (`src/telas/T11-indicadores-operacionais/T11.css:62`). As Tripulações tiram a Ajuda e encurtam o texto (`src/telas/T07-controle-de-passagem/Tripulacoes.jsx:43-52`).
- Nada depende de mouse em cima: o número está sempre à vista, e a conta da Ajuda também abre no toque.

## Movimento

O cartão não anima: o número troca no lugar (lei M7). A dica da Ajuda entra e sai só com opacidade, em `--dur-fast`, depois da espera de `--delay-tip` com mouse (`src/ds/app.css:76-79`, `src/ds/Dica.jsx:15-20`). O esqueleto fica parado, sem brilho (`03-design-system/movimento.md:84`).

## O texto

- O rótulo é o nome do número, sem dois-pontos: `Eficiência geral`, `Entregas realizadas`, `Saída pontual da UO`, `Alertas não tratados`, `Km ocioso`.
- O número sai no formato brasileiro, pelos formatos do código (`77,1%`, `1.080`, `304,0`; `src/dados/formatos.js:10-13`).
- A linha de baixo diz o que o número conta, em minúsculas e sem ponto: `27 de 35 no prazo`, `2 não-entregas`, `1 deles fora de escala`, `23,5 de 304,0 km rodados`.
- A variação: `↓ −6,2 pontos` e `vs. quinta passada`; nunca o hífen no lugar do menos.
- A faixa do turno leva a meia-risca: `06h–12h`.

## Faça e não faça

| Faça | Não faça |
|---|---|
| O número em `.kv`, tabular | Número proporcional, que dança quando troca |
| O nível com a cor e o nome (`77,1%` `Atenção`) | A cor sozinha dizendo o que é bom ou ruim |
| `↓ −6,2 pontos` `vs. quinta passada` | A variação sem contra o quê, ou com o hífen |
| `–` sem dado, com a linha que diz por quê | `0` ou `0%` no lugar de sem dado |
| O esqueleto no tamanho do número | Spinner no cartão, ou o cartão sumindo |
| O cartão plano, `--surface` com a borda | Sombra ou vidro no cartão |
| A conta do número na Ajuda, com o texto do mock | A conta escrita no rótulo |

## Divergências conhecidas

- **A Ajuda das Tripulações não abre no toque.** O ícone do Controle de passagem é um `span.t07-ajuda` (`src/telas/T07-controle-de-passagem/Tripulacoes.jsx:31-34`), sem o `data-dica-no-toque` e sem a classe `.cab-i`, e a dica comum só abre no toque nesses casos ou no apagado (`src/ds/Dica.jsx:85-89`). No tablet de toque, onde ela aparece, o toque não abre a dica (medido na tela, no caso T07-10 em 960 com toque emulado: o toque dá o foco ao ícone, e a dica não abre). `09-interacao/telas/T07.md:116` diz que a dica abre no toque, e a dos Indicadores abre (`src/telas/T11-indicadores-operacionais/pecas.jsx:23-30`).
- **No celular, a Ajuda fica na Operação e sai dos Eventos e das Tripulações.** `src/telas/T11-indicadores-operacionais/Operacao.jsx:41` põe a Ajuda em qualquer largura; `src/telas/T11-indicadores-operacionais/Eventos.jsx:33` e `src/telas/T07-controle-de-passagem/Tripulacoes.jsx:52` tiram no celular.
- **O hífen largo na linha de baixo.** O `.kd` é tabular inteiro (`src/ds/pecas.css:359`), e na Inter o hífen ganha a largura de um algarismo: `2 não-entregas` fica com o hífen aberto (medido na prévia: 7,8 contra 5,5). O cabeçalho `Não-entregas` da tabela da Operação tira o tabular por isso (`src/telas/T11-indicadores-operacionais/Operacao.jsx:127`); o cartão, não.
- **No tablet, a segunda linha dos números pula 4.** A linha fixa de 136 (`src/telas/T11-indicadores-operacionais/T11.css:64`) é a do cartão com o `de 35`. No tablet, com três por linha, a segunda linha (`Alertas não tratados` e `Km ocioso`) tem 132 com o dado e 136 carregando ou antes da primeira entrega: a tabela de baixo sobe 4 quando o dado chega (medido na tela, em 900: a linha dos números tem 288 no caso T11-04 e 284 com o dado).
- **O dado entra sem a opacidade.** A tabela de movimento pede que o conteúdo entre no lugar do esqueleto com 120 de opacidade (`03-design-system/movimento.md:84`); nos Indicadores, o número troca o esqueleto direto, sem o `.cam-troca` (`src/ds/app.css:135-140`, `src/telas/T11-indicadores-operacionais/T11.jsx:84-85`).
- **O cartão justo é `style` solto.** As Violações e os Registros de áreas sobrescrevem o respiro e o número com `style` inline (`src/telas/T09-violacoes-e-ocorrencias/T09.jsx:207-209`, `src/telas/T10-registros-de-areas/T10.jsx:209-211`); o `.kv` do `ds` é de 26 (`src/ds/pecas.css:357`), e a variante não tem classe.
- **O cartão estica nos Indicadores.** No computador, os números crescem juntos, na proporção 272 e 208, até 2288 de largura (`src/telas/T11-indicadores-operacionais/T11.css:57`); `10-responsividade/regras.md:21-22` põe o cartão de indicador entre o que não cresce e manda a sobra de largura pra mais um cartão na linha, nunca pra cartão esticado.
- **`Saída pontual da UO` sem a sigla.** O rótulo leva o `UO` cru, sem a dica e sem o nome inteiro pro leitor de tela (`src/telas/T11-indicadores-operacionais/dados.js:119`); a lei P14 pede a sigla com o nome inteiro no rótulo curto.
- **O clicável não tem tela.** O `.kp.cl.on` está no CSS (`src/ds/pecas.css:362`) e na folha 10, e nenhuma tela usa: nas Violações e nos Registros de áreas, o que filtra é a barra do Por alerta e a área do Por área (`09-interacao/telas/T09.md:20`, `09-interacao/telas/T10.md:17`). Sem tela, o `.kp.cl` não tem fundo no mouse em cima nem foco próprio.

## De onde vem

- CSS: `06-prototipo/app/src/ds/pecas.css`, linhas 354 a 362 (o `.kp`), 522 a 528 (o `.trn`), 271 a 281 (o `.tgx`), 321 (o `.sk`) e 392 (o `.dot`); a Ajuda e as grades, `src/telas/T11-indicadores-operacionais/T11.css:46-79`.
- Uso real: `src/telas/T11-indicadores-operacionais/Operacao.jsx:15-80` e `src/telas/T11-indicadores-operacionais/Eventos.jsx:30-40`, com o dado de `src/telas/T11-indicadores-operacionais/dados.js:101-157` e `src/telas/T11-indicadores-operacionais/dados.js:340-345`; a Ajuda e a meia-risca, `src/telas/T11-indicadores-operacionais/pecas.jsx:17-36`; `src/telas/T07-controle-de-passagem/Tripulacoes.jsx:41-59`; `src/telas/T09-violacoes-e-ocorrencias/T09.jsx:206-220`; `src/telas/T10-registros-de-areas/T10.jsx:208-237`.
- O dado: `04-dados/mock/indicadores.json` (os números, os turnos, os níveis e a conta da Ajuda), `04-dados/mock/alertas.json` e `04-dados/mock/registros.json`.
- A seção 18, Gráficos e indicadores; a interação, `09-interacao/telas/T11.md:19-20`.
- Leis: V6 (número tabular), V7 (sombra só no que flutua: o cartão é plano), P6 (o estado muda o conteúdo, no mesmo lugar), P9 (nada de protótipo no produto: o marcador não entra, o lugar dele fica), P14 (UC e UO) e M7 (o dado troca no lugar).
