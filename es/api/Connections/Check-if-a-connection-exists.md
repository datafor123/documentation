---
source: 457a6842a5
title: Comprobar si existe una conexión
description: Comprueba si existe una conexión de datos con un nombre determinado y quien hace la llamada puede leerla.
---
Devuelve si existe una conexión de datos con el nombre indicado que quien hace la llamada pueda leer.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/connection/checkexists` |
| Permiso | Cualquier usuario con la sesión iniciada |
| Tipo de contenido | ninguno (cadena de consulta) |

`exists` es `false` tanto si ninguna conexión tiene ese nombre como si quien hace la llamada no puede leerla. Por eso, un `false` no garantiza que [Crear una conexión](/api/Connections/Add%20a%20connection/) acepte el nombre.

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `name` | query | string | Sí | Nombre de la conexión. |

## Ejemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/checkexists" \
  --data-urlencode "name=Sales DW"
```

```json
{ "success": true, "exists": true }
```

## Errores

| Respuesta | Causa |
| --- | --- |
| `{"success": false, "msg": "..."}` | No se pudo hacer la comprobación, por ejemplo en una sesión de enlace compartido. |

Ver también: [Obtener las conexiones](/api/Connections/Get%20connections/)
