# O palco do protótipo

O palco é o bastidor do protótipo: um painel lateral que abre por comando, por cima do sistema, pra escolher a tela, o momento ou o estado, o tema, o formato e o ritmo do movimento. Ele é do protótipo, não do produto: quando está fechado, o que aparece na janela é o sistema e mais nada.

Decidido pelo diretor em 27/11/2026: o palco tem de ser simples e sutil, abrir com **Espaço + Enter**, ter o X como o palco do app do motorista, lembrar aquele palco, e o protótipo abre com um aviso que explica o comando e diz que aquilo é uma simulação. O aviso não pode ter cara de sistema.

As decisões estão em `prototipo.md` (P-01 revista e P-15 a P-18). Este arquivo é a especificação.

## O desenho

O palco está desenhado no canvas (a prancha "Palco · o protótipo da web", na página Web · Telas, ao lado da T00) e veio pra pasta em `palco/`:

| Arquivo | O que mostra |
|---|---|
| `palco/png/PK-01-aviso-de-abertura.png` | o aviso, sobre a tela em que o protótipo abre, com o véu |
| `palco/png/PK-02-painel-aberto.png` | o painel aberto por cima do Ao vivo, sem véu: a tela, os momentos e estados, o tema, o formato e o movimento |
| `palco/png/PK-03-formato-tablet.png` | o formato Tablet: a moldura de 1024 × 768 na mesa, com o rótulo |
| `palco/png/PK-04-formato-celular-com-o-painel.png` | o formato Celular, com o painel aberto ao lado |
| `palco/png/PK-05-formato-livre.png` | o formato Livre: as alças e os atalhos de largura |
| `palco/png/PK-06-aviso-e-aba-no-celular.png` | no celular de verdade: o aviso com o texto do toque e a aba na borda direita |
| `palco/palco.html` | a prancha inteira, pra abrir no navegador e medir |
| `palco/palco-referencia.css` | o CSS do desenho, com os tokens `--palco-*` |

Os fundos dos quadros são fotos dos quadros da T05; o que vale neles é a camada do palco. O desenho é proposta do arquiteto a partir do pedido do diretor, e o protótipo segue ele até o diretor dizer outra coisa. A fidelidade do palco se confere no olho e na medida (larguras, alturas, tokens), sem a comparação de pixel das telas.

## O que nunca muda

- **O palco não entra na tela do sistema.** Ele mora numa raiz própria (`#palco`), irmã da raiz do app, e nenhuma peça do produto sabe que ele existe. Nada do palco aparece nas fotos de fidelidade.
- **O palco não usa os tokens nem a fonte do produto.** Ele tem os tokens dele (abaixo) e a fonte do sistema do aparelho. É de propósito: quem olha sabe na hora o que é o SGF Logística e o que é o protótipo.
- **O palco não guarda nada no navegador.** O que ele escolhe vai pro endereço, como o recorte das telas (P-03).
- **O sistema continua vivo com o palco aberto.** Sem véu: dá pra clicar na tela de trás com o painel aberto e ver o estado mudar.

## O comando

| Onde | Como abre e fecha |
|---|---|
| Com teclado | **Espaço + Enter**: com a barra de espaço apertada, apertar Enter. O mesmo comando fecha. Esc também fecha |
| No toque (sem teclado) | uma aba fina na borda direita, no meio da altura, que só existe com `pointer: coarse` ou com `?palco=1` no endereço. Tocar nela abre; o X fecha |
| Pelo endereço | `?palco=1` abre a página com o painel aberto |

- Com o foco num campo de texto, o comando não vale: o espaço e o Enter são do campo. Esc ou um clique fora devolvem o comando.
- O Enter do comando não chega no sistema (não aciona botão, não envia formulário). O espaço que desceu antes também é desfeito se tiver rolado a página.
- Ao fechar, o foco volta pra onde estava.
- Dentro da moldura de tablet e de celular (abaixo), o comando funciona igual: a tela de dentro repassa pro palco.

## O aviso de abertura

Toda vez que o protótipo carrega, antes de qualquer coisa, aparece o aviso, no meio da janela, sobre um véu neutro. Ele some no OK (ou Enter) e não volta até recarregar. Sem ele, quem recebe o link pensa que está num sistema de verdade.

Texto exato:

- Sobretítulo: `PROTÓTIPO`
- Título: `Isto é uma simulação do SGF Logística`
- Parágrafo 1: `As telas funcionam, mas os dados são de exemplo: nada aqui é salvo nem enviado. O dia é sempre quinta, 17/09/2026, às 11:20.`
- Parágrafo 2, com teclado: `Pra escolher a tela, o estado, o tema e o formato, aperte` e as duas teclas desenhadas, `Espaço` `+` `Enter`. `O painel abre na lateral e fecha no X.`
- Parágrafo 2, no toque: `Pra escolher a tela, o estado, o tema e o formato, toque na aba da borda direita. O painel fecha no X.`
- Linha miúda: `Este aviso é do protótipo, não do sistema.`
- Botão: `OK, entendi`

