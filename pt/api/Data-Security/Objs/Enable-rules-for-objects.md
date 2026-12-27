---
source: eb8056d35e
title: Ativar ou desativar políticas de objeto
description: Ativa ou desativa uma ou mais políticas de acesso a tabelas e colunas.
---

Ativa ou desativa políticas de acesso a tabelas e colunas. A política desativada é mantida, mas deixa de contar no acesso efetivo. Antes de ativar, o Datafor valida de novo a política gravada.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/auth/obj/enableBatch` |
| Permissão | **Controle total** na conexão de cada política |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| (body) | body | array | Sim | `[{"id": "...", "dbconn": "...", "enable": "1"}]`. Em `enable`, `1` ativa e `0` desativa. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/obj/enableBatch" \
  -H "Content-Type: application/json" \
  -d '[ { "id": "371063d227944c5386fbe81faf8c3bc0", "dbconn": "Sales DW", "enable": "1" } ]'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    { "id": "371063d227944c5386fbe81faf8c3bc0", "dbconn": "Sales DW", "enable": "1", "success": true }
  ]
}
```

## Erros

Em cada item de `data`, com `success: false`:

| `code` | `msg` | Quando |
| --- | --- | --- |
| `401` | `id cannot be empty` / `dbconn cannot be empty` / `enable cannot be empty` / `enable must be 0 or 1` | Falta um campo, ou ele não é válido. |
| `401` | `No administrative privileges:<connection>` | Quem faz a chamada não tem Controle total na conexão. |
| `400` | Mensagem de validação | Não foi possível ativar a política porque uma tabela, uma coluna, um usuário, uma função ou um tipo de usuário gravado nela não é mais válido. |

Veja também: [Segurança de dados](/documentation/Datasource/Data-Security/)
