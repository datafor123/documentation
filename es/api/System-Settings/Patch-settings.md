---
source: 04755a5bf3
title: Modificar en parte la configuración del sistema
description: Cambia los valores predeterminados de informes y modelado, con validación y protección frente a cambios simultáneos.
---

Cambia algunos de los valores predeterminados de **Configuraciones › General › Configuración del sistema**. Los valores se validan, y el cambio se rechaza si la configuración es distinta de la que usted leyó. Disponible desde la versión 10.00; para estas claves sustituye a [Guardar la configuración del sistema](/api/System%20Settings/Set%20System%20Config/).

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor/api/system/settings/patch` |
| Permiso | Administrador |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `revision` | cuerpo | string | Sí | La `revision` que devuelve [Obtener la configuración con su revisión](/api/System-Settings/Get-settings-snapshot/) (o la modificación anterior). |
| `settings` | cuerpo | object | Sí | Las claves que se cambian, con valores de tipo string. Las que no se envían conservan su valor. |

Claves y valores admitidos (todos los valores son cadenas):

| Clave | Valores permitidos |
| --- | --- |
| `report-default-font` | Nombre de una fuente, de hasta 200 caracteres. |
| `report-default-color-scheme` | `default`, `classic`, `colorblind`, `pastel`, `paired`, `dark` |
| `report-default-tooltip-style` | `dark`, `light` |
| `report-default-empty-show` | `true`, `false` |
| `report-default-empty-text` | Hasta 100 caracteres. |
| `measure-default-number-format` | `#,##0`, `#,##0.0`, `#,##0.00` |
| `measure-default-percent-format` | `0%`, `0.0%`, `#,##0.00%` |
| `model-default-cache-expire` | Número entero de segundos, 0 o mayor (0 = sin caché). |
| `week-start-day` | `monday`, `sunday` |
| `chart-default-max-rows` | Número entero de 100 a 200000. |
| `auto-refresh-min-interval` | Número entero de segundos, de 1 a 86400. |
| `ai-index-auto-build-on-model-save` | `true`, `false` |

Qué hace cada ajuste se explica en [Configuración del sistema](/documentation/System/System-Configuration/).

## Ejemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor/api/system/settings/patch" \
  -H "Content-Type: application/json" \
  -d '{
    "revision": "<revision-from-snapshot>",
    "settings": {"week-start-day": "sunday", "chart-default-max-rows": "10000"}
  }'
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "settings": {
      "week-start-day": "sunday",
      "chart-default-max-rows": "10000"
    },
    "revision": "<new-revision>",
    "tenant": "/pentaho/tenant0"
  }
}
```

`data` contiene la configuración resultante; conserve su `revision` para la siguiente modificación. Si en realidad no cambia nada, se devuelve la configuración actual tal como estaba. Con el registro de auditoría activado, la modificación se registra como **Editar configuración del sistema**, y cada clave cambiada, con su valor anterior y el nuevo. Si no se puede escribir en el registro de auditoría, el cambio se guarda igualmente y `data.auditWarning` es `true`.

## Errores

| `code` | `msg` | Causa |
| --- | --- | --- |
| `"400"` | `No settings to update` | Falta `settings` o está vacío. |
| `"400"` | `Missing revision` | Falta `revision`. |
| `"400"` | `Invalid setting: <key>` | La clave es desconocida, o el valor no es una cadena. |
| `"400"` | `Invalid setting value`, `Expected an integer`, `Setting outside allowed range`, `Font name too long`, `Empty message too long` | Un valor no está permitido. |
| `"403"` | `no permission` | Quien hace la llamada no es administrador. |
| `"409"` | `System settings have changed` | `revision` ya no corresponde al estado actual. `data` contiene la configuración actual: revísela y envíe de nuevo el cambio con su `revision`. |
| `"500"` | el motivo | No se pudo guardar la configuración. |

Si se rechaza alguna clave o algún valor, no se guarda nada.

Ver también: [Configuración del sistema](/documentation/System/System-Configuration/), [Obtener la configuración del sistema](/api/System%20Settings/Query%20System%20Config/)
