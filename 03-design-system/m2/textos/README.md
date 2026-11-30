O M2 é o design system da Mobs2. Ele foi tirado inteiro do código (`06-prototipo/app/src`): os tokens, as peças, o CSS, os textos e as regras de comportamento são os que estão em uso, valor por valor. Todo sistema novo da Mobs2 nasce daqui, construído por pessoas ou por agentes de IA. Leia este livro inteiro antes da primeira tela; as seções e o guia de cada peça dizem o resto, regra por regra.

## O que é o M2 e o que ele resolve

- **O mesmo em todo produto.** A mesma cor de ação, o mesmo roxo de fundo, a mesma fonte, a mesma lista de escolha e a mesma paginação em todo produto. Quem usa um sistema da Mobs2 reconhece o outro (lei V12).
- **O código é a fonte.** O que está aqui foi lido do código, não de um desenho: o artefato carrega as peças reais (`window.M2`), o CSS real (`bundle.css`) e os tokens reais (`tokens.css`). Quando outra documentação e o código discordam, vale o código.
- **Feito pra operação.** Os sistemas da Mobs2 acompanham frota em operação: gente que olha a tela horas seguidas, em monitor de sala de controle e em notebook no plantão, imprime relatório e responde ao cliente (`01-produto/dominio.md`, A tese). Por isso o escuro é o padrão, a cor de ação é rara, o número é tabular e nada se mexe sem motivo.
- **Pra construir igual.** Cada regra traz o nome do token, da classe, da peça e da prop, com o arquivo e a linha de onde saiu. Quem constrói um sistema novo só com este livro tem que chegar no mesmo resultado.

## Como usar

### No artefato (as prévias e os protótipos rápidos)

A página do artefato já carrega, nesta ordem: o `tokens.css` (os dois temas), a fonte Inter (400, 500, 600 e 700), o `components/bundle.css` (o CSS das peças, igual ao do app), o React 18.3.1, o ReactDOM 18.3.1 e o `components/bundle.js`, que define `window.M2` com as peças reais do código.

- **Monte tudo dentro do `M2.Provedor`.** Ele é a raiz que toda peça espera, igual à do `App.jsx`: o endereço em memória (`MemoryRouter`), o estado global (empresa, UC, toasts, a faixa de largura), o anfitrião das dicas (`DicaHost`), a base do mapa e o anfitrião dos toasts (`ToastHost`). Peça que usa o estado global, a dica, o toast, o popover, o modal ou o mapa quebra fora dele. A prop `rota` dá o endereço inicial (padrão `/`).
- **Escreva script clássico**, sem `import` e sem JSX: `React.createElement` de `window.React` e `ReactDOM.createRoot` de `window.ReactDOM`.
- **O tema vem do `<html>`.** `data-theme="escuro"` (ou nada) é o escuro; `data-theme="claro"` é o claro. O pacote espelha o `data-theme` no `data-tema` que o código lê (`03-design-system/m2/pacote/entrada.jsx`), então as duas formas funcionam. O mapa é uma ilha clara nos dois temas: o `.map` leva `data-tema="claro"`, e o `bundle.css` dá a ele os tokens do claro, então os controles por cima dele são brancos também com a página escura, como no app.
- **As citações `arquivo:linha` são do código de onde o M2 sai**, não dos arquivos daqui: `src/` é o `06-prototipo/app/src/`, e o `tokens.css` citado é o `03-design-system/tokens.css`. Aqui, o `tokens.css` é o compilado dos tokens; o anel de foco (`--focus-ring`), o reduzir movimento e o claro pelo `data-tema` estão no `components/bundle.css`, que a página carrega junto.
- **O que o `window.M2` tem:** as peças (`Abas`, `Tabela`, `Rodape`, `Toolbar`, `Chip`, `CampoTexto`, `CampoEscolha`, `Opcoes`, `Modal`, `PainelLateral`, `FolhaDeBaixo`, `Estado`, `Pedido`, `Icone` e as outras), a casca (`Sidebar`, `Topo`, `Gaveta`, `Logo`), o mapa (`Mapa`, `ZoomDoMapa`, `Veiculo`, `Parada`, `Previsto`, `Realizado`, `CartaoNoMapa`, `BarraDoPlayer` e os marcadores), e o apoio: `M2.mock` (o dado de `04-dados/mock`, sem as notas), `M2.formatos` (`src/dados/formatos.js`), `M2.relogio` (o relógio fixo), `M2.geometria` (a projeção do mapa), `M2.Icones` (os 89 ícones Lucide do código), `M2.useGlobal`, `M2.useLargura`, `M2.ordenar` e `M2.paginar`.

```html
<div id="raiz"></div>
<script>
  const e = React.createElement;
  const { Provedor, Icone, Icones, mock, formatos } = window.M2;
  const ativo = mock.base.ativos[0];
  function Exemplo() {
    return e('div', { style: { display: 'flex', gap: 'var(--space-3)', alignItems: 'center' } },
      e('button', { type: 'button', className: 'bt p lead nar' }, e(Icone, { de: Icones.Plus }), 'Nova rota'),
      e('span', { className: 'tab-num' }, formatos.ativo(ativo.codigo)));
  }
  ReactDOM.createRoot(document.getElementById('raiz')).render(e(Provedor, null, e(Exemplo)));
</script>
```

### Num sistema novo em React, com o repositório do código

