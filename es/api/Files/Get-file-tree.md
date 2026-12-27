---
source: d40ccb1977
title: Obtener el árbol de archivos
description: Devuelve una carpeta y todo lo que contiene, en forma de árbol anidado.
---
Devuelve una carpeta y todo lo que contiene como un árbol anidado, limitado a lo que puede leer quien hace la llamada.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/repo/files/tree` |
| Permiso | **Leer** sobre la carpeta; se omiten los elementos que quien hace la llamada no puede leer |
| Tipo de contenido | ninguno (cadena de consulta) |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | No | Ruta en el repositorio de la carpeta raíz del árbol, por ejemplo `/public` o `/home/alice`. Valor predeterminado: la raíz del repositorio. |
| `depth` | query | integer | No | Niveles que se devuelven. Se omite, o se envía `-1`, para obtenerlos todos. |
| `filter` | query | string | No | Patrón de nombre y tipo, por ejemplo `*\|FILES`, `*\|FOLDERS` o `*.datafor\|FILES`. Valor predeterminado: todos los archivos y carpetas. |
| `showHidden` | query | boolean | No | Incluye los elementos ocultos. |
| `includeAccessMap` | query | boolean | No | Valor predeterminado: `false`. Añade `accessMap` a cada elemento: cuáles de los permisos de `permissions` tiene quien hace la llamada. |
| `permissions` | query | string | No | Permisos que se comprueban para `accessMap`, separados por `\|`. Valor predeterminado: `0\|1\|2\|4` (Leer, Editar, Eliminar, Control total). |
| `includeMetadata` | query | boolean | No | Valor predeterminado: `false`. Añade los metadatos del elemento. |
| `includeAcls` | query | boolean | No | Valor predeterminado: `false`. Incluye la ACL de cada elemento. |
| `includeSysDirs` | query | boolean | No | Valor predeterminado: `false`. Incluye las carpetas del sistema, como `/etc`. |
| `runuser` | query | string | No | Solo administradores: genera el árbol que vería este usuario. |
| `runrole` | query | string | No | Solo administradores: genera el árbol que vería un miembro de este rol. No se tiene en cuenta si se envía `runuser`. |

## Ejemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/tree" \
  --data-urlencode "pathId=/public/Sales" \
  --data-urlencode "depth=1" \
  --data-urlencode "includeAccessMap=true"
```

```json
{
  "file": {
    "name": "Sales",
    "id": "11111111-2222-3333-4444-555555555555",
    "path": "/public/Sales",
    "title": "Sales",
    "folder": true,
    "hidden": false,
    "createdDate": "1759900000000",
    "accessMap": [ { "name": "0", "value": "true" }, { "name": "1", "value": "true" }, { "name": "2", "value": "false" }, { "name": "4", "value": "false" } ]
  },
  "children": [
    {
      "file": {
        "name": "Revenue.datafor",
        "id": "66666666-7777-8888-9999-000000000000",
        "path": "/public/Sales/Revenue.datafor",
        "title": "Revenue",
        "folder": false,
        "fileSize": 4120,
        "createdDate": "1759900100000",
        "lastModifiedDate": "1759986500000"
      },
      "children": []
    }
  ]
}
```

`name` es el nombre en la ruta del repositorio; `title`, el que se muestra en la consola. Las fechas son cadenas con los milisegundos desde la época Unix.

## Errores

| Respuesta | Causa |
| --- | --- |
| `{"success": false, "msg": "..."}` | Se envió `runuser` o `runrole` y quien hace la llamada no es administrador, o no se pudo generar el árbol. |

Si quien hace la llamada no puede leer la ruta, no se devuelve un error, sino un cuerpo vacío o una respuesta sin `children`.

Ver también: [Obtener el contenido de una carpeta](/api/Folders/Get%20folder's%20children/), [Buscar archivos](/api/Files/Search/)
