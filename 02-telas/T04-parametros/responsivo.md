# Responsivo · T04 Parâmetros

No código a tela é uma só, com as faixas. Os quadros de tablet e de celular são a referência de aceite de cada faixa; a passada responsiva vem depois da tela pronta no desktop. As regras gerais (gaveta, folha de baixo, tabela em cartão, toque de 44) estão em `../responsivo.md`, na folha 05 (a casca) e na folha 17 (tablet e celular).

## Tablet · 1024 × 768, deitado

- A sidebar vai pra gaveta, pelo menu antes do nome (05). A barra cabe numa linha, com a UC inteira; em Motivos, a busca, a UC, Grupo, Foto, Status e Novo motivo.
- As seis abas e o dono da aba cabem numa linha, embaixo da barra.
- Modelos de ativo: o quadro desenha a tabela mais larga que o cartão, rolando de lado dentro dele, com a 1ª coluna presa (P8). Na construção, pela direção do Felipe de 29/11/2026 (a tabela cabe no cartão sem rolar de lado sempre que possível; a das Rotas é a régua), o ano e a operação descem pra segunda linha do modelo (`Modelo · ano · operação`, `2022 · Urbana`) e a tabela cabe nos 982 do cartão; o total fica fora do cartão (17). Desvio nomeado; as larguras de cada arranjo estão em `10-responsividade/telas/T04.md`.
- Motivos, Janelas de atividade, Notificações e Identidade e acesso: o desenho do computador na largura do tablet. Os dois canais de Notificações e os dois cartões de Identidade e acesso ficam lado a lado. A página rola no gesto, com a barra do sistema (C-211).
- Envio de relatórios: na tabela, Frequência e Horário viram uma coluna só, Quando (`Semanal · segunda · 07:00`, `Diário · 06:30`, `Mensal · dia 1 · 08:00`); o ativo do escopo fica com o código e a placa (`V-014 - MOB-4C21`); o Histórico da linha fica só com o ícone, com o nome acessível e a dica, ao lado do ⋯. A linha da barra encurta pra `O relatório chega por e-mail, no horário, sem ninguém entrar na plataforma`. O aviso, o total e a nota das tentativas ficam como no computador.
- Os modais são os mesmos, md de 720, centrados (17). A Nova assinatura não cabe na altura e rola por dentro, com o título e o rodapé presos (T04-13, P11).
- O toast do reenvio fica embaixo à direita, como no computador (T04-15).

## Celular · 390 × 844

Parâmetros é planejamento: no celular é consulta (17, seção 4). A barra tem a UC curta (`UC: BH`), com o X; em Motivos, a busca vai pra cima e o Filtros fica ao lado da UC, com Grupo, Foto e Status numa folha de baixo. As abas rolam de lado, e a aberta fica inteira à vista. O dono da aba vai pro topo do conteúdo, e embaixo dele, no lugar da ação, a linha com o ícone de monitor: `Criar e editar linhas fica no computador`, `Criar e editar motivos fica no computador`, `Criar e editar janelas fica no computador`, `Configurar canais e listas fica no computador`, `Criar e editar assinatura fica no computador`, `Editar fica no computador`. Cada linha de tabela vira cartão, com o rótulo de cada coluna (10).

- Modelos de ativo: um cartão por linha, com o modelo e a etiqueta base no título. O quadro não mostra o ano no cartão; está na lista de divergências da rodada, e o protótipo segue o quadro.
- Motivos: o nome no título, com a etiqueta do cliente, e o status embaixo dele.
- Janelas de atividade: a UO e o modelo no título, o status embaixo; a linha do que a aba faz vira frase, em cima dos cartões.
- Notificações: os dois canais, um embaixo do outro, e o histórico do dia em cartões, com a hora embaixo do destinatário. O quadro não mostra as listas de destinatários nem o Exportar.
- Identidade e acesso: a tabela vira um cartão, com o que cada parâmetro governa embaixo do valor.
- Envio de relatórios: o aviso perde o Ver o histórico e a frase do dono (`Histórico de rastreio falhou em 01/09, nas 3 tentativas.`), e a assinatura em falha vem no primeiro cartão, com a etiqueta Envio falhou e `3ª tentativa · toque pra ver o histórico`; depois vêm Controle de tripulações e Eventos de condução. Cada cartão traz Quando, Formato, Destinatários (numa linha só, `logistica@logminas.com.br e Thacyo Lima`) e Último envio. Tocar no cartão abre o histórico de envio numa folha de baixo, com o Reenviar agora largo no rodapé (T04-14). O toast do reenvio é o curto (`Histórico de rastreio sai de novo em alguns minutos.`), a 15 dos lados e 16 de baixo (T04-15). Sem assinatura, o vazio diz que a assinatura se cria no computador, sem o botão (T04-16).
- Os momentos de edição (T04-01, T04-02, T04-04, T04-06, T04-10, T04-11 e T04-13) não existem no celular: o quadro de cada um só guarda o lugar na ordem e diz o que fica no computador (17, seção 4).

| Referência | Como fica |
|---|---|
| T04-00 | Modelos de ativo · cartões |
| T04-01 | só no computador |
| T04-02 | só no computador |
| T04-03 | Motivos · cartões, com a busca e o Filtros |
| T04-04 | só no computador |
| T04-05 | Janelas de atividade · cartões |
| T04-06 | só no computador |
| T04-07 | Notificações · consulta |
| T04-08 | Identidade e acesso · consulta |
| T04-09 | sem acesso · a caixa no lugar dos cartões |
| T04-10 | só no computador |
| T04-11 | só no computador |
| T04-12 | Envio de relatórios · consulta, com a assinatura em falha no primeiro cartão |
| T04-13 | só no computador |
| T04-14 | histórico de envio · folha de baixo, com o Reenviar agora |
| T04-15 | reenviou · toast |
| T04-16 | sem assinatura · a caixa no lugar dos cartões, sem o botão |

## Os estados só do computador

Valem pela regra e pelo exemplo da folha 17, seção 5:

- **T04-17** (sem UC): no tablet, o pedido é o do computador, no lugar do conteúdo da aba, com o botão de criar apagado. No celular, o pedido numa caixa no lugar dos cartões, com o Escolher a UC; a barra fica, e o Filtros de Motivos continua abrindo a folha.
- **T04-19 e T04-20** (os 26 motivos): no tablet, o rodapé do computador, embaixo do cartão, de 20 em 20, com a seta de cada lado. No celular, os 20 primeiros e, depois do último cartão, `20 de 26 motivos` e o Mostrar mais, que traz os outros 6 embaixo, sem sair do lugar; com os 26 à vista, fica só o total (08, C-154).
- **T04-18** (a conta sem o WhatsApp ativado) não tem quadro em nenhum aparelho: o cartão do canal segue o lugar e o tamanho do Conectado em cada um.

O que vale entre os quadros e fora deles está em `../../10-responsividade/` (as faixas em `regras.md`, as larguras da conferência em `larguras.md`). O que a construção decidir a mais pra esta tela fica em `10-responsividade/telas/T04.md`.
