# O mapa de BH

O mapa do protótipo é a base de Belo Horizonte desenhada no canvas (folhas 11 e 12), no estilo do Google Maps, no escuro e no claro (folha 19). Ela foi desenhada a partir de latitude e longitude, então tudo que tem coordenada (áreas, rotas, paradas, veículos, o KML e a planilha que a pessoa importar) cai no lugar certo. Ela cobre uns 20.9 × 19.4 km em volta da operação da Log Minas, com o CD Barreiro e o CD Contagem dentro.

No produto o mapa é o Google Maps (a atribuição "Dados do mapa ©2026 Google" está nos quadros). No protótipo ele não chama o Google: sem chave, sem cobrança e igual ao aprovado. As camadas são todas em lat/long, então trocar a base pelo Google depois é só trocar o fundo.

## Os arquivos

| Arquivo | O que é |
|---|---|
| `bh-base-escuro.svg` | a base pronta, 1340 × 1240 px, sem os nomes (é o mesmo `<g id="rb">` dos quadros). Desde 02/12 é a única que o protótipo usa: cada uma das 12 cores do arquivo vira o token map-* do papel dela (`src/mapa/BaseDoMapa.jsx`), e o tema troca os tokens |
| `bh-base-claro.svg` | a mesma base no claro, com as cores map-* do claro de antes (folha 19); desde 02/12 fica só de referência |
| `bh.json` | a geometria em lat/long: vias por nível, água, verde, aeroporto, lugares, os nomes de via (com o trecho onde o nome corre e a posição preferida) e os bairros |
| `fonte/bh.py` | o gerador da base no canvas, pra consulta: as cores, os pesos de via e o jeito de pôr os nomes |

## A projeção

Plana, norte pra cima, 64 px por km na base:

```
x = (lng - (-44.085)) * 6698.24
y = (-19.835 - lat) * 7088.00
```

`6698.24` é 104,66 km por grau de longitude na latitude de BH vezes 64; `7088.00` é 110,75 km por grau de latitude vezes 64. O zoom escala os dois juntos: a base é vetor e fica nítida em qualquer nível; o que muda por zoom é quais nomes cabem.

## As cores

As do `03-design-system/tokens.css` (map-*), com halo da cor de baixo em todo nome. **Desde 02/12/2026 são as cores do Google Maps** (direção do Felipe: "quero as cores do Google Maps, assim fica o mais real possível"), nos dois temas; antes foram o azul do canvas e, por um dia, o roxo do M2. A forma da base não mudou, só a cor.

- **O claro** é o Google Maps da web, medido na tela (BH no zoom 14, 16 e 18, a cor contada pixel a pixel): a terra cinza-clara `#F3F3F5`, a via branca com o contorno cinza, a avenida e a rodovia na ardósia do Google, a água `#A0D7EB` e o parque `#C6ECD2`; o nome de via no cinza de texto do Google (`#5F6368`). A ardósia fica no meio das que o Google usa do zoom 14 ao 18 (`#93A5BD` no 16, `#BEC7D6` no 18), pra o traço da rota ficar na frente da via.
- **Desde 02/12, à noite, o mapa é o claro nos dois temas** (direção do Felipe: "quero cor do google mesmo, não quero mapa em cor de dark mode"): os tokens map-* do escuro valem o mesmo que os do claro, e a caixa do mapa inteira leva `data-tema="claro"`, então o traço, os marcadores, as áreas, a cerca e também o vidro, os cartões, a legenda e os controles por cima pegam as cores do claro, como no Google Maps (o controle tem a cor do mapa); a tela em volta segue o tema da página. O que está abaixo sobre o escuro é o histórico.
- **O escuro (até 02/12)** era o esquema escuro oficial do Google (o `ColorScheme.DARK` da plataforma, medido na demo dela): a terra ardósia-marinho `#1E2B3E`, a via mais clara que a terra, a água mais funda e mais azul e o parque verde-escuro; o nome de via `#9CA5B3`, o do estilo noturno do Google (o exemplo "Night mode" da documentação). O Google Maps da web não tem tema escuro, por isso a fonte do escuro é a da plataforma.