Regras:

- Largura de 440, no meio da janela, com 28 de respiro por dentro; no celular, com 16 de cada lado.
- Com o aviso aberto, o comando do palco não vale e o foco fica no botão.
- `?aviso=0` no endereço abre sem o aviso. Os testes de fidelidade sempre usam.
- O "Sobre o protótipo", no rodapé do painel, abre o aviso de novo.

## O painel

Vem da borda da direita, por cima do sistema, com 360 de largura e a altura inteira da janela. No celular de verdade, ocupa a largura toda menos 24.

De cima pra baixo:

1. **Cabeçalho, preso**: o sobretítulo `PROTÓTIPO`, o título `SGF Logística web` e o X (botão de 32, com o nome acessível "Fechar o painel do protótipo").
2. **Tela**: uma lista de escolha com as 13 telas, na ordem do menu, com o código e o nome (`T05 · Ao vivo`). Escolher leva pro endereço da tela, sem referência.
3. **Momentos e estados desta tela**: a lista das referências da tela escolhida, em três grupos, cada linha com o código e a descrição do quadro (`T05-02 · V-014 em foco, com o cartão`):
   - `Como abre`: uma linha só, a tela sem referência;
   - `No fluxo`: a tela e os momentos, na ordem do canvas;
   - `Estados`: os estados, na ordem do canvas. Os casos de volume entram aqui, no fim, com o que são (`T05-09 · frota de 24 ativos · a lista do painel no topo`).
   A linha marcada é a referência do endereço. Escolher uma linha abre `?ref=`. A lista rola por dentro do painel; o cabeçalho e os blocos de baixo ficam presos. Os nomes saem de `02-telas/quadros.json` (o campo `desc` do computador), nunca digitados.
4. **Tema**: `Escuro` e `Claro`. É a mesma chave do menu da conta (P-11): muda o `?tema=`.
5. **Formato**: `Janela`, `Tablet`, `Celular` e `Livre` (seção abaixo).
6. **Movimento**: `Normal`, `Lento` e `Desligado` (seção abaixo).
7. **Rodapé, preso**: as duas teclas desenhadas e `abre e fecha`; o link `Sobre o protótipo`; e a linha `canvas v493 · 28/11/2026`, que vem de `06-prototipo/versao.json`.

Teclado dentro do painel: Tab percorre os blocos; setas pra cima e pra baixo andam na lista; Enter e Espaço escolhem; Esc fecha. Tudo com anel de foco.

## O formato

O formato é a moldura em que o sistema é mostrado. A responsividade é da tela, não do palco: o palco só muda o tamanho da janela que a tela enxerga.

| Formato | O que faz |
|---|---|
| `Janela` (padrão) | o sistema ocupa a janela do navegador inteira. É o jeito de ver o responsivo de verdade: encolher a janela é o teste |
| `Tablet` | o sistema roda numa moldura de 1024 × 768, no meio de uma mesa neutra |
| `Celular` | o sistema roda numa moldura de 390 × 844 |
| `Livre` | a moldura tem alça na borda direita e na de baixo: arrastar muda a largura (de 320 até a da janela) e a altura (de 480 até a da janela). Em cima da moldura, atalhos de largura: 360, 390, 768, 1024, 1280, 1366, 1440 e 1920 |

- A moldura é um `iframe` do próprio protótipo, no mesmo endereço, com `moldura=0` (a instância de dentro não tem palco nem aviso). Assim a tela de dentro tem a largura de verdade daquele aparelho, e toda regra de `10-responsividade/` vale sem nenhum código a mais.
- Em cima da moldura, à esquerda, o rótulo do tamanho (`Tablet · 1024 × 768`), que muda ao vivo no `Livre`.
- Moldura maior que a janela encolhe pra caber, e o rótulo diz a escala (`1920 × 1080 · em 62%`).
- A moldura não tem desenho de aparelho: só o contorno de 1 e a mesa. Quem quiser ver no celular de verdade abre o link no celular.
- No endereço: `formato=tablet`, `formato=celular` ou `formato=livre&l=1180&a=820`.

## O movimento

| Chave | O que faz |
|---|---|
| `Normal` | os tokens de duração como estão |
| `Lento` | multiplica por 10 as durações de 120, 180, 220 e 600, e a espera da dica. Serve pra ver de onde cada camada vem e pra conferir contra a folha 21 |
| `Desligado` | zera as durações, como o reduzir movimento do aparelho (M9) |

