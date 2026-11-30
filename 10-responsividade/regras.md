# O que vale entre os quadros

As faixas são as de `02-telas/responsivo.md`. Aqui está o que cada tipo de coisa faz quando a largura e a altura mudam, pra largura nenhuma ficar sem resposta.

## As faixas, em uma tabela

| Largura da janela | Arranjo | Aceite desenhado |
|---|---|---|
| 2560 ou mais | o teto: lista e tabela param de crescer e ficam à esquerda; o mapa segue ocupando tudo | sem quadro |
| 1440 a 2559 | a base do computador | 1440 × 1024 |
| 1200 a 1439 | computador apertado: sidebar fixa, respiro de célula menor, a toolbar começa a ceder pro Mais filtros | sem quadro (folha 04, "Entre os quadros") |
| 768 a 1199 | tablet: sidebar na gaveta, tabela larga rola dentro do cartão com a 1ª coluna presa | 1024 × 768 |
| 480 a 767 | celular largo e tablet pequeno em pé: o arranjo do celular, com os cartões em duas colunas quando cabem dois de 320 | sem quadro |
| 320 a 479 | celular | 390 × 844 |

Abaixo de 320 o sistema não é pensado; a página pode rolar de lado.

## O que cresce e o que não cresce

- **Cresce com a janela**: o mapa, a tabela (a largura que sobra vai pras colunas de texto), a área de conteúdo.
- **Não cresce**: a sidebar, o painel ao lado do mapa, o painel lateral, o modal, o popover, o cartão de indicador, os campos de formulário e as colunas de número, data e ação. Ficam no tamanho do desenho.
- **Nos Indicadores e nos Relatórios**, sobra de largura vira mais um cartão na linha, nunca cartão esticado.
- **Entre 1440 e 2560**, nada muda de arranjo: só cresce o que cresce.

## O que acontece quando não cabe

| Peça | Primeiro | Depois | Por último |
|---|---|---|---|
| Barra de filtros | a UC e a UO, que abrem com o nome inteiro, viram a sigla (P14); a busca encolhe até 200 e o indicador da direita encurta | os recortes vão pro Mais filtros, do último pro primeiro | no celular, tudo vira o botão Filtros, com a folha |
| Tabela | o respiro da célula cai de 12 pra 8 (abaixo de 1440) | a tabela rola dentro do cartão, com a 1ª coluna presa e a barra no pé (abaixo de 1200) | no celular, cada linha vira um cartão |
| Rodapé da lista | fica fora da rolagem lateral da tabela | os números das páginas somem antes das setas, se a largura for menor que a navegação | no celular, vira o Mostrar mais |
| Mapa com painel ao lado | o mapa encolhe; o painel fica | abaixo de 768, o painel vira folha de baixo sobre o mapa | |
| Mapa com lista embaixo (Áreas) | os dois dividem a altura; a lista guarda pelo menos 5 linhas e rola por dentro | em janela baixa, o mapa encolhe até a altura mínima dele e a página rola | no celular, mapa em cima e cartões embaixo |
| Lista com o detalhe embaixo (Gestão de viagens, C-229) | a lista inteira, e o detalhe leva o resto da janela, até 470 | a lista rola dentro do cartão, com o cabeçalho e o grupo presos, e o detalhe fica com 470; a lista guarda pelo menos o cabeçalho, o primeiro grupo e 3 linhas (não as 5 das Áreas: com 5, a janela do Full HD não cabe) | sem lugar nem pra isso, a lista fica inteira, o detalhe volta ao tamanho do desenho e a página rola; no celular, cartões com o Mostrar mais |
| Painel lateral que empurra | empurra a lista | abaixo de 1200, abre por cima, com véu | no celular, tela cheia com o voltar |
| Modal | fica no tamanho dele, no meio | com altura curta, o meio rola e o título e o rodapé ficam presos | no celular, tela cheia |
| Modal grande e assistente com mapa | duas colunas | abaixo de 1200, o mapa vai pra cima e o formulário pra baixo | no celular, só o que a folha 17 mantém |
| Popover e lista de escolha | abre embaixo; a lista do chip, com a largura do que mostra (de 224 a 340, e 280 com a busca, C-230) | sem espaço, abre em cima; passa da direita, alinha pela direita | no celular, vira folha de baixo |
| Abas | todas à vista | as que não cabem rolam de lado, com a aberta inteira à vista | igual |
| Cartões de indicador | tantos por linha quantos cabem no tamanho do desenho | quebram de linha, sem esticar nem encolher | um por linha |
| Título e subtítulo de tela | uma linha | o subtítulo vai pra linha de baixo | o subtítulo some se a ficha da tela deixar |
| Nome da UC e da UO (P14) | o nome inteiro (`Unidade de controle`, `Unidade organizacional`) no chip da barra e nas frases | o chip vira a sigla, com o nome inteiro na dica e pro leitor de tela; nas frases, o nome inteiro fica | no celular, a sigla no chip, e o nome inteiro no título da lista e nas frases |
| Texto de célula | uma linha | reticências com a dica (P4); o que quebra, até duas linhas (V11) | igual |

## A altura

- **Tela de mapa** ocupa a altura da janela inteira; o painel rola por dentro.
- **Tela de lista**: a página rola, com a topbar, a barra de filtros, as abas e o cabeçalho da tabela presos.
- **Altura curta** (até 720): modal, popover e folha nunca passam da janela. O popover vai até 24 do fim dela e rola por dentro.
- **Celular deitado** (altura até 480): a topbar e a barra de baixo, se houver, continuam; a folha de baixo ocupa no máximo a altura da janela menos a topbar.
- **O teclado do celular** nunca cobre o campo em foco nem o botão principal do formulário: a área útil é a que sobra acima do teclado.

## O que não depende da largura

- **O alvo de toque de 44** vale com `pointer: coarse` em qualquer largura: um notebook com toque em 1440 tem alvo de 44, sem mudar o desenho.
- **O mouse em cima** só existe com `hover: hover`: um tablet de 1024 não tem dica de mouse.
- **O zoom do navegador** é largura: 1920 em 150% é 1280. Nada trata zoom à parte.
- **A letra do sistema maior** (acessibilidade): os textos crescem até 200% sem cortar nem sobrepor; as medidas de bloco que dependem de texto usam altura mínima, não fixa.
- **O recorte de câmera e a barra do sistema** do celular: o conteúdo respeita a área segura nas quatro bordas.

## O que o código resolve e o desenho não

- A largura exata em que cada tela troca de arranjo, medida com o conteúdo de verdade (o nome mais comprido do mock, não o do quadro).
- O que acontece com o pior caso de texto: o nome de 60 letras, o endereço de duas linhas, o número de 7 dígitos. Cada peça é testada com o mais comprido do mock e com um texto de teste maior ainda.
- A ordem do foco e da leitura quando os blocos mudam de lugar.
- Girar o aparelho com um modal ou uma folha aberta: a camada continua aberta, no arranjo novo.
- Redimensionar a janela com tudo aberto: popover aberto fecha (folha 16); modal, painel e folha se rearranjam sem fechar e sem perder o que foi digitado.
