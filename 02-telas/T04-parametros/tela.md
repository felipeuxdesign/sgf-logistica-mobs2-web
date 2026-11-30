# T04 · Parâmetros

O que governa o resto do sistema: velocidade, paradas e custo por modelo de ativo, os motivos do app, as janelas de atividade, os canais de notificação, os relatórios que chegam sozinhos por e-mail e como o app do funcionário entra na base. São seis abas, cada uma um cadastro com dono, planejador ou administrador. A rodada de 20/11 trouxe a sexta, Envio de relatórios: cada assinatura gera um relatório no horário e manda por e-mail, sem ninguém entrar na plataforma.

Menu: Planejamento · Quadros: 20 no computador, 17 no tablet e 17 no celular · Tipo: consulta (caminho é a ordem do fluxo; consulta fica fora da sequência)

## Elemento-assinatura

Uma aba por cadastro, logo abaixo da barra, com o dono no fim da linha das abas; a barra muda com a aba e só Motivos filtra (16). Na aba Envio de relatórios, a assinatura que não está chegando fica marcada na lista, em vermelho, e o aviso entra no topo da aba.

## Chrome

- Casca da 04 no computador e da 05 no tablet e no celular. A UC na barra de cima, primeira peça (C-144), com o X que esvazia o chip (C-155); sem UC, a aba pede a UC no lugar do conteúdo (C-156, T04-17).
- Toolbar da 16, que abre com a UC e muda com a aba: em Modelos de ativo, Nova linha; em Motivos, Buscar motivo, Grupo, Foto e Status, e Novo motivo, com a folga no fim dos chips (C-143 revista); em Janelas de atividade, Nova janela; em Notificações, a linha com o cadeado (`Configurar o canal é permissão de administrador`); em Envio de relatórios, a linha do que a aba faz e Nova assinatura; em Identidade e acesso, Editar. Sem permissão, a barra fica só com a UC (T04-09).
- Abas da 08, numa linha embaixo da barra, com `Dono da aba: planejador` ou `administrador` e o cadeado no fim da linha. O dono tem a dica `Quem responde por esta aba`.
- Tabelas da 10, cada uma com uma altura de linha (C-212): de 52 em Modelos de ativo (a velocidade tem duas linhas), Janelas de atividade (a UO e o modelo), Envio de relatórios (o relatório e o escopo, os destinatários) e nos dois históricos (o de envios do T04-07 e o da assinatura, no T04-14); de 40 em Motivos, nas listas de destinatários e em Identidade e acesso. A ajuda por ícone (ⓘ) fica no cabeçalho de Operação, Parada não prevista, Atendimento, Capacidade e Custo por km, de Grupo e Quem escolhe e de Destinatários.
- A paginação de 20 em 20 com o rodapé embaixo do cartão, fora dele (C-154, com a seta da C-213), nas quatro abas de lista: Modelos de ativo, Motivos, Janelas de atividade e Envio de relatórios (R15). Com o mock do dia cabem numa página e o rodapé mostra só o total (`6 linhas`, `18 motivos`, `4 janelas`, `3 assinaturas`); com 26 motivos são duas páginas, com a faixa, os números e uma seta de cada lado (T04-19 e T04-20). Notificações e Identidade e acesso não paginam: são abas de ajuste e vêm inteiras (R14, P10).
- A rolagem (C-211, C-216): quando o conteúdo da aba passa da janela, a página rola com a topbar, a barra, as abas e o cabeçalho da tabela presos, e a barra de rolagem aparece na borda da janela, começando embaixo das abas (T04-07, T04-19). O corpo do modal rola por dentro, com o título e o rodapé presos, quando não cabe na altura (T04-13 no tablet). No tablet e no celular a barra é a do sistema, no gesto.
- Modal md da 09, de 720, em todos os modais da tela: Configurar, Nova linha, Novo motivo, Nova janela, Nova lista, Editar identidade e acesso, Nova assinatura e o Histórico de envio. Aviso da 09 no topo da aba Envio de relatórios e dentro do Histórico de envio; toast da 09, embaixo à direita, no reenvio (T04-15). Interruptores, opções e alternadores da 08.

