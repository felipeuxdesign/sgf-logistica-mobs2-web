# Governança

Como o M2 cresce sem sair da linha. O M2 é tirado do código, então a regra de governança é uma só: o código manda, e o resto (as leis, as fichas, este livro) acompanha no mesmo ciclo. Esta seção diz onde cada coisa nasce, quem confere, como regerar o design system e como dar nome às coisas. Os caminhos partem da raiz do repositório.

## As cinco regras

1. **A peça nasce uma vez, no `ds/`, com os estados.** Quem precisa de uma peça nova não a escreve dentro da tela.
2. **Tudo vem do token.** Nenhuma cor, duração, curva ou sombra escrita à mão. A varredura reprova.
3. **Lei nova vai pro `leis.md` no mesmo ciclo**, com o código, o porquê e o lugar do código que a cumpre.
4. **Desvio nomeado, nunca silencioso.** Todo desvio do desenho, da lei ou da documentação vai pro `CHANGELOG.md`, com o porquê.
5. **A documentação segue o código.** O que mudou no comportamento muda na ficha, no mock, na decisão e neste livro, no mesmo ciclo.

## Onde cada coisa nasce

| O quê | Onde | Regra |
|---|---|---|
| Os tokens | `03-design-system/tokens.css` | os dois temas, com a nota de cada linha; todo valor do código sai daqui (lei V1) |
| As peças | `06-prototipo/app/src/ds/` | uma vez cada, com os estados; a tela só usa |
| A casca | `06-prototipo/app/src/casca/` | a sidebar, a topbar, a gaveta, o menu da conta, a empresa e a UC |
| O mapa | `06-prototipo/app/src/mapa/` | a base, a projeção, os gestos, as camadas, os marcadores, os nomes |
| O CSS das peças | `src/ds/pecas.css`, `src/ds/app.css`, `src/ds/extras.css`, `src/casca/casca.css` | só `var(--…)`; o `pecas.css` vem dos quadros, portado pelo `06-prototipo/app/scripts/portar-css.py` (a medida fica, a cor, a sombra e o raio viram token) |
| O CSS de uma tela | `src/telas/TNN-*/TNN.css`, com o prefixo da tela (`.t05-…`) | o arranjo da tela, nunca uma peça nova |
| As leis | `03-design-system/leis.md` | V (visual), P (produto), M (movimento) |
| O movimento | `03-design-system/movimento.md` | a tabela de cada camada e peça, com os tokens |
| O comportamento que o desenho não mostra aberto | `09-interacao/*.md` | filtro por filtro, controle por controle |
| O responsivo | `02-telas/responsivo.md`, `10-responsividade/*.md` | as faixas, as larguras e o que cada peça vira |
| O dado | `04-dados/mock/*.json` | o contrato; todo número vem dele |
| O porquê das mudanças | `CHANGELOG.md`; as decisões de construção em `07-decisoes/` (C-NN) | |
| Este livro | `03-design-system/m2/textos/` | o README, as seções, o guia e a prévia de cada peça, a capa |

Quando a documentação e o código discordam, vale o código, e a divergência é nomeada no `CHANGELOG.md` até a documentação ser acertada.

## A peça nova

1. **Procure antes.** A peça que já existe resolve: o cartão no mapa é o mesmo no Replay, na Gestão de viagens e no Ao vivo; a parada, o veículo, a rodela e a UO são as mesmas em todas as telas (o mesmo objeto, a mesma peça). Duas peças pro mesmo objeto é bug.
2. **Escreva no `ds/`** (ou no `mapa/`, ou na `casca/`), em PascalCase, exportada pelo nome, com as props em português.
3. **Com todos os estados** que ela tem: repouso, hover, pressionado, foco, desligado, carregando, erro, vazio. Cada estado é uma classe que a vitrine força: `.hv` (hover), `.pr` (pressionado, com `--press-scale`), `.fc` (o anel de foco), `.ds` (desligado), `.ld` (carregando), `.on` (ligado ou marcado), `.sel` (escolhido). O estado real vem da pseudo-classe (`:hover` só dentro de `@media (hover: hover)`, `:focus-visible`) ou do atributo (`aria-disabled`, `aria-pressed`, `aria-checked`, `aria-expanded`).
4. **Mostre na vitrine**: `/_vitrine` (`06-prototipo/app/src/ds/Vitrine.jsx`) põe cada peça com os estados lado a lado, montada com o dado do mock. `?peca=mapa` abre só o mapa.
5. **Entre no pacote do M2**: o nome vai em `03-design-system/m2/pacote/entrada.jsx` (o export do arquivo de origem, sem cópia), e o cartão em `03-design-system/m2/textos/cartoes.json`, com o guia e a prévia em `textos/componentes/<Peca>/`.
6. **Só então a tela usa.**

