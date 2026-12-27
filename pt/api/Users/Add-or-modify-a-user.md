---
source: b288877f00
title: Adicionar ou alterar um usuário
description: Adiciona um usuário ou altera o perfil, a senha, o tipo de usuário e as funções de um que já existe.
---

Adiciona um usuário quando `username` é novo; se já existe, altera esse usuário.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/user/insertOrUpdate` |
| Permissão | Administrador. Os outros usuários só podem alterar o próprio perfil. |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `username` | form | string | Sim | Nome de login. É comparado, sem diferenciar maiúsculas de minúsculas, com os nomes de usuário e os e-mails que já existem. |
| `password` | form | string | Ao criar | Senha nova. Ao alterar, a senha só muda se este campo for enviado. |
| `usertype` | form | string | Recomendado ao criar | `Administrator`, `SYS_Creator` ou `SYS_Reader`. |
| `roles` | form | string | Não | Funções de negócio, unidas por `&`, por exemplo `Sales&Finance`. Crie-as antes com [Adicionar uma função](/api/Roles/Add%20a%20role/). |
| `name` | form | string | Não | Nome completo. |
| `email` | form | string | Não | Endereço de e-mail. Não pode ser o de outro usuário. Usado na redefinição de senha e nos códigos de cadastro. |
| `title`, `company`, `dept`, `dob`, `mobile` | form | string | Não | Campos do perfil. |
| `enabled` | form | string | Não | Com `1`, o usuário pode entrar; com `0`, não. Para usuários novos, o padrão é `1`. |
| `ai_enabled` | form | string | Não | `1` deixa o usuário usar o Agente de IA, dentro do número de usuários de IA que a licença permite. Para usuários novos, o padrão é `0`. |

Em uma alteração, só mudam os campos que você envia. Um valor vazio é ignorado; por isso, não dá para limpar um campo desta forma.

Funções: quando a requisição tem `roles` ou `usertype`, as funções do usuário são substituídas por `roles` mais o tipo de usuário. Se `usertype` não for enviado, o tipo atual é mantido (um usuário novo recebe `SYS_Reader`). Se nenhum dos dois for enviado, as funções ficam como estão; envie `usertype` ao criar um usuário, ou ele começa sem tipo de usuário.

Quando alguém que não é administrador altera o próprio perfil, `enabled`, `ai_enabled`, `usertype` e `roles` são ignorados.

## Exemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/insertOrUpdate" \
  -d "username=analyst1" \
  --data-urlencode "password=<initial-password>" \
  -d "usertype=SYS_Reader" \
  --data-urlencode "roles=Sales&Finance" \
  --data-urlencode "name=Analyst One" \
  -d "email=analyst1@example.com" \
  -d "enabled=1"
```

```json
{
  "success": true,
  "username": "analyst1"
}
```

## Erros

| `code` | Quando |
| --- | --- |
| `"401"` | Quem faz a chamada não é administrador, e `username` não é o próprio usuário (`msg`: `no auth`). |
| `"409"` | O nome ou o e-mail do usuário a criar já existe, ou o e-mail informado já é de outro usuário (`msg`: `<value> already existed`). |
| `AI_USER_LIMIT_EXCEEDED` | `ai_enabled=1` ultrapassaria o número de usuários de IA da licença. |
| `AI_USER_LICENSE_INVALID` | `ai_enabled=1`, mas não foi possível verificar a licença ou ela não permite usuários de IA. |
| `"500"` | Não foi possível salvar o usuário; o motivo está em `msg`. |

Veja também: [Usuários e tipos de usuário](/documentation/System/Users/), [Operações com vários usuários](/api/Users/Bulk-user-operations/), [Listar os tipos de usuário](/api/Users/Get%20user%20types/)
