# Movimento

O movimento responde ao gesto e mostra de onde uma camada veio. Ele nunca enfeita. Na dúvida entre animar e não animar, não anime.

Tudo o que se move sai de três lugares do código: os tokens (`03-design-system/tokens.css`, linhas 159 a 168), as classes de transição (`06-prototipo/app/src/ds/app.css` e `ds/extras.css`) e o mecanismo de presença (`src/ds/presenca.js`), que monta e desmonta toda camada. Nenhuma peça escreve tempo, curva ou escala à mão.

## As nove leis

| # | Lei | O que diz |
|---|---|---|
| M1 | Responde e situa | Todo movimento responde a um gesto ou mostra de onde uma camada veio. Sem gesto e sem camada nova, nada se move. |
| M2 | Uma curva, três durações | 120 ms pro que responde ao gesto, 180 ms pro que abre perto, 220 ms pro que cobre a tela. Sempre a mesma curva, que sai rápido e assenta devagar, sem mola. |
| M3 | Sai mais rápido do que entra | A saída usa a duração de baixo: o que entrou em 180 sai em 120; o que entrou em 220 sai em 180. O que nasceu perto só apaga; o painel volta pra borda. |
| M4 | Entra de onde abriu | O popover nasce do gatilho, 4 px na direção em que abre. O toast e o modal sobem 8 px. O painel, a gaveta e a folha vêm da borda. |
| M5 | Só opacidade e posição | As camadas animam `opacity` e `transform`. Altura só no que abre no lugar: o grupo que recolhe. A cor troca em 120 ms. |
| M6 | Nada em fila, nada em laço | Os itens de uma lista entram juntos. Nada pulsa, pisca nem gira, fora o spinner enquanto carrega. |
| M7 | O dado troca no lugar | Número ao vivo, status e contagem trocam sem contar e sem piscar. No mapa, só o veículo desliza até a posição nova. |
| M8 | O gesto interrompe | Se a pessoa age no meio, o movimento vira dali mesmo. Nenhum movimento segura o clique nem o teclado. |
| M9 | Reduzir movimento vale sempre | Com a preferência do aparelho ligada, tudo troca no lugar e o veículo pula. Só o spinner continua. |

## Os tokens

| Token | Valor | Pra quê |
|---|---|---|
| `--ease` | `cubic-bezier(0.16, 1, 0.3, 1)` | A curva única de toda transição e da câmera do mapa. Metade do caminho acontece no primeiro décimo do tempo, e ela nunca passa do ponto de chegada. |
| `--dur-fast` | `120ms` | A resposta ao gesto: mouse em cima, pressão, cor, tique, interruptor, a mensagem de erro. E a saída do que abre perto. |
| `--dur-base` | `180ms` | O que abre perto: popover, menu, lista de escolha, calendário, cartão no mapa, toast, o traço da aba, o alternador, o grupo que recolhe, a barra de lote. E a saída do que cobre. |
| `--dur-slow` | `220ms` | O que cobre a tela: modal, painel lateral, gaveta e folha de baixo. É o teto. |
| `--delay-tip` | `300ms` | A espera da dica, só com mouse. |
| `--dur-toast` | `4000ms` | O tempo que o toast fica antes de sair sozinho. O de erro fica até fechar. |
| `--dur-marker` | `600ms` | O veículo deslizando até a posição nova, linear. |
| `--dur-spin` | `800ms` | Uma volta do spinner, linear. |
| `--press-scale` | `0.97` | A escala do botão enquanto pressionado. |
| `--space-1`, `--space-2`, `--space-4` | `4px`, `8px`, `16px` | O caminho de quem entra: 4 no popover, 8 no toast e no modal, 16 no painel de detalhe que empurra a lista. |

