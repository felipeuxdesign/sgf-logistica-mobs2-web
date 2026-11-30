# Como o protótipo simula o sistema

O protótipo é o SGF Logística web navegável, construído a partir desta pasta e com os dados do mock. Ele sobe na Vercel como o sistema normal: com o palco fechado, o que aparece na janela é o produto e mais nada. O bastidor abre por comando (P-01), e o protótipo se apresenta num aviso ao abrir (P-15). Quem quiser ver o responsivo encolhe a janela, abre o link no celular ou escolhe o formato no palco (P-16).

As decisões abaixo (P-01 a P-24) são do protótipo, não do produto: o que é de mentira está em `08-handoff/o-que-o-prototipo-simula.md`, pra o dev não copiar a simulação.

## P-01 · O palco abre por comando (revista em 27/11/2026)

Abre direto no sistema, no tamanho real da janela. Com o palco fechado, nada em volta: o que aparece na tela é o produto (lei P9). O palco é um painel lateral que abre por cima do sistema com **Espaço + Enter** (no toque, pela aba da borda direita) e fecha no X, no Esc e no mesmo comando. Nele se escolhem a tela, o momento ou o estado, o tema, o formato e o ritmo do movimento. Ele mora fora da tela, numa raiz própria, com tokens e fonte próprios, e nunca aparece nas fotos de fidelidade. A especificação inteira está em `palco.md`.

Antes era "sem palco": os estados só abriam pelo endereço. O endereço continua valendo (P-04); o palco é o jeito de chegar neles sem decorar referência. Pedido do diretor em 27/11/2026.

## P-02 · Logado e no dia do mock

- Abre logado como **Thacyo Lima, Gestor de operação** (`base.usuario_logado`), com as duas UOs e as três permissões de escrita. Não tem tela de login: a conta é da plataforma M2.
- O relógio é fixo: **quinta, 17/09/2026, 11:20**, em tudo. "Hoje" é 17/09, "agora" é 11:20, "ontem e hoje" é 16 e 17/09. Nada lê o relógio do computador (mesma entrada, mesma saída).
- A rota `/` abre o **Ao vivo** (T05), que é onde a torre começa o dia.

## P-03 · Os endereços

Cada tela tem o seu endereço, e o recorte dela mora no endereço (UO, data, filtro, item escolhido, aba). Por isso o voltar do navegador devolve a tela como estava (C-60), e o link copiado abre igual no computador e no celular.

| Tela | Endereço |
|---|---|
| T01 Áreas | `/areas` |
| T02 Rotas | `/rotas` |
| T03 Programação do dia | `/programacao-do-dia` |
| T04 Parâmetros | `/parametros` |
| T05 Ao vivo | `/ao-vivo` |
| T06 Replay | `/replay` |
| T07 Controle de passagem | `/controle-de-passagem` |
| T08 Gestão de viagens | `/gestao-de-viagens` |
| T09 Violações e ocorrências | `/violacoes-e-ocorrencias` |
| T10 Registros de áreas | `/registros-de-areas` |
| T11 Indicadores operacionais | `/indicadores-operacionais` |
| T12 Relatórios | `/relatorios` |
| T13 Log | `/log` |

Os caminhos entre telas (`01-produto/fluxos.md`) passam o recorte pelo endereço: o "Ver registros" da A-01 abre `/registros-de-areas?area=A-01`; o "Replay" do cartão do Ao vivo abre o Replay montado (T06-09).

## P-04 · Qualquer referência pelo endereço

`?ref=` com a referência abre a tela montada naquele ponto, com o dado do caso: `/parametros?ref=T04-12`, `/ao-vivo?ref=T05-07`, `/rotas?ref=T02-09`. Vale pra tela, momento e estado, nos três aparelhos. É o jeito de o PM e o dev chegarem em qualquer quadro sem procurar.

