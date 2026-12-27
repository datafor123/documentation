---
source: 9fd81ec0d0
title: Excluir uma função
description: Exclui uma função de negócio da lista de funções.
---

Exclui uma função da lista de funções do locatário atual.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/roles/delete` |
| Permissão | Administrador |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `authority` | form | string | Sim | Nome da função. |

Só o registro da função é removido. Os usuários que a têm continuam com ela na lista de funções, e as listas de controle de acesso que a citam não mudam. Se a função deve deixar de dar acesso, remova antes essas atribuições e concessões.

## Exemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/roles/delete" \
  -d "authority=Sales"
```

```json
{
  "success": true,
  "code": "200"
}
```

Um nome de função que não existe também retorna sucesso.

## Erros

| `code` | Quando |
| --- | --- |
| `"400"` | Falta `authority`. |
| `"401"` | Quem faz a chamada não é administrador. |
| `"500"` | Não foi possível excluir a função; o motivo está em `msg`. |

Veja também: [Listar as funções](/api/Roles/Get%20roles/)
