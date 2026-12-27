---
source: b41039f7c6
title: Ativar ou desativar políticas de acesso a linhas
description: Ativa ou desativa uma ou mais políticas de acesso a linhas.
---

Ativa ou desativa políticas de acesso a linhas, como a chave **Ativar** no console. A política desativada é mantida, mas deixa de contar no acesso efetivo. Antes de ativar, o Datafor valida de novo a política gravada.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/auth/row/enableBatch` |
| Permissão | **Controle total** na conexão de cada política |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| (body) | body | array | Sim | `[{"id": "...", "dbconn": "...", "enable": "1"}]`. Em `enable`, `1` ativa e `0` desativa. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/enableBatch" \
  -H "Content-Type: application/json" \
  -d '[ { "id": "8699a11df24c49ddab9451e249ff2c97", "dbconn": "Sales DW", "enable": "0" } ]'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    { "id": "8699a11df24c49ddab9451e249ff2c97", "dbconn": "Sales DW", "enable": "0", "success": true }
  ]
}
```

## Erros

Em cada item de `data`, com `success: false`:

| `code` | `msg` | Quando |
| --- | --- | --- |
| `401` | `id cannot be empty` / `dbconn cannot be empty` / `enable cannot be empty` / `enable must be 0 or 1` | Falta um campo, ou ele não é válido. |
| `401` | `No administrative privileges:<connection>` | Quem faz a chamada não tem Controle total na conexão. |
| `400` | Mensagem de validação | Não foi possível ativar a política porque uma condição, uma tabela, um usuário, uma função ou um tipo de usuário gravado nela não é mais válido. |

Veja também: [Segurança de dados](/documentation/Datasource/Data-Security/)
