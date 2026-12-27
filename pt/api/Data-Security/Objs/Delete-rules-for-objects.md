---
source: 873a2dbe14
title: Excluir políticas de objeto
description: Exclui uma ou mais políticas de acesso a tabelas e colunas.
---

Exclui políticas de acesso a tabelas e colunas, com os objetos e os usuários, funções e tipos de usuário de cada uma. A resposta traz o resultado de cada política separadamente.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/auth/obj/deleteBatch` |
| Permissão | **Controle total** na conexão de cada política |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| (body) | body | array | Sim | Políticas a excluir: `[{"id": "...", "dbconn": "..."}]`. |

As políticas bloqueadas (`editable` `0`) não são excluídas.

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/obj/deleteBatch" \
  -H "Content-Type: application/json" \
  -d '[ { "id": "371063d227944c5386fbe81faf8c3bc0", "dbconn": "Sales DW" } ]'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    { "id": "371063d227944c5386fbe81faf8c3bc0", "dbconn": "Sales DW", "success": true, "msg": "success" }
  ]
}
```

## Erros

Em cada item de `data`, com `success: false`:

| `code` | `msg` | Quando |
| --- | --- | --- |
| `401` | `id cannot be empty` / `dbconn cannot be empty` | Falta um campo. |
| `401` | `No administrative privileges:<connection>` | Quem faz a chamada não tem Controle total na conexão. |
| (nenhum) | Erro do banco de dados | A exclusão falhou. |

Veja também: [Segurança de dados](/documentation/Datasource/Data-Security/)
