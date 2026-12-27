---
source: bde0296e30
title: Modificar los favoritos
description: Reemplaza la lista de favoritos del usuario con la sesión iniciada, o añade o quita elementos.
---

Guarda los favoritos del usuario con la sesión iniciada. Sin parámetros, el cuerpo reemplaza la lista completa; es lo que hace la consola después de modificar su propia copia.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/user-settings/favorites` |
| Permiso | Cualquier usuario con la sesión iniciada (sus propios favoritos) |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| (cuerpo) | cuerpo | array de object | Sí | Elementos con `fullPath`, `title` y `lastUse`, como los que devuelve [Obtener los favoritos](/api/Favorites/Get%20favorites/). |
| `append` | query | boolean | No | `true` pone los elementos del cuerpo al principio de la lista guardada en lugar de reemplazarla. |
| `distinct` | query | boolean | No | Con `append=true`, quita de la lista guardada los elementos cuyo `fullPath` está también en el cuerpo, de modo que cada archivo figura una sola vez. |

Sin `distinct`, `append` no comprueba si hay duplicados.

## Ejemplo

Añadir un archivo al principio de la lista:

```bash
curl -u analyst1:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/favorites?append=true&distinct=true" \
  -H "Content-Type: application/json" \
  -d '[{"fullPath": "/public/Sales/Sales overview.datafor", "title": "Sales overview", "lastUse": 1722844154850}]'
```

```json
{
  "success": true,
  "data": "[{\"fullPath\":\"/public/Sales/Sales overview.datafor\",\"title\":\"Sales overview\",\"lastUse\":1722844154850}]"
}
```

`data` es la lista guardada después del cambio, como cadena JSON. Si se envía `[]` sin parámetros, la lista queda vacía.

Para quitar elementos, envíelos a `/plugin/datafor-modeler/api/user-settings/favorites/deleteBatch`. Se quitan de la lista guardada los que tienen el mismo `fullPath` que un elemento del cuerpo; con `?key=<field>` se compara otro campo.

```bash
curl -u analyst1:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/favorites/deleteBatch" \
  -H "Content-Type: application/json" \
  -d '[{"fullPath": "/public/Sales/Sales overview.datafor"}]'
```

## Errores

La respuesta contiene siempre `"success": true`; si no se pudo guardar, contiene además `msg`.

Ver también: [Obtener los favoritos](/api/Favorites/Get%20favorites/)
