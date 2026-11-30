# C-230 · A UC e a UO ficam na sigla no chip, e a lista tem a largura do que mostra

Seção: Filtros (folhas 07 e 16) · toda tela com barra de filtros

## Contexto

O Felipe, em 03/12, olhando a barra de filtros: "tem alguns filtros muito grandes, não? Tipo o de status, o de uso; a UO também está muito grande, e a UC também tem coisa muito extravagante". E pediu: "melhora essa parte também".

Medido em 1920 × 947: a UC preenchida tinha 332 de largura (`Unidade de controle: Operação Belo Horizonte`), e a UO vazia, 189 (`Unidade organizacional`; nas Rotas, 244, `Unidade organizacional de saída`). A lista que o chip abre tinha 340 qualquer que fosse o conteúdo: a do Uso (duas opções, 148 de conteúdo) e a do Status (168) abriam com mais da metade vazia, e a múltipla tinha um rodapé de 45, vazio, esperando a primeira caixa.

## Decisão

1. **A UC e a UO ficam na sigla no chip**, em toda barra e em todo tamanho: `UC: Operação Belo Horizonte`, `UO`, `UO de saída`. O nome inteiro fica na dica (no mouse e no foco), pro leitor de tela, no título e na busca da lista que o chip abre, no rótulo do campo do Mais filtros e da folha do celular, e nas frases (P14, revista). A barra perde o primeiro degrau de quando falta lugar (o nome inteiro que virava a sigla); os outros ficam na mesma ordem.
2. **A lista do chip tem a largura do que ela mostra:** de 224 (a largura do menu) a 340 (o popover de filtro); com a busca, de 280, ou mais, pra frase da busca caber inteira. Nunca mais estreita que o chip; no Mais filtros, com a largura do campo. A largura sai ao abrir e fica enquanto a lista está aberta: a busca não estreita a lista, e o vazio da busca quebra a linha em vez de cortar. Se a lista rola, a barra (12, C-211) entra na largura. O calendário da Data (340) e o do Período ficam nos tamanhos deles.
3. **O rodapé da múltipla só aparece com o que contar:** os marcados, com o Limpar, ou o limite atingido. Aberta pra cima, a lista guarda o lugar dele, pra nada subir quando a primeira caixa marca (com a lista aberta, nada muda de lugar).
4. **O chip com valor segue aceso**, como a folha 07: o fundo primary-soft, a borda e o texto em primary. No mesmo dia ele foi feito neutro (o fundo e a borda um degrau acima do vazio, o valor em destaque), e voltou a pedido do Felipe: "a cor dos chips sumiu quando está com conteúdo".

## Por quê

- **A sigla é a palavra da torre, e o nome inteiro continua a um gesto.** UC e UO são os termos do SGF. Quem não conhece aprende na dica, no título da lista que o chip abre (que o toque também vê) e nas frases. Com o nome inteiro, a UC e a UO eram os chips mais largos da barra, e os que menos mudam.
- **A lista do tamanho do conteúdo**, como o menu e o select do navegador: a curta abre curta, perto do chip, e a longa vai até 340. A largura travada evita a lista mudando de tamanho embaixo do cursor enquanto se digita.
- **Sem faixa vazia.** O rodapé vazio embaixo da lista parecia faltar alguma coisa; ele aparece quando tem o que dizer, como o Aplicar do marcador do Gmail, que só aparece depois da mudança.
- **A cor mostra, sem ler, o que está filtrado.** Apagado, o chip com valor se perdia entre os vazios, e a pessoa não via de longe que a tela mostra um recorte.

## Medido

Em 1920 × 947, antes e depois: a UC preenchida, de 332 pra 227; a UO vazia, de 189 pra 64; a UO de saída das Rotas, de 244 pra 119. A lista do Uso, de 340 pra 224; a do Status das Áreas, 224; a do Status da Gestão de viagens, 224 × 316, sem o rodapé vazio (antes, 340 × 361); a da UO e a da UC, 280, com a busca; a do Alerta, 279; a do Ativo, 298, com a frase da busca inteira, e 310 quando rola (com a barra); a do Usuário do Log, 283; a do campo do Mais filtros, 310, a largura do campo. Nenhuma opção cortada e nenhuma frase de busca cortada nas 41 listas de chip das telas, nem com a lista rolando numa janela de 360 de altura. A largura é medida arredondada pra cima (a fração de pixel arredondada pra baixo punha reticência na opção mais larga) e soma o que falta pra frase da busca caber, porque o campo da busca não entra na largura do conteúdo.

## Onde aparece

A barra de filtros de toda tela (`Toolbar` e `Chip`, em `06-prototipo/app/src/ds/Filtros.jsx`), a lista (`Opcoes`, `src/ds/Lista.jsx`) e a camada que a ancora (`Ancorado`, `src/ds/Ancorado.jsx`, com `ajusta`); o chip fora da barra (a consulta do Controle de passagem, o painel do Ao vivo e o passo do modelo da Nova área); o Mais filtros e a folha de Filtros do celular. As regras: `03-design-system/leis.md` (P14), `09-interacao/filtros.md`, `10-responsividade/regras.md` e `componentes.md`; os tokens `--popover-list-min-w` e `--popover-list-search-min-w` (`03-design-system/tokens.css`).

## Revista em 04/12/2026 (no código)

- **O item 1 foi desfeito: o chip da UC e da UO volta ao nome inteiro quando cabe.** O "extravagante" do pedido de 03/12 falava do tamanho das listas que o chip abria, não do nome no chip, e a sigla sempre foi uma leitura errada dele. Volta a P14 de 01/12: na barra, `Unidade de controle: Operação Belo Horizonte` e `Unidade organizacional` quando a barra cabe com eles, e virar a sigla é o primeiro degrau de quando falta lugar, antes de qualquer recorte ir pro Mais filtros. A conta é pela largura, não pelo valor: escolher um valor nunca tira chip da barra. Com a sigla, o nome inteiro fica na dica e pro leitor de tela; o título e a busca da lista, o rótulo do campo do Mais filtros e da folha do celular e as frases dizem sempre o nome inteiro. O chip do painel do Ao vivo e o do celular ficam na sigla; a barra da consulta do Controle de passagem faz a conta dela, com a nota do lado: o nome inteiro quando o chip inteiro e a nota cabem juntos. Os números da UC e da UO no Medido (332 pra 227, 189 pra 64, 244 pra 119) deixam de valer.
- **Os itens 2, 3 e 4 ficam:** a lista do tamanho do que mostra, o rodapé da múltipla só com o que contar e o chip com valor aceso.
- **Medido em 04/12:** em 1920, o nome inteiro em toda tela, menos nas Violações; em 1440, nas barras mais leves; em 1024, nos Parâmetros, no Replay, no Controle de passagem e nos Relatórios. No painel do Ao vivo e no celular, a sigla.
