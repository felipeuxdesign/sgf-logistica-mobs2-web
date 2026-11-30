O campo de arquivo do M2: a área de soltar (`.dz`), onde a planilha chega arrastada ou escolhida no seletor do aparelho, e, com o arquivo escolhido, a linha dele (`.flr`), com o nome, as linhas, o tamanho e o `Trocar`. O passo seguinte é da mesma peça: a validação, com o resumo (`.zsum`) e o motivo de cada linha (`.zvl`).

É peça de CSS: não existe componente React `CampoArquivo`. Quem chama monta o `input type="file"` escondido, a área que abre o seletor e recebe o arrasto, a linha do arquivo no lugar da área quando há arquivo e, embaixo da área, a recusa (`.hl.er`) quando o arquivo não serve. O CSS mora em `06-prototipo/app/src/ds/pecas.css`, linhas 189 a 200 (a área e a linha), e em `src/ds/pecas.css:624-627` (o motivo e o resumo).

## Quando usar

- **Importar uma planilha num modal**, com o `Validar planilha` no rodapé: a Programação do dia (`Importar programação`, `src/telas/T03-programacao-do-dia/ModalImportar.jsx:286-296`) e os Locais salvos do Controle de passagem (`Importar locais salvos`, `src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:317-328`).
- **Começar uma lista a partir de uma planilha**: a sequência vazia da Nova rota (`SequenciaVazia`, `src/telas/T02-rotas/Sequencia.jsx:62-98`), que lê o arquivo na hora, mostra o progresso dentro da área e troca a área pela sequência pronta.
- **Sempre com o modelo pra baixar ao lado** (folha 08): o `Baixar modelo` no rodapé do modal (`src/telas/T03-programacao-do-dia/ModalImportar.jsx:265`, `src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:298`) ou logo embaixo da área (`src/telas/T02-rotas/Sequencia.jsx:94`).

## Quando não usar

- **Pra trazer o desenho da área (KML)**: a Nova área não tem área de soltar. O arquivo entra pelo `Importar KML` da barra do desenho ou solto em cima do mapa, e a recusa vem num aviso sobre o mapa (`src/telas/T01-areas/pecas/Passo1.jsx:160-162`, `src/telas/T01-areas/pecas/Passo1.jsx:170-171`, `src/telas/T01-areas/pecas/Passo1.jsx:180`).
- **Pra baixar**: o arquivo que sai do sistema é botão (`Baixar modelo`, `Exportar`), nunca área.
- **No celular**: importar fica no computador, e no lugar da área vai a frase do que fica lá (ver Toque e celular).

## Anatomia

```
input type="file" hidden          o seletor do aparelho: .csv e .xlsx
div (a coluna da tela)            a área e, embaixo, a recusa
  button.dz                       360 × 136; na tela, a largura toda
    svg.i16 (Upload)              o ícone, 20
    b                             Arraste a planilha ou clique pra escolher
    small                         CSV ou XLSX · uma linha por escala · até 5 MB
  span.hl.er  role="alert"        a recusa, só quando há
div.flr                           com o arquivo, no lugar da área
  span.fi (FileSpreadsheet)       a caixinha do ícone, 32
  span.fn
    b                             o nome, numa linha, com reticências
    small                         6 linhas · 5 KB
  button.bt.s.sm                  Trocar

depois do Validar planilha
div.zsum                          programacao-18-09.xlsx · 6 linhas    2 válidas  4 com erro
td (a coluna Validação)           .sts Válida, ou .zvl com o CircleX e o motivo
```

