---
source: 0f2a7acd78
title: Listar os modelos
description: Lista os modelos de análise que quem faz a chamada pode ler, com a conexão e o proprietário de cada um.
---

Lista os modelos de análise que quem faz a chamada pode ler. Nos outros endpoints de modelos, use `name`; `title` é o nome de exibição.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/mondrian/list` |
| Permissão | Qualquer usuário conectado; os modelos em que ele não tem Leitura ficam de fora |
| Tipo de conteúdo | nenhum (query string) |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `includeAccessMap` | query | boolean | Não | Padrão: `false`. Acrescenta `accessMap`, que diz quais das permissões de `permissions` quem faz a chamada tem em cada modelo. |
| `permissions` | query | string | Não | Padrão: `0\|1\|2\|4` (Leitura, Editar, Excluir, Controle total). |

## Exemplo

```bash
curl -u admin:password \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/list"
```

```json
{
  "success": true,
  "data": [
    {
      "name": "SalesModel",
      "title": "Sales",
      "owner": "admin",
      "ownerType": 0,
      "modifierId": "admin",
      "createdDate": 1759900000000,
      "lastModifiedDate": 1759986500000,
      "dataSourceStr": "DataSource=Sales DW;EnableXmla=false",
      "dataSource": { "name": "Sales DW", "canRead": true }
    }
  ]
}
```

`dataSource.canRead` diz se quem faz a chamada pode ler a conexão do modelo, o que é necessário para consultá-lo. As datas estão no formato epoch, em milissegundos.

`GET /plugin/datafor-modeler/api/mondrian/simplelist` retorna uma lista mais curta: `name`, `caption` e `description` (quando são diferentes do nome) e `DataSource`, no formato `{"success": true, "code": "200", "data": [...]}`.

Veja também: [Visão geral do modelo de análise](/documentation/Model/Analysis-Model-Overview/)
