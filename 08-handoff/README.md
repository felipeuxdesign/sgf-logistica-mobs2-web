# Pro dev

Esta pasta é por onde começa quem vai construir a web da torre de verdade. A pasta inteira é a fonte da verdade do desenho; o protótipo navegável (`06-prototipo/app/`, publicado em [mobs2-logistica-web-prototipo.vercel.app](https://mobs2-logistica-web-prototipo.vercel.app)) mostra o uso pretendido, tela por tela, nos três tamanhos. A stack do produto é do time (`stack.md`).

O que tem: 13 telas em quatro seções do menu · 399 quadros: 164 no computador, 1440 × 1024 (15 telas, 96 momentos e 53 estados), 117 no tablet, 1024 × 768 (14 telas, 78 momentos e 25 estados), e 118 no celular, 390 × 844 (14 telas, 79 momentos e 25 estados; o Replay não tem quadro nesses dois, C-227) · 22 folhas de design system (00 a 21) · 153 regras de comportamento · 17 arquivos de mock, os casos de cada estado e o gate · as decisões de construção em `07-decisoes/` e as do protótipo em `06-prototipo/prototipo.md` · 13 relatórios e 2 documentos impressos. O que o desenho não mostra aberto está em `09-interacao/`; o responsivo em qualquer largura, em `10-responsividade/`.

## Por onde começar, pela tarefa

| Pra | Leia, nessa ordem |
|---|---|
| Entender o produto | `01-produto/historia.md`, `usuario.md`, `dominio.md`, `historias.md` e `fluxos.md` |
| Construir uma tela | a pasta dela em `02-telas/` (`tela.md`, `estados.md`, `textos.md`, `responsivo.md`, `animacao.md` e os quadros), `03-design-system/componentes.md` e `04-dados/contrato.md` |
| O responsivo | `02-telas/responsivo.md` (as faixas de largura), `10-responsividade/` (o que vale entre os quadros e fora deles, cada peça e cada tela em cada faixa, as larguras da conferência e as fotos), a folha 17 e o `responsivo.md` de cada tela |
| O design system | `03-design-system/README.md`, `tokens.json` (ou `tokens.css`), `leis.md`, `movimento.md` (com a folha 21, que se abre no navegador), `componentes.md`, `notas-de-construcao.md` e as folhas 00 a 21 |
| O que cada controle faz quando o quadro não mostra | `09-interacao/`: cada filtro, cada controle, o mapa, a ferramenta de desenho da área e a matriz de cada tela (`telas/TNN.md`) |
| O tema claro | `03-design-system/tokens.css` (`[data-tema="claro"]`), as folhas 19 e 20 e a parte O claro de `notas-de-construcao.md` |
| O dado | `04-dados/contrato.md`, `formatos.md`, `divergencias.md` e o mock (`04-dados/mock/`, com os casos de volume em `volume.json`) |
| As integrações (mapa e roteirização, telemetria, PDF e Excel, WhatsApp e e-mail, o M2 e o app do motorista) | `stack.md` e `o-que-o-prototipo-simula.md`; o app do motorista é o outro repositório (`mobs2-logistica-app-prototipo`) |
| Testar | `conferir-contra-o-design.md` e o gate (`node 04-dados/gate/gate.mjs`, da raiz) |
| Entender uma decisão | `07-decisoes/`, uma por arquivo; as do protótipo, em `06-prototipo/prototipo.md` |
| O que ainda está aberto | `pendencias-do-desenho.md`: os quadros que discordam do dado que vale e as lacunas que pedem desenho; enquanto isso, vale `04-dados/divergencias.md` |
| Saber se a spec está toda no desenho | `mapa-da-spec.md` |

## O que é norma

- o comportamento: `02-telas/TNN/tela.md` e `estados.md`;
- os textos exatos: `02-telas/TNN/textos.md`;
- a aparência: os quadros (`02-telas/TNN/quadros/`, nos três aparelhos) e as folhas (`03-design-system/folhas/`);
- os tokens, as leis e o movimento: `03-design-system/` (o movimento, em `movimento.md` e na folha 21);
- o que o desenho não mostra aberto, filtro por filtro e controle por controle: `09-interacao/`;
- o responsivo em qualquer largura: `02-telas/responsivo.md` e `10-responsividade/`;
- o dado: `04-dados/mock/`, com o contrato em `04-dados/contrato.md`;
- quando discordam, o mock ganha no dado, o quadro ganha na aparência e a documentação diz o porquê (`../CLAUDE.md`). Decisão marcada como substituída em `07-decisoes/README.md` não vale mais.

## O que é só do protótipo

Não leve pro produto: o dia fixo (17/09/2026, 11:20); o login como Thacyo Lima, com todas as permissões; uma empresa e uma UC; o mock em JSON; o que se edita e some ao sair da tela; o mapa de BH desenhado em SVG; o Ao vivo andando o V-014 a cada 30 s e o Replay tocando o rastro do mock; o palco do protótipo (Espaço + Enter) e o aviso de abertura; os casos de volume do mock; o Exportar que baixa sempre a mesma amostra (`06-prototipo/amostras/`) e o Importar que lê e não grava; o WhatsApp e o e-mail que não saem; os estados de servidor abertos pelo `?ref=`. Como cada um é no produto: `o-que-o-prototipo-simula.md`.

## A stack

O protótipo usa Vite, React 18 e JavaScript, o padrão da casa pra protótipo, e isso não decide nada do produto. O que o desenho pede de qualquer stack, dos tokens como variáveis ao Google Maps no estilo da folha 11, à roteirização, aos documentos da folha 18, à paginação no servidor e ao responsivo de 320 a 2560: `stack.md`.

## Os arquivos desta pasta

| Arquivo | O que é |
|---|---|
| `o-que-o-prototipo-simula.md` | o que é de mentira no protótipo e como é no produto |
| `conferir-contra-o-design.md` | o gabarito, a régua, os tamanhos e o que o desenho já passou: como provar que a tela construída é a do desenho |
| `pendencias-do-desenho.md` | o que o desenho ainda precisa corrigir (quadros que discordam entre si e lacunas) |
| `mapa-da-spec.md` | cada requisito da spec ligado ao quadro ou à regra que o mostra |
| `stack.md` | o que o desenho pede de qualquer stack; a stack do produto é do time |
