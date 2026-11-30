O ícone do M2: um ícone Lucide (`lucide-react` 0.460.0) de traço 1,75, em 16 px no padrão e 14 px em chip, etiqueta e item de lista, que pega a cor do papel de quem usa e nunca é o nome de nada.

A peça é `Icone` (`06-prototipo/app/src/ds/Icone.jsx`, linhas 4 a 11); no artefato, `M2.Icone`, com os 89 ícones que o código importa em `M2.Icones` (`M2.Icones.Search`, `M2.Icones.Plus`). O CSS mora em `ds/pecas.css`, linhas 15 e 16. A lista inteira, com o que cada ícone quer dizer no produto, está no grupo de ativos Ícones.

## Quando usar

- **Junto de um texto que já diz a coisa**: o ícone na frente do rótulo do botão (`Abrir no Replay` com `History`), do item de menu (`Editar` com `Pencil`), do item da sidebar, do chip de data, da etiqueta (`Área proibida` com `Ban`), do aviso, do estado vazio.
- **Sozinho, dentro de um botão `.io`** que tem `aria-label` e, fora o X de fechar, a dica: `Fechar` (`X`), `Remover lote` (`Trash2`), `Mais ações` (`Ellipsis`). Ou no botão do topo do tablet e do celular (`.topo-menu`, 44 × 44 em `--touch`, `casca/casca.css`, linhas 76 a 79): `Abrir menu` (`Menu`), `Voltar para Gestão de viagens` (`ChevronLeft`).
- **Como sinal**: o ícone do aviso na cor do papel (`CircleAlert` em `--info`), o spinner do carregando (`LoaderCircle` com `spin` ou `spinner`; o `RefreshCw` com `spinner` no `Carregando posições` do Ao vivo, `T05-ao-vivo/T05.jsx`, linha 561), a seta de ordenar (`ArrowUp`, `ArrowDown`, `ArrowUpDown`), o tique da escolha (`Check`).

## Quando não usar

- **Como o único nome de uma ação ou de um dado.** O ícone é sempre `aria-hidden`; o nome vem do texto ou do `aria-label` do controle.
- **Pra dois conceitos.** Um ícone por conceito (lei V9): `History` é o Replay em todo lugar, `Trash2` é excluir e remover, `CircleOff` é inativar a área. Antes de usar um ícone pra uma coisa nova, confira na lista de ativos se ele já tem dono.
- **Desenhado à mão, preenchido, de outra biblioteca ou emoji.**
- **Como a marca**: a logo é a peça `Logo`.
- **No marcador do mapa**: os marcadores (`Veiculo`, `Parada`, `Uo`) desenham o SVG deles; onde um ícone Lucide entra no desenho do mapa, ele vai cru, com o tamanho e o traço do marcador (`T09-violacoes-e-ocorrencias/pecas/MapaDoEpisodio.jsx`, linha 99: 13 px e traço 2,4), não pela peça.

## Anatomia

```
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
     stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search i16"
     aria-hidden="true" focusable="false">
  (o desenho do Lucide, no quadro de 24)
</svg>
```

O Lucide escreve `width` e `height` de 24 e as classes `lucide lucide-<nome>`; a classe `.i16` ou `.i14` da peça vem por último e manda na medida (conferido no Chromium). Com `tamanho`, a medida vai também no `style`, com a base do flex (`width: 16px; height: 16px; flex: 0 0 16px`, linha 9): numa linha flex, a base da classe (o `flex: 0 0 14px` do `.i14`, o `0 0 16px` do `.i16`) não prende o ícone na medida dela.

| Classe | Medida | Traço e tinta | De onde |
|---|---|---|---|
| `.i16` | 16 × 16, `flex: 0 0 16px` | `fill: none`, `stroke: currentColor`, `stroke-width: 1.75`, ponta e junção redondas | `pecas.css`, linha 15 |
| `.i14` | 14 × 14, `flex: 0 0 14px` | igual | `pecas.css`, linha 16 |

O CSS do app põe todo `svg` em `display: block` (`ds/app.css`, linha 10).

## Props

