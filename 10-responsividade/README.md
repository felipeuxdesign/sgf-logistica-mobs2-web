# Responsividade

O sistema tem de funcionar em qualquer tamanho de tela, e não só nos três que o canvas desenha. Os quadros de computador (1440 × 1024), tablet (1024 × 768) e celular (390 × 844) são três pontos de prova; esta pasta diz o que acontece entre eles e fora deles, que é justamente o que o desenho não consegue mostrar e o código consegue.

Pedido do diretor em 27/11/2026: o responsivo tem de ser impecável, pra qualquer largura, partindo do tablet e do celular desenhados; e o Code cria esta pasta pra ajudar o dev, explicando tudo o que o desenho não mostra.

## Quem escreve o quê

| Arquivo | O que é | Quem escreve |
|---|---|---|
| `README.md` | este arquivo: a regra e o que a pasta tem de ter | o arquiteto (já está) |
| `regras.md` | o que vale entre os quadros e fora deles: as faixas, o que cresce, o que quebra, o que rola | o arquiteto (já está); o Code completa com o que a construção ensinar |
| `larguras.md` | as larguras e alturas em que toda tela é conferida, e o que reprova | o arquiteto (já está) |
| `componentes.md` | cada peça do design system e o que ela vira em cada faixa (a tabela, a toolbar, o painel, o modal, o mapa, as abas, o rodapé da lista), com a medida em que troca | o Code, depois de construir as peças |
| `telas/TNN.md` | uma por tela: o que muda em cada faixa, o que some, o que vira folha, a ordem dos blocos, e os pontos em que a tela troca de arranjo, com o porquê | o Code, depois de construir cada tela |
| `prova/` | a foto de cada tela em cada largura de `larguras.md`, nomeada `TNN-largura×altura.png`, e `prova/relatorio.md` com o que passou | o Code, na conferência |
| `decisoes.md` | o que foi decidido por falta de desenho, uma linha por decisão | o Code |

O que já existe e continua valendo: `02-telas/responsivo.md` (as faixas e as regras gerais), `02-telas/TNN/responsivo.md` (cada tela nos três quadros), as folhas 04, 05 e 17, e as decisões C-25 a C-35, C-47, C-75 e C-132. Esta pasta não repete esses arquivos: ela cobre o que fica no meio.

## A regra

1. **Uma tela só no código.** Nenhuma tela tem versão de celular à parte: é a mesma, com as faixas. O tablet e o celular desenhados são o aceite de duas larguras.
2. **De 320 a 2560, sem buraco.** Em qualquer largura desse intervalo, e em qualquer altura a partir de 480, a tela está inteira: nada cortado, nada sobreposto, nenhuma página rolando de lado, nenhum controle fora do alcance.
3. **Entre dois quadros, vale o de baixo até caber o de cima.** A tela só passa pro arranjo maior quando ele cabe inteiro. A troca acontece nas faixas de `02-telas/responsivo.md`; nenhuma tela inventa faixa própria sem escrever o porquê em `telas/TNN.md`.
4. **O conteúdo manda mais que o aparelho.** Onde der, a peça responde à largura do lugar em que está (consulta de contêiner), não à da janela: o mesmo cartão funciona no painel de 320 e na página de 1200.
5. **Nada encolhe pra caber.** Letra, alvo de toque e respiro não diminuem com a largura. O que não cabe quebra de linha, vai pra outra linha, vira rolagem dentro da peça ou vai pro Mais filtros; nunca fica menor.
6. **Tudo o que existe no computador existe nos outros**, a não ser o que a folha 17 diz que fica no computador. O que fica no computador mostra o aviso da folha, nunca um botão morto.

## O que a conferência mede

Em cada largura de `larguras.md`, em cada tela, na semente e em cada momento e estado que tem quadro:

- a página não rola de lado (`document.documentElement.scrollWidth` igual à largura da janela);
- nenhum texto cortado sem reticências e sem a dica (lei P4), e nenhum texto por cima de outro;
- nenhum controle com menos de 44 de alvo com `pointer: coarse`;
- popover, menu, lista de escolha, modal e folha inteiros dentro da janela, com o título e o rodapé presos e o meio rolando;
- o mapa com tudo o que está marcado inteiro à vista ou inteiro fora (C-35);
- o foco do teclado nunca atrás de uma barra presa;
- nos três tamanhos dos quadros, a foto bate com o PNG do quadro.

O relatório (`prova/relatorio.md`) lista tela por tela e largura por largura, com o que reprovou e como foi consertado. O número de reprovações em aberto tem de ser zero.