- Os estados que se alcançam **usando** (9): dia sem escala e dia sem viagem (21/09 no chip de data, T03-10 e T08-08), dia sem alerta (13/09, T09-06), o filtro que zera a fila (T09-07), período sem registro (T10-02), o ativo sem posição no Replay (T06-08), a consulta sem ninguém no raio (T07-06), a busca sem resultado (T12-03) e o recorte sem alteração (T13-02). Cada caso em `04-dados/mock/casos.json` diz como chegar.
- Os que **não** se alcançam usando (11): UC sem área e UC sem rota (o mock tem uma UC só, com cadastro), sem acesso, conta sem o WhatsApp ativado, abrindo e carregando, sem atualização há 2 min, erro ao carregar, antes da primeira entrega e relatório que não gerou. Só pelo `?ref=`.
- Os casos de volume (`04-dados/mock/volume.json`) também abrem pelo `?ref=`: T01-09 e T01-10 (18 áreas), T04-19 e T04-20 (26 motivos), T05-09 a T05-11 (frota de 24 ativos) e T13-07 e T13-08 (o Log de 90 dias, que também se alcança trocando o período). Ver P-18.
- `?estado=` é aceito como sinônimo de `?ref=`.
- Sem `?ref=`, a tela abre na semente dela (`02-telas/TNN/tela.md`).
- Com `tema=claro` junto, a referência abre no claro: `/ao-vivo?ref=T05-02&tema=claro` (P-11).

## P-05 · Tudo funciona, nada se salva

- Dentro da tela, tudo funciona de verdade: criar, editar, arrastar, apagar, importar, tratar, cancelar, trocar de aba, abrir e fechar modal.
- **Saiu da tela ou recarregou, ela volta ao estado inicial** (o mock). A edição não passa pra outra tela e não fica guardada em lugar nenhum (nem `localStorage`).
- Trocar de aba dentro da mesma tela não perde a edição: é a mesma tela.
- O contexto global fica enquanto se navega e só zera no recarregar: a empresa, a UC e a sidebar recolhida. O tema vai no endereço (P-11). Trocar a UC volta os filtros da tela pro jeito que ela abre (C-71).
- O recorte (P-03) vai no endereço; a edição não.

## P-06 · Importar

- **KML** (Nova área, T01-02): lê o arquivo de verdade; um polígono entra no lugar do desenho, com as alças. Sem polígono, ou com mais de um, recusa e diz o que falta.
- **Planilha de locais** (Nova rota, T02-01): CSV (separado por `;` ou `,`) ou XLSX, com as colunas do T02-01 (cliente, pedido, volumes, endereço ou latitude e longitude) e, se tiver, `bairro`, `janela_inicio` e `janela_fim`. Linha com coordenada entra com o ponto; linha só com endereço se localiza pela tabela de endereços do mock (todo endereço que tem ponto em `04-dados/mock/`) e entra marcada "pelo endereço"; endereço que a tabela não tem entra sem ponto, como no T02-09.
- **Planilha da escala** (Programação do dia, T03-06): as colunas de `programacao.json` (rota, início, placa do veículo, motorista, auxiliar), validada linha a linha com as regras do T03-07.
- As amostras pra testar estão em `amostras/`.

## P-07 · Baixar

O Exportar baixa sempre o mesmo arquivo de amostra, qualquer filtro (`amostras/README.md`): o PDF em forma de tabela baixa a Quilometragem, o Boletim de viagem baixa o boletim, e todo Excel baixa a Exportação de viagens. Antes de baixar, o modal faz o que o desenho faz: espera com o botão carregando (T12-04, um instante curto) e o toast confirma (T12-06). O não gerou (T12-05) é só pelo `?ref=`.

## P-08 · O mapa

- A base é o mapa de BH do canvas (`05-recursos/mapa/`), não o Google: sem chave, sem cobrança, igual ao aprovado. Tudo que tem coordenada cai no lugar certo.
- Arrastar e o zoom (botões, roda do mouse, pinça) funcionam; os nomes de via e de bairro são postos a cada vista (C-20).
- **Satélite** e **Trânsito**, nas Camadas: ficam desligados, com a dica "Disponível na próxima versão" (lei P7: o bloqueado explica).
- No claro, a base troca pra `bh-base-claro.svg` e o que vai por cima usa os tokens do claro, medidos na folha 19 (P-11).
- O protótipo nunca tira número da geometria: distância, horário, atraso e km vêm do mock (`04-dados/divergencias.md`).

## P-09 · O Ao vivo se mexe

A cada 30 s (o "atualiza em 30 s" da contagem), quem está em movimento e tem trecho no mock (`aovivo.json`) anda um pouco pela rota: o marcador desliza em 600 ms, linear (`--dur-marker`, folhas 11 e 21), e para antes da próxima parada. Contagem, status, cartão e textos ficam como no mock. Com reduzir movimento, o marcador pula no lugar.

## P-10 · O Replay toca

