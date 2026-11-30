A parada numerada da rota no mapa: o disco de 24 com o número, cheio quando já foi feita (verde entregue, vermelho não entregue) e só com o anel quando ainda vai ser.

`Parada` é um export de `src/mapa/marcadores.jsx` (linhas 134-138): o desenho comum (`DesenhoDaParada`, `:106-132`) no lugar do mapa (`NoPonto`). É uma peça só em todas as telas com parada (Ao vivo, Replay, Gestão de viagens e Rotas): o mesmo objeto, a mesma peça. As telas que precisam de mais em volta (a dica, o alvo de toque, o arrasto) usam o `DesenhoDaParada` dentro do próprio `NoPonto`; o desenho não muda.

## Quando usar

- Pra cada parada de uma rota no mapa, na ordem da sequência, com o estado dela no instante: a rota marcada do Ao vivo, a viagem aberta da Gestão de viagens, as paradas da rota no Replay, os locais da rota no assistente das Rotas.
- Sempre dentro de um `Mapa`.

## Quando não usar

- Fora do mapa: no cartão e na lista, o número é o `.parada-num` (o disco de 20 com o anel de 2, 11 px, `src/ds/extras.css:356-360`), com a etiqueta `.parada-etq` ao lado.
- Pra um local novo que ainda não tem número: é a gota em `--primary` com o mais (`PinoNovo`, `telas/T02-rotas/MapaDaRota.jsx:82`).
- Pra o ponto em que o ativo ficou parado no Replay: é o ponto do ativo parado na cor da faixa (`PontoParado`).
- Pra a UO de saída e de volta: é a `Uo`.

## Anatomia

O disco de r 12 (24 de diâmetro) com o número no meio, Inter 12 px, peso 700, centrado (`NUM`, `src/mapa/marcadores.jsx:105`). Tudo em px de tela, sem crescer com o zoom.

| Estado do desenho | Halo | Disco | Anel ou contorno (2) | Número | Linha |
|---|---|---|---|---|---|
| `entregue` | | cheio em `--success` | `--surface` | `--primary-foreground`, `y` 4,5 | `:125-131` |
| `nao_entregue` | | cheio em `--destructive` | `--surface` | `--primary-foreground`, `y` 4,5 | `:125-131` |
| `destacado` | | cheio em `--primary` | `--surface` | `--primary-foreground`, `y` 4,5 | `:125-131` |
| `proxima` | r 17 em `--primary` a 18% | `--surface` | `--primary` | `--foreground`, `y` 4 | `:107-114` |
| `pendente` | | `--surface` | `--muted-foreground` | `--foreground`, `y` 4 | `:116-123` |
| `janela` (fora da janela) | | `--surface` | `--destructive` | `--destructive-fg`, `y` 4 | `:116-123` |

Qualquer outro valor de `estado` no `DesenhoDaParada` cai no cheio em `--success` (`:125`).

Os valores (de `03-design-system/tokens.css`). O mapa é claro nos dois temas (o `.map` leva `data-tema="claro"`, `src/mapa/Mapa.jsx:258`), então a parada usa os valores do claro em qualquer tema:

| Token | Valor |
|---|---|
| `--success` | `#158448` |
| `--destructive` | `#D32F2B` |
| `--destructive-fg` | `#7A1A16` |
| `--primary` | `#4f007d` |
| `--primary-foreground` | `#ffffff` |
| `--muted-foreground` | `#6f5f78` |

O número da parada feita fica branco (o `--primary-foreground`) sobre o verde e o vermelho.

## Props

