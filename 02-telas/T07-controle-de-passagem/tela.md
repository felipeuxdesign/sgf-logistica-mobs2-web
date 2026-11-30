# T07 · Controle de passagem

Quem passou por um lugar num período, e o que as tripulações fizeram fora do previsto. A tela tem duas abas. **Consulta por ponto** é consulta, não filtro: escolhe-se a UO, o local (no mapa, pela busca ou por um local salvo da UO), o raio e o período, e aplica. A consulta e as passagens dividem o mesmo painel, uma embaixo da outra; o card da passagem abre no mapa, com o trecho de 5 min antes a 5 min depois parado, e o Abrir no Replay leva pro Replay (C-224). Os locais salvos são da UO: a operação gerencia e importa em lote, e a residência de colaborador é dado pessoal. **Tripulações** é tela de lista: junta, por UO, ativo e tripulação, as paradas em residência, os desvios de rota, as devoluções por falta de tempo e o motor ocioso, e cada linha abre a linha do tempo do veículo.

Menu: Monitoramento · Quadros: 17 no computador, 14 no tablet e 14 no celular · Tipo: consulta (caminho é a ordem do fluxo; consulta fica fora da sequência)

## Elemento-assinatura

O ponto com o raio no mapa e quem cruzou, na cor de série de cada ativo (12). Um painel só, com a consulta em cima e as passagens embaixo; escolher uma passagem abre o card dela no mapa, com o trecho de 5 min antes a 5 min depois e uma rodela em cada posicionamento. Não tem player (C-224). Em Tripulações, a tabela por tripulação, em que a linha abre o dia do veículo.

## Chrome

Casca da 04 · a UC na barra de cima, primeira peça (C-144), com o X, como todo chip preenchido (C-155) · a barra vem antes das abas (C-145) e muda com a aba:

- **Consulta por ponto**: só a UC e a nota `O ponto se define aqui, na consulta, e pode ser qualquer lugar do mapa`. Os favoritos não ficam na barra: ficam no fim do painel (regra 9). A folha 16 ainda mostra Meus favoritos e Salvar como favorito na barra; vale o quadro.
- **Tripulações**: UC, UO, Período e Mais filtros (com Ativo e Com ocorrência), e à direita Enviar por e-mail e Exportar (07, 16).

As abas `Consulta por ponto` e `Tripulações` ficam embaixo da barra (08).

**Consulta por ponto**: painel de 320 à esquerda, como no Ao vivo, com o título `Ponto de controle` e o selo (`Defina o ponto` em âmbar, `Pronto` em verde), e o rodapé preso com Limpar e Aplicar (Cancelar e Aplicar quando a consulta aplicada reabre) · mapa de 888 × 864, com o zoom e o Centralizar em cima à direita (11) e a dica do que fazer no alto · card do ativo (12). Os campos são os da 08 (lista de escolha, data, hora e número com os botões de mais e de menos); o local salvo abre a lista da UO separada por tipo (13, Local salvo e dado pessoal). O painel rola por dentro, com a barra própria e o título preso, e o mapa fica (regra 7, C-211, C-216). Período de um dia: a linha mostra só as horas; de mais de um dia, a data entra junto da hora (`16/09 22:00 a 17/09 06:00`).

**Locais salvos**: o Gerenciar locais salvos abre o modal da 09, de 1120, com o aviso de dado pessoal e a tabela da 10 (Local, Tipo, UO, Endereço, Raio, Status e o ⋯). A lista não pagina: com mais locais do que cabem, rola dentro do corpo do modal (C-211), e o rodapé do modal conta os locais (`7 locais · 6 ativos`). O Importar locais abre o modal de 720, com o envio de arquivo da 08 e o Baixar modelo.

**Tripulações**: a página rola, com a topbar, a barra e as abas presas · dois avisos (09), quatro indicadores (10) e a tabela `Por tripulação`, de linha de 52, porque cada célula tem duas linhas (C-212) · paginada de 20 em 20, com o rodapé embaixo do cartão (C-154, C-213); com as 6 tripulações do mock, só o total (`6 tripulações`) · a linha abre a linha do tempo do veículo num modal de 720 (10, Listas de leitura).

