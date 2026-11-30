# T02 · Rotas

Os locais previstos de cada rota, a sequência a partir da UO de saída, o horário em cada local e a programação fixa ou de dia único. A lista agrupa as rotas pela UO de saída e pagina de 20 em 20; criar e editar acontecem no assistente de três passos, onde a sequência é passo do editor, não tela própria.

Menu: Planejamento · Quadros: 11 no computador, 10 no tablet e 10 no celular · Tipo: caminho (caminho é a ordem do fluxo; consulta fica fora da sequência)

## Elemento-assinatura

O editor no modal grande: a sequência arrastável ao lado do mapa, o mesmo dado nos dois. Arrastar a linha troca a ordem e renumera os pinos; arrastar o pino muda o lugar, não a ordem; ao soltar, o km e os horários se refazem antes de salvar, com o de antes embaixo (folha 12, Sequência da rota).

## Chrome

Casca da folha 04 (no tablet e no celular, da 05) · a barra da folha 16: `Buscar código ou nome`, a UC como primeiro chip, preenchida e com o X (C-144, C-155), UO de saída e Programação, e Nova rota à direita; em 1440, Modelo do ativo e Status ficam no Mais filtros, e em 1366 entra também a Programação (no tablet, já em 1024) · a tabela da folha 10, agrupada pela UO de saída enquanto ela está vazia, ordenada pela Rota, com a ajuda no Km previsto, a marca `informado` só na exceção (C-10) e o ⋯ de cada linha, com o menu de ações da folha 07 · o rodapé da lista embaixo do cartão, fora dele, a 16: de 20 em 20, com a faixa, o total e os números das páginas, uma seta de cada lado (C-154, C-213); com as 4 rotas do mock, uma página só, e o rodapé é só o total (`4 rotas`) · o modal grande (lg, 1040) do assistente, com as etapas da folha 08: a sequência de 380 ao lado do mapa (608 × 520) da folha 12, a roteirização no popover preso no botão (C-09), o envio de arquivo, a hora, o cartão de opção, o chip de escolha e a lista de escolha da folha 08, e a marca de campo e a sugestão de condutor da folha 15.

Onde rola: a tela é de lista, então com mais rotas do que cabem a página rola, com a barra de rolagem na borda da janela e a topbar, a barra de filtros e o cabeçalho da tabela presos (folha 04, Onde rola; C-211). No assistente, a sequência rola dentro da coluna dela: o título, a roteirização, o resumo e os botões ficam presos, e a barra fica dentro da coluna, com a linha a 16 da direita (regra 10, C-216). No tablet e no celular, a barra é a do sistema.

## Semente

Com que dado a tela abre no protótipo:

UC preenchida e UO de saída vazia: as 4 rotas da UC, agrupadas pela UO de saída (CD Barreiro com a R-014 e a R-031, CD Contagem com a R-008, inativa, e a R-022). R-014 · BH Sul · carteira A, 10 locais e 142,0 km, é a do herói. A Nova rota usa a planilha de exemplo `locais_carteira_b.xlsx` (`04-dados/mock/rotas.json`, `nova_rota`).

## Regras

As regras do card da tela, na ordem do canvas, com o título e o texto do card.

**R1 · A tabela agrupa pela UO de saída.** Enquanto a UO de saída está vazia, as rotas da UC vêm agrupadas por ela. A sequência de locais é um passo do editor, não uma tela própria.

**R2 · O ⋯ da linha edita, duplica, exporta e abre no Replay.** Editar abre o assistente. Duplicar copia tudo no passo 1, com código novo ao salvar. Exportar sequência baixa a planilha no modelo da importação. Abrir no Replay leva a rota e o ativo da escala de hoje.

**R3 · Inativar tira a rota das próximas escalas.** A escala de hoje segue rodando, a rota continua na tabela como inativa e o toast traz Desfazer.

**R4 · A planilha monta a sequência pronta.** Escolhido o arquivo, a sequência sai com o km e os horários, e o aviso diz o que conferir. Os locais posicionados só pelo endereço ficam sinalizados para revisão.

**R5 · Endereço não encontrado segura o Continuar.** O local entra na sequência sem ponto no mapa e fica fora do km e dos horários. Marcar no mapa abre a inclusão para ele, e o Continuar só libera depois.

**R6 · Roteirizar refaz a sequência.** No topo da sequência ficam partida, fim da rota, modelo do ativo com porte, as áreas que ele evita e o objetivo. Roteirizar refaz a ordem, e o modelo escolhido segue para o passo 3.

