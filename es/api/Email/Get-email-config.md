---
source: 3ceec36dae
title: Obtener la configuración de correo
description: Devuelve la configuración del servidor de correo saliente, incluida la contraseña de SMTP.
---

Devuelve la configuración de SMTP con la que Datafor envía el correo, la misma que muestra **Configuraciones › Notificaciones › Correo electrónico**.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/email/getEmailConfig` |
| Permiso | Administrador |
| Tipo de contenido | ninguno |

## Parámetros

Ninguno.

## Ejemplo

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

La respuesta no va envuelta en `success`/`data`.

| Campo | Campo de la consola |
| --- | --- |
| `smtpHost` | **Servidor SMTP** |
| `smtpPort` | **Puerto** (un número) |
| `smtpProtocol` | **Protocolo**: `smtp` o `smtps` |
| `userId` | **Usuario** |
| `password` | **Contraseña**, en texto sin cifrar |
| `authenticate` | Si se inicia sesión en el servidor SMTP |
| `useStartTls` | **Usar STARTTLS** |
| `useSsl` | **Usar SSL/TLS** |
| `defaultFrom` | **Dirección del remitente** |
| `fromName` | **Nombre del remitente** |
| `isSmtpQuitWait`, `isDebug` | Opciones de la biblioteca de correo, que no se muestran en la consola |

Los administradores reciben la contraseña de SMTP en texto sin cifrar. Trate la respuesta como un secreto: no la guarde en registros ni la comparta.

## Errores

| `code` | Causa |
| --- | --- |
| `"401"` | Quien hace la llamada no es administrador (`msg`: `no auth`). |

Ver también: [Configuración del servidor de correo](/documentation/System/Mail-Server-Configuration/), [Probar la configuración de correo](/api/Email/Test%20email%20config/)