| Token | Escuro | Claro | Papel |
|---|---|---|---|
| map-land | `#1E2B3E` | `#F3F3F5` | terra |
| map-water | `#101D33` | `#A0D7EB` | água |
| map-road | `#303D55` | `#FFFFFF` | via (o peso secundário) |
| map-park | `#1C3832` | `#C6ECD2` | parque e serra |
| map-airport | `#25334A` | `#E7EBF5` | aeroporto |
| map-road-local | `#2B374E` | `#FFFFFF` | via local |
| map-road-arterial | `#3F4C64` | `#B9C5D5` | via arterial (avenida) |
| map-road-highway | `#4D5A72` | `#A2B2C7` | rodovia e anel |
| map-road-casing | `#172233` | `#D6DBE3` | contorno da via |
| map-label | `#9CA5B3` | `#5F6368` | nome de via e bairro |
| map-label-city | `#D0D6E0` | `#3C4043` | nome de cidade |
| map-label-water | `#7D9BC2` | `#22598A` | nome de água |
| map-label-park | `#7FAE8A` | `#2F6E4E` | nome de parque |
| map-runway | `#2C3950` | `#DFE3EC` | pista do aeroporto (só na base desenhada) |
| map-runway-line | `#56647C` | `#FFFFFF` | faixa da pista (só na base desenhada) |
| map-landmark | `#2A3750` | `#E4E6EB` | contorno do estádio (só na base desenhada) |

O contraste de tudo que vai por cima, medido na terra (o traço da rota tem o halo da terra, então é ela que conta), com os tokens do claro, que valem nos dois temas: o realizado 4,3:1; o previsto 3,7:1; a área de operação 4,8:1 (3,4:1 na água); a proibida 4,5:1; a cerca da UO 5,3:1; o tempo parado de 1 a 3 min 7,0:1. Os nomes: 5,5:1 na terra; o de água 4,7:1; o de parque 4,7:1. Pista, faixa e estádio são só da base desenhada do protótipo.

A base é um arquivo só (`bh-base-escuro.svg`): o `src/mapa/BaseDoMapa.jsx` troca cada uma das 12 cores escritas nele pelo token map-* do papel, e o tema troca os tokens, não o arquivo.

## Os nomes (C-20)

O nome de via é posto por vista, ao longo da via: inteiro dentro do mapa, longe de rastro, pino, vidro, cartão e da marca do Google, no ponto mais perto do preferido (`posicao`, de 0 a 1 no trecho); sem lugar, some. O nome de bairro que bate em marcador some, como no Google. No código: a cada vista (pan, zoom, painel abrindo), recalcule quais cabem.

## O que vai por cima, nesta ordem

Áreas, rota, paradas, veículos e alertas (folha 11). Os marcadores (veículo com a direção, parada numerada, UO, selo de alerta, agrupamento) são SVG desenhados nos próprios quadros: copie o desenho do HTML do quadro (o T05-02 tem quase todos) e confira com a folha 11. Área de operação: o azul da informação (`area-operacao`; no claro, um pouco mais fundo) a 14% com contorno 2 tracejado 8/5; área proibida: destructive a 16% com contorno 2 contínuo. Previsto contínuo e claro em accent (a borda em `accent` e o miolo em `accent-miolo`), realizado contínuo e forte na cor do ativo (`realizado`, lei P2; C-231). Os marcadores, a legenda, o cartão e o Painel do CD estão desenhados na folha 11; o Controle de passagem, o mapa em painel e a sequência da rota, na 12; o Replay, nos quadros da T06 (os controles do mapa dele são os do modelo do M2, C-226).

## Ponto fora da base

Um KML ou uma planilha com ponto fora da região desenhada entra igual: aparece no lugar, em cima do fundo liso (terra), e o mapa enquadra ele. É limite do protótipo, não do produto.
