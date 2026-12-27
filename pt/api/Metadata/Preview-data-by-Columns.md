---
source: d7db361d40
title: Pré-visualizar os dados
description: Retorna uma amostra de linhas de uma tabela ou consulta SQL, com a segurança de dados aplicada.
---

Retorna uma amostra de linhas de uma tabela (se você quiser, só de algumas colunas e com um filtro) ou de uma consulta SQL. As políticas de **Acesso a linhas** e de **Acesso a tabelas e colunas** são aplicadas, a menos que você envie `all=true`.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/metadata/previewcolumn` |
| Permissão | **Leitura** na conexão. `where` e as expressões de coluna exigem permissão para usar fragmentos de SQL na conexão; `sql`, permissão para executar SQL nativo; `all=true`, **Controle total**. |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

`POST /plugin/datafor-modeler/api/metadata/preview` recebe os mesmos parâmetros e retorna o mesmo resultado.

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `connection` | form | string | Sim | Nome da conexão. |
| `schema` | form | string | Com `table` | Esquema da tabela. |
| `table` | form | string | `table` ou `sql` | Nome da tabela ou view. |
| `sql` | form | string | `table` ou `sql` | Consulta a pré-visualizar no lugar de uma tabela. Tem precedência sobre `table`. |
| `columns` | form | string | Não | Só para tabelas. Array JSON de colunas: `{"name": "region"}` ou, para uma expressão, `{"name": "year", "detail": "extract(year from order_date)"}`. Padrão: todas as colunas que quem faz a chamada pode ver. |
| `where` | form | string | Não | Condição do filtro, sem a palavra-chave `WHERE`. |
| `start` | form | integer | Não | Padrão: `0`. Linhas a pular. |
| `limit` | form | integer | Não | Padrão: `50`. Não passa do máximo de linhas de prévia do servidor (1.000 por padrão). |
| `isEncode` | form | boolean | Não | Padrão: `false`. `true` quando `sql`, `where` e cada `detail` estão codificados em Base64 (UTF-8). |
| `withParams` | form | string | Não | Padrão: `0`. Com `1`, os parâmetros globais usados no SQL que não estão em `params` recebem o valor padrão deles. |
| `params` | form | string | Não | Array JSON de valores de parâmetros: `{"name": "...", "value": "..."}`. |
| `isMoreDetail` | form | boolean | Não | Padrão: `false`. Acrescenta detalhes de formatação a `meta`. |
| `all` | form | boolean | Não | Padrão: `false`. Com `true`, as políticas de Acesso a linhas e de Acesso a tabelas e colunas não são aplicadas. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/previewcolumn" \
  --data-urlencode "connection=Sales DW" \
  --data-urlencode "schema=public" \
  --data-urlencode "table=orders" \
  --data-urlencode 'columns=[{"name":"order_id"},{"name":"region"}]' \
  --data-urlencode "limit=2"
```

```json
{
  "success": true,
  "msg": "success",
  "meta": [
    { "name": "order_id", "typeDesc": "Integer", "type": 5, "originalColumnTypeName": "int4" },
    { "name": "region", "typeDesc": "String", "type": 2, "originalColumnTypeName": "varchar", "length": 30 }
  ],
  "data": [
    { "order_id": 1001, "region": "North" },
    { "order_id": 1002, "region": "West" }
  ]
}
```

## Erros

HTTP 200 com `success: false`.

| `code` / `msg` | Quando |
| --- | --- |
| `msg`: `parameter table or sql cannot be both empty` | Nem `table` nem `sql` foi enviado. |
| `code` `"403"`, `msg`: `SQL_EXECUTE_FORBIDDEN:<connection>` | Quem faz a chamada enviou `sql`, mas não pode executar SQL nativo nesta conexão. |
| `code` `"403"`, `msg`: `SQL_FRAGMENT_FORBIDDEN:<connection>` | Quem faz a chamada enviou `where` ou uma expressão de coluna, mas não pode usar fragmentos de SQL nesta conexão. |
| `code` `"401"`, `msg`: `no table privileges` / `no column privileges` | Acesso a tabelas e colunas oculta a tabela ou uma das colunas pedidas. |
| `code` `"401"`, `msg`: `No admin privileges:<connection>` | `all=true` sem Controle total. |
| `code` `"404"`, `msg`: `table not found` | A tabela não existe. |
| `code` `"400"`, `msg`: `column not found:<name>` | Uma das colunas pedidas não existe, ou a condição não é permitida. |

Veja também: [Consultar a sensibilidade de uma conexão](/api/Connections/Get%20connection%20sensitivity/), [Segurança em nível de linha nas análises](/documentation/Datasource/Row-Level-Security-in-Analytics/)
