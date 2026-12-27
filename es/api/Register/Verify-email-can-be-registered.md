---
source: 65d779496e
title: Comprobar si un correo está disponible
description: Comprueba que una dirección de correo es válida y no la usa otro usuario.
---

Comprueba que una dirección de correo electrónico parece válida y no la usa otro usuario.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/user/isRightEmailForAdd` |
| Permiso | Cualquiera (sin iniciar sesión) |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `email` | formulario | string | Sí | Dirección que se comprueba. Del formato solo se mira que contenga `@`. Está ocupada si coincide con el correo o el nombre de inicio de sesión de otro usuario. |

## Ejemplo

```bash
curl -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/isRightEmailForAdd" \
  -d "email=new.user@example.com"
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
| `"400"` | `not invalid email` | La dirección está vacía o no contiene `@`. |
| `"409"` | `<email> already existed` | La dirección ya está en uso. |

Ver también: [Obtener un código de registro](/api/Register/Get%20register%20code/)
