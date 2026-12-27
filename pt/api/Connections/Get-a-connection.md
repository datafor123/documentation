---
source: ba5b40cb4e
title: Consultar uma conexão
description: Consulta as configurações de uma conexão de dados pelo nome; a senha nunca é retornada.
---

Consulta as configurações de uma conexão de dados. `password` é sempre `null`.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/connection/get` |
| Permissão | **Leitura** na conexão. Só administradores veem as conexões JNDI e as conexões com destinos não reconhecidos. |
| Tipo de conteúdo | nenhum (query string) |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `name` | query | string | Sim | Nome da conexão. |

## Exemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/get" \
  --data-urlencode "name=Sales DW"
```

```json
{
  "id": "11111111-2222-3333-4444-555555555555",
  "name": "Sales DW",
  "accessType": "NATIVE",
  "accessTypeValue": "NATIVE",
  "databaseType": {
    "name": "PostgreSQL",
    "shortName": "POSTGRESQL",
    "defaultDatabasePort": 5432,
    "defaultDatabaseName": null,
    "defaultOptions": null,
    "extraOptionsHelpUrl": "http://jdbc.postgresql.org/documentation/83/connect.html#connection-parameters"
  },
  "hostname": "db.example.com",
  "databasePort": "5432",
  "databaseName": "sales",
  "username": "report_reader",
  "password": null,
  "attributes": { "PORT_NUMBER": "5432", "driverId": "postgresql" },
  "extraOptions": {},
  "extraOptionsOrder": {},
  "connectSql": "",
  "usingConnectionPool": true,
  "connectionPoolingProperties": { "maxActive": "20", "minIdle": "1" },
  "initialPoolSize": 0,
  "maximumPoolSize": 0,
  "changed": false,
  "partitioned": false,
  "quoteAllFields": false,
  "streamingResults": false,
  "forcingIdentifiersToLowerCase": false,
  "forcingIdentifiersToUpperCase": false,
  "usingDoubleDecimalAsSchemaTableSeparator": false,
  "dataTablespace": "",
  "indexTablespace": "",
  "informixServername": "",
  "SQLServerInstance": null
}
```

## Erros

Ao contrário da maioria dos endpoints de plugins, este retorna códigos de status HTTP reais, com o corpo `{"success": false, "msg": "..."}`.

| Status HTTP | `msg` | Quando |
| --- | --- | --- |
| `403` | `CONNECTION_READ_FORBIDDEN: ...` | Quem faz a chamada não tem Leitura na conexão, ou só administradores podem usar o destino dela. |
| `403` | `INTERNAL_CONNECTION_FORBIDDEN: ...` | A conexão é uma das fontes de dados internas do Datafor. |
| `404` | (conexão não encontrada) | Nenhuma conexão tem esse nome. |
| `500` | `database connection operation failed` | Erro do repositório. |

Veja também: [Listar as conexões](/api/Connections/Get%20connections/), [Verificar se uma conexão existe](/api/Connections/Check%20if%20a%20connection%20exists/)
