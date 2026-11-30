# Cores

As cores do M2 são as da Mobs2: o roxo no fundo e o lima de ação no escuro; o branco com o roxo no claro. Toda cor é um token de `03-design-system/tokens.css`, e cada token tem um papel só (lei V1). A peça escolhe o token pelo papel, nunca pelo valor: dois tokens com o mesmo valor num tema podem ter valores diferentes no outro.

## Os dois temas

- **O escuro é o tema do produto** e abre por padrão: é o `:root` (`tokens.css:8`), com `color-scheme: dark`. As telas nascem nele (lei V2).
- **O claro troca só os valores** dos mesmos papéis: é o bloco `[data-tema="claro"]` (`tokens.css:174`), com `color-scheme: light`. No código, o tema vem do endereço (`?tema=claro`) e o `aplicaTema` põe `data-tema="claro"` no `<html>` ou tira o atributo pro escuro (`src/estado/tema.js:7`). No artefato do M2 o atributo é `data-theme` (`escuro` ou `claro`), e o pacote espelha um no outro.
- **Trocar de tema desliga as transições por um quadro**: o `<html>` ganha `.sem-transicao` e perde dois quadros depois (`src/estado/tema.js:12` a `15`, `src/ds/app.css:18`). Nenhuma peça faz transição de cor nessa hora.
- **Nenhuma peça tem regra própria pro claro.** A exceção é a rodela do posicionamento, que lê três tokens locais trocados no claro (veja Os tokens locais).

## Os papéis em uma frase

| Papel | Token | Nunca |
|---|---|---|
| Fundo da página | `--background` | em cartão |
| Cartão, tabela, sidebar, modal, popover | `--surface` | |
| Mouse em cima, etiqueta e contagem neutras, esqueleto, botão, campo e interruptor desabilitados | `--surface-muted` | |
| Poço, trilho, área afundada | `--surface-sunken` | |
| Divisória e contorno de cartão (decorativo) | `--border` | como contorno de campo |
| Hover de botão e cartão, contorno da dica, área de soltar (decorativo) | `--border-strong` | como contorno de campo |
| Contorno de campo, caixa de seleção e rádio | `--input` | como texto |
| Texto principal | `--foreground` | |
| Texto secundário, rótulo, placeholder | `--muted-foreground` | |
| Ícone apagado e desabilitado | `--subtle-foreground` | como texto que se lê (V4) |
| Ação, item ativo, seleção, foco, logo | `--primary` e a família | em status, no caminho executado, no previsto |
| O previsto | `--accent` e a família | em ação ou em realizado |
| O caminho executado pelo ativo | `--realizado` | o lima da ação |
| Status: sinal na cor cheia, texto em `-fg` sobre `-bg` | `--neutral-*`, `--info-*`, `--success-*`, `--warning-*`, `--destructive-*` | texto na cor cheia (P1) |
| Um tom por ativo no Replay e no Controle de passagem | `--series-1` a `--series-5` | em status ou tempo parado |
| A faixa de tempo parado de um ponto do Replay | `--parado-1` a `--parado-5` | como cor de série |
| Área de operação e área proibida | `--area-operacao*`, `--destructive`, `--area-proibida-fill` | o `--info` pelo nome (o azul é o mesmo, o papel não) |
| A base do mapa | `--map-*` | fora do mapa |
| O que flutua sobre o mapa | `--glass-*` | fora do mapa (V7) |
| O fundo atrás do modal, da gaveta e da folha de baixo | `--veil` | |

## Superfícies

| Token | Papel | Escuro | Claro | Onde lê |
|---|---|---|---|---|
| `--background` | fundo da aplicação; cabeçalho da tabela e linha do grupo; a barra de filtros | `#1A0F20` | `#F7F5F8` | `body` (`src/ds/pecas.css:5`), `.tbl th` (`:333`), `.tbl tr.grp td` (`:347`), `.ytb` (`:563`), `.sg` (`:237`) |
| `--surface` | cartão, tabela, sidebar, topbar, modal, popover, campo | `#26192E` | `#FFFFFF` | `.tw` (`:331`), `.md` (`:323`), `.pop` (`:44`), `.in` (`:153`), `.sb-raiz` e `.topo` (`src/casca/casca.css:6` e `66`) |
| `--surface-muted` | mouse em cima (linha, botão secundário, chip, item, o zoom do mapa), a etiqueta e a contagem neutras, o esqueleto, o disco do estado vazio, o botão, o campo e o interruptor desabilitados | `#352140` | `#F2EFF4` | `.tbl tr:hover td` (`:830`), `.bt.s:hover` (`:808`), `.chip:hover` (`:801`), `.tgx` (`:271`), `.cnt.n` (`:287`), `.sk` (`:321`), `.sx .si` (`:318`), `.bt.ds` (`:119`), `.in.ds` (`:161`), `.sw.ds` (`:221`), `.gz button:hover` (`src/ds/extras.css:218`) |
| `--surface-sunken` | poço e área afundada | `#120A17` | `#ECE7EF` | `.phi` (a foto, `:537`), `.ywa` (a prévia da mensagem, `:608`) |

