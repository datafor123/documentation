---
source: 8c8bd66d05
title: Cerrar sesión
description: Termina la sesión de la cookie actual y devuelve el resultado en JSON.
---

Termina la sesión que identifica la cookie `JSESSIONID`.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor/api/extension/auth/logout` |
| Permiso | Cualquiera |
| Tipo de contenido | ninguno |

## Parámetros

Ninguno. La sesión se toma de la cookie.

## Ejemplo

```bash
curl -b cookies.txt "http://localhost:28080/datafor/plugin/datafor/api/extension/auth/logout"
```

```json
{
  "success": true,
  "code": "200",
  "data": "1"
}
```

| `data` | Significado |
| --- | --- |
| `"1"` | La sesión estaba iniciada y queda cerrada. |
| `"2"` | La sesión no estaba iniciada; no cambia nada. |

## Errores

| `code` | Causa |
| --- | --- |
| `"500"` | No se pudo cerrar la sesión; el motivo está en `msg`. |

Ver también: [Iniciar sesión](/api/Authentication/Restful%20Login/)
