---
source: feaa77c264
title: Probar la configuración de correo
description: Envía un mensaje de prueba con la configuración de SMTP de la solicitud, antes de guardarla.
---

Envía un mensaje de prueba con la configuración de SMTP que va en el cuerpo de la solicitud, no con la guardada, como **Probar conexión** en la página **Correo electrónico** de la configuración. El mensaje se envía a la dirección del remitente (`defaultFrom`), con el asunto `Datafor` y el texto `Test Succeeded!`.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/email/sendEmailTest` |
| Permiso | Administrador |
| Tipo de contenido | `application/json` |

## Parámetros

Los campos son los que devuelve [Obtener la configuración de correo](/api/Email/Get%20email%20config/).

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `smtpHost` | cuerpo | string | Sí | Servidor SMTP. |
| `smtpPort` | cuerpo | integer | Sí | Puerto, por ejemplo `25`, `465` (SSL) o `587` (STARTTLS). |
| `smtpProtocol` | cuerpo | string | Sí | `smtp` o `smtps`. |
| `userId` | cuerpo | string | Sí | Cuenta con la que se inicia sesión en el servidor SMTP. |
| `password` | cuerpo | string | Sí | Contraseña de esa cuenta. |
| `authenticate` | cuerpo | boolean | Sí | `true` para iniciar sesión en el servidor SMTP. |
| `useStartTls` | cuerpo | boolean | No | `true` para pasar la conexión a cifrada con STARTTLS. |
| `useSsl` | cuerpo | boolean | No | `true` para conectar por SSL/TLS. |
| `defaultFrom` | cuerpo | string | Sí | Dirección del remitente. El mensaje de prueba se envía a esta dirección. |
| `fromName` | cuerpo | string | No | Nombre del remitente. |

## Ejemplo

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

Una respuesta correcta significa que el servidor SMTP aceptó el mensaje. Para confirmar que llegó, revise el buzón del remitente, incluida la carpeta de correo no deseado.

## Errores

| `code` | Causa |
| --- | --- |
| `"401"` | Quien hace la llamada no es administrador. |
| `"500"` | No se pudo enviar el mensaje; `msg` contiene el mensaje del servidor o de la biblioteca de correo, por ejemplo un error de autenticación o de conexión. |

Ver también: [Configuración del servidor de correo](/documentation/System/Mail-Server-Configuration/#_3-test-the-connection)
