# Acessibilidade

Todo controle funciona com o mouse, com o dedo e com o teclado, e tem nome pro leitor de tela. O foco se vê quando a pessoa usa o teclado e some quando ela usa o mouse. Nada depende de passar o mouse em cima. Os textos têm contraste nos dois temas. A tela não ensina tecla.

## O idioma

- O documento é `<html lang="pt-BR">` (`06-prototipo/app/index.html:2`). O leitor de tela lê em português.
- Todo nome acessível é escrito em português, na voz da tela: `Fechar`, `Abrir menu`, `Página anterior`, nunca `Close` ou `Menu`.
- A ordenação de texto compara em `pt-BR`, com número dentro do texto em ordem de número (`localeCompare(…, 'pt-BR', { numeric: true })`, `src/ds/Tabela.jsx:212`).
- O seletor de idioma do menu da conta mostra `PT` marcado e `EN` e `ES` desligados, com a dica `Disponível na próxima versão`.

## O anel de foco

O foco do teclado é um anel de 2 px com folga de 2 px, na cor de ação, e só aparece com o teclado:

```css
:focus-visible { outline: var(--focus-ring); outline-offset: var(--focus-offset); }  /* 2px solid var(--primary), 2px */
:focus:not(:focus-visible) { outline: none; }
```

(`src/ds/app.css:14` e `:15`; os tokens em `tokens.css:110` e `:111`). O anel aparece na hora, sem transição.

| Peça | O foco | Onde |
|---|---|---|
| Toda peça | o anel de 2 com folga de 2, em `--primary` | `app.css:14` |
| Botão destrutivo (`.bt.dg`) | o anel em `--destructive` | `pecas.css:816` |
| Chip de filtro | o anel no chip inteiro, quando o rótulo ou o X têm o foco (`.chip:has(.chip-rot:focus-visible)`); o rótulo e o X não desenham anel próprio | `extras.css:11` |
| Campo (`.in`) | a borda em `--primary` e o halo de 3 px em `--focus-glow` (`box-shadow`); com erro, o anel em `--destructive-bg` | `pecas.css:820` e `:820` |
| Busca | o mesmo do campo, também no clique (o navegador acende o `:focus-visible` em campo de texto no clique) | `extras.css:96` |
| Aba | o anel por dentro (`outline-offset: -2px`), com o raio do botão | `extras.css:204` |
| Opção da lista (`.opt.kb`, `.opt-todos`) | o anel por dentro (`-2px`) | `extras.css:78` e `:318` |
| Mapa | o anel por dentro da caixa do mapa (`-2px`) | `extras.css:209` |
| Marcador no mapa (Ao vivo) | o anel em `--primary`, de 2, em volta do marcador (`.t05-anel`) | `T05.css:133` |
| Alvo no mapa do Replay e do Controle de passagem | o traço do alvo em `--primary`, de 2 (o SVG não desenha `outline`) | `T06.css:94`, `T07.css:50` |
| Alça do desenho (Áreas) | o traço do ponto em `--primary` | `T01.css:57` |
| Área no mapa (Áreas) | o anel de 2 com folga de 2, com os tokens | `T01.css:43` |
| Texto cortado com foco | o anel de 2, com o raio `--radius-xs` | `extras.css:304` |
| Caixa do modal, do painel e da folha | sem anel quando recebe o foco por ter sido aberta com o mouse (`.md:focus`, `.painel-lado:focus`, `.msh:focus`) | `extras.css:152` |

Não troque o anel por sombra, nem tire o `outline` sem pôr outro sinal no lugar.

## A entrada da vez

O sistema sabe se a última entrada foi o teclado ou o ponteiro, e mostra o cursor do teclado só quando a entrada é o teclado.

- **`data-entrada` no `<html>`** (`src/ds/entrada.js`): vale `"ponteiro"` ao abrir; vira `"teclado"` em qualquer tecla que não seja só Shift, Control, Alt ou Meta; volta a `"ponteiro"` em `pointerdown` e `pointermove`. Fica no `<html>` pra o CSS ler.
- **O cursor do teclado nas listas** que andam com `aria-activedescendant` (o foco fica no campo, e a lista marca o item com `.hv`) só pinta com `[data-entrada="teclado"]` (`pecas.css:181` e `:182`): aberta com o mouse, a lista mostra só o escolhido e o hover de verdade (P16).
- **As camadas guardam a mesma coisa, com a conta delas** pra decidir onde o foco entra (`viaTeclado`, `src/ds/Camadas.jsx:17`): vira teclado em qualquer tecla apertada sem Cmd, Ctrl ou Alt, e volta no `pointerdown` (o `pointermove` não conta aqui); pelo teclado, o foco entra no primeiro campo, com o anel; pelo mouse, pelo toque ou pelo endereço, a caixa recebe o foco, sem anel, e o primeiro Tab entra no primeiro campo.

