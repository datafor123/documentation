---
source: e9a80c37f2
title: Alterar a fonte de dados de um modelo
description: Aponta um modelo de análise para outra conexão de dados ou altera as configurações dele.
---

Altera as configurações de um modelo publicado, na maioria das vezes a conexão de dados que ele consulta. O esquema em si não muda.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/mondrian/changeParameters` |
| Permissão | **Editar** no modelo e **Leitura** na nova conexão. Para definir `useAuth=false`, é preciso ter Controle total na conexão. |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `catalogName` | form | string | Sim | Nome do modelo. |
| `parameters` | form | string | Sim | Todas as configurações em pares `key=value` separados por `;`, por exemplo `DataSource=Sales DW;EnableXmla=false`. As configurações que você não envia são removidas; por isso, envie o texto completo. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/changeParameters" \
  --data-urlencode "catalogName=SalesModel" \
  --data-urlencode "parameters=DataSource=Sales DW Replica;EnableXmla=false"
```

```json
{ "success": true, "msg": "success" }
```

## Erros

HTTP 200 com `success: false` e um `msg` que começa com `error occured:`.

| `msg` contém | Quando |
| --- | --- |
| `Edit Denied` | Quem faz a chamada não tem a permissão Editar no modelo. |
| `Connection READ permission is required: <connection>` | Quem faz a chamada não tem Leitura na nova conexão. |
| `Connection MANAGE permission is required to disable data policies` | `useAuth=false` sem Controle total na conexão. |
| `SCHEMA_SQL_FORBIDDEN: element <name> requires custom SQL permission on this connection` | O modelo contém SQL, e quem faz a chamada não pode usar fragmentos de SQL na nova conexão. |

Veja também: [Listar os modelos](/api/Models/Get%20models/), [Modelos de análise: ACL padrão e Leitura na fonte de dados](/documentation/System/Permission-Evaluation-Overview/#analysis-models-default-acl-and-data-source-read)