**R7 · Mudar a ordem refaz km e horários antes de salvar.** Arrastar um local na lista ou incluir outro no mapa renumera a lista e o mapa, redesenha o previsto e refaz o km e os horários. O local movido fica destacado, e cada horário refeito mostra o de antes.

**R8 · A programação é fixa ou de dia único.** Rota fixa gera a escala na véspera, às 18:00, nos dias escolhidos; rota de dia único gera ao salvar. O passo mostra quando sai a próxima escala.

**R9 · O passo 3 sugere o funcionário no próprio select.** A sugestão considera a distância da casa à partida, a CNH e a disponibilidade. O km é o da sequência nova, e o custo é o km vezes o valor por km do modelo em Parâmetros.

**R10 · A sequência rola dentro da coluna dela.** Com mais locais do que cabem, só a lista de locais rola: o título, o resumo e os botões do assistente ficam presos, e a barra aparece dentro da coluna. Arrastar um local até a borda rola a lista.

**R11 · UC sem rota mostra o vazio com Nova rota.** A lista mostra o vazio, do tamanho do conteúdo, com o botão Nova rota.

**R12 · A lista abre paginada, de 20 em 20.** O total fica embaixo da lista; com mais de uma página, a faixa, os números das páginas e uma seta de cada lado. Filtrar e ordenar voltam pra página 1. No celular, o Mostrar mais traz mais 20 no fim (10, 17).

**R13 · Sem UC, a tela pede o que falta.** O X esvazia o chip, e o conteúdo dá lugar ao pedido, com o botão de escolher. Sem UC, a UO bloqueia e as ações que dependem dela apagam, dizendo o que falta. A barra fica no lugar (16).

## Quadros

A referência oficial de cada tela, momento e estado, no tamanho do aparelho. O PNG é o gabarito; o HTML é o mesmo quadro solto, que abre no navegador. No celular, os momentos de criar, importar e editar são o quadro do aviso, que guarda o lugar na ordem (folha 17, seção 4).

