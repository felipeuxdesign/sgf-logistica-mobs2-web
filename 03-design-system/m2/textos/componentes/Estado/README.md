O estado do conteúdo: o círculo com o ícone, o título, a frase e os botões que resolvem, no lugar e no tamanho do conteúdo que não pode aparecer (vazio, sem resultado, erro de carga, sem acesso).

`Estado` mora em `06-prototipo/app/src/ds/Estados.jsx` (linhas 7 a 26). O CSS é o `.sx` de `src/ds/pecas.css` (linhas 317 a 320). No pacote: `M2.Estado`. O pedido do filtro que falta (sem UC, sem data, sem período) é o `Pedido`, que monta um `Estado` pronto (guia próprio).

## Quando usar

- **Sem resultado do filtro ou da busca**: a lista tem dado, mas o recorte não acha nada. `Nenhuma viagem neste filtro`, com `Limpar filtros`.
- **Vazio de verdade**: não existe nada ainda naquele lugar. `Nenhuma rota cadastrada`, `Nenhuma viagem em 21/09`, `Nenhum relatório chega sozinho ainda`.
- **Erro de carga**: o dado não veio. `Não deu pra carregar os alertas`, com `Tentar de novo`.
- **Sem acesso**: a pessoa não tem a permissão daquela aba. `Sem acesso a esta aba`, sem botão.
- **O dia que não tem o que mostrar e isso é bom**: `Dia sem alerta`, com o ícone de check.
- Em toda peça que perde o conteúdo: a tabela inteira, o painel ao lado do mapa, o gráfico, o cartão, a aba de fotos (`T08-gestao-de-viagens/pecas/Fotos.jsx`, linha 118).

## Quando não usar

- **Falta a UC, a data ou o período**: use `Pedido` (`falta="uc"`, `"data"` ou `"periodo"`), que já traz o ícone, o título e o botão certos.
- **Carregando**: o carregando é o esqueleto `.sk` no formato do conteúdo, nunca um `Estado` com spinner (C-56).
- **A ação deu certo**: é toast (`ToastHost`), não estado.
- **Erro do servidor numa ação** (salvar, gerar): é aviso no lugar da ação (`.bn.dst` dentro do modal), não estado e não toast (C-54).
- **Informação que fica junto do conteúdo**: é o aviso `.bn`, em cima do que ele explica. O estado troca o conteúdo; o aviso convive com ele.
- **Um botão que a peça não monta** (o primário estreito `.nar`, dois botões com papéis diferentes): a tela escreve o mesmo markup do `.sx` à mão, com as mesmas classes. Fazem assim a lista das Áreas (`T01-areas/pecas/Estados.jsx`, linhas 18 a 31), o vazio das Rotas (`T02-rotas/T02.jsx`, linhas 322 a 330) e o dia sem escala da Programação do dia (`T03-programacao-do-dia/T03.jsx`, linhas 226 a 246).

## Anatomia

```html
<div class="sx" role="status" style="flex: 1">
  <span class="si"><svg class="i16">…</svg></span>     o círculo com o ícone
  <b>Nenhuma viagem neste filtro</b>                     o título
  <span>Mude a data ou limpe os filtros.</span>          a frase (opcional)
  <div class="row" style="margin-top: 8px; gap: 8px; justify-content: center">
    <button type="button" class="bt s sm">Limpar filtros</button>   as ações (opcionais)
  </div>
</div>
```

| Parte | Valor | De onde |
|---|---|---|
| Caixa `.sx` | coluna, tudo no meio nos dois eixos, `gap: var(--space-2)` (8), `text-align: center`, respiro `var(--space-6)` (24); a peça põe `flex: 1` pra ocupar o lugar | `pecas.css:318`; `Estados.jsx:11` |
| Círculo `.si` | 40 × 40, `--radius-full`, fundo `--surface-muted`, ícone `.i16` em `--muted-foreground`, 4 a mais embaixo (`margin-bottom: var(--space-1)`) | `pecas.css:319` |
| Título `b` | 14 px sobre 22, peso 600, `--foreground` | `pecas.css:320` |
| Frase `span` | 13 px sobre 20, `--muted-foreground`, até 300 de largura | `pecas.css:321` |
| Linha dos botões `.row` | 8 abaixo da frase e 8 entre os botões, no meio | `Estados.jsx:16` |
| Botão | `.bt.s` (secundário) ou `.bt.p` (com `primario`); `.sm` (28) no computador e no tablet, `.mbt` (40) no celular; com `icone`, `.lead` e o ícone antes do texto | `Estados.jsx:9`, `18-20` |