| Parte | Valor | De onde |
|---|---|---|
| Área `.dz` | 360 de largura e 136 de altura (a tela passa `width: 100%`); coluna centrada, vão `--space-2`, respiro `--space-4`; contorno de 1,5 tracejado em `--border-strong`, raio `--radius-md`, fundo transparente, texto centrado | `src/ds/pecas.css:189`, `src/telas/T03-programacao-do-dia/ModalImportar.jsx:287` |
| Ícone | `Upload`, 20 × 20 (o `.i16` cresce dentro da área), em `--muted-foreground` | `src/ds/pecas.css:190` |
| Frase `b` | 13 px, peso 500, na cor do texto, que o botão herda | `src/ds/pecas.css:191`, `src/ds/pecas.css:8` |
| Formatos `small` | 12/16, `--muted-foreground` | `src/ds/pecas.css:192` |
| Arrastando `.on` | contorno `--primary`, fundo `--primary-soft`, ícone e frase em `--primary` | `src/ds/pecas.css:193-194` |
| Recusado `.er` | contorno `--destructive` | `src/ds/pecas.css:195` |
| Recusa `.hl.er` | 12/16 em `--destructive-fg`, o `CircleX` de 14 descendo 1, vão 6 | `src/ds/pecas.css:168-170` |
| Linha `.flr` | 360 (a tela passa `width: 100%`); em linha, vão e respiro `--space-3`; contorno de 1 em `--border`, raio `--radius-md`, fundo `--surface` | `src/ds/pecas.css:196`, `src/telas/T03-programacao-do-dia/ModalImportar.jsx:280` |
| Caixinha `.fi` | 32 × 32, raio `--radius-sm`, fundo `--surface-muted`, o `FileSpreadsheet` de 16 em `--muted-foreground` | `src/ds/pecas.css:197` |
| Nome `.fn b` | 13 px, peso 500, numa linha, cortado com reticências | `src/ds/pecas.css:198-199` |
| Linhas e tamanho `.fn small` | 12 px, `--muted-foreground`, algarismos tabulares | `src/ds/pecas.css:200` |
| `Trocar` | o botão secundário pequeno, de 28 | `src/ds/pecas.css:107`, `src/ds/pecas.css:127` |
| Resumo `.zsum` | em linha, vão `--space-2`, 12/16 em `--muted-foreground`, algarismos tabulares; o `.sp` leva as contagens pra direita | `src/ds/pecas.css:626-627` |
| Contagens | `.tgx.suc` (as válidas) e `.tgx.dst` (as com erro), de 22 | `src/ds/pecas.css:272`, `src/ds/pecas.css:278`, `src/ds/pecas.css:280` |
| Linha válida | `.sts` com a bolinha de 8 em `--success` | `src/ds/pecas.css:270-271`, `src/telas/T03-programacao-do-dia/ModalImportar.jsx:243` |
| Motivo `.zvl` | em linha, vão 6, `--destructive-fg`, sem quebrar; o `CircleX` de 14 em `--destructive` | `src/ds/pecas.css:624-625` |

## Estados

| Estado | Como fica |
|---|---|
| Vazio | a área com o ícone, a frase e os formatos; no rodapé, `Escolha a planilha` ao lado do `Validar planilha` apagado |
| Arrastando por cima | `.on`: contorno e fundo na cor da ação, e a frase vira `Solte pra importar`; os formatos ficam |
| Recusado | `.er`: o contorno vermelho e, embaixo, o porquê; a área continua aceitando outro arquivo |
| Arrastando por cima da recusa | `.on.er`: o fundo e a frase do arrasto, com o contorno ainda vermelho (a regra do `.er` vem depois, `src/ds/pecas.css:195`) |
| Escolhido | a linha `.flr` no lugar da área: o nome, `6 linhas · 5 KB` e o `Trocar`; o rodapé libera o `Validar planilha` |
| Validando | a linha fica; o `Validar planilha` gira no meio (`.ld.ctr`), com `aria-busy`, e o clique não vale de novo (`src/telas/T03-programacao-do-dia/ModalImportar.jsx:161`) |
| Lendo (Nova rota) | dentro da área, o nome do arquivo e a barra do progresso, que anda com a leitura de verdade (`src/telas/T02-rotas/Sequencia.jsx:78-82`) |
| Validado | o passo seguinte: o resumo e, em cada linha, `Válida` ou o motivo, na ordem do arquivo; o rodapé conta o que não entra e o que entra |

## O comportamento

