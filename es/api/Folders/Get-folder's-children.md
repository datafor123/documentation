---
source: 3056aa4ff9
title: Obtener el contenido de una carpeta
description: Devuelve los archivos y carpetas que hay directamente en una carpeta.
---
Devuelve los elementos que hay directamente en una carpeta (un solo nivel), con sus nombres visibles y, si se pide, los permisos de quien hace la llamada sobre cada uno.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/repo/files/children` |
| Permiso | **Leer** sobre la carpeta; se omiten los elementos que quien hace la llamada no puede leer |
| Tipo de contenido | ninguno (cadena de consulta) |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `pathId` | query | string | Sí | Ruta de la carpeta, por ejemplo `/public/Sales`. |
| `filter` | query | string | No | Patrón de nombre y tipo, por ejemplo `*\|FILES` o `*\|FOLDERS`. Valor predeterminado: todos. |
| `showHidden` | query | boolean | No | Incluye los elementos ocultos. |
| `includeAccessMap` | query | boolean | No | Valor predeterminado: `false`. Añade `accessMap`: cuáles de los permisos de `permissions` tiene quien hace la llamada sobre cada elemento. |
| `permissions` | query | string | No | Valor predeterminado: `0\|1\|2\|4` (Leer, Editar, Eliminar, Control total). |
| `includeMetadata` | query | boolean | No | Valor predeterminado: `false`. Añade los metadatos de cada elemento. |
| `includeAcls` | query | boolean | No | Valor predeterminado: `false`. Incluye la ACL de cada elemento. |

## Ejemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/children" \
  --data-urlencode "pathId=/public/Sales" \
  --data-urlencode "includeAccessMap=true"
```

```json
[
  {
    "name": "2026",
    "id": "11111111-2222-3333-4444-555555555555",
    "path": "/public/Sales/2026",
    "title": "2026",
    "pathTitle": "/Public/Sales/2026",
    "folder": true,
    "hidden": false,
    "fileSize": -1,
    "createdDate": "1759900000000",
    "accessMap": [ { "name": "0", "value": "true" }, { "name": "1", "value": "true" }, { "name": "2", "value": "true" }, { "name": "4", "value": "true" } ]
  },
  {
    "name": "Revenue.datafor",
    "id": "66666666-7777-8888-9999-000000000000",
    "path": "/public/Sales/Revenue.datafor",
    "title": "Revenue",
    "pathTitle": "/Public/Sales/Revenue",
    "folder": false,
    "hidden": false,
    "fileSize": 4120,
    "createdDate": "1759900100000",
    "lastModifiedDate": "1759986500000",
    "accessMap": [ { "name": "0", "value": "true" }, { "name": "1", "value": "true" }, { "name": "2", "value": "false" }, { "name": "4", "value": "false" } ]
  }
]
```

`pathTitle` es la ruta formada con los nombres visibles. En `accessMap`, `name` es el código del permiso y `value`, `"true"` o `"false"`.

Ver también: [Obtener el árbol de archivos](/api/Files/Get%20file%20tree/)
