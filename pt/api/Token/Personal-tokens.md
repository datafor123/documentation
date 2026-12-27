---
source: e966bf1527
title: Tokens pessoais
description: Permite a um usuário conectado verificar se os tokens pessoais estão ativados, emitir um JWT para si, listar os seus tokens e revogar um deles.
---

Emite, lista e revoga JWTs do usuário conectado, para um cliente de IA ou um script que age em nome dele. São as chamadas por trás de **Minha conta › Tokens pessoais** no portal. Elas só funcionam depois que um administrador marca **Permitir criar tokens de acesso pessoais** em uma configuração de token de incorporação `HS*` ativada (veja [Ativar os tokens pessoais](/documentation/AI-Agent/Connect-AI-Clients/#_8-1-turn-on-personal-tokens)).

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/token/personal/config` (verificar), `POST /plugin/datafor-modeler/api/token/personal` (emitir), `GET /plugin/datafor-modeler/api/token/personal/list` (listar), `POST /plugin/datafor-modeler/api/token/personal/revoke` (revogar) |
| Permissão | Qualquer usuário conectado, mas não em uma sessão de link de compartilhamento. Em uma sessão aberta com um token, a emissão e a revogação são recusadas; a verificação e a listagem funcionam. |
| Tipo de conteúdo | nenhum para verificar e listar; `application/json` para emitir e revogar |

## Parâmetros

Emitir (`POST …/token/personal`):

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `name` | body | string | Não | Configuração de token de incorporação usada para emitir. Sem este campo (ou sem corpo), é usada a primeira configuração que permite tokens pessoais. |
| `label` | body | string | Não | Um nome para o token, que aparece na lista; até 64 caracteres. Padrão: `AI client`. |
| `expire` | body | integer | Não | Validade em segundos. O máximo, que é também o padrão, é o prazo de validade da configuração, sem passar de 365 dias. |

Revogar (`POST …/token/personal/revoke`):

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `jti` | body | string | Sim | O id do token, obtido na resposta da emissão ou na lista. Cada um só pode revogar os próprios tokens. |

O token leva três campos: o nome de usuário, no campo indicado pelo `fieldmap.username` da configuração (padrão: `username`), `exp` e `jti`. Não é possível incluir funções nem senhas; por isso, um token pessoal nunca dá mais do que as permissões do próprio usuário.

## Exemplo

Verificar se os tokens pessoais estão ativados:

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/personal/config"
```

```json
{
  "success": true,
  "enabled": true,
  "token_session": false,
  "name": "ai-connect",
  "expire": 7776000
}
```

`enabled` é `false`, sem `name` nem `expire`, quando nenhuma configuração permite tokens pessoais. `expire` é a maior validade possível, em segundos (aqui, 90 dias). `token_session` é `true` quando a sessão atual foi aberta com um token; nesse caso, a emissão e a revogação são recusadas.

Emitir um token válido por 30 dias:

```bash
curl -u analyst1:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/personal" \
  -H "Content-Type: application/json" -d '{"label":"Claude Code","expire":2592000}'
```

```json
{
  "success": true,
  "token": "<signed-jwt>",
  "jti": "6f1c0b1e-5c2a-4d7e-9a3b-1e2f3a4b5c6d",
  "label": "Claude Code",
  "expire": 2592000,
  "issued_at": 1760080000000,
  "expires_at": 1762672000000,
  "username": "analyst1",
  "name": "ai-connect"
}
```

Envie o token no cabeçalho `Authorization: Bearer <signed-jwt>`. O token em si é retornado uma única vez e não fica gravado; guarde-o na configuração do cliente.

Listar os tokens de quem faz a chamada (dos mais novos aos mais antigos, sem os valores):

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/personal/list"
```

```json
{
  "success": true,
  "data": [
    {
      "jti": "6f1c0b1e-5c2a-4d7e-9a3b-1e2f3a4b5c6d",
      "label": "Claude Code",
      "config": "ai-connect",
      "issued_at": 1760080000000,
      "expires_at": 1762672000000,
      "revoked_at": null,
      "last_used_at": 1760083600000,
      "status": "active"
    }
  ]
}
```

`status` é `active`, `expired`, `revoked` ou `inactive`. Um token que passa 90 dias seguidos sem uso, contados do último uso ou do dia em que foi emitido, fica `inactive` e para de funcionar. `last_used_at` é atualizado quando o token faz login, no máximo uma vez por hora. Os itens revogados, expirados e inativos ficam na lista por 90 dias.

Revogar um token:

```bash
curl -u analyst1:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/token/personal/revoke" \
  -H "Content-Type: application/json" -d '{"jti":"6f1c0b1e-5c2a-4d7e-9a3b-1e2f3a4b5c6d"}'
```

```json
{ "success": true }
```

O token revogado para de funcionar na hora no nó que atendeu a revogação, e as sessões abertas com ele são encerradas ali; os outros nós de um cluster acompanham em até um minuto. Trocar a chave de acesso da configuração ou excluí-la continua invalidando de uma vez todos os tokens emitidos com ela. Com o registro de auditoria ativado, cada emissão é registrada como **Emitir token pessoal**, e cada revogação, como **Revogar token pessoal**.

Os tokens emitidos antes da versão 10.00 do Datafor não têm `jti`: funcionam até expirar, não aparecem na lista e não podem ser revogados um a um.

## Erros

| `code` | `msg` | Quando |
| --- | --- | --- |
| `"401"` | `not logged in` | A chamada é anônima ou vem de uma sessão de link de compartilhamento. |
| `"403"` | `a session opened with a token cannot issue tokens` / `… cannot revoke tokens` | Quem faz a chamada entrou com um token. Primeiro, faça login com a conta. |
| `"403"` | `self-service token is not enabled` | Nenhuma configuração `HS*` ativada (ou a indicada em `name`) permite tokens pessoais. |
| `"400"` | `jti is required` | A revogação foi chamada sem `jti`. |
| `"404"` | `token not found` | O `jti` não é de um token de quem faz a chamada, ou o token já foi revogado. |

Veja também: [Conectar clientes de IA (MCP)](/documentation/AI-Agent/Connect-AI-Clients/), [Adicionar ou alterar uma configuração de token](/api/Token/Add%20or%20modify%20a%20token%20configuration/)
