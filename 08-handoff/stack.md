# A stack do produto real

A definir pelo time. O protótipo usa Vite, React 18 e JavaScript porque é o padrão da casa pra protótipo; isso não decide nada do produto.

O que o desenho já pede de qualquer stack:

- tokens como variáveis (`03-design-system/tokens.json` é o formato neutro), com o tema claro como um bloco de valores, e os de movimento (`03-design-system/movimento.md`) como tokens também: nenhuma duração, curva ou escala escrita à mão;
- Inter 4.0 empacotada e algarismo tabular em todo número;
- Lucide 0.460.0, traço 1,75;
- Google Maps com o estilo da folha 11 no escuro e no claro (as cores de `05-recursos/mapa/mapa.md`, o claro conferido na folha 19), os nomes de via postos por vista e o vidro só sobre o mapa; no Replay, os controles do mapa do modelo do M2 (C-226). Os controles do M2 sobre a API do Google, peça por peça, estão no M2, na seção do mapa (`03-design-system/m2/textos/secoes/17-mapa.md`, em No produto, sobre o Google Maps): os botões do Google saem e os do M2 vão por cima, e o logo e os créditos do Google ficam à vista;
- geocodificação e roteirização pelo serviço de mapa, com o motor por porte decidido pelo time (C-38);
- PDF de documento no layout da folha 18 (A4 deitado e em pé, cabeçalho igual em toda página) e Excel;
- notificação por WhatsApp e e-mail, com opt-in, reenvio e histórico (o provedor é integração da Mobs2, C-82), e o envio de relatório por assinatura, com as três tentativas de 15 em 15 min;
- **a paginação no servidor** (C-154 e C-213): a página tem 20 linhas, sem seletor, e o servidor manda a página e a contagem do recorte (UC, UO, dia ou período), que é barata. Com os números das páginas, a página se pede pela posição (a 6 é da linha 101 à 120), então o servidor pagina sobre um recorte fixo, o da hora em que a lista abriu ou mudou de filtro. Nas listas que recebem dado enquanto a pessoa lê (Violações e ocorrências, Gestão de viagens, Log), use um cursor desse recorte: o que chega depois não empurra as páginas, e entra quando a pessoa filtra de novo ou volta pra página 1. A página, o filtro e a ordem vão pra URL;
- **a barra de rolagem como estilo da barra do navegador** (C-211 e C-216), numa classe só: `scrollbar-width`, `scrollbar-color` e `::-webkit-scrollbar` com os tokens (trilho de 12, polegar de 8 a 2 da borda, mínimo de 32), `scrollbar-gutter: stable` onde o respiro é da barra e `overscroll-behavior: contain` na área que rola; nenhuma barra desenhada à mão, e nenhuma no toque;
- uma rolagem por área e por direção (P11), com o que fica preso fora do trilho (`position: sticky` no cabeçalho da tabela e na linha do grupo);
- responsivo de 320 a 2560, com as faixas de `02-telas/responsivo.md` e as regras de `10-responsividade/`.
