---
source: 7aacb91936
title: Consultar a ACL de um arquivo ou pasta
description: Consulta a lista de controle de acesso de um relatório, arquivo ou pasta.
---

Consulta a lista de controle de acesso (ACL) de um item do repositório: o proprietário, se o item herda da pasta superior e cada concessão.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/repo/files/acl` |
| Permissão | **Leitura** no item |
| Tipo de conteúdo | nenhum (query string) |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | Sim | Caminho no repositório, por exemplo `/public/Sales/Revenue.datafor`. Também é aceita a forma com dois-pontos, `:public:Sales:Revenue.datafor`. |

## Exemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/acl" \
  --data-urlencode "pathId=/public/Sales/Revenue.datafor"
```

```json
{
  "id": "11111111-2222-3333-4444-555555555555",
  "owner": "admin",
  "ownerType": 0,
  "tenantPath": null,
  "entriesInheriting": false,
  "aces": [
    { "recipient": "admin", "recipientType": 0, "permissions": [0, 1, 2, 3, 4], "modifiable": true, "tenantPath": null },
    { "recipient": "SYS_Reader", "recipientType": 2, "permissions": [0], "modifiable": true, "tenantPath": null },
    { "recipient": "Administrator", "recipientType": 2, "permissions": [4], "modifiable": false, "tenantPath": null }
  ]
}
```

| Campo | Descrição |
| --- | --- |
| `owner`, `ownerType` | Nome do proprietário; em `ownerType`, 0 = usuário, 1 = função. |
| `entriesInheriting` | `true` quando o item usa a ACL da pasta superior. Nesse caso, `aces` mostra as concessões efetivas, herdadas. |
| `aces[].recipient` | Nome do usuário, da função ou do tipo de usuário. |
| `aces[].recipientType` | 0 = usuário, 1 = função, 2 = tipo de usuário (`Administrator`, `SYS_Creator`, `SYS_Reader`). |
| `aces[].permissions` | 0 = Leitura, 1 = Editar, 2 = Excluir, 3 = Gerenciar permissões, 4 = Controle total. |
| `aces[].modifiable` | `false` nas concessões bloqueadas, como a da função Administrator, que não podem ser alteradas. |

## Erros

| Resposta | Quando |
| --- | --- |
| `{"success": false, "responseCode": 410}` | O caminho não existe, ou quem faz a chamada não pode lê-lo. |

Veja também: [Lista de controle de acesso (ACL)](/documentation/System/Access-Control-List/), [Alterar a ACL de um arquivo ou pasta](/api/Files/Change%20acl%20for%20files/)