A peça que só uma tela usa pode morar em `telas/TNN-*/pecas/`, montada com as peças do `ds/` e as classes do `pecas.css`. Quando a segunda tela precisar dela, ela sobe pro `ds/` (ou pro `mapa/`) e as duas usam a mesma, como o cartão no mapa, a barra do player e os controles do mapa (`src/mapa/ControlesDoMapa.jsx`: "a parte de camadas tem que ser igual à do Replay, não pode divergir").

## O token

- Toda cor, duração, curva, sombra, raio e espaço sai do `tokens.css`. No CSS e no JSX, só `var(--…)`.
- O token é do papel, não da cor: `--primary` é a ação, `--realizado` é o caminho executado, `--accent` é só o previsto, `--muted-foreground` é o texto secundário. Peça nova não pega a cor emprestada de outro papel; se o papel não existe, o token nasce (com a nota da linha e o valor dos dois temas).
- Token novo nasce no escuro (`:root`) e no claro (`[data-tema="claro"]`), com o contraste medido nos dois (lei V3) e escrito na nota.
- Token local é raro e fica no CSS da peça, apontando pra tokens do sistema: as três cores da rodela (`--rodela-fundo`, `--rodela-borda`, `--rodela-seta`, `src/ds/extras.css:324-325`) são o exemplo.
- As exceções aceitas da varredura são dado de arquivo, não estilo: as duas cores do arquivo da logo (`src/casca/Logo.jsx`) e as 12 cores da base do mapa (`src/mapa/BaseDoMapa.jsx:10-14`), que viram o token na hora de desenhar.

### O tema novo só troca valores

O escuro é o `:root` (`tokens.css:8`); o claro é o bloco `[data-tema="claro"]` (`tokens.css:174`), que só troca valores. Nenhuma peça tem regra própria pro claro (fora o token local da rodela). Por isso:

- Um tema novo, ou uma marca nova, é um bloco novo de valores pros mesmos nomes. Nenhuma linha do CSS das peças muda.
- O tema vem do endereço (`?tema=claro`) e vira o `data-tema` no `<html>` (`src/estado/tema.js`); no artefato, o `data-theme` da página é espelhado no `data-tema` (`03-design-system/m2/pacote/entrada.jsx`).
- As telas nascem no escuro (lei V2); o claro é conferido, não desenhado à parte.
- O mapa é o caso exemplar: a base é um arquivo só, e o tema troca os tokens `--map-*`, não o arquivo.

## A lei nova

- A lei nova vai pro `03-design-system/leis.md` no mesmo ciclo em que o código passa a cumprir: o código fixo (o próximo V, P ou M), a regra, o porquê. As de movimento também na tabela de `movimento.md`.
- A lei revista diz, no `leis.md`, quando e por quê (`Revista em <dd/mm/aaaa>, direção de <quem>: ...`), sem apagar a regra de antes do histórico do `CHANGELOG.md`. O M2 traz só a regra que vale, no presente: a data e quem decidiu ficam no `leis.md` e no `CHANGELOG.md`.
- A seção `01-leis.md` deste livro traz cada lei com o lugar do código que a cumpre; lei nova entra lá também.
- Quando duas leis brigam, a decisão é do design, escrita e com o porquê.

## O desvio nomeado

Todo desvio vai pro `CHANGELOG.md`, numa entrada com o título e a data (`## <o título> · <dd/mm/aaaa>`) e, em tópicos:

- **a direção** (quem pediu e com que palavras, entre aspas);
- **o que mudou** e **no código** (os arquivos);
- **na pasta** (as leis, as fichas, o mock, as decisões que acompanharam);
- **conferido** (o que rodou e o que passou).

