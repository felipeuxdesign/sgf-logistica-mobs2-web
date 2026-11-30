# Interação

As regras que valem em toda tela, pra todo controle. As peças (`Ancorado`, `Modal`, `PainelLateral`, `FolhaDeBaixo`, `SairSemSalvar`, `useDica`, `usePresenca`) já fazem quase tudo isto sozinhas: use a peça e a regra vem junto. O que é de um controle só (o filtro, a paginação, a tabela, o mapa) está no guia da peça; aqui fica o comum.

## Tudo responde

- **Todo controle que aparece faz alguma coisa visível**: muda a tela, abre uma camada, ou explica por que está bloqueado. Nenhum controle morto. A conferência clica em todo elemento com cara de controle (botão, chip, campo, cabeçalho com seta, linha, ícone solto, link), nos três aparelhos, e o número de mortos tem de ser zero (`09-interacao/README.md`, A conferência).
- **O que não tem desenho aberto se monta com a peça que existe e o dado do mock.** Ache a peça (chip abre o popover, campo de escolha abre a lista, ⋯ abre o menu, data abre o calendário), ache o dado (as opções são os valores que a coluna ou o cadastro já mostram, com o mesmo texto), ache a consequência (as regras da tela e as leis). Nunca invente peça: use a mais próxima (`09-interacao/README.md`, A regra).
- **O que não é controle não finge ser.** Etiqueta, status, contador e o indicador `Atualiza a cada 30 s` não têm hover nem clique (`09-interacao/controles.md`); só abrem a dica quando a peça diz.

## O bloqueado explica

Lei P7: todo botão desligado diz o que falta pra liberar. O que nunca libera naquela tela não aparece nela.

- **O bloqueado continua focável.** Use `aria-disabled="true"` e a classe `.ds`, nunca o atributo `disabled` (que tira o foco e a dica). O clique é ignorado no `onClick` (`src/telas/T12-relatorios/pecas/Campos.jsx:311-312`).
- **A aparência:** `.bt.ds` é `--surface-muted` de fundo com o texto e o ícone em `--subtle-foreground`; o fantasma apagado (`.bt.g.ds`) fica sem fundo (`src/ds/pecas.css:119-121`). O cursor fica `default` (`src/ds/app.css:9`).
- **O porquê está em dois lugares:** na dica do próprio botão (`useDica(porque)`) e, nos rodapés de modal e assistente, escrito ao lado do botão, com o ícone `CircleAlert` de 14 em `--warning` e o texto 12 px em `--warning-fg` (`.blk`, `src/ds/pecas.css:316-317`). O botão aponta pro texto com `aria-describedby` (`src/telas/T12-relatorios/Exportar.jsx:251-252`).
- **Clicar no bloqueado é perguntar por quê.** Com mouse, o clique no apagado abre a dica na hora, sem espera, e ela fica (`src/ds/Dica.jsx:80-83`). No toque, o toque no apagado abre a dica, que fecha no toque seguinte em qualquer lugar (`src/ds/Dica.jsx:26-32`, `85-89`).
- **O que fica pra depois** (Satélite, Trânsito, o inglês e o espanhol do menu da conta) aparece desligado, com a dica `Disponível na próxima versão` (`src/mapa/ControlesDoMapa.jsx:13`, `src/casca/Casca.jsx:75-76`).
- **Só o primeiro problema vira o porquê**, na ordem dos campos (`src/telas/T12-relatorios/Exportar.jsx:37-60`). O texto diz o que fazer: `Escolha a unidade de controle primeiro`, `Marque ao menos um ativo`, `Preencha as datas e as horas` (ver `08-conteudo-e-formatos.md`, O erro diz o que fazer).
- **Nos modais de exceção da Gestão de viagens, clicar no principal bloqueado também acende o erro de cada campo que falta**, embaixo dele (`src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx:81`, `188`). No Exportar dos Relatórios, o erro do campo vazio só aparece depois que a pessoa passou por ele (`tocados`, `src/telas/T12-relatorios/Exportar.jsx:45-48`).

## O mesmo objeto é a mesma peça

O veículo, a parada, o cartão no mapa, a rodela do posicionamento e a UO aparecem iguais, com o mesmo dado, em toda tela.

