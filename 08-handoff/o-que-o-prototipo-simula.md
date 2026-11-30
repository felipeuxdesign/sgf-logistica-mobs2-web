# O que o protótipo simula

Pra quem constrói o produto de verdade: o que no protótipo é de mentira, e como é no produto. Não copie a simulação.

| No protótipo | No produto |
|---|---|
| O dia é fixo: quinta, 17/09/2026, 11:20 | o relógio e o fuso de verdade |
| Abre logado como Thacyo Lima, com todas as permissões | o login e as permissões da plataforma M2; tratar violação, justificar não-entrega e corrigir viagem são permissões próprias, e ver o endereço de residência pede a permissão de tripulações |
| Uma empresa e uma UC | as empresas e UCs do usuário |
| O dado vem de JSON (`04-dados/mock/`) | o banco e os serviços do M2 |
| Os casos de volume (`04-dados/mock/volume.json`: 18 áreas, 26 motivos, 24 ativos e o Log de 90 dias) somam itens ao mesmo dia, pra mostrar a lista cheia | as listas têm o tamanho que a operação tem; a paginação e a rolagem são as mesmas |
| Editar funciona, mas some ao sair da tela ou recarregar | salva, com o Log de cada mudança |
| A paginação corta o JSON em páginas de 20, na hora | o servidor pagina sobre um recorte fixo (`stack.md`) |
| O mapa é a base de BH desenhada no canvas, em SVG | Google Maps, com satélite e trânsito |
| Endereço sem coordenada só se acha na tabela de endereços do mock | geocodificação pelo serviço de mapa (Google Routes, C-38) |
| A roteirização refaz a ordem pelo que o mock tem; km e horário do arrastar vêm do mock | o motor de roteirização (HERE ou Google Routes, C-38), com o porte do veículo e as áreas evitadas |
| O desenho da área mede a própria forma (km² e raio), a única conta de geometria do protótipo (P-19) | a mesma medida, no servidor, com a projeção de verdade |
| O Ao vivo anda o V-014 pela rota a cada 30 s | a posição que a telemetria manda |
| O Replay toca o rastro do mock | os posicionamentos guardados da telemetria |
| O Exportar baixa sempre o mesmo arquivo de amostra | gera o PDF (folha 18) e o Excel com o recorte do modal |
| Importar lê o arquivo de verdade (KML, CSV e XLSX), mas não grava | importa e grava, com a validação por linha |
| WhatsApp e e-mail não saem; o Reenviar agora da assinatura só grava a tentativa na tela | os envios pelos canais da conta, com opt-in, reenvio e histórico |
| O histórico de envios, as tratativas e o Log são os do mock | o que aconteceu de verdade |
| Os estados de servidor (carregando, erro, sem atualização) abrem pelo endereço `?ref=` | acontecem quando o serviço demora, falha ou para de mandar posição |
| O tema escolhido vai no endereço (`?tema=claro`) e não fica guardado; EN e ES desligados, com "Disponível na próxima versão" | a escolha do tema guardada pra quem usa, e as traduções, quando entrarem |
| O palco do protótipo (Espaço + Enter, ou a aba da borda no toque) e o aviso de abertura, numa raiz própria, com cara própria | não existem no produto |
| O formato do palco mostra o sistema numa moldura de tablet, de celular ou livre (um `iframe` do próprio protótipo) | o responsivo é o da janela de verdade |
| A chave Movimento do palco deixa o movimento 10 vezes mais lento ou desligado, trocando os tokens | só o reduzir movimento do aparelho (M9) |
