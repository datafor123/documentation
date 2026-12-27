---
source: c4431be851
title: Obtener la sensibilidad de una conexión
description: Indica el tipo de destino de una conexión, si es sensible y si quien hace la llamada puede usar en ella SQL personalizado o directo.
---
Devuelve cómo clasifica Datafor el destino de una conexión y qué SQL puede ejecutar en ella quien hace la llamada. Consúltelo antes de enviar SQL personalizado para evitar los errores `SQL_FRAGMENT_FORBIDDEN` y `SQL_EXECUTE_FORBIDDEN`.

| | |
| --- | --- |
| Método y ruta | `GET /plugin/datafor-modeler/api/connection/sensitivity` |
| Permiso | **Leer** sobre la conexión |
| Tipo de contenido | ninguno (cadena de consulta) |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `name` | query | string | Sí | Nombre de la conexión. |

## Ejemplo

```bash
curl -u admin:password -G \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/connection/sensitivity" \
  --data-urlencode "name=Sales DW"
```

```json
{
  "success": true,
  "targetType": "REMOTE",
  "sensitive": false,
  "reason": null,
  "customSqlAllowed": true,
  "rawSqlAllowed": true
}
```

| Campo | Descripción |
| --- | --- |
| `targetType` | `REMOTE` (otro servidor de base de datos), `LOCAL` (el servidor que contiene el repositorio de Datafor), `EMBEDDED` (DuckDB, SQLite, MS Access o CSV dentro de Datafor), `UPLOAD_DATASET` (conjunto de datos de archivo), `JNDI`, `UNKNOWN` o `INTERNAL`. |
| `sensitive` | `true` si la cuenta de la conexión puede llegar al repositorio de Datafor o si el destino siempre se considera sensible (integrado, JNDI, desconocido). |
| `reason` | Por qué es sensible la conexión, o `null`. |
| `customSqlAllowed` | Si quien hace la llamada puede usar fragmentos de SQL: vistas SQL, vista previa de SQL, condiciones `where`, expresiones de columna y condiciones de acceso a filas. |
| `rawSqlAllowed` | Si quien hace la llamada puede ejecutar SQL directo. Hace falta **Control total** sobre la conexión y un destino permitido. |

Para los administradores, `customSqlAllowed` es siempre `true`, y `rawSqlAllowed` es `true` salvo en las conexiones internas y las de conjuntos de datos de archivo.

## Errores

| Respuesta | Causa |
| --- | --- |
| `{"success": false, "msg": "CONNECTION_READ_FORBIDDEN: ..."}` | Quien hace la llamada no tiene **Leer** sobre la conexión. |
| `{"success": false, "msg": "..."}` | La conexión no existe. |

Ver también: [Conexiones de datos: destinos y SQL personalizado](/documentation/System/Permission-Evaluation-Overview/#data-connections-targets-and-custom-sql)