- **O cartão da parada** é o mesmo `CartaoNoMapa` no Replay, na Gestão de viagens e no Ao vivo: 288 de largura, o cabeçalho de 40 com o X e a seta pro ponto (`09-interacao/decisoes.md:286`).
- **O mesmo objeto, o mesmo comportamento:** o Esc fecha o card da passagem como fecha os cartões do Replay, da Gestão de viagens e do Ao vivo, um por vez (`09-interacao/decisoes.md:289`).
- **O mesmo dado, o mesmo texto:** a pessoa, o ativo, a UO, a data e a duração saem sempre da mesma função de `src/dados/formatos.js`.
- **O mesmo filtro nos dois lugares:** o recorte com valor no Mais filtros e na folha de Filtros do celular tem a cara do chip com valor da barra (`src/ds/extras.css:40-47`).
- Antes de criar uma peça pra um objeto, procure onde ele já aparece e use a mesma.

## Hover só onde há mouse

- **Todo hover está dentro de `@media (hover: hover)`** (`src/ds/pecas.css:802-841`, `src/ds/extras.css`, `src/casca/casca.css:25` e o CSS de cada tela). No toque, nenhum estado fica preso pintado depois do dedo sair. Fora do `@media` só ficam o `a:hover` do link (`src/ds/pecas.css:7`, ver Divergências), o polegar da barra de rolagem (`src/ds/app.css:45`) e as regras que só seguram a aparência da caixa marcada e da apagada com o mouse em cima (`src/ds/extras.css:306-308`).
- **A dica só abre pelo mouse onde há hover de verdade:** `useDica` só liga o `onMouseEnter` com `matchMedia('(hover: hover)')` (`src/ds/Dica.jsx:72-76`).
- **Nada depende do hover pra existir.** O que o hover mostra está em outro lugar no toque: o nome inteiro da sigla no título da lista e nas frases (P14), o texto cortado num toque (`TextoCortado`), o porquê do bloqueado num toque (P7). Nunca esconda uma ação atrás do hover num aparelho de toque (`CLAUDE.md`, O que nunca fazer).
- **A pressão responde em todo aparelho:** o botão pressionado troca a cor (`.bt.p` vai pra `--primary-active`, `.bt.dg` pra `--destructive-active`, `.bt.s` pra `--surface-muted` com a borda `--border-strong`, `.bt.g` pra `--surface-muted` com o texto `--foreground`) e encolhe pra `--press-scale` (0.97) (`src/ds/pecas.css:808-814`); a troca anda em `--dur-fast` com `--ease` (`src/ds/app.css:56-58`). O apagado não reage (`:active:not([aria-disabled="true"])`). O campo em foco não espera: a borda e o anel do foco entram sem transição (`src/ds/app.css:61`).

## A entrada da vez: teclado ou ponteiro

O sistema sabe se a última entrada foi o teclado ou o ponteiro e mostra o cursor de cada um só quando é a vez dele.

- **`data-entrada` no `<html>`** vale `teclado` depois de qualquer tecla (fora Shift, Control, Alt e Meta sozinhas) e `ponteiro` depois de `pointerdown` ou `pointermove`. Começa em `ponteiro` (`src/ds/entrada.js:5-12`).
- **O anel do foco é só do teclado:** `:focus-visible` com `--focus-ring` (2px sólido em `--primary`) e `--focus-offset` (2px); o foco do mouse fica sem anel (`src/ds/app.css:13-15`).
- **O cursor do teclado nas listas** (o `.hv` das listas que andam com `aria-activedescendant`, sem tirar o foco do campo) só pinta com `[data-entrada="teclado"]` (`src/ds/pecas.css:181-183`). Aberta com o mouse, a lista mostra só o escolhido (`--primary-soft`) e o hover de verdade (P16).
- **Ao abrir uma camada:** pelo teclado, o foco entra no primeiro campo do corpo (o primeiro `input`, `textarea`, `select` ou botão não apagado dentro de `.mdb` ou `.shb`), com o anel; pelo mouse, pelo toque ou pelo endereço, a caixa recebe o foco (`tabindex="-1"`), sem anel, e o primeiro Tab entra no primeiro campo (`src/ds/Camadas.jsx:15-21`, `48-57`). "Pelo teclado" é a última tecla antes de abrir, sem Ctrl, Cmd nem Alt; qualquer `pointerdown` desfaz. Quem marca `data-foco-inicial` num elemento recebe o foco em qualquer caso (o `Continuar editando` do `Sair sem salvar`, o `Cancelar` da confirmação de inativar a área).
- **Ao abrir uma camada ancorada**, numa lista o foco vai pra opção escolhida (ou a primeira não apagada), nunca pro campo de busca; digitar uma letra leva pra busca, já com a letra (`src/ds/Ancorado.jsx:71-84`, `src/ds/Lista.jsx:61-64`). Fora de lista, o foco vai pro primeiro `input`, opção, item de menu ou botão não apagado. Quem passa `focoInicial={false}` deixa o foco onde está.
- **A dica pelo teclado** abre na hora, sem espera, só quando o foco é `:focus-visible` (`src/ds/Dica.jsx:77`).

