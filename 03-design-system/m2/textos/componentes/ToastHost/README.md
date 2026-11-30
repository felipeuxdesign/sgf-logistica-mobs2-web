O toast: o aviso de 360 no canto de baixo à direita que confirma a ação que deu certo, com o título, o detalhe, o `Desfazer` quando a ação se desfaz fácil e o X; some em 4 s, e o de erro fica até fechar.

`ToastHost` é o export padrão de `06-prototipo/app/src/ds/Toast.jsx` (linhas 48 a 63), com cada aviso em `UmToast` (linhas 11 a 46). Quem pede o toast é o estado global: `toast()`, `fechaToast()` e `removeToast()` em `src/estado/global.jsx` (linhas 31 a 38). O CSS: `src/ds/pecas.css` (linhas 310 a 315), `src/ds/extras.css` (linhas 116 a 119) e `src/ds/app.css` (linhas 81 a 87). No pacote: `M2.ToastHost` e `M2.useGlobal().toast` (o `M2.Provedor` já monta o anfitrião).

## Quando usar

- **A ação deu certo** e a tela de trás já mostra o resultado: salvar, criar, publicar, baixar, excluir, inativar, ativar. `Rota salva`, `Dia publicado`, `Log de alterações baixado`.
- **A ação deu certo e mudou algo que a pessoa precisa notar**: o de informação (`info: true`): `Área inativada`, `R-031 cancelada`.
- **A ação se desfaz fácil**: o toast leva o `Desfazer` (`Lista excluída`, `Local excluído`, `Área ativada`, `Rota inativada`). A inativação da área passa antes pela confirmação (`Inativar a área A-01?`) e o toast ainda traz o `Desfazer` (`T01-areas/T01.jsx:154-161`).
- **O navegador não conseguiu** (o download bloqueado): o de erro (`erro: true`), que fica até fechar (C-54).

## Quando não usar

- **Erro do servidor numa ação**: é o aviso no lugar onde a ação aconteceu (`.bn.dst` dentro do modal, com `role="alert"`), nunca toast (C-54; `T12-relatorios/Exportar.jsx:255-260`).
- **Filtro, busca, ordem, troca de aba ou de página**: a tela já mostra a mudança.
- **Sem dado, sem resultado, sem acesso**: é o `Estado`, no lugar do conteúdo.
- **Informação que precisa ficar**: é o aviso `.bn` na tela.
- **Cancelar uma geração** ou **editar um local salvo**: voltam sem toast (`T12-relatorios/Exportar.jsx:168-169`; `09-interacao/decisoes.md:132`).

## Como pedir

O `ToastHost` é montado uma vez, na raiz, dentro do `EstadoGlobal` (`App.jsx`; no pacote, o `M2.Provedor`). A tela pede pelo estado global:

```js
const { toast } = useGlobal();
toast({ titulo: 'Rota salva', texto: 'R-014 · BH Sul · carteira A' });
toast({ titulo: 'Área inativada', texto: `${a.codigo} · ${a.nome}`, info: true, desfazer: () => trocaStatus(a.codigo, antes) });
```

(`T02-rotas/T02.jsx:245`, `T01-areas/T01.jsx:160`)

### A chamada `toast(t)`

| Campo | Tipo | Padrão | O que faz |
|---|---|---|---|
| `titulo` | texto | nenhum (sempre passe) | a linha de cima, em 600 |
| `texto` | texto | nenhum | a linha de baixo, em `--muted-foreground`: qual, ou a consequência |
| `info` | booleano | `false` | o de informação: ícone `Info` em `--info` |
| `erro` | booleano | `false` | o de erro: ícone `CircleAlert` em `--destructive`, `role="alert"`, não sai sozinho; a caixa ganha a classe `.er`, que não tem estilo no CSS (a caixa é igual à dos outros) |
| `desfazer` | função | nenhuma | mostra o `Desfazer`; o clique chama a função e fecha o toast |