- **O clique abre o seletor do aparelho.** A área chama o `click()` do `input type="file"` escondido, que aceita `.csv` e `.xlsx` (`src/telas/T03-programacao-do-dia/ModalImportar.jsx:277-278`, `src/telas/T03-programacao-do-dia/ModalImportar.jsx:288`).
- **Arrastar acende a área, e soltar lê o arquivo.** O `dragover` liga o `.on`, o `dragleave` desliga, e o `drop` lê só o primeiro arquivo (`src/telas/T03-programacao-do-dia/ModalImportar.jsx:289-290`). O nome só chega no soltar: enquanto arrasta, o navegador não diz qual é o arquivo.
- **O arquivo é conferido ao chegar**, antes do Validar: a extensão, o tamanho (até 5 MB), a planilha vazia, as colunas que faltam e a planilha sem nenhuma linha; o primeiro que falha vira a recusa embaixo da área (`leArquivo`, `src/telas/T03-programacao-do-dia/ModalImportar.jsx:56-77`). Se o próprio leitor falha, `Não deu pra ler este arquivo.` (`src/telas/T03-programacao-do-dia/ModalImportar.jsx:156`).
- **Escolhido, a linha toma o lugar da área**, com o nome, as linhas sem o cabeçalho (com o `conta`, `src/dados/formatos.js:89`) e o tamanho em KB inteiro, nunca menos de 1 (`src/telas/T03-programacao-do-dia/ModalImportar.jsx:259`, `src/telas/T03-programacao-do-dia/ModalImportar.jsx:280-284`).
- **O `Trocar` abre o seletor de novo.** O arquivo novo que não serve leva o escolhido embora: a área volta, com a recusa (`src/telas/T03-programacao-do-dia/ModalImportar.jsx:148-158`; conferido no protótipo).
- **O rodapé espera o arquivo.** Sem ele, `Escolha a planilha` ao lado do `Validar planilha` apagado (lei P7); com ele, o Validar gira um instante (o `esperaDeGerar`, `src/simulacao/baixar.js:21`) e mostra a validação (`src/telas/T03-programacao-do-dia/ModalImportar.jsx:160-168`, `src/telas/T03-programacao-do-dia/ModalImportar.jsx:267-272`).
- **A validação é o passo seguinte, no mesmo modal**, que passa de 720 pra 1040 (no tablet, a janela menos 32), sem animar (`src/telas/T03-programacao-do-dia/ModalImportar.jsx:183-185`, `src/telas/T03-programacao-do-dia/ModalImportar.jsx:201`). O resumo diz o arquivo, as linhas e as contagens; cada linha diz `Válida` ou o motivo, na ordem do arquivo; a que tem erro não entra, e o rodapé conta as duas coisas, `4 linhas com erro não entram` e `Importar 2 escalas` (`src/telas/T03-programacao-do-dia/ModalImportar.jsx:206-221`, `src/telas/T03-programacao-do-dia/ModalImportar.jsx:242-245`).
- **Dois motivos na mesma linha empilham na célula**, um embaixo do outro (`.t03-erros`, `src/telas/T03-programacao-do-dia/T03.css:103-104`, `src/telas/T03-programacao-do-dia/ModalImportar.jsx:242`).
- **`Trocar arquivo` volta pro envio**, com a área vazia (`src/telas/T03-programacao-do-dia/ModalImportar.jsx:169`).
- **Na Nova rota não há Validar.** Ler o arquivo já monta a sequência: enquanto lê, a área mostra o nome e a barra; lido, a área sai e a sequência entra de uma vez; recusado, a área fica, com a recusa embaixo (`src/telas/T02-rotas/Assistente.jsx:180-197`).

## Teclado e leitor de tela

- **Na Programação do dia e nos Locais salvos, a área é um `button`.** O Tab chega nela, Enter e Espaço abrem o seletor (os do próprio botão; conferido no protótipo), e o anel de foco é o de sempre (`src/ds/app.css:14`). Sem `aria-label`: o nome lido é o texto da área, `Arraste a planilha ou clique pra escolher CSV ou XLSX · uma linha por escala · até 5 MB`, que no arrasto começa por `Solte pra importar`.
- **Na Nova rota, a área é um `div`** com `role="button"`, `tabIndex={0}` e o `aria-label` fixo `Arraste a planilha de locais ou clique pra escolher. CSV ou XLSX`; Enter e Espaço abrem o seletor pelo `onKeyDown` (`src/telas/T02-rotas/Sequencia.jsx:72-74`).
- **O `input type="file"` fica fora do Tab**: com `hidden`, não recebe o foco; quem fala por ele é a área.
- **A recusa tem `role="alert"`** e é lida quando aparece (`src/telas/T03-programacao-do-dia/ModalImportar.jsx:295`). A área não aponta pra ela (sem `aria-describedby`): quem volta à área não ouve a recusa de novo.
- **No `Validar planilha`, `aria-disabled` sem arquivo e `aria-busy` enquanto valida** (`src/telas/T03-programacao-do-dia/ModalImportar.jsx:269-272`). O rótulo fica no botão, transparente, e o spinner gira por cima: o nome continua `Validar planilha` (`src/ds/pecas.css:124-126`).
- **A tabela da validação tem nome**, `Linhas da planilha` (`src/telas/T03-programacao-do-dia/ModalImportar.jsx:223`); o ícone do motivo é decorativo (`aria-hidden`, `src/ds/Icone.jsx:10`), e quem diz é o texto.
- **O `Trocar` é lido só como `Trocar`**, sem o nome do arquivo.
- O foco ao abrir e depois de escolher tem buracos, nomeados nas Divergências conhecidas.

