# Cada controle, e o que ele faz

O que vale em toda tela pra cada tipo de controle. A matriz de cada tela (`telas/TNN.md`) parte daqui e só anota o que é próprio dela.

## A casca

| Controle | O que faz |
|---|---|
| Item do menu | leva pra tela, no endereço dela (P-03). O item marca em 120; a tela entra no lugar, sem transição |
| Empresa, no topo da sidebar | abre a lista de escolha da empresa: a Log Minas, marcada, e as 10 de exemplo (`filtros.md`). Na sidebar, a lista tem 280 e passa por cima do conteúdo; na gaveta, tem a largura do campo, alinhada nas duas beiras dele (01/12) |
| Conta, no pé da sidebar | abre o menu da conta: Tema (Escuro e Claro), Idioma (PT; EN e ES desligados, com a dica) e Sair da conta (P-11). Na sidebar, 216; na gaveta, a largura do botão (01/12) |
| Sidebar no tablet e no celular | o botão do menu abre a sidebar por cima, com o véu; escolher um item fecha; Esc e o véu fecham |
| Título da tela na topbar | não é controle |
| Voltar, na tela de detalhe | volta pra lista no mesmo ponto: mesma página, mesma rolagem, mesmo filtro |

## A barra da tela

| Controle | O que faz |
|---|---|
| Busca | filtra enquanto se digita, sem Enter; ignora maiúscula e acento; procura nos campos que o placeholder diz. Com texto, ganha o X, que limpa. Esc com o foco nela limpa |
| Chip de filtro | `filtros.md` |
| Campos do Replay, nos cartões | o Replay não tem barra de filtros: os campos Rota, Ativo, Período, Hora inicial e Hora final fazem esse papel. Rota e Ativo abrem a lista de escolha múltipla com o contador `n de 20` (folha 07); Período abre o calendário de até 7 dias; as horas se digitam nas duas partes da hora (vazia, --:--), sem lista (folha 08, Hora; 30/11). O Adicionar põe os ativos com o período dos campos (`filtros.md`, `telas/T06.md`) |
| Mais filtros | o painel com os recortes que não couberam (folha 16) |
| Botão primário (Nova área, Nova rota, Novo motivo, Nova linha, Nova janela) | abre o assistente ou o modal de criação daquela tela, que está desenhado nos momentos dela |
| Botão secundário (Importar, Escala avulsa, Exportar, Enviar por e-mail) | abre o modal ou o popover que o momento da tela mostra. Exportar abre o modal de exportação com o recorte da tela já preenchido |
| Indicador "Atualiza a cada 30 s" | não é controle; o número ao lado troca no lugar a cada atualização (M7) |
| Ajuda por ícone | abre a dica (mouse em cima, foco ou toque); no toque, a dica vira um popover que fecha no toque fora |

## A tabela e a lista

| Controle | O que faz |
|---|---|
| Cabeçalho com seta | ordena por aquela coluna. O primeiro clique ordena crescente (texto de A a Z, número do menor pro maior, data da mais antiga pra mais nova) e o segundo inverte; a seta mostra o sentido. A coluna que abre ordenada e o sentido estão no quadro da tela. Ordenar volta pra página 1 e mantém o filtro |
| Cabeçalho sem seta | não ordena. Ordenam as colunas que algum quadro ou folha mostra com a seta; onde a ficha da tela diz "ordena por qualquer coluna", todas ordenam |
| Linha | onde a tela tem detalhe, o clique na linha abre o detalhe (painel lateral, tela de detalhe ou o modal da linha). Onde não tem, a linha só ganha o fundo de mouse em cima. Enter com o foco na linha faz o mesmo que o clique |
| Caixa da linha | marca a linha; a primeira marcada abre a barra de lote, com a contagem e as ações do lote daquela tela |
| Caixa do cabeçalho | marca a página; com a página inteira marcada e mais páginas, a barra de lote oferece marcar todos os do filtro (folha 10) |
| ⋯ da linha | abre o menu de ações (folha 07), ancorado no botão. Os itens são os das regras da tela e do mock (`rotas.json`, `menu_da_rota`; `viagens.json`, `menu_de_acoes`). Cada item faz o que a regra diz: abre o assistente, duplica, baixa a amostra, navega pra outra tela já filtrada, ou muda o status com o toast e o Desfazer. Item bloqueado fica apagado, com a dica do porquê |
| Linha de grupo | na tabela agrupada, é só o título do grupo e a contagem. No painel do Ao vivo, a seta recolhe e mostra os ativos, e a caixa marca o grupo inteiro (fica pela metade com alguns marcados) |
| Rodapé da paginação | os números levam pra página; as setas, pra anterior e pra próxima; a seta do lado que acabou fica apagada, com a dica. Trocar de página leva a lista pro topo e mantém filtro, ordem e marcação (folha 10) |
| Mostrar mais, no celular | traz mais 20 no fim da lista |
| Etiqueta, status, contador | não são controle, a não ser quando o quadro mostra a dica: aí a dica abre |
| Link dentro da célula (rota, viagem, ativo) | leva pra tela daquele item, com o recorte no endereço (`01-produto/fluxos.md`) |

