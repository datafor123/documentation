---
source: f49ff9794c
title: Eliminar modelos
description: Elimina por su nombre uno o varios modelos de análisis.
---
Elimina modelos de análisis. Cada modelo se trata por separado: los que quien hace la llamada puede eliminar se eliminan aunque fallen otros de la lista, y los fallos se indican en `msg`. Un nombre que no existe cuenta como eliminado.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/datasource/analysis/deleteBatch` |
| Permiso | **Eliminar** o **Control total** sobre cada modelo. **Editar** no basta. |
| Tipo de contenido | `application/json` |

Los informes creados con un modelo eliminado dejan de funcionar.

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| (cuerpo) | cuerpo | array de string | Sí | Nombres de los modelos (no los nombres visibles), por ejemplo `["SalesModel", "Finance"]`. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/deleteBatch" \
  -H "Content-Type: application/json" \
  -d '["SalesModel", "Finance"]'
```

```json
{ "success": true }
```

Si algunos modelos no se pudieron eliminar:

```json
{ "success": false, "msg": "Finance:Delete Denied: Finance;" }
```

### Eliminar un solo modelo

`POST /plugin/datafor-modeler/api/datasource/analysis/{catalog}/remove` elimina un único modelo, con las mismas reglas de permisos. Devuelve HTTP 200 con el cuerpo vacío si lo elimina, y HTTP 401 si quien hace la llamada no puede eliminarlo.

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/datasource/analysis/SalesModel/remove"
```

## Errores

| Respuesta | Causa |
| --- | --- |
| `success: false`; `msg` contiene una lista de `<model>:<reason>;` | Uno o varios modelos no se pudieron eliminar, por ejemplo con `Delete Denied` si quien hace la llamada no tiene **Eliminar**. |

Ver también: [Para eliminar hace falta Eliminar o Control total](/documentation/System/Permission-Evaluation-Overview/#deleting-requires-delete-or-full-control)
