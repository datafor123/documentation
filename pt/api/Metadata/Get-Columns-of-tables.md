---
source: 74d4f4ad2c
title: Listar as colunas de tabelas
description: Lista as colunas de uma ou mais tabelas, ou de uma consulta SQL, com os tipos delas.
---

Lista as colunas de uma ou mais tabelas ou consultas SQL de uma conexão. Ficam de fora as colunas que as políticas de **Acesso a tabelas e colunas** ocultam de quem faz a chamada.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/metadata/columns` |
| Permissão | **Leitura** na conexão. `all=true` exige **Controle total**; um item com `sql` exige permissão para executar SQL nativo na conexão. |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `connection` | form | string | Sim | Nome da conexão. |
| `pairs` | form | string | Sim | Array JSON com os objetos a descrever: `{"schema": "public", "table": "orders"}` para uma tabela ou `{"sql": "select ..."}` para uma consulta. |
| `isEncode` | form | boolean | Não | Padrão: `false`. `true` quando cada `sql` está codificado em Base64 (UTF-8). |
| `isMoreDetail` | form | boolean | Não | Padrão: `false`. Acrescenta a cada coluna detalhes de formatação, como `formatMask`, `decimalSymbol`, `groupingSymbol` e a localidade. |
| `refresh` | form | boolean | Não | Padrão: `true`. Lê as colunas do banco de dados, não do cache de metadados do servidor. |
| `usemeta` | form | boolean | Não | Padrão: `true`. Lê as colunas pelos metadados JDBC; com `false`, elas são lidas executando uma consulta vazia na tabela. |
| `all` | form | boolean | Não | Padrão: `false`. Com `true`, as políticas de Acesso a tabelas e colunas não são aplicadas. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/columns" \
  --data-urlencode "connection=Sales DW" \
  --data-urlencode 'pairs=[{"schema":"public","table":"orders"}]'
```

```json
{
  "success": true,
  "msg": "success",
  "databaseTypeName": "PostgreSQL",
  "startQuote": "\"",
  "endQuote": "\"",
  "data": [
    {
      "schema": "public",
      "table": "orders",
      "exist": true,
      "fields": [
        { "name": "order_id", "typeDesc": "Integer", "dataType": 1, "originalColumnTypeName": "int4", "originalPrecision": 10, "originalScale": 0 },
        { "name": "region", "typeDesc": "String", "dataType": 2, "originalColumnTypeName": "varchar", "originalPrecision": 30 }
      ]
    }
  ]
}
```

As colunas da chave primária têm `primary: true`. `exist` é `false` quando a tabela não é encontrada ou está oculta para quem faz a chamada; nesse caso, `fields` vem vazio.

## Erros

HTTP 200 com `success: false`.

| `code` / `msg` | Quando |
| --- | --- |
| `msg`: `parameter pairs must be json` / `must be not empty` | Falta `pairs`, ou ele está vazio. |
| `code` `"401"`, `msg`: `No administrative privileges:<connection>` | `all=true` sem Controle total. |
| `code` `"403"`, `msg`: `SQL_EXECUTE_FORBIDDEN:<connection>` | Quem faz a chamada enviou um item com `sql`, mas não pode executar SQL nativo nesta conexão. |
| `msg`: `CONNECTION_READ_FORBIDDEN: ...` | Quem faz a chamada não tem Leitura na conexão. |

Veja também: [Consultar a sensibilidade de uma conexão](/api/Connections/Get%20connection%20sensitivity/), [Segurança de dados](/documentation/Datasource/Data-Security/)
