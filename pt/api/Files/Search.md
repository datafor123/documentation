---
source: 1829138d9d
title: Pesquisar conteúdo
description: Pesquisa relatórios, arquivos, pastas e modelos cujo nome de exibição contém uma palavra-chave.
---

Pesquisa os nomes de exibição (títulos) dos itens que quem faz a chamada pode ler em `/public`, na própria pasta pessoal e nos modelos de análise. A palavra-chave é encontrada em qualquer parte do título, sem diferença entre maiúsculas e minúsculas. O resultado é uma lista simples, sem hierarquia.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/repo/files/search` |
| Permissão | Qualquer usuário conectado; só vêm os itens que ele pode ler |
| Tipo de conteúdo | nenhum (query string) |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `word` | query | string | Sim | Palavra-chave. Um valor vazio retorna todos os itens que quem faz a chamada pode ler. |
| `showHidden` | query | boolean | Não | Padrão: `false`. Inclui os itens ocultos. |
| `includeAccessMap` | query | boolean | Não | Padrão: `false`. Calcula quais das permissões de `permissions` quem faz a chamada tem em cada item. |
| `permissions` | query | string | Não | Padrão: `0\|1\|2\|4` (Leitura, Editar, Excluir, Controle total). |
| `includeMetadata` | query | boolean | Não | Padrão: `false`. Calcula os metadados do item. |
| `includeAcls` | query | boolean | Não | Padrão: `false`. Inclui a ACL de cada item. |
| `includeSysDirs` | query | boolean | Não | Padrão: `false`. Inclui as pastas do sistema. |

## Exemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/search" \
  --data-urlencode "word=revenue"
```

```json
{
  "success": true,
  "data": [
    {
      "name": "Revenue.datafor",
      "id": "66666666-7777-8888-9999-000000000000",
      "path": "/public/Sales/Revenue.datafor",
      "title": "Revenue",
      "folder": false,
      "fileSize": 4120,
      "creatorId": "admin",
      "createdDate": "1759900100000",
      "lastModifiedDate": "1759986500000"
    },
    {
      "name": "Revenue",
      "id": "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
      "path": "/etc/mondrian/Revenue",
      "title": "Revenue",
      "folder": true
    }
  ]
}
```

Os modelos de análise aparecem como pastas em `/etc/mondrian`.

Veja também: [Consultar a árvore de arquivos](/api/Files/Get%20file%20tree/), [Conhecer o console](/documentation/Console/Quick-Tour-of-the-Console/)
