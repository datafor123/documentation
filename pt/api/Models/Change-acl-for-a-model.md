---
source: 3e39cd874c
title: Alterar a ACL de um modelo
description: Consulta ou substitui a lista de quem pode usar, editar, excluir ou gerenciar um modelo de análise.
---

Substitui a lista de controle de acesso (ACL) de um modelo de análise. Para consultar o modelo, os usuários também precisam de **Leitura** na conexão dele.

| | |
| --- | --- |
| Método e caminho | `PUT /plugin/datafor-modeler/api/datasource/analysis/{catalog}/acl` |
| Permissão | **Controle total** no modelo |
| Tipo de conteúdo | `application/json` |

Para consultar a ACL atual, chame `GET /plugin/datafor-modeler/api/datasource/analysis/{catalog}/acl`. A resposta tem a estrutura descrita em [Consultar a ACL de um arquivo ou pasta](/api/Files/Get%20file%20or%20folder's%20acl/).

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `catalog` | path | string | Sim | Nome do modelo (não o nome de exibição), codificado para URL. |
| `owner` | body | string | Não | Nome de usuário do proprietário. Padrão: quem faz a chamada. |
| `ownerType` | body | integer | Não | 0 = usuário, 1 = função. |
| `entriesInheriting` | body | boolean | Sim | Envie `false`. |
| `aces` | body | array | Sim | Concessões. Cada uma tem `recipient`, `recipientType`, `permissions` e `modifiable`. |
| `aces[].recipientType` | body | integer | Sim | 0 = usuário, 1 = função, 2 = tipo de usuário. |
| `aces[].permissions` | body | integer array | Sim | 0 = Leitura, 1 = Editar, 2 = Excluir, 3 = Gerenciar permissões, 4 = Controle total. O valor mais alto inclui os menores. |
| `aces[].modifiable` | body | boolean | Sim | Envie `true`; as concessões com `false` são descartadas. |

## Exemplo

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/SalesModel/acl" \
  -H "Content-Type: application/json" \
  -d '{
    "owner": "admin",
    "ownerType": 0,
    "entriesInheriting": false,
    "aces": [
      { "recipient": "admin", "recipientType": 0, "permissions": [4], "modifiable": true },
      { "recipient": "Sales", "recipientType": 1, "permissions": [0], "modifiable": true }
    ]
  }'
```

```json
{ "success": true, "responseCode": 200 }
```

### Vários modelos de uma vez

`PUT /plugin/datafor-modeler/api/datasource/analysis/acl` recebe um objeto JSON que associa o nome de cada modelo a uma ACL. A resposta associa cada nome a um status em texto, por exemplo `{"SalesModel": "200", "Finance": "410"}`.

## Erros

HTTP 200 com `success: false` e um número em `responseCode`.

| `responseCode` | Quando |
| --- | --- |
| `400` | O corpo não é uma ACL válida. |
| `401` | Acesso negado. |
| `410` | O modelo não existe. |
| `500` | A alteração falhou, por exemplo porque quem faz a chamada não tem Controle total. |

Veja também: [Lista de controle de acesso (ACL)](/documentation/System/Access-Control-List/), [Modelos de análise: ACL padrão e Leitura na fonte de dados](/documentation/System/Permission-Evaluation-Overview/#analysis-models-default-acl-and-data-source-read)
