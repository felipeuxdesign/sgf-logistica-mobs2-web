# Responsivo

Uma tela só, em qualquer largura. Não existe versão de celular à parte: é a mesma tela, com o arranjo da faixa. De 320 a 2560 px de largura, e de 480 px de altura pra cima, nada corta, nada sobrepõe e a página não rola de lado.

As medidas desta seção são as do código: a casca em `src/casca/casca.css`, as peças em `src/ds/pecas.css`, `src/ds/extras.css` e `src/ds/app.css`, a decisão da faixa em `src/estado/global.jsx`.

## As três faixas

| Faixa | Largura da janela | Valor de `faixa` | Classe na `.tela` | Aceite desenhado |
|---|---|---|---|---|
| Computador | 1200 px ou mais | `'desk'` | `.tela` | 1440 × 1024 |
| Tablet | de 768 a 1199 px | `'tab'` | `.tela.dtab` | 1024 × 768 (deitado) |
| Celular | abaixo de 768 px | `'mob'` | `.tela.dmob` | 390 × 844 |

### Como o código decide

- **Pela largura da janela, em px do navegador.** `useLargura()` lê `window.innerWidth` e refaz a conta a cada `resize`, num `requestAnimationFrame` (`src/estado/global.jsx:10`). `faixaDe(w)` devolve `'desk'` com `w >= 1200`, `'tab'` com `w >= 768` e `'mob'` abaixo (`global.jsx:9`). Zoom e escala do sistema caem sozinhos na faixa certa: um monitor de 1920 em 125% abre com 1536; em 150%, com 1280. Nada trata zoom à parte.
- **A faixa vai no estado global**: `useGlobal().faixa` e `useGlobal().largura`. A peça que muda de arranjo lê dali, não testa a janela sozinha.
- **A casca põe a classe da faixa** na raiz da tela: `.tela.dtab` no tablet, `.tela.dmob` no celular (`src/App.jsx:66`). O CSS da faixa se escreve com essas classes (`.tela.dmob .tcont { … }`), não com `@media` de largura, a não ser no que é da janela (o toast) ou de uma tela só.
- **A sidebar só existe no computador**; abaixo de 1200 entra a gaveta (`App.jsx:69` e `:85`).
- **O toque não é largura.** `useGlobal().toque` é `matchMedia('(pointer: coarse)')`, lido uma vez quando o app abre (`global.jsx:29`). O alvo de 44 e a barra de rolagem respondem ao `pointer: coarse` no CSS, em qualquer largura.
- **A peça que depende do lugar dela usa consulta de contêiner**, não a janela: o rodapé da lista (`.tpg`, `container-type: inline-size`, `extras.css:294`) e o calendário do período (`.cal-periodo`, `extras.css:64`).
- **A barra de filtros mede a si mesma** (`ResizeObserver` na barra, `Filtros.jsx:295`), e algumas telas medem a largura útil da própria página (a Log, `useLarguraUtil`, `T13.jsx:187`). Quem não depende da janela inteira não lê a janela.

## Entre os quadros: as larguras de 320 a 2560

| Largura | Arranjo |
|---|---|
| 2560 ou mais | o teto: a lista e a tabela param de crescer e ficam à esquerda, junto da barra; o mapa segue ocupando tudo |
| 1440 a 2559 | a base do computador: o mapa e a tabela crescem; a sobra vai pras colunas de texto; painel, modal, folha e formulário ficam no tamanho do desenho |
| 1200 a 1439 | o computador apertado: a sidebar fixa; o respiro da célula cai de 12 pra 8 (`@media (min-width: 1200px) and (max-width: 1439.98px)`, `extras.css:267`); a barra de filtros começa a ceder |
| 768 a 1199 | o tablet: a gaveta; a tabela larga rola dentro do cartão, com a 1ª coluna presa; o tablet deitado e o em pé caem aqui |
| 480 a 767 | o celular largo: o arranjo do celular; os cartões vão em duas colunas onde a tela pede (veja "Os pontos próprios de cada tela") |
| 320 a 479 | o celular |

Abaixo de 320 o sistema não é pensado.