## Toque e celular

- **No celular não há área de soltar**: criar, importar e publicar ficam no computador (`10-responsividade/telas/T03.md:10`). O lugar do momento guarda a frase, com o ícone do computador: `Importar planilha fica no computador.` e, no lugar da validação, `Vem depois do envio, que fica no computador.` (`src/telas/T03-programacao-do-dia/T03.jsx:64-65`); `A planilha se valida no computador, linha a linha.` nos Locais salvos (`src/telas/T07-controle-de-passagem/T07.jsx:304`); `Importar locais fica no computador.` na Nova rota (`src/telas/T02-rotas/T02.jsx:50`).
- **No tablet, a área é a mesma, com o mesmo texto**: o toque abre o seletor do aparelho, e o `clique pra escolher` não vira `toque` (conferido no protótipo). Na Programação do dia, o Importar fica no ⋯ da barra (`10-responsividade/telas/T03.md:8`).
- **O alvo**: a área tem 136 de altura (160 na Nova rota), bem acima do alvo de 44; o `Trocar`, de 28, chega ao alvo de 44 com `pointer: coarse`, sem mudar o desenho (`src/ds/extras.css:239-241`).

## Movimento

- **A cor do arrasto troca na hora** na Programação do dia e nos Locais salvos: o `.dz` não está na lista das transições de cor (`src/ds/app.css:54-59`). Na Nova rota, o fundo e o contorno trocam em `--dur-fast`, com `--ease` (`src/telas/T02-rotas/T02.css:55`), como pede a ficha (`02-telas/T02-rotas/animacao.md:11`).
- **A recusa entra só com opacidade**, em `--dur-fast` (`src/ds/extras.css:202-203`).
- **A barra da Nova rota anda com o progresso de verdade** do `FileReader`, sem transição (`src/telas/T02-rotas/planilha.js:23-31`), como manda a tabela (`03-design-system/movimento.md:88`).
- **O spinner do Validar gira em `--dur-spin`**, linear (`src/ds/pecas.css:123`).
- **O envio vira a validação no lugar**: o modal troca de largura sem animar (`src/telas/T03-programacao-do-dia/ModalImportar.jsx:183`).

## O texto

- A frase da área diz os dois jeitos: `Arraste a planilha ou clique pra escolher` (`02-telas/T03-programacao-do-dia/textos.md:777`, `02-telas/T07-controle-de-passagem/textos.md:539`); a da Nova rota diz qual planilha: `Arraste a planilha de locais ou clique pra escolher` (`02-telas/T02-rotas/textos.md:175`).
- No arrasto, só o que fazer: `Solte pra importar` (`09-interacao/telas/T02.md:210`).
- A linha de baixo junta o formato, a regra e o limite com o ponto do meio: `CSV ou XLSX · uma linha por escala · até 5 MB` e `CSV ou XLSX · uma linha por local · até 5 MB`; na Nova rota, as colunas: `CSV ou XLSX · cliente, pedido, volumes e latitude e longitude ou endereço`.
- A recusa é uma frase com ponto, que diz o porquê: `Este arquivo não é CSV nem XLSX.`, `O arquivo passa de 5 MB.`, `A planilha está vazia.`, `A planilha não tem nenhuma escala.` e as colunas que faltam, só as que faltam: `Faltam as colunas rota, início, veículo (placa) e funcionário.` (`09-interacao/telas/T03.md:108`).
- A linha do arquivo: o nome como veio e, embaixo, as linhas e o tamanho, com o ponto do meio: `6 linhas · 5 KB`.
- O resumo: `programacao-18-09.xlsx · 6 linhas`, `2 válidas`, `4 com erro` (`02-telas/T03-programacao-do-dia/textos.md:870-872`).
- O motivo da linha é curto, sem ponto, e diz o que está errado naquela linha: `Veículo de outro tipo`, `Rota inativa`, `Rota não existe`, `Funcionário já está na linha 3` (`src/telas/T03-programacao-do-dia/dados.js:197-206`).
- O bloqueio do rodapé diz o que falta, sem ponto: `Escolha a planilha` (`02-telas/T03-programacao-do-dia/textos.md:786`).

