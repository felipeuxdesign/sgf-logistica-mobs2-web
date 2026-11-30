A pergunta que protege o trabalho: um `Modal` `sm` de 440 que abre por cima da edição quando a pessoa tenta sair com alteração, com `Continuar editando` (com o foco) e `Sair sem salvar` (destrutivo), sem X; o Esc é o continuar.

`SairSemSalvar` mora em `06-prototipo/app/src/ds/Camadas.jsx`, linha 166. É um `Modal` pronto (linhas 167-177): a tela não monta a pergunta à mão, só decide quando abrir e o que fazer em cada resposta (decisão C-53).

## Quando usar

Quando há alteração não salva e a pessoa sai por qualquer caminho:

- pelo `Cancelar` do rodapé, pelo X ou pelo Esc de um modal de formulário (`ModalDeFormulario`, `src/telas/T04-parametros/modais.jsx:48-60`; `Corrigir km realizado`, `Justificar não-entrega` e `Cancelar viagem`, `src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx:56-59`);
- de um assistente (`Nova área` e o editar, `src/telas/T01-areas/pecas/Assistente.jsx:163`, `:235`; `Nova rota`, `src/telas/T02-rotas/Assistente.jsx:329`, `:463`; `Nova escala avulsa`, `src/telas/T03-programacao-do-dia/ModalAvulsa.jsx:50`, `:99`; a escala, `ModalEscala.jsx:182`, `:117`; `Importar programação`, só na validação e com a planilha escolhida, `ModalImportar.jsx:159`, `:192`);
- do detalhe do alerta e do tratamento em lote da T09 (`src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:188`, `src/telas/T09-violacoes-e-ocorrencias/Lote.jsx:75`);
- da edição da forma no mapa, ao trocar de área ou sair dela (`terminarEdicao`, `src/telas/T01-areas/T01.jsx:188`, `:331`);
- da validação da importação de locais salvos (`src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:336`, `:381`): aqui o `Sair sem salvar` não fecha tudo, volta pra lista dos locais e descarta a planilha.

Só esses caminhos perguntam. A casca (a sidebar e a topbar) não usa a peça, e não há aviso do navegador ao fechar a aba (`beforeunload`) em `src`: enquanto um modal está aberto, o véu cobre a casca; fora dele, só a edição da forma da T01 pergunta, ao abrir outra área ou no Esc (`src/telas/T01-areas/T01.jsx:188-191`, `:212`, `:312`).

## Quando não usar

- **Sem alteração**: fecha direto, sem perguntar (`if (sujo) setPerguntando(true); else aoFechar();`).
- **Em filtro, busca e consulta**: não perguntam (C-53).
- **Enquanto salva**: o assistente da área não pergunta com `salvando` (`if (salvando) return;`, `src/telas/T01-areas/pecas/Assistente.jsx:163`), e a escala avulsa não pergunta com `criando` (`src/telas/T03-programacao-do-dia/ModalAvulsa.jsx:50`).
- **Pra confirmar uma ação destrutiva sobre um registro** (inativar, cancelar viagem): é o `Modal` `sm` próprio da ação, com o texto dela.

## Anatomia

É a anatomia do `Modal` `sm`:

| Parte | O que é | Fonte |
|---|---|---|
| Caixa | `.md.md-sm.cam-modal`, 440 px, `role="dialog"`, `aria-label="Sair sem salvar?"` | `src/ds/Camadas.jsx:168` |
| Cabeçalho | o título `Sair sem salvar?`, sem subtítulo e sem X (`semX`) | `:168` |
| Corpo | `p.md-texto` com o `texto` (14/22, `--muted-foreground`) | `:176` |
| Rodapé | `span.sp`, `Continuar editando` (`.bt.s`, `data-foco-inicial`) e `Sair sem salvar` (`.bt.dg`) | `:169-175` |

## Props

Da assinatura (`src/ds/Camadas.jsx:166`):

| Prop | Tipo | Padrão | O que faz |
|---|---|---|---|
| `aberto` | booleano | | abre a pergunta |
| `aoContinuar` | função | | o `Continuar editando` e o Esc; feche só a pergunta e deixe a edição como estava |
| `aoSair` | função | | o `Sair sem salvar`; feche a pergunta e a edição, perdendo o que mudou |
| `texto` | texto | `'O que você mudou ainda não foi salvo. Se sair agora, a mudança se perde.'` | o corpo; passe o texto da tela quando ela diz o que se perde |

Como a tela liga (`src/telas/T04-parametros/modais.jsx:48-60`):

```jsx
const [perguntando, setPerguntando] = useState(false);
useEffect(() => { if (!aberto) setPerguntando(false); }, [aberto]);
const tenta = () => { if (sujo) setPerguntando(true); else aoFechar(); };
return (
  <>
    <Modal aberto={aberto} aoFechar={tenta} … rodape={rodape(tenta)}>…</Modal>
    <SairSemSalvar aberto={aberto && perguntando}
      aoContinuar={() => setPerguntando(false)}
      aoSair={() => { setPerguntando(false); aoFechar(); }} />
  </>
);
```

