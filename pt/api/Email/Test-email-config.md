---
source: feaa77c264
title: Testar a configuração de e-mail
description: Testa as configurações de SMTP da requisição enviando uma mensagem, antes de salvá-las.
---

Testa as configurações de SMTP enviadas no corpo da requisição, e não as que estão salvas, como **Testar conexão** faz na página de configurações de e-mail. A mensagem de teste vai para o endereço do remetente (`defaultFrom`), com o assunto `Datafor` e o texto `Test Succeeded!`.

| | |
| --- | --- |
| Método e caminho | `POST /plugin/datafor-modeler/api/email/sendEmailTest` |
| Permissão | Administrador |
| Tipo de conteúdo | `application/json` |

## Parâmetros

Os campos são os retornados por [Consultar a configuração de e-mail](/api/Email/Get%20email%20config/).

| Nome | Onde | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- | --- |
| `smtpHost` | body | string | Sim | Servidor SMTP. |
| `smtpPort` | body | integer | Sim | Porta, por exemplo `25`, `465` (SSL) ou `587` (STARTTLS). |
| `smtpProtocol` | body | string | Sim | `smtp` ou `smtps`. |
| `userId` | body | string | Sim | Conta usada para fazer login no servidor SMTP. |
| `password` | body | string | Sim | Senha dessa conta. |
| `authenticate` | body | boolean | Sim | `true` para fazer login no servidor SMTP. |
| `useStartTls` | body | boolean | Não | `true` para criptografar a conexão com STARTTLS. |
| `useSsl` | body | boolean | Não | `true` para conectar por SSL/TLS. |
| `defaultFrom` | body | string | Sim | Endereço do remetente. A mensagem de teste é enviada para ele. |
| `fromName` | body | string | Não | Nome do remetente. |

## Exemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/email/sendEmailTest" \
  -H "Content-Type: application/json" \
  -d '{
    "smtpHost": "smtp.example.com",
    "smtpPort": 465,
    "smtpProtocol": "smtps",
    "userId": "reports@example.com",
    "password": "<smtp-password>",
    "authenticate": true,
    "useStartTls": false,
    "useSsl": true,
    "defaultFrom": "reports@example.com",
    "fromName": "Datafor Reports"
  }'
```

```json
{
  "success": true,
  "code": "200"
}
```

Sucesso quer dizer que o servidor SMTP aceitou a mensagem. Para confirmar a entrega, verifique a caixa do remetente, inclusive a pasta de spam.

## Erros

| `code` | Quando |
| --- | --- |
| `"401"` | Quem faz a chamada não é administrador. |
| `"500"` | O envio falhou; `msg` traz a mensagem do servidor ou da biblioteca de e-mail, por exemplo um erro de autenticação ou de conexão. |

Veja também: [Configuração do servidor de e-mail](/documentation/System/Mail-Server-Configuration/#_3-test-the-connection)