## Os papéis e os nomes, peça por peça

O ícone nunca fala: `Icone` sai sempre com `aria-hidden="true"` e `focusable="false"` (`src/ds/Icone.jsx:10`). Todo botão só de ícone tem `aria-label`.

| Peça | Papel e estado | Nome |
|---|---|---|
| Sidebar | `<nav>`; cada seção `role="group"` com o nome da seção; o rótulo visível da seção `aria-hidden` | `Menu principal` |
| Item da sidebar | `<button>`, `aria-current="page"` no da tela aberta | o nome da tela |
| Empresa | `aria-haspopup="listbox"`, `aria-expanded`; a lista é a `Opcoes` com o título `Empresa` e a busca `Buscar empresa` | o nome da empresa (o texto do botão) |
| Conta | `aria-haspopup="menu"`, `aria-expanded`; o menu `role="menu"` com o nome `Conta`, `Sair da conta` `role="menuitem"` | `Conta de {nome}: preferências e sair` (`Conta de Thacyo Lima: preferências e sair`) |
| Tema e Idioma | `role="radiogroup"` com `role="radio"` e `aria-checked`; `EN` e `ES` com `aria-disabled` | `Tema`, `Idioma` |
| Botão do menu (tablet e celular) | `<button>` | `Abrir menu` |
| Gaveta | `role="dialog"`, `aria-modal="true"`; o X | `Menu principal`; `Fechar o menu` |
| Barra de filtros | `role="toolbar"` | o nome que a tela dá |
| Busca da barra | `<input>`; o Esc limpa | o próprio placeholder, no `aria-label` (`Buscar rota, ativo ou funcionário`) |
| Busca do painel do Ao vivo | `<input>`; o Esc limpa quando tem texto | o placeholder por extenso (`porExtenso`): `Buscar UO, ativo ou funcionário` é lido com `unidade organizacional` |
| Chip de filtro | `role="group"` com o nome do filtro (sempre o nome inteiro); o rótulo `aria-haspopup` (`"listbox"`, ou `"dialog"` na data e no período), `aria-expanded` e, bloqueado, `aria-disabled`; o chip da UC e da UO com sigla leva o nome inteiro no `aria-label` (`{nome}: {valor}` com valor) | o nome do filtro; o X: `Limpar {nome}` (`Filtros.jsx:77` a `:88`) |
| Mais filtros | `aria-haspopup="dialog"`, `aria-expanded` | `Mais filtros`, ou `Mais filtros, {n} com valor` |
| Filtros (celular) | `<button>`, abre a folha `Filtros` | `Filtros`, ou `Filtros, {n} mudados` |
| Recorte no Mais filtros | o rótulo `aria-haspopup="listbox"`, `aria-expanded`; o X | o texto do campo; o X: `Limpar {rótulo}` |
| Mais ações | `aria-haspopup="menu"`, `aria-expanded`; o menu `role="menu"` com `role="menuitem"` | `Mais ações` |
| Lista de escolha (`Opcoes`) | `role="listbox"`, `aria-multiselectable` na múltipla; cada item `role="option"` com `aria-selected` e `aria-disabled`; o `Selecionar todos` com `aria-checked="mixed"` em parte | o título da lista; a busca, pelo placeholder (`Buscar empresa`) |
| Campo de texto (`CampoTexto`) | o `<label for>` do `Campo` ligado ao `<input>` (`useId`); obrigatório com `aria-required`; erro com `aria-invalid` e a mensagem `role="alert"` (não ligada por `aria-describedby`); o asterisco é visual | o rótulo, com a sigla por extenso (`nomeInteiro`) |
| Texto longo (`TextoLongo`) | `<textarea>` ligado ao rótulo; `aria-required`; o erro sem `aria-invalid` | o rótulo |
| Ícone de informação do rótulo (`.cab-i`) | `tabIndex={0}`, a dica | o texto da dica |
| Campo de escolha (`CampoEscolha`) | o botão `.in-rot` com `aria-haspopup="listbox"`, `aria-expanded`, `aria-disabled` e `aria-labelledby` (o `id` do `<label>` e o do botão, `Campos.jsx:229` e `:231`) | o rótulo e o texto do botão, o valor ou o placeholder (`Escolha`); o `*` do obrigatório e o texto da dica do rótulo também entram (`Motivo* Cliente ausente`); o X: `Limpar` e o nome inteiro do rótulo, ou só `Limpar` sem rótulo (`:235`) |
| Campo de data (`CampoData`) | o botão `.in-bt` com `aria-haspopup="dialog"`, `aria-expanded`; o `<label>` não é ligado | o texto do botão: a data ou `dd/mm/aaaa` |
| Hora (`EntradaDeHora`) | `<input inputMode="numeric">`, `aria-required`, `aria-invalid`, `aria-describedby` (`descritoPor`); dentro do `CampoHora`, o rótulo do `Campo` | o `rotuloAcessivel`, ou o rótulo |
| Contador do texto longo | `aria-live="polite"` | `{n} de {máximo}` |
| Stepper | o grupo `role="group"` com o nome do rótulo (`aria-labelledby`); os dois botões com `aria-disabled` e a dica do limite na ponta; o número anunciado a cada clique (`aria-live="polite"`, `src/ds/Campos.jsx:64-68`) | `Diminuir`, `Aumentar` |
| Alternador | `role="radiogroup"` com `role="radio"` e `aria-checked`; o fundo que desliza `aria-hidden` | o `rotulo` (`Tipo de mapa`) |
| Interruptor | `role="switch"`, `aria-checked` | o `rotulo` |
| Caixa | `role="checkbox"`, `aria-checked` (`"mixed"` em parte) | o texto ao lado, ou o `rotulo` |
| Calendário | o mês `role="grid"`; os dias da semana `aria-hidden`; os dias são botões com a data (`dd/mm/aaaa`) no `aria-label`; o dia de fora do limite com `aria-disabled`; o porquê vai no `title`; no período, o rodapé com a conta é `aria-live="polite"` | `Mês anterior`, `Próximo mês` (bloqueado, com `aria-disabled` e o porquê no `title`) |
| Abas | `role="tablist"`; cada aba `role="tab"`, `aria-selected`, `aria-controls`; o traço `aria-hidden` | o nome da aba, com a sigla por extenso |
| Tabela | `<table aria-label>`; o cabeçalho ordenado com `aria-sort` (`"ascending"` ou `"descending"`) | o nome da tabela |
| Cabeçalho que ordena | `<button>` dentro do `th` | `Ordenar por {coluna}` |
| Ícone de ajuda no cabeçalho (`.cab-i`) | `tabIndex={0}`, abre a dica | o texto da dica |
| Caixa do cabeçalho | `role="checkbox"`, `aria-checked` (`"mixed"` em parte) | `Marcar a página` |
| Caixa da linha | `role="checkbox"`, `aria-checked` | o `rotuloDaCaixa` da tela, ou `Marcar {id}` |
| Linha que abre detalhe | `tabIndex={0}` no `<tr>`; o Enter abre só com o foco na própria linha | o conteúdo da linha |
| Paginação | `role="navigation"`; a faixa `aria-live="polite"`; a página atual `aria-current="page"`; as reticências `aria-hidden` | `Paginação`; `Página anterior`, `Próxima página`; `Página 3`, `Página 2, a atual` |
| Mostrar mais | a contagem `aria-live="polite"` | `Mostrar mais` |
| Modal | `role="dialog"`, `aria-modal="true"`; o título é `<h3>` | o `rotulo` ou o título; o X: `Fechar` (some com `semX`) |
| Painel lateral | `<aside role="dialog" aria-modal="true">` | o `rotulo` |
| Folha de baixo | `role="dialog"`, `aria-modal="true"` | o título; `Voltar`, `Fechar` |
| Popover (`Ancorado`) | `role="dialog"` por padrão, ou o papel que a peça passa (`menu`, `listbox`) | o `rotulo` |
| Dica | `role="tooltip"` | o texto |
| Toast | `role="status"` com `aria-live="polite"`; o de erro, `role="alert"` com `aria-live="assertive"`; a pilha com nome | `Avisos`; o X: `Fechar o aviso` |
| Estado (vazio, sem resultado, erro) | `role="status"` | o texto do estado |
| Sigla da UC e da UO | `<abbr>` com a sigla `aria-hidden` e o nome por extenso escondido (`.ocultar-leitor`) | `unidade de controle`, `unidade organizacional` |
| Texto cortado | quando cortou: `tabIndex={0}` e `aria-label` com o texto inteiro | o texto inteiro |
| Mapa | `role="application"`, `aria-roledescription="mapa"`, `tabIndex={0}` quando é interativo | o `rotulo` da tela |
| Zoom do mapa | botões; no limite, `aria-disabled` com a dica `Este é o zoom máximo` ou `Este é o zoom mínimo` | `Aproximar`, `Afastar`, `Centralizar` |
| Marcador clicável (`Uo`, `Veiculo`, `Parada`, `Agrupamento`, `Area`) | `role="button"`, `tabIndex={0}`, só quando a tela passa `aoClicar`; só o `Veiculo` responde ao Enter e ao Espaço (`src/mapa/marcadores.jsx:93`); os marcadores próprios do Ao vivo também (`T05-ao-vivo/pecas/marcadores.jsx:26`) | o `rotulo` (no `Uo`, o nome, se não tiver rótulo) |
| Camadas do mapa | `role="group"`; o título `aria-expanded` | `Camadas` |
| Player | `role="toolbar"`; os botões com `aria-pressed` no aceso e `aria-disabled` apagados; a velocidade `aria-haspopup="listbox"` e `aria-expanded`, a lista `role="listbox"` com `role="option"` | o `rotulo` (`Replay` por padrão, `Player da viagem` na T08); `Reproduzir`, `Pausar`, `Parar`, `Posicionamento anterior`, `Próximo posicionamento`; `Velocidade: 1×` |
| Folha do painel do Ao vivo (celular) | `role="region"`; coberta por outra folha, `inert`; a alça é um botão | `Painel de ativos`; a alça: `Subir o painel de ativos` ou `Baixar o painel de ativos` |
| Lista arrastável (Rotas) | `role="list"`; cada local com `aria-roledescription="local arrastável"` e `aria-current` no marcado | `Sequência de locais`; cada local: `{n} · {cliente} · {hora}` |
| Alças do desenho (Áreas) | cada canto e o centro `role="button"`, `tabIndex={0}`; a borda do círculo `role="slider"` com `aria-valuemin`, `aria-valuemax`, `aria-valuenow` e `aria-valuetext` | `Canto {i} de {n} de {área}`, `Fechar a forma no primeiro ponto de {área}`, `Centro de {área}`, `Raio de {área}` |
| Área de soltar arquivo (`CampoArquivo`) | na Programação do dia e nos Locais salvos, um `button.dz`: o foco, o Enter e o Espaço são os do botão; na Nova rota, um `div` com `role="button"`, `tabIndex={0}` e o Enter e o Espaço à mão, com o progresso `role="progressbar"` e `aria-valuenow` (a divergência está na página da peça); a recusa embaixo, `role="alert"` | o texto da área, `Arraste a planilha ou clique pra escolher` e os formatos; na Nova rota, o `aria-label` fixo `Arraste a planilha de locais ou clique pra escolher. CSV ou XLSX` |
| Cartão no mapa | `role="dialog"` | o rótulo do ponto; o X: `Fechar` |

