---
source: ebe3d99e5f
title: Obtener las políticas de objetos
description: Devuelve las políticas de acceso a tablas y columnas y, si se pide, sus objetos y sujetos.
---
Devuelve la lista de políticas de **Acceso a tablas y columnas**. Sin `dbconn`, se omiten las políticas de las conexiones que quien hace la llamada no puede administrar.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/auth/obj/query` |
| Permiso | **Control total** sobre la conexión |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `dbconn` | cuerpo | string | No | Solo las políticas de esta conexión. |
| `id` | cuerpo | string | No | Solo esta política. |
| `enable` | cuerpo | string | No | `1`, solo las activas; `0`, solo los borradores. |
| `withConfig` | cuerpo | boolean | No | Valor predeterminado: `false`. Incluye `configList` (tablas y columnas). |
| `withGranted` | cuerpo | boolean | No | Valor predeterminado: `false`. Junto con `withConfig`, añade `grantedList` y `visible` a cada objeto. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/obj/query" \
  -H "Content-Type: application/json" \
  -d '{ "dbconn": "Sales DW", "withConfig": true, "withGranted": true }'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    {
      "id": "371063d227944c5386fbe81faf8c3bc0",
      "dbconn": "Sales DW",
      "desc": "Salary - Finance only",
      "enable": "1",
      "editable": "1",
      "add_by": "admin",
      "update_by": "admin",
      "configList": [
        {
          "obj_key": "\"public\".\"employees\".\"salary\"",
          "schema": "public",
          "tbname": "employees",
          "obj_type": "2",
          "colname": "salary",
          "visible": "1",
          "grantedList": [ { "name": "Finance", "type": "1" } ]
        }
      ]
    }
  ]
}
```

`desc` es el **Nombre de la política**. Si `visible` es `1`, **Solo los sujetos seleccionados pueden ver**; si es `0`, **Los sujetos seleccionados no pueden ver**.

## Errores

| `code` | `msg` | Causa |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | Se envió `dbconn` y quien hace la llamada no tiene **Control total** sobre esa conexión. |

Ver también: [Seguridad de datos](/documentation/Datasource/Data-Security/)
