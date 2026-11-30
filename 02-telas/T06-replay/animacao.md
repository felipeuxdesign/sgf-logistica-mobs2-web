# Movimento · T06 Replay

Valem as regras de `03-design-system/movimento.md`: hover e pressão em `--dur-fast` (120 ms, pressão é escala 0,97), popover, menu e toast em `--dur-base` (180 ms), modal e gaveta em `--dur-slow` (220 ms), dica depois de 300 ms e só com mouse, uma curva só (`--ease`). Não anima: entrada de tela, número contando e nada em loop. Com reduzir movimento, tudo troca no lugar.

## Nesta tela

- O player toca de verdade: o veículo corre pelo trajeto na velocidade escolhida. Posicionamento anterior e próximo levam na hora, sem deslizar. Parar volta o veículo pro começo do período.
- Cada chave das Camadas liga e desliga o que o mapa desenha na hora, sem transição no mapa; a chave anda em 120 ms.
- O popup do posicionamento e o card Parada entram em 180 ms, em cima do ponto; o do veículo clicado, embaixo dele. A lista de Ativo abre em 180 ms.
- O lápis de um ativo troca a seção Adicionar ativo pelo Editar período no lugar, só pra ele.
- O aviso de ativo repetido aparece no lugar, na hora da escolha (C-08).
- O olho apaga e acende o trajeto e a linha da lista na hora.
- O anel do ativo que toca aparece em 180 ms em volta do marcador, ao trocar de ativo.

## Em toda tela

- Na casca: o item do menu reage em 120 ms; abaixo de 1200 a sidebar vira gaveta e entra em 220 ms; o menu da conta abre pra cima em 180 ms.

## O que o código decidiu (29/11/2026)

- O relógio do player: em 1× o replay anda 2 minutos por segundo; 2×, 5× e 10× multiplicam. Tocar do começo leva a 1 minuto antes de o primeiro veículo visível sair do lugar (o tempo parado antes da saída não vira espera). No fim do período mais longo o player pausa. Com reduzir movimento, o veículo vai de ponto em ponto (degraus de 1 minuto). Decisão em `09-interacao/telas/T06.md`.
- A folha do painel, abaixo de 1024, troca de altura no lugar (movimento.md, M5: altura só no que abre no lugar).
