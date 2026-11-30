# O que foi decidido por falta de desenho, no responsivo

Uma linha por decisão tomada na construção quando o desenho e as regras não respondiam. Cada uma também está no `CHANGELOG.md`.

| Data | Onde | O que faltava | O que foi decidido | Por quê |
|---|---|---|---|---|
| 28/11/2026 | Tabela no tablet (C-212, P8) | rolando de lado, o cartão vira área que rola e o cabeçalho preso por `sticky` deixa de valer pra página | o cabeçalho acompanha a rolagem da página por translação e fica preso no topo; a 1ª coluna fica presa na rolagem de lado | a regra pede as duas coisas (cabeçalho preso, R7; tabela rolando de lado com a 1ª coluna presa, `regras.md`) |
| 28/11/2026 | Alvo de toque (lei 8 do protótipo) | o desenho tem peças de 14 a 36 de altura no tablet, e o alvo de 44 não pode mudar o desenho | a área de toque passa da caixa por um pseudo-elemento livre da peça, com a medida que falta pra 44; encostar no vizinho é o limite; o cartão da tabela recorta com folga de 8 (`overflow-clip-margin`) | é o "crescendo só pro lado livre" da lei, sem mexer em pixel do quadro |
| 28/11/2026 | Rodapé da lista apertado | `regras.md` diz que os números saem antes das setas, sem a medida | com menos de 400 de largura no lugar do rodapé (consulta de contêiner), os números saem | 400 é onde o total, as duas setas e os sete lugares deixam de caber com o respiro |
| 28/11/2026 | Respiro de 20 com e sem trilho | a barra pintada ocupa 12 do respiro da direita, e no toque não há barra | com mouse, o respiro vira 8 e o trilho fica nos 12; no toque, o respiro volta a 20 | a tabela segue com a largura do quadro nos dois casos |
| 28/11/2026 | Zoom no fim da escala | `09-interacao/mapa.md` diz que o botão apaga com a dica, sem o texto | `Este é o zoom máximo` e `Este é o zoom mínimo` | o mesmo tom da paginação (`Esta é a primeira página`) |
| 29/11/2026 | Tabela do Log entre 768 e 1371 | a C-212 mandava a tabela rolar de lado no tablet, e o Detalhe sumia da vista no toque | a tabela mede a largura útil: seis colunas a partir de 1100, cinco de 900 a 1099 (o Módulo embaixo do Registro), cartões em duas colunas abaixo de 900; nunca rola de lado | direção do Felipe (a tabela das Rotas é a régua: cabe sem rolar de lado); revê a C-212 no Log |
| 29/11/2026 | Alvo de toque contado da borda | o pseudo-elemento conta da borda pra dentro, e a peça com borda ficava com 42 | a área cresce também o que a borda come (1, ou 1,5 na caixa); o alternador cresce 9; a varredura mede o alcance pixel a pixel | a lei pede 44 de verdade |
