---
source: b5e2987edf
title: Baixar um modelo
description: Baixa o XML do esquema Mondrian de um modelo de análise.
---

Baixa o esquema de um modelo de análise em um arquivo XML que leva o nome de exibição do modelo. Se o modelo também tiver anotações, os dois arquivos vêm em um zip.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/datasource/analysis/{catalog}/download` |
| Permissão | **Leitura** no modelo |
| Tipo de conteúdo | nenhum |

O esquema vem no formato atual, de ligações entre tabelas, igual ao que [Converter um modelo para o formato atual](/api/Models/Upgrade%20a%20model/) produziria. Para obter o arquivo exatamente como está gravado, chame `GET /plugin/datafor-modeler/api/datasource/analysis/catalog/{catalog}?raw=true`.

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `catalog` | path | string | Sim | Nome do modelo (não o nome de exibição), codificado para URL. |

## Exemplo

```bash
curl -u admin:password \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/SalesModel/download" \
  -o SalesModel.xml
```

Em caso de sucesso, o corpo da resposta é o XML (`application/xml`) ou um zip (`application/zip`).

## Erros

| Status HTTP | Quando |
| --- | --- |
| `401` | O acesso ao modelo foi negado. |
| `400` ou `500` | O modelo não existe ou não foi possível lê-lo. |

Veja também: [Baixar vários modelos](/api/Models/Download%20models/), [Adicionar ou alterar um modelo](/api/Models/Add%20or%20modify%20a%20model/)