Da assinatura `Icone({ de: Comp, t = 16, tamanho, className = '', style, ...resto })` (linha 4):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `de` | componente do `lucide-react` | (obrigatória) | o ícone. Sem ele, a peça não desenha nada (`return null`, linha 5) |
| `t` | `16` \| `14` \| número | `16` | a classe: `14` dá `.i14`; qualquer outro valor dá `.i16`. Um número que não seja 14 nem 16 vira também a medida em px (`width`, `height` e a base do `flex` no `style`, linhas 7 a 9) |
| `tamanho` | número (px) | (nenhum) | a medida quando a peça pede outra, sem trocar a classe: `<Icone de={ListFilter} t={14} tamanho={16} />` fica com a cor e o papel do `.i14` e 16 px de medida |
| `className` | `string` | `''` | classe a mais, depois da `i16` ou `i14`: `spin` (o spinner dentro do botão) ou `spinner` (fora dele) |
| `style` | objeto | (nenhum) | estilo a mais, depois da medida: a cor quando o papel pede (`{ color: 'var(--muted-foreground)' }`) |
| `...resto` | props do SVG | | vão por último pro componente Lucide e sobrescrevem as de cima (inclusive `strokeWidth`, `aria-hidden` e `focusable`) |

A peça sempre põe `strokeWidth={1.75}`, `aria-hidden="true"` e `focusable="false"` (linha 10).

## Os tamanhos que o código usa

| Medida | Como | Onde |
|---|---|---|
| 16 | `t={16}` (o padrão), `.i16` | botão, campo, item de menu, item da sidebar, aba, aviso, estado, controle do mapa |
| 14 | `t={14}`, `.i14` (108 usos) | chip, etiqueta, item de lista de escolha, seta de ordenar e ícone de ajuda no cabeçalho, mensagem de erro do campo, o porquê do apagado (`.blk`) |
| 12 | `t={14}` dentro de `.tgx` (`pecas.css`, linha 274), do tique da caixa `.ck` (12 px, traço 2,5; linha 202), da etapa feita `.stx.dn` (12 px, traço 2,5; linha 267) e do tique do resumo `.zrh` (12 px, traço 2,5; linha 632) | o CSS da peça encolhe; não passe 12. São os três únicos lugares em que o traço sai do 1,75 |
| 16 com a classe de 14 | `t={14} tamanho={16}` | o botão `Filtros` do celular (`ds/Filtros.jsx`, linha 320) |
| 20 | `tamanho={20}` (9 usos) | o botão do topo no tablet e no celular (`Abrir menu`, `casca/Casca.jsx`, linha 149; o `ChevronLeft` do voltar, `T08-gestao-de-viagens/T08.jsx`, linha 91, e `T01-areas/pecas/PainelDaArea.jsx`, linha 142), o X da folha do Ao vivo (`T05-ao-vivo/pecas/Folha.jsx`, linha 70), o `⋯` de 40 da barra do celular (`ds/Filtros.jsx`, linha 197; `T07-controle-de-passagem/Tripulacoes.jsx`, linha 150), o `⋯` do cartão da viagem no celular (`T08-gestao-de-viagens/T08.jsx`, linha 417), os itens das folhas de ações (`T08-gestao-de-viagens/pecas/Menu.jsx`, linha 126; `T11-indicadores-operacionais/pecas.jsx`, linha 76); e o ícone da área de soltar arquivo, pelo CSS (`.dz .i16`, linha 189) |
| 24 | `tamanho={24}` (4 usos) | o `Monitor` do aviso "fica no computador" no celular (`T01-areas/pecas/Celular.jsx`, linha 39; `T02-rotas/T02.jsx`, linha 71; `T03-programacao-do-dia/T03.jsx`, linha 497; `T07-controle-de-passagem/T07.jsx`, linha 310) |

Nenhum outro tamanho.

## A cor (sempre a do papel)

O ícone pinta com `currentColor`: a cor vem de quem o contém. O CSS das peças já faz o certo; não pinte à mão.

| Papel | Token | Exemplos no CSS |
|---|---|---|
| Repouso, apoio | `--muted-foreground` | `.bt.s .i16` (linha 108), `.chip .i14` (18), `.mi .i16` (141), `.in .i16` (156), `.tab .i16` (247), `.it .i16` (667) |
| Ativo, escolhido, ação | `--primary` | `.chip.on .i14` (26), `.tab.on .i16` (250), `.lb .li.sel .i16` (183), `.it.on .i16` (671) |
| Apagado | `--subtle-foreground` | `.bt.ds .i16` (121), `.mi.ds .i16` (146), `.in.ds .i16` (162), `.mn .mi[aria-disabled="true"] .i16` (`extras.css`, 300) |
| Destrutivo | `--destructive-fg` | `.mi.dng .i16` (144) |
| Sinal do aviso | `--info`, `--success`, `--warning`, `--destructive` | `.bn.inf > .i16` a `.bn.dst > .i16` (297 a 303); `.blk .i14` em `--warning` (316) |
| Herda o texto | a cor do texto | dentro do `.bt.p`, do `.bt.g`, do `.bt.dg` e da `.tgx` |

