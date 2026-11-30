# Como o projeto foi construído

## Os papéis

- **O designer** desenhou o produto no canvas (as 13 telas nos três aparelhos, o design system, o mock e as regras), aprovou o desenho e dirigiu a construção.
- **O agente de IA** (Claude Code) construiu o protótipo a partir da pasta, sem redesenhar: estudou, mediu, construiu, conferiu e registrou cada desvio e cada decisão.

## As regras que governam o agente

Estão no [`CLAUDE.md`](CLAUDE.md), a lei da raiz, e no [`06-prototipo/CLAUDE.md`](06-prototipo/CLAUDE.md), a lei do protótipo. As principais:

- o trabalho é construir o que está descrito, não redesenhar; se algo parece errado, mede, prova e escreve;
- o mock ganha no dado, o quadro ganha na aparência, e a documentação diz o porquê;
- todo desvio é nomeado no `CHANGELOG.md`, nunca silencioso;
- todo controle que aparece faz alguma coisa, ou explica por que está bloqueado;
- nenhum número inventado, nenhum valor fora dos tokens, nada guardado no navegador, nenhuma nota de protótipo na tela.

## O ciclo de trabalho

O pedido inteiro, fase por fase, está no [`06-prototipo/prompts/PROMPT-PRO-CODE.md`](06-prototipo/prompts/PROMPT-PRO-CODE.md).

1. **Fase 1 · a documentação.** A pasta foi posta em dia com o canvas v493: as fichas, a matriz de cada controle, o mock, as decisões e os números contados.
2. **Fase 2 · o protótipo.** A fundação (o design system em código, a casca, o mapa e o palco), depois as telas, uma a uma, cada uma com o commit dela, e por fim a conferência.

Cada ciclo termina com um commit. As peças comuns são corrigidas na fonte quando uma tela acha um defeito nelas, e a correção vale pra todas.

## A ordem de construção

1. **A fundação**: os tokens e o CSS dos quadros portados, as peças comuns (filtros, tabela, camadas, campos, dica, abas), a casca com a sidebar e a gaveta, o motor do mapa de Belo Horizonte e o palco.
2. **As telas**: a Programação do dia e o Log primeiro, pra provar as peças comuns; depois as outras onze, em paralelo, cada uma com o relatório de fidelidade, os desvios e as decisões.
3. **O responsivo**: cada tela de 320 a 2560, com as tabelas cabendo no cartão e as telas grandes ocupando a janela.
4. **A conferência**: a fidelidade das 399 referências, as varreduras, o movimento, o palco e o relatório.

## A verificação

- **Fidelidade**: cada referência fotografada no Chromium e comparada com o HTML do quadro, no mesmo navegador (`06-prototipo/app/testes/fidelidade.mjs`).
- **Responsivo**: a varredura contínua de 320 a 2560, de 16 em 16, e as fotos dos 15 tamanhos (`06-prototipo/app/testes/responsivo.mjs`).
- **Regras**: tokens, travessão, texto cortado, nome acessível e alvo de toque (`varredura-tokens.mjs`, `varreduras.mjs`).
- **Interação**: cada controle clicado em cada referência, e o bloqueado explicando (`interacao.mjs`).
- **Movimento e palco**: as camadas abrindo e fechando em Normal, em Lento e com reduzir movimento, e o palco item por item (`movimento.mjs`, `palco.mjs`).

O resultado está em [`06-prototipo/relatorio.md`](06-prototipo/relatorio.md).

## Depois do lançamento

O protótipo sobe na Vercel, e o link entra no README. O que o desenho ainda deve está em [`08-handoff/pendencias-do-desenho.md`](08-handoff/pendencias-do-desenho.md).

## Os números

13 telas · 399 referências · 22 folhas de design system · 129 tokens · 75 ícones · 153 regras de comportamento · 125 decisões de construção da web, 24 do protótipo e 283 tomadas na construção · 17 arquivos de mock e 55 casos.
