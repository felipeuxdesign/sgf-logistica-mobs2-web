A chave de liga e desliga de 32 × 18: vale na hora, e o nome dela mora na linha em volta.

## Quando usar

- **Ligar ou desligar uma coisa só**, que vale assim que muda (`componentes.md`, folha 08: "liga na hora, sem botão de salvar"; `09-interacao/controles.md`: "onde a regra da tela diz que a mudança salva sozinha, o toast confirma"). Num formulário de modal, a chave muda o valor do formulário na hora, e o modal salva no botão dele.
- Os usos:

| Rótulo | Onde |
|---|---|
| `WhatsApp`, `E-mail` (os canais) | Nova área, passo 3 (`T01-areas/pecas/Passo3.jsx:113` e `117`) |
| `Abertura da infração`, `Encerramento`, `Escalonar se passar de 30 min` | Nova área, passo 3 (`Passo3.jsx:158` a `166`) |
| `Exigir foto da situação`, `Motivo do cliente`, `Ativo no app` | Novo motivo (`T04-parametros/modais.jsx:237` a `239`, a linha; `247` a `249`, os usos) |
| `Usar limite da via` | linha de modelo (`T04-parametros/modais.jsx:147` a `152`): dentro de um `Campo` com o rótulo em cima e a ajuda `Vale o menor entre a via e o máximo.`, a chave numa linha de 32 com o estado escrito ao lado, `ligado` ou `desligado`, em 13 px, a 10 dela |
| as camadas do mapa (o `Trânsito` bloqueado, com a dica `Disponível na próxima versão`) | o cartão e a folha de Camadas (`ControlesDoMapa.jsx:22`), sem borda e sem respiro (`extras.css:391`) |

- **Não use pra escolher entre duas vistas** (PDF ou Excel): é o `Alternador`.
- **Não use pra marcar itens de uma lista ou linhas de uma tabela:** é a caixa (`Caixa`, `.ck`; na lista, a `.cb` da `Opcoes`).
- **Não use sozinho, sem o nome à vista**: a chave não tem texto; ponha ela numa linha com o nome.

## Anatomia

```
┌ .ysw ────────────────────────────────────────────────────┐
│ Exigir foto da situação                         (●━━)   │ <- .ysr: o nome (.yst) e a chave no fim
│ O app só fecha a não-entrega com a foto.                 │    a linha de baixo em .hl
├──────────────────────────────────────────────────────────┤
│ Motivo do cliente                               (━━○)   │
└──────────────────────────────────────────────────────────┘
```

- **A chave** é `button.sw` com `role="switch"`, `aria-checked` e o `rotulo` no `aria-label` (`Campos.jsx:293` a `299`). Sem borda e sem o respiro do botão do navegador (`extras.css:311`).
- **O trilho**: 32 × 18, `radius-full`, `border-strong` desligado e `primary` ligado (`pecas.css:218` e `219`).
- **O botão de dentro** (`::after`): 14, `radius-full`, a 2 do alto e da esquerda; `foreground` desligado no escuro, `muted-foreground` desligado no claro (3,5:1 no trilho; `extras.css`, `[data-tema="claro"] .sw:not(.on):not(.ds)::after`) e `primary-foreground` ligado; ligado, anda 14 pra direita por `transform` (`pecas.css:219` e `220`; `extras.css:176`).
- **A linha em volta** é da tela:
  - nos formulários, `div.ysw` (o cartão: `surface`, borda `border`, `radius-md`) com `div.ysr` (respiro 12 16, vão 12, borda de cima `border` menos na primeira), o nome em `span.yst` (13/20) e a linha de baixo em `small.hl` (`pecas.css:604` a `607`);
  - nas camadas do mapa, `label.camadas-mapa-linha`: o nome à esquerda e a chave à direita, 20 de altura, 16 de vão, 13 px (`extras.css:392`); na folha de Camadas do celular, a linha tem no mínimo 44 e o texto 14 px (`extras.css:400`);
  - no campo com rótulo em cima (a linha de modelo), a chave e o estado escrito ao lado, em minúscula (`modais.jsx:148` a `151`).

## Props

Da assinatura em `Campos.jsx:293`.

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `ligado` | booleano | nenhum | o estado da chave |
| `aoMudar` | `(novo)` | nenhum | recebe o contrário de `ligado`, no clique |
| `rotulo` | texto | nenhum | o nome da chave pro leitor de tela (`aria-label`); use o mesmo texto do nome à vista |
| `desligado` | booleano | nenhum | apaga a chave; o clique não muda nada |
| `dica` | texto | nenhum | a dica da chave (no mouse, no foco do teclado e, apagada, no clique e no toque); use pra dizer o porquê do apagado |

## Estados

