---
source: b41039f7c6
title: Activar políticas de filas
description: Activa o desactiva una o varias políticas de acceso a filas.
---
Activa o desactiva políticas de **Acceso a filas**, como el interruptor **Habilitar** de la consola. Una política desactivada se conserva, pero deja de contar para el acceso efectivo. Antes de activar una política se vuelve a validar tal como está guardada.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/auth/row/enableBatch` |
| Permiso | **Control total** sobre la conexión de cada política |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| (cuerpo) | cuerpo | array | Sí | `[{"id": "...", "dbconn": "...", "enable": "1"}]`. En `enable`, `1` activa la política y `0` la desactiva. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/enableBatch" \
  -H "Content-Type: application/json" \
  -d '[ { "id": "8699a11df24c49ddab9451e249ff2c97", "dbconn": "Sales DW", "enable": "0" } ]'
```

```json
{
  "success": true,
  "code": "200",
  "data": [
    { "id": "8699a11df24c49ddab9451e249ff2c97", "dbconn": "Sales DW", "enable": "0", "success": true }
  ]
}
```

## Errores

En cada elemento de `data`, con `success: false`:

| `code` | `msg` | Causa |
| --- | --- | --- |
| `401` | `id cannot be empty` / `dbconn cannot be empty` / `enable cannot be empty` / `enable must be 0 or 1` | Falta un campo o su valor no es válido. |
| `401` | `No administrative privileges:<connection>` | Quien hace la llamada no tiene **Control total** sobre la conexión. |
| `400` | Mensaje de validación | No se pudo activar porque una condición, una tabla o un sujeto de la política guardada ya no es válido. |

Ver también: [Seguridad de datos](/documentation/Datasource/Data-Security/)
