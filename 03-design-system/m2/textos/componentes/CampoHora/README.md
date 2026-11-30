O campo de hora digitada em duas partes, a hora e os minutos (`EntradaDeHora`), vazio em `--:--`, sem lista de horários, dentro da moldura `Campo`.

## Quando usar

- Toda hora de formulário, em todas as telas: `Início` e `Fim` da rota, `Hora inicial` e `Hora final` do exportar e do Replay, `Das` e `Até` do lote da Nova área, `Horário inicial` e `Horário final` da janela de atividade, o `Horário` do envio de relatórios, a janela do novo local (`Janela, de` e `Janela, até`).
- É **uma peça só** pra hora (`src/ds/Campos.jsx:89-94`): cada tela pode mudar a moldura (o relógio antes, o algarismo do texto), nunca o jeito de digitar.

## Quando não usar

| Em vez de | Use |
|---|---|
| uma lista de horários de 15 em 15 | nada: a hora se digita (a lista atrapalha a digitação e abre em cima) |
| duração (minutos de tolerância, segundos) | `Stepper` ou `CampoTexto` com sufixo `min` |
| data e hora num campo só | um `CampoData` e um `CampoHora` lado a lado (`Data inicial` e `Hora inicial`, `src/telas/T13-log/ExportarLog.jsx:52-59`) |

## Anatomia

```
.f
├── label.fh (htmlFor={id})        o rótulo, com o asterisco .rq no obrigatório
├── div.in                         a caixa: 32, contorno --input; .fc no foco, .er no erro, .ds desligado
│   ├── (svg Clock)                o relógio antes, só com relogioAntes (o Replay)
│   ├── input.in-campo-texto.tab-num   type="text", inputMode="numeric", o texto "HH:MM"
│   └── svg Clock                  o relógio à direita (o padrão), 16, muted-foreground
└── span.hl / span.hl.er           a ajuda ou o erro
```

| Parte | Medida e token | Fonte |
|---|---|---|
| Caixa | a `.in`: 32 de altura, respiro `0 10px`, contorno 1 px `--input`, raio `--radius-sm`, fundo `--surface`, 13/20, vão de 8 entre o texto e o relógio | `src/ds/pecas.css:154` |
| Texto | `HH:MM`, em algarismo tabular (`.tab-num`, padrão); `tabular={false}` usa o algarismo do texto | `src/ds/Campos.jsx:185` |
| Vazio fora do foco | o placeholder `--:--` em `--muted-foreground` (o `00:00` pareceria meia-noite) | `Campos.jsx:125`, `:184`; `src/ds/extras.css:150` |
| Vazio com foco | o texto `--:--` em `--foreground`, com a parte da vez selecionada | `Campos.jsx:125-132` |
| Relógio | `Clock` de 16 em `--muted-foreground`; à direita, ou antes do texto com `relogioAntes` | `Campos.jsx:180-204`, `pecas.css:157` |

## Props

### `CampoHora` (`src/ds/Campos.jsx:208`)

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `rotulo` | texto (ou nó) | | o rótulo, ligado ao campo pelo `id` |
| `obrigatorio` | booleano | | o asterisco e `aria-required` |
| `ajuda` | texto | | a linha de ajuda |
| `erro` | texto | | o erro que vem da tela (a comparação): `.er` e a mensagem |
| `valor` | `'HH:MM'` ou `null` | | a hora |
| `aoMudar(hora)` | função | | chamada só quando a hora confirmada muda; recebe `'HH:MM'`, ou `null` quando o campo fica vazio |
| `largura` | CSS | `'100%'` | a largura da coluna |
| `desligado` | booleano | | `disabled` e `.ds` |

### `EntradaDeHora` (`src/ds/Campos.jsx:115`), a hora sem a moldura

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `id` | texto | | o `id` do `input`, pra um `label` de fora |
| `valor` | `'HH:MM'` ou `null` | | a hora; mudar de fora só vale com o campo sem foco |
| `aoConfirmar(hora)` | função | | ao sair do campo e no Enter, com `'HH:MM'` ou `''` |
| `aoInvalido(msg)` | função | | chamada com `null` a cada confirmação (limpa o erro guardado pela moldura) |
| `aoSair()` | função | | depois de confirmar, ao perder o foco |
| `rotuloAcessivel` | texto | | o `aria-label`, quando não há `label` à vista (`Janela, de`) |
| `obrigatorio` | booleano | | `aria-required` |
| `invalido` | booleano | | `.er` na caixa e `aria-invalid` |
| `descritoPor` | texto | | o `aria-describedby` (o `id` da ajuda ou do erro) |
| `desligado` | booleano | | `disabled` e `.ds` |
| `tabular` | booleano | `true` | o algarismo tabular |
| `focoInicial` | booleano | `false` | o foco ao montar, com a hora marcada |
| `relogioAntes` | booleano | `false` | o relógio antes do texto (o Replay) |
| `classe` | texto | `''` | classe a mais na caixa |

