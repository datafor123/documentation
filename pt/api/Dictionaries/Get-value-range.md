---
source: b6c54d5a25
title: Listar os valores de um dicionário
description: Lista as linhas de chave e valor de um dicionário gravado, executando o SQL dele.
---

Lista as linhas de um dicionário gravado, executando o SQL dele, como **Pré-visualizar** faz no editor de dicionários.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/dict/data` |
| Permissão | Qualquer usuário conectado, com **Leitura** na conexão do dicionário |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `name` | form | string | `name` ou `id` | Nome do dicionário. |
| `id` | form | string | `name` ou `id` | ID do dicionário. |

O número de linhas retornadas vai até o máximo de linhas de prévia do servidor (padrão: 1.000). Sem `name` nem `id`, vale o primeiro dicionário da lista.

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/dict/data" \
  --data-urlencode "name=product_names"
```

```json
{
  "success": true,
  "msg": "",
  "config": {
    "id": "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
    "name": "product_names",
    "type": "2",
    "dbconn": "Sales DW",
    "detail": "select product_id, product_name from public.product",
    "default": "Unknown product",
    "expire": "3600"
  },
  "data": [
    { "product_id": 1, "product_name": "Desk lamp" },
    { "product_id": 2, "product_name": "Office chair" }
  ]
}
```

## Erros

HTTP 200 com `success: false` e um `msg`.

| `msg` | Quando |
| --- | --- |
| `CONNECTION_READ_FORBIDDEN: ...` | Quem faz a chamada não tem Leitura na conexão do dicionário. |
| Mensagem do banco de dados | O SQL falhou. |

Um nome que não existe retorna `success: true`, com `data` vazio e sem `config`.

Veja também: [Dicionário de dados](/documentation/Tools/Data-Dictionary/)
