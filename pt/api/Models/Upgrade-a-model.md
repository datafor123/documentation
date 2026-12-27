---
source: 338dbf430a
title: Converter um modelo para o formato atual
description: Converte para o formato atual o esquema de um modelo salvo por um modelador mais antigo, sem gravá-lo.
---

Converte para o formato atual um esquema Mondrian 4 salvo por uma versão mais antiga do modelador e retorna o XML convertido. Nada é salvo; publique o resultado com [Adicionar ou alterar um modelo](/api/Models/Add%20or%20modify%20a%20model/).

A conversão transforma os relacionamentos `ForeignKeyLink` e `ReferenceLink` em `TableLink`, que guarda os tipos de junção e os relacionamentos um para muitos e muitos para muitos. Ela também acrescenta uma medida de contagem de fatos e remove os atributos gerados e as anotações vazias. Os esquemas Mondrian 3 e os que já estão no formato atual voltam sem alteração.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/mondrian/upgrade` |
| Permissão | Qualquer usuário conectado |
| Tipo de conteúdo | `application/json` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `xml` | body | string | Sim | O XML do esquema. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/upgrade" \
  -H "Content-Type: application/json" \
  -d '{ "xml": "<Schema name=\"SalesModel\" metamodelVersion=\"4.0\" ...>...</Schema>" }'
```

```json
{
  "success": true,
  "code": "200",
  "data": "<?xml version=\"1.0\" encoding=\"UTF-8\"?><Schema name=\"SalesModel\" ...>...</Schema>"
}
```

## Erros

| `code` | Quando |
| --- | --- |
| `500` | Não foi possível interpretar ou converter o XML; o motivo está em `msg`. |

Veja também: [Baixar um modelo](/api/Models/Download%20a%20model/)
