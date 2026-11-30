O pedido do filtro que falta: sem a unidade de controle, sem a data ou sem o período, o conteúdo dá lugar a `Escolha a unidade de controle` (ou a data, ou o período), uma linha do que a tela mostra e o botão que abre o chip vazio.

`Pedido` mora em `06-prototipo/app/src/ds/Estados.jsx` (linhas 28 a 32). É um `Estado` pronto: o ícone, o título e o botão saem do `falta`, e a tela só dá a linha do que ela mostra. No pacote: `M2.Pedido`.

## Quando usar

- **Todo chip com valor tem o X** (C-155), inclusive a UC, a data e o período. Quando a pessoa esvazia um deles e a tela não tem o que mostrar sem ele, o conteúdo vira o pedido (C-156).
- Em toda tela que depende da UC (as 13), da data (Programação do dia, Gestão de viagens, Violações e ocorrências, e as abas de um dia dos Indicadores) ou do período (Registros de áreas, Indicadores, Log, Tripulações).
- No lugar do conteúdo inteiro: a tabela, o painel ao lado do mapa, o conteúdo da aba.

## Quando não usar

- **Falta outro recorte** (UO, modelo, status): esses não pedem. A lista mostra tudo, ou o sem resultado (`Estado`).
- **O filtro existe e não acha nada**: é o `Estado` de sem resultado (`Nenhuma viagem neste filtro`).
- **O texto do botão ou do título é outro**: a peça só conhece os três casos. O Controle de passagem monta um `Estado` com `ListFilter` e o mesmo título, sem botão, no painel da consulta (`T07-controle-de-passagem/Consulta.jsx:339`); a lista das Áreas escreve o `.sx` à mão, com os mesmos textos (`T01-areas/pecas/Estados.jsx:8`, `21`).

## Anatomia

A do `Estado` (`.sx`, `pecas.css:318-321`): o círculo de 40 com o ícone, o título em 14/22 peso 600, a linha em 13/20 `--muted-foreground` até 300 de largura, e um botão secundário (`.bt.s`), `.sm` (28) a partir de 768 e `.mbt` (40) no celular.

| `falta` | Ícone | Título | Botão |
|---|---|---|---|
| `'uc'` | `ListFilter` | `Escolha a unidade de controle` | `Escolher a unidade de controle` |
| `'data'` | `Calendar` | `Escolha a data` | `Escolher a data` |
| `'periodo'` | `CalendarRange` | `Escolha o período` | `Escolher o período` |

(`Estados.jsx:30`)

## Props

Assinatura: `export function Pedido({ falta, texto, aoEscolher })` (`Estados.jsx:29`).

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `falta` | `'uc'`, `'data'` ou `'periodo'` | nenhum (obrigatório; outro valor quebra a peça) | escolhe o ícone, o título e o rótulo do botão |
| `texto` | texto | nenhum | a linha do que a tela mostra, com ponto final |
| `aoEscolher` | função | nenhuma | o clique do botão: abra a lista do chip vazio, ancorada nele |

Como o `Estado`, a peça lê a faixa de largura do estado global: monte dentro do `EstadoGlobal` (no pacote, dentro do `M2.Provedor`).

### Como a tela faz

```jsx
const falta = !uc ? 'uc' : !periodo ? 'periodo' : null;
if (falta) {
  conteudo = (
    <div className="tw" style={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column' }}>
      <Pedido falta={falta}
        texto={falta === 'uc' ? 'O log mostra as alterações feitas na unidade de controle.' : 'O log mostra as alterações do período, até 90 dias.'}
        aoEscolher={() => document.querySelector(`${falta === 'uc' ? '[data-tipo="uc"]' : '[aria-label="Período"]'} .chip-rot`)?.click()} />
    </div>
  );
}
```

(`T13-log/T13.jsx:165`, `218-225`). A ordem do `falta` é sempre a UC primeiro: sem UC e sem período, pede a UC.

## As linhas de cada tela