`Parada({ x, y, n, estado = 'ok', proxima = false, pendente = false, aoClicar, rotulo })` (`src/mapa/marcadores.jsx:134`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `x`, `y` | número | nenhum | o ponto na base (`M2.geometria.P(lat, lng)`) |
| `n` | número | nenhum | o número da parada na sequência |
| `estado` | `'ok'` \| `'erro'` | `'ok'` | feita: `ok` é entregue, `erro` é não entregue; com `pendente`, `erro` é fora da janela |
| `proxima` | booleano | `false` | a próxima parada; ganha de tudo |
| `pendente` | booleano | `false` | ainda não feita: o anel |
| `aoClicar` | função | nenhum | com ela, a parada vira alvo: `data-alvo-do-mapa`, `role="button"`, `tabIndex` 0, `cursor: pointer` |
| `rotulo` | texto | nenhum | o `aria-label`, só com `aoClicar` |

A tradução (`:136`), na ordem:

1. `proxima` → `proxima`;
2. `pendente` com `estado: 'erro'` → `janela` (fora da janela);
3. `pendente` → `pendente`;
4. `estado: 'erro'` → `nao_entregue`;
5. o resto → `entregue`.

`DesenhoDaParada({ n, estado = 'pendente' })` (`src/mapa/marcadores.jsx:106`) recebe o estado do desenho direto (`entregue`, `nao_entregue`, `proxima`, `pendente`, `janela`, `destacado`). É o caminho das telas que mapeiam o status do mock: o Ao vivo (`entregue` → `ok`, `nao_entregue` → `erro`, `fora_da_janela` → `janela`; `telas/T05-ao-vivo/dados.js:138` e `pecas/marcadores.jsx:93`) e a Gestão de viagens (`telas/T08-gestao-de-viagens/pecas/marcas.jsx:40`).

## Estados

| Estado | O que quer dizer | Texto (`src/mapa/ParadaNoCartao.jsx:6`) |
|---|---|---|
| Entregue | a parada foi feita e entregou | `Entregue` |
| Não entregue | a parada foi feita e não entregou | `Não entregue` |
| Próxima | a próxima da sequência | `Próxima` |
| Pendente | ainda vai ser feita | `Pendente` |
| Fora da janela | ainda não feita e já passou da janela de horário | `Fora da janela` |
| Destacada | a que se arrasta ou está marcada na edição da rota (Rotas); sem texto | |

O que cada tela usa: o Ao vivo, os cinco estados do mock (`rota_marcada.paradas`, `04-dados/mock/aovivo.json`); a Gestão de viagens, os cinco, recalculados no instante do player; o Replay, só entregue, não entregue e pendente (a parada por onde o ativo já passou no instante leva o desfecho da viagem; o resto fica pendente, `MapaReplay.jsx:194-214`); as Rotas, só pendente e destacada, mais a levantada, que é desenho próprio.

A cor do estado não vem sem o texto: a legenda do Ao vivo traz os cinco, no grupo `Parada` (`telas/T05-ao-vivo/pecas/Legenda.jsx:53-58`), só com a camada `Paradas da rota` ligada, e o cartão da parada diz o estado na etiqueta.

Os estados de interação vêm da tela que embrulha:

| Interação | Como fica | Onde |
|---|---|---|
| Mouse em cima | a dica com o número e o nome (`9 · Drogaria Centro Sul`); na Gestão de viagens, a dica é o próprio rótulo (`Parada 1 · Supermercado Boa Vista`) | Ao vivo (`CamadasDoAoVivo.jsx:97`), Replay (`MapaReplay.jsx:356`), Gestão de viagens (`src/telas/T08-gestao-de-viagens/pecas/marcas.jsx:34`, `useDica(rotulo)`), Rotas (`MapaDaRota.jsx:25`, `useDica` do `PinoDoLocal`) |
| Foco do teclado (Ao vivo) | o anel de r 16 em `--primary`, traço 2, só com `:focus-visible` | `.t05-anel`, `T05.css:132-133` |
| Clique | abre o cartão da parada (`CartaoNoMapa` com `CabecalhoDaParada` e `LinhasDaParada`), com o estado e os horários do mock | Ao vivo, Replay, Gestão de viagens (o clique para a propagação, `src/telas/T08-gestao-de-viagens/pecas/marcas.jsx:36`) |
| Levantada (Rotas) | o disco de r 13 em `--primary` com contorno 2 em `--surface`, 8 acima do ponto, com a sombra (elipse 10 por 3,5 em `--veil` a 55%) | `MapaDaRota.jsx:56-66`, desenho próprio da tela |

## Teclado e leitor de tela

- Os rótulos das telas: `Parada 9 · Drogaria Centro Sul, Próxima` (Ao vivo, `CamadasDoAoVivo.jsx:97`, com o estado de `ROTULO_DA_PARADA`, `telas/T05-ao-vivo/dados.js:151`); `Parada 1: Supermercado Boa Vista, entregue` e `Parada 3: Hortifruti Gutierrez, não entregue` (Replay, `MapaReplay.jsx:360`; a pendente fica sem o estado: `Parada 9: Drogaria Centro Sul`); `Parada 1 · Supermercado Boa Vista` (Gestão de viagens, `MapaDaViagem.jsx:106`, sem o estado; a tela sempre passa o clique, então é `role="button"`). O `role="img"` com `tabIndex` 0 só vale pro `MarcaParada` sem `aoClicar` (`src/telas/T08-gestao-de-viagens/pecas/marcas.jsx:38`), que nenhuma tela usa.
- O SVG do mapa é `aria-hidden="true"` (`src/mapa/Mapa.jsx:264-265`): o Tab chega na parada, mas o papel e o rótulo ficam escondidos do leitor de tela. O estado vem em texto no cartão da parada e na lista.
- O Ao vivo, a Gestão de viagens e as Rotas tratam `Enter` e espaço no próprio embrulho (`tecla`, `telas/T05-ao-vivo/pecas/marcadores.jsx:16`; `src/telas/T08-gestao-de-viagens/pecas/marcas.jsx:37`; `MapaDaRota.jsx:53`).
- A `Parada` da peça comum não trata o teclado: com `aoClicar`, ela entra no Tab, mas `Enter` e espaço não clicam (conferido na prévia). O Replay usa a `Parada` direto (`MapaReplay.jsx:359`), então lá a parada focada não abre com o teclado. Quem construir de novo deve pôr o `onKeyDown` de `Enter` e espaço, como o `Veiculo` faz (`src/mapa/marcadores.jsx:93`).

## Toque e celular

- O desenho tem 24; o alvo de toque é de 44, sem mudar o desenho: o círculo transparente de r 22 com `pointer: coarse` (`.t05-toque`, `T05.css:146-147`) ou com o `toque` do estado global (`src/telas/T08-gestao-de-viagens/pecas/marcas.jsx:43`). O alvo fica fora do grupo `data-obstaculo`.
- A `Parada` da peça comum não traz o alvo de toque; o Replay não acrescenta (alvo de 24 no toque). As Rotas também não: o `PinoDoLocal` é o desenho de 24 com `touch-action: none` pra arrastar (`MapaDaRota.jsx:50-55`).

## Movimento

- A parada não se move nem pulsa. Troca de estado no lugar, sem animação (lei M7).
- A camada inteira de paradas aparece com opacidade em `--dur-base` (180 ms) e some em `--dur-fast` (120 ms) quando liga e desliga (`.cam-mapa`, `src/ds/app.css:124-127`; `CamadasDoAoVivo.jsx:94`).

## O texto

- O número é só o número da sequência (`9`), sem zero à esquerda.
- O rótulo junta `Parada`, o número, o nome do local e o estado; a dica junta o número e o nome com ` · ` (`9 · Drogaria Centro Sul`).
- Os estados, exatos: `Entregue`, `Não entregue`, `Próxima`, `Pendente`, `Fora da janela`.

## O que fazer e o que não fazer

- Use a peça (ou o `DesenhoDaParada`) em toda parada do sistema. Não desenhe outro disco.
- Mostre o estado do instante: no Replay e na Gestão de viagens o estado muda com o player (`statusNoInstante`, `MapaDaViagem.jsx:86-88` e `:103`: a já passada fica entregue ou não entregue, a primeira que falta vira a próxima, o resto fica pendente).
- Ponha a parada por cima da rota e por baixo dos veículos (a ordem do `CamadasDoAoVivo.jsx:89-108`).
- Ao montar uma parada clicável, dê a ela o teclado (`Enter` e espaço) e o alvo de 44 no toque.
- Não use `--primary` pra parada feita: ele é a próxima (o anel) e a destacada da edição, nunca o realizado.
- Não confunda parada com entrega: uma parada tem várias entregas (`03-design-system/leis.md`, o vocabulário).

## De onde vem no código

- `src/mapa/marcadores.jsx:101-138`.
- `src/mapa/ParadaNoCartao.jsx` (o cabeçalho e as linhas do cartão) e `src/ds/extras.css:355-365` (`.parada-num`, `.parada-etq`).
- As telas: `telas/T05-ao-vivo/pecas/marcadores.jsx:87-104`; `telas/T06-replay/pecas/MapaReplay.jsx:352-362`; `telas/T08-gestao-de-viagens/pecas/marcas.jsx:30-47`; `telas/T02-rotas/MapaDaRota.jsx:23-77`.
- As leis: V12 (a cor pelo papel: o status em verde e vermelho; o `--primary` só no anel da próxima e na destacada), P2, M7; `09-interacao/mapa.md` (a parada abre o cartão; o alvo de 24 e 44).
