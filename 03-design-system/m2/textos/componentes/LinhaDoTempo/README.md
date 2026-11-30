A linha do tempo do M2: o que aconteceu com um registro, um evento por linha, do mais antigo pro mais novo. A hora vem na frente, o ponto na cor do papel do evento fica num eixo que desce até o próximo, e o título leva o detalhe embaixo. O último evento não tem traço.

É peça de CSS: o `ds` não tem componente React de linha do tempo. O componente mora nas Violações e ocorrências (`src/telas/T09-violacoes-e-ocorrencias/pecas/LinhaDoTempo.jsx:19-38`), e os Registros de áreas importam ele (`src/telas/T10-registros-de-areas/Detalhe.jsx:14`); a Gestão de viagens e o Controle de passagem escrevem o mesmo markup à mão. O CSS mora em `06-prototipo/app/src/ds/pecas.css`, linhas 381 a 388.

## Quando usar

- **No detalhe do alerta** (Violações e ocorrências), junto do mapa do episódio: da entrada à tratativa (`src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:144`).
- **No detalhe do registro de área** (Registros de áreas), num cartão com o título `Linha do tempo` (`src/telas/T10-registros-de-areas/Detalhe.jsx:76-81`).
- **Na aba `Eventos` do histórico da viagem** (Gestão de viagens): a troca de auxiliar, a saída, o início das entregas, a pausa, a retomada, a ocorrência, o fim das entregas, a chegada, a correção do km, a não-entrega justificada e o cancelamento (`Eventos`, `src/telas/T08-gestao-de-viagens/pecas/Detalhe.jsx:150-191`).
- **No dia do veículo** (Controle de passagem): os eventos que explicam a devolução por falta de tempo (`src/telas/T07-controle-de-passagem/Tripulacoes.jsx:122-136`).

## Quando não usar

- **Pra os dados de um registro, sem ordem no tempo**: é a `ListaDeValores`.
- **Pra muitos registros**: é a `Tabela`, com a hora numa coluna. O Log é uma tabela (`src/telas/T13-log/T13.jsx:253`).
- **Pra as paradas da viagem**: é a outra aba do mesmo histórico, `Paradas` (`src/telas/T08-gestao-de-viagens/pecas/Detalhe.jsx:208-209`).
- **Pra rever o trajeto**: é o Replay, com o player no mapa (`BarraDoPlayer`). O `Abrir no Replay` do dia do veículo leva pra lá (`src/telas/T07-controle-de-passagem/Tripulacoes.jsx:112`).

## Anatomia

```
div.tl                               a coluna dos eventos
  div.tle                            um evento: 56 · 16 · o resto, 12 entre as colunas
    span.tt2   10:16                 a hora, alinhada à direita, apagada
    span.ax                          o eixo
      i                              o ponto, 10, na cor do papel
      s                              o traço até o próximo ponto
    span.tlc   Entrada na área       o título, com 16 embaixo até o próximo evento
      small    A-01 · Hipercentro BH o detalhe, apagado
  …
  div.tle                            o último: sem o s e sem os 16 embaixo
```

| Parte | Valor | De onde |
|---|---|---|
| Coluna `.tl` | `flex` em coluna, sem vão: a distância entre os eventos é o respiro de baixo de cada um | `src/ds/pecas.css:381` |
| Evento `.tle` | grade `56px 16px minmax(0, 1fr)`; 12 entre as colunas (`--space-3`); letra 13/20 | `src/ds/pecas.css:382` |
| Hora `.tt2` | `--muted-foreground`, número tabular, alinhada à direita, perto do eixo | `src/ds/pecas.css:383` |
| Eixo `.ax` | a coluna de 16, com o ponto e o traço no meio | `src/ds/pecas.css:384` |
| Ponto `.ax i` | 10 × 10, redondo, 5 abaixo do topo (no meio da primeira linha de 20); `--neutral-dot` quando a tela não pinta; aro de 3 em `--surface` | `src/ds/pecas.css:385` |
| Traço `.ax s` | 1 de largura, em `--border`; ocupa a altura do evento, começa 2 abaixo do ponto e passa 5 da base, até o ponto seguinte | `src/ds/pecas.css:386` |
| Título `.tlc` | o texto do evento; 16 embaixo (`--space-4`) | `src/ds/pecas.css:387` |
| Detalhe `.tlc small` | em bloco, 12/16, `--muted-foreground` | `src/ds/pecas.css:388` |
| O último evento | sem o `s` e com o respiro de baixo zerado no `style`: o CSS não tem regra de último, quem monta escreve | `src/telas/T09-violacoes-e-ocorrencias/pecas/LinhaDoTempo.jsx:28-29` |

## O papel do ponto

