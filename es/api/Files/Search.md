---
source: 1829138d9d
title: Buscar archivos
description: Busca informes, archivos, carpetas y modelos cuyo nombre visible contiene una palabra clave.
---
Busca en los nombres visibles (títulos) de los elementos que puede leer quien hace la llamada: los de `/public`, los de su carpeta personal y los modelos de análisis. No distingue mayúsculas de minúsculas y encuentra la palabra clave en cualquier parte del título. El resultado es una lista sin niveles.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/repo/files/search` |
| Permiso | Cualquier usuario con la sesión iniciada; solo se devuelven los elementos que puede leer |
| Tipo de contenido | ninguno (cadena de consulta) |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `word` | query | string | Sí | Palabra clave. Con un valor vacío se devuelven todos los elementos que se pueden leer. |
| `showHidden` | query | boolean | No | Valor predeterminado: `false`. Incluye los elementos ocultos. |
| `includeAccessMap` | query | boolean | No | Valor predeterminado: `false`. Calcula cuáles de los permisos de `permissions` tiene quien hace la llamada sobre cada elemento. |
| `permissions` | query | string | No | Valor predeterminado: `0\|1\|2\|4` (Leer, Editar, Eliminar, Control total). |
| `includeMetadata` | query | boolean | No | Valor predeterminado: `false`. Calcula los metadatos del elemento. |
| `includeAcls` | query | boolean | No | Valor predeterminado: `false`. Incluye la ACL de cada elemento. |
| `includeSysDirs` | query | boolean | No | Valor predeterminado: `false`. Incluye las carpetas del sistema. |

## Ejemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/repo/files/search" \
  --data-urlencode "word=revenue"
```

```json
{
  "success": true,
  "data": [
    {
      "name": "Revenue.datafor",
      "id": "66666666-7777-8888-9999-000000000000",
      "path": "/public/Sales/Revenue.datafor",
      "title": "Revenue",
      "folder": false,
      "fileSize": 4120,
      "creatorId": "admin",
      "createdDate": "1759900100000",
      "lastModifiedDate": "1759986500000"
    },
    {
      "name": "Revenue",
      "id": "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee",
      "path": "/etc/mondrian/Revenue",
      "title": "Revenue",
      "folder": true
    }
  ]
}
```

Los modelos de análisis aparecen como carpetas dentro de `/etc/mondrian`.

Ver también: [Obtener el árbol de archivos](/api/Files/Get%20file%20tree/), [Recorrido por la consola](/documentation/Console/Quick-Tour-of-the-Console/)