O ícone padrão é `SearchX` (`Estados.jsx:12`).

## Props

Assinatura: `export function Estado({ icone, titulo, texto, acoes, classe = '', estilo })` (`Estados.jsx:7`).

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `icone` | componente Lucide | `SearchX` | o ícone do círculo |
| `titulo` | texto | nenhum (sempre passe) | o título, em 600 |
| `texto` | texto ou nó | nenhum | a frase de baixo; sem ela, só o título |
| `acoes` | lista de `{ rotulo, aoClicar, primario, icone }` | nenhuma | os botões, na ordem; `primario: true` usa `.bt.p`, senão `.bt.s`; `icone` põe o ícone antes do rótulo e a classe `.lead`. A chave de cada botão é o `rotulo`: não repita rótulo |
| `classe` | texto | `''` | classe a mais no `.sx`, pra medida da tela (`t09-erro`, `t04-vazio-envio`, `t07-vazio`, `t08-fotos-vazio`) |
| `estilo` | objeto | nenhum | estilo a mais no `.sx`; o `flex: 1` vem antes e pode ser sobrescrito |

A peça lê `faixa` do estado global (`useGlobal()`, `Estados.jsx:8`) pra escolher o tamanho do botão. **Monte sempre dentro do `EstadoGlobal`** (no pacote, dentro do `M2.Provedor`): fora dele, a peça quebra.

O módulo exporta também `ICONES_DE_ESTADO`, com `SearchX`, `Lock`, `CircleAlert`, `ListFilter`, `Calendar` e `Building2` (`Estados.jsx:34`).

## Os estados da peça

A peça não tem hover nem foco próprios: o que responde são os botões, com os estados do `.bt`.

| Caso | Ícone | Título | Frase | Ação |
|---|---|---|---|---|
| Sem resultado | `SearchX` (o padrão) | `Nenhuma viagem neste filtro` | `Mude a data ou limpe os filtros.` | `Limpar filtros` |
| Sem resultado da busca | `SearchX` | `Nenhum relatório com “combustível”` | `A busca olha o nome e o que cada relatório entrega. Limpe pra ver os 13.` | `Limpar busca` |
| Vazio de verdade | o ícone do item no menu (`Truck`) | `Nenhuma viagem em 21/09` | `As viagens saem da escala do dia, que as rotas fixas geram na véspera, às 18:00.` | `Abrir a Programação do dia`, com `CalendarClock` |
| Primeiro uso | `Mail` | `Nenhum relatório chega sozinho ainda` | `Assine um relatório e escolha a frequência, o formato e quem recebe por e-mail.` | `Nova assinatura`, principal, com `Plus` |
| Erro de carga | `CircleX` | `Não deu pra carregar os alertas` | `Os filtros continuam aqui. Tente de novo em alguns segundos.` | `Tentar de novo`, com `RefreshCw` |
| Sem acesso | `Lock` | `Sem acesso a esta aba` | `Tripulações pede a permissão de tripulações. Peça acesso a um administrador da Log Minas.` | nenhuma |
| Nada a mostrar, e isso é bom | `CircleCheck` | `Dia sem alerta` | `Nenhuma violação nem ocorrência na unidade de controle Operação BH em 13/09.` | nenhuma |

Fontes: `T08-gestao-de-viagens/T08.jsx:295-297`, `T12-relatorios/T12.jsx:128-130`, `T04-parametros/abas.jsx:526-528`, `T09-violacoes-e-ocorrencias/T09.jsx:281-298`, `T07-controle-de-passagem/Tripulacoes.jsx:213`.

### O ícone

- Sem resultado do filtro ou da busca: `SearchX`.
- Vazio de verdade: o ícone do item no menu da casca. `Map` (Áreas), `Route` (Rotas), `CalendarClock` (Programação do dia), `Truck` (Gestão de viagens), `MapPinned` (Registros de áreas), `Gauge` (eventos de condução), `Mail` (assinaturas), `Users` (tripulações), `ImageOff` (fotos).
- Erro de carga: `CircleX`. Sem acesso: `Lock`. O dia sem alerta: `CircleCheck` (o triângulo leria como aviso; C-56).

## O lugar e o tamanho (P6)

