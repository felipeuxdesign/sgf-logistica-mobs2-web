A caixa que cobre a tela com o véu pra uma tarefa curta (formulário, exportação, assistente, confirmação ou leitura): três larguras (440, 720 e 1040), cabeçalho e rodapé presos, o corpo que rola por dentro, o foco preso e o Esc que fecha só ela; no celular, tela cheia.

`Modal` mora em `06-prototipo/app/src/ds/Camadas.jsx`, linha 91. Toda tela que precisa de um modal usa esta peça; nenhuma desenha a caixa à mão. O `SairSemSalvar` (linha 166) e a confirmação `ConfirmaInativar` (`src/telas/T01-areas/pecas/MenuDaArea.jsx`, linha 42) são modais `sm` montados com ela.

## Quando usar

- **Fazer algo que acaba ali**: um formulário curto (`Corrigir km realizado`, `Nova escala avulsa`), uma exportação (`Exportar Log de alterações`), uma ação em lote (`Associar ativos em lote`). Tamanho `md` (720).
- **Um assistente com mapa ou com passos**: `Nova área`, `Nova rota`, `Importar programação`, `Locais salvos`. Tamanho `lg` (1040).
- **Confirmar o que desfaz trabalho**: `Inativar a área A-01?`, `Publicar a programação de 17/09?`, `Sair sem salvar?`. Tamanho `sm` (440), sem o X.
- **Ler um detalhe que não cabe na linha**: o detalhe do alerta (T09), as fotos da entrega (T08, `lg`), o histórico de envio (T04), os eventos do veículo (T11, `largura={880}`).

## Quando não usar

- **Escolher um valor de um campo ou filtro**: é o `Ancorado` com a `Opcoes`, nunca um modal com a lista.
- **O detalhe sem sair da lista**: no tablet é o `PainelLateral`; no computador, o painel que empurra a lista (as Áreas); no celular, a tela cheia.
- **Dizer que deu certo**: é o toast (`ToastHost`), nunca um modal de sucesso.
- **Ações de uma linha**: é o menu (`.mn`) no ⋯, e no celular a `FolhaDeBaixo` `Mais ações`.
- **Um menu ou um popover no celular**: as telas usam a `FolhaDeBaixo` (os filtros, o `Mais ações` da T07, T08 e T11, o `Histórico de envio`). O modal no celular é só o que já é modal no computador.

## Anatomia

```
.modal-raiz.camada-raiz              position: fixed; inset: 0; z-index: 100 (extras.css:99)
  .modal-veu.cam-veu                 o véu, --veil, cobre tudo (extras.css:100)
  .modal-lugar                       a área do lugar, sem clique (extras.css:101)
    .md.md-{sm|md|lg}.cam-modal      a caixa, role="dialog", aria-modal="true"
      .mdh                           o cabeçalho (só com titulo)
        .mt > h3 + small             o título e o subtítulo
        button.bt.g.io               o X, aria-label "Fechar" (some com semX)
      .mdb.rola.so-y                 o corpo, que rola por dentro
      .mdf                           o rodapé (só com rodape)
```

| Parte | Classe | Medidas | Fonte |
|---|---|---|---|
| Raiz | `.modal-raiz.camada-raiz` | `position: fixed`, `inset: 0`, `z-index: 100`, `pointer-events: none` | `src/ds/extras.css:99` |
| Véu | `.modal-veu.cam-veu` | `position: absolute`, `inset: 0`, fundo `--veil` (escuro `rgba(10, 5, 14, 0.72)`, claro `rgba(37, 26, 43, 0.36)`), recebe o clique | `src/ds/extras.css:100`; `03-design-system/tokens.css:99`, `:251` |
| Caixa | `.md` | fundo `--surface`, contorno 1 px `--border`, raio `--radius-xl` (14 px), sombra `--shadow-lg`, coluna, `overflow: hidden` | `src/ds/pecas.css:324` |
| Largura | `.md-sm`, `.md-md`, `.md-lg` | 440, 720 e 1040 px | `src/ds/extras.css:104-106` |
| Cabeçalho | `.mdh` | respiro 20 12 16 24 (`--space-5` `--space-3` `--space-4` `--space-6`), vão de 12, alinhado em cima | `src/ds/pecas.css:325` |
| Título | `.mdh h3` | 16/24, peso 600 | `src/ds/pecas.css:327` |
| Subtítulo | `.mdh small` | 13/20, `--muted-foreground`; vão de 2 px do título | `src/ds/pecas.css:326`, `:327` |
| X | `button.bt.g.io` | 32 × 32, ícone `X` de 16, `aria-label="Fechar"` | `src/ds/Camadas.jsx:109` |
| Corpo | `.mdb.rola.so-y` | respiro 4 24 24 (`--space-1` `--space-6` `--space-6`), coluna, vão de 16 (`--space-4`); encolhe (`min-height: 0`) e rola | `src/ds/pecas.css:329`, `:683` |
| Rodapé | `.mdf` | respiro 12 24, vão de 8, linha de 1 px `--border` em cima, fundo `--surface` | `src/ds/pecas.css:330` |
| Sem corte | `.md.ov` (pela prop `classe`) | a caixa e o corpo ficam com `overflow: visible`, e o cabeçalho e o rodapé ganham o raio de 14 nos cantos deles; o assistente da Nova rota liga no passo 3 (`classe` com `' ov'`, `src/telas/T02-rotas/Assistente.jsx:375`) | `src/ds/pecas.css:686-688` |
| Espaço do rodapé | `span.sp` | `flex: 1`: empurra o que vem depois pra direita | `src/ds/pecas.css:331` |
| Texto corrido | `p.md-texto` | `--text-corpo-lg` (14/22), `--muted-foreground`, sem margem | `src/ds/extras.css:108` |

