---
source: e7466c3286
title: Consultar as tabelas e condições de uma política
description: Consulta as tabelas e as condições de uma política de acesso a linhas.
---

Consulta as tabelas e as condições de uma política de acesso a linhas. Para obter os mesmos dados de várias políticas de uma vez, use [Listar as políticas de acesso a linhas](/api/Data%20Security/Rows/Get%20rule%20list/) com `withConfig: true`.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/auth/row/config/query` |
| Permissão | **Controle total** na conexão |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `dbconn` | body | string | Sim | Nome da conexão. |
| `group_id` | body | string | Sim | ID da política. |
| `schema` | body | string | Não | Só as condições deste esquema. |
| `tbname` | body | string | Não | Só as condições desta tabela. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/config/query" \
  -H "Content-Type: application/json" \
  -d '{ "dbconn": "Sales DW", "group_id": "8699a11df24c49ddab9451e249ff2c97" }'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    {
      "id": "c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6",
      "group_id": "8699a11df24c49ddab9451e249ff2c97",
      "dbconn": "Sales DW",
      "schema": "public",
      "tbname": "stores",
      "sql": "\"store_manager\" = #{system.username}"
    }
  ]
}
```

`rows` também é retornado quando a política foi criada no construtor de condições do console.

## Erros

| `code` | `msg` | Quando |
| --- | --- | --- |
| `400` | `dbconn cannot be empty` / `group_id cannot be empty` | Falta um campo obrigatório. |
| `401` | `No administrative privileges:<connection>` | Quem faz a chamada não tem Controle total na conexão. |

Veja também: [Segurança de dados](/documentation/Datasource/Data-Security/)
