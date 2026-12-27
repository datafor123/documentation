---
source: 0425686f22
title: Adicionar uma função
description: Adiciona uma função de negócio, que pode ser atribuída a usuários e usada nas permissões.
---

Adiciona uma função de negócio. Atribua-a aos usuários com [Adicionar ou alterar um usuário](/api/Users/Add%20or%20modify%20a%20user/) (`roles`) e use-a nas listas de controle de acesso e em Segurança de dados.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/roles/insert` |
| Permissão | Administrador |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `authority` | form | string | Sim | Nome da função. Não pode conter `&`, `\` nem `/`. |

## Exemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/roles/insert" \
  -d "authority=Sales"
```

```json
{
  "success": true,
  "code": "200"
}
```

## Erros

| `code` | Quando |
| --- | --- |
| `"400"` | O nome contém `&`, `\` ou `/` (`msg`: `can not contain & \ /`). |
| `"401"` | Quem faz a chamada não é administrador. |
| `"500"` | Não foi possível gravar a função, por exemplo porque ela já existe; a mensagem do banco de dados está em `msg`. |

Veja também: [Listar as funções](/api/Roles/Get%20roles/), [Excluir uma função](/api/Roles/Delete%20a%20role/)