As larguras em que toda tela é conferida: 320 × 568, 360 × 800, 390 × 844, 430 × 932, 844 × 390 (celular deitado), 600 × 960, 768 × 1024, 1024 × 768, 1180 × 820, 1280 × 720, 1366 × 768, 1440 × 1024, 1536 × 864, 1920 × 1080 e 2560 × 1440; e a varredura de 320 a 2560, de 16 em 16, na altura de 900 (`10-responsividade/larguras.md`).

## As cinco regras

1. **Entre dois arranjos, vale o de baixo até caber o de cima.** A tela só passa pro arranjo maior quando ele cabe inteiro.
2. **Nada encolhe pra caber.** Letra, alvo de toque e respiro não diminuem com a largura. O que não cabe quebra de linha, vai pra outra linha, rola dentro da peça ou vai pro Mais filtros.
3. **O que cresce**: o mapa, a tabela (a sobra vai pras colunas de texto) e a área de conteúdo. **O que não cresce**: a sidebar, o painel ao lado do mapa, o painel lateral, o modal, o popover, o cartão de indicador, os campos e as colunas de número, data e ação. Nos Indicadores, sobra de largura vira mais um cartão na linha, nunca cartão esticado.
4. **Tudo o que existe no computador existe nos outros**, a não ser o que fica só no computador, que mostra o aviso no lugar, nunca um botão morto.
5. **A página não rola de lado.** O `body` tem `overflow: hidden` (`app.css:6`) e cada área que rola é uma `.rola` (P11): uma rolagem por área, nunca duas na mesma direção.

## A página

- O `index.html` declara `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`.
- `html, body, #app` têm `height: 100%`; a `.tela` é um `flex` de largura e altura inteiras, com `overflow: hidden` (`pecas.css:677`); a `.tmain` leva o resto da largura (`flex: 1; min-width: 0`).
- A área de conteúdo `.tcont` tem respiro de 20 (`--space-5`) e 16 entre os blocos no computador e no tablet; no celular, 16 em cima e embaixo, 12 dos lados e 8 entre os blocos (`pecas.css:713`).
- **Tela de mapa** ocupa a altura da janela inteira; o painel rola por dentro. **Tela de lista**: a página rola, com a topbar, a barra, as abas e o cabeçalho da tabela presos. **Lista com o detalhe embaixo** (C-229): cabe na janela enquanto der; sem lugar, a lista rola dentro do cartão e o detalhe fica com 470; sem lugar nem pra três linhas, a página rola, com a lista inteira e o detalhe no tamanho do desenho.

## A casca em cada faixa

| Peça | 1200 ou mais | 768 a 1199 | abaixo de 768 |
|---|---|---|---|
| Sidebar | fixa, `--sidebar-w` (232), com a linha da direita | sai; o menu vira a gaveta | a gaveta |
| Gaveta | não tem | 264 de largura, por cima do conteúdo, com o véu (`--veil`) e `--shadow-lg`; entra da borda da esquerda (`.cam-gaveta`); o X de 44 a 6 do canto de cima à direita (`Fechar o menu`); escolher um item, o véu e o Esc fecham | a mesma |
| Topbar (`.topo`) | `--bar-h` (56), com a linha; o nome da tela em `--text-titulo-pagina` (600 20/28, `letter-spacing: -0.01em`, com reticências); respiro de 20 dos lados e 12 entre as peças | o botão `Abrir menu` de 44 (`--touch`) antes do nome, a 8 da borda, 8 entre os dois | o menu a 4 da borda, o nome em `--text-titulo-secao` (16/24) ocupando o resto, 12 à direita |
| Lista da Empresa | 280, ancorada no seletor, por cima do conteúdo | dentro da gaveta, com a largura do campo, alinhada nas duas beiras dele | a mesma |
| Menu da conta | abre pra cima, 216 | dentro da gaveta, com a largura do botão | a mesma |

## A barra de filtros

