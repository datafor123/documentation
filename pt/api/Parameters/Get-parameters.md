---
source: 94d9273e4e
title: Listar os parâmetros
description: Lista os parâmetros globais ou encontra um pelo nome ou pelo ID.
---

Lista os parâmetros globais, dos mais novos aos mais antigos, ou retorna o que corresponde a `name` ou `id`.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/parameter/query` |
| Permissão | Qualquer usuário conectado |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

Os parâmetros do sistema, como `system.username`, não estão nesta lista; veja [Listar os parâmetros do sistema](/api/Parameters/Get%20system%20parameters/).

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `name` | form | string | Não | Nome exato do parâmetro. |
| `id` | form | string | Não | ID do parâmetro. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/query" \
  --data-urlencode "name=region"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    {
      "id": "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
      "name": "region",
      "datatype": "2",
      "type": "2",
      "dbconn": "Sales DW",
      "detail": "select distinct region from public.orders",
      "default": "North",
      "desc": "Sales region",
      "add_time": "2026-10-08 09:30:00.0",
      "update_time": "2026-10-09 14:12:00.0",
      "update_by": "admin",
      "source": "1"
    }
  ]
}
```

O significado dos campos está em [Adicionar ou alterar um parâmetro](/api/Parameters/Add%20or%20modify%20a%20parameter/). `source` é `1` nos parâmetros globais. Os campos vazios ficam de fora. Se não for possível ler os parâmetros gravados, a resposta é `success: true` com `data` vazio.

Veja também: [Criar parâmetros](/documentation/Analysis/Creating-Parameters/)
