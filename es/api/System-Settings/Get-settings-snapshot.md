---
source: 5618e0baad
title: Obtener la configuración con su revisión
description: Devuelve los valores predeterminados de informes y modelado, junto con la revisión que hace falta para cambiarlos.
---

Devuelve los valores predeterminados de **Configuraciones › General › Configuración del sistema** y una `revision` que identifica este estado. Envíe esa revisión a [Modificar en parte la configuración del sistema](/api/System-Settings/Patch-settings/) para no sobrescribir los cambios que otra persona haya hecho entretanto. Disponible desde la versión 10.00.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor/api/system/settings/snapshot` |
| Permiso | Administrador |
| Tipo de contenido | ninguno |

## Parámetros

Ninguno.

## Ejemplo

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/system/settings/snapshot"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "settings": {
      "report-default-color-scheme": "default",
      "week-start-day": "monday",
      "chart-default-max-rows": "5000"
    },
    "revision": "<64-hex-character-revision>",
    "tenant": "/pentaho/tenant0"
  }
}
```

| Campo | Descripción |
| --- | --- |
| `settings` | Los valores guardados de las doce claves que se enumeran en [Modificar en parte la configuración del sistema](/api/System-Settings/Patch-settings/). Se omiten las claves a las que nunca se ha dado un valor; la consola muestra entonces el predeterminado. |
| `revision` | Huella de los valores actuales. Cambia siempre que cambia una de las doce claves. |
| `tenant` | Inquilino al que pertenece la configuración. |

## Errores

| `code` | Causa |
| --- | --- |
| `"403"` | Quien hace la llamada no es administrador (`msg`: `no permission`). |
| `"500"` | No se pudo leer la configuración. |

Ver también: [Configuración del sistema](/documentation/System/System-Configuration/)