**De 768 pra cima**, a barra (`Toolbar`, `src/ds/Filtros.jsx:231`) tem 56 e faz a conta com a largura dela mesma (um `ResizeObserver`), não com a da janela. A largura útil é a da barra menos 40 (os 20 de cada lado); o vão entre as peças é 8. As peças entram na conta na forma em que a tela abre, medidas fora da vista (`.ytb-medidor`). Os passos, do mais leve ao mais pesado, até caber (`Filtros.jsx:280` a `:286`):

1. a UC e a UO, que abrem com o nome inteiro (`Unidade de controle: Operação Belo Horizonte`), viram a sigla (P14);
2. os recortes vão pro Mais filtros, do último pro primeiro, com o que abre com valor por último (a UC, a UO, a data e o período nunca vão: são fixos);
3. o indicador da direita encurta (`Atualiza a cada 30 s` vira o ícone com `30 s`, e o texto inteiro fica no `title`, `Filtros.jsx:365`);
4. as ações secundárias vão pro `Mais ações` (⋯) de 32;
5. a UC encurta com reticências até 144 (`.ytb .chip-uc.on { min-width: 144px }`; o chip da UC tem teto de 280, ou da largura de onde ele mora, se for menor (`max-width: min(280px, 100%)`, `extras.css:14`)), com o nome inteiro na dica;
6. a busca vai de 260 a 200;
7. nem assim, a barra vira duas linhas (`.ytb.duas`), com a busca inteira em cima.

A folga de 68,75 no fim dos chips (`.ylugar`) recebe o crescimento do valor escolhido e cede primeiro, antes da UC e da busca (`flex: 0 100000 68.75px`, `extras.css:26-29`): escolher um valor nunca tira chip da barra. **Popover aberto na barra fecha quando a janela muda de tamanho** (`Filtros.jsx:300`).

**Abaixo de 768**, a barra do celular (`.mtb`, `Filtros.jsx:307`; respiro de 12 e 8 entre as linhas, `pecas.css:715`): a busca de 40 em cima, com a letra de 16 (`.msr input`); embaixo, a UC curta (o chip de 40, `.mtb .chip-uc`), o botão `Filtros` (`.chip.mfl`, 40) com o número do que saiu do jeito que a tela abre (o número fica no `.badge`; pro leitor de tela, `Filtros, {n} mudados`), o indicador curto da direita, o `Mais ações` de 40 × 40 (`.bt.s.io.mio`) e a ação principal. A barra do celular não faz a conta da largura. `Filtros` abre a folha de baixo com os recortes (todos menos a UC), que só filtram no `Aplicar` (`Filtros.jsx:382`); o rodapé da folha tem `Limpar tudo` (volta cada recorte ao padrão da tela) ou `Limpar` (dentro de um recorte, esvazia ele) e `Aplicar`, e o recorte aberto ganha o `Voltar`.

## A tabela e a lista

| | 1440 ou mais | 1200 a 1439 | 768 a 1199 | abaixo de 768 |
|---|---|---|---|---|
| Respiro da célula | 12 | 8 (`extras.css:267`) | 8 (`.tela.dtab .tbl`, `pecas.css:710`) | não tem tabela |
| Largura | a do conteúdo | a do conteúdo | a tela decide: a tabela larga rola de lado dentro do cartão (`rolaDeLado`, com `larguraMinima`; as Rotas usam 982), com a 1ª coluna presa (`position: sticky; left: 0`) e a barra no pé | cada linha vira um cartão (`.mcd`) |
| Linha | 40 com uma linha de texto, 52 com duas (`.l52`); passou disso, reticências e a dica | igual | igual | o cartão cresce com o conteúdo |
| Cabeçalho | preso no topo da página que rola (`.cab-preso`) | igual | rolando de lado, acompanha a página por translação (`.cab-acompanha`, `useCabecalhoQueAcompanha`, `Tabela.jsx:122`) | não tem |
| Rodapé | `Rodape`: embaixo do cartão, a 16, com 32 de altura; a faixa (`1–20 de {total} {nome}`), a seta de cada lado e os sete lugares; numa página só, só o total | igual | igual, fora da rolagem lateral | `MostrarMais` (`Tabela.jsx:71`): a contagem e o `Mostrar mais` de 40, largura inteira (`.tpgm .bt`, `pecas.css:785`), de 20 em 20; com tudo à vista, só o total |