## Semente

Com que dado a tela abre no protótipo:

A aba Modelos de ativo, com a UC Operação Belo Horizonte e o VUC 3/4 · 2022 · Urbana do V-014 como linha base. Cada aba vai pro endereço (P-03); a aba Envio de relatórios abre com as três assinaturas do mock, a do Histórico de rastreio em falha desde 01/09.

## Regras

As regras do card da T04, na ordem do canvas, com o título e o texto como estão nele.

**R1 · Cada aba é um cadastro com dono.** A linha das abas diz o dono de cada uma, planejador ou administrador. A barra abre com a UC e muda com a aba, e só Motivos tem filtro.

**R2 · Modelo, ano e operação formam uma linha.** Cada linha guarda o limite de velocidade com a tolerância, o tempo de parada não prevista, a capacidade em volumes e o custo por km. A ordem é a do porte e, dentro dele, o ano mais novo primeiro.

**R3 · Nova linha nasce copiando outra.** Escolhe-se o modelo, o ano e a operação, e os valores vêm da linha copiada para ajustar. O custo por km alimenta o custo previsto de Rotas e da Programação do dia.

**R4 · Motivos abre por grupo, na ordem em que o app pergunta.** Dentro do grupo, o mais usado nos últimos 30 dias vem primeiro, e o cabeçalho ordena por qualquer coluna. Cada motivo diz o grupo, quem escolhe e se pede foto.

**R5 · Janelas vigentes vêm primeiro, por UO.** Cada janela tem a UO, o modelo, o horário, os dias e o início da vigência. A de vigência vencida vai para o fim da lista.

**R6 · A aba Notificações é a mesma com qualquer provedor.** O provedor do WhatsApp não aparece, porque é integração da Mobs2. O Exportar do histórico baixa em Excel os envios do dia mostrado, direto, sem modal.

**R7 · Conta sem WhatsApp manda tudo por e-mail.** O cartão do canal diz Não ativado, e os alertas saem por e-mail para as mesmas listas. Quando o WhatsApp é ativado, o pedido de opt-in sai sozinho para os números.

**R8 · A lista de destinatários tem pessoas, uma a uma.** Adicionar pessoa abre a linha no fim, com o foco no nome. Opt-in e só e-mail são da pessoa, não da lista. Lista usada em área não se exclui, e a dica diz em quantas.

**R9 · Identidade e acesso só edita o que é da operação.** Mudam só as UOs que o app atende e a sessão no aparelho; o resto fica para leitura, com o porquê. Vale no próximo login: quem já entrou segue até a sessão vencer.

**R10 · A aba do administrador fica fechada para os outros perfis.** A aba e o dono continuam visíveis, o conteúdo vira o estado sem permissão e a barra fica só com a UC, porque não há ação.

**R11 · Envio de relatórios é assinatura, uma por linha.** Cada assinatura diz o relatório, o escopo, a frequência, o horário, o formato, os destinatários, o último envio e a situação. O escopo usa os filtros do relatório, e cada pessoa só recebe o que o perfil dela vê.

**R12 · Envio que falha tenta três vezes e avisa.** São três tentativas, com 15 minutos entre elas. Depois, a assinatura fica marcada na lista, o aviso entra no topo da aba e o dono dela é avisado. O histórico guarda entregue, falhou e bloqueado.

**R13 · Reenviar agora gera o relatório de novo.** O histórico de cada assinatura tem o Reenviar agora, que gera o arquivo com o mesmo escopo e manda aos mesmos destinatários. O toast confirma que entrou na fila.

**R14 · A aba Notificações não pagina, e a página rola.** As listas de destinatários e o histórico do dia vêm inteiros. Quando passam da janela, a página rola com a barra e as abas presas, e a barra de rolagem aparece na borda da janela (10).