## Bordas e tintas

| Token | Papel | Escuro | Claro | Contraste no cartão (escuro · claro) | Onde lê |
|---|---|---|---|---|---|
| `--border` | divisória, contorno de cartão, decorativo; de fundo, o balão de ajuda e a etiqueta neutra no hover da linha, do item e do cartão | `#432C50` | `#E7E1EA` | 1,4:1 · 1,3:1 | `.tw`, `.tbl td` (`:337`), `.mapa-borda` (`src/ds/extras.css:207`), `.tt`, a etiqueta neutra no hover (`src/ds/extras.css:289-292`) |
| `--border-strong` | hover de botão e cartão, contorno da dica, área de soltar, decorativo | `#5F4170` | `#CEC5D3` | 2,0:1 · 1,7:1 | `.bt.s:hover`, `.tt` e `.dica` (`:135`, `extras.css:124`), `.dz` (`:188`), `.sw` desligado (`:232`) |
| `--input` | contorno de campo, caixa de seleção e rádio; o polegar da barra de rolagem | `#836C91` | `#8A7A93` | 3,6:1 · 4,0:1 | `.in` (`:153`), `.ck` (`:200`), `.rd` (`:208`), `.search input` (`:39`), `.rola::-webkit-scrollbar-thumb` (`src/ds/app.css:42`) |
| `--foreground` | texto principal | `#EFE9F3` | `#251A2B` | 14,0:1 · 16,6:1 | `body` (`:5`), `.bt.s`, `.in` |
| `--muted-foreground` | texto secundário, rótulo, placeholder, ícone de campo e de chip | `#AF9BBA` | `#6F5F78` | 6,5:1 · 5,9:1 | `input::placeholder` (`:9`), `.fl` (`:73`), `.tbl th` (`:333`), `.chip .i14` (`:18`) |
| `--subtle-foreground` | ícone apagado e desabilitado; nunca texto | `#836C91` | `#9A8BA3` | 3,6:1 · 3,2:1 | `.bt.ds` (`:119`), `.mi.ds` (`:145`), `.opt.dis` (`:55`), `.gz button[aria-disabled]` (`extras.css:215`) |

No escuro, `--input`, `--subtle-foreground` e `--neutral-dot` têm o mesmo valor (`#836C91`); no claro, `--input` e `--neutral-dot` ficam iguais (`#8A7A93`) e o `--subtle-foreground` é outro (`#9A8BA3`). Escolha sempre pelo papel: contorno de campo, caixa e rádio é `--input`; ícone apagado e desabilitado é `--subtle-foreground`; sinal (a bolinha de status, o veículo sem comunicação, o ponto da linha do tempo) é `--neutral-dot`.

## A ação: primary

O primary é ação, item ativo, seleção e foco, e a logo. Rara e sempre no mesmo papel (lei V12).

