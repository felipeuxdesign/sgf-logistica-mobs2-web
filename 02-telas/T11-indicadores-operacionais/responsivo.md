# Responsivo · T11 Indicadores operacionais

No código a tela é uma só, com breakpoints. Os quadros de tablet e de celular são a referência de aceite de cada faixa; a passada responsiva vem depois da tela pronta no computador. As regras gerais (gaveta, folha de baixo, tabela em cartão, toque de 44) estão em `../responsivo.md` e na folha 17; a casca no tablet e no celular, na folha 05.

## Tablet · 1024 × 768, deitado

- **Casca**: a sidebar vai pra gaveta, aberta pelo menu antes do nome da tela (folha 05). As abas ficam numa linha, embaixo da barra.
- **Barra da Operação**: uma linha, com a UC inteira, a UO, a Data, a Rota e o Modelo do ativo; o `Atualiza em 30 s` vira ⟳ 30 s, com o texto inteiro na dica (folha 16).
- **Barra dos Eventos de condução**: a UC, a UO, o Período e o Mais filtros; Enviar por e-mail e Exportar vão juntos pro ⋯ (`Mais ações`), que abre o menu da folha 07, na ordem da barra.
- **Operação**: o aviso na largura inteira; os cinco números três por linha; os quatro turnos numa linha; a Eficiência por rota e as Não-entregas por motivo lado a lado; a tabela por rota rola de lado dentro do cartão, com a 1ª coluna presa (P8), e a Eficiência fica pra direita. O Como é calculado abre no popover, preso no link.
- **Eventos de condução**: o aviso na largura inteira; os cinco números três por linha; a tabela por regional na largura inteira; os rankings de UOs e de motoristas lado a lado; a tabela de veículos rola de lado dentro do cartão (T11-06), com a 1ª coluna presa, e o Total, o Km e o EPK ficam pra direita. O modal dos eventos do veículo fica com 880, centrado (T11-07).
- **Estados**: o sem evento no recorte é o do computador, com o vazio no lugar do conteúdo da aba (T11-08); o antes da primeira entrega e o carregando também.

## Celular · 390 × 844

- **Barra**: `UC: BH` com o X e o Filtros, que abre a folha de baixo com os recortes da aba aberta, na ordem da barra, com Limpar tudo e Aplicar (folha 07): na Operação, UO, Data, Rota e Modelo do ativo; nos Eventos de condução, UO, Período, Regional, Tipo de evento e Motorista. Nos Eventos de condução entra o ⋯ (`Mais ações`), que abre a folha de baixo com Enviar por e-mail e Exportar; criar assinatura fica no computador (T04-13 no celular), então o Enviar por e-mail fica indisponível, com o motivo curto à direita (folha 07, Menus).
- **O contador do Filtros**: nos quadros, conta o que saiu do jeito que a aba abre: nada no T11-00 e no T11-05, e 3 no T11-08 (a UO, o período e o tipo). A folha 07 diz que o contador conta o que tem valor, e a data e o período sempre têm; a divergência está anotada e, até decidir, vale o quadro da tela.
- **Abas**: embaixo da barra; se não couberem, rolam de lado e a aberta fica inteira à vista (folha 17).
- **Operação**: o aviso com o X e o Como é calculado embaixo do texto; a Eficiência geral na largura inteira, em cima, e os outros quatro números dois por linha; os turnos dois a dois; os gráficos um embaixo do outro; cada rota vira cartão (`o cartão abre a viagem`), com a UO como título simples. O Como é calculado abre numa folha de baixo, com o X (T11-02).
- **Eventos de condução**: o aviso mais curto (`Regional, UO, veículo e motorista. O mesmo recorte vira o PDF que chega por e-mail.`); Eventos no período na largura inteira, em cima, e os outros quatro números dois por linha; cada regional vira cartão, com as UOs, o total e o EPK em cima e os tipos e o km embaixo; os rankings um embaixo do outro; cada veículo vira cartão (`o cartão abre os eventos`), com o ativo, a UO e o motorista, o total e o EPK, e os tipos e o km embaixo.
- **Os eventos do veículo**: tela cheia (T11-07), com o X à direita do título e o rodapé preso, com Fechar e Abrir no Replay. Embaixo do título, a UO, o motorista, o km, o total e o EPK; os três números numa linha; cada evento numa linha de leitura, com a hora e o tipo em cima, o local com a velocidade e o limite embaixo (`Av. Amazonas, 4200 · 78 km/h, limite de 60`) e o ícone do Replay à direita.
- **Sem evento no recorte**: o vazio numa caixa no lugar dos cartões, com a frase mais curta (`O CD Linhares não teve aceleração brusca de 10/09 a 16/09. Mude o período ou o tipo de evento.`) e Limpar filtros (T11-08).

