O zoom do mapa no vidro: o Mais e o Menos numa caixa de 36 de largura, um degrau por clique, e, com a tela dizendo pra onde voltar, a mira do Centralizar embaixo deles, na mesma caixa. É o zoom único do sistema: todo mapa navegável usa esta peça.

`ZoomDoMapa` é um export de `src/mapa/ControlesDoMapa.jsx` (linha 59). Ele lê a câmera do `Mapa` em volta (`useMapa`), então só existe dentro de um `Mapa`. É a mesma peça em todas as telas (C-226, C-228): o lugar muda de tela pra tela; os ícones e o comportamento, não.

## Quando usar

- Em todo mapa navegável que tem a câmera livre.
- Com `aoCentralizar`, quando a tela sabe pra onde voltar (o enquadre da referência): a mira vem na caixa, embaixo do Menos. Os três botões da câmera ficam juntos, em toda tela e em toda largura, como o Mapbox põe a bússola na caixa do zoom.
- Sem `aoCentralizar`, só o Mais e o Menos, num mapa que não tem pra onde voltar. Toda tela com zoom centraliza, e a mira fica na caixa, nunca num `BotaoDoMapa` à parte, acima do zoom.

| Tela | Onde | Mira | Fonte |
|---|---|---|---|
| Áreas | a 16 do alto e da direita, com a caixa dos nomes calibrada nos quadros | sim | `ColunaDeZoom.jsx:8`, usada em `MapaDasAreas.jsx:66` e `Passo1.jsx:176` |
| Rotas | a 16 do alto e da direita (a `ControlesDeZoom` do `Mapa`, `controles='zoom'`) | sim | `Mapa.jsx:271`, `:307` |
| Ao vivo, computador e tablet | a 16 da direita e a 40 do pé | sim | `T05.jsx:528`, `T05.css:76` |
| Ao vivo, celular | a 12 do alto e da direita | sim | `T05.jsx:503` |
| Replay, computador | a 16 da direita e a 40 do pé | sim | `MapaReplay.jsx:131`, `T06.css:66` |
| Replay, abaixo de 1024 | na coluna `t06-coluna-mapa`, com Camadas e Tela cheia embaixo, 8 entre eles; a coluna a 12 do alto e da direita, e a 16 com a janela de 768 ou mais | sim | `MapaReplay.jsx:119`, `T06.css:126`, `:140` |
| Controle de passagem | a 16 da direita, abaixo do corte de cima | sim | `MapaDaConsulta.jsx:181` |
| Gestão de viagens | a 16 da direita (12 no celular) e a 40 do pé (36 no celular), mais o que sobra da moldura | sim | `MapaDaViagem.jsx:224` |

## Quando não usar

- No mapa só de ver (`interativo={false}`): sem zoom.
- Não ponha dois zooms no mesmo mapa: passe `controles={null}` ao `Mapa` quando a tela põe o `ZoomDoMapa` nos `children` (o padrão `controles='zoom'` põe a `ControlesDeZoom`, que é este zoom a 16 do alto e da direita).
- Não monte outra coluna de zoom: o lugar muda pela tela, a peça não.

## Anatomia

```
div.gl [data-controle-do-mapa] [data-obstaculo]     ← o vidro
  {children}                                        ← a caixa a mais da tela (a das Áreas)
  div.gz                                            ← a coluna de 36
    button [aria-label="Aproximar"]   Plus 16
    button [aria-label="Afastar"]     Minus 16
    button [aria-label="Centralizar"] Crosshair 16  ← só com aoCentralizar
```

| Parte | Valor | Onde |
|---|---|---|
| Vidro `.gl` | sólido: fundo `--glass-bg` (o `--surface`, o branco no mapa), sem desfoque (`--glass-blur` em 0), borda 1 em `--glass-brd`, raio `--radius-lg` (10), sombra `--shadow-sm` (a elevação 1 do Google) | `ds/pecas.css:397`, `ds/extras.css:224` |
| Coluna `.gz` | `flex-direction: column`, 36 de largura, `overflow: hidden` | `ds/pecas.css:398` |
| Botão | 36 de altura, sem borda, transparente, cor `--foreground`, ícone no meio; `cursor: pointer` | `ds/pecas.css:399`, `ds/extras.css:214` |
| Botão seguinte | 37 de altura, com a linha de cima de 1 em `--glass-brd` | `ds/pecas.css:400` |
| Hover | fundo `--surface-muted`, o mesmo dos outros botões do mapa, só com `hover: hover` e fora do apagado | `ds/extras.css:218` |
| Foco | o anel por dentro do botão: `outline-offset: -3px`, raio `--radius-md` | `ds/extras.css:221` |
| Apagado | cor `--subtle-foreground`, `cursor: default` | `ds/extras.css:215` |
| Ícones | Lucide `Plus`, `Minus`, `Crosshair`, em 16 (`Icone`) | `ControlesDoMapa.jsx:7`, `:70-72` |

A altura total: 36 + 37 = 73 com dois botões; 36 + 37 + 37 = 110 com a mira, mais a borda do vidro.

O lugar não é da peça: cada tela posiciona pelo `classe` ou pelo `estilo` (a tabela de cima).

## Props