Decisão de construção, com efeito em mais de uma tela, ganha o seu arquivo em `07-decisoes/` (C-NN). Dúvida sem resposta na documentação se decide pela usabilidade e, na dúvida, pela opção mais segura, e a decisão é escrita.

## As conferências

As conferências moram em `06-prototipo/app/testes/` (o gate, em `04-dados/gate/`). A fidelidade, as varreduras de tela, o responsivo, a interação, o movimento, o palco e o `medir.mjs` abrem o protótipo e rodam com ele no ar (`npm run dev` em `06-prototipo/app`, em `http://localhost:5173`; `--url=` troca o endereço). Nenhuma mudança é dada por pronta sem passar nas que ela toca.

| Conferência | Comando (em `06-prototipo/app`) | O que reprova |
|---|---|---|
| Gate do mock | `npm run gate` (ou, da raiz, `node 04-dados/gate/gate.mjs`) | arquivo que não abre ou não diz o que é; id que não bate com o cadastro; estado do inventário sem caso; número-âncora errado; tela de dia e de histórico sem mais de um dia; amostra de download que falta. Sai com código 1 |
| Varredura de token | `npm run varredura` (`testes/varredura-tokens.mjs`) | nos `.css`, `.js`, `.jsx` e `.mjs` de `src/`, fora os comentários: cor escrita à mão (hex, `rgb()`, `rgba()`, `hsl()`, `hsla()`), duração escrita à mão em `transition`, `animation` e nos `-duration` e `-delay` deles (o 0 vale), `cubic-bezier(` fora do token, sombra fora de `--shadow-*` (o anel `0 0 0 Npx var(--…)` vale, `none` vale). O palco (`src/palco/`) fica de fora. Não lê `setTimeout` nem a duração passada ao JS. Sai com código 1 |
| Fidelidade | `npm run fidelidade` (`testes/fidelidade.mjs [ref] [--device=desktop\|tablet\|celular] [--url=…]`) | cada referência aberta com `?ref=<ref>&aviso=0&palco=0`, no tamanho do aparelho (1440 × 1024, 1024 × 768, 390 × 844), no escuro e com reduzir movimento, fotografada e comparada com o html do quadro no mesmo Chromium: diferença até 48 em 255 é antisserrilhado; mais de 8 pixels acima disso, ou qualquer pixel acima de 96, é diferença. A régua compara a cor também, e os quadros não têm as cores do M2, então a conferência vale pra forma e pro texto (`CHANGELOG.md`): leia onde a diferença cai, não só o número |
| Varreduras de tela | `node testes/varreduras.mjs [filtro]` | página rolando de lado (1366, 1024, 768 e 390), travessão em qualquer texto, texto cortado sem reticências, tocável sem nome acessível, alvo de toque menor que 44 com `pointer: coarse` |
| Responsivo | `node testes/responsivo.mjs [tela] [--sem-fotos]` | a foto de cada tela em 15 tamanhos e a varredura contínua de 320 a 2560, de 16 em 16, na altura de 900: página rolando de lado, nada cortado sem reticências, nenhum controle por cima de outro |
| Interação | `node testes/interacao.mjs [ref] [--device=…]` | controle morto: clicado, não muda o endereço, nem a tela, nem baixa arquivo, nem move o foco; bloqueado que não explica (sem a dica). A dica de mouse em cima não conta como resposta |
| Movimento | `node testes/movimento.mjs` | camada animando outra propriedade que não opacidade e posição (M5); saída não mais rápida que a entrada (M3); curva diferente da única; duração fora da tabela; em Lento, não dez vezes; com reduzir movimento, diferente de zero; abrir e fechar três vezes seguidas parando no meio (M8) |
| Palco | `node testes/palco.mjs` | o palco e o aviso de abertura, item por item de `06-prototipo/palco.md` |
| Nomes do mapa | `node testes/rotulos.mjs [filtro]`, `node testes/obstaculos.mjs [filtro]` | os nomes de via e de bairro que o algoritmo do app (`src/mapa/rotulos.js`) põe na vista de cada quadro com mapa, contra os que o quadro desenha; e a regra dos obstáculos, testada até os nomes baterem. Os dois leem os quadros, sem o protótipo no ar |
| O build | `npm run build` e `npm run preview` | o que funciona no modo de desenvolvimento e quebra no build |