O texto escondido que só o leitor de tela ouve usa `.ocultar-leitor` (`app.css:11`): uma caixa de 1 px recortada, fora da vista. Use pra completar o sentido do que é visual: o `de` e o `para` entre o antes e o depois do Log (`T13.jsx:72`), a seta e a meia-risca lidas como `a` (`06:41 a 06:44`).

## O foco que entra e volta

| Camada | Onde o foco entra | Fica preso | Volta |
|---|---|---|---|
| Modal, painel lateral e folha de baixo (`useCamada`, `Camadas.jsx:23`) | no quadro seguinte (`requestAnimationFrame`): no elemento com `data-foco-inicial`, se houver; senão, vindo do teclado, no primeiro campo ou botão ligado do corpo (`.mdb` ou `.shb`; no painel, a caixa inteira); vindo do mouse, do toque ou do endereço, na própria caixa (`tabindex="-1"`, sem anel) | sim: Tab no último volta pro primeiro, Shift + Tab no primeiro vai pro último | pra quem abriu, na hora em que fecha, sem esperar a saída |
| Popover, menu e lista (`Ancorado`) | numa lista, na opção marcada, ou na primeira ligada (nunca na busca: a busca não abre selecionada); fora de lista, no primeiro campo, item ou botão ligado; com `focoInicial={false}`, não entra | não | pro gatilho, no Esc e quando a camada fecha com o foco dentro (a escolha na lista, o item do menu); com o gatilho numa caixa (o chip, o campo de escolha), pro primeiro botão dela (`Ancorado.jsx:60`, `:61` e `:114` a `:119`); o clique fora fecha sem levar o foco |
| Gaveta | não entra: fica no `Abrir menu`, atrás do véu | não | nada devolve; o foco que estava num item dela se perde quando ela sai |
| Folhas do Ao vivo no celular | não entra | não | não |
| Dica e toast | não recebem foco | | |