- **O teto é 220 ms.** Nenhuma camada, cor ou câmera passa de `--dur-slow`. Só passam dele o que é dado ou espera: o veículo (600 ms, porque é posição), o spinner (800 ms por volta), a espera da dica (300 ms) e o toast (4 s), que são tempo de leitura.
- **Linear só onde o caminho é o dado.** O veículo anda em linha reta e velocidade constante porque aquilo é uma posição, não um gesto; o spinner gira constante pelo mesmo motivo; o player do Replay corre no relógio. Todo o resto usa `--ease`.
- **O JavaScript lê o token na hora.** `tempoDoToken(nome)` (`src/ds/presenca.js:11`) lê o valor computado na raiz e devolve milissegundos. O reduzir movimento e a chave do palco trocam o valor, e quem lê pelo `tempoDoToken` segue junto. A câmera do mapa lê a curva do `--ease` do mesmo jeito (`curvaDoToken`, `src/mapa/Mapa.jsx:33`).

## Entrar e sair: a presença

Toda camada que entra e sai (popover, menu, lista, dica, toast, modal, painel, gaveta, folha, cartão no mapa, barra de lote) usa o mesmo mecanismo: `usePresenca(aberto)` ou o componente `<Presenca aberto>` (`src/ds/presenca.js:26` e `:69`).

```jsx
const p = usePresenca(aberto); // { montado, estado, ref }
if (!p.montado) return null;
return <div ref={p.ref} data-estado={p.estado} className="pop cam-pop">…</div>;
```

O que ele garante, linha a linha:

1. **A entrada sempre roda.** A camada monta com `data-estado="fechado"`, o código força o estilo do fechado (`getBoundingClientRect`) e, no mesmo quadro, troca pra `"aberto"` (`presenca.js:44`). A transição de entrada parte sempre do fechado.
2. **A saída acontece com a peça montada.** Fechar marca `data-estado="saindo"`; a peça só desmonta quando o `transitionend` dela chega, ou, de reserva, depois da maior duração declarada mais 60 ms (`presenca.js:61`). Com duração zero (reduzir movimento), desmonta na hora.
3. **Reabrir no meio da saída volta pra `"aberto"` sem desmontar** (M8): a transição vira dali mesmo.
4. **Abrir e fechar rápido nunca deixa a peça no meio**: o estado final é sempre `fechado` desmontado ou `aberto`.
5. **No estado `saindo` a peça não recebe clique** (`pointer-events: none` em `.cam-pop`, `.cam-toast`, `.cam-veu` e `.cam-modal`).
6. **O foco volta pra quem abriu na hora**, sem esperar a saída (`src/ds/Camadas.jsx:64`).

## As classes de camada

Cada camada leva uma classe `cam-*` e o `data-estado` da presença. As classes estão em `src/ds/app.css`, linhas 63 a 147.

