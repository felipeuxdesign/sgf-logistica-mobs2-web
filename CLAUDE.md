# A lei da raiz

Vale pra qualquer IA que abrir esta pasta.

**Trabalho em andamento:** antes de qualquer coisa, leia `.claude/em-andamento.md`, que diz onde a última conversa parou, o que já está no código e ainda não está no desenho, e o que falta fazer.

**Desde 02/12/2026, as cores são as do M2 Design System** (um design system só na Mobs2): o roxo da Mobs2 no fundo e o lima de ação no escuro, o branco com o roxo no claro (lei V12, `03-design-system/tokens.css`). Desde 04/12/2026 o canvas também: os 399 quadros do web são o protótipo fotografado nas cores do M2, na organização do M2 (uma página por grupo do menu, o tablet e o celular na linha da tela), e o design system do web é o M2, instalado no canvas; as 22 folhas de antes foram pro Descarte. O M2 Design System nasce do código, num artefato (https://claude.ai/artifact/QkPLX616gGoGkr4BBJLvH5), montado por `03-design-system/m2/gerar.mjs`: mudou o código, regere o design system.

**Seu trabalho é construir o que está descrito, não redesenhar.** O desenho foi feito e aprovado num canvas; esta pasta é a fonte da verdade dele. Se algo parecer errado, meça, prove e escreva; nunca corrija o desenho por conta.

## Este projeto roda sem pausa

Não existe gate de aprovação nem espera por resposta. Estude, planeje e construa até o fim. Quando tiver dúvida:

1. de comportamento, o princípio do domínio decide (`01-produto/dominio.md`), com o que o desenho não mostra aberto em `09-interacao/`;
2. de aparência, o quadro e o M2 Design System decidem (`02-telas/`, `03-design-system/`);
3. de dado, o mock decide (`04-dados/`), e `04-dados/divergencias.md` já resolve as brigas conhecidas;
4. sem resposta em nenhum deles, decida pela usabilidade e, na dúvida, pela opção mais segura; escreva a decisão no `CHANGELOG.md` (e em `07-decisoes/` se for decisão de construção) e siga.

## O método

- **Estude antes de construir.** A pasta inteira, na ordem do `GUIA-DE-LEITURA.md`, e cada referência aberta, sem exceção.
- **Meça antes de afirmar.** Tamanho, cor, texto e posição se conferem no quadro, não de memória.
- **Desvio nomeado, nunca silencioso.** Todo desvio do quadro ou da regra vai pro `CHANGELOG.md`, com o porquê.
- **A documentação segue o código** no mesmo ciclo: o que mudou no comportamento muda na ficha, no mock ou na decisão.
- **Mesma entrada, mesma saída.** O relógio é fixo (17/09/2026, 11:20) e nada é aleatório.
- **Tudo responde.** Todo controle que aparece num quadro faz alguma coisa no protótipo, ou explica por que está bloqueado. O que não foi desenhado aberto se monta com a peça do design system e o dado do mock (`09-interacao/`).

## O que é norma

- o comportamento: `02-telas/TNN/tela.md` e `estados.md`;
- os textos exatos: `02-telas/TNN/textos.md`;
- a aparência: os quadros (`02-telas/TNN/quadros/`) e o M2 Design System (`03-design-system/m2/` e o artefato); as folhas de `03-design-system/folhas/` são o design system de antes do M2, no Descarte do canvas desde 04/12;
- os tokens, as leis e o movimento: `03-design-system/` (o movimento, em `movimento.md` e na folha 21);
- o que o desenho não mostra aberto, filtro por filtro e controle por controle, e a ferramenta de desenho da área: `09-interacao/`;
- o responsivo em qualquer largura: `02-telas/responsivo.md` e `10-responsividade/`;
- o dado: `04-dados/mock/`;
- a simulação: `06-prototipo/prototipo.md`, e o palco: `06-prototipo/palco.md`;
- o Replay (T06) no modelo do M2 e o Controle de passagem (T07) sem player: os quadros de 28/11 e as decisões C-223 a C-227. No Replay os controles do mapa são os do M2 (com o Raio dentro dos Pontos de parada desde 01/12, C-223 revista), e as folhas 11, 12, 19 e 20 ainda mostram o Replay de antes: vale o quadro.

## Quem ganha quando discordam

O **mock** ganha no dado, a **referência** (o quadro) ganha na aparência (desde 04/12 nas cores do M2; na cor, quem decide é o `tokens.css`), e a **documentação** diz o porquê. Quando discordam, a divergência é nomeada no `CHANGELOG.md`.

## O que nunca fazer

- número inventado: todo valor vem do mock;
- valor fora dos tokens (cor, tamanho, espaço, duração, sombra);
- montar um estado como outra tela: o estado é a mesma tela com o dado do caso;
- interação que só existe com hover num aparelho de toque;
- o destaque fora do lugar dele (primary é ação; o realizado é a cor do ativo; accent é só o previsto);
- falar tecnologia com o usuário (provedor, API, serviço, telemetria crua);
- nota de protótipo, marcador de decisão ou rótulo de rascunho na tela (lei P9): o palco e o aviso de abertura são do protótipo e moram fora da tela, numa camada própria, com tokens próprios (`06-prototipo/palco.md`);
- controle que aparece e não faz nada;
- movimento fora da tabela de `03-design-system/movimento.md`, ou com duração escrita à mão;
- travessão (U+2014) em qualquer texto, de tela ou de documento;
- dado guardado no navegador (`localStorage`, `sessionStorage`, IndexedDB): o protótipo volta ao mock ao recarregar.

## Os números desta versão

13 telas · 399 quadros: 164 no computador (15 telas, 96 momentos e 53 estados), 117 no tablet (14 telas, 78 momentos e 25 estados) e 118 no celular (14 telas, 79 momentos e 25 estados); o Replay nessas duas faixas fica por regra, sem quadro · 22 folhas de design system (00 a 21), no Descarte do canvas desde 04/12 · 153 regras de comportamento · 13 relatórios · 21 decisões de construção desta rodada (C-211 a C-231) e 16 da rodada de 20/11 (C-160 a C-175), 129 da web ao todo (C-01 a C-83, C-132, C-141 a C-145, C-154 a C-156, C-160 a C-175 e C-211 a C-231), e 24 do protótipo (P-01 a P-24) · 17 arquivos de mock (os 16 e o `volume.json`) · 75 ícones Lucide · 54 estados com caso (os 53 com quadro e o T04-18, sem quadro), em 55 casos com o Log de 90 dias; desde 01/12, 55 e 56, com o T06-13 (o Replay com 20 rotas marcadas, estado sem quadro); desde 03/12, 56 e 57, com o T08-13 (a Gestão de viagens num dia com 22 viagens, estado sem quadro). O total de decisões, os ícones e os estados com caso foram contados no fim da Fase 1 do `PROMPT-PRO-CODE.md`, em 28/11/2026. A pasta está no canvas v551, de 04/12/2026: as pilotos 23 a 44 aprovadas e promovidas (os quadros que mudaram são o protótipo fotografado no tamanho do quadro; nas promoções de 01/12, 332 e depois 56, e nas de 02/12, 2, 1 e 29) e, em 04/12, os 399 quadros e as 6 fotos do palco refeitos do protótipo nas cores do M2, com o web em quatro páginas, uma por grupo do menu, e o M2 instalado no canvas; o que ainda não virou desenho está em `08-handoff/para-o-claude-design.md`.