## Abas, etapas e alternadores

| Controle | O que faz |
|---|---|
| Aba | troca o conteúdo no lugar; a aba vai pro endereço; a barra de filtros muda com a aba quando a tela diz (Parâmetros). Trocar de aba não perde a edição em curso (P-05) |
| Etapa do assistente | etapa feita é clicável e volta pra ela; a próxima só abre com a atual válida |
| Alternador (Polígono e Raio, Mapa e Satélite, Por UO e Por rota) | troca na hora; a opção bloqueada fica apagada, com a dica |
| Interruptor e caixa de opção | ligam e desligam na hora; onde a regra da tela diz que a mudança salva sozinha, o toast confirma |

## Formulário, modal e assistente

| Situação | O que acontece |
|---|---|
| Campo obrigatório | tem o asterisco. O botão de avançar fica bloqueado, com o porquê ao lado, até tudo o que é obrigatório estar preenchido e válido (lei P7: o bloqueado explica). O texto do porquê é o do quadro; onde o quadro não mostra, a frase diz o que falta, no tom dos que existem (`Feche a forma no mapa`) |
| Valor inválido | a borda vai pra cor de erro e a mensagem aparece embaixo do campo quando a pessoa sai dele (não a cada tecla). A mensagem diz o que é aceito (`Entre 50 e 5.000 metros.`). Corrigiu, a mensagem some |
| Campo de número, hora e data | aceita só o formato do campo; hora em `HH:MM`, data em `DD/MM/AAAA`; os campos de data abrem o calendário. A hora não abre lista (30/11): o campo vazio mostra --:--, clicar na primeira parte marca a hora e digitar troca ela, pulando sozinho pros minutos; clicar depois dos dois pontos marca os minutos; as setas somam e tiram 1, e o Esc volta pra hora de antes |
| Lista de escolha | abre a lista da folha 08, com busca acima de 7 opções; 8 itens à vista e o resto rolando, com a barra |
| Enviar arquivo | o botão abre o seletor do aparelho; arrastar o arquivo pra área também vale; o arquivo errado é recusado com o que falta (P-06) |
| Salvar, Criar, Publicar, Aplicar | o botão fica carregando por um instante curto, o modal fecha, o toast confirma com o texto de `textos.md`, e a tela de trás já mostra o que mudou (a linha nova, o status novo). O dado novo vale até sair da tela ou recarregar (P-05) |
| Cancelar e o X | sem alteração, fecha. Com alteração, abre o Sair sem salvar (C-53) |
| Esc | fecha a camada de cima, uma por vez: a lista aberta, depois o popover, depois o modal (com a mesma regra do X) |
| Clique no véu | não fecha modal de formulário; fecha o painel lateral e a sidebar por cima |
| Foco | entra no primeiro campo do modal ao abrir, fica preso nele (Tab dá a volta) e volta pra quem abriu ao fechar |
| Excluir, Inativar, Cancelar viagem | ação que desfaz trabalho pede confirmação no modal que a tela desenha; a que se desfaz fácil só mostra o toast com o Desfazer |

## Retorno

| Situação | O que aparece |
|---|---|
| Ação que deu certo | toast no canto de baixo à direita, 4 s, com o Desfazer quando a regra da tela diz |
| Ação que falhou | toast de erro, que fica até fechar, com o que fazer (C-54). No protótipo só aparece nos estados desenhados |
| Carregando a tela | o esqueleto no formato do conteúdo (C-56). No protótipo, só nos estados de carregando; as telas abrem prontas |
| Sem dado, sem resultado, erro, sem permissão | o estado da tela, no lugar do conteúdo, com a ação que resolve |
| Bloqueado | apagado, com a dica do porquê no mouse em cima, no foco e, no toque, num toque (P7) |
| Fica pra depois (Satélite, Trânsito, EN, ES) | desligado, com a dica `Disponível na próxima versão` (P-14) |

## Teclado

- Tab e Shift + Tab percorrem tudo o que é tocável, na ordem da leitura; o anel de foco aparece sempre.
- Enter e Espaço acionam botão, chip, caixa, aba e linha.
- Setas andam dentro de lista de escolha, menu, calendário, alternador e abas; Home e End vão pras pontas.
- Esc fecha a camada de cima.
- Digitar com uma lista de escolha aberta procura.
- Na área que rola, setas, Page Up, Page Down, Home e End rolam.
- Espaço + Enter é do palco do protótipo (`06-prototipo/palco.md`) e não chega no sistema.