A cor do ponto é o papel do evento, no token cheio do papel: é sinal, e o texto do evento não muda de cor (`03-design-system/m2/textos/secoes/02-cores.md:57`). Quem pinta é a tela, com um mapa do título ou do tipo do evento pro token, no `style` do ponto; sem mapa, o CSS dá o `--neutral-dot` (`src/ds/pecas.css:385`). São cinco papéis, os mesmos do resto do M2:

| Papel | Token | Violações e ocorrências e Registros de áreas (pelo título) | Gestão de viagens (pelo tipo) | Controle de passagem (pelo tipo) |
|---|---|---|---|---|
| Grave | `--destructive` | `Entrada na área`, `Entrada detectada`, `Tolerância vencida`, e todo título que começa com `Entrada na ` (`Entrada na A-02`) | nenhum | `Entrada em residência de colaborador`, `2 devoluções por falta de tempo` |
| Atenção | `--warning` | `Alerta`, `Parada não prevista` | `Ocorrência aberta` | `Desvio de rota` |
| Informação | `--info` | `Em aberto` | `Troca de auxiliar pelo app`, `Início das entregas`, `Retomada`, a correção do km, a não-entrega justificada | nenhum |
| Deu certo | `--success` | `Tratado`, `WhatsApp lido` | `Fim das entregas`, `Chegada na UO` | `Saída do CD Barreiro`, `Início das entregas` |
| Neutro | `--neutral-dot` | todo o resto: `Parou`, `Alerta enviado`, `WhatsApp enviado`, `Saída da área` | `Saída da UO`, `Pausa`, `Viagem cancelada`, e o tipo fora do mapa | `Saída da residência`, `Retorno ao CD Barreiro` |
| O mapa | | `src/telas/T09-violacoes-e-ocorrencias/pecas/LinhaDoTempo.jsx:7-17` | `src/telas/T08-gestao-de-viagens/pecas/Detalhe.jsx:144-148` | `src/telas/T07-controle-de-passagem/dados.js:356-360` |

Os títulos da Gestão de viagens saem do tipo (`src/telas/T08-gestao-de-viagens/pecas/Detalhe.jsx:150-171`); os outros vêm do mock. A cor nunca é a única informação: o título diz o que aconteceu (`Tratado`, não só o verde). A prévia mostra esta tabela com os títulos que o mock traz.

## Estados

| Estado | Como fica |
|---|---|
| Com eventos | um `.tle` por evento, do mais antigo em cima |
| O último evento | sem o traço e sem o respiro de baixo |
| Evento sem detalhe | só o título: o `small` não entra (`src/telas/T09-violacoes-e-ocorrencias/pecas/LinhaDoTempo.jsx:31`) |
| Sem eventos, sem lugar fixo | a peça não aparece (`src/telas/T09-violacoes-e-ocorrencias/pecas/LinhaDoTempo.jsx:20`), e o cartão em volta também não (`src/telas/T10-registros-de-areas/Detalhe.jsx:76`) |
| Sem eventos, numa aba | a meia-risca, apagada, no lugar dos eventos (`src/telas/T08-gestao-de-viagens/pecas/Detalhe.jsx:175`) |
| Um evento a mais | entra no fim: tratar o alerta acrescenta `Tratado`, na hora do relógio, com `por` e o nome de quem tratou (`src/telas/T09-violacoes-e-ocorrencias/T09.jsx:170`) |

## O comportamento

- **O mais antigo fica em cima.** A peça desenha na ordem que recebe. A Gestão de viagens ordena pela hora antes, com o empate na ordem do mock (`src/telas/T08-gestao-de-viagens/pecas/Detalhe.jsx:174`); as outras telas seguem a ordem do mock.
- **Dois eventos na mesma hora** ficam um embaixo do outro, cada um com a hora, como os dois das 11:04 do registro de área; a chave junta a hora e a posição (`src/telas/T09-violacoes-e-ocorrencias/pecas/LinhaDoTempo.jsx:26`).
- **O título e o detalhe quebram dentro da coluna deles** (`minmax(0, 1fr)`, `src/ds/pecas.css:382`), e o traço cresce junto, porque ocupa a altura do evento (`flex: 1`, `src/ds/pecas.css:386`).
- **Na Gestão de viagens, a lista rola dentro do cartão do histórico** (`rola so-y`, `src/telas/T08-gestao-de-viagens/pecas/Detalhe.jsx:207`).
- **Nada nela se aperta.** A linha do tempo só mostra; o que leva adiante fica fora dela, como o `Abrir no Replay` no rodapé do dia do veículo (`src/telas/T07-controle-de-passagem/Tripulacoes.jsx:112`).

## Teclado e leitor de tela

