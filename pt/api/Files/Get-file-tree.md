---
source: d40ccb1977
title: Consultar a árvore de arquivos
description: Consulta uma pasta e tudo o que há dentro dela, em forma de árvore.
---

Consulta uma pasta e tudo o que há dentro dela, em forma de árvore, limitada ao que quem faz a chamada pode ler.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/repo/files/tree` |
| Permissão | **Leitura** na pasta; os itens que quem faz a chamada não pode ler ficam de fora |
| Tipo de conteúdo | nenhum (query string) |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | Não | Caminho no repositório da pasta em que a árvore começa, por exemplo `/public` ou `/home/alice`. Padrão: a raiz do repositório. |
| `depth` | query | integer | Não | Quantos níveis retornar. Sem este parâmetro ou com `-1`, todos os níveis. |
| `filter` | query | string | Não | Filtro por nome e tipo, por exemplo `*\|FILES`, `*\|FOLDERS`, `*.datafor\|FILES`. Padrão: todos os arquivos e pastas. |
| `showHidden` | query | boolean | Não | Inclui os itens ocultos. |
| `includeAccessMap` | query | boolean | Não | Padrão: `false`. Acrescenta `accessMap` a cada item, que diz quais das permissões de `permissions` quem faz a chamada tem. |
| `permissions` | query | string | Não | Permissões a verificar para `accessMap`, separadas por `\|`. Padrão: `0\|1\|2\|4` (Leitura, Editar, Excluir, Controle total). |
| `includeMetadata` | query | boolean | Não | Padrão: `false`. Acrescenta os metadados do item. |
| `includeAcls` | query | boolean | Não | Padrão: `false`. Inclui a ACL de cada item. |
| `includeSysDirs` | query | boolean | Não | Padrão: `false`. Inclui as pastas do sistema, como `/etc`. |
| `runuser` | query | string | Não | Só administradores: monta a árvore como este usuário a veria. |
| `runrole` | query | string | Não | Só administradores: monta a árvore como um membro desta função a veria. Ignorado quando `runuser` é enviado. |

## Exemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/tree" \
  --data-urlencode "pathId=/public/Sales" \
  --data-urlencode "depth=1" \
  --data-urlencode "includeAccessMap=true"
```

```json
{
  "file": {
    "name": "Sales",
    "id": "11111111-2222-3333-4444-555555555555",
    "path": "/public/Sales",
    "title": "Sales",
    "folder": true,
    "hidden": false,
    "createdDate": "1759900000000",
    "accessMap": [ { "name": "0", "value": "true" }, { "name": "1", "value": "true" }, { "name": "2", "value": "false" }, { "name": "4", "value": "false" } ]
  },
  "children": [
    {
      "file": {
        "name": "Revenue.datafor",
        "id": "66666666-7777-8888-9999-000000000000",
        "path": "/public/Sales/Revenue.datafor",
        "title": "Revenue",
        "folder": false,
        "fileSize": 4120,
        "createdDate": "1759900100000",
        "lastModifiedDate": "1759986500000"
      },
      "children": []
    }
  ]
}
```

`name` é o nome no caminho do repositório; `title` é o nome mostrado no console. As datas são strings com o epoch em milissegundos.

## Erros

| Resposta | Quando |
| --- | --- |
| `{"success": false, "msg": "..."}` | `runuser` ou `runrole` foi enviado por quem não é administrador, ou não foi possível montar a árvore. |

Um caminho que quem faz a chamada não pode ler retorna um corpo vazio ou nenhum `children`, não um erro.

Veja também: [Listar os itens de uma pasta](/api/Folders/Get%20folder's%20children/), [Pesquisar conteúdo](/api/Files/Search/)
