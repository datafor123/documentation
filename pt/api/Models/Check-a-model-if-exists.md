---
source: eba5156e17
title: Verificar se um modelo existe
description: Verifica se um nome de modelo de análise já está em uso.
---

Verifica se existe um modelo com o nome informado, mesmo que quem faz a chamada não possa lê-lo. Use esta chamada antes de publicar, para decidir entre enviar `overwrite=true` e escolher outro nome.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/mondrian/checkexists` |
| Permissão | Qualquer usuário conectado |
| Tipo de conteúdo | nenhum (query string) |

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `name` | query | string | Sim | Nome do modelo (não o nome de exibição). |

## Exemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/checkexists" \
  --data-urlencode "name=SalesModel"
```

```json
{ "success": true, "exists": true }
```

Veja também: [Adicionar ou alterar um modelo](/api/Models/Add%20or%20modify%20a%20model/)