- A linha do tempo não recebe foco: não tem controle.
- O leitor de tela lê cada evento como texto, na ordem: a hora, o título e o detalhe. O ponto e o traço são o `<i>` e o `<s>` vazios e não dizem nada.
- A peça não tem semântica de lista: o `.tl` e o `.tle` são `div`, e as partes, `span` (`src/telas/T09-violacoes-e-ocorrencias/pecas/LinhaDoTempo.jsx:22-33`). O leitor não anuncia quantos eventos são.
- Na Gestão de viagens, ela mora no painel da aba, com `role="tabpanel"` e o nome `Eventos` (`src/telas/T08-gestao-de-viagens/pecas/Detalhe.jsx:207`).

## Toque e celular

- A peça é a mesma em toda largura: a grade de 56, 16 e o resto não muda.
- No celular, o detalhe com uma pessoa quebra só entre a matrícula e o nome (`TextoComPessoa`, `src/telas/T09-violacoes-e-ocorrencias/pecas/blocos.jsx:19-36`; ligado com `blocos={celular}` em `src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:144` e `src/telas/T10-registros-de-areas/Detalhe.jsx:79`).
- Nada nela depende do mouse.

## Movimento

A peça não se mexe, e os eventos entram juntos (lei M6). Na Gestão de viagens, trocar da aba `Paradas` pra `Eventos` troca o conteúdo no lugar, com opacidade em `--dur-fast` (`.cam-troca`, `src/ds/app.css:137-140`, ligada em `src/telas/T08-gestao-de-viagens/pecas/Detalhe.jsx:207` pelo `useTroca`, `src/telas/T08-gestao-de-viagens/pecas/Detalhe.jsx:75-85`); com o movimento reduzido, a troca é imediata (`03-design-system/tokens.css:271`). A prévia troca de caso do mesmo jeito.

## O texto

- O título é o evento em poucas palavras, com maiúscula só na primeira: `Entrada na área`, `Alerta enviado`, `Saída da UO`, `Início das entregas`, `Tratado`.
- O detalhe vai em minúscula, com o ponto do meio entre as partes: `A-01 · Hipercentro BH`, `WhatsApp pra 3 pessoas · lido por 2`, `6 min dentro`.
- A hora em `hh:mm`, em número tabular. A pessoa é `matrícula - nome` (lei P3); quem fez a ação vem com `por` (`por` e o nome, `src/telas/T09-violacoes-e-ocorrencias/T09.jsx:170`).
- O texto é o do mock (`alertas`, `registros`, `passagem`), menos na Gestão de viagens, que monta o título e o detalhe pelo tipo (`src/telas/T08-gestao-de-viagens/pecas/Detalhe.jsx:150-171`).

## Faça e não faça

| Faça | Não faça |
|---|---|
| O mais antigo em cima | O mais novo em cima, como um feed |
| O ponto no token cheio do papel, com o mapa ao lado do dado | A cor no texto do título, ou um token que não é de papel |
| O último sem o traço e sem o respiro de baixo | O traço solto embaixo do último evento |
| O vão de 16 do `.tlc` | Um vão escrito à mão em cada tela |
| A linha do tempo num fundo `--surface` | O cartão em `--background`: o aro do ponto aparece como um halo |
| O título que diz o evento | O evento que só a cor explica |

## Divergências conhecidas