As decisões em aberto da rodada de 20/11 têm o marcador âmbar no canvas, que não entra no app (lei P9): os locais salvos são da UO ou de cada usuário (T07-08), e a regional, o desvio de rota e o motor ocioso, que dependem de cadastro novo (T07-10 e T07-11). Até decidir, vale: os locais salvos valem pra UO inteira (a torre toda enxerga, e só quem tem a permissão de tripulações vê o endereço de residência); a regional agrupa UOs; o desvio é a distância do traçado acima do limite por mais que a tolerância, por modelo · ano · operação; e o motor ocioso usa 2,4 L por hora e R$ 6,19 o litro. A tela mostra o que vale e nunca o marcador.

## Semente

Com que dado a tela abre no protótipo:

Na aba Consulta por ponto, a consulta do cruzamento do Anel com a Amazonas aplicada, com as 4 passagens (29/11). Sem consulta, como no `?ref=T07-00`, a UO do usuário (CD Barreiro) e o dia de hoje, sem local, com o raio padrão de 100 m (`passagem.json`, `abertura`). O caminho feliz marca o cruzamento do Anel com a Amazonas, o mesmo ponto e raio da A-02 (900 m, CD Contagem, 17/09 de 06:00 a 11:20), salva o favorito e aplica. Tripulações abre com a UC e o período de 17/08 a 16/09/2026, sem UO (`passagem.json`, `tripulacoes`).

## Regras

As regras do card de comportamento da tela, na ordem do canvas. O que cada controle faz quando o quadro não mostra está em `09-interacao/telas/T07.md`.

**R1 · Controle de passagem é consulta, não filtro.** Escolhem-se UO, local, raio e período, e nada roda antes do Aplicar. A tela abre com a consulta do Anel com a Amazonas aplicada. O selo diz se falta o ponto; sem ele, Aplicar fica bloqueado.

**R2 · O local se marca no mapa, pela busca ou por um local salvo.** O ponto e a borda do raio arrastam no mapa, e o campo do raio acompanha, de 50 a 5.000 metros. Marcado o ponto, a coordenada aparece embaixo do endereço. A hora de início e a de fim são opcionais.

**R3 · Aplicar fecha a consulta num resumo.** O resumo fica com Editar, e as passagens sobem para o mesmo painel, pela hora de entrada. O mapa mostra os trajetos e onde cada ativo cruzou o raio.

**R4 · A data só entra na linha quando o período passa de um dia.** Em período de um dia, a passagem mostra só as horas de entrada e saída; em mais de um dia, a data entra junto de cada hora.

**R5 · Escolher uma passagem abre o card e o trecho.** O card abre no mapa com data, velocidade média, endereço e rota, e o trecho fica parado, com uma rodela em cada posicionamento, a entrada e a saída; toda passagem tem os posicionamentos, e a em curso acaba onde o veículo está (T07-18, T07-19). O X e o Esc fecham.

**R6 · Mexer na consulta aplicada apaga o resultado até aplicar.** Editar, ou arrastar o ponto ou a borda, reabre a consulta no lugar do resumo, com a lista apagada embaixo. Cancelar fecha sem mudar nada.

**R7 · O painel rola por dentro, e o mapa fica.** Com a consulta reaberta e a lista embaixo, o conteúdo passa da altura do painel: ele rola com o título preso e a barra dentro dele, e o mapa não acompanha.

**R8 · Exportar leva o recorte da consulta.** O modal Passagem no local já abre com o local, o raio e o período aplicados na consulta. O formato é PDF ou Excel, e o limite é 7 dias.

**R9 · Os favoritos ficam no fim do painel.** O favorito guarda o ponto e o raio com um nome, salvo no fim da consulta, e vira uma etiqueta embaixo do campo. Tocar na etiqueta repete a consulta; o x apaga.

**R10 · Consulta sem passagem mantém o ponto e o raio.** O resumo fica com Editar, e o lugar da lista vira o sem resultado, dizendo o que mudar. O mapa fica com o ponto e o raio, sem trajeto.

**R11 · Os locais salvos são da UO.** A lista traz portaria, balança, posto, cliente e residência de colaborador, e Gerenciar locais salvos abre todos, com importação em lote por planilha. Enquanto a decisão não fecha, a lista vale para a UO inteira.

**R12 · Residência de colaborador é dado pessoal.** Onde ela aparece, o aviso diz a finalidade. O endereço só aparece para quem tem a permissão de tripulações; para os outros perfis fica mascarado, e a consulta entra no Log.

