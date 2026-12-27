---
source: cb7a9392de
title: Obtener el contenido de la papelera
description: Devuelve los elementos que hay en la papelera de quien hace la llamada.
---
Devuelve los elementos eliminados que hay en la papelera de quien hace la llamada, con el lugar del que se eliminó cada uno.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/repo/files/deleted` |
| Permiso | Cualquier usuario con la sesión iniciada |
| Tipo de contenido | ninguno (cadena de consulta) |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `all` | query | boolean | No | Valor predeterminado: `false`, solo los elementos que eliminó quien hace la llamada, con `originalPathTitle` completado. `true`: todos los elementos eliminados que el repositorio devuelve para quien hace la llamada. |

## Ejemplo

```bash
curl -u admin:password \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/deleted"
```

```json
[
  {
    "name": "Revenue.datafor",
    "id": "66666666-7777-8888-9999-000000000000",
    "title": "Revenue",
    "folder": false,
    "originalParentFolderPath": "/public/Sales",
    "originalPathTitle": "/Public/Sales/Revenue",
    "deletedDate": "1760083200000"
  }
]
```

Use `id` en [Restaurar elementos de la papelera](/api/Files/Restore%20items%20from%20the%20Trash/) o en [Eliminar elementos de forma definitiva](/api/Files/Permanently%20delete%20items/).

## Errores

| Respuesta | Causa |
| --- | --- |
| `{"success": false, "msg": "..."}` | No se pudo leer la papelera. |

Ver también: [Eliminar carpetas o archivos](/api/Files/Delete%20folders%20or%20files/), [Recorrido por la consola](/documentation/Console/Quick-Tour-of-the-Console/)
