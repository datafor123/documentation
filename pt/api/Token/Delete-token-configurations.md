---
source: 848d71c637
title: Excluir configurações de token
description: Exclui uma ou mais configurações de token de incorporação (JWT) pelo nome.
---

Exclui configurações de token de incorporação (JWT). Os tokens emitidos com uma configuração excluída, inclusive os pessoais, param de funcionar na hora.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/token/deleteBatch` (várias) ou `POST /plugin/datafor-modeler/api/token/delete` (uma) |
| Permissão | Administrador |
| Tipo de conteúdo | `application/json` em `deleteBatch`; `application/x-www-form-urlencoded` em `delete` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| (body) | body | string[] | Sim, em `deleteBatch` | Nomes das configurações, em um array JSON. |
| `name` | form | string | Sim, em `delete` | Nome da configuração. |

Um nome que não existe é ignorado, sem erro.

## Exemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/deleteBatch" \
  -H "Content-Type: application/json" \
  -d '["ERP", "OA"]'

curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/delete" \
  -d "name=ERP"
```

```json
{
  "success": true,
  "msg": "success"
}
```

A exclusão é definitiva: as configurações não vão para a Lixeira. Com o registro de auditoria ativado, cada uma é registrada como **Excluir token**.

## Erros

| `code` | Quando |
| --- | --- |
| `"403"` | Quem faz a chamada não é administrador (`msg`: `no permission`). |
| (nenhum) | Não foi possível excluir uma das configurações: `success` é `false` e o motivo está em `msg`. Com `deleteBatch`, as que vêm antes dela na lista já foram excluídas. |

Veja também: [JSON Web Token (JWT)](/documentation/System/JWT/)
