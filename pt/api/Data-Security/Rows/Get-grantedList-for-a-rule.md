---
source: b1d9e1fc72
title: Consultar a quem uma política se aplica
description: Consulta os usuários, as funções e os tipos de usuário a que uma política de acesso a linhas se aplica.
---

Consulta os usuários, as funções e os tipos de usuário a que uma política de acesso a linhas se aplica (o campo **Aplica-se a**). Para obter os mesmos dados de várias políticas de uma vez, use [Listar as políticas de acesso a linhas](/api/Data%20Security/Rows/Get%20rule%20list/) com `withGranted: true`.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/auth/row/granted/query` |
| Permissão | **Controle total** na conexão |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `dbconn` | body | string | Sim | Nome da conexão. |
| `group_id` | body | string | Sim | ID da política. |
| `type` | body | string | Não | Só os deste tipo: `0` para usuário, `1` para função, `2` para tipo de usuário. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/granted/query" \
  -H "Content-Type: application/json" \
  -d '{ "dbconn": "Sales DW", "group_id": "8699a11df24c49ddab9451e249ff2c97" }'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    { "group_id": "8699a11df24c49ddab9451e249ff2c97", "name": "Store Managers", "type": "1" },
    { "group_id": "8699a11df24c49ddab9451e249ff2c97", "name": "alice", "type": "0" }
  ]
}
```

## Erros

| `code` | `msg` | Quando |
| --- | --- | --- |
| `400` | `dbconn cannot be empty` / `group_id cannot be empty` | Falta um campo obrigatório. |
| `401` | `No administrative privileges:<connection>` | Quem faz a chamada não tem Controle total na conexão. |

Veja também: [Segurança de dados](/documentation/Datasource/Data-Security/)