Monte a `EntradaDeHora` sozinha quando a moldura é da tela: sem rótulo à vista (a janela do novo local, `src/telas/T02-rotas/MapaDaRota.jsx:137-139`), com o relógio antes (o Replay, `src/telas/T06-replay/pecas/Campos.jsx:56`), ou com a ajuda ligada por `aria-describedby` (os Relatórios, `src/telas/T12-relatorios/pecas/Campos.jsx:120`).

## Como se digita

Tudo que entra pelo teclado, inclusive o do celular, passa pelo `beforeinput` e é refeito pela peça; nada chega ao texto sem passar pelas regras (`src/ds/Campos.jsx:156-178`). A hora tem duas partes, `h` e `m`, e a parte da vez fica selecionada, como o campo de hora do sistema.

| Ação | O que acontece | Linha |
|---|---|---|
| Entrar pelo Tab | marca a hora | `:187` |
| Clicar no campo vazio (sem foco) | marca a hora | `:186-188` |
| Clicar no texto | antes dos dois pontos (posição 0 a 2) marca a hora; depois deles, os minutos. Clicar à direita do texto cai nos minutos | `:188` |
| Clicar no relógio ou no respiro da caixa | foca o campo: sem foco antes, marca a hora (é o foco sem o clique no texto); com foco, a parte da vez fica (conferido no navegador) | `:181`, `:187` |
| 1º dígito na hora, de 0 a 2 | fica esperando o 2º (`2`) | `:142` |
| 1º dígito na hora, de 3 a 9 | vira `0N` e pula pros minutos (`9` dá `09:--`) | `:141` |
| 2º dígito na hora | fecha a hora e pula pros minutos, se a hora der até 23 (`1` e `9` dão `19`) | `:140` |
| 2º dígito que passa de 23 | descarta o 1º e começa de novo com ele: `2` e `5` dão `05` e pulam | `:140-141` |
| 1º dígito nos minutos, de 0 a 5 | fica esperando o 2º | `:147` |
| 1º dígito nos minutos, de 6 a 9 | vira `0N` (`7` dá `07`) | `:146` |
| 2º dígito nos minutos | fecha os minutos (`2` e `4` dão `24`); o próximo dígito recomeça os minutos | `:145` |
| Dois pontos na hora | pula pros minutos | `:164` |
| Letra e outro símbolo | não entram | `:161-165` |
| Colar | `8:30`, `08:30`, `830` e `0830` valem e preenchem as duas partes; o que não é hora é ignorado | `:166-168` |
| Seta pra cima e pra baixo | somam e tiram 1 na parte da vez, dando a volta: `23` vai a `00`, `59` vai a `00`, e a parte vazia conta do 0 (a seta pra cima dá `01`; a pra baixo, `23` ou `59`) | `:149-153`, `:195-196` |
| Seta pro lado, Home e End | a esquerda e o Home marcam a hora; a direita e o End, os minutos | `:193-198` |
| Tab | da hora, vai pros minutos; dos minutos, sai do campo | `:194` |
| Shift + Tab | dos minutos, volta pra hora; da hora, sai | `:193` |
| Backspace e Delete | apagam a parte da vez; Backspace nos minutos já vazios volta pra hora e apaga ela | `:169-171` |
| Enter | confirma e fica no campo; não envia formulário | `:199` |
| Esc com a hora mudada | volta pra hora de antes e não deixa o Esc fechar o modal | `:200` |
| Esc sem mudança | segue pro modal (que fecha ou pergunta se sai sem salvar) | `:200` |
| Sair do campo | confirma: a parte vazia vira `00` (`9` sozinho dá `09:00`; só os minutos `30` dá `00:30`); as duas vazias dão vazio | `:131-136`, `:190` |

### A regra do texto: `normalizaHora` (`src/ds/Campos.jsx:96-112`)

| Entrada | Saída |
|---|---|
| vazio ou só espaço | `''` |
| `8:30`, `08:30`, `8:` | `08:30`, `08:30`, `08:00` |
| `8`, `08` (1 ou 2 dígitos: a hora) | `08:00` |
| `830`, `0830` (3 ou 4 dígitos: hora e minutos) | `08:30` |
| mais de 4 dígitos, hora acima de 23, minuto acima de 59 | `null` (não vale) |

### O erro

