A dica: a bolha de até 260 que diz o nome do botão só de ícone, o porquê do controle apagado, o nome inteiro da sigla e o texto que foi cortado; abre com o mouse parado, no foco do teclado e, no toque, só no que explica.

`DicaHost` e `useDica` moram em `06-prototipo/app/src/ds/Dica.jsx` (o anfitrião nas linhas 12 a 39, a bolha nas linhas 41 a 66, o gancho nas linhas 68 a 92). O CSS: `src/ds/extras.css`, linha 124 (`.dica`), e `src/ds/app.css`, linhas 76 a 79 (`.cam-dica`). No pacote: `M2.DicaHost` e `M2.useDica` (o `M2.Provedor` já monta o anfitrião).

## Quando usar

- **O nome do botão só de ícone**: `Aproximar`, `Afastar`, `Centralizar`, `Camadas`, `Painel do CD`, `Página anterior`, `Próxima página`.
- **O porquê do apagado** (P7): `Escolha a unidade de controle primeiro`, `Disponível na próxima versão`, `Escala que já saiu é só leitura`, `Este é o zoom máximo`, `Esta é a última página`, `O reenvio já está na fila.`, `Nenhuma rota tem número ainda`.
- **O nome inteiro da sigla** (P14): `UC` diz `Unidade de controle`, `UO` diz `Unidade organizacional` (`Sigla`, `src/ds/Sigla.jsx:13-21`).
- **O texto cortado**: o inteiro, só quando cortou de verdade (`TextoCortado`, `src/ds/TextoCortado.jsx`).
- **A ajuda do cabeçalho** (o ícone `Info` de 14): `Km da rota quando a escala foi gerada. Mudança na rota vale da próxima escala em diante.` (`T03-programacao-do-dia/T03.jsx:37`).
- **O que a forma curta esconde**: o chip encurtado, a contagem do mapa só com números (o nome na dica), o `30 s` dos Indicadores (`Atualiza em 30 s`).

## Quando não usar

- **Pra ensinar tecla**: a tela não ensina tecla (P15); a instrução do teclado fica na descrição do campo, pro leitor de tela.
- **Como o único lugar de uma informação que o toque precisa**: no toque, a dica do botão vivo não abre. O que ela diz tem que estar em outro lugar (P7).
- **Pra explicar o que se lê na tela**: é o aviso `.bn` ou a frase do estado.
- **Pro botão com rótulo escrito**: o rótulo já diz; a dica fica pro porquê quando ele apaga.

## Como montar

O `DicaHost` é um só, na raiz, por fora de tudo o que tem dica (`App.jsx:94-99`; no pacote, o `M2.Provedor`). Quem tem dica usa o gancho e espalha o que ele devolve no gatilho:

```jsx
const dMais = useDica(noMax ? 'Este é o zoom máximo' : 'Aproximar');
<button type="button" aria-label="Aproximar" aria-disabled={noMax || undefined}
  onClick={() => { if (!noMax) m.degrau(1); }} {...dMais}><Icone de={Plus} /></button>
```

(`src/mapa/ControlesDoMapa.jsx:64`, `70`)

### `DicaHost({ children })`

Sem outras props. Guarda **uma dica por vez** (`{ texto, alvo, id }`), pinta a bolha num portal em `#tela` (ou `#app`) e dá pelo contexto `mostra(alvo, texto, imediato)`, `esconde()` e `mostraNoToque(alvo, texto)`. O `useDicaHost()` (`Dica.jsx:93`, fora do pacote) dá esse contexto pra quem precisa abrir a dica por conta própria: o bloqueado que abre a dica no clique (`T05-ao-vivo/pecas/CamadasDoMapa.jsx:6-11`) o toque no bloqueado da Programação do dia (`T03.jsx:538`), dos Indicadores (`T11-indicadores-operacionais/pecas.jsx:20`) e dos Relatórios (`T12-relatorios/pecas/Campos.jsx:27`).

### `useDica(texto)`

