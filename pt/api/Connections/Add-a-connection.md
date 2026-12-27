---
source: 0daef6e87b
title: Adicionar uma conexão
description: Adiciona uma conexão de dados JDBC; quem a cria recebe Controle total sobre ela.
---

Adiciona uma conexão de dados. A ACL da nova conexão dá Controle total a quem faz a chamada e não dá acesso a mais ninguém; para compartilhá-la, use [Alterar a ACL de uma conexão](/api/Connections/Change%20acl%20for%20connections/).

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/connection/add` |
| Permissão | Tipo de usuário Criador ou Administrador. Só administradores podem criar conexões com o servidor em que fica o repositório do Datafor, com mecanismos que rodam dentro do Datafor (DuckDB, SQLite, MS Access, CSV), com fontes de dados JNDI ou com destinos que o Datafor não consegue identificar. |
| Tipo de conteúdo | `application/json` |

Antes, teste as configurações com [Testar uma conexão](/api/Connections/Test%20a%20connection/).

## Parâmetros

O corpo é um objeto de conexão. Estes são os campos de que a maioria das integrações precisa:

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `name` | body | string | Sim | Nome da conexão, único no servidor. Os espaços no início e no fim são removidos. |
| `databaseType` | body | object | Sim | Tipo do banco de dados, com pelo menos `name` e `shortName`, por exemplo `{"name": "PostgreSQL", "shortName": "POSTGRESQL"}`. Veja [Bancos de dados compatíveis](/documentation/Datasource/Supported-Databases/). |
| `accessType` | body | string | Sim | `NATIVE` para JDBC. Com `JNDI` (só administradores), `databaseName` é usado como nome JNDI. |
| `hostname` | body | string | Sim | Host do banco de dados. |
| `databasePort` | body | string | Sim | Porta. |
| `databaseName` | body | string | Sim | Nome do banco de dados (ou do serviço, conforme o banco). |
| `username`, `password` | body | string | Não | Conta do banco de dados. Use uma conta sem direitos sobre o banco do repositório do Datafor. |
| `attributes` | body | object | Não | Pares de chave e valor em texto: `PORT_NUMBER` (igual a `databasePort`), `driverId` (um driver enviado em [Gerenciar drivers JDBC](/documentation/Datasource/JDBC-Driver-Management/)), `CUSTOM_DRIVER_CLASS` e `CUSTOM_URL` (para o tipo de banco genérico). |
| `extraOptions` | body | object | Não | Opções da URL JDBC, com chaves no formato `<SHORTNAME>.<option>`, por exemplo `"POSTGRESQL.sslmode": "require"`. |
| `connectSql` | body | string | Não | SQL executado sempre que uma conexão é aberta. |
| `usingConnectionPool` | body | boolean | Não | Usa um pool de conexões. |
| `connectionPoolingProperties` | body | object | Não | Configurações do pool, como `maxActive`, `maxIdle`, `minIdle` e `validationQuery`. Os valores padrão estão em [Listar os parâmetros do pool de conexões](/api/Connections/Get%20pooling%20parameters/). |
| `id` | body | string | Não | Deixe `null`; quem atribui o ID é o servidor. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/add" \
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
    "attributes": { "PORT_NUMBER": "5432" },
    "extraOptions": {},
    "usingConnectionPool": true,
    "connectionPoolingProperties": { "maxActive": "20", "minIdle": "1" }
  }'
```

```json
{ "success": true, "code": "200" }
```

## Erros

HTTP 200 com `success: false`, `code` `"500"` e o motivo em `msg`.

| Início de `msg` | Quando |
| --- | --- |
| `CONNECTION_CREATE_FORBIDDEN` | O tipo de usuário de quem faz a chamada não pode criar conteúdo. |
| `LOCAL_CONNECTION_ADMIN_ONLY` | Quem faz a chamada não é administrador, e o destino é o servidor do repositório, um mecanismo que roda dentro do Datafor, JNDI ou um destino não reconhecido. |
| `INTERNAL_CONNECTION_FORBIDDEN` | O nome ou o nome JNDI é o de uma das fontes de dados internas do Datafor. |
| Texto com o nome da conexão | Já existe uma conexão com esse nome, ou o banco de dados recusou as configurações. |

Veja também: [Bancos de dados compatíveis](/documentation/Datasource/Supported-Databases/), [Conexões de dados: destinos e SQL personalizado](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql)
