A sidebar por cima do conteúdo, abaixo de 1200: 264 de largura, com o véu atrás, aberta pelo menu da topbar e fechada pelo X, pelo véu ou pelo Esc.

`Gaveta` é um export de `src/casca/Casca.jsx` (linha 120). Ela embrulha a mesma `Sidebar` (com `naGaveta`) numa camada que entra da borda da esquerda (C-25).

## Quando usar

- Na faixa `tab` (768 a 1199) e `mob` (abaixo de 768): `App.jsx:85` desenha `<Gaveta usuarioId={usuarioId} />` no fim da casca só fora do computador.
- Sempre junto com o `Topo`, cujo botão de menu é o que abre.

## Quando não usar

- No computador (a partir de 1200): lá a `Sidebar` é fixa e a gaveta não existe.
- Pra painel de detalhe ou formulário lateral: é o `PainelLateral` (vem da direita).
- Pra filtros e ações no celular: é a `FolhaDeBaixo` (sobe de baixo).

## Anatomia

```
div.gaveta-veu.cam-veu          ← o véu, a tela inteira, fecha no clique
div.gaveta.cam-gaveta           ← role="dialog", aria-modal="true", aria-label="Menu principal"
  nav.sb-raiz                   ← a Sidebar inteira, com naGaveta
  button.gaveta-x               ← o X, aria-label "Fechar o menu"
```

| Parte | Valor | Onde |
|---|---|---|
| Véu | `position: fixed`, a janela inteira, fundo `--veil`, `z-index: 60` | `casca.css:53` |
| Gaveta | `position: fixed`, de cima a baixo na esquerda, 264 de largura, `z-index: 61`, sombra `--shadow-lg` | `casca.css:54` |
| Sidebar dentro | 264 de largura, a altura toda, sem a linha da direita | `casca.css:55` |
| X | 44 por 44 (`--touch`), a 6 do alto e 6 da direita (no meio da altura da logo), transparente, raio `--radius-sm`, ícone `X` de 16 em `foreground`; com o mouse, `surface-muted` | `casca.css:56-60`, `:80` |
| Lista da Empresa e menu da conta | a largura do botão de cada um, alinhados nas duas beiras dele, sem passar da beira da gaveta pro véu | `Casca.jsx:59`, `:86` |

O véu é `rgba(10, 5, 14, 0.72)` no escuro e `rgba(37, 26, 43, 0.36)` no claro (`tokens.css:99`, `:251`).

## Props

Da assinatura (`Casca.jsx:120`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `usuarioId` | texto | o `usuario_logado` do mock | passa pra `Sidebar` (quem aparece na conta) |

Aberta ou fechada não é prop: é o estado global `gavetaAberta` (`useGlobal`, `global.jsx:24`), que o `Topo` liga (`setGavetaAberta(true)`) e a gaveta desliga. A peça fica dentro do `EstadoGlobal` e do roteador (no pacote, `M2.Provedor`).

## Estados

| Estado | Como fica |
|---|---|
| Fechada | nada montado (o `usePresenca` desmonta depois da saída) |
| Entrando e aberta | o véu aparece e a gaveta vem da esquerda (`data-estado="aberto"`) |
| Saindo | a gaveta volta pra esquerda e o véu apaga; depois desmonta |

O que fecha (`Casca.jsx:124-140`):

- o **X** (`Fechar o menu`);
- o **clique no véu**;
- o **Esc** (um ouvinte de tecla no documento, só com ela aberta);
- o **clique num item** da sidebar (`aoEscolher={fecha}`): a tela nova abre e a gaveta fecha.

Escolher outra empresa ou mexer no menu da conta não fecha a gaveta. Com a lista da Empresa ou o menu da conta aberto, o Esc fecha só a lista (o `Ancorado` para a tecla antes, `Ancorado.jsx:61`) e devolve o foco ao botão; o Esc seguinte fecha a gaveta (conferido na prévia).

O `gavetaAberta` não volta a `false` quando a janela passa de 1200: a gaveta só deixa de ser desenhada (`App.jsx:85`). Se a janela voltar pra baixo de 1200, ela reaparece aberta, já no lugar, sem a entrada.

## Teclado e leitor de tela

- A gaveta é `role="dialog"` com `aria-modal="true"` e `aria-label="Menu principal"`; dentro, a `nav` com o mesmo nome.
- O Esc fecha.
- O código não move o foco: ao abrir, o foco fica no botão de menu da topbar (o Tab seguinte entra na gaveta, na Empresa); ao fechar, o foco não volta pro botão de menu e cai no `body` (conferido na prévia). Também não prende o Tab dentro da gaveta.

## Toque e celular

- No tablet e no celular a gaveta é a mesma: 264, por cima, com o véu.
- O X e o menu da topbar têm os 44 do alvo de toque.
- A lista dos itens rola por dentro da gaveta, sem barra desenhada no toque (P12).

## Movimento

- A gaveta (`.cam-gaveta`) vem inteira da borda da esquerda (`translateX(-100%)` pra `none`) em `--dur-slow` (220) e volta pra ela em `--dur-base` (180), com `--ease`, só por `transform` (`app.css:106-109`).
- O véu (`.cam-veu`) aparece com opacidade em `--dur-slow` (220) e some em `--dur-base` (180) (`app.css:90-93`).
- Com reduzir movimento, as durações vão a 0.

## Texto

- `Fechar o menu` (o X) e `Menu principal` (o nome da camada), só pro leitor de tela.
- Dentro, os textos da `Sidebar`.

## Faça e não faça

- Faça: abra pela topbar e feche ao escolher um item.
- Faça: deixe o véu clicável pra fechar.
- Não faça: a gaveta empurrando o conteúdo: ela passa por cima.
- Não faça: a gaveta no computador.

## De onde vem

- `src/casca/Casca.jsx:120-142`; o estado em `src/estado/global.jsx:24`; a presença em `src/ds/presenca.js`.
- CSS: `src/casca/casca.css:52-60` e `:80`; o movimento em `src/ds/app.css:90-93` e `:106-109`.
- Decisões: C-25 (a sidebar na gaveta no tablet, pelo menu antes do nome), C-69 (a casca em uso, o X da gaveta a 6 do alto); folhas 04 e 05; `movimento.md` (Sidebar por cima).