O player toca de verdade o trajeto do mock, na velocidade escolhida, pela barra do modelo do M2: tocar e pausar (num botão só desde 02/12, C-228), parar, posicionamento anterior e próximo. Não tem régua nem Acompanhar (C-223). O trajeto do período fica inteiro no mapa: o que o veículo já percorreu, cheio, cresce com o player; o que falta fica apagado, como no Waste (C-223, que revê a C-02). Onde o rastro do mock acaba, o player para no último posicionamento; nada é criado depois dele. Ativo sem rastro no período entra como o T06-08.

## P-11 · O menu da conta

- **Tema**: abre no **Escuro**, o tema do produto. **Claro** troca o sistema inteiro na hora: `data-tema="claro"` na raiz, e a casca, as telas, o mapa (P-08) e a logo seguem os tokens. Nenhuma tela tem desenho próprio no claro: os valores estão em `[data-tema="claro"]`, conferidos nas folhas 19 e 20, e cada tela se confere contra elas.
- A escolha vai no endereço (`?tema=claro`) e passa de tela em tela, como o recorte (P-03): o link copiado e o `?ref=` abrem no mesmo tema, e nada se guarda no navegador. Sem `tema`, abre no escuro. O Tema do palco é esta mesma chave.
- **Idioma**: PT marcado; **EN** e **ES** desligados, com a dica "Disponível na próxima versão".
- **Sair da conta**: recomeça o protótipo do zero (volta pra `/`, logado de novo).

## P-12 · Permissão

O Thacyo tem todas as permissões. O planejador sem acesso (T04-09) é o caso `?ref=T04-09`: a casca troca pro Bruno Oliveira, como no quadro.

## P-13 · Sem chamada pra fora

Tudo viaja no build: a fonte, os ícones, a marca, o mapa, o mock e as amostras. Nenhuma chamada a serviço externo (mapa, geocodificação, envio de mensagem, analytics). O link funciona no computador e no celular, e não aparece em busca (`noindex`).

## P-14 · O que fica de fora nesta versão

EN e ES, Satélite e Trânsito, e qualquer envio real (WhatsApp, e-mail). O app do motorista é outro repositório.

## P-15 · O aviso de abertura

Toda vez que o protótipo carrega, um aviso no meio da janela diz que aquilo é uma simulação do SGF Logística, que os dados são de exemplo e que nada é salvo, e ensina o comando do palco. Some no `OK, entendi` e não volta até recarregar. Ele não tem a cara do sistema: usa os tokens e a fonte do palco, pra ninguém achar que é uma mensagem do produto. `?aviso=0` abre sem ele, e os testes de fidelidade sempre usam. O texto exato está em `palco.md`.

## P-16 · O formato é moldura; a responsividade é da tela

No palco, o Formato mostra o sistema na janela inteira, numa moldura de tablet (1024 × 768), numa de celular (390 × 844) ou numa moldura livre, que se arrasta de 320 até a largura da janela. A moldura é o próprio protótipo dentro de um `iframe`, então a tela de dentro tem a largura de verdade e responde sozinha. Nenhuma tela sabe em que moldura está. O responsivo é conferido em qualquer largura, não só nas três dos quadros (`../10-responsividade/`).

## P-17 · A chave do movimento

No palco, o Movimento tem Normal, Lento (10 vezes) e Desligado. A chave só troca o valor dos tokens de duração na raiz do app. Serve pra conferir cada movimento contra a folha 21 e `../03-design-system/movimento.md`.

## P-18 · Os casos de volume

O mock do dia cabe quase todo numa tela: 6 áreas, 18 motivos, 10 ativos e o Log de ontem e hoje. Pra ver a lista cheia, quatro casos somam itens ao mesmo dia (`04-dados/mock/volume.json`): a UC com 18 áreas, os Motivos com 26, a frota de 24 ativos e o Log de 90 dias, com 193 alterações. Abrem pelo `?ref=` e pelo palco, em Estados. Sem o caso ligado, a tela mostra o mock do dia. O Log de 90 dias também se alcança usando: é só trocar o período.

## P-19 · O desenho da área mede a própria forma

Na Nova área e no Editar forma, a área do polígono (em km², com uma casa) e o raio (em metros) saem do próprio desenho. É a única conta de geometria do protótipo: em todo o resto, distância, horário, atraso e km continuam vindo do mock (P-08). Sem ela, uma forma desenhada à mão livre não teria a medida que a lista mostra. A ferramenta inteira está em `../09-interacao/desenho-de-areas.md`.

## P-20 · A paginação de verdade, com o dado do mock