| Token | Papel | Escuro | Claro | Contraste | Onde lê |
|---|---|---|---|---|---|
| `--primary` | botão principal, item ativo, seleção, foco, link, contagem | `#AAEF00` (o lima) | `#4F007D` (o roxo) | 11,9:1 no cartão · 12,9:1 | `.bt.p` (`:104`), `.it.on` (`:669`), `.chip.on` (`:25`), `.ck.on` (`:202`), `.tab.on::after` (`:251`), `--focus-ring` (`tokens.css:110`), `.lk` (`:134`), `.badge` (`:33`) |
| `--primary-hover` | o botão principal com o mouse; o chip com valor com o mouse | `#BCF53A` | `#3F0064` | texto em cima: 14,4:1 · 15,0:1 | `.bt.p:hover` (`:806`), `.chip.on:hover` (`:802`) |
| `--primary-active` | o botão principal pressionado | `#95D400` | `#33004F` | | `.bt.p:active` (`:807`) |
| `--primary-soft` | o fundo do item ativo, da seleção, da página atual e da linha marcada | `#332E29` | `#F3E9F8` | | `.it.on` (`:669`), `.opt.sel` (`:53`), `.tbl tr.sel td` (`:346`), `.bt.g.pgn.on` (`:788`) |
| `--focus-glow` | o halo de 3 do campo em foco (o campo, a busca, a caixa de texto), em volta da borda `--primary` | `rgba(170, 239, 0, 0.22)` (o lima a 22%, como o foco do campo do Configurador) | `#F3E9F8` | | `.in.fc`, `.in:focus-visible`, `.search input:focus` (`src/ds/extras.css`) |
| `--primary-soft-fg` | o texto sobre `--primary-soft` | `#AAEF00` | `#4F007D` | 9,6:1 · 10,9:1 | `.opt.sel` (`:53`), `.tgx.pri` (`:281`), `.av` (`:388`) |
| `--primary-foreground` | o texto e o ícone sobre `--primary` | `#1A0F20` | `#FFFFFF` | 13,3:1 · 12,9:1 | `.bt.p` (`:104`), `.ck.on` (`:200`), `.cnt` (`:286`) |
| `--link-underline` | o sublinhado do link | lima a 50% | roxo a 40% | | `.lk` (`:133`) |
| `--drop-bg` | o lugar de soltar da lista arrastável | lima a 6% | roxo a 4% | | `.sqh` (`:431`) |

O lima no branco dá 1,4:1: no claro, a ação é o roxo. O `--primary-soft` do escuro é o lima a 10% sobre o surface, já sólido.

## O previsto: accent

O accent é só o previsto: a linha da rota planejada e o que fala dela. Não é ação, não é status, não é realizado.

| Token | Papel | Escuro | Claro | Contraste | Onde lê |
|---|---|---|---|---|---|
| `--accent` | a borda da linha do previsto no mapa | `#CE8BF5` | `#A35FD6` | 3,7:1 na terra do mapa, nos dois temas (o mapa é claro) | `Previsto` (`src/mapa/marcadores.jsx:170`) |
| `--accent-miolo` | o miolo claro da linha do previsto, por cima da borda | `#CFB0E7` | `#CFB0E7` | 1,7:1 na terra: quem contrasta é a borda; é o accent a 45% na terra do mapa, o mesmo nos dois temas | `Previsto` (`src/mapa/marcadores.jsx:170`), a miniatura da legenda do Ao vivo (`src/telas/T05-ao-vivo/pecas/Legenda.jsx:46`) |
| `--accent-soft` | o fundo da etiqueta do previsto | `#3C234A` | `#F4E7FA` | | `.tgx.acc` (`:280`) |
| `--accent-fg` | o texto da etiqueta do previsto | `#E0B4FA` | `#6A2C9A` | 7,9:1 · 7,2:1 no soft | `.tgx.acc` (`:280`), a etiqueta do previsto no Replay (`src/telas/T06-replay/pecas/marcas.jsx:78`) |
| `--accent-brd` | a borda da etiqueta do previsto | `#5F4170` | `#CBADDB` | | `src/telas/T06-replay/pecas/marcas.jsx:77` |

## Status

O status é sinal e rótulo (lei P1): a cor cheia vai no sinal (bolinha, traço, ícone, borda do aviso), e o texto é `-fg` sobre `-bg`. O status nunca usa o primary.

| Família | Estado do domínio | Sinal | Fundo `-bg` | Texto `-fg` | Borda `-brd` |
|---|---|---|---|---|---|
| neutral | Não iniciado | `--neutral-dot` `#836C91` · `#8A7A93` | `--neutral-bg` `#352140` · `#F2EFF4` | `--neutral-fg` `#AF9BBA` · `#6F5F78` | não há (não existe aviso neutro) |
| info | Em andamento; a etiqueta e o aviso de informação | `--info` `#4FB0EE` · `#0E7BC4` | `--info-bg` `#2C2E49` · `#E2F0FA` | `--info-fg` `#A5D6F5` · `#0B4A76` | `--info-brd` `#344C6F` · `#ADD3EC` |
| success | Concluído, entregue | `--success` `#2FCF74` · `#158448` | `--success-bg` `#273238` · `#E5F4EB` | `--success-fg` `#8FE8B2` · `#0F5A31` | `--success-brd` `#295746` · `#B3DEC6` |
| warning | Não finalizado, atenção | `--warning` `#EFAE43` · `#A36605` | `--warning-bg` `#422E31` · `#FAF0DC` | `--warning-fg` `#F5C97A` · `#6A4200` | `--warning-brd` `#6A4C35` · `#EDD3A7` |
| destructive | Estourou horário, erro, não entregue, área proibida | `--destructive` `#F0605C` · `#D32F2B` | `--destructive-bg` `#422334` · `#FBE7E6` | `--destructive-fg` `#F79D99` · `#7A1A16` | `--destructive-brd` `#6B313E` · `#F1B9B7` |