- **A hora que não existe não chega a ser digitada**: cada parte respeita o limite (a hora até 23, os minutos até 59), e o colar inválido é ignorado. A mensagem `Hora vai de 00:00 a 23:59.` existe no código (`HORA_INVALIDA`, `src/ds/Campos.jsx:95`), mas nenhuma peça a mostra: a `EntradaDeHora` só chama `aoInvalido(null)`.
- **O erro de comparação é da tela**, pela prop `erro`, e aparece quando os dois valores existem:

| Onde | Mensagem | Fonte |
|---|---|---|
| Rotas, Início e Fim | `O fim vem depois do início` (o `Fim` troca a ajuda pelo erro) | `src/telas/T02-rotas/Passos.jsx:48`, `:83` |
| Rotas, a janela do novo local | `A hora final vem depois da inicial` | `src/telas/T02-rotas/MapaDaRota.jsx:123` |
| Replay, no painel e na edição do cartão | `A hora final vem depois da inicial.` (com ponto) na `Hora final` | `src/telas/T06-replay/T06.jsx:323`, `:365` |
| Relatórios | `A hora final vem depois da inicial` na `Hora inicial`, e a `Hora final` só com o contorno | `src/telas/T12-relatorios/Exportar.jsx:56-57` |
| Consulta por ponto | nenhuma no campo: `A hora final vem depois da inicial` é só o porquê do botão apagado, quando as duas datas são o mesmo dia | `src/telas/T07-controle-de-passagem/Consulta.jsx:326` |

A janela de atividade dos Parâmetros não compara as duas horas; com uma vazia, o porquê do botão é `Preencha o horário` (`src/telas/T04-parametros/modais.jsx:264`).

## Estados

| Estado | Como aparece | Fonte |
|---|---|---|
| Vazio | `--:--` em `--muted-foreground` | `Campos.jsx:186` |
| Preenchido | `08:00` em `--foreground`, tabular | `Campos.jsx:125` |
| Mouse em cima | contorno `--muted-foreground`; a regra vem depois das de foco, erro e desligado, com o mesmo peso, e troca o contorno delas também (o anel do foco fica) | `src/ds/pecas.css:819` |
| Foco | `.fc`: contorno `--primary` e o halo de 3 `--focus-glow`; a parte da vez selecionada; vazio, o texto `--:--` | `Campos.jsx:182`, `pecas.css:159` |
| Erro | `.er`: contorno `--destructive` (com foco, o anel `--destructive-bg`) e a mensagem embaixo | `pecas.css:160-161` |
| Desligado | `.ds`: fundo `--surface-muted`, contorno `--border`, texto e relógio `--subtle-foreground`; fora do Tab; o clique na caixa não foca | `pecas.css:162-163`, `Campos.jsx:183` |

## Teclado e leitor de tela

- No `CampoHora`, o `label` aponta pro `input` (`htmlFor`, `useId`): o leitor lê `Hora inicial` e a hora.
- Sem `label` à vista, passe `rotuloAcessivel` (`Janela, de`, `Janela, até`).
- `aria-required` vem do `obrigatorio`; `aria-invalid`, do erro.
- O `CampoHora` não liga a ajuda por `aria-describedby`; quem precisa passa `descritoPor` à `EntradaDeHora`, como os Relatórios.
- O erro tem `role="alert"`.
- O teclado é o da tabela acima. A tela não escreve tecla nenhuma (lei P15).

## Toque e celular

- `inputMode="numeric"`: o celular abre o teclado de números. `autoComplete="off"` e `spellCheck={false}`.
- O teclado do celular segue as mesmas regras: o `beforeinput` recebe cada dígito.
- O toque na caixa fora do texto (o relógio) foca o campo.
- A caixa tem 32 de altura também no toque: a regra comum dos 44 não cresce o campo de digitar (`src/ds/extras.css:237-254`); as telas que abrem no toque aumentam o `input` no CSS delas (`src/telas/T07-controle-de-passagem/T07.css:217`).
- Nada depende do mouse em cima.

## Movimento

| O quê | Como | Token |
|---|---|---|
| Foco | na hora | `0s` (`src/ds/app.css:61`) |
| Contorno e cor | troca de cor | `--dur-fast`, `--ease` (`src/ds/app.css:54-58`) |
| A mensagem de erro | só opacidade, sem tremer | `--dur-fast`, `@starting-style` (`src/ds/extras.css:202-203`) |
| A troca de dígito e de parte | na hora | |

## As montagens das telas