| Tela | Sem UC | Sem data ou período | Fonte |
|---|---|---|---|
| Áreas (à mão, sem a peça) | `As áreas da unidade de controle aparecem no mapa e na lista.` | | `T01-areas/pecas/Estados.jsx:8` |
| Rotas | `A lista mostra as rotas da unidade de controle escolhida.` | | `T02-rotas/T02.jsx:309` |
| Programação do dia | `A programação mostra as escalas da unidade de controle no dia.` | `A programação mostra as escalas do dia escolhido.` | `T03-programacao-do-dia/T03.jsx:222` |
| Parâmetros | `Os parâmetros valem pra unidade de controle escolhida.` | | `T04-parametros/abas.jsx:652` |
| Ao vivo | `O painel mostra as unidades organizacionais e os ativos da unidade de controle escolhida.` | | `T05-ao-vivo/Painel.jsx:226` |
| Replay | `Os ativos e as rotas do replay vêm da unidade de controle escolhida.` | | `T06-replay/pecas/Painel.jsx:121` |
| Tripulações | `A lista mostra as tripulações da unidade de controle escolhida.` | `A lista mostra as tripulações do período escolhido.` | `T07-controle-de-passagem/Tripulacoes.jsx:207` |
| Gestão de viagens | `A lista mostra as viagens da unidade de controle no dia.` | `A lista mostra as viagens do dia escolhido.` | `T08-gestao-de-viagens/T08.jsx:288` |
| Violações e ocorrências | `A fila mostra os alertas da unidade de controle no dia.` | `A fila mostra os alertas do dia escolhido.` | `T09-violacoes-e-ocorrencias/T09.jsx:290` |
| Registros de áreas | `A lista mostra os registros das áreas da unidade de controle.` | `A lista mostra os registros do período escolhido.` | `T10-registros-de-areas/T10.jsx:224` |
| Indicadores | `Os indicadores contam a unidade de controle escolhida.` | `Os indicadores contam o dia escolhido.` (data) ou `Os indicadores contam o período escolhido.` (período) | `T11-indicadores-operacionais/T11.jsx:230`, `236` |
| Relatórios | `Os relatórios saem com os dados da unidade de controle escolhida.` | | `T12-relatorios/T12.jsx:122` |
| Log | `O log mostra as alterações feitas na unidade de controle.` | `O log mostra as alterações do período, até 90 dias.` | `T13-log/T13.jsx:222` |

## Os estados

- **Com o pedido na tela, a barra fica no lugar**: o chip vazio mostra só o rótulo e a seta; sem data ou sem período, a UC e os outros recortes ficam como estavam (C-156).
- **Sem UC, o que depende dela apaga com o porquê** (P7): o chip da UO fica bloqueado com a dica `Escolha a unidade de controle primeiro` (`T08.jsx:193`, `T03.jsx:132`), e as ações da barra também (o `Exportar` do Log, `T13.jsx:167`). Sem período, `Escolha o período primeiro` (`T11-indicadores-operacionais/T11.jsx:167`).
- **Escolheu, o pedido sai** e o conteúdo volta no mesmo lugar e tamanho (P6), sem transição.
- **Nas telas de mapa**, o painel pede e o mapa fica sem UO e sem ativo. **Nas telas de abas**, as abas ficam e o conteúdo da aba pede.
- **Sem dado, sem rodapé**: com o pedido, nem `Rodape` nem `MostrarMais`.

## Teclado e leitor de tela

- O `.sx` é `role="status"`: o leitor anuncia o pedido quando o conteúdo some.
- O botão é um `<button type="button">`: Tab, Enter e Espaço. O `aoEscolher` abre a lista do chip; o foco vai pra lista, e o Esc fecha e devolve o foco ao chip (a peça `Toolbar`).

## Toque e celular

- No celular o botão é o de 40 (`.mbt`); a partir de 768, o de 28 (`.sm`).
- No celular, o pedido fica numa caixa no lugar dos cartões, com a barra e o `Filtros` no lugar; o botão do pedido da data ou do período abre o `Filtros` (`T03.jsx:123-126`).

## Movimento

Nenhum: o pedido troca no lugar (M7). A lista que o botão abre entra como popover (`--dur-base`, 4 na direção em que abre).

## O texto

- O título é o imperativo do que falta, com o nome inteiro (P14): `Escolha a unidade de controle`, nunca `Escolha a UC`.
- O botão é o infinitivo do mesmo verbo: `Escolher a unidade de controle`.
- A linha diz o que a tela mostra com aquele recorte, numa frase com ponto final: `A lista mostra as viagens do dia escolhido.` Use `escolhida` e `escolhido` no fim; no Log, o limite da tela (`até 90 dias`).

## Faça e não faça

**Faça**

- Peça a UC antes da data e do período.
- Ponha o pedido no cartão do conteúdo, ocupando o lugar inteiro.
- Faça o botão abrir a lista do chip que falta, ancorada no chip.
- Apague, com a dica do porquê, o que depende do filtro que falta.

**Não faça**

- Não esconda a barra nem o chip vazio.
- Não use o pedido pra UO ou outro recorte que tem `Todas` como resposta.
- Não escreva a sigla no pedido.
- Não deixe rodapé, contagem ou estado vazio junto do pedido.

## De onde vem

- Código: `06-prototipo/app/src/ds/Estados.jsx`, linhas 28 a 32 (o `Pedido`) e 7 a 26 (o `Estado` que ele monta).
- Uso: as linhas da tabela acima; a barra apagada em `T03.jsx:122-132`, `T08.jsx:193`, `T13.jsx:167`, `T11.jsx:30` e `167`.
- Leis e decisões: P6, P7, P14; C-155 (todo chip preenchido tem o X), C-156 (o pedido).