`SairSemSalvar` marca `Continuar editando` com `data-foco-inicial`: o Enter não apaga o trabalho por engano.

Com uma camada aberta, a página de trás não rola: `#tela[data-com-modal]` trava toda `.rola` de fora da camada (`extras.css:115`).

## O Esc

- **Fecha a camada de cima, uma por vez.** As camadas formam uma pilha (`Camadas.jsx:13`); só a de cima ouve o Esc. O popover ouve o Esc na captura e para a propagação (`Ancorado.jsx:61`): com uma lista aberta dentro de um modal, o primeiro Esc fecha a lista, o segundo, o modal.
- **O Esc do modal segue a regra do X**: sem alteração, fecha; com alteração, a tela abre o `Sair sem salvar?`.
- **A gaveta fecha no Esc** (`src/casca/Casca.jsx:127`).
- **Na busca da barra, o Esc limpa o texto** (`Filtros.jsx:336`); na busca do painel do Ao vivo, só quando tem texto, e para ali (`T05-ao-vivo/Painel.jsx:35`).
- **No arrasto da sequência das Rotas, o Esc devolve o local ao lugar de antes**, antes do Esc do modal (`T02-rotas/Sequencia.jsx:215`).
- **Na hora, o Esc volta pra hora de antes** quando a pessoa mudou alguma coisa (`Campos.jsx:202`).