## O teclado

O teclado funciona em tudo, e a tela não ensina tecla (P15): nenhum rodapé, rótulo ou dica escreve "↑↓ navega" ou "Enter escolhe". A instrução fica no nome acessível, pro leitor de tela.

| Tecla | O que faz |
|---|---|
| Tab e Shift + Tab | percorrem tudo o que é tocável, na ordem da leitura; dentro de uma camada, dão a volta nela, do último pro primeiro e do primeiro pro último (`src/ds/Camadas.jsx:35-41`) |
| Enter e Espaço | acionam botão, chip, caixa, aba e linha; Enter na linha faz o mesmo que o clique |
| Setas na lista de escolha | ↓ e ↑ andam uma opção, sem dar a volta (param na primeira e na última); a lista rola o mínimo pra opção ficar à vista (`src/ds/Lista.jsx:43-50`, `71-72`) |
| Home e End na lista | vão pra primeira e pra última opção (`src/ds/Lista.jsx:73-74`) |
| Enter e Espaço na lista | escolhem a opção do cursor; o Espaço dentro da busca é espaço (`src/ds/Lista.jsx:75`). Na única, escolher fecha a lista; na múltipla, marca e fica aberta (`src/ds/Lista.jsx:52-58`) |
| Uma letra | na lista sem busca, pula pro próximo item que começa com ela, dando a volta; na lista com busca, vai pra busca com a letra (`src/ds/Lista.jsx:61-69`) |
| ← e → nas abas | andam pra aba vizinha e já trocam, dando a volta; Home e End vão pra primeira e pra última. Só a aba ativa entra no Tab (`tabIndex` 0, as outras −1) (`src/ds/Abas.jsx:38-48`, `57`) |
| Setas, Home, End e Enter no campo de hora | ← e → (e o Tab entre as partes) trocam entre a hora e os minutos; ↑ e ↓ somam e tiram um; Home vai pra hora e End pros minutos; Enter confirma (`src/ds/Campos.jsx:194-201`) |
| Setas, + e − no mapa em foco | as setas movem a vista 64 px da tela, em `--dur-fast`; `+` (ou `=`) e `-` (ou `_`) sobem e descem um degrau do zoom (`src/mapa/Mapa.jsx:225-231`) |
| Esc | fecha a camada de cima (ver O Esc) |
| Delete e Backspace no desenho da área | tiram o canto marcado; sem canto marcado, desfazem um passo (`src/telas/T01-areas/T01.jsx:213-217`) |
| Ctrl + Z ou Cmd + Z | desfaz um passo no desenho da área (`src/telas/T01-areas/T01.jsx:211`) |

O calendário do Exportar dos Relatórios anda nos dias com as setas (← → um dia, ↑ ↓ uma semana), Page Up e Page Down mudam o mês, Home e End vão pro começo e pro fim da semana; só o dia do cursor entra no Tab (`src/telas/T12-relatorios/pecas/Calendario.jsx:1-4`, `47-49`, `73`). O calendário comum (`src/ds/Calendario.jsx`) é uma grade de botões de dia: anda com o Tab e escolhe com Enter ou Espaço.

Nos campos e nas telas que andam com o teclado de outro jeito (o menu ⋯ com ↑ e ↓, a sequência da rota, os cantos do desenho), a regra está no guia da peça ou na seção da tela; o comum é: as setas andam, Enter e Espaço acionam, Esc devolve.

## O clique fora

