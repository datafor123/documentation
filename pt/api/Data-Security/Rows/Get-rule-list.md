---
source: 4821c152fe
title: Listar as políticas de acesso a linhas
description: Lista as políticas de acesso a linhas e, se você pedir, as condições e a quem cada uma se aplica.
---

Lista as políticas de acesso a linhas. Sem `dbconn`, ficam de fora as políticas de conexões que quem faz a chamada não pode gerenciar.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/auth/row/query` |
| Permissão | **Controle total** na conexão |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `dbconn` | body | string | Não | Só as políticas desta conexão. |
| `id` | body | string | Não | Só esta política. |
| `enable` | body | string | Não | `1`: só as ativas; `0`: só os rascunhos. |
| `withConfig` | body | boolean | Não | Padrão: `false`. Inclui `configList` (tabelas e condições). |
| `withGranted` | body | boolean | Não | Padrão: `false`. Inclui `grantedList` (a quem a política se aplica). |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/query" \
  -H "Content-Type: application/json" \
  -d '{ "dbconn": "Sales DW", "withConfig": true, "withGranted": true }'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    {
      "id": "8699a11df24c49ddab9451e249ff2c97",
      "dbconn": "Sales DW",
      "desc": "Store managers - own stores",
      "enable": "1",
      "editable": "1",
      "add_by": "admin",
      "add_time": "2026-10-08 09:30:00.0",
      "update_by": "admin",
      "update_time": "2026-10-09 14:12:00.0",
      "configList": [
        { "id": "c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6", "dbconn": "Sales DW", "schema": "public", "tbname": "stores", "sql": "\"store_manager\" = #{system.username}" }
      ],
      "grantedList": [ { "name": "Store Managers", "type": "1" } ]
    }
  ]
}
```

`desc` é o **Nome da política**. `editable` é `0` nas políticas bloqueadas, que não podem ser alteradas nem excluídas. Em `grantedList`, `type` é `0` para usuário, `1` para função e `2` para tipo de usuário.

## Erros

| `code` | `msg` | Quando |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | `dbconn` foi enviado, e quem faz a chamada não tem Controle total nessa conexão. |

Veja também: [Segurança de dados](/documentation/Datasource/Data-Security/)