| Devolve | Quando age |
|---|---|
| `onMouseEnter` | só com `hover: hover`: abre depois da espera |
| `onMouseLeave` | só com `hover: hover`: fecha |
| `onFocus` | só com `:focus-visible` (o foco do teclado): abre na hora |
| `onBlur` | fecha |
| `onPointerDown` | mouse ou caneta: no apagado (`aria-disabled="true"`), abre na hora e fica; no vivo, fecha |
| `onPointerUp` | toque: abre na hora só no apagado, no ícone de ajuda (`.cab-i`) e no que marca `data-dica-no-toque` |
| `ref` | a ref do gatilho |

- **Texto vazio não abre nada**: passe `''` quando a dica não vale (`useDica(bloqueio || '')`).
- **Fora de um `DicaHost`**, o gancho devolve `{}` e nada abre.
- O gancho decide `hover: hover` na hora do desenho, por `matchMedia`.

## Quando abre e quando fecha

| Entrada | Abre | Fecha |
|---|---|---|
| Mouse parado em cima | depois de `--delay-tip` (300 ms); se uma dica fechou há menos de 300 ms, entra sem espera | quando o mouse sai, ou no clique do controle vivo |
| Clique do mouse no apagado | na hora, e fica: o clique é a pergunta "por quê?" (P7) | quando o mouse sai |
| Foco do teclado | na hora | no `blur` |
| Toque no apagado, no `.cab-i` e no texto cortado | na hora | no toque seguinte, em qualquer lugar |
| Toque no controle vivo | não abre | |

(`Dica.jsx:15-32`, `69-90`)

- Esc não fecha a dica: ela fecha com o mouse saindo ou o foco indo embora.
- Uma dica nova substitui a aberta.

## Anatomia e lugar

```html
<div class="dica cam-dica" role="tooltip" data-estado="aberto"
     style="position: fixed; top: …px; left: …px; z-index: 200">Este é o zoom máximo</div>
```

| Parte | Valor | De onde |
|---|---|---|
| Bolha `.dica` | até 260 de largura, respiro 6 por 10, `--radius-sm` (6), fundo `--border`, borda 1 `--border-strong`, texto `--foreground` 12 px sobre 16 peso 500, sombra `--shadow-md`, sem pegar clique | `extras.css:124` |
| Lugar | **em cima do alvo, 6 acima, centrada nele**; sem lugar em cima (a menos de 8 da borda da janela), vai pra baixo, 6 abaixo; dos lados, nunca a menos de 8 da borda. Embaixo, a conta não confere a borda de baixo. A posição é medida uma vez, quando a dica abre ou troca de texto: ela não acompanha a rolagem | `Dica.jsx:46-57` |
| Camada | fixa na janela, `z-index: 200` (acima das camadas ancoradas, abaixo do toast, 300) | `Dica.jsx:61` |
| Papel | `role="tooltip"` | `Dica.jsx:60` |

O texto quebra em mais de uma linha quando passa de 260 (o texto cortado inteiro, a ajuda do cabeçalho).

## Os estados

| Estado | O que se vê |
|---|---|
| Fechada | nada no DOM |
| Esperando | nada ainda: o relógio de `--delay-tip` corre; sair antes cancela |
| Entrando | monta com `data-estado="fechado"` (opacidade 0) e abre no quadro seguinte |
| Aberta | opacidade 1 |
| Saindo | `data-estado="saindo"`, apaga em `--dur-fast` e sai do DOM quando a transição acaba |

O gatilho apagado segue o desenho dele (`.bt.ds`, `pecas.css:119`; `.gz button[aria-disabled="true"]` em `--subtle-foreground`, `extras.css:215`) e continua focável: o apagado do M2 é `aria-disabled`, nunca `disabled`, pra o foco e a dica chegarem nele.

## Teclado e leitor de tela

