O campo de uma linha pra digitar texto, número com unidade, telefone ou e-mail, dentro da moldura `Campo` (o rótulo em cima, a ajuda ou o erro embaixo).

## Quando usar

- Nome, código, observação curta, endereço: tudo que cabe numa linha (`Nome da área`, `Nome da rota`, `Local`, `Endereço`, `Observação`).
- Número que se digita, com a unidade como sufixo (`Raio` com `m`, `Sessão no aparelho` com `dias`, os valores da linha de parâmetros com `km/h`, `%`, `min`).
- Telefone e e-mail, com o `tipo` e o `inputMode` certos (`Telefone (WhatsApp)`, `E-mail`).
- O valor que a pessoa precisa ver e não pode mudar (`somenteLeitura`: `Código da empresa`, `Razão social`, `Primeiro acesso`).

## Quando não usar

| Em vez de | Use |
|---|---|
| texto de várias linhas (justificativa, descrição) | `TextoLongo` ou o `textarea.in.ta` (ver o cartão TextoLongo) |
| número com passo fixo, com menos e mais | `Stepper` (ou o `.stp` dos Parâmetros) |
| data | `CampoData` |
| hora | `CampoHora` (a hora nunca é um `CampoTexto`) |
| escolher entre opções conhecidas | `CampoEscolha` |
| a busca de uma lista ou tabela | a busca da barra de filtros (`Toolbar`), que filtra enquanto se digita |
| um valor calculado só pra ler, sem `input` | a caixa `div.in.ro` com `aria-readonly="true"` e o texto num `span` (Modelo do ativo e Custo previsto, `src/telas/T02-rotas/Passos.jsx:228`, `:238`) |

## Anatomia

```
.f                         a coluna do campo, vão de 6 px, largura da prop largura (padrão 100%)
├── label.fh               o rótulo: 12/16, peso 600, muted-foreground
│   ├── {nomeInteiro(rotulo)}
│   ├── span.rq            o asterisco do obrigatório, em destructive-fg
│   └── span.cab-i         o ícone de informação de 14 (só com a prop dica)
├── div.in                 a caixa: 32 de altura, contorno --input, raio --radius-sm, fundo surface
│   ├── span.u             o prefixo (13 px, muted-foreground)
│   ├── input.in-campo-texto   o texto: 13/20, foreground, sem a caixa do navegador
│   └── span.u             o sufixo (a unidade)
└── span.hl                a ajuda (12/16, muted-foreground)
    ou span.hl.er          o erro: o ícone CircleX de 14 e o texto em destructive-fg, role="alert"
```

| Parte | Medida e token | Fonte |
|---|---|---|
| Coluna `.f` | `flex-direction: column`, vão 6 px; a classe sozinha tem 280 de largura, e o `Campo` sempre passa a `largura` (padrão `100%`) | `src/ds/pecas.css:150`, `src/ds/Campos.jsx:17` |
| Rótulo `.fh` | 12 px, linha 16, peso 600, `--muted-foreground`; o asterisco e o ícone ficam a `--space-1` (4 px) do texto (é o vão do `flex`, não um espaço digitado) | `src/ds/pecas.css:151` |
| Asterisco `.rq` | `--destructive-fg` | `src/ds/pecas.css:152` |
| Caixa `.in` | altura 32 px (o valor do token `--control-h`; o CSS escreve `32px`), respiro `0 10px`, contorno 1 px `--input`, raio `--radius-sm` (6 px), fundo `--surface`, texto 13/20 `--foreground`, uma linha (`white-space: nowrap`), vão `--space-2` (8 px) entre o texto e o prefixo ou o sufixo | `src/ds/pecas.css:154` |
| Campo de digitar `.in-campo-texto` | `flex: 1`, sem borda, sem fundo, sem respiro, sem `outline`; herda a letra da caixa | `src/ds/extras.css:149` |
| Placeholder | `--muted-foreground` (lei V4: nunca `--subtle-foreground`) | `src/ds/extras.css:150` |
| Prefixo e sufixo `.u` | 13 px, `--muted-foreground`, não encolhem (`flex: 0 0 auto`) | `src/ds/pecas.css:165-166` |
| Ajuda `.hl` | 12 px, linha 16, `--muted-foreground` | `src/ds/pecas.css:168` |
| Erro `.hl.er` | `flex`, vão 6 px, `--destructive-fg`; o ícone de 14 desce 1 px pra alinhar com a primeira linha | `src/ds/pecas.css:169-170` |