| Classe | Quem usa | Fechado (de onde vem) | Entra | Sai |
|---|---|---|---|---|
| `.cam-pop` | `Ancorado` (popover de filtro, Mais filtros, menu, lista de escolha, calendário, menu da conta, lista da Empresa, velocidade do player), `CartaoNoMapa`, e as camadas próprias das telas que nascem perto: a Legenda e o Painel do CD do Ao vivo (`.para-cima` e `.para-esquerda`), o cartão do Ao vivo no computador, o card e o popup do Controle de passagem, o menu da viagem (T08), a Roteirização e a lista do motorista (T02), o Como é calculado (T11) e a lista dos Relatórios (T12) | `opacity: 0` e `translateY(-4px)`; com `.para-cima`, `translateY(4px)`; `.para-esquerda`, `translateX(4px)`; `.para-direita`, `translateX(-4px)` | `--dur-base` | só apaga, sem deslocar: `--dur-fast` |
| `.cam-dica` | `DicaHost`, e a dica das barras por hora das Violações (`.htip`, `T09-violacoes-e-ocorrencias/pecas/PorHora.jsx:75`, com a mesma espera de `--delay-tip`) | `opacity: 0` | `--dur-fast`, depois da espera | `--dur-fast` |
| `.cam-toast` | `ToastHost` | `opacity: 0` e `translateY(8px)` | `--dur-base` | só apaga: `--dur-fast` |
| `.cam-veu` | o véu do `Modal`, do `PainelLateral`, da `FolhaDeBaixo` e da `Gaveta` | `opacity: 0` | `--dur-slow` | `--dur-base` |
| `.cam-modal` | `Modal` | `opacity: 0` e `translateY(8px)` | `--dur-slow`, junto com o véu | só apaga: `--dur-base` |
| `.cam-lado` | `PainelLateral` | `translateX(100%)`, a borda da direita | `--dur-slow` | volta pra borda: `--dur-base` |
| `.cam-gaveta` | `Gaveta` (a sidebar por cima, abaixo de 1200) | `translateX(-100%)`, a borda da esquerda | `--dur-slow` | volta pra borda: `--dur-base` |
| `.cam-folha` | `FolhaDeBaixo`, e as folhas próprias do celular: as que sobem por cima do painel no Ao vivo (`.t05-folha-cima`, o cartão `.t05-cartao-mob`) e a da passagem no Controle de passagem | `translateY(100%)`, a borda de baixo | `--dur-slow` | volta pra borda: `--dur-base` |
| `.cam-empurra` | o painel da área nas Áreas (`PainelDaArea`), que empurra a lista | `opacity: 0` e `translateX(16px)` | `--dur-slow` | só apaga: `--dur-base` |
| `.cam-mapa` | o que liga no mapa: as camadas do Ao vivo (`CamadasDoAoVivo.jsx:16`, um `<g>` no SVG) | `opacity: 0` | `--dur-base` | `--dur-fast` |
| `.cam-lote` | a barra de lote (Programação do dia, Violações e ocorrências) | `opacity: 0` | `--dur-base` | `--dur-fast` |
| `.cam-troca` | o conteúdo que troca no lugar: a página da aba nos Parâmetros (`T04.jsx:300`), o passo do assistente (Rotas e Áreas), o histórico da viagem (T08). A peça `Abas` não põe a classe: quem troca é a tela | `opacity: 0` | `--dur-fast` | na hora (`0s`) |

O grupo que recolhe não usa a presença: é `.recolhe` (`app.css:143`), uma grade de `grid-template-rows: 1fr` a `0fr` com a opacidade, que abre em `--dur-base` e recolhe em `--dur-fast`; o filho leva `min-height: 0` e `overflow: hidden`. A seta do grupo é `.seta-recolhe` (`app.css:146`): gira `-90deg` fechando, em `--dur-fast`, e volta em `--dur-base`. Usam o Painel do Ao vivo (a UO que recolhe, `T05-ao-vivo/Painel.jsx:198`, com `aria-hidden` quando recolhida) e as linhas dobradas do detalhe da Gestão de viagens (`T08-gestao-de-viagens/pecas/Detalhe.jsx:136`).

Na pilha de toasts, quando entra outro, os de cima sobem a altura do novo mais 8 px, por `transform`, em `--dur-base` (`.toast-pilha > *`, `app.css:87`; a conta em `src/ds/Toast.jsx:56`).

## Peça por peça

### Controles

A transição de base das peças fica numa regra só (`app.css:55`): `.bt, .btn, .chip, .it, .tab, .mi, .opt, .li, .in, .ck, .rd, .sw, .sw::after, .sg button, .pgn, .pgv, .tbl tbody tr td, .trow, .tgrp, .lr, .crd, .rc` transitam `background-color, border-color, color, transform, opacity, box-shadow` em `--dur-fast`, na `--ease`.

