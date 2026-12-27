---
source: f811c567e0
title: Obtener los favoritos
description: Devuelve los archivos favoritos del usuario con la sesión iniciada.
---

Devuelve los favoritos del usuario con la sesión iniciada, que se guardan en su ajuste `favorites`.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/user-settings/favorites` |
| Permiso | Cualquier usuario con la sesión iniciada (sus propios favoritos) |
| Tipo de contenido | ninguno |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `all` | query | boolean | No | `true` devuelve la lista tal como está guardada. De forma predeterminada se omiten los elementos cuyo archivo ya no existe o que el usuario ya no puede leer. |

## Ejemplo

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/favorites"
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

La respuesta es el propio array y no va envuelta en `success`/`data`; si no hay favoritos, es `[]`.

| Campo | Descripción |
| --- | --- |
| `fullPath` | Ruta del archivo en el repositorio. |
| `title` | Nombre visible. |
| `lastUse` | Cuándo se añadió o se usó por última vez el elemento, en milisegundos desde 1970-01-01 UTC. |

Los elementos conservan cualquier otro campo que el cliente guarde con ellos.

## Errores

Si hay un error del servidor, la respuesta es `{"success": false, "msg": "<reason>"}`.

Ver también: [Modificar los favoritos](/api/Favorites/Modify%20favorites/)