1. **Use a mesma base:** Vite 5.4.21, React 18.3.1, `react-router-dom` 6.28.2, `lucide-react` 0.460.0 (exatamente essa) e a Inter 4.0 dos arquivos (`05-recursos/fontes`, `inter-arquivos.css`, pesos 400, 500, 600 e 700), em JavaScript (`06-prototipo/app/package.json`). Nenhuma biblioteca de componentes de fora e nenhum framework de CSS; a planilha se lê com `read-excel-file` 5.8.0 e o mapa é código próprio sobre a base SVG, sem Leaflet, Google ou tiles de fora (`06-prototipo/CLAUDE.md`, A stack).
2. **Copie os tokens** (`03-design-system/tokens.css`) e importe antes de tudo. No código o claro liga com `data-tema="claro"` no `<html>`.
3. **Copie as peças** de `06-prototipo/app/src/ds` (e `casca/` e `mapa/` se o sistema tiver casca e mapa), com o CSS na ordem do `main.jsx`: `tokens.css`, `inter-arquivos.css`, `ds/pecas.css`, `ds/app.css`, `ds/extras.css`, `ds/entrada.js` (a entrada da vez, teclado ou ponteiro) e o `casca/casca.css` que a casca importa.
4. **Monte a raiz como o `App.jsx` (linhas 90 a 103):** o `BrowserRouter`, o `EstadoGlobal`, o `DicaHost`, o `Ambiente` (que aplica o tema e o movimento do endereço), a `BaseDoMapa` (uma vez por página), a moldura com a sidebar ou a gaveta e o `ToastHost`. As camadas (dica, toast, popover, modal) vão pro `#tela` ou, sem ele, pro `#app`.
5. **Mudou uma peça, regere este livro:** da raiz do repositório, `node 03-design-system/m2/gerar.mjs <pasta-de-saída> [--em <ISO>]`. O script relê os tokens, empacota as peças, junta o CSS, conta os ícones que o código importa e monta o artefato de novo em `<pasta-de-saída>/project`, apagando o que havia lá. Não edite o artefato à mão.

## Os princípios

Tirados do domínio (`01-produto/dominio.md`) e das leis (`03-design-system/leis.md`). Quando uma tela tiver dúvida, um destes decide.

1. **Um dado só.** Nenhuma tela guarda cópia própria do que outra já tem; o horário da R-014 é o mesmo em toda tela. Todo número vem do dado (no protótipo, do mock): nunca invente um valor.
2. **Previsto contra realizado, lado a lado.** O previsto é contínuo e claro, com a borda em `--accent` e o miolo em `--accent-miolo`, por baixo; o realizado é contínuo e forte em `--realizado`, a cor do ativo, por cima (lei P2). Os dois se separam pela claridade e pela largura, e não só pela cor. É a comparação que a operação faz o dia inteiro.
3. **O sistema explica.** Botão bloqueado diz o que falta pra liberar (P7: `Escolha a unidade de controle primeiro`); o que nunca libera naquela tela não aparece nela. Estado vazio diz de onde vem o dado e leva pra onde se resolve.
4. **O estado ocupa o lugar do conteúdo.** Vazio, carregando, erro, sem acesso e o filtro que falta ficam no mesmo lugar e no mesmo tamanho do conteúdo (P6), e são a mesma tela com o dado do caso, nunca outra tela.
5. **Tudo responde.** Todo controle que aparece faz alguma coisa, ou explica por que está bloqueado. Controle que não faz nada é defeito.
6. **A cor de ação é rara.** O `--primary` vai na ação, no item ativo, na seleção, no foco e na logo (V12); no código ele também pinta o link (`.lk`), o contador (`.badge`) e, no mapa, o agrupamento de veículos e o ponto marcado. O status nunca usa a cor de ação.
7. **Mesma entrada, mesma saída.** O relógio é fixo (nos exemplos, quinta 17/09/2026, 11:20, `M2.relogio`), nada é aleatório e nada se guarda no navegador (`localStorage`, `sessionStorage`, IndexedDB): recarregar volta ao dado.
8. **A tela é do produto.** Nota de protótipo, marcador de decisão e rótulo de rascunho nunca entram na tela (P9); nunca fale tecnologia com quem usa (provedor, API, serviço, telemetria crua).
9. **O toque não depende do mouse.** Nada aparece só com o mouse em cima num aparelho de toque; o alvo de toque é de 44 px (`--touch`) com `pointer: coarse`, sem mudar o desenho.
10. **Uma rolagem por área.** A página rola com a topbar, a barra, as abas e o cabeçalho da tabela presos; painel, modal e lista rolam por dentro, com título e rodapé presos. Nunca uma rolagem dentro da outra na mesma direção (P11). No computador, a área que não cabe mostra a barra o tempo todo (a classe `.rola`: trilho de 12, polegar em `--input` que vai a `--muted-foreground` com o mouse, `src/ds/app.css` linhas 20 a 51); no toque, a barra é a do sistema e só aparece no gesto (P12).

## As regras de lista que todo sistema repete

O que mais se repete entre os produtos. Cada seção traz o resto, regra por regra.