- **A página da lista é de 20 em 20 em toda faixa** (`POR_PAGINA`, `Tabela.jsx:17`). Com mais de 7 páginas, os sete lugares são a primeira, a última e as vizinhas da atual, com reticências (`lugares`, `Tabela.jsx:31`).
- **O rodapé apertado**: com menos de 400 de largura no lugar dele, os números das páginas somem e ficam o total e as setas (`@container (max-width: 400px)`, `extras.css:295`).
- **A Log (T13) nunca rola de lado**: fora do celular, ela mede a largura útil da página e escolhe o arranjo (seis colunas com 1100 ou mais, cinco de 900 a 1099, com o Módulo na segunda linha do Registro, e cartões abaixo de 900, em colunas de pelo menos 320, `repeat(auto-fill, minmax(320px, 1fr))`, `T13.css:31`), em qualquer faixa (`T13.jsx:188`).
- **A troca de página leva a lista pro topo**, com o cabeçalho à vista, sem rolagem suave (`useTopoAoPaginar`, `Tabela.jsx:218`).

## As camadas

| Peça | 768 ou mais | abaixo de 768 |
|---|---|---|
| Modal | `sm` 440, `md` 720, `lg` 1040 (ou a largura da tela, com a prop `largura`); no meio da janela, no pixel inteiro; altura até 85% da janela, com o corpo rolando e o título e o rodapé presos (`useLugarDoModal`, `src/ds/Camadas.jsx:71`). No tablet, os modais grandes de algumas telas usam `Math.min(1040, largura - 32)` | tela cheia (`.md.fs`): sem raio e sem borda; o cabeçalho com o X de 44; o corpo com 16; o rodapé quebra, a mensagem de bloqueio vai pra cima e os botões dividem a linha, com 40 de altura; as grades de duas colunas viram uma (`pecas.css:753` a `:766`) |
| Painel lateral | 400, da borda da direita, com o véu (`comVeu`, ligado por padrão) e `--shadow-side`; `max-width: 100%` (`extras.css:109`) | a tela decide (no celular, o painel da tela vira tela cheia ou folha) |
| Folha de baixo | não tem | a alça de 36 × 4, o título de 16/24 com o X (e o `Voltar`, quando tem), o corpo que rola e o rodapé com a ação; raio de 16 em cima, `--shadow-sheet`; altura até a janela menos a topbar (`calc(100% - var(--bar-h))`, `extras.css:110`) |
| Popover, menu, lista e calendário (`Ancorado`) | nasce do gatilho, 4 abaixo; vai até 24 do fim da janela e rola por dentro, nunca com menos de 120; sem espaço embaixo e com mais em cima, abre em cima; passando da direita, alinha pela direita do gatilho; nunca a menos de 8 da borda da janela (`src/ds/Ancorado.jsx:33` a `:41`) | os recortes vão pra folha de Filtros; o resto, igual |
| Calendário do período | os atalhos (160 de largura) ao lado do mês (280) | onde a peça tem menos de 480, os atalhos viram uma linha que quebra, em cima do mês (`@container (max-width: 479px)`, `extras.css:66`) |
| Toast | 360, no canto de baixo à direita, a 24 (`--space-6`) da borda (`extras.css:118`) | largura inteira menos 15 de cada lado, a 16 de baixo (`@media (max-width: 767px)`, `extras.css:121`) |
| Dica | até 260, a 6 do alvo, em cima; sem lugar em cima, embaixo; nunca a menos de 8 da borda da janela | não abre por passar o dedo (veja "Toque") |

**Girar o aparelho ou mudar a janela com camada aberta**: o modal se reposiciona (`ResizeObserver` e `resize`), o popover do `Ancorado` recalcula o lugar a cada `resize` e a cada rolagem, e o popover da barra de filtros fecha.

## O mapa

