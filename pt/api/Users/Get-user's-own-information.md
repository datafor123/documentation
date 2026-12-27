---
source: 83be4b7f6c
title: Consultar os dados do próprio usuário
description: Consulta o perfil do usuário conectado ou, para um administrador, o de qualquer usuário.
---

Consulta o perfil do usuário conectado. Os administradores podem indicar outro usuário.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/user/detail` |
| Permissão | Qualquer usuário conectado, para o próprio perfil; Administrador, para o de outros usuários |
| Tipo de conteúdo | nenhum |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `username` | query | string | Não | Usuário a consultar. Padrão: o usuário conectado. |

## Exemplo

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "user": {
      "userid": "analyst1",
      "username": "analyst1",
      "name": "Analyst One",
      "title": "Analyst",
      "company": "Example Corp",
      "dept": "Sales",
      "email": "analyst1@example.com",
      "mobile": "555-0100",
      "enabled": "1",
      "ai_enabled": "0",
      "create_time": 1737601114115,
      "update_time": 1740013039357
    }
  }
}
```

Os campos são os de [Listar os usuários](/api/Users/Get%20Users/), menos os das funções; os vazios ficam de fora, e a senha nunca é retornada. `data` é `{}` quando o usuário não existe ou quando a chamada é anônima.

## Erros

| `code` | Quando |
| --- | --- |
| `"401"` | `username` indica outro usuário, e quem faz a chamada não é administrador (`msg`: `no auth`). |

Veja também: [Adicionar ou alterar um usuário](/api/Users/Add%20or%20modify%20a%20user/)
