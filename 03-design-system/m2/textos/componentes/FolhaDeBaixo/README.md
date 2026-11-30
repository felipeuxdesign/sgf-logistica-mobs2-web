A camada que sobe da borda de baixo, de borda a borda, com a alça, o título, o X (e o voltar, quando há um nível acima), o corpo que rola e o rodapé com a ação; é a camada do celular (e do Replay abaixo de 1024) no lugar do popover, do menu de ações e do modal curto de leitura.

`FolhaDeBaixo` mora em `06-prototipo/app/src/ds/Camadas.jsx`, linha 139. A peça desenha a caixa inteira (alça, cabeçalho, corpo e rodapé), o véu, o movimento, o foco e o Esc; a tela põe só o conteúdo do corpo e, quando tem, o do rodapé.

## Quando usar

No celular (abaixo de 768), e onde a tela pede (o Replay abaixo de 1024; o cartão do mapa quando o mapa não tem espaço pra ele), no lugar de:

- **Os filtros da barra**: o `Filtros` da barra do celular abre a folha `Filtros`, com os recortes, `Limpar tudo` e `Aplicar`; escolher um recorte troca o corpo pela lista dele, com o voltar (`FolhaFiltros`, `src/ds/Filtros.jsx:370-406`).
- **O menu de ações de uma linha**: `Mais ações · {rota}` (`src/telas/T08-gestao-de-viagens/pecas/Menu.jsx:119`), `Mais ações` (`src/telas/T11-indicadores-operacionais/pecas.jsx:71`, `src/telas/T07-controle-de-passagem/Tripulacoes.jsx:156`).
- **Um modal curto de leitura**: `Histórico de envio` (`src/telas/T04-parametros/modais.jsx:654`), `Como é calculado` (`src/telas/T11-indicadores-operacionais/pecas.jsx:158`).
- **Um controle do mapa ou uma escolha da tela**: no Replay abaixo de 1024 (`compacto = largura < 1024`, `src/telas/T06-replay/T06.jsx:180`), `Camadas` e `Editar período · {ativo}` (`:488`, `:495`) e o que abre de um campo, a lista de Ativo e de Rota e o calendário, uma folha por vez (`FolhaDoCampo`, `:509-518`); `Locais salvos do {nome da UO}` (`src/telas/T07-controle-de-passagem/Consulta.jsx:121`); o cartão do mapa, quando o mapa é baixo ou estreito demais pra ele, com o título do cartão e o cabeçalho dele em cima do corpo (`FolhaNoMapa` e `CartaoOuFolha`, `src/mapa/CartaoNoMapa.jsx:104-148`).
- **Um instante sobre o mapa, sem esconder o mapa**: com `comVeu={false}` (`src/telas/T07-controle-de-passagem/pecas/Passagem.jsx:169`).

## Quando não usar

- **No computador e no tablet**, fora do Replay abaixo de 1024 e do cartão do mapa sem espaço: lá é o `Ancorado` (popover, lista, menu) ou o `Modal`.
- **A UC e o ⋯ da barra do celular**: o chip da UC (curto, 40 de altura) abre o popover `.pop` (`ChipComPop`, `src/ds/Filtros.jsx:317`), e o ⋯ de 40 da `Toolbar` (`bt s io mio`) abre o menu `.mn` (`MaisAcoes`, `src/ds/Filtros.jsx:191-206`), os dois no `Ancorado`. As telas que montam o ⋯ delas no celular usam a folha `Mais ações` (T07, T08, T11).
- **O formulário que já é modal**: no celular, o `Modal` vira tela cheia (`.fs`), não folha.
- **O painel que arrasta em alturas** (o painel do Ao vivo no celular, o painel do Replay abaixo de 1024): é da tela (`FolhaDoPainel`, `src/telas/T05-ao-vivo/pecas/Folha.jsx:31` e `src/telas/T06-replay/T06.jsx:479`), não esta peça. A alça desta folha é desenho e não arrasta, a não ser que a tela ligue o gesto (o `Histórico de envio`, abaixo).

## Anatomia

```
.folha-raiz.camada-raiz              position: fixed; inset: 0; z-index: 100 (extras.css:99)
  .modal-veu.cam-veu                 o véu (só com comVeu)
  .msh.cam-folha                     a caixa, role="dialog", aria-modal="true", aria-label={titulo}
    .hdl > i                         a alça
    .shh                             o cabeçalho
      button.bt.g.io (ChevronLeft)   o voltar, aria-label "Voltar" (só com voltar)
      h3                             o título
      button.bt.g.io (X)             o X, aria-label "Fechar"
    .shb.rola.so-y                   o corpo, que rola
    .shf                             o rodapé (só com rodape)
```

