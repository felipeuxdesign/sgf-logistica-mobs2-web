A logo no topo da sidebar, desenhada pelo código: o desenho da marca com as cores trocadas pelos tokens do tema da vez (`--logo-mark` e, na logo de produto, `--logo-type`), em 88 px de largura. No M2 é a marca mobs2; num produto, a logo dele (a marca com o nome do produto embaixo), no mesmo lugar e com a mesma peça.

A peça é `Logo` (`06-prototipo/app/src/casca/Logo.jsx`, linhas 16 a 22); no artefato, `M2.Logo`, sempre dentro do `M2.Provedor` (ela lê o endereço pelo `useLocation` do roteador e quebra fora dele). No pacote do M2, o `gerar.mjs` entrega à peça o desenho da marca (`mobs2-marca-escuro.svg`) e o nome `mobs2`; no código de um produto, ela lê o arquivo da logo dele. Os arquivos e as regras de uso da marca estão no grupo de ativos Marca.

## Quando usar

- **No topo da sidebar e da gaveta**, uma vez por tela: a `Sidebar` põe a logo na faixa `.sb-logo` (`casca/Casca.jsx`, linha 112), e a gaveta (abaixo de 1200) é a mesma `Sidebar` com 264 de largura.
- Num sistema da Mobs2, a logo do produto mora no mesmo lugar, com a mesma peça: só o arquivo muda, com a marca em `#aaef00` e o nome do produto em `#af9bba`, as duas cores que a peça troca.

## Quando não usar

- **Dentro do conteúdo**: nem no título da tela, nem em cartão, nem em botão, nem em estado vazio.
- **Como ícone**: o ícone da aba do navegador é o arquivo da marca (`favicon.svg`), não esta peça.
- **Com outra cor, outra forma ou o nome do produto em texto da Inter**: na logo de produto, o nome é desenho.
- **No papel** (relatório impresso, documento): vale o arquivo do claro (`mobs2-marca-claro.svg`), não a peça.

## Anatomia

```
<div class="sb-logo">                              a faixa: 56 de altura (--bar-h), a linha de baixo em --border
  <img class="sb-logo-img" alt="mobs2"             a logo: 88 de largura, altura proporcional
       src="data:image/svg+xml;…">                 o SVG da marca com as cores do tema
</div>
```

| Parte | Valor | De onde |
|---|---|---|
| O desenho | no M2, a marca (`05-recursos/marca/mobs2-marca-escuro.svg`, 239 × 48); num produto, o arquivo da logo dele; lido como texto (`?raw`) | `Logo.jsx`, linha 5; `03-design-system/m2/gerar.mjs` (a troca no pacote) |
| A troca de cor | `#aaef00` (a marca) vira o valor de `--logo-mark`; `#af9bba` (o nome do produto, na logo de produto) vira o de `--logo-type`; sem diferenciar maiúscula | `Logo.jsx`, linhas 7 a 14 |
| A imagem | `data:image/svg+xml;charset=utf-8,` com o SVG codificado (`encodeURIComponent`) | `Logo.jsx`, linha 13 |
| A medida | `.sb-logo-img { width: 88px; height: auto; display: block; }`: a marca fica com 88 × 17,7; na sidebar, que é um `<nav>`, a regra `nav img` fixa a caixa em 88 × 34 com `object-fit: contain` (`src/ds/pecas.css`, linha 689), e a marca fica no meio dela | `casca/casca.css`, linha 85 |
| A faixa | `.sb-logo`: `height: var(--bar-h)` (56), `display: flex`, centrada nos dois eixos, `gap: 6px`, `border-bottom: 1px solid var(--border)`, `padding: 1px 0 0 1px`, `box-sizing: border-box` | `casca/casca.css`, linhas 9 a 13 |

O `padding-left` de 1 px põe a logo no pixel inteiro: a linha da direita da sidebar come 1 da coluna de 232, e a logo cai em 72 e não em 71,5 (`notas-de-construcao.md`, Sidebar).

## As cores

| Token | Escuro | Claro | Papel |
|---|---|---|---|
| `--logo-mark` | `#aaef00` (o lima, o valor do `--primary`) | `#4f007d` (o roxo, o valor do `--primary`) | a marca |
| `--logo-type` | `#af9bba` (o valor do `--muted-foreground`) | `#6f5f78` (o valor do `--muted-foreground`) | o nome do produto, na logo de produto |