- **Popover, menu, lista de escolha, calendário e Mais filtros** (tudo o que usa `Ancorado`) fecham no `pointerdown` fora deles e fora do gatilho (`src/ds/Ancorado.jsx:58-69`). O clique no gatilho não conta como fora: o próprio gatilho alterna, e clicar nele de novo fecha (o chip, `src/ds/Filtros.jsx:82`).
- **O véu do modal de formulário não fecha.** O `Modal` tem `fechaNoVeu = false` por padrão (`src/ds/Camadas.jsx:91`, `101`): um clique perdido não desfaz o que foi preenchido. Fecham pelo X, pelo Esc ou pelo botão.
- **O véu do painel lateral, da folha de baixo do celular e da gaveta do menu fecha** (`src/ds/Camadas.jsx:131`, `146`; `src/casca/Casca.jsx:133`).
- **A dica aberta pelo toque** fecha no toque seguinte, em qualquer lugar (`src/ds/Dica.jsx:30-31`).
- **No mapa**, clicar no mapa vazio solta o cartão do veículo e desmarca a área (`09-interacao/mapa.md`, O que se clica no mapa).

## O Esc

- **Fecha a camada de cima, uma por vez.** As camadas que cobrem (modal, painel, folha) ficam numa pilha, e só a do topo ouve o Esc (`src/ds/Camadas.jsx:13`, `32-34`). A camada ancorada ouve o Esc na fase de captura e para a propagação, então a lista aberta dentro de um modal fecha antes do modal (`src/ds/Ancorado.jsx:61`, `66`).
- **Depois do Esc numa camada ancorada, o foco volta pro gatilho** (`src/ds/Ancorado.jsx:61`). Ao fechar um modal, painel ou folha, o foco volta pra quem abriu, na hora, sem esperar a saída (`src/ds/Camadas.jsx:63-64`).
- **Num modal, o Esc é o X:** chama o mesmo `aoFechar` (com `'esc'`); com alteração, abre o `Sair sem salvar` (ver abaixo). Na confirmação sem X, o Esc é o `Cancelar` (`src/telas/T01-areas/pecas/MenuDaArea.jsx:41-44`). No `Sair sem salvar`, o Esc é o `Continuar editando` (`src/ds/Camadas.jsx:168`).
- **Nos campos e na tela:**

| Onde | O Esc |
|---|---|
| Busca da barra | limpa o texto (`src/ds/Filtros.jsx:336`) |
| Busca do painel do Ao vivo e a dos ativos na Nova área | com texto, limpa e para ali (não fecha mais nada); vazia, deixa o Esc seguir (`src/telas/T05-ao-vivo/Painel.jsx:35`, `src/telas/T01-areas/pecas/Passo2.jsx:112`) |
| Campo de hora com o valor mudado | volta pra hora de antes (`src/ds/Campos.jsx:202`) |
| Cartão no mapa | com o foco dentro dele, fecha o cartão e para ali (`src/mapa/CartaoNoMapa.jsx:91`) |
| Gaveta do menu (tablet e celular) | fecha (`src/casca/Casca.jsx:127`) |
| Edição da forma da área | sai da edição; com mudança, abre o `Sair sem salvar` (`src/telas/T01-areas/T01.jsx:188-191`, `212`). Não age com um modal aberto nem com o foco num campo de texto (`src/telas/T01-areas/T01.jsx:208-210`) |
| Linha sendo arrastada na sequência da rota | devolve a linha ao lugar de antes, na fase de captura, antes do Esc do modal (`src/telas/T02-rotas/Sequencia.jsx:213-218`) |
| Replay | fecha o popup da rodela; sem popup, sai da tela cheia do mapa. Só age se ninguém antes tratou o Esc (`defaultPrevented`) (`src/telas/T06-replay/T06.jsx:432-440`) |
| Exportar gerando | interrompe a geração, sem baixar e sem toast (`src/telas/T12-relatorios/Exportar.jsx:168-169`) |

## A confirmação do destrutivo

A regra (`09-interacao/controles.md`, Formulário): **ação que desfaz trabalho pede confirmação no modal; a que se desfaz fácil só mostra o toast com o `Desfazer`.** A confirmação não tira o `Desfazer`: o `Inativar área` pergunta antes e ainda deixa voltar pelo toast.