A ajuda e o erro moram no mesmo lugar: com erro, a ajuda some; os dois nunca aparecem juntos (`src/ds/Campos.jsx:25`). O texto da ajuda quebra em quantas linhas precisar; o do campo não quebra.

## Props

### `CampoTexto` (`src/ds/Campos.jsx:31`)

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `rotulo` | texto (ou nó) | | o rótulo; passa por `nomeInteiro`, que troca `UC` e `UO` pelo nome inteiro |
| `obrigatorio` | booleano | | põe o asterisco e `aria-required` no `input` |
| `ajuda` | texto | | a linha embaixo do campo |
| `erro` | texto | | a mensagem de erro: troca a ajuda, pinta a caixa (`.er`) e põe `aria-invalid` |
| `valor` | texto | | o valor; `null` e `undefined` viram vazio |
| `aoMudar(texto)` | função | | a cada tecla, com o texto inteiro |
| `aoSair(texto)` | função | | ao perder o foco, com o texto; é onde a tela marca o campo como tocado |
| `placeholder` | texto | | o exemplo, em `--muted-foreground` |
| `largura` | CSS | `'100%'` (do `Campo`) | a largura da coluna `.f` (`280`, `'auto'`) |
| `desligado` | booleano | | `disabled` no `input` e `.ds` na caixa |
| `somenteLeitura` | booleano | | `readOnly` no `input` e `.ro` na caixa |
| `prefixo` | texto | | o `span.u` antes do texto |
| `sufixo` | texto | | o `span.u` depois do texto: a unidade |
| `tipo` | texto | `'text'` | o `type` do `input` (`tel`, `email`) |
| `maxLength` | número | | o limite que o navegador impõe |
| `autoFocus` | booleano | | o foco ao montar |
| `dica` | texto | | o ícone de informação ao lado do rótulo, com a dica |
| `inputMode` | texto | | o teclado do celular (`numeric`, `decimal`, `tel`) |

O `CampoTexto` é controlado: ele não guarda o texto, mostra o `valor` que recebe. Pra limpar o que não vale (letra num campo de número), limpe no `aoMudar` antes de guardar.

### `Campo` (`src/ds/Campos.jsx:14`), a moldura

Use o `Campo` sozinho quando o miolo não é um campo de digitar: o `Alternador` do Formato, o `Interruptor`, um grupo de horas.

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `rotulo` | texto (ou nó) | | sem ele, não há `label` |
| `obrigatorio` | booleano | | o asterisco |
| `ajuda` | texto | | a linha de ajuda |
| `erro` | texto | | a linha de erro, com `role="alert"`; troca a ajuda |
| `children` | nó | | o miolo |
| `largura` | CSS | `'100%'` | a largura da `.f` |
| `id` | texto | | o `htmlFor` do `label`: passe o `id` do campo de dentro pra ligar os dois |
| `dica` | texto | | o ícone `.cab-i` (14, focável com `tabIndex 0`, o texto no `aria-label` e na dica) |
| `classe` | texto | `''` | classe a mais na `.f` |
| `idRotulo` | texto | | o `id` do `label`, pra um controle sem campo de texto levar o nome do rótulo (`aria-labelledby`), como o grupo do `Stepper` e o botão do `CampoEscolha` |

Exemplos reais: `<Campo rotulo="Formato"><Alternador … /></Campo>` (`src/telas/T13-log/ExportarLog.jsx:66`); `<Campo rotulo="Usar limite da via" ajuda="Vale o menor entre a via e o máximo." largura="auto">` (`src/telas/T04-parametros/modais.jsx:147`); `<Campo rotulo="UOs no app" obrigatorio ajuda="O funcionário só vê rotas das unidades organizacionais em que tem vínculo." erro={erro}>` (`modais.jsx:416`): na tela, o rótulo aparece como `Unidades organizacionais no app`, porque `nomeInteiro` troca `UC`, `UCs`, `UO` e `UOs` soltas pelo nome inteiro (`src/ds/Sigla.jsx:6-10`).

## Estados

