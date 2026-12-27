---
source: dceb43f6ea
title: Guardar el idioma o el tema
description: Guarda el idioma y el tema de la interfaz del usuario con la sesión iniciada.
---

Guarda el idioma y el tema del usuario con la sesión iniciada (el ajuste de usuario `display`) y aplica el idioma a la sesión actual.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/user-settings/display` |
| Permiso | Cualquier usuario con la sesión iniciada (sus propios ajustes) |
| Tipo de contenido | `application/json` |

## Parámetros

El cuerpo es el ajuste completo, un array de elementos `{"id", "value"}`:

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `id` | cuerpo | string | Sí | `language` o `theme`. |
| `value` | cuerpo | string | Sí | Para `language`, una etiqueta de idioma que ofrezca el servidor, como `en` o `zh` (están en `localeList`, en [Obtener los datos de la sesión y del sistema](/api/User%20Settings/Get%20user%20settings%20and%20system%20information/)); si es desconocida, se usa `en`. Para `theme`, `light`. |

El array reemplaza el ajuste guardado, así que envíe los dos elementos.

## Ejemplo

```bash
curl -u analyst1:password -X POST "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/display" \
  -H "Content-Type: application/json" \
  -d '[{"id": "language", "value": "en"}, {"id": "theme", "value": "light"}]'
```

```json
{
  "success": true,
  "data": "[{\"id\":\"language\",\"value\":\"en\"},{\"id\":\"theme\",\"value\":\"light\"}]"
}
```

`data` es el valor guardado, como cadena JSON.

## Errores

La respuesta lleva siempre `"success": true`; si no se pudo guardar, contiene además `msg`.

Ver también: [Obtener el idioma y el tema](/api/User%20Settings/Get%20language%20and%20theme/)
