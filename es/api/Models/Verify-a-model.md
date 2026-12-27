---
source: 6e33827a07
title: Validar un modelo
description: Valida el esquema de un modelo con su conexión de datos, sin publicarlo.
---
Carga el esquema de un modelo con una conexión de datos y devuelve los errores y las advertencias, sin publicar nada. Ejecútelo antes de [Crear o modificar un modelo](/api/Models/Add%20or%20modify%20a%20model/).

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/mondrian/verify` |
| Permiso | **Leer** sobre la conexión. Si el esquema contiene SQL, hace falta permiso para usar fragmentos de SQL en la conexión. |
| Tipo de contenido | `application/json` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `xml` | cuerpo | string | Sí | El XML del esquema. |
| `datasource` | cuerpo | string | Sí | Nombre de la conexión con la que se valida. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/verify" \
  -H "Content-Type: application/json" \
  -d '{ "datasource": "Sales DW", "xml": "<Schema name=\"SalesModel\" ...>...</Schema>" }'
```

```json
{ "success": true, "code": "200" }
```

El esquema se cargó con advertencias (se trata como un error):

```json
{ "success": false, "code": "400", "type": "2", "msg": "<warning 1>\n<warning 2>\n" }
```

## Errores

HTTP 200 con `success: false`.

| `code` | Causa |
| --- | --- |
| `400` | El esquema se cargó con advertencias, que se enumeran en `msg`. |
| `403` | `CONNECTION_READ_FORBIDDEN:<connection>`, o `SCHEMA_SQL_FORBIDDEN: element <name> requires custom SQL permission on this connection` si el esquema contiene SQL que quien hace la llamada no puede usar en esta conexión. |
| `500` | El esquema no es válido; `msg` describe el error. |

Ver también: [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/)