- Sem `info` e sem `erro`, é o de sucesso: `CircleCheck` em `--success` (`Toast.jsx:31`, `36`).
- `toast()` devolve o número do aviso (`global.jsx:31-36`). `fechaToast(id)` começa a saída; `removeToast(id)` tira da pilha quando a saída acaba (o `UmToast` chama sozinho).
- O toast não tem outra ação além do `Desfazer`.

### O `ToastHost`

`export default function ToastHost()` não tem props: lê os `toasts` do estado global e pinta a pilha num portal em `#tela` (ou `#app`, sem ele) (`Toast.jsx:48-62`).

## Anatomia

```html
<div class="toast-pilha" aria-label="Avisos">
  <div class="toast-lugar" style="transform: translateY(-…px)">
    <div class="ts cam-toast" role="status" aria-live="polite" data-estado="aberto">
      <svg class="i16" style="color: var(--info)">…</svg>
      <div class="bc">
        <b>Área inativada</b>
        <span>A-01 · Hipercentro BH</span>
        <button type="button" class="lk">Desfazer</button>
      </div>
      <button type="button" class="bt g io sm" aria-label="Fechar o aviso"><svg class="i16">×</svg></button>
    </div>
  </div>
</div>
```

| Parte | Valor | De onde |
|---|---|---|
| Pilha `.toast-pilha` | fixa, a `--space-6` (24) da direita e de baixo, 360 de largura, altura 0, `z-index: 300` | `extras.css:118` |
| Lugar `.toast-lugar` | absoluto no pé da pilha, com a largura dela; o deslocamento de quem está em cima vai no `transform` | `extras.css:119-120`; `Toast.jsx:33` |
| Caixa `.ts` | flex, vão `var(--space-3)` (12), começa no alto; respiro 12 em cima e embaixo, 8 à direita, 16 à esquerda; fundo `--surface-muted`, borda 1 `--border-strong`, `--radius-md` (8), sombra `--shadow-md` | `pecas.css:310` |
| Ícone | 16, descido 2 pra alinhar com o título; `--success`, `--info` ou `--destructive` | `pecas.css:311`; `Toast.jsx:36` |
| Corpo `.bc` | coluna, vão 2, 13 px sobre 20; o título `b` em 600, o texto `span` em `--muted-foreground` | `pecas.css:312-314` |
| `Desfazer` `.lk` | o link: o `<button>` sem fundo, borda nem respiro; 13/20 peso 500, `--primary`, sublinhado a 3 com `--link-underline`; 4 acima (`margin-top: var(--space-1)`), à esquerda | `pecas.css:133`, `134`, `315` |
| Fechar | o fantasma pequeno só de ícone (`.bt.g.io.sm`, 28 × 28), o `X` | `Toast.jsx:42` |

## Os estados

| Estado | O que acontece | De onde |
|---|---|---|
| Entrando | **aparece já aberto, sem animar**: o `UmToast` nasce com `usePresenca(true)`, que monta direto em `data-estado="aberto"` (`presenca.js:25-32`), e a transição de `app.css:83-84` não roda (medido: opacidade 1 e `transform: none` desde o primeiro quadro) | `Toast.jsx:13`; `presenca.js` |
| Aberto | opacidade 1, no lugar; conta `--dur-toast` (4000 ms) e fecha sozinho | `app.css:84`; `Toast.jsx:18-21` |
| Mouse em cima | **o tempo para**; quando o mouse sai, conta o que faltava | `Toast.jsx:23-26` |
| Saindo | `data-estado="saindo"`: apaga no lugar em `--dur-fast`, sem pegar clique, e sai da pilha quando a transição acaba | `app.css:85`; `Toast.jsx:29` |
| Erro | não conta tempo: fica até o X | `Toast.jsx:18` |
| Desfazer | chama a função e fecha | `Toast.jsx:40` |
| X | fecha na hora (começa a saída) | `Toast.jsx:42` |

### A pilha