O botão destrutivo tem a sua pressão: `--destructive-hover` (`#F47D7A` · `#AD2723`) e `--destructive-active` (`#D94B47` · `#8B1F1C`) (`.bt.dg:hover` e `:active`, `src/ds/pecas.css:813` e `813`).

**Onde lê.** A bolinha `.sts i` (`:270`); a etiqueta `.tgx.inf`, `.suc`, `.wrn`, `.dst` (`:274` a `279`); o aviso `.bn.inf`, `.suc`, `.wrn`, `.dst`, com o ícone na cor cheia (`:296` a `303`); o aviso de barra lateral `.bn.sb`, com a borda da esquerda de 3 na cor cheia (`:461` a `465`); o número de parada `.nb.suc`, `.nb.dst` (`:283` e `284`); o veículo, com o aro na cor do estado (`ok` em `--success`, `erro` em `--destructive`, `alerta` em `--warning`, `info` em `--info`, `neutro` em `--neutral-dot`, `src/mapa/marcadores.jsx:7` a `10`). O campo com erro tem a borda em `--destructive` e a mensagem em `--destructive-fg` (`.in.er`, `.hl.er`, `:159` e `168`).

| Contraste medido | Escuro | Claro |
|---|---|---|
| sinal no cartão: neutral-dot · info · success · warning · destructive | 3,6 · 7,0 · 8,2 · 8,6 · 5,2 | 4,0 · 4,5 · 4,7 · 4,7 · 5,0 |
| texto no fundo do status: neutral · info · success · warning · destructive | 5,7 · 8,5 · 9,0 · 8,1 · 6,7 | 5,1 · 8,0 · 7,3 · 7,8 · 8,9 |
| `--destructive-fg` no cartão | 8,1 | 10,6 |
| `--primary-foreground` sobre `--destructive` · sobre `--success` | 5,8 · 9,1 | 5,0 · 4,7 |

## O realizado e as séries

O caminho executado pelo ativo vai na cor do ativo, o verde, e não no lima da ação (lei P2 e V12). Contínuo, de 4, com o contorno de 8 em `--background` a 55% (`Realizado`, `src/mapa/marcadores.jsx:175` a `183`).

| Token | Papel | Escuro | Claro | Contraste na terra do mapa (o do claro, nos dois temas) |
|---|---|---|---|---|
| `--realizado` | o caminho executado, em toda tela com mapa, e a linha Realizado da legenda (`src/telas/T05-ao-vivo/pecas/Legenda.jsx:48`); o veículo com a ignição ligada tem o mesmo valor, mas lê `--success` (`src/telas/T05-ao-vivo/pecas/Contagem.jsx:18`) | `#2FCF74` | `#158448` | 4,3:1 |
| `--series-1` | o primeiro ativo do Replay e do Controle de passagem (o mesmo verde) | `#2FCF74` | `#158448` | 4,3 |
| `--series-2` | o segundo ativo | `#F472B6` | `#BE185D` | 5,4 |
| `--series-3` | o terceiro | `#D6B38A` | `#92400E` | 6,4 |
| `--series-4` | o quarto | `#E4DBEC` | `#6F5F78` | 5,3 |
| `--series-5` | o quinto: o teal fica por último, longe do verde do primeiro | `#2DD4BF` | `#0F766E` | 4,9 |

A série de um ativo é a primeira que nenhum outro usa; com as cinco em uso, repete pela ordem de entrada (`proximaSerie()`, `src/telas/T06-replay/dados.js:304` a `308`). A cor chega pela string `var(--series-N)` (`src/telas/T06-replay/pecas/MapaReplay.jsx:34`, `src/telas/T07-controle-de-passagem/dados.js:117`).

## O tempo parado

A faixa de cada ponto em que o ativo ficou parado, no Replay. Nunca é cor de série (C-225).

