# Responsivo · SGF Logística web

O código é fluido. Os quadros (desktop 1440 × 1024, tablet 1024 × 768 deitado, celular 390 × 844) são pontos de prova, não tamanhos fixos: entre eles vale a faixa, de 320 a 2560 (C-222). Fonte no canvas: folha 04 (Entre os quadros e Onde rola), folha 06 (P8, P10, P11 e P12), folha 16 (Mais filtros) e folha 17 (Tablet e celular). O que vale entre os quadros e fora deles, peça por peça e tela por tela, com as larguras da conferência e as fotos, está em `../10-responsividade/`.

## Faixas de largura (px do navegador)

| Largura | O que muda |
|---|---|
| 2560 ou mais | O teto: tabela e página de lista param de crescer e ficam alinhadas à esquerda, junto da toolbar. O mapa continua ocupando a tela toda. |
| 1440 a 2559 | A base. Mapa e tabela crescem com a janela; a largura que sobra vai pras colunas de texto, e número fica no tamanho dele. Painel, modal, folha e formulário ficam no tamanho do desenho. Nos Indicadores entra mais cartão por linha, sem esticar. |
| 1200 a 1439 | Sidebar fixa. Abaixo de 1440 o respiro da célula cai de 12 pra 8, e em 1366 nenhuma tabela rola pro lado (P8). |
| 768 a 1199 | Sidebar na gaveta (C-25), a toolbar cede pro Mais filtros (folha 16) e a tabela larga rola dentro do cartão, com a 1ª coluna presa (P8); o rodapé da paginação fica fora do cartão e não rola de lado. O tablet deitado e o em pé caem aqui. |
| abaixo de 768 | Celular (folha 17): a tabela vira cartão, o painel vira folha de baixo e o modal, tela cheia; a paginação vira o Mostrar mais. De 480 a 767, os cartões vão em duas colunas quando cabem dois de 320 (`../10-responsividade/regras.md`). |

## Regras que valem em qualquer faixa

- **Px do navegador, não da tela.** Zoom e escala do sistema caem sozinhos na faixa certa: notebook de 1920 em 125% abre com 1536; em 150%, com 1280.
- **Nada centralizado com faixa vazia dos lados.** É ferramenta de operação: a largura é pra usar. O teto de 2560 alinha pela esquerda.
- **Altura curta.** Em 1366 × 768 sobram uns 650 de altura com as barras do navegador e do Windows. Tela de mapa ocupa a altura da janela e o painel rola por dentro; a tabela prende o cabeçalho; modal e popover nunca passam da janela, com título e rodapé presos e o meio rolando (popover até 24 do fim da janela, folha 16). Uma rolagem por área (P11), com a barra no que anda (C-211).
- **Toque.** Alvo de 44 por `pointer: coarse` em qualquer largura, sem mudar o desenho (C-29).
- **A toolbar decide sozinha.** Cada tela declara os filtros (folha 16, O filtro de cada tela); a toolbar mede a largura e manda pro Mais filtros do último pro primeiro, com o que abre com valor por último. Nenhuma tela monta toolbar à mão.
- **Mapa menor enquadra, não corta** (C-35): ponto inteiro ou fora, nunca meio embaixo de controle, painel, cartão ou folha; a cerca conta junto com a UO (C-132).
- **Uma folha por vez no celular** (C-132): a folha que sobe por cima do painel (card, Painel do CD, Camadas) cobre ele inteiro, e só uma alça fica à vista; a que pede escolha (favoritos, filtro, menu) vem com véu sobre o mapa e o painel.
- **Estados em qualquer faixa** (C-56, C-67): o estado ocupa o lugar e o tamanho do que substitui. Quando a lista fica curta (tablet, celular), a página rola e o estado aparece inteiro, com o botão; o quadro mostra o fim rolado. No celular, o estado fica numa caixa no lugar dos cartões e, em Planejamento, sem o botão de criar.
- **Abas que não cabem rolam** e a aberta fica inteira à vista, fora do degradê (C-67).

## Prova no código

Print de cada tela, em cada estado dos quadros (tela, momentos e estados: vazio, sem resultado, carregando, erro, sem acesso, sem atualização e o filtro que falta), nestes tamanhos; a lista completa, com 15 tamanhos e a varredura de 16 em 16, está em `../10-responsividade/larguras.md`:

| Tamanho | Por quê |
|---|---|
| 1280 × 720 | notebook pequeno, e o 1920 em 150% |
| 1366 × 768 | o notebook mais comum; P8 e altura curta |
| 1536 × 864 | 1920 em 125%, o mais comum dos notebooks com Windows |
| 1920 × 1080 | monitor da torre |
| 2560 × 1440 | monitor grande; o teto |
| 1024 × 768 | tablet deitado (quadro) |
| 768 × 1024 | tablet em pé (sem quadro, faixa de 768 a 1199) |
| 390 × 844 | celular (quadro) |

O que reprova: texto cortado no meio de um bloco (P4), página rolando pro lado, ponto do mapa cortado ou meio embaixo de controle, popover ou modal passando da janela, alvo de toque menor que 44 no touch.

## Acertos do tablet (16/10, noite, C-75)

- Painel da viagem na Gestão de viagens: em 600 o ativo e o funcionário não cabem do lado do título; vão inteiros pra uma linha embaixo dele, e o cabeçalho fica com 72 (o mapa perde 20 e o cartão continua com 584).
- Contato do destinatário (passo 3 da Nova área): quebra só entre o telefone e o e-mail; cada parte fica inteira.
- Replay: sem quadro no tablet e no celular desde 28/11; vale `T06-replay/responsivo.md` (C-227).
- Mapa em página que rola: nenhum rótulo cruza a borda de baixo do quadro (entra uma faixa de obstáculo na altura da dobra), e parada não fica cortada nela: ou aparece inteira, ou fica toda embaixo.
