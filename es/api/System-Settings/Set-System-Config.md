---
source: f2c3a87308
title: Guardar la configuración del sistema
description: Guarda sin validación ajustes del sistema como la dirección del servidor y CORS; para los valores predeterminados de informes y modelado es un método antiguo.
---

Guarda en la configuración del sistema del inquilino actual las claves que se envían. La consola la usa para la dirección del servidor, CORS y los ajustes de inicio de sesión.

::: warning Método antiguo para los valores de Configuración del sistema
Para los doce valores predeterminados de informes y modelado (`report-default-*`, `measure-default-*`, `model-default-cache-expire`, `week-start-day`, `chart-default-max-rows`, `auto-refresh-min-interval`, `ai-index-auto-build-on-model-save`), use en su lugar [Modificar en parte la configuración del sistema](/api/System-Settings/Patch-settings/). Este endpoint no valida los valores ni detecta cambios simultáneos, así que puede guardar valores que la consola no sabe mostrar y sobrescribir el cambio de otro administrador.
:::

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor/api/system/settings/update` |
| Permiso | Administrador |
| Tipo de contenido | `application/json` |

## Parámetros

El cuerpo es un objeto de pares de clave y valor; las claves están en [Obtener la configuración del sistema](/api/System%20Settings/Query%20System%20Config/). Solo cambian las que se envían. Los valores se guardan como cadenas.

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `fully-qualified-server-url` | cuerpo | string | No | Dirección pública del servidor. Si falta la `/` final, se añade. |
| `cors-requests-allowed` | cuerpo | string | No | `"true"` para permitir llamadas de otros orígenes. |
| `cors-requests-allowed-domains` | cuerpo | string | No | Orígenes permitidos, separados por comas, como `https://app.example.com`. No use `*` mientras se permitan credenciales. |
| `cors-requests-allowed-methods` | cuerpo | string | No | Métodos permitidos. Valor predeterminado: `GET,HEAD,POST`. |
| `cors-requests-allowed-headers` | cuerpo | string | No | Encabezados de solicitud adicionales que se permiten, por ejemplo `Authorization`. |
| `cors-requests-allow-credentials` | cuerpo | string | No | Con `"true"`, los navegadores pueden enviar cookies y el encabezado `Authorization`. |
| `cors-requests-exposed-headers` | cuerpo | string | No | Encabezados de respuesta que pueden leer los scripts del navegador. |
| `captcha-enable` | cuerpo | string | No | `"true"` activa el captcha de inicio de sesión. |
| `captcha-try-count` | cuerpo | string | No | Inicios de sesión fallidos antes de que se pida el captcha; con `0` se pide siempre. |

## Ejemplo

```bash
curl -u admin:password -X POST "http://localhost:28080/datafor/plugin/datafor/api/system/settings/update" \
  -H "Content-Type: application/json" \
  -d '{
    "cors-requests-allowed": "true",
    "cors-requests-allowed-domains": "https://app.example.com",
    "cors-requests-allowed-headers": "Content-Type,Authorization",
    "cors-requests-allow-credentials": "true"
  }'
```

```json
{
  "success": true,
  "code": "200"
}
```

Con el registro de auditoría activado, los cambios de los valores predeterminados de informes y modelado hechos por esta vía se registran como **Editar configuración del sistema**, igual que en la modificación en parte; los de otras claves no se registran.

## Errores

| `code` | Causa |
| --- | --- |
| `"403"` | Quien hace la llamada no es administrador (`msg`: `no permission`). |
| `"500"` | El cuerpo no es un objeto JSON, o no se pudo guardar la configuración. |

Ver también: [Resumen de las configuraciones](/documentation/System/Settings-Overview/), [Incrustación con el SDK](/documentation/Embedded/SDK-Embedding/)
