---
source: 8c8bd66d05
title: Fazer logout
description: Encerra a sessão do cookie atual e responde em JSON.
---

Encerra a sessão identificada pelo cookie `JSESSIONID`.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor/api/extension/auth/logout` |
| Permissão | Qualquer pessoa |
| Tipo de conteúdo | nenhum |

## Parâmetros

Nenhum. A sessão é obtida do cookie.

## Exemplo

```bash
curl -b cookies.txt "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/logout"
```

```json
{
  "success": true,
  "code": "200",
  "data": "1"
}
```

| `data` | Significado |
| --- | --- |
| `"1"` | A sessão estava conectada e foi encerrada. |
| `"2"` | A sessão não estava conectada; nada mudou. |

## Erros

| `code` | Quando |
| --- | --- |
| `"500"` | Não foi possível encerrar a sessão; o motivo está em `msg`. |

Veja também: [Fazer login](/api/Authentication/Restful%20Login/)
