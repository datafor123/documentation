---
source: 4f1be0707a
title: Enviar arquivos
description: Envia um arquivo, ou um zip exportado do Datafor, para uma pasta do repositório.
---

Envia para uma pasta do repositório um arquivo ou um zip, como o gerado por [Baixar pastas e arquivos](/api/Files/Download%20folders%20and%20files/). Os modelos de análise que estão no zip são registrados como modelos.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/repo/files/import` |
| Permissão | Tipo de usuário Criador ou Administrador e **Editar** na pasta de destino |
| Tipo de conteúdo | `multipart/form-data` |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `fileUpload` | form | file | Sim | O arquivo ou zip a importar. |
| `importDir` | form | string | Não | Caminho da pasta de destino. Padrão: `/public`. |
| `smart` | form | boolean | Não | Padrão: `true`, que substitui os arquivos existentes, mantém a ACL dos itens que já existem e dá aos novos uma ACL com Controle total para quem enviou. Com `false`, valem as quatro opções abaixo. |
| `overwriteFile` | form | boolean | Não | Padrão: `true`. Substitui os arquivos existentes com o mesmo nome. |
| `applyAclPermissions` | form | boolean | Não | Padrão: `false`. Aplica as ACLs que estão no manifesto do zip ou em `acl`. |
| `overwriteAclPermissions` | form | boolean | Não | Padrão: `false`. Substitui a ACL dos itens existentes. |
| `retainOwnership` | form | boolean | Não | Padrão: `true`. Mantém o proprietário atual dos itens existentes. |
| `acl` | form | string | Não | JSON da ACL a aplicar aos itens novos quando `smart` é `false`, no formato de [Alterar a ACL de um arquivo ou pasta](/api/Files/Change%20acl%20for%20files/). |
| `fileNameOverride` | form | string | Não | Grava o arquivo com este nome, em vez do nome do arquivo enviado. |
| `charSet` | form | string | Não | Padrão: `UTF-8`. |

## Exemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/import" \
  -F "importDir=/public/Sales" \
  -F "fileUpload=@export.zip"
```

```json
{ "success": true }
```

## Erros

HTTP 200 com `success: false` e um `msg`.

| `msg` | Quando |
| --- | --- |
| `User is not authorized to perform this operation` | O tipo de usuário de quem faz a chamada não pode enviar arquivos, falta a permissão Editar em `importDir` ou `importDir` não é uma pasta existente. |
| `INVALID_MIME_TYPE` | O tipo de arquivo não é aceito. |
| `invalid acl` (`code` 410) | `acl` não é um JSON válido. |
| `Connection MANAGE permission is required to disable data policies` | O zip contém um modelo com as políticas de dados desativadas, e quem faz a chamada não pode gerenciar a conexão desse modelo. |

Veja também: [Backup e restauração](/documentation/System/backup/)
