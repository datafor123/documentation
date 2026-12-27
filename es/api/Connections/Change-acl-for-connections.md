---
source: e9e374b468
title: Cambiar la ACL de conexiones
description: Consulta o reemplaza quién puede usar, editar, eliminar o administrar una conexión de datos.
---
Reemplaza la lista de control de acceso (ACL) de una conexión de datos. Con **Leer** sobre una conexión, un usuario puede crear modelos a partir de ella; **Control total** hace falta tanto para usar SQL directo como para administrar las políticas de seguridad de datos de la conexión.

| | |
| --- | --- |
| Método y ruta | `PUT /plugin/datafor-modeler/api/connection/acl` |
| Permiso | **Control total** sobre la conexión |
| Tipo de contenido | `application/json` |

Para obtener la ACL actual, llame a `GET /plugin/datafor-modeler/api/connection/acl?name=<connection>`, que también exige **Control total**. Devuelve la misma estructura que [Obtener la ACL de un archivo o una carpeta](/api/Files/Get%20file%20or%20folder's%20acl/), o `{"success": false, "responseCode": 410}` si quien hace la llamada no puede administrar la conexión.

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `name` | query | string | Sí | Nombre de la conexión. |
| `owner` | cuerpo | string | Sí | Nombre de usuario del propietario. |
| `ownerType` | cuerpo | integer | No | 0 = usuario, 1 = rol. |
| `entriesInheriting` | cuerpo | boolean | Sí | Envíe `false`. |
| `aces` | cuerpo | array | Sí | Permisos concedidos: `recipient`, `recipientType` (0 = usuario, 1 = rol, 2 = tipo de usuario), `permissions` (0 = Leer, 1 = Editar, 2 = Eliminar, 3 = Administrar permisos, 4 = Control total; el valor más alto incluye los inferiores) y `modifiable: true`. |

## Ejemplo

Mantener **Control total** para el propietario y dar **Leer** al rol `Sales`:

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/acl?name=Sales%20DW" \
  -H "Content-Type: application/json" \
  -d '{
    "owner": "admin",
    "ownerType": 0,
    "entriesInheriting": false,
    "aces": [
      { "recipient": "admin", "recipientType": 0, "permissions": [4], "modifiable": true },
      { "recipient": "Sales", "recipientType": 1, "permissions": [0], "modifiable": true }
    ]
  }'
```

```json
{ "success": true, "responseCode": 200 }
```

### Varias conexiones a la vez

`PUT /plugin/datafor-modeler/api/connection/aclBatch` recibe un objeto JSON que asigna una ACL a cada nombre de conexión. La respuesta asigna a cada nombre una cadena de estado:

```json
{ "Sales DW": "200", "Finance": "500" }
```

En esta respuesta, `"500"` indica también que quien hace la llamada no tiene **Control total** sobre la conexión.

## Errores

HTTP 200. Si falla, la respuesta tiene `success: false` y, salvo que el cuerpo no sea válido, un `responseCode` numérico.

| Respuesta | Causa |
| --- | --- |
| `{"success": false, "msg": "invalid format"}` | El cuerpo no es una ACL válida. |
| `{"responseCode": 410}` | La conexión no existe. |
| `{"responseCode": 403}` | Quien hace la llamada no tiene **Control total**. |
| `{"responseCode": 500}` | No se pudo hacer el cambio. |

Ver también: [Lista de control de acceso (ACL)](/documentation/System/Access-Control-List/), [Conexiones de datos: destinos y SQL personalizado](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql)
