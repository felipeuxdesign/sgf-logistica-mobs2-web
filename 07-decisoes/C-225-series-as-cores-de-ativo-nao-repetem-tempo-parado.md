# C-225 · As cores de série não repetem cor de tempo parado nem a do previsto

Seção: Tokens (folha 01) · T06 e T07

## Contexto

As séries eram azul, âmbar, verde-água, lima e rosado. Com os pontos do ativo parado, as faixas de tempo usam azul, verde, âmbar, laranja e vermelho. O PO pôs a regra: a cor do ativo nunca é igual à do tempo parado.

## Decisão

As séries passam a ser: `series-1` #f472b6 (claro #BE185D), `series-2` #a3e635 (#4D7C0F), `series-3` #2dd4bf (#0F766E), `series-4` #cbd5e1 (#475569) e `series-5` #d6b38a (#92400E). A partir do sexto ativo a série repete da primeira. As faixas do tempo parado ganham token próprio: `parado-1` (1 a 3 min) #4fb0ee, `parado-2` (3 a 5 min) #2fcf74, `parado-3` (5 a 10 min) #efae43, `parado-4` (10 a 20 min) #f08a3c e `parado-5` (20 min ou mais) #f0605c. A cor do ativo segue a ordem em que ele entra na lista.

## Por quê

Regra do PO, dita pelo Felipe em 27/11. O âmbar de antes era a faixa de 5 a 10 min, e o azul colava no de 1 a 3 min.

## Onde aparece

`03-design-system/tokens.css` e `tokens.json` · folha 01 · T06 e T07 · `replay.json` e `passagem.json`

## Revista em 02/12/2026 (no código)

- **As séries, nas cores do M2:** a primeira é o verde do ativo, o mesmo do caminho executado, e o teal fica por último: `series-1` #2fcf74 (claro #158448), `series-2` #f472b6 (#be185d), `series-3` #d6b38a (#92400e), `series-4` #e4dbec (#6f5f78) e `series-5` #2dd4bf (#0f766e).
- **O 1 a 3 min vai pro anil:** `parado-1` #8c9eff (claro #3949ab, o que vale no mapa, que é claro nos dois temas). A área de operação foi pro azul (direção do Felipe: "é só mudar o tom do azul nessa do 1 a 3 min, né? mas também não acho tão grande; muda para o azul"), e o azul de antes (#1565c0 no mapa) ficava a 18 de distância de cor (ΔE) do dela; o anil fica a 32, e a escala segue do frio ao quente.
- **Ainda aberto:** no escuro, `parado-2` e `series-1` são o mesmo verde (#2fcf74), contra esta decisão; no mapa, que usa o claro, diferem pouco (#2e7d32 e #158448). Está em `03-design-system/m2/divergencias.md`.