A paginação (C-154, com a seta da C-213) é uma peça só, a mesma em toda lista que pagina, e funciona com qualquer quantidade: com o mock do dia quase toda lista cabe numa página (só o total embaixo do cartão), e ela aparece de verdade no Log da semana (27 alterações, duas páginas), nos casos de volume (os Motivos com 26 e o Log de 90 dias, com dez páginas) e em qualquer lista que se encha num caso.

- A página vai pro endereço (`?pagina=2`), junto com o filtro e a ordem: o voltar do navegador volta pra mesma página. Filtrar e ordenar voltam pra página 1; trocar de página mantém o filtro, a ordem e a marcação e leva a lista pro topo, com o cabeçalho da tabela à vista.
- O mock responde na hora, então trocar de página não mostra o esqueleto: ele só aparece nos estados de carregando (o "se demorar" da regra).
- No celular, o Mostrar mais traz mais 20 no fim, e o que já veio vai pro endereço (`?mostrar=40`): voltar do detalhe devolve a lista com o que já veio, no mesmo ponto.

## P-21 · O X dos chips e o pedido do filtro que falta, usando

O X de todo chip (C-155) esvazia de verdade, e o pedido do filtro que falta (C-156) aparece usando, não só pelo `?ref=`:

- **A UC é global** (P-05): o X da UC esvazia a UC do protótipo inteiro, e toda tela pede a UC até alguém escolher de novo (no chip ou no botão do pedido, que abre a lista da UC). Recarregar volta a UC do mock.
- **A data e o período são da tela**: o X esvazia o chip daquela tela, a tela pede o que falta, e o botão do pedido abre o calendário do chip. O recorte vazio vai pro endereço, como o cheio.
- Os 20 estados do filtro que falta também abrem pelo `?ref=` e pelo palco, com a UC vazia só naquela tela.

## P-22 · As quatro telas que cresceram

O que a rodada de 20/11 trouxe funciona com o mock, como o resto (P-05): dentro da tela tudo funciona, nada se salva.

- **Envio de relatórios** (T04-12 a T04-16): a Nova assinatura valida e entra na lista; o histórico abre por assinatura; o Reenviar agora mostra o toast de que entrou na fila e grava a tentativa no histórico da tela. Nada é enviado de verdade (P-14).
- **Locais salvos e Tripulações** (T07-07 a T07-14): usar um local salvo preenche a consulta; o Gerenciar inclui, edita e tira locais na tela; o Importar em lote lê a planilha de verdade (`amostras/locais_carteira_b.csv` e `.xlsx`) e mostra o que entra e o que não entra; o endereço de residência fica mascarado no caso sem a permissão de tripulações (T07-13). Tripulações consulta o recorte do mock, e a linha abre a linha do tempo do veículo.
- **Eventos de condução** (T11-05 a T11-08): a aba lê o recorte do mock; a linha do veículo abre os eventos dele, com o atalho pro Replay naquele instante.
- **Os 13 relatórios** (T12): cada cartão abre o modal dele, com os filtros e o limite; o Exportar baixa a amostra do formato (P-07). A prévia do histórico de rastreio e o controle de velocidade leem o mock.
- **O marcador âmbar** das decisões em aberto (T07-08, T07-10, T07-11, T11-05 a T11-07 e T12-10) não entra no app (lei P9): a tela mostra o que vale até decidir (`08-handoff/pendencias-do-desenho.md`).

## P-23 · O `?ref=` abre o mapa no enquadre do quadro

Quem abre uma referência com mapa pelo endereço ou pelo palco vê o mapa no enquadre do quadro dela (o mesmo recorte da base, no mesmo zoom), com os nomes de via e de bairro postos pra aquela vista (C-20). Assim a foto do protótipo e o png do quadro mostram o mesmo pedaço de BH. Depois de aberto, o mapa responde ao gesto como sempre (`09-interacao/mapa.md`).

As decisões do protótipo que a construção ainda pedir seguem da P-25 em diante.

## P-24 · As fotos de fidelidade sem nada do palco

O teste de fidelidade fotografa com o toque emulado no tablet e no celular, e o toque mostraria a aba do palco na borda direita. As fotos abrem com `?ref=…&aviso=0&palco=0`: `palco=0` é de uso interno e faz o palco não montar (nem o aviso, nem a aba, nem o painel). Decidido na construção, em 28/11/2026, pra valer a regra de `palco.md` de que nenhuma foto tem um pixel do palco.