| Estado | Como fica | De onde |
|---|---|---|
| Desligada | trilho `border-strong`, botão à esquerda, `foreground` no escuro e `muted-foreground` no claro | `pecas.css:218` e `219`, `extras.css:179` |
| Ligada | trilho `primary`, botão `primary-foreground` à direita | `pecas.css:220` e `221`, `extras.css:176` |
| Foco do teclado | contorno de 2 em `primary`, a 2 da chave | `pecas.css:825` |
| Apagada | trilho `surface-muted`, botão `neutral-dot`; `aria-disabled`; o clique não muda nada | `pecas.css:222` e `223` |
| Apagada e ligada | trilho `border`, botão `neutral-dot` à direita | `pecas.css:224` |

A chave não tem hover próprio: o retorno do mouse é o cursor de mão (`extras.css:311`).

## Teclado e leitor de tela

- **Tab chega na chave; Enter e Espaço trocam** (é um botão).
- **O leitor de tela** ouve um interruptor com o nome do `rotulo` e o estado (`aria-checked`). A apagada fica no Tab, com `aria-disabled`; com `dica`, o foco do teclado mostra a dica na hora (`Dica.jsx:77`).
- **A linha de baixo** (`.hl`) não está ligada à chave: ela é lida no fluxo da página.

## Toque e celular

- **O alvo cresce sem mudar o desenho**: com `pointer: coarse`, 4 de cada lado e 12 em cima e embaixo (40 × 42), até encostar no vizinho (`extras.css:250`).
- **Na linha `label.camadas-mapa-linha`**, o toque no nome também troca a chave (o `label` passa o clique pro botão).
- **No toque, a chave apagada com `dica`** abre a dica no toque e fecha no toque seguinte (`Dica.jsx:86` a `88`).

## Movimento

- **O botão desliza e o trilho troca de cor juntos**, em `--dur-fast` (120), com `--ease` (`extras.css:175`; `app.css:54`; `movimento.md`, Interruptor, 120 pra ligar e 120 pra desligar).
- Só `transform` e `background-color`: o botão anda por `translateX(14px)`, nunca pela posição (M5).
- Com o reduzir movimento, troca no lugar.

## Texto

- **O nome** diz o que liga, curto, com a primeira em maiúscula e sem ponto: `WhatsApp`, `E-mail`, `Abertura da infração`, `Encerramento`, `Exigir foto da situação`, `Motivo do cliente`, `Ativo no app`, `Usar limite da via`, `Trânsito`. O número no nome é o do mock: `Escalonar se passar de 30 min` (`depois_de_s` 1800).
- **A linha de baixo** diz o efeito: no Novo motivo, com ponto (`O app só fecha a não-entrega com a foto.`, `Conta à parte no relatório de entregas, sem pesar no funcionário.`, `Desligado, some da lista no próximo sincronismo.`); na Nova área, sem ponto (`Depois que a tolerância do lote vence, nunca na borda`, `Quando o ativo sai da área, com a duração`, `Remetente alertas@mobs2.com.br`, do `parametros.json`).
- **O porquê do apagado**: na linha de baixo (`Ainda não ativado na conta. Os alertas saem por e-mail.`) ou na dica (`Disponível na próxima versão`).

## Fazer e não fazer

- **Faça** a chave no fim da linha, com o nome à esquerda e o efeito embaixo.
- **Faça** o `rotulo` igual ao nome à vista.
- **Diga o porquê de toda chave apagada** (P7): na `dica` ou na linha de baixo. Na T01, só o nome apaga, em `subtle-foreground`; a linha de baixo com o porquê fica em `muted-foreground` (`Passo3.jsx:109` a `111`, `pecas.css:168`).
- **Escreva o estado ao lado só no campo com rótulo em cima**, como a linha de modelo faz (`ligado`, `desligado`, em minúscula); na linha `.ysr`, o nome e a linha de baixo bastam.
- **Não** use a chave pra uma ação que pede confirmação (apagar, enviar): é botão.

## De onde vem no código

- A peça: `06-prototipo/app/src/ds/Campos.jsx:293` a `299`.
- O CSS: `src/ds/pecas.css:218` a `225` e `825`; `src/ds/extras.css:175`, `176`, `179`, `238`, `250` e `311`; `src/ds/app.css:54`; as linhas: `pecas.css:604` a `608` (`.ysw`, `.ysr`, `.yst`) e `extras.css:387` a `401` (as camadas do mapa).
- As leis: P7, M2, M5; `movimento.md` (Controles, Interruptor).

## Divergências conhecidas (o código vence)

- **A chave apagada pode ficar sem porquê.** `desligado` é booleano e a explicação só vem se a tela passar `dica` ou escrever na linha; a P7 pede que todo bloqueado explique.
- **O alvo de toque fica em 40 × 42**, abaixo dos 44 da lei 8 do protótipo, porque a área para no vizinho (`extras.css:250`).
