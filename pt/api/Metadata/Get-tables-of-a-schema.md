---
source: f0d4d9acc2
title: Listar as tabelas de um esquema
description: Lista as tabelas e views de um ou mais esquemas de uma conexão, já filtradas pela segurança de dados.
---

Lista as tabelas e views de um ou mais esquemas, agrupadas por esquema. Ficam de fora as tabelas que as políticas de **Acesso a tabelas e colunas** ocultam de quem faz a chamada.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/metadata/tables` |
| Permissão | **Leitura** na conexão. `all=true` exige **Controle total** na conexão. |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `connection` | form | string | Sim | Nome da conexão. |
| `schema` | form | string | Não | O nome de um esquema ou um array JSON de nomes, como `["public","staging"]`. Ignorado nas conexões de conjuntos de dados de arquivo. |
| `tables` | form | string | Não | Em vez de listar esquemas, procura objetos específicos: um array JSON de `{"schema": "...", "name": "...", "type": "1"}`. Os objetos que não existem ficam de fora. |
| `includeCaption` | form | boolean | Não | Padrão: `false`. Acrescenta `caption`, obtido do dicionário de tabelas. |
| `includeQuery` | form | boolean | Não | Padrão: `false`. Lista também as consultas salvas (`type` `3`) dos esquemas pedidos. |
| `all` | form | boolean | Não | Padrão: `false`. Com `true`, as políticas de Acesso a tabelas e colunas não são aplicadas. |
| `refresh`, `usemeta` | form | boolean | Não | Padrão: `true`. Aceitos por compatibilidade; não mudam o resultado. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/tables" \
  --data-urlencode "connection=Sales DW" \
  --data-urlencode 'schema=["public"]'
```

```json
{
  "success": true,
  "msg": "success",
  "databaseTypeName": "PostgreSQL",
  "databaseTypeShortName": "POSTGRESQL",
  "startQuote": "\"",
  "endQuote": "\"",
  "data": {
    "public": [
      { "schema": "public", "name": "orders", "fullname": "\"public\".\"orders\"", "type": "1" },
      { "schema": "public", "name": "v_customers", "fullname": "\"public\".\"v_customers\"", "type": "2" }
    ]
  },
  "typeCatalog": "..."
}
```

`type` é `1` para tabela, `2` para view e `3` para consulta salva.

## Erros

HTTP 200 com `success: false`.

| `code` / `msg` | Quando |
| --- | --- |
| `msg`: `parameter connection cannot be empty` | Falta `connection`. |
| `msg`: `parameter tables is invalid` | `tables` não é um array JSON de objetos. |
| `code` `"401"`, `msg`: `No administrative privileges:<connection>` | `all=true` sem Controle total na conexão. |
| `msg`: `CONNECTION_READ_FORBIDDEN: ...` | Quem faz a chamada não tem Leitura na conexão. |

Veja também: [Listar as colunas de tabelas](/api/Metadata/Get%20Columns%20of%20tables/), [Segurança de dados](/documentation/Datasource/Data-Security/)
