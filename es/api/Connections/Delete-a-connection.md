---
source: 58b09935a0
title: Eliminar una conexión
description: Elimina por su nombre una conexión de datos.
---
Elimina una conexión de datos. Los modelos que la usan dejan de funcionar hasta que se les asigna otra con [Cambiar la fuente de datos de un modelo](/api/Models/Change%20datasource%20of%20model/).

| | |
| --- | --- |
| Método y ruta | `DELETE /plugin/datafor-modeler/api/connection/deletebyname` |
| Permiso | **Eliminar** sobre la conexión y tipo de usuario Creador o Administrador |
| Tipo de contenido | ninguno (cadena de consulta) |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `name` | query | string | Sí | Nombre de la conexión. |

## Ejemplo

```bash
curl -u admin:password -X DELETE -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/deletebyname" \
  --data-urlencode "name=Sales DW"
```

```json
{ "success": true, "code": "200" }
```

## Errores

HTTP 200 con `success: false` y `code` `"500"`; el motivo está en `msg`.

| Inicio de `msg` | Causa |
| --- | --- |
| `CONNECTION_DELETE_FORBIDDEN` | Quien hace la llamada no tiene **Eliminar** sobre la conexión, o la conexión no existe. |
| `INTERNAL_CONNECTION_FORBIDDEN` | La conexión es una fuente de datos interna de Datafor. |

Ver también: [Lista de control de acceso (ACL)](/documentation/System/Access-Control-List/)