Ferramentas de medida, sem reprovar: `testes/medir.mjs` (onde as peças caem na tela), `testes/onde.mjs` (onde estão os pixels diferentes), `testes/base-do-quadro.mjs` (o ruído do renderizador). Script temporário de conferência mora em `06-prototipo/app/testes/_*.mjs` e não entra no app.

## O livro do M2: regerar e conferir

Este design system é gerado do código. A fonte mora em `03-design-system/m2/`:

| Arquivo | O que é |
|---|---|
| `gerar.mjs` | monta o artefato inteiro a partir do código |
| `pacote/entrada.jsx` | o que entra no `window.M2`: cada nome é o export do arquivo de origem em `06-prototipo/app/src` |
| `textos/README.md` | o livro da marca, que todo leitor lê primeiro |
| `textos/secoes/NN-nome.md` | as seções, na ordem do nome do arquivo; o título é o primeiro `# ` |
| `textos/componentes/<Peca>/README.md` e `preview.html` | o guia e a prévia ao vivo de cada peça |
| `textos/cartoes.json` | a lista dos cartões: o `nome`, o `grupo`, se a peça está no pacote (`noPacote`) e a `fonte` no código |
| `textos/capa.html`, `textos/ativos-*.md` | a capa e os textos da marca e dos ícones |
| `ativos.json` | o id de cada arquivo da marca e de cada ícone já subido |
| `conferir-previa.mjs` | fotografa uma prévia nos dois temas e lista os erros do console |

### Regerar

```sh
node 03-design-system/m2/gerar.mjs <pasta-de-saída> [--em <data e hora ISO>]
```

Da raiz do repositório. A saída é `<pasta>/project/`, pronta pra publicar no artefato: o `tokens.css` e o `tokens.json` (os dois temas, com a nota de cada linha), o `components/bundle.js` (as peças reais, empacotadas com o esbuild), o `components/bundle.css` (o CSS das peças, com os valores nos tokens; o que o formato do artefato não guarda como token, como o anel de foco, o `color-scheme` e o reduzir movimento e transparência, fica dito no topo dele), o React e o ReactDOM 18.3.1 do próprio app, a Inter dos arquivos, os tipos lidos das assinaturas, e os textos como estão. O `gerar.mjs` apaga a pasta `project/` antes de escrever: aponte sempre pra uma pasta só sua.

### Conferir uma prévia

```sh
node 03-design-system/m2/conferir-previa.mjs <saida>/project 03-design-system/m2/textos/componentes/<Peca>/preview.html <pasta-das-fotos> [--largura 960] [--altura 600]
```

Ele monta a página como o artefato monta (o `tokens.css`, a fonte, o `bundle.css`, o React, o ReactDOM e o `bundle.js` antes, e o `data-theme` no `<html>`), fotografa nos dois temas e lista os erros do console. Olhe as duas fotos: a prévia só está pronta sem erro, sem nada cortado e certa nos dois temas.

A prévia segue o contrato do artefato: a linha 1 é `<!-- @dsCard group="<grupo>" height=<px de 40 a 4000> -->`; um elemento raiz e um `<script>` clássico (`React.createElement`, `ReactDOM.createRoot`); a peça real do `window.M2`, dentro do `M2.Provedor` quando usa o estado global, a dica, o toast, o popover, o modal ou o mapa; o dado do `M2.mock` e o texto real das telas; só as classes do `bundle.css` e, pra arrumar a prévia, `style` com tokens.

## O nome das coisas

### Os tokens

- **Os papéis de base** têm o nome do papel, em inglês, na convenção que o mercado usa: `--background`, `--surface`, `--foreground`, `--muted-foreground`, `--subtle-foreground`, `--border`, `--border-strong`, `--input`, `--primary`, `--primary-foreground`, `--accent`, `--destructive`.
- **As variações de um sinal** levam o sufixo do uso: `-bg` (fundo), `-fg` (texto), `-brd` (borda), `-soft` (o fundo suave), `-hover`, `-active` (`--success-bg`, `--destructive-fg`, `--primary-soft`, `--primary-hover`).
- **As famílias** levam o prefixo: `--map-*` (o mapa), `--glass-*` (o vidro), `--series-N` (as séries, de 1 a 5), `--parado-N` (as faixas de tempo parado), `--space-N`, `--radius-*`, `--shadow-*`, `--dur-*`.
- **O que é do domínio** tem o nome do domínio, em português: `--realizado`, `--area-operacao`, `--area-proibida-fill`, `--parado-1`.