## A ordem do Tab e as teclas

- **O Tab segue a ordem do documento**, que é a ordem da leitura: a sidebar, a topbar, a barra de filtros, o conteúdo. Ninguém usa `tabIndex` positivo.
- **Grupos com setas têm um ponto só no Tab** (o `tabindex` que anda): nas abas, só a aberta tem `tabIndex={0}`; na lista de escolha, só o item com o cursor, e o foco de verdade anda com as setas (`Lista.jsx:49`); no alternador, só a opção marcada, ou a primeira quando nada está marcado (`Campos.jsx:278` e `:287`). Nas listas próprias das Rotas e dos Relatórios o foco fica no campo e a lista marca o item com `aria-activedescendant` e `.hv`.

| Onde | Teclas | O que faz | Onde no código |
|---|---|---|---|
| Lista de escolha | ↓ ↑, Home, End | anda pelos itens, levando a lista junto | `src/ds/Lista.jsx:71` a `:74` |
| Lista de escolha | Enter; Espaço fora da busca | escolhe | `Lista.jsx:75` |
| Lista com busca | uma letra, com o foco na lista | leva a letra pra busca | `Lista.jsx:62` |
| Lista sem busca | uma letra | pula pro próximo item que começa com ela | `Lista.jsx:66` |
| Abas | → ←, Home, End | troca de aba na hora e leva o foco; dá a volta nas pontas | `src/ds/Abas.jsx:41` a `:44` |
| Alternador | → ↓ ← ↑, Home, End | marca a opção livre na hora e leva o foco; dá a volta nas pontas; a bloqueada recebe o foco e não marca. O Tab entra na marcada e sai do grupo | `src/ds/Campos.jsx:262` a `:273` |
| Hora | ← →, Tab | passa da hora pros minutos e volta | `Campos.jsx:195` |
| Hora | ↑ ↓ | soma e tira 1 | `Campos.jsx:197` |
| Hora | Home, End, Enter | a hora, os minutos, confirma | `Campos.jsx:199` a `:199` |
| Hora | dígitos, `:`, Backspace, colar | o 2º dígito (ou um que não cabe como dezena) pula pros minutos; `:` pula pros minutos; o Backspace apaga a parte; colar `8:30` ou `0830` vale | `Campos.jsx:139` a `:175` |
| Linha da tabela | Enter | abre o detalhe | `Tabela.jsx:176` |
| Mapa, com o foco nele | setas | move a câmera 64 px | `src/mapa/Mapa.jsx:228` |
| Mapa, com o foco nele | `+` ou `=`, `-` ou `_` | aproxima e afasta um degrau | `Mapa.jsx:230` e `:231` |
| Veículo no mapa | Enter, Espaço | abre o cartão | `src/mapa/marcadores.jsx:93` |
| Sequência das Rotas | Espaço; setas; Espaço ou Enter; Esc | pega o local; move; solta; devolve. O Enter sem pegar marca o local | `T02-rotas/Sequencia.jsx:220` a `:240` |
| Canto e centro do desenho (Áreas) | setas; Shift + setas; Delete ou Backspace; Enter ou Espaço | movem 8 px na tela; movem 1 px; o canto sai; o canto é clicado (no primeiro, fecha a forma) | `T01-areas/pecas/Desenho.jsx:283` a `:294` |
| Raio do círculo (Áreas) | setas; Shift + setas | 50 m; 10 m | `Desenho.jsx:355` |
| Alça da folha do Ao vivo | ↑ ↓ | sobe e baixa o painel uma altura | `T05-ao-vivo/pecas/Folha.jsx:41` a `:45` |
| Botão, caixa, interruptor, opção do alternador | Enter, Espaço | o do navegador, porque são `<button>` | |

