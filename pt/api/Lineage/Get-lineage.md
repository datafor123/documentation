---
source: 16a371b1fc
title: Consultar a linhagem
description: Consulta o gráfico de linhagem, que liga conexões, modelos e páginas de relatórios.
---

Consulta o gráfico de linhagem de conexões, modelos e páginas (arquivos de relatório): de que conexão cada modelo lê, que modelo cada página usa e a que outras páginas cada uma leva. São os dados por trás de [Ver a linhagem de um item](/documentation/Lineage/Viewing-an-Items-Lineage/) e da [Verificação de linhagem](/documentation/Lineage/Lineage-Check/).

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/lineage/link` |
| Permissão | Qualquer usuário conectado. O gráfico só traz os modelos e arquivos que quem faz a chamada pode ler. |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `pathIds` | body | string[] | Não | Caminhos das páginas no repositório, como `/public/Sales/Sales overview.datafor`. |
| `schemas` | body | string[] | Não | Nomes dos modelos. |
| `connections` | body | string[] | Não | Nomes das conexões. |

O ponto de partida é a primeira lista não vazia, na ordem `pathIds` > `schemas` > `connections`. Uma lista posterior só restringe o resultado:

| O que você envia | O que recebe |
| --- | --- |
| `pathIds` | Essas páginas, as páginas a que elas levam, os modelos que usam e as conexões desses modelos. Se `schemas` também for enviado, só as páginas que usam um dos modelos da lista. |
| `schemas` | Esses modelos, as conexões deles, as páginas que os usam e as páginas a que estas levam. Se `connections` também for enviado, só os modelos que leem de uma conexão da lista. |
| `connections` | Essas conexões, os modelos que leem delas e as páginas que usam esses modelos. |
| Nada (`{}`) | Tudo o que quem faz a chamada pode ler: as páginas de `/public` e da pasta pessoal dele e todos os modelos. Nesse caso, os nós de conexão não são incluídos; os ids `connection/...` só aparecem em `links`. |

Sem `pathIds`, as páginas são procuradas só em `/public` e na pasta pessoal de quem faz a chamada.

## Exemplo

As páginas que dependem de um modelo, com a conexão dele:

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/lineage/link" \
  -H "Content-Type: application/json" \
  -d '{"schemas": ["Sales"]}'
```

```json
{
  "success": true,
  "objs": [
    {
      "lid": "schema/Sales",
      "type": "schema",
      "name": "Sales",
      "title": "Sales",
      "canRead": true,
      "dataSource": {"name": "SalesDB", "canRead": true, "canManage": true}
    },
    {
      "lid": "/public/Sales/Sales overview.datafor",
      "type": "page",
      "id": "<file-id>",
      "name": "Sales overview.datafor",
      "title": "Sales overview",
      "path": "/public/Sales/Sales overview.datafor",
      "canRead": true,
      "schemas": ["Sales"]
    },
    {
      "lid": "connection/SalesDB",
      "type": "connection",
      "name": "SalesDB",
      "title": "SalesDB",
      "canRead": true
    }
  ],
  "links": [
    {"sourceLid": "connection/SalesDB", "targetLid": "schema/Sales"},
    {"sourceLid": "schema/Sales", "targetLid": "/public/Sales/Sales overview.datafor"}
  ]
}
```

A resposta não vem dentro de `code`/`data`.

| Campo | Descrição |
| --- | --- |
| `objs` | Os nós. `type` é `connection`, `schema` (modelo) ou `page`. |
| `objs[].lid` | Id do nó usado em `links`: `connection/<name>`, `schema/<name>` ou, para uma página, o caminho do arquivo. |
| `objs[].schemas` | Páginas: os modelos que a página usa. |
| `objs[].refFiles` | Páginas: as páginas a que ela leva (por exemplo, por drill-through). |
| `objs[].exist` | `false` em uma página de destino que não existe mais. |
| `objs[].canRead`, `objs[].msg` | `false`, com o motivo, em uma conexão que quem faz a chamada não pode ler. |
| `links` | As ligações, de `sourceLid` para `targetLid`: conexão → modelo, modelo → página, página → página de destino. |

As páginas trazem também `pathTitle`, `createdDate`, `lastModifiedDate`, `versionId` e `hidden`; os modelos trazem os campos da lista de modelos, como `owner` e `lastModifiedDate`.

## Erros

Nomes desconhecidos não fazem a chamada falhar: um modelo que não existe ou que quem faz a chamada não pode ler fica de fora, e um caminho de página que não pode ser lido é ignorado. Um corpo que não é JSON gera um erro HTTP 500.

Veja também: [Ver a linhagem de um item](/documentation/Lineage/Viewing-an-Items-Lineage/)
