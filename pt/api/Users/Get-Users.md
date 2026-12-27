---
source: 43535bbbd3
title: Listar os usuários
description: Lista os usuários do locatário atual, com paginação, pesquisa e, se você pedir, as funções.
---

Lista os usuários do locatário atual, como a página **Usuários**.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/user/list` |
| Permissão | Administrador |
| Tipo de conteúdo | nenhum |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `start` | query | integer | Não | Posição do primeiro usuário, contada a partir de zero. Padrão: `0`. |
| `count` | query | integer | Não | Número de usuários a retornar. Padrão: todos. |
| `filter` | query | string | Não | Texto da pesquisa. As palavras são separadas por espaços, e cada uma precisa aparecer (sem diferenciar maiúsculas de minúsculas) no nome de usuário, nome, título, empresa, departamento, celular ou e-mail. |
| `enabled` | query | string | Não | `1`: só os usuários ativos; `0`: só os desativados. |
| `orderBy` | query | string | Não | Coluna usada na ordenação, por exemplo `username` ou `create_time desc`. |
| `withRole` | query | boolean | Não | `true` acrescenta o tipo de usuário e as funções de cada usuário. Padrão: `false`. |

## Exemplo

```bash
curl -u admin:password -G "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/list" \
  --data-urlencode "start=0" --data-urlencode "count=20" --data-urlencode "withRole=true"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "success": true,
    "total": 2,
    "list": [
      {
        "userid": "admin",
        "username": "admin",
        "name": "Administrator",
        "email": "admin@example.com",
        "dept": "IT",
        "enabled": "1",
        "ai_enabled": "1",
        "create_time": 1737599864898,
        "usertype": "Administrator",
        "roles": "",
        "rolesList": [{"rolename": "Administrator", "type": "2"}],
        "canEdit": true
      },
      {
        "userid": "analyst1",
        "username": "analyst1",
        "name": "Analyst One",
        "email": "analyst1@example.com",
        "dept": "Sales",
        "enabled": "1",
        "ai_enabled": "0",
        "create_time": 1737601114115,
        "usertype": "SYS_Reader",
        "roles": "Sales&Finance",
        "rolesList": [
          {"rolename": "SYS_Reader", "type": "2"},
          {"rolename": "Sales", "type": "0"},
          {"rolename": "Finance", "type": "0"}
        ],
        "canEdit": false
      }
    ]
  }
}
```

| Campo | Descrição |
| --- | --- |
| `total` | Número de usuários encontrados, somando todas as páginas. |
| `userid` | Id interno do usuário. É diferente de `username` nos usuários de um locatário que não é o padrão. |
| `username` | Nome de login. |
| `name`, `title`, `company`, `dept`, `dob`, `mobile`, `email`, `description` | Campos do perfil. Os vazios ficam de fora. |
| `enabled` | `"1"`: pode entrar; `"0"`: não pode. |
| `ai_enabled` | `"1"`: pode usar o Agente de IA. |
| `create_time`, `update_time` | Milissegundos desde 1970-01-01 UTC. |
| `usertype` | `Administrator`, `SYS_Creator` ou `SYS_Reader`. Só com `withRole=true`. |
| `roles` | Funções de negócio, unidas por `&`. Só com `withRole=true`. |
| `rolesList` | Todas as funções, cada uma com `type`: `2` tipo de usuário, `1` função interna, `0` função de negócio. Só com `withRole=true`. |
| `canEdit` | `true` para os usuários Administrator e SYS_Creator. Só com `withRole=true`. |

As senhas nunca são retornadas.

## Erros

| `code` | Quando |
| --- | --- |
| `""` (vazio) | Quem faz a chamada não é administrador (`msg`: `no auth`). |

Se não for possível ler a tabela de usuários, a resposta ainda tem `"success": true`, mas `data.success` é `false` e o motivo está em `data.msg`. Verifique os dois.

Veja também: [Usuários e tipos de usuário](/documentation/System/Users/), [Listar os usuários para conceder permissões](/api/Users/Get%20users%20for%20grant/)