| Token | Faixa | Escuro | Claro | Contraste: na terra do mapa (o do claro, nos dois temas) · no cartão do escuro |
|---|---|---|---|---|
| `--parado-1` | 1 a 3 min (o anil) | `#8C9EFF` | `#3949AB` | 7,0 · 6,7 |
| `--parado-2` | 3 a 5 min | `#2FCF74` | `#2E7D32` | 4,6 · 8,2 |
| `--parado-3` | 5 a 10 min | `#EFAE43` | `#B26A00` | 3,8 · 8,6 |
| `--parado-4` | 10 a 20 min | `#F08A3C` | `#C2410C` | 4,7 · 6,7 |
| `--parado-5` | 20 min ou mais | `#F0605C` | `#C62828` | 5,1 · 5,2 |

A faixa vem do dado (`replay.json`, `tempo_parado.faixas`, lida em `src/telas/T06-replay/dados.js:10` e `260`), e o ponto pinta com `var(--parado-N)` (`src/telas/T06-replay/pecas/marcas.jsx:48`).

O ponto no mapa e a legenda no pé dele pegam o valor do claro nos dois temas, porque o mapa é claro; o do escuro só aparece fora do mapa, na bolinha do card Parada quando ele sobe como folha de baixo. O 1 a 3 min é o anil, não o azul da área de operação: no mapa, `#3949AB` contra `#0B6FB0`, a 32 de distância de cor (ΔE); um azul como o `#1565C0` ficaria a 18 dela (C-225).

**O que o código faz de diferente.** No escuro, `--parado-2` e `--series-1` são o mesmo verde (`#2FCF74`), e a regra C-225 e a nota do token dizem que o tempo parado nunca repete a cor de série. No claro eles diferem (`#2E7D32` e `#158448`).

## As áreas no mapa

| Token | Papel | Escuro | Claro | Contraste |
|---|---|---|---|---|
| `--area-operacao` | o contorno tracejado (2, 8/5), o ícone e o nome da área de operação: alerta ao sair; o azul da informação (no claro, um pouco mais fundo que o `--info`) | `#4FB0EE` | `#0B6FB0` | 7,0:1 no cartão · 5,4:1; no mapa, o do claro nos dois temas: 4,8 na terra, 4,2 no parque, 3,4 na água |
| `--area-operacao-bg` | o fundo da escolha e da etiqueta da área de operação (o do `--info-bg`) | `#2C2E49` | `#E2F0FA` | o nome em cima: 5,5 · 4,6 |
| `--area-operacao-fill` | o preenchimento: a cor a 14% | | | |
| `--destructive` | o contorno contínuo de 2 da área proibida: alerta ao entrar | `#F0605C` | `#D32F2B` | 4,5 na terra (o do claro, nos dois temas) |
| `--area-proibida-fill` | o preenchimento: a cor a 16% | | | |

No código, a `Area` desenha com a cor do uso e `fillOpacity` de 0,14 (operação) ou 0,16 (proibida); marcada, 0,24 e o contorno de 3; rascunho, 0,06 com o pontilhado 1,5/5; apagada, opacidade 0,35 (`src/mapa/marcadores.jsx:153` a `163`). A etiqueta da área no mapa é a pílula de 22 em `--surface` com o contorno `--border` e o nome na cor do uso (`--area-operacao` ou `--destructive-fg`; rascunho, `--muted-foreground`) (`:194` a `201`). A etiqueta de lista é `.tgx.op` (`src/ds/pecas.css:277`). A cerca da UO é neutra: círculo tracejado (5/4, traço de 1,5) em `--muted-foreground` com o fundo a 8% (`src/mapa/marcadores.jsx:21` a `24`).

## A logo

| Token | Papel | Escuro | Claro | Contraste na sidebar |
|---|---|---|---|---|
| `--logo-mark` | o mobs2 da logo, no valor da ação | `#AAEF00` | `#4F007D` | 11,9:1 · 12,9:1 |
| `--logo-type` | o nome do produto na logo de produto | `#AF9BBA` | `#6F5F78` | 6,5:1 · 5,9:1 |

O código lê os dois tokens e troca as cores do arquivo da marca na hora (`src/casca/Logo.jsx:7` a `14`). No papel vale a do claro.

## O mapa: as cores do Google Maps

O mapa é o único lugar com as cores do Google, pra ficar o mais real possível: o Google Maps da web, o mesmo nos dois temas (o mapa não escurece no tema escuro, nem com o esquema escuro do Google). A caixa `.map` leva `data-tema="claro"` (`src/mapa/Mapa.jsx:258`), então o que vai desenhado no mapa e o que flutua nele (o vidro, os controles, a legenda e os cartões) usam os tokens do claro, o branco com o roxo, como os controles do Google Maps têm a cor do mapa. A base é um arquivo só, e cada uma das 12 cores dele vira o token `map-*` do papel (`src/mapa/BaseDoMapa.jsx:10` a `26`).

