---
source: 7982a9e947
title: Baixar uma pasta
description: Baixa uma pasta como zip, ou um único arquivo, como zip ou no formato original.
---

Baixa uma pasta ou um arquivo. Uma pasta vem sempre como zip; um arquivo também, a menos que você envie `withManifest=false`. Para baixar vários itens de uma vez, veja [Baixar pastas e arquivos](/api/Files/Download%20folders%20and%20files/).

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/repo/files/download` |
| Permissão | **Leitura** no item |
| Tipo de conteúdo | nenhum (query string) |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | Sim | Caminho no repositório, por exemplo `/public/Sales`. |
| `withManifest` | query | boolean | Não | Padrão: `true`, que inclui no zip um manifesto de exportação com ACLs e metadados, para que ele possa ser importado com [Enviar arquivos](/api/Files/Upload%20files/). Para um arquivo, `false` retorna o próprio arquivo. |

## Exemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/download" \
  --data-urlencode "pathId=/public/Sales" \
  -o Sales.zip
```

Em caso de sucesso, o corpo da resposta é o zip (`application/zip`) ou o arquivo, com o nome em `Content-Disposition`.

## Erros

Os erros vêm com HTTP 200, em um anexo de texto puro chamado `error.txt`. Verifique o cabeçalho `Content-Disposition` antes de salvar o corpo da resposta.

| Conteúdo de `error.txt` | Quando |
| --- | --- |
| `Invalid Parameter` | `pathId` está vazio. |
| `Forbidden` | O caminho não é válido. |
| `Not Found` | O item não existe, ou quem faz a chamada não pode lê-lo. |
| Outro texto | A exportação falhou por outro motivo. |

Veja também: [Backup e restauração](/documentation/System/backup/)
