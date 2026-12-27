---
source: 6e33827a07
title: Validar um modelo
description: Valida o esquema de um modelo na conexão de dados dele, sem publicá-lo.
---

Carrega o esquema de um modelo usando uma conexão de dados e informa erros e avisos, sem publicar nada. Faça esta chamada antes de [Adicionar ou alterar um modelo](/api/Models/Add%20or%20modify%20a%20model/).

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/mondrian/verify` |
| Permissão | **Leitura** na conexão. Um esquema que contém SQL exige permissão para usar fragmentos de SQL na conexão. |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `xml` | body | string | Sim | O XML do esquema. |
| `datasource` | body | string | Sim | Nome da conexão em que o esquema é validado. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/verify" \
  -H "Content-Type: application/json" \
  -d '{ "datasource": "Sales DW", "xml": "<Schema name=\"SalesModel\" ...>...</Schema>" }'
```

```json
{ "success": true, "code": "200" }
```

Quando o esquema carrega com avisos, o resultado conta como falha:

```json
{ "success": false, "code": "400", "type": "2", "msg": "<warning 1>\n<warning 2>\n" }
```

## Erros

HTTP 200 com `success: false`.

| `code` | Quando |
| --- | --- |
| `400` | O esquema carregou com avisos, listados em `msg`. |
| `403` | `CONNECTION_READ_FORBIDDEN:<connection>`, ou `SCHEMA_SQL_FORBIDDEN: element <name> requires custom SQL permission on this connection` quando o esquema contém SQL que quem faz a chamada não pode usar nesta conexão. |
| `500` | O esquema é inválido; `msg` descreve o erro. |

Veja também: [Diagnóstico do modelo](/documentation/Model/Model-Diagnostics/)