| Ação | Como confirma | Fonte |
|---|---|---|
| Inativar área | modal `sm` de 440, sem X, título `Inativar a área A-01?`, o texto da consequência, `Cancelar` (secundário, com o foco) e `Inativar área` (`.bt.dg`); depois, o toast `Área inativada` com `Desfazer` | `src/telas/T01-areas/pecas/MenuDaArea.jsx:40-55` |
| Publicar o dia | modal de 440, sem X, título `Publicar a programação de 18/09?`, a conta de escalas e aparelhos, `Cancelar` e `Publicar o dia` (principal, carrega) | `src/telas/T03-programacao-do-dia/T03.jsx:515-534` |
| Cancelar viagem | modal `md` com o aviso `.bn.dst` `Não dá pra desfazer.`, a justificativa obrigatória, `Voltar` e `Cancelar viagem` (`.bt.dg`, carrega) | `src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx:195-218` |
| Ativar área, inativar e ativar rota, excluir lista, assinatura, local salvo e favorito | sem confirmação: a ação acontece e o toast traz o `Desfazer` | `src/telas/T01-areas/T01.jsx:165`, `src/telas/T02-rotas/T02.jsx:232-235`, `src/telas/T04-parametros/T04.jsx:245-250`, `src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:190`, `src/telas/T07-controle-de-passagem/T07.jsx:219` |

Na confirmação:

- O título é a pergunta com o objeto e o código; o corpo diz a consequência com o dado do caso (`.md-texto`).
- O botão seguro vem antes. Na confirmação destrutiva ele recebe o foco (`data-foco-inicial`), e um Enter distraído não destrói nada (`src/telas/T01-areas/pecas/MenuDaArea.jsx:48`); na de publicar o dia, sem marca, o foco vai pra caixa do modal.
- O destrutivo é `.bt.dg` e repete o verbo do título. O que não é destrutivo mas é definitivo (Publicar) usa o principal `.bt.p`.
- A confirmação não tem X (`semX`): decide-se nos botões.
- Trocar de forma no desenho da área (Polígono pra Raio, ou importar KML por cima) não abre modal: o alternador mostra `Trocar apaga o desenho` embaixo e o segundo clique troca, porque funciona no toque (`09-interacao/decisoes.md:211`).

## O sair sem salvar

A peça `SairSemSalvar` (`src/ds/Camadas.jsx:164-179`, C-53).

- **Quando aparece:** quando há alteração e a pessoa sai de um assistente, editor ou modal de formulário pelo X, pelo `Cancelar`, pelo `Voltar` ou pelo Esc. Sem alteração, fecha direto. Filtro, busca e consulta nunca perguntam.
- **O padrão no código:** guarde se o formulário foi mexido e troque o fechar por "pergunta ou fecha" (`useSairSemSalvar`, `src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx:56-61`): `tenta()` pergunta se mudou, senão fecha; `sai()` fecha a pergunta e o formulário; `continua()` só fecha a pergunta. "Mudou" é comparar o formulário com o que ele era ao abrir (`f.km !== base.km || f.just !== base.just`, `Excecao.jsx:77`).
- **A peça:** modal `sm` (440), título `Sair sem salvar?`, sem X; o texto padrão `O que você mudou ainda não foi salvo. Se sair agora, a mudança se perde.`; `Continuar editando` (secundário, com o foco) e `Sair sem salvar` (`.bt.dg`). O de trás não se move.
- **O texto diz o que se perde quando a tela sabe:** `A área Entorno da Savassi ainda não foi salva. Se sair agora, o desenho e as regras se perdem.` (com o nome escrito; sem nome, `A área ainda não foi salva. Se sair agora, o desenho e as regras se perdem.`; editando, o texto padrão) (`src/telas/T01-areas/pecas/Assistente.jsx:222`), `A planilha escolhida ainda não foi importada. Se sair agora, ela se perde.` (`src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:381`).
- **Onde existe:** os três modais de exceção da Gestão de viagens, os modais de formulário dos Parâmetros, a escala, a escala avulsa e o importar da Programação do dia, o tratar e o tratar em lote das Violações, o assistente das Rotas, o assistente e a edição da forma das Áreas, e o importar dos Locais salvos (`grep SairSemSalvar` em `src/telas`).
- **Props:** `aberto`, `aoContinuar` (fecha a pergunta e volta pro formulário), `aoSair` (fecha os dois), `texto` (opcional).

## O salvar e o cancelar

