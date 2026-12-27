---
source: f0124558e7
title: Obtener las copias de seguridad programadas
description: Devuelve las copias de seguridad programadas, con su contenido, su programación y la próxima ejecución.
---
Devuelve las programaciones de copias de seguridad que aparecen en **Programas**, en la página Copia de seguridad y restauración, con la hora de la próxima ejecución.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-backup/api/query` |
| Permiso | Administrador |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `id` | formulario | string | No | Solo esta programación. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-backup/api/query"
```

```json
{
  "success": true,
  "msg": "",
  "data": [
    {
      "id": "51b51905fc0b482f995f0f32b48105ba",
      "name": "Nightly",
      "enable": "1",
      "folder": "backup/",
      "config": "[{\"id\":\"db\"},{\"id\":\"upload\"}]",
      "cron": "{\"complexJobTrigger\":{\"uiPassParam\":\"DAILY\",\"startTime\":\"2026-10-01T02:00:00.000+08:00\",\"endTime\":null,\"repeatInterval\":86400}}",
      "jobid": "<scheduler job ID>",
      "state": "NORMAL",
      "lastRun": 1791568800000,
      "nextRun": 1791655200000,
      "add_by": "admin",
      "add_time": "2026-10-01 01:30:00.0"
    }
  ]
}
```

| Campo | Descripción |
| --- | --- |
| `config` | Contenido de la copia, como cadena JSON: `db`, **Contenido y configuración**; `upload`, **Archivos de datos cargados**; `file`, **Archivos del programa**. |
| `cron` | La programación, como cadena JSON en el formato de disparador del programador de tareas. |
| `state`, `lastRun`, `nextRun` | Estado en el programador de tareas y horas de ejecución (milisegundos desde la época Unix). |

## Errores

| Respuesta | Causa |
| --- | --- |
| `{"success": false, "code": 403, "msg": "no permission"}` | Quien hace la llamada no es administrador. |

Ver también: [Copia de seguridad y restauración](/documentation/System/backup/)
