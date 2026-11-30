# Guia de leitura

O [README](README.md) diz o que é o projeto, mostra o protótipo e explica como rodar. Este guia diz o que ler depois, e em que ordem, conforme o que você veio fazer.

## O caminho de cada leitor

| Se você vai… | Leia, nesta ordem |
|---|---|
| **avaliar o projeto** (recrutamento, liderança) | o protótipo navegável → [o produto em uma página](01-produto/historia.md) → [as decisões](07-decisoes/) → [como foi construído](PROCESSO.md) |
| **escrever sobre o projeto** (um case, uma apresentação) | [o README](README.md), com o papel, os números e [o material do projeto](README.md#o-material-do-projeto) → [o produto em uma página](01-produto/historia.md) → [quem usa](01-produto/usuario.md) → [as decisões](07-decisoes/) → [o método](PROCESSO.md) → [as versões](CHANGELOG.md) |
| **ver o código** | [o protótipo](06-prototipo/app/) → [as peças comuns](06-prototipo/app/src/ds/) → [os tokens](03-design-system/tokens.css) → [as conferências](README.md#rodar-localmente) |
| **entender o produto** | [o produto em uma página](01-produto/historia.md) → [quem usa](01-produto/usuario.md) → [as histórias](01-produto/historias.md) → [os fluxos](01-produto/fluxos.md) → [as decisões](07-decisoes/) |
| **construir o produto** | [o guia do dev](08-handoff/README.md) → [o domínio](01-produto/dominio.md) → [as telas](02-telas/README.md) → [o design system](03-design-system/README.md) → [os dados](04-dados/README.md) → [a interação](09-interacao/) → [o responsivo](10-responsividade/) |
| **construir ou mudar o protótipo** | [o `GUIA-DE-LEITURA.md`](GUIA-DE-LEITURA.md), na ordem dele · com um agente de IA, ele começa pelo [`CLAUDE.md`](CLAUDE.md) e pelo [`06-prototipo/CLAUDE.md`](06-prototipo/CLAUDE.md) |
| **entender como foi feito** | [o método](PROCESSO.md) → [o relatório da construção](06-prototipo/relatorio.md) → [as versões](CHANGELOG.md) → [as decisões](09-interacao/decisoes.md) |

## As três fontes, e quem ganha

**O quadro diz como parece. O mock diz o que aparece. A documentação diz por quê.** Quando duas discordam, **o mock ganha** sobre o dado e **o quadro ganha** sobre a aparência, e a divergência é nomeada no `CHANGELOG.md`, nunca resolvida em silêncio.

## A ordem de quem constrói (o agente de IA)

1. `CLAUDE.md` (a lei da raiz) e `06-prototipo/CLAUDE.md` (a lei do protótipo)
2. `06-prototipo/prompts/PROMPT-PRO-CODE.md` (o pedido, fase por fase) e `CHANGELOG.md` (o que mudou de versão em versão, com os desvios nomeados)
3. `06-prototipo/prototipo.md` (como o protótipo simula o sistema) e `06-prototipo/palco.md` (o painel do protótipo e o aviso de abertura)
4. `01-produto/`: o domínio, quem usa, os fluxos e as histórias
5. `03-design-system/`: tokens, leis, movimento, componentes, notas de construção e as folhas (a 21 se abre no navegador, pelo HTML, pra ver o movimento)
6. `04-dados/`: o contrato, os formatos, o mock, os casos de volume, as divergências e o gate
7. `02-telas/`: o inventário (`README.md`), o responsivo e, tela por tela, a ficha, os estados, os textos, o movimento e cada quadro nos três aparelhos
8. `09-interacao/`: o que cada controle faz quando o quadro não mostra, filtro por filtro, e a ferramenta de desenho da área
9. `10-responsividade/`: o responsivo em qualquer largura
10. `05-recursos/`: a fonte, a marca, os ícones e o mapa
11. `07-decisoes/` e `08-handoff/`

## O mapa da pasta

| Pasta | O que tem |
|---|---|
| `01-produto/` | o domínio, o usuário, os fluxos, as histórias e a história do projeto |
| `02-telas/` | o inventário e uma pasta por tela, com os 399 quadros em HTML e PNG nos três aparelhos (164 no computador, 117 no tablet e 118 no celular) |
| `03-design-system/` | tokens.css, tokens.json, leis, movimento, catálogo de componentes, notas de construção e as 22 folhas (00 a 21) |
| `04-dados/` | o contrato, os formatos, o mock em JSON, os casos, os casos de volume, as divergências e o gate |
| `05-recursos/` | a fonte Inter, a marca, os ícones, a base do mapa de BH, o CSS dos quadros e as imagens do README |
| `06-prototipo/` | a lei do protótipo, como ele simula, o palco, as amostras, o pedido da construção, o relatório e o protótipo em `app/` |
| `07-decisoes/` | as decisões de construção, uma por arquivo |
| `08-handoff/` | o guia do dev, o que o protótipo simula, como conferir contra o desenho, as pendências, a stack, o mapa da spec, os testes prontos e o `para-o-claude-design.md` (o que mudou na construção e vai pro desenho) |
| `09-interacao/` | o que o desenho não mostra aberto: cada filtro, cada controle, o mapa, a ferramenta de desenho da área e as decisões tomadas na construção |
| `10-responsividade/` | o responsivo em qualquer largura: as regras, as peças, cada tela por faixa e as fotos de prova |

O repositório é a pasta inteira: os documentos andam com o código. A Vercel constrói só o `06-prototipo/app/` (com a `vercel.json` dele) e publica a `main` sozinha em [mobs2-logistica-web-prototipo.vercel.app](https://mobs2-logistica-web-prototipo.vercel.app). O repositório é público desde 30/11/2026, como o do app do motorista; o conteúdo é da Mobs2 e é pra consulta, nos termos do `LICENSE`.
