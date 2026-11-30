A topbar de 56 de toda tela: o nome da tela à esquerda e, no tablet e no celular, o botão de menu antes dele, que abre a gaveta.

`Topo` é um export de `src/casca/Casca.jsx` (linha 144). Cada tela desenha o próprio `Topo` como a primeira peça da área de conteúdo, antes da `Toolbar` (`<Topo titulo="Áreas" />`, `T01.jsx:320`).

## Quando usar

- No alto de toda tela do menu, com o nome da tela exatamente como está na sidebar (C-144: a topbar só leva o nome; a UC abre a barra).
- No tablet e no celular, é o único jeito de chegar à navegação: o botão de menu abre a `Gaveta`.

## Quando não usar

- Na tela de detalhe que troca a tela inteira (a viagem aberta no celular, na Gestão de viagens): ali a tela monta a topbar de voltar, com o mesmo `header.topo`, um `ChevronLeft` de 20 no lugar do menu (`aria-label="Voltar para Gestão de viagens"`) e o nome do objeto (`R-014 · 17/09`) (`TopoDaViagem`, `T08.jsx:88-95`).
- Pra ações ou filtros: eles moram na `Toolbar`, logo abaixo.

## Anatomia

```
header.topo
  button.topo-menu   ← só fora do computador: Menu de 20, aria-label "Abrir menu"
  h2                 ← o nome da tela
  span.topo-esp      ← o espaço
  {children}         ← o que a tela puser à direita
```

| Parte | Valor | Onde |
|---|---|---|
| Barra | `--bar-h` (56) de altura, `flex: 0 0 56px`, fundo `surface`, linha de baixo de 1 em `border` | `casca.css:63-67` |
| Arranjo | flex centrado, vão `--space-3` (12), respiro `1px var(--space-5) 0` (20 dos lados, 1 em cima) | `casca.css:65` |
| Nome | `h2` em `--text-titulo-pagina` (600, 20/28), `letter-spacing: -0.01em`, uma linha com reticências | `casca.css:68` |
| Menu | `--touch` (44) por 44, transparente, raio `--radius-sm`, ícone `Menu` de 20 em `foreground`; com o mouse, `surface-muted` | `casca.css:76-80`, `Casca.jsx:149` |
| Tablet (`.tela.dtab`) | vão `--space-2` (8), respiro da esquerda 8 | `casca.css:69` |
| Celular (`.tela.dmob`) | vão 8, respiro `--space-1` (4) à esquerda e `--space-3` (12) à direita; o nome em `--text-titulo-secao` (600, 16/24) e com a sobra da linha (`flex: 1`); o espaço não divide com ele | `casca.css:69-75` |

A classe da faixa (`dtab`, `dmob`) vem da raiz da casca, que o `App` põe conforme a largura (`App.jsx:66`: `tela`, `tela dtab` de 768 a 1199, `tela dmob` abaixo de 768).

## Props

Da assinatura (`Casca.jsx:144`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `titulo` | texto | nenhum | o nome da tela, no `h2` |
| `children` | nós | nenhum | o que vem à direita, depois do espaço. Nenhuma tela usa |

A peça lê `faixa` e `setGavetaAberta` do estado global (`useGlobal`): fica dentro do `EstadoGlobal` (no pacote, `M2.Provedor`).

## Estados

| Parte | Estado | Como fica |
|---|---|---|
| Barra | computador (`desk`, a partir de 1200) | sem o menu; o nome começa a 20 da borda |
| Barra | tablet e celular | o menu antes do nome |
| Nome | longo demais | corta com reticências; no celular, ele leva a sobra da linha antes de cortar |
| Menu | repouso | transparente, ícone `foreground` |
| Menu | mouse em cima (só com `hover: hover`) | fundo `surface-muted` (`casca.css:80`) |
| Menu | foco do teclado | o anel global `--focus-ring` com `--focus-offset` (`app.css:14`) |

A topbar não tem estado de carregando nem de erro: o nome da tela é fixo.

## Teclado e leitor de tela

- `header` com o nome num `h2`.
- O menu é um botão com `aria-label="Abrir menu"`; Enter e Espaço abrem a gaveta. O botão não diz `aria-expanded` e não leva o foco pra dentro da gaveta (o guia `Gaveta`).

## Toque

- O menu já tem os 44 do alvo de toque (`--touch`), sem pseudo-elemento.
- Não depende de hover.

## Movimento

- A barra não se move. O fundo do menu troca de cor com o mouse sem transição declarada (o `.topo-menu` não está na lista de transições de `app.css:54`).
- A gaveta que o menu abre vem da borda da esquerda em `--dur-slow` (220) (o guia `Gaveta`).

## Texto

- O nome da tela, igual ao do item da sidebar, com maiúscula só na primeira letra: `Áreas`, `Rotas`, `Programação do dia`, `Parâmetros`, `Ao vivo`, `Replay`, `Controle de passagem`, `Gestão de viagens`, `Violações e ocorrências`, `Registros de áreas`, `Indicadores operacionais`, `Relatórios`, `Log`.
- Sem a UC, sem a data, sem contagem: o recorte fica na barra de baixo.
- O botão: `Abrir menu`.

## Faça e não faça

- Faça: um `Topo` por tela, a primeira peça da área de conteúdo.
- Faça: use o nome do registro das telas (`registro.js`), nunca um apelido.
- Não faça: filtro, UC ou botão de ação na topbar (C-144).
- Não faça: mostrar o menu no computador: lá a sidebar é fixa.

## De onde vem

- `src/casca/Casca.jsx:144-156`.
- CSS: `src/casca/casca.css:62-80`.
- Uso: as 13 telas (`T01.jsx:320`, `T08.jsx:353`, `T09.jsx:345`, e as outras); a topbar de voltar em `T08.jsx:88-95`.
- Decisões: C-25 (a sidebar na gaveta, pelo menu antes do nome), C-69 (a casca em uso), C-144 (a UC fora da topbar); folhas 04 e 05.