| Token | Papel | Escuro | Claro |
|---|---|---|---|
| `--map-land` | terra; o fundo do `.map` e o halo dos nomes | `#F3F3F5` | `#F3F3F5` |
| `--map-water` | água | `#A0D7EB` | `#A0D7EB` |
| `--map-park` | parque e serra | `#C6ECD2` | `#C6ECD2` |
| `--map-airport` | aeroporto | `#E7EBF5` | `#E7EBF5` |
| `--map-road` | via, peso secundário | `#FFFFFF` | `#FFFFFF` |
| `--map-road-local` | via local | `#FFFFFF` | `#FFFFFF` |
| `--map-road-arterial` | via arterial | `#B9C5D5` | `#B9C5D5` |
| `--map-road-highway` | rodovia e anel | `#A2B2C7` | `#A2B2C7` |
| `--map-road-casing` | contorno da via | `#D6DBE3` | `#D6DBE3` |
| `--map-label` | nome de via e bairro; a atribuição | `#5F6368` | `#5F6368` |
| `--map-label-city` | nome de cidade | `#3C4043` | `#3C4043` |
| `--map-label-water` | nome de água | `#22598A` | `#22598A` |
| `--map-label-park` | nome de parque | `#2F6E4E` | `#2F6E4E` |
| `--map-runway` | pista do aeroporto (só na base desenhada) | `#DFE3EC` | `#DFE3EC` |
| `--map-runway-line` | faixa da pista (só na base desenhada) | `#FFFFFF` | `#FFFFFF` |
| `--map-landmark` | contorno do estádio (só na base desenhada) | `#E4E6EB` | `#E4E6EB` |

Os nomes têm o halo da cor de baixo (traço de 3,5, `paint-order: stroke`) (`src/mapa/Mapa.jsx:280` a `301`). Contraste dos nomes, o mesmo nos dois temas: via e bairro 5,5 na terra; cidade 9,4; água 4,7 na água; parque 4,7 no parque.

## Vidro, véu e transparências

| Token | Papel | Escuro | Claro | Onde lê |
|---|---|---|---|---|
| `--glass-bg` | o fundo do vidro: o surface, sólido | `var(--surface)` | `var(--surface)` (o branco; o mapa usa o claro nos dois temas) | `.gl` (`src/ds/pecas.css:397`) |
| `--glass-brd` | a borda do vidro e a linha entre os botões de zoom | branco a 8% | `--foreground` a 8% | `.gl`, `.gz button+button` (`:399`) |
| `--glass-divider` | o divisor dentro do vidro | branco a 12% | `--foreground` a 12% | `.player-sep` (`src/ds/extras.css:339`) |
| `--glass-blur` | o desfoque do que está atrás: zero, com o vidro sólido | 0px | 0px | `.gl` (`src/ds/extras.css:224`) |
| `--veil` | o véu atrás do modal, da gaveta e da folha de baixo | `rgba(10, 5, 14, 0.72)` | `rgba(37, 26, 43, 0.36)` | `.modal-veu` (`extras.css:100`), `.gaveta-veu` (`src/casca/casca.css:53`), `.veil` (`pecas.css:682`); emprestado como sombra do pino no mapa da rota (`src/telas/T02-rotas/MapaDaRota.jsx:59`) |
| `--track` | o trilho da barra de progresso | branco a 14% | `--foreground` a 10% | a régua do player da Gestão de viagens (`T08.css:79`), a barra de progresso das Rotas (`T02.css:56`) |
| `--photo-tag-bg` | a etiqueta por cima de foto | `rgba(26, 15, 32, 0.82)` | `rgba(255, 255, 255, 0.88)` | a conta da foto no modal de Fotos (`T08.css:157`) |

O vidro é sólido (C-228): a 78%, ele se misturava com o branco do mapa. O controle é o `--surface` com a sombra `--shadow-sm`, a elevação 1 dos controles do Google Maps (`tokens.css:153` e `:261`). Sem transparência, a preferência de transparência reduzida do aparelho não muda nada. O texto principal no vidro dá 16,6:1 nos dois temas (o vidro do mapa é o branco do claro).

## O foco