**R13 · Tripulações junta o que já existe.** A aba consolida por UO, ativo e tripulação as paradas em residência, os desvios de rota, as devoluções por falta de tempo e o motor ocioso, em litros e reais. Nada disso é coleta nova no app.

**R14 · A linha abre a linha do tempo do veículo.** O modal mostra o dia do veículo com os eventos que explicam a devolução, na mesma linha do tempo da Gestão de viagens, e leva ao Replay. Enviar por e-mail cria a assinatura em Parâmetros.

**R15 · Tripulações abre paginada, de 20 em 20.** O total fica embaixo da lista, depois dos números (10). O resultado da consulta por ponto é lista de painel e rola.

**R16 · Sem UC, a consulta pede a UC; sem período, Tripulações pede o período.** O X esvazia o chip. Sem UC, o painel da consulta dá lugar ao pedido e o mapa fica sem UO; em Tripulações, sem período, a lista dá lugar ao pedido do período, e Exportar e Enviar apagam (16).

## Quadros

A referência oficial de cada tela, momento e estado, no tamanho do aparelho. O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador. Quando o quadro do aparelho tem outra descrição, ela vem depois dos links.

| Referência | Tipo | O quê | Desktop | Tablet | Celular |
|---|---|---|---|---|---|
| T07-00 | tela | sem consulta | [png](quadros/desktop/png/00-tela-sem-consulta.png) · [html](quadros/desktop/html/00-tela-sem-consulta.html) | [png](quadros/tablet/png/00-tela-sem-consulta.png) · [html](quadros/tablet/html/00-tela-sem-consulta.html) | [png](quadros/celular/png/00-tela-sem-consulta.png) · [html](quadros/celular/html/00-tela-sem-consulta.html) · a consulta na folha |
| T07-01 | momento | local marcado, com a coordenada, antes de aplicar | [png](quadros/desktop/png/01-momento-local-marcado-com-a-coordenada-antes-de-aplicar.png) · [html](quadros/desktop/html/01-momento-local-marcado-com-a-coordenada-antes-de-aplicar.html) | [png](quadros/tablet/png/01-momento-local-marcado-com-a-coordenada-antes-de-aplicar.png) · [html](quadros/tablet/html/01-momento-local-marcado-com-a-coordenada-antes-de-aplicar.html) | [png](quadros/celular/png/01-momento-local-marcado-com-a-coordenada-antes-de-aplicar.png) · [html](quadros/celular/html/01-momento-local-marcado-com-a-coordenada-antes-de-aplicar.html) |
| T07-02 | momento | resultado embaixo do resumo | [png](quadros/desktop/png/02-momento-resultado-embaixo-do-resumo.png) · [html](quadros/desktop/html/02-momento-resultado-embaixo-do-resumo.html) | [png](quadros/tablet/png/02-momento-resultado-embaixo-do-resumo.png) · [html](quadros/tablet/html/02-momento-resultado-embaixo-do-resumo.html) | [png](quadros/celular/png/02-momento-resultado-embaixo-do-resumo.png) · [html](quadros/celular/html/02-momento-resultado-embaixo-do-resumo.html) |
| T07-03 | momento | passagem aberta, com o trecho no mapa | [png](quadros/desktop/png/03-momento-passagem-aberta-com-o-trecho-no-mapa.png) · [html](quadros/desktop/html/03-momento-passagem-aberta-com-o-trecho-no-mapa.html) | [png](quadros/tablet/png/03-momento-passagem-aberta-com-o-trecho-no-mapa.png) · [html](quadros/tablet/html/03-momento-passagem-aberta-com-o-trecho-no-mapa.html) | [png](quadros/celular/png/03-momento-passagem-aberta-com-o-trecho-no-mapa.png) · [html](quadros/celular/html/03-momento-passagem-aberta-com-o-trecho-no-mapa.html) |
| T07-04 | momento | editando a consulta, a lista embaixo | [png](quadros/desktop/png/04-momento-editando-a-consulta-a-lista-embaixo.png) · [html](quadros/desktop/html/04-momento-editando-a-consulta-a-lista-embaixo.html) | [png](quadros/tablet/png/04-momento-editando-a-consulta-a-lista-embaixo.png) · [html](quadros/tablet/html/04-momento-editando-a-consulta-a-lista-embaixo.html) | [png](quadros/celular/png/04-momento-editando-a-consulta-a-lista-embaixo.png) · [html](quadros/celular/html/04-momento-editando-a-consulta-a-lista-embaixo.html) |
| T07-05 | momento | favorito salvo, no fim do painel | [png](quadros/desktop/png/05-momento-favorito-salvo-no-fim-do-painel.png) · [html](quadros/desktop/html/05-momento-favorito-salvo-no-fim-do-painel.html) | [png](quadros/tablet/png/05-momento-favorito-salvo-no-fim-do-painel.png) · [html](quadros/tablet/html/05-momento-favorito-salvo-no-fim-do-painel.html) | [png](quadros/celular/png/05-momento-favorito-salvo-no-fim-do-painel.png) · [html](quadros/celular/html/05-momento-favorito-salvo-no-fim-do-painel.html) · no fim da consulta |
| T07-06 | estado | consulta sem passagem | [png](quadros/desktop/png/06-estado-consulta-sem-passagem.png) · [html](quadros/desktop/html/06-estado-consulta-sem-passagem.html) | [png](quadros/tablet/png/06-estado-consulta-sem-passagem.png) · [html](quadros/tablet/html/06-estado-consulta-sem-passagem.html) | [png](quadros/celular/png/06-estado-consulta-sem-passagem.png) · [html](quadros/celular/html/06-estado-consulta-sem-passagem.html) |
| T07-07 | momento | ou usar local salvo: a lista da UO | [png](quadros/desktop/png/07-momento-ou-usar-local-salvo-a-lista-da-uo.png) · [html](quadros/desktop/html/07-momento-ou-usar-local-salvo-a-lista-da-uo.html) | [png](quadros/tablet/png/07-momento-ou-usar-local-salvo-a-lista-da-uo.png) · [html](quadros/tablet/html/07-momento-ou-usar-local-salvo-a-lista-da-uo.html) | [png](quadros/celular/png/07-momento-ou-usar-local-salvo-a-lista-da-uo.png) · [html](quadros/celular/html/07-momento-ou-usar-local-salvo-a-lista-da-uo.html) · folha de baixo |
| T07-08 | momento | gerenciar locais salvos | [png](quadros/desktop/png/08-momento-gerenciar-locais-salvos.png) · [html](quadros/desktop/html/08-momento-gerenciar-locais-salvos.html) | [png](quadros/tablet/png/08-momento-gerenciar-locais-salvos.png) · [html](quadros/tablet/html/08-momento-gerenciar-locais-salvos.html) | [png](quadros/celular/png/08-momento-gerenciar-locais-salvos.png) · [html](quadros/celular/html/08-momento-gerenciar-locais-salvos.html) · o quadro diz que fica no computador |
| T07-09 | momento | importar locais em lote | [png](quadros/desktop/png/09-momento-importar-locais-em-lote.png) · [html](quadros/desktop/html/09-momento-importar-locais-em-lote.html) | [png](quadros/tablet/png/09-momento-importar-locais-em-lote.png) · [html](quadros/tablet/html/09-momento-importar-locais-em-lote.html) | [png](quadros/celular/png/09-momento-importar-locais-em-lote.png) · [html](quadros/celular/html/09-momento-importar-locais-em-lote.html) · o quadro diz que fica no computador |
| T07-10 | tela | Tripulações: por UO, ativo e tripulação | [png](quadros/desktop/png/10-tela-tripulacoes-por-uo-ativo-e-tripulacao.png) · [html](quadros/desktop/html/10-tela-tripulacoes-por-uo-ativo-e-tripulacao.html) | [png](quadros/tablet/png/10-tela-tripulacoes-por-uo-ativo-e-tripulacao.png) · [html](quadros/tablet/html/10-tela-tripulacoes-por-uo-ativo-e-tripulacao.html) · a tabela rola dentro do cartão | [png](quadros/celular/png/10-tela-tripulacoes-por-uo-ativo-e-tripulacao.png) · [html](quadros/celular/html/10-tela-tripulacoes-por-uo-ativo-e-tripulacao.html) · cada tripulação vira cartão |
| T07-11 | momento | a linha do tempo do veículo | [png](quadros/desktop/png/11-momento-a-linha-do-tempo-do-veiculo.png) · [html](quadros/desktop/html/11-momento-a-linha-do-tempo-do-veiculo.html) | [png](quadros/tablet/png/11-momento-a-linha-do-tempo-do-veiculo.png) · [html](quadros/tablet/html/11-momento-a-linha-do-tempo-do-veiculo.html) | [png](quadros/celular/png/11-momento-a-linha-do-tempo-do-veiculo.png) · [html](quadros/celular/html/11-momento-a-linha-do-tempo-do-veiculo.html) · tela cheia |
| T07-13 | estado | locais salvos sem a permissão de tripulações: o endereço mascarado | [png](quadros/desktop/png/13-estado-locais-salvos-sem-a-permissao-de-tripulacoes-o-endereco-mascarado.png) · [html](quadros/desktop/html/13-estado-locais-salvos-sem-a-permissao-de-tripulacoes-o-endereco-mascarado.html) | [png](quadros/tablet/png/13-estado-locais-salvos-sem-a-permissao-de-tripulacoes-o-endereco-mascarado.png) · [html](quadros/tablet/html/13-estado-locais-salvos-sem-a-permissao-de-tripulacoes-o-endereco-mascarado.html) | [png](quadros/celular/png/13-estado-locais-salvos-sem-a-permissao-de-tripulacoes-o-endereco-mascarado.png) · [html](quadros/celular/html/13-estado-locais-salvos-sem-a-permissao-de-tripulacoes-o-endereco-mascarado.html) · o quadro diz que fica no computador |
| T07-14 | estado | Tripulações sem ocorrência no recorte | [png](quadros/desktop/png/14-estado-tripulacoes-sem-ocorrencia-no-recorte.png) · [html](quadros/desktop/html/14-estado-tripulacoes-sem-ocorrencia-no-recorte.html) | [png](quadros/tablet/png/14-estado-tripulacoes-sem-ocorrencia-no-recorte.png) · [html](quadros/tablet/html/14-estado-tripulacoes-sem-ocorrencia-no-recorte.html) | [png](quadros/celular/png/14-estado-tripulacoes-sem-ocorrencia-no-recorte.png) · [html](quadros/celular/html/14-estado-tripulacoes-sem-ocorrencia-no-recorte.html) |
| T07-15 | estado | sem UC · o painel pede a UC | [png](quadros/desktop/png/15-estado-sem-uc-o-painel-pede-a-uc.png) · [html](quadros/desktop/html/15-estado-sem-uc-o-painel-pede-a-uc.html) | só no computador (folha 17, seção 5) | só no computador (folha 17, seção 5) |
| T07-16 | estado | Tripulações sem período · a tela pede o período | [png](quadros/desktop/png/16-estado-tripulacoes-sem-periodo-a-tela-pede-o-periodo.png) · [html](quadros/desktop/html/16-estado-tripulacoes-sem-periodo-a-tela-pede-o-periodo.html) | só no computador (folha 17, seção 5) | só no computador (folha 17, seção 5) |
| T07-17 | momento | posicionamento do trecho · popup | [png](quadros/desktop/png/17-momento-posicionamento-do-trecho-popup.png) · [html](quadros/desktop/html/17-momento-posicionamento-do-trecho-popup.html) | sem quadro: igual ao computador | sem quadro: o popup sobe como folha |
| T07-18 | momento | a passagem das 06:41 aberta, com os posicionamentos | [png](quadros/desktop/png/18-momento-a-passagem-das-06-41-aberta-com-os-posicionamentos.png) · [html](quadros/desktop/html/18-momento-a-passagem-das-06-41-aberta-com-os-posicionamentos.html) | sem quadro: como a T07-03 | sem quadro: como a T07-03 |
| T07-19 | momento | a passagem em curso, das 11:02, sem saída | [png](quadros/desktop/png/19-momento-a-passagem-em-curso-das-11-02-sem-saida.png) · [html](quadros/desktop/html/19-momento-a-passagem-em-curso-das-11-02-sem-saida.html) | sem quadro: como a T07-03 | sem quadro: como a T07-03 |

O T07-12 é número vago: não tem quadro e não é usado.

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o que muda no tablet e no celular, em `responsivo.md`; o movimento, em `animacao.md`; o que cada controle faz quando o quadro não mostra, em `09-interacao/telas/T07.md`.
