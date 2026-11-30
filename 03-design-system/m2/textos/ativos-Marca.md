A marca da Mobs2 no M2: o mobs2, num arquivo por tema, na cor de ação do tema: o lima no escuro e o roxo no claro. O M2 é o design system de todos os sistemas da Mobs2; a logo de cada produto (a marca com o nome do produto embaixo) é do produto e segue as mesmas regras.

| Arquivo | O que é | A tinta | Onde usar |
|---|---|---|---|
| `mobs2-marca-escuro.svg` | A marca mobs2. 239 × 48 (viewBox `7 0 239 48`). | `#AAEF00`, uma cor só (o `--logo-mark` do escuro, o valor do `--primary`). | Sobre fundo escuro. É o desenho que a peça `Logo` pinta com o token do tema, e o ícone da aba do navegador: `06-prototipo/app/public/favicon.svg` é o mesmo arquivo, ligado em `06-prototipo/app/index.html` (linha 8). |
| `mobs2-marca-claro.svg` | A mesma marca, com a mesma forma. 239 × 48. | `#4F007D`, uma cor só (o `--logo-mark` do claro). | Sobre fundo claro e no papel (relatório impresso, documento). |

## Como a marca entra na tela

- **Desenhe a marca pelo código, não pelo arquivo do tema.** A peça é `Logo` (`M2.Logo`, `src/casca/Logo.jsx`): ela lê o desenho, troca `#aaef00` pelo `--logo-mark` (e `#af9bba`, a segunda cor da logo de produto, pelo `--logo-type`) e devolve uma imagem (`<img className="sb-logo-img">`). Trocou o tema, a marca troca junto, sem segundo arquivo.
- **A medida é 88 de largura**, com o desenho contido na caixa sem deformar: `.sb-logo-img` dá 88 de largura (`src/casca/casca.css` linha 85) e, como a sidebar é um `<nav>`, a regra `nav img` fixa 88 × 34 com `object-fit: contain` (`src/ds/pecas.css` linha 689). A marca fica centrada na faixa de 56 (`--bar-h`) do topo da sidebar, com a linha de baixo em `--border` (`.sb-logo`, `casca.css` linhas 9 a 13). A faixa leva `padding: 1px 0 0 1px`, que compensa a linha de baixo da faixa e a da direita da sidebar: a marca fica no meio do que se vê.
- **A marca relê as cores quando o endereço muda** (`useEffect` em `loc.search`, `Logo.jsx` linha 20), porque o tema vai no endereço (`?tema=claro`). Num sistema que troca o tema de outro jeito, releia as cores (ou remonte a `Logo`) na troca. Ela precisa do roteador em volta (`useLocation`): no artefato, dentro do `M2.Provedor`.
- **O nome acessível é `mobs2`** (o `alt` da imagem); na logo de produto, a marca e o nome do produto.
- **A cor da marca é a do papel de ação**, o mesmo valor do `--primary` em cada tema (11,9:1 na sidebar escura; 12,9:1 no branco; `notas-de-construcao.md`, O claro). Nunca pinte a marca com outra cor, nunca use o lima no fundo claro (1,4:1, lei V12) e nunca mude a forma.

## O que não fazer

- Não use a marca como ícone de botão nem dentro do conteúdo da tela: ela mora no topo da sidebar e na aba do navegador.
- Não misture os arquivos: o escuro vai no fundo escuro, o claro no fundo claro e no papel.
- Não escreva o nome do produto em texto da Inter do lado da marca: na logo de produto, o nome é desenho, com a segunda cor (`--logo-type`).
