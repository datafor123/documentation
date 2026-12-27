---
source: b15ef2994d
title: Obtener el historial de copias de seguridad
description: Devuelve las copias de seguridad hechas, con su estado y su contenido.
---
Devuelve las copias que aparecen en **Historial de copias de seguridad**: programadas, manuales y subidas.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-backup/api/log/query` |
| Permiso | Administrador |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `id` | formulario | string | No | Solo esta copia de seguridad. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-backup/api/log/query"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    {
      "id": "Backup_2026.10.10-02.00.00.205+0800",
      "backupid": "51b51905fc0b482f995f0f32b48105ba",
      "name": "Nightly",
      "folder": "backup/",
      "config": "[{\"id\":\"db\"},{\"id\":\"upload\"}]",
      "status": "1",
      "add_by": "admin",
      "add_time": "2026-10-10 02:00:00.207",
      "update_time": "2026-10-10 02:03:41.118"
    }
  ]
}
```

| Campo | Descripción |
| --- | --- |
| `id` | ID de la copia de seguridad, que es también el nombre del archivo zip. Úselo en [Descargar una copia de seguridad](/api/Extension%20Plugins/Backup/Download%20backup%20zip/). |
| `backupid` | ID de la programación que hizo la copia, que devuelve [Obtener las copias de seguridad programadas](/api/Extension%20Plugins/Backup/Query%20backup%20configs/). |
| `status` | `0`, en ejecución; `1`, correcta; `2`, fallida (el motivo está entonces en `msg`). |
| `config` | Contenido de la copia: `db`, **Contenido y configuración**; `upload`, **Archivos de datos cargados**; `file`, **Archivos del programa**. |

## Errores

| Respuesta | Causa |
| --- | --- |
| `{"success": false, "code": 403, "msg": "no permission"}` | Quien hace la llamada no es administrador. |

Ver también: [Copia de seguridad y restauración](/documentation/System/backup/)