- **Não há peça no `ds`.** O componente mora nas Violações e ocorrências e os Registros de áreas importam ele de lá (`src/telas/T10-registros-de-areas/Detalhe.jsx:14`). A Gestão de viagens (`src/telas/T08-gestao-de-viagens/pecas/Detalhe.jsx:173-191`) e o Controle de passagem (`src/telas/T07-controle-de-passagem/Tripulacoes.jsx:124-134`) montam o markup à mão.
- **O vão entre os eventos tem três medidas.** 16 na peça (`src/ds/pecas.css:387`), que a folha 10 desenha; 8 escrito à mão na Gestão de viagens (`src/telas/T08-gestao-de-viagens/pecas/Detalhe.jsx:185`); 12 escrito à mão no Controle de passagem (`src/telas/T07-controle-de-passagem/Tripulacoes.jsx:130`). A prévia mostra o 16 e o 8.
- **Três mapas de papel, e o mesmo momento muda de papel.** As Violações pintam pelo título (`src/telas/T09-violacoes-e-ocorrencias/pecas/LinhaDoTempo.jsx:7-17`); a Gestão de viagens (`src/telas/T08-gestao-de-viagens/pecas/Detalhe.jsx:144-148`) e o Controle de passagem (`src/telas/T07-controle-de-passagem/dados.js:356-360`), pelo tipo, cada uma com o seu. A saída da UO é neutra na Gestão de viagens e deu certo no Controle de passagem; o início das entregas é informação numa e deu certo na outra; a chegada é deu certo numa e o retorno é neutro na outra. E o dia do veículo diz ser a linha do tempo da Gestão de viagens (`src/telas/T07-controle-de-passagem/Tripulacoes.jsx:135`).
- **O papel sai do título exato.** `Alerta` é atenção, `Alerta enviado` é neutro (`src/telas/T09-violacoes-e-ocorrencias/pecas/LinhaDoTempo.jsx:11`), e a folha 10 pinta `Alerta enviado` neutro também. Um título novo que não está no mapa cai no neutro sem aviso.
- **O Controle de passagem não tem o neutro no mapa.** O ponto recebe `COR_DO_EVENTO[e.tipo]` sem o `|| 'var(--neutral-dot)'` das outras (`src/telas/T07-controle-de-passagem/Tripulacoes.jsx:129`); o tipo fora do mapa cai no `--neutral-dot` do CSS (`src/ds/pecas.css:385`), e o resultado é o mesmo.
- **O aro do ponto é da cor do cartão só no `--surface`.** O aro é `--surface` (`src/ds/pecas.css:385`); no registro de área, o cartão é `--background` (`src/telas/T10-registros-de-areas/Detalhe.jsx:77`), e o aro aparece em volta do ponto: um disco mais claro no escuro e um anel branco no claro (conferido nos dois temas).
- **O cartão em volta não tem medida.** O dia do veículo usa `16px 16px 14px` (`src/telas/T07-controle-de-passagem/Tripulacoes.jsx:124`); o registro de área, `14px` em cima e 16 no resto (`src/telas/T10-registros-de-areas/Detalhe.jsx:77`); o histórico da viagem, 12 em cima e 14 nos lados e embaixo (`src/telas/T08-gestao-de-viagens/T08.css:96`); o alerta não tem cartão, só 4 em cima e nos lados (`src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:144`). O 14 fica fora dos tokens de espaço.
- **O detalhe vazio no Controle de passagem.** O `small` entra sempre, com ou sem detalhe (`src/telas/T07-controle-de-passagem/Tripulacoes.jsx:130`); as outras telas só põem quando há. No mock, todo evento do dia do veículo tem detalhe.
- **A pessoa quebra de dois jeitos.** Nas Violações e nos Registros de áreas, a pessoa do detalhe quebra só depois do hífen, e só no celular (`src/telas/T09-violacoes-e-ocorrencias/pecas/blocos.jsx:19-36`). Na troca de auxiliar da Gestão de viagens, ela vai em blocos em toda largura, com o hífen fora dos blocos, e a linha pode quebrar antes ou depois dele (`PessoaSeg`, `src/dados/blocos.jsx:38-41`).
- **A chave do Controle de passagem é só a hora** (`key={e.hora}`, `src/telas/T07-controle-de-passagem/Tripulacoes.jsx:127`): dois eventos na mesma hora repetiriam a chave. As outras juntam a hora e a posição (`src/telas/T09-violacoes-e-ocorrencias/pecas/LinhaDoTempo.jsx:26`, `src/telas/T08-gestao-de-viagens/pecas/Detalhe.jsx:182`).
- **A mesma viagem com horas diferentes no mock.** A viagem de 16/09 da R-014 sai às 06:12 no dia do veículo (`passagem`) e às 06:04 no histórico da viagem (`viagens`); a nota do mock registra (`04-dados/mock/passagem.json:1360`), e cada tela lê o seu arquivo.

## De onde vem

- CSS: `06-prototipo/app/src/ds/pecas.css`, linhas 381 a 388. O ponto lê o `--neutral-dot` e o aro, o `--surface` (`03-design-system/tokens.css`).
- O componente: `src/telas/T09-violacoes-e-ocorrencias/pecas/LinhaDoTempo.jsx`, com os blocos da pessoa em `src/telas/T09-violacoes-e-ocorrencias/pecas/blocos.jsx`.
- Uso real: `src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx`, `src/telas/T10-registros-de-areas/Detalhe.jsx`, `src/telas/T08-gestao-de-viagens/pecas/Detalhe.jsx`, `src/telas/T07-controle-de-passagem/Tripulacoes.jsx`.
- O dado: `alertas` (a `linha_do_tempo` de cada alerta), `registros` (o `detalhe_em_curso`), `viagens` (os `eventos`) e `passagem` (a `tripulacoes.linha_do_tempo`).
- Na prévia: à esquerda, os alertas com linha do tempo e o registro de área em curso, com o vão de 16 da peça; à direita, as viagens com eventos, com o vão de 8 da Gestão de viagens; embaixo, os três mapas lado a lado, com os títulos do mock.
- Leis: P1 (a cor sozinha não basta), P3 (pessoa), P4 (quebra entre blocos), V1 (o token do papel), V6 (a hora em número tabular), M6 (nada em fila), M7 (o dado troca no lugar).