O foco do teclado é o anel de 2 com folga de 2 em `--primary`: `--focus-ring: 2px solid var(--primary)` e `--focus-offset: 2px` (`tokens.css:110` e `111`), em todo `:focus-visible` (`src/ds/app.css:14`). No destrutivo, o anel é `--destructive` (`src/ds/pecas.css:816`). O campo em foco não usa o anel: a borda vira `--primary` e ganha o halo de 3 em `--focus-glow`; com erro, o anel é `--destructive-bg` (`:819` e `820`; a busca faz igual, `src/ds/extras.css:96`). Dentro de lista, aba e mapa o anel fica por dentro (`outline-offset: -2px`, `extras.css:78`, `204` e `209`).

## Os tokens locais

Três tokens moram no CSS das peças, não no `tokens.css`, e trocam com o tema (`src/ds/extras.css:324` e `325`): a rodela do posicionamento (Replay e Controle de passagem).

| Token | Escuro | Claro |
|---|---|---|
| `--rodela-fundo` | `var(--neutral-dot)` | `var(--surface)` |
| `--rodela-borda` | `var(--surface)` | `var(--neutral-dot)` |
| `--rodela-seta` | `var(--foreground)` | `var(--neutral-dot)` |

## Cores que precisam se distinguir

O sistema põe lado a lado cores que não podem ser confundidas. O que o código garante:

- **Ação não é status.** O lima (`--primary`) nunca marca estado; o ok é verde (`--success`): no lima, a parada entregue sumiria em cima da cor de ação.
- **Ação não é o caminho executado.** O realizado é `--realizado` (verde), não o lima.
- **Previsto não é realizado.** O previsto é a linha clara de 6, com a borda em `--accent` e o miolo em `--accent-miolo`, por baixo; o realizado, a linha forte de 4 na cor do ativo, por cima. A claridade e a largura separam os dois mesmo sem cor (o miolo tem luminância 0,50; o realizado, 0,17).
- **Área de operação não é verde nem roxa.** O verde é o status ok, o veículo ligado, o caminho executado e o parque do mapa, e o roxo é o previsto: a área de operação é azul (`--area-operacao`, o azul da informação), tracejada; a proibida é vermelha, contínua. No mapa a informação não aparece, então lá o azul é só da área; na lista, a etiqueta da área diz o uso por escrito (`Área de operação`). Não é teal: o teal se confundiria com o verde do status.
- **O tempo parado de 1 a 3 min não é a área de operação.** O ponto é o anil (`--parado-1`), outro tom que o azul da área, e outra forma: a bola cheia, contra o polígono tracejado.
- **Série não é tempo parado nem previsto** (C-225): cada uma tem o seu token.
- **No claro, `--input` e `--subtle-foreground` se separam** (`#8A7A93` e `#9A8BA3`), e o contorno de campo fica em 4,0:1.

A luminância relativa dos tons de séries e faixas, medida nos tokens:

| Token | Escuro | Claro |
|---|---|---|
| `--series-1` · `--realizado` · `--parado-2` (escuro) | 0,465 | 0,171 (`--parado-2` no claro: 0,155) |
| `--series-2` | 0,346 | 0,124 |
| `--series-3` | 0,484 | 0,098 |
| `--series-4` | 0,732 | 0,129 |
| `--series-5` | 0,514 | 0,142 |
| `--area-operacao` · `--info` (escuro) | 0,389 | 0,146 |
| `--parado-1` | 0,372 | 0,086 |
| `--parado-3` | 0,490 | 0,198 |
| `--parado-4` | 0,370 | 0,153 |
| `--parado-5` · `--destructive` (escuro) | 0,277 | 0,137 |
| `--accent` | 0,382 | 0,208 |
| `--accent-miolo` | 0,501 | 0,501 |

Os tons de série se separam pelo matiz, não pela luminância: no escuro, `--series-1`, `--series-3` e `--series-5` ficam entre 0,465 e 0,514. Por isso a cor nunca é o único sinal: a série vem com o código do ativo, a faixa de parado vem com os minutos no card Parada, e o status vem com o rótulo (lei P1).

## O contraste, par a par

Medido nos valores do `tokens.css`, com a fórmula do WCAG. Texto pede 4,5:1; ícone, traço, sinal e contorno de campo pedem 3:1 (lei V3). Na terra do mapa os dois temas medem o mesmo: o mapa é claro nos dois, com os tokens do claro dentro.