| Estado | Como aparece | Classe ou atributo | Fonte |
|---|---|---|---|
| Repouso | contorno `--input`, fundo `--surface` | `.in` | `src/ds/pecas.css:154` |
| Vazio | o `placeholder` em `--muted-foreground`, ou nada | `::placeholder` | `src/ds/extras.css:150` |
| Mouse em cima | contorno `--muted-foreground`; só em aparelho com mouse. A regra vem depois das de foco, erro e desligado no CSS, com o mesmo peso: com o mouse em cima, o campo com foco, com erro ou desligado também fica com o contorno `--muted-foreground` (o anel do foco fica; o foco e o erro conferidos no navegador) | `@media (hover: hover) .in:hover` | `src/ds/pecas.css:819` |
| Foco | contorno `--primary` e o halo `0 0 0 3px --focus-glow`; a peça põe `.fc` no foco e tira no blur | `.in.fc` | `src/ds/pecas.css:159`, `src/ds/Campos.jsx:33-40` |
| Erro | contorno `--destructive`; a mensagem `.hl.er` embaixo | `.in.er`, `aria-invalid="true"` | `src/ds/pecas.css:160` |
| Erro com foco | o anel vira `--destructive-bg` | `.in.er.fc` | `src/ds/pecas.css:161` |
| Desligado | fundo `--surface-muted`, contorno `--border`, texto e ícone `--subtle-foreground`; o `input` fica `disabled` (fora do Tab) | `.in.ds` | `src/ds/pecas.css:162-163` |
| Somente leitura | fundo transparente, contorno `--border`; o texto segue em `--foreground`, dá pra focar e copiar | `.in.ro` | `src/ds/pecas.css:164` |

As classes `.hv` (mouse em cima) e `.caret` (o cursor desenhado) existem pra desenhar o estado parado numa folha; a peça viva usa o `:hover` e o cursor do navegador (`src/ds/pecas.css:158`, `:166`).

Não há estado de carregando no campo: quem carrega é o botão que salva.

## A validação: quando o erro aparece

O erro nunca aparece a cada tecla (`src/ds/Campos.jsx:2`). A tela escolhe um destes momentos e passa o texto pela prop `erro`:

1. **Ao sair do campo**: guarde que o campo foi tocado no `aoSair` e só então calcule o erro. É o `CampoNumero` dos Parâmetros (`src/telas/T04-parametros/modais.jsx:76-91`):

```jsx
const [tocou, setTocou] = useState(false);
const erro = !tocou ? null : (n == null ? (opcional ? null : 'Preencha o valor.') : (!aceitaZero && n === 0 ? 'Precisa ser maior que zero.' : null));
<div className={largo ? undefined : 't04-num'}>
  <CampoTexto rotulo={rotulo} obrigatorio={obrigatorio} ajuda={ajuda} erro={erro} valor={mostra ?? ''} sufixo={unidade}
    inputMode={decimal ? 'decimal' : 'numeric'} aoMudar={(t) => aoMudar(limpa(t))} aoSair={() => setTocou(true)} />
</div>
```

2. **Ao tentar salvar**: a tela guarda que tentou e marca os campos que faltam (`Dê um nome ao local`, `Falta o endereço`, `Entre 50 e 5.000 metros.`; `src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:275-281`).

Enquanto isso, o botão de salvar fica apagado e diz o que falta (lei P7, ver a seção Formulários). Corrigiu, o erro some na hora (o cálculo é a cada render).

### O que o campo deixa entrar

O campo não tem máscara. Quem limpa é a tela, no `aoMudar`, sem mostrar erro:

| Campo | A limpeza | Fonte |
|---|---|---|
| Número inteiro | `t.replace(/\D/g, '')` | `src/telas/T04-parametros/modais.jsx:81` |
| Número com vírgula, até duas casas | `t.replace(/[^\d,]/g, '')`, e o que passa da 2ª casa depois da vírgula cai | `modais.jsx:79` |
| Ano | só dígito e no máximo 4 (`maxLength={4}` e `.slice(0, 4)`) | `modais.jsx:211` |
| Raio do local salvo | dígito e ponto: `x.replace(/[^\d.]/g, '')` | `src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:278` |
| Volumes | `v.replace(/\D/g, '')` | `src/telas/T02-rotas/MapaDaRota.jsx:132` |
| Nome de motivo e de lista | `maxLength={60}` | `modais.jsx:243`, `:381` |

O milhar se mostra com o ponto (`Number(valor).toLocaleString('pt-BR')`, só com a prop `milhar` do `CampoNumero`) e se guarda sem ele (`modais.jsx:83`).

