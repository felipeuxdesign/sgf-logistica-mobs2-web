# A lei do protótipo

Vale pra quem constrói o protótipo em `06-prototipo/app/`. A lei da raiz (`../CLAUDE.md`) vale junto.

## O que se constrói

O SGF Logística web inteiro, navegável, em `06-prototipo/app/`: as 13 telas do menu, com a casca, os momentos e os estados de `02-telas/`, nos três tamanhos (desktop, tablet, celular), com o dado de `04-dados/mock/` e as regras de simulação de `prototipo.md`. O palco abre por comando e mora fora da tela (`palco.md`): com ele fechado, o que aparece na janela é o produto.

## A stack

- **Vite + React 18, em JavaScript** (o padrão da casa). `react-router-dom` 6 pras rotas. Versões estáveis e fixas no `package.json`.
- **Ícones**: `lucide-react@0.460.0`, exatamente essa versão (a do design system). Traço 1,75.
- **Fonte**: Inter 4.0 dos arquivos de `05-recursos/fontes/` (`inter-arquivos.css`), empacotada no build. Nada de Google Fonts.
- **Estilo**: CSS próprio com os tokens de `03-design-system/tokens.css` como variáveis CSS. Nenhuma biblioteca de componentes de fora, nenhum framework de CSS.
- **Planilha**: `read-excel-file` pra ler XLSX; CSV e KML com código próprio (`DOMParser` pro KML).
- **Mapa**: código próprio sobre a base SVG de `05-recursos/mapa/` (projeção em `mapa.md`): arrastar, zoom, camadas e os nomes por vista. Nada de Leaflet, Google ou tiles de fora.
- **Testes de fidelidade**: Playwright, com o Chromium que já vier com ele.

## A estrutura

```
06-prototipo/app/
  index.html
  package.json
  vite.config.js
  public/            as amostras de download (cópia de 06-prototipo/amostras) e a base do mapa
  src/
    ds/              os componentes, uma vez cada, conferidos com as folhas (03-design-system)
    casca/           sidebar, topbar, gaveta, menu da conta, empresa e UC
    mapa/            a base, a projeção, arrastar e zoom, camadas, marcadores, nomes por vista
    telas/           uma pasta por tela: T01-areas … T13-log
    dados/           a ponte com o mock: importa 04-dados/mock/*.json, os formatos (04-dados/formatos.md) e os casos
    estado/          o estado global (empresa, UC, sidebar; o tema vem do endereço) e o estado de cada tela, que nasce do mock e morre ao sair
    simulacao/       o relógio fixo, a atualização do Ao vivo, o player do Replay, importar e baixar
    palco/           o painel do protótipo e o aviso de abertura, com os tokens e a fonte dele (palco.md); nada daqui entra nas telas
  testes/            as conferências: fidelidade, varreduras, responsivo, interação, movimento e palco
  vercel.json        a publicação na Vercel, com a raiz do projeto em 06-prototipo/app
```

O app importa o mock e os recursos de fora de `06-prototipo/app/` (`../../04-dados`, `../../05-recursos`): libere no `vite.config.js` (`server.fs.allow`) e não copie o mock pra dentro do app. As amostras e a base do mapa podem ser copiadas pra `public/` por um script do `package.json`.

## As regras de construção

1. **Componente primeiro.** Cada peça é construída uma vez em `ds/`, com os estados dela (repouso, hover, pressionado, foco, desligado, carregando), comparada com a folha onde ela está desenhada (`03-design-system/componentes.md`). A tela só usa.
2. **O estado vem do caso.** Um estado é a própria tela montada com o dado do caso (`04-dados/mock/casos.json`), nunca um quadro desenhado à parte. Um momento é a tela depois da ação do usuário.
3. **O quadro é o gabarito, nunca a peça.** O PNG e o HTML de `02-telas/TNN/quadros/` dizem como fica; nenhuma imagem de tela entra no app. O CSS dos quadros (`05-recursos/quadros/`) é referência de medida, não código: copie a medida e troque toda cor, tamanho e espaço pelo token do papel.
4. **Fidelidade medida.** Cada referência, nos três aparelhos, é aberta pelo `?ref=` no tamanho do quadro e fotografada; a foto é comparada com o PNG. As cores são as do M2 (lei V12) desde 02/12/2026, e os quadros também, desde 04/12/2026 (o protótipo fotografado de novo): a comparação vale pra forma, pro texto e pra cor. Diferença é bug ou desvio nomeado no `CHANGELOG.md`. A comparação aceita o antisserrilhado de fonte e de curva; peça fora do lugar, texto diferente ou cor diferente não.
5. **Os textos são os de `textos.md`.** Exatamente: acento, espaço, seta, meia-risca, maiúscula. Sem travessão em lugar nenhum.
6. **Tudo vem do token.** Nenhum hex, px de cor, duração ou sombra solta no CSS do app. A varredura procura e reprova.
7. **Responsivo é a mesma tela, em qualquer largura.** No código cada tela é uma só, com as faixas de `02-telas/responsivo.md` e as regras de `../10-responsividade/`. Os quadros de computador, tablet e celular são o aceite de três larguras, não o limite: de 320 a 2560 nada corta, nada sobrepõe e a página não rola de lado. Faça a tela no desktop, depois a passada responsiva, e confira nas larguras de `../10-responsividade/larguras.md`.
8. **Toque e teclado.** Todo tocável tem nome acessível; alvo de 44 com `pointer: coarse`, crescendo só pro lado livre; foco do teclado visível (anel de 2 com folga de 2); o teclado do celular nunca esconde o que importa.
9. **Movimento só o do design system** (`03-design-system/movimento.md`, a folha 21 e `02-telas/TNN/animacao.md`). Cada peça entra e sai como a tabela diz, com os tokens; a saída é mais rápida que a entrada. Respeite `prefers-reduced-motion`.
10. **O relógio é fixo.** Toda data e hora sai de `base.dia_nominal` e `base.hora_nominal`. Nenhum `new Date()` decide o que a tela mostra.
11. **Tudo responde.** Todo controle que aparece num quadro faz alguma coisa no protótipo. O que o desenho não mostra aberto (cada filtro, cada menu, cada campo, cada cabeçalho que ordena) está em `../09-interacao/`, com a peça do design system que ele abre e o dado do mock que o preenche. Controle sem efeito é bug.
12. **A área se desenha de verdade.** A Nova área e o Editar forma têm a ferramenta de desenho inteira: polígono ponto a ponto, raio, alças, desfazer, fechar a forma e importar KML (`../09-interacao/desenho-de-areas.md`).
13. **O palco fica fora.** O painel do protótipo e o aviso de abertura moram em `src/palco/`, numa raiz própria, com os tokens dele (`palco.md`). Nenhuma tela importa nada de lá.

## Publicar

- O build de produção roda local antes de dar por pronto (`npm run build` e `npm run preview`): o que funciona no modo de desenvolvimento às vezes quebra no build.
- `06-prototipo/app/vercel.json`: na Vercel, a raiz do projeto (Root Directory) é `06-prototipo/app`, com os arquivos de fora dela incluídos (o app lê `04-dados`, `05-recursos` e `02-telas`); constrói e serve como aplicação de uma página só (toda rota volta pro `index.html`), com `X-Robots-Tag: noindex`:

```json
{
  "installCommand": "npm ci",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }],
  "headers": [{ "source": "/(.*)", "headers": [{ "key": "X-Robots-Tag", "value": "noindex" }] }]
}
```

- O endereço direto abre certo (`/parametros?ref=T04-12`), no computador e no celular.
- Não faça push nem deploy: o Felipe sobe o repositório e liga a Vercel.