- **Ocupa o que sobra do lugar dele** em qualquer largura. O marcador e o traço mantêm o tamanho na tela em qualquer zoom (o marcador com `scale(1 / z)`, o traço com a largura dividida por `z`, `src/mapa/Mapa.jsx:5`).
- **Os controles ficam a 16 da borda** (o `ZoomDoMapa`; nas Rotas, pela `ControlesDeZoom`, `Mapa.jsx:307`); no celular da Gestão de viagens, a 12 (`MapaDaViagem.jsx:216`).
- **O cartão no mapa vira folha de baixo** quando não cabe: `CartaoOuFolha` (`src/mapa/CartaoNoMapa.jsx:145`) usa a folha quando a altura do mapa é menor que o topo (72) mais a distância do ponto (27) mais 240, ou a largura é menor que a do cartão (264) mais 32. Quando a tela passa `compacto`, vale ele, e a conta não entra: o Replay passa `compacto` abaixo de 1024 de largura da janela (`T06.jsx:180`).
- **O painel ao lado do mapa vira folha de baixo** abaixo de 768. No Ao vivo, o painel tem 320 ao lado do mapa no computador e no tablet; no celular, e no tablet deitado com a janela de até 480 de altura, a tela usa o arranjo do celular (`T05.jsx:106`).
- **Camadas**: o cartão de vidro no computador e no tablet, do tamanho do título recolhido e com 224 aberto; no celular, a folha de Camadas, com o tipo de mapa em cima e as chaves em linhas de 44 (`CamadasNaFolha`, `src/mapa/ControlesDoMapa.jsx:92`).
- **O player** (`BarraDoPlayer`) é a mesma pílula de 38 em toda faixa (`extras.css:335`): os botões só com ícone e a velocidade no chip (`1×`), sem modo compacto (C-228). Com `pointer: coarse`, os botões ganham alvo pra cima e pra baixo, e a pílula não muda (`extras.css:353`).
- **No Replay, o cartão Camadas nasce recolhido** quando o mapa tem menos de 768 de largura (`T06.jsx:184`).
- **Mapa menor enquadra, não corta**: o ponto fica inteiro à vista ou inteiro fora, nunca meio embaixo de controle, painel, cartão ou folha (C-35).
- **Uma folha por vez no celular**: no Ao vivo, a folha do painel fica sempre ali, com três alturas, e as que sobem por cima dela (o cartão, o Painel do CD, as Camadas e a Legenda) cobrem ela inteira, uma por vez, sem véu; a coberta fica `inert` (`T05-ao-vivo/pecas/Folha.jsx:1` e `:48`).

## As abas, os estados e a barra de rolagem

- **Abas** (`src/ds/Abas.jsx`): todas à vista; quando não cabem, a faixa rola de lado (`.tabs-faixa.rola`), sem barra desenhada, e a aba aberta fica inteira à vista, com 8 de folga (`Abas.jsx:31`).
- **Estado** (vazio, sem resultado, o filtro que falta): o botão do estado é o pequeno (`.bt.sm`) a partir de 768 e o de 40 (`.mbt`) no celular (`src/ds/Estados.jsx:9`).
- **Barra de rolagem** (`.rola`, `app.css:21`): com mouse, a do navegador pintada, trilho de 12 e polegar a 2 da borda, mínimo de 32, em `--input` e `--muted-foreground` com o mouse em cima; com `pointer: coarse`, nenhuma barra desenhada (`app.css:48`): a do sistema aparece no gesto (P12). Com mouse, o respiro da direita da página é 8 e o trilho fica nos 12; no toque, o respiro volta a 20 (12 no celular), como em `T02.css:7`.

## O alvo de 44 (`pointer: coarse`)

Com `pointer: coarse`, em qualquer largura, todo tocável chega a 44 (`--touch`) **sem mudar o desenho**: a área de toque passa da caixa por um pseudo-elemento transparente, só pro lado livre; encostar no vizinho é o limite. As medidas saem da altura de cada peça e da borda que ela come (`extras.css:237` a `:263`):

