# Os dados

O mock é o contrato: toda tela tira o que mostra daqui, e nenhum número é digitado no componente.

| Arquivo | O que é |
|---|---|
| `contrato.md` | as regras do mock, os arquivos e os números-âncora |
| `formatos.md` | como cada dado vira texto na tela (pessoa, ativo, número, data, faixa, duração) |
| `mock/*.json` | o dado, um arquivo por assunto, cada um com o `_sobre` dizendo quais quadros ele alimenta |
| `mock/casos.json` | os 55 casos que produzem os estados: um por estado com quadro, o T04-18 (a conta sem o WhatsApp ativado, sem quadro; era o T04-12 até 23/11) e o Log de 90 dias; os de volume apontam pro `volume.json` |
| `mock/volume.json` | os quatro casos de volume (C-218): a UC com 18 áreas, os Motivos com 26, a frota de 24 ativos e o Log de 90 dias (193 alterações). Somam itens ao mesmo dia, pra mostrar onde a lista rola e onde pagina |
| `divergencias.md` | onde os quadros discordam entre si e o que vale, o que nenhum quadro mostra e os avisos pro código |
| `gate/gate.mjs` | a conferência: `node 04-dados/gate/gate.mjs`, da raiz do repositório (ou `npm run gate`, de dentro do `06-prototipo/app/`) |
| `mock/_notas/` e `mock/_casos/` | as notas de quem montou cada parte do mock e os casos por grupo, pra consulta |

Mudou o mock, roda o gate. Achou um valor que a tela precisa e o mock não tem: escreva no `CHANGELOG.md` e em `divergencias.md`, nunca invente.
