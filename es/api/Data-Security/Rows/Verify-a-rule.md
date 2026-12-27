---
source: 50e2dabc27
title: Validar una política de filas
description: Comprueba en la base de datos las condiciones de acceso a filas, sin guardarlas.
---
Ejecuta cada condición de **Acceso a filas** sobre su tabla, con la cuenta de quien hace la llamada en el lugar de las variables del sistema, e indica si cada una es válida. Equivale a **Validar expresión** en la consola. No se guarda nada.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/auth/row/verify` |
| Permiso | **Control total** sobre la conexión y permiso para usar en ella fragmentos de SQL |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `dbconn` | cuerpo | string | Sí | Nombre de la conexión. |
| `configList` | cuerpo | array | Sí | Condiciones que se validan, cada una con `schema`, `tbname` y `sql`, como en [Crear o modificar una política de filas](/api/Data%20Security/Rows/Add%20or%20modify%20a%20rule%20for%20rows/). |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/auth/row/verify" \
  -H "Content-Type: application/json" \
  -d @verify.json
```

Con este `verify.json`:

```json
{
  "dbconn": "Sales DW",
  "configList": [
    { "schema": "public", "tbname": "stores", "sql": "\"store_manager\" = #{system.username}" },
    { "schema": "public", "tbname": "orders", "sql": "\"regoin\" = 'North'" }
  ]
}
```

La respuesta repite la solicitud y añade a cada elemento de `configList` el campo `success`. Si la condición falla, añade también `msg`; si es válida, `data` con una fila de muestra como máximo; y si se sustituyó una variable del sistema, `resolvedSql`:

```json
{
  "dbconn": "Sales DW",
  "configList": [
    {
      "schema": "public",
      "tbname": "stores",
      "sql": "\"store_manager\" = #{system.username}",
      "resolvedSql": "\"store_manager\" = 'admin'",
      "data": [ [ 12, "Downtown", "admin" ] ],
      "success": true
    },
    {
      "schema": "public",
      "tbname": "orders",
      "sql": "\"regoin\" = 'North'",
      "success": false,
      "msg": "ERROR: column \"regoin\" does not exist"
    }
  ]
}
```

Cuando se llegan a validar las condiciones, no hay un `success` en el primer nivel; consulte el de cada elemento.

## Errores

Si se rechaza la propia solicitud, la respuesta tiene la estructura habitual, con `success: false`:

| `code` | `msg` | Causa |
| --- | --- | --- |
| `401` | `No administrative privileges:<connection>` | Quien hace la llamada no tiene **Control total** sobre la conexión. |
| `403` | `SQL_FRAGMENT_FORBIDDEN:<connection>` | Quien hace la llamada no puede usar fragmentos de SQL en esta conexión. |
| `400` | `configList cannot be empty` | No se envió ninguna condición. |
| `500` | (motivo) | No se pudo abrir la conexión. |

Ver también: [Seguridad de datos](/documentation/Datasource/Data-Security/)