| Parte | Classe | Medidas | Fonte |
|---|---|---|---|
| Raiz | `.folha-raiz.camada-raiz` | `position: fixed`, `inset: 0`, `z-index: 100`, `pointer-events: none` | `src/ds/extras.css:99` |
| Véu | `.modal-veu.cam-veu` | `inset: 0`, fundo `--veil`, recebe o toque | `src/ds/extras.css:100` |
| Caixa | `.msh` | presa embaixo, de borda a borda (`left: 0; right: 0; bottom: 0`); fundo `--surface`; linha de 1 px `--border` em cima; raio de 16 px nos dois cantos de cima; sombra `--shadow-sheet` (`0 -8px 24px`); coluna | `src/ds/pecas.css:746` |
| Altura | `.folha-raiz .msh` | cresce com o conteúdo até a janela menos a topbar: `max-height: calc(100% - var(--bar-h))` (56 px de folga em cima) | `src/ds/extras.css:110` |
| Alça | `.hdl` e `.hdl i` | respiro 8 0 4 (`--space-2` 0 `--space-1`), centrada; o traço de 36 × 4, raio cheio (`--radius-full`), cor `--border-strong` | `src/ds/pecas.css:747-748` |
| Cabeçalho | `.shh` | linha centrada, vão de 8; respiro 4 8 8 16 (`--space-1` `--space-2` `--space-2` `--space-4`) | `src/ds/pecas.css:749` |
| Título | `.shh h3` | 16/24, peso 600, ocupa o que sobra (`flex: 1`) | `src/ds/pecas.css:750` |
| Voltar e X | `button.bt.g.io` | 32 × 32, ícones `ChevronLeft` e `X` de 16 | `src/ds/Camadas.jsx:151`, `:153` |
| Corpo | `.shb.rola.so-y` | respiro 4 16 16 (`--space-1` `--space-4` `--space-4`), coluna, vão de 12 (`--space-3`); encolhe (`min-height: 0`, `flex: 1 1 auto`) e rola | `src/ds/pecas.css:751`; `src/ds/extras.css:111` |
| Rodapé | `.shf` | linha centrada, vão de 8; respiro 12 16 16 (`--space-3` `--space-4` `--space-4`); linha de 1 px `--border` em cima | `src/ds/pecas.css:752` |
| Foco na caixa | `.msh:focus` | sem anel | `src/ds/extras.css:152` |

## Props

