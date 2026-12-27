---
source: 4c3b59a4c7
title: Crear o modificar un modelo
description: Publica un modelo de análisis a partir de un esquema de Mondrian en XML o zip, o reemplaza uno existente.
---
Publica un modelo de análisis a partir de un archivo de esquema de Mondrian. La misma llamada reemplaza un modelo existente si `overwrite` es `true`, y le cambia el nombre si `origCatalogName` es distinto del nombre nuevo.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/mondrian/postAnalysis` |
| Permiso | Modelo nuevo: tipo de usuario Creador o Administrador. Modelo existente: **Editar** sobre el modelo. En los dos casos hace falta **Leer** sobre la conexión indicada en `parameters` si es nueva o cambia. |
| Tipo de contenido | `multipart/form-data` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `uploadAnalysis` | formulario | archivo | Sí | El esquema en un `.xml`, o un `.zip` que contiene el `.xml` (y, si se quiere, `annotations.xml`). Los archivos `.xmi` se rechazan. |
| `catalogName` | formulario | string | No | Nombre del modelo. Valor predeterminado: el `name` del elemento `<Schema>`. Si es distinto, los nombres del esquema y del cubo en el XML se cambian para que coincidan. |
| `catalogCaption` | formulario | string | No | Nombre visible. Valor predeterminado: el `caption` del esquema o, si no lo tiene, el nombre. |
| `origCatalogName` | formulario | string | No | Nombre actual del modelo, cuando se quiere cambiar. El modelo antiguo se elimina después de guardar el nuevo. |
| `overwrite` | formulario | string | No | `true` para reemplazar un modelo existente con el mismo nombre. Sin este valor, publicar sobre un modelo existente falla con `Overwrite Denied`. |
| `parameters` | formulario | string | No | Ajustes del modelo, en pares `key=value` separados por `;`, por ejemplo `DataSource=Sales DW;EnableXmla=false`. `DataSource` es el nombre de la conexión. `useAuth=false` desactiva las políticas de datos en el modelo y exige **Control total** sobre la conexión. Valor predeterminado en un modelo existente: sus ajustes actuales. |
| `acl` | formulario | JSON | No | ACL con el formato de [Cambiar la ACL de un modelo](/api/Models/Change%20acl%20for%20a%20model/), enviada como una parte de tipo `application/json` (en curl: `-F 'acl={...};type=application/json'`). Sin `acl`, un modelo nuevo da **Control total** solo a quien hace la llamada. |
| `notUpdateAcl` | formulario | string | No | `true` para conservar la ACL del modelo existente y no tener en cuenta `acl`. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/postAnalysis" \
  -F "uploadAnalysis=@SalesModel.xml" \
  -F "catalogName=SalesModel" \
  -F "catalogCaption=Sales" \
  -F "overwrite=true" \
  -F "parameters=DataSource=Sales DW;EnableXmla=false"
```

```json
{ "success": true, "status": 3 }
```

## Errores

HTTP 200 con `success: false`, un `status` numérico y un `msg`.

| `status` | Significado | `msg` habitual |
| --- | --- | --- |
| `5` | Permiso denegado | `Overwrite Denied` (el modelo existe y `overwrite` no es `true`), `Edit Denied`, `Create Denied`, `Connection READ permission is required: <connection>`, `Connection MANAGE permission is required to disable data policies` |
| `2` | Cualquier otro error, incluido un archivo de esquema no válido | `SCHEMA_SQL_FORBIDDEN: element <name> requires custom SQL permission on this connection` si el modelo contiene SQL (vistas SQL, expresiones de columnas calculadas) y quien hace la llamada no puede usar fragmentos de SQL en la conexión |
| Otro | Códigos que se transmiten tal cual desde el importador de la plataforma, por ejemplo `6` (problema con la fuente de datos) u `8` (el esquema ya existe) | |

`status` `3` significa que la operación terminó correctamente.

Ver también: [Crear un modelo de análisis](/documentation/Model/Creating-an-Analysis-Model/), [Validar un modelo](/api/Models/Verify%20a%20model/)
