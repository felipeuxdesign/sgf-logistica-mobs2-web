O controle de duas ou três vistas da mesma coisa, lado a lado numa caixa de 32: a opção marcada tem o fundo da seleção, que desliza até a nova.

## Quando usar

- **Duas ou três opções curtas e excludentes, que se entendem sem explicação** (`componentes.md`, folha 08, Alternador): o formato do arquivo, a frequência, a forma da área, o canal da prévia, o tipo de mapa.
- Os usos:

| Rótulo | Opções | Onde |
|---|---|---|
| `Formato` | `PDF`, `Excel` | Exportar Log (`T13-log/ExportarLog.jsx:67`), Exportar eventos (`src/telas/T11-indicadores-operacionais/ExportarEventos.jsx:83`), Exportar relatório (`T12-relatorios/Exportar.jsx:208`), assinatura (`T04-parametros/modais.jsx:564`) |
| `Frequência` | `Diário`, `Semanal`, `Mensal` | assinatura de relatório (`T04-parametros/modais.jsx:556`, `parametros.json`, `envio_de_relatorios.frequencias`) |
| `Status` | `Ativo`, `Rascunho` | Local salvo (`src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:288`, `passagem.json`, `locais_salvos.status`) |
| `Forma` | `Polígono`, `Raio` | Nova área, passo 1 (`T01-areas/pecas/Passo1.jsx:234`), num `div.f` com o `span.fh` à mão (`Passo1.jsx:232` e `233`) e a linha de baixo trocada por `Trocar apaga o desenho` quando a troca apagaria o desenho |
| `Prévia` | `WhatsApp`, `E-mail` | Nova área, passo 3 (`T01-areas/pecas/Passo3.jsx:178`), sem colunas |
| `Tipo de mapa` | `Mapa`, `Satélite` (bloqueado com `Disponível na próxima versão`, `ControlesDoMapa.jsx:13` e `15`) | o vidro do mapa (`ControlesDoMapa.jsx:49`, `colunas={false}`, dentro de `.gl.tipo-mapa`, onde a `.sg` perde a borda, o fundo e o respiro, e a opção cresce pra 32 com o raio `radius-sm`, a 3 da borda do vidro, `extras.css:395-397`) e a folha de Camadas (`ControlesDoMapa.jsx:97`, `largura="100%"`, com o `span.fh` `Mapa` em cima). Nos dois o `valor` é sempre `mapa` e o `aoMudar` não faz nada: a única opção livre já está marcada |

- **Não use com mais de três opções**, nem quando cada opção precisa de uma frase: use a lista de escolha (`CampoEscolha`) ou o cartão de opção.
- **Não use pra ligar e desligar uma coisa:** `Interruptor`.
- **Não use pra navegar entre conteúdos da tela:** `Abas`.
- **Não use pra filtro de lista:** o filtro é o `Chip` da `Toolbar`.

## Anatomia

```
┌ .sg (borda border, fundo background, radius-sm, respiro 2) ─┐
│ ┌──────────────┐ ┌──────────────┐                           │
│ │     PDF      │ │░░░ Excel ░░░░│ <- button.on sobre a .sg-marca (primary-soft)
│ └──────────────┘ └──────────────┘                           │
└──────────────────────────────────────────────────────────────┘
```

- **A caixa** é `div.sg.sg-desliza` com `role="radiogroup"` e o `rotulo` no `aria-label` (`Campos.jsx:275`): `inline-flex`, vão de 2, respiro de 2, borda 1 `border`, `radius-sm`, fundo `background` (`pecas.css:238`). A altura dá 32: 1 + 2 + 26 + 2 + 1.
- **A opção** é `button` com `role="radio"` e `aria-checked`: 26 de altura, respiro 0 10, vão 6, `radius-xs`, sem fundo, texto `muted-foreground` em 13 px, no meio (`pecas.css:239`; `Campos.jsx:287`); no vidro do mapa, 32 e `radius-sm` (`extras.css:397`). Com `icone`, o ícone de 14 antes do texto.
- **A marcada** fica `.on`: texto `primary`, 500 (`pecas.css:240`). O fundo dela não é dela: é a `span.sg-marca`, uma peça só, posta embaixo da opção marcada, com a mesma caixa e o mesmo raio (`radius-xs`), em `primary-soft`; a opção marcada fica com o fundo transparente (`extras.css:169` a `173`). Só a posição anda (M5).
- **As colunas**: com `colunas` (o padrão), a caixa vira grade de colunas iguais (`repeat(n, minmax(0, 1fr))`) na largura de `largura`; dentro de um `Campo`, ocupa a largura dele. Com `colunas={false}`, cada opção tem a largura do texto (`Campos.jsx:275`).

## Props

Da assinatura em `Campos.jsx:249`.

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `opcoes` | lista de `{ valor, rotulo, icone, bloqueado }` | nenhum | as opções, na ordem |
| `valor` | valor | nenhum | a opção marcada; sem opção com esse valor, nada fica marcado e a marca some |
| `aoMudar` | `(valor)` | nenhum | ao clicar numa opção livre (também na que já está marcada) e ao chegar numa livre pelas setas, pelo Home ou pelo End |
| `rotulo` | texto | nenhum | o nome do grupo, no `aria-label` (o rótulo visível é do `Campo` em volta) |
| `largura` | medida CSS | nenhum | a largura da caixa (`240`, `'100%'`) |
| `colunas` | booleano | `true` | colunas iguais (`true`) ou a largura do texto (`false`) |

