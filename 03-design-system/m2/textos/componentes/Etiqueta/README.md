A etiqueta do M2: a pílula `.tgx` de 22 px que classifica um registro (tratativa, severidade, situação, uso da área, origem, tipo), no fundo `-bg` e no texto `-fg` do papel, com a bolinha ou o ícone na frente quando diz um estado.

É peça só de CSS: não existe componente React `Etiqueta`. Toda tela escreve `<span className="tgx …">` com o texto do dado. O CSS mora em `06-prototipo/app/src/ds/pecas.css`, linhas 272 a 282.

## Quando usar

- **Pra classificar** um registro numa tabela, num cartão, num detalhe ou num cabeçalho: a tratativa e a severidade do alerta (T09), a situação do registro de área (T10), o uso da área (T01, T10), a origem da escala (T03), a ação do Log (T13), o tipo do evento de condução (T11), o tipo e o status do local salvo (T07), o nível de eficiência (T11), a situação do envio (T04), o formato do relatório (T12).
- **Pra marcar a natureza de um número**, junto dele: `informado` (o km previsto digitado, em `.inf`) contra `calculado` (neutra), na Rotas (`T02-rotas/T02.jsx`, linha 284; `Passos.jsx`, linha 199); `corrigido`, antes do km da viagem, com a dica de quem corrigiu (`T08-gestao-de-viagens/pecas/Detalhe.jsx`, linha 20).
- **Pra contar o resultado de uma validação**: `2 válidas` e `4 com erro`, na importação de planilha (`T03-programacao-do-dia/ModalImportar.jsx`, linhas 219 e 220; `T07-controle-de-passagem/LocaisSalvos.jsx`, linhas 353 e 354; o texto da tela em `02-telas/T03-programacao-do-dia/textos.md`).
- **Pra marcar quantidade e tempo de uma ocorrência na linha**: as `Residências` (`.dst`) e os `Desvios` (`.wrn`) da tripulação, com o texto `${quantidade} · ${minutos} min` (`qtdMin`, `T07-controle-de-passagem/dados.js`, linha 351; `Tripulacoes.jsx`, linhas 66, 67, 85 e 86); sem ocorrência, a meia-risca no lugar da etiqueta.

## Quando não usar

- **Pra estado de objeto em tabela de cadastro**: o status (`Ativa`, `Inativa`, `Rascunho`, `Em andamento`, `Concluída`) é a peça Status, `.sts` (bolinha de 8 na cor cheia e o rótulo em `--foreground`, lei P1; `pecas.css`, linhas 270 e 271), não a pílula. A folha 09 resume: "Status é estado do objeto, etiqueta é classificação."
- **Pra nada que se clica.** Etiqueta nunca é botão: o que filtra é chip, o que leva pra um registro é link (`.lk`). A única etiqueta focável é a que tem dica (`corrigido`), e o foco só abre a dica.
- **Pra contador**: o número solto numa pílula é o contador `.cnt` (`pecas.css`, linhas 287 e 288); o número da parada é o `.nb`.
- **Pra aviso**: frase que explica o estado da tela é o aviso `.bn`, não etiqueta.

## Anatomia

```
<span class="tgx dst"><i></i>Não tratado</span>
       │          │    └ o texto do dado, 12 px, peso 500
       │          └ a bolinha (opcional), 6 px, na cor do texto
       └ a pílula: 22 de altura, raio cheio, fundo e texto do papel
```

| Parte | Valor | De onde |
|---|---|---|
| Caixa | `display: inline-flex`, `align-items: center`, `height: 22px`, `padding: 0 var(--space-2)` (8 px), `border-radius: var(--radius-full)`, `white-space: nowrap` | `pecas.css`, linha 272 |
| Texto | 12 px, `line-height` 16 px, `font-weight` 500 | linha 271 |
| Vão | 6 px entre a bolinha (ou o ícone) e o texto | linha 271 |
| Bolinha | `<i />` vazio: 6 × 6, `border-radius: var(--radius-full)`, `background: currentColor`, `flex: 0 0 6px` | linha 272 |
| Ícone | `Icone` com `t={14}` (classe `.i14`), que dentro da etiqueta desenha com 12 × 12 | linha 273 |
| Sem variante | fundo `--surface-muted`, texto `--muted-foreground` | linha 271 |