## O que se anuncia sozinho

| O quê | Como | Onde |
|---|---|---|
| Toast de sucesso e de informação | `role="status"`, `aria-live="polite"` | `src/ds/Toast.jsx:35` |
| Toast de erro | `role="alert"`, `aria-live="assertive"` | `Toast.jsx:35` |
| Erro de campo | `role="alert"`, na hora em que aparece | `Campos.jsx:25` |
| A faixa da página (`{início}–{fim} de {total} {nome}`) e a contagem do Mostrar mais | `aria-live="polite"` | `Tabela.jsx:55` e `:76` |
| O contador do texto longo | `aria-live="polite"` | `Campos.jsx:53` |
| O estado da tela (vazio, sem resultado, erro, sem acesso) | `role="status"` | `src/ds/Estados.jsx:11` |
| O aviso e o alerta do Ao vivo, e o Carregando do mapa | `role="status"` | `T05-ao-vivo/pecas/Contagem.jsx:70`, `pecas/Cartao.jsx:40`, `T05.jsx:560` |
| A contagem do Ao vivo | quando mostra só o número, cada um é `role="img"` com o nome inteiro (`{n} ignição ligada`, com espaço que não quebra); com o rótulo à vista, é texto; não se anuncia sozinha a cada atualização | `Contagem.jsx:28` |
| A barra do dia da Programação (publicada, pendente, pronta) | `role="status"` | `T03-programacao-do-dia/BarraDoDia.jsx:37` a `:76` |
| A contagem da barra de lote (`{k} selecionada`, `{k} selecionadas`) | `aria-live="polite"` | `T03.jsx:383` |
| O desenho da área: a dica do mapa, a medida e a fala escondida de cada ponto | `aria-live="polite"` | `T01-areas/pecas/Passo1.jsx:174`, `:237` e `:185` |
| A dica do mapa das Rotas e do Controle de passagem | `aria-live="polite"`; `role="status"` | `T02-rotas/MapaDaRota.jsx:190`; `T07-controle-de-passagem/pecas/MapaDaConsulta.jsx:29` |
| A foto da viagem (`{i} de {n}`) | `aria-live="polite"` | `T08-gestao-de-viagens/pecas/Fotos.jsx:94` |
| O aviso de só no computador | `role="status"` com o nome `{tela}: só no computador` | `T03.jsx:495`, `T01-areas/pecas/Celular.jsx:37` |
| Gerando o arquivo | o botão com `aria-busy` (e `aria-disabled`), com o spinner; o clique não vale de novo; o texto `Gerando o {formato}` com `role="status"` ou `aria-live` | `T12-relatorios/pecas/Campos.jsx:308`, `T12-relatorios/Exportar.jsx:247`, `T11-indicadores-operacionais/ExportarEventos.jsx:60` |

O número ao vivo troca no lugar (M7) e não interrompe quem está ouvindo: o Ao vivo não põe `aria-live` na contagem nem no `Atualiza a cada 30 s`.

## A tela não ensina tecla (P15)

O teclado funciona em tudo, mas nenhum rodapé, rótulo ou dica escreve isso na tela. O rodapé da lista de escolha só conta ou diz o limite: na `Opcoes`, `{n} selecionado` ou `{n} selecionados`, e `limite atingido · tire um pra trocar` (`Lista.jsx:90`); nos Relatórios, `{n} opção` ou `{n} opções`, e `{n} de {total} {nome}` com a busca (`T12-relatorios/pecas/Campos.jsx:242` a `:244`); nas Rotas, `{n} sugeridos de {total} funcionários` ou `{total} funcionários` (`T02-rotas/Passos.jsx:183`). A instrução do teclado fica na descrição do campo, pro leitor de tela, num texto escondido ligado por `aria-describedby`:

```jsx
<span id={`${id}-teclado`} className="ocultar-leitor">
  Digite pra buscar pela matrícula ou pelo nome. As setas andam nas opções, o Enter escolhe e o Esc fecha.
</span>
```

(`src/telas/T02-rotas/Passos.jsx:155`; nos Relatórios, `Digite pra filtrar. As setas andam nas opções, o Enter escolhe e o Esc fecha.`, `T12-relatorios/pecas/Campos.jsx:247`.) No toque, não tem seta nem Enter: a dica de tecla falaria do que não existe.

## Contraste

A lei V3: texto com 4,5:1; ícone, traço, sinal e contorno de campo com 3:1; medido no escuro e no claro. Os pares do `tokens.css`, medidos pela fórmula do WCAG (no mapa os dois temas medem o mesmo: o mapa é claro nos dois, com os tokens do claro dentro):

