# C-143 · Sai o Limpar da barra

Seção: Filtros (folhas 07 e 16)

## Contexto

Filtros (folhas 07 e 16). Revista em 23/11/2026 (canvas v405), com o X em todo chip (C-155).

## Decisão

Sai o Limpar da barra: a barra não tem botão de limpar tudo. Cada filtro se limpa no X do chip ou no Limpar de dentro dele; o Mais filtros e a folha do celular têm o Limpar tudo; quando o filtro esvazia a lista, o estado sem resultado tem o Limpar filtros, que volta os filtros e a busca pro jeito que a tela abre. **O Limpar não volta** (revisão de 23/11): cada chip preenchido tem o X (C-155), e o Limpar tudo fica no Mais filtros e na folha do celular. O lugar que a conta da toolbar guardava pra ele no fim dos chips (69, mais o vão de 8) vira **folga no fim dos chips**: é ali que o valor escolhido cresce antes de a UC encurtar. Na folha 16, em 1280, a UC encurta até 168 nas duas barras, porque a data cresceu 18 com o X. O Limpar saiu dos quadros em que aparecia (T03-01 a 03 e 08 a 10, T08-08, T09-06, T09-07, T10-02 e T13-02, no desktop e no tablet). Substitui a C-65 e a C-141; da C-50 ficam os dois primeiros níveis

## Por quê

Ele só aparecia quando a tela saía do jeito que abre, e a tela já abre com chips azuis (a data, a Tratativa, o período): parecia filtro sem Limpar. Deixar isso claro pedia mudar o azul e os números nos três aparelhos (Felipe, 28/10). Em 23/11, com o X em todo chip, limpar um filtro fica no próprio chip e limpar todos fica no Mais filtros: o atalho na barra não volta, e guardar o lugar dele só tirava espaço do valor escolhido.

## Onde aparece

T03-01 · T08-08 · T09-06 · T09-07 · T10-02 · T13-02
