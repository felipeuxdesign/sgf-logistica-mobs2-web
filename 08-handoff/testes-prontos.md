# Os testes prontos

Cada conferência é um script em `06-prototipo/app/testes/`, que abre o protótipo no Chromium e confere uma lei. O resultado da última rodada está em `06-prototipo/relatorio.md`.

As conferências rodam de dentro de `06-prototipo/app`, com o servidor de desenvolvimento no ar (os resultados ficam em `06-prototipo/app/testes/resultados/`, fora do git):

- `node testes/fidelidade.mjs [T05] [--device=desktop|tablet|celular]`: cada referência contra o quadro;
- `node testes/varredura-tokens.mjs`: cor, duração, curva e sombra fora dos tokens no código;
- `node testes/varreduras.mjs [T05]`: rolagem de lado, travessão, texto cortado, nome acessível e alvo de toque;
- `node testes/interacao.mjs [T05] [--device=...]`: cada controle responde, e o bloqueado explica;
- `node testes/responsivo.mjs [T05] [--sem-fotos]`: as fotos dos 15 tamanhos e a varredura de 320 a 2560;
- `node testes/movimento.mjs` e `node testes/palco.mjs`: o movimento das camadas e o palco, item por item.