**R15 · Cada lista de aba abre paginada, de 20 em 20.** Modelos de ativo, Motivos, Janelas de atividade e Envio de relatórios: o total fica embaixo da lista; com mais de uma página, a faixa, os números das páginas e uma seta de cada lado (10). Com 26 motivos são duas páginas (T04-19 e T04-20).

**R16 · Sem UC, a aba pede a UC.** O X da UC esvazia o chip. As abas ficam, o conteúdo da aba dá lugar ao pedido, com o Escolher a UC, e o botão de criar apaga, dizendo o que falta (16).

## Quadros

A referência oficial de cada tela, momento e estado, no tamanho do aparelho. O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador.

| Referência | Tipo | O quê | Desktop | Tablet | Celular |
|---|---|---|---|---|---|
| T04-00 | tela | Modelos de ativo | [png](quadros/desktop/png/00-tela-modelos-de-ativo.png) · [html](quadros/desktop/html/00-tela-modelos-de-ativo.html) | [png](quadros/tablet/png/00-tela-modelos-de-ativo.png) · [html](quadros/tablet/html/00-tela-modelos-de-ativo.html) | [png](quadros/celular/png/00-tela-modelos-de-ativo.png) · [html](quadros/celular/html/00-tela-modelos-de-ativo.html) |
| T04-01 | momento | configurar uma linha | [png](quadros/desktop/png/01-momento-configurar-uma-linha.png) · [html](quadros/desktop/html/01-momento-configurar-uma-linha.html) | [png](quadros/tablet/png/01-momento-configurar-uma-linha.png) · [html](quadros/tablet/html/01-momento-configurar-uma-linha.html) | [png](quadros/celular/png/01-momento-configurar-uma-linha.png) · [html](quadros/celular/html/01-momento-configurar-uma-linha.html) |
| T04-02 | momento | nova linha de parâmetros | [png](quadros/desktop/png/02-momento-nova-linha-de-parametros.png) · [html](quadros/desktop/html/02-momento-nova-linha-de-parametros.html) | [png](quadros/tablet/png/02-momento-nova-linha-de-parametros.png) · [html](quadros/tablet/html/02-momento-nova-linha-de-parametros.html) | [png](quadros/celular/png/02-momento-nova-linha-de-parametros.png) · [html](quadros/celular/html/02-momento-nova-linha-de-parametros.html) |
| T04-03 | momento | Motivos | [png](quadros/desktop/png/03-momento-motivos.png) · [html](quadros/desktop/html/03-momento-motivos.html) | [png](quadros/tablet/png/03-momento-motivos.png) · [html](quadros/tablet/html/03-momento-motivos.html) | [png](quadros/celular/png/03-momento-motivos.png) · [html](quadros/celular/html/03-momento-motivos.html) |
| T04-04 | momento | novo motivo | [png](quadros/desktop/png/04-momento-novo-motivo.png) · [html](quadros/desktop/html/04-momento-novo-motivo.html) | [png](quadros/tablet/png/04-momento-novo-motivo.png) · [html](quadros/tablet/html/04-momento-novo-motivo.html) | [png](quadros/celular/png/04-momento-novo-motivo.png) · [html](quadros/celular/html/04-momento-novo-motivo.html) |
| T04-05 | momento | Janelas de atividade | [png](quadros/desktop/png/05-momento-janelas-de-atividade.png) · [html](quadros/desktop/html/05-momento-janelas-de-atividade.html) | [png](quadros/tablet/png/05-momento-janelas-de-atividade.png) · [html](quadros/tablet/html/05-momento-janelas-de-atividade.html) | [png](quadros/celular/png/05-momento-janelas-de-atividade.png) · [html](quadros/celular/html/05-momento-janelas-de-atividade.html) |
| T04-06 | momento | nova janela de atividade | [png](quadros/desktop/png/06-momento-nova-janela-de-atividade.png) · [html](quadros/desktop/html/06-momento-nova-janela-de-atividade.html) | [png](quadros/tablet/png/06-momento-nova-janela-de-atividade.png) · [html](quadros/tablet/html/06-momento-nova-janela-de-atividade.html) | [png](quadros/celular/png/06-momento-nova-janela-de-atividade.png) · [html](quadros/celular/html/06-momento-nova-janela-de-atividade.html) |
| T04-07 | momento | Notificações | [png](quadros/desktop/png/07-momento-notificacoes.png) · [html](quadros/desktop/html/07-momento-notificacoes.html) | [png](quadros/tablet/png/07-momento-notificacoes.png) · [html](quadros/tablet/html/07-momento-notificacoes.html) | [png](quadros/celular/png/07-momento-notificacoes.png) · [html](quadros/celular/html/07-momento-notificacoes.html) |
| T04-08 | momento | Identidade e acesso | [png](quadros/desktop/png/08-momento-identidade-e-acesso.png) · [html](quadros/desktop/html/08-momento-identidade-e-acesso.html) | [png](quadros/tablet/png/08-momento-identidade-e-acesso.png) · [html](quadros/tablet/html/08-momento-identidade-e-acesso.html) | [png](quadros/celular/png/08-momento-identidade-e-acesso.png) · [html](quadros/celular/html/08-momento-identidade-e-acesso.html) |
| T04-09 | estado | aba do administrador, sem acesso | [png](quadros/desktop/png/09-estado-aba-do-administrador-sem-acesso.png) · [html](quadros/desktop/html/09-estado-aba-do-administrador-sem-acesso.html) | [png](quadros/tablet/png/09-estado-aba-do-administrador-sem-acesso.png) · [html](quadros/tablet/html/09-estado-aba-do-administrador-sem-acesso.html) | [png](quadros/celular/png/09-estado-aba-do-administrador-sem-acesso.png) · [html](quadros/celular/html/09-estado-aba-do-administrador-sem-acesso.html) |
| T04-10 | momento | nova lista de destinatários | [png](quadros/desktop/png/10-momento-nova-lista-de-destinatarios.png) · [html](quadros/desktop/html/10-momento-nova-lista-de-destinatarios.html) | [png](quadros/tablet/png/10-momento-nova-lista-de-destinatarios.png) · [html](quadros/tablet/html/10-momento-nova-lista-de-destinatarios.html) | [png](quadros/celular/png/10-momento-nova-lista-de-destinatarios.png) · [html](quadros/celular/html/10-momento-nova-lista-de-destinatarios.html) |
| T04-11 | momento | editar identidade e acesso | [png](quadros/desktop/png/11-momento-editar-identidade-e-acesso.png) · [html](quadros/desktop/html/11-momento-editar-identidade-e-acesso.html) | [png](quadros/tablet/png/11-momento-editar-identidade-e-acesso.png) · [html](quadros/tablet/html/11-momento-editar-identidade-e-acesso.html) | [png](quadros/celular/png/11-momento-editar-identidade-e-acesso.png) · [html](quadros/celular/html/11-momento-editar-identidade-e-acesso.html) |
| T04-12 | momento | Envio de relatórios, com uma assinatura em falha | [png](quadros/desktop/png/12-momento-envio-de-relatorios-com-uma-assinatura-em-falha.png) · [html](quadros/desktop/html/12-momento-envio-de-relatorios-com-uma-assinatura-em-falha.html) | [png](quadros/tablet/png/12-momento-envio-de-relatorios-com-uma-assinatura-em-falha.png) · [html](quadros/tablet/html/12-momento-envio-de-relatorios-com-uma-assinatura-em-falha.html) | [png](quadros/celular/png/12-momento-envio-de-relatorios-com-uma-assinatura-em-falha.png) · [html](quadros/celular/html/12-momento-envio-de-relatorios-com-uma-assinatura-em-falha.html) |
| T04-13 | momento | nova assinatura | [png](quadros/desktop/png/13-momento-nova-assinatura.png) · [html](quadros/desktop/html/13-momento-nova-assinatura.html) | [png](quadros/tablet/png/13-momento-nova-assinatura.png) · [html](quadros/tablet/html/13-momento-nova-assinatura.html) | [png](quadros/celular/png/13-momento-nova-assinatura.png) · [html](quadros/celular/html/13-momento-nova-assinatura.html) |
| T04-14 | momento | histórico de envio da assinatura que falhou | [png](quadros/desktop/png/14-momento-historico-de-envio-da-assinatura-que-falhou.png) · [html](quadros/desktop/html/14-momento-historico-de-envio-da-assinatura-que-falhou.html) | [png](quadros/tablet/png/14-momento-historico-de-envio-da-assinatura-que-falhou.png) · [html](quadros/tablet/html/14-momento-historico-de-envio-da-assinatura-que-falhou.html) | [png](quadros/celular/png/14-momento-historico-de-envio-da-assinatura-que-falhou.png) · [html](quadros/celular/html/14-momento-historico-de-envio-da-assinatura-que-falhou.html) |
| T04-15 | momento | reenviou · toast | [png](quadros/desktop/png/15-momento-reenviou-toast.png) · [html](quadros/desktop/html/15-momento-reenviou-toast.html) | [png](quadros/tablet/png/15-momento-reenviou-toast.png) · [html](quadros/tablet/html/15-momento-reenviou-toast.html) | [png](quadros/celular/png/15-momento-reenviou-toast.png) · [html](quadros/celular/html/15-momento-reenviou-toast.html) |
| T04-16 | estado | Envio de relatórios sem assinatura | [png](quadros/desktop/png/16-estado-envio-de-relatorios-sem-assinatura.png) · [html](quadros/desktop/html/16-estado-envio-de-relatorios-sem-assinatura.html) | [png](quadros/tablet/png/16-estado-envio-de-relatorios-sem-assinatura.png) · [html](quadros/tablet/html/16-estado-envio-de-relatorios-sem-assinatura.html) | [png](quadros/celular/png/16-estado-envio-de-relatorios-sem-assinatura.png) · [html](quadros/celular/html/16-estado-envio-de-relatorios-sem-assinatura.html) |
| T04-17 | estado | sem UC · a aba pede a UC | [png](quadros/desktop/png/17-estado-sem-uc-a-aba-pede-a-uc.png) · [html](quadros/desktop/html/17-estado-sem-uc-a-aba-pede-a-uc.html) | só no computador (folha 17, seção 5) | só no computador (folha 17, seção 5) |
| T04-18 | estado | a conta sem o WhatsApp ativado, na aba Notificações (até 23/11 era o T04-12) | sem quadro, porque só o conteúdo muda (C-83) | sem quadro | sem quadro |
| T04-19 | estado | Motivos com 26 · a 1ª página, de 20, rolada até o fim | [png](quadros/desktop/png/19-estado-motivos-com-26-a-1a-pagina-de-20-rolada-ate-o-fim.png) · [html](quadros/desktop/html/19-estado-motivos-com-26-a-1a-pagina-de-20-rolada-ate-o-fim.html) | só no computador (caso de volume) | só no computador (caso de volume) |
| T04-20 | estado | Motivos com 26 · a 2ª página, do 21 ao 26 | [png](quadros/desktop/png/20-estado-motivos-com-26-a-2a-pagina-do-21-ao-26.png) · [html](quadros/desktop/html/20-estado-motivos-com-26-a-2a-pagina-do-21-ao-26.html) | só no computador (caso de volume) | só no computador (caso de volume) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o que muda no tablet e no celular, em `responsivo.md`; o movimento, em `animacao.md`; o que cada controle faz, em `../../09-interacao/telas/T04.md`.