`03-design-system/tokens.css`, linhas 70 e 71 (escuro) e 229 e 230 (claro). O contraste: 11,9:1 e 6,5:1 na sidebar escura; 12,9:1 e 5,9:1 no branco (`notas-de-construcao.md`, O claro). A logo usa o token dela, não o `--primary`: trocar a cor de ação não troca a logo sem querer (lei V1).

## Props

Nenhuma: `Logo()` (linha 16). A peça precisa estar dentro de um roteador (`MemoryRouter` no artefato, `BrowserRouter` no app), por causa do `useLocation` (linha 17).

## Estados

| Estado | O que acontece |
|---|---|
| Montada | lê as duas cores do `<html>` com `getComputedStyle` e monta a imagem (linhas 8 a 10 e 18) |
| O endereço mudou de `search` | lê as cores de novo (linha 20). No app, o tema vem do endereço (`?tema=claro`), e o `Ambiente` aplica o `data-tema` antes (`App.jsx`, linhas 41 a 49), então a logo troca junto com o tema |
| O tema mudou sem mudar o endereço | a logo não relê: fica com as cores do tema de antes até remontar ou o `search` mudar. Num sistema onde o tema não vem do endereço, releia as cores quando o tema trocar (a prévia faz isso: remonta a logo quando o `data-theme` do `<html>` muda) |

A logo não tem hover, foco, clique nem carregando: é uma imagem.

## Teclado e leitor de tela

- O nome acessível é o `alt` da imagem (linha 21): `mobs2` no M2; na logo de produto, a marca e o nome do produto. O leitor de tela lê ele uma vez, no começo do menu principal (`<nav aria-label="Menu principal">`).
- A logo não é link e não recebe foco.

## Toque e celular

- Abaixo de 1200 a sidebar vira a gaveta de 264 (`.gaveta .sb-raiz`, `casca/casca.css`, linha 55), e a logo continua com 88, centrada na faixa de 56; na gaveta ela cai em 88 (`notas-de-construcao.md`, Sidebar).
- No topo da tela do tablet e do celular não há logo: a topbar mostra o botão do menu e o nome da tela.

## Movimento

Nenhum. Ao trocar de tema, as transições se desligam por um quadro (`ds/app.css`, linha 18; `estado/tema.js`, linhas 7 a 16), e a logo troca de cor sem animação.

## Faça e não faça

| Faça | Não faça |
|---|---|
| `M2.Logo` dentro do `M2.Provedor`, na faixa `.sb-logo` | A logo fora do roteador (quebra) |
| As cores por `--logo-mark` e `--logo-type` | Pintar a logo com `--primary` ou com valor solto |
| 88 de largura, a altura proporcional | Esticar, cortar ou mudar a proporção |
| O arquivo do claro no papel | O lima no fundo claro (1,4:1, lei V12) |

## Divergências conhecidas

- **O respiro de cima.** A nota da sidebar fala só do `padding-left` de 1 px; a faixa tem também 1 px em cima (`padding: 1px 0 0 1px`, `casca/casca.css`, linha 12), o que desce a logo meio pixel no centro da faixa.
- **A troca de tema fora do endereço.** A peça relê as cores só quando o `search` do endereço muda (linha 20). No app isso basta, porque o tema mora no endereço (P-11); no artefato, que troca o tema pelo `data-theme` da página, a logo precisa ser remontada.

## De onde vem

- A peça: `06-prototipo/app/src/casca/Logo.jsx`, linhas 1 a 22. O CSS: `casca/casca.css`, linhas 9 a 13 (`.sb-logo`) e 85 (`.sb-logo-img`). O uso: `casca/Casca.jsx`, linha 112. O arquivo: `05-recursos/marca/mobs2-marca-escuro.svg` (no pacote do M2, `03-design-system/m2/gerar.mjs`). Os tokens: `03-design-system/tokens.css`, linhas 70, 71, 229 e 230.
- Leis e notas: V1 (o token do papel), V3 (contraste), V12 (lima de ação, roxo de marca; a logo usa o primary), `notas-de-construcao.md` (Sidebar e O claro).
