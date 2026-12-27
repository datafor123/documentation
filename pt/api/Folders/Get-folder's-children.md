---
source: 3056aa4ff9
title: Listar os itens de uma pasta
description: Lista os arquivos e as pastas que estão diretamente em uma pasta.
---

Lista os itens que estão diretamente em uma pasta (um nível), com os nomes de exibição e, se você pedir, as permissões de quem faz a chamada em cada um.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/repo/files/children` |
| Permissão | **Leitura** na pasta; os itens que quem faz a chamada não pode ler ficam de fora |
| Tipo de conteúdo | nenhum (query string) |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | Sim | Caminho da pasta, por exemplo `/public/Sales`. |
| `filter` | query | string | Não | Filtro por nome e tipo, por exemplo `*\|FILES` ou `*\|FOLDERS`. Padrão: todos. |
| `showHidden` | query | boolean | Não | Inclui os itens ocultos. |
| `includeAccessMap` | query | boolean | Não | Padrão: `false`. Acrescenta `accessMap`, que diz quais das permissões de `permissions` quem faz a chamada tem em cada item. |
| `permissions` | query | string | Não | Padrão: `0\|1\|2\|4` (Leitura, Editar, Excluir, Controle total). |
| `includeMetadata` | query | boolean | Não | Padrão: `false`. Acrescenta os metadados de cada item. |
| `includeAcls` | query | boolean | Não | Padrão: `false`. Inclui a ACL de cada item. |

## Exemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/children" \
  --data-urlencode "pathId=/public/Sales" \
  --data-urlencode "includeAccessMap=true"
```

```json
[
  {
    "name": "2026",
    "id": "11111111-2222-3333-4444-555555555555",
    "path": "/public/Sales/2026",
    "title": "2026",
    "pathTitle": "/Public/Sales/2026",
    "folder": true,
    "hidden": false,
    "fileSize": -1,
    "createdDate": "1759900000000",
    "accessMap": [ { "name": "0", "value": "true" }, { "name": "1", "value": "true" }, { "name": "2", "value": "true" }, { "name": "4", "value": "true" } ]
  },
  {
    "name": "Revenue.datafor",
    "id": "66666666-7777-8888-9999-000000000000",
    "path": "/public/Sales/Revenue.datafor",
    "title": "Revenue",
    "pathTitle": "/Public/Sales/Revenue",
    "folder": false,
    "hidden": false,
    "fileSize": 4120,
    "createdDate": "1759900100000",
    "lastModifiedDate": "1759986500000",
    "accessMap": [ { "name": "0", "value": "true" }, { "name": "1", "value": "true" }, { "name": "2", "value": "false" }, { "name": "4", "value": "false" } ]
  }
]
```

`pathTitle` é o caminho montado com os nomes de exibição. Em `accessMap`, `name` é o código da permissão, e `value` é `"true"` ou `"false"`.

Veja também: [Consultar a árvore de arquivos](/api/Files/Get%20file%20tree/)