No endereço: `movimento=lento` e `movimento=desligado`. A chave só troca o valor dos tokens na raiz do app; nenhum componente sabe dela.

## A cara do palco

Neutro, quieto e diferente do produto. Os valores abaixo são os tokens do palco: moram em `06-prototipo/app/src/palco/palco.css`, com o prefixo `--palco-`, e são a única exceção à regra de usar só os tokens do produto, porque o palco não é o produto.

| Token | Valor | Onde |
|---|---|---|
| `--palco-fundo` | `#1f1f1f` | o painel e o cartão do aviso |
| `--palco-fundo-2` | `#2a2a2a` | o campo, a linha com o mouse em cima, a tecla desenhada |
| `--palco-mesa` | `#333333` | a mesa atrás da moldura (a mesma cinza do canvas) |
| `--palco-borda` | `#3d3d3d` | bordas e divisórias |
| `--palco-moldura` | `#5c5c5c` | o contorno de 1 da moldura do formato, sobre a mesa |
| `--palco-tinta` | `#f5f5f5` | texto |
| `--palco-tinta-2` | `#bdbdbd` | texto de apoio |
| `--palco-tinta-3` | `#8a8a8a` | sobretítulos e a linha miúda |
| `--palco-marcado` | `#f5f5f5` com a tinta `#141414` | a opção marcada dos alternadores e o botão do aviso |
| `--palco-foco` | `#ffffff` | o anel de foco, de 2 com folga de 2 |
| `--palco-veu` | `rgba(0, 0, 0, 0.6)` | o véu do aviso (o painel não tem véu) |
| `--palco-sombra` | `0 16px 48px rgba(0, 0, 0, 0.55)` | o painel e o cartão do aviso |
| `--palco-raio` | `10px` | o cartão do aviso, os campos e os alternadores; o painel é reto |
| `--palco-fonte` | `ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif` | todo texto do palco |
| `--palco-mono` | `ui-monospace, SFMono-Regular, Menlo, monospace` | os sobretítulos, os códigos (`T05-02`) e as teclas |

- Texto de 13 com linha de 20; o título do painel de 15 com linha de 22 e o do aviso de 18 com linha de 26, os dois em peso 600; sobretítulos de 11, em maiúsculas, com espaço entre as letras; a linha miúda de 12.
- A tecla desenhada tem 22 de altura, raio de 6, a borda do palco e a letra mono de 11.
- As linhas da lista têm 30 de altura; a marcada fica com o fundo claro e a tinta escura, como a opção marcada dos alternadores.
- No celular de verdade, o rodapé do aviso empilha: a linha miúda em cima e o botão na largura toda, com 40 de altura.
- Nenhuma cor da marca do SGF, nenhum ícone do produto além do X (um X de traço simples) e nenhuma sombra do produto.
- O palco é sempre escuro e neutro, com o sistema no claro ou no escuro.
- O movimento do palco é o do sistema: o painel vem da borda em 220 e volta em 180; o aviso aparece e sobe 8 em 220 e some em 180. Com a chave em `Lento`, o palco não fica lento: só o sistema.

## O endereço, inteiro

| Parâmetro | Valores | O que faz |
|---|---|---|
| `ref` | uma referência (`T05-07`) | abre a tela montada naquele quadro (P-04). `estado` é aceito como sinônimo |
| `tema` | `claro` | abre no claro (P-11) |
| `palco` | `1` | abre com o painel aberto e, no toque, mostra a aba |
| `formato` | `tablet`, `celular`, `livre` (com `l` e `a`) | a moldura |
| `movimento` | `lento`, `desligado` | a chave do movimento |
| `aviso` | `0` | abre sem o aviso |
| `moldura` | `0` | uso interno: a instância de dentro da moldura |
| `palco` | `0` | uso interno: as fotos de fidelidade. Nada do palco aparece, nem a aba do toque (o toque emulado do teste a mostraria); P-24 |

## Como conferir

- Carregar a raiz: o aviso aparece, o OK fecha, o sistema está por baixo, inteiro e sem nada do palco.
- Espaço + Enter abre o painel; de novo, fecha; Esc fecha; o X fecha; o foco volta.
- Com o foco na busca de uma tela, o comando não abre nada e o texto do campo fica certo.
- Em cada uma das 13 telas, a lista de momentos e estados tem exatamente as referências do `quadros.json` daquela tela, e cada linha abre o quadro certo.
- Tablet e Celular mostram a tela como os quadros de tablet e de celular; Livre, arrastando de 320 a 1920, nunca mostra barra de rolagem de lado na página nem texto cortado.
- Lento deixa ver cada camada entrar de onde a folha 21 diz.
- As fotos de fidelidade (`?ref=…&aviso=0&palco=0`) não têm um pixel do palco.