| Tela | Peça | O que muda | Fonte |
|---|---|---|---|
| Exportar do Log e dos Indicadores; Nova área (lote); janela e envio de relatórios dos Parâmetros | `CampoHora` (a peça do ds) | nada | `ExportarLog.jsx:54`, `:58`; `ExportarEventos.jsx:67`, `:71`; `T01-areas/pecas/Passo2.jsx:190-191`; `T04-parametros/modais.jsx:284-286`, `:560` |
| Rotas | `CampoHoraT02` | o algarismo do texto (`tabular={false}`); o rótulo também vai pro `aria-label`; sem rótulo à vista (`semRotulo`), com o tabular, na janela do novo local | `src/telas/T02-rotas/campos.jsx:15-28`; uso em `Passos.jsx:82-83`, `src/telas/T02-rotas/Assistente.jsx:398`, `MapaDaRota.jsx:137-139` |
| Programação do dia | `CampoHora` da tela | o algarismo do texto; o rótulo e a ajuda são os da tela; o vazio não volta pra tela (só chama `aoMudar` com hora) | `src/telas/T03-programacao-do-dia/pecas/Campos.jsx:159-169`; uso em `ModalAvulsa.jsx:81`, `ModalEscala.jsx:220` |
| Replay (o painel e a edição do cartão) | `CampoHora` da tela | o relógio antes; sempre com o asterisco; sem ajuda; o `focoInicial` na edição; o vazio não volta pra tela | `src/telas/T06-replay/pecas/Campos.jsx:49-61`; uso em `src/telas/T06-replay/pecas/Painel.jsx:141-142`, `:178-179` |
| Relatórios | `CampoHora` da tela | o rótulo pelo `nomeInteiro`; o erro marcado sem texto (`marcaErro`); a ajuda ligada (`descritoPor`); o `aoSair`; o erro guardado some quando o valor muda | `src/telas/T12-relatorios/pecas/Campos.jsx:112-124`; uso em `Exportar.jsx:204` |
| Consulta por ponto | `HoraOpcional` | o vazio mostra o exemplo do dia inteiro (`00:00` em `Hora início`, `23:59` em `Hora fim`) no lugar do `--:--`, trocado direto no `placeholder` do `input` a cada desenho (`useLayoutEffect`); o rótulo leva `(opcional)` em peso 400, sem espaço no texto (o vão de 4 px do `.fh` separa na tela; o leitor lê `Hora início(opcional)`) | `src/telas/T07-controle-de-passagem/Consulta.jsx:184-192`; uso em `:356-357` |
| Janela de atividade | dois `CampoHora` dentro do `Campo` `Horário` | o rótulo de cada hora some (`.t04-hora .fh { display: none }`) e o `até` fica entre as duas | `modais.jsx:282-288`, `T04.css:62` |

## Texto

- **Rótulo**: `Início`, `Fim`, `Hora inicial`, `Hora final`, `Das`, `Até`, `Horário`, `Horário inicial`, `Horário final`; na Consulta por ponto, `Hora início` e `Hora fim`, com `(opcional)`.
- **Hora**: sempre `HH:MM`, 24 horas, com zero à esquerda (`06:00`, `12:40`); nunca `h` nem `am`/`pm`.
- **Vazio**: `--:--`.
- **Ajuda**: `Saída da unidade organizacional. Os horários dos locais partem daqui.` e `Retorno limite à unidade organizacional.` (`src/telas/T02-rotas/Passos.jsx:82-83`).
- **Erro de comparação**: `O fim vem depois do início`, `A hora final vem depois da inicial`.

## Faça e não faça

| Faça | Não faça |
|---|---|
| A `EntradaDeHora` em toda hora, de toda tela | Uma lista de 15 em 15, ou o `type="time"` do navegador |
| O vazio em `--:--` | O vazio em `00:00` (parece meia-noite) |
| Confirmar ao sair e no Enter | Mandar a hora pra tela a cada dígito |
| A comparação na tela, pela prop `erro`, com os dois valores preenchidos | Erro enquanto a pessoa ainda digita a segunda hora |
| `rotuloAcessivel` quando o rótulo não aparece | O campo sem nome pro leitor de tela |

## De onde vem

| O quê | Arquivo e linha |
|---|---|
| O porquê da peça | `06-prototipo/app/src/ds/Campos.jsx:89-94` |
| `HORA_INVALIDA` | `06-prototipo/app/src/ds/Campos.jsx:95` |
| `normalizaHora` | `06-prototipo/app/src/ds/Campos.jsx:96-112` |
| `EntradaDeHora` | `06-prototipo/app/src/ds/Campos.jsx:113-207` |
| `CampoHora` | `06-prototipo/app/src/ds/Campos.jsx:208-217` |
| As classes da caixa | `06-prototipo/app/src/ds/pecas.css:154-170`, `:818-820`; `src/ds/extras.css:149-150` |

As leis e normas que regem: V4 (o vazio em muted), V6 (a hora tabular), P7, P15, M5; a folha 08 (Hora: digitada nas duas partes, sem lista; `03-design-system/componentes.md`) e, em `09-interacao/controles.md`, Campo de número, hora e data.
