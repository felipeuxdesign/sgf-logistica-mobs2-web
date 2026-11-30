# Recursos

| Pasta | O que tem |
|---|---|
| `fontes/` | Inter 4.0 em woff2 (400, 500, 600 e 700), a licença OFL, `inter-arquivos.css` (a que o protótipo usa) e `inter.css` (embutida, pros quadros abrirem do disco) |
| `marca/` | a logo, mobs2 LOGISTICS, nos dois temas: `logo-logistica-escuro.svg` (a da sidebar no escuro) e `logo-logistica-claro.svg` (a do claro e do papel), com o mobs2 na cor de ação do M2, o mesmo do primary (o lima `#AAEF00` no escuro e o roxo `#4F007D` no claro, desde 02/12/2026; antes, o azul); o código desenha com `--logo-mark` e `--logo-type`. A `logistic-logo.svg` é a original da marca (mobs2 LOGISTIC), só pra referência: o LOGISTICS é ela com o S final, copiado do S da própria palavra. O nome dos arquivos segue o do produto (SGF Logística). E as marcas da Mobs2, no claro e no escuro, nas cores do M2 desde 02/12/2026 (`mobs2-marca-escuro.svg` é o ícone da aba do protótipo; os wordmarks, no lilás e no roxo apagados do M2) |
| `icones/` | o dicionário de ícones (`icones.md`, a folha 03) e os SVG dos 75 ícones Lucide 0.460.0 que aparecem nas telas |
| `mapa/` | a base de BH (`bh-base-escuro.svg`, que o protótipo pinta com os tokens map-* nos dois temas desde 02/12; a `bh-base-claro.svg` fica de referência), a geometria em lat/long (`bh.json`), a projeção, as cores e as regras (`mapa.md`) e o gerador do canvas (`fonte/bh.py`) |
| `quadros/` | o CSS e a base do mapa que os quadros soltos de `02-telas/` usam; referência de medida, não código do app |
