---
source: e0c9d80e67
title: Excluir itens definitivamente
description: Exclui definitivamente itens da Lixeira.
---

Exclui definitivamente itens da Lixeira. A exclusão não pode ser desfeita.

| | |
| --- | --- |
| Método e caminho | `PUT /plugin/datafor-modeler/api/repo/files/deletepermanent` |
| Permissão | A Lixeira de quem faz a chamada |
| Tipo de conteúdo | `text/plain` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| (body) | body | string | Sim | IDs obtidos em [Listar os itens da Lixeira](/api/Files/List%20the%20Trash/), separados por vírgulas. Cada ID é processado separadamente; se um falhar, os outros continuam. |

## Exemplo

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/deletepermanent" \
  -H "Content-Type: text/plain" \
  --data "66666666-7777-8888-9999-000000000000"
```

```json
{ "success": true, "code": "200" }
```

## Erros

| `code` | Quando |
| --- | --- |
| `500` | Não foi possível excluir um ou mais itens. `msg` os lista pela posição na requisição, por exemplo `[1]:<reason>`. |

Veja também: [Excluir pastas ou arquivos](/api/Files/Delete%20folders%20or%20files/)
