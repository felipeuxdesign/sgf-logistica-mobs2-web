# O protótipo

O SGF Logística web navegável: Vite, React 18 e React Router, sem biblioteca de componentes de fora. O app lê o mock e os recursos de fora dele (`../../04-dados`, `../../05-recursos`, `../../02-telas/quadros.json`), sem copiar: o mock é o contrato. A lei de quem mexe aqui está em [`../CLAUDE.md`](../CLAUDE.md).

## Rodar

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`. `npm run build` gera o build de produção, `npm run preview` mostra o build, e `npm run gate` confere o mock.

## Onde está cada coisa

```
src/
  ds/          as peças comuns, uma vez cada: filtros, lista, tabela, camadas, campos, abas, dica, estados
  casca/       a sidebar, a topbar, a gaveta, o menu da conta, a empresa e a UC
  mapa/        a base de Belo Horizonte, a projeção, arrastar e zoom, marcadores e os nomes por vista
  telas/       uma pasta por tela, T01-areas a T13-log
  dados/       a ponte com o mock e os formatos
  estado/      o estado global (empresa, UC, tema, faixa)
  simulacao/   o relógio fixo, a atualização do Ao vivo, importar e baixar
  palco/       o painel do protótipo e o aviso de abertura, fora da tela
scripts/       portar o CSS dos quadros, copiar as amostras e gerar os ícones
testes/        as conferências (em ../../08-handoff/testes-prontos.md)
vercel.json    a publicação (em ../publicar.md)
```