| Par | Escuro | Claro |
|---|---|---|
| `--foreground` sobre `--surface` | 14,0:1 | 16,6:1 |
| `--foreground` sobre `--background` | 15,6:1 | 15,4:1 |
| `--muted-foreground` sobre `--surface` | 6,5:1 | 5,9:1 |
| `--muted-foreground` sobre `--background` | 7,3:1 | 5,4:1 |
| `--subtle-foreground` sobre `--surface` (nunca texto, V4) | 3,6:1 | 3,2:1 |
| `--input` sobre `--surface` (contorno de campo, caixa, rádio) | 3,6:1 | 4,0:1 |
| `--primary` sobre `--surface` (o anel de foco, o item ativo) | 11,9:1 | 12,9:1 |
| `--primary` sobre `--background` | 13,3:1 | 11,9:1 |
| `--primary-foreground` sobre `--primary` (o botão principal) | 13,3:1 | 12,9:1 |
| `--primary-soft-fg` sobre `--primary-soft` (o escolhido) | 9,6:1 | 10,9:1 |
| `--accent` sobre `--surface` (o previsto) | 6,8:1 | 4,1:1 |
| `--accent` na terra do mapa (a borda do previsto; o miolo claro dentro dela não precisa contrastar) | 3,7:1 | 3,7:1 |
| `--accent-fg` sobre `--accent-soft` | 7,9:1 | 7,2:1 |
| `--neutral-dot` sobre `--surface` | 3,6:1 | 4,0:1 |
| `--neutral-fg` sobre `--neutral-bg` | 5,7:1 | 5,1:1 |
| `--muted-foreground` sobre `--border` (a etiqueta neutra na linha, no item ou no cartão com o mouse em cima) | 4,8:1 | 4,6:1 |
| `--info` sobre `--surface` | 7,0:1 | 4,5:1 |
| `--info-fg` sobre `--info-bg` | 8,5:1 | 8,0:1 |
| `--success` sobre `--surface` | 8,2:1 | 4,7:1 |
| `--success-fg` sobre `--success-bg` | 9,0:1 | 7,3:1 |
| `--warning` sobre `--surface` | 8,6:1 | 4,7:1 |
| `--warning-fg` sobre `--warning-bg` | 8,1:1 | 7,8:1 |
| `--destructive` sobre `--surface` (e o anel do destrutivo) | 5,2:1 | 5,0:1 |
| `--destructive-fg` sobre `--destructive-bg` | 6,7:1 | 8,9:1 |
| `--area-operacao` sobre `--surface` | 7,0:1 | 5,4:1 |
| `--area-operacao` sobre `--area-operacao-bg` (a etiqueta) | 5,5:1 | 4,6:1 |
| `--area-operacao` sobre `--map-land` · `--map-park` · `--map-water` (o contorno) | 4,8 · 4,2 · 3,4 | 4,8 · 4,2 · 3,4 |
| `--parado-1` sobre `--map-land` (o ponto de 1 a 3 min) | 7,0:1 | 7,0:1 |
| `--realizado` sobre `--map-land` | 4,3:1 | 4,3:1 |
| `--accent` sobre `--map-land` | 3,7:1 | 3,7:1 |
| `--primary` sobre `--map-land` | 11,6:1 | 11,6:1 |
| `--map-label` sobre `--map-land` | 5,5:1 | 5,5:1 |
| `--map-label-water` sobre `--map-water` | 4,7:1 | 4,7:1 |
| `--map-label-park` sobre `--map-park` | 4,7:1 | 4,7:1 |

- **O status não é só cor** (P1): o sinal na cor cheia vem sempre com o rótulo, e o texto do status vai em `-fg` sobre `-bg`, nunca na cor cheia.
- **O lima não vai no branco**: no claro, o `--primary` é o roxo `#4F007D`; o lima `#AAEF00` no branco daria 1,4:1 (V12).
- **O `--subtle-foreground` não é texto**: só ícone apagado e desabilitado.

## Reduzir movimento e transparência

- Com `prefers-reduced-motion: reduce`, as durações `--dur-fast`, `--dur-base`, `--dur-slow` e `--dur-marker` vão a zero (`tokens.css:271`): tudo troca no lugar. O spinner, a espera da dica e os 4 s do toast continuam. O detalhe está na seção Movimento.
- O vidro sobre o mapa é sólido (`tokens.css:94` e `:248`): sem transparência nem desfoque, quem pede transparência reduzida no aparelho já vê o controle sólido, com a borda e a sombra.

## O toque sem depender de mouse

