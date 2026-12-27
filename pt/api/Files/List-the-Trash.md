---
source: cb7a9392de
title: Listar os itens da Lixeira
description: Lista os itens que estão na Lixeira de quem faz a chamada.
---

Lista os itens excluídos que estão na Lixeira de quem faz a chamada, com o lugar de onde cada um foi excluído.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/repo/files/deleted` |
| Permissão | Qualquer usuário conectado |
| Tipo de conteúdo | nenhum (query string) |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `all` | query | boolean | Não | Padrão: `false`, que retorna só os itens excluídos por quem faz a chamada, com `originalPathTitle` preenchido. `true`: todos os itens excluídos que o repositório retorna para quem faz a chamada. |

## Exemplo

```bash
curl -u admin:password \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/deleted"
```

```json
[
  {
    "name": "Revenue.datafor",
    "id": "66666666-7777-8888-9999-000000000000",
    "title": "Revenue",
    "folder": false,
    "originalParentFolderPath": "/public/Sales",
    "originalPathTitle": "/Public/Sales/Revenue",
    "deletedDate": "1760083200000"
  }
]
```

Use o `id` em [Restaurar itens da Lixeira](/api/Files/Restore%20items%20from%20the%20Trash/) ou em [Excluir itens definitivamente](/api/Files/Permanently%20delete%20items/).

## Erros

| Resposta | Quando |
| --- | --- |
| `{"success": false, "msg": "..."}` | Não foi possível ler a Lixeira. |

Veja também: [Excluir pastas ou arquivos](/api/Files/Delete%20folders%20or%20files/), [Conhecer o console](/documentation/Console/Quick-Tour-of-the-Console/)
