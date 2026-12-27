---
source: 4512ac5d7e
title: Baixar pastas e arquivos
description: Baixa vários arquivos e pastas do repositório em um único zip.
---

Baixa vários arquivos e pastas do repositório em um único arquivo zip. Para baixar um item só, veja [Baixar uma pasta](/api/Folders/Download%20folder/).

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/repo/files/downloadList` |
| Permissão | **Leitura** em todos os itens |
| Tipo de conteúdo | `application/x-www-form-urlencoded` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `pathList` | form | string | Sim | Um array JSON de caminhos do repositório, enviado como uma única string, por exemplo `["/public/Sales","/public/Finance/Budget.datafor"]`. |

O zip recebe o nome do item quando todos os caminhos têm o mesmo título; nos outros casos, o da pasta superior comum mais próxima. Dentro do zip, os caminhos são relativos a essa pasta.

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/downloadList" \
  --data-urlencode 'pathList=["/public/Sales","/public/Finance/Budget.datafor"]' \
  -o export.zip
```

Em caso de sucesso, o corpo da resposta é o arquivo zip (`Content-Type: application/zip`, com o nome do arquivo em `Content-Disposition`).

## Erros

Os erros também vêm com HTTP 200, em um anexo de texto puro chamado `error.txt` no lugar do zip. Verifique o cabeçalho `Content-Disposition` antes de salvar o corpo da resposta.

| Conteúdo de `error.txt` | Quando |
| --- | --- |
| Mensagem do analisador | `pathList` não é um array JSON. |
| Outro texto | A exportação falhou por outro motivo. |

Se um dos caminhos não existe ou quem faz a chamada não pode lê-lo, a requisição inteira falha. Verifique antes os caminhos com [Consultar a árvore de arquivos](/api/Files/Get%20file%20tree/).

Veja também: [Enviar arquivos](/api/Files/Upload%20files/)