| Referência | Tipo | O quê | Desktop | Tablet | Celular |
|---|---|---|---|---|---|
| T02-00 | tela | as rotas da UC, por UO de saída | [png](quadros/desktop/png/00-tela-as-rotas-da-uc-por-uo-de-saida.png) · [html](quadros/desktop/html/00-tela-as-rotas-da-uc-por-uo-de-saida.html) | [png](quadros/tablet/png/00-tela-as-rotas-da-uc-por-uo-de-saida.png) · [html](quadros/tablet/html/00-tela-as-rotas-da-uc-por-uo-de-saida.html) | [png](quadros/celular/png/00-tela-as-rotas-da-uc-por-uo-de-saida.png) · [html](quadros/celular/html/00-tela-as-rotas-da-uc-por-uo-de-saida.html) |
| T02-01 | momento | Nova rota · passo 1, vazio | [png](quadros/desktop/png/01-momento-nova-rota-passo-1-vazio.png) · [html](quadros/desktop/html/01-momento-nova-rota-passo-1-vazio.html) | [png](quadros/tablet/png/01-momento-nova-rota-passo-1-vazio.png) · [html](quadros/tablet/html/01-momento-nova-rota-passo-1-vazio.html) | [png](quadros/celular/png/01-momento-nova-rota-passo-1-vazio.png) · [html](quadros/celular/html/01-momento-nova-rota-passo-1-vazio.html) |
| T02-02 | momento | Nova rota · planilha importada | [png](quadros/desktop/png/02-momento-nova-rota-planilha-importada.png) · [html](quadros/desktop/html/02-momento-nova-rota-planilha-importada.html) | [png](quadros/tablet/png/02-momento-nova-rota-planilha-importada.png) · [html](quadros/tablet/html/02-momento-nova-rota-planilha-importada.html) | [png](quadros/celular/png/02-momento-nova-rota-planilha-importada.png) · [html](quadros/celular/html/02-momento-nova-rota-planilha-importada.html) |
| T02-03 | momento | Nova rota · roteirização | [png](quadros/desktop/png/03-momento-nova-rota-roteirizacao.png) · [html](quadros/desktop/html/03-momento-nova-rota-roteirizacao.html) | [png](quadros/tablet/png/03-momento-nova-rota-roteirizacao.png) · [html](quadros/tablet/html/03-momento-nova-rota-roteirizacao.html) | [png](quadros/celular/png/03-momento-nova-rota-roteirizacao.png) · [html](quadros/celular/html/03-momento-nova-rota-roteirizacao.html) |
| T02-04 | momento | Editar R-014 · arrastando e incluindo local | [png](quadros/desktop/png/04-momento-editar-r-014-arrastando-e-incluindo-local.png) · [html](quadros/desktop/html/04-momento-editar-r-014-arrastando-e-incluindo-local.html) | [png](quadros/tablet/png/04-momento-editar-r-014-arrastando-e-incluindo-local.png) · [html](quadros/tablet/html/04-momento-editar-r-014-arrastando-e-incluindo-local.html) | [png](quadros/celular/png/04-momento-editar-r-014-arrastando-e-incluindo-local.png) · [html](quadros/celular/html/04-momento-editar-r-014-arrastando-e-incluindo-local.html) |
| T02-05 | momento | Editar R-014 · solto, km e horários refeitos | [png](quadros/desktop/png/05-momento-editar-r-014-solto-km-e-horarios-refeitos.png) · [html](quadros/desktop/html/05-momento-editar-r-014-solto-km-e-horarios-refeitos.html) | [png](quadros/tablet/png/05-momento-editar-r-014-solto-km-e-horarios-refeitos.png) · [html](quadros/tablet/html/05-momento-editar-r-014-solto-km-e-horarios-refeitos.html) | [png](quadros/celular/png/05-momento-editar-r-014-solto-km-e-horarios-refeitos.png) · [html](quadros/celular/html/05-momento-editar-r-014-solto-km-e-horarios-refeitos.html) |
| T02-06 | momento | Editar R-014 · passo 2, recorrência | [png](quadros/desktop/png/06-momento-editar-r-014-passo-2-recorrencia.png) · [html](quadros/desktop/html/06-momento-editar-r-014-passo-2-recorrencia.html) | [png](quadros/tablet/png/06-momento-editar-r-014-passo-2-recorrencia.png) · [html](quadros/tablet/html/06-momento-editar-r-014-passo-2-recorrencia.html) | [png](quadros/celular/png/06-momento-editar-r-014-passo-2-recorrencia.png) · [html](quadros/celular/html/06-momento-editar-r-014-passo-2-recorrencia.html) |
| T02-07 | momento | Editar R-014 · passo 3, previsão e funcionário | [png](quadros/desktop/png/07-momento-editar-r-014-passo-3-previsao-e-funcionário.png) · [html](quadros/desktop/html/07-momento-editar-r-014-passo-3-previsao-e-funcionário.html) | [png](quadros/tablet/png/07-momento-editar-r-014-passo-3-previsao-e-funcionário.png) · [html](quadros/tablet/html/07-momento-editar-r-014-passo-3-previsao-e-funcionário.html) | [png](quadros/celular/png/07-momento-editar-r-014-passo-3-previsao-e-funcionário.png) · [html](quadros/celular/html/07-momento-editar-r-014-passo-3-previsao-e-funcionário.html) |
| T02-08 | estado | nenhuma rota na UC | [png](quadros/desktop/png/08-estado-nenhuma-rota-na-uc.png) · [html](quadros/desktop/html/08-estado-nenhuma-rota-na-uc.html) | [png](quadros/tablet/png/08-estado-nenhuma-rota-na-uc.png) · [html](quadros/tablet/html/08-estado-nenhuma-rota-na-uc.html) | [png](quadros/celular/png/08-estado-nenhuma-rota-na-uc.png) · [html](quadros/celular/html/08-estado-nenhuma-rota-na-uc.html) |
| T02-09 | estado | Nova rota · endereço não encontrado | [png](quadros/desktop/png/09-estado-nova-rota-endereco-nao-encontrado.png) · [html](quadros/desktop/html/09-estado-nova-rota-endereco-nao-encontrado.html) | [png](quadros/tablet/png/09-estado-nova-rota-endereco-nao-encontrado.png) · [html](quadros/tablet/html/09-estado-nova-rota-endereco-nao-encontrado.html) | [png](quadros/celular/png/09-estado-nova-rota-endereco-nao-encontrado.png) · [html](quadros/celular/html/09-estado-nova-rota-endereco-nao-encontrado.html) |
| T02-10 | estado | sem UC · a tela pede a UC | [png](quadros/desktop/png/10-estado-sem-uc-a-tela-pede-a-uc.png) · [html](quadros/desktop/html/10-estado-sem-uc-a-tela-pede-a-uc.html) | só no computador (folha 17, seção 5) | só no computador (folha 17, seção 5) |

O comportamento de cada referência está em `estados.md`; os textos exatos, em `textos.md`; o que muda no tablet e no celular, em `responsivo.md`; o movimento, em `animacao.md`; cada controle e o que ele faz, em `../../09-interacao/telas/T02.md`.