## Faça e não faça

| Faça | Não faça |
|---|---|
| O `Baixar modelo` perto da área, no rodapé ou logo embaixo | A área sozinha, sem o modelo |
| A recusa embaixo da área, dizendo o porquê | Recusar sem dizer por quê, ou num toast que some |
| A linha do arquivo no lugar da área, com o `Trocar` | A área e a linha ao mesmo tempo |
| O `Validar planilha` apagado, com `Escolha a planilha` ao lado | Esconder o botão até ter arquivo |
| A linha com erro de fora, com o motivo, e as válidas entrando | Recusar a planilha inteira por causa de uma linha |
| No celular, a frase do que fica no computador | A área de soltar no celular |

## Divergências conhecidas

- **A área da Nova rota é um `div`.** A Programação do dia e os Locais salvos usam o `button.dz`, que já traz o foco, o Enter, o Espaço e o nome lido do texto; a Nova rota monta o `div.dz` com `role="button"`, `tabIndex={0}`, o Enter e o Espaço à mão e o `aria-label` fixo (`src/telas/T02-rotas/Sequencia.jsx:72-74`). O rótulo fixo não muda no arrasto nem na leitura, e a barra (`role="progressbar"`) fica sem nome, dentro de um `role="button"`, papel cujos filhos o ARIA trata como apresentação. A seção de acessibilidade do M2 descreve só a da Nova rota (`03-design-system/m2/textos/secoes/07-acessibilidade.md:110`).
- **Só a Nova rota mostra o progresso.** Na Programação do dia e nos Locais salvos, o arquivo é lido sem barra, e a espera aparece só no spinner do `Validar planilha`; as fichas das duas pedem a barra com o progresso de verdade (`02-telas/T03-programacao-do-dia/animacao.md:22`, `02-telas/T07-controle-de-passagem/animacao.md:25`).
- **O arrasto acende e apaga diferente.** Na Nova rota, a cor troca em 120 e só apaga quando o arrasto sai da área de verdade (confere o `relatedTarget`, `src/telas/T02-rotas/Sequencia.jsx:75-76`); na Programação do dia e nos Locais salvos, troca na hora e apaga em qualquer `dragleave`, inclusive o de passar pro ícone ou pro texto de dentro, e acende de novo no `dragover` seguinte (`src/telas/T03-programacao-do-dia/ModalImportar.jsx:289`, `src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:320`).
- **A recusa fala diferente em cada tela.** Pro formato, a Nova rota diz o que fazer, `Use um arquivo CSV ou XLSX.` (`src/telas/T02-rotas/planilha.js:74`), como pede a seção de conteúdo (`03-design-system/m2/textos/secoes/08-conteudo-e-formatos.md:66`); a Programação do dia e os Locais salvos dizem o que está errado, `Este arquivo não é CSV nem XLSX.` (`src/telas/T03-programacao-do-dia/ModalImportar.jsx:59`, `src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:100`). A Nova rota põe o link `Baixar modelo` dentro da recusa, além do botão logo embaixo (`src/telas/T02-rotas/Sequencia.jsx:92-94`), como a folha 08 desenha; as outras duas deixam o modelo só no rodapé. E a Nova rota não tem o limite de 5 MB (`src/telas/T02-rotas/planilha.js:71-88`), nem promete limite na linha de baixo.
- **O vão entre a área e a recusa**: 6 na Programação do dia, escrito à mão (`src/telas/T03-programacao-do-dia/T03.css:99`), `--space-2` nos Locais salvos (`src/telas/T07-controle-de-passagem/T07.css:194`) e `--space-3` na Nova rota (`src/telas/T02-rotas/T02.css:54`). A folha 08 desenha 6.
- **O foco ao abrir os Locais salvos pelo teclado se perde.** A peça comum põe o foco no primeiro campo do corpo (`src/ds/Camadas.jsx:53-55`), que ali é o `input type="file"` escondido (`src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:308`): o foco não pega e fica na página (conferido no protótipo). A Programação do dia contorna com a peça dela, que pula o `input type="file"` e põe o foco na área (`src/telas/T03-programacao-do-dia/pecas/foco.js:28`). A ficha quer o foco no primeiro campo do modal (`09-interacao/controles.md:67`).
- **Depois de escolher, o foco também se perde.** A área sai e nada recebe o foco, que cai na página (conferido na Programação do dia e na Nova rota; os Locais salvos montam igual).
- **Cancelar com o arquivo escolhido.** A Programação do dia fecha sem perguntar e só pede o Sair sem salvar depois de trocar um veículo na validação (`src/telas/T03-programacao-do-dia/ModalImportar.jsx:159`, como a ficha, `09-interacao/telas/T03.md:66`); os Locais salvos pedem o Sair sem salvar assim que há arquivo (`src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:231`, como a ficha deles, `09-interacao/telas/T07.md:94`). Cada tela segue a sua ficha; as fichas é que divergem.
- **A validação dos Locais salvos é outro modal.** A Programação do dia troca a largura do mesmo modal; os Locais salvos fecham o envio e abrem o modal da validação (`src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:336`), com o subtítulo repetindo o resumo (`src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:337`), onde a Programação do dia diz a data e as unidades organizacionais. A linha válida diz `Entra` (`src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:370`), e não `Válida`. E os motivos não empilham: ficam lado a lado numa célula que não quebra (`src/ds/pecas.css:624`), e o que passa da tabela é cortado (o `overflow: hidden` do `.tw`, `src/ds/pecas.css:332`; conferido no protótipo, numa linha com 4 motivos).
- **A folha 08 difere do código.** No arrasto, a folha mostra o nome do arquivo na linha de baixo; o código mantém os formatos, porque o navegador só dá o nome ao soltar. Na linha do arquivo, a folha mostra `48 linhas · 32 KB`; o mock tem 6 linhas, e a amostra, 5 KB.