O número dos Parâmetros fica numa caixa de 160 px, com o algarismo tabular, pela classe da tela em volta (`.t04 .t04-num .in { width: 160px }` e `.t04 .t04-num .in-campo-texto { font-variant-numeric: tabular-nums }`, `src/telas/T04-parametros/T04.css:59-60`; a prop `largo` tira a classe). O `CampoTexto` sozinho não põe o tabular no `input`: num campo de número, ponha (lei V6).

## Teclado e leitor de tela

- O `label.fh` liga ao `input` pelo `htmlFor` (o `id` vem de `useId`, `src/ds/Campos.jsx:32`): clicar no rótulo foca o campo, e o leitor de tela lê o rótulo.
- O rótulo com sigla é lido e mostrado por extenso: `nomeInteiro` troca `UC`, `UCs`, `UO` e `UOs` soltas por `unidade de controle`, `unidades de controle`, `unidade organizacional` e `unidades organizacionais`, e põe maiúscula só na primeira letra do rótulo (`UO` vira `Unidade organizacional`; `UO de saída`, `Unidade organizacional de saída`; lei P14, `src/ds/Sigla.jsx:6-10`, `:42-46`). Nunca escreva `UO` num rótulo esperando a dica.
- `aria-required` vem do `obrigatorio`, e `aria-invalid` vem do `erro` (`src/ds/Campos.jsx:39`).
- O erro tem `role="alert"`: o leitor anuncia a mensagem quando ela aparece. A ajuda não é ligada ao campo por `aria-describedby` nesta peça; quem precisa disso monta o `Embaixo` com `id`, como os Relatórios (`src/telas/T12-relatorios/pecas/Campos.jsx:89`).
- O desligado sai do Tab (`disabled`). O somente leitura fica no Tab, pra ler e copiar.
- O ícone de informação do rótulo (`dica`) é focável: o Tab para nele e a dica abre com o foco do teclado (`src/ds/Dica.jsx:77`).
- A tela não escreve tecla nenhuma (lei P15).

## Toque e celular

- **O teclado certo**: `inputMode="numeric"` no número inteiro e no Ano; `inputMode="decimal"` no número com vírgula; `tipo="tel"` com `inputMode="tel"` no telefone; `tipo="email"` no e-mail (`src/telas/T01-areas/pecas/Passo3.jsx:41-42`, `src/telas/T04-parametros/modais.jsx:88`, `:220`).
- **A caixa tem 32 de altura também no toque.** A regra comum dos 44 (`src/ds/extras.css:237-240`) cresce o campo que abre (`.in-bt`, `.in-rot`), mas não o campo de digitar. As telas com formulário no toque fazem o `input` passar da caixa por cima e por baixo, sem mudar o desenho, com `pointer: coarse`: `.t01-assist .in > .in-campo-texto { position: relative; margin: -7px 0; height: calc(100% + 14px); }` (`src/telas/T01-areas/T01.css:177`) e `.t07-painel .in > .in-campo-texto { height: 44px; margin: -7px 0; }` (`src/telas/T07-controle-de-passagem/T07.css:217`). Faça igual.
- **No modal de tela cheia** (abaixo de 768, `.md.fs`), a `.f` com largura fixa vai a 100% (`src/ds/pecas.css:762`), e os campos em duas colunas viram uma.
- Nada no campo depende do mouse em cima: o hover só muda o contorno.

## Movimento

| O quê | Como | Token | Fonte |
|---|---|---|---|
| Foco | o contorno e o anel aparecem na hora: a transição da caixa vai a 0 com o foco dentro | `0s` | `src/ds/app.css:61`; movimento.md, Campo · foco |
| Contorno, fundo e cor (mouse, erro, desligado) | troca de cor | `--dur-fast` (120 ms), `--ease` | `src/ds/app.css:54-58` |
| A mensagem de erro | entra só com opacidade, de 0 a 1; o campo não treme | `--dur-fast`, `@starting-style` | `src/ds/extras.css:202-203`; movimento.md, Campo · erro |
| A ajuda que volta | troca no lugar, sem animação | | `src/ds/Campos.jsx:25` |

## Texto

