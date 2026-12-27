---
source: 80e6d121b2
title: Adicionar ou alterar uma política de objeto
description: Adiciona ou altera uma política de acesso a tabelas e colunas, que oculta tabelas, views ou colunas de usuários, funções ou tipos de usuário.
---

Adiciona uma política de **Acesso a tabelas e colunas** ou, quando `id` é enviado, substitui uma que já existe. A política lista tabelas ou colunas de uma conexão e diz, para cada uma, quem pode ou não pode vê-la.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/auth/obj/update` |
| Permissão | **Controle total** na conexão |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `id` | body | string | Ao alterar | ID da política. Para criar uma, não envie. A alteração substitui todos os objetos e todos os usuários, funções e tipos de usuário da política. |
| `dbconn` | body | string | Sim | Nome da conexão. |
| `desc` | body | string | Sim | **Nome da política**. |
| `enable` | body | string | Não | `1` (padrão): ativa; `0`: rascunho. |
| `configList` | body | array | Sim | Um item por tabela ou coluna. |
| `configList[].schema` | body | string | Sim | Esquema. |
| `configList[].tbname` | body | string | Sim | Tabela ou view. |
| `configList[].obj_type` | body | string | Sim | `1`: tabela inteira; `2`: coluna. Em uma mesma tabela, use a tabela inteira ou colunas, não as duas coisas. |
| `configList[].colname` | body | string | Com `obj_type` 2 | Coluna. Precisa ficar vazio com `obj_type` 1. |
| `configList[].visible` | body | string | Sim | `1`: **Somente os sujeitos selecionados podem visualizar**; quem não está em `grantedList` é excluído. `0`: **Os sujeitos selecionados não podem visualizar**; quem está em `grantedList` é excluído. Use o mesmo valor em todos os itens de uma política. |
| `configList[].grantedList` | body | array | Com `visible` 0 | A quem o item se aplica: `{"name": "...", "type": "0"}`, em que `type` é `0` para usuário, `1` para função e `2` para tipo de usuário (`Administrator`, `SYS_Creator`, `SYS_Reader`). |

## Exemplo

Só a função `Finance` pode ver a coluna `salary`:

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/obj/update" \
  -H "Content-Type: application/json" \
  -d '{
    "dbconn": "Sales DW",
    "desc": "Salary - Finance only",
    "enable": "1",
    "configList": [
      {
        "schema": "public", "tbname": "employees", "obj_type": "2", "colname": "salary",
        "visible": "1",
        "grantedList": [ { "name": "Finance", "type": "1" } ]
      }
    ]
  }'
```

```json
{ "success": true, "code": "200", "id": "371063d227944c5386fbe81faf8c3bc0" }
```

## Erros

HTTP 200 com `success: false`.

| `code` | `msg` | Quando |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | Quem faz a chamada não tem Controle total na conexão. |
| `400` | `configList cannot be empty`, `obj_type must be 1 or 2`, `visible must be 0 or 1`, `column name cannot be empty`, `table policy cannot contain column name`, `table not found: ...`, `column not found: ...`, `grantedList cannot be empty for denySelected policy`, `conflicting visibility for object: ...`, `conflicting object policy for recipient: ...`, `user not found: ...`, `role not found: ...` | A política não é válida. |
| `400` ou `500` | `Permission group does not exist` / `Permission group is not editable` | `id` não existe nesta conexão, ou a política está bloqueada. |

Veja também: [Segurança de dados](/documentation/Datasource/Data-Security/), [Avaliação da OLS](/documentation/System/Permission-Evaluation-Overview/#_4-ols-evaluate-each-policy-then-combine-exclusions)
