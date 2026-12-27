---
source: bf61cd763a
title: Obtener los tipos de usuario
description: Devuelve los tres tipos de usuario que se pueden asignar.
---

Devuelve los tipos de usuario, los roles especiales que determinan qué puede hacer un usuario en general. Cada usuario tiene exactamente uno.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/roles/types` |
| Permiso | Cualquier usuario con la sesión iniciada |
| Tipo de contenido | ninguno |

## Parámetros

Ninguno.

## Ejemplo

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/roles/types"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "success": true,
    "total": 3,
    "list": [
      {"authority": "SYS_Reader"},
      {"authority": "SYS_Creator"},
      {"authority": "Administrator"}
    ]
  }
}
```

| `authority` | Tipo de usuario en la consola |
| --- | --- |
| `SYS_Reader` | Lector: consulta contenido. |
| `SYS_Creator` | Creador: además, crea informes y modelos. |
| `Administrator` | Administrador: además, administra usuarios, configuración y permisos. |

Envíe uno de estos valores como `usertype` a [Crear o modificar un usuario](/api/Users/Add%20or%20modify%20a%20user/).

## Errores

| `code` | Causa |
| --- | --- |
| `"500"` | Error inesperado del servidor. |

Ver también: [Usuarios y tipos de usuario](/documentation/System/Users/#_3-selecting-a-user-type)
