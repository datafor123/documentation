---
source: fbc688d858
title: Obtener un código de registro
description: Envía un código de registro a una dirección de correo, el primer paso para registrarse por cuenta propia.
---

Envía un código de registro a una dirección de correo electrónico. Registrarse por cuenta propia requiere tres llamadas: esta, [Comprobar un código de registro](/api/Register/Verify%20register%20code/) (opcional, para comprobar el código antes de completar el formulario) y [Registrarse](/api/Register/Register/).

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/user/sendRegisterCode` |
| Permiso | Cualquiera (sin iniciar sesión). El registro tiene que estar permitido con **Mostrar 'Registrarse'** en la configuración de marca, y hace falta un servidor de correo configurado. |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `email` | formulario | string | Sí | Dirección a la que se envía el código. |
| `locale` | formulario | string | No | Idioma del correo: `zh-CN` o `en-US`. Con cualquier otro valor se envía en inglés. |

El código es válido durante 30 minutos. Pasado 1 minuto se puede solicitar otro para la misma dirección, que reemplaza al anterior.

## Ejemplo

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/sendRegisterCode" \
  -d "email=new.user@example.com" -d "locale=en-US"
```

```json
{
  "success": true,
  "code": "200"
}
```

## Errores

| `code` | `msg` | Causa |
| --- | --- | --- |
| `"403"` | `register forbidden` | El registro no está permitido. |
| `"400"` | `invalid parameter` | Falta `email`. |
| `send.later` | `email already sent,if not received,please send 1 min later` | Se envió un código a esta dirección hace menos de 1 minuto. |
| `"409"` | `email already existed` | Ya hay un usuario con este correo electrónico. |
| `"500"` | `check email config or concat administrator` | No se pudo enviar el correo. |

Ver también: [Configuración del servidor de correo](/documentation/System/Mail-Server-Configuration/)