Na opção: `icone` é um ícone Lucide (14), e `bloqueado` é o texto do porquê (a opção não se escolhe e a dica diz o texto, `Campos.jsx:283` a `288`).

## Estados

| Estado | Como fica | De onde |
|---|---|---|
| Repouso | texto `muted-foreground`, sem fundo | `pecas.css:239` |
| Marcada | a marca `primary-soft` embaixo, texto `primary`, 500 | `pecas.css:240`, `extras.css:172` |
| Hover | fundo `surface-muted` e texto `foreground`, também na marcada (o texto dela fica `foreground` com o mouse em cima; o fundo continua a marca) | `pecas.css:827`, só com `hover: hover` |
| Foco do teclado | o anel global (`--focus-ring`, 2 px `primary`, 2 de afastamento) | `app.css:14` |
| Bloqueada | `aria-disabled`, classe `ds`, cursor normal; o clique não muda nada e mostra a dica com o porquê (`Dica.jsx:82`). Nenhuma regra pinta `.sg button.ds`: em repouso, ela tem a cor das livres (medido: `muted-foreground`), e o mouse em cima não acende | `Campos.jsx:286` e `287`; `app.css:9`; `extras.css:181` e `200` |

## Teclado e leitor de tela

- **O grupo é uma parada só no Tab**, como o grupo de rádio: o Tab entra na opção marcada, ou na primeira quando nada está marcado, e sai do grupo (`Campos.jsx:278` e `287`). As setas pra direita e pra baixo vão pra próxima, e as pra esquerda e pra cima, pra anterior, com a volta na ponta; Home e End vão pras pontas. Chegar numa opção livre marca ela; a bloqueada recebe o foco e não marca (`Campos.jsx:262` a `273`). Enter e Espaço marcam a opção com o foco.
- **O leitor de tela** ouve um grupo de rádio com o nome do `rotulo` e cada opção com `aria-checked`; a bloqueada, com `aria-disabled`.
- **A bloqueada se alcança pelas setas**: o foco do teclado nela mostra a dica na hora (`Dica.jsx:77`).

## Toque e celular

- **A opção chega a 44 no toque**: com `pointer: coarse`, o alvo cresce 9 em cima e embaixo (26 + 18), sem mudar o desenho (`extras.css:244`).
- **No toque, a bloqueada abre a dica com o toque** e fecha no toque seguinte (`Dica.jsx:86` a `88`).
- **A caixa cresce com a coluna** no celular: com `colunas`, as opções dividem a largura do campo, que no celular é a da tela.

## Movimento

- **A marca desliza até a nova opção** em `--dur-base` (180), com `--ease`, só `transform` (`extras.css:173`; `movimento.md`, Alternador, 180).
- **Ao montar, a marca aparece no lugar, sem andar**: a transição liga no quadro seguinte (`Campos.jsx:258`).
- **O hover** troca fundo e cor em `--dur-fast` (`app.css:54`).
- Com o reduzir movimento, a marca pula pro lugar.

## Texto

- **O rótulo do grupo** é o nome do que se escolhe, no singular: `Formato`, `Frequência`, `Forma`, `Status`, `Prévia`, `Tipo de mapa`.
- **As opções** são uma palavra ou duas, com a primeira em maiúscula: `PDF`, `Excel`, `Diário`, `Semanal`, `Mensal`, `Ativo`, `Rascunho`, `Polígono`, `Raio`, `WhatsApp`, `E-mail`, `Mapa`, `Satélite`.
- **O porquê da bloqueada** é uma frase: `Este relatório não sai em Excel.`, `Disponível na próxima versão`.

## Fazer e não fazer

- **Faça** o alternador dentro de um `Campo` com o mesmo `rotulo`, pra ter o rótulo visível em cima (`<Campo rotulo="Formato"><Alternador rotulo="Formato" … /></Campo>`).
- **Faça** a bloqueada com o porquê (`bloqueado: 'Este relatório não sai em Excel.'`); a que nunca libera naquela tela não aparece (P7).
- **Use `colunas={false}`** quando o alternador mora numa linha de cabeçalho (`.ysh`) ou sobre o mapa.
- **Não** passe de três opções, nem misture ícone numa opção e texto em outra.
- **Não** pinte o fundo da opção marcada à mão: a marca é uma peça só, que anda.

## De onde vem no código

- A peça: `06-prototipo/app/src/ds/Campos.jsx:246` a `291` (`Alternador` e `BotaoAlternador`).
- O CSS: `src/ds/pecas.css:238` a `241` e `827`; `src/ds/extras.css:169` a `173` (a marca que desliza), `181` e `200` (a bloqueada) e `238`, `239` e `244` (o toque); `src/ds/app.css:54` (a transição).
- As leis: P7, M2, M5, V1; `movimento.md` (Controles, Alternador); `09-interacao/controles.md` (Abas, etapas e alternadores).

## Divergências conhecidas (o código vence)

- **A bloqueada não fica apagada.** `09-interacao/controles.md` diz "a opção bloqueada fica apagada, com a dica"; o código põe a classe `ds` no botão, mas nenhuma regra pinta `.sg button.ds`: ela tem a mesma cor das livres; só o hover não acende (`extras.css:200`).
- **A marca só se mede quando muda o `valor`, a `largura` ou o número de opções** (`Campos.jsx:253` a `255`). Com `colunas` numa caixa que muda de largura por fora (a janela, o modal), a marca fica com a medida de antes até a próxima troca.
