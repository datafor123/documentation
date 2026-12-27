---
source: ebe3d99e5f
title: Listar as políticas de objeto
description: Lista as políticas de acesso a tabelas e colunas e, se você pedir, os objetos e a quem cada uma se aplica.
---

Lista as políticas de acesso a tabelas e colunas. Sem `dbconn`, ficam de fora as políticas de conexões que quem faz a chamada não pode gerenciar.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/auth/obj/query` |
| Permissão | **Controle total** na conexão |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `dbconn` | body | string | Não | Só as políticas desta conexão. |
| `id` | body | string | Não | Só esta política. |
| `enable` | body | string | Não | `1`: só as ativas; `0`: só os rascunhos. |
| `withConfig` | body | boolean | Não | Padrão: `false`. Inclui `configList` (tabelas e colunas). |
| `withGranted` | body | boolean | Não | Padrão: `false`. Com `withConfig`, acrescenta `grantedList` e `visible` a cada objeto. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/obj/query" \
  -H "Content-Type: application/json" \
  -d '{ "dbconn": "Sales DW", "withConfig": true, "withGranted": true }'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    {
      "id": "371063d227944c5386fbe81faf8c3bc0",
      "dbconn": "Sales DW",
      "desc": "Salary - Finance only",
      "enable": "1",
      "editable": "1",
      "add_by": "admin",
      "update_by": "admin",
      "configList": [
        {
          "obj_key": "\"public\".\"employees\".\"salary\"",
          "schema": "public",
          "tbname": "employees",
          "obj_type": "2",
          "colname": "salary",
          "visible": "1",
          "grantedList": [ { "name": "Finance", "type": "1" } ]
        }
      ]
    }
  ]
}
```

`desc` é o **Nome da política**. Em `visible`, `1` é **Somente os sujeitos selecionados podem visualizar** e `0` é **Os sujeitos selecionados não podem visualizar**.

## Erros

| `code` | `msg` | Quando |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | `dbconn` foi enviado, e quem faz a chamada não tem Controle total nessa conexão. |

Veja também: [Segurança de dados](/documentation/Datasource/Data-Security/)