| Par | Escuro | Claro |
|---|---|---|
| `--foreground` no `--background` · `--surface` · `--surface-muted` | 15,6 · 14,0 · 12,2 | 15,4 · 16,6 · 14,6 |
| `--muted-foreground` no `--background` · `--surface` · `--surface-muted` | 7,3 · 6,5 · 5,7 | 5,4 · 5,9 · 5,1 |
| `--subtle-foreground` no `--surface` · `--surface-muted` | 3,6 · 3,1 | 3,2 · 2,8 |
| `--input` no `--surface` | 3,6 | 4,0 |
| `--primary` no `--surface` · `--background` | 11,9 · 13,3 | 12,9 · 11,9 |
| `--primary-foreground` no `--primary` | 13,3 | 12,9 |
| `--primary-soft-fg` no `--primary-soft` | 9,6 | 10,9 |
| `--accent` no `--surface` · na terra do mapa | 6,8 · 3,7 | 4,1 · 3,7 |
| `--accent-miolo` na terra (o miolo; quem contrasta é a borda) | 1,7 | 1,7 |
| `--accent-fg` no `--accent-soft` | 7,9 | 7,2 |
| `--realizado` na terra | 4,3 | 4,3 |
| `--area-operacao` no `--surface` · na terra | 7,0 · 4,8 | 5,4 · 4,8 |
| `--destructive` na terra | 4,5 | 4,5 |
| `--logo-mark` · `--logo-type` no `--surface` | 11,9 · 6,5 | 12,9 · 5,9 |

## O que fazer e o que não fazer

| Faça | Não faça |
|---|---|
| Escolha o token pelo papel (`--input` no contorno do campo, `--neutral-dot` no sinal) | Escolher pelo valor porque "é a mesma cor" no escuro |
| Use `--primary` só em ação, item ativo, seleção, foco e logo | Pintar status ou caminho executado de lima |
| Ponha o status como sinal na cor cheia mais o rótulo em `--foreground`, ou a etiqueta `-fg` sobre `-bg` | Escrever o texto na cor cheia de `--success` ou `--warning` |
| Desenhe o executado com `--realizado`, forte e por cima, e o previsto com a borda em `--accent` e o miolo em `--accent-miolo`, claro e por baixo | Usar o accent como segunda cor de destaque |
| Use `--muted-foreground` em texto secundário e placeholder | Usar `--subtle-foreground` em texto que se lê |
| Deixe o claro sair dos tokens | Escrever regra de cor só pro claro numa peça |
| Use vidro (`.gl`) só sobre o mapa | Usar vidro em cartão de página |
| Use o azul da informação na informação (Em andamento, aviso e etiqueta de informação) e, pelo `--area-operacao`, na área de operação | Usar o azul em ação, ou o `--info` pelo nome numa área |
| Leia a cor de série e de faixa do token (`var(--series-N)`, `var(--parado-N)`) | Escrever o hex da série no componente |

## O que o código faz diferente da documentação

- `--parado-2` e `--series-1` têm o mesmo valor no escuro (`#2FCF74`), contra a C-225 e a nota do `--parado-1` a `--parado-5` ("Nunca é cor de série").
- A nota do bloco claro (`tokens.css:172` e `173`) diz que no claro "o neutral-dot é outra"; nos valores, quem se separa no claro é o `--subtle-foreground`, e o `--neutral-dot` fica igual ao `--input`. A mesma nota diz que a sombra do claro usa o foreground `(26, 28, 43)`; o valor é `(37, 26, 43)`.
- O `componentes.md` (folha 01) diz que o primary é "a ação, o realizado e o mobs2 da logo"; no código, o realizado é `--realizado`. O comentário do topo de `src/mapa/marcadores.jsx` (linhas 2 e 3) diz o mesmo, e o da `Area` (linhas 151 e 152) diz "operação em info": o código usa `--area-operacao` (o mesmo azul; só o nome do token é outro).
- Tokens declarados que o código não lê pelo nome, repetindo o valor: `--neutral-bg` e `--neutral-fg` (a etiqueta neutra usa `--surface-muted` e `--muted-foreground`, de mesmo valor) e `--area-operacao-fill` e `--area-proibida-fill` (a `Area` usa `fillOpacity`).
- O `--subtle-foreground`, que a lei V4 deixa só pra ícone apagado e desabilitado, é texto que se lê em cinco lugares: o motivo do item de menu bloqueado, os dias de fora do mês do calendário, a linha de baixo do alternador das Rotas, o vazio da busca da lista e a meia-risca da célula sem valor (a lista com arquivo e linha está nas Leis, V4). No claro dá 3,2:1 no cartão.
- O `notas-de-construcao.md` (O claro) traz outros valores pro input e o neutral-dot (`#6c7291`, `#8B91A3`, `#6C7284`).
