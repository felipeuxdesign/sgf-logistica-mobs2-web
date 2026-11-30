O painel de 400 px que entra pela borda da direita, por cima da tela e com o véu, pra mostrar o detalhe de um objeto sem sair da lista; o clique no véu fecha, o Esc fecha, o foco fica preso dentro e volta pra quem abriu.

`PainelLateral` mora em `06-prototipo/app/src/ds/Camadas.jsx`, linha 124. É só a moldura: a caixa, o véu, o movimento, o foco e o Esc. O conteúdo (cabeçalho, corpo e rodapé) é todo da tela. O código usa a peça no detalhe da área no tablet (`PainelPorCima`, `src/telas/T01-areas/pecas/PainelDaArea.jsx:129-135`).

## Quando usar

- **O detalhe de uma linha sem perder a lista**, quando a tela não tem largura pra pôr o painel ao lado: no tablet (768 a 1199), o detalhe da área `A-01` abre por cima, com o véu.
- **Uma ficha de leitura com uma ou duas ações** (`Ver registros`, `Editar área`) que levam pra outro lugar.

## Quando não usar

- **No computador (1200 ou mais) nas Áreas**: o painel de 400 fica ao lado e empurra a lista, sem véu (`PainelAoLado`, `.cam-empurra`, `src/telas/T01-areas/pecas/PainelDaArea.jsx:106-126`). Esse painel não é esta peça: é da tela, com a presença (`usePresenca`) e o Esc próprio.
- **No celular (abaixo de 768)**: o detalhe é a tela cheia, com o voltar no lugar do menu (`DetalheNoCelular`, `PainelDaArea.jsx:138`; C-30).
- **Um formulário que pode perder o que foi digitado**: é o `Modal`, cujo véu não fecha. O véu do painel fecha.
- **Escolher um valor**: é o `Ancorado`. **Ações de uma linha**: o menu (`.mn`) no ⋯.

## Anatomia

```
.painel-raiz.camada-raiz             position: fixed; inset: 0; z-index: 100 (extras.css:99)
  .modal-veu.cam-veu                 o véu, --veil (só com comVeu)
  aside.painel-lado.cam-lado         a caixa, role="dialog", aria-modal="true", aria-label={rotulo}
    (o conteúdo da tela)             cabeçalho, corpo que rola, rodapé
```

| Parte | Classe | Medidas | Fonte |
|---|---|---|---|
| Raiz | `.painel-raiz.camada-raiz` | `position: fixed`, `inset: 0`, `z-index: 100`, `pointer-events: none` | `src/ds/extras.css:99` |
| Véu | `.modal-veu.cam-veu` | `inset: 0`, fundo `--veil`, recebe o clique | `src/ds/extras.css:100` |
| Caixa | `aside.painel-lado` | presa em cima, à direita e embaixo; 400 px de largura, `max-width: 100%`; fundo `--surface`; contorno de 1 px `--border` só à esquerda; sombra `--shadow-side` (`-12px 0 32px`); coluna (`display: flex; flex-direction: column`) | `src/ds/extras.css:109` |
| Foco na caixa | `.painel-lado:focus` | sem anel (`outline: none`) | `src/ds/extras.css:152` |

O painel não tem cabeçalho próprio. O conteúdo que a tela põe dentro, no detalhe da área (`Conteudo`, `PainelDaArea.jsx:82-103`, e o CSS em `src/telas/T01-areas/T01.css:63-70`):

| Parte da tela | Medidas |
|---|---|
| Cabeçalho (`.t01-painel-cab`) | linha com vão de 8, alinhada em cima; respiro 16 8 12 16; linha de 1 px `--border` embaixo. Dentro: as etiquetas do uso e do código (`.tgx`), o nome (16/24, peso 600), o ⋯ (`bt g io`, `Mais ações de A-01`) e o X (`bt g io`, `Fechar`) |
| Corpo (`.t01-painel-corpo.rola.so-y`) | ocupa o que sobra (`flex: 1`, `min-height: 0`) e rola; coluna com vão de 16; respiro 16. Dentro: o mapa pequeno da forma (`MapaPequeno`, 368 × 168, sem gesto e sem controle, a forma no centro no zoom 1 ou menos; sem altura pra tudo, ele encolhe primeiro, até 96, e depois o corpo rola; a marca `Dados do mapa` fica escondida, `T01.css:70`), a ficha (`dl.kvl`, a 1ª coluna de 120) e o `Hoje` em dois `.twn` (`Entradas` ou `Saídas`, e `Alertas abertos`) |
| Rodapé (`.t01-painel-pe`) | linha com vão de 8; respiro 12 16; linha de 1 px `--border` em cima. Dentro: `Ver registros` (`bt s lead`, `MapPinned`) e `Editar área` (`bt p lead`, `Pencil`), cada um com `flex: 1` |

