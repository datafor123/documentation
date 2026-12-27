---
source: 3e39cd874c
title: Cambiar la ACL de un modelo
description: Consulta o reemplaza quién puede usar, editar, eliminar o administrar un modelo de análisis.
---
Reemplaza la lista de control de acceso (ACL) de un modelo de análisis. Para consultar el modelo, los usuarios necesitan además **Leer** sobre su conexión.

| | |
| --- | --- |
| Método y ruta | `PUT /plugin/datafor-modeler/api/datasource/analysis/{catalog}/acl` |
| Permiso | **Control total** sobre el modelo |
| Tipo de contenido | `application/json` |

Para obtener la ACL actual, llame a `GET /plugin/datafor-modeler/api/datasource/analysis/{catalog}/acl`. Devuelve la estructura que se describe en [Obtener la ACL de un archivo o una carpeta](/api/Files/Get%20file%20or%20folder's%20acl/).

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `catalog` | ruta | string | Sí | Nombre del modelo (no el nombre visible), con codificación URL. |
| `owner` | cuerpo | string | No | Nombre de usuario del propietario. Valor predeterminado: quien hace la llamada. |
| `ownerType` | cuerpo | integer | No | 0 = usuario, 1 = rol. |
| `entriesInheriting` | cuerpo | boolean | Sí | Envíe `false`. |
| `aces` | cuerpo | array | Sí | Permisos concedidos. Cada uno tiene `recipient`, `recipientType`, `permissions` y `modifiable`. |
| `aces[].recipientType` | cuerpo | integer | Sí | 0 = usuario, 1 = rol, 2 = tipo de usuario. |
| `aces[].permissions` | cuerpo | array de integer | Sí | 0 = Leer, 1 = Editar, 2 = Eliminar, 3 = Administrar permisos, 4 = Control total. El valor más alto incluye los inferiores. |
| `aces[].modifiable` | cuerpo | boolean | Sí | Envíe `true`; los elementos con `false` se descartan. |

## Ejemplo

```bash
curl -u admin:password -X PUT \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/SalesModel/acl" \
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

### Varios modelos a la vez

`PUT /plugin/datafor-modeler/api/datasource/analysis/acl` recibe un objeto JSON que asigna una ACL a cada nombre de modelo. La respuesta asigna a cada nombre una cadena de estado, por ejemplo `{"SalesModel": "200", "Finance": "410"}`.

## Errores

HTTP 200 con `success: false` y un `responseCode` numérico.

| `responseCode` | Causa |
| --- | --- |
| `400` | El cuerpo no es una ACL válida. |
| `401` | Acceso denegado. |
| `410` | El modelo no existe. |
| `500` | No se pudo hacer el cambio, por ejemplo porque quien hace la llamada no tiene **Control total**. |

Ver también: [Lista de control de acceso (ACL)](/documentation/System/Access-Control-List/), [Modelos de análisis: ACL predeterminada y Leer sobre la fuente de datos](/documentation/System/Permission-Evaluation-Overview/#analysis-models-default-acl-and-data-source-read)
