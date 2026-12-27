---
source: b07afc1965
title: Listar os valores de um parâmetro
description: Lista os valores sugeridos pela definição de um parâmetro, executando o SQL ou lendo a lista dela.
---

Lista os valores sugeridos pela definição de um parâmetro: as linhas do SQL ou os itens da lista de valores. É o que **Executar consulta** faz na janela do parâmetro.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/parameter/data` |
| Permissão | Qualquer usuário conectado. Para SQL, **Leitura** em `dbconn`. |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

Os valores saem somente do `detail` enviado na requisição. Só com `name` ou `id`, a resposta traz a definição gravada em `config` e `data` vazio. Para obter os valores de um parâmetro gravado, consulte-o com [Listar os parâmetros](/api/Parameters/Get%20parameters/) e envie aqui o `type`, o `dbconn` e o `detail` dele.

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `detail` | form | string | Sim, para obter valores | A instrução SQL (`type` 2) ou a lista de valores em JSON (outros tipos). |
| `type` | form | string | Com `detail` | `2` para SQL; com qualquer outro valor, `detail` é lido como um array JSON. |
| `dbconn` | form | string | Com `type` 2 | Conexão em que o SQL é executado. |
| `name` | form | string | Não | Sem `detail`: procura a definição gravada. |
| `id` | form | string | Não | Sem `detail`: procura a definição gravada. |

O SQL se limita a uma única instrução `SELECT` (ou `WITH ... SELECT`) somente de leitura, e são retornadas no máximo 1.000 linhas.

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/parameter/data" \
  --data-urlencode "type=2" \
  --data-urlencode "dbconn=Sales DW" \
  --data-urlencode "detail=select distinct region from public.orders"
```

```json
{
  "success": true,
  "msg": "",
  "config": { "type": "2", "dbconn": "Sales DW", "detail": "select distinct region from public.orders" },
  "data": [ { "region": "North" }, { "region": "West" } ]
}
```

## Erros

HTTP 200 com `success: false` e um `msg`.

| `msg` | Quando |
| --- | --- |
| `type of sql must specify a connection` | `type` é `2`, mas falta `dbconn`. |
| `only SELECT statements are allowed` / `only one statement is allowed` / `only read-only SELECT statements are allowed (found "...")` | O SQL não é uma única consulta somente de leitura. |
| `no permission to read connection "<name>"` | Quem faz a chamada não tem Leitura em `dbconn`. |
| Mensagem do analisador ou do banco de dados | A lista não é um JSON válido, ou a consulta falhou. |

Veja também: [Adicionar ou alterar um parâmetro](/api/Parameters/Add%20or%20modify%20a%20parameter/)