- **A tabela pagina de 20 em 20** (P10, `POR_PAGINA = 20`, `src/ds/Tabela.jsx` linha 17), sem seletor de tamanho, com a página no endereço. O rodapé fica embaixo do cartão, fora dele: `1–20 de 193 registros` (o Log nos 90 dias, `02-telas/T13-log/estados.md`), com a faixa em negrito e a meia-risca, a seta de cada lado (`Página anterior`, `Próxima página`) e até sete lugares de página, com reticências a partir de 8 páginas (`lugares`, linhas 31 a 36). Numa página só, só o total. Trocar de página mantém filtro, ordem e marcação e volta a lista pro topo; ordenar e filtrar voltam pra página 1. No celular, o `Mostrar mais` de 20 em 20 (`MostrarMais`). Lista presa no mapa, tabela de indicador, aba de ajuste e tabela de modal mostram tudo e rolam.
- **Duas alturas de linha, uma por tabela** (V11): 40 com uma linha, 52 com duas (`.tbl.l52`); o texto que passa de duas linhas corta com reticências e a dica traz o inteiro.
- **A página não rola pro lado** (P8): abaixo de 1440 o respiro lateral da célula cai de 12 pra 8; de 768 a 1199 a tabela larga rola dentro do cartão com a primeira coluna presa; abaixo de 768 a lista vira cartão.
- **A caixa de seleção** (P5): na lista de escolha múltipla, no fim do nome; na tabela e no formulário, antes do texto, com o marcar a página no cabeçalho.
- **A barra de filtros é uma peça só** (`Toolbar`, `src/ds/Filtros.jsx` linhas 1 a 8): a tela declara os recortes e a barra decide o que cabe. Todo chip com valor tem o X; sem UC, data ou período, a tela pede o que falta (`Pedido`). Quando falta lugar, a ordem de ceder é: a UC e a UO viram sigla, os recortes vão pro `Mais filtros` do último pro primeiro, o estado à direita encurta, as ações secundárias vão pro `⋯`, a UC encurta até 144, a busca vai de 260 a 200 e, por fim, duas linhas. Escolher valor nunca tira chip da barra.

## As regras de comportamento que toda tela repete

O que mais se pergunta ao montar uma tela. Cada seção traz o resto, regra por regra.

- **O modal** (seção Camadas): `sm` de 440 pra confirmar, `md` de 720 pro formulário e `lg` de 1040 pro assistente; abaixo de 768, tela cheia. O clique no véu não fecha (só com `fechaNoVeu`, num modal de leitura). O X, o Esc e o `Cancelar` são a mesma saída e, com alteração, perguntam `Sair sem salvar?` antes.
- **O Esc fecha só a camada de cima**, uma por vez: com uma lista aberta dentro do modal, o primeiro Esc fecha a lista e o segundo, o modal (seção Camadas).
- **Confirmar ou desfazer** (seção Interação): o que desfaz trabalho pergunta antes, num modal; o que se desfaz fácil acontece na hora, e o toast traz o `Desfazer`. A confirmação não tira o `Desfazer`: o `Inativar área` pergunta e ainda deixa voltar.
- **O filtro** (seção Filtros): no computador e no tablet, vale na hora, e a busca filtra a cada tecla; no celular, a folha de Filtros guarda um rascunho e só vale no `Aplicar`. A barra não tem Limpar (C-143): cada chip tem o X, o `Limpar tudo` fica no rodapé do Mais filtros e na folha, e o estado sem resultado traz o `Limpar filtros`.
- **Sem resultado** (seção Retorno e estados): a peça `Estado` toma o lugar e o tamanho da lista, com o cabeçalho da tabela à vista. O título diz o que não tem, com o recorte (`Nenhuma rota neste filtro`); o texto, o que fazer (`Mude a busca ou limpe os filtros.`); e o botão resolve ali (`Limpar filtros`; na lista que só a busca recorta, como nos Relatórios e no painel do Ao vivo, `Limpar busca`, com o título `Nenhum relatório com “combustível”`). Na lista de escolha, uma linha apagada: `Nenhum resultado com “R-999”.`
- **No celular** (seções Responsivo e Casca e página): abaixo de 1200, a sidebar vira a gaveta, por cima e com véu; abaixo de 768, o modal e o detalhe viram tela cheia, o painel ao lado do mapa vira folha de baixo e a tabela vira cartão.

## O conteúdo

### A voz

- **Frase curta e direta, no tom de quem trabalha junto.** `Escolha a data`, `Limpe os filtros pra ver todas.`, `Não deu pra carregar os alertas`, `Tente de novo em alguns segundos.`, `Não dá pra desfazer.`
- **O título do estado diz o que aconteceu; o texto diz o que fazer.** `Nenhuma área neste filtro` com `Limpe os filtros pra ver todas.` e o botão `Limpar filtros`.
- **O botão diz a ação com o objeto:** `Nova rota`, `Escala avulsa`, `Ver registros`, `Abrir no Replay`, `Baixar modelo`, `Sair da conta`, `Tentar de novo`.
- **A tela não ensina tecla** (P15). O teclado funciona em tudo, mas nenhum rótulo ou rodapé escreve "use as setas"; a instrução vai na descrição do campo, pro leitor de tela. O rodapé da lista de escolha nunca ensina: na única, não tem texto (só o `Limpar`, quando há valor); na múltipla, conta os marcados (`1 selecionado`); e a lista que a tela monta pode contar o que mostra (`2 de 10 ativos`, nos Relatórios).
- **O vocabulário é o da operação** (`01-produto/dominio.md`, O vocabulário): auxiliar, nunca ajudante; veículo, nunca carro; pontualidade, nunca aderência; área (de operação ou proibida), nunca zona nem região; cerca (da UO e da parada), nunca área pra cerca; entrega, nunca parada quando se conta pedido; Indicadores operacionais, nunca Dashboard gerencial; Log, nunca Registro de auditoria; Resultado das entregas, nunca Entregas e não-entregas.
- **Nunca aparece na tela:** o fiscal (CT-e, NF-e, SEFAZ, ERP) e a tecnologia (provedor, API, telemetria crua, nome de banco ou de serviço).
- **Funcionário, nunca motorista** (P13): `Funcionário`, `Buscar UO, ativo ou funcionário`. O ativo não é de uma pessoa só.
- **Parada não é entrega.** Todo percentual conta entregas: a parada com 4 entregas e 1 recusa conta 3 de 4.

### A caixa

- **Só a primeira palavra em maiúscula**, em título, botão, rótulo, aba e menu: `Programação do dia`, `Gestão de viagens`, `Unidade de controle`, `Mais filtros`.
- **Nome próprio e nome de tela mantêm a maiúscula dentro da frase:** `Abrir a Programação do dia`, `Abrir no Replay`.
- **Caixa alta só no eyebrow** (`--text-eyebrow`, 11 px, 600, `letter-spacing: var(--eyebrow-tracking)` de 0,08em), como o rótulo `Empresa` da sidebar e os grupos do menu.

