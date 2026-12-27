---
source: 5187c40a09
title: Obtener los roles
description: Devuelve los roles del inquilino actual, con un filtro opcional por nombre o tipo.
---

Devuelve los roles del inquilino actual: los tipos de usuario y los roles de negocio.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/roles/list` |
| Permiso | Cualquier usuario con la sesión iniciada |
| Tipo de contenido | ninguno |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `roleName` | query | string | No | Texto de búsqueda. El nombre del rol tiene que contener cada una de las palabras, separadas por espacios (sin distinguir mayúsculas de minúsculas). |
| `type` | query | string | No | `0` para obtener solo los roles de negocio; `2`, solo los tipos de usuario. |

## Ejemplo

```bash
curl -u admin:password -G "http://localhost:28080/datafor/plugin/datafor-modeler/api/roles/list" \
  --data-urlencode "type=0"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "success": true,
    "total": 2,
    "list": [
      {"authority": "Sales", "loadDate": 1722866372000, "type": "0"},
      {"authority": "Finance", "description": "Finance team", "loadDate": 1722866390000, "type": "0"}
    ]
  }
}
```

| Campo | Descripción |
| --- | --- |
| `authority` | Nombre del rol. |
| `description` | Descripción, si hay una guardada. |
| `loadDate` | Fecha de creación, en milisegundos desde 1970-01-01 UTC. |
| `type` | `0`, rol de negocio; `2`, tipo de usuario (`Administrator`, `SYS_Creator`, `SYS_Reader`). |

## Errores

| `code` | Causa |
| --- | --- |
| `"500"` | No se pudo leer la tabla de roles. |

Si lo que falla es la propia consulta, la respuesta puede llevar aun así `"success": true`, con `data.success` igual a `false` y el motivo en `data.msg`.

Ver también: [Crear un rol](/api/Roles/Add%20a%20role/), [Obtener los tipos de usuario](/api/Users/Get%20user%20types/)