- **No foco do teclado (`:focus-visible`), a dica abre na hora**, sem a espera; o foco do mouse não abre.
- **A bolha não é ligada ao gatilho** (não há `aria-describedby`): o leitor de tela lê o nome do gatilho, não a dica. Por isso o texto que importa vai também no nome: o botão só de ícone tem `aria-label` com o mesmo texto da dica (`Aproximar`), o ícone de ajuda tem `aria-label` com o texto inteiro (`Tabela.jsx:108`), a sigla tem o nome inteiro num `span.ocultar-leitor` (`Sigla.jsx:17-18`), o texto cortado tem `aria-label` com o texto inteiro (`TextoCortado.jsx:23`).
- O porquê do apagado não chega ao leitor pela dica, só o `aria-disabled`. No rodapé de modal e de assistente, o porquê fica escrito ao lado do botão (`.blk`): o Exportar dos Relatórios aponta pra ele com `aria-describedby` (`T12-relatorios/Exportar.jsx:248-252`); os Parâmetros põem `role="status"` nele (`T04-parametros/pecas.jsx:72`).
- O que é só dica e não tem foco próprio ganha `tabIndex={0}`: o ícone de ajuda do cabeçalho e o texto cortado.

## Toque e celular

- No toque (`pointer` do evento igual a `touch`), a dica do controle vivo não abre: o toque age direto.
- O apagado, o ícone de ajuda e o texto cortado abrem a dica num toque, como um popover pequeno, e ela fecha no toque seguinte, em qualquer lugar da tela (`Dica.jsx:26-32`; `09-interacao/controles.md`, Retorno).
- A bolha nunca passa da borda: a 8 dela, em qualquer largura.

## Movimento

- **Só opacidade**: entra em `--dur-fast` (120) depois da espera de `--delay-tip` (300), sai em `--dur-fast` (`app.css:76-79`; `movimento.md`, Camadas, Dica).
- **A seguinte entra sem espera** quando o mouse passa de um alvo a outro em menos de 300 depois de uma dica fechada.
- **Reduzir movimento**: `--dur-fast` vai a 0 e a dica troca no lugar; a espera de 300 continua, porque é tempo de leitura (`tokens.css:271`).
- Nada pulsa nem anda (M6).

## O texto

- **O nome do botão**: o verbo ou o nome curto, sem ponto: `Aproximar`, `Centralizar`, `Camadas`, `Página anterior`.
- **O porquê do apagado**: o que falta, no imperativo e com o nome inteiro, sem ponto: `Escolha a unidade de controle primeiro`, `Escolha o período primeiro`; ou o estado que impede: `Escala que já saiu é só leitura`, `Este é o zoom máximo`, `Esta é a primeira página`, `Disponível na próxima versão`.
- **A ajuda**: uma ou duas frases com ponto final: `Calculado pelo motor. Digitar outro valor troca pra informado, que passa a valer.` (`T02-rotas/T02.jsx:26`).
- **A sigla**: o nome inteiro com a primeira letra maiúscula: `Unidade de controle`.
- Nunca uma tecla (P15). Nunca tecnologia.

## Faça e não faça

**Faça**

- Dê dica a todo botão só de ícone, com o mesmo texto do `aria-label`.
- Dê a todo apagado a dica do porquê, e deixe ele focável (`aria-disabled`).
- Passe `''` quando a dica não vale.
- Monte um `DicaHost` só, na raiz.

**Não faça**

- Não ponha na dica a única forma de chegar a uma informação no toque.
- Não use `disabled` no controle que explica: o foco e a dica não chegam nele.
- Não escreva tecla na dica.
- Não abra dica no controle vivo pelo toque.

## De onde vem

- Código: `06-prototipo/app/src/ds/Dica.jsx`, linhas 1 a 93; `src/ds/presenca.js` (a entrada e a saída); `src/ds/Sigla.jsx` e `src/ds/TextoCortado.jsx` (as peças que usam a dica sozinhas).
- CSS: `src/ds/extras.css:124`; `src/ds/app.css:76-79`; `03-design-system/tokens.css:164` (`--delay-tip`).
- Uso: `src/mapa/ControlesDoMapa.jsx:61-72`, `src/ds/Tabela.jsx:38-47`, `102-108`, `src/ds/Filtros.jsx:71`, `208`, `219`, `T03-programacao-do-dia/T03.jsx:366-374`, `T04-parametros/modais.jsx:682`, `T11-indicadores-operacionais/Operacao.jsx:83`, `T11.jsx:60`.
- Leis e decisões: P7 (o bloqueado explica), P14 (a sigla com o nome inteiro), P15 (a tela não ensina tecla), M6, M9; `09-interacao/controles.md` (Retorno, a dica no toque).