| Peça | Altura desenhada | Quanto cresce |
|---|---|---|
| `.bt`, `.btn`, `.in-bt` | 32 | 7 em cima e embaixo (`::before`) |
| `.bt.sm` | 28 | 9 em cima e embaixo |
| `.bt.io`, `.btn.io` | 32 × 32 | mais 7 de cada lado |
| `.bt.sm.io`, `.bt.sm.pgn` | 28 × 28 | mais 9 de cada lado |
| `.mi`, `.lb .li` (32), `.opt` (36), `.mfl` (40) | 32, 36 e 40 | 6 em cima e embaixo |
| `.sg button` (alternador) | 26 | 9 em cima e embaixo |
| `.chip-rot` | 32 | 7 em cima e embaixo (`::after`) |
| `.chip-x` | 14 | 15 em cima e embaixo, 10 dos lados (`extras.css:24`) |
| `.cab-ordena` | o texto do cabeçalho | 14 em cima e embaixo, 6 dos lados; no cabeçalho preso, 9 em cima e 19 embaixo |
| `.ck`, `.rd` | 16 (com a borda de 1,5) | 15,5 de cada lado |
| `.sw` | 18 × 32 | 12 em cima e embaixo, 4 dos lados |
| `.it` (item da sidebar) | 36 | 4 em cima e embaixo |
| `.gz button` (zoom do mapa) | 36 | 4 de cada lado |
| `.lk`, `.lk-at`, `.in-rot` | o texto | 14 em cima e embaixo |

- O cartão da tabela recorta com folga de 8 (`overflow: clip; overflow-clip-margin: var(--space-2)`) pra o alvo do cabeçalho e da caixa da borda passar dele, e as células do canto acompanham o raio de dentro.
- O botão do menu da topbar e o X da gaveta já têm 44 desenhados.
- Cada tela soma o alvo das peças próprias dela no mesmo padrão (`@media (pointer: coarse)` nos CSS das telas), como os marcadores do mapa, com um círculo transparente de 22 de raio (`.t06-alvo { r: 22px }`, `T06.css:97`).
- O que a tela desenha com 40 no celular (`.mbt`, `.mio`, `.mfl`, o `Mostrar mais`, a busca) já passa de 40 e cresce pelo mesmo `::before` quando é `.bt`.

## O teclado do celular

- **O campo pede o teclado certo**: `inputMode="numeric"` em número inteiro, hora e data digitadas, `"decimal"` em valor com vírgula (`T02-rotas/Passos.jsx:201`, `T08-gestao-de-viagens/pecas/Excecao.jsx:26`), `"tel"` com `tipo="tel"` em telefone (`T01-areas/pecas/Passo3.jsx:41`). No `CampoTexto` é a prop `inputMode`; a `EntradaDeHora` já vem com `numeric` (`src/ds/Campos.jsx:185`).
- **A busca do celular tem letra de 16** (`.msr input`, `pecas.css:720`), o tamanho que não faz o navegador do celular aproximar a página no foco.
- **A folha de baixo nunca passa da janela menos a topbar**, e o corpo dela rola: o rodapé com a ação fica preso.
- O teclado não pode cobrir o campo em foco nem o botão principal: a área útil é a que sobra acima dele (`10-responsividade/regras.md`).

## A altura

- **Altura curta** (até 720): modal, popover e folha nunca passam da janela. O modal vai até 85% da altura; o popover, até 24 do fim; a folha, até a janela menos 56.
- **Celular deitado** (altura até 480): a topbar continua; a folha ocupa no máximo a altura da janela menos a topbar. No Ao vivo, o tablet com até 480 de altura usa o arranjo do celular, com a folha de 360 de largura ao lado (`T05.css:169`).
- **Modais altos de algumas telas** passam a altura do design system: no tablet, os Parâmetros vão até 24 da borda (`calc(100vh - 2 * var(--space-6))`) e o modal alto deles até 16 (`T04.css:76`); o novo relatório vai até 16 no tablet e até 32 no computador (`T12.css:71` e `:72`); os modais de locais e do dia do Controle de passagem, até 16 abaixo de 1200 (`T07.css:185`); o assistente das Áreas, até 24 no tablet (`calc(100vh - 48px)`, `T01.css:118`).

## Nada corta, nada sobrepõe

O que a conferência mede em cada largura, e o que reprova:

