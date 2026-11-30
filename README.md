# SGF Logística · Web

**Design de produto e design engineering do sistema web de gestão de frota da Mobs2 para a transportadora que entrega pedido de cliente por rota, área ou centro de distribuição.** Do problema ao protótipo navegável em código, com o design system, as 399 referências desenhadas e o guia para o desenvolvimento.

> **Isto é um protótipo, não o produto.** O sistema daqui roda no navegador, com o dado de um dia de operação (quinta, 17/09/2026, às 11:20) e sem servidor, rastreador ou mapa de verdade. Ele é a especificação viva do produto: o comportamento, os textos e o desenho de cada tela, em qualquer largura.
>
> **Repositório da MOBS2.** O produto, o design e o código são da empresa. Veja [Equipe e uso](#equipe-e-uso).

<p align="center">
  <img src="05-recursos/readme/caminho-do-heroi.gif" alt="O caminho da torre no protótipo: a programação do dia publicada, o Ao vivo com a CD Barreiro marcada e o V-014 em foco, a viagem da R-014 com o player e o previsto contra o realizado, a fila de alertas e um desvio de rota aberto, o Replay com as rotas de hoje e os indicadores do dia" width="860">
</p>

<p align="center"><b><a href="https://mobs2-logistica-web-prototipo.vercel.app">Abrir o protótipo →</a></b></p>

## Em números

| telas | referências desenhadas | tokens | peças do design system | regras de comportamento | decisões registradas |
|---|---|---|---|---|---|
| 13 | 399 | 129 | 75 ícones e 22 folhas | 153 | 432 |

As 399 referências são os quadros das 13 telas nos três aparelhos: 164 no computador (1440 × 1024), 117 no tablet (1024 × 768) e 118 no celular (390 × 844). As decisões são 125 de construção da web, 24 do protótipo e 283 tomadas na construção quando o desenho não mostrava o controle aberto. Os dados de exemplo têm 17 arquivos e 55 casos.

A documentação foi posta em dia com o canvas v493 em 28/11/2026, e o protótipo inteiro foi construído de 28 a 30/11/2026. Em 30/11, o que mudou na construção foi desenhado nas pilotos 23 a 31, aprovado e promovido pro canvas (v503), e o protótipo foi publicado na Vercel. Em 01/12, as pilotos 33 a 38 (os controles do Ao vivo, a dica do desenho no ponteiro, funcionário e o ativo no padrão, a UC e a UO por extenso, o calendário de um mês e o Replay sem o Rotas no mapa e com o Raio nos Pontos de parada) foram aprovadas e promovidas (v524): os quadros que diferiam do protótipo viraram ele fotografado. Ainda em 01/12, as pilotos 39 a 41 (o recorte com valor no Mais filtros, a busca em foco, o domingo primeiro, a gaveta, o antes e o depois no Log, a UC por extenso na Consulta por ponto e o Replay com o ativo no padrão, as listas com busca, as rotas lado a lado e a tela cheia) foram feitas e promovidas no mesmo pedido (v528), com as regras novas nas folhas do design system. Em 02/12, a piloto 42 (a lista de escolha sem a dica do teclado, a lei P15) a 43 (o card Parada do Replay com o ativo no cabeçalho) e a 44 (a rota inteira no mapa, as Paradas da rota e as dicas do player) foram feitas e promovidas do mesmo jeito (v530, v531 e v533). Em 04/12, o canvas inteiro do web virou o protótipo fotografado nas cores do M2 (v551): os 399 quadros e as fotos do palco, numa página por grupo do menu, com o tablet e o celular na linha da tela, como o M2 se organiza; o design system do web passou a ser o M2 Design System, instalado no canvas, e as 22 folhas de antes foram pro Descarte.

## O problema

A torre de uma transportadora precisa saber, a qualquer hora, o que estava previsto, o que aconteceu e por quê, entrega por entrega, e provar isso pro cliente. Hoje a rota mora numa planilha, a programação do dia noutra, o rastreador mostra um ponto no mapa sem dizer se ele está atrasado, e a não-entrega só aparece quando o cliente reclama. O previsto e o realizado nunca se encontram no mesmo lugar.

## A resposta

**Um dado só, do plano à prestação de contas.** A rota prevê, a programação materializa a viagem, o app do motorista produz o realizado e a evidência, o monitoramento concilia e os relatórios agregam. Cada tela é um momento desse mesmo dado:

1. **Planeja** as áreas (de operação, de alerta e proibidas, desenhadas no mapa ou importadas em KML), as rotas (a sequência das paradas, importada de planilha ou montada no mapa) e os parâmetros da operação.
2. **Programa o dia**: a escala de cada rota com o veículo, o motorista e o auxiliar, validada e publicada pros aparelhos.
3. **Acompanha ao vivo** cada veículo no mapa, com a etapa da viagem, a próxima parada e a pontualidade, por UO ou por rota.
4. **Reconstitui o que aconteceu** no Replay, tocando o trajeto de cada ativo no período, e no Controle de passagem, que diz quem passou por um ponto e quando.
5. **Concilia a viagem**: o previsto contra o realizado, parada por parada, com as fotos da entrega e as exceções (corrigir o km, justificar a não-entrega, cancelar).
6. **Trata o que saiu do plano**: os alertas de violação e as ocorrências do motorista, com a tratativa, e os registros de entrada e saída das áreas.
7. **Presta contas** com os indicadores do dia, os 13 relatórios e o Log de alterações de quem mudou o quê.

<p align="center">
  <img src="05-recursos/readme/telas.png" alt="Quatro telas do sistema: o Ao vivo com o painel dos ativos e o mapa, a Gestão de viagens com o previsto e o realizado da R-014, as Violações e ocorrências com a fila de alertas e os Indicadores operacionais do dia" width="860">
</p>
<p align="center"><sub>O Ao vivo · a viagem conciliada · a fila de alertas · os indicadores do dia</sub></p>

## As escolhas de design

- **O previsto e o realizado, cada um com a sua cor.** O accent marca só o previsto; o primary marca o realizado e a ação. Nenhum dos dois decora.
- **O estado é a mesma tela com outro dado.** O vazio, o carregando, o erro e o volume grande são a tela com o caso do mock, nunca outra tela montada à parte.
- **O filtro que falta é pedido, não adivinhado.** Sem a UC, a data ou o período, a tela pede o que falta no lugar da lista (C-156), e todo chip preenchido tem o X (C-155).
- **Tudo responde.** Todo controle que aparece faz alguma coisa ou diz por que está bloqueado, no mouse, no teclado e no toque.
- **O Replay no modelo do M2.** O player toca de verdade o trajeto do mock, sem régua nem relógio, e as paradas seguem o instante tocado; a Gestão de viagens usa o mesmo player, e o Controle de passagem não tem player (C-223 a C-227).
- **O mesmo objeto, a mesma peça.** O veículo, a parada, o cartão da parada e o ponto da UO são iguais e com o mesmo dado no Ao vivo, no Replay, na Gestão de viagens, no Controle de passagem e nos alertas.
- **Dois temas, um desenho.** O escuro é o padrão da torre; o claro nasce dos mesmos tokens, e só as cores mudam.

<p align="center">
  <img src="05-recursos/readme/temas.png" alt="A Gestão de viagens nos dois temas: no escuro, o padrão da torre, e no claro, nascido dos mesmos tokens" width="860">
</p>

As decisões de construção, cada uma com o contexto e a consequência, estão em [`07-decisoes/`](07-decisoes/), e as tomadas quando o desenho não mostrava o controle aberto, em [`09-interacao/decisoes.md`](09-interacao/decisoes.md).

## Do desenho ao código

O protótipo não imita o design: ele é o design rodando.

- **O design system em código.** Os 129 tokens são CSS, e o tema claro nasce do escuro trocando só as cores. As peças são componentes React construídos no projeto, sem biblioteca de componentes de fora, com o mesmo DOM e as mesmas classes dos quadros. Os tokens também saem em JSON.
- **A fidelidade medida.** Cada uma das 399 referências é fotografada no Chromium e comparada pixel a pixel com o HTML do quadro, no mesmo navegador: hoje, 393 passam (as 6 que não passam são o ícone de carregando que gira, no T05-06 e no T12-04, nos três aparelhos). Toda diferença que sobra tem um nome e um motivo, no `CHANGELOG.md` e no [relatório](06-prototipo/relatorio.md).
- **O responsivo em qualquer largura.** Uma varredura abre cada tela de 320 a 2560, de 16 em 16, e reprova rolagem de lado, texto cortado sem reticências e peça por cima de outra. As tabelas medem a própria largura e trocam de arranjo pra caber no cartão.
- **As varreduras de regra.** Uma checagem reprova cor, duração, curva ou sombra fora dos tokens, travessão, tocável sem nome acessível e alvo de toque menor que 44 com o dedo.
- **Mesma entrada, mesma saída.** O relógio fica parado em 17/09/2026, 11:20, e nada é aleatório. Cada print é reproduzível, e nada se guarda no navegador: recarregou, volta ao dia do mock.
- **O movimento dentro das leis.** Os tempos e a curva saem dos tokens, a saída é mais rápida que a entrada, e a opção de reduzir movimento é respeitada. O palco tem o modo Lento, que estica tudo dez vezes.

<p align="center">
  <img src="05-recursos/readme/pecas-do-mapa.png" alt="As peças do mapa na folha 11 do design system: o veículo em cada estado, as paradas, os lugares e pinos, os alertas, as áreas e as linhas do previsto, do realizado e do ocioso" width="860">
</p>
<p align="center"><sub>As peças do mapa, da folha 11: tudo o que pousa no mapa, em cada estado, em tamanho real</sub></p>

**As tecnologias:** **React 18**, **Vite** e **React Router**, os ícones do **Lucide**, a fonte **Inter**, a leitura de planilha com **read-excel-file**, a comparação visual com **Playwright** e a publicação na **Vercel**.

## O método com IA

O protótipo foi construído por um agente de IA (Claude Code) sob a direção do designer, a partir de um design já fechado no canvas. O agente constrói o que está descrito, sem redesenhar: estuda a pasta inteira, mede antes de afirmar e nomeia cada desvio. Quando o desenho não mostra um controle aberto, a decisão sai da peça do design system e do dado do mock, e fica registrada.

As regras que governam o agente estão no [`CLAUDE.md`](CLAUDE.md), o pedido inteiro, fase por fase, no [`06-prototipo/prompts/PROMPT-PRO-CODE.md`](06-prototipo/prompts/PROMPT-PRO-CODE.md), e o método, no [`PROCESSO.md`](PROCESSO.md).

## O protótipo

O protótipo roda no navegador, no computador, no tablet e no celular. O responsivo é o real: encolha a janela pra ver o tablet e abra no celular pra ver o celular.

- **Espaço + Enter** abre o palco: a lista das 13 telas e de cada referência, o tema, o movimento (Normal, Lento ou sem movimento) e o formato (a janela, o tablet, o celular ou uma largura livre);
- cada tela, momento e estado tem um endereço próprio (`/parametros?ref=T04-12`, `/ao-vivo?ref=T05-07`);
- tudo funciona dentro da tela, e nada se salva: trocou de tela ou recarregou, ela volta ao dia do mock.

**Publicado em [mobs2-logistica-web-prototipo.vercel.app](https://mobs2-logistica-web-prototipo.vercel.app)**, que se atualiza sozinho a cada push na `main`.

## O handoff

O projeto vai pro desenvolvimento com uma ficha por tela (o comportamento, os estados, os textos exatos, o movimento e o responsivo), a matriz de cada controle, o design system em CSS e JSON, o contrato dos dados, o guia de comparação contra o desenho e o que o protótipo simula, pra ninguém copiar a simulação. O guia está em [`08-handoff/`](08-handoff/README.md).

## O material do projeto

| O quê | Onde |
|---|---|
| o GIF do caminho da torre | [`05-recursos/readme/caminho-do-heroi.gif`](05-recursos/readme/caminho-do-heroi.gif) |
| as telas, os dois temas e as peças do mapa, em imagem | [`05-recursos/readme/`](05-recursos/readme/) |
| a imagem de capa, em 1280 × 640 | [`05-recursos/readme/previa-social.png`](05-recursos/readme/previa-social.png) |
| as 22 folhas do design system | [`03-design-system/folhas/`](03-design-system/folhas/) |
| cada tela, momento e estado, nos três aparelhos | `02-telas/*/quadros/` |
| o produto em uma página | [`01-produto/historia.md`](01-produto/historia.md) |
| quem usa | [`01-produto/usuario.md`](01-produto/usuario.md) |
| os princípios e o vocabulário | [`01-produto/dominio.md`](01-produto/dominio.md) |
| os fluxos | [`01-produto/fluxos.md`](01-produto/fluxos.md) |
| as decisões | [`07-decisoes/`](07-decisoes/) e [`09-interacao/decisoes.md`](09-interacao/decisoes.md) |
| o responsivo, tela por tela | [`10-responsividade/`](10-responsividade/) |
| o relatório da construção | [`06-prototipo/relatorio.md`](06-prototipo/relatorio.md) |
| o que mudou na construção e vai pro desenho | [`08-handoff/para-o-claude-design.md`](08-handoff/para-o-claude-design.md) |
| o método | [`PROCESSO.md`](PROCESSO.md) |
| as versões, com as datas | [`CHANGELOG.md`](CHANGELOG.md) |

## O repositório

```
01-produto/          por que existe, pra quem, os princípios, as histórias e os fluxos
02-telas/            uma pasta por tela: ficha, estados, textos, movimento, responsivo e os quadros nos três aparelhos
03-design-system/    tokens (os dois temas), leis, movimento, componentes, notas de construção e as 22 folhas
04-dados/            o contrato, os formatos, o mock, as divergências e o gate que os confere
05-recursos/         a fonte, a marca, os ícones, o mapa de Belo Horizonte, o CSS dos quadros e as imagens do README
06-prototipo/        o protótipo navegável em app/, o palco, as amostras, os prompts e o relatório da construção
07-decisoes/         o porquê de cada decisão de construção
08-handoff/          o handoff: o guia do dev, a comparação contra o desenho, os testes prontos e o que vai pro desenho
09-interacao/        o que cada controle faz quando o quadro não mostra, e as decisões tomadas na construção
10-responsividade/   o responsivo em qualquer largura: as regras, as peças, cada tela por faixa e as fotos de prova
```

A ordem de leitura de cada perfil, a do agente que constrói e o mapa da pasta estão no [`GUIA-DE-LEITURA.md`](GUIA-DE-LEITURA.md).

## Rodar localmente

```bash
cd 06-prototipo/app
npm install
npm run dev
```

Abre em `http://localhost:5173`. Na mesma pasta, `npm run build` gera o build de produção, `npm run preview` mostra o build, e `npm run gate` confere o mock. Na Vercel, o projeto usa `06-prototipo/app` como raiz e publica a `main` sozinho.

As conferências (fidelidade, varreduras, responsivo, interação, movimento e palco) estão nos [testes prontos](08-handoff/testes-prontos.md).

## Equipe e uso

**Equipe da MOBS2:**
- design de produto, design system e protótipo: Luiz Felipe Silva Correia, designer de produto.

**Uso:** o produto, o design e o código são da **MOBS2 COMERCIO E SERVICOS LTDA - EPP**, e este repositório é da empresa. O conteúdo é para consulta: usar em outro produto, copiar ou distribuir depende de autorização da empresa. Os termos estão no [`LICENSE`](LICENSE).

**O que é de terceiros** segue a licença de cada um:
- a fonte **Inter**, sob a SIL Open Font License 1.1, com o texto da licença em [`05-recursos/fontes/`](05-recursos/fontes/);
- os ícones do **Lucide**, sob a licença ISC;
- o estilo do mapa segue o do **Google Maps**, que é o mapa do produto; a base de Belo Horizonte do protótipo foi desenhada no projeto, a partir de latitude e longitude, e não chama o Google.
