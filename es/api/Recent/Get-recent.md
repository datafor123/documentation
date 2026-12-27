---
source: a04001afbe
title: Obtener los recientes
description: Devuelve los archivos que el usuario con la sesión iniciada abrió hace poco.
---

Devuelve los archivos abiertos recientemente por el usuario con la sesión iniciada: el ajuste de usuario `recent`, que se muestra en **Recientes** en la página de inicio.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/user-settings/recent` |
| Permiso | Cualquier usuario con la sesión iniciada (su propia lista) |
| Tipo de contenido | ninguno |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `all` | query | boolean | No | Con `true` se devuelve la lista tal como está guardada. De forma predeterminada se omiten los elementos cuyo archivo ya no existe o que el usuario ya no puede leer. |

## Ejemplo

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/recent"
```

```json
[
  {
    "fullPath": "/public/Sales/Sales overview.datafor",
    "title": "Sales overview",
    "lastUse": 1722219194406
  }
]
```

La respuesta es directamente el array, con los más recientes primero, sin envolver en `success`/`data`; si la lista está vacía, es `[]`. Contiene 50 elementos como máximo, el límite del servidor para la lista (consulte [Añadir a recientes](/api/Recent/Add%20recent/)). Los campos son los de [Obtener los favoritos](/api/Favorites/Get%20favorites/).

## Errores

Si hay un error del servidor, la respuesta es `{"success": false, "msg": "<reason>"}`.

Ver también: [Añadir a recientes](/api/Recent/Add%20recent/)
