# Como o dado vira texto na tela

O mock guarda o dado cru; a tela formata sempre do mesmo jeito. Uma função de formato por tipo, usada em todo lugar (lista, tabela, cartão, modal, filtro, Log, busca, documento).

| Tipo | No mock | Na tela | Regra |
|---|---|---|---|
| Pessoa (funcionário, auxiliar) | `"20418"` → base.pessoas | `20418 - Anderson Ribeiro` | hífen com espaço dos dois lados; usuário da web só com o nome (C-15) |
| Ativo | `"V-014"` → base.ativos | `V-014 \| MOB-4C21 \| VUC 3/4 - 2022` | a barra separa código, placa e modelo - ano (P3, revista em 01/12); em lista e cartão, duas linhas: `V-014 \| MOB-4C21` em cima e `VUC 3/4 - 2022` embaixo, em muted (C-17); quebra só entre blocos (P4) |
| UC, o primeiro chip da barra | `"uc-bh"` | `UC: Operação Belo Horizonte` (celular: `UC: BH`) | quando falta lugar na barra, encurta com reticências até 144 e mostra o nome inteiro na dica (C-144) |
| Número | `128.4` | `128,4` | vírgula decimal, ponto no milhar (`1.284,6`); sempre tabular (V6) |
| Dinheiro | `411.80` | `R$ 411,80` | |
| Distância | `142.0` | `142,0 km` | uma casa; número e unidade sem quebra (espaço não separável) |
| Percentual | `77.1` | `77,1%` | |
| Data | `"2026-09-17"` | `17/09/2026`, `17/09` em período curto, `quinta, 17/09/2026` em documento | |
| Hora | `"11:20"` | `11:20` | |
| O que aconteceu e a mudança | `["06:41", "06:44"]` | `06:41 → 06:44` | seta U+2192 com espaço dos dois lados; leitor de tela lê "06:41 a 06:44" |
| Faixa prevista | `["06:00", "12:40"]` | `06:00–12:40` | meia-risca U+2013 sem espaço |
| Faixa em frase ou mapa | | `de 08:00 a 11:00`, `10:42 a 10:58 · 16 min fora` | "a" por extenso |
| Período de mais de um dia | | `16/09 08:03 → 08:05` | a data entra junto da hora |
| Duração | o nome do campo diz a unidade: `_s` segundos, `_min` minutos | `40 s`, `1 min 50 s`, `16 min`, `1 h 05 min` | com segundos quando passa de um minuto e não fecha minuto |
| Progresso | `{"feitas": 14, "previstas": 18}` | `14 de 18` (entregas), paradas em linha secundária | percentual conta entregas |
| Hora com segundos | `"2026-09-16T08:25:36"` | `08:25:36` | só onde o quadro mostra (o popup do posicionamento, o rastreio) |
| Coordenada | `[-19.9731, -44.0192]` | `-19.9731, -44.0192` | latitude e longitude com quatro casas, separadas por vírgula e espaço; embaixo do endereço do local marcado (T07-01) |
| Velocidade | `38` (`_kmh`) | `38 km/h` | sem casa |
| Combustível | `4.8` (`_l`) | `4,8 L` | uma casa; em reais, o dinheiro |
| EPK | `1.25` | `1,25` | eventos a cada 100 km, duas casas |
| Variação | `-2.5` (`_pct`) | `↓ 2,5%` e `↑ +3,4%` | a seta diz se subiu ou desceu; a cor diz se é bom ou ruim (em evento de condução, cair é bom) |
| Endereço mascarado | o endereço da residência | `só com a permissão de tripulações`, com o cadeado | sem a permissão de tripulações, no lugar do endereço da residência de colaborador (T07-13, C-165) |
| Sem valor | `null` | `–` (meia-risca, em muted) | nunca travessão (C-19) |
| Status | `"em_andamento"` | bolinha + `Em andamento` | P1: sinal na cor cheia, rótulo em texto |

Os rótulos de status estão em `../01-produto/dominio.md` (máquinas de estado). As cores, em `../03-design-system/tokens.css`.

Unidade no nome do campo: `_s` segundos, `_min` minutos, `_km` quilômetros, `_kmh` km/h, `_pct` percentual. Campo sem sufixo segue o que o contrato diz (km em `km`, dinheiro em reais).
