---
source: e2532278f9
title: Añadir a recientes
description: Anota archivos como abiertos hace poco por el usuario con la sesión iniciada, o reemplaza toda la lista.
---

Añade elementos al principio de la lista de recientes del usuario con la sesión iniciada, o reemplaza la lista. La consola hace esta llamada cada vez que un usuario abre un archivo.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/user-settings/recent` |
| Permiso | Cualquier usuario con la sesión iniciada (su propia lista) |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| (cuerpo) | cuerpo | array de object | Sí | Elementos con `fullPath` (ruta en el repositorio), `title` y `lastUse` (milisegundos desde 1970-01-01 UTC). |
| `append` | query | boolean | No | Con `true`, los elementos del cuerpo se ponen delante de la lista guardada. Si se omite, el cuerpo reemplaza la lista. |
| `distinct` | query | boolean | No | Con `append=true`: quita los elementos guardados cuyo `fullPath` está también en el cuerpo, de modo que un archivo que se vuelve a abrir pasa al principio en lugar de aparecer dos veces. |

El servidor conserva 50 elementos como máximo: después de añadir o reemplazar, se descartan los que pasan del número 50 (al añadir, los más antiguos).

## Ejemplo

```bash
curl -u analyst1:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/recent?append=true&distinct=true" \
  -H "Content-Type: application/json" \
  -d '[{"fullPath": "/public/Sales/Sales overview.datafor", "title": "Sales overview", "lastUse": 1722844149964}]'
```

```json
{
  "success": true,
  "data": "[{\"fullPath\":\"/public/Sales/Sales overview.datafor\",\"title\":\"Sales overview\",\"lastUse\":1722844149964}]"
}
```

`data` es la lista guardada después del cambio, como cadena JSON. Para quitar elementos, use `POST /plugin/datafor-modeler/api/user-settings/recent/deleteBatch`, que funciona como se describe para los [favoritos](/api/Favorites/Modify%20favorites/).

## Errores

La respuesta lleva siempre `"success": true`; si no se pudo guardar, contiene además `msg`.

Ver también: [Obtener los recientes](/api/Recent/Get%20recent/)
