A barra do player sobre o mapa, no desenho dos players grandes: um botão só de tocar e pausar, cheio na cor de ação; o parar; o posicionamento anterior e o próximo; e a velocidade num chip (1×, 2×, 5× e 10×). Sem régua e sem relógio, numa pílula de vidro de 38.

`BarraDoPlayer` é o export padrão de `src/mapa/BarraDoPlayer.jsx` (linha 26). É a mesma no Replay e na Gestão de viagens. O relógio que ela comanda é o `usePlayer` (`src/simulacao/player.js:13`), e as velocidades são `VELOCIDADES` (`player.js:10`). É o modelo do M2 (C-223): sem linha do tempo, sem −5 min e +5 min, sem Pular paradas e sem Acompanhar. O desenho (C-228) é o do YouTube, do Spotify e do Google Earth: o botão que toca é o mesmo que pausa e mostra o que ele faz, e não há botão aceso pra dizer o estado.

## Quando usar

- Em todo mapa que reproduz um trajeto no tempo: o Replay (`src/telas/T06-replay/pecas/MapaReplay.jsx:247`) e o mapa da viagem na Gestão de viagens (`src/telas/T08-gestao-de-viagens/pecas/MapaDaViagem.jsx:227`).
- Com `extra`, pra pôr no fim da barra o que é do instante: a etiqueta `ao vivo` da viagem em andamento quando o player chega no agora (`MapaDaViagem.jsx:230`).

## Quando não usar

- No Ao vivo: o dado anda sozinho a cada atualização, sem player.
- No Controle de passagem: a passagem aberta não tem player (C-22 revista, C-224).
- Pra escolher período ou instante: isso é filtro da tela (o período do ativo no Replay).

## Anatomia

```
div.gl.player-mapa [role="toolbar"] [aria-label=rotulo] [data-controle-do-mapa] [data-obstaculo]
  span.player-grupo
    button.bt.p.io.player-tocar   Reproduzir (Play) ou Pausar (Pause)   ← o único cheio
    button.bt.g.io.player-parar   Parar (Square, a 3/4)
  span.player-sep
  span.player-grupo
    button.bt.g.io                Posicionamento anterior (SkipBack)
    button.bt.g.io                Próximo posicionamento (SkipForward)
  span.player-sep
  button.bt.g.player-vel-bt [aria-haspopup="listbox"] [aria-label="Velocidade: 1×"]   1×  ChevronDown 14
  Ancorado .lb.player-vel [role="listbox"] [aria-label="Velocidade"], 120 de largura
    button.li [role="option"]  1×  (Check na marcada)
    ...
  (com extra) span.player-sep + {extra}
```

| Parte | Valor | Onde |
|---|---|---|
| Vidro | `.gl`, sólido: fundo `--glass-bg` (o `--surface`, o branco no mapa), sem desfoque (`--glass-blur` em 0), borda 1 em `--glass-brd`, sombra `--shadow-sm` (a elevação 1 do Google) | `ds/pecas.css:397`, `ds/extras.css:224` |
| Pílula | `flex`, 38 de altura, raio `--radius-full`, 3 de respiro dos dois lados (os botões ficam concêntricos com a borda), 4 entre os grupos (`--space-1`); com `extra`, 12 à direita (`--space-3`) | `ds/extras.css:335-336` |
| Grupo | `.player-grupo`: os botões do mesmo grupo a 2 um do outro | `ds/extras.css:337` |
| Botão | `.bt.io`: 32 por 32, redondo (`--radius-full`), ícone de 16 cheio (`fill: currentColor`) | `ds/pecas.css:100`, `:129`; `ds/extras.css:338`, `:341` |
| Tocar e pausar | `.bt.p`: fundo `--primary`, ícone `--primary-foreground`; o triângulo vai 1 pra direita, pro olho ver ele no meio | `ds/pecas.css:104`, `ds/extras.css:346` |
| Parar | `.bt.g`; o quadrado do Lucide (18 de 24) a 3/4, do tamanho das barras e das setas | `ds/extras.css:344` |
| Anterior e próximo | `.bt.g`: transparente, ícone `--foreground` | `ds/pecas.css:111` |
| Apagado | `.bt.g.ds`: transparente, ícone `--subtle-foreground`; o tocar apagado é `.bt.p.ds`: fundo `--surface-muted`, ícone `--subtle-foreground` | `ds/pecas.css:119-121` |
| Separador | `.player-sep`: 1 por 16, `--glass-divider`, 2 de margem dos lados | `ds/extras.css:339` |
| Velocidade | o chip `.bt.g.player-vel-bt`: 32 de altura, 13, números tabulares, 10 de respiro à esquerda e 8 à direita; o valor e a seta `ChevronDown` de 14 em `--muted-foreground`. O nome `Velocidade` mora na dica | `ds/extras.css:348-349`; `BarraDoPlayer.jsx:47-50` |
| Lista | `.lb` de 120, fundo `--surface`, borda `--border`, raio `--radius-md`, `--shadow-md`; opções `.li` de 32, 13, com 4 de respiro em cima e embaixo; a marcada `.sel` em `--primary-soft` com o `Check` | `ds/pecas.css:177-184`, `ds/extras.css:350` |

