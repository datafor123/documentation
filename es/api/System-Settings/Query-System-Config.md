---
source: a15f677539
title: Obtener la configuración del sistema
description: Devuelve la configuración del sistema del inquilino; quienes no son administradores reciben solo los valores predeterminados de informes y modelado.
---

Devuelve la configuración del sistema del inquilino actual en un solo objeto sin niveles: la dirección del servidor, CORS, el captcha de inicio de sesión y los valores predeterminados de informes y modelado de **Configuraciones › General › Configuración del sistema**.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor/api/system/settings/query` |
| Permiso | Cualquier usuario con la sesión iniciada. Los administradores reciben todas las claves; los demás, solo los valores predeterminados de informes, modelado, consultas e IA. |
| Tipo de contenido | ninguno |

## Parámetros

Ninguno.

## Ejemplo

```bash
curl -u admin:password "http://localhost:28080/datafor/plugin/datafor/api/system/settings/query"
```

```json
{
  "success": true,
  "code": "200",
  "data": {
    "fully-qualified-server-url": "http://localhost:28080/datafor/",
    "cors-requests-allowed": "true",
    "cors-requests-allowed-domains": "https://app.example.com",
    "cors-requests-allowed-methods": "GET,HEAD,POST",
    "cors-requests-allowed-headers": "Content-Type,Authorization",
    "cors-requests-allow-credentials": "true",
    "cors-requests-exposed-headers": "",
    "captcha-enable": "false",
    "report-default-color-scheme": "default",
    "week-start-day": "monday",
    "chart-default-max-rows": "5000"
  }
}
```

Se omiten las claves a las que nunca se ha dado un valor. Todos los valores son cadenas.

| Clave | Significado | Quién la recibe |
| --- | --- | --- |
| `fully-qualified-server-url` | Dirección pública del servidor, terminada en `/`. | Administradores |
| `cors-requests-allowed`, `cors-requests-allowed-domains`, `cors-requests-allowed-methods`, `cors-requests-allowed-headers`, `cors-requests-allow-credentials`, `cors-requests-exposed-headers` | Acceso entre orígenes, como en **Acceso entre orígenes (CORS)**. | Administradores |
| `captcha-enable`, `captcha-try-count` | Captcha de inicio de sesión y número de intentos fallidos a partir del cual se pide. Consulte [Iniciar sesión](/api/Authentication/Restful%20Login/#captcha). | Administradores |
| `trusted-domains`, `backup-reserve-sec`, `locale-language`, `locale-country` | Otros ajustes del servidor. | Administradores |
| `report-default-font`, `report-default-color-scheme`, `report-default-tooltip-style`, `report-default-empty-show`, `report-default-empty-text`, `measure-default-number-format`, `measure-default-percent-format`, `model-default-cache-expire`, `week-start-day`, `chart-default-max-rows`, `auto-refresh-min-interval`, `ai-index-auto-build-on-model-save` | Los valores predeterminados de **Configuración del sistema**. Se cambian con [Modificar en parte la configuración del sistema](/api/System-Settings/Patch-settings/). | Todos |
| `report-default-table-style` | Estilo de tabla de los informes nuevos. | Todos |

## Errores

Ninguno en particular; quien no es administrador recibe menos claves, sin ningún error.

Ver también: [Configuración del sistema](/documentation/System/System-Configuration/), [Obtener la configuración con su revisión](/api/System-Settings/Get-settings-snapshot/)
