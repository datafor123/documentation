---
source: b19f4da7c0
title: Listar os parâmetros do sistema
description: Lista os parâmetros do sistema (system.username e outros) com os valores que têm na sessão atual.
---

Lista os parâmetros do sistema, como `system.username`, com os valores que têm na sessão de quem faz a chamada. Eles são somente de leitura.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/parameter/system` |
| Permissão | Qualquer usuário conectado |
| Tipo de conteúdo | nenhum |

## Exemplo

```bash
curl -u admin:password \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/system"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    { "id": "system.username", "name": "system.username", "datatype": "2", "source": "3", "type": "1", "default": "admin", "desc": "Login name of the current user" },
    { "id": "system.business-roles-array", "name": "system.business-roles-array", "datatype": "2", "source": "3", "type": "1", "default": "[\"Sales\"]", "desc": "Business roles of the current user (without user types and platform roles), as a JSON array" }
  ]
}
```

`default` traz o valor na sessão atual. A lista completa:

| Nome | Valor |
| --- | --- |
| `system.username` | Nome de login. |
| `system.userid` | ID do usuário. |
| `system.tenant-id` | Locatário. |
| `system.roles` | Todas as funções, inclusive o tipo de usuário, separadas por vírgulas. |
| `system.roles-array` | Todas as funções, inclusive o tipo de usuário, em um array JSON. |
| `system.business-roles-array` | Só as funções de negócio, em um array JSON. |
| `system.locale`, `system.locale-language`, `system.locale-country` | Localidade da sessão, por exemplo `en-US`, `en`, `US`. |
| `system.name`, `system.company`, `system.dept`, `system.title`, `system.email`, `system.mobile`, `system.dob`, `system.description` | Campos do perfil do usuário. |

No SQL do modelo, referencie-os como `#{system.username}`. As condições de acesso a linhas só aceitam `#{system.username}` e `#{system.business-roles-array}`.

Veja também: [Criar parâmetros](/documentation/Analysis/Creating-Parameters/), [Segurança de dados](/documentation/Datasource/Data-Security/)