### Os números

- **Todo número é tabular** (V6): `font-variant-numeric: tabular-nums`, na classe `.tab-num` ou na da peça (`.tbl .r`, `.badge`, o `.pf` da lista). Km, horário, percentual, contagem e placa alinham na coluna e não dançam quando mudam.
- **O formato é o do Brasil, com uma função por tipo** (`src/dados/formatos.js`, `Intl.NumberFormat('pt-BR')`): `numero(v, casas = 0)` (`1.284`), `km(v, casas = 1)` (`1.284,6 km`), `pct(v, casas = 1)` (`94,2%`, sem espaço antes do %), `dinheiro` (`R$ 2,90`, sempre duas casas), `metros` (`50 m`), `kmh` (o valor inteiro com `km/h`), `duracao(segundos)` (`40 s`, `1 min 50 s`, `16 min`, `1 h 05 min`) e `duracaoMin(minutos)`. Sem valor (`null`), toda função devolve a meia-risca.
- **Número e unidade nunca quebram separados:** entre eles vai o espaço que não quebra (`NB`, U+00A0). As funções de `formatos.js` já fazem.
- **Singular e plural pelo número:** `conta(n, 'área', 'áreas')` dá `1 área` e `4 áreas`.
- **Sem valor, a meia-risca:** a célula vazia leva `–` (`MEIA`, U+2013), nunca "0", "N/A" ou vazio.

### As datas e as faixas

- **Data:** `17/09/2026` (`data`); curta, `17/09` (`dataCurta`); hora, `11:20` (`hora`).
- **Período:** `16/09 a 17/09/2026`; de um dia só, só a data (`periodo`).
- **Faixa prevista, com meia-risca sem espaço:** `06:00–12:40` (`faixa`); o cabeçalho é `Início–fim`.
- **O que aconteceu e a mudança, com a seta e espaço dos dois lados:** `06:41 → 06:44`, `Ativa → Inativa`, `R$ 2,85 → R$ 2,90` (`mudanca`, U+2192). Nunca `->`.
- **"a" por extenso** quando a faixa é frase ou rótulo de mapa: `16/09 · 08:00 a 11:00` (o período do item no Replay, `T06-replay/pecas/Painel.jsx` linha 24).
- **Pro leitor de tela**, a mudança do Log põe a seta num `<span aria-hidden="true">` e o leitor ouve "de" antes e "para" depois, em `.ocultar-leitor` (`T13-log/T13.jsx` linhas 72 e 73). A classe `.ocultar-leitor` (`src/ds/app.css` linha 11) é o texto só pro leitor de tela em todo o sistema.
- **As constantes** (`formatos.js` linhas 5 a 7 e 33): `NB` (U+00A0), `MEIA` (U+2013), `SETA` (U+2192) e `SEP_ATIVO` (` | `).

### As pessoas, os ativos e as siglas

- **Pessoa:** `matrícula - nome` (`20418 - Anderson Ribeiro`, função `pessoa`). Usuário da web não tem matrícula: só o nome. Só o nome, sem matrícula: `nomeDaPessoa`. A UO pelo id: `uo`.
- **Ativo:** `código | placa | modelo - ano` (`V-014 | MOB-4C21 | VUC 3/4 - 2022`, função `ativo`): a barra separa os três campos e o hífen fica só entre o modelo e o ano (P3). Em tabela e cartão, duas linhas: `V-014 | MOB-4C21` em cima e `VUC 3/4 - 2022` embaixo (`ativoDuasLinhas`). Na lista de escolha e na busca, uma linha que só quebra antes do modelo. No cartão do mapa, o ativo é o cabeçalho, numa linha, com o código em 600 e o resto em secundário, e o corpo não repete. No marcador do mapa, só o código. A busca aceita matrícula, código, placa e modelo. É o padrão da casa pra descrever o ativo: onde ele aparece pra ser lido, vai com as três partes, e só o marcador e o nome acessível de um controle ficam com o código. As formas, uma por uma, e os lugares do código que ainda escrevem o ativo curto estão em `08-conteudo-e-formatos.md`.
- **Texto longo quebra só entre blocos** (P4), nunca no meio de um nome ou de `VUC 3/4`. A última palavra não fica sozinha na linha (`semViuva`).
- **UC e UO** (P14): `Unidade de controle` e `Unidade organizacional`. Nas frases que explicam e no rótulo de campo, sempre o nome inteiro (`Escolha a unidade de controle`; o rótulo de campo passa por `nomeInteiro`, que faz `UO de saída` virar `Unidade organizacional de saída`, `src/ds/Sigla.jsx` linhas 39 a 46). No rótulo curto por natureza (cabeçalho de tabela, aba, legenda do mapa, linha de status), a sigla com a peça `Sigla` (ou `comSiglas(texto)`): um `<abbr className="sigla">` com a sigla escondida do leitor e o nome por extenso em `.ocultar-leitor`, e o nome com maiúscula na dica (linhas 13 a 21). Pro `aria-label`, `porExtenso(texto)`. Na barra, o chip mostra o nome inteiro quando cabe (`Unidade de controle: Operação Belo Horizonte`), e virar sigla é o primeiro degrau de quando falta lugar; no chip do painel ao lado do mapa e no do celular, a sigla. Com a sigla, o nome inteiro fica na dica e pro leitor de tela; o título e a busca da lista que o chip abre dizem sempre o nome inteiro.
- **A busca não diferencia maiúscula nem acento** (`normaliza`, `bate`).

### A pontuação

