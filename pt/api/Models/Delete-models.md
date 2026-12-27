---
source: f49ff9794c
title: Excluir modelos
description: Exclui um ou mais modelos de análise pelo nome.
---

Exclui modelos de análise. Cada modelo é tratado separadamente: se a exclusão de um falhar, os outros para os quais há permissão são excluídos mesmo assim, e as falhas aparecem em `msg`. Um nome que não existe conta como excluído.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/datasource/analysis/deleteBatch` |
| Permissão | **Excluir** ou **Controle total** em cada modelo. **Editar** não basta. |
| Tipo de conteúdo | `application/json` |

Os relatórios criados sobre um modelo excluído deixam de funcionar.

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| (body) | body | string array | Sim | Nomes dos modelos (não os nomes de exibição), por exemplo `["SalesModel", "Finance"]`. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/deleteBatch" \
  -H "Content-Type: application/json" \
  -d '["SalesModel", "Finance"]'
```

```json
{ "success": true }
```

Quando não foi possível excluir alguns dos modelos:

```json
{ "success": false, "msg": "Finance:Delete Denied: Finance;" }
```

### Excluir um único modelo

`POST /plugin/datafor-modeler/api/datasource/analysis/{catalog}/remove` exclui um só modelo, com as mesmas regras de permissão. Retorna HTTP 200 com o corpo vazio em caso de sucesso e HTTP 401 quando quem faz a chamada não pode excluir o modelo.

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/SalesModel/remove"
```

## Erros

| Resposta | Quando |
| --- | --- |
| `success: false`, com `<model>:<reason>;` em `msg` | Não foi possível excluir um ou mais modelos, por exemplo com `Delete Denied` quando quem faz a chamada não tem a permissão Excluir. |

Veja também: [Excluir exige a permissão Excluir ou Controle total](/documentation/System/Permission-Evaluation-Overview/#deleting-requires-delete-or-full-control)
