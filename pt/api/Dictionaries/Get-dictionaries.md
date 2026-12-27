---
source: ce78f99ee7
title: Listar os dicionários
description: Lista os dicionários de dados ou localiza um deles pelo nome ou pelo ID.
---

Lista os dicionários de dados, do mais novo para o mais antigo, ou retorna só o que corresponde a `name` ou `id`.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/dict/query` |
| Permissão | Qualquer usuário conectado |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `name` | form | string | Não | Nome exato do dicionário. |
| `id` | form | string | Não | ID do dicionário. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/dict/query"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    {
      "id": "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
      "name": "product_names",
      "type": "2",
      "dbconn": "Sales DW",
      "detail": "select product_id, product_name from public.product",
      "default": "Unknown product",
      "expire": "3600",
      "add_time": "2026-10-08 09:30:00.0",
      "update_time": "2026-10-09 14:12:00.0",
      "update_by": "admin"
    }
  ]
}
```

O significado dos campos está em [Adicionar ou alterar um dicionário](/api/Dictionaries/Add%20or%20modify%20a%20dictionary/). Os campos vazios são omitidos.

## Erros

| Resposta | Quando |
| --- | --- |
| `{"success": false, "msg": "..."}` | Não foi possível ler os dicionários gravados. |

Veja também: [Dicionário de dados](/documentation/Tools/Data-Dictionary/)