- **O botão carrega por um instante curto.** Ao clicar em Salvar, Criar, Publicar, Aplicar ou Exportar, o botão ganha `.ld` (cursor `progress`), o spinner `LoaderCircle` com `.spin` (uma volta em `--dur-spin`, 800 ms, linear), `aria-busy` e `aria-disabled`, e a largura não muda (`src/ds/pecas.css:122-126`). Duas formas:
  - **sem ícone** (`Salvar`, `Publicar o dia`, `Cancelar viagem`): `.ld.ctr`, o rótulo vai num `.lbl` que fica transparente e o spinner vai no meio (`src/telas/T08-gestao-de-viagens/pecas/Excecao.jsx:46-55`, `src/telas/T03-programacao-do-dia/ModalEscala.jsx:45-55`);
  - **com ícone** (`.lead`, o `Exportar` com `Download`): o spinner toma o lugar do ícone e o rótulo fica (`src/telas/T12-relatorios/pecas/Campos.jsx:305-309`, `ModalEscala.jsx:50`).
- **A espera é a de `esperaDeGerar`:** o maior entre `--dur-spin` e 400 ms, ou seja 800 ms (`src/simulacao/baixar.js:21`; a mesma conta em `src/telas/T04-parametros/modais.jsx:26`).
- **Depois:** o modal fecha, o toast confirma com o texto da tela, e a tela de trás já mostra o que mudou (a linha nova, o status novo). O dado novo vale até sair da tela ou recarregar (`09-interacao/controles.md`, Formulário).
- **Clicar de novo enquanto carrega não faz nada** (`if (publicando) return;`, `src/telas/T03-programacao-do-dia/T03.jsx:173`).
- **Cancelar e o X:** sem alteração, fecham; com alteração, abrem o `Sair sem salvar`. Na confirmação, o `Cancelar` só fecha. No Exportar, o `Cancelar`, o X e o Esc fecham sem perguntar e, no meio da geração, interrompem, sem baixar e sem toast (`src/telas/T12-relatorios/Exportar.jsx:168-169`, C-55).
- **Exportar espera no modal:** o rodapé diz `Gerando o Excel` (ou `Gerando o PDF`) no lugar do porquê; se não gerou, o modal fica, com o aviso `.bn.dst` em cima, os filtros como estavam e `Tentar de novo` no lugar do `Exportar` (`src/telas/T12-relatorios/Exportar.jsx:250-260`, C-55).
- **O campo obrigatório** tem o asterisco; o botão de avançar fica bloqueado, com o porquê, até tudo estar preenchido e válido. O erro do campo aparece ao sair dele, não a cada tecla, e some quando a pessoa corrige (`src/ds/Campos.jsx:2`).

## O arrastar

- **Clique e arrasto se separam por 4 px.** Apertar e soltar no mesmo lugar é clique; andar mais de 4 com o botão apertado é arrasto (`src/telas/T02-rotas/Sequencia.jsx:188`; `09-interacao/desenho-de-areas.md`, Mover o mapa no meio).
- **O mapa:** arrastar com o mouse ou um dedo move o mapa, seguindo o gesto, sem atraso e sem inércia; o cursor vira a mão fechada; a página não rola com o ponteiro em cima do mapa; a vista pode passar da borda desenhada até 40% dela (`09-interacao/mapa.md`, Em todo mapa).
- **A lista arrastável (a sequência da rota):** a linha sobe com a sombra e a borda de seleção, o lugar onde vai cair fica tracejado, o pino sobe no mapa, e perto da borda a lista rola sozinha. Esc devolve. No teclado, Espaço pega, ↑ e ↓ movem uma posição (sem passar das pontas, a lista rola junto) e Espaço ou Enter solta; Enter na linha parada marca o local, como o clique. A linha se anuncia como `local arrastável`, com o nome `posição · cliente · hora` (`src/telas/T02-rotas/Sequencia.jsx:1-5`, `219-242`, `255-257`).
- **O desenho da área:** arrastar um canto muda o ponto; a alça do meio do lado cria um ponto e já arrasta; arrastar por dentro da forma move o mapa (não existe arrastar a forma inteira); o raio arredonda de 10 em 10 metros ao arrastar (`09-interacao/desenho-de-areas.md`).
- **O ponto e o raio da consulta de passagem:** o pino e a alça da borda arrastam, e o campo do raio acompanha, de 50 a 5.000 m (`09-interacao/mapa.md`, T07).
- **O arquivo:** o botão abre o seletor do aparelho, e arrastar o arquivo pra área de soltar também vale; o arquivo errado é recusado dizendo o que falta (`09-interacao/controles.md`, Enviar arquivo; a peça é a `CampoArquivo`).
- **O player:** arrastar a bolinha leva ao instante; onde o realizado acaba, ele para (`09-interacao/decisoes.md:83`).
- Todo alvo do mapa tem área de toque de pelo menos 24 no mouse e 44 no toque, mesmo que o desenho seja menor (`09-interacao/mapa.md`).