### As classes

- **As peças do `pecas.css`** têm nomes curtos, herdados dos quadros: `.bt` (botão) com `.p` (principal), `.s` (secundário), `.g` (fantasma), `.dg` (destrutivo), `.io` (só ícone), `.sm` e `.lg` (tamanho), `.lead` (o ícone na frente); `.kp` (cartão de indicador), `.tgx` (etiqueta), `.gl` (vidro), `.br` (barra), `.sk` (esqueleto).
- **Os estados** são classes de duas letras, iguais em toda peça: `.on`, `.ds`, `.hv`, `.pr`, `.fc`, `.ld`, `.sel`, `.zr`.
- **O que não vem dos quadros** tem nome em português, com hífen: `.cartao-mapa`, `.camadas-mapa`, `.player-mapa`, `.parada-num`, `.mapa-atribuicao`.
- **A camada** é `.cam-*` (`.cam-pop`, `.cam-modal`, `.cam-folha`, `.cam-mapa`), e o estado dela é o atributo `data-estado` (`fechado`, `aberto`, `saindo`).
- **O CSS de tela** tem o prefixo da tela (`.t05-legenda`, `.t06-player`, `.t11-kpis`) e nunca é usado por outra tela.

### As peças e as props

- A peça é um substantivo em português, em PascalCase: `Tabela`, `CampoEscolha`, `PainelLateral`, `FolhaDeBaixo`, `CartaoNoMapa`, `BarraDoPlayer`. O hook começa com `use` (`usePresenca`, `useDica`, `useMapa`).
- As props são em português: o que a peça mostra (`rotulo`, `titulo`, `valor`, `opcoes`, `itens`), o estado (`aberto` ou `aberta`, `ligado`, `desligado`, `marcada`), o que ela avisa, sempre `ao` mais o verbo (`aoClicar`, `aoMudar`, `aoFechar`, `aoAlternar`, `aoCentralizar`), e o embrulho (`classe`, `estilo`).
- Os atributos de marcação são `data-` em português: `data-tema`, `data-estado`, `data-controle-do-mapa`, `data-obstaculo`, `data-alvo-do-mapa`.

### As palavras da tela

- A tela fala a língua de quem opera, nunca a de tecnologia (sem provedor, API, serviço, telemetria crua).
- `Funcionário`, nunca `motorista` (lei P13). `Unidade de controle` e `Unidade organizacional` com o nome inteiro no chip quando cabe, e `UC` e `UO` na sigla quando falta lugar e no rótulo curto; por extenso sempre na frase e no rótulo de campo (lei P14).
- O mesmo objeto tem o mesmo nome em todas as telas: a camada das paradas é `Paradas da rota` no Ao vivo e no Replay.
- Nenhum travessão (U+2014) em texto nenhum, de tela ou de documento; a meia-risca `–` só em faixa de valor (`06:00–12:40`) e no lugar de sem dado.
- Nenhuma nota de protótipo, marcador de decisão ou rótulo de rascunho na tela (lei P9).

## O que fazer e o que não fazer

| Faça | Não faça |
|---|---|
| Achar a peça que existe e usar | Copiar a peça pra dentro da tela e mudar um detalhe |
| Peça nova no `ds/`, com os estados, na vitrine e no pacote | Peça nova só no CSS da tela |
| Token novo com o papel, os dois temas e o contraste | Hex, `rgba()`, `ms` ou `cubic-bezier` no CSS da peça |
| A lei no `leis.md` e o desvio no `CHANGELOG.md`, no mesmo ciclo | Mudar o comportamento e deixar a ficha pra depois |
| Rodar as conferências que a mudança toca | Dar por pronto sem a varredura e o build |
| Regerar este livro do código | Editar o `bundle.js` ou o `bundle.css` à mão |
| O tema novo como valores dos mesmos tokens | Regra de CSS própria de um tema numa peça |
