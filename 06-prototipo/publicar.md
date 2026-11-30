# Publicar

O protótipo sobe na Vercel a partir deste repositório. **No ar desde 30/11/2026, em [mobs2-logistica-web-prototipo.vercel.app](https://mobs2-logistica-web-prototipo.vercel.app)**, no projeto `mobs2-logistica-web-prototipo`, ligado ao GitHub: cada push na `main` publica sozinho, e o deploy aparece no repositório, em Environments · Production.

1. Na Vercel, importe o repositório `felipeuxdesign/sgf-logistica-mobs2-web`.
2. Em **Root Directory**, escolha `06-prototipo/app`, com **Include source files outside of the Root Directory** ligado: o app lê `04-dados`, `05-recursos` e `02-telas`, que ficam fora dele.
3. O resto vem da `06-prototipo/app/vercel.json`: `npm ci`, `npm run build`, a saída em `dist`, toda rota volta pro `index.html` (o endereço direto abre certo, como `/parametros?ref=T04-12`), e `X-Robots-Tag: noindex`.
4. Antes de subir, rode local `npm run build` e `npm run preview`: o que funciona no modo de desenvolvimento às vezes quebra no build.
5. Com o link no ar, ele entra no README (o `Abrir o protótipo`), no `GUIA-DE-LEITURA.md` e no site do repositório (feito em 30/11).

O repositório é público desde 30/11/2026, a pedido do Felipe, como o do app do motorista: o conteúdo é da Mobs2 e é pra consulta, nos termos do `LICENSE`.