O cabeçalho e o rodapé não encolhem (`.md>*{flex-shrink:0}`, `src/ds/pecas.css:683`); só o corpo encolhe e rola (lei P11: uma rolagem por área, com o título e o rodapé presos).

## Props

Da assinatura (`src/ds/Camadas.jsx:91`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `aberto` | booleano | | abre e fecha; a caixa entra e sai pela presença, então mantenha o `Modal` montado e troque só `aberto` |
| `aoFechar(motivo)` | função | | chamada com `'esc'` (a tecla), `'x'` (o X) ou `'veu'` (o clique no véu, só com `fechaNoVeu`); o `Cancelar` do rodapé é da tela e chama a mesma função sem motivo |
| `titulo` | texto | | o `h3` do cabeçalho; sem ele, o cabeçalho inteiro não aparece, o X junto (linha 106) |
| `subtitulo` | texto | | o `small` embaixo do título |
| `tamanho` | `'sm'`, `'md'`, `'lg'` | `'md'` | a largura: 440, 720 ou 1040 |
| `rodape` | nó | | o conteúdo do rodapé `.mdf`; sem ele, o rodapé não aparece |
| `children` | nó | | o corpo `.mdb` |
| `fechaNoVeu` | booleano | `false` | o clique no véu chama `aoFechar('veu')` |
| `semX` | booleano | `false` | tira o X do cabeçalho (confirmação) |
| `classe` | texto | `''` | classe a mais na caixa (a tela escopa o CSS dela: `t08-modal`, `t01-assist`) |
| `rotulo` | texto | o `titulo` | o `aria-label` do diálogo |
| `largura` | número | | largura em px no lugar da do tamanho, fora do celular (`style={{ width }}`, linha 105) |

Pra animar a entrada, o modal precisa existir fechado antes de abrir: as telas que dependem de um dado que ainda não existe devolvem `<Modal aberto={false} ... />` em vez de nada (`src/telas/T08-gestao-de-viagens/pecas/Fotos.jsx:55`, `src/telas/T11-indicadores-operacionais/EventosDoVeiculo.jsx:36`).

## O lugar e a altura

- **No meio da janela, no pixel inteiro**: o topo é `max(0, floor((altura da janela - altura da caixa) / 2))` e a esquerda é `max(0, floor((largura da janela - largura da caixa) / 2))` (`useLugarDoModal`, `src/ds/Camadas.jsx:71-88`). A conta refaz quando a caixa muda de tamanho (`ResizeObserver`) e quando a janela muda.
- **A altura vai até 85% da janela**: `maxHeight = floor(altura da janela × 0,85)` (linha 77). Passou disso, o corpo rola, e o cabeçalho e o rodapé ficam presos.
- **No tablet, o `lg` cabe na janela**: as telas passam `largura={Math.min(1040, largura - 32)}` (`src/telas/T01-areas/pecas/Assistente.jsx:226`, `src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:336`, `src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:110`).
- **Outras larguras medidas pela tela**: os `Eventos de {veículo}` da T11 têm `largura={880}` (`src/telas/T11-indicadores-operacionais/EventosDoVeiculo.jsx:54`); a lista dos `Locais salvos` da T07, `Math.min(1120, largura - 48)` no tablet e 1120 no resto (`src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:183`).

## Estados

| Estado | O que acontece |
|---|---|
| Fechado | nada montado; o `Modal` devolve `null` (linha 98) |
| Entrando | o véu e a caixa montam com `data-estado="fechado"` e, no quadro seguinte, viram `aberto` |
| Aberto | o véu cobre, a caixa no meio; a página de trás não rola; o foco está dentro |
| Saindo | `data-estado="saindo"`: o véu e a caixa apagam juntos, sem clique (`pointer-events: none`), e desmontam no fim da transição (o `transitionend`, ou a duração mais 60 ms se ele não vier; `src/ds/presenca.js:51-63`) |
| Reaberto no meio da saída | volta pra `aberto` sem desmontar, e a transição vira dali mesmo (lei M8; `src/ds/presenca.js:34-36`) |
| Corpo maior que a janela | a caixa para em 85% da janela e o `.mdb` rola por dentro |
| Ação carregando | é do botão do rodapé, não do modal: `aria-busy`, `aria-disabled`, e o `LoaderCircle` que gira no lugar do ícone (ou, sem ícone, no meio do botão, com `.ld.ctr`, sem mudar a largura; `src/telas/T04-parametros/pecas.jsx:77-88`, `src/telas/T13-log/ExportarLog.jsx:75-83`); o modal fica aberto até a ação acabar |
| Ação bloqueada | o botão do rodapé fica `.ds` com `aria-disabled` e a dica do porquê, ou o porquê à vista antes do Cancelar (`.blk`) |

## O comportamento (`useCamada`, `src/ds/Camadas.jsx:23-67`)

- **A pilha**: cada camada aberta entra numa pilha (`const pilha = []`, linha 13). Só a de cima ouve o teclado.
- **Esc**: fecha a camada de cima, uma por vez: `e.preventDefault()`, `e.stopPropagation()` e `aoFechar('esc')` (linha 34). O Esc é a mesma regra do X: com alteração, a tela abre o `SairSemSalvar` em vez de fechar.
- **O véu não fecha**: o clique no véu só chama `aoFechar('veu')` com `fechaNoVeu` (linha 101). No código, só o Histórico de envio, que é só de leitura, liga essa prop (`src/telas/T04-parametros/modais.jsx:673`). Um clique fora nunca perde o que foi digitado.
- **A página de trás não rola**: ao abrir, o `#tela` ganha `data-com-modal="1"` (linha 46), e toda `.rola` fora das camadas fica `overflow: hidden` (`src/ds/extras.css:115`). A lista que abre de um campo do modal continua rolando. O atributo sai quando a última camada fecha (linha 62).
- **O foco ao abrir** (linhas 48-58):
  1. um elemento com `data-foco-inicial` dentro da caixa ganha o foco, sempre;
  2. sem ele, se a pessoa chegou pelo teclado (a última entrada foi uma tecla sem Cmd, Ctrl ou Alt, linhas 17-21), o foco vai pro primeiro `input`, `textarea`, `select` ou botão ligado do corpo (`.mdb`);
  3. pelo mouse, pelo toque ou pelo endereço, a própria caixa recebe o foco (`tabindex="-1"`), sem anel (`.md:focus { outline: none }`, `src/ds/extras.css:152`), e o primeiro Tab entra no primeiro campo.
  O foco entra sempre com `preventScroll`. A caixa é procurada a cada quadro, até 20 tentativas, enquanto a presença monta (linha 50).
  Uma tela pode pôr o foco por conta própria depois: os modais da T04 levam o foco pro primeiro `input` do corpo dois quadros depois de abrir, venha a pessoa do mouse ou do teclado (`useFocoAoAbrir`, `src/telas/T04-parametros/pecas.jsx:275-282`).
- **O foco fica preso**: Tab no último elemento focável volta pro primeiro; Shift + Tab no primeiro vai pro último (linhas 35-41). Os focáveis são `button:not([disabled])`, `[href]`, `input:not([disabled])`, `select`, `textarea` e `[tabindex]:not([tabindex="-1"])`, só os visíveis.
- **O foco volta** pra quem abriu, na hora em que a camada fecha, sem esperar a saída (linha 64).

## Os três tipos de modal (o rodapé diz o que o modal faz, C-142)

| Tipo | Cabeçalho | Rodapé | Exemplo do código |
|---|---|---|---|
| Fazer algo (formulário, assistente, exportação, lote) | título, subtítulo e X | a nota `* obrigatório` (`.hl`) à esquerda quando há campo obrigatório, o `.sp`, `Cancelar` (`.bt.s`) e a ação (`.bt.p`) | `Exportar Log de alterações` (`src/telas/T13-log/ExportarLog.jsx:43`) |
| Ver (detalhe, fotos, histórico) | título, subtítulo e X | `Fechar` (`.bt.s`), com a ação opcional como `.bt.p` | o detalhe do alerta (`src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:133`) |
| Confirmar | título, sem X (`semX`) | o `.sp`, `Cancelar` (`.bt.s`, com `data-foco-inicial`) e a ação destrutiva (`.bt.dg`) | `Inativar a área A-01?` (`src/telas/T01-areas/pecas/MenuDaArea.jsx:42-55`) |

A confirmação de verdade, como o código faz:

```jsx
<Modal aberto={aberto} aoFechar={aoCancelar} tamanho="sm" semX
  titulo={`Inativar a área ${a.codigo}?`} rotulo={`Inativar a área ${a.codigo}?`}
  rodape={(
    <>
      <span className="sp" />
      <button type="button" className="bt s" onClick={aoCancelar} data-foco-inicial>Cancelar</button>
      <button type="button" className="bt dg" onClick={aoConfirmar}>Inativar área</button>
    </>
  )}>
  <p className="md-texto">{`Os alertas de ${a.nome} param na hora. O histórico continua no Log e nos relatórios.`}</p>
</Modal>
```

O Esc é o Cancelar (`aoFechar={aoCancelar}`), e o foco abre no Cancelar: um Enter sem pensar não desfaz nada. Confirmada, a tela fecha o modal e mostra o toast `Área inativada` com o `Desfazer` (`src/telas/T01-areas/T01.jsx:160`).

O modal de formulário com o Sair sem salvar, como o código faz (`src/telas/T04-parametros/modais.jsx:48-60`):

```jsx
const tenta = () => { if (sujo) setPerguntando(true); else aoFechar(); };
<>
  <Modal aberto={aberto} aoFechar={tenta} titulo={titulo} subtitulo={subtitulo} tamanho="md" rodape={rodape}>…</Modal>
  <SairSemSalvar aberto={aberto && perguntando} aoContinuar={() => setPerguntando(false)}
    aoSair={() => { setPerguntando(false); aoFechar(); }} />
</>
```

O X, o Esc e o `Cancelar` do rodapé passam todos por `tenta`.

## O teclado e o leitor de tela

| Tecla | O que faz |
|---|---|
| Tab, Shift + Tab | anda entre os focáveis da caixa, dando a volta |
| Esc | fecha a camada de cima (a lista aberta dentro do modal fecha antes, porque o `Ancorado` ouve na captura e para a propagação) |
| Enter, Espaço | o do controle focado; o modal não tem tecla própria |

- A caixa é `role="dialog"` com `aria-modal="true"` e `aria-label` igual a `rotulo` ou ao `titulo` (linha 104).
- O X tem `aria-label="Fechar"`.
- O botão bloqueado do rodapé é `aria-disabled="true"` (nunca `disabled`), pra continuar focável e dizer o porquê na dica.

## O toque e o celular

Abaixo de 768 (`faixa === 'mob'`, `src/estado/global.jsx:9`) o modal é **tela cheia**: a caixa ganha `.fs` (linha 105), não recebe a conta do meio (linha 97) e ignora `largura`.

| Parte | No celular | Fonte |
|---|---|---|
| Caixa | `position: fixed`, `inset: 0`, sem raio, sem contorno, sem sombra, sem altura máxima | `src/ds/extras.css:103`, `:107`; `src/ds/pecas.css:753` |
| Cabeçalho | respiro 12 4 12 16, linha de 1 px embaixo; o X de 44 × 44, subido 6 px | `src/ds/pecas.css:754-755` |
| Corpo | respiro 16, ocupa o que sobra | `src/ds/pecas.css:756` |
| Rodapé | respiro 12 16 16, quebra em linhas com vão de 8; o `.sp` some; a nota `.hl` e o porquê `.blk` vão pra uma linha inteira acima; os botões dividem a linha por igual, com 40 de altura | `src/ds/pecas.css:757-760`, `:762` |
| Grade de duas colunas | vira uma coluna; o campo com largura fixa vai a 100% | `src/ds/pecas.css:761-762` |

No celular, as telas trocam o modal curto de leitura pela `FolhaDeBaixo` quando ela cabe melhor: o Histórico de envio é folha no celular e modal no resto (`src/telas/T04-parametros/modais.jsx:644-673`). O resto continua `Modal`, em tela cheia.

## O movimento

| Camada | Entrada | Saída |
|---|---|---|
| Véu (`.cam-veu`) | opacidade de 0 a 1, `--dur-slow` (220 ms) | opacidade a 0, `--dur-base` (180 ms) |
| Caixa (`.cam-modal`) | sobe 8 (`translateY(var(--space-2))` a 0) e aparece, `--dur-slow`, junto com o véu | só apaga, sem andar, `--dur-base` |

A curva é `--ease` (`cubic-bezier(0.16, 1, 0.3, 1)`). As regras estão em `src/ds/app.css:90-97`. Um modal por cima de outro (o `SairSemSalvar`) entra igual, e o de trás não se move (`movimento.md`, Camadas). Com "reduzir movimento", as durações vão a 0 e a caixa troca no lugar.

## O texto

- **Título**: o que o modal faz, com o objeto: `Exportar Log de alterações`, `Corrigir km realizado`, `Justificar não-entrega`, `Nova escala avulsa`, `Importar programação`. Na confirmação, a pergunta com o objeto: `Inativar a área A-01?`, `Publicar a programação de 17/09?`, `Sair sem salvar?`.
- **Subtítulo**: o recorte ou o objeto, curto, com ` · ` entre as partes: `Vem com o recorte da tela · até 90 dias`.
- **Botões**: verbo e objeto no da ação (`Inativar área`, `Salvar correção`, `Exportar`); `Cancelar` na saída de quem faz; `Fechar` na saída de quem só lê; `Continuar editando` no `SairSemSalvar`.
- **Corpo da confirmação** (`p.md-texto`): o que acontece e o que fica: `Os alertas de Hipercentro BH param na hora. O histórico continua no Log e nos relatórios.`
- **A nota do rodapé**: `* obrigatório`.

## O que fazer e o que não fazer

| Faça | Não faça |
|---|---|
| Use `tamanho` (`sm`, `md`, `lg`); `largura` só quando a tela mede (o `lg` no tablet, os 880 da T11, os 1120 dos Locais salvos) | Largura escrita à mão fora dessas exceções |
| Um `.bt.p` por modal, por último, com o `Cancelar` antes | Dois primários, ou o primário à esquerda |
| `semX` e `data-foco-inicial` no `Cancelar` da confirmação | Confirmação com X, ou com o foco na ação destrutiva |
| Mantenha o `Modal` montado e troque `aberto` | Montar o modal só quando abre (a entrada não anima) |
| Deixe o clique no véu sem efeito em formulário | `fechaNoVeu` em modal que tem campo |
| Passe o X, o Esc e o Cancelar pela mesma função, que pergunta quando há alteração | Fechar no Esc sem perguntar |
| O corpo rola por dentro, o cabeçalho e o rodapé presos | Uma rolagem dentro da outra na mesma direção |
| Texto de confirmação que diz o que acontece | `Tem certeza?` sem dizer o quê |

## De onde vem no código

- A peça: `06-prototipo/app/src/ds/Camadas.jsx:91-120`; o foco, o Esc e a pilha: `:13-67`; o lugar: `:71-88`.
- A presença: `src/ds/presenca.js:26` (`usePresenca`).
- O CSS: `src/ds/pecas.css:324-331`, `:682-687`, `:752-766`; `src/ds/extras.css:99-108`, `:115`, `:152`; o movimento em `src/ds/app.css:90-97`.
- Os tokens: `--surface`, `--border`, `--radius-xl`, `--shadow-lg`, `--veil`, `--muted-foreground`, `--text-corpo-lg`, `--dur-slow`, `--dur-base`, `--ease`, `--space-1` a `--space-6` (`03-design-system/tokens.css`).
- As leis: P11 (uma rolagem por área), P7 (o bloqueado diz o porquê), M2 (uma curva, três durações), M3 (sai mais rápido do que entra), M4 (o modal sobe 8), M5 (só opacidade e posição), M8 (o gesto interrompe), M9 (reduzir movimento vale sempre), V7 (sombra só no que flutua); as decisões C-53 (sair sem salvar) e C-142 (o rodapé diz o que o modal faz); `09-interacao/controles.md`, Formulário, modal e assistente.
