---
source: 50e2dabc27
title: Validar as condições de uma política
description: Valida condições de acesso a linhas no banco de dados, sem salvá-las.
---

Valida cada condição de acesso a linhas executando-a na tabela dela, com a própria conta de quem faz a chamada no lugar das variáveis do sistema, e diz, condição por condição, se é válida. É o **Validar expressão** do console. Nada é salvo.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/auth/row/verify` |
| Permissão | **Controle total** na conexão e permissão para usar fragmentos de SQL nela |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `dbconn` | body | string | Sim | Nome da conexão. |
| `configList` | body | array | Sim | Condições a validar, cada uma com `schema`, `tbname` e `sql`, como em [Adicionar ou alterar uma política de acesso a linhas](/api/Data%20Security/Rows/Add%20or%20modify%20a%20rule%20for%20rows/). |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/verify" \
  -H "Content-Type: application/json" \
  -d @verify.json
```

com este `verify.json`:

```json
{
  "dbconn": "Sales DW",
  "configList": [
    { "schema": "public", "tbname": "stores", "sql": "\"store_manager\" = #{system.username}" },
    { "schema": "public", "tbname": "orders", "sql": "\"regoin\" = 'North'" }
  ]
}
```

A resposta repete a requisição. Cada item de `configList` ganha `success`; `msg`, se a condição falhou; `data`, com no máximo uma linha de amostra, se ela passou; e `resolvedSql`, se uma variável do sistema foi substituída:

```json
{
  "dbconn": "Sales DW",
  "configList": [
    {
      "schema": "public",
      "tbname": "stores",
      "sql": "\"store_manager\" = #{system.username}",
      "resolvedSql": "\"store_manager\" = 'admin'",
      "data": [ [ 12, "Downtown", "admin" ] ],
      "success": true
    },
    {
      "schema": "public",
      "tbname": "orders",
      "sql": "\"regoin\" = 'North'",
      "success": false,
      "msg": "ERROR: column \"regoin\" does not exist"
    }
  ]
}
```

Quando as condições foram verificadas, não há `success` no primeiro nível; leia-o em cada item.

## Erros

Quando a própria requisição é recusada, a resposta tem a estrutura habitual, com `success: false`:

| `code` | `msg` | Quando |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | Quem faz a chamada não tem Controle total na conexão. |
| `403` | `SQL_FRAGMENT_FORBIDDEN:<connection>` | Quem faz a chamada não pode usar fragmentos de SQL nesta conexão. |
| `400` | `configList cannot be empty` | Nenhuma condição foi enviada. |
| `500` | (motivo) | Não foi possível abrir a conexão. |

Veja também: [Segurança de dados](/documentation/Datasource/Data-Security/)
