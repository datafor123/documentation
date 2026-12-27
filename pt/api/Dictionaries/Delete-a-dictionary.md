---
source: 76e790a29b
title: Excluir um dicionário
description: Exclui um dicionário de dados pelo nome ou pelo ID.
---

Exclui um dicionário de dados. Os modelos que o usam como formatador de membro não são alterados; por isso, verifique antes onde ele é usado.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/dict/delete` |
| Permissão | Quem criou o dicionário ou um administrador |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `name` | form | string | `name` ou `id` | Nome do dicionário. |
| `id` | form | string | `name` ou `id` | ID do dicionário. Se os dois forem enviados, os dois precisam corresponder. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/dict/delete" \
  --data-urlencode "name=product_names"
```

```json
{ "success": true, "msg": "success" }
```

A resposta também é `success: true` quando nada foi excluído, por exemplo porque o nome não existe ou porque o dicionário é de outro usuário. Confirme com [Listar os dicionários](/api/Dictionaries/Get%20dictionaries/).

## Erros

| `msg` | Quando |
| --- | --- |
| `one condition at least` | Nem `name` nem `id` foi enviado. |

Veja também: [Dicionário de dados](/documentation/Tools/Data-Dictionary/)