Da assinatura (`src/ds/Camadas.jsx:139`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `aberta` | booleano | | abre e fecha (no feminino, como a peça); mantenha a folha montada e troque só `aberta` |
| `aoFechar(motivo)` | função | | chamada com `'esc'`, `'x'` ou `'veu'` |
| `titulo` | texto | | o `h3` e o `aria-label` do diálogo |
| `voltar` | função | | quando existe, põe o `ChevronLeft` (`Voltar`) antes do título e chama a função no toque |
| `rodape` | nó | | o conteúdo do `.shf`; sem ele, o rodapé não aparece |
| `children` | nó | | o corpo `.shb` |
| `comVeu` | booleano | `true` | põe o véu atrás; sem ele, a folha fica por cima sem escurecer e sem fechar no toque fora, e o toque fora chega no que está atrás (a raiz não recebe toque) |
| `classe` | texto | `''` | classe a mais na caixa (`t08-folha`, `folha-mapa`) |

Pra entrada animar, a folha existe fechada antes de abrir: `<FolhaDeBaixo aberta={false} titulo="Histórico de envio" />` (`src/telas/T04-parametros/modais.jsx:644`). E, pra o título não sumir durante a saída, a tela guarda o último objeto (`ultimo`, `src/telas/T08-gestao-de-viagens/pecas/Menu.jsx:113-116`; `src/mapa/CartaoNoMapa.jsx:105-106`; `src/telas/T06-replay/T06.jsx:511-512`; `src/telas/T07-controle-de-passagem/pecas/Passagem.jsx:164-166`).

## Estados

| Estado | O que acontece |
|---|---|
| Fechada | nada montado; a peça devolve `null` (linha 143) |
| Entrando | a caixa monta abaixo da borda (`translateY(100%)`) e o véu transparente; no quadro seguinte, sobem e aparecem |
| Aberta | a folha encostada embaixo; o véu cobre o resto; a página de trás não rola; o foco está dentro |
| Um nível abaixo | a tela troca o `titulo`, passa `voltar` e põe outro corpo (a folha `Filtros` vira `Módulo`, com o voltar e `Limpar`) |
| Conteúdo longo | a caixa para a 56 px do topo e o corpo rola, com a alça, o cabeçalho e o rodapé presos |
| Saindo | a caixa desce pra borda e o véu apaga; desmonta no fim da transição |
| Sem véu | `comVeu={false}`: só a caixa; o mapa de trás continua à vista |

## O comportamento

Vem do `useCamada` (`src/ds/Camadas.jsx:23-67`), o mesmo do `Modal`:

- **O toque no véu fecha**: `aoFechar('veu')` (linha 146).
- **Esc** fecha a camada de cima, uma por vez (num teclado ligado ao celular ou ao tablet).
- **A página de trás não rola**: o `#tela` ganha `data-com-modal` (linha 46; `src/ds/extras.css:115`).
- **O foco ao abrir**: um elemento com `data-foco-inicial` ganha o foco; sem ele, pelo teclado, o primeiro campo ou botão ligado do corpo (`.shb`); pelo toque ou pelo mouse, a própria caixa (`tabindex="-1"`, sem anel).
- **O foco fica preso** (Tab dá a volta) e **volta pra quem abriu** na hora em que fecha.
- **A alça não arrasta**: é só o desenho de que a camada veio de baixo. Fecham o X, o véu e o Esc.
- **A alça que fecha, quando a tela liga**: o `Histórico de envio` do celular fecha também puxando a alça pra baixo. A folha acompanha o dedo (sem transição) e, passado um quarto da altura dela, fecha; menos que isso, volta pro lugar. A alça ganha `touch-action: none` e o cursor `grab` (`useAlcaQueFecha`, `src/telas/T04-parametros/modais.jsx:610-637`).
- **O Esc fecha a folha inteira**, mesmo num nível abaixo: ele chama `aoFechar('esc')`, não o `voltar`.

A folha `Filtros` (o uso mais completo da peça, `src/ds/Filtros.jsx:370-406`):

- a UC fica na barra; a folha leva os outros recortes (`outros`, `src/ds/Filtros.jsx:309`);
- abre com um rascunho dos recortes, tirado do valor de agora a cada abertura (linha 373); mexer no rascunho não filtra a tela;
- o corpo é a lista dos recortes (`.mfb`, respiro 12 14 14 e vão de 12, `src/ds/pecas.css:654`): cada um com o nome (`.fh`, `nomeDoFiltro`) e o campo que abre (`button.in.in-bt`), com o valor ou, vazio, `Todos` (ou o `todos` do recorte, como `Todas`) em `.pl`, e o `ChevronDown` no fim; período e data com o `Calendar` na frente; com valor, o campo fica `.on` (fundo `--primary-soft`, borda e texto `--primary`, `src/ds/extras.css:42-43`);
- o recorte bloqueado fica `.in.ds` com `aria-disabled="true"`, não abre, e o porquê aparece embaixo, em `.hl` (linhas 393-398);
- tocar num recorte troca o título pelo `rotulo` dele, põe o voltar e mostra o conteúdo do recorte (`ConteudoDoFiltro`: a lista ou o calendário); na escolha única, tocar numa opção já volta pra lista dos recortes; na múltipla, fica no recorte até o voltar;
- o rodapé: `Limpar tudo` (`bt g`) volta cada recorte ao jeito que a tela abre (o `padrao` dele, ou vazio) e `Aplicar` (`bt p`); dentro de um recorte, `Limpar` esvazia só ele (linha 380);
- `Aplicar` manda só o que mudou e fecha (linha 381); fechar pelo X, pelo véu ou pelo Esc descarta o rascunho;
- o nível em que a folha estava não volta ao começo ao fechar: reaberta, ela abre no mesmo recorte (o `campo` não é zerado, linhas 372-373).

## O teclado e o leitor de tela

| Tecla | O que faz |
|---|---|
| Tab, Shift + Tab | anda entre os focáveis da folha, dando a volta |
| Esc | fecha a camada de cima |

- A caixa é `role="dialog"`, `aria-modal="true"`, com `aria-label` igual ao título (linha 148).
- O X é `Fechar` e o voltar é `Voltar`.
- O item bloqueado de uma folha de ações fica com `aria-disabled="true"` e o motivo à vista ao lado (no toque não há dica de mouse em cima; `src/telas/T08-gestao-de-viagens/pecas/Menu.jsx:125-131`).

## O toque e o celular

- A folha é a camada do toque: tudo nela se alcança com o polegar, na metade de baixo da tela.
- A barra do celular (`.mtb`) abre a folha pelo `Filtros` (`button.chip.mfl.lead`, 40 de altura, `src/ds/pecas.css:722`), com o `badge` do número de recortes que saíram do jeito que a tela abre (`saiuDoPadrao`) e o `aria-label` `Filtros, {n} mudados` (`src/ds/Filtros.jsx:310`, `:319-320`).
- Com `pointer: coarse`, o alvo de toque dos botões, das linhas e dos campos da folha cresce até 44 sem mudar o desenho (`src/ds/extras.css:233-240`).
- Nenhuma ação da folha depende de passar o mouse em cima (o que é `hover` vem dentro de `@media (hover: hover)`).

## O movimento

| Camada | Entrada | Saída |
|---|---|---|
| Caixa (`.cam-folha`) | sobe da borda de baixo, `translateY(100%)` a 0, `--dur-slow` (220 ms) | desce pra borda, `--dur-base` (180 ms) |
| Véu (`.cam-veu`) | opacidade de 0 a 1, `--dur-slow` | opacidade a 0, `--dur-base` |

A curva é `--ease`. As regras estão em `src/ds/app.css:90-93` (o véu) e `:112-115` (a folha). Trocar de nível (de `Filtros` pra `Módulo`) não anima a folha: o conteúdo troca no lugar. Com "reduzir movimento", as durações vão a 0.

## O texto

- **Título**: o nome do que a folha mostra, igual ao do computador: `Filtros`, `Mais ações`, `Camadas`, `Como é calculado`, `Histórico de envio`. Com o objeto, depois de ` · `: `Mais ações · {rota}`, `Editar período · {ativo}`. Com a UO: `Locais salvos do {nome da UO}`.
- **Um nível abaixo**: o título vira o nome do recorte (`Módulo`, `Ação`, `Usuário`).
- **Rodapé**: `Limpar tudo` e `Aplicar`; dentro do recorte, `Limpar` e `Aplicar`.

## O que fazer e o que não fazer

| Faça | Não faça |
|---|---|
| No celular, use a folha no lugar do popover, do menu e do modal curto de leitura | Popover pequeno no toque |
| Ponha a ação no rodapé (`rodape`), presa embaixo | A ação no fim do corpo, que some ao rolar |
| Use `voltar` pra descer um nível dentro da mesma folha | Abrir uma folha por cima da outra |
| Mantenha a folha montada e guarde o último título pra saída | Montar a folha só quando abre (a entrada não anima, e o título some na saída) |
| Diga o motivo do item bloqueado à vista | Depender de dica no toque |
| `comVeu={false}` só pro que acompanha o mapa | Folha sem véu cobrindo uma lista |

## De onde vem no código

- A peça: `06-prototipo/app/src/ds/Camadas.jsx:138-162`; o foco, o Esc e a pilha: `:13-67`.
- O uso completo: `src/ds/Filtros.jsx:370-406` (a folha `Filtros`).
- O CSS: `src/ds/pecas.css:746-752`; `src/ds/extras.css:99-100`, `:110-111`, `:115`, `:152`; o movimento em `src/ds/app.css:90-93` e `:112-115`.
- Os tokens: `--surface`, `--border`, `--border-strong`, `--shadow-sheet`, `--veil`, `--bar-h`, `--radius-full`, `--dur-slow`, `--dur-base`, `--ease`, `--space-1` a `--space-4` (`03-design-system/tokens.css`).
- As leis: P11 (uma rolagem por área), P7 (o bloqueado diz o porquê), M3, M4 e M5 (o movimento), M8 e M9, V7 (sombra só no que flutua); a decisão C-132 (o que abre de um campo ou de um ponto sobe como folha, uma por vez); `movimento.md` (no celular, a camada vem de baixo); `02-telas/responsivo.md` e `10-responsividade/`.
