---
source: 873a2dbe14
title: Eliminar políticas de objetos
description: Elimina una o varias políticas de acceso a tablas y columnas.
---
Elimina políticas de **Acceso a tablas y columnas**, con sus objetos y sujetos. El resultado se indica por separado para cada política.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/auth/obj/deleteBatch` |
| Permiso | **Control total** sobre la conexión de cada política |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| (cuerpo) | cuerpo | array | Sí | Políticas que se eliminan: `[{"id": "...", "dbconn": "..."}]`. |

Las políticas bloqueadas (`editable` `0`) no se eliminan.

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/obj/deleteBatch" \
  -H "Content-Type: application/json" \
  -d '[ { "id": "371063d227944c5386fbe81faf8c3bc0", "dbconn": "Sales DW" } ]'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    { "id": "371063d227944c5386fbe81faf8c3bc0", "dbconn": "Sales DW", "success": true, "msg": "success" }
  ]
}
```

## Errores

En cada elemento de `data`, con `success: false`:

| `code` | `msg` | Causa |
| --- | --- | --- |
| `401` | `id cannot be empty` / `dbconn cannot be empty` | Falta un campo. |
| `401` | `No administrative privileges:<connection>` | Quien hace la llamada no tiene **Control total** sobre la conexión. |
| (ninguno) | Error de la base de datos | No se pudo eliminar la política. |

Ver también: [Seguridad de datos](/documentation/Datasource/Data-Security/)
