---
source: 754d5968be
title: Testar uma conexão
description: Testa se o Datafor consegue abrir uma conexão com o banco de dados usando as configurações informadas.
---

Testa as configurações informadas: abre uma conexão com elas e diz se funcionou. Nada é salvo.

| | |
| --- | --- |
| Método e caminho | `PUT /plugin/datafor-modeler/api/connection/test` |
| Permissão | Para uma conexão nova, a mesma de [Adicionar uma conexão](/api/Connections/Add%20a%20connection/). Para uma conexão salva (mesmo `name`), **Editar** nela e tipo de usuário Criador ou Administrador. |
| Tipo de conteúdo | `application/json` |

## Parâmetros

O corpo tem os mesmos campos de [Adicionar uma conexão](/api/Connections/Add%20a%20connection/). Em uma conexão salva, deixe `password` vazio para testar com a senha gravada.

## Exemplo

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/test" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sales DW",
    "databaseType": { "name": "PostgreSQL", "shortName": "POSTGRESQL" },
    "accessType": "NATIVE",
    "hostname": "db.example.com",
    "databasePort": "5432",
    "databaseName": "sales",
    "username": "report_reader",
    "password": "db-password",
    "attributes": { "PORT_NUMBER": "5432" }
  }'
```

```json
{ "name": "Sales DW", "success": true }
```

`success` é `false` quando não foi possível chegar ao banco de dados ou quando ele recusou o login.

## Erros

Os erros de permissão usam códigos de status HTTP reais, com o corpo `{"success": false, "msg": "..."}`.

| Status HTTP | Início de `msg` | Quando |
| --- | --- | --- |
| `400` | (mensagem) | O corpo está vazio. |
| `403` | `CONNECTION_WRITE_FORBIDDEN` | Quem faz a chamada não tem a permissão Editar na conexão salva. |
| `403` | `CONNECTION_CREATE_FORBIDDEN` | O tipo de usuário de quem faz a chamada não pode criar conteúdo. |
| `403` | `LOCAL_CONNECTION_ADMIN_ONLY` | Quem faz a chamada não é administrador, e o destino é o servidor do repositório, um mecanismo que roda dentro do Datafor, JNDI ou um destino não reconhecido. |
| `403` | `INTERNAL_CONNECTION_FORBIDDEN` | O nome ou o nome JNDI é o de uma das fontes de dados internas do Datafor. |
| `500` | `database connection operation failed` | Não foi possível carregar o driver, ou ocorreu outro erro no servidor. |

Veja também: [Gerenciar drivers JDBC](/documentation/Datasource/JDBC-Driver-Management/)