| Peça | Quando | O que se move | Duração | Onde no código |
|---|---|---|---|---|
| Botão (`.bt.p`, `.bt.s`, `.bt.g`, `.bt.dg`) | mouse em cima | o fundo e a borda vão pro `*-hover` (ou `surface-muted` no secundário e no fantasma), só com `@media (hover: hover)` | 120 | `pecas.css:807` a `:813` |
| Botão | pressão (`:active`, fora do `aria-disabled`) | `transform: scale(var(--press-scale))` e a cor do `*-active`; volta ao soltar | 120 | `pecas.css:808`, `:809`, `:811`, `:813` |
| Botão carregando (`.bt.ld`) | enquanto espera | o `.spin` gira no lugar do ícone (`btspin`, `--dur-spin`, linear, sem fim); com `.ctr`, o rótulo `.lbl` fica transparente, o spinner vai pro meio e a largura não muda; o cursor é `progress` | 800 por volta | `pecas.css:122` a `:126` |
| Chip | mouse em cima | sem valor, o fundo vai pra `--surface-muted` e a borda pra `--border-strong` (aberto, `.op`, a borda fica `--primary`); com valor (`.on`), o fundo fica `--primary-soft` e a borda, o texto e o ícone vão pro `--primary-hover` | 120 | `pecas.css:802` a `:803` |
| Campo (`.in`) | mouse em cima | a borda vai pra `--muted-foreground` | 120 | `pecas.css:819` |
| Aba (`.tab`) | mouse em cima | o texto vai pra `--foreground` e um fundo `--surface-muted` aparece por trás (`::before`, 4 dos lados e 8 em cima e embaixo) | 120 | `pecas.css:829` e `:829` |
| Botão do zoom (`.gz button`) | mouse em cima | o fundo vai pra `--surface-muted`, o cinza-claro dos outros botões do mapa; no limite (`aria-disabled`), nada | 120 | `extras.css:218` |
| Chip de filtro | preencher e esvaziar | a cor troca; o texto novo entra pronto; os vizinhos se ajeitam no mesmo quadro, sem deslizar | 120 | `app.css:55` |
| Campo (`.in`) | foco | a borda e o anel aparecem na hora: `transition-duration: 0s` | 0 | `app.css:61` |
| Campo | erro | a mensagem `.hl.er` aparece só com opacidade (`@starting-style` de 0); o campo não treme | 120 | `extras.css:202` |
| Caixa e opção única | marcar | o fundo e o tique, ou o ponto | 120 | `app.css:55` |
| Interruptor (`.sw`) | ligar e desligar | o botão desliza por `transform: translateX(14px)` e o trilho troca de cor, juntos | 120 | `extras.css:175` |
| Alternador (`.sg-desliza`) | trocar a opção | o fundo da marcada (`.sg-marca`) desliza até a nova por `translateX`; no primeiro quadro ele só se põe, sem andar (a classe `.anda` entra depois) | 180 | `extras.css:173`; `src/ds/Campos.jsx:249` |
| Abas | trocar de aba | o traço (`.tabs-traco`, 8 pra dentro de cada lado da aba) desliza por `translateX` até a aba nova; a largura nova vem no mesmo quadro, sem transição; no primeiro quadro ele só se põe (a classe `.anda` entra depois); o conteúdo troca com `.cam-troca`, que é da tela | 180 o traço, 120 o conteúdo | `extras.css:167`; `src/ds/Abas.jsx:19` e `:63` |
| Seta da coluna fora da ordem | mouse em cima do cabeçalho ou foco no botão de ordenar | a `.seta-livre` aparece | 120 | `extras.css:136` |
| Item da sidebar (`.it`) | mouse em cima e marcado | o fundo | 120 | `pecas.css:664` |
| Barra de rolagem | mouse em cima e arrasto | a cor do polegar, de `--input` pra `--muted-foreground` | 120 | `app.css:43` |

### Listas e dados