- **O estado ocupa o mesmo lugar e o mesmo tamanho do conteúdo que substitui.** A tela não pula quando o dado chega.
- **Na tela de lista, o estado vai até o pé da área de conteúdo**, com a mensagem no meio: ponha o `Estado` dentro do cartão `.tw` com `flex: 1 1 auto` e `display: flex` (`T13-log/T13.jsx:228-235`; C-77).
- **O cabeçalho da tabela fica**, e o estado vem embaixo dele, dentro do mesmo cartão (`T08.jsx:298-302`, `T03.jsx` `CabecalhoVazio`, `T13.jsx:228-235`). No celular, onde a tabela vira cartão, o estado vem sozinho.
- **Numa peça dentro da tela** (gráfico, cartão, aba de fotos, modal), o estado fica do tamanho dela.
- **Sem dado, sem rodapé**: o `Rodape` e o `MostrarMais` somem com `total` 0.

## Teclado e leitor de tela

- O `.sx` tem `role="status"` (`Estados.jsx:11`): quando o estado entra no lugar da lista, o leitor de tela anuncia o título e a frase, sem tirar o foco de onde está.
- Os botões são `<button type="button">` comuns: Tab chega neles, Enter e Espaço acionam, o anel de foco é o do `.bt` (`--focus-ring`, 2 de folga).
- O ícone é decorativo (`aria-hidden`, pela peça `Icone`).

## Toque e celular

- No celular (`faixa === 'mob'`, abaixo de 768), o botão é o de 40 (`.mbt`, `pecas.css:724`); a partir de 768, o pequeno de 28 (`.sm`) (`Estados.jsx:9`; `10-responsividade/componentes.md`).
- Com `pointer: coarse`, o alvo do botão cresce sem mudar o desenho (`extras.css:239-242`).
- O celular troca a frase quando ela fala de ação que só existe no computador: `A assinatura se cria no computador: o relatório, a frequência e quem recebe.` e nenhuma ação (`abas.jsx:527-528`); nas Áreas, sem a primeira frase e sem o `Nova área` (`T01-areas/pecas/Estados.jsx:12`, `23`).

## Movimento

O estado não anima: entra e sai no lugar, sem transição (M7: o dado troca no lugar; `movimento.md`, Listas e dados: ordenar, filtrar e paginar, 0). Os botões trocam de cor em `--dur-fast` (120), como todo `.bt`.

## O texto

- **O título diz o que não tem, com o recorte**: `neste filtro`, `no recorte`, `em 21/09`, `com “combustível”` (aspas curvas). Sem ponto final.
- **A frase diz por que, ou o que fazer**, numa frase com ponto final: `Mude a data ou limpe os filtros.`, `Amplie o período ou limpe os filtros.`, `Confira o código ou a placa.`
- **A frase não deixa a última palavra sozinha na linha**: passe por `semViuva()` (`src/dados/formatos.js:75-81`) quando ela pode quebrar.
- **Sem acesso**: o que a aba pede e a quem pedir, com o nome da empresa do mock: `Peça acesso a um administrador da Log Minas.`
- **O botão resolve ali**: `Limpar filtros` volta os filtros e a busca pro jeito que a tela abre (C-143); `Limpar busca` só esvazia a busca; `Tentar de novo` refaz a carga.
- Nunca fale tecnologia (servidor, API, rede): `Não deu pra carregar os alertas`, não "erro 500".

## Faça e não faça

**Faça**

- Ponha o estado dentro do cartão do conteúdo, ocupando o lugar inteiro.
- Deixe o cabeçalho da tabela à vista em cima do estado.
- Dê ao estado o botão que resolve, quando existe um.
- Use o ícone do item no menu pro vazio de verdade.

**Não faça**

- Não mostre rodapé de paginação nem contagem com o estado na tela.
- Não use o estado pra erro de ação (é aviso no lugar) nem pra sucesso (é toast).
- Não ponha dois botões principais: um `primario` no máximo.
- Não use o estado pra carregando.
- Não escreva o estado como uma tela à parte: é a mesma tela com o dado do caso.

## De onde vem

- Código: `06-prototipo/app/src/ds/Estados.jsx`, linhas 1 a 26 (a peça) e 34 (os ícones). CSS: `src/ds/pecas.css`, linhas 318 a 321 (`.sx`) e 723 (`.mbt`).
- Uso: `T08-gestao-de-viagens/T08.jsx:292-302`, `T09-violacoes-e-ocorrencias/T09.jsx:281-298`, `T13-log/T13.jsx:226-236`, `T04-parametros/abas.jsx:172`, `212`, `526`, `641`, `T07-controle-de-passagem/Tripulacoes.jsx:213-236`, `T11-indicadores-operacionais/Eventos.jsx:168`, `T12-relatorios/T12.jsx:128`, `T05-ao-vivo/Painel.jsx:234`.
- Leis e decisões: P6 (o estado muda o conteúdo), P7 (o bloqueado explica), P14 (o nome inteiro nas frases), M7; C-54, C-56, C-77, C-143.
