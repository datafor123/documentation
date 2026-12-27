---
source: ebdc801022
title: Cambiar el nombre visible de un modelo
description: Cambia el nombre visible de un modelo de análisis.
---
Cambia el nombre visible (caption) de un modelo publicado. El nombre del modelo que usan las llamadas a la API y los informes sigue siendo el mismo.

| | |
| --- | --- |
| Método y ruta | `POST /plugin/datafor-modeler/api/mondrian/recaption` |
| Permiso | **Editar** sobre el modelo |
| Tipo de contenido | `application/x-www-form-urlencoded` |

## Parámetros

| Nombre | En | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- | --- |
| `catalogName` | formulario | string | Sí | Nombre del modelo. |
| `catalogCaption` | formulario | string | Sí | Nombre visible nuevo. |

## Ejemplo

```bash
curl -u admin:password -X POST \
  "http://localhost:28080/datafor/plugin/datafor-modeler/api/mondrian/recaption" \
  --data-urlencode "catalogName=SalesModel" \
  --data-urlencode "catalogCaption=Sales (2026)"
```

```json
{ "success": true, "msg": "success" }
```

## Errores

HTTP 200 con `success: false` y un `msg`.

| `msg` | Causa |
| --- | --- |
| `catalogName cannot be blank` | `catalogCaption` está vacío (el mensaje nombra el campo equivocado). |
| `origCatalogName cannot be blank` | `catalogName` está vacío. |
| `error occured:Edit Denied` | Quien hace la llamada no tiene **Editar** sobre el modelo. |
| `error occured:<reason>` | El modelo no existe, o no se pudo guardar el cambio. |

Ver también: [Obtener los modelos](/api/Models/Get%20models/)