- a página rolando de lado (`document.documentElement.scrollWidth` maior que a janela);
- texto cortado sem reticências e sem a dica (P4), ou texto por cima de outro;
- ponto do mapa cortado na borda ou meio embaixo de um controle;
- popover, lista, modal ou folha passando da janela;
- alvo menor que 44 com `pointer: coarse`;
- controle que existe no computador e some nos outros sem o aviso;
- o foco do teclado atrás de uma barra presa.

## Os pontos próprios de cada tela

Uma tela pode ter um ponto de troca próprio quando o conteúdo dela pede, e escreve o porquê em `10-responsividade/telas/TNN.md`. Os que o código tem:

| Tela | Ponto | O que troca |
|---|---|---|
| Rotas (T02) | 480 | os cartões do celular em colunas de pelo menos 320 (`repeat(auto-fill, minmax(320px, 1fr))`, `T02.css:164`) |
| Violações e ocorrências (T09), Registros de áreas (T10) | 672 a 767 | os cartões do celular em duas colunas (`T09.css:89`, `T10.css:67`) |
| Log (T13) | 680 a 767 | os cartões do celular em duas colunas (`T13.css:33`) |
| Indicadores (T11) | abaixo de 360 | a comparação do cartão quebra e as barras de motivo encolhem (`T11.css:66`) |
| Violações e ocorrências (T09) | 1200 a 1365 | as colunas Alerta e Ativo cortam com reticências, com um teto que cresce com a janela (`T09.css:48`) |
| Registros de áreas (T10) | 768 a 999 | os números do topo em três por linha (`T10.css:20`) |
| Registros de áreas (T10) | 1200 a 1279 | as colunas Área e Ativo cortam com reticências (`T10.css:47`) |
| Áreas (T01) | abaixo de 1024 | o assistente de nova área empilha: o mapa em cima, o formulário embaixo (`T01.css:163`) |
| Rotas (T02) | até 860 | o cabeçalho e o passo 3 do assistente em pilha mudam de colunas (`T02.css:157`) |
| Replay (T06) | abaixo de 1024 | o arranjo compacto: o mapa em cima e os cartões numa folha (`compacto`, `T06.jsx:180`) |
| Parâmetros (T04), Violações e ocorrências (T09), Registros de áreas (T10), Indicadores (T11) | 2560 | o teto: o conteúdo para de crescer (2288 de conteúdo) e fica à esquerda (`T04.css:123`, `T09.css:15`, `T10.css:12`, `T11.css:57`) |

## Onde o código e a documentação discordam

- **O toast fica a 24 da borda**, não a 20: `right` e `bottom` são `var(--space-6)` (`extras.css:118`); `10-responsividade/componentes.md` diz 20.
- **A ordem da barra de filtros quando não cabe** é outra no código: a busca vai a 200 só no sexto passo, depois das siglas, dos recortes, do indicador, das ações e da UC (`Filtros.jsx:280` a `:286`); `10-responsividade/regras.md` e `componentes.md` põem a busca e o indicador antes dos recortes.
- **Os cartões em duas colunas no celular** não seguem uma regra só: `02-telas/responsivo.md` diz "de 480 a 767, quando cabem dois de 320"; só as Rotas fazem isso; Violações e Registros trocam em 672, o Log em 680.
- **A área segura do celular** (o recorte de câmera e a barra do sistema) não tem código: o `viewport-fit=cover` está no `index.html`, mas nenhum CSS usa `env(safe-area-inset-*)`. `10-responsividade/regras.md` pede que o conteúdo respeite as quatro bordas.
- **O teclado do celular não tem tratamento próprio**: nenhuma peça lê o `visualViewport`; o campo à vista fica por conta do navegador.
- **O campo de formulário continua com letra de 13 no celular** (`.in`, `pecas.css:154`), também no modal de tela cheia; só a busca do celular tem 16.
- **O `toque` do estado global é lido uma vez**, quando o app abre; ligar um mouse depois não muda a peça que lê dali (o CSS do `pointer: coarse` muda). O mesmo vale pro `(hover: hover)` da dica, lido a cada render do gatilho (`Dica.jsx:72`).
- **A Log troca de arranjo pela largura útil em qualquer faixa**, não só no tablet: no computador estreito ela também vira cinco colunas ou cartões (`T13.jsx:188`).