Nas Áreas, o painel começa abaixo da topbar: `.painel-raiz:has(> .t01-painel) { top: var(--bar-h); }` (`T01.css:72`), então a topbar continua à vista e sem véu.

## Props

Da assinatura (`src/ds/Camadas.jsx:124`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `aberto` | booleano | | abre e fecha; mantenha o painel montado e troque só `aberto`, pra entrada animar |
| `aoFechar(motivo)` | função | | chamada com `'esc'` (a tecla) ou `'veu'` (o clique no véu); o X do conteúdo chama a mesma função |
| `comVeu` | booleano | `true` | põe o véu atrás; sem ele, o painel fica por cima sem escurecer, e o clique fora passa pra página de trás (a raiz não recebe clique) sem fechar o painel |
| `children` | nó | | o conteúdo inteiro: cabeçalho, corpo e rodapé |
| `rotulo` | texto | | o `aria-label` do diálogo (`Detalhe da área`) |
| `classe` | texto | `''` | classe a mais na caixa (a tela escopa o CSS dela: `t01-painel`) |

## Estados

| Estado | O que acontece |
|---|---|
| Fechado | nada montado; a peça devolve `null` (linha 128) |
| Entrando | a caixa monta fora da tela (`translateX(100%)`) e o véu transparente; no quadro seguinte, os dois vão pro aberto |
| Aberto | o painel encostado na borda da direita; o véu cobre o resto; a página de trás não rola; o foco está dentro |
| Saindo | a caixa volta pra borda e o véu apaga; desmonta no fim da transição |
| Corpo longo | só o corpo rola; o cabeçalho e o rodapé ficam presos (lei P11) |
| Sem objeto | a tela passa `aberto={aberto && !!a}` e não põe conteúdo quando o objeto não existe (`PainelDaArea.jsx:131-132`) |

## O comportamento

Vem do `useCamada` (`src/ds/Camadas.jsx:23-67`), o mesmo do `Modal`:

- **O clique no véu fecha**: `aoFechar('veu')` (linha 131), diferente do modal. O painel é de leitura; nada se perde.
- **Esc** fecha a camada de cima, uma por vez (a pilha da linha 13). Se o menu do ⋯ está aberto, o primeiro Esc fecha o menu (o `Ancorado` ouve o Esc na captura e para a propagação, `src/ds/Ancorado.jsx:61` e `:66`) e devolve o foco ao ⋯; o segundo fecha o painel.
- **A página de trás não rola**: o `#tela` ganha `data-com-modal` enquanto o painel está aberto (linha 46; `src/ds/extras.css:115`).
- **O foco ao abrir**: um elemento com `data-foco-inicial` ganha o foco; sem ele, se a pessoa chegou pelo teclado, o primeiro campo ou botão ligado; pelo mouse ou pelo toque, a própria caixa (`tabindex="-1"`, sem anel). O painel não tem `.mdb` nem `.shb`, então "o primeiro" é o primeiro da caixa inteira (linha 52): no detalhe da área, o ⋯ `Mais ações de A-01`.
- **O foco fica preso** (Tab dá a volta) e **volta pra quem abriu** na hora em que fecha (linhas 35-41 e 64).

O painel ao lado do computador (`PainelAoLado`, `PainelDaArea.jsx:106-126`) não usa a peça e tem o Esc próprio: fecha de onde estiver o foco, menos quando há camada por cima (`#tela[data-com-modal]`), quando o foco está num `input` ou `textarea` ou dentro de um `.cam-pop` (linhas 109-119). Não prende o foco, não tem véu e a página de trás continua rolando.

## O teclado e o leitor de tela

| Tecla | O que faz |
|---|---|
| Tab, Shift + Tab | anda entre os focáveis do painel, dando a volta |
| Esc | fecha a camada de cima: o menu aberto, depois o painel |

- A caixa é `aside` com `role="dialog"`, `aria-modal="true"` e `aria-label={rotulo}` (linha 132). Passe sempre o `rotulo`.
- O X do conteúdo leva `aria-label="Fechar"`; o ⋯ leva `aria-haspopup="menu"` e `aria-expanded` (`BotaoMais`, `src/telas/T01-areas/pecas/ListaDasAreas.jsx:80-87`).

## O toque e o celular

- No tablet, o toque no véu fecha, como o clique.
- `max-width: 100%`: numa janela mais estreita que 400, o painel ocupa a largura inteira. O código não usa o painel abaixo de 768: lá o detalhe é a tela cheia.

## O movimento

| Camada | Entrada | Saída |
|---|---|---|
| Caixa (`.cam-lado`) | vem inteira da borda da direita, `translateX(100%)` a 0, `--dur-slow` (220 ms) | volta pra borda, `translateX(100%)`, `--dur-base` (180 ms) |
| Véu (`.cam-veu`) | opacidade de 0 a 1, `--dur-slow` | opacidade a 0, `--dur-base` |

A curva é `--ease`. As regras estão em `src/ds/app.css:90-93` (o véu) e `:100-103` (o painel). Só `transform`: o painel não apaga, ele volta pra borda de onde veio (leis M3 e M4). Com "reduzir movimento", as durações vão a 0.

## O texto

- O `rotulo` diz o que o painel mostra: `Detalhe da área`.
- O cabeçalho do conteúdo mostra o objeto como a lista mostra: a etiqueta do uso (`Área proibida`), o código (`A-01`) e o nome (`Hipercentro BH`).
- A ficha é rótulo e valor (`Gatilho` `Alerta ao entrar`; `Forma` `Polígono · 2,0 km²`; `UO` `CD Barreiro`); o valor que falta é a meia-risca `–` em `--muted-foreground`.
- Os botões do rodapé são verbo e objeto: `Ver registros`, `Editar área`.

## O que fazer e o que não fazer

| Faça | Não faça |
|---|---|
| Use o painel por cima só onde não cabe o painel ao lado (tablet) | Painel por cima no computador quando a lista pode encolher |
| Deixe o véu fechar | Pôr formulário com campo no painel (o véu perderia o digitado) |
| Ponha o X e o título no conteúdo, no cabeçalho preso | Painel sem X (o véu e o Esc não bastam pra quem não sabe deles) |
| Corpo com `.rola.so-y`, cabeçalho e rodapé presos | Rolar o painel inteiro |
| Passe `rotulo` | Diálogo sem nome pro leitor de tela |
| O mesmo conteúdo no painel ao lado, no painel por cima e na tela cheia do celular | Uma ficha diferente em cada faixa |

## De onde vem no código

- A peça: `06-prototipo/app/src/ds/Camadas.jsx:122-136`; o foco, o Esc e a pilha: `:13-67`.
- O uso: `src/telas/T01-areas/pecas/PainelDaArea.jsx:82-135` (o conteúdo, o painel ao lado e o painel por cima); quem escolhe a faixa: `src/telas/T01-areas/T01.jsx:327-329` (`PainelAoLado` no computador, `PainelPorCima` no tablet).
- O CSS: `src/ds/extras.css:99-100`, `:109`, `:115`, `:152`; o movimento em `src/ds/app.css:90-93` e `:100-103`; o conteúdo das Áreas em `src/telas/T01-areas/T01.css:62-72`; o painel ao lado empurrando a lista, `.cam-empurra` em `src/ds/app.css:118-121`.
- Os tokens: `--surface`, `--border`, `--shadow-side`, `--veil`, `--bar-h`, `--dur-slow`, `--dur-base`, `--ease` (`03-design-system/tokens.css`).
- As leis: P11 (uma rolagem por área), M3 (sai mais rápido do que entra: o painel volta pra borda), M4 (o painel vem da borda), M5 (só opacidade e posição), M8 (reabrir no meio da saída vira dali mesmo), M9 (reduzir movimento), V7 (sombra só no que flutua); a decisão C-30 (o detalhe no celular é a tela cheia); `09-interacao/controles.md` (o clique no véu fecha o painel lateral).
