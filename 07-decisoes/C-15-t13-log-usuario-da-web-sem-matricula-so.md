# C-15 · Usuário da web sem matrícula (só motorista e auxiliar têm)

Seção: Telas

## Contexto

T13 Log. A spec dizia: Usuário como `matrícula - nome`

## Decisão

Usuário da web sem matrícula (só motorista e auxiliar têm)

## Por quê

Decidido pelo Felipe em 16/10 (matrícula fica como está)

## Revista em 02/12/2026 (no código)

O usuário da web aparece pelo e-mail, sem a rodela das iniciais (`thacyo.lima@logminas.com.br`): na coluna Usuário, no cartão do celular, na lista do chip Usuário, no Exportar e no relatório do Log nos Relatórios. Direção do Felipe: "na tela de logs, em vez de ser nome e rodela ali com as iniciais, é pra ser o email: email não se repete, e nome pode se repetir". O funcionário do app segue `matrícula - nome`, que a matrícula já faz único, e também perde a rodela. A busca da lista (`Buscar e-mail, nome ou matrícula`) ainda acha o usuário da web pelo nome.