Da assinatura (`ControlesDoMapa.jsx:59`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `classe` | texto | `''` | classe a mais no vidro (a tela posiciona por ela) |
| `aoCentralizar` | função | nenhum | com ela, a mira entra embaixo do Menos, com a dica `Centralizar`; sem ela, a mira não aparece (nenhum botão sem efeito, P7) |
| `estilo` | objeto | nenhum | estilo do vidro (posição) |
| `comControle` | booleano | `true` | põe `data-controle-do-mapa` no vidro; `false` quando um pai já marca (a coluna do Replay compacto) |
| `obstaculo` | booleano | `true` | põe `data-obstaculo` no vidro, a caixa que os nomes do mapa evitam; `false` quando a tela calibrou outra caixa nos quadros (as Áreas, o Controle de passagem) |
| `children` | nó | nenhum | o que vai dentro do vidro, antes da coluna: a caixa de obstáculo das Áreas (`span.t01-zoom-folga`, meio pixel mais curta embaixo) |

## Estados

| Estado | Como fica | A dica |
|---|---|---|
| Repouso | ícone em `--foreground` | `Aproximar`, `Afastar`, `Centralizar` |
| Hover (mouse) | fundo `--surface-muted` | aparece depois de `--delay-tip` parado, em `--dur-fast` |
| Foco (teclado) | o anel de 2 em `--primary` por dentro do botão, com o raio `--radius-md`: a coluna `.gz` corta o que passa dela, e um anel por fora perderia os lados (como o do Google Maps) | a dica aparece no foco visível, sem a espera |
| No zoom máximo (4) | o Mais apaga: `aria-disabled="true"`, cor `--subtle-foreground`, o clique não faz nada | `Este é o zoom máximo` |
| No zoom mínimo (0,5) | o Menos apaga do mesmo jeito | `Este é o zoom mínimo` |

O apagado não some nem perde o foco: o clique nele mostra a dica e ela fica (`ds/Dica.jsx:79-83`, lei P7). O teste de fim de escala é `z >= 4 - 0,001` e `z <= 0,5 + 0,001` (`ControlesDoMapa.jsx:62-63`).

## O que faz

- Mais: `degrau(1)`, o próximo degrau acima em `0.5, 0.75, 1, 1.5, 2, 3, 4`, em volta do meio do mapa (`Mapa.jsx:141-145`).
- Menos: `degrau(-1)`, o degrau de baixo.
- Mira: chama `aoCentralizar`; a tela devolve a câmera da referência (passa `camera` com `chave` nova ao `Mapa`). Na Gestão de viagens, é o enquadre da viagem de novo.
- Com o zoom entre dois degraus (depois da roda ou da pinça), o Mais vai pro primeiro degrau acima e o Menos pro primeiro abaixo.

## Teclado e leitor de tela

- Cada botão é `button` com `aria-label` (`Aproximar`, `Afastar`, `Centralizar`); o apagado leva `aria-disabled="true"` e segue no Tab.
- Com o foco no próprio mapa, `+` e `-` fazem o mesmo degrau (`Mapa.jsx:230-231`).

## Toque e celular

- Com `pointer: coarse`, cada botão ganha 4 de alvo a mais de cada lado (`.gz button::before`, `ds/extras.css:252`): 36 vira 44.
- No celular, todo mapa põe a mira na caixa (`aoCentralizar`), em cima à direita, a 12.
- Sem hover no toque: o apagado mostra a dica no toque (`mostraNoToque`, `ds/Dica.jsx:85-88`).

## Movimento

| O quê | Duração | Curva |
|---|---|---|
| Um degrau de zoom | `--dur-base` (180) | `--ease`, o zoom em escala logarítmica |
| Centralizar | `--dur-slow` (220), a câmera da tela | `--ease` |
| Hover do botão | troca de fundo sem transição própria | |

Com reduzir movimento, o degrau vai na hora.

## Texto

- As dicas e os rótulos são os do código, sem variar: `Aproximar`, `Afastar`, `Centralizar`, `Este é o zoom máximo`, `Este é o zoom mínimo`.

## Faça e não faça

| Faça | Não faça |
|---|---|
| Ponha o zoom dentro do `Mapa` (nos `children` ou em `controles`) | Montar fora do mapa: sem `useMapa` ele quebra |
| No fim da escala, deixe o botão apagado com a dica | Esconder o botão ou tirar do Tab |
| Passe `aoCentralizar` quando a tela sabe pra onde voltar | Pôr a mira sem ter pra onde voltar |
| Posicione pelo `classe` ou `estilo`, com os tokens de espaço | Copiar o zoom pra tela, ou mudar a largura de 36 ou a altura dos botões |

## De onde vem no código

- `src/mapa/ControlesDoMapa.jsx:54-76` (a peça), `:11` (`DEGRAUS` vem de `Mapa.jsx:21`).
- A `ControlesDeZoom` do `Mapa` (`src/mapa/Mapa.jsx:304-308`) e a `ColunaDeZoom` das Áreas (`src/telas/T01-areas/pecas/ColunaDeZoom.jsx`) são este zoom com o lugar de cada um.
- CSS: `src/ds/pecas.css:397-400`; `src/ds/extras.css:214-221`, `:224`, `:252`.
- No pacote: `M2.ZoomDoMapa` (dentro de um `M2.Mapa`, dentro do `M2.Provedor`).

Leis e decisões: V7 (vidro só sobre o mapa), P7 (o apagado diz por quê; nenhum botão sem efeito), C-21 (a coluna do celular), C-226 (o zoom na borda, embaixo à direita), C-228 (o zoom único e a mira na caixa), folha 17 (a coluna com a mira).