- **Nenhum travessão (U+2014) em lugar nenhum**, de tela ou de documento. Use dois-pontos, vírgula ou parênteses; a meia-risca só em faixa de valor e na célula vazia. A linha 1 do `tokens.css` leva o sinal porque é a marca que o formato do artefato exige: é marca de máquina, não texto.
- **Aspas tipográficas** “ ” em texto de interface: `Nenhum resultado com “zzz”.`
- **O ponto do meio** separa blocos curtos na mesma linha: `9 · Drogaria Centro Sul`.

## O visual

### A cor, por papel

Escolha o token pelo papel, nunca pela cor (V1). O valor muda com o tema; o papel não.

| Papel | Token | Escuro | Claro |
|---|---|---|---|
| Fundo da aplicação | `--background` | `#1A0F20` | `#F7F5F8` |
| Cartão, tabela, sidebar, modal | `--surface` | `#26192E` | `#FFFFFF` |
| Mouse em cima, desligado, etiqueta neutra, fundo do toast | `--surface-muted` | `#352140` | `#F2EFF4` |
| Poço: o fundo da foto (`.phi`) e da prévia da mensagem (`.ywa`) | `--surface-sunken` | `#120A17` | `#ECE7EF` |
| Divisória e contorno de cartão | `--border` | `#432C50` | `#E7E1EA` |
| Contorno no mouse em cima, contorno da dica e do toast, trilho do interruptor desligado, borda da área de soltar | `--border-strong` | `#5F4170` | `#CEC5D3` |
| Contorno de campo, caixa e rádio | `--input` | `#836C91` | `#8A7A93` |
| Texto principal | `--foreground` | `#EFE9F3` | `#251A2B` |
| Texto secundário, rótulo, placeholder | `--muted-foreground` | `#AF9BBA` | `#6F5F78` |
| Ícone apagado e desligado (nunca texto) | `--subtle-foreground` | `#836C91` | `#9A8BA3` |
| A ação, o ativo, a seleção, o foco | `--primary` | `#AAEF00` | `#4F007D` |
| O principal com o mouse em cima | `--primary-hover` | `#BCF53A` | `#3F0064` |
| O principal pressionado | `--primary-active` | `#95D400` | `#33004F` |
| Fundo do escolhido e do item ativo | `--primary-soft` | `#332E29` | `#F3E9F8` |
| Texto sobre o `--primary-soft` | `--primary-soft-fg` | `#AAEF00` | `#4F007D` |
| Texto sobre o `--primary` | `--primary-foreground` | `#1A0F20` | `#FFFFFF` |
| O previsto (só ele): a borda da linha | `--accent` | `#CE8BF5` | `#A35FD6` |
| O previsto: o miolo claro da linha, no mapa | `--accent-miolo` | `#CFB0E7` | `#CFB0E7` |
| A etiqueta em accent (`.tgx.acc`): fundo, texto e borda | `--accent-soft`, `--accent-fg`, `--accent-brd` | `#3C234A`, `#E0B4FA`, `#5F4170` | `#F4E7FA`, `#6A2C9A`, `#CBADDB` |
| O realizado, a cor do ativo | `--realizado` | `#2FCF74` | `#158448` |

- **O status é sinal na cor cheia mais o rótulo** (P1), com o texto em `-fg` sobre o fundo `-bg` e a borda do aviso em `-brd`: `--neutral-*` (Não iniciado), `--info-*` (Em andamento, e só o papel de informação), `--success-*` (Concluído), `--warning-*` (Não finalizado), `--destructive-*` (Estourou horário, erro). Texto nunca na cor cheia de sucesso ou atenção.
- **As áreas no mapa:** a de operação em azul, o da informação (`--area-operacao`, preenchimento `--area-operacao-fill`, contorno de 2 tracejado 8/5, alerta ao sair; a etiqueta `.tgx.op` em `--area-operacao-bg`), a proibida em vermelho (`--destructive`, preenchimento `--area-proibida-fill`, contorno de 2 contínuo, alerta ao entrar); a cerca da UO é neutra.
- **As séries** (`--series-1` a `--series-5`) dão um tom por ativo no Replay e no Controle de passagem; a primeira é o verde do ativo. **O tempo parado** no Replay usa `--parado-1` a `--parado-5`, nunca cor de série; o 1 a 3 min é o anil, outro tom que o azul da área.
- **O mapa tem as cores do Google Maps** nos dois temas (os tokens `--map-*`: terra, água, parque, aeroporto, as vias por peso, o contorno da via e os nomes): é o único lugar fora do roxo e do lima. O que flutua sobre ele continua no M2.
- **A rodela do posicionamento** (Replay e Controle de passagem) tem tokens próprios, definidos no CSS das peças a partir dos do tema: `--rodela-fundo`, `--rodela-borda` e `--rodela-seta` (`src/ds/extras.css` linhas 324 e 325).
- **Transparência só com token:** o vidro (`--glass-bg`, `--glass-brd`, `--glass-divider`), o véu atrás do modal (`--veil`), o trilho da barra de progresso (`--track`), a etiqueta sobre foto (`--photo-tag-bg`), o sublinhado do link (`--link-underline`) e o lugar de soltar (`--drop-bg`).

### Os dois temas

- **O escuro é o padrão** e abre sozinho; as telas nascem nele (V2). O claro sai dos mesmos tokens, com os mesmos papéis: nenhuma tela é desenhada duas vezes.
- **No produto, o tema troca no menu da conta** (Tema: Escuro e Claro, `src/casca/Casca.jsx` linhas 88 a 91) e vai no endereço (`?tema=claro`), não no navegador.
- **Trocar de tema não anima:** tudo troca no mesmo quadro (a classe `.sem-transicao` desliga as transições por um quadro, `src/ds/app.css` linhas 17 e 18).
- **Contraste medido nos dois temas** (V3): texto 4,5:1; ícone, traço, sinal e contorno de campo 3:1. O lima não vai em fundo claro (1,4:1 no branco): no claro, a ação é o roxo.

