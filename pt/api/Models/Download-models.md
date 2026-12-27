---
source: 732ab41968
title: Baixar vários modelos
description: Baixa um ou mais modelos de análise em um arquivo zip.
---

Baixa modelos de análise em um arquivo zip que pode ser importado com [Enviar arquivos](/api/Files/Upload%20files/) (para zips de modelos, `importDir` pode ficar vazio). Para obter só o XML do esquema de um modelo, use [Baixar um modelo](/api/Models/Download%20a%20model/).

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/datasource/analysis/catalogs/downloadList` |
| Permissão | **Leitura** em cada modelo |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `nameList` | form | string | Sim | Um array JSON com os nomes dos modelos, enviado como um só texto, por exemplo `["SalesModel","Finance"]`. |

Quando você pede um só modelo, o zip leva o nome de exibição dele; nos outros casos, chama-se `Models.zip`.

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/catalogs/downloadList" \
  --data-urlencode 'nameList=["SalesModel","Finance"]' \
  -o Models.zip
```

Em caso de sucesso, o corpo da resposta é o zip (`Content-Type: application/zip`).

## Erros

Os erros vêm com HTTP 200, em um anexo de texto puro chamado `error.txt`. Verifique o cabeçalho `Content-Disposition` antes de salvar o corpo da resposta.

| Conteúdo de `error.txt` | Quando |
| --- | --- |
| `Not Found` | Um dos modelos pedidos não existe, ou quem faz a chamada não pode lê-lo. |
| Outro texto | `nameList` não é um array JSON, ou a exportação falhou. |

Veja também: [Backup e restauração](/documentation/System/backup/)
