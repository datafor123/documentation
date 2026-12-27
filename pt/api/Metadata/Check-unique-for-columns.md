---
source: 759e6492b7
title: Verificar se os valores de colunas são únicos
description: Verifica se os valores de uma coluna, ou de uma combinação de colunas, são únicos em uma tabela ou consulta.
---

Verifica se os valores de uma coluna, ou de uma combinação de colunas, são únicos em uma tabela ou consulta SQL. Use esta chamada para confirmar uma chave antes de relacionar tabelas em um modelo.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/metadata/checkunique` |
| Permissão | **Leitura** na conexão, e as políticas de **Acesso a tabelas e colunas** não podem ocultar as colunas. `sql` exige permissão para executar SQL nativo na conexão. |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `connection` | body | string | Sim | Nome da conexão. |
| `schema` | body | string | Com `table` | Esquema da tabela. |
| `table` | body | string | `table` ou `sql` | Nome da tabela. |
| `sql` | body | string | `table` ou `sql` | Consulta a verificar no lugar de uma tabela. |
| `isEncode` | body | boolean | Não | Padrão: `false`. `true` quando `sql` está codificado em Base64 (UTF-8). |
| `fields` | body | string array | Sim | Nomes das colunas cujos valores, combinados, devem ser únicos. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/metadata/checkunique" \
  -H "Content-Type: application/json" \
  -d '{ "connection": "Sales DW", "schema": "public", "table": "orders", "fields": ["order_id"] }'
```

```json
{ "success": true, "code": "200", "data": true }
```

`data` é `false` quando pelo menos uma combinação de valores aparece mais de uma vez. Mesmo assim, a requisição é bem-sucedida.

## Erros

HTTP 200 com `success: false`.

| `code` | Quando |
| --- | --- |
| `400` | Falta `connection`, `fields`, `schema` ou `table`, ou uma coluna não existe (`column not found:<name>`). |
| `403` | `no table privileges` ou `no column privileges`; com `sql`, `SQL_EXECUTE_FORBIDDEN:<connection>`. |
| `404` | `table not found`. |
| `500` | A consulta falhou. |

Veja também: [Criar relacionamentos entre tabelas](/documentation/Model/Establishing-Table-Relationships/)
