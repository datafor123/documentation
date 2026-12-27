---
source: f8f1debb14
title: Excluir um parâmetro
description: Exclui um parâmetro global pelo nome ou pelo ID (só administradores).
---

Exclui um parâmetro global. Os relatórios e o SQL dos modelos que o referenciam não são alterados; por isso, verifique antes onde ele é usado.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/parameter/delete` |
| Permissão | Tipo de usuário Administrador |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `name` | form | string | `name` ou `id` | Nome do parâmetro. |
| `id` | form | string | `name` ou `id` | ID do parâmetro. Se você enviar os dois, os dois precisam corresponder ao mesmo parâmetro. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/delete" \
  --data-urlencode "name=region"
```

```json
{ "success": true, "msg": "success" }
```

Excluir um nome que não existe também retorna `success: true`.

## Erros

HTTP 200 com `success: false` e um `msg`.

| `msg` | Quando |
| --- | --- |
| `Only administrators can manage global parameters` | Quem faz a chamada não é administrador. |
| `one condition at least` | Nem `name` nem `id` foi enviado. |

Veja também: [Listar os parâmetros](/api/Parameters/Get%20parameters/)