### A tipografia

A Inter (`--font`: `Inter, system-ui, sans-serif`), em sete degraus de tamanho e só neles (V5). O token é o atalho `font` inteiro (`font: var(--text-corpo)`); use ele no CSS novo. O CSS das peças (`pecas.css`, gerado dos quadros) escreve o mesmo par de tamanho e entrelinha à mão (`font-size:13px;line-height:20px`); só a casca e algumas telas usam o atalho (`.topo h2` com `--text-titulo-pagina`, `.md-texto` com `--text-corpo-lg`).

| Degrau | Token | Peso, tamanho e entrelinha | Onde |
|---|---|---|---|
| Número de destaque | `--text-numero-destaque` | 600, 26 px / 32 px | o número de indicador (`1.284,6 km`, `94,2%`), tabular |
| Título da página | `--text-titulo-pagina` | 600, 20 px / 28 px | o nome da tela na topbar (`.topo h2`, com `letter-spacing: -0.01em`; no celular, `--text-titulo-secao`) |
| Título de seção | `--text-titulo-secao` | 600, 16 px / 24 px | título de seção e de modal |
| Corpo grande | `--text-corpo-lg` | 400, 14 px / 22 px | o texto do modal (`.md-texto`, em `--muted-foreground`); em 600, o título do estado vazio (`.sx b`) |
| Corpo | `--text-corpo` | 400, 13 px / 20 px | tabela, controle, campo; 500 no botão, na aba e no item ativo |
| Meta | `--text-meta` | 400, 12 px / 16 px | texto secundário, etiqueta, ajuda de campo; em 500, a dica; em 600, o cabeçalho de tabela e o rótulo de campo (`.fh`) |
| Eyebrow | `--text-eyebrow` | 600, 11 px / 16 px, caixa alta, 0,08em | o único abaixo de 12 |

- **Os pesos são 400, 500 e 600.** O 700 só aparece no número dentro de um disco: a parada e o agrupamento no mapa (12 px), a sequência da rota (`.sq .n`, 12 px) e o cartão da parada (`.parada-num`, 11 px).
- **Todo texto tem entrelinha explícita.** Sem ela, o texto varia meio pixel entre máquinas. Além das do token, o código usa duas: 13/18 no corpo das linhas de lista com duas linhas (`.trow`, `.sq`, `.pq2`, o nome da conta na sidebar) e 14/20 no título do cartão do celular e do cartão de relatório (`.mct`, `.rpc-h`, `.frl b`).
- **Abaixo de 12, só o eyebrow** (V5), com três exceções no código: o número do disco da parada (11/700), a atribuição do mapa (11/14) e o texto miúdo do alternador da rota (`.t02-sg2 small`, 11/14).
- **Título com aperto:** o título de seção (`.gt`), o da página e o número de destaque (`.kp .kv`) levam `letter-spacing: -0.01em`.
- **O texto é suavizado:** `-webkit-font-smoothing: antialiased` e `-moz-osx-font-smoothing: grayscale` no `body` (`pecas.css` linha 5).

### O espaço, a medida e a forma

- **O espaço é de base 4:** `--space-1` 4, `--space-2` 8, `--space-3` 12, `--space-4` 16, `--space-5` 20, `--space-6` 24, `--space-8` 32, `--space-10` 40, `--space-14` 56.
- **A medida inclui a borda** (V10, `box-sizing: border-box` em tudo): a faixa de 56 tem 56 com a linha, e a linha de tabela tem 40 com a divisória.
- **As medidas fixas:** `--sidebar-w` 232, `--bar-h` 56 (topbar e barra de filtros), `--row-h` 40 (linha de tabela; 52 com duas linhas, V11), `--nav-item-h` 36, `--control-h` 32 (botão, campo, chip), `--popover-filter-w` 340 (com a lista do filtro de 224, `--popover-list-min-w`, e de 280 com a busca, `--popover-list-search-min-w`), `--icon` 16, `--touch` 44.
- **Os raios:** `--radius-xs` 4 (caixa de seleção, alternador, esqueleto), `--radius-sm` 6 (botão, campo, chip de filtro), `--radius-md` 8 (cartão, popover, tabela), `--radius-lg` 10 (o cartão no mapa `.cartao-mapa`, o formulário no mapa `.mform`, o vidro `.gl`), `--radius-xl` 14 (modal), `--radius-full` (etiqueta, contador, avatar, ponto de status, interruptor). A folha de baixo do celular tem 16 só nos cantos de cima, escrito no CSS (`.msh`, `pecas.css` linha 746), e o modal de tela cheia do celular (`.md.fs`) não tem raio.
- **A borda é de 1 px**, em `--border` no cartão e na divisória e em `--input` no campo; a caixa de seleção, o rádio, o disco do passo e a área de soltar têm 1,5 px. Na lista e na tabela, a última linha não tem borda embaixo (V8).
- **As larguras das camadas:** popover de filtro e Mais filtros 340 (`--popover-filter-w`), a lista do filtro com a largura do que mostra, de 224 a 340 (280 com a busca), menu 224 (`.mn`; o da conta, 216), dica até 260, toast 360, modal 440, 720 ou 1040 (`.md-sm`, `.md-md`, `.md-lg`), painel lateral 400, gaveta 264.

### A sombra e o vidro

