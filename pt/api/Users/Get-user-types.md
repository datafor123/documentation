---
source: bf61cd763a
title: Listar os tipos de usuário
description: Lista os três tipos que um usuário pode receber.
---

Lista os tipos de usuário, as funções especiais que definem o que um usuário pode fazer em geral. Cada usuário tem exatamente um.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/roles/types` |
| Permissão | Qualquer usuário conectado |
| Tipo de conteúdo | nenhum |

## Parâmetros

Nenhum.

## Exemplo

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/roles/types"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "success": true,
    "total": 3,
    "list": [
      {"authority": "SYS_Reader"},
      {"authority": "SYS_Creator"},
      {"authority": "Administrator"}
    ]
  }
}
```

| `authority` | Tipo de usuário no console |
| --- | --- |
| `SYS_Reader` | Leitor: vê conteúdo. |
| `SYS_Creator` | Criador: também cria relatórios e modelos. |
| `Administrator` | Administrador: também gerencia usuários, configurações e permissões. |

Envie um destes valores como `usertype` em [Adicionar ou alterar um usuário](/api/Users/Add%20or%20modify%20a%20user/).

## Erros

| `code` | Quando |
| --- | --- |
| `"500"` | Erro inesperado do servidor. |

Veja também: [Usuários e tipos de usuário](/documentation/System/Users/#_3-selecting-a-user-type)