- **O mais novo fica embaixo**; os de cima sobem a altura dos de baixo mais 8 (`Toast.jsx:52-56`), e essa subida anda em `--dur-base` (`app.css:87`).
- Não há limite de quantos: cada um sai no seu tempo.

## Teclado e leitor de tela

- Sucesso e informação são `role="status"` com `aria-live="polite"`: o leitor lê o título e o texto sem interromper. O erro é `role="alert"` com `aria-live="assertive"` (`Toast.jsx:35`).
- A pilha tem o nome `Avisos` (`Toast.jsx:58`).
- O X tem o nome `Fechar o aviso`. O `Desfazer` e o X são botões: Tab chega neles, Enter e Espaço acionam.
- O toast não leva o foco: quem age continua onde estava.
- O tempo só para com o mouse; o foco do teclado dentro do toast não para a conta.

## Toque e celular

- **No celular** (abaixo de 768), a pilha vai de 15 a 15 das bordas dos lados e a `--space-4` (16) de baixo, com a largura da tela (`extras.css:121`).
- Com `pointer: coarse`, o X cresce pra 46 de alvo e o `Desfazer` ganha 14 em cima e embaixo, sem mudar o desenho (`extras.css:241` e `243`; o `Desfazer`, `254`).
- No toque não há mouse em cima: o toast some nos 4 s.
- O texto do toast pode encurtar no celular: `Favorito salvo` sem `Fica no fim do painel.` (`T07-controle-de-passagem/T07.jsx:357-358`); `Reenvio na fila` sem `, com o escopo da assinatura` (`T04-parametros/T04.jsx:331-334`).

## Movimento

- **Entra** no lugar, sem animar. O CSS prevê subir 8 (`--space-2`) e aparecer em `--dur-base` (180) com `--ease` (`app.css:82-84`; M4), e o comentário do `Toast.jsx:1` diz o mesmo, mas o toast monta já em `aberto` (`usePresenca(!t.saindo)`, `Toast.jsx:13`), então essa entrada não acontece. Quem construir de novo e quiser a entrada da folha: monte o toast em `fechado` e abra no quadro seguinte, como a dica faz (`Dica.jsx:44`).
- **Sai** só apagando, sem deslocar, em `--dur-fast` (120), mais rápido do que entrou (M3; `app.css:85`).
- **Os de cima sobem** em `--dur-base` quando entra outro (`app.css:87`).
- **Reduzir movimento**: `--dur-fast` e `--dur-base` vão a 0 e tudo troca no lugar; os 4 s do `--dur-toast` continuam, porque são tempo de leitura (`tokens.css:271`; M9).
- Abrir e fechar rápido nunca deixa o toast no meio: a presença volta de onde está (M8; `ds/presenca.js`).

## O texto

- **O título é o objeto e o particípio**, sem ponto final: `Rota salva`, `Área inativada`, `Dia publicado`, `Lista excluída`, `Favorito salvo`. No download, o nome do relatório com `baixado`, concordando: `Quilometragem baixada`, `Eventos de condução baixados`, `Log de alterações baixado`.
- **O texto diz qual, ou a consequência**, pra conferir sem abrir nada: o código e o nome (`A-01 · Hipercentro BH`, `R-014 · BH Sul · carteira A`), o recorte e o formato (`16/09 a 17/09/2026 · Excel`), ou uma frase com ponto final (`A grade foi pros aparelhos dos funcionários.`, `24 entregas fecharam como não entregue. Ficou no Log.`).
- O separador é ` · `. Os números e as datas saem dos formatos.
- O único link é `Desfazer`. O nome do X é `Fechar o aviso`.

### Os toasts do sistema

