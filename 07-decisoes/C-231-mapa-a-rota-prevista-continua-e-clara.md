# C-231 · A rota prevista é contínua e clara, como as rotas alternativas do Google

Seção: Mapa (folhas 11 e 12) · toda tela que desenha a rota prevista: Ao vivo, Replay, Gestão de viagens, Violações e ocorrências e Rotas

## Contexto

Em 03/12, o Felipe trouxe o pedido dos clientes: "eles querem uma forma de exibir a informação da rota prevista sem ser pontilhado". Ele pediu pra pensar sem mexer em nada, e depois perguntou qual seria o mais usual. O mais usado é a linha contínua: o Google Maps, o Waze, o Apple Maps e o Uber desenham a rota de carro em linha cheia, e no Google Maps o pontilhado é o trajeto a pé. Ele pediu pra ver no Replay: "se eu gostar a gente documenta no design system e passa para as outras partes do sistema". A piloto 45 desenhou o previsto contínuo e claro só no Replay. Na mesma noite, ele pediu o design system "mostrando como é a nova rota prevista", pra outro sistema seguir.

## Decisão

1. **O previsto é uma linha contínua e clara**, em toda tela, sem tracejado: a linha de 6 em `--accent` e, por cima, o miolo de 4 em `--accent-miolo` (o accent do claro a 45% na terra do mapa, `#CFB0E7`). Sobra 1 de borda roxa de cada lado. A ponta e a junta são redondas.
2. **O resto da P2 não muda.** O previsto é a rota inteira do cadastro, da UO por todas as paradas e de volta, por baixo. O realizado vai por cima, contínuo e forte na cor do ativo, e cobre o previsto onde o veículo seguiu o plano. Onde ele saiu, o previsto fica sozinho.
3. **O realizado ganha uma base onde passa por cima do previsto:** uma linha opaca de 6 (a largura do previsto) na cor da terra do mapa, por baixo do contorno de 8 a 55%. Sem ela, o contorno translúcido deixava a borda do previsto aparecer dos dois lados do verde, como um fio lilás onde o veículo seguiu o plano. O trecho que falta no Replay já tinha a base (01/12) e segue igual.
4. **A legenda do Ao vivo repete o desenho:** a miniatura do Previsto é a linha de 6 com o miolo de 4.
5. **Há um token novo, o `--accent-miolo`.** Ele é `#CFB0E7` nos dois temas, porque o mapa é claro nos dois. O token existe pra quem não tem `color-mix`, como a `google.maps.Polyline`.

## Por quê

- **É o que o cliente conhece.** Rota de carro, no Google Maps, no Waze, no Apple Maps e no Uber, é linha cheia. Pra quem usa mapa, tracejado é trajeto a pé.
- **O previsto continua sendo o plano apagado por baixo.** É o jeito das rotas alternativas do Google: contínuas, claras e com a borda mais escura. O Webfleet também mostra o plano claro por baixo e o desvio em cor por cima.
- **A diferença não depende da cor.** Antes, o tracejado era a única coisa, além da cor, que separava o previsto do realizado, e o roxo e o verde do mapa têm quase a mesma claridade. Agora quem separa é a claridade e a largura: o miolo do previsto é claro (luminância 0,50), e o realizado é escuro (0,17). Isso se lê em preto e branco e por quem não distingue as cores.
- **O desvio continua à vista.** A rota inteira segue desenhada, e onde o verde sai do lilás o desvio aparece, que é o motivo da P2.

## Medido

- **O traço:** medido no DOM em todas as telas, com a borda `rgb(163, 95, 214)` em 6 px de tela e o miolo `rgb(207, 176, 231)` em 4, sem `stroke-dasharray`. As vistas foram o Ao vivo (T05-02 e T05-03), o Replay (T06-02), a Gestão de viagens (T08-01), o episódio das Violações e ocorrências (T09-01), as Rotas (T02-02 e T02-05) e a vitrine.
- **O contraste na terra do mapa:** a borda tem 3,7:1, acima do mínimo de 3:1 pra gráfico. O realizado tem 4,3:1 na base dele.
- **O fio lilás:** na piloto, sem a base, a cor ao lado do verde foi (209, 178, 232). Nas fotos de agora, nenhuma tela mostra fio lilás em volta do verde onde ele cobre o previsto.

## Onde aparece

- **No código:**
  - `06-prototipo/app/src/mapa/marcadores.jsx`, com o `Previsto` e o `base` do `Realizado`;
  - as telas que passam `base={6}`: `CamadasDoAoVivo.jsx`, `MapaReplay.jsx`, `MapaDaViagem.jsx`, `MapaDoEpisodio.jsx` e a `Vitrine.jsx`;
  - a legenda do Ao vivo, em `Legenda.jsx`;
  - o token `--accent-miolo`, em `03-design-system/tokens.css`.
- **Nas regras:**
  - a P2 e a V12, em `03-design-system/leis.md`;
  - o domínio, no item 5;
  - no M2, as peças `Previsto`, `Realizado` e `Mapa`, as leis, as cores e o mapa.
- **No desenho:** o canvas está congelado, e os quadros seguem com o tracejado. O item 6aa do handoff leva a mudança pro desenho.