| Peça | Quando | O que se move | Duração |
|---|---|---|---|
| Linha de tabela e de lista | mouse em cima e marcada | o fundo da célula | 120 |
| Grupo que recolhe | a seta da linha do grupo | a seta gira e as linhas abrem em altura e opacidade (`.recolhe`) | 180 abrindo, 120 recolhendo |
| Barra de lote | a primeira linha marcada | aparece no lugar da barra, com opacidade (`.cam-lote`) | 180 entra, 120 sai |
| Ordenar, filtrar e paginar | a lista muda | as linhas trocam no lugar; a página volta pro topo, sem rolagem suave (`useTopoAoPaginar`, `src/ds/Tabela.jsx:218`) | 0 |
| Esqueleto (`.sk`) | enquanto carrega | parado, sem brilho (`pecas.css:322` não tem animação) | 0 |
| Arrastar na sequência (Rotas) | pegar, levar e soltar | a linha sobe (`.sq.lift`: borda `--primary`, fundo `--primary-soft`, `--shadow-lift`, `pecas.css:429`) e segue o ponteiro sem atraso; o lugar onde ela cai (`.sqh`) é tracejado e as vizinhas abrem espaço no mesmo quadro, sem deslizar; o arrasto só começa depois de 4 px; perto da borda (36 px) a lista rola sozinha; Esc devolve ao lugar de antes (`T02-rotas/Sequencia.jsx:158` e `:215`) | 0 |
| Folha do painel do Ao vivo (celular) | arrastar e tocar a alça | três alturas (só a alça com a UC e a busca, a do quadro, 360, e a alta); arrastando, segue o dedo sem transição (`.arrastando`); solta na altura mais perto, e o toque alterna entre a do quadro e a alta, animando a `height` (`T05.css:138` e `:139`; `T05-ao-vivo/pecas/Folha.jsx:1`) | 220 |
| Número ao vivo, contagem e status | a cada atualização | troca no lugar | 0 |

### Mapa

A câmera anda sozinha por `vaiPara` (`src/mapa/Mapa.jsx:97`): um `requestAnimationFrame` na curva do `--ease`, com o zoom em escala logarítmica pra não acelerar no fim. Cada chamada nova cancela a anterior e parte de onde a câmera está (M8). Com a duração em zero, a câmera pula.

| Peça | Quando | O que se move | Duração |
|---|---|---|---|
| Câmera | enquadrar (a UO, a rota, a área, a passagem; o padrão do `vaiPara`) | vai até o enquadre | `--dur-slow` (220) |
| Câmera | o mais e o menos, nos botões e nas teclas `+` (ou `=`) e `-` (ou `_`) com o foco no mapa: um degrau dos sete (`DEGRAUS`: 0,5, 0,75, 1, 1,5, 2, 3 e 4, `Mapa.jsx:21`), em volta do centro; o duplo clique (1,5 vez, onde a tela liga `zoomNoDuploClique`), em volta do ponteiro | aproxima | `--dur-base` (180) |
| Câmera | as setas do teclado, com o foco no mapa | anda 64 px na tela (`64 / z` na base) | `--dur-fast` (120) |
| Câmera | o cartão no mapa abrindo perto da borda | anda o mínimo pro cartão caber | `--dur-base` (180) |
| Câmera | arrastar (depois de 4 px; menos que isso é clique), a roda do mouse e a pinça | seguem o gesto, sem atraso e sem inércia; no arrasto, no zoom e no ajuste do cartão a vista pode passar da borda desenhada até 40% dela (`ALEM`, `Mapa.jsx:44`); o enquadre que a tela pede fica preso ao recorte | 0 |
| Veículo do Ao vivo | posição nova | desliza em linha reta e gira pro rumo novo: `transition: transform var(--dur-marker) linear` (`T05.css:128`); os nomes do mapa são postos de novo `--dur-marker` mais 20 ms depois (`T05.jsx:443`) | 600, linear |
| Anel do veículo em foco (`.vei-anel`, `DesenhoDoVeiculo`, `src/mapa/marcadores.jsx:69`) | clicar no veículo | aparece e fica; não pulsa | 180 entra, 120 sai (`extras.css:328`) |
| Anel do ativo no Replay (`.t06-anel`) | marcar o ativo | o mesmo do veículo | 180 entra, 120 sai (`T06.css:90`) |
| Rodela do posicionamento | mouse em cima | cresce: `scale(1.25)` no Replay (`T06.css:95`), `scale(1.2)` no Controle de passagem (`T07.css:52`) | 120 |
| Área no mapa (Áreas) | mouse em cima da área clicável | o preenchimento vai a `fill-opacity: 0.24` (`T01.css:39`) | 120 |
| Alça do desenho (Áreas) | o ponteiro chega perto do primeiro ponto, com a forma aberta | o primeiro ponto cresce de 7 pra 9 de raio, pra fechar a forma (`transition: r`, `T01.css:56`; `T01-areas/pecas/Desenho.jsx:313`) | 120 |
| Anel do foco do teclado no marcador | Tab | aparece na hora (`display`, sem transição: `.t05-anel`, `T05.css:132`) | 0 |
| Camadas do Ao vivo | ligar e desligar | o que liga aparece, o que desliga some (`.cam-mapa`) | 180 entra, 120 sai |
| Player do Replay e da Gestão de viagens | tocar | o veículo corre contínuo no relógio do player (`src/simulacao/player.js`, um `requestAnimationFrame`): em 1× anda 2 minutos por segundo, e 2×, 5× e 10× multiplicam (`VELOCIDADES`); o realizado cheio cresce com ele e o que falta fica a 40% (`.realizado-apagado`, `extras.css:369`); no fim do período mais longo, pausa | o tempo do replay |
| Player | pular pro posicionamento anterior ou o próximo | leva na hora, sem deslizar | 0 |
| Desenho da área | cada clique e o ponteiro | o ponto aparece na hora e a linha até o ponteiro acompanha sem atraso; fechada a forma, o preenchimento troca no lugar | 0 |
| Dica do desenho (Áreas, `.t01-dica`) | ao trocar do alto do mapa pro ponteiro e de volta | aparece com opacidade (`@keyframes t01-dica-no-alto` e `t01-dica-no-cursor`, `T01.css:134` a `:139`); em cima de um controle do mapa, apaga | 120 |

