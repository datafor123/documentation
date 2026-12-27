---
source: ebdc801022
title: Alterar o nome de exibição de um modelo
description: Altera o nome de exibição de um modelo de análise.
---

Altera o nome de exibição de um modelo publicado. O nome do modelo, usado nas chamadas da API e nos relatórios, não muda.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/mondrian/recaption` |
| Permissão | **Editar** no modelo |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `catalogName` | form | string | Sim | Nome do modelo. |
| `catalogCaption` | form | string | Sim | Novo nome de exibição. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/recaption" \
  --data-urlencode "catalogName=SalesModel" \
  --data-urlencode "catalogCaption=Sales (2026)"
```

```json
{ "success": true, "msg": "success" }
```

## Erros

HTTP 200 com `success: false` e um `msg`.

| `msg` | Quando |
| --- | --- |
| `catalogName cannot be blank` | `catalogCaption` está vazio (a mensagem cita o campo errado). |
| `origCatalogName cannot be blank` | `catalogName` está vazio. |
| `error occured:Edit Denied` | Quem faz a chamada não tem a permissão Editar no modelo. |
| `error occured:<reason>` | O modelo não existe, ou não foi possível salvar. |

Veja também: [Listar os modelos](/api/Models/Get%20models/)