| Referência | Como fica |
|---|---|
| T11-00 | o dia em parcial · a eficiência inteira em cima |
| T11-01 | rolado até os cartões por rota |
| T11-02 | como é calculado · folha de baixo |
| T11-03 | o dia antes da primeira entrega · o traço no lugar do número |
| T11-04 | carregando · esqueleto no formato dos cartões |
| T11-05 | Eventos de condução · os números dois por linha |
| T11-06 | rolado até os veículos, em cartões |
| T11-07 | os eventos do veículo · tela cheia |
| T11-08 | Eventos de condução sem evento no recorte · o vazio numa caixa |

## Só no computador

O T11-09 (sem UC) e o T11-10 (sem data) não têm quadro de tablet e de celular. Valem pela regra e pelo exemplo da folha 17, seção 5: no tablet, o pedido é o do computador, no lugar do conteúdo da aba, com as abas no lugar e a UO apagada sem UC; no celular, o pedido entra numa caixa no lugar dos números e dos cartões, com o botão de escolher, e a barra, o Filtros e as abas ficam no lugar. Nos Eventos de condução, o mesmo, pedindo a UC ou o período.

## Entre os quadros

O que vale entre 1024 e 1440 e abaixo de 768 (mais cartão por linha nos Indicadores, sem esticar, a partir de 1440; a tabela que rola de lado; os cartões em duas colunas de 480 a 767) está em `../../10-responsividade/`.

## Na construção (29/11)

O que o código faz entre os quadros, medido com o conteúdo de verdade. A conta é pela largura útil da página (a janela menos a sidebar, quando ela é fixa, e o respiro de 20 de cada lado).

- **O arranjo do computador** (os cinco números numa linha, o primeiro de 272; os quatro turnos; os gráficos de 696 e 456; os rankings meio a meio) entra quando cabe inteiro, com 1168 de largura útil, ou seja, a partir de 1440. Depois disso todas as faixas ocupam a largura inteira da página e crescem juntas: os cartões de número e de turno dividem a largura na proporção do quadro, e os gráficos, os rankings e as tabelas acompanham, até o teto de 2560 (2288 de largura útil) (pedido do Felipe, 30/11; detalhe em `10-responsividade/telas/T11.md`).
- **O arranjo do tablet** vale de 768 a 1439 (inclusive com a sidebar fixa, de 1200 a 1439): os números três por linha, os turnos numa linha, e os gráficos e os rankings lado a lado, na proporção do quadro (584 e 384), só quando a proporção cabe (984 de largura útil); abaixo disso, um embaixo do outro. As tabelas ficam no cartão que rola de lado, com a 1ª coluna presa e o degradê na borda enquanto tem mais à direita; quando a tabela cabe, o cartão não rola e o degradê não aparece. No turno estreito (tablet em pé), o valor e a etiqueta quebram de linha.
- **O celular** vale abaixo de 768: os números dois por linha, com o primeiro inteiro; os turnos dois a dois; os gráficos e os rankings um embaixo do outro; cada rota, regional e veículo em cartão. De 680 a 767 os cartões vão em duas colunas (dois de 320 cabem); abaixo disso, uma. Abaixo de 360, a comparação dos números quebra dentro dela e a barra dos motivos encolhe pra caber o nome.
- **Os rankings no celular** entram depois dos cartões das regionais, um embaixo do outro (o quadro do celular não mostra; vale a R8 e esta ficha). A barra do ranking de UOs fica com 48 pro nome caber.
- **O lugar do marcador âmbar** (lei P9): o marcador não entra, mas o lugar dele fica vazio (a linha de 20 no cartão do EPK e o bloco do fim da aba, de 62 no computador e no tablet e 122 no celular), pra cada peça ficar onde o quadro põe.
- **Os modais**: o dos eventos do veículo (880) nunca passa da janela: no tablet em pé e no celular deitado ele encolhe até 16 de cada lado, e a tabela dos eventos rola de lado dentro dele, com a 1ª coluna presa; o corpo rola por dentro quando a janela é baixa (85% da altura). Abaixo de 768, tela cheia.
- **A linha da rota sem número** cresce com a frase quando ela quebra em três linhas (celular estreito); 36 é o mínimo.
