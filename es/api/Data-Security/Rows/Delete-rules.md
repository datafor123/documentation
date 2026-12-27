---
source: 58528e87d1
title: Eliminar políticas de filas
description: Elimina una o varias políticas de acceso a filas.
---
Elimina políticas de **Acceso a filas**, con sus condiciones y sujetos. El resultado se indica por separado para cada política.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/auth/row/deleteBatch` |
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
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/deleteBatch" \
  -H "Content-Type: application/json" \
  -d '[ { "id": "8699a11df24c49ddab9451e249ff2c97", "dbconn": "Sales DW" } ]'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    { "id": "8699a11df24c49ddab9451e249ff2c97", "dbconn": "Sales DW", "success": true, "msg": "success" }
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
