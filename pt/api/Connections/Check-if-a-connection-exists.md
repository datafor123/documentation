---
source: 457a6842a5
title: Verificar se uma conexão existe
description: Verifica se um nome de conexão de dados está em uso e se quem faz a chamada pode ler a conexão.
---

Verifica se existe uma conexão de dados com o nome informado e se quem faz a chamada pode lê-la.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/connection/checkexists` |
| Permissão | Qualquer usuário conectado |
| Tipo de conteúdo | nenhum (query string) |

`exists` é `false` tanto quando nenhuma conexão tem esse nome quanto quando quem faz a chamada não pode lê-la. Portanto, `false` não garante que [Adicionar uma conexão](/api/Connections/Add%20a%20connection/) vá aceitar o nome.

## Parâmetros

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `name` | query | string | Sim | Nome da conexão. |

## Exemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/checkexists" \
  --data-urlencode "name=Sales DW"
```

```json
{ "success": true, "exists": true }
```

## Erros

| Resposta | Quando |
| --- | --- |
| `{"success": false, "msg": "..."}` | A verificação falhou, por exemplo em uma sessão de link de compartilhamento. |

Veja também: [Listar as conexões](/api/Connections/Get%20connections/)
