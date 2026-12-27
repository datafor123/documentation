---
source: 6f7c1d538c
title: Obtener usuarios para conceder permisos
description: Devuelve los usuarios con unos pocos datos públicos, para elegir con quién compartir algo o a quién conceder permisos.
---

Devuelve la lista de usuarios solo con el nombre de usuario, el nombre, la compañía y el departamento. La consola la usa donde se eligen usuarios, por ejemplo al compartir un archivo o conceder permisos. A diferencia de [Obtener los usuarios](/api/Users/Get%20Users/), puede llamarla cualquier usuario con la sesión iniciada.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/user/speciallist` |
| Permiso | Cualquier usuario con la sesión iniciada |
| Tipo de contenido | ninguno |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `start` | query | integer | No | Posición del primer usuario, contando desde cero. Valor predeterminado: `0`. |
| `count` | query | integer | No | Número de usuarios que se devuelven. Valor predeterminado: todos. |
| `filter` | query | string | No | Texto de búsqueda, que se aplica como en [Obtener los usuarios](/api/Users/Get%20Users/). |
| `enabled` | query | string | No | `1` para obtener solo los usuarios activos; `0`, solo los desactivados. |
| `orderBy` | query | string | No | Columna por la que se ordena, por ejemplo `username`. |
| `withEdit` | query | boolean | No | Valor predeterminado: `false`. Con `true` se añaden `usertype` y `canEdit`, para distinguir a los usuarios que pueden editar contenido de los de solo lectura. |

## Ejemplo

```bash
curl -u analyst1:password -G "http://localhost:28080/datafor/plugin/datafor-modeler/api/user/speciallist" \
  --data-urlencode "enabled=1" --data-urlencode "withEdit=true"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "success": true,
    "total": 2,
    "list": [
      {"userid": "admin", "username": "admin", "name": "Administrator", "dept": "IT", "usertype": "Administrator", "canEdit": true},
      {"userid": "analyst1", "username": "analyst1", "name": "Analyst One", "dept": "Sales", "usertype": "SYS_Reader", "canEdit": false}
    ]
  }
}
```

| Campo | Descripción |
| --- | --- |
| `userid`, `username`, `name`, `company`, `dept` | Datos que identifican al usuario. Los campos vacíos se omiten. |
| `usertype` | `Administrator`, `SYS_Creator` o `SYS_Reader`. Solo con `withEdit=true`. |
| `canEdit` | `true` en los usuarios de tipo Administrator y SYS_Creator. Solo con `withEdit=true`. |

## Errores

Si no se puede leer la tabla de usuarios, la respuesta lleva aun así `"success": true`, pero `data.success` es `false` y el motivo está en `data.msg`.

Ver también: [Obtener los usuarios](/api/Users/Get%20Users/)