A pílula mede 219 de largura (227 com `10×`) e 310 com o `ao vivo` da Gestão de viagens.

O lugar é da tela:

| Onde | Posição | Fonte |
|---|---|---|
| Replay | a 16 do alto e da esquerda; abaixo de 1024 e com a janela abaixo de 768, a 12 | `T06.css:57`, `:125`, `:139` |
| Gestão de viagens | a 16 do alto e da esquerda (12 no celular), descendo o que sobra da moldura; só aparece quando a viagem tem caminho | `MapaDaViagem.jsx:226-231` |

## Props

Da assinatura (`BarraDoPlayer.jsx:26`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `estado` | `'parado'`, `'tocando'` ou `'pausado'` | obrigatório | tocando, o botão cheio é o Pausar; parado, o Parar apaga |
| `apagado` | booleano | nenhum | apaga os quatro botões (sem o que tocar); a velocidade segue ativa. O Replay apaga sem UC ou sem ativo na lista (`T06.jsx:237`); a Gestão de viagens não usa |
| `velocidade` | 1, 2, 5 ou 10 | obrigatório | o valor do chip |
| `setVelocidade` | função `(v)` | obrigatório | a escolha na lista |
| `tocar`, `pausar`, `parar` | funções | obrigatórias | o botão cheio chama `tocar` ou `pausar`, conforme o estado; o Parar chama `parar` |
| `anterior`, `proximo` | `{ desligado, dica, aoClicar }` | obrigatórios | o pulo pro posicionamento anterior e pro próximo; `desligado` apaga, `dica` diz o nome ou o porquê |
| `classe` | texto | nenhum | classe a mais (a tela posiciona por ela) |
| `estilo` | objeto | nenhum | estilo da barra |
| `dicaApagado` | texto | `'Adicione um ativo pra tocar'` | a dica dos botões quando `apagado` |
| `rotulo` | texto | `'Replay'` | o `aria-label` da barra (`Player da viagem` na Gestão de viagens) |
| `extra` | nó | `null` | o que vai no fim, depois de um separador |

A barra não tem modo compacto: sem o rótulo `Velocidade` ao lado do chip, ela cabe inteira em toda largura (C-228).

## Estados

| Estado | O botão cheio | Parar |
|---|---|---|
| `parado` | `Reproduzir`, o triângulo | apagado, com a dica `Já está no início` |
| `tocando` | `Pausar`, as duas barras | ligado |
| `pausado` | `Reproduzir`, o triângulo | ligado |
| `apagado` | apagado (`.bt.p.ds`) | apagado |

O botão cheio diz o que ele faz, e não o estado (`BarraDoPlayer.jsx:36-37`): é o padrão de todo player grande, e o nome acessível muda junto com o ícone. O Parar apaga quando não tem o que fazer (`:32`, `:38-39`).

| Estado de um botão | Como fica | A dica |
|---|---|---|
| Repouso | o cheio em `--primary`; os outros `.bt.g`, ícone `--foreground` | o nome: `Reproduzir` ou `Pausar`, `Parar e voltar ao início`, `Posicionamento anterior`, `Próximo posicionamento`, `Velocidade` |
| Hover (mouse) | `.bt.p:hover`: `--primary-hover`; `.bt.g:hover`: fundo `--surface-muted`; o apagado não muda (`ds/extras.css:412-415`) | aparece depois de `--delay-tip`, também no apagado |
| Pressionado | `.bt.p`: fundo `--primary-active`; `.bt.g`: fundo `--surface-muted`; os dois com `scale(var(--press-scale))` (0,97), fora do apagado | |
| Foco | `outline` de 2 em `--primary`, a 2 do botão (o anel fica redondo, como o botão) | a dica no foco visível |
| Apagado | `aria-disabled="true"`; o clique não faz nada e mostra a dica, que fica | o que falta |

As dicas do apagado, por tela:

| Caso | Dica | Fonte |
|---|---|---|
| Replay sem ativo ou sem UC (os quatro botões) | `Adicione um ativo pra tocar` | padrão da peça |
| O player no início (o Parar) | `Já está no início` | `BarraDoPlayer.jsx:39` |
| Replay, o ativo do player sem posicionamento (anterior e próximo) | `Sem posicionamento no período` | `T06.jsx:409` |
| Replay, no primeiro e no último | `Primeiro posicionamento do período`, `Último posicionamento do período` | `T06.jsx:422-423` |
| Gestão de viagens, no primeiro e no último | `Primeiro posicionamento da viagem`, `Último posicionamento da viagem` | `MapaDaViagem.jsx:201-202` |

## O que cada botão faz

| Botão | O que faz | Fonte |
|---|---|---|
| Reproduzir | toca do instante em que está; no fim do período, recomeça do zero. No Replay, tocar parado no começo ou no fim pula antes pra 1 minuto antes do primeiro veículo visível sair do lugar (a espera antes da saída não vira tempo de player) | `player.js:37-40`; `T06.jsx:222-229`, `:429` |
| Pausar | só pausa quem está tocando | `player.js:41` |
| Parar | volta ao começo e fica parado | `player.js:42` |
| Anterior e próximo | levam ao posicionamento anterior e ao próximo do ativo que toca, na hora, sem deslizar; o estado do player continua; com o popup do posicionamento aberto, ele vai junto | `player.js:44-47`; `T06.jsx:416-420` |
| Velocidade | abre a lista; escolher fecha e troca a velocidade sem parar | `BarraDoPlayer.jsx:47-60` |

O tempo: em 1× o player anda 2 minutos do período por segundo; 2×, 5× e 10× multiplicam (`player.js:11`; `09-interacao/decisoes.md:253`). No fim do período mais longo, o player pausa sozinho (`player.js:30`). Com reduzir movimento (`--dur-marker` em 0), o relógio anda em degraus de 1 minuto e o veículo vai de ponto em ponto (`player.js:28-29`).

## Teclado e leitor de tela

- A barra é `role="toolbar"` com o `aria-label` da prop `rotulo`.
- Cada botão é `button` com `aria-label`; o cheio troca o nome com o estado (`Reproduzir`, `Pausar`), sem `aria-pressed`; o apagado leva `aria-disabled="true"` e segue no Tab.
- O chip da velocidade tem `aria-haspopup="listbox"`, `aria-expanded` e `aria-label` com o valor (`Velocidade: 1×`).
- A lista abre com o foco na velocidade marcada (`src/ds/Ancorado.jsx:71-84`). Cada opção é um `button` com `role="option"` e `aria-selected`; Tab e Shift+Tab andam entre elas, Enter e Espaço escolhem e fecham. Não há setas.
- Esc fecha e devolve o foco ao chip; o clique fora e o próprio chip fecham sem mexer no foco (`Ancorado.jsx:59-69`).
- A dica `Velocidade` do chip só vale com a lista fechada (`BarraDoPlayer.jsx:29-30`).

## Toque e celular

- A barra é a mesma em toda largura: 219 cabe no mapa do celular, ao lado da coluna de controles.
- Com `pointer: coarse`, os botões ganham 7 de alvo em cima e embaixo (46 de altura) e 1 de cada lado, até o vizinho: crescendo mais pros lados, o alvo do Parar cobriria a borda do tocar (`ds/extras.css:240`, `:353`). O chip ganha os mesmos 7 em cima e embaixo.
- O toque no botão apagado mostra a dica (`mostraNoToque`).
- A lista da velocidade abre embaixo do chip, ou em cima se não couber, e nunca passa da janela (`Ancorado`). É clara nos dois temas, como o player: a camada tem o tema do gatilho, e o player mora no mapa.

## Movimento

| O quê | Duração | Token |
|---|---|---|
| A lista da velocidade entra (4 na direção em que abre) | 180 | `--dur-base`, `--ease` (`.cam-pop`) |
| A lista sai, só apagando | 120 | `--dur-fast` |
| O botão pressionado | `scale(0,97)` | `--press-scale` |
| A troca do triângulo pelas barras | na hora, sem transição | |
| O veículo tocando | contínuo, na velocidade escolhida; pular leva na hora | o tempo do replay |

## Texto

- Os nomes dos botões são verbos ou o objeto: `Reproduzir`, `Pausar`, `Parar e voltar ao início` (o nome curto `Parar` é o `aria-label`), `Posicionamento anterior`, `Próximo posicionamento`.
- A velocidade é o número com o sinal de vezes, sem espaço: `1×`, `2×`, `5×`, `10×` (U+00D7, nunca a letra x). O nome `Velocidade` fica na dica do chip e no nome acessível.
- A dica do apagado diz o que falta, no imperativo ou como fato: `Adicione um ativo pra tocar`, `Sem posicionamento no período`, `Já está no início`.
- O `extra` da viagem em andamento é a etiqueta `ao vivo`, em minúscula, verde (`tgx suc` com o ponto).

## Faça e não faça

| Faça | Não faça |
|---|---|
| Um botão só de tocar e pausar, cheio, mostrando o que ele faz | Um botão aceso pra dizer o estado, ou o tocar e o pausar lado a lado |
| Apague o que não dá pra usar, com a dica do que falta | Esconder botão ou tirar a barra |
| Use as quatro velocidades do código, no chip | Inventar outra velocidade ou um campo de digitar |
| Ponha a barra no alto à esquerda do mapa, com 38 de altura | Pôr régua, relógio ou linha do tempo na barra |
| Use `extra` pro que é do instante (o `ao vivo`) | Pôr ação da tela dentro da barra |
| Deixe a barra branca, como todo controle sobre o mapa, com a cor de ação só no tocar | Pintar a barra de roxo ou de escuro: ela viraria o único objeto de cor sobre o mapa, brigando com a rota prevista (roxa, `--accent`), os ativos e as rotas, e o tocar perderia o destaque |

## De onde vem no código

- `src/mapa/BarraDoPlayer.jsx:15-24` (`BotaoPlayer`), `:26-65` (a barra).
- `src/simulacao/player.js:10-11` (`VELOCIDADES`, 2 minutos por segundo), `:13-51` (`usePlayer`).
- `src/ds/Ancorado.jsx` (a lista da velocidade).
- CSS: `src/ds/pecas.css:100-130`, `:176-183`, `:396`, `:806-815`; `src/ds/extras.css:224`, `:240-243`, `:331-353`.
- No pacote: `M2.BarraDoPlayer` (dentro do `M2.Provedor`, por causa da dica e da lista). O `usePlayer` não está no pacote: a prévia guarda o estado com `React.useState`.

Leis e decisões: C-223 (o Replay no modelo do M2, sem linha do tempo), C-226 (38 de altura, como os outros controles do mapa), C-228 (o player dos players grandes, o tocar e pausar num botão só), R5 do Replay (`02-telas/T06-replay/tela.md`), R13 da Gestão de viagens (`02-telas/T08-gestao-de-viagens/tela.md`), P7 (o apagado diz por quê), V7 (vidro só sobre o mapa), M7 (no mapa, só o veículo desliza).