## De onde vem

- CSS: `06-prototipo/app/src/ds/pecas.css`, linhas 189 a 200 (a área e a linha), e `src/ds/pecas.css:624-627` (o motivo e o resumo); a recusa, `src/ds/pecas.css:168-170`; a entrada da recusa, `src/ds/extras.css:202-203`.
- O CSS das telas: `src/telas/T03-programacao-do-dia/T03.css:99`, `src/telas/T03-programacao-do-dia/T03.css:103-104`, `src/telas/T07-controle-de-passagem/T07.css:194-195`, `src/telas/T02-rotas/T02.css:54-57`.
- Uso real: `src/telas/T03-programacao-do-dia/ModalImportar.jsx:258-310` (o envio) e `src/telas/T03-programacao-do-dia/ModalImportar.jsx:196-256` (a validação); `src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:294-382`; `src/telas/T02-rotas/Sequencia.jsx:62-98` e `src/telas/T02-rotas/planilha.js:71-111`.
- O dado: a planilha do T03-07, com o nome e as 6 linhas, o resultado e o motivo de cada uma (`04-dados/mock/programacao.json:323-393`), e a amostra da Nova rota (`04-dados/mock/rotas.json:380-381`). O mock não guarda o tamanho: o `5 KB` é o da amostra `06-prototipo/amostras/programacao-18-09.xlsx` (5.312 bytes), que o protótipo lê e baixa no `Baixar modelo`.
- As fichas: `09-interacao/controles.md:62`; a folha 08 (Envio de arquivo) e a folha 14 (Validação da importação).
- Leis e decisões: P7 (o bloqueado explica), P-06 (o protótipo lê a planilha de verdade), C-53 (o Sair sem salvar).
