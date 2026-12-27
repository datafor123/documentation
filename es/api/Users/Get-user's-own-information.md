---
source: 83be4b7f6c
title: Obtener los datos de un usuario
description: Devuelve el perfil del usuario con la sesión iniciada o, si es administrador, el de cualquier usuario.
---

Devuelve el perfil del usuario con la sesión iniciada. Los administradores pueden indicar otro usuario.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/user/detail` |
| Permiso | Cualquier usuario con la sesión iniciada para su propio perfil; Administrador para el de otros usuarios |
| Tipo de contenido | ninguno |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `username` | query | string | No | Usuario cuyo perfil se obtiene. Valor predeterminado: el usuario con la sesión iniciada. |

## Ejemplo

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/detail"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "user": {
      "userid": "analyst1",
      "username": "analyst1",
      "name": "Analyst One",
      "title": "Analyst",
      "company": "Example Corp",
      "dept": "Sales",
      "email": "analyst1@example.com",
      "mobile": "555-0100",
      "enabled": "1",
      "ai_enabled": "0",
      "create_time": 1737601114115,
      "update_time": 1740013039357
    }
  }
}
```

Los campos son los de [Obtener los usuarios](/api/Users/Get%20Users/), sin los relativos a los roles. Los campos vacíos se omiten, y la contraseña no se devuelve nunca. `data` es `{}` si el usuario no existe o si la llamada es anónima.

## Errores

| `code` | Causa |
| --- | --- |
| `"401"` | `username` es el de otro usuario y quien hace la llamada no es administrador (`msg`: `no auth`). |

Ver también: [Crear o modificar un usuario](/api/Users/Add%20or%20modify%20a%20user/)