### Tela

| Peça | Quando | O que se move | Duração |
|---|---|---|---|
| Trocar de tela | o menu e o voltar | a tela nova entra no lugar, sem transição; o item do menu marca | 0 a tela, 120 o item |
| Trocar de tema | a escolha `Escuro` ou `Claro` no menu da conta (vai pro endereço, `?tema=claro`) | tudo troca no mesmo quadro (veja abaixo) | 0 |
| Trocar de aba nos Indicadores | a aba | o conteúdo aparece com opacidade (`@keyframes t11-aparece`, `T11.css:21`) | 120 |
| Foco pelo teclado | Tab e setas | o anel aparece na hora | 0 |

## A dica: a espera só com mouse

A dica é a única camada que espera (`src/ds/Dica.jsx`):

- **Mouse**: o gatilho só ganha `onMouseEnter` quando o aparelho tem `(hover: hover)` (`Dica.jsx:72`). Ao entrar, espera `--delay-tip` (300 ms, lido na hora por `tempoDoToken`) e aparece em `--dur-fast`. Saiu antes, não abre.
- **A seguinte entra sem espera**: se a última dica fechou há menos de `--delay-tip`, a próxima abre na hora (`Dica.jsx:18`). Passar o mouse por uma fileira de ícones não repete a espera.
- **Teclado**: com o foco do teclado (`:focus-visible`), a dica abre na hora, sem a espera (`Dica.jsx:77`).
- **Clique**: com mouse, o clique esconde a dica; no controle apagado (`aria-disabled="true"`), o clique é a pergunta "por quê?" e a dica abre na hora e fica (P7).
- **Toque**: nada abre por passar o dedo. No apagado, no ícone de informação (`.cab-i`) e no texto cortado (`data-dica-no-toque`), a dica abre no toque e fecha no próximo toque em qualquer lugar (`Dica.jsx:26`).
- Sai em `--dur-fast`, só apagando. A bolha fica 6 px acima do gatilho, centrada; sem lugar em cima (8 px da borda), vai pra baixo (`Dica.jsx:51` a `:55`).

## O toast: 4 s

