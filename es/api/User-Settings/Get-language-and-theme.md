---
source: 03db3cd971
title: Obtener el idioma y el tema
description: Devuelve el idioma y el tema de la interfaz que guardó el usuario con la sesión iniciada.
---

Devuelve el idioma y el tema que guardó el usuario con la sesión iniciada: el ajuste de usuario `display`.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/user-settings/display` |
| Permiso | Cualquier usuario con la sesión iniciada (sus propios ajustes) |
| Tipo de contenido | ninguno |

## Parámetros

Ninguno.

## Ejemplo

```bash
curl -u analyst1:password "http://localhost:28080/datafor/plugin/datafor-modeler/api/user-settings/display"
```

```json
[
  {"id": "language", "value": "en"},
  {"id": "theme", "value": "light"}
]
```

La respuesta es directamente el array guardado, sin envolver en `success`/`data`. Si el usuario nunca guardó el ajuste, es `[]`; la consola usa entonces el idioma del navegador y el tema `light`.

| `id` | `value` |
| --- | --- |
| `language` | Una etiqueta de idioma, como `en` o `zh`. `null` significa que se usa el idioma del navegador. |
| `theme` | Tema de la interfaz; de forma predeterminada, `light`. |

## Errores

Si hay un error del servidor, la respuesta es `{"success": false, "msg": "<reason>"}`.

Ver también: [Guardar el idioma o el tema](/api/User%20Settings/Set%20language%20or%20theme/)
