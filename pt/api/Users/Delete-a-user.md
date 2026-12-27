---
source: e3bc06a5c2
title: Excluir um usuário
description: Exclui um usuário e desfaz a atribuição das funções dele.
---

Exclui um usuário e desfaz a atribuição das funções dele. Os arquivos da pasta pessoal e as permissões já concedidas ao usuário continuam existindo.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/user/delete` |
| Permissão | Administrador ou o próprio usuário |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `username` | form | string | Sim | Nome de login do usuário. |

Para excluir vários usuários em uma só chamada, veja [Operações com vários usuários](/api/Users/Bulk-user-operations/).

## Exemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/delete" \
  -d "username=analyst1"
```

```json
{
  "success": true,
  "code": "200"
}
```

Um nome de usuário que não existe também retorna sucesso.

## Erros

| `code` | Quando |
| --- | --- |
| `"400"` | Falta `username`. |
| `"401"` | Quem faz a chamada não é administrador, e `username` não é o próprio usuário. |
| `"500"` | Não foi possível excluir o usuário; o motivo está em `msg`. |

Veja também: [Usuários e tipos de usuário](/documentation/System/Users/)