- Entra subindo 8 px em `--dur-base`, fica `--dur-toast` (4000 ms, lido na hora por `tempoDoToken`) e sai só apagando, em `--dur-fast` (`src/ds/Toast.jsx`).
- **Com o mouse em cima, o tempo para** e guarda o que falta; tirou o mouse, conta o resto (`Toast.jsx:23`).
- **O de erro fica até fechar** (`t.erro`, C-54).
- O X (`Fechar o aviso`) e o `Desfazer` fecham na hora (o `Desfazer` primeiro desfaz).
- O mais novo fica embaixo; os de cima sobem a altura dos de baixo mais 8 px.
- Reduzir movimento não mexe nos 4 s: `--dur-toast` não está na lista do `@media`.

## Trocar de tema

O tema é o atributo `data-tema` no `<html>`: sem ele, o escuro; `data-tema="claro"`, o claro. Ele segue o endereço (`?tema=claro`, lido em `src/App.jsx:45`). `aplicaTema` (`src/estado/tema.js:7`) põe a classe `.sem-transicao` no `<html>`, troca o atributo e tira a classe dois quadros depois (dois `requestAnimationFrame`). Enquanto a classe está lá, `transition: none !important` vale pra toda peça e todo pseudo-elemento (`app.css:18`). O primeiro quadro pinta o tema novo sem transição; o segundo devolve as transições. Sem isso, cada peça faria a sua transição de cor e a tela piscaria em ondas.

## Reduzir movimento

Com `prefers-reduced-motion: reduce`, `tokens.css:271` zera `--dur-fast`, `--dur-base`, `--dur-slow` e `--dur-marker`. Como toda peça lê o token:

- toda camada, cor e câmera troca no lugar, e a presença desmonta na hora (a duração lida é 0);
- o veículo do Ao vivo pula pra posição nova;
- o player do Replay continua tocando, mas o tempo anda em degraus de um minuto, e o veículo vai de ponto em ponto (`src/simulacao/player.js:28`);
- **continuam**: o spinner (`--dur-spin`, o único sinal de que algo está em curso), a espera da dica (`--delay-tip`) e os 4 s do toast (`--dur-toast`), que são tempo de leitura.

## Reduzir transparência

O vidro sobre o mapa é sólido (C-228): o fundo é o `--surface` e o `--glass-blur` é 0 (`tokens.css:94`, `:97` e `:248`). Sem transparência a desligar, a preferência do aparelho não muda nada, e o `tokens.css` não tem regra de `prefers-reduced-transparency`.

## O que nunca se anima

| Use | Nunca |
|---|---|
| a tela nova no lugar | tela entrando de lado ou em fade |
| o número trocando no lugar | número contando do zero |
| o esqueleto parado | brilho correndo no esqueleto |
| os itens entrando juntos | itens entrando em fila |
| a curva única, que assenta | mola, quique e elástico |
| o veículo deslizando | marcador ou alerta pulsando |
| a mensagem embaixo do campo | campo tremendo no erro |
| a sombra que a peça já tem | cartão crescendo ou levantando com o mouse |
| o spinner e o progresso de verdade | barra de progresso de mentira |
| o gráfico pronto | barra crescendo do zero |
| `top`, `left`, `width` e `height` parados | camada animando posição ou tamanho pela caixa |

## Como construir