- O X, o Esc e o `Cancelar` do modal de trás chamam a mesma `tenta`.
- `sujo` compara o formulário com o que ele era ao abrir (`JSON.stringify(v) !== base.current`, `modais.jsx:44`). Voltar ao valor de antes deixa de ser alteração.
- A pergunta fica em cima porque monta por último: cada camada vai por portal pro fim do `#tela` quando abre, as duas raízes são `z-index: 100`, e a que entrou depois no DOM fica em cima, com o véu dela escurecendo a edição. No código, o `SairSemSalvar` vem sempre escrito depois do modal da edição.
- Quando a saída tem um destino (trocar de área, ir pra outra tela), a tela guarda o destino e o chama no `aoSair`: `setSair(() => aoFechar)` e `aoSair={() => { const fn = sair; setSair(null); fn?.(); }}` (`src/telas/T01-areas/pecas/Assistente.jsx:163`, `:235-236`).

## Estados

| Estado | O que acontece |
|---|---|
| Fechado | a edição está à vista; nada montado |
| Aberto | a pergunta por cima da edição, com o véu dela; a edição de trás não se move; o foco no `Continuar editando` |
| Continuar | a pergunta apaga (`--dur-base`) e o foco volta pra quem abriu (o X, o `Cancelar` ou o campo); nada da edição mudou |
| Sair | a pergunta e a edição fecham juntas (na importação de locais salvos, a edição volta pra lista); o foco volta pro que abriu a edição |

## O teclado e o leitor de tela

| Tecla | O que faz |
|---|---|
| Enter, Espaço | com o foco que abre no `Continuar editando`, continua: um Enter sem pensar não perde nada |
| Tab, Shift + Tab | anda entre `Continuar editando` e `Sair sem salvar`, dando a volta |
| Esc | `aoContinuar` (o `aoFechar` do modal é o `aoContinuar`, linha 168), e só a pergunta fecha, porque ela está no topo da pilha |

- O clique no véu não faz nada (o `Modal` só fecha no véu com `fechaNoVeu`).
- `role="dialog"`, `aria-modal="true"`, `aria-label="Sair sem salvar?"`.

## O toque e o celular

Abaixo de 768, como todo `Modal`, a pergunta vira tela cheia (`.fs`): o título com a linha embaixo, o texto, e os dois botões dividindo a linha do rodapé por igual, com 40 de altura (`src/ds/pecas.css:753-763`).

## O movimento

O do `Modal` (`src/ds/app.css:90-97`): o véu e a caixa entram juntos, a caixa subindo 8, em `--dur-slow` (220 ms); saem só apagando em `--dur-base` (180 ms). O modal da edição, atrás, não se move (`movimento.md`, Modal sobre modal).

## O texto

O título é sempre `Sair sem salvar?`. Os botões são sempre `Continuar editando` e `Sair sem salvar`. O corpo segue o molde "o que ainda não foi salvo. Se sair agora, o que se perde.":

| Onde | Texto | Fonte |
|---|---|---|
| Padrão (Editar área, Editar a forma, Parâmetros, Nova rota, Programação do dia, Gestão de viagens, Violações) | `O que você mudou ainda não foi salvo. Se sair agora, a mudança se perde.` | `src/ds/Camadas.jsx:166` |
| Nova área com nome | `A área Entorno da Savassi ainda não foi salva. Se sair agora, o desenho e as regras se perdem.` (o nome é o digitado) | `src/telas/T01-areas/pecas/Assistente.jsx:222` |
| Nova área sem nome | `A área ainda não foi salva. Se sair agora, o desenho e as regras se perdem.` | `:222` |
| Importar locais salvos | `A planilha escolhida ainda não foi importada. Se sair agora, ela se perde.` | `src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:381` |

## O que fazer e o que não fazer

| Faça | Não faça |
|---|---|
| Pergunte só com alteração | Perguntar a quem só olhou |
| Passe o X, o Esc e o `Cancelar` pela mesma função | Um caminho de saída que não pergunta |
| Deixe o foco no `Continuar editando` (já vem com `data-foco-inicial`) | Foco no `Sair sem salvar` |
| Escreva o `SairSemSalvar` logo depois do modal da edição, na mesma tela | Fechar a edição antes de perguntar |
| Diga o que se perde, com o nome quando há | `Tem certeza?` |
| Use a peça pronta | Montar outra pergunta com outros botões |

## De onde vem no código

- A peça: `06-prototipo/app/src/ds/Camadas.jsx:164-179`; o modal por baixo: `:91-120`; o foco e o Esc: `:13-67`.
- Os usos: `src/telas/T04-parametros/modais.jsx:48-60`, `src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx:56-60`, `:107`, `:169`, `:218`, `src/telas/T01-areas/pecas/Assistente.jsx:163`, `:222-236`, `src/telas/T01-areas/T01.jsx:188-191`, `:331-332`, `src/telas/T02-rotas/Assistente.jsx:463`, `src/telas/T03-programacao-do-dia/ModalAvulsa.jsx:99`, `ModalEscala.jsx:117`, `ModalImportar.jsx:192`, `src/telas/T09-violacoes-e-ocorrencias/Detalhe.jsx:188`, `src/telas/T09-violacoes-e-ocorrencias/Lote.jsx:75`, `src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:381`.
- O CSS: o do `Modal` (`src/ds/pecas.css:324-331`, `src/ds/extras.css:99-108`).
- As leis e decisões: C-53 (sair sem salvar; o código cobre os caminhos listados acima, não a sidebar, a troca de UC ou de empresa nem o fechar da aba), C-142 (o rodapé diz o que o modal faz), M3 (sai mais rápido do que entra); `09-interacao/controles.md` (Cancelar e o X: sem alteração, fecha; com alteração, abre o Sair sem salvar).