## As variantes

| Classe | Fundo | Texto e sinal | Papel no código |
|---|---|---|---|
| (nenhuma) | `--surface-muted` | `--muted-foreground` | neutra: classificação sem juízo (origem, ação, formato, código da área, `lote 1`, `calculado`, `base`, `só e-mail`, `só WhatsApp`, `Abaixo da tolerância`, `Sem comunicação`, `Não ativado`, a rota e o `Fora de escala` do cartão do Ao vivo, o veículo e o motorista no cabeçalho do mapa da viagem, o `1 de 3` das fotos) |
| `.inf` | `--info-bg` | `--info-fg` | informação: severidade `Baixa`, `informado`, `corrigido`, `Reenviando`, `Em andamento`, `Ponto de operação`, a coordenada do local, o evento `Frenagem brusca` |
| `.suc` | `--success-bg` | `--success-fg` | deu certo, no prazo: `Tratado`, `Entregue`, `Conectado`, `Pronto`, `Ativo`, `No horário`, `Ignição ligada`, `Adequada`, `ao vivo`, `2 válidas` |
| `.wrn` | `--warning-bg` | `--warning-fg` | atenção: `Em aberto`, severidade `Média`, `Infração encerrada`, `Bloqueado`, `opt-in pendente`, `Rascunho`, `Defina o ponto`, `Ignição desligada`, `Atenção`, `Aceleração brusca`, `Residência de colaborador`, `já em A-02`, `1 sem opt-in`, os `Desvios` da tripulação |
| `.dst` | `--destructive-bg` | `--destructive-fg` | grave: `Não tratado`, severidade `Alta`, `Infração em curso`, `Falhou` e `Envio falhou`, `Atrasado`, `Crítica`, `Área proibida`, `4 com erro`, o evento `Velocidade`, as `Residências` da tripulação |
| `.op` | `--area-operacao-bg` | `--area-operacao` | só o uso `Área de operação`: o azul da área no mapa, o da informação, lido pelo token da área (no claro, um pouco mais fundo, pra dar 4,6:1) (`pecas.css`, linha 277) |
| `.pri` | `--primary-soft` | `--primary-soft-fg` | só a foto `obrigatória` do motivo (`T04-parametros/abas.jsx`, linhas 180 e 196) |
| `.acc` | `--accent-soft` | `--accent-fg` | existe no CSS (linha 280) e nenhuma tela usa. O accent é só o previsto (lei V12): não use |

A cor segue o nome do papel nos dois temas: `.inf` é azul, `.wrn` é âmbar, `.dst` é vermelho, `.suc` é verde. O texto nunca vai na cor cheia (`--success`, `--warning`): vai no `-fg` sobre o `-bg` (lei P1).

## Os mapas do código (copie, não reinvente)

A cor de cada valor mora num mapa ao lado do dado, e o texto vem do mock:

| Dado | Mapa | Valores | Texto (do mock) |
|---|---|---|---|
| Tratativa do alerta | `CLASSE_TRATATIVA` (`T09-violacoes-e-ocorrencias/dados.js`, linha 18) | `nao_tratado: 'dst'`, `em_aberto: 'wrn'`, `tratado: 'suc'` | `alertas.json`, `tratativas`: `Não tratado`, `Em aberto`, `Tratado` |
| Severidade | `CLASSE_SEVERIDADE` (mesmo arquivo, linha 19; igual em `T01-areas/dados.js`, linha 127) | `alta: 'dst'`, `media: 'wrn'`, `baixa: 'inf'` | `alertas.json`, `severidades`: `Alta`, `Média`, `Baixa` |
| Situação do registro de área | `CLASSE_SITUACAO` (`T10-registros-de-areas/dados.js`, linha 28) | `infracao_em_curso: 'dst'`, `infracao_encerrada: 'wrn'`, `abaixo_da_tolerancia: ''` | `registros.json`, `situacoes`: `Infração em curso`, `Infração encerrada`, `Abaixo da tolerância` |
| Uso da área | `EtiquetaDoUso` (`T01-areas/pecas/ListaDasAreas.jsx`, linhas 21 a 27) | `operacao` → `.op` com `Target`; `proibida` → `.dst` com `Ban` | `Área de operação`, `Área proibida` (`T01-areas/dados.js`, linha 29) |
| Nível de eficiência | `CLASSE_NIVEL` (`T11-indicadores-operacionais/dados.js`, linha 13) | `critica: 'dst'`, `atencao: 'wrn'`, `adequada: 'suc'` | `indicadores.json`, `niveis`: `Crítica`, `Atenção`, `Adequada` |
| Evento de condução | `CLASSE_TIPO` (mesma tela, `dados.js`, linha 361) | `velocidade: 'dst'`, `aceleracao_brusca: 'wrn'`, `frenagem_brusca: 'inf'` | `indicadores.json`, `eventos_de_conducao.tipos`: `Velocidade`, `Aceleração brusca`, `Frenagem brusca` |
| Tipo do local salvo | `CLASSE_DO_TIPO` (`T07-controle-de-passagem/dados.js`, linha 287) | `ponto_de_operacao: 'inf'`, `residencia_de_colaborador: 'wrn'`, o resto neutro | `passagem.json`, `locais_salvos.tipos` |
| Saída do CD | `STATUS_DE_SAIDA` (`T05-ao-vivo/dados.js`, linha 158) | `no_horario: ['No horário', 'suc']`, `atrasado: ['Atrasado', 'dst']` | do código |
| Ignição do veículo | `TAG` (`T05-ao-vivo/pecas/Cartao.jsx`, linha 14) | `ligada: ['suc', 'Ignição ligada']`, `desligada: ['wrn', 'Ignição desligada']`, `sem_comunicacao: ['', 'Sem comunicação']`; sempre com a bolinha, a neutra também (linha 58) | do código |
| Contato do destinatário | `etiquetaDoDestinatario` (`T01-areas/pecas/Passo3.jsx`, linhas 20 a 25) e `tagDaPessoa` (`T04-parametros/modais.jsx`, linhas 307 a 310) | sem telefone: neutra `só e-mail`; sem e-mail: neutra `só WhatsApp` (só no T01); opt-in pendente: `.wrn` `opt-in pendente`; tudo certo: nenhuma etiqueta | do código |
| Envio do relatório | `Situacao` (`T04-parametros/abas.jsx`, linhas 466 a 471, a última situação na lista) e `SituacaoDoEnvio` (`modais.jsx`, linhas 603 a 608, o histórico de envios) | `falhou` → `.dst` com `CircleX`; `bloqueado` → `.wrn` com `Ban` (só no histórico); `reenviando` → `.inf` com `LoaderCircle`; `entregue` → `.suc` com a bolinha; na lista, sem situação, a meia-risca em `--muted-foreground` | `parametros.json`, `envio_de_relatorios.situacoes` (`Entregue`, `Envio falhou`, `Reenviando`) e `situacoes_do_historico` (`Entregue`, `Falhou`, `Bloqueado`); o `Reenviando` do histórico é escrito no código |

## A bolinha, o ícone ou nada

O código segue este padrão:

- **A bolinha `<i />`** vai quando a etiqueta diz um estado com juízo (o sinal da lei P1): tratativa, severidade, situação com cor, nível, ignição, saída, `Conectado` e `Não ativado` (a neutra com bolinha, `T04-parametros/abas.jsx`, linha 288), `Entregue`, `Pronto`, `Ativo`, `ao vivo`, `2 válidas`, `4 com erro`. A situação sem cor (`Abaixo da tolerância`) vai sem a bolinha: `{CLASSE_SITUACAO[r.situacao] ? <i /> : null}` (`T10-registros-de-areas/T10.jsx`, linha 57).
- **O ícone** (`Icone` com `t={14}`, 12 px na etiqueta) vai no lugar da bolinha quando o valor tem ícone próprio no sistema: o uso da área (`Target`, `Ban`), o envio (`CircleX`, `Ban`, `LoaderCircle`) e a coordenada do local (`MapPin`, `T07-controle-de-passagem/Consulta.jsx`, linha 58). O `LoaderCircle` da etiqueta não gira: só o spinner do botão e do carregando gira (lei M6).
- **Nada** na classificação sem juízo: origem (`Rota fixa`, `Dia único`, `Importada`, `Avulsa`), ação do Log (`Criação`, `Alteração`, `Inativação`), formato (`PDF`, `Excel`), código (`A-01`), `lote 1`, `base`, `informado`, `calculado`, `corrigido`, `obrigatória`, `Em andamento`, `só e-mail`, `só WhatsApp`, `opt-in pendente`, `1 sem opt-in`, `já em A-02`, `Rascunho`, `Defina o ponto`, a rota do cartão, o tipo do evento e do local, e a quantidade das `Residências` e dos `Desvios`.

## Props

Não há props: é markup.

| Atributo | Valor | Quando |
|---|---|---|
| `className` | `tgx` mais a variante, montada do mapa: `` `tgx ${CLASSE_TRATATIVA[a.tratativa]}` `` | sempre. Sem variante, o código escreve `"tgx "` ou `` `tgx ${''}`.trim() ``: as duas formas dão a neutra |
| `tabIndex`, `aria-label` e as props de `useDica` | `0`, o texto mais a dica | só quando a etiqueta tem dica (`corrigido`: `aria-label={`corrigido. ${dica}`}`) |
| `aria-live` | `"polite"` | só no contador de fotos `1 de 3` do T08 (`pecas/Fotos.jsx`, linha 94), que muda ao passar a foto |

## Estados

A etiqueta não tem hover, pressionado nem desligado: ela não é controle. O valor troca no lugar quando o dado muda (lei M7), sem animação: a tratativa salva vira `Tratado` na hora.

O que muda é o fundo em volta dela. A linha da tabela, o item da lista e o cartão acendem no `--surface-muted` com o mouse em cima (ou com o `.hv`, o mesmo realce ligado pelo código: o item do teclado, a linha que o mapa aponta, o cartão do modal aberto), e esse é o fundo da neutra: nele, a pílula sumiria e sobraria a palavra. Por isso a neutra sobe um degrau junto com o fundo, pro `--border` (o mesmo degrau do balão de ajuda; `src/ds/extras.css:289-292`): segue mais clara que o fundo no escuro e mais escura no claro, como parada (ΔE 6,2 e 5,2; parada, 8,5 e 5,9), e o texto fica com 4,8:1 e 4,6:1 (V3). A linha e o item marcados têm o fundo da seleção, e as variantes têm fundo próprio: ficam como estão.

## Teclado e leitor de tela

- Fora da `corrigido`, a etiqueta não recebe foco. O leitor de tela lê o texto; a bolinha é um `<i>` vazio e não diz nada, e o ícone é `aria-hidden` (a peça `Icone` faz).
- A cor nunca é a única informação: o texto diz o valor (`Não tratado`, não só o vermelho).
- A `corrigido` é focável (`tabIndex={0}`) e o foco abre a dica, que diz a telemetria, quem corrigiu e quando.

## Toque e celular

- A etiqueta tem o mesmo tamanho em toda largura (22). No cartão do celular, ela fica no cabeçalho do cartão, à direita do título (`.mch`; `T13-log/T13.jsx`, linha 209; `T03-programacao-do-dia/T03.jsx`, linha 466) ou numa linha própria (`.mst`, `T09-violacoes-e-ocorrencias/Fila.jsx`, linha 207).
- `white-space: nowrap`: a etiqueta não quebra. Onde o lugar é curto, a tela corta com reticências (`.t08-mapa-cab-tag > .tgx`, `T08.css`, linha 75).
- A dica da `corrigido` no toque abre como a dica do apagado (ela tem `tabIndex` e `aria-label`, e a dica responde ao toque pelas regras de `useDica`).

## Movimento

Nenhum. A etiqueta aparece e troca de valor no lugar (M7).