- **Rótulo**: substantivo, a primeira letra maiúscula e o resto minúsculo, sem dois-pontos e sem ponto (`Nome da área`, `Telefone (WhatsApp)`, `Código da empresa`, `Sessão no aparelho`). A sigla vira o nome inteiro (`Unidade organizacional`). `Funcionário`, nunca `Motorista` (lei P13).
- **Obrigatório**: o asterisco; o opcional não se marca (`* obrigatório` fica no rodapé dos modais, à esquerda: Parâmetros, `src/telas/T04-parametros/modais.jsx:67`; Gestão de viagens, `src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx:91`). A exceção do código é a Consulta por ponto, que escreve `(opcional)` nas duas horas (ver o cartão CampoHora).
- **Placeholder**: um exemplo do valor, nunca o rótulo repetido: `Ex.: BH Sul · carteira B` (`src/telas/T02-rotas/Assistente.jsx:395`), `(31) 90000-0000`, `nome@empresa.com.br` (`src/telas/T01-areas/pecas/Passo3.jsx:41-42`), `Motivo da escala extra` (`src/telas/T03-programacao-do-dia/ModalAvulsa.jsx:97`), `Motivo da troca, se houver` (`ModalEscala.jsx:235`).
- **Ajuda**: uma frase curta, com ponto final, que diz onde o valor aparece ou o que ele vale: `Aparece no alerta e no Log.`, `Aparece no app do funcionário, na lista de motivos.`, `Depois disso o app pede a senha de novo.`, `Fixo: cada aparelho guarda desde o primeiro login.`, `Vem do cadastro da empresa no M2 Configurador.`, `Entre 50 e 5.000 metros.`
- **Erro de vazio**: o que falta, no imperativo, sem ponto (`Dê um nome ao local`, `Falta o endereço`), ou `Preencha o valor.` no número dos Parâmetros.
- **Erro de valor**: a regra que vale, com ponto final: `Entre 50 e 5.000 metros.`, `Precisa ser maior que zero.`
- **Unidade**: só no sufixo, abreviada e minúscula: `m`, `km`, `km/h`, `%`, `min`, `dias`.
- Número com milhar usa o ponto (`5.000`); decimal usa a vírgula (`98,6`).

## Faça e não faça

| Faça | Não faça |
|---|---|
| O rótulo em cima, sempre à vista | O placeholder no lugar do rótulo |
| A unidade no `sufixo` | A unidade digitada junto do número |
| Limpar o que não vale no `aoMudar` | Mostrar erro a cada tecla |
| O erro ao sair do campo ou ao salvar, dizendo o que vale | O campo que treme ou pisca no erro |
| `somenteLeitura` pro valor que se lê e se copia | `desligado` pra mostrar um valor (o desligado some do Tab e apaga o texto) |
| O número como texto com `inputMode` e a limpeza no `aoMudar` | O `type="number"` do navegador (nenhum campo do código usa) |
| A ajuda e o erro no mesmo lugar | A ajuda e o erro empilhados |

## De onde vem

| O quê | Arquivo e linha |
|---|---|
| `Campo` | `06-prototipo/app/src/ds/Campos.jsx:14-28` |
| `CampoTexto` | `06-prototipo/app/src/ds/Campos.jsx:31-45` |
| `nomeInteiro` | `06-prototipo/app/src/ds/Sigla.jsx:42-46` |
| As classes `.f`, `.fh`, `.rq`, `.in`, `.u`, `.hl`, `.hl.er` | `06-prototipo/app/src/ds/pecas.css:150-170`, `:818-820` |
| `.in-campo-texto` e o placeholder | `06-prototipo/app/src/ds/extras.css:149-150` |
| A transição e o foco sem espera | `06-prototipo/app/src/ds/app.css:54-61` |
| A entrada do erro | `06-prototipo/app/src/ds/extras.css:202-203` |
| Uso real | `src/telas/T01-areas/pecas/Passo1.jsx:215`, `Passo3.jsx:40-42`; `src/telas/T02-rotas/Assistente.jsx:395`; `src/telas/T04-parametros/modais.jsx:88`, `:211`, `:243`, `:381`, `:442-447`; `src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:275-281` |

As leis que regem: V1 (o token do papel), V4 (placeholder em muted), P7 (o salvar apagado explica o que falta), P13 (`Funcionário`), P14 (o rótulo com o nome inteiro), P15 (a tela não ensina tecla), M5 (só opacidade no erro); e, em `09-interacao/controles.md`, Campo obrigatório e Valor inválido.