- **Sombra só no que flutua** (V7): `--shadow-sm` no controle sobre o mapa e no vidro, `--shadow-md` no popover, no menu, na lista de escolha, na dica, no toast e no cartão do mapa, `--shadow-lg` no modal (`.md`) e na gaveta, `--shadow-side` no painel lateral (`.painel-lado`), `--shadow-sheet` na folha de baixo do celular (`.msh`), `--shadow-lift` na linha arrastada da sequência. Cartão e tabela são planos.
- **Vidro só sobre o mapa** (`.gl`): sólido, como os controles do Google Maps. O fundo `--glass-bg` é o `--surface` (o branco, porque o mapa é claro nos dois temas), sem transparência e sem desfoque (o `--glass-blur` é 0, e o `.gl` lê ele), com a borda `--glass-brd`, o raio `--radius-lg` e a sombra `--shadow-sm`, a elevação 1 do Google na tinta do texto. Mesmo sólido, o nome é vidro: é o que as peças leem. Dentro dele, o divisor é `--glass-divider`; o botão do zoom com o mouse em cima fica no `--surface-muted`.

### O movimento

- **Uma curva só, sem mola:** `--ease`, `cubic-bezier(0.16, 1, 0.3, 1)`. Linear só no que é dado: o veículo (`--dur-marker`, 600 ms) e o spinner (`--dur-spin`, 800 ms).
- **Três durações:** `--dur-fast` 120 ms pro que responde ao gesto (mouse em cima, pressão, cor, tique, o interruptor, a dica, o conteúdo que troca no lugar); `--dur-base` 180 ms pro que abre perto (popover, menu, lista, toast, o traço da aba que desliza, o alternador, o grupo que recolhe); `--dur-slow` 220 ms pro que cobre a tela (modal, painel lateral, gaveta, folha de baixo), o teto.
- **Dois tempos de espera:** a dica espera `--delay-tip` (300 ms) parada com o mouse e a seguinte, em menos de 300 depois de uma aberta, entra sem espera (`src/ds/Dica.jsx`); o toast fica `--dur-toast` (4000 ms), pausa com o mouse em cima, e o de erro fica até fechar (`src/ds/Toast.jsx` linhas 17 a 28).
- **Sai mais rápido do que entra** (M3): o que entrou em 180 sai em 120; o que entrou em 220 sai em 180.
- **Entra de onde abriu** (M4): o popover anda 4 (`--space-1`) na direção em que abre (`.para-cima`, `.para-esquerda`, `.para-direita`) e sai só apagando; o toast e o modal sobem 8 (`--space-2`); o painel lateral vem da borda da direita, a gaveta da esquerda e a folha de baixo de baixo; o painel que empurra a lista (Áreas) anda 16 da direita; a dica, o que liga no mapa e a barra de lote só aparecem.
- **Só opacidade e posição** (M5), nada em fila e nada em laço (M6), o dado troca no lugar (M7), o gesto interrompe (M8). Com reduzir movimento, `--dur-fast`, `--dur-base`, `--dur-slow` e `--dur-marker` vão a 0 (`tokens.css` linhas 270 a 272) e só o spinner continua girando (M9); neste design system, essa regra mora no `components/bundle.css`. As esperas ficam, porque são tempo de leitura e não movimento: a da dica e os 4 s do toast.
- **A camada se monta e se desmonta com `usePresenca`** (`src/ds/presenca.js`): ela monta fechada e abre no quadro seguinte, põe `data-estado` (`fechado`, `aberto`, `saindo`), espera a transição de saída antes de tirar do DOM e, se reabrir no meio da saída, vira dali mesmo. As classes estão em `src/ds/app.css` (linhas 63 a 147): `.cam-pop`, `.cam-dica`, `.cam-toast`, `.cam-veu`, `.cam-modal`, `.cam-lado`, `.cam-gaveta`, `.cam-folha`, `.cam-empurra`, `.cam-mapa`, `.cam-lote`, `.cam-troca` e o grupo que recolhe (`.recolhe`, `.seta-recolhe`, que gira 90 graus).

### Os estados de toda peça

- **Mouse em cima:** só com `@media (hover: hover)`, em `--dur-fast` (`pecas.css` linhas 801 a 841). O botão secundário e o chip vão a `--surface-muted` com a borda `--border-strong`; o fantasma (`.bt.g`) vai a `--surface-muted`; o principal vai a `--primary-hover` e o destrutivo a `--destructive-hover`; o chip com valor troca a borda e o texto pra `--primary-hover`; o campo troca a borda pra `--muted-foreground`; a linha de tabela, o item de menu e a opção da lista vão a `--surface-muted`, e a opção escolhida fica no `--primary-soft`. No toque, nada gruda depois do toque.
- **O cursor do teclado na lista** (o `.hv` da opção) só pinta quando a última entrada foi o teclado: `src/ds/entrada.js` põe `data-entrada="teclado"` ou `"ponteiro"` no `<html>`. Aberta com o mouse, a lista mostra só o escolhido e o hover de verdade (P16).
- **Pressionado:** só no botão (`.bt`), em `:active` e nunca no desligado: a escala vai a `--press-scale` (0,97) e a cor escurece (`--primary-active`, `--destructive-active`; o secundário e o fantasma ficam no `--surface-muted`), `pecas.css` linhas 808 a 814.
- **Foco do teclado:** o anel de 2 px em `--primary` com folga de 2 px (`--focus-ring`, `--focus-offset`), só com `:focus-visible` (`src/ds/app.css` linhas 14 e 15); no botão destrutivo, o anel é `--destructive`. O campo em foco (e toda busca, `extras.css` linha 96) troca a borda pra `--primary` com um halo de 3 px em `--focus-glow` (o lima a 22% no escuro, como o Configurador; o roxo-claro no claro), sem o anel; com erro, a borda é `--destructive` e o halo `--destructive-bg`. A aba, a opção da lista e o mapa levam o anel por dentro (`outline-offset: -2px`). O foco não espera: aparece na hora (`.in:focus-within`, transição 0).
- **Desligado:** o botão vai a `--surface-muted` com o texto e o ícone em `--subtle-foreground` (`.bt.ds`; o fantasma fica sem fundo, `.bt.g.ds`), e diz o que falta na dica (P7). O botão desligado usa `aria-disabled="true"`, não `disabled`: ele continua no Tab, a dica abre e o clique não faz nada. O item de menu desligado (`.mi[aria-disabled="true"]`) também; o campo de texto e o de hora desligados usam `disabled` (`src/ds/Campos.jsx` linhas 38 e 186).
- **Carregando:** o spinner (`LoaderCircle`) gira no lugar do ícone; sem ícone, ele vai no meio e o texto fica transparente (`.bt.ld.ctr`, `pecas.css` linhas 122 a 126). A largura do botão não muda, o texto não troca e o botão fica `aria-disabled="true"` e `aria-busy="true"` enquanto carrega (`BotaoDoRodape`, `T04-parametros/pecas.jsx` linhas 75 a 88).
- **Escolhido:** fundo `--primary-soft`, texto e tique em `--primary-soft-fg` (o mesmo valor do `--primary` nos dois temas), peso 500 (P16; `.opt.sel` e `.lb .li.sel`).