## O texto

- O texto é o do mock, como está: `Não tratado`, `Em aberto`, `Infração em curso`, `Abaixo da tolerância`, `Crítica`, `Entregue`, `Envio falhou`.
- Classificação com maiúscula só na primeira letra (`Área de operação`, `Rota fixa`); qualificador de número em minúscula, como uma nota (`informado`, `calculado`, `corrigido`, `obrigatória`, `só e-mail`, `opt-in pendente`, `ao vivo`).
- Contagem com o substantivo: `1 válida`, `2 válidas`, `4 com erro`, `lote 1`, `1 de 3`, `1 sem opt-in`, `1 · 68 min` (o `quantidade · parado_min` do mock, `passagem.json`).
- Curto: uma ou duas palavras. A etiqueta não explica; quem explica é a dica ou o aviso.

## Faça e não faça

| Faça | Não faça |
|---|---|
| A cor do mapa do dado (`CLASSE_TRATATIVA`, `CLASSE_SEVERIDADE`) e o texto do mock | Cor escolhida na hora, ou texto reescrito |
| `.op` só pra área de operação, `.dst` com `Ban` pra área proibida | `.inf` pra área de operação (a área tem o token dela, que no claro é mais fundo que o da informação) |
| A bolinha no estado com juízo, o ícone quando o valor tem ícone | Bolinha e ícone juntos |
| Status de cadastro na tabela como `.sts` | Status de cadastro como pílula colorida |
| Etiqueta parada, que só mostra | Etiqueta que filtra, navega ou abre algo |
| A neutra (`tgx`) na classificação sem juízo | `.acc` (o accent é do previsto) |

## Divergências conhecidas

- **A classe `.tg` não é etiqueta.** No `pecas.css` (linhas 77 a 80), `.tg` é o desenho do interruptor de 32 × 18 da folha, e nenhuma tela usa: o interruptor do código é o `.sw` (peça `Interruptor`). A etiqueta é só a `.tgx`.
- **Status em pílula na tabela.** A coluna `Status` dos Locais salvos (`T07-controle-de-passagem/LocaisSalvos.jsx`, linha 59) mostra o status de cadastro (`Ativo`, `Rascunho`) como `.tgx`, contra a regra da folha 09 ("Status não vira pílula colorida na tabela"). E o `Ativo` leva a bolinha, o `Rascunho` não.
- **A bolinha não é uniforme.** `Em andamento` (`T11-indicadores-operacionais/Operacao.jsx`, linha 63), `opt-in pendente` e `Defina o ponto` vão sem bolinha, embora digam estado. Siga a tabela de cima, que é o que o código faz.

## De onde vem

- CSS: `06-prototipo/app/src/ds/pecas.css`, linhas 272 a 282 (a peça e as variantes). Os tokens: `03-design-system/tokens.css` (o `-bg` e o `-fg` de cada papel, linhas 37 a 52 e 193 a 208; o azul da área, 104 e 105 e 253 e 254).
- Uso real: `T09-violacoes-e-ocorrencias/Fila.jsx` e `Detalhe.jsx`, `T10-registros-de-areas/T10.jsx` e `Detalhe.jsx`, `T01-areas/pecas/ListaDasAreas.jsx` e `Campos.jsx`, `T03-programacao-do-dia/T03.jsx` e `ModalImportar.jsx`, `T04-parametros/abas.jsx` e `modais.jsx`, `T05-ao-vivo/pecas/Cartao.jsx` e `PainelDoCd.jsx`, `T07-controle-de-passagem/LocaisSalvos.jsx`, `Consulta.jsx` e `Tripulacoes.jsx`, `T08-gestao-de-viagens/pecas/Detalhe.jsx`, `T11-indicadores-operacionais/Operacao.jsx` e `EventosDoVeiculo.jsx`, `T12-relatorios/T12.jsx`, `T13-log/T13.jsx`.
- Leis: P1 (status é bolinha e rótulo; texto nunca na cor cheia), V1 (token do papel), V3 (contraste), V12 (o accent só no previsto; a área de operação é azul), M7 (o dado troca no lugar).
