---
source: 3ceec36dae
title: Consultar a configuração de e-mail
description: Consulta as configurações do servidor de saída de e-mails, inclusive a senha do SMTP.
---

Consulta as configurações de SMTP que o Datafor usa para enviar e-mails, as mesmas de **Configurações › Notificações › E-mail**.

| | |
| --- | --- |
| Método e caminho | `GET /plugin/datafor-modeler/api/email/getEmailConfig` |
| Permissão | Administrador |
| Tipo de conteúdo | nenhum |

## Parâmetros

Nenhum.

## Exemplo

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/email/getEmailConfig"
```

```json
{
  "smtpHost": "smtp.example.com",
  "smtpPort": 465,
  "smtpProtocol": "smtps",
  "userId": "reports@example.com",
  "password": "<smtp-password>",
  "authenticate": true,
  "useStartTls": false,
  "useSsl": true,
  "defaultFrom": "reports@example.com",
  "fromName": "Datafor Reports",
  "isSmtpQuitWait": false,
  "isDebug": false
}
```

A resposta não vem dentro de `success`/`data`.

| Campo | Campo no console |
| --- | --- |
| `smtpHost` | **Servidor SMTP** |
| `smtpPort` | **Porta** (um número) |
| `smtpProtocol` | **Protocolo**: `smtp` ou `smtps` |
| `userId` | **Nome de usuário** |
| `password` | **Senha**, em texto puro |
| `authenticate` | Se é preciso fazer login no servidor SMTP |
| `useStartTls` | **Usar STARTTLS** |
| `useSsl` | **Usar SSL/TLS** |
| `defaultFrom` | **Endereço do remetente** |
| `fromName` | **Nome do remetente** |
| `isSmtpQuitWait`, `isDebug` | Opções da biblioteca de e-mail, que não aparecem no console |

A senha do SMTP é retornada aos administradores em texto puro. Trate a resposta como um segredo: não a grave em logs nem a repasse.

## Erros

| `code` | Quando |
| --- | --- |
| `"401"` | Quem faz a chamada não é administrador (`msg`: `no auth`). |

Veja também: [Configuração do servidor de e-mail](/documentation/System/Mail-Server-Configuration/), [Testar a configuração de e-mail](/api/Email/Test%20email%20config/)