- **Todo estado de mouse em cima fica atrás de `@media (hover: hover)`.** No toque ele não existe e não gruda depois do toque.
- **A dica não abre por passar o dedo**: o gatilho só ganha `onMouseEnter` com `(hover: hover)` (`src/ds/Dica.jsx:72`). O que a dica diz tem de estar em outro lugar da tela (P7), ou abrir no toque: no controle apagado, no ícone de informação e no texto cortado, a dica abre no toque e fecha no toque seguinte, em qualquer lugar (`Dica.jsx:26`).
- **A sigla não depende da dica**: no toque, o nome inteiro aparece no título da lista do chip e nas frases que explicam (P14).
- **O alvo de toque tem 44** com `pointer: coarse`, sem mudar o desenho (a seção Responsivo tem as medidas).
- **A pressão responde igual** no toque, com a cor do `*-active` e a escala do botão.
- **Nenhuma barra de rolagem desenhada no toque**: quem avisa que tem mais é o conteúdo cortado (P12).

## O que fazer e o que não fazer

| Faça | Não faça |
|---|---|
| `aria-label` em todo botão só de ícone, com o verbo da tela (`Fechar o aviso`, `Fechar o menu`, `Limpar {rótulo}`) | botão de ícone sem nome |
| o foco entrando na camada e voltando pra quem abriu | o foco perdido no `<body>` depois de fechar |
| `aria-disabled="true"` no controle bloqueado, que continua alcançável e explica o porquê (P7) | `disabled` que tira o controle do Tab e cala o porquê |
| o texto da tecla escondido, ligado por `aria-describedby` (P15) | `↑↓ navega · Enter escolhe` escrito na tela |
| o status com o sinal e o rótulo (P1) | o status só na cor |
| `Icone` (já sai `aria-hidden`) | `<svg>` solto, sem `aria-hidden` |

## Onde o código e a documentação discordam

- **A gaveta não leva o foco nem prende o Tab.** Ela é `role="dialog"` e `aria-modal="true"`, fecha no Esc, no véu e no item, mas o foco fica no `Abrir menu`, o Tab sai dela, e nada devolve o foco ao fechar (`Casca.jsx:120` a `:142`). `09-interacao/controles.md` pede o foco entrando, preso e voltando nas camadas.
- **O calendário não anda com as setas.** O mês é `role="grid"`, mas os dias são botões soltos no Tab, sem `row` nem `gridcell`, e sem tecla própria (`src/ds/Calendario.jsx:35` a `:42`). A dica do dia usa o `title` do navegador, não a `Dica`.
- **A linha da tabela abre só no Enter**; `controles.md` diz Enter e Espaço (`Tabela.jsx:176`).
- **A dica não é ligada ao gatilho** por `aria-describedby`: o leitor de tela não ouve o porquê do controle apagado, só o nome dele (`Dica.jsx:60`).
- **A instrução do teclado pro leitor de tela (P15) só existe nos campos próprios das Rotas e dos Relatórios.** A lista de escolha do design system (`Opcoes` e `CampoEscolha`) não tem a descrição escondida.
- **O rótulo do campo de data não nomeia o campo.** O `Campo` põe `<label htmlFor={id}>`, mas o `CampoData` não passa `id` (`Campos.jsx:77`): o leitor ouve o valor ou o placeholder, sem o rótulo. O `CampoTexto`, o `TextoLongo` e o `CampoHora` passam o `id`; o `CampoEscolha` e o `Stepper` ligam o rótulo por `aria-labelledby`.
- **Só o veículo abre pelo teclado.** `Uo`, `Parada`, `Agrupamento` e `Area` são `role="button"` com `tabIndex={0}`, mas não têm `onKeyDown` (`src/mapa/marcadores.jsx:41`, `:135`, `:143` e `:159`): o Tab chega (como pede `09-interacao/mapa.md`) e o Enter não abre. O veículo do mapa e os marcadores próprios do Ao vivo abrem.
- **O menu do design system não anda com as setas.** O `Mais ações` e o menu da conta são `Ancorado` com `role="menu"`, e os itens só andam no Tab (`Filtros.jsx:201`, `Casca.jsx:86`). `controles.md` diz que as setas andam no menu; os menus próprios das Áreas (`T01-areas/pecas/MenuDaArea.jsx:18`) e da viagem (`T08-gestao-de-viagens/pecas/Menu.jsx:84`) andam.
- **O Ao vivo não anuncia a atualização**: a tarefa e os textos falam do ao vivo, mas nenhum `aria-live` acompanha a contagem nem o veículo que anda (decisão de leitura, M7); só o aviso e o alerta são `role="status"`.
- **O anel das peças é escrito à mão** em `pecas.css` (`outline: 2px solid var(--primary); outline-offset: 2px`, linhas 804, 814, 823 e 824) em vez de `var(--focus-ring)` e `var(--focus-offset)`: o valor é o mesmo.