## A iconografia

- **Lucide 0.460.0**, o pacote `lucide-react@0.460.0`, exatamente essa versão. Traço 1,75 em todo lugar: o 2 do Lucide pesa demais no escuro.
- **Dois tamanhos:** 16 px no padrão (`.i16`: botão, campo, sidebar, tabela, controle do mapa, aviso) e 14 px em chip, etiqueta, caixa de seleção e mensagem de erro (`.i14`). No celular, o ícone do menu e do voltar da topbar, do `⋯`, do X da folha e dos itens do menu em folha sobe pra 20 (`tamanho={20}`); o aviso grande de "fica no computador" leva 24.
- **Uma tinta só**, `currentColor`: a cor vem do papel de quem usa (muted no repouso, foreground na ação, primary no ativo, subtle no desligado).
- **Use a peça `Icone`** (`<Icone de={Search} />`, `M2.Icone` com `M2.Icones`): ela põe o traço, o `aria-hidden` e a classe. Botão só com ícone tem `aria-label` e dica.
- **Um ícone por conceito** (V9). O grupo **Icones** deste design system lista os 89 que o código usa, cada um com o que quer dizer no produto.
- **Nada de emoji**, ícone preenchido ou ícone de outra biblioteca.
- **A marca** está no grupo **Marca**: a marca mobs2, nos dois temas, que a peça `Logo` desenha com o `--logo-mark` do tema da vez.

## O que nunca fazer

- Valor fora dos tokens: cor, tamanho, espaço, duração ou sombra escrita à mão.
- Número inventado: todo valor vem do dado.
- O destaque fora do lugar: o `--primary` é ação, o `--realizado` é o ativo, o `--accent` é só o previsto.
- Interação que só existe com o mouse em cima num aparelho de toque.
- Controle que aparece e não faz nada.
- Movimento fora da tabela de movimento, ou com duração escrita à mão.
- Montar um estado como outra tela.
- Dado guardado no navegador (`localStorage`, `sessionStorage`, IndexedDB).
- Nota de protótipo, marcador de decisão ou rótulo de rascunho na tela (P9).
- Falar tecnologia com quem usa (provedor, API, serviço, telemetria crua).
- Ensinar tecla na tela (P15).
- Travessão (U+2014) em qualquer texto.

## As seções

| Seção | O que tem |
|---|---|
| 01-leis | As leis visuais (V1 a V12), de produto (P1 a P16) e de movimento (M1 a M9), com o porquê de cada uma |
| 02-cores | Todos os tokens de cor nos dois temas, com o papel e o contraste de cada um |
| 03-tipografia | A Inter, os sete degraus, os pesos e o número tabular |
| 04-espaco-e-forma | O espaço de base 4, as medidas fixas, os raios, a borda e a sombra |
| 05-movimento | A curva, as durações, a entrada e a saída de cada camada, peça por peça |
| 06-responsivo | As faixas de largura (computador a partir de 1200, tablet de 768 a 1199, celular abaixo de 768), o toque e o que muda em cada uma |
| 07-acessibilidade | O foco, o teclado, o leitor de tela, o contraste e o alvo de toque |
| 08-conteudo-e-formatos | A voz, a caixa, os números, as datas, as pessoas, os ativos e as siglas, com as funções de `formatos.js` |
| 09-interacao | O que cada controle faz: menus, dicas, atalhos, a confirmação do destrutivo e o que o desenho não mostra |
| 10-retorno-e-estados | O toast, o aviso, o estado vazio, carregando, erro, sem acesso e o pedido do filtro que falta |
| 11-filtros | A barra de filtros, o chip, o Mais filtros, a ordem de ceder e a busca |
| 12-listas-de-escolha | A lista de escolha única e múltipla, a busca, o rodapé e o teclado |
| 13-tabelas-e-paginacao | A tabela, as duas alturas de linha, a ordem, a marcação, a paginação de 20 em 20 e o Mostrar mais |
| 14-formularios | Os campos, o rótulo, a ajuda, o erro, o stepper, a data, a hora e o salvar |
| 15-camadas | O popover, o menu, o modal, o painel lateral, a folha de baixo e o sair sem salvar |
| 16-casca-e-pagina | A sidebar, a gaveta, a topbar, a empresa, a conta e a página que rola |
| 17-mapa | A base, o zoom, as camadas, os marcadores, o previsto e o realizado, o cartão e o player |
| 18-graficos-e-indicadores | Os indicadores, os gráficos e os números de destaque |
| 19-governanca | De onde vem cada coisa, como mudar uma peça e como regerar o artefato |