A lei V3 pede 3:1 pro ícone nos dois temas; a V4 reserva o `--subtle-foreground` pro ícone apagado e desabilitado.

## Estados

O ícone não tem estado próprio: muda junto com a peça que o contém (o botão apagado apaga o ícone, a aba ativa pinta o ícone de `--primary`). A troca de cor anda junto com a da peça, em `--dur-fast` (120 ms).

## O spinner

- É o `LoaderCircle`. Dentro do `.bt`, com a classe `spin` (`pecas.css`, linha 123: `animation: btspin var(--dur-spin) linear infinite`, só vale dentro do `.bt`); fora dele, com `spinner` (`ds/app.css`, linha 151: `animation: gira var(--dur-spin) linear infinite`, vale em qualquer lugar). Os dois giram 800 ms por volta. Quatro botões do código usam o `spinner` dentro do `.bt` (o `Exportar` do Log, `T13-log/ExportarLog.jsx`, linha 80; o `Aplicar` da consulta de passagem, `T07-controle-de-passagem/Consulta.jsx`, linha 259; o `Salvar rota`, `T02-rotas/Assistente.jsx`, linha 479; o `Salvar área`, `T01-areas/pecas/Assistente.jsx`, linha 216): gira igual. Num sistema novo, use `spin` dentro do botão.
- É o único que gira (lei M6) e continua girando com reduzir movimento (M9).
- O `LoaderCircle` da etiqueta `Reenviando` não gira: sem a classe, é só o desenho.

## Teclado e leitor de tela

- O ícone nunca recebe foco (`focusable="false"`) e nunca é lido (`aria-hidden="true"`).
- O controle só com ícone leva o nome no `aria-label` (`Fechar`, `Remover lote`, `Mais ações`, `Voltar para Gestão de viagens`) e, fora o X, a dica com o mesmo texto.

## Toque e celular

- No celular, o ícone do botão de 40 e 44 do topo e das folhas cresce pra 20 (`tamanho={20}`); o resto fica igual.
- O alvo de toque é do botão, não do ícone: o ícone sozinho nunca é tocável.

## Movimento

O ícone não se mexe sozinho. A seta que recolhe gira 90 graus junto com o grupo (`.seta-recolhe`, `ds/app.css`, linhas 146 e 147); a seta do chip aberto vira 180 graus (`.chip.op .chip-rot > .i14:last-child`, `pecas.css`, linha 24); o spinner gira. Nada mais.

## Faça e não faça

| Faça | Não faça |
|---|---|
| `React.createElement(M2.Icone, { de: M2.Icones.Search })`, ou `<Icone de={Search} />` | O SVG do Lucide colado à mão, ou o componente Lucide sem a peça |
| `t={14}` em chip, etiqueta e item de lista | `tamanho={14}` com a classe de 16 |
| `tamanho={20}` só no botão de topo e de folha no celular | Tamanho fora da tabela de cima |
| Deixar a peça pai dar a cor | `style={{ color }}` com cor que não é o papel |
| `aria-label` no botão só com ícone | Ícone como única informação |
| `lucide-react` 0.460.0, exatamente | Outra versão (o desenho de alguns ícones muda entre versões) |

## Divergências conhecidas

- **A contagem dos ícones.** O `CLAUDE.md` da raiz diz "75 ícones Lucide"; o código importa 89 (a lista que o pacote monta, `M2.Icones`).
- **O `⋯` de 40 com o ícone de 16.** O `⋯` da barra do celular é `bt s io mio` com o `Ellipsis` de 20 no `Filtros` e nas Tripulações, mas o dos Indicadores leva o de 16 (`T11-indicadores-operacionais/pecas.jsx`, linhas 68 a 70). Use 20.
- **O `...resto` sobrescreve o padrão.** As props a mais vão depois do `strokeWidth`, do `aria-hidden` e do `focusable` (linha 10): passar `aria-hidden={false}` ou outro `strokeWidth` desfaz a regra da peça. O código não faz isso em lugar nenhum; não faça.

## De onde vem

- A peça: `06-prototipo/app/src/ds/Icone.jsx`, linhas 1 a 11. O CSS: `ds/pecas.css`, linhas 15 e 16 (as classes) e os papéis listados acima; `ds/app.css`, linhas 10 e 151. A versão: `06-prototipo/app/package.json` (`lucide-react` 0.460.0).
- Leis: V1 (o token do papel), V3 (3:1 pro ícone), V4 (a tinta apagada), V9 (um ícone por conceito), M6 e M9 (o spinner).
