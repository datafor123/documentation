---
source: 58b09935a0
title: Excluir uma conexão
description: Exclui uma conexão de dados pelo nome.
---

Exclui uma conexão de dados. Os modelos que a usam deixam de funcionar até serem apontados para outra conexão com [Alterar a fonte de dados de um modelo](/api/Models/Change%20datasource%20of%20model/).

| | |
| --- | --- |
| Método e caminho | `DELETE /plugin/datafor-modeler/api/connection/deletebyname` |
| Permissão | **Excluir** na conexão e tipo de usuário Criador ou Administrador |
| Tipo de conteúdo | nenhum (query string) |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `name` | query | string | Sim | Nome da conexão. |

## Exemplo

```bash
curl -u admin:password -X DELETE -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/deletebyname" \
  --data-urlencode "name=Sales DW"
```

```json
{ "success": true, "code": "200" }
```

## Erros

HTTP 200 com `success: false`, `code` `"500"` e o motivo em `msg`.

| Início de `msg` | Quando |
| --- | --- |
| `CONNECTION_DELETE_FORBIDDEN` | Quem faz a chamada não tem a permissão Excluir na conexão, ou a conexão não existe. |
| `INTERNAL_CONNECTION_FORBIDDEN` | A conexão é uma das fontes de dados internas do Datafor. |

Veja também: [Lista de controle de acesso (ACL)](/documentation/System/Access-Control-List/)