1. **Toda duração e toda curva vêm dos tokens**: `var(--dur-fast)`, `var(--dur-base)`, `var(--dur-slow)`, `var(--ease)`. No JavaScript, `tempoDoToken('--dur-base')`, nunca um número.
2. **A transição lista as propriedades.** Nunca `transition: all`.
3. **Transição, não `@keyframes`, no que a pessoa pode interromper.** No design system, quadro-chave só no spinner (`@keyframes gira`, `app.css:150`, com a classe `.spinner`; e `@keyframes btspin`, `pecas.css:800`, no `.bt .spin`). Duas telas usam quadro-chave de opacidade em `--dur-fast` no conteúdo que entra (`T11.css:22` e `T01.css:138`); veja as diferenças no fim.
4. **Toda camada nova usa a presença** e uma classe `cam-*`. Não crie outra: escolha a da tabela pelo papel.
5. **A camada anima `transform` e `opacity`.** Altura só no grupo que recolhe, com a grade de `0fr` a `1fr`.
6. **O mouse em cima fica atrás de `@media (hover: hover)`.** No toque, o estado de mouse em cima não gruda depois do toque.
7. **A saída declara a duração de baixo** (M3), na regra do `[data-estado="saindo"]`.
8. **Respeite os dois `@media` de preferência** pelos tokens: nenhuma peça testa `prefers-reduced-motion` sozinha. No JavaScript, quem precisa saber se o movimento está desligado lê o token (`tempoDoToken('--dur-marker') === 0`, como o player, `player.js:28`).
9. **O arrasto não tem transição**: enquanto o dedo ou o mouse levam a peça, ela segue sem atraso (a folha do Ao vivo tira a transição com `.arrastando`); só o assentar no fim anima.

## A chave do movimento, pra conferir

O protótipo tem uma chave de conferência fora da tela, no endereço (`?movimento=lento` ou `?movimento=desligado`). `aplicaMovimento` (`src/estado/tema.js:34`) põe `data-movimento` no `<html>` e escreve os tokens na raiz: **lento** multiplica por 10 o `--dur-fast`, o `--dur-base`, o `--dur-slow`, o `--dur-marker` e o `--delay-tip`; **desligado** zera os quatro primeiros, como o reduzir movimento. Os 4 s do toast nunca mudam. É ferramenta de quem constrói: o produto não mostra a chave (lei P9).

## Onde o código e a tabela de movimento discordam

O que vale é o código. As diferenças com `03-design-system/movimento.md`:

- **O chip não encolhe na pressão.** A tabela diz "Botão e chip: a escala vai a `--press-scale`"; no código só o `.bt` tem o `:active` com a escala (`pecas.css:808` a `:813`). O chip só troca a cor.
- **A dica pelo teclado não espera.** A tabela diz que a espera vale "com o mouse parado (ou o foco do teclado)"; no código o foco do teclado abre na hora (`Dica.jsx:77`). E a espera conta da entrada do mouse, não do mouse parado.
- **O traço da aba anda, mas a largura dele pula.** A transição do `.tabs-traco` é só `transform`; a largura nova vem no mesmo quadro.
- **A troca de tema desliga as transições por dois quadros**, não por um (`tema.js:15`).
- **A transição de base inclui `box-shadow`**, além das cinco propriedades da regra 2 de `movimento.md`.
- **A folha do painel do Ao vivo no celular anima a altura** (`.t05-folha-painel`, `transition: height var(--dur-slow)`, `T05.css:138`), fora da M5.
- **As setas e o duplo clique no mapa** têm duração (120 e 180) que a tabela não lista; a tabela só fala do zoom pelos botões e do enquadre. O ajuste da câmera pro cartão caber também anda em 180 (`CartaoNoMapa.jsx:31`).
- **Duas telas usam `@keyframes`** além do spinner: a troca de aba nos Indicadores (`t11-aparece`, `T11.css:21`) e a dica do desenho nas Áreas (`t01-dica-no-alto` e `t01-dica-no-cursor`, `T01.css:134` a `:139`), as duas só de opacidade, em `--dur-fast`. A regra 3 de `movimento.md` diz quadro-chave só no spinner.
- **O arrasto na sequência das Rotas não anima**: a tabela pede 120 pra levantar e 180 pras vizinhas e pra assentar; no código a linha sobe, as vizinhas abrem espaço e ela assenta no mesmo quadro.
- **O preenchimento da área fechada não anima**: a tabela pede 180; no código ele troca no lugar.
- **A rodela cresce diferente em duas telas**: 1,25 no Replay (`T06.css:96`) e 1,2 no Controle de passagem (`T07.css:53`).