## O desfazer

- **No toast:** a ação que se desfaz fácil passa a função `desfazer` pro toast; o toast mostra o link `Desfazer` (`.lk`) embaixo do texto, e clicar desfaz e fecha o toast (`src/ds/Toast.jsx:40`).
- **No desenho da área:** `Desfazer ponto` (na Nova área) e `Desfazer` (no Editar forma), Delete ou Backspace sem canto marcado, ou Ctrl + Z (Cmd + Z no Mac). Volta um passo de cada vez, do mais novo pro mais velho; desfazer o fechamento reabre a forma no último ponto. Sem nada pra voltar, o `Desfazer` sai da edição sem criar versão (`src/telas/T01-areas/T01.jsx:203-217`; `09-interacao/desenho-de-areas.md`).
- **Na tela:** o que o `Limpar filtros` e o X do chip esvaziam volta pelo próprio filtro; não há desfazer de filtro.
- O desfazer não fica em atalho escondido: onde existe, existe também o botão.

## A camada que entra e sai

Toda camada (popover, menu, lista, dica, toast, modal, painel, folha, cartão do mapa) usa `usePresenca` (`src/ds/presenca.js`):

- monta fechada e abre no quadro seguinte, então a entrada sempre anima;
- fechar marca `data-estado="saindo"` e só desmonta quando a transição de saída acaba (M3);
- reabrir no meio da saída volta pra `aberto` sem desmontar: a transição vira dali mesmo (M8);
- abrir e fechar rápido nunca deixa a peça no meio.

Nenhum movimento segura o clique nem o teclado (M8). As durações e o caminho de cada camada estão na seção de movimento.

## O endereço e a volta

- **A tela, a aba, o filtro e a página vão no endereço.** O item do menu leva pra tela no endereço dela; o `Voltar` da tela de detalhe volta pra lista no mesmo ponto (mesma página, mesma rolagem, mesmo filtro) (`09-interacao/controles.md`, A casca).
- **Trocar de aba não perde a edição em curso** (`09-interacao/controles.md`, Abas).
- **Nada se guarda no navegador:** recarregar volta ao mock (`src/estado/global.jsx:1-2`).

## Divergências entre código e documentação

Vale o código; a lista fica pra quem for corrigir.

- A C-53 diz que o `Sair sem salvar` também aparece ao sair pela sidebar, ao trocar a UC ou a empresa, e que fechar a aba do navegador usa o aviso do navegador. O código não tem guarda global de navegação nem `beforeunload`: a pergunta só existe dentro de cada modal, assistente e editor (o véu do modal cobre a sidebar). Na edição da forma da área, sem modal, a pergunta vem pelo Esc e pelo clique na lista (`src/telas/T01-areas/T01.jsx:212`, `09-interacao/decisoes.md:104`).
- `09-interacao/controles.md` diz que a busca da barra, com texto, ganha o X que limpa. O campo de busca da barra (`src/ds/Filtros.jsx:336`) não tem X: limpa com o Esc ou apagando.
- O `a:hover` do link fica fora do `@media (hover: hover)` (`src/ds/pecas.css:7`): o único hover que pinta um estado solto no toque.
- `09-interacao/controles.md` diz que as setas andam dentro do calendário. Só o calendário próprio do Exportar dos Relatórios faz isso; o comum (`src/ds/Calendario.jsx`), usado nos filtros, no Replay e nos formulários, não trata seta: anda pelo Tab.
- A P7 põe o porquê do bloqueado na dica (`useDica`), que abre no toque. Em vários lugares ele vai no `title` nativo do navegador, que não abre no toque nem no foco: o dia bloqueado e a seta do mês dos dois calendários (`src/ds/Calendario.jsx:31`, `41`; `src/telas/T12-relatorios/pecas/Calendario.jsx:73`), a opção apagada da lista (`src/ds/Lista.jsx:116`), o limite de 20 do Replay (`src/telas/T06-replay/pecas/Campos.jsx:104`), o `BotaoAcao` da Programação do dia (`src/telas/T03-programacao-do-dia/ModalEscala.jsx:48`) e o `Importar` sem linha válida (`src/telas/T03-programacao-do-dia/ModalImportar.jsx:209`, `src/telas/T07-controle-de-passagem/LocaisSalvos.jsx:345`).
