# As telas

As 13 telas do menu, desenhadas em 1440 × 1024, cada uma com a mesma referência no tablet (1024 × 768) e no celular (390 × 844), com três exceções: os 20 estados do filtro que falta e os 9 quadros dos casos de volume só existem no computador (no tablet e no celular valem pela regra, folha 17, seção 5), e o Replay só tem quadro no computador (C-227). Cada pasta tem a ficha (`tela.md`, com as regras do card), os estados (`estados.md`), os textos (`textos.md`), o responsivo (`responsivo.md`), o movimento (`animacao.md`) e os quadros. O que cada controle faz quando o quadro não mostra está em `../09-interacao/telas/`; o responsivo em qualquer largura, em `../10-responsividade/`.

O inventário inteiro, como no canvas: [`inventario/png/T00-inventario-das-telas.png`](inventario/png/T00-inventario-das-telas.png). Como ler o responsivo: [`inventario/png/R00-como-ler-o-responsivo.png`](inventario/png/R00-como-ler-o-responsivo.png).

| Código | Tela | Área do menu | Quadros (computador · tablet · celular) | Elemento-assinatura | Tipo | Pasta |
|---|---|---|---|---|---|---|
| T01 | Áreas | Planejamento | 11 · 8 · 8 | A lista e o mapa juntos: a área selecionada nos dois, com o painel lateral de detalhe. | caminho | [`T01-areas/`](T01-areas/tela.md) |
| T02 | Rotas | Planejamento | 11 · 10 · 10 | O editor no modal grande: locais em sequência arrastável, espelhada no mapa, com a roteirização presa na sequência. | caminho | [`T02-rotas/`](T02-rotas/tela.md) |
| T03 | Programação do dia | Planejamento | 13 · 11 · 11 | A barra do dia, entre a toolbar e a tabela: o que falta e o Publicar o dia. Trocar o veículo recalcula o custo e guarda o original. | caminho | [`T03-programacao-do-dia/`](T03-programacao-do-dia/tela.md) |
| T04 | Parâmetros | Planejamento | 20 · 17 · 17 | Uma aba por cadastro: modelos de ativo, motivos, janelas, notificações, identidade e acesso, e o envio de relatórios por assinatura. | consulta | [`T04-parametros/`](T04-parametros/tela.md) |
| T05 | Ao vivo | Monitoramento | 13 · 8 · 8 | O palco do mapa com o painel Por UO e Por rota, o cartão do ativo em foco e o Painel do CD sob demanda. | caminho | [`T05-ao-vivo/`](T05-ao-vivo/tela.md) |
| T06 | Replay | Monitoramento | 13 · 0 · 0 | No modelo do M2: o painel à direita, com três seções, a barra do player sem linha do tempo e as camadas; até 20 rotas e 20 ativos, cada ativo com o seu período. | consulta | [`T06-replay/`](T06-replay/tela.md) |
| T07 | Controle de passagem | Monitoramento | 19 · 14 · 14 | Um painel só: a consulta em cima e quem passou embaixo; a passagem abre no mapa com o trecho parado e leva pro Replay (C-224). Os locais salvos da UO, e a aba Tripulações. | consulta | [`T07-controle-de-passagem/`](T07-controle-de-passagem/tela.md) |
| T08 | Gestão de viagens | Monitoramento | 13 · 9 · 10 | A viagem num cartão com o mapa em painel, previsto contra realizado; corrigir km, justificar não-entrega e cancelar a viagem com permissão própria. | caminho | [`T08-gestao-de-viagens/`](T08-gestao-de-viagens/tela.md) |
| T09 | Violações e ocorrências | Monitoramento | 12 · 10 · 10 | A fila da tratativa: não tratado e em aberto primeiro, com o trecho no mapa e onde se configura cada regra. | caminho | [`T09-violacoes-e-ocorrencias/`](T09-violacoes-e-ocorrencias/tela.md) |
| T10 | Registros de áreas | Monitoramento | 5 · 3 · 3 | Cada episódio de área com entrada, saída e duração. | consulta | [`T10-registros-de-areas/`](T10-registros-de-areas/tela.md) |
| T11 | Indicadores operacionais | Monitoramento | 11 · 9 · 9 | A eficiência do dia, por turno e por rota: no prazo sobre o que já deveria ter acontecido. E a aba Eventos de condução, da regional ao motorista. | consulta | [`T11-indicadores-operacionais/`](T11-indicadores-operacionais/tela.md) |
| T12 | Relatórios | Análise | 14 · 13 · 13 | Os 13 relatórios: o cartão de cada um abre a exportação com o limite de período dele. | consulta | [`T12-relatorios/`](T12-relatorios/tela.md) |
| T13 | Log | Configurações | 9 · 5 · 5 | Quem fez o quê, quando e onde, com o antes e o depois. | consulta | [`T13-log/`](T13-log/tela.md) |
| | **Total** | | **164 · 117 · 118** | 399 quadros: no computador, 15 telas, 96 momentos e 53 estados; no tablet, 14 telas, 78 momentos e 25 estados; no celular, 14 telas, 79 momentos e 25 estados | | |

## O mock que atravessa as telas

- **O dia.** quinta, 17/09/2026, 11:20. Todo número sai do mock; nada é “agora” do relógio.
- **A operação.** Log Minas Transportes, UC Operação Belo Horizonte, UOs CD Barreiro e CD Contagem.
- **O herói.** R-014 · BH Sul · carteira A, saindo do CD Barreiro, com o V-014 - MOB-4C21 - VUC 3/4 - 2022, 20418 - Anderson Ribeiro e 30112 - Tiago Silva. Às 11:20: 14 de 18 entregas feitas, 1 não entregue (parada 3), próxima 9 · Drogaria Centro Sul, 6 min atrasado.
- **As outras rotas.** R-031 · Grande BH · norte (CD Barreiro), da tarde, sai às 12:00. R-022 · Eixo Contagem, concluída, e R-008 · Betim industrial, que estourou o horário, as duas do CD Contagem.
- **A frota.** 10 ativos: 6 no CD Barreiro (V-014, V-017, V-019, V-031, V-055, V-059) e 4 no CD Contagem (V-008, V-022, V-044, V-057), nos modelos e anos da T04.
- **As áreas.** A-01 · Hipercentro BH e A-02 · Anel Rodoviário, proibidas; o V-008 está dentro da A-02 desde 11:02. A-03 · Polo Contagem, área de operação.
- **Quem usa.** Thacyo Lima, gestor de operação: vê as duas UOs da UC. Por isso as telas abrem com a UO vazia e a tabela agrupa por UO. Na T04-09, Bruno Oliveira, planejador, abre a aba do administrador.

O mock inteiro, com cada caso, está em `../04-dados/`.

## Como ler

- **Tela**: a entrada, como abre no caminho feliz.
- **Momento**: aonde se chega clicando (modal, painel, outro dia no chip). Faz parte do fluxo.
- **Estado**: depende do mundo (dado, servidor, permissão): vazio, sem resultado, carregando, erro, sem acesso, sem atualização e o filtro que falta (sem UC, sem data, sem período, C-156). Ocupa o lugar e o tamanho do que substitui, com as peças da folha 09. Os casos de volume (18 áreas, 26 motivos, 24 ativos e o Log de 90 dias, C-218) também são estado: o mesmo dia com mais itens.
- **No celular**, o que é edição vira um quadro tracejado: fica no computador (C-27).
- **O marcador âmbar** de decisão em aberto, que aparece em oito quadros da rodada de 20/11, é nota do canvas e não entra no app (lei P9).