| Título | Texto | Tipo | Desfazer | Fonte |
|---|---|---|---|---|
| `Área salva` | `A-01 · Hipercentro BH` (editada) ou só o nome (nova) | sucesso | não | `T01-areas/T01.jsx:339-340` |
| `Forma salva` | o código, o nome e `versão` com o número | sucesso | não | `T01.jsx:201` |
| `Área inativada` | o código e o nome | info | sim | `T01.jsx:160` |
| `Área ativada` | o código e o nome | sucesso | sim | `T01.jsx:165` |
| `Lote adicionado` | os códigos, separados por vírgula | sucesso | não | `T01.jsx:348` |
| `Rota salva` | `R-014 · BH Sul · carteira A` (editada) ou só o nome (nova) | sucesso | não | `T02-rotas/T02.jsx:245-247` |
| `Rota inativada`, `Rota ativada` | o código e o nome | sucesso | sim | `T02.jsx:232-235` |
| `Dia publicado` | `A grade foi pros aparelhos dos funcionários.` | sucesso | não | `T03-programacao-do-dia/T03.jsx:180` |
| `Lista excluída`, `Assinatura excluída` | o nome da lista, o nome do relatório | sucesso | sim | `T04-parametros/T04.jsx:245-250` |
| `Reenvio na fila` | o relatório e `sai de novo em alguns minutos, com o escopo da assinatura.` | sucesso | não | `T04.jsx:331-334` |
| `Local excluído` | o nome do local | sucesso | sim | `T07-controle-de-passagem/LocaisSalvos.jsx:190` |
| `Favorito salvo` | o nome e `, com raio de` e o raio, `. Fica no fim do painel.` | sucesso | não | `T07.jsx:201`, `213`, `357-358` |
| `Favorito excluído` | o nome e o raio | sucesso | sim | `T07.jsx:219` |
| a rota e `cancelada` | `24 entregas fecharam como não entregue. Ficou no Log.` (a conta do caso) | info | não | `T08-gestao-de-viagens/T08.jsx:252-258`; o mesmo toast nasce com a referência do cancelamento, `T08.jsx:179-186` |
| o relatório e `baixado` | o período, os recortes e o formato, com ` · ` | sucesso | não | `T12-relatorios/Exportar.jsx:63-70`, `166`; também com a referência, `T12-relatorios/T12.jsx:88` |
| `Eventos de condução baixados` | o período, a UO quando tem, o formato | sucesso | não | `T11-indicadores-operacionais/ExportarEventos.jsx:52` |
| `Log de alterações baixado` | `16/09 a 17/09/2026 · Excel` | sucesso | não | `T13-log/ExportarLog.jsx:40` |

Nenhuma tela chama o toast de erro. O do download bloqueado está escrito na ficha: `Arquivo não baixou`, com `Baixar de novo`, e não acontece no protótipo porque o download é a amostra (`09-interacao/telas/T12.md`, linha 61; P-07). A peça não tem a ação `Baixar de novo`: só o `Desfazer`.

## Faça e não faça

**Faça**

- Confirme toda ação que salva, cria, publica, baixa ou exclui, com o título curto e o detalhe que diz qual.
- Dê o `Desfazer` a toda ação reversível que não pediu confirmação.
- Use `info` quando a ação mudou algo que a pessoa precisa notar.
- Deixe a tela de trás já mostrando o resultado quando o toast entra.

**Não faça**

- Não use toast pra erro do servidor (C-54) nem pra filtro, busca ou ordem.
- Não ponha mais de uma ação no toast.
- Não escreva ponto final no título.
- Não monte outro `ToastHost`: é um só, na raiz.
- Não fale tecnologia no texto (servidor, API, rede).

## De onde vem

- Código: `06-prototipo/app/src/ds/Toast.jsx`, linhas 1 a 63; `src/estado/global.jsx`, linhas 25 e 31 a 38; `src/ds/presenca.js` (a entrada e a saída).
- CSS: `src/ds/pecas.css:133-134`, `310-315`; `src/ds/extras.css:118-121`, `239`, `241`, `252`; `src/ds/app.css:81-87`; `03-design-system/tokens.css:167` (`--dur-toast`).
- Leis e decisões: M3, M4, M8, M9 (`movimento.md`, Camadas, Toast); P7; C-54 (o erro do servidor é aviso no lugar; o toast de erro é só do navegador).
